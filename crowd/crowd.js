// ======================= WHOSE CROWD IS IT =======================
// The game asks for a cheer when something is good for you and a groan when it is bad. That is only true in your building.
// Here every reaction is turned into what this stadium would do, the noise under the play follows who has the ball, and the other team's
// plays get the whistle, the hit and the reaction yours always had. Season games only change sides; a quick game is played in your building.
const HC={as:'us',hush:false,mute:0,badAt:-9,badL:0,lv:0,g:null,b0:null,pre:null,why:''};
const hcOn=()=>!DEMO&&!TUT&&!!G&&!!P&&!!G.tossed&&!PS.on&&!CLS&&!(typeof HLR!=='undefined'&&HLR)&&$('season').style.display==='none';
const hcMine=()=>!(MATCH.season&&MATCH.home)||MATCH.home.ab===MATCH.us.ab;
{ const _c=SFX.cheer, _g=SFX.groan;
  const glad=l=>_c.call(SFX,l), sad=l=>{ const t=AC?AC.currentTime:0; if (l<0.45||t-HC.badAt<2.6&&l<=HC.badL+0.05) return; HC.badAt=t; HC.badL=l; _g.call(SFX,l); };   // one disappointment at a time, and none for a short gain
  // the few who made the trip, theirs or yours: a thin cheer from one corner while the building groans
  const few=l=>{ if (!AC||!SND.on||!CR.buf.cheer||l<0.8) return; const s=AC.createBufferSource(), f=AC.createBiquadFilter(), g=AC.createGain(), t=AC.currentTime+0.12; s.buffer=CR.buf.cheer; s.playbackRate.value=1.05; f.type='bandpass'; f.frequency.value=1500; f.Q.value=0.6; g.gain.value=0.16*Math.min(1.3,l); s.connect(f); f.connect(g); if (AC.createStereoPanner){ const p=AC.createStereoPanner(); p.pan.value=0.55; g.connect(p); p.connect(master); } else g.connect(master); s.start(t); };
  const go=(ok,l)=>{ if (ok) return glad(l); sad(l); few(l); };   // ok: this building likes it
  HC.go=go;
  const ask=(good,l)=>{ if (!hcOn()) return good?_c.call(SFX,l):_g.call(SFX,l); if (HC.mute) return; const us=HC.as==='us'?good:HC.as==='off'?good===!WD:null; return go(us==null?good:us===hcMine(),l); };
  SFX.cheer=function(l=1){ return ask(true,l); }; SFX.groan=function(l=1){ return ask(false,l); }; }
// who a sound is about: 'us' is the default, 'off' means whoever has the ball, 'lit' means it was already worked out for this stadium
const hcAs=(as,f)=>function(){ const o=HC.as; HC.as=as; try{ return f.apply(this,arguments); } finally{ HC.as=o; } };
juiceEvents=hcAs('off',juiceEvents); wdNext=hcAs('lit',wdNext);
{ const _t=tvCut, lit=hcAs('lit',tvCut); tvCut=function(S){ return (S&&S.opp?lit:_t).apply(this,arguments); }; }
// ---- the noise under the play ----
// Your ball at home: they hush for you, most of all on third down. Anybody else's ball: they get up, more with every down.
function hcWant(){ const ph=P.phase, w=!!WD, d=w?WD.down:G.down, home=hcMine(), theirBall=w?home:!home;   // the crowd's team is on defense
  if (P.kick||G.special||G.inTry||WD&&(WD.state==='kick'||WD.state==='kneel')) return null; const set=ph==='presnap'&&!(G.calling||G.pbOpen), play=ph==='live'||ph==='air';
  const gap=Math.abs(G.score-G.opp), late=(G.qtr===2||G.qtr>=4)&&G.clock<=120, deep=(w?WD.yl:G.los)>=80;
  if (!theirBall) return set||play?(d>=3?0.055:0.09):null;
  let v=[0,0.16,0.22,0.62,0.78][d]||0.16; if (deep) v+=0.12; if (G.qtr>=4&&gap<=8) v+=0.12; if (late&&gap<=16) v+=0.08; v=Math.min(1,v);
  return -(set||play?v:ph==='run'?v*0.6:G.calling||G.pbOpen||ph==='dead'&&w?v*0.45:0); }   // negative: loud, as a share of full voice
function hcLoop(b,a,z,x){ const r=b.sampleRate, i0=Math.floor(a*r), n=Math.floor((z-a)*r), k=Math.floor(x*r), o=AC.createBuffer(b.numberOfChannels,n,r); for (let c=0;c<b.numberOfChannels;c++){ const s=b.getChannelData(c), t=o.getChannelData(c); for (let i=0;i<n;i++){ const u=i/k; t[i]=i<k?s[i0+i]*Math.sin(u*Math.PI/2)+s[i0+n+i]*Math.cos(u*Math.PI/2):s[i0+i]; } } return o; }   // the end runs into the start, so it never clicks
function hcVoice(){ if (HC.g||!AC||!CR.buf.roar||!CR.buf.roar2) return; const g=HC.g=AC.createGain(), f=HC.f=AC.createBiquadFilter(); g.gain.value=0; f.type='lowpass'; f.frequency.value=2600; f.connect(g); g.connect(master); for (const [n,a,z,r] of [['roar',0.7,4.4,0.94],['roar2',1.1,4.9,0.9]]){ const s=AC.createBufferSource(); s.buffer=hcLoop(CR.buf[n],a,z,0.7); s.loop=true; s.playbackRate.value=r; s.connect(f); s.start(0,Math.random()*2); } }   // two loops of different length, so the pattern doesn't show
{ const _j=juiceTick; juiceTick=function(){ const r=_j.apply(this,arguments); if (!AC||!crowdG) return r; hcVoice(); const on=hcOn(), v=on?hcWant():null, t=AC.currentTime; HC.lv=v||0;
    if (on&&!WD&&hcMine()&&P.phase==='presnap'&&!P.kick) JU.stompT=0;   // nobody stamps their feet while their own quarterback is talking
    if (v>0) crowdG.gain.setTargetAtTime(v,t,0.45); else if (v<0) crowdG.gain.setTargetAtTime(Math.max(0.19+0.36*JU.hype*JU.hype,0.2+0.18*-v),t,0.35);
    if (HC.g){ const loud=v<0?-v:0; HC.g.gain.setTargetAtTime(0.42*loud*loud,t,loud*loud*0.42>HC.g.gain.value?0.7:0.5); HC.f.frequency.setTargetAtTime(1800+2600*loud,t,0.5); } return r; }; }
// ---- your plays: a third-down stop is a moment, for one side or the other ----
{ const _a=applyResult; applyResult=function(){ HC.pre={d:G.down,fd:G.fd,los:G.los,kick:!!(P&&P.kick)}; return _a.apply(this,arguments); }; }
{ const _e=endJuice; endJuice=function(r,msg){ const o=_e.apply(this,arguments), q=HC.pre; HC.pre=null; try{ if (q&&!q.kick&&q.d>=3&&r&&/^(tackle|inc)$/.test(r.type)&&!r.kept&&!G.twoPt&&hcOn()){ const got=r.type==='tackle'&&Number.isFinite(r.spot)&&r.spot>=q.fd; if (!got) HC.go(!hcMine(),1); else if (r.spot-q.los<20) HC.go(hcMine(),0.8); } }catch(e){ console.error(e); } return o; }; }
// ---- their plays: whistle, hit, reaction ----
{ const _r=wdResolve; wdResolve=function(){ const W_=WD, r=P.result, q=W_&&{n:W_.n,yl:W_.yl,d:W_.down,fd:W_.fd}; if (!W_||!r) return _r.apply(this,arguments); let o; const m=HC.mute; HC.mute=1; try{ o=_r.apply(this,arguments); } finally{ HC.mute=m; }
    try{ if (W_.n===q.n){ if (W_.state==='flag'&&HC.flagP!==P){ HC.flagP=P; SFX.whistle(0.15); } return o; }   // a flag: the reaction waits for the call
      if (HC.flagP!==P){ SFX.whistle(0.15); hcHit(r); } if (!hcOn()) return o; const g=r.type==='tackle'||r.type==='sack'?Math.round((Number.isFinite(r.spot)?r.spot:q.yl)-q.yl):0, first=q.yl+g>=q.fd, e=W_.end; let s=0;   // s: how good for them, down to how bad
      if (r.type==='td') s=1.3; else if (e==='int'||e==='fumble'||e==='pick6'||e==='safety') s=-1.3; else if (r.type==='sack') s=-1.1; else if (e==='downs') s=-1.3; else if (q.d>=3&&!first&&!r.kept) s=-1; else if (r.type==='inc') s=-0.5; else if (g>=20) s=1.1; else if (q.d>=3&&first) s=0.8; else if (g>=8||first) s=0.55; else if (g<=0) s=-0.5; else s=0.25;
      HC.go((s>0)!==hcMine(),Math.abs(s)); }catch(err){ if (!HC.err){ HC.err=1; console.error(err); } } return o; }; }
// how hard: the same hits your own plays make
function hcHit(r){ if (r.type==='sack') return SFX.thud(1.3); if (!/^(tackle|int|fumble)$/.test(r.type)||r.big==='OUT OF BOUNDS') return; const k=P.tk&&P.tk.k; SFX.thud(P.caught?(P.tackleKind==='front'?0.9:0.6):0.7); if (k==='big'){ SFX.slap(); SFX.thud(1.35); } else if (k==='goal') SFX.thud(1.2); else if (k==='gang') SFX.thud(0.9); else if (k==='shove') SFX.slap(); }
{ const _k=wdKneel; wdKneel=function(){ const r=_k.apply(this,arguments); try{ SFX.whistle(); }catch(e){} return r; }; }
