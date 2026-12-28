// ======================= A FUMBLE: the ball pops out, hops about, and everybody near it dives in =======================
// CFG.fumbleP went from 10% to 13.4% and his own side now falls on one in four, so you lose it exactly as often as before
function fuLend(P,f){ const k=P.kick; P.kick=P.fum; try{ return f(); } finally{ P.kick=k; } }   // the muff's ball and dives, borrowed
function fuStart(P){ const c=P.carrier, D=p=>hyp(p.x-c.x,p.y-c.y), hit=P.def.slice().sort((a,b)=>D(a)-D(b))[0], a=Math.atan2(c.y-hit.y,c.x-hit.x)+gauss()*0.7, v=rr(4.2,6.4);
  P.fum={st:'muff',mt:0,mr:0,hops:0,by:c,win:rand()>=0.25,pl:[],ball:{x:c.x,y:c.y,z:1.2},mv:{x:Math.cos(a)*v+(c.vx||0)*0.2,y:Math.sin(a)*v*0.8+(c.vy||0)*0.25,z:rr(4.6,6)}};
  P.phase='fum'; P.carrier=null; P.tackler=hit; P.deflect=null; P.loose={x:c.x,y:c.y,h:1.2,rot:0}; P.input.steer=null; P.jk={t:0,cd:0,dir:1};
  for (const p of [...P.recs,...P.ol,P.qb,...P.def]){ p.stumble=0; p._mp=null; } c._mp={k:'bob',t:P.vt||0}; hit._mp={k:'bob',t:P.vt||0};
  SFX.slap(); SFX.thud(0.8); buzz(40); JU.punch=0.6; JU.hitstop=0.08; P.slow=0.2; P.shake=0.2; puff(c.y,c.x,5,1.8); fx(P,c.x,c.y+1.8,'BALL OUT!','#ff8a4a',24); }
function fuEnd(P,w){ const f=P.fum, b=f.ball, s=clamp(b.y,1,99), nm=w&&w.who?w.who.short:'', they=typeof WD!=='undefined'&&WD; f.st='done'; f.downAt=performance.now(); f.rec=w; P.carrier=f.by; P.loose=null; P.fx=[]; SFX.whistle&&SFX.whistle(); (they?f.win:!f.win)&&SFX.cheer(1);
  endPlay(P,f.win?{type:'fumble',spot:s,big:'FUMBLE',sub:(nm?nm:they?'Your defense':'The defense')+' comes out of the pile with it'}:{type:'tackle',spot:s,big:they?'THEY FELL ON IT':'YOU FELL ON IT',sub:'Fumbled, but '+(nm||'his own man')+' digs it out',kept:1}); }
function fuStep(P,dt){ const f=P.fum, b=f.ball; P.t+=dt; f.mt+=dt; const D=p=>hyp(p.x-b.x,p.y-b.y), near=L=>L.slice().sort((x,y)=>D(x)-D(y)), O=near([...P.recs,...P.ol,P.qb]), X=near(P.def), down=p=>f.pl.some(q=>q.p===p), up=p=>!(p._mp&&p._mp.k==='bob'&&f.mt<(p===f.by?0.65:0.35));
  for (const q of f.pl){ q.t+=dt; const u=Math.min(1,q.t/0.22), e=1-(1-u)*(1-u); q.p.x=lerp(q.x,q.tx,e); q.p.y=lerp(q.y,q.ty,e); q.p.vx=q.p.vy=0; }
  const run=(L,v)=>L.forEach((p,i)=>{ if (down(p)) return; if (!up(p)){ p.vx=(p.vx||0)*0.9; p.vy=(p.vy||0)*0.9; p.x+=p.vx*dt; p.y+=p.vy*dt; return; } const n=f.st==='pile'?0:3; muRun(P,p,b.x+(i<n?0:(i%2?1:-1)*(1.9+i*0.35)),b.y+(i<n?0:Math.sign(p.y-b.y||1)*(1+i*0.3)),i<n?v:v*0.8,dt); }); run(O,7.2); run(X,7.6);
  if (f.st==='muff'){ fuLend(P,()=>muBall(P,dt)); if (b.x<1||b.x>CFG.fieldW-1){ b.x=clamp(b.x,1,CFG.fieldW-1); f.mv.x*=-0.5; }   // takes a hop back in off the chalk
    P.loose.x=b.x; P.loose.y=b.y; P.loose.h=b.z; P.loose.rot=f.mr*2; const w=near([...O,...X]).find(p=>up(p)&&p!==f.by);
    if (f.mt>0.8&&b.z<0.9&&D(w)<1.6||f.mt>2.6){ f.st='pile'; f.pt=0; f.mv={x:0,y:0,z:0}; b.z=0.15; fuLend(P,()=>muDive(P,w)); P.slow=0.12; JU.punch=0.4; P.shake=0.12; buzz(25); }
    return; }
  f.pt+=dt; const side=f.win?P.def:O, want=Math.min(6,1+Math.floor(f.pt/0.13)); if (f.pl.length<want&&f.pt<1){ const has=f.pl.some(q=>side.includes(q.p)), c=near(has?[...O,...X]:side).find(p=>!down(p)&&D(p)<(has?6:12)); if (c) fuLend(P,()=>muDive(P,c)); }   // whoever ends up with it was always in there
  if (f.pt>0.2) P.loose=null; if (f.pt>0.4&&!f.pn){ f.pn=1; P.fx=P.fx.filter(q=>q.text!=='BALL OUT!'); fx(P,b.x,b.y+2.4,"WHO'S GOT IT?",'#ffffff',20); }
  if (f.pt>1.6) fuEnd(P,f.pl.map(q=>q.p).find(p=>side.includes(p))||near(side)[0]); }
function fuPose(p,team,a,spd){ const m=p._mp, t=m?(P.vt||0)-m.t:0, b={face:(m&&m.f)||a.face,ball:false,bob:0,br:0,spd,since:0}; if (m&&m.k==='dive') return {...b,k:team==='O'?(t<0.24?'64':'15'):(t<0.24?'25':'35')}; if (m&&P.phase==='fum'){ if (t<0.26) return {...b,k:team==='O'?'b0':'BD0'}; if (t<0.5) return {...b,k:team==='O'?'63':'33'}; }
  return {...b,k:spd>0.6?runKey(team,a,spd):(team==='O'?'00':'20')}; }
