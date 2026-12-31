// ======================= THE BREAKS IN THE GAME =======================
// The two-minute warning and halftime as scenes: the stadium, the score and what matters, a few seconds, one tap skips it. They only ever come on a dead ball.
// Then the small gaps between plays: nobody freezes after a kick return, big moments on their drives get a beat, and the teams meet at midfield when it's over.
const BRK={G:null,k:null,on:false,sim:0,P:null,at:0};
{ const e=document.createElement('style'); e.textContent=`
  #clScene.bk canvas{filter:none} #clScene .bkS{position:absolute;color:#fff;font-family:Rubik,sans-serif;font-variant-numeric:tabular-nums;animation:clPl .35s .3s cubic-bezier(.2,1.2,.4,1) both}
  #clScene .bkT{left:calc(20px + env(safe-area-inset-left));bottom:calc(96px + env(safe-area-inset-bottom));background:#0c0f18f2;border-radius:8px;overflow:hidden;min-width:290px}
  #clScene .bkT .r{display:flex;align-items:center;height:42px;gap:10px;padding-right:14px} #clScene .bkT .r+.r{border-top:1px solid #ffffff1f}
  #clScene .bkL{width:48px;height:42px;display:flex;align-items:center;justify-content:center;flex:none;overflow:hidden} #clScene .bkL img{width:40px;height:40px;image-rendering:auto}
  #clScene .bkT b{flex:1;font-weight:700;font-size:17px} #clScene .bkT .to{display:flex;gap:4px} #clScene .bkT .to i{width:12px;height:4px;border-radius:2px;background:#ffd84a} #clScene .bkT .to i.x{background:#ffffff33}
  #clScene .bkT em{font:700 25px/1 Rubik,sans-serif;min-width:34px;text-align:right}
  #clScene .bkT p{margin:0;padding:8px 14px 9px;background:#ffffff14;font-weight:700;font-size:14px}
  #clScene .bkH{position:absolute;color:#fff;font-family:Rubik,sans-serif;font-variant-numeric:tabular-nums;left:50%;top:50%;width:min(700px,calc(100% - 40px - env(safe-area-inset-left) - env(safe-area-inset-right)));transform:translate(-50%,-50%);animation:bkIn .3s ease-out both;display:flex;gap:12px;align-items:stretch;visibility:hidden} #clScene.two2 .bkH{visibility:visible} #clScene.two2 .clPlate{display:none}
  #clScene:not(.two2) .bkH{animation:none} @keyframes bkIn{from{opacity:0;transform:translate(-50%,-46%)}}
  #clScene .bkB{flex:1;min-width:0;background:#0c0f18f2;border-radius:10px;overflow:hidden} #clScene .bkB .h{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;height:56px}
  #clScene .bkB .h>div{display:flex;align-items:center;gap:10px;height:100%;padding:0 12px;font:700 32px/1 Rubik,sans-serif} #clScene .bkB .h>div img{width:46px;height:46px} #clScene .bkB .h>div:last-child{flex-direction:row-reverse} #clScene .bkB .h>div span{flex:1;text-align:right} #clScene .bkB .h>div:last-child span{text-align:left}
  #clScene .bkB .h>b{padding:0 16px;font-weight:700;font-size:15px} #clScene .bkB .s{display:grid;grid-template-columns:1fr 130px 1fr;align-items:center;height:29px;padding:0 16px;font-weight:700;font-size:17px;border-top:1px solid #ffffff1a} #clScene .bkB .s span{text-align:center;font-weight:500;font-size:14px;color:#c3cbdd} #clScene .bkB .s b:last-child{text-align:right} #clScene .bkB .s b.lo{color:#9aa5bf}
  #clScene .bkB .f{padding:9px 16px;background:#ffffff14;font-weight:700;font-size:14px;text-align:center}
  #clScene .bkP{width:168px;flex:none;background:#0c0f18f2;border-radius:10px;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;text-align:center;padding:10px 10px 12px;font-size:13px;font-weight:500;line-height:1.3} #clScene .bkP .hrc{position:static;margin-bottom:4px} #clScene .bkP b{font-size:17px;font-weight:700} #clScene .bkP small{font-size:12px;color:#c3cbdd}
  @media (prefers-reduced-motion:reduce){#clScene .bkS,#clScene .bkH{animation:none}}`; document.head.appendChild(e); }
const gbOn=()=>!DEMO&&!TUT&&!!G&&!!G.tossed&&!G.final&&!(typeof HLR!=='undefined'&&HLR)&&$('season').style.display==='none'&&$('toss').style.display!=='flex';
const gbHas=()=>BRK.k&&BRK.G===G&&gbOn()?BRK.k:null;
// a quick game has no home team: it's played in a middling building in your colours, under the same evening sky as the field
const gbHome=()=>clHome()||{t:MATCH.us,c:{lv:3,on:{ez:'name',mid:'shield',turf:'classic',kit:'home'},td:{}},mine:true};

// ----------------------- what both teams have done -----------------------
const gbBox=g=>g.hb||(g.hb={us:{p:0,r:0,to:0,a3:0,c3:0,t:0,n:0},them:{p:0,r:0,to:0,a3:0,c3:0,t:0,n:0},x:g.qtr>1||g.runs||g.stats.att?1:0});   // x: started late (a game saved before this existed), so the numbers would be wrong
const gbPlay=(s,pass,y,d,got,lost)=>{ s.n++; s[pass?'p':'r']+=y; if (d===3){ s.a3++; if (got) s.c3++; } if (lost) s.to++; };
{ const _a=applyResult; applyResult=function(G_,P_){ const q=G_===G&&!DEMO&&!TUT&&!P_.kick&&!G_.twoPt&&{d:G_.down,fd:G_.fd,los:G_.los}, r=P_.result, b=q&&gbBox(G_), run=q&&!!PLAYS[P_.playKey].run; const o=_a.apply(this,arguments); try{ if (q&&r){ const g=r.type==='td'?100-q.los:/^(tackle|sack)$/.test(r.type)&&Number.isFinite(r.spot)?Math.round(clamp(r.spot,0,99)-q.los):0; gbPlay(b.us,r.type==='sack'||!!P_.ball||!run&&!!P_.caught,g,q.d,r.type==='td'||q.los+g>=q.fd,/^(int|fumble)$/.test(r.type)); } }catch(e){ console.error(e); } return o; }; }
{ const _r=wdResolve; wdResolve=function(){ const W_=WD, r=P.result, q=W_&&r&&{n:W_.n,yl:W_.yl,d:W_.down,fd:W_.fd}, o=_r.apply(this,arguments); try{ if (q&&W_.n>q.n&&!W_.simfg){ const g=r.type==='td'?100-q.yl:/^(tackle|sack)$/.test(r.type)&&Number.isFinite(r.spot)?Math.round(r.spot-q.yl):0; gbPlay(gbBox(G).them,r.type==='sack'||!!P.ball||!!P.caught,g,q.d,r.type==='td'||q.yl+g>=q.fd,/^(int|fumble)$/.test(r.type));
      // a big one deserves a second look before they line up again
      if (!W_.end&&W_.state==='post'&&(g>=15||r.type==='sack'||q.d>=3)) W_.t=-0.9; } }catch(e){ console.error(e); } return o; }; }
{ const _s=simDrive; simDrive=function(G_){ const k=BRK.k, g=BRK.G; BRK.sim++; let D; try{ D=_s.apply(this,arguments); } finally{ BRK.sim--; } try{ if (G_===G&&!DEMO){ if (BRK.k!=='half'){ BRK.k=k; BRK.G=g; } if (D&&D.plays&&!D.hb){ D.hb=1; const b=gbBox(G_).them; for (const p of D.plays) if (/^(run|pass|sack|inc|int|fumble)$/.test(p.kind)) gbPlay(b,!/^(run|fumble)$/.test(p.kind),p.kind==='int'?0:p.yds||0,p.down,p.td||(p.yds||0)>=p.dist&&!/^(int|fumble)$/.test(p.kind),/^(int|fumble)$/.test(p.kind)); } } }catch(e){ console.error(e); } return D; }; }   // the warning passes unseen in a drive you skipped
const gbSec=(f,who)=>function(G_){ const c=G_.clock, q=G_.qtr, o=f.apply(this,arguments); if (G_===G&&!DEMO&&!TUT&&G_.qtr===q&&c>G_.clock) gbBox(G_)[WD||BRK.sim?'them':'us'].t+=c-G_.clock; return o; };
snapFloor=gbSec(snapFloor);
{ const _c=clockRun; clockRun=gbSec(function(G_){ const e=_c.apply(this,arguments); if (e&&e.twoMin&&G_===G&&!DEMO&&!TUT){ BRK.G=G_; BRK.k='two'; } return e; }); }
{ const _e=endQuarter; endQuarter=function(G_){ const q=G_.qtr, r=_e.apply(this,arguments); if (G_===G&&!DEMO&&!TUT){ if (q===2&&G_.qtr===3){ BRK.G=G_; BRK.k='half'; } else if (BRK.k==='two') BRK.k=null; } return r; }; }
{ const _c=clScene; clScene=function(k){ if (k==='half') return false; return _c.apply(this,arguments); }; }   // the old three-second halftime card: this one replaces it

// ----------------------- the scenes -----------------------
const gbImg=t=>{ const i=LOGO_IMG[t.ab]; return i?'<img alt="" src="'+i.src+'">':''; };
function gbLine(){ const us=MATCH.us.name, th=THEM_N(), d=G.score-G.opp, lead=d?(d>0?us:th)+' by '+Math.abs(d):'Tied at '+G.score;
  if (WD&&!WD.end) return lead+' · '+th+' ball, '+ordinal(WD.down)+' & '+(WD.fd>=100?'goal':Math.max(1,Math.round(WD.fd-WD.yl)))+' at '+driveYard(Math.round(WD.yl));
  if (G.pendDrive) return lead+' · '+th+' ball at '+driveYard(G.pendDrive.start); if (G.after==='ko'||G.special==='ko') return lead+' · '+us+' kick off'; if (G.after==='kr'||G.after==='pr'||G.special==='kr'||G.special==='pr') return lead+' · '+us+' get the ball back';
  return lead+' · '+us+' ball, '+ordinal(G.down)+' & '+(G.fd>=100?'goal':Math.max(1,Math.round(G.fd-G.los)))+' at '+yardTxt(Math.round(G.los)); }
function gbTwo(){ const row=(t,s,to)=>'<div class="r"><div class="bkL" style="background:'+t.c1+'">'+gbImg(t)+'</div><b>'+esc(t.name)+'</b><div class="to">'+[0,1,2].map(i=>'<i'+(i<to?'':' class="x"')+'></i>').join('')+'</div><em>'+s+'</em></div>';
  return '<div class="bkS bkT">'+row(MATCH.us,G.score,G.to.us)+row(MATCH.them,G.opp,G.to.them)+'<p>'+esc(gbLine())+'</p></div>'; }
// your best man so far: only your team is kept man by man, so only your team can have one
function gbMan(){ let b=null, bs=2.2; for (const s of Object.values((MATCH.season?G.pst:TP.T.get(G))||{})){ const p=s.ref; if (!p||!(p.look||p.ref&&p.ref.look)) continue; const v=(s.pyd||0)/22+(s.ptd||0)*4-(s.int||0)*3+(s.ryd||0)/8+(s.recyd||0)/8+((s.rtd||0)+(s.rectd||0)+(s.rettd||0))*6; if (v>bs){ bs=v; b=[p,s]; } } if (!b) return ''; const [p,s]=b, L=[], n=(v,a,z)=>(v||0)+' '+(v===1?a:z);
  if (s.pyd) L.push([s.pyd,(s.comp||0)+' of '+(s.att||0)+', '+n(s.pyd,'yard','yards')]); if (s.car) L.push([s.ryd||0,n(s.car,'carry','carries')+', '+n(s.ryd,'yard','yards')]); if (s.rec) L.push([s.recyd||0,n(s.rec,'catch','catches')+', '+n(s.recyd,'yard','yards')]); L.sort((a,z)=>z[0]-a[0]); const td=(s.ptd||0)+(s.rtd||0)+(s.rectd||0)+(s.rettd||0);
  return '<div class="bkP">'+(HR.ok?hrTag(p,{h:Math.round(Math.min(150,innerHeight*0.36)),pose:'1',kit:hrKitIn(p)}):'')+'<b>'+esc(p.short||p.last)+'</b>'+(L[0]?L[0][1]:'')+(td?'<br>'+n(td,'touchdown','touchdowns'):'')+'</div>'; }
function gbHalf(){ const b=gbBox(G), u=b.us, t=b.them, mm=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0'), S=[];
  if (!b.x&&u.n+t.n>0){ const add=(l,a,z,v,w)=>S.push('<div class="s"><b'+(v<w?' class="lo"':'')+'>'+a+'</b><span>'+l+'</span><b'+(w<v?' class="lo"':'')+'>'+z+'</b></div>');
    add('Total yards',u.p+u.r,t.p+t.r,u.p+u.r,t.p+t.r); add('Passing',u.p,t.p,u.p,t.p); add('Rushing',u.r,t.r,u.r,t.r); add('Third downs',u.c3+' of '+u.a3,t.c3+' of '+t.a3,u.c3/(u.a3||1),t.c3/(t.a3||1)); add('Turnovers',u.to,t.to,-u.to,-t.to); add('Time of possession',mm(u.t),mm(t.t),u.t,t.t); }
  return '<div class="bkH"><div class="bkB"><div class="h"><div style="background:'+MATCH.us.c1+'">'+gbImg(MATCH.us)+'<span>'+G.score+'</span></div><b>Halftime</b><div style="background:'+MATCH.them.c1+'">'+gbImg(MATCH.them)+'<span>'+G.opp+'</span></div></div>'+S.join('')+'<div class="f">'+esc((G.after||G.special)==='kr'?MATCH.us.name:THEM_N())+' get the ball to start the second half</div></div>'+gbMan()+'</div>'; }
function gbShow(k,cb){ if (CLS) return false; const H=gbHome(), half=k==='half', T1=half?3:0, T=half?10:5; BRK.k=null; BRK.on=true; try{ hrStarOff(true); }catch(e){}
  const el=document.createElement('div'); el.id='clScene'; el.className='bk'; el.innerHTML='<canvas></canvas>'+(half?gbHalf():gbTwo())+'<div class="clPlate"><small></small><b></b></div><span class="clSkip">Tap to skip</span>'; el.querySelector('.clPlate small').textContent=half?clStadium(H.t,H.c):G.qtr>4?'Overtime':ordinal(G.qtr)+' quarter'; el.querySelector('.clPlate b').textContent=half?'Halftime':'Two-minute warning'; el.style.setProperty('--ca',H.t.c1); el.style.setProperty('--cb',clDist(H.t.c1,H.t.c2)<70?'#ffffff':H.t.c2); document.body.appendChild(el);
  const cv=el.firstChild, w=innerWidth, h=innerHeight, d=Math.min(2,devicePixelRatio||1), g=cv.getContext('2d'); cv.width=w*d; cv.height=h*d; g.scale(d,d); const was=PAUSED; PAUSED=true; let done=false, last=0, two=false; const t0=performance.now(), score=MATCH.us.ab+' '+G.score+' · '+MATCH.them.ab+' '+G.opp, au=half?gbTheme(T):null;
  const end=()=>{ if (done) return; done=true; el.classList.add('out'); CLS=null; BRK.on=false; PAUSED=was; if (au) au.stop(); deadReal=Math.min(deadReal,performance.now()-600); setTimeout(()=>el.remove(),260); try{ if (cb) cb(); }catch(e){ console.error(e); } };
  CLS={end,kind:k}; for (const ev of ['pointerdown','touchstart']) el.addEventListener(ev,e=>{ e.stopPropagation(); e.preventDefault(); },{passive:false}); el.addEventListener('click',e=>e.stopPropagation());
  el.addEventListener('pointerup',e=>{ e.stopPropagation(); if (performance.now()-t0>450){ window.AOP_T=performance.now(); SZ_GUARD=performance.now()+350; end(); } });   // a thumb already on its way to a play card doesn't skip it
  const loop=now=>{ if (done) return; const t=(now-t0)/1000; if (t>=T) return end(); requestAnimationFrame(loop); if (now-last<33) return; last=now; if (half&&!two&&t>T1){ two=true; el.classList.add('two2'); try{ hrScan(12); }catch(e){} }
    const u=clamp(t/T,0,1), e=u*u*(3-2*u), v=clamp(t/T1||0,0,1); clDraw(g,w,h,H.t,H.c,{kind:k,t,txt:half?'HALFTIME':'2:00',txt2:score,led:half?'HALFTIME':'TWO-MINUTE WARNING',y:REDUCED?0.55:half?two?0.5:0.4+0.12*v:(H.c.lv>2?0.36:0.5)+0.1*e,x:half?undefined:0,z:half?REDUCED?1:two?1.35+0.1*e:1.06:REDUCED?1.3:1.5-0.2*e,E:half?0.25:0.62}); if (two){ g.fillStyle='rgba(8,10,20,.5)'; g.fillRect(0,0,w,h); } };
  requestAnimationFrame(loop); setTimeout(end,T*1000+1500); return true; }
// halftime gets the show's own theme, low
function gbTheme(T){ let n=null, g=null, off=false; if (AC&&SND.on) tpTheme().then(b=>{ if (!b||off) return; n=AC.createBufferSource(); g=AC.createGain(); const t=AC.currentTime; n.buffer=b; g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(0.3,t+0.25); g.gain.setValueAtTime(0.3,t+T-1.4); g.gain.linearRampToValueAtTime(0,t+T); n.connect(g); g.connect(master); n.start(t); n.stop(t+T+0.1); }).catch(()=>{}); return {stop(){ off=true; if (!n) return; const t=AC.currentTime; g.gain.cancelScheduledValues(t); g.gain.setTargetAtTime(0,t,0.12); try{ n.stop(t+0.8); }catch(e){} }}; }

// ----------------------- when they come on -----------------------
const gbTry=()=>G.after==='try'||G.inTry||G.twoPt;   // a touchdown finishes its try first
{ const _t=toPresnap; toPresnap=function(){ const k=gbHas(), a=arguments; if (k&&!CLS&&!WD&&!gbTry()&&!(k==='two'&&P&&P.huddle)&&gbShow(k,()=>_t.apply(this,a))){ G.calling=false; G.pbOpen=false; $('calls').style.display='none'; banner(null); return; } return _t.apply(this,a); }; }
{ const _w=wdNext; wdNext=function(){ if (gbHas()==='two'&&WD&&!WD.end&&WD.state==='post'&&!CLS){ const W_=WD; if (gbShow('two',()=>{ if (WD===W_) _w(); })) return; } const r=_w.apply(this,arguments); if (WD&&WD.state==='pre'&&WD.down>=3) WD.t=-0.7; return r; }; }   // and the building gets a moment to rise before a third down
const gbFree=()=>!CLS&&!PS.on&&!PAUSED&&!PEN&&!TV.on&&!document.hidden&&!($('drvBox')&&$('drvBox').style.display!=='none');
setInterval(()=>{ try{ if (!gbOn()||!gbFree()||WD||!P) return; const n=performance.now(), k=gbHas();
  if (k&&!gbTry()){ if (k==='two'&&P.phase==='presnap'&&!P.kick) return void gbShow(k); if (P.phase==='dead'&&bannerShown&&n-deadReal>1300&&!dsHold()) return void gbShow(k,()=>{ if (P.phase==='dead'&&!callable()&&!G.calling&&!CLS) afterOurPossession(); else if (k==='half'){ G.calling=false; G.pbOpen=false; toPresnap(); } }); }
  // nobody has to tap to keep the game going: after a return, a try or a change of possession it moves on by itself, as it already did after an ordinary play
  if (P.phase==='dead'&&bannerShown&&!callable()&&!G.calling&&!TDC&&!k&&n-deadReal>(P.result&&P.result.drv?4600:3400)&&BRK.P!==P.result){ BRK.P=P.result; afterOurPossession(); } }catch(e){ if (!BRK.err){ BRK.err=1; console.error(e); } } },110);

// ----------------------- nobody stands still -----------------------
// After a return or a kick, both sides head for the middle of the field where they'll huddle. When it's over they cross over and shake hands.
{ const _t=tdTick; tdTick=function(dt){ const o=_t.apply(this,arguments); try{ if (P.phase!=='dead'||WD||TDC||PAUSED||P.huddle||!bannerShown||DEMO||TUT||P.kick&&P.kick.view==='fg') return o; const s=(performance.now()-deadReal)/1000, A=[...P.ol,P.qb,...P.recs], B=P.def, y0=clamp(Number.isFinite(P.result&&P.result.spot)?P.result.spot:P.los,8,92); if (s<1.2) return o;
    if (G.final){ if (P.result&&P.result.type==='td') return o; const n=Math.max(A.length,B.length); A.forEach((p,i)=>gbGo(p,...gbSpot(i,n,y0,-0.55),dt,s-1.2-(i%4)*0.35)); B.forEach((p,i)=>gbGo(p,...gbSpot(i,n,y0,0.55),dt,s-1.2-(i%3)*0.4)); }
    else for (const [L,d] of [[A,-4.5],[B,4.5]]) L.forEach((p,i)=>{ if ((p===P.carrier||p===P.tackler||P.gang&&P.gang.includes(p))&&s<2) return; const a=i/L.length*Math.PI*2; gbGo(p,CFG.mid+Math.cos(a)*2.2,y0+d+Math.sin(a)*1.5,dt,s-1.2-(i%4)*0.12); });
  }catch(e){ if (!BRK.err){ BRK.err=1; console.error(e); } } return o; }; }
const gbGo=(p,x,y,dt,t)=>{ if (p&&t>0) hudStep(p,x,y,dt); };
const gbSpot=(i,n,y0,d)=>{ const r=i%3, c=Math.floor(i/3); return [CFG.mid-9+c*(18/Math.max(1,Math.ceil(n/3)-1))+r*0.8,clamp(y0-6+r*6+(c%2)*1.6,4,96)+d]; };

// ----------------------- small things -----------------------
// the playbook from the last game (or the menu) doesn't show until there has been a coin toss
{ const _u=updHUD; updHUD=function(){ const r=_u.apply(this,arguments); $('calls').style.visibility=G&&!G.tossed&&!DEMO&&!TUT?'hidden':''; return r; }; }
// the thumb hints are for a player's first two games, not every game
{ const _z=drawZoneHints; let n=0; try{ n=+localStorage.getItem('dime.hints')||0; }catch(e){} const _c=coinToss; let g=null; coinToss=function(){ const r=_c.apply(this,arguments); if (G!==g&&G.tossed&&!DEMO&&!TUT){ g=G; n++; try{ localStorage.setItem('dime.hints',n); }catch(e){} } return r; }; drawZoneHints=function(){ if (n<=2||TUT) return _z.apply(this,arguments); }; }
// the sky behind the touchdown close-up is the sky over this game. Called from tvBack in soul/tv.js; a quick game stays under its evening sky
function gbSky(g,S,y){ const k=pwNow(), im=k&&pwImg(k+'b'); if (!im||!im.complete||!im.naturalWidth){ g.fillStyle='#221d38'; g.fillRect(0,0,S.w,S.h); return; } const C=PW_SKY[k], sh=im.naturalHeight*C[4]; g.fillStyle=C[3]; g.fillRect(0,0,S.w,S.h); const s=Math.max(S.w*1.15/im.naturalWidth,y/sh); g.drawImage(im,0,0,im.naturalWidth,sh,(S.w-im.naturalWidth*s)/2,Math.min(0,y-sh*s),im.naturalWidth*s,sh*s); }
