// ======================= THE CAMERA OPERATOR: tight on the formation, wide for the throw, in on the runner =======================
// It is a lens, not a move: every shot is the old picture scaled about a line on the grass, so proj/unproj, taps and the light all follow by themselves.
// z = how tight, k = which line stays put (0 near sideline, 1 far sideline), o = pixels the picture slides up. All three at rest (1,0,0) is exactly the old view.
// The throw is always aimed in the old view (see slingAim below), so nothing here can move a pass.
const BC={F:0,h:0,z:1,k:0,o:0,vz:0,vk:0,vo:0,e:0,P:null,t:0,off:false};
const BC_SHOT={set:1.11, runs:1.06, run:1.26, down:1.2, loose:1.12};
const bcNear=()=>BC.h+CAM.Hc*BC.F/CAM.D, bcFar=()=>BC.h+CAM.Hc*BC.F/(CAM.D+CFG.fieldW), bcMid=()=>BC.h+CAM.Hc*BC.F/(CAM.D+CFG.mid);
function bcPut(){ if (!BC.F) return; const n=bcNear(), py=n+(bcFar()-n)*BC.k; F=BC.F*BC.z; horizon=py+(BC.h-py)*BC.z-BC.o;
  const still=Math.abs(BC.z-1)<0.0005&&Math.abs(BC.o)<0.05; BC.e=still?0:(BC.h+CAM.Hc*BC.F/(CAM.D+CFG.fieldW+6))*BC.z; if (still){ F=BC.F; horizon=BC.h; } }
function bcRest(){ if (!BC.F) return; F=BC.F; horizon=BC.h; BC.e=0; }
function bcSnap(){ BC.z=1; BC.k=BC.o=BC.vz=BC.vk=BC.vo=0; bcRest(); }
// how tight we can go on a man with the ball: the next two with a shot at him stay in the picture. dir is the way he's going, room the share of the screen ahead of him
function bcFit(c,them,dir,room){ const S=BC_SHOT, d=them.filter(q=>q!==c&&!(q.stumble>0)&&(q.y-c.y)*dir>-5).map(q=>Math.abs(q.y-c.y)).sort((a,b)=>a-b), far=d[Math.min(1,d.length-1)]||0, s=BC.F/(CAM.D+CFG.mid);
  return [clamp(far?room*W/(far*s):9,1,S.run),0.85*clamp(c.x/CFG.fieldW,0,1),0,2.4]; }
// everything that isn't a run from scrimmage: interceptions, loose balls, kick and punt returns. null when it's none of them
function bcRet(){ const ph=P.phase, k=P.kick, S=BC_SHOT, hold=c=>BC.rp===P?[Math.max(1,Math.min(S.down,BC.z+0.05)),0.85*clamp(c.x/CFG.fieldW,0,1),0,3]:null, r=P.result;
  const loose=b=>[ph==='dead'?S.loose:1,0.85*clamp(b.x/CFG.fieldW,0,1),0,3.2];     // the scramble has its own close-up (muZoom): stay out of its way, then settle on the pile
  if (P.fum) return ph==='fum'||ph==='dead'?loose(P.fum.ball):null;
  if (P.picker&&P.retStart!=null){ if (ph==='ret'){ BC.rp=P; return bcFit(P.picker,[...P.recs,...P.ol,P.qb],-1,0.5); } return ph==='dead'&&!(r&&r.six)?hold(P.picker):null; }
  if (k&&k.view!=='fg'&&k.ball){ const c=k.carrier||k.ret;
    if (ph==='kick'&&c&&(k.st==='ret'||k.st==='tackle')){ if (k.ez) return null; BC.rp=P; return bcFit(c,coversOf(P),k.kind==='kr'?1:-1,0.46); }
    if (ph==='kick'&&(k.st==='muff'||k.st==='pile')){ BC.rp=P; return loose(k.ball); }
    if (ph==='dead'&&c&&!(r&&(r.retTD||r.tb))) return hold(c); }
  return null; }
// the shot we want right now: [z, k, o, how quickly]
function bcShot(){ const ph=P.phase, S=BC_SHOT;
  if (G.calling||ph==='presnap'&&G.pbOpen) return [1,0,0,3.6];     // the playbook is up: the resting view behind it
  if (WD&&(!P.wd||WD.state==='kick')){ BC.rp=null; return [1,0,0,4]; }     // their kicks keep the wide view
  { const q=!G.final&&bcRet(); if (q) return q; }
  if (P.kick||(G.special&&!WD)||G.final||P.fum||P.picker) return [1,0,0,5];
  const c=P.carrier, run=!!(PLAYS[P.playKey]&&PLAYS[P.playKey].run), v=c?clamp(c.x/CFG.fieldW,0,1):0;
  if (ph==='presnap') return [S.set,0,0,4.2];
  if (ph==='live') return run?[S.runs,0,0,5]:[1,0,0,WD?5:9];     // wide before anyone has pulled back (nobody is aiming on their drive, so it can take its time)
  if (ph==='air') return [1,0,0,WD?5:9];
  if (ph==='run'&&c){ BC.rp=P; // in on the runner, but never so far that the next two men with a shot at him leave the picture
    return bcFit(c,P.def,1,0.5); }
  if (ph==='dead'){ if (P.result&&P.result.type==='td'||TDC) return [1,0,0,5]; if (c&&BC.rp===P) return [Math.max(1,Math.min(S.down,BC.z+0.05)),0.85*v,0,3]; }
  return [1,0,0,4]; }
function bcTick(dt){ if (!BC.F||!P||!G) return; if (BC.off||REDUCED||QC||V3||DEMO||(typeof TUT!=='undefined'&&TUT)){ if (BC.z!==1||BC.o||F!==BC.F) bcSnap(); return; }
  dt=Math.min(dt,0.05); const [z,k,o,w]=bcShot(), go=(a,v,t)=>{ BC[v]+=((a-BC[t])*w*w-BC[v]*2*w)*dt; BC[t]+=BC[v]*dt; };
  if (BC.g!==G){ BC.g=G; BC.z=z; BC.k=k; BC.o=o; BC.vz=BC.vk=BC.vo=0; } else { go(z,'vz','z'); go(k,'vk','k'); go(o,'vo','o'); }
  if (z===1&&!o&&Math.abs(BC.z-1)<0.002&&Math.abs(BC.vz)<0.01&&Math.abs(BC.o)<0.3){ BC.z=1; BC.o=BC.vz=BC.vo=0; }
  if (!Number.isFinite(BC.z+BC.k+BC.o)) return bcSnap();   // a bad number can never blank the picture
  bcPut(); }
{ const _r=resize; resize=function(){ const r=_r.apply(this,arguments); BC.F=F; BC.h=horizon; if (P&&G&&!(typeof EDX!=='undefined'&&EDX)) bcPut(); return r; }; resize(); }
// the pull is always read against the resting view: same drag, same throw, whatever the lens is doing
{ const _s=slingAim; slingAim=function(){ if (!BC.F||QC||F===BC.F&&horizon===BC.h) return _s.apply(this,arguments); const f=F, h=horizon; F=BC.F; horizon=BC.h; try{ return _s.apply(this,arguments); } finally{ F=f; horizon=h; } }; }
// clips are filmed by their own camera
{ const _h=hlFrame; hlFrame=function(){ bcRest(); return _h.apply(this,arguments); }; }
