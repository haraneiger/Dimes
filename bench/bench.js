// ======================= THE NEAR BENCH, SEEN FROM BEHIND: they watch the game, so we see their backs =======================
// Every pose is put together from the kicking art (kicks/): st standing, op arms out a little, up arms in the air, s1/s2 walking to the field, si sitting. Each man keeps his size, skin, hair and number.
const BK={c:new Map(),lk:0,made:0,M:{fx:64,fy:124}}, BK_SHORT=16;
const bkOn=()=>KS.ok&&!QC;
function bkCell(k,shift,hv){ const key='~'+k+shift+hv, hit=BK.c.get(key); if (hit) return hit; const S=KS.px, W_=KS.w, off=KS.h*W_*4, V=new Uint8Array(16384*3), A=new Uint8Array(16384), C=new Uint8Array(16384);
  const cp=(cell,keep)=>{ const m=KS.M[cell], X0=m.i%4*128, Y0=Math.floor(m.i/4)*128; for (let y=0;y<128;y++) for (let x=0;x<128;x++){ const s=((Y0+y)*W_+X0+x)*4, q=y*128+x; if (!S[s+3]||!keep(x,y,S[off+s])) continue; V[q*3]=S[s]; V[q*3+1]=S[s+1]; V[q*3+2]=S[s+2]; A[q]=1; C[q]=S[off+s]; } return m; };
  const base=k==='op'?'k7':k==='s1'?'k1':k==='s2'?'k2':'k0', M=KS.M[base]; let hx=M.hx, hy=M.hy, cxb=M.bx;
  if (k==='up'){   // arms in the air, over the same legs; the face comes off
    cp('d3',(x,y)=>y<76); for (let y=20;y<62;y++) for (let x=51;x<77;x++){ const q=y*128+x; if (y<48){ A[q]=0; C[q]=0; } else { const e=x<52||x>75; V[q*3]=V[q*3+1]=V[q*3+2]=e?20:196-(y-48)*0.6; A[q]=1; C[q]=e?0:100; } }
    for (let y=74;y<76;y++) for (let x=30;x<100;x++) if (x<51||x>77){ A[y*128+x]=0; C[y*128+x]=0; } cp('k0',(x,y,c)=>y>=76&&(y>91||x>(y<80?53:51)&&x<(y<80?75:77)&&c!==50)); for (let x=52;x<76;x++){ const q=47*128+x; V[q*3]=V[q*3+1]=V[q*3+2]=16; A[q]=1; C[q]=0; } cp('k0',(x,y)=>y<48&&x>hx-14&&x<hx+15); }
  else cp(base,()=>true);
  // the head on its own, so it can turn, or come out of the helmet
  const head=[]; for (let y=10;y<46;y++) for (let x=hx-15;x<hx+16;x++){ const q=y*128+x; if (!A[q]||k==='up'&&(x<hx-13||x>hx+13)) continue; if (y>hy+11&&C[q]!==150&&C[q]!==100&&C[q]!==0) continue; if (y>M.by0-1) continue; head.push([x-hx,y-hy,V[q*3],V[q*3+1],V[q*3+2],C[q]]); A[q]=0; C[q]=0; }
  const r={V,A,C,head,hx,hy,cxb,by0:M.by0,by1:M.by1}; BK.c.set(key,r); return r; }
const BK_SEED=(x,y)=>{ const v=Math.sin(x*12.9898+y*78.233)*43758.5453; return v-Math.floor(v); };
// the back of a bare head: neck, ears, and his own haircut
function bkHead(put,hx,hy,sk,hc,style,lk,band){ const ink=[22,14,14], S=(k)=>[sk[0]*Math.pow(k,0.9),sk[1]*Math.pow(k,1.05),sk[2]*Math.pow(k,1.12)], H=(k)=>[hc[0]*k+6,hc[1]*k+6,hc[2]*k+6], T=new Map(), at=(x,y,c)=>T.set((y+64)*128+x+64,c), RX=9.2, RY=10.4, oy=1;
  for (let y=6;y<15;y++) for (let x=-6;x<=6;x++) at(x,y,S(x<-3?0.92:x>3?0.7:0.82-(y<11?0.1:0)));                                   // neck
  for (const d of [-1,1]) for (let y=0;y<5;y++) for (let x=0;x<2;x++) if (!(x&&(y===0||y===4))) at(Math.round(d*(RX+x))+(lk&&d===lk?-d:0),y+oy,S(d<0?1:0.78));   // ears
  const inR=(x,y,a,b)=>(x/a)**2+((y-oy)/b)**2<=1, lit=(x,y)=>clamp(1.04-(x+4)*0.018-(y+6)*0.022,0.6,1.12);
  for (let y=-12;y<=12;y++) for (let x=-11;x<=11;x++) if (inR(x,y,RX,RY)) at(x,y,S(lit(x,y)));
  const hair=(x,y,k)=>at(x,y,H(k)), n=(x,y)=>BK_SEED(x,y);
  if (style===0||style===1||style===5||style===4){ const g=style===1?0.9:style===5?0.2:0.3, low=style===1?8:style===5?5:6; for (let y=-13;y<=low;y++) for (let x=-12;x<=12;x++) if (inR(x,y,RX+g,RY+g)){ if (y>low-3&&Math.abs(x)>RX-(y-(low-4))) continue; let k=lit(x,y)*0.96+(n(x,y)-0.5)*(style===1?0.3:0.16); if (style===5&&Math.abs(x)>4) k=lit(x,y)*0.9; if (style===4&&((x+20)%4===0)) k*=0.45;
      if (style===5&&Math.abs(x)>4||style===0&&y>3){ const b=S(lit(x,y)), h=H(1), m=0.52; at(x,y,[b[0]*m+h[0]*(1-m),b[1]*m+h[1]*(1-m),b[2]*m+h[2]*(1-m)]); } else hair(x,y,k); }
    if (style===5) for (let y=-14;y<-8;y++) for (let x=-3;x<=3;x++) if (Math.abs(x)<=y+16) hair(x,y,1.05+(n(x,y)-0.5)*0.4-(x+3)*0.05); if (style===4) for (let y=7;y<12;y++) for (let x=-2;x<=2;x++) if (Math.abs(x)<2||y<10) hair(x,y,0.95+(n(x,y)-0.5)*0.4); }
  else if (style===2){ for (let y=-17;y<=9;y++) for (let x=-15;x<=15;x++){ const e=(n(x,y)-0.5)*0.12; if ((x/13.4)**2+((y+2.6)/12.6)**2<=1+e) hair(x,y,clamp(1.2-(x+7)*0.022-(y+11)*0.03,0.55,1.3)+(n(y,x)-0.5)*0.34); } }
  else if (style===3||style===6){ const L=style===3?16:15; for (let y=-13;y<=L;y++) for (let x=-13;x<=13;x++){ const w=y<0?null:Math.min(11.2,9.9+y*0.14)-(style===6&&y>10?(y-10)*0.55:0), ok=y<0?inR(x,y,RX+0.9,RY+1):Math.abs(x)<=w&&(style===6||y<L-Math.floor(n(Math.floor((x+30)/3),3)*4)); if (!ok) continue; let k=clamp(1.18-(x+6)*0.02-(y+10)*0.016,0.6,1.25); if (style===3){ if ((x+30)%3===0) k*=0.42; else if ((y+((x+30)/3|0)*2)%4===0) k*=0.76; } else k*=0.86+0.26*n(x,1); hair(x,y,k); } }
  if (band&&!(style===2||style===3||style===6)) for (let y=-6;y<-3;y++) for (let x=-11;x<=11;x++) if (T.has((y+64)*128+x+64)&&Math.abs(x)<RX+1.4){ const k=y===-4?200:242; at(x,y,[k,k,k+5]); }
  for (const [q,c] of T) for (const d of [1,-1,128,-128]) if (!T.has(q+d)&&Math.floor(q/128)-64<12) put(hx+(q+d)%128-64,hy+Math.floor((q+d)/128)-64,ink,1); for (const [q,c] of T) put(hx+q%128-64,hy+Math.floor(q/128)-64,c); }
// v: what to draw. {num,kit,skin,hair,hairC,helm,heavy,band,staff}
function bkDraw(key,k,flip,lk,v){ const hit=BK.c.get(key); if (hit) return hit; if (!lfRoom()) return null; const t0=performance.now(), sit=k==='si', R=bkCell(sit?'st':k,0,0), K=kitOf({jersey:v.kit.jersey,helmet:v.kit.helmet,c1:v.kit.jersey,c2:v.kit.helmet}), J=v.w?jrLook(v.w,v.kit):null, sk=hexRGB(HR_SKIN[v.skin]), cv=document.createElement('canvas'); cv.width=cv.height=128;
  const g=cv.getContext('2d'), D=g.createImageData(128,128), d=D.data, what=new Uint8Array(16384), U=v.heavy?1.24:1, cb=R.cxb, fx=x=>flip?127-x:x, sy=y=>!sit?y:y+BK_SHORT;
  const tone=(c,a,b,e,y)=>{ if (c===50){ const q=a/128; return [sk[0]*Math.pow(q,0.9),sk[1]*Math.pow(q,1.05),sk[2]*Math.pow(q,1.12)]; } if (v.staff&&y>=76&&(c===100||c===0&&a>95&&y<117)){ const q=c===100?a/235:a/250; return [204*q,170*q,122*q]; } if (c===100) return shadeTo(K.j,a/255,0.8,0.3); if (c===150) return shadeTo(K.h,a/255,0.88,0.25); if (c===250){ const q=Math.min(1,a/245); return v.staff?shadeTo(K.j,q*0.86,0.8,0.3):J.main.map(z=>z*q); } if (a>b+34&&a>e+34) return shadeTo(K.j,0.3,0.8,0.3); return [a,b,e]; };
  const px=(x,y,o,w)=>{ if (x<0||y<0||x>127||y>127) return; const q=y*128+x, i=q*4; d[i]=o[0]; d[i+1]=o[1]; d[i+2]=o[2]; d[i+3]=255; what[q]=w; };
  for (let y=0;y<128;y++) for (let x=0;x<128;x++){ const u=Math.round(cb+(x-cb)/U); if (u<0||u>127) continue; const q=y*128+u; if (!R.A[q]) continue; if (sit&&y>=79&&y<104) continue; const o=tone(R.C[q],R.V[q*3],R.V[q*3+1],R.V[q*3+2],y), s=sit&&y>=104?0.8:1; px(fx(x),sit&&y<79?sy(y):y,[o[0]*s,o[1]*s,o[2]*s],R.C[q]); }
  // number, on cloth only
  if (!v.staff&&v.num!=null){ const n=String(v.num), h1=v.heavy?17:16, big=1.0+(v.heavy?0.3:0), w1=Math.round((n.length*8-1)*big), x0=Math.round(fx(cb)-w1/2+(flip?1:0)), y0=sy(R.by0+4), on=(x,y)=>{ if (x<0||y<0||x>=w1||y>=h1) return false; const u=Math.floor(x/big), p=Math.floor(u/8), c=u-p*8; return c<7&&p<n.length&&JR_BIG[+n[p]][Math.min(10,Math.floor(y*11/h1))*7+c]==='1'; };
    for (let y=-1;y<=h1;y++) for (let x=-1;x<=w1;x++){ const X=x0+x, Y=y0+y; if (X<0||X>127||Y>127||what[Y*128+X]!==100) continue; const c=on(x,y)?J.num:on(x-1,y)||on(x+1,y)||on(x,y-1)||on(x,y+1)?J.rim:null; if (c) px(X,Y,c,101); } }
  const hx=fx(R.hx)+lk, hy=sy(R.hy)+(v.bow||0);
  if (v.helm) for (const [x,y,a,b,c,w] of R.head) px(hx+(flip?-x:x),hy+y,tone(w,a,b,c,0),w);
  else { bkHead((x,y,c,o)=>{ if (o&&x>=0&&y>=0&&x<128&&y<128&&d[(y*128+x)*4+3]&&y>hy+9) return; px(x,y,c,9); },hx,hy+1,sk,hexRGB(HR_HAIR[v.hairC]||v.hairHex),v.hair,lk,v.band);
    if (v.staff==='c'){ const dk=[30,32,40], md=[70,74,88]; for (let x=-10;x<=10;x++){ const y=Math.round(1-11.6*Math.sqrt(Math.max(0,1-(x/10.6)**2))); px(hx+x,hy+y,dk,9); px(hx+x,hy+y+1,md,9); } for (const s of [-1,1]) for (let y=-1;y<6;y++) for (let x=9;x<12;x++) px(hx+s*x-(s===lk?lk:0),hy+y,x===11||y===-1||y===5?dk:md,9); } }
  g.putImageData(D,0,0); lfSpent(t0); BK.made++; if (BK.c.size>420) for (const q of BK.c.keys()) if (q[0]!=='~'){ BK.c.delete(q); break; } BK.c.set(key,cv); return cv; }
function bkMan(w0,k,flip,lk,helm,bow){ const w=lfWho(w0), kit=lfKit(w0), L=w.look; return bkDraw([w.id,w.num,kit.jersey,kit.helmet,k,flip?1:0,lk,helm?1:0,bow,Object.values(L).join('')].join('|'),k,flip,lk,{w,num:w.num,kit,skin:L.skin||0,hair:L.hair||0,hairC:L.hairC||0,helm,heavy:lfHeavy(w),band:L.band,bow}); }
function bkStaff(k,club,v,flip,lk){ const Q=LF_CREW[v]; return bkDraw(['*',k,club.jersey,v,flip?1:0,lk].join('|'),k,flip,lk,{kit:club,skin:Q.skin,hair:v===1?0:1,hairHex:Q.hair,hairC:-1,staff:'c'}); }
// a stride: along the line he leans the way he's going, straight at the field he goes foot to foot
function bkStep(vx,vy,step){ const n=Math.floor((step||0)*1.7), run=Math.hypot(vx||0,vy||0)>2.4, side=Math.abs(vy||0)>Math.abs(vx||0)*0.6; return side?[n%2?(run?'s2':'s1'):(run?'s1':'st'),(vy||0)<0]:[run?'s2':'s1',n%2===1]; }
// which back view goes with what he's doing
const bkPose=(k,o,up,seed)=>/^s[012]/.test(k)?'si':up?'up':/^(cl|op)/.test(k)?'op':seed>0.86?'op':'st';
{ const _m=lfMan; lfMan=function(p,w0,k,face,helm,o){ if (!(o&&o.side&&p.x<0&&p.L&&bkOn())) return _m.apply(this,arguments); const L=p.L, sd=(L.o/9)%1, home=L.moving&&(p.vx||0)<-0.35&&-(p.vx||0)>Math.abs(p.vy||0)*1.2; if (home) return _m.apply(this,arguments);
  const hot=!L.moving&&LF.rm&&LF.rm.D, up=hot>0&&/^(pr|hi|1$|d\d|g\d)/.test(k), bow=hot<0&&/^d[bj]/.test(k)?2:0; let c, fl=sd*7%1>0.5; if (L.moving){ const w=bkStep(p.vx,p.vy,L.step); c=w[0]; fl=w[1]; } else c=bkPose(k,o,up,(sd*13)%1);
  const lk=L.moving?0:(L.look||1), q=bkMan(w0,c,fl,lk,helm||(sd*31)%1<0.34,bow), z=lfP(p.y,p.x); if (q) p._bk=[q]; else if (!p._bk) return false; const f=2.5*z.s/112*hrSize(lfWho(w0))*1.06, bend=c==='si'?1:o.sy||1; lfPut(p._bk[0],BK.M,z,f,1,{...o,sy:bend,ball:null}); return true; }; }
// on this side nobody plays catch with his back to the game
{ const _k=lfPick; lfPick=function(s,t){ const r=_k.apply(this,arguments); if (t==='D'&&s.L.st==='toss'){ s.L.st='stand'; s.L.idle=0.9; } return r; }; }
