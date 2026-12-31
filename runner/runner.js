// ======================= THEIR RUNNERS: the same football your runners play =======================
// The tackle was always the same code for both teams. What differed was the man with the ball, who never made a move because only your thumbs could, and what came after: the next play was set with him still
// on the ground. Here he plants and cuts, dives for the line, and gets up. Measured over 400 drives a side (sim.py): points a drive 1.95 before, 2.04 after, so he is no harder to stop.
const RN={look:0.16, next:2.6};
function rnStep(){ if (!WD||!P||!P.wd||P.phase!=='run'||!P.carrier||P.dv||P.gp||P.jk.t>0||P.handoffT!=null&&P.t-P.handoffT<0.9) return; const c=P.carrier;
  const N=c._rn&&c._rn.P===P?c._rn:c._rn={P,t:0,cut:rand(),dv:rand()}; if (P.t<N.t) return; N.t=P.t+RN.look;     // he looks up a few times a second, no quicker than a person
  const q=P.def.filter(d=>!(d.stumble>0)).map(d=>({d,l:hyp(d.x-c.x,d.y-c.y),up:d.y-c.y,cl:((d.vx-c.vx)*(c.x-d.x)+(d.vy-c.vy)*(c.y-d.y))/(hyp(d.x-c.x,d.y-c.y)||1)})).sort((a,b)=>a.l-b.l), n=q[0]; if (!n) return;
  // lay out for it: the goal line, or the sticks on third and fourth down, within reach and a man about to get there
  const gl=c.y>95.5, to=gl?100-c.y:WD.fd-c.y; if (to>0.4&&to<2.3&&n.l<2.4&&n.cl>1&&(gl||WD.down>=3)&&N.dv<0.7){ const sp=Math.max(5.2,hyp(c.vx,c.vy)*1.12); P.dv={t:0,T:0.36,vx:0.15*Math.sign(c.vx||1)*sp,vy:0.99*sp,at:performance.now()}; SFX.whoosh(); return; }
  // one defender square in front, at the distance where a cut works: a shifty man takes it more often than a big one. Never in a crowd, where the ball comes out
  if (!P.jkN&&!(P.jk.cd>0)&&n.l>1.8&&n.l<3.1&&n.up>0.8&&n.cl>2.5&&q.filter(o=>o.l<2.6).length<2&&N.cut<clamp(0.42+0.16*rz(c,'Agility'),0.15,0.75)) juke(P,c.x<4?1:c.x>CFG.fieldW-4?-1:Math.abs(n.d.x-c.x)>0.35?Math.sign(c.x-n.d.x):c.x<CFG.mid?1:-1); }
{ const _w=wdAI; wdAI=function(dt){ const o=_w.apply(this,arguments); try{ rnStep(); }catch(e){ if (!RN.err){ RN.err=1; console.error(e); } } return o; }; }
// after the whistle he gets to his feet and starts back before the next play is set (dsDrift in stops/ walks him). A tap still skips: it moves W_.t past the window
{ const _w=wdTick; wdTick=function(dt){ const W_=WD; if (W_&&W_.state==='post'&&!W_.end&&!PAUSED&&!TV.on&&P.phase==='dead'&&P.wd&&P.result&&P.result.type==='tackle'&&P.result.big!=='OUT OF BOUNDS'){ if (RN.r!==P.result){ RN.r=P.result; RN.t=0; } RN.t+=dt; if (RN.t<RN.next-0.7&&W_.t>1&&W_.t<1.15) W_.t=1; } return _w.apply(this,arguments); }; }
