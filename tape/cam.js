// ======================= THE HIGHLIGHT CAMERA: a real game camera =======================
// It never moves its feet: a long lens from high above the near sideline, one zoom for the whole play, a smooth pan that runs a little ahead of the man, and a gentle tilt.
// Because the scale never changes during a play, everything in the picture (field, wall, crowd, lights) moves as one solid place.
// TPC.e is the height the stands are painted at. drawField_ hangs them from the far wall at that size, wherever the tilt puts the wall.
const TPC={e:0,q:0,k:''};
const tcSm=(A,i,w)=>A.map(r=>{ let n=0,v=0; for (const q of A){ const d=(q[0]-r[0])/w; if (d>3||d<-3) continue; const k=Math.exp(-d*d); n+=k; v+=q[i]*k; } return v/n; });
function tcRig(c){ const key=LS?'w':'t'; if (c.rig&&c.rig.key===key&&c.rig.H===H&&c.rig.W===W) return c.rig; const A=edPath(c), t0=Math.max(0,(edEv(c,'throw')??edEv(c,'line')??0)-1200), t1=c.R.dead??1e9, U=A.filter(r=>r[0]>=t0&&r[0]<=t1), X=(U.length>5?U:A).map(r=>r[1]).sort((a,b)=>a-b), fm=clamp((X[X.length*0.1|0]+X[X.length*0.9|0])/2,8,45);
  const D=46, Hc=LS?20:24, s0=(LS?27.5:33)*(H/(LS?390:720)), f=s0*(D+fm), px=tcSm(A,1,520); let py=tcSm(A,2,330);
  const V=py.map((y,i)=>{ const a=Math.max(0,i-3), b=Math.min(py.length-1,i+3), dt=(A[b][0]-A[a][0])/1000; return dt>0?clamp((py[b]-py[a])/dt*0.32,-2.4,2.4):0; }), Vs=tcSm(A.map((r,i)=>[r[0],V[i]]),1,420), half=W/2/s0*0.6;
  py=tcSm(A.map((r,i)=>[r[0],clamp(py[i]+Vs[i],r[2]-half,r[2]+half)]),1,160); return c.rig={key,H,W,D,Hc,f,fm,t:A.map(r=>r[0]),px,py,wall:f/(D+CFG.fieldW+6)}; }
function tcAim(c,ms,cam){ const R=tcRig(c), T=R.t; let i=0; while (i<T.length-2&&T[i+1]<=ms) i++; const j=Math.min(T.length-1,i+1), u=T[j]>T[i]?e01((ms-T[i])/(T[j]-T[i])):0, x=eMix(R.px[i],R.px[j],u); CAM.D=R.D; CAM.Hc=R.Hc; F=R.f; camY=eMix(R.py[i],R.py[j],u); const xs=R.fm+(x-R.fm)*0.6; horizon=H*(LS?0.63:0.575)-R.Hc*R.f/(R.D+xs);
  { const y=horizon+R.Hc*R.f/(R.D+x), lo=H*(LS?0.66:0.61); if (y>lo) horizon-=(y-lo)*0.85; }   // near the bottom sideline the camera tilts down with him, so he never slips behind the name bar
  TPC.e=R.wall*9.2; const k=c.R.t0+'|'+R.key+'|'+R.f.toFixed(2); if (TPC.k!==k){ TPC.k=k; if (typeof EF!=='undefined') EF.k=''; } }
// the crowd watches the play, then gets up when it matters: a score, a pick, a big gain
function tcCrowd(c,ms){ const big=/^(td|otd|int|dint|muff)$/.test(c.kind)||c.td, at=/int/.test(c.kind)?edEv(c,'pick')??c.R.dead:c.kind==='muff'?edEv(c,'muff')??c.R.dead:c.R.dead, u=big&&at!=null?e01((ms-at+60)/420):0; JU.hype=FANS.e=eMix(0.34,0.78,u); }
