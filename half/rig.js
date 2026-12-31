// ======================= A PLAYER WHO MOVES =======================
// One of the standing pictures (the pregame walk) taken apart at the joints, so he can walk with both legs, stop, breathe, blink, smile and lift a hand to his own numbers.
// Everything is still the game's own drawing: colours, number, hair and beard come from hrSprite. Joints are in pixels of the 128 by 128 picture.
const RG={ w1_1:{sh:[48,40],el:[46,57],fs:[78,40],fe:[79,57],hip:[61,73],fh:[68,73],kn:[61,93],an:[61,111],neck:[64,37],eye:[[63,21],[70,21]],mo:[65,29,6],
    na:[[40,33],[47,33],[51,36],[53,42],[53,47],[50,49],[50,57],[52,84],[39,84]],fa:[[75,33],[84,33],[90,84],[81,84],[80,68],[76,65],[75,60],[75,54],[76,47]],th:[[52,66],[67,66],[67,74],[67,95],[56,95],[52,80]],sn:[[55,95],[64.6,95],[65,110],[74,122],[57,122],[56.5,107]],tw:[53,75],by:66},
  w2_1:{sh:[46,40],el:[41,57],fs:[80,40],fe:[82,57],hip:[60,74],fh:[68,74],kn:[66,95],an:[66,111],neck:[65,37],eye:[[64,21],[71,21]],mo:[66,28,5],
    na:[[35,31],[44,31],[49,35],[52,42],[51,48],[49,50],[47,60],[48,86],[32,86]],fa:[[79,31],[87,34],[96,84],[85,84],[83,69],[77,63],[77,56],[79,47]],th:[[50,67],[69,67],[69,76],[71,97],[60,97],[50,80]],sn:[[59.5,97],[70,97],[70,110],[80,122],[61,122],[60.6,107]],tw:[51,76],by:68},
  w3_1:{sh:[46,40],el:[37,58],fs:[82,41],fe:[86,58],hip:[58,78],fh:[69,78],kn:[62,97],an:[63,111],neck:[67,40],eye:[[66,26],[73,26]],mo:[67,33,6],
    na:[[34,31],[43,31],[48,36],[51,43],[50,49],[47,52],[44,60],[44,88],[26,88]],fa:[[80,31],[90,35],[104,84],[92,84],[88,70],[81,64],[80.9,56],[82,47]],th:[[44,69],[69,69],[69,78],[70,99],[60,99],[44,82]],sn:[[57,99],[69.6,99],[69,110],[76,122],[57,122],[57,107]],tw:[45,79],by:73} };
const rgIn=(P,x,y)=>{ let c=false; for (let i=0,j=P.length-1;i<P.length;j=i++){ const [a,b]=P[i],[p,q]=P[j]; if ((b>y)!==(q>y)&&x<(p-a)*(y-b)/(q-b)+a) c=!c; } return c; };
const RG_R=new WeakMap();   // where in its picture each part is
// twice the size with clean corners (EPX), done twice: turned parts keep the drawing's hard edges
function rgBig(s,n){ let X0=n,Y0=n,X1=0,Y1=0; for (let y=0;y<n;y++) for (let x=0;x<n;x++) if (s[y*n+x]){ if (x<X0) X0=x; if (x>X1) X1=x; if (y<Y0) Y0=y; Y1=y; } const box=[X0,Y0,X1+1,Y1+1]; let a=s,w=n; for (let k=0;k<2;k++){ const W=w*2, m=k+1, o=new Uint32Array(W*W); for (let y=Math.max(0,Y0*m-1);y<=Math.min(w-1,(Y1+1)*m);y++) for (let x=Math.max(0,X0*m-1);x<=Math.min(w-1,(X1+1)*m);x++){ const p=a[y*w+x], u=y?a[(y-1)*w+x]:0, d=y<w-1?a[(y+1)*w+x]:0, l=x?a[y*w+x-1]:0, r=x<w-1?a[y*w+x+1]:0, i=y*2*W+x*2; let e=p,f=p,g=p,h=p; if (l===u&&l!==d&&u!==r) e=u; if (u===r&&u!==l&&r!==d) f=r; if (d===l&&d!==r&&l!==u) g=l; if (r===d&&r!==u&&d!==l) h=d; o[i]=e; o[i+1]=f; o[i+W]=g; o[i+W+1]=h; } a=o; w=W; } RG_R.set(a,box); return a; }
const rgDim=(c,k)=>(c>>>24<<24|Math.round((c>>>16&255)*Math.min(1,k*1.04))<<16|Math.round((c>>>8&255)*k)<<8|Math.round((c&255)*k))>>>0;
// only the biggest piece: loose specks from the next part along would swing about on their own
function rgOne(a){ const seen=new Uint8Array(16384); let best=[]; for (let i=0;i<16384;i++){ if (!a[i]||seen[i]) continue; const q=[i]; seen[i]=1; for (let k=0;k<q.length;k++) for (const d of [-129,-128,-127,-1,1,127,128,129]){ const j=q[k]+d; if (j>=0&&j<16384&&a[j]&&!seen[j]){ seen[j]=1; q.push(j); } } if (q.length>best.length) best=q; } const o=new Set(best); for (let i=0;i<16384;i++) if (a[i]&&!o.has(i)) a[i]=0; }
// a man, taken apart
function rgMan(p,kit,left){ const w=p.look?p:p.ref, cell=HR_WALK[hrPos(p)]==='w3'?'w3_1':HR_WALK[hrPos(p)]==='w1'?'w1_1':'w2_1', J=RG[cell], m=HERO_META[cell], get=l=>{ const q=hrSprite(l,kit,cell,false,!!left,1); return q&&new Uint32Array(q.getContext('2d').getImageData(0,0,128,128).data.buffer.slice(0)); };
  const me={...w,num:p.num??w.num,team:w.team}, F=get(me), B=get({...me,look:{...w.look,hair:0,beard:0,band:0,eyeBlack:0}}); if (!F||!B) return null; const X0=m.i%7*128, Y0=Math.floor(m.i/7)*128, cls=(x,y)=>HR.px[(HR.h*HR.w+(Y0+y)*HR.w+X0+x)*4], N=16384, mk=()=>new Uint32Array(N), P={hd:mk(),to:mk(),ua:mk(),la:mk(),fu:mk(),fl:mk(),th:mk(),sn:mk(),ft:mk(),tf:mk(),sf:mk(),ff:mk()};
  const white=B[(J.hip[1]+4)*128+J.hip[0]+2];
  for (let y=0;y<128;y++) for (let x=0;x<128;x++){ const i=y*128+x, f=F[i], b=B[i], c=cls(x,y), inN=rgIn(J.na,x+.5,y+.5), inF=rgIn(J.fa,x+.5,y+.5);
    const face=y<J.neck[1]+3&&x>J.neck[0]-11&&x<J.neck[0]+12&&(c===50||c===200||y<J.neck[1]-6||c===0&&y<J.neck[1]&&x>J.neck[0]-6&&x<J.neck[0]+7), hair=f!==b&&y<J.neck[1]+34; if (f&&(face||hair)) P.hd[i]=f; if (!b) continue;
    if (inN){ if (y>J.el[1]-5) P.la[i]=b; if (y<J.el[1]+3) P.ua[i]=b; } else if (inF){ if (y>J.fe[1]-5) P.fl[i]=b; if (y<J.fe[1]+3) P.fu[i]=b; } else if (y<J.by+3&&(!face||c===50&&y>J.neck[1]-5)) P.to[i]=b;
    if (rgIn(J.th,x+.5,y+.5)) P.th[i]=b; if (rgIn(J.sn,x+.5,y+.5)){ if (y<J.an[1]+3) P.sn[i]=b; if (y>=J.an[1]-1) P.ft[i]=b; } }
  const cl=B[(J.neck[1]+19)*128+J.neck[0]-9]; for (const [j,d] of [[J.sh,1],[J.fs,-1]]) for (let y=j[1]-5;y<j[1]+7;y++) for (let k=-1;k<9;k++){ const x=j[0]+k*d, i=y*128+x; if (B[i]&&!P.to[i]&&B[i-128]&&B[i-256]&&B[i+128]&&(k+1)**2+(y-j[1])**2<78) P.to[i]=cl; }
  // elbows and knees are rounded off so a bent joint has no corner; the sock runs up under the trouser leg
  for (const [q,j,r] of [[P.la,J.el,4.6],[P.fl,J.fe,4.4]]) for (let y=j[1]-6;y<j[1];y++) for (let x=0;x<128;x++) if (Math.hypot(x+.5-j[0],y+.5-j[1])>r+0.6) q[y*128+x]=0;
  for (let y=J.kn[1]-3;y<J.kn[1]+3;y++) for (let x=50;x<76;x++){ const s=P.sn[(J.kn[1]+3)*128+x]; if (s&&!P.sn[y*128+x]) P.sn[y*128+x]=s; }
  for (const k in P) if (k!=='hd') rgOne(P[k]);
  // the far leg is the near one without its stripe, a shade darker
  for (let i=0;i<N;i++){ let c=P.th[i]; if (c){ const r=c&255, bl=c>>>16&255; if (bl>r+34&&bl>70) c=white; if (i>>7<J.hip[1]+3&&(i&127)>J.hip[0]+(J===RG.w3_1?6:8)) c=0; P.tf[i]=c&&rgDim(c,0.86); } if (P.sn[i]) P.sf[i]=rgDim(P.sn[i],0.84); if (P.ft[i]) P.ff[i]=rgDim(P.ft[i],0.84); }
  const o={J,m,B:{},w,sz:hrSize(p),face:{}}; for (const k in P) if (k!=='hd') o.B[k]=rgBig(P[k],128);
  // faces: eyes open or shut, mouth closed, a small smile, a wide one
  const hx=m.hx, hy=m.hy; o.fc=(e,s)=>{ if (o.face[e+''+s]) return o.face[e+''+s]; const h=P.hd.slice(), put=(x,y,c)=>{ h[y*128+x]=c; }, tone=B[(hy+4)*128+hx+2], dk=rgDim(tone,0.42), md=rgDim(tone,0.72), [mx,my,mw]=J.mo;
    for (const [i,[x,y]] of J.eye.entries()){ const n=i?2:3; if (e===2) for (let k=0;k<n;k++){ put(x+k,y,tone); put(x+k,y+1,dk); } else if (e===1){ put(x,y,0xfff6f2f2); put(x+1,y,0xff20181a); put(x,y+1,0xfff6f2f2); put(x+1,y+1,0xff20181a); if (!i){ put(x+2,y,0xffe4dcdc); put(x+2,y+1,0xffe4dcdc); } } }
    if (s){ const T=0xfffafafa; for (let x=mx-1;x<=mx+mw;x++) for (let y=my-1;y<=my+1;y++) if (!(w.look.beard&&y===my-1)) put(x,y,tone); put(mx-1,my-1,dk); put(mx+mw,my-1,dk); if (s===1){ for (let x=mx;x<mx+mw;x++) put(x,my,dk); } else { for (let x=mx;x<mx+mw;x++) put(x,my,T); put(mx-1,my,dk); put(mx+mw,my,dk); for (let x=mx+1;x<mx+mw-1;x++) put(x,my+1,s>1?0xff2a2a72:dk); put(mx,my+1,dk); put(mx+mw-1,my+1,dk); } }
    return o.face[e+''+s]=rgBig(h,128); };
  o.sp=128+64; o.cv=document.createElement('canvas'); o.cv.width=o.cv.height=RG_Q*o.sp; o.g=o.cv.getContext('2d'); o.im=o.g.createImageData(o.cv.width,o.cv.height); o.out=new Uint32Array(o.im.data.buffer); return o; }
const RG_Q=2;   // how fine the moving picture is: 2 is half a pixel of the drawing
// a pose in degrees. ua/la near arm, fu/fl far arm (positive swings the hand forward), th/kn/an near leg, tf/kf/af far leg, le lean, br breath, no nod, dy drop
const RG_STAND={ua:2,la:0,fu:-3,fl:0,th:-7,kn:0,an:7,tf:9,kf:0,af:-9,le:0,br:0,no:0};
const rgG=(x,s)=>Math.exp(-x*x/(2*s*s));
const rgLeg=f=>{ f=((f%1)+1)%1; const k=4+11*rgG(f-.13,.07)+50*(rgG(f-.71,.1)+rgG(f+.29,.1)), h=3+20*Math.cos(f*6.2832-.18), pitch=16*rgG(f>.5?f-1:f,.045)-34*rgG(f-.6,.075)-12*rgG(f-.75,.08); return [h,-k,pitch-(h-k)]; };
function rgWalk(f,big){ const a=rgLeg(f), b=rgLeg(f+.5), s=Math.cos(f*6.2832-.25), q=big?.8:1; return {ua:2-14*s*q,la:7-6*s,fu:-2+17*s*q,fl:9+9*s,th:a[0]*q,kn:a[1]*q,an:a[2]*q,tf:b[0]*q,kf:b[1]*q,af:b[2]*q,le:1.5,br:0,no:.35*Math.cos(f*12.566)}; }
const rgMix=(a,b,u)=>{ const o={}; for (const k in b) o[k]=(a[k]||0)+(b[k]-(a[k]||0))*u; return o; };
const rgRot=(v,a)=>{ const c=Math.cos(a), s=Math.sin(a); return [v[0]*c-v[1]*s,v[0]*s+v[1]*c]; }, RG_D=Math.PI/180;
// where a leg ends up below the hip: [ankle x, lowest point of the shoe]
// the drawing's own legs aren't quite straight: rt and rs are how they lean in it
const rgLean=J=>{ if (J.rt==null){ J.rt=Math.atan2(J.kn[0]-J.hip[0],J.kn[1]-J.hip[1])/RG_D; J.rs=Math.atan2(J.an[0]-J.kn[0],J.an[1]-J.kn[1])/RG_D; } return J; };
function rgFoot(J,hip,t,k,a){ rgLean(J); const A=-(t-J.rt)*RG_D, K=-(t+k-J.rs)*RG_D, F=-(t+k+a)*RG_D, v1=rgRot([J.kn[0]-J.hip[0],J.kn[1]-J.hip[1]],A), v2=rgRot([J.an[0]-J.kn[0],J.an[1]-J.kn[1]],K), x=hip[0]+v1[0]+v2[0], y=hip[1]+v1[1]+v2[1]; let lo=-1e9, lx=0; for (const s of [[-4,9.5],[12,9.5],[4,9.5]]){ const r=rgRot(s,F); if (y+r[1]>lo){ lo=y+r[1]; lx=x+r[0]; } } return [x,lo,lx]; }
// how far he travels in one full stride, so that the foot on the ground stays where it was put
function rgStride(o){ if (o.str) return o.str; const J=o.J, big=J===RG.w3_1, x=f=>{ const p=rgWalk(f,big); return rgFoot(J,J.hip,p.th,p.kn,p.an)[0]; }; return o.str=(x(.08)-x(.45))/.37; }
function rgDraw(o,p,e,s){ const J=o.J, Q=RG_Q, W=o.cv.width, out=o.out; out.fill(0); const ln=rgFoot(J,J.hip,p.th,p.kn,p.an)[1], lf=rgFoot(J,J.fh,p.tf,p.kf,p.af)[1]-1, dy=120.5-Math.max(ln,lf), OX=32, OY=60;
  const part=(img,piv,at,deg)=>{ const a=-deg*RG_D, c=Math.cos(a), sn=Math.sin(a), B=RG_R.get(img), cx=(at[0]+OX)*Q, cy=(at[1]+OY)*Q; let x0=W, x1=0, y0=W, y1=0; for (const [u,v] of [[B[0],B[1]],[B[2],B[1]],[B[0],B[3]],[B[2],B[3]]]){ const p=u-piv[0], q=v-piv[1], X=cx+(p*c-q*sn)*Q, Y=cy+(p*sn+q*c)*Q; x0=Math.min(x0,X); x1=Math.max(x1,X); y0=Math.min(y0,Y); y1=Math.max(y1,Y); } x0=Math.max(0,Math.floor(x0)); y0=Math.max(0,Math.floor(y0)); x1=Math.min(W-1,Math.ceil(x1)); y1=Math.min(W-1,Math.ceil(y1)); for (let y=y0;y<=y1;y++) for (let x=x0;x<=x1;x++){ const u=(x+.5-cx)/Q, v=(y+.5-cy)/Q, X=Math.floor((u*c+v*sn+piv[0])*4), Y=Math.floor((-u*sn+v*c+piv[1])*4); if (X<0||Y<0||X>511||Y>511) continue; const q=img[Y*512+X]; if (q) out[y*W+x]=q; } };
  const leg=(T,S,F,hip,t,k,a)=>{ const A=-(t-J.rt)*RG_D, K=-(t+k-J.rs)*RG_D, H=[hip[0],hip[1]+dy], v1=rgRot([J.kn[0]-J.hip[0],J.kn[1]-J.hip[1]],A), kn=[H[0]+v1[0],H[1]+v1[1]], v2=rgRot([J.an[0]-J.kn[0],J.an[1]-J.kn[1]],K); part(F,J.an,[kn[0]+v2[0],kn[1]+v2[1]],t+k+a); part(S,J.kn,kn,t+k-J.rs); part(T,J.hip,H,t-J.rt); };
  const L=-p.le*RG_D, wa=[(J.hip[0]+J.fh[0])/2,J.by], up=v=>{ const r=rgRot([v[0]-wa[0],v[1]-wa[1]],L*-1); return [wa[0]+r[0],wa[1]+r[1]+dy-p.br]; };
  const arm=(U,D,s0,el,a,b)=>{ const S=up(s0), A=-a*RG_D, v=rgRot([el[0]-s0[0],el[1]-s0[1]],A), E=[S[0]+v[0],S[1]+v[1]]; if (a+b>50){ part(U,s0,S,a); part(D,el,E,a+b); } else { part(D,el,E,a+b); part(U,s0,S,a); } };
  arm(o.B.fu,o.B.fl,J.fs,J.fe,p.fu,p.fl); leg(o.B.tf,o.B.sf,o.B.ff,J.fh,p.tf,p.kf,p.af); leg(o.B.th,o.B.sn,o.B.ft,J.hip,p.th,p.kn,p.an);
  part(o.B.to,wa,up(wa),-p.le); const nk=up(J.neck); part(o.fc(e||0,s||0),J.neck,[nk[0],nk[1]+(p.no||0)],-p.le+(p.tl||0)); arm(o.B.ua,o.B.la,J.sh,J.el,p.ua,p.la); o.g.putImageData(o.im,0,0); return o.cv; }
// put him on a picture with his feet at x, y; k is screen pixels per pixel of the drawing
function rgPut(g,o,x,y,k,left){ g.save(); g.translate(x,y); g.fillStyle='rgba(4,6,16,.42)'; g.beginPath(); g.ellipse(2*k,0,25*k,3.4*k,0,0,7); g.fill(); g.scale(left?-1:1,1); g.imageSmoothingEnabled=false; const c=o.cv.width/RG_Q*k; g.drawImage(o.cv,-(o.J.hip[0]+3+32)*k,-(120.5+60)*k,c,c); g.restore(); }
