import sys,os; sys.dont_write_bytecode=True
import sys,os,json,numpy as np
D=os.path.dirname(os.path.abspath(__file__))+'/'; H=D+'../heroes/'; os.chdir(H); sys.path.insert(0,H)
import importlib.util as _u; _s=_u.spec_from_file_location("hb",H+"build.py"); B=_u.module_from_spec(_s); _s.loader.exec_module(B)
from PIL import Image
from scipy import ndimage as nd
S=D+'src/'
def cell(f,i):
    a=np.array(Image.open(S+f+'.png').convert('RGBA')); h,w=a.shape[:2]; lab,n=nd.label(nd.binary_dilation(a[...,3]>120,np.ones((5,5))))
    # figure = every blob whose centre lies in the quadrant
    m=np.zeros((h,w),bool)
    for k in range(1,n+1):
        b=lab==k; y,x=nd.center_of_mass(b)
        if (y>=h/2)==(i>1) and (x>=w/2)==(i%2==1): m|=b
    m&=a[...,3]>120; ys,xs=np.where(m); p=np.where(m[...,None],a,0)[ys.min():ys.max()+1,xs.min():xs.max()+1]
    p=p.copy(); p[...,3]=np.where(p[...,3]>120,255,0)
    if f=='teamH': p=np.array(Image.fromarray(p).resize((round(p.shape[1]*1.2),round(p.shape[0]*1.2)),0))   # this sheet came out at a smaller scale
    return p
lum=lambda a:a[...,:3].astype(float)@np.array([.3,.59,.11])*(a[...,3]>120)
T=[]
for k in ('QB0','QB1','OL1','LB1','DL1','TE1','LB0','CB1'):
    f,ax,ay=B.A[k]; T.append((k,lum(B.sh(f)[ay-13:ay+11,ax-12:ax+14])))
def anchor(p,hint=None):
    L=lum(np.pad(p,((16,16),(16,16),(0,0)))); best=(-9,)
    for k,t in T:
        tz=t-t.mean(); tn=np.sqrt((tz**2).sum())
        for y in range(0,min(L.shape[0]-24,64)):
            for x in range(0,L.shape[1]-26):
                q=L[y:y+24,x:x+26]; z=q-q.mean(); d=np.sqrt((z**2).sum())
                if d<1: continue
                c=(z*tz).sum()/d/tn
                if c>best[0]: best=(c,x+12-16,y+13-16,k)
    return best
P={}
for f,ks in dict(toss='t0 t1 t2 wk',dance='d0 d1 d2 d3',big='g0 g1 g2 g3',sit='s0 s1 s2 s3',team='ch hi kn cl',mood='dj db pr li',sitH='s0H s1H s2H s3H',moodH='djH dbH prH liH',teamH='chH hiH knH clH').items():
    for i,k in enumerate(ks.split()): P[k]=(f,i)
OPEN='wk d0 d1 d2 d3 g0 g1 g2 g3 ch hi kn cl db li dbH liH chH hiH knH clH prH'.split(); OVER='db d3 dbH'.split()
staff={'c0':('coach',0),'c1':('coach',1),'c2':('coach',2),'c3':('coach',3),'cw0':('cwalk',0),'cw1':('cwalk',1),'r0':('staff',0),'r1':('staff',1),'r2':('staff',2),'r3':('staff',3),'pb':('props',0),'pc':('props',1),'pt':('props',2),'pf':('props',3)}
FIX={}; ABS={'db':(30,13),'dbH':(33,14),'li':(29, 30),'liH':(29, 30)}
if os.path.exists(D+'fix.json'): FIX=json.load(open(D+'fix.json'))
N=len(P)+len(staff); cols=7; rows=-(-N//cols); art=np.zeros((rows*128,cols*128,4),np.uint8); cls=np.zeros(art.shape[:2],np.uint8); meta={}; i=0
for k,(f,j) in P.items():
    p=cell(f,j); sc,ax,ay,tk=(1,*ABS[k],'abs') if k in ABS else anchor(p); ax+=FIX.get(k,[0,0])[0]; ay+=FIX.get(k,[0,0])[1]
    h,w=p.shape[:2]; ox=(128-w)//2; oy=122-h; hx,hy=ox+ax,oy+ay
    q=np.zeros((128,128,4),np.uint8); q[max(0,oy):oy+h,max(0,ox):ox+w]=p[max(0,-oy):,max(0,-ox):128+max(0,-ox)][:128]
    c=B.classify(q,k,0,0,hx,hy); yy,xx=np.mgrid[0:128,0:128]
    r=B.norm(q,c,(abs(xx-hx-2)<8)&(abs(yy-hy)<9)); X,Y=i%cols*128,i//cols*128; art[Y:Y+128,X:X+128]=r; c=np.where(r[...,3]>0,c,0); cls[Y:Y+128,X:X+128]=c
    ys,xs=np.where(r[...,3]>0); lo=xs[ys>ys.max()-6]
    try: nx=B.chest(c,hx,hy)
    except Exception: nx=hx
    meta[k]=dict(b=1,i=i,hx=int(hx),hy=int(hy),fy=int(ys.max()),nx=int(nx),fx=int((lo.min()+lo.max())//2) if k[:2]!='ch' else int(hx),**({'o':1} if k in OPEN else {}),**({'v':1} if k in OVER else {})); print(k,f,round(sc,3),tk,(w,h),hx,hy,nx); i+=1
# the sheets came out at slightly different sizes: sc brings each one back to the height the player walks at
ref={'':98,'H':95}; up=dict(toss='t0',sit='s3',team='hi',mood='dj',sitH='s3H',moodH='djH',teamH='hiH')
for k,(f,j) in P.items():
    if f in up: u=meta[up[f]]; meta[k]['sc']=round(ref['H' if f[-1]=='H' else '']/(u['fy']-u['hy'])*(1 if up[f][:2] not in('dj','hi') else .97),3)
for k,(f,j) in staff.items():
    p=cell(f,j); h,w=p.shape[:2]; ox=(128-w)//2; oy=122-h; assert w<=128,(k,w)
    q=np.zeros((128,128,4),np.uint8); q[oy:oy+h,ox:ox+w]=p; hh,s,v=B.hsv(q.astype(float)); al=q[...,3]>120; c=np.zeros((128,128),np.uint8)
    c[al&((hh<11)|(hh>345))&(s>.5)&(v>.25)]=B.JE
    if k[0] in 'cr': c[al&(hh>=11)&(hh<34)&(s>.42)&(v>.25)]=B.SK
    if k[0]=='c': c[al&(s<.2)&(v>.22)&(v<.72)&(np.mgrid[0:128,0:128][0]<oy+24)&(c==0)]=B.HA
    r=q.copy(); L=lum(q); m=c==B.SK
    if m.any(): r[m,:3]=np.clip(L[m]/np.percentile(L[m],70)*128,0,255)[:,None]
    m=c==B.JE; r[m,:3]=q[m][:,:3].max(-1)[:,None]; m=c==B.HA; r[m,:3]=L[m][:,None]
    X,Y=i%cols*128,i//cols*128; art[Y:Y+128,X:X+128]=r; cls[Y:Y+128,X:X+128]=c; ys,xs=np.where(al); lo=xs[ys>ys.max()-6]
    meta[k]=dict(b=1,i=i,fy=121,x0=int(xs.min()),x1=int(xs.max()),y0=int(ys.min()),fx=int((lo.min()+lo.max())//2) if k!='c2' else 64); print(k,meta[k]); i+=1
m=np.zeros_like(art); m[...,0]=m[...,1]=m[...,2]=cls*50; m[...,3]=255
Image.fromarray(np.concatenate([art,m],0)).save(D+'life.png',optimize=True); json.dump(meta,open(D+'life.json','w'),separators=(',',':')); print(art.shape,os.path.getsize(D+'life.png'))
