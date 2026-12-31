// ======================= THE PLAYBOOK AND THE PAUSE CARD, in the scoreboard's clothes =======================
// Only the look: every button keeps the handler it was born with. book.css does the rest.
const BKI={back:'<svg viewBox="0 0 16 16"><path d="M11 1.500 3.500 8l7.500 6.500z" fill="currentColor"/></svg>',up:'<svg viewBox="0 0 11 9"><path d="M5.500 0 11 9H0z" fill="currentColor"/></svg>',flip:'<svg viewBox="0 0 24 24"><path d="M3 8h15M13.500 3 18.500 8l-5 5M21 16H6M10.500 11l-5 5 5 5" fill="none" stroke="currentColor" stroke-width="3"/></svg>',pause:'<svg viewBox="0 0 16 16"><path d="M3 1.500h3.700v13H3zM9.300 1.500H13v13H9.300z" fill="currentColor"/></svg>',go:'<svg viewBox="0 0 13 13"><path d="M3 .5 11 6.500 3 12.500z" fill="currentColor"/></svg>'};
const BK2={h:170};
function bkDress(){ const calls=$('calls'), c=$('cards'), hd=$('pbTabs'); calls.style.setProperty('--us',blPan(MATCH.us.c1)); c.classList.remove('two');
  if (!G.pbOpen){ const q=c.querySelector('.card.cur .n>span:last-child'); if (q) q.innerHTML=q.textContent.replace(/\s*▴/,'')+(G.special==='kr'||G.special==='pr'?'':BKI.up); return; }
  // one row for up to five, two for the short passes. A play that brings other men on says so on its own card
  let sub=0; for (const e of [...c.children]){ if (e.classList.contains('pbSec')){ sub=/^Needs/.test(e.textContent)?1:0; e.remove(); } else if (sub&&e.dataset.pk){ const t=document.createElement('span'); t.className='sb'; t.textContent='Sub'; e.append(t); } }
  const n=c.querySelectorAll('.card').length; c.classList.toggle('two',n>5); c.style.setProperty('--n',Math.max(5,Math.ceil(n/2)));
  for (const b of hd.querySelectorAll('.pbBack')){ if (b.classList.contains('pbFlip')) b.innerHTML=BKI.flip+(G.flip?'Flipped':'Flip'); else if (b.textContent.startsWith('◀')) b.innerHTML=BKI.back+'<span>Back</span>'; }
  { const t=hd.querySelector('.pbTitle'), src=LOGOS[MATCH.us.ab]; if (t&&G.pbStep==='form') t.innerHTML=(src?'<img alt="" src="'+src+'">':'')+'Playbook'; }
  // what the play is good against, never cut short
  for (const d of c.querySelectorAll('.card[data-pk] .d')){ const pl=PLAYS[d.parentNode.dataset.pk], f=FORMS[d.parentNode.dataset.fk]; d.textContent=pl.beats?'Beats '+pl.beats.replace(/ · /g,', ').replace(/Cover (\d)/g,'Cover\u00a0$1').replace(/(^|, )([A-Z])(?!over)/g,(m,a,b)=>a+b.toLowerCase()):f.name; }
  if (G.pbStep==='form') for (const d of c.querySelectorAll('.d')) d.textContent=d.textContent.split(' · ')[0];
  bkSize();
  bkClock(); }
function bkSize(){ const e=$('pbTabs'), c=$('calls'); if (!G.pbOpen||!e) return; const h=Math.round(c.getBoundingClientRect().bottom-e.getBoundingClientRect().top+7); if (h>60&&h<H){ BK2.h=h; c.style.setProperty('--sh',h+'px'); } }
function bkClock(){ const ck=$('pbClock'); if (!ck||!G.pbOpen) return; const p=$('bugPc').textContent, [a,b]=$('bugDD').textContent.split(' · '), h='<b><u>'+a+'</u></b>'+(b?'<em><u>'+b+'</u></em>':'')+'<i><u><small>'+$('bugQ').textContent+'</small> '+$('bugClk').textContent+'</u></i><span class="'+(+p<=5?'hot':'')+'"><u>:'+String(p).padStart(2,'0')+'</u></span>'; if (ck._h!==h||!ck.querySelector('u')){ ck._h=h; ck.innerHTML=h; } }
{ const _b=buildCards; buildCards=function(){ const r=_b.apply(this,arguments); try{ bkDress(); }catch(e){ console.error(e); } return r; }; const _u=updHUD; updHUD=function(){ const r=_u.apply(this,arguments); try{ bkClock(); }catch(e){} return r; }; }
{ const _s=startWatch; startWatch=function(){ const r=_s.apply(this,arguments), b=$('drvSkip'); if (b) b.textContent='Sim the rest'; return r; }; }
{ const _op=openPause; openPause=function(){ const was=PAUSED, r=_op.apply(this,arguments), c=document.querySelector('#pauseBox .pcard'); if (was||!PAUSED||!c||c.querySelector('.pl')) return r;
    const L=document.createElement('div'), R=document.createElement('div'), o=c.querySelector('.popt'), bets=c.querySelector('.prp'); L.className='pl'; R.className='pr'; for (const e of [...c.children]) (e===o?R:L).append(e); if (bets) L.append(bets); c.append(L,R); if (o) R.prepend(o); c.querySelector('.pz').textContent='Paused';
    const tm=t=>'<div class="tm" style="--c:'+blPan(t.c1)+'"><u>'+(LOGOS[t.ab]?'<img alt="" src="'+LOGOS[t.ab]+'">':'')+esc(t.ab)+'</u></div>', s=c.querySelector('.psc'); if (s) s.innerHTML=tm(MATCH.us)+'<div class="sc"><u>'+G.score+'</u></div><div class="sc" style="background:#d9dfea"><u>'+G.opp+'</u></div>'+tm(MATCH.them);
    const q=c.querySelector('.pq'); if (q) q.textContent=q.textContent.replace(/ · /g,'   ');
    if (o){ const tidy=()=>{ for (const b of o.children){ const t=b.firstChild; if (t&&t.nodeType===3) t.data=t.data.replace(/:\s*$/,''); } }; tidy(); o.addEventListener('click',tidy); const h=o.querySelector('.phow'); if (h) h.innerHTML='How to play'+BKI.go; } return r; }; }
// ======================= THE BROADCAST GOES ON BEHIND THE PLAYBOOK =======================
// The camera pulls back a little so the huddle and the men running on and off sit in the open space above the strip.
{ const _s=bcShot; bcShot=function(){ if ((G.calling||P.phase==='presnap'&&G.pbOpen)&&!WD&&!P.kick&&!(G.special&&G.special!=='fg')&&!TUT) return [0.84,1,BK2.h*0.05,3.6]; return _s.apply(this,arguments); }; }
// After a big play, one look at it again in slow motion from behind, up there. At most five a game, never two close together, and calling a play cuts it off.
const RB={last:null,on:null,G:null,n:0,since:9,q:null};
{ const _h=hlRec; hlRec=function(L){ const q=RP.cur, live=rpLive(), r=_h.apply(this,arguments); if (q&&q!==RP.cur) RB.last=q; return r; }; }
const rbKind=()=>{ const r=P.result; if (!r||P.kick||G.twoPt||G.inTry) return null; const g=Number.isFinite(r.spot)?Math.round(r.spot-P.los):0; return r.type==='sack'?'sack':r.type!=='tackle'?null:g>=15||g>=6&&(P.ankles||0)>0?'gain':null; };
{ const _c=startCall; startCall=function(){ const was=G.calling, r=_c.apply(this,arguments); if (!was&&G.calling) try{ if (RB.G!==G){ RB.G=G; RB.n=0; RB.since=9; } RB.since++; const R=RP.cur, k=rbKind(); if (k&&!REDUCED&&!QC&&!V3&&!TUT&&!DEMO&&RB.n<5&&RB.since>3&&R&&R.P===P&&R.f.length>14&&R.dead>700) rbStart(R,k); }catch(e){ console.error(e); } return r; }; }
function rbStart(R,kind){ const c={R,kind,sw:0}, ev=k=>edEv(c,k), key=kind==='sack'?R.dead:ev('catch')??ev('ankles')??ev('line')??R.dead, b=Math.min(R.f[R.f.length-1][0],R.dead+260); let a=Math.max(0,Math.min(key-900,b-1500)); a=Math.max(a,b-2150); RB.n++; RB.since=0; RB.on={c,a,b,t:0,G,P,dur:(b-a)/1000/0.62}; }
const RB_W=0.42;   // the wipe
function rbStop(){ RB.on=null; const t=$('rpTag'); if (t) t.classList.remove('on'); $('calls').classList.remove('rp'); }
function rbDraw(dt){ const q=RB.on; q.t+=dt; const T0=0.35, t=q.t-T0-RB_W/2, end=q.dur, show=t>=0&&t<end; { const v=t>RB_W/2&&t<end-0.1; if (q.v!==v){ q.v=v; $('rpTag').classList.toggle('on',v); $('calls').classList.toggle('rp',v); } }
  if (show){ const ls=LS, hy=JU.hype; LS=true; try{ cx.save(); edShoot(q.c,q.a+(q.b-q.a)*clamp(t/end,0,1),{k:'q',off:[[10.5,8.5],[-9,-7.2],[6.2,5]],aim:[-1.2,4.5,0.4],fp:0.66,sy:clamp((H-BK2.h)*0.46/H,0.2,0.5)},{u:clamp(t/end,0,1),ring:1,tc:'#ffe14a',tc0:blPan(MATCH.us.c1)}); cx.restore(); } finally{ LS=ls; JU.hype=hy; } }
  for (const at of [T0,T0+RB_W/2+end-RB_W/2]){ const u=(q.t-at)/RB_W; if (u<=0||u>=1) continue; const e=u*u*(3-2*u), w=W*1.25, x=-w+(W+w)*e, h=H; cx.save(); cx.fillStyle=blPan(MATCH.us.c1); cx.fillRect(x,0,w,h); cx.fillStyle=MATCH.us.c2; cx.fillRect(x-14,0,14,h); cx.fillRect(x+w,0,14,h); const im=BL.e.lg1; if (im&&im.complete&&im.naturalWidth){ const s=(h-BK2.h)*0.62; cx.imageSmoothingEnabled=false; cx.drawImage(im,x+w/2-s/2,(h-BK2.h)/2-s/2,s,s); } cx.restore(); }
  if (q.t>T0+RB_W+end) rbStop(); return show; }
{ const d=document.createElement('div'); d.id='rpTag'; d.textContent='Replay'; $('hud').parentNode.append(d); let l=0; const _r=render; render=function(){ const n=performance.now(), dt=Math.min(0.05,(n-l)/1000); l=n; const q=RB.on; if (!q) return _r.apply(this,arguments); if (q.G!==G||q.P!==P||!G.calling||!G.pbOpen){ rbStop(); return _r.apply(this,arguments); }
    const t=q.t+dt-0.35-RB_W/2; if (t<0||t>=q.dur) _r.apply(this,arguments); try{ rbDraw(dt); }catch(e){ console.error(e); rbStop(); } if (t>=0&&t<q.dur) bugTick(); }; }
$('calls').addEventListener('click',e=>{ if (e.target===$('calls')&&RB.on&&RB.on.t>0.8) RB.on.t=Math.max(RB.on.t,0.35+RB.on.dur); });   // a tap on the replay ends it
