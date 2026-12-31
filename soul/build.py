# turns src/*.png into soul.png + soul.json, in the same recolourable format as heroes/ and life/
import os,sys,json; sys.dont_write_bytecode=True
import numpy as np
from PIL import Image
D=os.path.dirname(os.path.abspath(__file__))+'/'; L=D+'../life/'
src=open(L+'build.py').read(); src=src[:src.index('P={}\n')].replace("S=D+'src/'","S=SRC"); g={'__file__':L+'build.py','SRC':D+'src/','__name__':'lifebuild'}; exec(compile(src,'lifebuild','exec'),g)
cell,anchor,B=g['cell'],g['anchor'],g['B']
P={}
for f,ks in dict(fire='sp yl pt hs',talk='ta ls ar sh',hands='lo fb bo sa',char='no ck ne er',sit2='st tw bh lf',heavy='taH ylH shH ptH',hhands='loH fbH boH saH',hchar='lsH arH neH spH',griddy='gr0 gr1 gr2 gr3',step='gr4 nn1 - hf4',roll='hf0 hf5 hf0H hf5H',folks='- hf1 hf2 hf3',whip='wh0 wh1 nn0 -',dab='da0 da1 - -',hgriddy='gr0H gr1H gr2H gr3H',hfolks='- hf1H hf2H hf3H',hwhip='wh0H wh1H nn0H nn1H',hdance='da1H - - -',greet='op hg tp bp',jog='j0 j1 j2 j3',walk='w0 w1 w2 w3',hgreet='w0H w2H opH tpH',hgreet2='w1H hgH bpH j0H',tablet='tb tk dk th').items():
    for i,k in enumerate(ks.split()):
        if k!='-': P[k]=(f,i)
OPEN='op hg tp bp j0 j1 j2 j3 w0 w1 w2 w3 tk w0H w1H w2H opH hgH tpH bpH j0H hf5 sp yl pt hs ck lf ylH ptH st spH gr0 gr1 gr2 gr3 gr4 nn0 nn1 wh0 wh1 hf0 hf1 hf2 hf3 hf4 gr0H gr1H gr2H gr3H hf2H nn0H nn1H wh0H wh1H'.split(); OVER='sa er bh hs sp saH spH gr3 gr4 da1 gr3H da1H hf1 hf1H wh1'.split()
ABS={}; FIX={}
if os.path.exists(D+'fix.json'): j=json.load(open(D+'fix.json')); ABS=j.get('abs',{}); FIX=j.get('fix',{})
cols=7; rows=-(-len(P)//cols); art=np.zeros((rows*128,cols*128,4),np.uint8); cls=np.zeros(art.shape[:2],np.uint8); meta={}
for i,(k,(f,n)) in enumerate(P.items()):
    p=cell(f,n); h,w=p.shape[:2]
    if w>128: p=p[:,(w-128)//2:(w-128)//2+128]; w=128
    sc,ax,ay,tk=(1,*ABS[k],'abs') if k in ABS else anchor(p); ax+=FIX.get(k,[0,0])[0]; ay+=FIX.get(k,[0,0])[1]
    ox=(128-w)//2; oy=max(0,122-h); p=p[:128]; h=p.shape[0]; hx,hy=ox+ax,oy+ay
    q=np.zeros((128,128,4),np.uint8); q[oy:oy+h,ox:ox+w]=p[:128-oy]
    c=B.classify(q,k,0,0,hx,hy); yy,xx=np.mgrid[0:128,0:128]
    r=B.norm(q,c,(abs(xx-hx-2)<8)&(abs(yy-hy)<9)); X,Y=i%cols*128,i//cols*128
    c=np.where(r[...,3]>0,c,0); art[Y:Y+128,X:X+128]=r; cls[Y:Y+128,X:X+128]=c
    ys,xs=np.where(r[...,3]>0); lo=xs[ys>ys.max()-6]
    try: nx=B.chest(c,hx,hy)
    except Exception: nx=hx
    meta[k]=dict(b=1,z=1,i=i,hx=int(hx),hy=int(hy),fy=int(ys.max()),nx=int(nx),fx=int((lo.min()+lo.max())//2),**({'o':1} if k in OPEN else {}),**({'v':1} if k in OVER else {}))
    print(k,round(float(sc),2),tk,(w,h),hx,hy,nx)
# same height as the life/ sheets once drawn
for f,k in dict(fire='pt',talk='ta',hands='fb',char='no',sit2='tw',heavy='taH',hhands='fbH',hchar='lsH').items():
    u=meta[k]; sc=round({'tw':74}.get(k,95 if k[-1]=='H' else 98)/(u['fy']-u['hy']),3)
    for q,(g_,_) in P.items():
        if g_==f: meta[q]['sc']=sc
    print(f,sc)
for f,v in dict(griddy=1.05,step=1.09,folks=1.02,roll=1.02,whip=1.08,dab=1.04,hgriddy=1.0,hfolks=1.0,hwhip=1.0,hdance=.99,greet=1.03,jog=1.15,walk=1.17,hgreet=1.02,hgreet2=1.02,tablet=.88).items():
    for q,(g_,_) in P.items():
        if g_==f: meta[q]['sc']=v
m=np.zeros_like(art); m[...,0]=m[...,1]=m[...,2]=cls*50; m[...,3]=255
Image.fromarray(np.concatenate([art,m],0)).save(D+'soul.png',optimize=True)
import importlib.util as _v; _t=_v.spec_from_file_location('st',D+'../jersey/stripes.py'); _q=_v.module_from_spec(_t); _t.loader.exec_module(_q); _q.mark(D+'soul.png',D+'soul.png',len(P),rows)   # sleeve stripes, for the uniforms
z=np.array(Image.open(D+'soul.png')); H=rows*128   # teeth aren't stripes
for k,u in meta.items():
    X,Y=u['i']%cols*128+u['hx'],H+u['i']//cols*128+u['hy']; b=z[Y-4:Y+13,X-6:X+15]; b[b[...,0]==250]=[0,0,0,255]
# hands and arms that pass in front of the face are marked in the green channel (7), so the helmet goes behind them
ARM={'da1':lambda x,y:y>=1.0-0.30*x,'da1H':lambda x,y:y>=3-0.20*x}
from scipy import ndimage as nd
for k in OVER:
    u=meta[k]; X,Y=u['i']%cols*128,u['i']//cols*128; a=art[Y:Y+128,X:X+128].astype(int); c=cls[Y:Y+128,X:X+128]; al=a[...,3]>0; lu=a[...,:3].mean(-1); sa=a[...,:3].max(-1)-a[...,:3].min(-1)
    yy,xx=np.mgrid[0:128,0:128]; dx,dy=xx-u['hx'],yy-u['hy']; w=al&(c==0)&(lu>120)&(sa<50); lab,n=nd.label(w,np.ones((3,3))); keep=np.zeros((128,128),bool)
    for j in range(1,n+1):
        b=lab==j
        if b.sum()>=24: keep|=b
    if k in ARM: keep|=al&(c==1)&ARM[k](dx,dy)&(abs(dx)<30)&(dy<18)
    keep=(nd.binary_dilation(keep,np.ones((3,3)))&al&(keep|(lu<70)))&(abs(dx)<26)&(dy>-24)&(dy<20)
    if keep.any(): z[H+Y:H+Y+128,X:X+128,1][keep]=7; meta[k]['a']=1
Image.fromarray(z).save(D+'soul.png',optimize=True)
json.dump(meta,open(D+'soul.json','w'),separators=(',',':')); print(art.shape,os.path.getsize(D+'soul.png'))
pal=np.array([[0,0,0],[230,160,110],[210,40,40],[240,200,60],[60,60,220]],np.uint8); V=pal[cls]; V[(cls==0)&(art[...,3]>0)]=[255,255,255]
for k,d in meta.items():
    x,y=d['i']%cols*128+d['hx'],d['i']//cols*128+d['hy']; V[y,x-4:x+5]=[0,255,0]; V[y-4:y+5,x]=[0,255,0]
if '-v' in sys.argv: Image.fromarray(V).resize((V.shape[1]*2,V.shape[0]*2),0).save(sys.argv[-1])
