# New drawings for the defender's close-up, made out of drawings the game already has: one man's upper body on another stance, and an arm turned at the shoulder.
#   ao  arms thrown wide, standing      fx  both arms flexed, feet planted      rp ra  on his knees, hands tying a knot      w1..w3 (fw0 fw1 fw2)  the finger wag
# Reads the close-up sheet that closeups/fix.py made, adds rows to it, writes a new asset and poses.json. Run closeups/fix.py first.
import json,os,re,sys,hashlib,numpy as np
from PIL import Image
from scipy import ndimage as nd
D=os.path.dirname(os.path.abspath(__file__))+'/'; A=D+'../assets/'; F=json.load(open(D+'../closeups/fix.json'))
html=open(D+'../index.html',encoding='utf8').read(); meta={}
for m in re.finditer(r'Object\.assign\(HERO_META,(\{"(?:t0|sp)".*?\}\})\);',html): meta.update(json.loads(m.group(1)))
for k,v in F['meta'].items(): meta.setdefault(k,{}).update(v)
S={k:np.array(Image.open(D+'../'+F['src'][k][1]).convert('RGBA')) for k in ('LF','SO')}
yy,xx=np.mgrid[:128,:128]
def cell(k):
    m=meta[k]; a=S['SO' if m.get('z') else 'LF']; h=a.shape[0]//2; X,Y=m['i']%7*128,m['i']//7*128; return a[Y:Y+128,X:X+128].copy(),a[h+Y:h+Y+128,X:X+128].copy()
def shift(q,dx,dy,cls=False):
    o=np.zeros_like(q); 
    if cls: o[...,3]=255
    H=128; ys=slice(max(0,dy),min(H,H+dy)); yt=slice(max(0,-dy),min(H,H-dy)); xs=slice(max(0,dx),min(H,H+dx)); xt=slice(max(0,-dx),min(H,H-dx)); o[ys,xs]=q[yt,xt]; return o
# the top of `up` (everything above its waist row) on the legs of `leg`
def body(up,wu,leg,wl,dx,sc,cut=None):
    p,c=cell(up)
    if cut: q=np.zeros((128,128),bool); q[cut[1]:,:cut[0]]=1; q&=(c[...,0]!=100)|(np.arange(128)[None]<cut[0]-4); p[q]=0; c[q]=[0,0,0,255]   # the thigh that was up
    P,C=cell(leg); dy=wl-wu; p2,c2=shift(p,dx,dy),shift(c,dx,dy,True); hip=(P[...,3]>0)&(C[...,0]!=100)&(C[...,0]!=50)&(yy>wl-8)&((xx<50)|(xx>81))|(yy>wl); P[~hip]=0; C[~hip]=[0,0,0,255]
    t=p2.copy(); t[wl+1:]=0; k=t[...,3]>0; P[k]=t[k]; C[k]=c2[k]
    for y in range(wl-6,wl+1):   # no daylight between the belt and the hips
        q=np.where(P[y,:,3]>0)[0]
        for x in range(q.min(),q.max()) if len(q) else ():
            if not P[y,x,3] and y>=wl-3: P[y,x]=[226,230,240,255]; C[y,x]=[0,0,0,255]
    lab,n=nd.label(P[...,3]>0,np.ones((3,3)))
    for j in range(1,n+1):
        if (lab==j).sum()<60: P[lab==j]=0; C[lab==j]=[0,0,0,255]
    A_=P[...,3]>0; nb=nd.convolve(A_.astype(int),np.ones((3,3),int),mode='constant')-1; z=A_&(nb<=3)&(yy>wl-9)&(yy<wl+1); P[z]=0; C[z]=[0,0,0,255]; m=dict(meta[up]); L=meta[leg]; m.update(z=1,b=1,hx=m['hx']+dx,hy=m['hy']+dy,nx=m['nx']+dx,fx=L['fx'],fy=L['fy'],sc=sc); return P,C,m
# an arm turned about the shoulder; mask says which pixels are the arm
def turn(k,mask,at,deg,off,clip):
    p,c=cell(k); P,C=p.copy(),c.copy(); P[mask]=0; C[mask]=[0,0,0,255]; a=np.radians(deg); yy,xx=np.mgrid[:128,:128]; dx,dy=xx-at[0],yy-at[1]; sx=np.rint(at[0]+dx*np.cos(a)+dy*np.sin(a)).astype(int); sy=np.rint(at[1]-dx*np.sin(a)+dy*np.cos(a)).astype(int)
    sx-=0; ok=(sx>=0)&(sy>=0)&(sx<128)&(sy<128); src=np.zeros((128,128),bool); src[ok]=mask[sy[ok],sx[ok]]; Q,R=np.zeros_like(p),np.zeros_like(c); R[...,3]=255; Q[src]=p[sy[src],sx[src]]; R[src]=c[sy[src],sx[src]]; Q,R=shift(Q,*off),shift(R,*off,True); Q[clip+1:]=0; R[clip+1:]=[0,0,0,255]; k_=Q[...,3]>0
    P[k_]=Q[k_]; C[k_]=R[k_]; al=P[...,3]>0; rim=k_&~(np.roll(k_,1,0)&np.roll(k_,-1,0)&np.roll(k_,1,1)&np.roll(k_,-1,1)); P[rim]=[20,18,24,255]; C[rim]=[0,0,0,255]; return P,C,dict(meta[k],z=1)
NEW=json.load(open(D+'recipe.json')); out={}; art=[]
yy,xx=np.mgrid[:128,:128]
for n,r in NEW.items():
    if r['do']=='body': q=body(*r['a'])
    else:
        p,c=cell(r['of']); x0,y1=r['arm']; m=meta[r['of']]; arm=(p[...,3]>0)&(xx>=x0)&(yy<=y1)&(yy<=y1-(x0+r['w']-xx).clip(0,99)*r.get('k',1.0)); q=turn(r['of'],arm,r['at'],r['deg'],r['off'],r['clip'])
    art.append((n,)+q)
so=S['SO']; h=so.shape[0]//2; n0=1+max(m['i'] for m in meta.values() if m.get('z')); rows=-(-(n0+len(art))//7); a=np.zeros((rows*128,896,4),np.uint8); b=a.copy(); b[...,3]=255; a[:h]=so[:h]; b[:h]=so[h:]
for i,(n,p,c,m) in enumerate(art):
    i+=n0; X,Y=i%7*128,i//7*128; a[Y:Y+128,X:X+128]=p; b[Y:Y+128,X:X+128]=c; m['i']=i; out[n]=m; meta[n]=m
S2=np.concatenate([a,b],0); t=D+'t.png'; Image.fromarray(S2).save(t,optimize=True); f='soul-'+hashlib.sha256(open(t,'rb').read()).hexdigest()[:8]+'.png'
if len(sys.argv)>1: os.remove(t); Image.fromarray(S2).save(sys.argv[1]+'dfs.png'); json.dump(meta,open(sys.argv[1]+'dfs.json','w'))
else: os.replace(t,A+f)
json.dump(dict(src='assets/'+f,meta=out),open(D+'poses.json','w'),separators=(',',':')); print(f,list(out))
