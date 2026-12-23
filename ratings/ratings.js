// ======================= RATINGS ON THE FIELD =======================
// Who a player is changes what happens to him: speed, separation, accuracy, hands, blocking, tackling. 76 is an average starter and
// plays exactly as the game always has; one step (14 points) is a clear edge, and your reads and timing still matter more than any of it.
const rateOff=()=>typeof TUT!=='undefined'&&!!TUT;   // tutorial drills are the same for everyone
function rz(p,k){ const w=p&&p.who; if (!w||!w.rat||rateOff()) return 0; const v=w.rat[k]; return clamp(((v==null?w.ovr:v)-76)/14,-1.8,1.7); }
function hasTr(p,n){ const w=p&&p.who; return !!(w&&!rateOff()&&w.traits&&w.traits.includes(n)); }
const recV=r=>CFG.recSpd[r.role]*(r.sm||1);
function ratePlay(P){ if (P.rated||rateOff()) return; P.rated=true; const qb=P.qb, late=G&&G.rbT||0, back=o=>o.who&&o.who.pos==='RB';
  for (const r of P.recs){ r.sm=1+0.024*rz(r,'Speed')+(hasTr(r,'Burner')?0.012:0); if (back(r)&&!P.wd&&late>14&&!hasTr(r,'Workhorse')) r.sm-=clamp((late-14)*0.004*(1-0.5*rz(r,'Stamina')),0,0.05);   // tired legs late, unless he's built for it
    r.R=routeBuild(r.x,r.y,recV(r),PLAYS[P.playKey].routes[r.role]||T_SIT); }
  qb.sm=1+0.05*rz(qb,'Speed');
  const genl=P.def.some(d=>d.who&&d.who.pos==='LB'&&hasTr(d,'Field general')), caller=P.ol.some(o=>hasTr(o,'Line caller')), quick=hasTr(qb,'Quick release')?1.06:1;
  for (const d of P.def){ d.sm=1+0.026*rz(d,'Speed'); if (d.spd) d.spd*=d.sm; const cov=d.role==='LB'?'Coverage':d.role==='S'||d.mode!=='man'?(d.who&&d.who.pos==='S'?'Zone coverage':d.who&&d.who.pos==='LB'?'Coverage':'Awareness'):'Man coverage';
    d.react*=clamp(1-0.15*rz(d,cov),0.7,1.35)*(genl?0.94:1);
    if (d.mode==='man'){ const r=P.recs[d.ri]; if (r) d.lag=clamp(d.lag+0.035*rz(r,'Route running')+0.015*rz(r,'Release')-0.05*rz(d,cov)-0.015*rz(d,'Press')+(hasTr(r,'Route technician')?0.035:0)-(hasTr(d,'Shutdown')?0.045:0),0.05,0.62); }
    if (d.mode==='rush'){ const o=P.ol.find(o=>o.link===d)||P.ol[0], blitz=d.role!=='DL', diff=blitz?0.8*rz(d,'Blitzing'):rz(d,'Pass rush')-rz(o,'Pass block'); let m=clamp(1-0.1*diff,0.74,1.32)*quick;
      if (!blitz&&hasTr(o,'Pass protector')) m*=1.08; if (d.move==='speed'&&hasTr(d,'Speed rusher')) m*=0.92; if (blitz&&hasTr(d,'Blitzer')) m*=0.9; if (blitz&&caller) m*=1.1;
      if (d.beat>50){ if (diff>0.7&&rand()<0.3*diff){ d.move='swim'; d.beat=rr(2.7,3.9); } } else { if (!blitz&&diff<-0.7&&rand()<-0.28*diff){ d.move='stalemate'; d.beat=99; } else d.beat*=m; }
      d.rspd*=1+0.03*rz(d,'Speed'); } } }
function rateRun(P){ if (P.runRated) return; P.runRated=true; const c=P.ol[2]; for (const d of P.def){ if (!d.shedT||d.shedT<=P.t) continue; const o=d.climb?c:P.ol.find(o=>o.link===d)||c; const diff=rz(o,'Run block')-rz(d,'Run stop'); d.shedT=P.t+(d.shedT-P.t)*clamp(1+0.2*diff+(hasTr(o,'Road grader')?0.12:0)-(hasTr(d,'Run stuffer')?0.15:0),0.55,1.65); } if (!P.wd&&G) G.rbT=(G.rbT||0)+1; }
const rateSigma=(P,s0,press,dist)=>{ const q=P.qb; return (s0+press*clamp(1-0.22*rz(q,'Pocket sense'),0.6,1.4)*(hasTr(q,'Field general')?0.65:1))*clamp(1-0.27*rz(q,'Accuracy')-(dist>25?0.08*rz(q,'Arm'):0),0.48,1.55); };
// a well-thrown ball is easier to catch: the passer's touch shows up in his receiver's hands
const rateCatch=(P,r,d,con)=>0.022*rz(P.qb,'Accuracy') + (con ? 0.075*rz(r,'Hands')+0.03*rz(r,'Strength')-0.065*rz(d,'Ball skills')+(hasTr(r,'Contested catcher')?0.1:0)+(P.los>=80&&hasTr(r,'Red zone threat')?0.12:0)-(hasTr(d,'Enforcer')?0.08:0) : clamp(0.032*rz(r,'Hands')+(hasTr(r,'Sure hands')?0.03:0),-0.09,0.05));
const ratePick=(P,d)=>clamp(1+0.25*rz(d,'Ball skills')+(hasTr(d,'Ball hawk')?0.3:0),0.5,1.9)*(hasTr(P.qb,'Gunslinger')?1.12:1);
const rateBreak=(c,d)=>clamp(1+0.32*rz(c,c.who&&(c.who.pos==='WR'||c.who.pos==='QB')?'Agility':'Power'),0.45,1.7)*clamp(1-0.3*rz(d,d.role==='DL'?'Strength':'Tackling'),0.5,1.6)*(hasTr(c,'Bruiser')?1.2:1);
const rateJuke=(c,d)=>clamp(1+0.17*rz(c,c.who&&c.who.pos==='RB'?'Elusiveness':'Agility')-0.09*rz(d,'Awareness'),0.6,1.4)*(hasTr(c,'Ankle breaker')?1.15:1);
const rateLean=c=>c.who&&/^(RB|FB|TE)$/.test(c.who.pos)?clamp(0.35*rz(c,'Power'),-0.3,0.6)+(hasTr(c,'Bruiser')?0.7:0):0;
// the other team's drives when they're simmed: their offense against your defense
function rateSim(G){ let d=0; try{ const R=rostersFor(G); if (R.them.list&&R.us.list&&R.us.by.QB.rat&&R.them.by.QB.rat) d=clamp(teamRatings(R.them).off-teamRatings(R.us).def,-14,14); }catch(e){} return d; }
const rateK=(P_)=>{ try{ const w=rostersFor(G).us.by.K; return {who:w}; }catch(e){ return null; } };
const rateFgOpp=()=>{ try{ return 0.045*rz({who:rostersFor(G).them.by.K},'Accuracy'); }catch(e){ return 0; } };
