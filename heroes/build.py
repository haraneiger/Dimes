# packs the SpriteCook sheets into one art sheet for the game: colour art plus a "what is this pixel" map (skin/jersey/helmet/hair)
from scipy import ndimage as nd
import numpy as np, json, colorsys, base64, io
from PIL import Image
A=json.load(open('anchors.json')); S={}
for i in range(8): A['h%d'%i]=['h1',33+64*(i%4),24 if i<4 else 150]
def sh(f): return S.setdefault(f,np.array(Image.open(f+'.png').convert('RGBA')))
def hsv(a):
    r,g,b=[a[...,i]/255. for i in range(3)]; mx=np.maximum(np.maximum(r,g),b); mn=np.minimum(np.minimum(r,g),b); d=mx-mn+1e-9
    h=np.where(mx==r,((g-b)/d)%6,np.where(mx==g,(b-r)/d+2,(r-g)/d+4))*60%360; return h,np.where(mx>0,(mx-mn)/(mx+1e-9),0),mx
BALL={'QB0':(46,42,69,68),'RB0':(170,63,190,78),'QB1':(85,56,104,78),'RB1':(218,36,240,60),'WR1':(28,131,50,153),'TE1':(185,188,212,213),'S1':(148,134,171,158),'K0':(74,182,91,205)}
HELM={'TE0':(169,181,193,206),'WR0':(30,205,54,230),'S0':(209,222,237,249)}
F=['QB0','QB1','RB0','RB1','WR0','WR1','TE0','TE1','OL0','OL1','DL0','DL1','LB0','LB1','CB0','CB1','S0','S1','K0','K1','w1_0','w1_1','w2_0','w2_1','w3_0','w3_1','w3_2','w3_3']
SK=1;JE=2;HE=3;HA=4
def classify(a,k,ox,oy,ax,ay):
    h,s,v=hsv(a.astype(float)); al=a[...,3]>120; c=np.zeros(al.shape,np.uint8)
    skin=al&(h>=11)&(h<34)&(s>.28)&(v>.1); red=al&(((h<11)|(h>345))&(s>.5)&(v>.3)|((h<12)|(h>335))&(s>.45)&(v<=.3)); gold=al&(h>=34)&(h<62)&(s>.45)&(v>.4)
    c[skin]=SK; c[red]=JE; c[gold]=HE
    yy,xx=np.mgrid[0:a.shape[0],0:a.shape[1]]; X=xx+ox; Y=yy+oy
    face=(X>=ax-9)&(X<=ax+13)&(Y<=ay+12)&(Y>=ay-13); c[face&(c==HE)]=SK
    mouth=(X>=ax-1)&(X<=ax+9)&(Y>=ay+4)&(Y<=ay+12); lab,n=nd.label(c==JE,np.ones((3,3)))
    for i in range(1,n+1):
        m=lab==i; z=m.sum()
        if z<60 and (m&face).sum()>z*0.6: c[m]=SK; c[m&mouth&(v>.22)]=0
        elif z<8:
            r=nd.binary_dilation(m,np.ones((3,3)))&~m&al; b=np.bincount(c[r],minlength=5) if r.any() else [1]; c[m]=int(np.argmax(b))
    for B,kind in ((BALL,'b'),(HELM,'h')):
        if k in B:
            x0,y0,x1,y1=B[k]; m=(X>=x0)&(X<=x1)&(Y>=y0)&(Y<=y1)&(c==SK); 
            if kind=='b': m&=(h<21.5)&(s>.6)|(v<.42)
            if kind=='h': c[m&(h>24)&(v>.42)]=HE; m&=~((h>24)&(v>.42))
            c[m]=0
    return c
def norm(a,c,face):
    out=a.copy(); L=a[...,:3].astype(float)@np.array([.3,.59,.11])
    m=(c==SK); ref=np.percentile(L[m&face],70); q=np.clip(L/ref*128,0,255); out[m,0]=out[m,1]=out[m,2]=q[m]
    V=a[...,:3].max(-1).astype(float)
    for t in (JE,HE): m=c==t; out[m,0]=out[m,1]=out[m,2]=V[m]
    return out
BH={}
def bald(k):
    f,ax,ay=A[k]; a=sh(f); p=a[ay-22:ay+22,ax-22:ax+22]; c=classify(p,k,ax-22,ay-22,ax,ay); yy,xx=np.mgrid[0:44,0:44]; q=norm(p,c,(abs(xx-24)<8)&(abs(yy-22)<9)); q[...,3]=np.where(p[...,3]>120,255,0); return q,c
def chest(c,hx,hy):
    r=hy+24; x=hx; row=c[r]
    while x>0 and row[x-1]==JE: x-=1
    a=x; x=hx
    while x<127 and row[x+1]==JE: x+=1
    return (a+x)//2
CW=128; cols=7; rows=4; art=np.zeros((rows*CW+44,cols*CW,4),np.uint8); cls=np.zeros(art.shape[:2],np.uint8); meta={}
for i,k in enumerate(F):
    f,ax,ay=A[k]; a=sh(f); ox,oy=128*(ax//128),128*(ay//128); p=a[oy:oy+128,ox:ox+128]; c=classify(p,k,ox,oy,ax,ay)
    yy,xx=np.mgrid[0:128,0:128]; face=(abs(xx-(ax-ox)-2)<8)&(abs(yy-(ay-oy))<9); q=norm(p,c,face); q[...,3]=np.where(p[...,3]>120,255,0)
    if k in ('WR0','WR1'):   # his own hairline would show under other hair: give him the plain head
        b,bc=bald('b0' if k=='WR0' else 'b4'); hx,hy=ax-ox,ay-oy
        for yy_ in range(6,34):
            for xx_ in range(11,36):
                Y_,X_=hy-22+yy_,hx-22+xx_
                if yy_<33 and b[yy_,xx_,3] and bc[yy_,xx_]!=JE: q[Y_,X_]=b[yy_,xx_]; c[Y_,X_]=bc[yy_,xx_]
                elif yy_<22 and not b[yy_,xx_,3]: q[Y_,X_]=0; c[Y_,X_]=0
    X,Y=(i%cols)*CW,(i//cols)*CW; art[Y:Y+128,X:X+128]=q; cls[Y:Y+128,X:X+128]=np.where(q[...,3]>0,c,0)
    ys,xs=np.where(q[...,3]>0); ft=ys.max(); lo=xs[ys>ft-6]; meta[k]=dict(i=i,hx=int(ax-ox),hy=int(ay-oy),fy=int(ft),nx=chest(np.where(q[...,3]>0,c,0),int(ax-ox),int(ay-oy)),fx=int((lo.min()+lo.max())//2) if k not in('S0','RB1','WR1','K1') else int(ax-ox))
# hair layers (44 x 44 around the head) and beards
Y0=rows*CW; n=0
def layer(k,ref,region,name):
    global n
    f,ax,ay=A[k]; a=sh(f); y0,x0=ay-20,ax-20; p=np.zeros((44,44,4),np.uint8); sy0=max(0,y0); q=a[sy0:y0+44,max(0,x0):x0+44]; p[sy0-y0:sy0-y0+q.shape[0],max(0,-x0):max(0,-x0)+q.shape[1]]=q
    h,s,v=hsv(p.astype(float)); m=(p[...,3]>120)&(v<.36)&(s<.5); yy,xx=np.mgrid[0:44,0:44]; m&=region(xx-20,yy-20)
    lab,nn=nd.label(m,np.ones((3,3)))
    for i in range(1,nn+1):
        if (lab==i).sum()<5: m[lab==i]=False
    o=np.zeros((44,44,4),np.uint8); L=p[...,:3].astype(float)@np.array([.3,.59,.11]); g=np.clip(70+L*2.6,0,255); o[m]=np.stack([g,g,g,np.full(g.shape,255)],-1)[m].astype(np.uint8)
    cc=np.where(m,HA,0).astype(np.uint8)
    if name[0]=='o': # shouting beards bring their own mouth
        pass
    art[Y0:Y0+44,n*44:n*44+44]=o; cls[Y0:Y0+44,n*44:n*44+44]=cc; meta[name]=n; n+=1
for i in range(7): layer('h%d'%i,None,lambda x,y: ~((x>-1)&(x<11)&(y>-3)&(y<14)) ,'h%d'%i)
for i in (1,2,3): layer('b%d'%i,None,lambda x,y: (y>4)|((x<1)&(y>-1)),'b%d'%i)
for i in (1,2,3): layer('b%d'%(i+4),None,lambda x,y: (y>4)|((x<1)&(y>-1)),'o%d'%i)
if __name__=='__main__':
    im=Image.fromarray(art); im.save('art.png'); 
    # one file: art on top, map below as flat greys
    m=np.zeros_like(art); m[...,0]=m[...,1]=m[...,2]=cls*50; m[...,3]=255; both=np.concatenate([art,m],0); Image.fromarray(both).save('heroes.png',optimize=True); json.dump(meta,open('heroes.json','w'),separators=(',',':'))
    import os; print(both.shape,os.path.getsize('heroes.png'),meta)
    pal=np.array([[0,0,0],[230,160,110],[210,40,40],[240,200,60],[60,60,220]],np.uint8); V=pal[cls]; V[(cls==0)&(art[...,3]>0)]=[255,255,255]; Image.fromarray(V).resize((art.shape[1]*2,art.shape[0]*2),0).save('v.png')
