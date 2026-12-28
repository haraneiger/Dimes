# DIME soundtrack: 8-bit trap. One hook in A minor / dorian, used everywhere. Original.
import sys
exec(open('ost.py').read().split("CHD=dict(")[0])
r=np.random.default_rng(33); SW=.10
def put(n,x,step,g=1,pan=0,sh=0):
    q=round(step*2)/2; o=SW if abs(step-round(step))<1e-6 and int(round(step))%2 else 0; bus(n).add(x,step+o,g,pan,sh)
OS=4; TR=0
hz=lambda m:440*2**((np.asarray(m,float)+TR-69)/12)
def pulse(f,duty):
    """band-limited pulse from a pitch curve (oversampled then filtered)"""
    n=len(f); up=np.interp(np.arange(n*OS)/OS,np.arange(n),f); p=np.cumsum(up)/(SR*OS); d=np.interp(np.arange(n*OS)/OS,np.arange(n),duty) if np.ndim(duty) else duty
    return resample_poly(np.where(p%1<d,1.,-1.)-(2*d-1),1,OS)[:n]
def tri(f): p=(np.cumsum(f)/SR)%1; x=4*abs(p-.5)-1; return np.round(x*7.5)/7.5     # 4-bit triangle, like the old consoles
def chip(m,d,duty=.25,g0=.0,vib=.18,dec=.55,slide=None,crush=0,rel=.04,scoop=-.6):
    n=int((d*S+rel)*SR); t=np.arange(n)/SR; k=np.full(n,float(m))+scoop*np.exp(-t/.012)+vib*np.sin(2*np.pi*6.2*t)*np.clip((t-.16)/.12,0,1)
    if slide is not None: k+=(slide-m)*np.clip((t-d*S*.55)/(d*S*.35),0,1)
    f=hz(k); du=duty+.10*np.exp(-t/.05) if duty<.45 else duty
    x=pulse(f,du if np.ndim(du) else du)*.8+pulse(f*2**(9/1200),.5)*.35+tri(f/2)*.45
    e=np.minimum(1,t/.0015)*(dec+(1-dec)*np.exp(-t/.10))*np.clip((d*S+rel-t)/rel,0,1); x*=e
    if crush: x=np.round(np.tanh(x*2.2)*crush)/crush
    return flt(x,'low',9500,1)
def lead(seq,b0,g=1,o=0,duty=.25,n='lead',pan=0,ln=.86,**k):
    for s,m,d,*v in seq: put(n,chip(m+o,d*ln,duty,**k),b0*16+s,g*(v[0] if v else 1),pan)
def arp(ch,b,steps=16,n='arp',g=1,rate=.75,o=12,duty=.125,pan=.4,gate=None):
    """fast chip arpeggio: a whole chord out of one voice"""
    d=steps*S; N_=int(d*SR); t=np.arange(N_)/SR; L=[x+o for x in ch]+[ch[0]+o+12]; i=(t/(rate*S)).astype(int)%len(L); f=hz(np.array(L)[i]); x=pulse(f,duty)*np.exp(-((t/(rate*S))%1)*.9)
    if gate: x*=flt(np.repeat(np.array([1. if c=='x' else .0 for c in gate]),int(np.ceil(N_/len(gate))))[:N_],'low',90,1)
    put(n,flt(x,'low',8000,1)*np.clip((d-t)/.01,0,1),b*16,g,pan)
def tribass(m,d): n=int(d*S*SR); t=np.arange(n)/SR; return tri(hz(np.full(n,m*1.)+7*np.exp(-t/.008)))*np.minimum(1,t/.002)*np.clip((t[-1]-t)/.012,0,1)*(.5+.5*np.exp(-t/.25))
def bas(seq,b,oc=12):
    for s,m,d,*to in seq: put('bass',e8(m,d,to[0] if to else None,dr=2.6,h=.38),b*16+s); put('tri',tribass(m+oc,min(d,5)),b*16+s)
def chipsnare(): n=int(.16*SR); t=np.arange(n)/SR; w=np.repeat(r.choice([-1.,1.],n//5+1),5)[:n]; return w*np.exp(-t/.035)
CS=chipsnare(); SNR=SN.copy(); SNR[:,:len(CS)]+=CS*.35; SNR=np.tanh(SNR)
def bell(m,d=2.): n=int(d*S*SR+.05*SR); t=np.arange(n)/SR; x=np.sign(np.sin(2*np.pi*hz(m)*t))*.5+np.sign(np.sin(2*np.pi*hz(m)*1.4983*t))*.5; return flt(x,'band',[500,6500])*np.exp(-t/.11)
def hey(m=69,g=1.,d=.17):          # stadium shout: many short voices, vowel glides from "eh" to "ee"
    n=int(.42*SR); t=np.arange(n)/SR; o=np.zeros((2,n))
    for q in range(14):
        i=int(r.uniform(0,.018)*SR); p=r.uniform(-.8,.8); f=hz(m-12*(q%3!=0)+r.normal()*.35+1.8*np.exp(-((t-.05)/.06)**2)-3*np.clip((t-.13)/.2,0,1)); s=2*((np.cumsum(f)/SR+r.random())%1)-1+.25*r.normal(size=n)
        a=(flt(s,'band',[480,760],1)+.7*flt(s,'band',[1650,2300],1)+.35*flt(s,'band',[2500,3300],1))*np.minimum(1,t/.012)*np.exp(-np.clip(t-d*.6,0,9)/.07); o[0,i:]+=a[:n-i]*np.sqrt(1-p); o[1,i:]+=a[:n-i]*np.sqrt(1+p)
    return np.tanh(o*.7)*g
def coin(ms,step=.055,d=.14,duty=.5,g=1.):
    n=int((len(ms)*step+d)*SR); o=np.zeros(n)
    for i,m in enumerate(ms):
        a=int(i*step*SR); L=int((step if i<len(ms)-1 else d)*SR)+300; L=min(L,n-a); t=np.arange(L)/SR; o[a:a+L]+=pulse(np.full(L,hz(m)),duty)*np.exp(-t/(.05 if i<len(ms)-1 else d/2.2))*np.minimum(1,t/.001)
    return o*g
# ---------------- the hook
H1=[(0,69,2),(2,72,1),(3,74,2),(6,76,2),(9,74,1),(10,72,2),(12,74,3)]
H2=[(0,76,2),(3,79,2),(6,76,2),(8,74,2),(10,72,2),(12,69,3)]
H3=[(0,79,2),(3,76,2),(6,74,2),(8,72,2),(10,69,2),(12,67,1.5),(14,69,2)]
H4=[(0,74,2),(2,76,1),(3,79,2),(6,81,3),(9,79,1),(10,76,2),(12,79,3)]
H5=[(0,81,1.6),(3,81,1.6),(6,81,2.4)]
HOOK=[H1,H2,H1,H3,H1,H2,H4,H5]
B_=[[(0,81,5),(6,79,2),(8,77,2),(10,76,2),(12,77,4)],[(0,79,5),(6,77,2),(8,76,2),(10,74,5)],[(0,76,3),(3,72,3),(6,76,2),(8,81,6)],[(8,67,2),(10,69,2),(12,72,2),(14,74,2)],
    [(0,81,5),(6,79,2),(8,77,2),(10,79,2),(12,81,4)],[(0,83,5),(6,81,2),(8,79,2),(10,74,5)],[(0,78,3),(3,81,3),(6,86,4),(12,84,4)],[(0,83,3.4),(4,80,3.4),(8,76,2),(10,78,2),(12,80,2),(14,83,2)]]
C_=[[(0,57,2.6),(3,57,1),(4,60,2),(6,62,2),(8,63,1),(9,62,1),(10,60,2),(12,57,3)],[],[(0,57,2.6),(3,57,1),(4,60,2),(6,62,2),(8,64,2),(10,67,2),(12,64,3)],[],[(0,57,2.6),(3,57,1),(4,60,2),(6,62,2),(8,63,1),(9,62,1),(10,60,2),(12,57,3)],[],[(0,62,2),(3,64,1),(4,67,2),(6,69,4),(12,67,3)],[(0,69,1.6),(3,69,1.6),(6,69,2.4)]]
CA=[(81,4),(84,2),(86,3)]
QA=[(3,81,1.5),(6,84,1.5),(9,86,1.5),(12,88,3)]
CHM=dict(A=(33,(57,60,64)),C=(36,(60,64,67)),D=(26,(57,62,66)),F=(29,(57,60,65)),G=(31,(59,62,67)),E=(28,(56,59,64)))
PA='ACDFACDE'.replace('E','G'); PB='FGACFGDE'
def groove(b0,n,prog,kp,style='trap',hatn=2,hey_=False):
    for i in range(n):
        b=b0+i; m,ch=CHM[prog[i%len(prog)]]; q=i%4; stop=(i%8==7 and style!='nostop')
        if stop:                                    # the three hits everybody plays together
            for s in (0,3,6): put('kick',KK,b*16+s); put('snare',SNR,b*16+s,.8); bas([(s,m,2.2)],b); put('hey',hey(69),b*16+s,1)
            for j,s in enumerate((10,11,12,13,14,14.5,15,15.5)): put('snare',SNR,b*16+s,.25+.09*j)
            put('kick',KK,b*16+10); put('kick',KK,b*16+13); continue
        for s in kp[q]: put('kick',KK,b*16+s)
        put('snare',SNR,b*16+8); 
        if q==1: put('snare',SNR,b*16+15,.35)
        bas({0:[(0,m,5),(6,m,4),(11,m+12,2),(13,m,3)],1:[(0,m,5),(6,m,3),(10,m,3),(13,m+7,3)],2:[(0,m,5),(6,m,4),(11,m+12,2),(13,m,3)],3:[(0,m,5),(6,m,4),(10,m,5,m+12)]}[q],b)
        if hey_ and q in(1,3): put('hey',hey(69),b*16+4,.8); put('hey',hey(69),b*16+12,.9)
KP=[(0,6,11),(0,6,10),(0,3,6,11),(0,6,10,14)]
def tune(b0,g=1,o=0,duty=.25,harm=False,**k):
    for i,h in enumerate(HOOK):
        lead(h,b0+i,g,o,duty,**k)
        if harm: lead([(s,{69:64,72:67,74:69,76:72,79:76,81:76,67:64}[m],d) for s,m,d in h],b0+i,.8,0,.5,n='harm',pan=-.35)
def comp(b0,n,prog,gate='x..x..x.x..x..x.',g=1):
    for i in range(n):
        if i%8!=7: arp(CHM[prog[i%len(prog)]][1],b0+i,gate=gate,g=g)
def drumline(b0,b1,g=1):
    P=['F.ffF.ffF.F.FfRf','F.fRF.ffF.F.R.R.','F.ffF.ffF.F.FfRf','F.F.FfRfF.RRRRRR']
    for b in range(b0,b1):
        for s,c in enumerate(P[(b-b0)%4]):
            if c in'Ff': put('line',field(1. if c=='F' else .42),b*16+s,g)
            if c=='R':
                for z in (0,1): put('line',field(.45+.2*z),b*16+s+z*.5,g)
def end(name,want,send,duck='kick',**k):
    w=dict(lead=-14.5,harm=-22,arp=-24,tri=-20,bass=-14.5,kick=-10.5,snare=-12.5,hats=-24,hey=-18,line=-20,claps=-18,fx=-27,bell=-20,stomp=-15,keys=-21,low=-15); w.update(want)
    s=dict(lead=.10,harm=.1,hey=.18,snare=.06,line=.12,claps=.12,bell=.14,keys=.1,low=.06); s.update(send); s={a:b for a,b in s.items() if a in B}
    if 'lead' in B: L=B['lead']; L.a=L.a+echo(L.a,3,.38,.24,5200,500)
    master(name,w,s,(1.1,350,6500),duck if duck in B else None,**k)
def menu():
    global TR
    setup(148,48)
    tune(0,ln=.8); comp(0,4,PA,'x..x..x.x..x..x.',.8)
    for b in range(0,4):
        for s in (4,12): put('claps',claps(),b*16+s)
        put('kick',KK,b*16,.8); put('kick',KK,b*16+6,.6)
        if b>1: put('kick',KK,b*16+10,.6)
    for j in range(8): put('snare',SNR,3*16+12+j/2,.2+.09*j)
    groove(4,4,PA[4:],KP); hats2(4,7)                       # second half of the hook is the drop
    groove(8,8,PA,KP); tune(8,harm=True); comp(8,8,PA); hats2(8,15)
    groove(16,8,PB,[(0,6),(0,6,10),(0,3,8),(0,6,10)],'trap',hey_=True); 
    for i,h in enumerate(B_): lead(h,16+i,1,0,.5 if i%4==3 and i<4 else .25)
    for i in range(7): arp(CHM[PB[i]][1],16+i,rate=1,g=1.1)
    hats2(16,23)
    # C: strut
    for i,h in enumerate(C_):
        lead(h,24+i,1,0,.5,n='low',scoop=-2); 
        if i in(1,3,5):
            for s,m,d in (QA if i!=3 else [(2,88,1.5),(4,86,1.5),(6,84,1.5),(10,81,3)]): put('bell',bell(m,d),(24+i)*16+s,1,.25)
    groove(24,8,'AAAAAADG',[(0,3,10),(0,6),(0,3,10),(0,6,14)]); hats2(24,31)
    for b in range(24,31): put('claps',claps(),b*16+4,.7)
    drumline(32,36); 
    for b in range(32,36):
        for s in (0,6): put('stomp',stomp(),b*16+s)
        for s in (4,12): put('claps',claps(),b*16+s)
        for s,m,d in HOOK[b-32]: put('hey',hey(m,1,.12),b*16+s,.55 if s not in(0,6) else .9)
    groove(36,4,PA[4:],KP); hats2(36,39)
    for i in range(4): lead(HOOK[4+i],36+i); lead(HOOK[4+i],36+i,.45,12,.125,n='harm',pan=.3); arp(CHM[PA[4+i]][1],36+i,gate='x..x..x.x..x..x.') if i<3 else 0
    TR=3; V1=[(0,69,1),(1,72,1),(2,74,1),(3,76,2),(6,79,2),(9,76,1),(10,74,1),(11,72,1),(12,74,3)]; V2=[(0,76,1),(1.5,79,1.5),(3,81,2),(6,79,1),(7,76,1),(8,74,2),(10,76,1),(11,74,1),(12,72,1),(13,69,2)]
    V3=[(0,84,2),(3,81,2),(6,79,2),(8,76,1),(9,79,1),(10,76,2),(12,74,2),(14,76,2)]
    KQ=[(0,3,6,11),(0,6,10,13),(0,3,8,11),(0,6,10,14)]; groove(40,7,PA,KQ,'nostop',hey_=True); hats2(40,47); comp(40,7,PA,'x.xxx.xxx.xxx.xx'); drumline(40,47,.6)
    for i,h in enumerate((V1,H2,H1,V3,V1,V2,H4)): lead(h,40+i); lead([(s_,{67:64,69:64,72:67,74:69,76:72,79:76,81:76,84:79}[m],d) for s_,m,d in h],40+i,.8,0,.5,n='harm',pan=-.35)
    TR=0; groove(47,1,'G',KP,'nostop'); B['kick']=B['kick']
    for s_,m in ((0,83),(3,83),(6,80)): put('snare',SNR,47*16+s_,.8); lead([(s_,m,1.8)],47); put('hey',hey(69),47*16+s_)
    lead([(10,76,1),(11,78,1),(12,80,1),(13,83,1),(14,85,1),(15,88,1)],47,.9)
    for b in (4,8,16,24,36,40): put('fx',crash(.6),b*16)
    end('Menu',dict(line=-21),{})
def soft(seq,b0,g=1,pan=0):
    for s_,m,d in seq:
        d*=.95; n=int((d*S+.25)*SR); t=np.arange(n)/SR; k=np.full(n,float(m))-.5*np.exp(-t/.02)+.16*np.sin(2*np.pi*5*t)*np.clip((t-.3)/.3,0,1)
        x=tri(hz(k))+.10*pulse(hz(k),.5); put('lead',flt(x,'low',3800,1)*np.minimum(1,t/.006)*(.45+.55*np.exp(-t/.35))*np.clip((d*S+.25-t)/.25,0,1),b0*16+s_,g,pan)
def rim(): n=int(.12*SR); t=np.arange(n)/SR; return (np.sin(2*np.pi*820*t)+.6*np.sin(2*np.pi*1240*t))*np.exp(-t/.018)+flt(r.normal(size=n),'band',[1500,6000])*np.exp(-t/.02)*.6
def office():
    global SW; SW=.33; setup(80,24); RM=rim()
    def ep(b,ch,g=1):
        for s,d in ((0,9),(10,5)):
            for q,m in enumerate(ch): put('keys',note('electric_piano_1',m,d*S,rel=.5),b*16+s,g*(1 if s==0 else .6),-.35+.23*q,.012*q)
    P=[(29,(57,60,64,67)),(28,(55,59,62,67)),(26,(57,60,65,72)),(33,(55,60,64,67))]; P2=[(26,(57,60,65,69)),(31,(59,62,65,69)),(36,(59,62,64,67)),(33,(55,61,64,67))]
    M=[[(2,72,2),(4,74,2),(6,76,5),(12,79,3)],[(0,76,6),(8,74,2),(10,72,2),(12,71,4)],[(2,69,2),(4,72,2),(6,74,5),(12,76,3)],[(0,72,9)],
       [(2,72,2),(4,74,2),(6,76,5),(12,81,3)],[(0,79,6),(8,76,2),(10,74,5)],[(2,72,2),(4,74,2),(6,77,4),(10,76,2),(12,74,3)],[(0,76,4),(6,74,2),(8,72,7)]]
    M2=[[(0,77,6),(8,76,2),(10,74,5)],[],[(0,79,6),(8,76,2),(10,72,5)],[(8,73,2),(10,76,2),(12,79,4)]]
    for b in range(24):
        m,ch=(P2 if 8<=b<16 else P)[b%4]; ep(b,ch); q=b%2; brk=b in(14,15)
        if not brk:
            for s in ((0,7) if q==0 else (0,3,10)): put('kick',KK,b*16+s,1 if s==0 else .7)
            for s in (4,12): put('rim',RM,b*16+s)
            for s in range(0,16,2): put('hats',hat(.014,.8),b*16+s,.8 if s%4==2 else .4,.15)
            if b%4==3: put('hats',hat(.10),b*16+14,.5)
        for s,d in ((0,6),(7,3),(10,5)) if q==0 else ((0,8),(10,3)): put('bass',e8(m+(12 if m<29 else 0) if s<10 else m+12,d*.9,dr=1.5,h=.12),b*16+s)
        if 8<=b<16: soft(M2[b%4],b)
        elif b<8 or b>=20 : soft(M[b%8],b)
        else: soft([(s_,x,d) for s_,x,d in H1 if b%2==0] ,b,.8)
        if b>=16 and b%2: arp(ch[1:],b,rate=2,g=.8,gate='x.x.x.x.x.x.....',duty=.25)
    end('Front_Office',dict(lead=-17,keys=-16.5,kick=-14.5,rim=-22,bass=-15.5,hats=-30,arp=-31),dict(lead=.22,keys=.2,rim=.2),lufs=.2); SW=.10
def highlight():
    setup(156,40)
    for j in range(16): put('snare',SNR,16+j,.15+.05*j)
    lead(H1,0,1); lead(H5,1)
    groove(2,6,PA,KP,'nostop'); groove(10,8,PA,KP); groove(8,2,'FG',KP,'nostop'); hats2(2,17)
    for i in range(8): lead(HOOK[i%6] if i<6 else [H4,H3][i-6],2+i,1,0,.25,crush=9)
    for i in range(8): lead(HOOK[i],10+i,1,0,.25,crush=9); lead(HOOK[i],10+i,.5,-12,.5,n='harm',crush=5)
    for i in range(16):
        b=2+i
        for s in ((4,81),(6,81),(7,84),(11,81),(14,79)) : 
            if i%8!=7: put('bell',bell(s[1]-12,1.2),b*16+s[0],.8,.3)
    for i,h in enumerate(C_): lead(h,18+i,1,0,.5,n='low',crush=6,scoop=-3); 
    groove(18,8,'AAAAAADG',[(0,3,10),(0,6,11),(0,3,10),(0,3,6,14)],hey_=True); hats2(18,25)
    for i in range(8): lead(B_[i],26+i,1,0,.25,crush=9)
    groove(26,8,PB,KP); hats2(26,33); 
    for i in range(7): arp(CHM[PB[i]][1],26+i,rate=.5,g=1)
    groove(34,6,PA,KP,'nostop'); hats2(34,40)
    for i in range(6): lead([H1,H2,H1,H3,H1,H4][i],34+i,1,0,.25,crush=9); lead([H1,H2,H1,H3,H1,H4][i],34+i,.4,12,.125,n='harm',pan=.3)
    for b in (2,10,18,26,34): put('fx',crash(.6),b*16)
    end('Highlights',dict(hats=-23,bell=-23),{})
def gameday():
    setup(148,12,1.6); 
    for b in range(4):
        for s in (0,6): put('stomp',stomp(),b*16+s,.5+.13*b)
        put('claps',claps(),b*16+8,.5+.13*b); 
        if b%2: put('claps',claps(),b*16+14,.4)
        for s,m,d in (HOOK[b] if b>0 else []): put('hey',hey(m,1,.12),b*16+s,.35+.15*b)
    drumline(2,4,.8)
    for j in range(8): put('snare',SNR,3*16+12+j/2,.2+.09*j)
    groove(4,8,PA,KP); tune(4,harm=True); hats2(4,11); drumline(8,11,.7)
    for b in range(4,11):
        c=CHM[PA[b-4]][0]+(12 if CHM[PA[b-4]][0]<34 else 0)
        for s,d in ((0,5),(6,4),(11,4)):
            for i_,p in (('distortion_guitar',-.5),('overdriven_guitar',.5)):
                for x in (c,c+7,c+12): put('gt',note(i_,x,d*S,rel=.06),b*16+s,1,p)
    bed=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i','/home/claude/dimes/sound/bed.mp3','-f','f32le','-ar','44100','-ac','2','-'],capture_output=True).stdout,'<f4').reshape(-1,2).T
    L_=min(bed.shape[1],int(20*SR)); put('crowd',bed[:,:L_],0); 
    if L_<20*SR: put('crowd',bed[:,:L_],L_/SR/S-6)
    for i in range(4,11):
        for s,m,d in HOOK[i-4]: put('choir',chant(m,d*.8),i*16+s)
        for s in (4,12): put('claps',claps(),i*16+s,.8)
        for s in (0,6): put('stomp',stomp(),i*16+s)
    k=12*16; put('kick',KK,k); put('snare',SNR,k); bas([(0,33,16)],12); put('fx',crash(1.),k); lead([(0,81,10)],12); put('hey',hey(69,1,.4),k,1.2); put('fx',roar,k-8,.7)
    for x in (45,52,57): put('gt',note('distortion_guitar',x,14*S,rel=.5),k,1.2)
    end('Game_Day',dict(gt=-18.5,line=-16.5,stomp=-13,choir=-17.5,crowd=-25,claps=-15.5,arp=-28),dict(choir=.3,stomp=.15),loop=False)
def sting(name,secs,fn,want={},send={},lufs=.25,bpm=148):
    setup(bpm,1,0); global T,N; N=T=int(secs*SR); fn(); end(name,want,send,loop=False,lufs=lufs)
def st_td():
    lead([(0,69,1.5),(2,72,1.5),(3,74,2),(6,76,2),(8,79,2),(10,81,2),(12,84,2),(14,88,10)],0,ln=.95); lead([(0,64,1.5),(2,67,1.5),(3,69,2),(6,72,2),(8,76,2),(10,76,2),(12,79,2),(14,81,10)],0,.8,0,.5,n='harm')
    for s,m in ((0,33),(3,33),(6,36),(10,29),(14,33)): put('kick',KK,s); bas([(s,m,3 if s<14 else 14)],0); put('snare',SNR,s,.7)
    for s in (0,3,6,14): put('hey',hey(69),s,1)
    put('fx',crash(.8),0); put('fx',crash(1.),14); arp((57,61,64),0,steps=12,g=0); put('arp',coin([81,85,88,93,97,100]*3,.05,.3,.125),14); put('fx',roar[:,:int(3*SR)],2,.6)
def st_fg(): lead([(0,76,1.5),(2,79,1.5),(4,81,2),(6,84,6)],0); put('kick',KK,0); put('kick',KK,6); put('snare',SNR,6); bas([(0,29,4),(6,33,8)],0); put('hey',hey(69),6)
def st_first(): lead([(0,76,1),(1.5,79,1),(3,81,4)],0); put('kick',KK,0,.7); put('snare',SNR,3,.6); put('claps',claps(),3)
def st_take(): lead([(0,69,1),(1,72,1),(2,74,1),(3,76,1),(4,79,1),(5,81,6)],0,crush=8); put('kick',KK,0); put('kick',KK,5); put('snare',SNR,5); bas([(5,33,9)],0); put('hey',hey(69),5); put('fx',crash(.5),5)
def st_bad(): lead([(0,69,2),(3,68,2),(6,67,2),(9,63,6)],0,1,-12,.5,scoop=0,vib=.5); put('kick',KK,0); bas([(0,33,3),(3,32,3),(6,31,3),(9,27,8,20)],0); put('snare',SNR,9,.6)
def st_win():
    tune_=[H1,H2,H4,[(0,81,1.6),(3,81,1.6),(6,81,2),(8,83,2),(10,85,8)]]
    for i,h in enumerate(tune_): lead(h,i); lead([(s,{69:64,72:67,74:69,76:72,79:76,81:76,83:79,85:81}[m],d) for s,m,d in h],i,.8,0,.5,n='harm')
    groove(0,3,'ACD',KP,'nostop'); hats2(0,3); drumline(0,3,.6)
    for s in (0,3,6,10): put('kick',KK,48+s); put('snare',SNR,48+s,.9); bas([(s,33 if s!=10 else 33,2.4 if s<10 else 10)],3); put('hey',hey(69),48+s)
    put('fx',crash(1.),58); put('fx',crash(.6),0); arp((57,61,64),3,steps=6,g=0); put('arp',coin([81,85,88,93]*4,.05,.3,.125),58)
def st_loss():
    lead([(0,76,3),(4,74,3),(8,72,3),(12,69,4),(16,72,3),(20,71,3),(24,67,3),(28,64,8)],0,1,-12,.5,dec=.45,vib=.3,scoop=0)
    for s,c in ((0,(57,60,64,67)),(8,(57,60,65)),(16,(55,59,64)),(28,(56,59,64))):
        for q,m in enumerate(c): put('keys',note('electric_piano_1',m,8*S,rel=.6),s,1,-.3+.2*q)
    for s,m in ((0,33),(8,29),(16,28),(28,28)): put('kick',KK,s,.7); bas([(s,m,6)],0)
    for s in (12,24): put('snare',SNR,s,.5)
def ui(name,x,pk=.5):
    x=np.atleast_2d(x); x=np.repeat(x,2,0) if x.shape[0]==1 else x; x=flt(x,'low',9000,1); x=x/np.abs(x).max()*pk; k=min(200,x.shape[1]//4); x[:,-k:]*=np.linspace(1,0,k); np.save(name+'.npy',x.astype('f4')); print(name,round(x.shape[1]/SR,2)); p=subprocess.Popen(['ffmpeg','-v','error','-y','-f','f32le','-ar','44100','-ac','2','-i','-','-b:a','128k',f'Dime_{name}.mp3'],stdin=subprocess.PIPE); p.communicate(x.T.astype('<f4').tobytes())
def stings():
    sting('Touchdown',4.6,st_td); sting('Field_Goal',1.9,st_fg); sting('First_Down',.85,st_first,lufs=.2); sting('Takeaway',1.7,st_take); sting('Turnover',2.,st_bad,dict(lead=-16)); sting('Win',7.2,st_win); sting('Loss',5.4,st_loss,dict(lead=-17,keys=-17),lufs=.19,bpm=110)
    ui('Tap',coin([81],.0,.05),.35); ui('Back',coin([76,69],.035,.06),.35); ui('Buy',coin([76,81,85,88,93],.05,.28,.25),.5); ui('Unlock',coin([69,72,74,76,79,81,84,88,93,97,100],.055,.5,.25),.55); ui('Nope',coin([57,56],.09,.14,.5),.4)
for f in (sys.argv[1:] or ['menu','office','highlight','gameday','stings']): globals()[f]()
