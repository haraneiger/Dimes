# Builds the crowd: hundreds of separate shouting voices (pitch, vowel, timing all different) in a big bowl of echo. No recordings, no noise bursts.
import numpy as np, subprocess, base64, json, sys
from scipy.signal import lfilter, fftconvolve, butter, sosfilt
SR=32000; rng=np.random.default_rng(39)
V={'ah':(760,1220,2600),'eh':(560,1800,2550),'oh':(500,880,2500),'oo':(330,820,2300),'ay':(480,2050,2700),'uh':(620,1150,2450)}
def voice(dur,f0,glide,v,female,rough=1.0):
    n=int(dur*SR); t=np.arange(n)/SR; u=t/dur
    f=f0*(1+glide[0]*np.sin(np.pi*np.minimum(1,u*1.25))**0.8+glide[1]*u)
    wob=np.cumsum(rng.standard_normal(n//160+2)); wob=np.interp(np.arange(n)/160,np.arange(len(wob)),lfilter([.12],[1,-.88],wob-np.linspace(0,wob[-1],len(wob))))
    f=f*(1+0.012*rough*wob/(np.std(wob)+1e-9)+0.012*np.sin(2*np.pi*rng.uniform(4.5,6.5)*t+rng.uniform(0,6)))
    ph=np.cumsum(f)/SR; K=int(min(26,5200/f0)); x=np.zeros(n)
    for k in range(1,K+1): x+=np.sin(2*np.pi*k*ph+rng.uniform(0,6.28))*k**-0.85
    x*=1+0.25*rough*lfilter([.05],[1,-.95],rng.standard_normal(n))
    x+=0.06*rng.standard_normal(n); sc=1.16 if female else 1.0; y=np.zeros(n)
    for F,B,g in zip(V[v],(110,140,220),(1,0.75,0.4)):
        F=F*sc*rng.uniform(.93,1.07); r=np.exp(-np.pi*B/SR); y+=g*lfilter([1-r],[1,-2*r*np.cos(2*np.pi*F/SR),r*r],x)
    a=rng.uniform(.04,.16); d=rng.uniform(.25,.5)*dur; e=np.minimum(1,t/a)*np.minimum(1,(dur-t)/d); y*=np.sin(np.pi/2*np.clip(e,0,1))**2
    return y/(np.sqrt(np.mean(y*y))+1e-9)
def verb(x,T,mix,lp):
    n=int(T*SR); h=rng.standard_normal(n)*np.exp(-6.2*np.arange(n)/n); h=sosfilt(butter(2,lp,'low',fs=SR,output='sos'),h); h=sosfilt(butter(2,220,'high',fs=SR,output='sos'),h); h/=np.sqrt(np.sum(h*h))
    w=fftconvolve(x,h); y=np.zeros(len(w)); y[:len(x)]+=x*(1-mix); return y+w*mix
def crowd(L,n,when,durs,vows,glide,pitch=1.0,near=0.18,rough=1.0,loop=False,T=1.7,claps=0,tail=1.2):
    N=int((L+tail)*SR); far=np.zeros(N); close=np.zeros(N)
    for i in range(n):
        fem=rng.random()<0.36; f0=(rng.normal(405,48) if fem else rng.normal(235,40))*pitch; d=rng.uniform(*durs); y=voice(d,max(120,f0),(rng.uniform(*glide[0]),rng.uniform(*glide[1])),vows[rng.integers(len(vows))],fem,rough)
        g=0.35+rng.random()**3*1.3; s=int(when(rng)*SR); tgt=close if rng.random()<near else far
        if loop: idx=(s+np.arange(len(y)))%int(L*SR); np.add.at(tgt,idx,y*g)
        else:
            s=max(0,s); y=y[:max(0,N-s)]; tgt[s:s+len(y)]+=y*g
    for i in range(claps):
        s=int(when(rng)*SR); m=int(.03*SR); c=rng.standard_normal(m)*np.exp(-np.arange(m)/(.004*SR)); c=sosfilt(butter(2,[900,3200],'band',fs=SR,output='sos'),c)*rng.uniform(3,9)
        s=max(0,min(s,N-m-1)); far[s:s+m]+=c
    if loop:
        M=int(L*SR); z=np.tile(far[:M],3)*1; q=verb(z,T,.75,3000)[M:2*M]; z2=np.tile(close[:M],3); q+=0.8*verb(z2,T,.4,4800)[M:2*M]; return q
    q=verb(far,T,.72,3200)[:N]+0.8*verb(close,T,.38,5000)[:N]; k=int(tail*.8*SR); q[-k:]*=np.cos(np.linspace(0,np.pi/2,k))**2; return q
def out(x,name,pk=.89):
    x=sosfilt(butter(2,140,'high',fs=SR,output='sos'),x); x/=np.std(x)*4.2; x=np.tanh(x)*pk; raw=(x*32767).astype('<i2').tobytes()
    subprocess.run(['ffmpeg','-y','-loglevel','error','-f','s16le','-ar',str(SR),'-ac','1','-i','-','-c:a','libmp3lame','-b:a','56k',name+'.mp3'],input=raw,check=True); return x
burst=lambda c,s,l:(lambda r:min(l,abs(r.normal(0,s))+r.exponential(c)))
# the bed: murmur and scattered shouts, seamless (an extra half second is kept on both ends so the loop points sit inside the file)
bed=crowd(9,520,lambda r:r.uniform(0,9),(.5,1.6),['ah','uh','oh','eh','ay'],((-.08,.12),(-.15,.05)),pitch=.86,near=.05,loop=True,T=2.0); h=SR//2; out(np.concatenate([bed[-h:],bed,bed[:h]]),'bed')
out(crowd(2.6,300,burst(.45,.12,2.2),(.6,1.5),['ah','ay','eh','ah'],((.1,.35),(-.3,-.05)),claps=170),'cheer')
out(crowd(5.0,680,burst(1.1,.12,4.2),(.8,2.4),['ah','ay','ah','oh'],((.12,.45),(-.25,.0)),pitch=1.08,near=.24,claps=420),'roar')
out(crowd(1.9,280,lambda r:abs(r.normal(.05,.1)),(.9,1.6),['oh','oh','oo','uh'],((-.02,.05),(-.45,-.28)),pitch=.82,near=.14),'groan')
