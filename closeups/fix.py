# Repairs the close-up drawings: reads the sheets in assets/ as they were on 2026-12-31 and writes corrected ones plus what changed in their data (fix.json).
# 1 heads with lumps that read as extra ears get a clean head from another pose of the same man   2 mouths filed as jersey cloth, and red smears beside the jaw
# 3 a hug in three layers: two bodies, then each man's near arm around the other's back           4 how far hair has to drop to sit on a smaller head
import json,re,os,sys,hashlib,numpy as np
from PIL import Image
from scipy import ndimage as nd
D=os.path.dirname(os.path.abspath(__file__))+'/'; A=D+'../assets/'; SRC=dict(LF='life-9aab4b00.png',SO='soul-68ccdebe.png')
html=open(D+'../index.html').read(); meta={}
for m in re.finditer(r'Object\.assign\(HERO_META,(\{"(?:t0|sp)".*?\}\})\);',html): meta.update(json.loads(m.group(1)))
meta={k:v for k,v in meta.items()}; S={k:np.array(Image.open(A+f).convert('RGBA')) for k,f in SRC.items()}; T3=np.ones((3,3),bool); yy,xx=np.mgrid[:128,:128]
def cell(k,src=S):
    m=meta[k]; a=src['SO' if m.get('z') else 'LF']; h=a.shape[0]//2; X,Y=m['i']%7*128,m['i']//7*128; return a[Y:Y+128,X:X+128],a[h+Y:h+Y+128,X:X+128]
p,c=cell('no'); b=(xx>72)&(yy>27)&(yy<34); p[b]=0; c[b]=[0,0,0,255]; b=(xx==72)&(yy>27)&(yy<34); p[b]=[20,16,16,255]; c[b]=[0,0,0,255]   # a tuft on his chin
p,c=cell('hs'); b=(c[...,0]==50)&(yy<34)&(xx>58)&(xx<79); c[b]=[150,150,150,255]   # the helmet he holds: no skin in it
O={k:v.copy() for k,v in S.items()}; out={}
def head(k,src=O):
    p,c=cell(k,src); m=meta[k]; dx,dy=xx-m['hx'],yy-m['hy']; al=p[...,3]>0; box=(abs(dx-1)<15)&(dy>-17)&(dy<17); sk=(c[...,0]==50)&al&box&(c[...,1]!=7)
    lab,_=nd.label(sk); j=lab[m['hy']+3,m['hx']] or np.bincount(lab[sk]).argmax(); s=nd.binary_fill_holes(nd.binary_closing(lab==j,T3)&al&(c[...,0]!=100)|(lab==j)); dark=p[...,:3].max(-1)<110
    r=nd.binary_dilation(s,T3)&~s&al&dark&(c[...,0]!=100)&(c[...,1]!=7); return s|r,s
def chin(s):   # lowest row that is still as wide as a jaw
    w=s.sum(1); ys=np.where(w>=9)[0]; return ys.max()
GIVE=dict(ta='d0',ls='no',ar='t2',sh='da0',fb='da0',lo='da0',bo='da0',sp='st',yl='st',pt='st',ck='d1',er='da0',hi='d0',pr='t2')
DROP={'ck':2}
OPEN={'d0':1,'d1':1,'st':1,'da0':0,'no':0,'t2':0}
for k,g in GIVE.items():
    p,c=cell(k); hm,hs=head(g); P,C=cell(g,O); m=meta[k]; u=meta[g]; m0,s0=head(k)
    ys,xs=np.where(hs&(yy<u['hy']+8)); gx=(xs.min()+xs.max())/2; ys0,xs0=np.where(s0&(yy<m['hy']+8)); kx=(xs0.min()+xs0.max())/2
    gb=max(np.where(hs)[0]); kb=max(np.where(s0)[0]); dx=int(round(kx-gx)); dy=int(kb-gb)+DROP.get(k,0)
    keep=c[...,1]==7; al=p[...,3]>0; old=m0|(nd.binary_dilation(s0,T3,iterations=2)&al&(p[...,:3].max(-1)<110)&(c[...,0]!=100)&(yy<m['hy']+6)); old|=nd.binary_dilation(old,T3,iterations=2)&al&(p[...,:3].max(-1)<110)&(yy<kb-6); old&=~keep
    was=c.copy(); wp=p.copy(); p[old]=0; c[old]=[0,0,0,255]; yy_,xx_=np.where(hm); Y,X=yy_+dy,xx_+dx; ok=(Y>=0)&(X>=0)&(Y<128)&(X<128); yy_,xx_,Y,X=[q[ok] for q in (yy_,xx_,Y,X)]; ok=~keep[Y,X]
    yy_,xx_,Y,X=[q[ok] for q in (yy_,xx_,Y,X)]; p[Y,X]=P[yy_,xx_]; q=C[yy_,xx_].copy(); q[:,1]=q[:,0]; q[:,2]=q[:,0]; c[Y,X]=q
    q=np.zeros((128,128),bool); q[Y,X]=True; hole=old&(p[...,3]==0)&(yy>m['hy']+6); body=(c[...,0]==100)&(p[...,3]>0)
    if hole.any():
        inside=nd.binary_fill_holes(p[...,3]>0); hole&=inside|(nd.uniform_filter((p[...,3]>0).astype(float),5)>.42); idx=nd.distance_transform_edt(~body,return_distances=False,return_indices=True); a,b=np.where(hole); p[a,b]=p[idx[0][a,b],idx[1][a,b]]; c[a,b]=c[idx[0][a,b],idx[1][a,b]]
    lab,n=nd.label(p[...,3]>0,T3)
    for j in range(1,n+1):
        if (lab==j).sum()<14: p[lab==j]=0; c[lab==j]=[0,0,0,255]
    for _ in range(2):   # loose specks left round the new head
        A_=p[...,3]>0; nb=nd.convolve(A_.astype(int),np.ones((3,3),int))-1; z=A_&(nb<=2)&(abs(xx-m['hx'])<22)&(abs(yy-m['hy'])<22)&(p[...,:3].max(-1)<120); p[z]=0; c[z]=[0,0,0,255]
    out[k]=dict(hx=int(u['hx']+dx),hy=int(u['hy']+dy),o=OPEN[g]); m.update(out[k]); print(k,g,dx,dy,'neck',kb,gb)
# mouths and smears
for k,m in meta.items():
    if 'hx' not in m or 'fy' not in m: continue
    p,c=cell(k); dx,dy=xx-m['hx'],yy-m['hy']; al=p[...,3]>0; cl=(c[...,0]==100)&al; lab,n=nd.label(cl); sk=(c[...,0]==50)&al; f=0
    for j in range(1,n+1):
        b=lab==j
        if b.sum()>34: continue
        a,x=np.where(b); 
        if not(3<=(a.mean()-m['hy'])<=15 and -4<=(x.mean()-m['hx'])<=13): continue
        ring=nd.binary_dilation(b,T3,iterations=2)&~b; near=(sk&ring).sum()/max(1,(al&ring).sum())
        teeth=((p[...,:3].min(-1)>185)&(c[...,0]==0)&ring).sum()
        if near>.33 or teeth>2 and near>.15: v=p[b][:,0:1]/255.; p[b,:3]=118 if k=='sa' else np.clip(np.array([150,34,40])*(.35+.65*v),0,255); c[b,:3]=50 if k=='sa' else 0; f+=int(b.sum())
    st=(c[...,0]==250)&al&(abs(dx-4)<11)&(dy>-5)&(dy<14); lab,n=nd.label(st)
    for j in range(1,n+1):
        b=lab==j; ring=nd.binary_dilation(b,T3)&~b
        if ((sk|(c[...,0]==0)&al)&ring).sum()>.7*(al&ring).sum(): c[b,:3]=0; f+=int(b.sum())      # teeth filed as sleeve stripes
    if f: print('  mouth',k,f)
p,c=cell('sa'); m=meta['sa']; b=(c[...,0]==100)&(xx-m['hx']>-2)&(xx-m['hx']<14)&(yy-m['hy']>2)&(yy-m['hy']<11); p[b,:3]=(44,20,22); c[b,:3]=0   # his lips
# the hug: a body with no near arm, and the near arm on its own, reaching high (u) or low (d)
def hug(k,op,front,cols,at,span,end,gl,mid,half):
    p,c=[q.copy() for q in cell(k,O)]; P,C=[q.copy() for q in cell(k,O)]; m=meta[k]; hm,_=head(k); hm&=yy<m['hy']+16
    top,bot=span; sleeve=(c[...,0]==250)|(c[...,0]==100)&(p[...,0]>120); keep=hm|(yy<top)&(xx<=front(top))
    for y in range(top-2 if op=='op' else 40,bot+1):
        f=int(front(y))
        for x in range(cols[0],128):
            if hm[y,x]: continue
            if x>f: p[y,x]=0; c[y,x]=[0,0,0,255]
            elif x>=f-1 : p[y,x]=[16,16,20,255]; c[y,x]=[0,0,0,255]
            elif y>=top and not sleeve[y,x]: v=178 if x>f-6 else 206; p[y,x]=[v,v,v,255]; c[y,x]=[100,100,100,255]
    G_,H_=cell(op,O); res=[(p,c)]
    for slope in (-.30,.20):
        q=np.zeros((128,128,4),np.uint8); r=np.zeros((128,128,4),np.uint8); r[...,3]=255
        for x in range(cols[0],end+1):
            sx=min(x,at); d=int(round(max(0,x-cols[0]-6)*slope)); w=max(0,x-at)//5
            col=[y for y in range(top-1,bot) if P[y,sx,3]>0 and C[y,sx,0]==50 and abs(y-mid)<=half]
            if not col: continue
            a0,b0=min(col)+w,max(col)-w
            for y in range(a0-1,b0+2):
                e=y<a0 or y>b0; t=y+d
                if e: q[t,x]=[16,16,20,255]; r[t,x]=[0,0,0,255]
                else: q[t,x]=P[y,sx] if C[y,sx,0]==50 else [120,120,120,255]; r[t,x]=[50,50,50,255]
        d=int(round((end-cols[0]-6)*slope)); x0,y0,x1,y1,gm=gl
        for y in range(y0,y1+1):
            for x in range(x0,x1+1):
                if G_[y,x,3]>0 and H_[y,x,0]==0: t=y-gm+mid+d+(1 if slope<0 else 0); u=x-x0+end-1; q[t,u]=G_[y,x]; r[t,u]=[0,0,0,255]
        res.append((q,r))
    return res
NEW=[]
for k,n,z in (('hg','hu',hug('hg','op',lambda y:84-(y-46)*.5,(66,),74,(47,73),87,(59,52,74,67,60),55,5)),('hgH','huH',hug('hgH','opH',lambda y:74+(y-40)*.9 if y<48 else 81 if y<72 else 81-(y-72)*.6,(52,),74,(45,77),86,(65,53,80,66,58),57,9))):
    for q,(p,c) in zip(('','u','d'),z): NEW.append((n.replace('H','')+q+('H' if 'H' in n else ''),k,p,c,q))
so=S['SO']; h=so.shape[0]//2; n0=1+max(m['i'] for m in meta.values() if m.get('z')); rows=-(-(n0+len(NEW))//7); art=np.zeros((rows*128,896,4),np.uint8); cls=art.copy(); cls[...,3]=255; art[:h]=so[:h]; cls[:h]=so[h:]
for i,(n,k,p,c,q) in enumerate(NEW):
    i+=n0; X,Y=i%7*128,i//7*128; art[Y:Y+128,X:X+128]=p; cls[Y:Y+128,X:X+128]=c; m=dict(meta[k],i=i)
    if q: del m['hx'],m['hy']; m.pop('o',0)
    out[n]=meta[n]=m
S['SO']=np.concatenate([art,cls],0)
# hair was drawn for a head this tall; on a smaller one it has to come down
def top(k): h,_=head(k,S); return np.where((h&(abs(xx-meta[k]['hx']-1)<4)).any(1))[0].min()-meta[k]['hy']
ref=top('t0'); COVER='db dbH hs li liH gr3 gr4 gr3H da1 da1H bh c0'.split()
for k,m in meta.items():
    if 'hx' in m and 'fy' in m and k not in COVER:
        d=int(np.clip(top(k)-ref,0,4))
        if d: out.setdefault(k,{})['hd']=d; m['hd']=d
print('hair',ref,{k:v['hd'] for k,v in out.items() if 'hd' in v})
P_={}
for k,f in SRC.items():
    t=D+k+'.png'; Image.fromarray(S[k]).save(t,optimize=True); n=f.split('-')[0]+'-'+hashlib.sha256(open(t,'rb').read()).hexdigest()[:8]+'.png'; os.replace(t,A+n); P_[k]=['assets/'+f,'assets/'+n]
json.dump(dict(src=P_,meta=out),open(D+'fix.json','w'),separators=(',',':'))
if len(sys.argv)>1:
    for k in SRC: Image.fromarray(S[k]).save(sys.argv[1]+'new_'+k+'.png'); json.dump(meta,open(sys.argv[1]+'new_'+k+'.json','w'))
