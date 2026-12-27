# music + crowd + whooshes under a filmed edit: mix.py <which> <video> <timing.json> <out>
import sys,json,subprocess,numpy as np
sys.path.insert(0,'/home/claude/dimes/reel'); SR=44100; B=60/146
w,vid,tj,out=sys.argv[1:5]; J=json.load(open(tj)); D='/home/claude/dimes/'
def load(p): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-f','f32le','-ar',str(SR),'-ac','2','-'],capture_output=True,check=True).stdout,'<f4').reshape(-1,2).copy()
m=load(D+f'reel/{w}.mp3'); n=int((J['beats']*B+2.0)*SR); y=np.zeros((n,2)); k=min(n,len(m)); y[:k]=m[:k]*0.86
rng=np.random.default_rng(3)
def add(x,t,g):
    i=int(t*SR); 
    if i<0: x=x[-i:]; i=0
    q=min(len(x),n-i)
    if q>0: y[i:i+q]+=x[:q]*g
from scipy.signal import butter,sosfilt
def whoosh(): N=int(.32*SR); t=np.arange(N)/N; x=sosfilt(butter(2,[500,5000],'band',fs=SR,output='sos'),rng.normal(size=(N,2)),axis=0); return x*(np.sin(np.pi*t**0.6)**2)[:,None]
def thud(): N=int(.35*SR); t=np.arange(N)/SR; x=np.sin(2*np.pi*np.cumsum(50+140*np.exp(-t/.02))/SR)*np.exp(-t/.09)+sosfilt(butter(2,1800,'low',fs=SR,output='sos'),rng.normal(size=N))*np.exp(-t/.03)*.6; return np.tanh(np.stack([x,x],1)*2)
for b,wh,fl in J['shots']:
    if b and wh: add(whoosh(),b*B-.12,.16)
for h in J['hits']: add(thud(),h*B,.4)
r=load(D+'sound/roar.mp3'); g=load(D+'sound/groan.mp3')
for b in J['roar']: add(r,b*B-.1,.32)
for b in J['groan']: add(g,b*B,.6)
f=int(.5*SR); y[-f:]*=np.linspace(1,0,f)[:,None]; y/=max(1,np.percentile(np.abs(y),99.9)); y=np.tanh(y*1.05)*.95
subprocess.run(['ffmpeg','-y','-v','error','-i',vid,'-f','f32le','-ar',str(SR),'-ac','2','-i','-','-c:v','copy','-c:a','aac','-b:a','192k','-shortest','-movflags','+faststart',out],input=y.astype('<f4').tobytes(),check=True)
