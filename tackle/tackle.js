// ======================= THE TACKLE: contact starts a struggle, and the stronger side wins it =======================
// Touching the runner used to end the play. Now a defender gets hold of him (P.gp) and the play stays alive: legs churn, men are dragged or driven back, help arrives,
// and only then does he go down, or shake loose. Weight, power and speed at contact decide all of it. Every yard he drags them counts.
// Nothing here reads the controls: the player's own ways to fight through a tackle can hook into P.gp later.
const GP={on:true, lb:{QB:216,RB:212,FB:246,WR:197,TE:250,OL:312,DL:298,LB:238,S:206,CB:192,NB:188}, front:0.46, side:0.44, behind:0.6, grip:1.0, arm:0.45, tire:0.6, tbal:0.85, reach:1.3, shed:0.72};
const gpPos=p=>p.who&&p.who.pos&&GP.lb[p.who.pos]?p.who.pos:GP.lb[p.role]?p.role:'WR';
const gpLb=p=>GP.lb[gpPos(p)]+[-12,0,12,24][(p.who&&p.who.look&&p.who.look.build)??1];
const gpPow=c=>{ const q=gpPos(c); return clamp((q==='RB'||q==='FB'?1.05:q==='TE'?0.98:q==='QB'?0.82:0.86)*(1+0.34*rz(c,q==='TE'?'Strength':q==='WR'||q==='QB'?'Agility':'Power'))*(hasTr(c,'Bruiser')?1.18:1),0.45,1.95); };   // how hard his legs keep driving
const gpTkl=d=>clamp(1+0.2*rz(d,d.role==='DL'?'Strength':'Tackling'),0.65,1.4);
const gpHeld=(P,p)=>!!P.gp&&P.gp.men.some(m=>m.d===p);
function gpMan(P,d,kind){ const c=P.carrier, dx=d.x-c.x, dy=d.y-c.y, l=hyp(dx,dy)||1, lb=gpLb(d); let a=Math.atan2(dx/l,dy/l);   // 0 = right in front of him, downfield
  for (let i=0;i<6;i++){ const o=(P.gp?P.gp.men:[]).find(m=>Math.abs(Math.atan2(Math.sin(a-m.a),Math.cos(a-m.a)))<0.95); if (!o) break; a+=(Math.sin(a-o.a)>=0?1:-1)*0.4; }
  const low=kind!=='front'&&rand()<clamp(0.25+(gpLb(c)-lb)/120,0.12,0.7);
  return {d,kind,a,low,lb,tk:gpTkl(d),t:0,r:low?1.3:kind==='front'?1.2:kind==='behind'?1.05:0.95}; }
function gpStart(P,d,kind){ const c=P.carrier, cs=hyp(c.vx,c.vy), ux=cs>0.5?c.vx/cs:0, uy=cs>0.5?c.vy/cs:1, m=gpMan(P,d,kind), mc=gpLb(c), pw=gpPow(c), into=-(d.vx*ux+d.vy*uy), k=kind==='front'?0.85:kind==='side'?0.5:0.3, close=((d.vx-c.vx)*(c.x-d.x)+(d.vy-c.vy)*(c.y-d.y))/(hyp(c.x-d.x,c.y-d.y)||1);
  const hit=m.lb*Math.max(0,into)/(mc*Math.max(2,cs)*pw);     // his momentum against the runner's
  if (kind==='front'&&d.role!=='DL'&&close>11&&hit>0.72&&rand()<0.2) return 'big';
  const ns=Math.exp(gauss()*0.26), edge=(mc*pw)/(m.lb*m.tk);
  P.gp={t:0,men:[m],y0:c.y,x0:c.x,ymax:c.y,bal:clamp(GP[kind]*Math.pow(GP.tbal,P.broke||0)*Math.pow(edge,1.25)*ns*(m.low?0.8:1),0.14,1.35)*(runOf(P)?1:0.85),grip:clamp(GP.grip*(1+GP.tire*(P.broke||0))*Math.pow(1/edge,1.7)*Math.exp(gauss()*0.42)*(kind==='front'?1.25:kind==='side'?1:0.95)*(runOf(P)?0.85:1.2),0.2,9),edge,lean:0,f:1,hit,seed:rand()*9};
  c.vx=(c.vx*mc+d.vx*m.lb*k)/(mc+m.lb*k); c.vy=(c.vy*mc+d.vy*m.lb*k)/(mc+m.lb*k); if (kind==='front') { const s=clamp(edge*0.62,0.3,0.85); c.vx*=s; c.vy*=s; }
  P.gpN=(P.gpN||0)+1; d.stumble=0; if (d.shedT) d.shedT=0; d.climb=false; P.jk.t=0; const pow=clamp(0.35+hit*0.5,0.35,1); SFX.thud(pow); buzz(12+pow*14); JU.hitstop=Math.max(JU.hitstop||0,0.02+0.03*pow); P.shake=Math.max(P.shake||0,0.08+0.08*pow); puff(c.y,c.x,3,1); return 'gp'; }
function gpJoin(P,d){ const g=P.gp, c=P.carrier, cs=hyp(c.vx,c.vy)||1, dx=d.x-c.x, dy=d.y-c.y, dot=dy/(hyp(dx,dy)||1)*g.f, kind=dot>0.45?'front':dot<-0.3?'behind':'side', m=gpMan(P,d,kind), mc=gpLb(c)+g.men.reduce((a,q)=>a+q.lb*0.7,0), k=0.7;
  c.vx=(c.vx*mc+d.vx*m.lb*k)/(mc+m.lb*k); c.vy=(c.vy*mc+d.vy*m.lb*k)/(mc+m.lb*k); const sp=clamp(hyp(d.vx-c.vx,d.vy-c.vy)/9,0.2,1);
  g.men.push(m); g.grip=99; g.bal=g.bal*clamp(0.72-0.25*sp*m.lb/220,0.35,0.7); if (d.shedT) d.shedT=0; d.climb=false; d.stumble=0;
  const short=(WD?WD.fd:G.fd)-P.los<=2.5||c.y>94; if (g.men.length===3&&!g.pile&&rand()<(short?0.55:0.12)){ g.pile=1; g.bal=Math.max(g.bal,0.25)+rr(0.35,0.8); }     // stood up in a crowd: everybody pushes
  SFX.thud(0.35+0.5*sp); buzz(12); P.shake=Math.max(P.shake||0,0.12*sp); g.jolt=0.12; }
function gpStep(P,dt){ const g=P.gp, c=P.carrier, mc=gpLb(c), pw=gpPow(c); g.t+=dt; if (g.jolt>0) g.jolt-=dt;
  let res=0; for (const m of g.men){ m.t+=dt; res+=m.lb*m.tk*(m.kind==='front'?1:m.kind==='side'?0.6:0.42)*clamp(0.55+m.t*2.5,0,1); }
  const mates=g.men.length>1||g.men[0].d.role==='DL'?P.ol.filter(o=>o.y<c.y+1.2&&hyp(o.x-c.x,o.y-c.y)<2.6).length:0;
  const drive=(mc*pw+mates*(g.pile?55:22))*Math.max(0.45,1-0.3*g.t), q=drive/res; g.q=q; const want=clamp(3*(q-0.85),-2.1,4.2)*g.f, r=1-Math.exp(-6.5*dt);
  c.vy+=(want-c.vy)*r; c.vx*=Math.exp(-4*dt); c.x+=c.vx*dt; c.y+=c.vy*dt; if (c.y*g.f>g.ymax*g.f) g.ymax=c.y;
  for (const m of g.men) if (m.low){ const s=Math.sin(m.a)>=0?1:-1, to=(g.f>0?Math.PI*0.93:Math.PI*0.07)*s; m.a+=(to-m.a)*Math.min(1,dt*12); m.r=lerp(m.r,1.5,Math.min(1,dt*10)); }   // he slides round behind and hangs off a leg
  for (const m of g.men){ const d=m.d, w=1-Math.exp(-(m.t<0.12?26:16)*dt), tx=c.x+Math.sin(m.a)*m.r, ty=c.y+Math.cos(m.a)*m.r; if (m.kind!=='front'&&!m.low&&m.t>0.3&&g.edge>1.15&&g.men.length===1){ m.low=true; m.r=1.3; } d.x=lerp(d.x,tx,w); d.y=lerp(d.y,ty,w); d.vx=c.vx; d.vy=c.vy; }
  if (g.t>0.12&&g.men.some(m=>m.low)&&Math.abs(c.vy)>1.2&&rand()<dt*9) puff(g.men.find(m=>m.low).d.y,g.men.find(m=>m.low).d.x,1,0.7);     // heels and elbows through the grass
  if (c.y>=100){ P.gpEnd=g; P.gpT=P.t; P.gp=null; endPlay(P,{type:'td',big:'TOUCHDOWN',sub:g.men.length>1?'Carries the pile in':'Drags him in'}); P.shake=0.2; buzz([30,40,30]); return; }
  if (c.x<0||c.x>CFG.fieldW){ P.tackler=g.men[0].d; P.tackleKind=g.men[0].kind; P.gang=[]; P.gpEnd=g; P.gpT=P.t; P.gp=null; endPlay(P,{type:'tackle',spot:clamp(c.y,1,99.4),big:'OUT OF BOUNDS'}); return; }
  g.bal-=dt*(1+0.55*(g.men.length-1)*(g.pile?0.35:1)); g.grip-=dt;
  if (g.men.length===1&&g.grip<=0&&g.bal>0.03&&g.t>0.16) return gpShed(P); if (g.bal<=0) gpDown(P); }
function gpShed(P){ const g=P.gp, c=P.carrier, d=g.men[0].d, sp=CFG.carSpd[c.role]*(c.sm||1); P.gpEnd=g; P.gpT=P.t; P.gp=null; d.missed=true; d.stumble=CFG.stumble*1.25; d.vx=-c.vx*0.2+(d.x-c.x)*1.2; d.vy=c.vy*0.2+(d.y-c.y)*1.2;
  c.vy=sp*0.62*g.f; P.broke=(P.broke||0)+1; P.brokeT=P.t; P.brokeBy=d; fx(P,c.x,c.y+1.5,'BROKEN TACKLE','#ffd84a',16); P.slow=0.22; buzz(25); SFX.thud(0.5); }
function gpDown(P){ const g=P.gp, c=P.carrier, v=c.vy*g.f, n=g.men.length, m0=g.men[0], fwd=v>-0.35, big=m0.kind==='behind'?0.35:0; let S=fwd?clamp(0.45+0.2*Math.max(0,v)+0.45*rateLean(c)+big-(n>2?0.25:0),0.3,1.5):clamp(0.5-0.35*v,0.5,1.3);
  const end=c.y+g.f*S*0.85; P.gpEnd=g; P.gpT=P.t; P.gp=null; P.tackler=m0.d; P.tackleKind=m0.kind; P.gang=g.men.slice(1).map(m=>m.d);
  P.tk={k:'gp',gp:g,fwd,S,v,T:0.42,t:0,x:c.x,y:c.y,ux:clamp(c.vx*0.12,-0.4,0.4),uy:fwd?g.f:-g.f,f:g.f,l0:g.lean,g:[],men:g.men.map(m=>({p:m.d,m,ox:m.d.x-c.x,oy:m.d.y-c.y}))}; c.vx=c.vy=0; for (const m of g.men) m.d.vx=m.d.vy=0;
  if (fwd&&end>=100&&g.f>0){ P.tk=null; c.y=100.1; endPlay(P,{type:'td',big:'TOUCHDOWN',sub:'Falls across the line'}); P.shake=0.2; buzz([30,40,30]); return; }
  const spot=Math.min(99.4,fwd?Math.max(end,g.ymax):g.ymax), yac=spot-g.y0, sub=yac>=2.6?(n>1?'Carried the pile ':'Carried him ')+Math.round(yac)+' yards':m0.low&&n===1?'Tripped up at the ankles':n>2||n===2&&g.men[1].t<0.6?'Gang tackle':!fwd&&v<-0.8?'Driven back':m0.kind==='behind'?'Dragged down from behind':'Wrapped up';
  P.yac=yac; endPlay(P,{type:'tackle',spot,sub}); P.shake=0.14+0.05*n; buzz(26); SFX.thud(0.45+0.15*Math.min(3,n)); }
// ---- what it looks like ----
function gpPose(p){ const g=P.gp, c=P.carrier, R=(k,face,o)=>({k,face,ball:false,bob:0,br:0,spd:0,since:0,...o}), T=P.t+g.seed;
  const win=clamp((g.q??1)-0.85,-0.6,1.2), n=g.men.length, sag=clamp(1-g.bal/0.3,0,1), sh=(g.jolt>0?0.1:0.03)*Math.sin(T*44);
  if (p===c){ const back=win<-0.12&&c.vy*g.f<0.2, rate=back?1.1:1.5+0.9*clamp(win,0,1); g.lean=back?lerp(0.02,-0.2,clamp(g.t*3,0,1))-0.12*sag:0.2+0.16*clamp(win,0,1)+0.22*sag;
    return R(n>1&&!g.pile&&win<0.1?'12':CARRY8[Math.floor(T*rate*16)%16],g.f,{lean2:g.lean+sh,sq:1-0.07*sag-0.03*(n-1),ox:0.05*Math.sin(T*31)}); }
  const m=g.men.find(q=>q.d===p); if (!m) return null; const cy=Math.cos(m.a), face=Math.abs(cy)<0.3?g.f:cy>0?-1:1, W=HAS_RIG2()?WRAP4.D:['32','32','32','32'], D8=HAS_RIG2()?DRIVE8.D:['32'], i=Math.floor(T*13+m.a*3);
  if (m.kind==='front') return win>0.22&&n===1 ? R(D8[(80000-Math.floor(T*20))%D8.length],face,{lean2:-0.24-0.12*clamp(win,0,1)+sh}) : R(m.t<0.09?W[1]:W[1+i%3],face,{lean2:-0.05+sh});     // run backwards by a stronger man, or driving his own legs
  if (m.low) return m.t<0.2?R('25',face,{lean2:0.12,lift:-0.25}):R('35',face,{lean2:0.04*Math.sin(T*17),ox:0.05*Math.sin(T*23)});     // hanging on to a leg, along for the ride
  return R(m.t<0.08?W[0]:W[1+i%3],face,{lean2:0.1+0.1*clamp(win,0,1)+sh}); }
// the runner's own fall, in drawn poses. He used to be one running pose turned on his heels, which looked like a statue tipping over. Three ways down, by how he was moving: pitched forward at speed, knees
// giving way when he's stopped, sat down on his back when he's driven back. He gets up the way he landed: off his chest he pushes up to a knee, off his back he sits up first
function fallPose(K,t,up,gu,R){ const f=K.f, G=i=>gu[i]||'15', e=(a,b)=>clamp((t-a)/(b-a),0,1);
  if (!K.fwd){ if (up>0&&gu.length) return R(seqAt(gu,up,0.75),f); return t<0.08?R('12',f,{lean2:lerp(K.l0,-0.16,e(0,0.08)),sq:0.96}):t<0.19?R(G(2),f,{lift:0.35*(1-e(0.08,0.19)),tuck:[0.15,-0.72]}):t<0.3?R(G(1),f,{tuck:[0.02,-0.66]}):R(G(0),f,{sq:t<0.38?0.92:1,tuck:[0.02,-0.6]}); }
  if (up>0&&gu.length) return R(seqAt(gu.slice(3),up,0.6),f);
  if (K.v>1.5) return t<0.07?R('12',f,{lean2:lerp(K.l0,0.42,e(0,0.07))}):t<0.3?R('64',f,{lean2:lerp(-0.22,0.2,e(0.07,0.3)),lift:-0.45*e(0.07,0.3),tuck:[0.55,-1.08]}):R('15',f,{sq:t<0.38?0.9:1});
  return t<0.07?R('12',f,{lean2:lerp(K.l0,0.3,e(0,0.07)),sq:0.94}):t<0.2?R(G(5),f,{lean2:lerp(0.05,0.3,e(0.07,0.2)),sq:lerp(0.97,0.86,e(0.07,0.2)),tuck:[0.35,-1.0]}):t<0.33?R('64',f,{lean2:lerp(0.05,0.2,e(0.2,0.33)),lift:-0.25-0.25*e(0.2,0.33),tuck:[0.55,-1.08]}):R('15',f,{sq:t<0.41?0.9:1}); }
function gpFall(p){ const K=P.tk, t=K.t, gu=mv().GU, up=t-1.35, R=(k,face,o)=>({k,face,ball:false,bob:0,br:0,spd:0,since:9,...o});
  if (p===P.carrier) return fallPose(K,t,up,gu,R);
  const j=K.men.findIndex(q=>q.p===p); if (j<0) return null; const m=K.men[j].m, cy=Math.cos(m.a), face=Math.abs(cy)<0.3?K.f:cy>0?-1:1, s=t-0.05*j;
  if (m.low) return R('35',face); if (j>1&&!K.gp.pile) return s<0.5?R((HAS_RIG2()?WRAP4.D:['32','32','32','32'])[3],face,{lean2:0.1}):R('32',face);     // the third man in stays on his feet
  if (m.kind==='front'&&K.fwd) return s<0.3?R('33',face,{lean2:-tkRot(s,0,0.3,0.1,0.55)}):s<1?R('35',-face):R('34',face);     // run over
  return s<0.36?R('25',face,{lean2:tkRot(s,0,0.36,0,0.24),lift:-0.3*clamp(s/0.36,0,1)}):R('35',face); }
{ const _p=pickPose; pickPose=function(p,team){ const o=_p.apply(this,arguments); let q=null; try{ if (!p.hud&&!p.bench){ if (P.gp&&P.phase==='run') q=gpPose(p); else if (P.tk&&P.tk.k==='gp'&&P.phase==='dead'&&!(WD&&!P.wd)) q=gpFall(p); } }catch(e){ console.error(e); } return q||o; }; }
// the highlight tape remembers frames, not lean: give it a falling frame for the fall
{ const _d=drawSpriteAt; drawSpriteAt=function(p){ const r=_d.apply(this,arguments); const K=P.tk; if (K&&K.k==='gp'&&P.phase==='dead'&&p===P.carrier&&K.fwd&&K.t>0.16&&K.t<0.34&&p._rk==='12') p._rk='64'; return r; }; }
{ const _t=tkTick; tkTick=function(dt){ const K=P.tk; if (!K||K.k!=='gp') return _t.apply(this,arguments); if (P.phase!=='dead') return; K.t+=dt; const c=P.carrier; if (!c||c.hud) return; const e=tkE(K.t/K.T); c.x=K.x+K.ux*K.S*e; c.y=Math.min(K.y+K.uy*K.S*e,Math.max(K.y,99.3)); c.vx=c.vy=0;
    for (const q of K.men){ if (q.p.hud) continue; const over=q.m.kind==='front'&&K.fwd?1.25:1; q.p.x=c.x+q.ox*over; q.p.y=c.y+q.oy*over; q.p.vx=q.p.vy=0; } }; }
// dust stays at their feet: it used to pile up into a cloud that hid the whole tackle
{ const _p=puff; puff=function(y,x,n,pw){ const g=P&&(P.gp||P.gpEnd&&P.t-(P.gpT||0)<0.9&&P.gpEnd); if (g){ if ((g.pf=(g.pf||0)+1)>7) return; return _p.call(this,y,x,Math.min(2,Math.ceil(n*0.25)),Math.min(0.7,pw*0.4)); } return _p.apply(this,arguments); }; }
// ---- plugging it in ----
const gpOn=P=>GP.on&&!P.dv&&!P.kick&&!(typeof TUT!=='undefined'&&TUT)&&!P.drill&&P.carrier;
{ const _pu=pursue; pursue=function(P,d,dt){ if (P.phase!=='run'||!gpOn(P)) return _pu.apply(this,arguments); const c=P.carrier;
    if (P.gp){ if (gpHeld(P,d)) return; if (d.stumble>0) return _pu.apply(this,arguments); const ms=d.missed; d.missed=true; try{ _pu.apply(this,arguments); } finally{ d.missed=ms; } if (P.phase==='run'&&P.gp.men.length<5&&hyp(d.x-c.x,d.y-c.y)<1.25) gpJoin(P,d); return; }
    const R=CFG.tackleR; P.gpD=d; CFG.tackleR=runOf(P)?GP.reach:GP.reach+0.15; try{ return _pu.apply(this,arguments); } finally{ P.gpD=null; CFG.tackleR=R; } };
  const _rb=rateBreak; rateBreak=function(c,d){ return _rb(c,d)*(P&&P.gpD===d?GP.arm:1)/(1+2*GP.tire*(P&&P.broke||0)); };     // fewer clean arm-tackle escapes: the rest are won in the struggle
  // the old code still decides that contact happened and from where. Here is where it stops being the end of the play
  const _e=endPlay; endPlay=function(P,r){ if (P.phase==='run'&&!P.gp&&r&&r.type==='tackle'&&gpOn(P)&&P.tackler){ const shed=r.sub==='Shed the block and got him'; if ((P.gpD&&P.gpD===P.tackler||shed)&&!r.shove&&r.big!=='OUT OF BOUNDS'){ const d=P.tackler, c=P.carrier, v=P.gpV; if (v){ c.vx=v.cx; c.vy=v.cy; d.vx=v.dx; d.vy=v.dy; }
          const k=gpStart(P,d,P.tackleKind||'side'); if (k==='gp'){ P.tk=null; P.tackler=null; P.gang=null; return; } if (k==='big'){ P.tk=null; P.gang=[]; P.gpBig=1; tkStart(P,d,'front',v||{cx:c.vx,cy:c.vy,dx:d.vx,dy:d.vy}); P.gpBig=0; r={...r,sub:TK_SUB.big}; } } } return _e.call(this,P,r); };
  const _ts=tkStart; tkStart=function(P,d,kind,v){ P.gpV={cx:v.cx,cy:v.cy,dx:v.dx,dy:v.dy}; return _ts.apply(this,arguments); };
  const _tk=tkKind; tkKind=function(P,d,kind){ if (P.gpBig) return 'big'; const k=_tk.apply(this,arguments); return k==='big'&&gpOn(P)?'wrap':k; };
  const _u=updateCarrier; updateCarrier=function(P,dt){ if (!P.gp||P.phase!=='run') return _u.apply(this,arguments); if (P.carrier!==P.gp.c&&P.gp.c){ P.gp=null; return _u.apply(this,arguments); } P.gp.c=P.carrier; gpStep(P,dt); };
  const _bm=blockedMove; blockedMove=function(P,d,dt){ if (P.gp){ if (gpHeld(P,d)) return; if (hyp(d.x-P.carrier.x,d.y-P.carrier.y)<0.95&&P.gp.men.length<5&&rand()<dt*4) return gpJoin(P,d); d.armTried=true; } return _bm.apply(this,arguments); };
  // the yards he now earns after contact have to come from somewhere: defenders get off run blocks a little sooner, so contact starts closer to the line
  const _run=runLive; runLive=function(P,dt){ const was=P.phase, o=_run.apply(this,arguments); if (was==='live'&&P.phase==='run'&&gpOn(P)) for (const d of P.def) if (d.shedT>P.t) d.shedT=P.t+(d.shedT-P.t)*GP.shed; return o; };
  const _j=juke; juke=function(P){ if (P.gp) return; return _j.apply(this,arguments); }; const _d=dive; dive=function(){ if (P&&P.gp) return false; return _d.apply(this,arguments); }; }
