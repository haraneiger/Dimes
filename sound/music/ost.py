# Dime soundtrack: four pieces, one motif (C Eb D Ab), C minor. Original.
import sys
src=open('band.py').read().split("K,C=kick(),crack()")[0]; exec(src)
r=np.random.default_rng(21); B={}
def setup(bpm,bars,tail=5):
    global S,N,T,B,BARS; S=60/bpm/4; BARS=bars; N=int(round(bars*16*S*SR)); T=N+int(tail*SR); B={}
def bus(n):
    if n not in B: B[n]=Bus()
    return B[n]
def put(n,x,step,g=1,pan=0,sh=0): bus(n).add(x,step,g,pan,sh)
def play(n,i,seq,b0,g=1,atk=.003,rel=.25,pan=0,hum_=.006,bend=None):
    for s,m,d,*v in seq:
        for k in (m if isinstance(m,tuple) else (m,)): put(n,note(i,k,d*S,atk=atk,rel=rel,bend=bend),b0*16+s,g*(v[0] if v else 1)*r.uniform(.93,1.05),pan,abs(r.normal())*hum_)
# ---- drums
def kick2(): n=int(.3*SR); t=np.arange(n)/SR; x=np.sin(2*np.pi*np.cumsum(48+190*np.exp(-t/.013)+60*np.exp(-t/.05))/SR)*np.exp(-t/.085); return np.tanh((x+flt(r.normal(size=n),'band',[1800,7000])*np.exp(-t/.004)*.6)*2.4)
def snare(tone=196,dec=.075,cl=.8):
    n=int(.35*SR); t=np.arange(n)/SR; o=np.zeros((2,n))
    for c in (0,1):
        o[c]=flt(r.normal(size=n),'high',1700)*np.exp(-t/dec)*.75+flt(r.normal(size=n),'band',[900,3500])*np.exp(-t/.03)*.9
        for d in (.0,.010,.019): i=int((d+.0011*c)*SR); o[c,i:]+=flt(r.normal(size=n),'band',[1000,6000])[:n-i]*np.exp(-t[:n-i]/.006)*cl
    b=np.sin(2*np.pi*np.cumsum(tone*(1+.9*np.exp(-t/.009)))/SR)*np.exp(-t/.05)*1.1; return np.tanh((o+b)*1.5)
def e8(m,steps,to=None,dr=2.2,h=.3):
    n=int(steps*S*SR); t=np.arange(n)/SR; k=np.full(n,float(m))
    if to is not None: u=np.clip((t/t[-1]-.5)/.22,0,1); k+=(to-m)*u*u*(3-2*u)
    p=2*np.pi*np.cumsum(hz(k)*(1+2*np.exp(-t/.010)))/SR; e=np.minimum(1,t/.0015)*np.clip((t[-1]-t)/.025,0,1)*(.3*np.exp(-t/.08)+.7*np.exp(-t/1.1)); return np.tanh(np.sin(p)*e*dr)+h*flt(np.tanh(np.sin(p)*e*8),'band',[130,1400])
def stomp():
    n=int(.7*SR); t=np.arange(n)/SR; o=np.zeros((2,n))
    for q in range(9):
        i=int(abs(r.normal())*.010*SR); p=r.uniform(-.8,.8); f=r.uniform(55,85); a=np.sin(2*np.pi*np.cumsum(f*(1+1.2*np.exp(-t/.015)))/SR)*np.exp(-t/.10)+flt(r.normal(size=n),'low',900)*np.exp(-t/.03)*1.2; o[0,i:]+=a[:n-i]*np.sqrt(1-p); o[1,i:]+=a[:n-i]*np.sqrt(1+p)
    return np.tanh(o*.3)
def claps():
    n=int(.4*SR); t=np.arange(n)/SR; o=np.zeros((2,n))
    for q in range(16):
        i=int(abs(r.normal())*.012*SR); p=r.uniform(-.9,.9); f=r.uniform(900,1700); a=flt(r.normal(size=n),'band',[f,f*3])*np.exp(-t/r.uniform(.008,.02)); o[0,i:]+=a[:n-i]*np.sqrt(1-p); o[1,i:]+=a[:n-i]*np.sqrt(1+p)
    return np.tanh(o*.6)
def hats2(b0,b1,rolls=(3,7),every=2,n='hats'):
    for b in range(b0,b1):
        q=(b-b0)%8
        for s in range(0,16,every):
            if q in rolls and s>=12: continue
            put(n,hat(.016),b*16+s,(1 if s%4==0 else .55)*r.uniform(.88,1.08),.1)
        if q in rolls:
            k=8 if q==3 else 12
            for i in range(k): put(n,hat(.012,1+(.25 if q==3 else -.2)*i/k),b*16+12+4*i/k,.45+.5*i/k,-.45+.9*i/k)
        if q in(1,5):
            for i in range(3): put(n,hat(.012),b*16+6+i*2/3,.6,-.25)
        if q%4==2: put(n,hat(.12),b*16+14,.55,-.2)
def drums(b0,b1,kp,sp,sn_,kk_='kick'):
    for b in range(b0,b1):
        q=(b-b0)%len(kp)
        for s in kp[q]: put(kk_,KK,b*16+s)
        for s in sp: put('snare',sn_,b*16+s)
        if (b-b0)%8==7: put('snare',sn_,b*16+14,.45); put('snare',sn_,b*16+15,.6)
def bass(b0,b1,pat,**k):
    for b in range(b0,b1):
        for s,d,m,to in pat[(b-b0)%len(pat)]: put('bass',e8(m,d,to,**k),b*16+s)
def act(x):
    f=int(.04*SR); m=x.shape[1]//f; e=(x[:,:m*f].reshape(2,m,f)**2).mean((0,2)); p=e.max(); return 10*np.log10(e[e>p*1e-3].mean()+1e-12) if p>0 else -99
def master(name,want,send,revs,duckby=None,loop=True,lufs=.25,edits=()):
    X={}
    for k,v in B.items(): X[k]=v.a*10**((want[k]-act(v.a))/20)
    w=np.zeros((2,T))
    for k,g in send.items(): w+=X[k]*g
    w=verb(w,*revs)
    kv=np.zeros(T)
    if duckby:
        env=np.abs(X[duckby]).max(0); h=int(.02*SR); on=np.flatnonzero((env[1:]>.05)&(env[:-1]<=.05)); last=-9e9
        for i in on:
            if i-last>.09*SR: n=min(int(.2*SR),T-i); kv[i:i+n]=np.maximum(kv[i:i+n],np.exp(-np.arange(n)/SR/.07)); last=i
    d=1-.4*kv; y=w*d
    for k,v in X.items(): y=y+(v if k in('kick','snare','hats','stomp','claps','fx','toms','line') else v*(1-.55*kv) if k=='bass' else v*d)
    for a,b_ in edits:                       # clean drop-outs
        i,j=int(a*S*SR),int(b_*S*SR); f=int(.012*SR); g=np.zeros(j-i); g[:f]=np.linspace(1,0,f); y[:,i:j]*=g
    if loop: y[:,:T-N]+=y[:,N:]; y=y[:,:N]
    y=flt(y,'high',28); L=np.sqrt(np.sort((y**2).mean(0).reshape(-1)[:len(y[0])//2205*2205].reshape(-1,2205).mean(1))[-len(y[0])//4410:].mean()); y*=lufs/L; y=np.tanh(y*1.1)/1.02
    e=minimum_filter1d(np.minimum(1,.82/np.maximum(np.abs(y).max(0),1e-6)),353); e=np.convolve(np.pad(e,(150,150),mode='edge'),np.hanning(301)/np.hanning(301).sum(),'valid'); y*=e
    if not loop: k=min(int(1.2*SR),y.shape[1]//3); y[:,-k:]*=np.linspace(1,0,k)
    db=lambda z:round(float(20*np.log10(np.sqrt((z**2).mean())+1e-9)),1); hp=flt(y,'high',300,4); q=y.shape[1]//8
    print(name,round(y.shape[1]/SR,2),'s | full',[db(y[:,i*q:(i+1)*q]) for i in range(8)],'phone',[db(hp[:,i*q:(i+1)*q]) for i in range(8)],'limit',round(float(e.min()),2),'seam',round(float(np.abs(y[:,0]-y[:,-1]).max()),3))
    y*=.88; np.save(name+'.npy',y.astype('f4')); p=subprocess.Popen(['ffmpeg','-v','error','-y','-f','f32le','-ar','44100','-ac','2','-i','-','-b:a','256k',f'Dime_{name}.mp3'],stdin=subprocess.PIPE); p.communicate(y.T.astype('<f4').tobytes())
KK,SN=kick2(),snare(); roar=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i','/home/claude/dimes/sound/roar.mp3','-f','f32le','-ar','44100','-ac','2','-'],capture_output=True).stdout,'<f4').reshape(-1,2).T
M1=[(0,72,3),(3,75,3),(6,74,4),(12,68,4)]; M2=[(0,72,3),(3,75,3),(6,74,4),(12,67,4)]
CHD=dict(C=(36,(60,63,67)),A=(32,(60,63,68)),F=(29,(60,65,68)),G=(31,(59,62,65)),B=(34,(58,62,65)))
PROG='CAFG'*4+'FCAG'+'CAFG'+'CAFG'*2+'ABCG'+'CAFG'*3
MO=[(0,72,3),(3,75,3),(6,74,5)]
RH={0:MO+[(12,68,4)],1:MO+[(12,67,4)],2:[(0,72,3),(3,75,3),(6,77,5),(12,74,2),(14,72,2)],3:[(0,71,6),(6,67,4),(11,65,1),(12,67,3)],
4:MO+[(12,68,4)],5:[(0,67,8),(10,75,1,.7),(11,74,1,.7),(12,72,3)],6:[(0,72,3),(3,77,3),(6,75,5),(12,68,4)],7:[(0,67,4),(6,71,2),(8,74,2),(10,77,2),(12,79,4)],
8:MO+[(10,87,2,.45),(12,86,3,.45)],9:[(2,84,2,.6),(4,80,2,.65),(6,75,2,.7),(8,72,6)],10:[(0,72,3),(3,75,3),(6,74,3),(9,77,3),(12,80,4)],11:[(0,79,3),(3,77,1),(4,74,2),(6,71,6),(14,67,1,.6),(15,71,1,.7)],
12:[(0,75,6),(6,74,2),(8,72,4),(13,67,1,.6),(14,72,2,.7)],13:[(0,75,6),(6,77,2),(8,79,6)],14:[(0,80,4),(4,79,2),(6,77,4),(10,75,2),(12,74,4)],15:[(0,74,3),(3,71,3),(6,67,3),(9,71,1,.7),(10,74,1,.8),(11,77,1,.9),(12,83,4)],
16:[(0,84,4),(4,80,2),(6,77,6),(13,75,1,.6),(14,77,2,.7)],17:[(0,79,4),(4,75,2),(6,72,6),(12,(72,75),3,.7)],18:[(0,(72,80),3),(3,79,1,.7),(4,75,2),(6,72,4),(10,68,2),(12,72,4)],19:[(0,71,2),(2,74,2),(4,77,2),(6,80,2),(8,79,6)],
24:[(0,60,3),(3,63,3),(6,62,5),(12,56,4)],25:[(0,60,3),(3,63,3),(6,62,4),(10,79,1,.55),(11,80,1,.6),(12,79,3,.6)],26:[(0,(60,72),3),(3,(63,75),3),(6,(65,77),5),(12,(68,80),4)],27:[(0,(67,79),4),(5,77,1,.7),(6,74,2),(8,71,2),(10,68,2),(12,67,4)],
28:[(0,(72,84),3),(3,(75,87),3),(6,(74,86),3),(9,84,1,.7),(10,79,2),(12,(68,80),4)],29:[(0,(72,84),2),(2,80,1,.6),(3,(75,87),3),(6,(74,86),2),(8,84,1,.7),(9,80,1,.7),(10,75,2),(12,72,4)],30:[(0,(77,89),3),(3,(75,87),3),(6,(72,84),4),(10,80,1,.7),(11,79,1,.7),(12,77,4)],31:[(0,79,1),(1,77,1,.8),(2,74,1,.8),(3,71,1,.8),(4,67,3),(8,71,1,.7),(9,74,1,.8),(10,77,1,.9),(11,80,1),(12,(71,83),4)],
32:[(0,(75,84),6),(6,82,2),(8,80,4),(12,79,2),(14,75,2)],33:[(0,(74,82),6),(6,80,2),(8,77,6),(14,74,2)],34:[(0,(75,79),4),(4,77,2),(6,75,2),(8,74,2),(10,72,5)],35:[(0,71,3),(3,74,3),(6,77,2),(8,(74,80),2),(10,(74,79),6)],
44:MO+[(12,68,4)],45:[(0,72,3),(3,75,3),(6,74,9)],46:[(0,68,6),(8,65,6)],47:[(0,67,8),(10,71,2),(12,74,2)]}
for i,q in enumerate(((60,67,72,75,79,75,74,67),(56,63,68,72,79,75,72,63),(53,60,68,72,77,75,72,68),(55,62,67,71,74,77,79,83))): RH[20+i]=[(2*k,m,5,.55+.05*k*(i==3)+(.2 if k==0 else 0)) for k,m in enumerate(q)]
SH=[((0,2,3,5,6,8,10,11,13,14),(0,2,3,4,3,5,4,3,2,1)),((0,1,2,4,6,7,8,10,12),(5,4,3,2,4,3,2,1,3)),((2,3,4,6,8,9,10,12,14),(1,2,3,5,4,3,2,3,4)),((0,2,4,5,6,7,8,9,10,11,12),(0,1,2,3,4,3,4,5,4,5,6))]
for b in range(36,44):
    t=CHD[PROG[b]][1]; e=[x+12*o for o in (0,1,2) for x in t]; st,ix=SH[(b*3+b//4)%4]; RH[b]=[(p,e[i]+(12 if b>=40 and k==0 else 0),2.5,.62+.3*(p%8==0)) for k,(p,i) in enumerate(zip(st,ix))]
def left(b):
    m,t=CHD[PROG[b]]; m+=12
    if b in(0,1,2,3,44,45,46,47) or b in(9,17): return [(0,(m,m+12),14,.6)]
    if 20<=b<24: return [(0,m,15,.7)]
    if 12<=b<20: return [(0,m,4,.6),(3,m+7,3,.45),(6,m+12,4,.5),(10,m+(16 if PROG[b] in'AGB' else 15),5,.5)]
    if 28<=b<36: return [(0,(m,m+12),5,.75),(6,(m,m+12),3,.55),(11,(m+7,),4,.5)] if b%2==0 else [(0,(m,m+12),3,.75),(3,m+7,2,.5),(7,(m,m+12),6,.6)]
    if 36<=b<44: return [(0,(m,m+12),10,.6)]
    return [(0,(m,m+12),9,.62),(10,m+7,5,.45)] if b%2==0 else [(0,(m,m+12),14,.62)]
def menu():
    setup(140,48)
    for b in range(48):
        play('piano','acoustic_grand_piano',RH[b],b,.62 if 36<=b<44 else .95,rel=.45,pan=-.08); play('piano','acoustic_grand_piano',left(b),b,1,rel=.5,pan=.12)
    for b in list(range(12,24))+list(range(28,44)):
        m,t=CHD[PROG[b]]; play('strings','tremolo_strings',[(0,t,15.5)],b,1,atk=.12,rel=.25,pan=.25); play('strings','string_ensemble_1',[(0,m+12,15.5,.9)],b,1,atk=.1,rel=.25,pan=-.25)
    for b in range(36,44): play('stab','string_ensemble_1',[(0,(60,72),2),(3,(63,75),2),(6,(62,74),5),(12,(56,68) if b%2==0 else (55,67),3)],b,1,atk=.004,rel=.12,pan=.3)
    SP={0:[(0,9),(10,6)],1:[(0,6),(7,4),(11,5,12)],2:[(0,10),(11,5)],3:[(0,6),(6,5),(12,4,12)]}; KP=[(0,10),(0,7,11),(0,11),(0,6,12)]
    for a,b in ((4,20),(24,44)):
        for x in range(a,b):
            m=CHD[PROG[x]][0]
            for s,d_,*to in SP[(x-a)%4]: put('bass',e8(m,d_,m+to[0] if to else None),x*16+s)
        drums(a,b,KP,(8,),SN); hats2(a,b)
    put('bass',e8(36,30,24),20*16,.9); put('fx',crash(.8),4*16); put('fx',crash(.8),24*16); put('fx',crash(.8),36*16,.8)
    master('Menu_Theme',dict(piano=-14.5,strings=-23,stab=-18,bass=-14.5,kick=-10.5,snare=-13.5,hats=-24,fx=-29),dict(piano=.22,strings=.3,stab=.3,snare=.07),(2.4,300,5000),'kick',edits=((62,64),(382,384),(574,576)))
def anthem():
    setup(160,26,1.5); st,cp=stomp(),claps()
    def chantm(b0,b1,g=1):
        for b in range(b0,b1,2):
            for s,m,d in ((0,60,3),(3,63,3),(6,62,6),(16,60,3),(19,63,3),(22,(55,56,56,55)[(b-b0)//2%4],7)): put('chant',chant(m+12,d*.85),b*16+s,g); put('chant',chant(m,d*.85),b*16+s,g*.8)
    def tom(k,v=1.): n=int(.6*SR); t=np.arange(n)/SR; f=(165,128,98,74)[k]; return np.tanh((np.sin(2*np.pi*np.cumsum(f*(1+.55*np.exp(-t/.02)))/SR)*np.exp(-t/(.13+.05*k))+flt(r.normal(size=n),'band',[400,4000])*np.exp(-t/.012)*.4)*1.8)*v
    def hitz(b,txt,g=1.):          # one line of 16 per instrument: S stomp, C clap, 1-4 toms, F/f field snare, R ruff
        for row in txt.split('|'):
            for s,c in enumerate(row):
                p=b*16+s
                if c=='S': put('stomp',st,p,g)
                if c=='s': put('stomp',st,p,g*.55)
                if c=='C': put('claps',cp,p,g)
                if c=='c': put('claps',cp,p,g*.5)
                if c in'1234': put('toms',tom(int(c)-1),p,g*r.uniform(.85,1.05),(-.5,-.15,.2,.5)[int(c)-1])
                if c=='F': put('line',field(1.),p,g)
                if c=='f': put('line',field(.42),p,g)
                if c=='R':
                    for z in range(4): put('line',field(.35+.12*z),p+z/4,g)
    BUILD=['S...............','S.....S.........','S.....S.....s...|........C.......','S.....S...s.....|........C.....c.','S..S..S...s.....|........C.....c.|............4.4.',
           'S..S..S...S.....|....c...C...c.c.|4.....3.....2.21','S.S.S.S.S.S.S.S.|....C.......C...|f.ffF.fff.ffF.RR','S.......S...S.S.|........C...C.C.|4.4.3.3.2.2.....|ffffFfffFfffRR..']
    for b,x in enumerate(BUILD): hitz(b,x,.38+.085*b)
    chantm(2,8,.55); 
    for b in range(4,8,2): play('choir','choir_aahs',[(0,((48,60,67) if b==4 else (43,55,62)),31)],b,1,atk=.8,rel=.4)
    put('fx',sweep(32),6*16,.9)
    for b,x in {8:'S.....S.........|........C.......',9:'S.........S.....|........C.....c.',10:'S.....S....S....|........C.......',11:'S.........S.....|........C.......|..........3.44..',
        12:'S..S..S.........|........C.......|f..f..f...ff.f..',13:'S.........S.....|........C.....c.|..f..fF...f.F.f.',14:'S..S..S....S....|........C.......|f..f..f...ff.f..',
        16:'S.......S.......|....C.......C...|F.ffF.ffF.ffFfRf',17:'S..S......S.....|....C.......C...|F.fRF.ffF.fRF...',18:'S.......S.......|....C.......C.c.|F.ffF.ffF.ffFfRf|..............34',19:'S..S......S.....|....C.......C...|F.fRF.ff........|........1.2.3.4.',
        20:'S.....S.........|........C.......|4..4..3...4.4.3.',21:'S.........S.....|........C.....c.|4..4..3.......21',22:'S.....S...S.....|........C...C...|4..4..3...4.4.3.|f.ffF.ffF.ffFfRf'}.items(): hitz(b,x)
    hitz(15,'S...............|............C.C.|1.1.2.2.3.3.4.4.|FfRfFfRfFfRf....'); hitz(23,'S.......S.......|....C.......C.C.|1.12.23.34......|........FfffRRRR')
    chantm(8,15); chantm(16,24)
    R=[(48,36),(44,32),(41,29),(43,31)]
    for b in range(8,24):
        c,b8=R[((b-8)//2)%4]; q=(b-8)%2; solo=b==15
        play('choir','choir_aahs',[(0,(c,c+12,c+(16 if c in(44,43) else 15),c+19),1.5 if solo else 15.5)],b,1,atk=.05,rel=.3,pan=.2)
        for s,d in (((0,1.5),) if solo else ((0,5),(6,4),(12,3)) if q==0 else ((0,7),(10,5))): play('guitar','distortion_guitar',[(s,(c-12,c-5,c),d)],b,1,atk=.003,rel=.06,pan=-.5,hum_=.003); play('guitar','overdriven_guitar',[(s,(c-12,c-5,c),d)],b,.8,atk=.003,rel=.06,pan=.5,hum_=.008)
        for s,d,to in ((0,3,None),) if solo else ((0,6,None),(6,9,None)) if q==0 else ((0,9,None),(10,6,None)): put('bass',e8(b8,d,to),b*16+s)
        KX={8:(0,6),9:(0,10),10:(0,6,11),11:(0,7),12:(0,3,6),13:(0,10,11),14:(0,3,6,11),15:(0,),16:(0,6,8),17:(0,3,10),18:(0,6,8,14),19:(0,3),20:(0,6,10),21:(0,7,10),22:(0,3,6,10),23:(0,)}
        for s in KX[b]: put('kick',KK,b*16+s)
        for s in ((4,12) if 16<=b<20 else () if b==15 else (8,)): put('snare',LS,b*16+s)
        if b in(9,13,21): put('snare',LS,b*16+14,.35); put('snare',LS,b*16+5,.25)
        if b in(11,): put('snare',LS,b*16+12,.5); put('snare',LS,b*16+15,.6)
        if 20<=b: put('fx',hat(.10),b*16+2,.5); put('fx',hat(.10),b*16+10,.5)
        if b==23:
            for i in range(6): put('snare',LS,b*16+12+i*4/6,.35+.1*i)
        for s in range(0,16,4 if b<12 else 2): put('hats',hat(.05),b*16+s,.8 if s%4==0 else .5,.2)
        if b>=16: play('lead','overdriven_guitar',[(0,72,3),(3,75,3),(6,74,8)] if q==0 else [(0,72,3),(3,75,3),(6,(68,65,67,71)[((b-9)//2)%4],9)],b,1,rel=.15,pan=.1,bend=(-1,.06,0,.1))
    for b in (8,16,24): put('fx',crash(1.1),b*16)
    put('fx',roar,8*16-2,.55); put('fx',roar,24*16,.6); put('bass',e8(36,30,24),24*16); put('kick',KK,24*16); put('snare',LS,24*16); put('stomp',st,24*16); play('guitar','distortion_guitar',[(0,(36,43,48),18)],24,1,rel=.8); play('choir','choir_aahs',[(0,(48,60,63,67,72),20)],24,1.2,atk=.02,rel=1.2)
    master('Big_Game_Intro',dict(chant=-16.5,stomp=-14,claps=-16,choir=-22,guitar=-18,lead=-17,bass=-16,kick=-11.5,toms=-15.5,line=-19,snare=-12.5,hats=-28,fx=-25),dict(chant=.3,stomp=.22,toms=.2,line=.18,claps=.3,choir=.35,snare=.22,lead=.3,guitar=.08),(2.6,220,5200),'kick',loop=False,edits=((126.5,128),))
LS=snare(178,.13,.35)
def ragelead(seq,b0,g,up=0):
    for s,m,d in seq:
        n=int((d*S+.12)*SR); t=np.arange(n)/SR; o=np.zeros((2,n)); e=np.minimum(1,t/.002)*(.35+.65*np.exp(-t/.09))*np.clip((d*S+.1-t)/.1,0,1)
        for q,c in enumerate((-17,-9,-3,4,10,18)):
            f=hz(m+up+c/100); p=np.cumsum(f*(1+.03*np.exp(-t/.012)))/SR+r.random(); w=2*(p%1)-1+.5*np.sign(np.sin(np.pi*p*1.0)); o[q%2]+=w
        o=flt(np.tanh(o*e*.9),'low',6500); put('lead',o+.35*flt(o,'band',[1500,4000]),b0*16+s,g)
def rage():
    setup(150,42)
    A=[(0,72,2),(3,72,2),(6,75,2),(8,74,2),(11,72,2),(14,68,2),(16,67,2),(19,67,2),(22,72,2),(24,71,2),(27,74,2),(30,75,1.5)]
    A2=A[:6]+[(16,67,2),(19,67,2),(22,79,2),(24,77,2),(27,75,2),(30,74,1.5)]
    for b in range(0,42,2):
        if b in(18,): continue
        ragelead(A2 if b%8==6 else A,b,1)
        if b>=26 and b<40: ragelead(A,b,.35,12)
    W=[[(0,3,36,None),(3,7,36,None),(10,6,36,48)],[(0,6,31,None),(6,5,31,None),(11,5,34,None)],[(0,3,36,None),(3,7,36,None),(10,6,36,None)],[(0,6,31,None),(6,4,31,None),(10,6,31,43)]]
    KP=[(0,3,10),(0,6,11),(0,3,10,14),(0,6,10)]
    for a,b in ((2,18),(20,40)): bass(a,b,W,dr=5.5,h=.75); drums(a,b,KP,(8,),SN); hats2(a,b,every=2)
    for b in range(26,40):
        for s in (4,12): put('snare',claps(),b*16+s,.45)
    play('choir','synth_choir',[(0,(60,63,67),30)],18,1,atk=.05,rel=.3); 
    for b in range(26,40,2): play('choir','synth_choir',[(0,(48,60,63,67),15.5),(16,(43,55,59,62),15.5)],b,.8,atk=.05,rel=.2)
    for s,m,d in ((0,60,3),(3,63,3),(6,62,6),(16,60,3),(19,63,3),(22,56,6)): put('chant',chant(m+12,d*.85),18*16+s)
    put('fx',sweep(28),18*16+4,.8); put('fx',sweep(30),0,.7)
    for b in (2,20,26): put('fx',crash(.7),b*16)
    # lead is filtered in the first two bars, then opens
    L=B['lead']; o=curve([(0,.15),(1.9,.6),(2,1),(39.9,1),(41.8,.15)]); L.a=flt(L.a,'low',900)*(1-o)*1.3+L.a*o
    master('Highlight_Tape',dict(lead=-15,choir=-23,chant=-15,bass=-13.5,kick=-10.5,snare=-13,hats=-23,fx=-28),dict(lead=.13,choir=.3,chant=.3,snare=.05),(1.8,350,5500),'kick',edits=((30,32),(318,320),(414,416)))
def sting():
    setup(140,3,0.25); n=int(.0*SR)
    put('fx',sweep(4),0,1); put('snare',SN,2,.5); put('snare',SN,3,.7)
    put('bass',e8(36,34,24,dr=3,h=.5),4); put('kick',KK,4); put('snare',LS,4); put('fx',crash(.9),4); put('fx',roar[:,:int(3.6*SR)],4,.8)
    for s,m,d in ((4,72,2.6),(7,75,2.6),(10,74,4),(16,79,16)): put('chant',chant(m,d*.9),s); play('piano','acoustic_grand_piano',[(s,(m-12,m,m+12),d)],0,1,rel=.6)
    play('choir','choir_aahs',[(4,(48,60,63,67),11.5),(16,(48,55,60,63,67),17)],0,1,atk=.01,rel=.7); put('kick',KK,16); put('snare',LS,16); put('fx',crash(1.),16,.7); play('stab','string_ensemble_1',[(4,(60,72),2),(7,(63,75),2),(10,(62,74),4),(16,(67,79),14)],0,1,atk=.005,rel=.6)
    master('Touchdown_Sting',dict(chant=-18.5,piano=-20,choir=-22,stab=-23,bass=-15,kick=-10,snare=-12,fx=-24),dict(chant=.3,piano=.25,choir=.35,snare=.25,stab=.3),(1.8,250,5500),'kick',loop=False)
for f in (sys.argv[1:] or ['menu','anthem','rage','sting']): globals()[f]()
