// ======================= THE CLUB: what Dime bucks buy =======================
// Money never buys player ratings. It buys the building, the field, the uniforms and the show.
// The club (and its cash) belongs to the team, not the season: start a new season with the same team and it's all still there.
const CL_LV=[null,
  {n:'Small stand',  t:'Field',   cap:24000, gate:180, cost:0,    d:'One low stand and a lot of sky.'},
  {n:'Full bowl',    t:'Field',   cap:42000, gate:260, cost:1500, d:'Stands wrap the field. Light towers go up.'},
  {n:'Double deck',  t:'Stadium', cap:61000, gate:350, cost:2500, d:'A second deck and a video board.'},
  {n:'Big board',    t:'Stadium', cap:74000, gate:450, cost:4000, d:'Suites, LED ribbon boards and a giant screen.'},
  {n:'Landmark',     t:'Stadium', cap:90000, gate:600, cost:7000, d:'Three decks under a lit roof. The loudest place in the league.'}];
const CL_ITEMS={
  ez:  {n:'End zones', list:[['name','Team name',0],['stripes','Racing stripes',200],['checker','Checkerboard',350],['chevron','Chevrons',350],['night','Blackout',500]]},
  mid: {n:'Midfield',  list:[['shield','Team shield',0],['big','Giant shield',300],['ring','Painted ring',450]]},
  turf:{n:'Grass',     list:[['classic','Classic cut',0],['wide','Wide bands',150],['checker','Checker cut',300],['deep','Deep green',400],['team','Team-colour turf',1200]]},
  kit: {n:'Uniforms',  list:[['home','Standard',0],['alt','Alternate',400],['white','Whiteout',400],['black','Blackout',600],['throw','Throwback',800]]},
  td:  {n:'Touchdowns',list:[['towels','Towel wave',250,'Fans swing towels all game.'],['horn','Train horn',300,'Replaces the standard horn when you score.'],['fire','Fireworks show',600,'Goes up over the stadium.'],['flames','Flame jets',900,'Fire from the back of both end zones.']]}};
const CL_DEF={ez:'name',mid:'shield',turf:'classic',kit:'home'};
const clRGB=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16)), clHex=a=>'#'+a.map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,'0')).join('');
const clMix=(a,b,t)=>{ const A=clRGB(a), B=clRGB(b); return clHex(A.map((v,i)=>v+(B[i]-v)*t)); };
const clLum=h=>{ const [r,g,b]=clRGB(h); return 0.3*r+0.59*g+0.11*b; };
const clDist=(a,b)=>{ const A=clRGB(a), B=clRGB(b); return Math.hypot(A[0]-B[0],A[1]-B[1],A[2]-B[2]); };
const clHash=s=>{ let h=7; for (const c of String(s)) h=(h*31+c.charCodeAt(0))>>>0; h=Math.imul(h^(h>>>13),0x5bd1e995)>>>0; return (h^(h>>>15))>>>0; };
const clRng=seed=>{ let s=seed>>>0||1; return ()=>{ s=(s+0x6D2B79F5)>>>0; let t=Math.imul(s^(s>>>15),1|s); t=(t+Math.imul(t^(t>>>7),61|t))^t; return ((t^(t>>>14))>>>0)/4294967296; }; };

// ---- the club record: one per team, shared by every season you play with them ----
const CLUBS={};
const clKey=ab=>'dime.club.'+ab;
function clLoad(ab){ if (CLUBS[ab]!==undefined) return CLUBS[ab]; let c=null; try{ c=JSON.parse(localStorage.getItem(clKey(ab))||'null'); }catch(e){} return CLUBS[ab]=c; }
function clStore(ab){ try{ localStorage.setItem(clKey(ab),JSON.stringify(CLUBS[ab])); }catch(e){} }
function clMake(ab,cash){ CLUBS[ab]={v:1,cash,lv:1,own:[],on:{...CL_DEF},td:{},done:null}; clStore(ab); return CLUBS[ab]; }
const clMine=()=>SEASON&&SEASON.me?clLoad(SEASON.me):null;
// every other team has a building too: fixed by the team, so a road trip always looks like that place
function clRival(ab){ const h=clHash(ab), r=h%10; return {rival:true, lv:r<3?2:r<7?3:r<9?4:5, own:[], td:{}, on:{ez:['name','name','stripes','checker','chevron','name','night'][(h>>>5)%7], mid:(h>>>9)%4===0?'big':'shield', turf:['classic','classic','wide','classic','checker','deep'][(h>>>12)%6], kit:'home'}}; }
const clubFor=ab=>SEASON&&ab===SEASON.me?(clMine()||clMake(ab,1000)):clRival(ab);
function clHome(){ if (!MATCH.season || !MATCH.home || (typeof DEMO!=='undefined'&&DEMO)) return null; const ab=MATCH.home.ab; return {t:MATCH.home, c:clubFor(ab), mine:!!SEASON&&ab===SEASON.me}; }
const clStadium=(t,c)=>teamBy(t.ab).name.replace(/s$/,'')+' '+CL_LV[c.lv].t;

// ---- one wallet: the season's wallet and the club's bank are the same money ----
function clAttach(S){ if (!S||!S.me) return; S.wallet=S.wallet||{cash:MK_BANK,pos:{},log:[]}; let c=clLoad(S.me);
  if (!c) c=clMake(S.me,S.wallet.cash);
  else if (!S.clubbed) c.cash=Math.max(c.cash,S.wallet.cash);          // a season from before clubs existed
  const d=c.cash-S.wallet.cash; S.wallet.cash=c.cash; S.wallet.base=(S.wallet.base??MK_BANK)+d; 
  if (!S.clubbed){ S.clubbed=1; S.gates={}; for (const [k] of clHomeGames(S)) S.gates[k]=0; clStore(S.me); } }   // games already in the book aren't paid again
function clMove(S,v){ S.wallet.cash=Math.round((S.wallet.cash+v)*100)/100; S.wallet.base=(S.wallet.base??MK_BANK)+v; }   // gate money and purchases aren't betting profit
function clHomeGames(S){ const out=[]; for (let w=0;w<S.weeks.length;w++){ const g=myGame(S,w); if (g&&g.hs!=null&&g.h===S.me) out.push(['w'+w,g,false]); }
  if (S.playoffs) S.playoffs.rounds.forEach((R,r)=>{ if (r===3) return; const g=(R||[]).find(g=>g.h===S.me&&g.hs!=null); if (g) out.push(['p'+r,g,true]); }); return out; }
function clCrowd(S,c,key){ const r=recordOf(S,S.me), f=clamp(0.72+(r.gp?(r.pct-0.5)*0.36:0)+(clHash(key+S.seed)%60)/1000,0.5,1); return {f, n:Math.round(CL_LV[c.lv].cap*f)}; }
function clSettle(S){ if (!S.clubbed) return; const c=clLoad(S.me); if (!c) return; S.gates=S.gates||{};
  for (const [k,g,po] of clHomeGames(S)){ if (S.gates[k]!=null) continue; const cr=clCrowd(S,c,k), sim=S.gatePlayed!==k;
    const v=Math.round((CL_LV[c.lv].gate*cr.f+(g.hs>g.as?60:0))*(po?2:1)*(sim?0.5:1)/5)*5; S.gates[k]=v; clMove(S,v); S.lastGate={k,v,n:cr.n,sim}; } }
{ const _ns=newSeason; newSeason=function(ab){ const S=_ns.apply(this,arguments); let c=clLoad(ab); if (!c) c=clMake(ab,MK_BANK);
    if (c.done){ c.cash=Math.max(c.cash,MK_BANK); c.done=null; clStore(ab); }                 // finish a season broke and the owner tops you up
    S.wallet={cash:c.cash,pos:{},log:[],base:c.cash}; S.clubbed=1; S.gates={}; return S; }; }
{ const _ls=loadSeason; loadSeason=function(){ const S=_ls.apply(this,arguments); try{ clAttach(S); }catch(e){ console.error(e); } return S; }; }
{ const _ss=saveSeason; saveSeason=function(S){ try{ if (S&&S.clubbed&&S.wallet){ clSettle(S); const c=clLoad(S.me); if (c){ c.cash=S.wallet.cash; if (S.phase==='done') c.done=S.seed; clStore(S.me); } } }catch(e){ console.error(e); } return _ss.apply(this,arguments); }; }
{ const _sf=seasonFinal; seasonFinal=function(){ const S=S_(), M=MATCH.game; if (S&&M) S.gatePlayed=M.po?'p'+M.round:'w'+M.week; return _sf.apply(this,arguments); }; }
const clGateLine=(S,k)=>{ const L=S&&S.lastGate; return L&&L.k===k&&L.v ? '<div class="clGate"><b>+'+fmtD(L.v)+'</b><span>gate · '+L.n.toLocaleString('en-US')+' fans'+(L.sim?' · half pay when simmed':'')+'</span></div>' : ''; };
{ const _sr=showResult; showResult=function(w){ _sr.apply(this,arguments); const h=clGateLine(S_(),'w'+w); if (h&&SZ.modal){ SZ.modal.html+=h; szRender(); } }; }
{ const _sp=showPoResult; showPoResult=function(g,rd){ _sp.apply(this,arguments); const h=clGateLine(S_(),'p'+rd); if (h&&SZ.modal){ SZ.modal.html+=h; szRender(); } }; }

// ---- uniforms ----
function clKit(t,id){ const a=t.c1, b=t.c2;
  if (id==='alt')   return clLum(b)>215 ? {jersey:clMix(a,'#8fc3ff',0.42),helmet:b} : {jersey:b,helmet:a};
  if (id==='white') return {jersey:'#f1f1ee',helmet:clLum(a)>225?b:a};
  if (id==='black') return {jersey:'#17181d',helmet:clLum(b)<40?a:b};
  if (id==='throw') return {jersey:clMix(a,'#b0764a',0.42),helmet:'#e9dfc4'};
  return {jersey:a,helmet:b}; }
{ const _kf=kitsFor; kitsFor=function(us,them){ const c=MATCH.season&&SEASON&&us.ab===SEASON.me?clMine():null; if (!c||c.on.kit==='home') return _kf.apply(this,arguments);
    const U=clKit(us,c.on.kit), opts=[{jersey:them.c1,helmet:them.c2},{jersey:them.c2,helmet:them.c1},{jersey:'#eeeeee',helmet:them.c1},{jersey:clMix(them.c1,'#000000',0.35),helmet:them.c2}];
    return {U, T:opts.find(o=>clDist(o.jersey,U.jersey)>=120)||opts.slice().sort((x,y)=>clDist(y.jersey,U.jersey)-clDist(x.jersey,U.jersey))[0]}; }; }

// ---- the field ----
function clEZ(side){ const H=clHome(); if (!H){ const t=side?MATCH.them:MATCH.us; return {c:t.c1,n:t.name,st:null}; } return {c:H.c.on.ez==='night'?'#12151d':H.t.c1, n:H.t.name, st:H.c.on.ez, t:H.t}; }
function clEZCanvas(t,st,W,HH){ const c=document.createElement('canvas'); c.width=W; c.height=HH; const g=c.getContext('2d'), A=t.c1, B=clDist(t.c2,A)<70?'#ffffff':t.c2, k=HH/206;
  g.fillStyle=st==='night'?'#12151d':A; g.fillRect(0,0,W,HH);
  if (st==='stripes'){ g.fillStyle=B; for (const e of [0,1]) for (let i=0;i<4;i++){ const x=e?W-(26+i*44)*k:(26+i*44)*k, s=e?-1:1; g.beginPath(); g.moveTo(x,HH); g.lineTo(x+s*22*k,HH); g.lineTo(x+s*92*k,0); g.lineTo(x+s*70*k,0); g.fill(); } }
  else if (st==='checker'){ const n=5, q=HH/n; g.fillStyle=clMix(A,B,0.85); for (let i=0;i*q<W;i++) for (let j=0;j<n;j++) if ((i+j)%2===0){ const d=Math.abs(i*q+q/2-W/2)/(W/2); if (d>0.62||j===0||j===n-1) g.fillRect(i*q,j*q,q+0.5,q+0.5); } }
  else if (st==='chevron'){ g.strokeStyle=B; g.lineWidth=16*k; for (const e of [0,1]) for (let i=0;i<4;i++){ const x=e?W-(34+i*46)*k:(34+i*46)*k, s=e?-1:1; g.beginPath(); g.moveTo(x,-10); g.lineTo(x+s*52*k,HH/2); g.lineTo(x,HH+10); g.stroke(); } }
  else if (st==='night'){ g.strokeStyle=B; g.lineWidth=7*k; g.strokeRect(14*k,14*k,W-28*k,HH-28*k); }
  const nm=t.name.toUpperCase(); let fs=142*k; g.font='400 '+fs+'px Bungee,sans-serif'; try{ g.letterSpacing=(12*k)+'px'; }catch(e){}
  const mw=(st==='name'||st==='night'?0.86:0.6)*W, w=g.measureText(nm).width; if (w>mw){ fs*=mw/w; g.font='400 '+fs+'px Bungee,sans-serif'; }
  g.textAlign='center'; g.textBaseline='middle'; g.lineJoin='round';
  if (st==='checker'){ g.lineWidth=30*k; g.strokeStyle=A; g.strokeText(nm,W/2,HH/2+8*k); }
  g.lineWidth=12*k; g.strokeStyle=st==='night'?B:'#ffffff'; g.strokeText(nm,W/2,HH/2+8*k); g.fillStyle=st==='night'?'#12151d':(clLum(A)>205?B:A); g.fillText(nm,W/2,HH/2+8*k); return c; }
function clPaintEZ(side){ const z=clEZ(side); if (!z.st){ const nm=z.n.toUpperCase(); return side?drawGroundRot(endzoneDecal(nm,z.c,true),101.6,108.4,47,6.3):drawGroundRot(endzoneDecal(nm,z.c,false),-8.4,-1.6,47,6.3); }
  const d=decal('clez'+z.t.ab+z.st+side,1120,206,(g,w,h)=>{ if (side){ g.translate(w,h); g.rotate(Math.PI); } g.drawImage(clEZCanvas(z.t,z.st,w,h),0,0); });
  if (side) drawGroundRot(d,100.1,109.9,CFG.fieldW-0.1,0.1); else drawGroundRot(d,-9.9,-0.1,CFG.fieldW-0.1,0.1); }
function clTurfCols(t,id){ if (id==='deep') return ['#2f7a45','#246638']; if (id==='team'){ const sat=h=>rgb2hsv(...clRGB(h).map(x=>x/255)), ok=q=>q[1]>0.3&&q[2]>0.15&&!(q[0]>22&&q[0]<68), q=[sat(t.c1),sat(t.c2)].find(ok); if (!q) return ['#56585f','#484a51'];   /* gold would hide the first-down line, so those teams get charcoal */ const s=Math.min(0.62,q[1]*0.8); return [clHex(hsv2rgb(q[0],s,0.56)),clHex(hsv2rgb(q[0],Math.min(0.68,s*1.08),0.47))]; } return ['#5c9442','#3f7d45']; }
function clTurf(y,col){ const H=clHome(); if (!H) return col; const id=H.c.on.turf, C=clTurfCols(H.t,id); return C[(Math.floor(y/(id==='wide'?10:5))%2===0)?0:1]; }
function clMow(yMin,yMax){ const H=clHome(); if (!H||H.c.on.turf!=='checker') return; const n=6, w=CFG.fieldW/n;   // the second pass of the mower, across the first
  for (let i=0;i<n;i+=2) poly([proj(Math.max(0,yMin),i*w),proj(Math.min(100,yMax),i*w),proj(Math.min(100,yMax),(i+1)*w),proj(Math.max(0,yMin),(i+1)*w)],'rgba(255,255,190,0.13)'); }
function clMid(){ const H=clHome(), id=H?H.c.on.mid:'shield', r=id==='big'?6.2:id==='ring'?5.6:3.4;
  if (id==='ring') return drawGround(decal('clring'+H.t.ab,520,520,(g,w,h)=>{ const B=clDist(H.t.c2,H.t.c1)<70?'#ffffff':H.t.c2; g.fillStyle=H.t.c1; g.beginPath(); g.arc(w/2,h/2,252,0,7); g.fill(); g.lineWidth=20; g.strokeStyle='#ffffff'; g.stroke(); g.lineWidth=16; g.strokeStyle=B; g.beginPath(); g.arc(w/2,h/2,206,0,7); g.stroke(); g.imageSmoothingEnabled=false; g.drawImage(midLogo(),w/2-172,h/2-172,344,344); }),50-r,50+r,CFG.mid+r,CFG.mid-r,0.94);
  drawGround(midLogo(),50-r,50+r,CFG.mid+r,CFG.mid-r,0.92); }

// ---- the crowd: one little fan, drawn a few thousand times ----
const CL_SKIN=['#f0c296','#d69a6a','#8c5c3e','#b77a52','#e8b184'], CL_HAIR=['#2a1c18','#5b3a22','#c9a15a','#111419','#8a4b2a'];
function clShirts(t){ const lift=h=>clLum(h)<48?clMix(h,'#8d97b5',0.34):h, a=lift(t.c1), b=lift(t.c2); return clLum(b)>200?[a,a,b,a,a,clMix(a,'#ffffff',0.3),a,b,a,clMix(a,'#0b1020',0.35)]:[a,a,b,a,a,b,'#e9e9ec',b,a,clMix(a,'#0b1020',0.35)]; }
function clFan(g,x,y,sh,sk,hr,pose,towel){ // 5 wide, 8 tall
  g.fillStyle=sh; g.fillRect(x,y+3,5,5); g.fillStyle=sk; g.fillRect(x+1,y,3,3); g.fillStyle=hr; g.fillRect(x+1,y-1,3,1);
  if (pose){ g.fillStyle=sk; g.fillRect(x-1,y-2,1,5); g.fillRect(x+5,y-2,1,5); if (towel){ g.fillStyle=towel; g.fillRect(x+(pose===2?-3:4),y-4,4,2); } }
  else { g.fillStyle='rgba(0,0,0,.22)'; g.fillRect(x,y+6,5,2); } }

// ---- the strip of stands behind the far sideline during play: drawn once per stadium, at the pixel size of the old art ----
const CL_STRIP={}; const CL_STANDS0=ART.stands;
function clStrip(t,lv){ const key=t.ab+lv; if (CL_STRIP[key]) return CL_STRIP[key]; for (const k in CL_STRIP) delete CL_STRIP[k];
  const W0=1360,H0=58,c=document.createElement('canvas'); c.width=W0; c.height=H0; const g=c.getContext('2d'), R=clRng(clHash(t.ab)+lv), sh=clShirts(t), A=t.c1, B=clDist(t.c2,A)<70?'#ffffff':t.c2;
  ['#2c2a55','#3f3764','#5d446f','#86506e','#b25f58','#dd7c42'].forEach((q,i)=>{ g.fillStyle=q; g.fillRect(0,i*6,W0,7); });
  const rows=(top,n,fill,dim)=>{ g.fillStyle='#262d3e'; g.fillRect(0,top-2,W0,n*6+4); for (let r=0;r<n;r++){ g.fillStyle='#323b50'; g.fillRect(0,top+r*6+5,W0,1); }
    for (let r=0;r<n;r++) for (let i=0;i*6<W0;i++){ const x=i*6+(r%2?1:0); if (i%17===0){ g.fillStyle='#525d73'; g.fillRect(i*6,top+r*6+2,6,2); continue; } const q=R(), a=R(), s=R(), h=R(), p=R(); if (q>fill){ g.fillStyle=clMix(A,'#48526a',0.6); g.fillRect(x,top+r*6+3,4,2); continue; }
      clFan(g,x,top+r*6-1,sh[Math.floor(a*sh.length)],CL_SKIN[Math.floor(s*5)],CL_HAIR[Math.floor(h*5)],p<0.12?1:0,null); }
    if (dim){ g.fillStyle='rgba(12,16,34,'+dim+')'; g.fillRect(0,top-2,W0,n*6+4); } };
  if (lv<=2){ for (let x=0;x<W0;){ const w=10+Math.floor(R()*22), h=6+Math.floor(R()*(lv===1?16:9)); g.fillStyle='#2b2748'; g.fillRect(x,30-h,w,h+4); g.fillStyle='#e9b45f'; for (let k=0;k<w*h/40;k++) g.fillRect(x+1+Math.floor(R()*(w-2)),31-h+Math.floor(R()*(h-2)),1,1); x+=w+Math.floor(R()*8); } }   // the town behind it
  const lamp=[];
  const tower=(x,y,w)=>{ g.fillStyle='#4a5265'; g.fillRect(x-1,y+6,3,30); g.fillStyle='#3a4152'; g.fillRect(x-w/2,y,w,7); g.fillStyle='#fff6d0'; for (let i=0;i<w-2;i+=3) for (const j of [1,4]) g.fillRect(x-w/2+1+i,y+j,2,2); lamp.push([x,y+3]); };
  if (lv===1){ g.fillStyle='#5b6577'; g.fillRect(0,34,W0,1); rows(36,2,0.55,0); for (let x=170;x<W0;x+=340) tower(x,8,16); }
  if (lv===2){ for (let x=170;x<W0;x+=340) tower(x,1,26); g.fillStyle='#3a4358'; g.fillRect(0,21,W0,3); rows(25,4,0.93,0); }
  if (lv>=3){ const roof=lv===5; rows(roof?7:lv===4?6:7,3,lv===3?0.88:0.97,roof?0.30:0.38); g.fillStyle='#141a29'; g.fillRect(0,25,W0,6); g.fillStyle=A; g.fillRect(0,26,W0,4);
    if (lv>=4){ g.fillStyle='#0d1220'; g.fillRect(0,25,W0,6); for (let x=2;x<W0;x+=9){ g.fillStyle=R()<0.8?'#ffd98a':'#5a6484'; g.fillRect(x,26,6,3); } g.fillStyle=B; g.fillRect(0,30,W0,1); } else { g.fillStyle=B; for (let x=0;x<W0;x+=34) g.fillRect(x,27,12,2); }
    rows(33,3,0.97,0);
    if (roof){ g.fillStyle='#0b1020'; g.fillRect(0,0,W0,6); g.fillStyle='#55617d'; g.fillRect(0,5,W0,1); for (let x=0;x<W0;x+=12){ g.fillStyle='#fff3c8'; g.fillRect(x+3,2,6,2); lamp.push([x+6,3,1]); } } else for (let x=170;x<W0;x+=340) tower(x,0,30); }
  g.fillStyle='#8d97aa'; g.fillRect(0,48,W0,1); g.fillStyle='#566074'; g.fillRect(0,49,W0,9); g.fillStyle='#434c5e'; for (let x=0;x<W0;x+=40) g.fillRect(x,49,1,9);
  if (lv>=2){ g.fillStyle=A; g.fillRect(0,50,W0,6); g.fillStyle=B; g.fillRect(0,56,W0,1); }
  const o=document.createElement('canvas'); o.width=W0*3; o.height=H0*3; const q=o.getContext('2d'); q.imageSmoothingEnabled=false; q.drawImage(c,0,0,o.width,o.height);
  q.globalCompositeOperation='lighter'; for (const [x,y,s] of lamp){ const r=s?34:120, G=q.createRadialGradient(x*3,y*3,2,x*3,y*3,r); G.addColorStop(0,'rgba(255,214,140,'+(s?0.18:0.42)+')'); G.addColorStop(1,'rgba(255,190,110,0)'); q.fillStyle=G; q.fillRect(x*3-r,y*3-r,r*2,r*2); }
  o.complete=true; o.naturalWidth=o.width; o.naturalHeight=o.height; return CL_STRIP[key]=o; }
function clApply(){ const H=clHome(); try{ ART.stands=H?clStrip(H.t,H.c.lv):CL_STANDS0; }catch(e){ ART.stands=CL_STANDS0; } if (typeof FANS!=='undefined') FANS.list=null; }
{ const _am=applyMatchArt; applyMatchArt=function(){ clApply(); return _am.apply(this,arguments); }; }
// live on top of the strip: the front row in your colours, the LED ribbon, towels, the light show
{ const _df=drawFans; drawFans=function(edge,t){ const H=clHome(); if (H&&H.c.td.towels&&FANS.list&&!FANS.tw){ FANS.list.forEach((f,i)=>{ f.towel=i%5!==1; }); FANS.tw=true; } if (!FANS.list) FANS.tw=false;
    _df(edge,t); if (!H) return; const k=edge/58, lv=H.c.lv, A=H.t.c1, B=clDist(H.t.c2,A)<70?'#ffffff':H.t.c2;
    if (lv<4){ cx.fillStyle='#8d97aa'; cx.fillRect(0,48*k,W,k); cx.fillStyle=lv===1?'#566074':A; cx.fillRect(0,49*k,W,edge+1-49*k); if (lv>1){ cx.fillStyle=B; cx.fillRect(0,55.5*k,W,1.2*k); } }   // the front row stands behind the wall, and the wall doesn't bounce with them
    if (lv>=4){ const y=49*k, h=Math.max(6,8*k), hot=JU.hype>0.6, txt=(WD&&H.mine?'DEFENSE':hot&&H.mine?'LOUD':'HOME OF THE '+teamBy(H.t.ab).name.toUpperCase());
      cx.fillStyle=hot&&!REDUCED&&Math.floor(t*2.4)%2?clMix(A,B,0.25):'#070b16'; cx.fillRect(0,y,W,h); cx.fillStyle=B; cx.fillRect(0,y,W,1); cx.font='400 '+(h*0.86).toFixed(1)+'px Bungee,sans-serif'; cx.textAlign='left'; cx.textBaseline='middle';
      if (FANS.ltx!==txt+h){ FANS.ltx=txt+h; FANS.ltw=cx.measureText(txt).width+h*5; } const w=FANS.ltw, dT=t-(FANS.lt??t); FANS.lt=t; if (!REDUCED&&!TPC.e&&dT>0) FANS.lp=((FANS.lp||0)+Math.min(dT,0.1)*22/w)%1;   // how far along the message is, 0 to 1: the camera zooms, so w changes, and a count of pixels since the page opened would jump with it
      const off=(((FANS.x0||0)-(FANS.lp||0)*w)%w+w)%w-w; cx.fillStyle=clLum(B)>90?B:'#ffffff'; for (let x=off;x<W;x+=w){ cx.fillText(txt,x,y+h/2+0.8); cx.fillRect(x+w-h*2.9,y+h*0.3,h*0.8,h*0.4); } cx.textBaseline='alphabetic'; }
    if (lv===5&&JU.hype>0.7&&!REDUCED){ cx.globalAlpha=0.16*(0.5+0.5*Math.sin(t*5)); cx.fillStyle=B; cx.fillRect(0,0,W,49*k); cx.globalAlpha=1; } }; }

// ---- touchdown extras, at your place only ----
const clTD=id=>{ const H=clHome(); return !!(H&&H.mine&&H.c.td[id]); };
{ const _h=SFX.horn; SFX.horn=function(){ if (!clTD('horn')) return _h.apply(this,arguments); for (const [d,l] of [[0,0.55],[0.72,1.5]]) for (const f of [155.6,185,233.1,277.2,311.1]) tone({f,f1:f*0.985,dur:l,type:'sawtooth',gain:0.045,att:0.04,delay:d}); }; }
const CLF={t:0};
function clJet(g,x,y,u,a,t,sd){ for (let i=0;i<26;i++){ const f=(t*1.9+i/26+sd*0.37)%1, q=Math.sin(i*12.9+sd*7)*0.5, r=u*(0.62-0.5*f)*a; g.globalAlpha=Math.min(1,(1-f)*1.5)*a*0.9; g.fillStyle=f<0.22?'#fff0a8':f<0.45?'#ffc23d':f<0.72?'#ff7d24':'#d8391f';   // pixels, like everything else on the field
    const X=x+(q+Math.sin(t*11+i*1.7)*0.25)*u*(0.3+f*1.1), Y=y-f*u*7*a; g.fillRect(X-r,Y-r,r*2,r*2); } g.globalAlpha=1; }
function clFlames(dt){ if (CLF.t<=0) return; CLF.t-=dt; const a=clamp(CLF.t*2.5,0,1)*clamp((2-CLF.t)*5,0,1), now=performance.now()/1000; if (REDUCED) return;
  for (const y of [111.6,-11.6]) for (const x of [4,14,39,49]){ const q=proj(y,x,0); if (q.X>-60&&q.X<W+60) clJet(cx,q.X,q.Y,q.s*1.05,a,now,x); } }
{ const _jo=drawJuiceOverlay; drawJuiceOverlay=function(){ if (CLF.t>0&&!(P.kick&&P.kick.view==='fg')) try{ clFlames(rdt||1/60); }catch(e){} return _jo.apply(this,arguments); }; }
{ const _ej=endJuice; endJuice=function(r,msg){ const out=_ej.apply(this,arguments); const H=clHome(); if (r.type==='td'&&H&&H.mine){
      if (H.c.td.flames) CLF.t=2; if (H.c.td.fire&&!REDUCED) for (let i=0;i<9;i++) JU.fw.push({x:W*(0.08+0.84*Math.random()),y:innerHeight*(0.08+0.3*Math.random()),t:-0.3-i*0.22,c:[H.t.c2,'#ffffff','#ffd84a',clMix(H.t.c1,'#ffffff',0.35)][i%4]});
      const P0=P; setTimeout(()=>{ if (P===P0&&P.phase==='dead'&&MATCH.season&&!PAUSED&&!G.final&&inGame()&&$('drvBox')?.style.display!=='flex') clScene('td'); },1500); }
    return out; }; }
// crowd noise: a small, capped edge for the home defense
const CL_FS0=PEN_RATE.FS;
{ const _pa=penAtSnap; penAtSnap=function(P){ const H=clHome(); PEN_RATE.FS=H&&!H.mine&&!P.wd?CL_FS0*(1+0.1*(H.c.lv-1)):CL_FS0; try{ return _pa.apply(this,arguments); } finally{ PEN_RATE.FS=CL_FS0; } }; }
{ const _wn=wdNext; wdNext=function(){ const H=clHome(); let fs=false; if (WD&&!WD.end&&H&&H.mine&&PEN_ON()&&WD.yl>10&&WD.n>0&&rand()<0.007*(H.c.lv-1)){ WD.yl-=5; WD.yds-=5; fs=true; }
    const r=_wn.apply(this,arguments); if (fs&&WD&&WD.msg){ WD.msg='Too loud! False start, 5 yards · '+WD.msg; JU.hype=Math.max(JU.hype,0.7); SFX.cheer(0.7); updHUD(); } return r; }; }
{ const _sd=simDrive; simDrive=function(G,start){ const H=clHome(); if (H&&H.mine&&PEN_ON()&&start>12&&rand()<0.05*(H.c.lv-1)){ const D=_sd(G,start-5); D.start=start; return D; } return _sd.apply(this,arguments); }; }

// ======================= THE STADIUM SHOT: the building at full size =======================
// A pixel stage half the screen's resolution: the stands are painted once with the crowd sitting and once on its feet,
// and the wave is just which column shows which. Used by the Club tab and by the cutaways during games.
let CL_STAGE=null;
function clStage(t,c,LW,LH){ const lv=c.lv, key=[t.ab,lv,LW,LH,c.on.ez,c.on.turf,c.td.towels?1:0].join(); if (CL_STAGE&&CL_STAGE.key===key) return CL_STAGE;
  const HH=LH+[0,26,34,58,78,86][lv], gy=HH-Math.round(LH*0.31), cxm=LW/2, A=t.c1, B=clDist(t.c2,A)<70?'#ffffff':t.c2, sh=clShirts(t), tow=clLum(B)>90?B:'#ffffff';
  const bend=(x,y)=>Math.round(y-Math.pow((x-cxm)/cxm,2)*(gy-y)*0.2);
  const paint=(pose)=>{ const cv=document.createElement('canvas'); cv.width=LW; cv.height=HH; const g=cv.getContext('2d'), R=clRng(clHash(t.ab)*3+lv);
    const band=(y,h,col)=>{ g.fillStyle=col; for (let x=0;x<LW;x+=2){ const a=bend(x,y), b=bend(x,y+h); g.fillRect(x,a,2,b-a+1); } };
    const sky=['#15163a','#1f1d49','#2d2758','#433467','#643f70','#8c4e6c','#b8604f','#dd7c42'], hz=gy-30; sky.forEach((q,i)=>{ g.fillStyle=q; g.fillRect(0,Math.round(i*hz/8),LW,Math.ceil(hz/8)+1); }); g.fillStyle='#dd7c42'; g.fillRect(0,hz,LW,40);
    for (let i=0;i<50;i++){ g.fillStyle='rgba(255,255,255,'+(0.25+R()*0.5).toFixed(2)+')'; g.fillRect(Math.floor(R()*LW),Math.floor(R()*hz*0.45),1,1); }
    if (lv<5) for (let x=-6;x<LW;){ const w=9+Math.floor(R()*20), h=22+Math.floor(R()*(lv>2?64:44)); g.fillStyle=R()<0.5?'#2b2648':'#352c53'; g.fillRect(x,gy-h-10,w,h+10); g.fillStyle='#e9b45f'; for (let k=0;k<w*h/38;k++) g.fillRect(x+1+Math.floor(R()*(w-2)),gy-h-8+Math.floor(R()*h),1,1); x+=w+Math.floor(R()*7); }
    const deck=(base,n,fill,dim)=>{ const top=base-n*9-2; band(top,n*9+3,'#1c2333'); for (let r=0;r<n;r++) band(base-n*9+r*9+8,0,'#2c354a');
      for (let r=0;r<n;r++){ const y0=base-n*9+r*9+1; for (let i=0;i*8<LW+8;i++){ const x=i*8+(r%2?4:0)-3, y=bend(x+2,y0)-1, q=R(),a=R(),s=R(),h=R(),p=R(); if (i%12===6){ const ax=i*8-1, ay=bend(ax+3,y0); g.fillStyle='#46516a'; g.fillRect(ax,ay+1,8,2); g.fillRect(ax,ay+5,8,2); continue; }
        if (q>fill){ g.fillStyle=clMix(A,'#3d465c',0.62); g.fillRect(x,y+4,5,2); continue; }
        const up=pose===0?p<0.05:pose===1?p<0.6:p<0.94; clFan(g,x,y-(up?2:0),sh[Math.floor(a*sh.length)],CL_SKIN[Math.floor(s*5)],CL_HAIR[Math.floor(h*5)],up?(pose===2?2:1):0,up&&(c.td.towels?a<0.7:a<0.12)?tow:null); } }
      if (dim){ g.save(); g.globalAlpha=dim; band(top,n*9+3,'#0a0f22'); g.restore(); } return top; };
    const suites=(y)=>{ band(y,8,'#0f1524'); for (let x=2;x<LW;x+=9){ const yy=bend(x,y+2); g.fillStyle=R()<0.82?'#ffd98a':'#48536f'; g.fillRect(x,yy,6,4); g.fillStyle='rgba(20,12,8,.55)'; if (R()<0.5) g.fillRect(x+2,yy+1,2,3); } };
    const tower=(x,y,w,rows)=>{ g.fillStyle='#474f63'; g.fillRect(x-1,y,3,Math.max(4,bend(x,deckTop)-y)); g.fillStyle='#2e3547'; g.fillRect(x-w/2,y,w,rows*4+1); g.fillStyle='#fff6d0'; for (let j=0;j<rows;j++) for (let i=0;i<w-2;i+=4) g.fillRect(x-w/2+1+i,y+1+j*4,3,3); };
    const wall=lv===1?8:12; let y=gy-wall, board=null, led=[], deckTop=0;
    if (lv===1){ y=deck(y,2,0.55,0); band(y-1,1,'#7c869a'); deckTop=y; tower(Math.round(LW*0.13),y-52,18,2); tower(Math.round(LW*0.87),y-52,18,2); board={x:cxm-27,y:y-36,w:54,h:24,post:12}; }
    if (lv===2){ y=deck(y,5,0.93,0); band(y-2,3,'#566176'); deckTop=y-1; for (const f of [0.08,0.92]) tower(Math.round(LW*f),y-44,26,3); board={x:cxm-36,y:y-36,w:72,h:30,post:6}; }
    if (lv>=3){ y=deck(y,5,0.98,0); 
      if (lv===3){ band(y-7,8,A); band(y-1,1,B); y-=7; } else { led.push([y-7,7]); band(y-8,9,'#0a0f1e'); suites(y-17); y-=17; }
      y=deck(y,lv===3?4:5,lv===3?0.92:0.98,0.2);
      if (lv===5){ led.push([y-6,6]); band(y-6,7,'#0a0f1e'); y=deck(y-6,3,0.97,0.32); band(y-3,3,'#5d6985'); }
      else { band(y-2,3,'#566176'); deckTop=y-1; for (const f of lv===4?[0.06,0.24,0.76,0.94]:[0.08,0.92]) tower(Math.round(LW*f),Math.max(2,bend(LW*f,y)-26),lv===4?30:26,3); }
      const w=[0,0,0,92,136,176][lv], h=[0,0,0,38,52,58][lv]; board= lv===5?{x:cxm-w/2,y:y-6,w,h,post:0}:{x:cxm-w/2,y:y-h-6+(lv===4?6:0),w,h,post:6}; }
    if (lv===5){ g.fillStyle='#0a0e1c'; g.beginPath(); g.moveTo(0,0); g.lineTo(LW,0); g.lineTo(LW,bend(LW,y)-1); for (let x=LW;x>=0;x-=4) g.lineTo(x,bend(x,y)-4); g.fill(); g.strokeStyle='#34405c'; g.lineWidth=1; for (let x=0;x<LW;x+=16){ const q=bend(x,y)-6; g.beginPath(); g.moveTo(x+0.5,q); g.lineTo(x+8.5,Math.max(0,q-10)); g.lineTo(x+16.5,bend(x+16,y)-6); g.stroke(); }
      for (let x=5;x<LW;x+=11){ const q=bend(x,y)-6; g.fillStyle='#fff3c8'; g.fillRect(x,q,7,2); } }
    if (board&&board.post) { g.fillStyle='#39425a'; g.fillRect(board.x+6,board.y+board.h,3,board.post+8); g.fillRect(board.x+board.w-9,board.y+board.h,3,board.post+8); }
    // wall, tunnel, grass
    g.fillStyle='#4d5669'; g.fillRect(0,gy-wall,LW,wall); g.fillStyle='#8d97aa'; g.fillRect(0,gy-wall,LW,1); if (lv>1){ g.fillStyle=A; g.fillRect(0,gy-wall+2,LW,wall-4); g.fillStyle=B; g.fillRect(0,gy-3,LW,1); } if (lv>=4) led.push([gy-wall+1,wall-3,1]);
    const T=clTurfCols(t,c.on.turf), n=c.on.turf==='wide'?8:15, vy=gy-Math.round(LH*0.75), far=x=>cxm+(x-cxm)*(gy+3-vy)/(HH-vy), S=LW*1.9, x0=cxm-S/2;
    g.fillStyle=clMix(T[1],'#000000',0.25); g.fillRect(0,gy,LW,HH-gy);
    for (let i=-2;i<n+2;i++){ const a=x0+i*S/n, b=a+S/n, ez=i<0||i>=n; g.fillStyle=ez?(c.on.ez==='night'?'#12151d':A):T[((i%2)+2)%2]; g.beginPath(); g.moveTo(far(a),gy+3); g.lineTo(far(b),gy+3); g.lineTo(b,HH); g.lineTo(a,HH); g.fill(); g.strokeStyle='rgba(255,255,255,.6)'; g.lineWidth=1; g.beginPath(); g.moveTo(far(a),gy+3); g.lineTo(a,HH); g.stroke(); }
    if (c.on.turf==='checker') for (const f of [0.12,0.5]){ g.fillStyle='rgba(255,255,190,.12)'; g.fillRect(0,gy+3+(HH-gy)*f,LW,(HH-gy)*0.22); }
    g.fillStyle='#ffffff'; g.fillRect(0,gy+3,LW,1); return {cv,board,led}; };
  const a=paint(0), b=paint(1), d=paint(2); return CL_STAGE={key,cv:[a.cv,b.cv,d.cv],board:a.board,led:a.led,bend,LW,LH,HH,gy,lv}; }
function clBoardText(g,b,o,t){ const A=t.c1, B=clDist(t.c2,A)<70?'#ffffff':t.c2; g.fillStyle='#05070d'; g.fillRect(b.x-3,b.y-3,b.w+6,b.h+6); g.fillStyle='#59647e'; g.fillRect(b.x-3,b.y-3,b.w+6,1.5); 
  const flash=o.kind==='td'&&!REDUCED&&Math.floor(o.t*2.2)%2; g.fillStyle=flash?clMix(B,'#000000',0.1):clMix(A,'#000000',0.25); g.fillRect(b.x,b.y,b.w,b.h);
  const im=LOGO_IMG[t.ab], h=b.h*0.8, two=o.txt2, fit=(s,f,w)=>{ g.font='400 '+f+'px Bungee,sans-serif'; const m=g.measureText(s).width; if (m>w){ f*=w/m; g.font='400 '+f+'px Bungee,sans-serif'; } }; g.imageSmoothingEnabled=false;
  if (im&&im.complete&&im.naturalWidth) g.drawImage(im,b.x+b.h*0.08,b.y+b.h*0.1,h,h); const x=b.x+b.h*0.95, w=b.w-b.h*1.03; g.textAlign='center'; g.textBaseline='middle'; g.fillStyle=flash?'#0b0f18':'#ffffff'; fit(o.txt,b.h*(two?0.34:0.44),w); g.fillText(o.txt,x+w/2,b.y+b.h*(two?0.36:0.54)); if (two){ g.fillStyle=flash?'#0b0f18':clLum(B)>90?B:'#ffd84a'; fit(two,b.h*0.27,w); g.fillText(two,x+w/2,b.y+b.h*0.72); }
  g.fillStyle='rgba(0,0,0,.16)'; for (let y=b.y+1;y<b.y+b.h;y+=2) g.fillRect(b.x,y,b.w,0.7); g.textBaseline='alphabetic'; }
// g is a context in screen units (w by h); cam looks at the stage: z zoom, x/y centre in stage pixels
function clDraw(g,w,h,t,c,o){ const LW=Math.round(clamp(w/2,300,460)), LH=Math.round(LW*h/w), S=clStage(t,c,LW,LH), E=o.E??0.4, tt=REDUCED?0:o.t;
  const z=o.z||1, vw=LW/z, vh=LH/z, x0=clamp((o.x??LW/2)-vw/2,0,LW-vw), y0=clamp((o.y===undefined?S.HH-LH/2:S.HH*o.y)-vh/2,0,S.HH-vh), k=w/vw; g.save(); g.beginPath(); g.rect(0,0,w,h); g.clip(); g.imageSmoothingEnabled=false; g.scale(k,k); g.translate(-x0,-y0);
  g.drawImage(S.cv[0],0,0); 
  for (let x=0;x<LW;x+=7){ const u=Math.sin(tt*(3.2+3*E)-x*0.055)*0.5+0.5, n=Math.sin(tt*7+x*1.7)*0.5+0.5, p=E>0.75?(n>0.45?2:1):u>1.02-E*0.9?(n>0.5?1:2):0; if (p) g.drawImage(S.cv[p],x,0,7,S.gy-9,x,0,7,S.gy-9); }
  const A=t.c1, B=clDist(t.c2,A)<70?'#ffffff':t.c2, lc=clLum(B)>90?B:'#ffffff';
  for (const [ly,lh,flat] of S.led){ g.fillStyle='#05080f'; g.font='400 '+(lh*0.95)+'px Bungee,sans-serif'; g.textAlign='center'; g.textBaseline='middle'; const s=(o.led||'LET\'S GO '+teamBy(t.ab).name.toUpperCase()), cw=lh*0.86, L=[...(s+'   ')], n=Math.ceil(LW/cw)+2, off=(tt*14)%(cw*L.length); if (flat) g.fillRect(0,ly,LW,lh);
    g.fillStyle=lc; for (let i=0;i<n;i++){ const j=Math.floor(i+off/cw), x=i*cw-off%cw, ch=L[j%L.length]; if (ch!==' ') g.fillText(ch,x,(flat?ly:S.bend(x,ly))+lh/2+0.6); } }
  g.textBaseline='alphabetic'; if (S.board) clBoardText(g,S.board,{txt:'WELCOME',...o},t);
  if (c.lv===5&&E>0.75&&!REDUCED){ g.globalAlpha=0.13*(0.5+0.5*Math.sin(tt*5)); g.fillStyle=B; g.fillRect(0,0,LW,S.gy-12); g.globalAlpha=1; }
  if (!REDUCED){ const R=clRng(Math.floor(tt*9)); for (let i=0;i<2+E*9;i++){ const x=R()*LW, y=S.gy-16-R()*(c.lv<2?14:c.lv<3?40:90); g.fillStyle='rgba(255,255,255,.95)'; g.fillRect(x,y,1.4,1.4); g.fillStyle='rgba(255,255,255,.35)'; g.fillRect(x-1.5,y+0.3,4.4,0.8); g.fillRect(x+0.3,y-1.5,0.8,4.4); } }   // phones in the stands
  if (o.run!=null&&ART.ready) clRunout(g,S,o.run,t,c);
  if (o.flames&&!REDUCED) for (const f of [0.1,0.25,0.75,0.9]) clJet(g,LW*f,S.gy+8,8,1,tt,f*40);
  g.restore();
  if (o.fire&&!REDUCED) for (let i=0;i<7;i++){ const u=(tt*0.62+i*0.29)%1, R=clRng(i*77+Math.floor(tt*0.62+i*0.29)*13), x=w*(0.08+0.84*R()), y=h*(0.08+0.28*R()), r=h*0.2*Math.sqrt(u); g.fillStyle=[B,'#ffffff','#ffd84a',clMix(A,'#ffffff',0.4)][i%4]; g.globalAlpha=1-u; for (let q=0;q<22;q++){ const a=q/22*Math.PI*2, m=q%2?1:0.6; g.fillRect(x+Math.cos(a)*r*m-1.5,y+Math.sin(a)*r*m+u*u*16-1.5,3,3); } g.globalAlpha=1; } }
// the team comes out of the tunnel: the same running sprites as in the game, in whatever you're wearing
function clRunout(g,S,t,team,c){ const pg=ART.pgTeam||ART.pg; if (!pg||t<0) return; const n=11, m=ATLAS_META.cells, sl=ATLAS_META.slot; for (let i=0;i<n;i++){ const q=t-i*0.13; if (q<0) continue; const lane=(i*7)%5, y=S.gy+10+lane*((S.HH-S.gy-12)/5), sc=(0.24+lane*0.045), x=-22+q*(118+(i*13)%22); if (x>S.LW+40) continue;
    const fr=Math.floor(q*17+i*3)%16, ce=m[(fr<8?'k':'l')+(fr%8)]; if (!ce) continue; g.fillStyle='rgba(0,0,0,.28)'; g.beginPath(); g.ellipse(x,y,sl*sc*0.24,sl*sc*0.06,0,0,7); g.fill(); g.drawImage(pg[(i*5)%3],ce.c*sl,ce.r*sl,sl,sl,x-sl*sc/2,y-sl*sc*0.9,sl*sc,sl*sc); } }

// ---- the cutaways: full screen, a few seconds, a tap skips them ----
let CLS=null;
function clScene(kind,opt){ if (CLS) return false; const H=opt&&opt.H||clHome(); if (!H||(typeof TUT!=='undefined'&&TUT)) return false; opt=opt||{};
  const el=document.createElement('div'); el.id='clScene'; el.innerHTML='<canvas></canvas><div class="clPlate"><small></small><b></b></div><span class="clSkip">Tap to skip</span>'; document.body.appendChild(el);
  const cv=el.firstChild, w=innerWidth, h=innerHeight, d=Math.min(2,devicePixelRatio||1); cv.width=w*d; cv.height=h*d; const g=cv.getContext('2d'); g.scale(d,d);
  const S=S_(), nm=clStadium(H.t,H.c), score=MATCH.us.ab+' '+G.score+' · '+MATCH.them.ab+' '+G.opp, key=S&&MATCH.game?(MATCH.game.po?'p'+MATCH.game.round:'w'+MATCH.game.week):'x', n=S&&H.mine?clCrowd(S,H.c,key).n:Math.round(CL_LV[H.c.lv].cap*0.9);
  const K={intro:{T:H.mine?4.8:3.2, a:H.mine?'Welcome home':'On the road', b:nm, txt:H.mine?'WELCOME':teamBy(H.t.ab).city.toUpperCase(), txt2:n.toLocaleString('en-US')+' FANS'},
    td:{T:2.7, a:score, b:'Touchdown!', txt:'TOUCHDOWN', txt2:teamBy(H.t.ab).name.toUpperCase(), led:'TOUCHDOWN'},
    half:{T:3.2, a:nm, b:'Halftime', txt:'HALFTIME', txt2:score},
    win:{T:3.8, a:score, b:MATCH.game&&MATCH.game.po?'You advance':'Home win', txt:'WE WIN', txt2:score, led:'WE WIN'},
    built:{T:4.6, a:'Now open', b:CL_LV[H.c.lv].n, txt:'NOW OPEN', txt2:CL_LV[H.c.lv].cap.toLocaleString('en-US')+' SEATS'}}[kind];
  el.querySelector('small').textContent=K.a; el.querySelector('b').textContent=K.b; el.style.setProperty('--ca',H.t.c1); el.style.setProperty('--cb',clDist(H.t.c1,H.t.c2)<70?'#ffffff':H.t.c2);
  const was=PAUSED; if (!opt.menu) PAUSED=true; let done=false, last=0; const t0=performance.now();
  const end=()=>{ if (done) return; done=true; el.classList.add('out'); CLS=null; if (!opt.menu) PAUSED=was; setTimeout(()=>el.remove(),260); if (opt.cb) opt.cb(); };
  CLS={end,kind}; for (const ev of ['pointerdown','touchstart']) el.addEventListener(ev,e=>{ e.stopPropagation(); e.preventDefault(); },{passive:false});   // the tap that skips never reaches the field
  el.addEventListener('pointerup',e=>{ e.stopPropagation(); if (performance.now()-t0>250){ window.AOP_T=performance.now(); SZ_GUARD=performance.now()+350; end(); } }); el.addEventListener('click',e=>e.stopPropagation());
  try{ if (SND.on){ audioInit(); if (kind==='intro'||kind==='built') SFX.cheer(H.mine?1.2:0.7); else if (kind!=='half') SFX.cheer(1.3); } }catch(e){}
  const ease=u=>u*u*(3-2*u), conf=[]; if ((kind==='td'||kind==='win'||kind==='built')&&!REDUCED) for (let i=0;i<130;i++) conf.push([Math.random()*w,-Math.random()*h*0.9,60+Math.random()*90,Math.random()*6,i%3]);
  const loop=now=>{ if (done) return; const t=(now-t0)/1000, u=clamp(t/K.T,0,1); if (t>=K.T) return end(); requestAnimationFrame(loop); if (now-last<30) return; const dt=Math.min(0.06,(now-last)/1000||0.03); last=now;
    const e=ease(clamp(u*1.25,0,1)), o={...K,kind,t,fire:(kind==='td'||kind==='win'||kind==='built')&&(H.c.td.fire||kind==='built'),flames:(kind==='td'||kind==='win')&&H.c.td.flames};
    if (kind==='intro'||kind==='built'){ o.y=REDUCED?0.62:0.2+0.62*e; o.z=1.12-0.12*e; o.E=0.35+0.5*u; o.run=kind==='intro'&&H.mine?t-1.3:null; }
    else if (kind==='td'){ o.z=REDUCED?1:1.95-0.95*e; o.y=0.64-(H.c.lv>2?0.27:0.14)*e; o.E=1; } else if (kind==='win'){ o.z=1.4-0.4*e; o.y=0.62-(H.c.lv>2?0.22:0.1)*e; o.E=1; } else { o.y=0.45+0.1*e; o.z=1.08; o.E=0.3; }
    clDraw(g,w,h,H.t,H.c,o); const col=[H.t.c1,clDist(H.t.c1,H.t.c2)<70?'#ffffff':H.t.c2,'#ffffff']; for (const p of conf){ p[1]+=p[2]*dt; p[3]+=dt*5; g.save(); g.translate(p[0]+Math.sin(p[3])*8,p[1]); g.rotate(p[3]); g.fillStyle=col[p[4]]; g.fillRect(-3,-1.8,6,3.6); g.restore(); } };
  requestAnimationFrame(loop); setTimeout(end,K.T*1000+1500); return true; }   // the timer is only a safety net if frames stop
// before kickoff, at the half, and after a home win
let CL_SEEN='';
{ const _ct=coinToss; coinToss=function(){ const H=clHome(), M=MATCH.game, go=()=>{ _ct(); const m=$('tossMsg'); if (H&&H.mine&&m&&/visitors/.test(m.textContent)) m.textContent='Your place, your call. Heads or tails?'; };
    const k=H&&M?S_().seed+':'+(M.po?'p'+M.round:M.week):''; if (H&&M&&k!==CL_SEEN&&!(G.tossed)&&$('help').style.display!=='flex'){ CL_SEEN=k; if (clScene('intro',{cb:go})) return; } go(); }; }
{ const _eq=endQuarter; endQuarter=function(G_){ const q=G_.qtr, r=_eq.apply(this,arguments); if (q===2&&G_.qtr===3&&clHome()&&clHome().mine) setTimeout(()=>{ if (!G.final&&!PAUSED&&inGame()) clScene('half'); },1300); return r; }; }
{ const _sf=seasonFinal; seasonFinal=function(){ const H=clHome(), a=arguments; if (H&&H.mine&&G.score>G.opp&&clScene('win',{cb:()=>_sf.apply(this,a)})) return; return _sf.apply(this,a); }; }

// ======================= THE CLUB TAB =======================
NAV_GROUPS.push({n:'Club',tabs:['club'],go:()=>'club'}); TAB_ORDER.push('club'); PENTA.push(16);
const CL_SEC=[['st','Stadium'],['fd','Field'],['kit','Uniforms'],['td','Touchdowns']];
const clOwn=(c,cat,id)=>!CL_ITEMS[cat].list.find(x=>x[0]===id)[2]||c.own.includes(cat+'.'+id);
function clubTab(){ const S=S_(); if (!S.clubbed) clAttach(S); const c=clMine(), t=myTeam(), sec=SZ.cl||'st', W_=S.wallet, pv=SZ.clPv&&SZ.clPv.sec===sec?SZ.clPv:null;
  const buy=(a,v,cost)=>'<button class="jb '+(W_.cash>=cost?'gold':'dark')+' clBuy" data-a="'+a+'" data-v="'+v+'"'+(W_.cash>=cost?'':' disabled')+'>'+fmtD(cost)+'</button>';
  let body='';
  if (sec==='st'){ body=CL_LV.slice(1).map((L,i)=>{ const lv=i+1, have=lv<=c.lv, next=lv===c.lv+1, sel=(pv?pv.lv:c.lv)===lv; return '<div class="clRow'+(sel?' sel':'')+(have||next?'':' far')+'" data-a="clPv" data-v="lv|'+lv+'"><span class="clN">'+lv+'</span><span class="clT"><b>'+L.n+'</b><small>'+L.cap.toLocaleString('en-US')+' seats · up to '+fmtD(L.gate+60)+'</small></span>'+(lv===c.lv?'<em>Yours</em>':have?'<em class="ok">✓</em>':next?buy('clUp',lv,L.cost):'<em class="no">'+fmtD(L.cost)+'</em>')+'</div>'; }).join(''); }
  else for (const cat of sec==='fd'?['ez','mid','turf']:[sec]){ const I=CL_ITEMS[cat]; if (sec==='fd') body+='<div class="clH">'+I.n+'</div>';
    body+=I.list.map(([id,n,cost,d])=>{ const own=clOwn(c,cat,id), on=cat==='td'?!!c.td[id]:c.on[cat]===id, sel=pv?pv.cat===cat&&pv.id===id:on&&cat!=='td'; return '<div class="clRow'+(sel?' sel':'')+'" data-a="clPv" data-v="'+cat+'|'+id+'">'+(cat==='kit'?'<canvas class="clKit" data-k="'+id+'" width="60" height="60"></canvas>':'')+'<span class="clT"><b>'+n+'</b>'+(d?'<small>'+d+'</small>':'')+'</span>'+(!own?buy('clBuy',cat+'|'+id,cost):on?(cat==='td'?'<button class="jb dark clBuy on" data-a="clUse" data-v="'+cat+'|'+id+'">On</button>':'<em>In use</em>'):'<button class="jb dark clBuy" data-a="clUse" data-v="'+cat+'|'+id+'">'+(cat==='td'?'Off':'Use')+'</button>')+'</div>'; }).join(''); }
  const lv=pv&&pv.lv||c.lv, foot= sec==='st'?CL_LV[lv].d+(lv>1?' Visitors jump early a little more often.':'')+' Every home game pays a gate.' : sec==='kit'?'Worn home and away. Opponents change if the colours clash.' : sec==='fd'?'Painted at both ends of every home game.' : 'Home touchdowns only. Tap one to see it.';
  return '<div class="body clBody"><div class="zcard clL"><div class="lbl"><span>'+esc(clStadium(t,{...c,lv}))+'</span></div><canvas id="clPv"></canvas><div class="zlt clFoot">'+foot+'</div></div>'
    +'<div class="zcard clR"><div class="lbl" style="display:flex;justify-content:space-between"><span>CLUB</span><span class="clCash">'+fmtD(W_.cash)+'</span></div><span class="zseg clSeg">'+CL_SEC.map(([k,n])=>'<button class="'+(sec===k?'on':'')+'" data-a="clSec" data-v="'+k+'">'+n+'</button>').join('')+'</span><div class="clList">'+body+'</div></div></div>'; }
function clPvClub(){ const c=clMine(), p=SZ.clPv; const o={...c,on:{...c.on},td:{...c.td}}; if (p&&p.sec===(SZ.cl||'st')){ if (p.lv) o.lv=p.lv; else if (p.cat==='td') o.td={[p.id]:1}; else o.on[p.cat]=p.id; } return o; }
// the whole field from above, and the uniform on a real sprite
function clTopField(g,w,h,t,c){ g.fillStyle='#101730'; g.fillRect(0,0,w,h); const k=Math.min((w-16)/120,(h-16)/53.3), X=(w-120*k)/2, Y=(h-53.3*k)/2, T=clTurfCols(t,c.on.turf), bw=c.on.turf==='wide'?10:5; g.save(); g.translate(X,Y); g.fillStyle='#32683e'; g.fillRect(-5,-5,120*k+10,53.3*k+10);
  for (let y=0;y<100;y+=bw){ g.fillStyle=T[(y/bw)%2]; g.fillRect((y+10)*k,0,bw*k+0.5,53.3*k); } if (c.on.turf==='checker'){ g.fillStyle='rgba(255,255,190,.14)'; for (let i=0;i<6;i+=2) g.fillRect(10*k,i*53.3/6*k,100*k,53.3/6*k); }
  const ez=clEZCanvas(t,c.on.ez,1120,206); for (const s of [0,1]){ g.save(); g.translate(s?115*k:5*k,53.3*k/2); g.rotate(s?Math.PI/2:-Math.PI/2); g.drawImage(ez,-53.3*k/2,-5*k,53.3*k,10*k); g.restore(); }
  g.fillStyle='rgba(255,255,255,.75)'; for (let y=0;y<=100;y+=5) g.fillRect((y+10)*k-0.5,0,y%10?0.7:1.2,53.3*k); g.font='400 '+(3.6*k)+'px Bungee,sans-serif'; g.textAlign='center'; for (let y=10;y<100;y+=10){ const n=y<=50?y:100-y; g.fillText(n,(y+10)*k,(53.3-7)*k); g.save(); g.translate((y+10)*k,7*k); g.rotate(Math.PI); g.fillText(n,0,0); g.restore(); }
  const im=LOGO_IMG[t.ab], r=(c.on.mid==='shield'?4.4:7.2)*k; if (c.on.mid==='ring'){ const B=clDist(t.c2,t.c1)<70?'#fff':t.c2; g.fillStyle=t.c1; g.beginPath(); g.arc(60*k,26.65*k,r,0,7); g.fill(); g.lineWidth=0.6*k; g.strokeStyle='#fff'; g.stroke(); g.lineWidth=0.5*k; g.strokeStyle=B; g.beginPath(); g.arc(60*k,26.65*k,r*0.82,0,7); g.stroke(); }
  if (im&&im.naturalWidth){ g.imageSmoothingEnabled=false; const q=c.on.mid==='ring'?r*0.68:r; g.drawImage(im,60*k-q,26.65*k-q,q*2,q*2); } g.strokeStyle='#fff'; g.lineWidth=1.5; g.strokeRect(0,0,120*k,53.3*k); g.restore(); }
const CL_SPR={};
function clSprite(kit,cell,tone){ const key=kit.jersey+kit.helmet+cell+tone+(ART.helm?1:0); if (CL_SPR[key]) return CL_SPR[key]; const m=ATLAS_META.cells[cell], sl=ATLAS_META.slot; if (!ART.pg||!m) return null; const c=document.createElement('canvas'); c.width=c.height=sl; const g=c.getContext('2d'); g.drawImage(ART.pg[tone],m.c*sl,m.r*sl,sl,sl,0,0,sl,sl);
  const d=g.getImageData(0,0,sl,sl), K=kitOf({jersey:kit.jersey,helmet:kit.helmet,c1:kit.jersey,c2:kit.helmet}); paintPixels(d.data,sl,K,K,true,helmCell(m.r,m.c)); g.putImageData(d,0,0); return CL_SPR[key]=c; }
let clRAF=0;
function clPreview(now){ const cv=$('clPv'); if (!cv||SZ.tab!=='club'||SZ.screen!=='hub'||$('season').style.display==='none'){ clRAF=0; return; } clRAF=requestAnimationFrame(clPreview); if (CLS||now-(clPreview.l||0)<45) return; clPreview.l=now;
  const w=cv.clientWidth,h=cv.clientHeight,d=Math.min(2,devicePixelRatio||1); if (w<20||h<20) return; if (cv.width!==Math.round(w*d)||cv.height!==Math.round(h*d)){ cv.width=Math.round(w*d); cv.height=Math.round(h*d); cv.dataset.k=''; } const g=cv.getContext('2d'); g.setTransform(d,0,0,d,0,0);
  const c=clPvClub(), t=myTeam(), sec=SZ.cl||'st', tt=now/1000;
  if (sec==='fd'){ const k=JSON.stringify(c.on)+(LOGO_IMG[t.ab]&&LOGO_IMG[t.ab].complete); if (cv.dataset.k===k) return; cv.dataset.k=k; clTopField(g,w,h,t,c); return; }
  if (sec==='kit'){ clDraw(g,w,h,t,{...c,td:{}},{t:tt,E:0.25,z:1.6,y:0.86,txt:'WELCOME'}); const kit=clKit(t,c.on.kit); g.imageSmoothingEnabled=false; const f=Math.floor(tt*13)%16, run=clSprite(kit,(f<8?'k':'l')+f%8,0), st=clSprite(kit,'00',2), th=clSprite(kit,'10',1), s=Math.min(h*0.86,w*0.42); [[st,0.18],[run,0.5],[th,0.82]].forEach(([q,x])=>{ if (q) g.drawImage(q,w*x-s/2,h-s*0.99,s,s); }); return; }
  const p=SZ.clPv, td=sec==='td', pid=td&&p&&p.sec==='td'?p.id:null; clDraw(g,w,h,t,c,{t:tt,E:td?1:0.45,kind:td?'td':'',txt:td?'TOUCHDOWN':'WELCOME',txt2:teamBy(t.ab).name.toUpperCase(),y:td?(c.lv>2?0.42:0.55):c.lv>2&&!REDUCED?0.5-0.14*Math.cos(tt*0.45):0.5,z:1,fire:td&&(pid==='fire'||(!pid&&c.td.fire)),flames:td&&(pid==='flames'||(!pid&&c.td.flames))}); }
{ const _sz=szRender; szRender=function(){ const L=document.querySelector('#season .clList'), y=L?L.scrollTop:0, r=_sz.apply(this,arguments), M=document.querySelector('#season .clList'); if (M&&y) M.scrollTop=y;
    if (SZ.tab==='club'&&SZ.screen==='hub'){ for (const k of document.querySelectorAll('#season .clKit')){ const q=clSprite(clKit(myTeam(),k.dataset.k),'00',0); if (q){ const g=k.getContext('2d'); g.imageSmoothingEnabled=true; g.drawImage(q,14,4,96,96,0,0,60,60); } } if (!clRAF) clRAF=requestAnimationFrame(clPreview); } return r; }; }
const clAfter=()=>{ autosave(); };
Object.assign(ACT,{
  clSec:v=>{ SZ.cl=v; SZ.clPv=null; szRender(); },
  clPv:v=>{ const [a,b]=v.split('|'), sec=SZ.cl||'st'; SZ.clPv=a==='lv'?{sec,lv:+b}:{sec,cat:a,id:b}; if (a==='td'&&b==='horn'){ try{ if (SND.on){ audioInit(); for (const f of [155.6,185,233.1,277.2]) tone({f,dur:0.9,type:'sawtooth',gain:0.035,att:0.04}); } }catch(e){} } szRender(); },
  clUse:v=>{ const [cat,id]=v.split('|'), c=clMine(); if (!clOwn(c,cat,id)) return; if (cat==='td') c.td[id]=!c.td[id]; else c.on[cat]=id; SZ.clPv=null; clStore(SEASON.me); clAfter(); szRender(); },
  clBuy:v=>{ const [cat,id]=v.split('|'), it=CL_ITEMS[cat].list.find(x=>x[0]===id), S=S_(); if (S.wallet.cash<it[2]) return; SZ.clPv={sec:SZ.cl||'st',cat,id};
    SZ.modal={html:'<div class="lbl">'+CL_ITEMS[cat].n.toUpperCase()+'</div><div class="bung" style="font-size:22px;color:#ffd84a">'+it[1]+'</div><div class="zlt" style="font-size:13px">'+fmtD(it[2])+' · leaves you '+fmtD(S.wallet.cash-it[2])+'</div>',
      btns:[{t:'Buy',l:'YOURS!',f:()=>{ const c=clMine(); if (S.wallet.cash<it[2]||clOwn(c,cat,id)) return; clMove(S,-it[2]); c.own.push(cat+'.'+id); if (cat==='td') c.td[id]=true; else c.on[cat]=id; SZ.clPv=null; clAfter(); }},{t:'Not now'}]}; szRender(); },
  clUp:v=>{ const lv=+v, L=CL_LV[lv], S=S_(), c=clMine(); if (lv!==c.lv+1||S.wallet.cash<L.cost) return; SZ.clPv={sec:'st',lv};
    SZ.modal={html:'<div class="lbl">STADIUM</div><div class="bung" style="font-size:22px;color:#ffd84a">'+L.n+'</div><div class="zlt" style="font-size:13px">'+L.d+'</div><div class="zlt" style="font-size:13px">'+fmtD(L.cost)+' · leaves you '+fmtD(S.wallet.cash-L.cost)+'</div>',
      btns:[{t:'Build it',l:'BUILT!',f:()=>{ if (S.wallet.cash<L.cost||c.lv!==lv-1) return; clMove(S,-L.cost); c.lv=lv; SZ.clPv=null; clAfter(); setTimeout(()=>clScene('built',{menu:true,H:{t:myTeam(),c,mine:true}}),180); }},{t:'Not now'}]}; szRender(); }});
if (SEASON) try{ clAttach(SEASON); }catch(e){ console.error(e); }
