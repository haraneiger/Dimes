// ======================= SOUL: who they are =======================
// Six personalities, bonds between teammates, moments the game remembers, and close-ups between plays.
// Nothing here changes how anyone plays. A man's personality comes from his name, so he keeps it for life, except that kids grow up.
const SO_SRC='/*SOSRC*/';
Object.assign(HERO_META,/*SOMETA*/);
const SO={ok:false};
{ const im=new Image(); im.onload=()=>{ try{ const c=document.createElement('canvas'); c.width=im.width; c.height=im.height; const g=c.getContext('2d',{willReadFrequently:true}); g.drawImage(im,0,0); SO.w=im.width; SO.h=im.height/2; SO.px=pxClean(g.getImageData(0,0,im.width,im.height).data); Object.assign(JR_FIX,{da1:[61,48],da1H:[61,56],gr3:[58,57],hf3:[61,76],hf3H:[60,74],wh1:[60,73],wh1H:[60,71],nn1:[63,70],hf0:[65,57],hf5:[64,57],hf0H:[62,57],hf5H:[65,57]}); SO.ok=true; }catch(e){} }; whenSeen(()=>{ im.src=SO_SRC; }); }
const SO_SHAKE=8, SO_DUO=15;            // touchdowns together before they get a handshake, and before they are a duo
const soKey=p=>{ p=p&&(p.ref||p); return p?p.first+'_'+p.last+'_'+p.pos:''; };
const soS=()=>MATCH.season&&SEASON?SEASON:null;
const soData=S=>S.soul||(S.soul={b:{},m:{},p:{},was:{},td:{}});
const soG=()=>G.sb||(G.sb={b:{},h:{},m:[],t:{},tg:0});   // this game's part, kept with the game and added to the season when it ends
const soSeason=()=>soS()||(typeof SEASON!=='undefined'&&SZ.screen==='hub'?SEASON:null);
// ---- personalities ----
const SO_W={QB:[22,30,16,20,12],WR:[38,16,22,10,14],RB:[26,20,26,14,14],TE:[14,20,20,26,20],OL:[8,18,20,30,24],DL:[20,16,32,14,18],LB:[14,24,32,18,12],CB:[36,20,24,8,12],S:[18,28,24,18,12],K:[10,34,8,16,32]};
const SO_T=['show','ice','hot','bro','goof'];
function soul(p){ p=p&&(p.ref||p); if (!p) return 'ice'; const k=soKey(p), S=typeof SEASON!=='undefined'&&SEASON, o=S&&S.soul&&S.soul.p[k]; if (o) return o; const two=lfHash(k+'/two'), age=p.age||26; if (age<=23&&two<0.5) return 'kid'; if (age>=32&&two<0.5) return 'bro';
  const w=SO_W[ratingGroup(p.pos)]||SO_W[p.pos]||SO_W.K; let r=lfHash(k+'/soul')*100; for (let i=0;i<5;i++){ r-=w[i]; if (r<0) return SO_T[i]; } return 'ice'; }
// ---- bonds ----
const soPair=(a,b)=>[soKey(a),soKey(b)].sort().join('|');
function soN(k){ const S=soSeason(); return (S&&S.soul&&S.soul.b[k]&&S.soul.b[k].n||0)+(G&&G.sb&&soS()&&G.sb.b[k]||0); }
function soHs(k){ const S=soSeason(); return G&&G.sb&&soS()&&G.sb.h[k]||S&&S.soul&&S.soul.b[k]&&S.soul.b[k].h||null; }
// a step: [his pose, the other man's pose, seconds, {gap between them, hop, bump, hit: a slap, away: both turn their backs}]
const SO_HS={
  curtain:{n:'Curtain call',by:'show',s:[['hi','hi',.4,{gap:1.35,hit:1}],['d2','d2',.28],['d2','d2',.28,{away:1}],['er','er',.6,{away:1}],['bo','bo',.8,{gap:2.2}]]},
  carpet:{n:'Red carpet',by:'show',s:[['lo','lo',.34,{gap:1.7,hit:1}],['hi','hi',.4,{gap:1.35,hit:1}],['wk','er',.65],['d3','d3',.75,{away:1}]]},
  nod:{n:'The nod',by:'ice',s:[['no','no',.95],['fb','fb',.6,{gap:2.15,hit:1}],['no','no',.8]]},
  salute:{n:'At ease',by:'ice',s:[['sa','sa',.7],['fb','fb',.36,{gap:2.15,hit:1}],['lo','lo',.36,{gap:1.7,hit:1}],['sa','sa',.8]]},
  wake:{n:'Wake-up call',by:'hot',s:[['yl','yl',.55],['ch','ch',.48,{bump:1}],['yl','yl',.45],['ch','ch',.48,{bump:1}],['1','1',.6,{hop:.12}]]},
  slam:{n:'Door slam',by:'hot',s:[['sp','sp',.42],['lo','lo',.3,{gap:1.7,hit:1}],['sp','sp',.36],['fb','fb',.42,{gap:2.15,hit:1}],['yl','yl',.7,{away:1}]]},
  friends:{n:'Old friends',by:'bro',s:[['hi','hi',.38,{gap:1.35,hit:1}],['lo','lo',.38,{gap:1.7,hit:1}],['ar','ar',1.0,{gap:1.5}],['pr','pr',.75]]},
  lift:{n:'Going up',by:'bro',s:[['lo','lo',.36,{gap:1.7,hit:1}],['fb','fb',.36,{gap:2.15,hit:1}],['hi','hi',.6,{gap:1.35,hop:.75,hit:1}],['cl','cl',.65]]},
  chicken:{n:'Chicken run',by:'goof',s:[['ck','ck',.24],['ck','ck',.24,{away:1}],['ck','ck',.24],['ck','ck',.24,{away:1}],['ch','ch',.5,{bump:1}],['sh','sh',.75]]},
  miss:{n:'The miss',by:'goof',s:[['hi','lo',.5,{gap:1.4}],['lo','hi',.5,{gap:1.4}],['sh','sh',.65],['fb','fb',.45,{gap:2.15,hit:1}],['d3','d3',.6,{away:1}]]},
  steppers:{n:'Side by side',by:'show',s:[['fb','fb',.36,{gap:2.15,hit:1}],['er','er',.55,{gap:1.5,away:1}],['hi','hi',.42,{gap:1.35,hit:1}],['d3','d3',.75,{gap:1.6,away:1}]]},
  hitters:{n:'Heavy hitters',by:'hot',s:[['lo','lo',.34,{gap:1.7,hit:1}],['ch','ch',.46,{bump:1}],['fb','fb',.34,{gap:2.15,hit:1}],['ch','ch',.46,{bump:1}],['yl','yl',.7]]},
  dabs:{n:'Dap it up',by:'kid',s:[['lo','lo',.28,{gap:1.7,hit:1}],['fb','fb',.28,{gap:2.15,hit:1}],['lo','lo',.28,{gap:1.7,hit:1}],['hi','hi',.36,{gap:1.35,hit:1}],['db','db',.7]]},
  after:{n:'After you',by:'kid',s:[['bo','no',.5],['no','bo',.5],['bo','bo',.4,{gap:2.2}],['fb','fb',.4,{gap:2.15,hit:1}],['1','1',.75,{hop:.35}]]},
  check:{n:'Double check',by:'kid',s:[['ne','ne',.5],['fb','fb',.3,{gap:2.15,hit:1}],['fb','fb',.3,{gap:2.15,hit:1}],['db','db',.55],['hi','hi',.6,{gap:1.35,hop:.45,hit:1}]]} };
const soLen=q=>q.reduce((a,s)=>a+s[2],0);
// where both are in it: side 0 stands on the right and looks left
function soDuo(steps,side,t,big,gap2){ let i=0, u=t; while (i<steps.length-1&&u>=steps[i][2]) u-=steps[i++][2]; const s=steps[i], o=s[3]||{}, v=clamp(u/s[2],0,1), G_=(z,q)=>gap2&&((q[3]||{}).hit||(q[3]||{}).bump)?gap2(q)+(q[3].bump?0.84:0):(q[3]||{}).gap||1.7, pg=i?G_(i-1,steps[i-1]):1.7, gap=lerp(pg,G_(i,s),Math.min(1,u/0.13)), away=o.away?-1:1, dir=side?1:-1, jump=Math.sin(v*Math.PI);
  return {i,cell:s[side],face:dir*away,hop:o.bump?jump*0.55:o.hop?Math.abs(Math.sin(v*Math.PI*(o.hop<0.4?2:1)))*o.hop:0,ox:dir*((1.7-gap)/2+(o.bump?jump*(big?0.05:0.42):0)),hit:o.hit||o.bump}; }
// which three they choose from: one that is like him, one that is like the other, and a wild card. Nobody else on the club has it already
function soChoices(a,b){ const S=soS(), k=soPair(a,b), used=new Set([...Object.values(S&&S.soul?S.soul.b:{}).map(x=>x.h),...Object.values(soG().h)]), all=Object.keys(SO_HS).sort((x,y)=>lfHash(k+x)-lfHash(k+y)), out=[], add=f=>{ const h=all.find(x=>!out.includes(x)&&!used.has(x)&&f(SO_HS[x]))||all.find(x=>!out.includes(x)&&f(SO_HS[x])); if (h) out.push(h); };
  const pa=soul(a), pb=soul(b); add(h=>h.by===pa); add(h=>h.by===pb); add(h=>h.by!==pa&&h.by!==pb); return out; }

// ---- keeping count (called once a play, like the season's own tally) ----
const soLate=()=>G.qtr>4||G.qtr===4&&G.clock<=300;
const soBig=P=>P.ol.filter(o=>o.who).sort((a,b)=>(b.who.ovr||0)-(a.who.ovr||0))[0];   // the lineman he runs behind
const soMate=(P,c)=>P.caught&&P.qb!==c?P.qb:soBig(P);
{ const _t=seasonTally; seasonTally=function(G_,P,r){ const o=_t.apply(this,arguments); try{ if (!G_.twoPt&&!DEMO&&!TUT&&!WD) soTally(P,r); }catch(e){ console.error(e); } return o; }; }
function soTally(P,r){ const g=soG(), T=(w,k,v)=>{ if (!w) return; const s=g.t[w.id]||(g.t[w.id]={}); s[k]=(s[k]||0)+(v==null?1:v); }, qb=P.qb&&P.qb.who, car=P.carrier&&P.carrier.who, gain=r.type==='td'?100-G.los:Number.isFinite(r.spot)?Math.round(r.spot-G.los):0, S=soS();
  const drop=P.deflect&&P.deflect.kind==='drop'&&r.type==='inc'?P.deflect.r:null, tgt=(drop||P.target||(P.caught?P.carrier:null)); g.end=null;
  if (P.ball){ g.tg++; T(qb,'att'); if (tgt) T(tgt.who,'tg'); if (r.type==='int'){ T(qb,'int'); } if (drop) T(drop.who,'drop'); if (P.caught&&r.type!=='int'){ T(qb,'comp'); T(qb,'yd',gain); T(car,'rec'); T(car,'ry',gain); } }
  else if (r.type==='sack') T(qb,'sk'); else if (car){ T(car,'car'); T(car,'ru',gain); }
  g.last={k:drop?'drop':r.type,g:gain,a:tgt&&tgt.who?tgt.who.id:car?car.id:null}; if (r.type==='td'||r.type==='int'||r.type==='fumble') g.dr={k:r.type,a:r.type==='td'?car&&car.id:r.type==='int'?qb&&qb.id:car&&car.id};
  if (!S) return; const D=soData(S), base={w:S.week,y:S.year||0,o:MATCH.them.ab,po:MATCH.game&&MATCH.game.po?1:0};
  if (r.type==='td'&&P.carrier&&car){ const m=soMate(P,P.carrier), a=soKey(car); T(car,'td'); const q=car.ref||car, z=q.st||{}; if (!D.td[a]&&(q.age||30)<=23&&!(z.rectd||z.rtd)&&!g.m.some(x=>x.a===a&&x.k==='td1')) g.m.push({a,k:'td1',...base});
    if (m&&m.who&&m.who!==car){ const k=soPair(car,m.who); g.b[k]=(g.b[k]||0)+1; if (soN(k)>=SO_SHAKE&&!soHs(k)) g.pick=[car.id,m.who.id]; } }
  if (soLate()&&Math.abs(G.score-G.opp)<=8){ if (drop&&drop.who) g.m.push({a:soKey(drop.who),k:'drop',...base}); if (r.type==='int') g.m.push({a:soKey(qb),k:'pick',...base}); } }
// the game is over: what happened today becomes his story
{ const _f=seasonFinal; seasonFinal=function(){ try{ const S=soS(), g=G.sb; if (S&&g&&MATCH.game){ const D=soData(S), win=G.score>G.opp; for (const k in g.b) (D.b[k]=D.b[k]||{n:0}).n+=g.b[k]; for (const k in g.h) if (D.b[k]) D.b[k].h=g.h[k];
      const seen=new Set(); for (const m of g.m.slice().reverse()){ const id=m.a+m.k; if (seen.has(id)) continue; seen.add(id); if (m.k==='td1') D.td[m.a]=1; if (m.k==='gw'&&!win||/^(drop|pick)$/.test(m.k)&&(win||G.opp-G.score>8)) continue; (D.m[m.a]=D.m[m.a]||[]).push(m); D.m[m.a].splice(0,Math.max(0,D.m[m.a].length-5));
        if (m.k==='gw'){ const p=soFind(S,m.a); if (p&&soul(p)==='kid') D.p[m.a]='ice'; } }   // the kid who won it isn't nervous any more
      for (const m of g.used||[]){ const x=(D.m[m.a]||[]).find(q=>q.k===m.k&&q.w===m.w&&q.y===m.y); if (x) x.u=1; } for (const k of g.sad||[]) if (D.b[k]) D.b[k].sad=1; const R=S.rosters[S.me]; for (const p of [...R.list,...R.bench]) D.was[soKey(p)]=S.year||0; } }catch(e){ console.error(e); } return _f.apply(this,arguments); }; }
const soFind=(S,k,ab)=>{ const r=S.rosters[ab||S.me]; return r&&[...r.list,...r.bench].find(p=>soKey(p)===k); };
// a new year: everybody still around keeps his story
{ const _o=ofFinish; ofFinish=function(){ const D=SEASON&&SEASON.soul, r=_o.apply(this,arguments); try{ if (D&&SEASON&&!SEASON.soul){ const here=new Set(); for (const t in SEASON.rosters) for (const p of [...SEASON.rosters[t].list,...SEASON.rosters[t].bench]) here.add(soKey(p)); for (const f of ['m','p','was','td']) for (const k in D[f]) if (!here.has(k)) delete D[f][k]; for (const k in D.b) if (!k.split('|').some(x=>here.has(x))) delete D.b[k]; SEASON.soul=D; saveSeason(SEASON,SEASON.slot); } }catch(e){ console.error(e); } return r; }; }


// ----------------------- drawing -----------------------
// the big men have their own versions of the talking and shouting poses
const SO_BIG={gr4:'gr1H',hf4:'hf2H',da0:'g1',d0:'g0',d1:'g1',d2:'g2',d3:'prH',ck:'g0',er:'g3',wk:'prH',j1:'w1H',j2:'j0H',j3:'w1H',w3:'w1H',tb:'s1H',tk:'s0H',dk:'s2H',th:'s0H',no:'lsH',hs:'ylH',st:'s0H',tw:'s0H',bh:'s0H',lf:'s1H'};
const soCell=(w,k)=>lfHeavy(w)?SO_BIG[k]||(HERO_META[k+'H']?k+'H':k):k;
// a little run of poses: [pose, seconds, {away, hop}]; the last one is held
function soRun(q,t,loop){ const L=q.reduce((a,s)=>a+s[1],0); if (loop) t%=L; let i=0; while (i<q.length-1&&t>=q[i][1]) t-=q[i++][1]; const s=q[i], o=s[2]||{}; return {i,cell:s[0],dir:o.away?-1:1,hop:o.hop?Math.abs(Math.sin(Math.min(1,t/s[1])*Math.PI*(o.hop<0.25?2:1)))*o.hop:0,t,o}; }

// ----------------------- dances (the touchdown itself is in tv.js) -----------------------
// the dances everybody knows, timed off footage of the people who made them famous. One man, on his own: nobody joins in, they watch him the way they are.
// griddy: bent over, both arms swinging back and through, a heel down on every step, and he covers ground, goggles on the way out
// folks: forearms rolling, arms up, a knee up, slam. whip: the arm comes round to the wheel and he leans on it, then the nae nae, rocking
const SO_AW={away:1}, soX=(n,...q)=>Array.from({length:n},()=>q).flat(), SO_ROLL=o=>soX(3,['hf0',.1,o],['hf5',.1,o]);
const SO_SIG={show:['griddy','griddy','griddy','whip'],hot:['folks','folks','folks','dab'],goof:['whip','whip','whip','griddy'],kid:['griddy','dab','griddy','whip'],bro:['whip','folks','whip','dab'],ice:['dab']};
const soSig=p=>{ const l=SO_SIG[soul(p)]; return l[Math.floor(lfHash(soKey(p)+'/dance')*l.length)]; }, soSum=q=>q.reduce((a,s)=>a+s[1],0);
HERO_META.da1.nf=HERO_META.da1H.nf=1;
// right after the whistle: a drop or an interception, each in his own way
const SO_DROP={show:[['sh',1.3],['er',.8]],ice:[['no',3]],hot:[['yl',.45],['hs',1.0],['dj',1]],bro:[['pr',.9],['cl',1.2]],goof:[['sh',.9],['db',.5],['sh',1]],kid:[['db',1.1],['ne',1.4]]};
{ const _d=drawSpriteAt; drawSpriteAt=function(p,team,o){ try{ const r=P.result; if (SO.ok&&HR.ok&&!REDUCED&&!DEMO&&!WD&&!TUT&&team==='O'&&!p.bench&&!p.hud&&r&&P.phase==='dead'&&!P.kick&&p.who&&(P.deflect&&P.deflect.kind==='drop'&&r.type==='inc'&&P.deflect.r===p||r.type==='int'&&p===P.qb)){ const t=(performance.now()-deadReal)/1000-0.45; if (t>0&&t<2.2&&hyp(p.vx||0,p.vy||0)<1.1&&!(p.stumble>0)){ const s=soRun(SO_DROP[soul(p.who)],t); if (lfMan(p,p.who,soCell(p.who,s.cell),s.dir,s.cell!=='hs',{full:1,hop:s.hop})) return; } } }catch(e){ if (!SO.e1){ SO.e1=1; console.error(e); } } return _d.apply(this,arguments); }; }
// on the sideline: how he waits
const SO_WAIT={ show:['er','d2','wk','cl'], ice:['ls','no','ls','no'], hot:['yl','pt','dj','cl'], bro:['ta','cl','ar','ta'], goof:['ck','sh','d0','ck'], kid:['ne','ne','ls','cl'] }, SO_SEAT={ show:['st','lf'], ice:['tw','tw'], hot:['st','s0'], bro:['st','st'], goof:['lf','st'], kid:['s0','s0'] };
{ const _s=lfSidePose; lfSidePose=function(s,t){ const r=_s.apply(this,arguments), L=s.L; if (!SO.ok||REDUCED||!L||L.moving||L.water||!r||r[2]&&r[2].hop) { if (r&&s.who&&SO.ok&&lfHeavy(s.who)&&/^H/.test(SO_BIG[r[0]]||'')) r[0]=SO_BIG[r[0]]; return r; } const m=LF.rm?LF.rm[t]:0, n=lfNow(), o=L.o, w=s.who, k=soul(w), c=(n+o*4)%11; if (m&&n-(LF.rt||0)<4.4) return r; if (L.st==='sit'&&c<5) return [soCell(w,SO_SEAT[k][c<2.6?0:1]),r[1]]; if (L.st==='stand'&&c<4.4){ const q=SO_WAIT[k][Math.floor(c/1.1)%4], j=k==='goof'&&q==='ck'; return [soCell(w,q),j&&Math.floor(n*4)%2?-r[1]:r[1]]; } return r; }; }

// ----------------------- facts about his day -----------------------
const soN1=(n,a)=>n+' '+a+(n===1?'':'s');
const SO_POS={QB:'Quarterback',RB:'Running back',FB:'Fullback',WR:'Receiver',TE:'Tight end',OL:'Offensive line',DL:'Defensive line',LB:'Linebacker',CB:'Cornerback',S:'Safety',K:'Kicker',P:'Punter',LS:'Long snapper'};
// one true line about his day
function soFact(w){ const s=soG().t[w.id]||{}, q=(w.ref||w).st||{}; if (w.pos==='QB'&&s.att) return (s.comp||0)+' of '+s.att+', '+soN1(s.yd||0,'yard')+(s.int?', '+(s.int===1?'one pick':s.int+' picks'):''); if (s.rec) return soN1(s.rec,'catch').replace('catchs','catches')+', '+soN1(s.ry||0,'yard'); if (s.car) return s.car===1?'One carry, '+soN1(s.ru||0,'yard'):s.car+' carries, '+soN1(s.ru||0,'yard'); if (s.tg) return s.tg===1?'One throw his way, no catches':s.tg+' throws his way, no catches'; if (q.sack>=2) return Math.round(q.sack)+' sacks this season'; if (q.defint) return soN1(q.defint,'interception')+' this season'; return SO_POS[w.pos]||''; }
const soTeamKit=them=>{ const m=them?MATCH.them:MATCH.us; return {jersey:m.c1,helmet:m.c2}; };
// ----------------------- pick a handshake -----------------------
const SP={el:null};
function soPickTick(){ if (SP.el||!SO.ok||!LF.ok||!HR.ok||DEMO||WD||PAUSED||!G||!G.sb||!G.sb.pick||!soS()||G.final||TDC||PEN||$('season').style.display!=='none') return; if (P.phase!=='presnap'&&!(P.phase==='dead'&&bannerShown&&performance.now()-deadReal>2500)) return; const L=rostersFor(G).us.list, [a,b]=G.sb.pick.map(i=>L.find(p=>p.id===i)); if (!a||!b){ G.sb.pick=null; return; } soPick(a,b); }
function soPick(a,b){ PAUSED=true; const k=soPair(a,b), ch=soChoices(a,b), el=document.createElement('div'); el.id='soPick'; SP.el=el; let sel=null, t0=performance.now()/1000, done=0; el.innerHTML='<div class="spIn"><div class="spHd"><b>'+esc(a.last)+' and '+esc(b.last)+'</b><span>'+soN(k)+' touchdowns together. Time they had a handshake.</span></div><div class="spRow">'+ch.map(h=>'<button data-h="'+h+'"><canvas></canvas><b>'+SO_HS[h].n+'</b></button>').join('')+'</div><button class="spGo" disabled>Pick one</button></div>'; $('wrap').appendChild(el);
  for (const ev of ['pointerdown','pointerup','pointermove','touchstart','click']) el.addEventListener(ev,e=>e.stopPropagation()); const B=[...el.querySelectorAll('[data-h]')], go=el.querySelector('.spGo'), acts=B.map(()=>[{},{}]);
  B.forEach(q=>q.addEventListener('click',()=>{ sel=q.dataset.h; t0=performance.now()/1000; B.forEach(z=>z.classList.toggle('on',z===q)); go.disabled=false; go.textContent='That\'s theirs'; try{ SFX.slap(); }catch(e){} }));
  go.addEventListener('click',()=>{ if (!sel||done) return; done=1; const g=soG(); g.h[k]=sel; g.pick=null; try{ SFX.cheer(0.8); }catch(e){} el.classList.add('out'); setTimeout(()=>{ el.remove(); SP.el=null; PAUSED=false; window.AOP_T=performance.now(); try{ liveSave(); }catch(e){} },260); });
  let last=0; const tick=now=>{ if (SP.el!==el||done) return; requestAnimationFrame(tick); const t=now/1000; if (t-last<0.03) return; last=t; B.forEach((q,i)=>{ const cv=q.firstChild, d=Math.min(2,devicePixelRatio||1), w=Math.round(cv.clientWidth*d), h=Math.round(cv.clientHeight*d); if (!w||!h) return; if (cv.width!==w||cv.height!==h){ cv.width=w; cv.height=h; } const g=cv.getContext('2d'), s=SO_HS[ch[i]].s, L=soLen(s)+0.7, u=REDUCED?s[0][2]*0.5:(t-t0+(sel?0:i*0.5))%L; g.clearRect(0,0,w,h); const f=Math.max(1,Math.floor(Math.min(h/128,w/165))); [a,b].forEach((p,j)=>{ const r=soDuo(s,j,Math.min(u,L-0.71),lfHeavy(a)||lfHeavy(b),q=>tvGap(a,q[0],b,q[1])), z=lfWho(p), un=112/2.5*f; pcMan(g,z,lfKit(p),soCell(p,r.cell),w/2+(j?-1:1)*0.85*un+r.ox*un,h-6*f,f,r.face,{act:acts[i][j],hop:r.hop*112/2.5,now:!acts[i][j].last}); }); }); }; requestAnimationFrame(tick); }

// ----------------------- his story, on the player card -----------------------
{ const _g=grLine; grLine=function(S,p){ let h=_g.apply(this,arguments); try{ const D=S.soul, r=S.rosters[S.me], mine=r&&[...r.list,...r.bench].includes(p); if (!mine||!/^(QB|RB|WR|TE|OL)$/.test(p.pos)) return h; const L=[], k=soKey(p); if (D){ const bs=Object.keys(D.b).filter(q=>q.split('|').includes(k)).map(q=>({q,...D.b[q],o:soFind(S,q.split('|').find(x=>x!==k))})).filter(x=>x.o).sort((x,y)=>y.n-x.n).slice(0,p.pos==='QB'?3:2);
      for (const b of bs) L.push('<b>'+soN1(b.n,'touchdown')+' with '+esc(b.o.short)+'</b><span>'+(b.h&&SO_HS[b.h]?'Their handshake: '+SO_HS[b.h].n:b.n<SO_SHAKE?'Handshake at '+SO_SHAKE:'A handshake is next')+'</span>');
      const T={td1:'First touchdown',gw:'Scored the winner',drop:'Dropped one late in a loss',pick:'Threw a late pick in a loss'}; for (const m of (D.m[k]||[]).slice(-3).reverse()) L.push('<b>'+T[m.k]+'</b><span>'+((S.year||0)!==m.y&&m.y?m.y+', ':'')+(m.po?'Playoffs':'Week '+(m.w+1))+' against the '+esc((teamBy(m.o)||{}).name||m.o)+'</span>'); }
    if (!L.length&&p.pos!=='OL') L.push('<b>No story yet</b><span>Score '+SO_SHAKE+' touchdowns with the same teammate and they get their own handshake</span>'); if (L.length) h+='<div class="soSt">'+L.map(x=>'<div>'+x+'</div>').join('')+'</div>'; }catch(e){ console.error(e); } return h; }; }
// ----------------------- and in the feed, in his own voice -----------------------
const SO_FEED={ show:['The camera found me again. Weird how that keeps happening.','Somebody ask {T} fans if they got my good side.','Practiced my celebration longer than my routes this week. Worth it.'], ice:['Good practice.','We play Sunday.','No comment. This is the comment.'], hot:['I read everything you people post. EVERYTHING.','Took a nap angry. Woke up angrier. Great nap.','Saw their film. I have notes. None of them are polite.'], bro:['Bought the offensive line breakfast. I no longer have money.','If a rookie texts you at midnight, answer. Somebody answered me once.','Proud of these guys. Do not screenshot this.'], goof:['Put my cleats on the wrong feet and had my best practice ever. Thinking about it.','Coach says I can\'t bring the kazoo on the plane. Appealing.','I have been locked in the equipment room for an hour. It\'s nice in here.'], kid:['Mom, if you see this, I made the travel squad.','They gave me a locker with my name on it!! Spelled right and everything.','Called the quarterback "sir" by accident. He seemed to like it.'] };
{ const _a=fdAmbient; fdAmbient=function(S,ctx){ const r=_a.apply(this,arguments); try{ const {post,R}=ctx; for (let i=0;i<(R.chance(0.55)?2:1);i++){ const t=i?R.pick(TEAMS).ab:S.me, p=R.pick(S.rosters[t].list); if (p) post('pl:'+p.id,fx_(R.pick(SO_FEED[soul(p)]),{T:fN(t)}),{tm:[t]}); } }catch(e){ console.error(e); } return r; }; }
setInterval(()=>{ try{ if (!TV.on) soPickTick(); }catch(e){} },250);
