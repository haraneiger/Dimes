import numpy as np, json
from PIL import Image
from pts import H
sheets={}
def sh(f):
    if f not in sheets: sheets[f]=np.array(Image.open(f+'.png').convert('RGBA')).astype(float)
    return sheets[f]
def lum(a): return a[...,:3]@np.array([.3,.59,.11])*(a[...,3]>120)
f,x,y=H['b0']; rx,ry=x,y
T=sh(f)[ry-10:ry+4, rx-7:rx+13]; TL=lum(T); Ta=T[...,3]>120
def norm(l,a): 
    v=l[a]; return np.where(a,(l-np.median(v))/(np.percentile(v,95)+1),-1.0)
TN=norm(TL,Ta)
def find(f,x,y,r=12):
    s=sh(f); best=None
    for dy in range(-r,r+1):
        for dx in range(-r,r+1):
            y0,x0=y+dy-10,x+dx-7
            if y0<0 or x0<0 or y0+14>s.shape[0] or x0+20>s.shape[1]: continue
            p=s[y0:y0+14,x0:x0+20]; a=p[...,3]>120
            if a.sum()<150: continue
            e=np.abs(norm(lum(p),a)-TN).mean()
            if best is None or e<best[0]: best=(e,x+dx,y+dy)
    return best
if __name__=='__main__':
    for i,(xx,yy) in enumerate([(64,23),(192,23),(64,151),(192,151)]):
        for w in 'w1 w2 w3'.split(): H['%s_%d'%(w,i)]=(w,xx,yy)
    out={}
    for k,(f,x,y) in H.items():
        e,ax,ay=find(f,x,y); out[k]=[f,ax,ay]; print(k,round(e,3),ax-x,ay-y,end=' | ')
    json.dump(out,open('anchors.json','w'))
