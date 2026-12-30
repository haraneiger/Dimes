# marks the white sleeve stripes on both player sheets as their own material (class 5, 250 in the lower half), so each club can wear its own trim
# usage: python3 stripes.py in.png out.png cells rows
import sys,numpy as np
from PIL import Image
from scipy import ndimage as nd
def mark(src,out,n,rows,skip=()):
    a=np.array(Image.open(src).convert('RGBA')); h=a.shape[0]//2; tot=0
    for i in range(n):
        if i in skip: continue
        X,Y=i%7*128,i//7*128; p=a[Y:Y+128,X:X+128]; c=a[h+Y:h+Y+128,X:X+128,0].astype(int); al=p[...,3]>0; je=c==100
        if not je.any(): continue
        L=p[...,:3].astype(float).mean(-1); sat=p[...,:3].max(-1).astype(int)-p[...,:3].min(-1); w=al&(c==0)&(L>140)&(sat<60)
        lab,k=nd.label(w,np.ones((3,3)))
        for j in range(1,k+1):
            m=lab==j; s=m.sum(); ys,xs=np.where(m)
            if s<3 or s>60: continue
            ring=nd.binary_dilation(m,np.ones((3,3)))&~m; jr=(je&ring).sum()/max(1,ring.sum()); jy=np.where(je)[0]
            if jr<.42 or ys.mean()>jy.min()+34: continue
            a[h+Y:h+Y+128,X:X+128,:3][m]=250; tot+=s
    Image.fromarray(a).save(out,optimize=True); print(out,tot)
if __name__=='__main__': mark(sys.argv[1],sys.argv[2],int(sys.argv[3]),int(sys.argv[4]))
