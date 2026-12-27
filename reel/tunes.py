# makes the three edit tracks (D minor, 146 bpm, like the Dudefest groove): hype, clutch, loss.  python3 reel/tunes.py
import numpy as np, subprocess, os
from scipy.signal import butter, sosfilt, fftconvolve
SR=44100; B=60/146; rng=np.random.default_rng(7); here=os.path.dirname(os.path.abspath(__file__))
def f(n): return 440*2**((n-69)/12)
def env(n,a,d,p=1.0): t=np.arange(n)/SR; return np.minimum(1,t/max(a,1e-4))*np.exp(-t/d)**p
def filt(x,k,fc,o=2): return sosfilt(butter(o,np.clip(fc,20,SR/2-500) if np.isscalar(fc) else fc,k,fs=SR,output='sos'),x)
class Mix:
    def __init__(s,beats): s.n=int((beats*B+2.2)*SR); s.dry=np.zeros((2,s.n)); s.wet=np.zeros((2,s.n)); s.duck=np.ones(s.n)
    def add(s,x,beat,g=1,pan=0,wet=0,bus=None):
        i=int(beat*B*SR); 
        if i<0: x=x[-i:]; i=0
        m=min(len(x),s.n-i)
        if m<=0: return
        l,r=np.cos((pan+1)*np.pi/4)*1.2*g,np.sin((pan+1)*np.pi/4)*1.2*g
        for c,k in ((0,l),(1,r)):
            s.dry[c,i:i+m]+=x[:m]*k
            if wet: s.wet[c,i:i+m]+=x[:m]*k*wet
    def out(s,name):
        ir=np.stack([rng.normal(size=int(1.6*SR)) for _ in range(2)])*np.exp(-np.arange(int(1.6*SR))/SR/0.42); ir=np.stack([filt(q,'low',6000) for q in ir]); ir/=np.sqrt((ir**2).sum())
        y=s.dry+np.stack([fftconvolve(s.wet[c],ir[c])[:s.n] for c in (0,1)])*0.9; y=np.stack([filt(q,'high',28) for q in y]); y/=np.percentile(np.abs(y),99.7); y=np.tanh(y*1.25)*0.94
        fo=int(1.2*SR); y[:,-fo:]*=np.linspace(1,0,fo)**1.5; w=(y.T*32767).astype('<i2').tobytes(); p=os.path.join(here,name+'.mp3'); subprocess.run(['ffmpeg','-y','-v','error','-f','s16le','-ar',str(SR),'-ac','2','-i','-','-b:a','112k',p],input=w,check=True); print(name,round(s.n/SR,1),'s',os.path.getsize(p)//1024,'KB')
def kick(g=1.0,L=0.42,hard=2.6): n=int(L*SR); t=np.arange(n)/SR; ph=2*np.pi*np.cumsum(46+190*np.exp(-t/0.028)+60*np.exp(-t/0.09))/SR; x=np.sin(ph)*np.exp(-t/0.17); x[:300]+=rng.normal(size=300)*np.linspace(.5,0,300); return np.tanh(x*hard)*g
def sub(n0,beats,g=1.0,n1=None,drive=2.2): n=int(beats*B*SR); t=np.arange(n)/SR; fr=np.full(n,f(n0)); 
def b808(n0,beats,g=1.0,n1=None,drive=2.4):
    n=int(beats*B*SR); t=np.arange(n)/SR; k=np.zeros(n) if n1 is None else np.clip((t/t[-1]-0.45)/0.3,0,1)*(n1-n0); x=np.sin(2*np.pi*np.cumsum(f(n0+k)*(1+0.6*np.exp(-t/0.02)))/SR); e=np.minimum(1,t/0.004)*np.minimum(1,(t[-1]-t)/0.02)*np.exp(-t/1.1); return np.tanh(x*drive)*e*g
def clap(g=1.0): n=int(0.32*SR); x=np.zeros(n); 
def snare(g=1.0):
    n=int(0.3*SR); t=np.arange(n)/SR; x=filt(rng.normal(size=n),'band',[900,7500])*np.exp(-t/0.075)
    for d in (0.011,0.022): k=int(d*SR); x[k:]+=0.55*filt(rng.normal(size=n-k),'band',[1100,6000])*np.exp(-t[:n-k]/0.02)
    return np.tanh((x+np.sin(2*np.pi*190*t)*np.exp(-t/0.05)*0.7)*1.8)*g
def hat(g=1.0,o=0.03): n=int(max(0.06,o*4)*SR); t=np.arange(n)/SR; return filt(rng.normal(size=n),'high',8200)*np.exp(-t/o)*g
def saw(fr,n,det=(0,)): t=np.arange(n)/SR; return sum(2*((t*fr*2**(d/1200)+i*0.37)%1)-1 for i,d in enumerate(det))/len(det)
def bell(n0,beats=0.5,g=1.0): # the phonk cowbell
    n=int((beats*B+0.12)*SR); t=np.arange(n)/SR; a=f(n0); x=np.sign(np.sin(2*np.pi*a*t))*0.55+np.sign(np.sin(2*np.pi*a*1.483*t))*0.45; return np.tanh(filt(x,'band',[a*0.8,min(9000,a*7)])*np.exp(-t/0.13)*2.2)*g
def stab(ns,beats,g=1.0,fc=3200): n=int(beats*B*SR); t=np.arange(n)/SR; x=sum(saw(f(k),n,(-14,-6,0,7,13)) for k in ns)/len(ns); return filt(x,'low',fc)*np.minimum(1,t/0.004)*np.minimum(1,(t[-1]-t)/0.03)*(0.45+0.55*np.exp(-t/0.16))*g
def pad(ns,beats,g=1.0,fc=1100): n=int(beats*B*SR); t=np.arange(n)/SR; x=sum(saw(f(k),n,(-9,-3,4,10)) for k in ns)/len(ns); return filt(x,'low',fc)*np.minimum(1,t/0.5)*np.minimum(1,(t[-1]-t)/0.4)*g
def pluck(n0,g=1.0,d=0.35): n=int(1.4*SR); t=np.arange(n)/SR; a=f(n0); return sum(np.sin(2*np.pi*a*h*t)*np.exp(-t/(d/h**0.7))/h**1.2 for h in (1,2,3,4,5))*np.minimum(1,t/0.002)*g
def hey(g=1.0,base=52): n=int(0.34*SR); t=np.arange(n)/SR; out=0
def chant(g=1.0,base=50):
    n=int(0.36*SR); t=np.arange(n)/SR; x=np.zeros(n)
    for k in range(5):
        s=saw(f(base+[0,0.2,-0.25,12.1,-0.1][k])*(1-0.12*np.minimum(1,t/0.3)),n) if False else saw(f(base+[0,0.2,-0.25,12.1,-0.1][k]),n); x+=s
    x+=rng.normal(size=n)*1.2; y=filt(x,'band',[480,760])+0.8*filt(x,'band',[1650,2300])+0.35*filt(x,'band',[2500,3300]); return np.tanh(y*1.1)*np.minimum(1,t/0.012)*np.exp(-np.maximum(0,t-0.12)/0.07)*g
def riser(beats,g=1.0): n=int(beats*B*SR); t=np.arange(n)/n; w=rng.normal(size=n); x=np.zeros(n); 
def rise(beats,g=1.0):
    n=int(beats*B*SR); u=np.arange(n)/n; w=rng.normal(size=n); parts=[filt(w,'band',[a,a*2]) for a in (400,1000,2200,4500)]; x=sum(p*np.exp(-((u*3-i)**2)*2) for i,p in enumerate(parts)); s=np.sin(2*np.pi*np.cumsum(180*2**(u*2.6))/SR); return (x*0.8+s*0.25)*u**1.8*g
def boom(g=1.0): n=int(1.8*SR); t=np.arange(n)/SR; x=np.sin(2*np.pi*np.cumsum(34+70*np.exp(-t/0.06))/SR)*np.exp(-t/0.55)+filt(rng.normal(size=n),'low',900)*np.exp(-t/0.18)*0.8; return np.tanh(x*2)*g
def crash(g=1.0): n=int(2*SR); t=np.arange(n)/SR; return filt(rng.normal(size=n),'high',4200)*np.exp(-t/0.5)*g
def rev(x): return x[::-1].copy()
LEAD=[(0,74),(0.75,74),(1.5,77),(2,74),(2.75,72),(3.25,74),(4,69),(4.75,72),(5.5,74),(6,77),(6.5,79),(7,77),(7.5,72)]
ROOT=[38,38,34,36]   # D D Bb C
def drop(m,b0,b1,lead=True,big=False):
    for b in range(b0,b1):
        k=b-b0; m.add(kick(1.0),b); 
        if k%4==3 and not (b==b1-1): m.add(kick(0.75,0.2),b+0.75)
        if k%2==1: m.add(snare(0.62),b,wet=0.12)
        for s in range(4): m.add(hat(0.17 if s%2 else 0.1),b+s/4,pan=0.25 if s%2 else -0.2)
        m.add(hat(0.17,0.1),b+0.5,pan=0.1)
        if k%8 in (6,7): 
            for s in range(3): m.add(hat(0.14),b+0.5+s/6,pan=-0.3+s*0.3)
    for b in range(b0,b1,4):
        r=ROOT[((b-b0)//4)%4]; m.add(b808(r,1.5,0.8),b); m.add(b808(r,0.9,0.75),b+1.75); m.add(b808(r,1.2,0.8,n1=r+(5 if ((b-b0)//4)%2 else -2)),b+2.75)
        ch={38:(62,65,69),34:(58,62,65),36:(60,64,67)}[r]
        for x in ((0.5,0.4),(1.5,0.4),(2.5,0.4),(3.25,0.3),(3.5,0.4)): m.add(stab([c+(12 if big else 0) for c in ch],x[1],0.3 if big else 0.22),b+x[0],pan=(-0.35 if x[0]%1==0.5 else 0.35),wet=0.18)
        if lead: 
            for h in (1,3): m.add(chant(0.3),b+h,wet=0.25)
    if lead:
        for b in range(b0,b1,8):
            for (t,n) in LEAD:
                if b+t<b1: m.add(bell(n+(0 if not big else 0),0.5,0.42),b+t,pan=0.05,wet=0.1); 
                if big and b+t<b1: m.add(bell(n+12,0.4,0.16),b+t,pan=-0.4,wet=0.2)
def hype():
    m=Mix(44)
    for b,n in ((0,74),(0.75,74),(1.5,77),(2,74)): m.add(filt(bell(n,0.5,0.5),'low',1400),b,wet=0.4)
    m.add(b808(38,2,0.7),0); m.add(boom(0.9),2,wet=0.3); m.add(rev(crash(0.35))[-int(2*B*SR):],0); m.add(pad((50,57,62,65),6,0.25,700),2)
    for b in (4,4.5,5,5.5,6,6.25,6.5,6.75,7,7.125,7.25,7.375): m.add(snare(0.2+0.05*(b-4)),b,wet=0.1)
    m.add(rise(4,0.55),4); m.add(chant(0.5),7.5,wet=0.4)
    m.add(boom(1.0),8); m.add(crash(0.4),8,wet=0.2); drop(m,8,28)
    m.add(boom(0.9),28,wet=0.4); m.add(pad((50,57,60,65),4,0.4,1200),28,wet=0.4); 
    for i,n in enumerate((74,77,81,86)): m.add(pluck(n,0.3),28+i,wet=0.5,pan=(-1)**i*0.4)
    m.add(rise(3,0.6),29); 
    for b in (30,30.5,31,31.25,31.5,31.75): m.add(snare(0.35),b)
    m.add(boom(1.1),32); m.add(crash(0.45),32,wet=0.2); drop(m,32,40,big=True)
    m.add(kick(1.1),40); m.add(boom(1.1),40,wet=0.5); m.add(stab((50,57,62,65,69),3,0.5,2600),40,wet=0.6); m.add(crash(0.4),40,wet=0.4); m.add(bell(74,1,0.4),42,wet=0.6); m.add(bell(86,1,0.25),43,wet=0.6); m.out('hype')
def clutch():
    m=Mix(48); CH=((50,57,62,65),(46,53,58,65),(53,57,60,65),(48,55,60,64))
    for i in range(4): m.add(pad(CH[i],4.4,0.42,600+250*i),i*4,wet=0.5)
    for b in range(0,16,2): m.add(kick(0.55,0.3,1.4),b); m.add(kick(0.35,0.3,1.4),b+0.4)
    for b in range(0,16):
        n=(74,69,77,74,70,65,74,77,72,69,77,81,76,72,79,84)[b]; m.add(pluck(n,0.34,0.5),b,wet=0.7,pan=0.4*(-1)**b); 
        if b>=8: m.add(pluck(n-12,0.2,0.4),b+0.5,wet=0.6,pan=-0.4*(-1)**b)
    for b in np.arange(8,14,1): m.add(hat(0.12),b+0.5)
    m.add(rise(6,0.7),9.5); 
    for b in list(np.arange(12,14,0.5))+list(np.arange(14,15.5,0.25)): m.add(snare(0.14+0.05*(b-12)),b,wet=0.2)
    m.add(boom(1.2),16,wet=0.2); m.add(crash(0.45),16,wet=0.3); drop(m,16,32,big=True)
    m.add(boom(1),32,wet=0.5); m.add(pad(CH[0],4,0.45,900),32,wet=0.5)
    for b in (32,32.4,34,34.4): m.add(kick(0.6,0.3,1.4),b)
    m.add(rise(3.5,0.7),32.5); m.add(boom(1.2),36); m.add(crash(0.45),36,wet=0.2); drop(m,36,44,big=True)
    m.add(boom(1.2),44,wet=0.6); m.add(stab((50,57,62,66,69,74),3.4,0.5,3000),44,wet=0.6); m.add(crash(0.4),44,wet=0.4); m.out('clutch')
def tuba(n0,beats,g=1.0): n=int(beats*B*SR); t=np.arange(n)/SR; vib=1+0.004*np.sin(2*np.pi*5*t); x=saw(f(n0),n)*0.6+np.sin(2*np.pi*np.cumsum(f(n0)*vib)/SR); return filt(np.tanh(x*1.3),'low',650)*np.minimum(1,t/0.02)*np.minimum(1,(t[-1]-t)/0.05)*g
def horn(n0,n1,beats,g=1.0): n=int(beats*B*SR); t=np.arange(n)/SR; u=t/t[-1]; fr=f(n0+(n1-n0)*np.clip((u-0.3)/0.7,0,1))*(1+0.012*np.sin(2*np.pi*5.5*t)*np.clip(u*2,0,1)); ph=np.cumsum(fr)/SR; x=(2*(ph%1)-1); wah=np.sin(2*np.pi*3.2*t)*0.5+0.5; return (filt(x,'band',[250,1100])*0.8+filt(x,'band',[900,2400])*wah*0.6)*np.minimum(1,t/0.04)*np.minimum(1,(t[-1]-t)/0.1)*g
def scratch(g=1.0): n=int(0.55*SR); t=np.arange(n)/SR; k=np.abs(np.sin(2*np.pi*3.4*t))*(1-t/0.6); w=filt(rng.normal(size=n),'band',[500,3800]); s=np.sin(2*np.pi*np.cumsum(300+1900*k)/SR); return np.tanh((w*k*1.6+s*k*0.7)*1.5)*np.minimum(1,(t[-1]-t)/0.05)*g
def loss():
    m=Mix(44); drop(m,0,4); 
    i=int(4*B*SR); m.dry[:,i:]=0; m.wet[:,i:]=0; m.add(scratch(1.2),4)
    # sneaky, sad and a bit silly: tuba oom-pah, plucked strings, a tired trombone
    for b in range(8,40,4):
        r=(38,34,41,33)[((b-8)//4)%4]; m.add(tuba(r,0.8,0.75),b); m.add(tuba(r+7 if r!=33 else 40,0.8,0.65),b+2); ch={38:(62,65,69),34:(58,62,65),41:(60,65,69),33:(57,61,64)}[r]
        for o in (1,3): 
            for c in ch: m.add(pluck(c,0.2,0.12),b+o,wet=0.25)
        for o in (1,3): m.add(hat(0.12),b+o)
        m.add(snare(0.12),b+3.5)
    MEL=[(8,74,1.4),(9.5,72,.5),(10,70,1.4),(11.5,69,.5),(12,70,1.9),(14,74,.9),(15,69,.9),(16,72,1.4),(17.5,70,.5),(18,69,1.9),(20,64,1.4),(21.5,65,.5),(22,69,1.9)]
    for o in (0,16):
        for b,n,l in MEL:
            m.add(horn(n-12,n-12-(0.25 if l<1.5 else 0.7),l,0.5 if o==0 else 0.55),b+o,pan=0.15,wet=0.35)
            if o: m.add(pluck(n+12,0.2,0.2),b+o,pan=-0.4,wet=0.4)
    for j,(n,l) in enumerate(((62,1),(61,1),(60,1),(59,2.8))): m.add(horn(n,n-(0.3 if j<3 else 2.4),l,0.9),40+j-0.0 if j<3 else 43-0.0,wet=0.4) if j<3 else m.add(horn(n,n-2.4,2.6,1.0),43-0.0,wet=0.45)
    m.out('loss')
hype(); clutch(); loss()
