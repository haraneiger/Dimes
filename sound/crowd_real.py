# The crowd: real CC0 stadium recordings from Freesound (see CROWD.md). Cut, evened out, loudness matched. usage: crowd_real.py <folder with the mp3s>
import subprocess,numpy as np,sys,os
from scipy.signal import butter,sosfilt,resample_poly
from scipy.ndimage import uniform_filter1d
SR=44100; D=sys.argv[1]; O=os.path.dirname(os.path.abspath(__file__))
def load(i,a,b): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-ss',str(a),'-t',str(b-a),'-i',f'{D}/{i}.mp3','-ac','2','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,'<f4').reshape(-1,2).T.astype(float)
def eq(x,hi=110,lo=11000): x=sosfilt(butter(2,hi,'high',fs=SR,output='sos'),x); return sosfilt(butter(1,lo,'low',fs=SR,output='sos'),x)
def fade(x,i,o):
    a=int(i*SR); b=int(o*SR); x=x.copy(); x[:,:a]*=np.sin(np.linspace(0,np.pi/2,a)); x[:,-b:]*=np.cos(np.linspace(0,np.pi/2,b))**2; return x
def onset(x,pre=.06): e=uniform_filter1d((x**2).mean(0),int(.03*SR)); i=int(np.argmax(e>e.max()*.12)); return x[:,max(0,i-int(pre*SR)):]
def lev(x,r=.17): e=np.sqrt(uniform_filter1d((x**2).mean(0),int(.4*SR)).max()); x=x*(r/e); p=.95; return np.tanh(x/p)*p
def flat(x,win=2.): e=np.sqrt(uniform_filter1d((x**2).mean(0),int(win*SR),mode='nearest')); return x*(e.mean()/e)
def out(x,n,kb):
    subprocess.run(['ffmpeg','-y','-v','error','-f','f32le','-ar',str(SR),'-ac','2','-i','-','-b:a',f'{kb}k','-map_metadata','-1',f'{O}/{n}.mp3'],input=(x*.92).T.astype('<f4').tobytes(),check=True); print(n,round(x.shape[1]/SR,2),'s peak',round(float(abs(x).max()),2),os.path.getsize(f'{O}/{n}.mp3')//1024,'KB')
out(fade(lev(onset(eq(load(829455,14.3,24.6)))),.03,4.5),'roar',96); out(fade(lev(onset(eq(load(829455,37.2,47.2)))),.03,4.5),'roar2',96)
out(fade(lev(onset(eq(load(829453,6.6,12.6)))),.04,2.2),'cheer',80); out(fade(lev(onset(eq(load(829453,33.8,40.6)))),.04,2.8),'cheer2',80)
low=lambda x:resample_poly(x,107,100,axis=1)       # a touch lower and slower: a let-down, not a taunt
out(fade(lev(low(eq(load(612131,30.4,35.4),lo=5000))),.12,1.8),'groan',80); out(fade(lev(onset(low(eq(load(829453,21.8,27.4),lo=5500)))),.05,2.2),'groan2',80)
n=15; f=1.5; a=flat(eq(load(829456,75.5,75.5+n+f)))+0; b=flat(eq(load(829456,205,205+n+f))); a/=a.std(); b/=b.std(); x=a+.8*b[::-1]; k=int(f*SR); N=int(n*SR); w=np.linspace(0,1,k); x[:,:k]=x[:,:k]*np.sin(w*np.pi/2)+x[:,N:N+k]*np.cos(w*np.pi/2); x=x[:,:N]; h=SR//2
x=np.tanh(x/x.std()*.13); out(np.concatenate([x[:,-h:],x,x[:,:h]],1),'bed',80)
