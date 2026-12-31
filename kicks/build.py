# packs src/kick.png (the kicker, from behind) and src/line.png (holder, blockers, rushers) into kicks.png: colour art on top, a map of what each pixel is underneath (50 skin, 100 club colour, 150 helmet, 250 sleeve band), same idea as heroes/
import os,json,colorsys,numpy as np
from PIL import Image
from scipy import ndimage as nd
D=os.path.dirname(os.path.abspath(__file__))+'/'
def key(path):
    a=np.array(Image.open(path).convert('RGBA'))
    if a.shape[1]==2048:   # the raw drawing on white: take the page off, then bring it to the kicker's scale
        rgb=a[...,:3].astype(int); lab,n=nd.label(rgb.min(-1)>226); ids=set(np.unique(np.concatenate([lab[0],lab[-1],lab[:,0],lab[:,-1]])))-{0}; bg=np.isin(lab,list(ids)); al=(~bg).astype(float); r=[]
        h,w=al.shape[0]//4,al.shape[1]//4; A=al.reshape(h,4,w,4).mean((1,3)); o=np.zeros((h,w,4),np.uint8)
        blk=a[...,:3].reshape(h,4,w,4,3).transpose(0,2,1,3,4).reshape(h,w,16,3); m=(~bg).reshape(h,4,w,4).transpose(0,2,1,3).reshape(h,w,16)
        for y in range(h):
            for x in range(w):
                if A[y,x]>=0.5: o[y,x,:3]=np.median(blk[y,x][m[y,x]],0); o[y,x,3]=255
        return o
    a[...,3]=np.where(a[...,3]>120,255,0); return a
if not os.path.exists(D+'src/line.png'): Image.fromarray(key('/tmp/lineraw.png')).save(D+'src/line.png')
NAMES=[('kick',['k0','k1','k2','k3','k4','k5','k6','k7']),('line',['h0','h1','o0','o1','d0','d1','d2','d3'])]
art=np.zeros((512,512,4),np.uint8); cls=np.zeros((512,512),np.uint8); meta={}; n=0
for f,ks in NAMES:
    a=key(D+'src/'+f+'.png'); H,W=a.shape[:2]; lab,N=nd.label(nd.binary_dilation(a[...,3]>0,np.ones((3,3)))); 
    for j,k in enumerate(ks):
        m=np.zeros((H,W),bool)
        for t in range(1,N+1):
            b=lab==t
            if b.sum()<40: continue
            y,x=nd.center_of_mass(b)
            if (y>=H/2)==(j>3) and int(x//(W/4))==j%4: m|=b
        m&=a[...,3]>0; ys,xs=np.where(m); p=np.where(m[...,None],a,0)[ys.min():ys.max()+1,xs.min():xs.max()+1]; h,w=p.shape[:2]; assert h<=126 and w<=128,(k,w,h)
        ox,oy=(128-w)//2,125-h; q=np.zeros((128,128,4),np.uint8); q[oy:oy+h,ox:ox+w]=p
        r,g,b=[q[...,i]/255. for i in range(3)]; mx=np.maximum(np.maximum(r,g),b); mn=np.minimum(np.minimum(r,g),b); d=mx-mn+1e-9; hh=np.where(mx==r,((g-b)/d)%6,np.where(mx==g,(b-r)/d+2,(r-g)/d+4))*60%360; s=(mx-mn)/(mx+1e-9); al=q[...,3]>0
        c=np.zeros((128,128),np.uint8); T_=14.5 if f=='line' else 9; red=al&((hh<T_)|(hh>345))&(s>.55)&(mx>.2); warm=al&(hh>=T_)&(hh<50)&(s>.38)&(mx>.2)&~red
        # helmet: everything warm (and its stripe) in the dome; the dome is the top blob
        dome=warm&(hh>=27); l2,nn=nd.label(nd.binary_closing(dome|(red&nd.binary_dilation(dome,np.ones((5,5)))),np.ones((5,5)))); big=max(range(1,nn+1),key=lambda t:(l2==t).sum()); D_=l2==big; by_,bx_=nd.center_of_mass(D_)
        for t in range(1,nn+1):   # the stripe can split the dome in two
            z=l2==t
            if z.sum()>25 and abs(nd.center_of_mass(z)[0]-by_)<9 and abs(nd.center_of_mass(z)[1]-bx_)<24: D_|=z
        yy,xx=np.where(D_); hy0,hy1,hx0,hx1=yy.min(),yy.max(),xx.min(),xx.max()
        c[red]=100; c[warm]=50; helm=warm&D_; c[helm]=150; stripe=red&D_; c[stripe]=100
        for t in range(3):   # single odd pixels take their neighbours' side
            for v in (50,100,150):
                l3,n3=nd.label(c==v)
                for u in range(1,n3+1):
                    z=l3==u
                    if z.sum()<4: ring=nd.binary_dilation(z,np.ones((3,3)))&~z&al; bc=np.bincount(c[ring],minlength=251) if ring.any() else [1]; c[z]=int(np.argmax(bc))
        # white bands on the sleeves
        white=al&(s<.22)&(mx>.62); l4,n4=nd.label(white)
        for u in range(1,n4+1):
            z=l4==u; ring=nd.binary_dilation(z,np.ones((3,3)))&~z&al
            y=np.where(z)[0].mean()
            if z.sum()<60 and ring.any() and (c[ring]==100).mean()>.45 and y>hy1-4: c[z]=250
        o=q.copy(); L=q[...,:3].astype(float)@np.array([.3,.59,.11]); z=c==50; o[z,:3]=np.clip(L[z]/max(1,np.percentile(L[z],70))*128,0,255)[:,None]
        for v in (100,150): z=c==v; o[z,:3]=np.clip(q[z][:,:3].max(-1)*(1.12 if v==100 else 1.18),0,255)[:,None]
        body=(c==100)&~D_; l5,n5=nd.label(nd.binary_opening(body,np.ones((3,3)))); t=max(range(1,n5+1),key=lambda t:(l5==t).sum()); by,bx=np.where(l5==t)
        # the widest clear run across the back is where the number goes
        X,Y=n%4*128,n//4*128; art[Y:Y+128,X:X+128]=o; cls[Y:Y+128,X:X+128]=np.where(al,c,0); fy=125-1; lo=np.where(al)[1][np.where(al)[0]>fy-7]
        meta[k]=dict(i=n,fy=int(fy),fx=int((lo.min()+lo.max())//2),hx=int((hx0+hx1)//2),hy=int((hy0+hy1)//2),h=int(h),w=int(w),bx=int(np.median(bx)),by0=int(max(by.min(),hy1)),by1=int(by.max())); print(k,meta[k]); n+=1
m=np.zeros_like(art); m[...,0]=m[...,1]=m[...,2]=cls; m[...,3]=255; Image.fromarray(np.concatenate([art,m],0)).save(D+'kicks.png',optimize=True); json.dump(meta,open(D+'kicks.json','w'),separators=(',',':')); print(os.path.getsize(D+'kicks.png'))
pal={0:(255,255,255),50:(230,160,110),100:(210,40,40),150:(240,200,60),250:(80,80,240)}; V=np.zeros((512,512,3),np.uint8)+90
for v,co in pal.items(): V[(cls==v)&(art[...,3]>0)]=co
Image.fromarray(V).resize((1024,1024),0).save('/tmp/kcls.png')
