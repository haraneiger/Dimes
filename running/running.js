// ======================= RUNNING ON AND OFF: you see his back, or his face =======================
// The run was only ever drawn from the side, so a man running on or off slid along sideways. Away from the camera he now shows his back, toward it his front. Put together from the kicking art (kicks/), like the
// near bench: same body, kit and skin, no number. A stride is four drawings: a big step, a pass, and the same two mirrored.
const RU={on:true, K:new Set([...RUN8.O,...RUN8.D,...JOG16.O,...JOG16.D,...WALK16.O,...WALK16.D,...CARRY8,...CARRYD,...LOOK8]), made:0};
function ruFront(k){ const key='~f'+k+'00'; if (BK.c.has(key)) return; const B=bkCell(k,0,0), S=KS.px, W_=KS.w, off=KS.h*W_*4, m=KS.M.d1, X0=m.i%4*128, Y0=Math.floor(m.i/4)*128, head=[];     // the same body with a face mask on it
  for (let y=0;y<64;y++) for (let x=0;x<128;x++){ const s=((Y0+y)*W_+X0+x)*4, c=S[off+s]; const u=Math.abs(x-m.hx), v=y-m.hy; if (!S[s+3]||v>22||u>14||v>6&&(c===100||c===250||u>(v<12?13:v<20?9:7))) continue; head.push([x-m.hx,y-m.hy,S[s],S[s+1],S[s+2],c]); }
  BK.c.set(key,{...B,head,hy:B.hy-2}); }
const ruOk=()=>RU.on&&KS.ok&&typeof bkOn==='function'&&bkOn()&&!REDUCED;
// only for men running on or off the field between plays: in a live play everyone stays side-on (Haran, 2026-12-31). Running on he has his back to his own sideline, running off he faces it
const ruTrip=p=>p.bench?p.wx!=null:!!(p.sub&&p.walk&&P.phase==='presnap');
function ruView(p,a,pose){ const n=P.vt||performance.now()/1000, vx=p.vx||0, vy=p.vy||0, sp=hyp(vx,vy); if (!ruTrip(p)||sp<1.1||pose.hand){ a.ru=null; return null; }
  const v=Math.abs(vx)>Math.abs(vy)*(a.ru?0.6:0.8)?(vx>0?'b':'f'):null; if (v!==a.ru&&(a.ruT==null||n-a.ruT>0.18||n<a.ruT)){ a.ru=v; a.ruT=n; } return a.ru; }
function ruCanvas(w0,view,i,ball){ const w=lfWho(w0), kit=lfKit(w0), L=w.look||{}, c=(view==='f'?'f':'')+(i%2?'s1':'s2'), fl=i>1, heavy=lfHeavy(w), key=['ru',kit.jersey,kit.helmet,c,fl?1:0,L.skin||0,heavy?1:0,ball?1:0].join('|'), hit=BK.c.get(key); if (hit) return hit; if (view==='f') ruFront(i%2?'s1':'s2');
  const q=bkDraw(key+'.',c,fl,0,{w,num:null,kit,skin:L.skin||0,helm:true,heavy}); if (!q) return null; if (!ball){ BK.c.delete(key+'.'); BK.c.set(key,q); return q; }
  const o=document.createElement('canvas'); o.width=o.height=128; const g=o.getContext('2d'), s=view==='f'?-1:1, x=64+s*(view==='f'?15:20), y=68, B=()=>{ g.save(); g.translate(x,y); g.rotate(s*-0.9); g.fillStyle='#8b4a1f'; g.strokeStyle='#22100a'; g.lineWidth=2; g.beginPath(); g.ellipse(0,0,10,6,0,0,7); g.fill(); g.stroke(); g.fillStyle='#fff'; g.fillRect(-4,-1,8,2); g.restore(); };     // tucked on one side: behind him from the back, in front of him from the front
  if (view==='b'){ B(); g.drawImage(q,0,0); } else { g.drawImage(q,0,0); B(); } BK.c.delete(key+'.'); BK.c.set(key,o); return o; }
// called from drawSpriteAt in place of the side-on drawing; false means draw that one
function ruMan(p,team,pose,a,X,Y,s,sx,sy){ if (!p.who||!ruOk()) return false; const v=ruView(p,a,pose,team); if (!v) return false; const sp=hyp(p.vx||0,p.vy||0), i=Math.floor((a.ph||0)*0.5)%4, ball=p===P.carrier&&P.phase!=='dead'||pose.ball, q=ruCanvas(p.who,v,i,ball); if (!q) return false; RU.made++;
  const f=2.42*s/106, hop=(i%2?0.07:0)*clamp(sp/6,0,1)*s, W_=128*f, lean=clamp((p.vy||0)/9,-0.5,0.5)*0.22*(MIR?-1:1); cx.save(); cx.translate(X,Y-hop); cx.rotate(lean); cx.scale(sx||1,sy||1); cx.drawImage(q,-64*f,-124*f,W_,W_); cx.restore(); return true; }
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
