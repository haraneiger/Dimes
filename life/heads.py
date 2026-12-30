# run after build.py: the hands-on-hips man was drawn with his head hung, which hair and helmets can't sit on. Give him (and the big man) the upright head from the tossing pose
import json,os,numpy as np
from PIL import Image
from scipy import ndimage as nd
D=os.path.dirname(os.path.abspath(__file__))+'/'; M=json.load(open(D+'life.json')); assert not M['dj'].get('up'),'already done'
a=np.array(Image.open(D+'life.png').convert('RGBA')); h=a.shape[0]//2
def cell(k): i=M[k]['i']; X,Y=i%7*128,i//7*128; return a[Y:Y+128,X:X+128],a[h+Y:h+Y+128,X:X+128]
hm_at=lambda q:q
def head(k):
    p,c=cell(k); m=M[k]; sk=(c[...,0]==50)&(p[...,3]>0); lab,_=nd.label(sk); j=lab[m['hy']+3,m['hx']]; assert j
    s=nd.binary_fill_holes(lab==j); r=nd.binary_dilation(s,np.ones((3,3)))&~s&(p[...,3]>0)&(p[...,:3].max(-1)<110)&(c[...,0]!=100); return s|r,s
hm,hs=head('t1'); P,C=[x.copy() for x in cell('t1')]; T=M['t1']; ys,xs=np.where(hs); nb=ys.max(); nx=xs[ys>=nb-2].mean()
for k in ('dj','djH'):
    p,c=cell(k); m0,s0=head(k); ys,xs=np.where(s0); b=ys.max(); cx=xs[ys>=b-3].mean(); dy=int(round(b+2-nb)); dx=int(round(cx-nx))-3
    y,x=np.mgrid[:128,:128]; m0=m0|(nd.binary_dilation(s0,np.ones((3,3)),iterations=3)&(p[...,:3].max(-1)<110)&(c[...,0]==0)&(p[...,3]>0)&(y<ys.max()-1)); je=np.where(c[...,0]==100); top=je[0].min(); old=m0.copy(); p[m0]=0; c[m0]=0
    q=np.zeros_like(m0); yy,xx=np.where(hm); q[yy+dy,xx+dx]=True; p[yy+dy,xx+dx]=P[yy,xx]; c[yy+dy,xx+dx]=C[yy,xx]
    hole=nd.binary_fill_holes(p[...,3]>0)&(p[...,3]==0)&old        # the bit of shirt his chin used to cover
    lab,n=nd.label(p[...,3]>0,np.ones((3,3)))
    for j in range(1,n+1):
        if (lab==j).sum()<12: p[lab==j]=0; c[lab==j]=0
    e=(p[...,:3].max(-1).astype(int)-p[...,:3].min(-1)>45)&hm_at(q); p[e,:3]=235; al=c[...,0]==100
    if hole.any():
        idx=nd.distance_transform_edt(~al,return_distances=False,return_indices=True); hy,hx=np.where(hole); p[hy,hx]=p[idx[0][hy,hx],idx[1][hy,hx]]; c[hy,hx]=c[idx[0][hy,hx],idx[1][hy,hx]]
    M[k].update(hx=T['hx']+dx,hy=T['hy']+dy,up=1); print(k,dx,dy,int(hole.sum()),M[k])
M['clH']['sc']=1.02
Image.fromarray(a).save(D+'life.png',optimize=True); json.dump(M,open(D+'life.json','w'),separators=(',',':'))
