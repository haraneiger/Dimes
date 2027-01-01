// ======================= RUNNING ON AND OFF: you see his back, or his face =======================
// The run was only ever drawn from the side, so a man running on or off slid along sideways. Away from the camera he now shows his back, toward it his front. Put together from the kicking art (kicks/), like the
// near bench: same body, kit and skin, no number. A stride is eight drawings.
const RU={on:true, K:new Set([...RUN8.O,...RUN8.D,...JOG16.O,...JOG16.D,...WALK16.O,...WALK16.D,...CARRY8,...CARRYD,...LOOK8]), made:0};
function ruFace(B,k){ const S=KS.px, W_=KS.w, off=KS.h*W_*4, m=KS.M.d1, X0=m.i%4*128, Y0=Math.floor(m.i/4)*128, head=[];     // the front of the helmet, face mask and all
  for (let y=0;y<64;y++) for (let x=0;x<128;x++){ const s=((Y0+y)*W_+X0+x)*4, c=S[off+s]; const u=Math.abs(x-m.hx), v=y-m.hy; if (!S[s+3]||v>22||u>14||v>6&&(c===100||c===250||u>(v<12?13:v<20?9:7))) continue; head.push([x-m.hx,y-m.hy,S[s],S[s+1],S[s+2],c]); }
  return {...B,head,hy:B.hy-2}; }
// One step of the run, drawn from straight on. The kicker's own legs swing out to the side, so these are his standing legs, straight under the hips, and the one off the ground is foreshortened: from behind the heel kicks up and
// you see the sole, from the front the knee comes up. i: 0..3, leg rising, high, high, coming down; the other four steps are these mirrored.
function ruStep(view,i){ const k='r'+view+i, key='~'+k+'00'; if (BK.c.has(key)) return k; const U=bkCell('s2',0,0), L=bkCell('st',0,0), V=new Uint8Array(16384*3), A=new Uint8Array(16384), C=new Uint8Array(16384), mid=i===0||i===3, back=view==='b', T=[0.45,1,0.95,0.4][i], W0=76, cb=63, KN=100, SH=113;
  const put=(x,y,a,b,c,w)=>{ if (x<0||y<0||x>127||y>127) return; const q=y*128+x; V[q*3]=a; V[q*3+1]=b; V[q*3+2]=c; A[q]=1; C[q]=w; }, LX=L.cxb;
  const leg=(sd,t)=>{ const th=Math.round((KN-W0)*(1-(back?0.22:0.52)*t)), sn=Math.round((SH-KN)*(1-(back?0.8:0.1)*t)), ft=Math.round((125-SH)*(1+(back?0.1:-0.05)*t)), n=th+sn+ft;
    for (let r=0;r<n;r++){ const z=r<th?0:r<th+sn?1:2, src=z===0?W0+r/Math.max(1,th-1)*(KN-1-W0):z===1?KN+(r-th)/Math.max(1,sn-1)*(SH-1-KN):SH+(r-th-sn)/Math.max(1,ft-1)*(124-SH), sy=Math.round(src), dx=-sd*Math.round((t>0.3?2:3)*Math.max(0,(r-6)/(n-6))), xs=[];
      for (let x=sd<0?LX-1:LX,g=0;Math.abs(x-LX)<(r<3?12:15);x+=sd){ if (L.A[sy*128+x]&&L.C[sy*128+x]!==50){ xs.push(x); g=0; } else if (xs.length&&++g>1) break; } if (!xs.length) continue; const out=xs[xs.length-1];
      for (const x of xs){ const q=sy*128+x; let a=L.V[q*3], b=L.V[q*3+1], c=L.V[q*3+2], w=L.C[q]; if (z<2&&w===0&&a>120&&Math.abs(x-out)>=2&&Math.abs(x-out)<=3){ w=100; a=b=c=150; }      // the stripe down the side of the pants
        if (t>0.3&&a>60){ const d=back?(z===2?0.74:z===1?0.86:1):(z===0?1:0.9); a*=d; b*=d; c*=d; } put(x-LX+cb+dx,W0-1+r,a,b,c,w); } } };
  const hi=back?1:-1; if (back){ leg(-hi,0); leg(hi,T); } else { leg(-hi,0); leg(hi,T); }
  // from the waist up: the running arms, one up and one down; level with each other as they pass
  const arm=(x,y)=>{ for (let a=-1;a<2;a++) for (let b=-1;b<2;b++) if (U.C[(y+b)*128+x+a]===50) return true; return false; }, ux=U.cxb;
  for (let y=0;y<100;y++) for (let x=1;x<127;x++){ const sx=mid&&x>ux?2*ux-x:x, q=y*128+sx; if (sx<1||!U.A[q]) continue; if (y>U.by1+1&&!(arm(sx,y)&&(U.C[q]===50||U.V[q*3]<60))) continue; put(x-ux+cb,y+1,U.V[q*3],U.V[q*3+1],U.V[q*3+2],U.C[q]); }
  let R={V,A,C,head:U.head,hx:(mid?ux:U.hx)-ux+cb,hy:U.hy+1,cxb:cb,by0:U.by0+1,by1:U.by1+1}; if (!back) R=ruFace(R); BK.c.set(key,R); return k; }
const ruOk=()=>RU.on&&KS.ok&&typeof bkOn==='function'&&bkOn()&&!REDUCED;
// only for men running on or off the field between plays: in a live play everyone stays side-on (Haran, 2026-12-31). Running on he has his back to his own sideline, running off he faces it
const ruTrip=p=>p.bench?p.wx!=null:!!(p.sub&&p.walk&&P.phase==='presnap');
function ruView(p,a,pose){ const n=P.vt||performance.now()/1000, vx=p.vx||0, vy=p.vy||0, sp=hyp(vx,vy); if (!ruTrip(p)||sp<1.1||pose.hand){ a.ru=null; return null; }
  const v=Math.abs(vx)>Math.abs(vy)*(a.ru?0.6:0.8)?(vx>0?'b':'f'):null; if (v!==a.ru&&(a.ruT==null||n-a.ruT>0.18||n<a.ruT)){ a.ru=v; a.ruT=n; } return a.ru; }
function ruCanvas(w0,view,i,ball){ const w=lfWho(w0), kit=lfKit(w0), L=w.look||{}, c='r'+view+i%4, fl=i>3, heavy=lfHeavy(w), key=['ru',kit.jersey,kit.helmet,c,fl?1:0,L.skin||0,heavy?1:0,ball?1:0].join('|'), hit=BK.c.get(key); if (hit) return hit; ruStep(view,i%4);
  const q=bkDraw(key+'.',c,fl,0,{w,num:null,kit,skin:L.skin||0,helm:true,heavy}); if (!q) return null; if (!ball){ BK.c.delete(key+'.'); BK.c.set(key,q); return q; }
  const o=document.createElement('canvas'); o.width=o.height=128; const g=o.getContext('2d'), s=view==='f'?-1:1, x=64+s*(view==='f'?15:20), y=68, B=()=>{ g.save(); g.translate(x,y); g.rotate(s*-0.9); g.fillStyle='#8b4a1f'; g.strokeStyle='#22100a'; g.lineWidth=2; g.beginPath(); g.ellipse(0,0,10,6,0,0,7); g.fill(); g.stroke(); g.fillStyle='#fff'; g.fillRect(-4,-1,8,2); g.restore(); };     // tucked on one side: behind him from the back, in front of him from the front
  if (view==='b'){ B(); g.drawImage(q,0,0); } else { g.drawImage(q,0,0); B(); } BK.c.delete(key+'.'); BK.c.set(key,o); return o; }
// called from drawSpriteAt in place of the side-on drawing; false means draw that one
function ruMan(p,team,pose,a,X,Y,s,sx,sy){ if (!p.who||!ruOk()) return false; const v=ruView(p,a,pose,team); if (!v) return false; const sp=hyp(p.vx||0,p.vy||0), i=Math.floor(a.ph||0)%8, ball=p===P.carrier&&P.phase!=='dead'||pose.ball, q=ruCanvas(p.who,v,i,ball); if (!q) return false; RU.made++;
  const f=2.42*s/106, hop=([0.05,0,0,0.05][i%4])*clamp(sp/6,0,1)*s, W_=128*f, lean=clamp((p.vy||0)/9,-0.5,0.5)*0.22*(MIR?-1:1); cx.save(); cx.translate(X,Y-hop); cx.rotate(lean); cx.scale(sx||1,sy||1); cx.drawImage(q,-64*f,-124*f,W_,W_); cx.restore(); return true; }
// ---- a receiver turns to the ball ----
// Which way he faced used to come from hair-thin differences in where the ball landed, and fell back to upfield: on crossing routes he had his back to the passer more often than not. Now he opens up to the ball a beat
// before it gets there and stays that way until he has it. Only a man running straight upfield keeps going that way and takes it over his shoulder.
const RT_TUCK=new Set(['SJ0','SJ1','w0','w1']);
function rtFace(p){ const q=p._rt; if (q&&q.P===P&&q.at===P.thrownAt) return q.f; const vx=p.vx||0, vy=p.vy||0, b=P.ball, on=b&&b.T-b.t>0.08?(b.ty-p.y)/(b.T-b.t):vy, f=vy>3&&on>3&&vy>Math.abs(vx)?1:Math.sign((b?b.y0:P.qb.y)-p.y)||-1; p._rt={P,at:P.thrownAt,f}; return f; }
{ const _c=contactPose; contactPose=function(p){ const e=_c.apply(this,arguments); if (!e||!e.k||P.deflect||!P.recs.includes(p)) return e; const c=P.catchInfo, has=c&&P.carrier===p; if (has?c.type==='DIVING'||P.phase!=='run':P.phase!=='air'||/^DC|^64/.test(e.k)) return e; if (!RT_TUCK.has(e.k)){ e.face=rtFace(p); if (e.face<0&&/^[HV]o/.test(e.k)) e.look=1; } return e; }; }
{ const _p=pickPose; pickPose=function(p,team){ const o=_p.apply(this,arguments); if (team!=='O'||p.hud||!p.R||p===P.carrier||p===P.qb||!(P.phase==='live'||P.phase==='air')||o.hand) return o; const sp=hyp(p.vx||0,p.vy||0), b=P.phase==='air'&&P.ball;
  if (b&&(P.target===p||PC&&PC.p===p)&&b.T-b.t<0.45){ if (!/^(s|t)\d$/.test(o.k)&&!RU.K.has(o.k)&&o.k!=='00') return o; const f=rtFace(p); if (f<0){ const i=LOOK8.indexOf(o.k); if (i>=0) o.k=RUN8.O[i]; o.face=f; o.still=1; } }     // squared up to it: eyes are already on the ball
  else if (sp<1.4&&p.y>P.los+1.5&&P.t>0.8&&(o.k==='00'||RU.K.has(o.k))) o.face=-1;      // settled in his route, he looks for the throw
  return o; }; }
// the running catch is drawn with the helmet turned back over his shoulder: right for a deep ball, wrong when he is already facing the throw. Then the head is drawn the other way round
const RT_HD={}; function rtHead(IMG,k,ax,ay,m){ let h=RT_HD[k]; if (h===undefined){ h=null; try{ const H=27, c=document.createElement('canvas'); c.width=m.w; c.height=H; const g=c.getContext('2d',{willReadFrequently:true}); g.drawImage(IMG,ax,ay,m.w,H,0,0,m.w,H); const d=g.getImageData(0,0,m.w,H).data; let a=1e9,b=-1; for (let y=0;y<18;y++) for (let x=0;x<m.w;x++) if (d[(y*m.w+x)*4+3]>120){ a=Math.min(a,x); b=Math.max(b,x); } if (b>a) h={x:Math.max(0,a-2),w:Math.min(m.w,b+3)-Math.max(0,a-2),h:H}; }catch(e){} RT_HD[k]=h; } return h; }
function rtDraw(pose,IMG,ax,ay,m,f){ if (!pose.look) return false; const h=rtHead(IMG,pose.k,ax,ay,m); if (!h) return false; const X=-m.ax*f, Y=-m.ay*f, e=0.25; cx.drawImage(IMG,ax,ay+h.h,m.w,m.h-h.h,X,Y+h.h*f,m.w*f,(m.h-h.h)*f); if (h.x>0) cx.drawImage(IMG,ax,ay,h.x,h.h,X,Y,h.x*f,h.h*f+e); const r=h.x+h.w; if (r<m.w) cx.drawImage(IMG,ax+r,ay,m.w-r,h.h,X+r*f,Y,(m.w-r)*f,h.h*f+e);
  cx.save(); cx.translate(X+(h.x+h.w/2+1)*f,Y); cx.scale(-1,1); cx.drawImage(IMG,ax+h.x,ay,h.w,h.h,-h.w/2*f,0,h.w*f,h.h*f+e); cx.restore(); return true; }
