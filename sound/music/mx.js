// ======================= THE SOUNDTRACK: 8-bit trap, one tune everywhere =======================
// menu: home, pause and after a win. office: running the club. day: the pregame show and the toss. tape: highlights. Stings answer the big plays.
MUS.cur=null; MUS.buf={}; MUS.party=0; MUS.until=0;
const mxDec=async b64=>{ const b=atob(b64), u=new Uint8Array(b.length); for (let i=0;i<u.length;i++) u[i]=b.charCodeAt(i); return new Promise((ok,no)=>{ const p=AC.decodeAudioData(u.buffer,ok,no); if (p&&p.catch) p.catch(no); }); };
const inHub=()=>$('season').style.display!=='none'&&SZ.screen!=='home';
function musWant(){ if (PS.on||CLS&&CLS.kind==='intro'||$('toss').style.display==='flex') return 'day'; if (!inHub()) return 'menu'; const n=performance.now(); if (MUS.party){ MUS.party=0; MUS.until=n+TRK.menu[0]*1000; } return n<MUS.until?'menu':'office'; }
async function mxBuf(k){ if (MUS.buf[k]) return MUS.buf[k]; const b=await mxDec(TRK[k][1]); MUS.buf[k]=b; const have=Object.keys(MUS.buf); if (have.length>2) for (const q of have) if (q!==k&&q!==(MUS.cur&&MUS.cur.k)){ delete MUS.buf[q]; break; } return b; }   // phones: never more than a couple unpacked at once
musStart=async function(){ if (!MUS.on||!SND.on||MUS.load) return; audioInit(); if (!AC||document.hidden) return; mxStings(); const [l]=musScene(); if (!l&&!MUS.cur) return; const k=l?musWant():MUS.cur.k; if (MUS.cur&&MUS.cur.k===k) return;
  MUS.load=(async()=>{ const buf=await mxBuf(k), old=MUS.cur, t=AC.currentTime; if (old){ old.g.gain.cancelScheduledValues(t); old.g.gain.setTargetAtTime(0,t,0.14); try{ old.n.stop(t+0.9); }catch(e){} }
    const n=AC.createBufferSource(), f=AC.createBiquadFilter(), g=AC.createGain(); n.buffer=buf; if (k!=='day'){ n.loop=true; n.loopStart=0.4; n.loopEnd=0.4+TRK[k][0]; } f.type='lowpass'; f.Q.value=0.5; f.frequency.value=musScene()[1]; g.gain.value=0; n.connect(f); f.connect(g); g.connect(master); n.start(t+0.05,0.4); MUS.node=n; MUS.f=f; MUS.g=g; MUS.cur={k,n,g}; musMix(); })();
  try{ await MUS.load; }catch(e){ console.error(e); MUS.on=false; } MUS.load=null; };
MUS.vol=0.46; setInterval(()=>{ if (AC&&AC.state==='running') musStart(); },300);
// ---- stings
const STB={}; let STL=null;
function mxStings(){ if (STL||!AC) return; STL=(async()=>{ for (const k in STG) try{ STB[k]=await mxDec(STG[k]); }catch(e){} })(); }
function sting(k,delay=0,v=0.55){ if (!AC||!SND.on||DEMO||!STB[k]) return false; const n=AC.createBufferSource(), g=AC.createGain(); n.buffer=STB[k]; g.gain.value=v; n.connect(g); g.connect(master); n.start(AC.currentTime+delay); (window.MX_LOG=window.MX_LOG||[]).push(k); if (window.MX_LOG.length>40) window.MX_LOG.shift(); return true; }
let JR=null; { const _h=SFX.horn, _c=SFX.chime;
  SFX.horn=function(){ const k=JR&&(JR.type==='td'?'td':JR.type==='fg'?'fg':null); if (!k) return _h.apply(this,arguments); if (k==='td'&&clTD('horn')&&STB.td){ _h.apply(this,arguments); return sting(k,1.5); } return sting(k,0.05)||_h.apply(this,arguments); };   // a horn you paid for still blows first
  SFX.chime=function(){ return sting('first',0,0.45)||_c.apply(this,arguments); }; }
{ const _e=endJuice; endJuice=function(r){ JR=r||null; try{ return _e.apply(this,arguments); } finally{ JR=null; if (r&&(r.type==='int'||r.type==='fumble'||r.lost)) sting('bad',0.35,0.5); else if (r&&r.retTD) sting(P.kick&&/^(kr|pr)$/.test(P.kick.kind)?'td':'bad',0.1); } }; }
const MXF=new WeakSet(); { const _b=banner; banner=function(r,x){ const y=_b.apply(this,arguments); if (r&&x==='FINAL'&&!DEMO&&!MXF.has(G)){ MXF.add(G); const d=r.type==='td'?4.4:0.5; if (G.score>G.opp){ sting('win',d); MUS.party=1; } else if (G.score<G.opp) sting('loss',d,0.5); } return y; }; }
{ const _c=critSound; critSound=function(){ return sting('unlock',0,0.45)||_c.apply(this,arguments); }; }
{ const _s=clScene; clScene=function(k){ const r=_s.apply(this,arguments); if (r&&k==='built') sting('win',0.2,0.5); return r; }; }
