// ======================= SOUL: who they are =======================
// Six personalities, bonds between teammates, moments the game remembers, and close-ups between plays.
// Nothing here changes how anyone plays. A man's personality comes from his name, so he keeps it for life, except that kids grow up.
const SO_SRC='/*SOSRC*/';
Object.assign(HERO_META,/*SOMETA*/);
const SO={ok:false};
{ const im=new Image(); im.onload=()=>{ try{ const c=document.createElement('canvas'); c.width=im.width; c.height=im.height; const g=c.getContext('2d',{willReadFrequently:true}); g.drawImage(im,0,0); SO.w=im.width; SO.h=im.height/2; SO.px=g.getImageData(0,0,im.width,im.height).data; Object.assign(JR_FIX,{da1:[61,48],da1H:[61,56],gr3:[58,57],hf3:[61,76],hf3H:[60,74],wh1:[60,73],wh1H:[60,71],nn1:[63,70],hf0:[65,57],hf5:[64,57],hf0H:[62,57],hf5H:[65,57]}); SO.ok=true; }catch(e){} }; im.src=SO_SRC; }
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
function soDuo(steps,side,t,big){ let i=0, u=t; while (i<steps.length-1&&u>=steps[i][2]) u-=steps[i++][2]; const s=steps[i], o=s[3]||{}, v=clamp(u/s[2],0,1), pg=i?((steps[i-1][3]||{}).gap||1.7):1.7, gap=lerp(pg,o.gap||1.7,Math.min(1,u/0.13)), away=o.away?-1:1, dir=side?1:-1, jump=Math.sin(v*Math.PI);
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
const SO_BIG={gr4:'gr3H',hf4:'hf2H',da0:'g1',d0:'g0',d1:'g1',d2:'g2',d3:'prH',ck:'g0',er:'g3',wk:'prH',no:'lsH',hs:'ylH',st:'s0H',tw:'s0H',bh:'s0H',lf:'s1H'};
const soCell=(w,k)=>lfHeavy(w)?SO_BIG[k]||(HERO_META[k+'H']?k+'H':k):k;
// a little run of poses: [pose, seconds, {away, hop}]; the last one is held
function soRun(q,t,loop){ const L=q.reduce((a,s)=>a+s[1],0); if (loop) t%=L; let i=0; while (i<q.length-1&&t>=q[i][1]) t-=q[i++][1]; const s=q[i], o=s[2]||{}; return {i,cell:s[0],dir:o.away?-1:1,hop:o.hop?Math.abs(Math.sin(Math.min(1,t/s[1])*Math.PI*(o.hop<0.25?2:1)))*o.hop:0,t,o}; }

// ----------------------- touchdowns: a scene between two people -----------------------
const SO_SOLO={ show:[[['er',.65],['er',.5,{away:1}],['d2',.35],['d3',.5]],[['kn',.75],['er',.7],['wk',.6]]], ice:[[['no',1.9]],[['ls',1.9]]], hot:[[['sp',.4],['yl',.9],['pt',.6]],[['1',.4,{hop:.3}],['yl',.7],['yl',.6,{away:1}]]], bro:[[['pr',.8],['ar',1.1]],[['cl',.5],['pr',.7],['ar',.8]]], goof:[[['ck',.24],['ck',.24,{away:1}],['ck',.24],['ck',.24,{away:1}],['sh',.8]],[['d0',.33],['d1',.33],['db',.45],['sh',.7]]], kid:[[['db',.9],['ne',.35],['1',.65,{hop:.35}]],[['pr',.6],['db',.6],['1',.7,{hop:.35}]]] };
const SO_ACT={ show:[['d2',.32],['d2',.32,{away:1}],['er',.6],['wk',.7]], ice:[['no',.8],['fb',1.1]], hot:[['yl',.7],['ch',.45,{hop:.5}],['yl',.8]], bro:[['hi',.5],['ar',1.4]], goof:[['ck',.24],['ck',.24,{away:1}],['ck',.24],['lo',.5],['sh',.7]], kid:[['ne',.4],['hi',.5],['1',1,{hop:.3}]] };
const SO_REACT={ show:[['cl',.5],['d2',.32],['d2',.32,{away:1}],['er',.8]], ice:[['ls',1.1],['no',.9]], hot:[['yl',.7],['ch',.45,{hop:.5}],['1',.8,{hop:.2}]], bro:[['cl',.5],['ar',1.4]], goof:[['lo',.6],['db',.5],['d3',.8]], kid:[['bo',.6],['cl',.5],['1',.9,{hop:.3}]] };
// the dances everybody knows, timed off footage of the people who made them famous. One man, on his own: nobody joins in, they watch him the way they are.
// griddy: bent over, both arms swinging back and through, a heel down on every step, and he covers ground (SO_GO yards a second), goggles on the way out
// folks: forearms rolling, arms up, a knee up, slam. whip: the arm comes round to the wheel and he leans on it, then the nae nae, rocking
const SO_AW={away:1}, SO_GO=1.8, soX=(n,...q)=>Array.from({length:n},()=>q).flat(), SO_ROLL=o=>soX(3,['hf0',.1,o],['hf5',.1,o]), SO_DANCE={
  griddy:[...soX(4,['gr0',.16],['gr1',.1],['gr2',.16],['gr1',.1]),...soX(4,['gr3',.18],['gr4',.14,{hop:.05}]),['gr0',.16],['gr1',.1],['gr2',.16],['gr1',.1]],
  dab:[['da0',.3],['da1',.8],['da0',.22,SO_AW],['da1',.95,SO_AW]],
  folks:[...SO_ROLL(),['hf1',.16],['hf4',.26],['hf1',.14],['hf2',.38],['hf3',.5],...SO_ROLL(),['hf1',.16,SO_AW],['hf4',.26,SO_AW],['hf1',.14,SO_AW],['hf2',.38,SO_AW],['hf3',.65,SO_AW]],
  whip:[['wh0',.28],['wh1',.32],['wh1',.3,{rot:-.13}],['wh1',.3,{rot:.07}],['wh0',.28,SO_AW],['wh1',.32,SO_AW],['wh1',.3,{away:1,rot:-.13}],['wh1',.3,{away:1,rot:.07}],...soX(5,['nn0',.25],['nn1',.25])] };
const SO_SIG={show:['griddy','griddy','griddy','whip'],hot:['folks','folks','folks','dab'],goof:['whip','whip','whip','griddy'],kid:['griddy','dab','griddy','whip'],bro:['whip','folks','whip','dab'],ice:['dab']};
// how he signs it off, and how a teammate watches it
const SO_END={show:[['er',.7]],hot:[['yl',.7]],goof:[['sh',.8]],kid:[['1',.7,{hop:.3}]],bro:[['pr',.7]],ice:[['no',.8]]}, SO_WATCH={show:[['cl',.8],['er',.8]],hot:[['yl',.8],['pt',.7]],goof:[['d0',.3],['d1',.3],['cl',.7]],kid:[['1',.7,{hop:.25}],['db',.8]],bro:[['cl',9]],ice:[['no',9]]};
const soSig=p=>{ const l=SO_SIG[soul(p)]; return l[Math.floor(lfHash(soKey(p)+'/dance')*l.length)]; }, soSum=q=>q.reduce((a,s)=>a+s[1],0);
HERO_META.da1.nf=HERO_META.da1H.nf=1;
const soStep=(w,r,f)=>{ const d=(f||1)*r.dir; return [soCell(w,r.cell),d,{hop:r.hop,rot:r.o.rot&&!REDUCED?d*r.o.rot*Math.sin(Math.min(1,r.t/0.24)*Math.PI*0.5):0}]; };
{ const _t=tdStart; tdStart=function(r){ _t.apply(this,arguments); try{ const K=TDC; if (!K||K.P!==P||!K.lf||K.so||!SO.ok||!K.c.who) return; const c=K.c, o=soMate(P,c); if (!o||!o.who||o===c) return; { const x=clamp(K.ex,13,CFG.fieldW-9); if (x!==K.ex){ K.ex=x; K.Tr=clamp(hyp(K.ex-K.x0,K.ey-K.y0)/7.5,K.Tr,1.5); } /* in from the sideline, so the camera can reach them */ } const S=soS(), k=soPair(c.who,o.who), hs=S&&soHs(k), g=soG(), W_=CFG.fieldW;
  // somebody he had a handshake with is gone: he starts it, and nobody is there
  let sad=null; if (S&&S.soul&&!hs) for (const q in S.soul.b){ const b=S.soul.b[q], me=soKey(c.who), two=q.split('|'); if (!b.h||b.sad||!two.includes(me)||(g.sad||[]).includes(q)) continue; const gone=two.find(x=>x!==me); if (!soFind(S,gone)){ sad=[q,b.h]; break; } }
  if (sad) (g.sad=g.sad||[]).push(sad[0]);
  let q=K.m.find(x=>x.p===o); if (!q){ q={p:o,i:9,at:null,o:Math.random()*9,j:0}; K.m.unshift(q); if (K.m.length>(K.big?8:5)) K.m.pop(); }
  // the passer is often half a field away: he comes in from the edge of the shot
  const half=0.5*W/sMid(), edge=K.ey-half-1; if (o.y<edge){ o.y=edge; o.x=lerp(o.x,K.ex,0.6); }
  const pa=soul(c.who), pb=soul(o.who), first=!g.tds; g.tds=(g.tds||0)+1; const steps=hs&&SO_HS[hs]?SO_HS[hs].s:null, his=g.dn||(g.dn={}), id=c.who.id, dn=!sad&&Math.random()<(pa==='ice'?0.15:steps?0.35:his[id]?0.6:1)?soSig(c.who):null; if (dn) his[id]=1;
  const solo=dn?[...SO_DANCE[dn],...SO_END[pa]]:sad?[...SO_HS[sad[1]].s.slice(0,2).map(s=>[s[0],s[2]+0.35]),['no',.7],['dj',.9]]:SO_SOLO[pa][Math.floor(Math.random()*SO_SOLO[pa].length)];
  K.so={o,q,pa,pb,steps,solo,sad,dn,len:steps?soLen(steps):2,tp:null,z:0,hit:-1,face:1,grp:K.big||!dn&&!steps&&!sad&&(first||Math.random()<0.4)}; K.T=9; K.lf.at=1e9; if (!K.so.grp) K.lf.fin='loose';
  // the griddy goes somewhere: across the end zone from where he came in, or back out of it if he was already deep
  if (dn==='griddy'){ const d=K.y0<104.6?1:-1, y=clamp(K.y0+d*0.5,100.4,108.6), T=soSum(SO_DANCE.griddy), e=clamp(y+d*SO_GO*T,101.6,107.5); K.ey=y; K.Tr=clamp(hyp(K.ex-K.x0,y-K.y0)/7.5,0.25,1.5); K.so.go={a:y,b:e,T}; K.so.face=d; } K.so.cy=K.ey;
  K.lf.row=[c,...K.m.map(x=>x.p)].slice(0,K.big?7:6); q.kind=null; q.tx=K.ex; q.ty=K.ey-1.7; q.go=0.1; if (dn){ q.tx=clamp(K.ex-1.3,1,W_-1); q.ty=clamp(K.so.go?Math.min(K.so.go.a,K.so.go.b)-1.6:K.ey-3.1,98.6,109); K.so.wait=1; }   /* room to dance */
  K.m.filter(x=>x!==q).forEach((x,i)=>{ x.kind=null; x.tx=clamp(K.ex+(dn?2.6:1.5)+0.5*(i%2),1,W_-1); x.ty=clamp(K.ey+[2.1,-3.7,3.6,-5.2,4.9,-6.6,6.1][i%7],99,109.4); x.go=0.35+i*0.16; });
  if (g.b&&k in g.b&&K.big&&K.lead>0&&S) g.m.push({a:soKey(c.who),k:'gw',w:S.week,y:S.year||0,o:MATCH.them.ab,po:MATCH.game&&MATCH.game.po?1:0}); }catch(e){ console.error(e); } }; }
{ const _t=tdTick; tdTick=function(dt){ const K=TDC; _t.apply(this,arguments); const S=K&&K.so; if (!S||TDC!==K||K.P!==P) return; const t=K.t, o=S.o;
  if (S.go&&t>K.Tr){ const u=clamp((t-K.Tr)/S.go.T,0,1); K.ey=lerp(S.go.a,S.go.b,u); K.c.y=K.ey; }
  if (S.wait&&t>K.Tr+soSum(SO_DANCE[S.dn])+0.15){ S.wait=0; S.q.tx=K.ex; S.q.ty=K.ey-1.7; S.q.at=null; S.q.go=0; }
  S.cy+=((S.go&&S.tp==null&&S.wait?lerp((S.go.a+S.go.b)/2,K.ey,0.35):S.wait?K.ey:K.ey-0.85)-S.cy)*Math.min(1,dt*3.5);
  if (S.tp==null){ const L=S.solo.reduce((a,s)=>a+s[1],0), d=hyp(S.q.tx-o.x,S.q.ty-o.y); if (d>2) o.y+=Math.min(4.5*dt,d-2)*(S.q.ty>o.y?1:-1); const min=K.Tr+(S.steps?S.dn?L:Math.min(1.1,L):S.dn?L:Math.min(1.9,L)); if (t>min&&!S.wait&&(d<0.25||t>Math.max(4.2,min+1.6))){ S.tp=t; o.x=S.q.tx; o.y=S.q.ty; if (S.sad) S.tp=t-S.len; } }
  if (S.tp!=null){ const u=t-S.tp; if (S.steps&&u<S.len){ const s=soDuo(S.steps,0,u); if (s.i!==S.hit){ S.hit=s.i; if (s.hit) setTimeout(()=>{ if (TDC===K){ try{ SFX.slap(); }catch(e){} P.shake=Math.max(P.shake||0,0.035); } },110); } } if (u>=S.len&&!S.done){ S.done=1; if (S.grp) K.lf.at=t; K.T=S.grp?t+3.1:t+0.7; } }
  { const quiet=S.dn&&t>K.Tr+0.3&&!S.done||S.tp!=null&&t>S.tp-0.05&&t-S.tp<S.len; if (quiet!==!!S.q0){ S.q0=quiet; const b=$('banner'); b.style.transition='opacity .25s'; b.style.opacity=quiet?0:1; } }
  const on=S.tp!=null&&t-S.tp<S.len?(S.steps?1:0.8):t>K.Tr&&S.tp==null?(S.go&&S.wait?0.7:S.dn?0.85:0.5):0; S.z+=(on-S.z)*Math.min(1,dt*(on>S.z?4.5:3)); }; }
{ const _l=lfTd; lfTd=function(p,team){ const K=TDC, S=K&&K.so; if (!S||K.P!==P||P.phase!=='dead'||team==='D'||p.hud||!p.who) return _l.apply(this,arguments); const c=K.c, me=p===c, t=K.t;
  if (!me&&p!==S.o) return _l.apply(this,arguments); if (me&&t<K.Tr) return null; const w=p.who, ex=r=>[soCell(w,r.cell),r.face,{hop:r.hop,ox:r.ox}];
  if (S.tp!=null&&t-S.tp<S.len){ const u=t-S.tp; if (S.steps) return ex(soDuo(S.steps,me?0:1,u,lfHeavy(c.who)||lfHeavy(S.o.who))); const r=soRun((me?SO_ACT:SO_REACT)[me?S.pa:S.pb],u), dir=me?-1:1; return [soCell(w,r.cell),dir*r.dir,{hop:r.hop,ox:r.cell==='fb'||r.cell==='ar'?-dir*0.12:r.cell==='ch'?dir*0.3:0}]; }
  if (S.tp==null){ if (me){ const r=soRun(S.solo,t-K.Tr); return soStep(w,r,S.sad?-1:S.face); } if (hyp(S.q.tx-p.x,S.q.ty-p.y)>0.6) return hyp(p.vx||0,p.vy||0)>1?null:_l.apply(this,arguments); if (S.wait){ const r=soRun(SO_WATCH[S.pb],t,true); return [soCell(w,r.cell),K.c.y>=p.y?1:-1,{hop:r.hop}]; } return [soCell(w,S.pb==='ice'?'ls':'cl'),1,{}]; }
  if (S.sad&&me) return ['dj',-1,{}]; return _l.apply(this,arguments); }; }
// the camera leans in on the two of them
{ const _m=muZoom; muZoom=function(){ const A=cx.getTransform(); _m.apply(this,arguments); const K=TDC, S=K&&K.P===P&&K.so; if (!S||S.z<0.01||REDUCED) return; const B=cx.getTransform(), q=proj(S.cy,K.ex,1.1), z=1+1.25*S.z*S.z*(3-2*S.z);
  // the touchdown camera has already moved the picture (A to B): aim from where he is on the screen now, wherever on the field he scored
  const aim=(a0,e0,a,e,v,L,f)=>clamp((lerp(a*v+e,a0*L*f+e0,S.z)-e)/a-v*z,(a0*L+e0-e)/a-L*z,(e0-e)/a); cx.translate(aim(A.a,A.e,B.a,B.e,q.X,W,0.5),aim(A.d,A.f,B.d,B.f,q.Y,H,0.6)); cx.scale(z,z); }; }
// right after the whistle: a drop or an interception, each in his own way
const SO_DROP={show:[['sh',1.3],['er',.8]],ice:[['no',3]],hot:[['yl',.45],['hs',1.0],['dj',1]],bro:[['pr',.9],['cl',1.2]],goof:[['sh',.9],['db',.5],['sh',1]],kid:[['db',1.1],['ne',1.4]]};
{ const _d=drawSpriteAt; drawSpriteAt=function(p,team,o){ try{ const r=P.result; if (SO.ok&&HR.ok&&!REDUCED&&!DEMO&&!WD&&!TUT&&team==='O'&&!p.bench&&!p.hud&&r&&P.phase==='dead'&&!P.kick&&p.who&&(P.deflect&&P.deflect.kind==='drop'&&r.type==='inc'&&P.deflect.r===p||r.type==='int'&&p===P.qb)){ const t=(performance.now()-deadReal)/1000-0.45; if (t>0&&t<2.2&&hyp(p.vx||0,p.vy||0)<1.1&&!(p.stumble>0)){ const s=soRun(SO_DROP[soul(p.who)],t); if (lfMan(p,p.who,soCell(p.who,s.cell),s.dir,s.cell!=='hs',{full:1,hop:s.hop})) return; } } }catch(e){ if (!SO.e1){ SO.e1=1; console.error(e); } } return _d.apply(this,arguments); }; }
// on the sideline: how he waits
const SO_WAIT={ show:['er','d2','wk','cl'], ice:['ls','no','ls','no'], hot:['yl','pt','dj','cl'], bro:['ta','cl','ar','ta'], goof:['ck','sh','d0','ck'], kid:['ne','ne','ls','cl'] }, SO_SEAT={ show:['st','lf'], ice:['tw','tw'], hot:['st','s0'], bro:['st','st'], goof:['lf','st'], kid:['s0','s0'] };
{ const _s=lfSidePose; lfSidePose=function(s,t){ const r=_s.apply(this,arguments), L=s.L; if (!SO.ok||REDUCED||!L||L.moving||L.water||!r||r[2]&&r[2].hop) { if (r&&s.who&&SO.ok&&lfHeavy(s.who)&&/^H/.test(SO_BIG[r[0]]||'')) r[0]=SO_BIG[r[0]]; return r; } const m=LF.rm?LF.rm[t]:0, n=lfNow(), o=L.o, w=s.who, k=soul(w), c=(n+o*4)%11; if (m&&n-(LF.rt||0)<4.4) return r; if (L.st==='sit'&&c<5) return [soCell(w,SO_SEAT[k][c<2.6?0:1]),r[1]]; if (L.st==='stand'&&c<4.4){ const q=SO_WAIT[k][Math.floor(c/1.1)%4], j=k==='goof'&&q==='ck'; return [soCell(w,q),j&&Math.floor(n*4)%2?-r[1]:r[1]]; } return r; }; }

// ----------------------- close-ups between plays -----------------------
// While you're in the huddle taking your time, the lower half of the screen cuts to the people: a quarterback in his receiver's ear, a coach on third down, a man sitting alone.
// On the other team's drive it fills the screen for a moment instead, and the game waits. A tap ends it. Who says what to whom depends on what just happened and on who they are.
const SC={el:null,cv:null,cap:null,on:false,full:false,shot:null,t0:0,idle:0,seen:[],gap:0,ex:[]};
{ const el=document.createElement('div'); el.id='soCam'; el.setAttribute('aria-hidden','true'); el.innerHTML='<canvas></canvas><div class="soCap"><b></b><span></span></div>'; const c=$('calls'); c.parentNode.insertBefore(el,c.nextSibling); SC.el=el; SC.cv=el.firstChild; SC.cap=el.lastChild; for (const ev of ['pointerdown','touchstart','pointermove','click']) el.addEventListener(ev,e=>{ if (SC.full) e.stopPropagation(); }); el.addEventListener('pointerup',e=>{ if (!SC.full) return; e.stopPropagation(); if (performance.now()/1000-SC.t0>0.3) soCut(); }); }
const SO_SAY={ // the one talking
  show:{bad:[['sh',.9],['ta',1],['er',.8],['ta',1]],good:[['hi',.6],['d2',.35],['d2',.35,{away:1}],['wk',.9]],calm:[['ta',1.3],['wk',.9],['ta',1]],tense:[['ta',1.2],['er',.9]]},
  ice:{bad:[['no',1.6],['ta',1],['no',2]],good:[['fb',1],['no',2]],calm:[['ta',1.1],['ls',1.8]],tense:[['ls',1.5],['ta',1.1]]},
  hot:{bad:[['pt',.9],['yl',.7],['pt',.7],['ta',.8]],good:[['yl',.8],['hi',.6],['yl',.7]],calm:[['ta',.9],['pt',.8]],tense:[['yl',.7],['pt',.9],['ta',.8]]},
  bro:{bad:[['ar',1.7],['ta',1.1],['ar',1.2]],good:[['hi',.6],['ar',1.7]],calm:[['ta',1.3],['ar',1.3]],tense:[['ar',1.4],['ta',1.2]]},
  goof:{bad:[['sh',1],['ta',.7],['ck',.24],['ck',.24,{away:1}],['ck',.24],['sh',1]],good:[['ck',.24],['ck',.24,{away:1}],['ck',.24],['hi',.7],['sh',.8]],calm:[['ta',.9],['sh',.9],['ck',.3],['ck',.3,{away:1}]],tense:[['sh',1],['ta',1]]},
  kid:{bad:[['ne',1],['ta',.8],['bo',.8]],good:[['1',1,{hop:9}],['hi',.7]],calm:[['ta',1],['ne',.9]],tense:[['ne',1.3],['ta',.8]]} };
const SO_HEAR={ // the one listening
  show:{bad:[['ls',.9],['sh',1.2],['ls',1]],good:[['er',.9],['d2',.32],['d2',.32,{away:1}],['wk',.8]],calm:[['ls',1.5],['wk',.8]],tense:[['ls',2]]},
  ice:{bad:[['no',2.6],['ls',2]],good:[['no',1.1],['fb',1],['no',1]],calm:[['ls',2.4],['no',1.4]],tense:[['no',3]]},
  hot:{bad:[['ls',.9],['yl',.7],['pt',.8],['dj',1]],good:[['yl',.9],['1',.8,{hop:9}]],calm:[['dj',2],['ta',.8]],tense:[['dj',1],['yl',.8]]},
  bro:{bad:[['pr',1],['ls',1.4],['cl',.8]],good:[['cl',.8],['hi',.7],['ar',1]],calm:[['ls',1.6],['ar',1]],tense:[['ls',1.2],['cl',.8]]},
  goof:{bad:[['ls',.8],['sh',1.1],['db',.8]],good:soX(6,['nn0',.27],['nn1',.27]),calm:[['ls',1],['ck',.26],['ck',.26,{away:1}],['ls',1]],tense:[['ls',1],['sh',1]]},
  kid:{bad:[['ne',1.5],['bo',.7],['ne',1.3]],good:[['db',.8],['1',.9,{hop:9}]],calm:[['ls',1.4],['ne',1]],tense:[['ne',3]]} };
const SO_ALONE={ show:[['er',1],['d3',.8],['wk',1],['d2',.4],['d2',.4,{away:1}]], ice:[['ls',2.6],['no',2.4]], hot:[['yl',.9],['pt',.8],['yl',.8,{away:1}],['dj',1]], bro:[['cl',1.2],['ta',1.2],['pr',1]], goof:[['ck',.26],['ck',.26,{away:1}],['ck',.26],['ck',.26,{away:1}],['sh',1],['d3',.8]], kid:[['ne',1.7],['pr',.9],['ne',1.4]] };
const SO_SAD={ show:[['st',1.3],['s1',1.6]], ice:[['tw',4]], hot:[['bh',1.8],['st',1.1],['bh',1.4]], bro:[['tw',1.8],['s0',1.4]], goof:[['bh',1.6],['s0',1.4]], kid:[['bh',4]] };
const soN1=(n,a)=>n+' '+a+(n===1?'':'s');
const SO_POS={QB:'Quarterback',RB:'Running back',FB:'Fullback',WR:'Receiver',TE:'Tight end',OL:'Offensive line',DL:'Defensive line',LB:'Linebacker',CB:'Cornerback',S:'Safety',K:'Kicker',P:'Punter',LS:'Long snapper'};
// one true line about his day
function soFact(w){ const s=soG().t[w.id]||{}, q=(w.ref||w).st||{}; if (w.pos==='QB'&&s.att) return (s.comp||0)+' of '+s.att+', '+soN1(s.yd||0,'yard')+(s.int?', '+(s.int===1?'one pick':s.int+' picks'):''); if (s.rec) return soN1(s.rec,'catch').replace('catchs','catches')+', '+soN1(s.ry||0,'yard'); if (s.car) return s.car===1?'One carry, '+soN1(s.ru||0,'yard'):s.car+' carries, '+soN1(s.ru||0,'yard'); if (s.tg) return s.tg===1?'One throw his way, no catches':s.tg+' throws his way, no catches'; if (q.sack>=2) return Math.round(q.sack)+' sacks this season'; if (q.defint) return soN1(q.defint,'interception')+' this season'; return SO_POS[w.pos]||''; }
const soAct=(w,x,face,q,o)=>({w,x,face,q,...o}), soCoach=(x,face,q,them)=>({st:1,x,face,q,them});
const soFact2=(a,b)=>{ const f=soFact(a); return f===SO_POS[a.pos]?f+' and '+(SO_POS[b.pos]||'teammate').toLowerCase():f; };
function soShot(){ const R=rostersFor(G), U=R.us, all=U.list, by=U.by, g=soG(), L=P.result&&P.result.type==='pen'?{}:g.last||{}, id=i=>all.find(p=>p.id===i), qb=by.QB, S=soS(), out=[], add=(k,wt,cast,b,s,o)=>{ if (cast.some(c=>!c.st&&!c.w)) return; out.push({k,wt:SC.seen.includes(k)?wt*(/^(drop|sack|mem|ex)/.test(k)?0.5:0.12):wt,cast,b,s,T:4.6,...o}); }, talk=(a,b,m)=>[soAct(a,0.36,1,SO_SAY[soul(a)][m]),soAct(b,0.65,-1,SO_HEAR[soul(b)][m])], seat=(a,b,m)=>{ const Q={ta:'st',ls:'s1',no:'tw',sh:'st',pt:'st',yl:'st',dj:'s0',ne:'s0',cl:'s0',pr:'s0',er:'lf',wk:'lf',hi:'lf',fb:'s1',ar:'st',ck:'lf',d2:'lf',d0:'lf',d1:'lf',d3:'lf',bo:'bh',db:'bh','1':'lf'}, f=q=>q.map(z=>[Q[z[0]]||'s0',Math.max(.7,z[1])]); return [soAct(a,0.36,1,f(SO_SAY[soul(a)][m]),{sit:1}),soAct(b,0.65,-1,f(SO_HEAR[soul(b)][m]),{sit:1})]; };
  const late=G.qtr>=4&&Math.abs(G.score-G.opp)<=8, a=L.a&&id(L.a), nm=(x,y)=>x.last+' and '+y.last, wr=['WR1','WR2','WR3','TE1'].map(j=>by[j]).filter(Boolean);
  // something the game remembers: each one comes back once
  if (S&&S.soul&&!g.recall){ const used=g.used||[]; for (const p of [qb,by.RB,...wr]) for (const m of S.soul.m[soKey(p)]||[]){ if (m.u||used.some(q=>q.a===m.a&&q.k===m.k&&q.w===m.w&&q.y===m.y)) continue; const again=m.o===MATCH.them.ab, wk=m.po?'the playoffs':'Week '+(m.w+1), yr=(S.year||0)!==m.y?' last year':'', team=(teamBy(m.o)||{}).name||''; let t=null, md='tense'; if (m.k==='drop'&&late) t=again?'Dropped one late against this team in '+wk+yr:'Dropped one late in '+wk+yr+' and they lost'; else if (m.k==='pick'&&late) t='Threw a late pick in '+wk+yr+' and they lost'; else if (m.k==='gw'&&(late||again)) t='Scored the winner '+(again?'against this team':'against the '+team)+' in '+wk+yr; else if (m.k==='td1'&&again) t='His first touchdown came against this team, '+wk+yr; if (!t) continue; if (m.k==='gw'||m.k==='td1') md='calm'; add('mem'+m.k,60,[soAct(p,0.5,1,md==='calm'?SO_ALONE[soul(p)]:[['ls',1.6],['dj',1.8],['no',1.4]])],p.first+' '+p.last,t,{T:5.4,go:()=>{ (g.used=g.used||[]).push({a:m.a,k:m.k,w:m.w,y:m.y}); g.recall=1; }}); }
    if (S.soul.was) for (const p of R.them.list){ const y=S.soul.was[soKey(p)]; if (y==null||g.ex) continue; add('ex',40,[soAct(p,0.5,1,[['no',1.6],['ls',2],['no',2]])],p.first+' '+p.last,'He used to be on your team',{T:5,go:()=>{ g.ex=1; }}); } }
  if (WD){ // their ball: your offense is on the bench
    const r=P.result||{}, gain=(r.spot||0)-P.los; if (g.dr&&!g.dr.seen){ const d=g.dr, w=id(d.a); if (d.k==='td'&&w&&w!==qb) add('bTd',30,seat(w,qb,'good'),nm(w,qb),(()=>{ const n=soN(soPair(w,qb)); return n>1?n+' touchdowns together':soFact2(w,qb); })(),{go:()=>{ d.seen=1; }}); if (d.k!=='td'&&w){ const pal=[by.RB,...wr,by.C,by.LT].filter(q=>q&&q!==w&&soul(q)==='bro')[0]; add('bInt',34,pal?[soAct(w,0.36,1,SO_SAD[soul(w)],{sit:1}),soAct(pal,0.65,-1,[['st',1.6],['s0',1.2]],{sit:1})]:[soAct(w,0.5,1,SO_SAD[soul(w)],{sit:1})],w.first+' '+w.last,d.k==='int'?soFact(w):'Lost the ball on the last drive',{go:()=>{ d.seen=1; }}); } }
    { const now=out.filter(x=>/^(bTd|bInt|ex|mem)/.test(x.k)); if (now.length) return soTake(now); }
    const t=wr[Math.floor(Math.random()*wr.length)]; if (t) add('bTalk',9,seat(qb,t,g.dr&&g.dr.k!=='td'?'tense':'calm'),nm(qb,t),soFact2(t,qb)); add('bCoach',5,[soCoach(0.36,1,[['c2',.9],['c1',1.4],['c0',1.4]]),soAct(qb,0.66,-1,SO_HEAR[soul(qb)].calm)],qb.first+' '+qb.last,soFact(qb));
    const df=['DE1','DE2','MIKE','WILL','CB1','FS','SS'].map(j=>by[j]).filter(Boolean), dp=P.tackler&&P.tackler.who&&all.includes(P.tackler.who)?P.tackler.who:df[Math.floor(Math.random()*df.length)]; if (dp&&(r.type==='sack'||r.type==='inc'||gain<=1)) add('bDef',12,[soAct(dp,0.5,1,SO_ALONE[soul(dp)])],dp.first+' '+dp.last,soFact(dp)); if (gain<=0||r.type==='sack') add('oCoach',6,[soCoach(0.5,1,[['c2',1],['c0',1.2],['c1',1.2]],1)],(teamBy(MATCH.them.ab)||MATCH.them).name+' sideline','Not what they drew up'); return soTake(out); }
  // your ball, in the huddle
  if (L.k==='drop'&&a) add('drop',34,talk(qb,a,'bad'),nm(qb,a),(n=>n>1?a.last+' has dropped '+n+' today':soFact2(a,qb))((g.t[a.id]||{}).drop));
  if (L.k==='inc'&&a) add('inc',16,talk(qb,a,late?'tense':'bad'),nm(qb,a),soFact2(a,qb));
  if (L.k==='sack'){ const l=all.filter(p=>p.pos==='OL').sort((x,y)=>(x.ovr||0)-(y.ovr||0))[0], n=(g.t[qb.id]||{}).sk||1; add('sack',28,talk(qb,l,'bad'),nm(qb,l),n>1?'Sacked '+n+' times today':'First sack of the day'); }
  if (L.k==='tackle'&&L.g>=12&&a){ if (a!==qb) add('big',26,talk(a,qb,'good'),nm(a,qb),soFact2(a,qb)); }
  if (L.k==='tackle'&&L.g<12&&a&&a!==qb) add('ok',7,talk(qb,a,'calm'),nm(qb,a),soFact2(a,qb));
  if (G.down>=3) add('third',G.down===4?26:15,[soCoach(0.34,1,[['c2',1],['c1',1.5],['c2',1],['c0',1.4]]),soAct(qb,0.66,-1,SO_HEAR[soul(qb)].tense)],qb.first+' '+qb.last,ordinal(G.down)+' and '+(G.fd>=100?'goal':Math.max(1,Math.round(G.fd-G.los)))+', '+soFact(qb));
  const cold=g.tg>=9&&by.WR1&&!(g.t[by.WR1.id]||{}).tg?by.WR1:null; if (cold) add('cold',22,talk(cold,qb,'bad'),nm(cold,qb),g.tg+' throws today, none to '+cold.last);
  let best=null, bn=1; for (const w of [by.RB,...wr]){ const n=soN(soPair(w,qb)); if (n>bn){ bn=n; best=w; } } if (best) add('duo',bn>=SO_DUO?14:7,talk(best,qb,'good'),nm(best,qb),bn+' touchdowns together');
  if (SC.of!==P){ SC.of=P; const now=out.filter(x=>/^(mem|ex|drop|inc|sack|big|third|cold)/.test(x.k)); if (now.length) return soTake(now); }
  const off=[...SIDE.O.values()].map(s=>s.who).filter(w=>w&&!/^(LS|P)$/.test(w.pos)), pick=off[Math.floor(Math.random()*off.length)]; if (pick) add('solo'+Math.floor(Math.random()*3),9,[soAct(pick,0.5,1,SO_ALONE[soul(pick)])],pick.first+' '+pick.last,soFact(pick));
  const kid=off.find(w=>soul(w)==='kid'), bro=off.find(w=>soul(w)==='bro'); if (kid&&bro) add('mentor',12,talk(bro,kid,'bad'),nm(bro,kid),'The veteran and the rookie');
  const goof=off.find(w=>soul(w)==='goof'); if (goof) add('water',8,[soAct(goof,0.62,-1,[['ck',.26],['ck',.26,{away:1}],['ck',.26],['ck',.26,{away:1}],['sh',1.1],['s3',1.6]]),{st:1,tr:1,x:0.33,face:1,q:[['r2',5]]}],goof.first+' '+goof.last,soFact(goof));
  return soTake(out); }
function soTake(L){ if (!L.length) return null; let r=Math.random()*L.reduce((a,s)=>a+s.wt,0), s=L[0]; for (const x of L){ r-=x.wt; if (r<0){ s=x; break; } } SC.seen.push(s.k); if (SC.seen.length>4) SC.seen.shift(); if (s.go) s.go(); return s; }
function soOpen(full){ let s=null; try{ s=soShot(); }catch(e){ if (!SO.e2){ SO.e2=1; console.error(e); } } if (!s) return false; SC.shot=s; SC.full=!!full; SC.t0=performance.now()/1000; SC.cap.firstChild.textContent=s.b; SC.cap.lastChild.textContent=s.s; const t=s.cast[0]&&s.cast[0].them||s.k==='ex'?MATCH.them:MATCH.us; SC.el.style.setProperty('--tc',t.c1); SC.el.classList.toggle('full',SC.full); return true; }
function soCut(){ SC.shot=null; SC.full=false; SC.el.classList.remove('on','full'); }
const soTeamKit=them=>{ const m=them?MATCH.them:MATCH.us; return {jersey:m.c1,helmet:m.c2}; };
function soScene(g,w,h,t){ const st=ART.stands, iw=st&&(st.naturalWidth||st.width), ih=st&&(st.naturalHeight||st.height), hz=Math.round(h*(SC.full?0.60:0.66)); g.fillStyle='#24203a'; g.fillRect(0,0,w,h);
  if (iw){ if (!SC.bg||SC.bg._s!==st){ const c=document.createElement('canvas'); c.height=90; c.width=Math.round(iw*90/ih); c.getContext('2d').drawImage(st,0,0,c.width,90); c._s=st; SC.bg=c; } const sh=hz*1.55, sw=iw*sh/ih; g.imageSmoothingEnabled=true; for (let x=-((t*w*0.006+sw*0.2)%sw);x<w;x+=sw) g.drawImage(SC.bg,x,hz-sh,sw+1,sh); }
  let q=g.createLinearGradient(0,0,0,hz); const sl=MATCH.game&&MATCH.game.g&&MATCH.game.g.s||'SE', day=sl==='SE', dusk=sl==='SL'; q.addColorStop(0,day?'rgba(120,150,190,.16)':dusk?'rgba(214,96,60,.34)':'rgba(24,12,40,.5)'); q.addColorStop(1,day?'rgba(30,24,50,.10)':dusk?'rgba(120,44,70,.18)':'rgba(24,12,40,.18)'); g.fillStyle=q; g.fillRect(0,0,w,hz); q=g.createLinearGradient(0,hz,0,h); q.addColorStop(0,'#3d8447'); q.addColorStop(1,'#1f5134'); g.fillStyle=q; g.fillRect(0,hz,w,h-hz); g.fillStyle='rgba(255,255,255,.6)'; g.fillRect(0,hz+h*0.02,w,Math.max(2,h*0.012));
  q=g.createRadialGradient(w*0.5,h*0.62,0,w*0.5,h*0.62,w*0.5); q.addColorStop(0,'rgba(255,214,150,.20)'); q.addColorStop(1,'rgba(255,190,120,0)'); g.fillStyle=q; g.fillRect(0,0,w,h); return hz; }
function soStaff(g,cell,kit,v,x,y,k,face,o){ const q=lfStaff(cell,kit,v,face<0), m=HERO_META[cell]; if (q) o.im=[q,m]; if (!o.im) return; const [im,n]=o.im; g.imageSmoothingEnabled=false; g.save(); g.translate(Math.round(x),Math.round(y)); g.scale(face,1); g.drawImage(im,-n.fx*k,-n.fy*k,128*k,128*k); g.restore(); }
function soFrame(now){ requestAnimationFrame(soFrame); try{ const t=now/1000; soPickTick(); const live=SO.ok&&LF.ok&&HR.ok&&!REDUCED&&!DEMO&&!TUT&&!PAUSED&&!document.hidden&&innerWidth>innerHeight&&$('season').style.display==='none'&&G&&!G.final;
  const strip=live&&G.calling&&G.pbOpen&&P.phase==='dead'&&!WD&&!PEN; if (!strip&&!(live&&SC.full&&WD)){ if (SC.shot&&!(PAUSED&&!SC.full)) soCut(); SC.idle=t; return; }
  if (t-(SC.last||0)<0.03) return; SC.last=t;
  if (strip){ if (!SC.shot){ if (t-SC.idle<1.1) return; soOpen(false); if (!SC.shot){ SC.idle=t; return; } } else if (t-SC.t0>SC.shot.T) soOpen(false);
    let y=0; const wr=$('wrap').getBoundingClientRect(); for (const c of $('cards').children) y=Math.max(y,c.getBoundingClientRect().bottom-wr.top); const top=Math.round(y+9), hh=Math.round(wr.height-top); if (hh<118){ SC.el.classList.remove('on'); return; } if (SC.top!==top){ SC.top=top; SC.el.style.top=top+'px'; } }
  else { if (SC.top!==0){ SC.top=0; SC.el.style.top='0'; } if (t-SC.t0>SC.shot.T-1.3){ soCut(); return; } }
  SC.el.classList.add('on'); const cv=SC.cv, d=Math.min(2,devicePixelRatio||1), w=Math.round(cv.clientWidth*d), h=Math.round(cv.clientHeight*d); if (!w||!h) return; if (cv.width!==w||cv.height!==h){ cv.width=w; cv.height=h; }
  const g=cv.getContext('2d'), s=SC.shot, u=t-SC.t0, k=Math.max(2,Math.round(h*(SC.full?0.90:1.16)/106)), push=1+0.035*Math.min(1,u/s.T); g.setTransform(1,0,0,1,0,0); soScene(g,w,h,t); g.translate(w/2,h*0.4); g.scale(push,push); g.translate(-w/2,-h*0.4);
  // the rest of the team behind them, small and a little dark
  const bk=Math.max(1,Math.round(k*0.5)), by=h*(SC.full?0.75:0.86), crew=[...SIDE.O.values()].map(q=>q.who).filter(q=>q&&!s.cast.some(c=>c.w&&c.w.id===q.id)).slice(0,5); if (!(s.cast[0]&&(s.cast[0].them||s.k==='ex'))) crew.forEach((q,i)=>{ const z=lfWho(q), x=w*[0.08,0.2,0.5,0.82,0.94][i], c=i===1?'s3':i===3?'cl':'0'; pcMan(g,z,lfKit(q),soCell(q,c==='0'?(hrPos(q)==='QB'?'dj':hrPos(q)+'0'):c),x,by,bk,i%2?-1:1,{act:SC.ex[i]||(SC.ex[i]={})}); }); g.fillStyle='rgba(22,10,34,.34)'; g.fillRect(-w,-h,w*3,h*3);
  const kit0=soTeamKit(0), span=Math.min(1,(106*k*2.1)/(w*0.29*2)); for (const c of s.cast){ const z=c.w&&lfWho(c.w), r=soRun(c.q,u+(c.o||(c.o=Math.random()*0.35)),true), y=h*(SC.full?1.06:1.0)+(SC.full?0:106*k-h*0.90), sit=c.sit, kk=k, x=w*0.5+(c.x-0.5)*Math.min(w,h*(SC.full?1.5:3.0)), face=c.face*r.dir, hop=r.o.hop?Math.abs(Math.sin(r.t*6.5))*7:0;
    if (sit&&c===s.cast[0]){ const b=lfStaff('pb',kit0,0,0), m=HERO_META.pb, z2=k*1.75; if (b){ g.imageSmoothingEnabled=false; g.drawImage(b,w/2-64*z2*1.35,y-4*k-m.fy*z2,128*z2*1.35,128*z2); } }
    if (c.st) soStaff(g,r.cell,soTeamKit(c.them),c.tr?2:c.them?1:0,x,y,kk,face,c); else { const breathe=/^(ls|no|s1|s0|tw|dj|bh)$/.test(r.cell)&&Math.sin(t*2.2+c.o*9)>0.3?1:0; pcMan(g,z,lfKit(c.w),soCell(c.w,r.cell),x,y,kk,face,{act:c,hop,breath:breathe,now:!c.last,blink:!/^(bh|lf|yl|hs|sa)$/.test(r.cell)&&(t+c.o*7)%3.1<0.11}); } }
  if (u<0.16){ g.setTransform(1,0,0,1,0,0); g.fillStyle='rgba(255,246,230,'+(0.55*(1-u/0.16))+')'; g.fillRect(0,0,w,h); } }catch(e){ if (!SO.e3){ SO.e3=1; console.error(e); } soCut(); } }
// their drive: after the play is over, now and then, and the game holds still for it
{ const _w=wdTick; wdTick=function(dt){ if (SC.full&&SC.shot) return; const W_=WD; if (W_&&SO.ok&&LF.ok&&!REDUCED&&!DEMO&&W_.state==='post'&&W_.t>1.05&&!W_.end&&W_.soP!==P){ W_.soP=P; W_.soN=(W_.soN||0)+1; if (W_.soN===1||W_.soN%3===0){ if (soOpen(true)){ SC.t0=performance.now()/1000; return; } } } return _w.apply(this,arguments); }; }

// ----------------------- pick a handshake -----------------------
const SP={el:null};
function soPickTick(){ if (SP.el||!SO.ok||!LF.ok||!HR.ok||DEMO||WD||PAUSED||!G||!G.sb||!G.sb.pick||!soS()||G.final||TDC||PEN||$('season').style.display!=='none') return; if (P.phase!=='presnap'&&!(P.phase==='dead'&&bannerShown&&performance.now()-deadReal>2500)) return; const L=rostersFor(G).us.list, [a,b]=G.sb.pick.map(i=>L.find(p=>p.id===i)); if (!a||!b){ G.sb.pick=null; return; } soPick(a,b); }
function soPick(a,b){ PAUSED=true; const k=soPair(a,b), ch=soChoices(a,b), el=document.createElement('div'); el.id='soPick'; SP.el=el; let sel=null, t0=performance.now()/1000, done=0; el.innerHTML='<div class="spIn"><div class="spHd"><b>'+esc(a.last)+' and '+esc(b.last)+'</b><span>'+soN(k)+' touchdowns together. Time they had a handshake.</span></div><div class="spRow">'+ch.map(h=>'<button data-h="'+h+'"><canvas></canvas><b>'+SO_HS[h].n+'</b></button>').join('')+'</div><button class="spGo" disabled>Pick one</button></div>'; $('wrap').appendChild(el);
  for (const ev of ['pointerdown','pointerup','pointermove','touchstart','click']) el.addEventListener(ev,e=>e.stopPropagation()); const B=[...el.querySelectorAll('[data-h]')], go=el.querySelector('.spGo'), acts=B.map(()=>[{},{}]);
  B.forEach(q=>q.addEventListener('click',()=>{ sel=q.dataset.h; t0=performance.now()/1000; B.forEach(z=>z.classList.toggle('on',z===q)); go.disabled=false; go.textContent='That\'s theirs'; try{ SFX.slap(); }catch(e){} }));
  go.addEventListener('click',()=>{ if (!sel||done) return; done=1; const g=soG(); g.h[k]=sel; g.pick=null; try{ SFX.cheer(0.8); }catch(e){} el.classList.add('out'); setTimeout(()=>{ el.remove(); SP.el=null; PAUSED=false; window.AOP_T=performance.now(); try{ liveSave(); }catch(e){} },260); });
  let last=0; const tick=now=>{ if (SP.el!==el||done) return; requestAnimationFrame(tick); const t=now/1000; if (t-last<0.03) return; last=t; B.forEach((q,i)=>{ const cv=q.firstChild, d=Math.min(2,devicePixelRatio||1), w=Math.round(cv.clientWidth*d), h=Math.round(cv.clientHeight*d); if (!w||!h) return; if (cv.width!==w||cv.height!==h){ cv.width=w; cv.height=h; } const g=cv.getContext('2d'), s=SO_HS[ch[i]].s, L=soLen(s)+0.7, u=REDUCED?s[0][2]*0.5:(t-t0+(sel?0:i*0.5))%L; g.clearRect(0,0,w,h); const f=Math.max(1,Math.floor(Math.min(h/128,w/165))); [a,b].forEach((p,j)=>{ const r=soDuo(s,j,Math.min(u,L-0.71),lfHeavy(a)||lfHeavy(b)), z=lfWho(p), un=112/2.5*f; pcMan(g,z,lfKit(p),soCell(p,r.cell),w/2+(j?-1:1)*0.85*un+r.ox*un,h-6*f,f,r.face,{act:acts[i][j],hop:r.hop*112/2.5,now:!acts[i][j].last}); }); }); }; requestAnimationFrame(tick); }

// ----------------------- his story, on the player card -----------------------
{ const _g=grLine; grLine=function(S,p){ let h=_g.apply(this,arguments); try{ const D=S.soul, r=S.rosters[S.me], mine=r&&[...r.list,...r.bench].includes(p); if (!mine||!/^(QB|RB|WR|TE|OL)$/.test(p.pos)) return h; const L=[], k=soKey(p); if (D){ const bs=Object.keys(D.b).filter(q=>q.split('|').includes(k)).map(q=>({q,...D.b[q],o:soFind(S,q.split('|').find(x=>x!==k))})).filter(x=>x.o).sort((x,y)=>y.n-x.n).slice(0,p.pos==='QB'?3:2);
      for (const b of bs) L.push('<b>'+soN1(b.n,'touchdown')+' with '+esc(b.o.short)+'</b><span>'+(b.h&&SO_HS[b.h]?'Their handshake: '+SO_HS[b.h].n:b.n<SO_SHAKE?'Handshake at '+SO_SHAKE:'A handshake is next')+'</span>');
      const T={td1:'First touchdown',gw:'Scored the winner',drop:'Dropped one late in a loss',pick:'Threw a late pick in a loss'}; for (const m of (D.m[k]||[]).slice(-3).reverse()) L.push('<b>'+T[m.k]+'</b><span>'+((S.year||0)!==m.y&&m.y?m.y+', ':'')+(m.po?'Playoffs':'Week '+(m.w+1))+' against the '+esc((teamBy(m.o)||{}).name||m.o)+'</span>'); }
    if (!L.length&&p.pos!=='OL') L.push('<b>No story yet</b><span>Score '+SO_SHAKE+' touchdowns with the same teammate and they get their own handshake</span>'); if (L.length) h+='<div class="soSt">'+L.map(x=>'<div>'+x+'</div>').join('')+'</div>'; }catch(e){ console.error(e); } return h; }; }
// ----------------------- and in the feed, in his own voice -----------------------
const SO_FEED={ show:['The camera found me again. Weird how that keeps happening.','Somebody ask {T} fans if they got my good side.','Practiced my celebration longer than my routes this week. Worth it.'], ice:['Good practice.','We play Sunday.','No comment. This is the comment.'], hot:['I read everything you people post. EVERYTHING.','Took a nap angry. Woke up angrier. Great nap.','Saw their film. I have notes. None of them are polite.'], bro:['Bought the offensive line breakfast. I no longer have money.','If a rookie texts you at midnight, answer. Somebody answered me once.','Proud of these guys. Do not screenshot this.'], goof:['Put my cleats on the wrong feet and had my best practice ever. Thinking about it.','Coach says I can\'t bring the kazoo on the plane. Appealing.','I have been locked in the equipment room for an hour. It\'s nice in here.'], kid:['Mom, if you see this, I made the travel squad.','They gave me a locker with my name on it!! Spelled right and everything.','Called the quarterback "sir" by accident. He seemed to like it.'] };
{ const _a=fdAmbient; fdAmbient=function(S,ctx){ const r=_a.apply(this,arguments); try{ const {post,R}=ctx; for (let i=0;i<(R.chance(0.55)?2:1);i++){ const t=i?R.pick(TEAMS).ab:S.me, p=R.pick(S.rosters[t].list); if (p) post('pl:'+p.id,fx_(R.pick(SO_FEED[soul(p)]),{T:fN(t)}),{tm:[t]}); } }catch(e){ console.error(e); } return r; }; }
requestAnimationFrame(soFrame);
