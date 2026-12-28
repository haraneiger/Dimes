# "Fourth & Forever" - a marching band possessed by a trap producer. Original, for Dime. F# minor/phrygian, 150 bpm felt at 75.
import numpy as np, subprocess
from scipy.signal import butter, sosfilt, fftconvolve, resample_poly
from scipy.ndimage import minimum_filter1d
SR=44100; BPM=150; S=60/BPM/4; BAR=16; BARS=64; rng=np.random.default_rng(5)
N=int(round(BARS*16*S*SR)); T=N+6*SR; INS={}; FIX={}
bar=lambda b:int(b*BAR*S*SR); hz=lambda m:440*2**((np.asarray(m,float)-69)/12)
def flt(x,k,fc,o=2): return sosfilt(butter(o,fc,k,fs=SR,output='sos'),x,axis=-1)
def ins(n):
    if n not in INS: INS[n]={int(k):v for k,v in np.load(f'sf/{n}.npz').items()}
    return INS[n]
def cents(i,m):
    if (i,m) not in FIX:
        x=ins(i)[m].mean(0)[int(.15*SR):int(1.6*SR)]; X=np.abs(np.fft.rfft(x*np.hanning(len(x)),2**18))**2; fr=np.fft.rfftfreq(2**18,1/SR); v=[]
        for h in (1,2,3): f=hz(m)*h; k=(fr>f*2**(-90/1200))&(fr<f*2**(90/1200)); v.append((X[k].sum()+1e-12,1200*np.log2(((fr[k]*X[k]).sum()+1e-12*f)/(X[k].sum()+1e-12)/f)))
        FIX[i,m]=sum(a*b for a,b in v)/sum(a for a,b in v)
    return FIX[i,m]
def note(i,m,dur,atk=0.003,rel=0.15,det=0,oct=0,bend=None,tune=True):
    """bend=(semitones at the start, seconds to arrive, semitones at the end, seconds of fall)"""
    q=max(28,min(96,m-oct)); x=ins(i)[q]; det=det-(cents(i,q) if tune else 0); n=int((dur+rel)*SR); t=np.arange(n)/SR; k=np.full(n,m-q+det/100.)
    if bend: k+=bend[0]*np.exp(-t/max(bend[1],1e-3)*3)+bend[2]*np.clip((t-(dur+rel-bend[3]))/max(bend[3],1e-3),0,1)**1.5
    p=np.cumsum(2**(k/12)); end=x.shape[1]-3; lo,hi=int(.9*SR),int(1.9*SR); p=np.where(p>hi,lo+(p-lo)%(hi-lo),p) if hi<end else np.minimum(p,end); j=p.astype(int); f=p-j
    return (x[:,j]*(1-f)+x[:,j+1]*f)*np.minimum(1,t/atk)*np.clip(1-(t-dur)/rel,0,1)*8
class Bus:
    def __init__(s): s.a=np.zeros((2,T))
    def add(s,x,step,g=1,pan=0,shift=0):
        i=int(round((step*S+shift)*SR)); x=np.atleast_2d(x); x=np.repeat(x,2,0) if x.shape[0]==1 else x
        if i<0: x=x[:,-i:]; i=0
        m=min(x.shape[1],T-i)
        if m>0: s.a[0,i:i+m]+=x[0,:m]*g*np.sqrt(1-pan); s.a[1,i:i+m]+=x[1,:m]*g*np.sqrt(1+pan)
def curve(pts): return np.interp(np.arange(T),[bar(p[0]) for p in pts],[p[1] for p in pts])
def verb(x,sec,lo,hi,pre=.03,seed=3):
    n=int(sec*SR); r=np.random.default_rng(seed); e=np.arange(n)/SR; ir=r.normal(size=(2,n))*np.exp(-e/(sec/5.5)); late=flt(ir,'low',1500); k=np.clip(e/.8,0,1); ir=flt(flt(ir*(1-k)+late*k,'low',hi),'high',lo); ir/=np.sqrt((ir**2).sum(1,keepdims=True)); ir=np.pad(ir,((0,0),(int(pre*SR),0))); return np.stack([fftconvolve(x[c],ir[c])[:x.shape[1]] for c in (0,1)])
def echo(x,steps,fb,g,lo=2600,hi=300):
    d=int(steps*S*SR); o=np.zeros_like(x); y=x; k=g
    for i in range(7): y=flt(flt(np.pad(y,((0,0),(d,0)))[:,:x.shape[1]],'low',lo),'high',hi)[::-1]; o+=y*k; k*=fb
    return o
def jet(x,rate=.11,depth=.0042,mix=.85):      # tape flange: the whole band seems to fly past
    t=np.arange(x.shape[1]); o=np.zeros_like(x)
    for c in (0,1): q=np.clip(t-(.0006+depth*(.5+.5*np.sin(2*np.pi*rate*t/SR+c*1.1)))*SR,0,len(t)-2); j=q.astype(int); f=q-j; o[c]=x[c]-mix*(x[c,j]*(1-f)+x[c,j+1]*f)
    return o*.8
def wow(x,d=.0025,r=.4,ph=0):
    t=np.arange(x.shape[1]); q=np.clip(t-(d*SR*(1+np.sin(2*np.pi*r*t/SR+ph)))-10,0,len(t)-2); j=q.astype(int); f=q-j; return x[:,j]*(1-f)+x[:,j+1]*f
fuzz=lambda x,d,b=.12: (np.tanh(x*d+b)-np.tanh(b))/np.tanh(d*.8)
# ---------------- drums
def e808(m,steps,to=None,at=.5,drive=5.5):
    n=int(steps*S*SR); t=np.arange(n)/SR; k=np.full(n,float(m))
    if to is not None: u=np.clip((t/t[-1]-at)/.22,0,1); k+=(to-m)*(u*u*(3-2*u))
    p=2*np.pi*np.cumsum(hz(k)*(1+2.0*np.exp(-t/.010)+.3*np.exp(-t/.05)))/SR; e=np.minimum(1,t/.001)*np.clip((t[-1]-t)/.02,0,1)*(.3*np.exp(-t/.07)+.7*np.exp(-t/1.6)); s=np.sin(p); x=np.tanh((s+.16*np.sin(2*p+.4))*e*drive)
    grit=flt(np.sign(s)*np.minimum(1,(e*drive*.9)**2)*.6+np.tanh(s*e*18)*.4,'band',[210,2400]); return .74*x+.30*grit*np.exp(-t/.55)
def kick(): n=int(.22*SR); t=np.arange(n)/SR; x=np.sin(2*np.pi*np.cumsum(52+260*np.exp(-t/.011)+80*np.exp(-t/.04))/SR)*np.exp(-t/.07); return np.tanh((x+flt(rng.normal(size=n),'high',2200)*np.exp(-t/.003)*.5)*3)
def crack():      # snare: clap on top, wood underneath, a gunshot of room behind
    n=int(.5*SR); t=np.arange(n)/SR; o=np.zeros((2,n))
    for c in (0,1):
        w=flt(rng.normal(size=n),'band',[1100,7800])
        for d,g in ((0,.8),(.011,.6),(.021,.8),(.031,1)): i=int((d+c*.0013)*SR); o[c,i:]+=w[:n-i]*g*np.exp(-t[:n-i]/(.005 if d<.03 else .06))
        o[c]+=flt(rng.normal(size=n),'band',[400,3200])*np.exp(-t/.11)*.5
    return np.tanh((o*.8+(np.sin(2*np.pi*np.cumsum(188+120*np.exp(-t/.01))/SR)+.4*np.sin(2*np.pi*331*t))*np.exp(-t/.05)*.8)*2)
def field(v=1.,tone=1.):      # one marching snare stroke: tight, high, wires buzzing, played by a line of people
    n=int(.16*SR); t=np.arange(n)/SR; o=np.zeros((2,n))
    for q in range(5):
        i=int(abs(rng.normal())*.0035*SR); p=rng.uniform(-.8,.8); a=(np.sin(2*np.pi*rng.uniform(385,405)*tone*t)*np.exp(-t/.018)*.8+flt(rng.normal(size=n),'band',[2200,9500])*np.exp(-t/(.020+.030*v))*.9)*v; o[0,i:]+=a[:n-i]*np.sqrt(1-p); o[1,i:]+=a[:n-i]*np.sqrt(1+p)
    return np.tanh(o*.45)
def bassline(k,v=1.): n=int(.45*SR); t=np.arange(n)/SR; f=(150,122,100,82,66)[k]; return np.tanh((np.sin(2*np.pi*np.cumsum(f*(1+.5*np.exp(-t/.012)))/SR)*np.exp(-t/.13)+flt(rng.normal(size=n),'low',1600)*np.exp(-t/.008)*.6)*1.8)*v
def hat(d=.02,tone=1.): n=int(max(.05,d*5)*SR); t=np.arange(n)/SR; m=sum(np.sign(np.sin(2*np.pi*f*tone*t+i)) for i,f in enumerate((2050,3070,4160,5430,6790,8210)))/6; return flt(.6*m+.55*rng.normal(size=n),'high',7000)*np.exp(-t/d)
def crash(s=.7): n=int(3*SR); t=np.arange(n)/SR; return np.stack([flt(rng.normal(size=n),'band',[2600,13000])*np.exp(-t/s) for _ in (0,1)])
def whistle(d=.32): n=int(d*SR); t=np.arange(n)/SR; w=1+.018*np.sign(np.sin(2*np.pi*38*t)); return (np.sin(2*np.pi*np.cumsum(2870*w)/SR)+.6*np.sin(2*np.pi*np.cumsum(3080*w)/SR))*np.minimum(1,t/.01)*np.clip((d-t)/.03,0,1)*(.75+.25*np.sin(2*np.pi*38*t))
def sweep(steps,up=True):
    n=int(steps*S*SR); u=np.arange(n)/n; u=u if up else 1-u; o=np.zeros((2,n))
    for c in (0,1): w=rng.normal(size=n); o[c]=sum(flt(w,'band',[a,a*1.8])*np.exp(-((u*4.2-i)**2)*1.8) for i,a in enumerate((250,650,1500,3300,6500)))
    return o*u**1.6
def dive(steps,a,b): n=int(steps*S*SR); u=np.arange(n)/n; return np.sin(2*np.pi*np.cumsum(hz(a+(b-a)*u**.7))/SR)*(1-u)**.5
# ---------------- voices
def line(seq,glide=.045,vib=.22,wave='saw'):
    """one player who slides from note to note. seq: (step, midi, steps)"""
    n=int((max(s+d for s,_,d in seq)+3)*S*SR); k=np.zeros(n); a=np.zeros(n); t=np.arange(n)/SR; last=seq[0][1]
    for q,(s,m,d) in enumerate(seq):
        i,j=int(s*S*SR),int((s+d)*S*SR); e=int(seq[q+1][0]*S*SR) if q+1<len(seq) else n; u=np.arange(e-i)/SR; k[i:e]=m+(last-m)*np.exp(-u/glide)+vib*np.sin(2*np.pi*5.6*u)*np.clip((u-.22)/.25,0,1); a[i:j]=np.minimum(1,np.arange(j-i)/SR/.006); last=m
    a=flt(a,'low',28,1); p=np.cumsum(hz(k))/SR
    if wave=='saw': x=sum(2*((p*2**(c/1200)+f)%1)-1 for c,f in ((-11,0),(0,.3),(12,.62)))/3
    else: x=np.sin(2*np.pi*p)+.35*np.sin(4*np.pi*p)
    return x*a
VOW={'o':((430,1.),(820,.6),(2500,.12)),'a':((760,1.),(1180,.75),(2650,.25)),'e':((480,1.),(1850,.55),(2600,.35)),'u':((330,1.),(750,.35),(2300,.05))}
def talk(x,path):       # shapes a line into something close to a mouth: (step, vowel), it melts from one to the next
    n=len(x); t=np.arange(n)/SR/S; o=np.zeros(n); names=sorted(set(v for _,v in path)); st=[p[0] for p in path]
    for v in names: w=flt(np.interp(t,st,[1. if p[1]==v else 0. for p in path]),'low',14,1); y=sum(flt(x,'band',[f*.86,f*1.16],1)*g for f,g in VOW[v]); o+=y*w
    return o*2.2
def chant(m,d=2.6,g=1.):      # the whole end zone shouting one note
    n=int((d*S+.25)*SR); o=np.zeros((2,n))
    for q,(i,k,dt) in enumerate((('choir_aahs',m,0),('choir_aahs',m-12,8),('synth_choir',m,-7),('voice_oohs',m-12,-12),('choir_aahs',m+7,5))):
        y=note(i,k,d*S,atk=.012,rel=.2,det=dt,oct=-4,bend=(-1.2,.09,-2.5,.16)); w=min(n,y.shape[1]); s=int(rng.uniform(0,.016)*SR); o[:,s:w]+=y[:,:w-s]*(.55 if q==4 else 1)
    r=np.stack([flt(rng.normal(size=n),'band',[600,1500]) for _ in (0,1)])*np.exp(-((np.arange(n)/SR-.05)/.09)**2)*.35; return np.tanh((o*.55+r)*1.5)*g
bz,sir,vx,pads,gt,rage,bb,kk,sn,mch,ht,fx,ch=[Bus() for _ in range(13)]
K,C=kick(),crack()
def horns(seq,b0,g,fall=0,layers=(('brass_section',0,.75),('trombone',-12,.85),('tuba',-24,.55),('french_horn',0,.35)),scoop=-1.4):
    for s,m,d,*z in seq:
        f=z[0] if z else 0
        for q,(i,o,h) in enumerate(layers): bz.add(note(i,m+o,d*S*.92,atk=.006,rel=.09 if not f else .30,det=(q-1)*5,bend=(scoop,.05,-f,.28)),b0*BAR+s,g*h,pan=(-.45,.35,0,.55)[q],shift=rng.uniform(0,.009))
RIFF=[(0,66,2),(3,66,1),(4,67,1.6),(6,66,1.6),(8,61,2),(11,64,1),(12,66,2.4),(16,66,2),(19,69,1.2),(20,67,1.6),(22,66,1.6),(24,72,3,0),(27,67,1),(28,66,3,7)]       # the climb to C is the note that shouldn't be there
ANS=[(0,66,2),(3,66,1),(4,67,1.6),(6,66,1.6),(8,61,2),(11,64,1),(12,66,2.4),(16,73,2),(18,72,2),(20,69,2),(22,67,2),(24,66,1),(25.33,66,1),(26.67,66,1),(28,54,3,5)]
def cadence(b0,b1,g,dens=1,seed=1):
    """the drumline"""
    r=np.random.default_rng(seed); P=['X.xxX.xxX.xXxxXx','X.xxXxx.XxX.XrRr','XxxXxxX.xXxxX.xx','X..X..X.RrRrX.X.']
    for b in range(b0,b1):
        for s,c in enumerate(P[(b-b0)%4]):
            if c=='.' : continue
            if c in 'rR':
                for z in range(4 if dens>1 else 2): mch.add(field(.42+.12*z/2),b*BAR+s+z/(4 if dens>1 else 2),g*(.8 if c=='r' else 1))
            else: 
                mch.add(field(1. if c=='X' else .42),b*BAR+s,g)
                if c=='X' and r.random()<.35: mch.add(field(.4),b*BAR+s,g,shift=-.022)
        for s,k in (((0,4),(6,3),(10,4),(12,2),(13,3),(14,4)),((0,4),(3,2),(6,3),(8,4),(12,0),(13,1),(14,2),(15,3)))[b%2]: mch.add(bassline(k,.9),b*BAR+s,g*1.1,pan=(-.6,-.3,0,.3,.6)[k])
def hats(b0,b1,g,kind='a'):
    for b in range(b0,b1):
        q=(b-b0)%4
        for s in range(0,16,1 if kind=='b' else 2):
            if (q==1 and s>=12) or (q==3 and 4<=s<8): continue
            ht.add(hat(.016 if s%4 else .03,1),b*BAR+s,g*(1 if s%4==0 else .6 if s%2==0 else .38),pan=.15)
        if q==1:
            for i in range(9): ht.add(hat(.013,1.25-.05*i),b*BAR+12+i*4/9,g*(.45+.07*i),pan=np.sin(i)*.6)
        if q==3:
            for i in range(12): ht.add(hat(.011,.8+.06*i),b*BAR+4+i/3,g*(.95-.05*i),pan=-.7+.12*i)
        if q in (0,2): ht.add(hat(.13),b*BAR+6 if q else b*BAR+14,g*.75,pan=-.25)
def trap(b0,b1,ks,bs,root,g8=1.,sg=1.):
    for b in range(b0,b1):
        q=(b-b0)%len(ks)
        for s in ks[q]: kk.add(K,b*BAR+s,.9)
        sn.add(C,b*BAR+8,sg)
        if q==3: sn.add(C,b*BAR+14,sg*.5); sn.add(C,b*BAR+15,sg*.62)
        for s,d,o,to in bs[q%len(bs)]: r=root[(b-b0)%len(root)]; bb.add(e808(r+o,d,None if to is None else r+to),b*BAR+s,g8)
# ============ 0-8  the tunnel: the band is coming, you're not outside yet
crowd=lambda n:np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f'/home/claude/dimes/sound/{n}.mp3','-f','f32le','-ar','44100','-ac','2','-'],capture_output=True).stdout,'<f4').reshape(-1,2).T
bed,roar=crowd('bed'),crowd('roar')
for k in range(12): fx.add(bed*np.minimum(1,np.minimum(np.arange(bed.shape[1]),np.arange(bed.shape[1])[::-1])/SR/.4),k*(bed.shape[1]/SR-.4)/S,.34 if k*(bed.shape[1]/SR)<13 else .0)
cadence(0,8,.62); cadence(6,8,.30,2,4)
for b,m in ((0,54),(2,55),(4,54),(6,60)): bz.add(note('trombone',m-12,30*S,atk=.6,rel=.5,bend=(-5,1.6,0,.1)),b*BAR,.55,pan=-.3); bz.add(note('tuba',m-24,30*S,atk=.4,rel=.5,bend=(-5,1.6,0,.1)),b*BAR,.6,pan=.2)
for b in (3,5,7): ch.add(chant(66),b*BAR+8,.55); ch.add(chant(66),b*BAR+12,.7)
horns(RIFF,4,.16); horns(RIFF,6,.30); fx.add(sweep(32),6*BAR,.30)
# ============ 8-24  kickoff
def hit(b,g=1.,w=True):
    fx.add(crash(),b*BAR,.34*g); bz.add(note('orchestra_hit',54,3*S,rel=.8,tune=False),b*BAR,.42*g); fx.add(dive(14,62,20),b*BAR,.30*g); fx.add(roar,b*BAR,.34*g)
    if w: fx.add(whistle(),b*BAR-3,.05); fx.add(whistle(.16),b*BAR-5,.045)
hit(8)
KA=[(0,3,10),(0,6,11,13),(0,3,10),(0,5,10)]; BA=[[(0,3,0,None),(3,4.5,0,None),(10,6,0,1)],[(0,5.5,0,None),(6,2,0,None),(11,2,3,None),(13,3,1,None)],[(0,3,0,None),(3,4.5,0,12),(10,6,0,None)],[(0,5,0,None),(5,3,-2,None),(10,6,0,-12)]]; RA=[30,30,30,28]
trap(8,23,KA,BA,RA); hats(8,23,.30)
for k in range(4): horns(ANS if k%2 else RIFF,8+k*2,.44 if k<2 else .40)
for k in range(8,24,2): ch.add(chant(66 if k%4 else 61),k*BAR+20 if k%4 else k*BAR+28,.52)
cadence(16,23,.34,2)
SI=[(0,78,5),(6,79,2),(8,78,7),(16,85,4),(20,84,3),(24,81,3),(27,79,1.4),(28.5,78,3)]; SI2=[(0,78,5),(6,79,2),(8,81,3),(11.5,84,8),(20,85,2),(22,88,2),(24,90,7)]
for k in range(4): sir.add(line(SI2 if k==3 else SI,.075,.35,'sine'),(16+k*2)*BAR,.24,pan=.25)                          # the siren
for k in range(4): horns(RIFF if k%2==0 else ANS,16+k*2,.40)
for b in range(16,23): rage.add(np.zeros(8),b*BAR)
for i in range(16): mch.add(field(.3+.045*i),23*BAR+i,.55); 
for i in range(8): mch.add(field(.9),23*BAR+12+i/2,.4)
fx.add(sweep(16),23*BAR,.45)
# ============ 24-32  flag on the play: gravity switches off
PR=[(50,57,61,64,66),(50,57,61,64,68),(54,57,61,64,68),(49,56,59,63,64)]; RT=[26,26,30,25]       # Dmaj9, Dmaj9#11, F#m9, C#m9
for b in range(24,32):
    c=PR[(b-24)//2] if b<32 else PR[0]
    if b%2==0:
        for j,m in enumerate(c): pads.add(note('synth_choir',m,31*S,atk=.7,rel=1.2,oct=-3),b*BAR,.16,pan=(j-2)*.35); pads.add(note('string_ensemble_1',m+12,31*S,atk=.9,rel=1.2,det=7),b*BAR,.05,pan=(2-j)*.35)
        bb.add(e808(RT[(b-24)//2]+12,22,RT[(b-24)//2],.55,2.4),b*BAR,.62); kk.add(K,b*BAR,.6)
    for i,(s,j) in enumerate(((0,0),(3,2),(6,4),(8,3),(11,1),(14,4))): gt.add(note('electric_guitar_clean',c[j]+12,3*S,rel=.5,oct=-5),b*BAR+s,.30,pan=.5*(-1)**i); gt.add(note('electric_guitar_clean',c[j]+12,3*S,rel=.5,oct=-5)[:,::-1],b*BAR+s-3,.10,pan=-.5*(-1)**i)
ME=[(0,73,5),(6,76,2),(8,78,7),(16,80,3),(19,81,4),(24,80,2),(26,78,2),(28,76,3.5),(32,73,3),(36,76,3),(40,78,3),(43,81,6),(52,85,4),(57,83,2),(59,81,4),(64,80,7),(72,78,2),(75,76,2),(78,73,8),(88,68,3),(92,71,3),(96,75,6),(104,76,3),(108,75,3),(112,71,8)]
VP=[(0,'o'),(5,'a'),(8,'e'),(14,'o'),(16,'a'),(23,'e'),(28,'o'),(34,'u'),(40,'a'),(48,'e'),(52,'a'),(62,'o'),(66,'e'),(76,'a'),(84,'o'),(92,'u'),(98,'a'),(108,'e'),(118,'o')]
v=line(ME,.05,.30); vx.add(talk(v,VP),24*BAR,.42); vx.add(talk(line([(s,m-12,d) for s,m,d in ME],.07,.2),VP),24*BAR,.30,pan=-.5); vx.add(talk(line([(s,m+(3 if m in (73,78,85,75) else 4 if m in (76,81) else 5),d) for s,m,d in ME[8:]],.06,.25),VP),24*BAR,.16,pan=.6)
hats(28,32,.13); cadence(30,32,.22)
for i in range(6): mch.add(bassline(4,.8),31*BAR+10+i,.5+.08*i)
fx.add(sweep(32),30*BAR,.34)
# ============ 32-48  blitz: everything double, one semitone up, no warning
hit(32,1.1); U=1
AR=[66,73,69,73,78,73,67,73,66,73,69,76,72,73,67,61]
def arp(b0,b1,g):
    for b in range(b0,b1):
        for s in range(16):
            m=AR[s]+U+(12 if (b%4==3 and s>=8) else 0); n=int(.2*SR); t=np.arange(n)/SR; o=np.zeros((2,n))
            for c in (0,1): x=sum(2*((t*hz(m)*2**(d/1200)+rng.random())%1)-1 for d in (-19,-11,-4,3,12,21))/6; o[c]=flt(x,'low',7000)*np.exp(-t/.025)+flt(x,'low',2300)*np.exp(-t/.07)
            rage.add(o*np.minimum(1,t/.001)*np.clip((.2-t)/.02,0,1),b*BAR+s,g*(1 if s%3==0 else .72),pan=.35*np.sin(s*.8))
arp(32,48,.40)
KB=[(0,3,6,11,14),(0,2,6,10,13),(0,3,6,11,14),(0,4,6,10,12,14)]; BB_=[[(0,3,0,None),(3,3,0,None),(6,5,0,None),(11,3,0,12),(14,2,0,None)],[(0,2,0,None),(2,4,0,None),(6,4,3,None),(10,3,1,None),(13,3,0,-5)]]; RB=[31,31,34,29]
trap(32,47,KB,BB_,RB,1.0,1.); hats(32,48,.27,'b')
for k in range(4): horns([(s,m+U,d,*z) for s,m,d,*z in ((0,66,1.2),(1.5,66,1.2),(3,66,2),(24,67,1.2),(25.5,69,1.2),(27,72,4,9))],32+k*4,.46); horns([(s,m+U,d,*z) for s,m,d,*z in ((0,66,1.2),(1.5,66,1.2),(3,66,2),(16,73,1.3),(17.33,72,1.3),(18.67,69,1.3),(20,67,1.3),(21.33,66,1.3),(22.67,61,1.3),(24,54,6,7))],34+k*4,.46)
for b in range(32,48):
    ch.add(chant(66+U,1.6),b*BAR+12,.50)
    if b%4==3: ch.add(chant(73+U,1.2),b*BAR+14,.5)
for b in range(40,48): 
    for s,m,d in ((0,42,6),(8,43,3),(12,40,3)) if b%2 else ((0,42,14),): gt.add(np.tanh(note('overdriven_guitar',m+U,d*S,atk=.004,rel=.2)*1.6)*.5,b*BAR+s,.38,pan=-.55); gt.add(np.tanh(note('overdriven_guitar',m+7+U,d*S,atk=.004,rel=.2,det=9)*1.6)*.5,b*BAR+s,.32,pan=.55)
for k in range(4): sir.add(line([(s,m+U,d) for s,m,d in (SI2 if k%2 else SI)],.06,.4,'sine'),(40+k*2)*BAR,.20,pan=-.25)
cadence(47,48,.75,2); fx.add(sweep(16),47*BAR,.4)
# ============ 48-60  overtime: the band, the siren, the voice, all at once
hit(48,1.2); U=0; trap(48,59,KA,BA,RA,1.0); hats(48,60,.28); cadence(48,59,.46,2,9)
for k in range(6): horns(ANS if k%2 else RIFF,48+k*2,.44); 
for k in range(3): horns([(s,m-7 if m>66 else m+5,d) for s,m,d,*z in RIFF],52+k*2,.17,layers=(('french_horn',0,.9),('brass_section',0,.5)))
v2=[(0,78,3),(4,81,2),(6,78,2),(8,76,6),(16,78,2),(18,81,2),(20,85,5),(26,84,1.5),(28,81,4)]
for k in range(5): vx.add(talk(line(v2,.05,.3),[(0,'a'),(6,'o'),(10,'e'),(18,'a'),(24,'e'),(30,'o')]),(50+k*2)*BAR,.36,pan=.1); vx.add(talk(line([(s,m-12,d) for s,m,d in v2],.06,.2),[(0,'o'),(10,'a'),(22,'e'),(30,'o')]),(50+k*2)*BAR,.24,pan=-.5)
for b in range(48,60): ch.add(chant(66),b*BAR+12,.45)
fx.add(sweep(16),59*BAR,.35)
# ============ 60-64  back down the tunnel
hit(60,.7,False); cadence(60,64,.5)
for b in (60,62): bz.add(note('trombone',42,30*S,atk=.02,rel=.6,bend=(0,.1,-5,1.8)),b*BAR,.6,pan=-.3); bz.add(note('tuba',30,30*S,atk=.02,rel=.6,bend=(0,.1,-5,1.8)),b*BAR,.6,pan=.2)
for k in range(3): fx.add(bed*np.minimum(1,np.minimum(np.arange(bed.shape[1]),np.arange(bed.shape[1])[::-1])/SR/.4),60*BAR+k*(bed.shape[1]/SR-.4)/S,.34)
# ---------------- the mix
door=curve([(0,1),(4,.85),(7.4,.25),(8,0),(60,0),(60.3,.6),(64,1)])         # 1 = you're still in the tunnel
def tunnel(x): return x*(1-door)+flt(x,'low',480,2)*door*1.5
Z=flt(bz.a,'high',70); Z=.55*Z+.62*fuzz(flt(Z,'band',[160,4200]),2.6); Z=Z+.0*Z; ZJ=jet(Z,.09); f=curve([(0,.8),(8,0),(15.9,0),(16,.45),(23,.7),(24,0),(48,.35),(60,.2),(64,.8)]); Z=tunnel(Z*(1-f)+ZJ*f)
M=tunnel(flt(mch.a,'high',55))*curve([(0,.75),(7.9,.75),(8,1),(47,1),(48,.72),(59,.72),(60,.8),(64,.75)]); H_=np.tanh(ch.a*1.2)*1.7; SIR=flt(sir.a,'low',5200); SIR=fuzz(SIR,1.6,.05); SIR=SIR+echo(SIR,3,.45,.4)
V=wow(vx.a,.0016,.5); V=np.tanh(V*1.4)*.8; V=V+echo(V,3,.5,.45); G=jet(wow(gt.a,.003,.37),.07,.003,.55)*curve([(0,1.7),(31,1.7),(32,1),(64,1)]); G=G+echo(G,6,.4,.3)
Rg=fuzz(rage.a,1.9,.08)*1.5; sw=np.interp(np.sin(2*np.pi*np.arange(T)/SR/(S*128)),[-1,1],[0,1]); Rg=flt(Rg,'low',1300)*(1-sw)*1.2+Rg*sw; Rg=Rg+echo(Rg,3,.35,.25,4200)
PD=flt(pads.a,'high',150)*1.6
env=np.abs(kk.a[0])+.7*np.abs(sn.a[0]); d=np.exp(-np.arange(int(.3*SR))/SR/.075); env=np.clip(fftconvolve(np.where(env>.5,env,0),d/d.sum()*3)[:T],0,1); duck=1-.45*env; kd=np.abs(kk.a[0]); kd=np.clip(fftconvolve(np.where(kd>.45,kd,0),d/d.sum()*4)[:T],0,1)
hall=verb(Z*.22+M*.30+H_*.75+SIR*.55+V*.60+G*.55+Rg*.10+PD*.6+fx.a*.22,3.6,240,5600); room=verb(sn.a*.5+M*.35,.9,300,7000,.004,8)
bass=np.repeat(flt(bb.a.mean(0,keepdims=True),'high',27),2,0)*(1-.72*kd)
HB=curve([(0,1.05),(16,1.05),(16.1,.9),(24,.9),(32,1.35),(48,1.35),(48.1,1),(64,1)]); VB=curve([(0,1.),(47,1.),(48,1.15),(64,1.15)]); mus=(Z*HB+H_*.80+SIR*.55+V*VB+G*.95+Rg*1.0+PD*.8+hall*.60)*duck; mus=flt(mus,'high',85)
mix=mus+bass*.70+kk.a*.62+sn.a*1.12+room*.55+M*.95*duck+ht.a*1.75+fx.a*.85
PARTS=dict(music=mus,bass=bass*.72,kick=kk.a*.62,snare=sn.a*1.12,line=M*.95,hats=ht.a*1.75,horns=Z*HB*duck,siren=SIR*.55*duck,voice=V*VB*duck,rage=Rg*1.0*duck,chant=H_*.8*duck,guitar=G*.95*duck,pads=PD*.8*duck,fx=fx.a*.85)
# ---------------- hands on the record: stutters, reverses, dead stops
def chop(b,s,ln,sl):      # repeat the first slice over and over
    i=int((b*BAR+s)*S*SR); n=int(ln*S*SR); k=int(sl*S*SR); z=mix[:,i:i+k].copy(); e=np.minimum(1,np.minimum(np.arange(k),np.arange(k)[::-1])/40.); z*=e
    for q in range(0,n,k): w=min(k,n-q); mix[:,i+q:i+q+w]=z[:,:w]
def back(b,s,ln): i=int((b*BAR+s)*S*SR); n=int(ln*S*SR); z=mix[:,i:i+n][:,::-1].copy(); e=np.minimum(1,np.minimum(np.arange(n),np.arange(n)[::-1])/200.); mix[:,i:i+n]=z*e
def mute(b,s,ln,keep=.0): i=int((b*BAR+s)*S*SR); n=int(ln*S*SR); e=np.ones(n)*keep; q=min(200,n//2); e[:q]=np.linspace(1,keep,q); e[-60:]=np.linspace(keep,1,60); mix[:,i:i+n]*=e
def stop(b,steps):
    e=bar(b); n=int(steps*S*SR); a=e-n; u=np.arange(n)/n; q=np.minimum(a+np.cumsum((1-u)**1.5),T-2); j=q.astype(int); f=q-j; mix[:,a:e]=(mix[:,j]*(1-f)+mix[:,j+1]*f)*np.clip((1-u)*6,0,1)
mute(7,12,4,.0); fxw=whistle(.5); i=int((7*BAR+12.6)*S*SR); mix[:,i:i+len(fxw)]+=fxw*.10          # silence, one whistle, then the drop
chop(11,12,4,1); back(15,12,3); mute(15,15,1); chop(19,8,4,1.3333); chop(19,12,4,.5); stop(24,10)
mute(31,14,2); chop(35,12,4,.75); chop(39,8,8,2); mute(39,15,1); chop(43,12,2,.5); chop(43,14,2,.25); stop(48,5); chop(51,12,4,1); back(55,8,6); mute(55,14,2); stop(60,4)
loop=mix[:,:N].copy(); loop[:,:T-N]+=mix[:,N:]; loop=flt(np.concatenate([loop[:,-SR:],loop],1),'high',27)[:,SR:]
pk=np.percentile(np.abs(loop[:,bar(8):bar(60)]),99.5); y=np.tanh(loop/pk*1.15)
def limit(y,c,look=.004,rel=.07):
    n=int(look*SR); up=resample_poly(y,4,1,axis=1); p=np.abs(up).max(0)[:y.shape[1]*4].reshape(-1,4).max(1); g=minimum_filter1d(np.minimum(1,c/np.maximum(p,1e-9)),2*n+1,mode='wrap').tolist(); a=float(np.exp(-1/(rel*SR))); o=[0.]*len(g); v=1.
    for rnd in (0,1):
        for k,q in enumerate(g): v=q if q<v else q+(v-q)*a; o[k]=v
    o=np.array(o); w=np.hanning(n+2)[1:-1]; w/=w.sum(); o=np.convolve(np.concatenate([o[-n:],o,o[:n]]),w,'same')[n:-n]; return y*np.minimum(o,1)
y=limit(y,.75); np.save('band.npy',y.astype('f4'))
for a,b_ in ((8,16),(16,23),(24,32),(32,40),(48,59)): print(a,b_,{k:round(float(20*np.log10(np.sqrt((x[:,bar(a):bar(b_)]**2).mean())/pk+1e-9)),1) for k,x in PARTS.items()})
out=np.concatenate([y,y[:,:int(2*SR)]*np.linspace(1,0,int(2*SR))**1.5],1); subprocess.run(['ffmpeg','-y','-v','error','-f','f32le','-ar',str(SR),'-ac','2','-i','-','-b:a','192k','Dime_Fourth_and_Forever_beat.mp3'],input=out.T.astype('<f4').tobytes(),check=True); print(round(N/SR,1),'s')
