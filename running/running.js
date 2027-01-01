// ======================= RUNNING: across the field you see his back, or his face =======================
// The run was only ever drawn from the side, so a man crossing the field slid along sideways. Away from the camera he now shows his back, toward it his front. Put together from the kicking art (kicks/), like the
// near bench: same body, kit and skin, no number. A stride is four drawings: a big step, a pass, and the same two mirrored.
const RU={on:true, K:new Set([...RUN8.O,...RUN8.D,...JOG16.O,...JOG16.D,...WALK16.O,...WALK16.D,...CARRY8,...CARRYD,...LOOK8]), made:0};
function ruFront(k){ const key='~f'+k+'00'; if (BK.c.has(key)) return; const B=bkCell(k,0,0), S=KS.px, W_=KS.w, off=KS.h*W_*4, m=KS.M.d1, X0=m.i%4*128, Y0=Math.floor(m.i/4)*128, head=[];     // the same body with a face mask on it
  for (let y=0;y<64;y++) for (let x=0;x<128;x++){ const s=((Y0+y)*W_+X0+x)*4, c=S[off+s]; const u=Math.abs(x-m.hx), v=y-m.hy; if (!S[s+3]||v>22||u>14||v>6&&(c===100||c===250||u>(v<12?13:v<20?9:7))) continue; head.push([x-m.hx,y-m.hy,S[s],S[s+1],S[s+2],c]); }
  BK.c.set(key,{...B,head,hy:B.hy-2}); }
const ruOk=()=>RU.on&&KS.ok&&typeof bkOn==='function'&&bkOn()&&!REDUCED;
function ruView(p,a,pose,team){ const n=P.vt||performance.now()/1000, vx=p.vx||0, vy=p.vy||0, sp=hyp(vx,vy); if (!RU.K.has(pose.k)||sp<1.1||pose.hand||team==='D'&&P.phase==='presnap'&&!p.hud){ a.ru=null; return null; }
  const v=Math.abs(vx)>Math.abs(vy)*(a.ru?0.95:1.3)?(vx>0?'b':'f'):null; if (v!==a.ru&&(a.ruT==null||n-a.ruT>0.18||n<a.ruT)){ a.ru=v; a.ruT=n; } return a.ru; }
function ruCanvas(w0,view,i,ball){ const w=lfWho(w0), kit=lfKit(w0), L=w.look||{}, c=(view==='f'?'f':'')+(i%2?'s1':'s2'), fl=i>1, heavy=lfHeavy(w), key=['ru',kit.jersey,kit.helmet,c,fl?1:0,L.skin||0,heavy?1:0,ball?1:0].join('|'), hit=BK.c.get(key); if (hit) return hit; if (view==='f') ruFront(i%2?'s1':'s2');
  const q=bkDraw(key+'.',c,fl,0,{w,num:null,kit,skin:L.skin||0,helm:true,heavy}); if (!q) return null; if (!ball){ BK.c.delete(key+'.'); BK.c.set(key,q); return q; }
  const o=document.createElement('canvas'); o.width=o.height=128; const g=o.getContext('2d'), s=view==='f'?-1:1, x=64+s*(view==='f'?15:20), y=68, B=()=>{ g.save(); g.translate(x,y); g.rotate(s*-0.9); g.fillStyle='#8b4a1f'; g.strokeStyle='#22100a'; g.lineWidth=2; g.beginPath(); g.ellipse(0,0,10,6,0,0,7); g.fill(); g.stroke(); g.fillStyle='#fff'; g.fillRect(-4,-1,8,2); g.restore(); };     // tucked on one side: behind him from the back, in front of him from the front
  if (view==='b'){ B(); g.drawImage(q,0,0); } else { g.drawImage(q,0,0); B(); } BK.c.delete(key+'.'); BK.c.set(key,o); return o; }
// called from drawSpriteAt in place of the side-on drawing; false means draw that one
function ruMan(p,team,pose,a,X,Y,s,sx,sy){ if (!p.who||!ruOk()) return false; const v=ruView(p,a,pose,team); if (!v) return false; const sp=hyp(p.vx||0,p.vy||0), i=Math.floor((a.ph||0)*0.5)%4, ball=p===P.carrier&&P.phase!=='dead'||pose.ball, q=ruCanvas(p.who,v,i,ball); if (!q) return false; RU.made++;
  const f=2.42*s/106, hop=(i%2?0.07:0)*clamp(sp/6,0,1)*s, W_=128*f, lean=clamp((p.vy||0)/9,-0.5,0.5)*0.22*(MIR?-1:1); cx.save(); cx.translate(X,Y-hop); cx.rotate(lean); cx.scale(sx||1,sy||1); cx.drawImage(q,-64*f,-124*f,W_,W_); cx.restore(); return true; }
