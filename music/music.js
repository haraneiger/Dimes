// ======================= THEME MUSIC: the Dudefest groove (original trance, D minor, 146 bpm, a 32-bar loop) =======================
// Full in the menus, low and muffled when you pause or call the toss, like it's on the stadium speakers during cutaways, gone while you play.
const MUS={on:true, vol:0.3, node:null, g:null, f:null, load:null, k:0};
try{ MUS.on=localStorage.getItem('dime.music')!=='off'; }catch(e){}
function musOn(){ try{ return MUS.on; }catch(e){} try{ return localStorage.getItem('dime.music')!=='off'; }catch(e){ return true; } }   // the home screen first draws before the line above has run
function musScene(){ // [level, brightness in Hz] for whatever is on screen
  if (document.hidden) return [0,18000];
  if (typeof CLS!=='undefined' && CLS && $('season').style.display==='none') return [0.8,3200];
  if ($('season').style.display!=='none') return [1,18000];
  if (typeof TUT!=='undefined' && TUT) return [0,900];
  if (PAUSED || $('toss').style.display==='flex') return [0.5,900];
  return [0,900]; }
async function musStart(){ if (!MUS.on || !SND.on || MUS.node || MUS.load) return; audioInit(); if (!AC) return;
  MUS.load=(async()=>{ const b=atob(THEME_SRC.split(',')[1]), u=new Uint8Array(b.length); for (let i=0;i<u.length;i++) u[i]=b.charCodeAt(i);
    const buf=await new Promise((ok,no)=>{ const p=AC.decodeAudioData(u.buffer,ok,no); if (p&&p.catch) p.catch(no); });
    const n=AC.createBufferSource(), LEAD=0.4, BAR=4*60/146; n.buffer=buf; n.loop=true; n.loopStart=LEAD; n.loopEnd=LEAD+32*BAR;   // loop on the bar line, not the file's edges: no gap
    MUS.f=AC.createBiquadFilter(); MUS.f.type='lowpass'; MUS.f.Q.value=0.5; MUS.f.frequency.value=18000; MUS.g=AC.createGain(); MUS.g.gain.value=0;
    n.connect(MUS.f); MUS.f.connect(MUS.g); MUS.g.connect(master); n.start(AC.currentTime+0.05,LEAD); MUS.node=n; musMix(); })();
  try{ await MUS.load; }catch(e){ console.error(e); MUS.on=false; } MUS.load=null; }
function musMix(){ if (!MUS.node) return; const [l,hz]=musScene(), v=MUS.on&&SND.on?l*MUS.vol:0, t=AC.currentTime;
  MUS.g.gain.setTargetAtTime(v,t,v>0?0.35:0.22); MUS.f.frequency.setTargetAtTime(hz,t,0.25); MUS.k=v; }
setInterval(musMix,150);
// phones only allow sound after a touch, so the first tap anywhere starts it
for (const ev of ['pointerup','click','keydown']) document.addEventListener(ev,()=>{ if (AC && AC.state!=='running' && !document.hidden) try{ AC.resume(); }catch(e){} musStart(); },{capture:true,passive:true});
document.addEventListener('visibilitychange',()=>{ if (!AC) return; try{ if (document.hidden) AC.suspend(); else AC.resume(); }catch(e){} });   // silent the moment you leave the app
function musToggle(){ MUS.on=!MUS.on; try{ localStorage.setItem('dime.music',MUS.on?'on':'off'); }catch(e){} musStart(); musMix(); }
ACT.music=()=>{ musToggle(); szRender(); };
{ const _op=openPause; openPause=function(){ const r=_op.apply(this,arguments), o=document.querySelector('#pauseBox .popt'); if (o && !o.querySelector('.pmus')){ const b=document.createElement('button'); b.className='pbz pmus'; const lab=()=>{ b.innerHTML='Music: <b>'+(MUS.on?'On':'Off')+'</b>'; }; lab(); b.onclick=()=>{ musToggle(); lab(); }; o.appendChild(b); } return r; }; }
