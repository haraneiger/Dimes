// ======================= LIFE: what they do between moments =======================
// A second sheet of poses, in the same format as the heroes: tossing a ball, dancing, sitting, drinking, high fives, plus the coaches, the trainer and the gear.
// Three users: the player cam on the title screen, both sidelines, and everyone who isn't lying down after a touchdown.
const LF_SRC='/*SRC*/';
Object.assign(HERO_META,/*META*/);
const LF={ok:false,c:new Map(),made:0,looks:new WeakMap(),kit:{},st:new Map(),props:{}};
{ const im=new Image(); im.onload=()=>{ try{ const c=document.createElement('canvas'); c.width=im.width; c.height=im.height; const g=c.getContext('2d',{willReadFrequently:true}); g.drawImage(im,0,0); LF.w=im.width; LF.h=im.height/2; LF.px=g.getImageData(0,0,im.width,im.height).data; LF.ok=true; }catch(e){} }; im.src=LF_SRC; }
const lfHash=s=>{ let h=2166136261; s=String(s); for (let i=0;i<s.length;i++) h=Math.imul(h^s.charCodeAt(i),16777619); return (h>>>0)/4294967296; };
// a quick game's players carry a skin tone but no face: give each one a look he keeps
function lfWho(w){ if (w.look) return w; let q=LF.looks.get(w); if (!q){ const R=lrng(Math.floor(lfHash(w.id+w.last)*1e9)+1), look=makeLook(R,w.pos); if (w.tone!=null) look.skin=w.tone*2+(R()<0.5?0:1); q={...w,look,ref:w.ref||null}; if (!q.ref) delete q.ref; LF.looks.set(w,q); } return q; }
function lfKit(w){ const k=(w.ref||w).team+'/'+w.team+'/'+MATCH.us.ab+MATCH.them.ab+(MATCH.season&&MATCH.kitT?MATCH.kitT.jersey+MATCH.kitU.jersey:''), n=performance.now(), o=LF.kit[k]; if (o&&n-o.at<700) return o.v; const v=hrKitIn(w); LF.kit[k]={at:n,v}; return v; }
const lfHeavy=w=>/^(OL|DL)$/.test(hrPos(w));
// every pose has to look like the same man: big men have their own drawings (…H), and the slighter positions are drawn a little narrower
const lfWide=(w,cell)=>HERO_META[cell].b&&!lfHeavy(w)&&/^(QB|WR|CB|S|K)$/.test(hrPos(w))?0.9:1, lfSc=cell=>HERO_META[cell].sc||1;
// a celebration without a second football in it
const lfYay=w=>/^(QB|RB|WR|TE)$/.test(hrPos(w))?'pr':'1';
const lfCell=(w,k)=>k[0]==='d'&&k.length===2&&k[1]<'4'&&lfHeavy(w)?'g'+k[1]:HERO_META[k+'H']&&lfHeavy(w)?k+'H':k==='w'?hrCell(w,'w',0):k==='0'||k==='1'?hrPos(w)+k:k;
const LF_CAP=900;
function lfKeep(key,cv){ if (LF.c.size>=LF_CAP) LF.c.delete(LF.c.keys().next().value); LF.c.set(key,cv); return cv; }
// one new drawing a frame at most, so nothing ever hitches; until his is ready he holds the last one
function lfGet(w,kit,cell,helm,flip,half,now){ const key=w.id+'|'+w.num+'|'+kit.jersey+kit.helmet+cell+(helm?'h':'')+(flip?'f':'')+(half?'s':'')+Object.values(w.look).join(), hit=LF.c.get(key); if (hit){ LF.c.delete(key); LF.c.set(key,hit); return hit; }
  const n=performance.now(); if (!now&&n-LF.made<9) return null; LF.made=n; const q=hrSprite(w,kit,cell,helm,flip,1); if (!q) return null; if (!half) return lfKeep(key,q);
  const c=document.createElement('canvas'); c.width=c.height=64; const g=c.getContext('2d'); g.imageSmoothingEnabled=true; g.drawImage(q,0,0,64,64); return lfKeep(key,c); }
// coaches and trainers: their own face and hair, the club's colour on the shirt
const LF_CREW=[{skin:1,hair:'#9b9b9b'},{skin:4,hair:'#2a2320'},{skin:0,hair:'#6b3d22'},{skin:3,hair:'#1c1410'}];
function lfStaff(cell,kit,v,flip){ const key='#'+cell+kit.jersey+v+(flip?'f':''), hit=LF.c.get(key); if (hit) return hit; if (!LF.ok) return null; const n=performance.now(); if (n-LF.made<9) return null; LF.made=n;
  const m=HERO_META[cell], W=LF.w, S=LF.px, off=LF.h*W*4, X0=m.i%7*128, Y0=Math.floor(m.i/7)*128, c=document.createElement('canvas'); c.width=c.height=128; const g=c.getContext('2d'), D=g.createImageData(128,128), d=D.data, K=kitOf({jersey:kit.jersey,helmet:kit.helmet,c1:kit.jersey,c2:kit.helmet}), Q=LF_CREW[v], sk=hexRGB(HR_SKIN[Q.skin]), hc=hexRGB(Q.hair);
  for (let y=0;y<128;y++) for (let x=0;x<128;x++){ const s=((Y0+y)*W+X0+x)*4; if (!S[s+3]) continue; const i=(y*128+x)*4, t=S[off+s], k=S[s]/128; let o=[S[s],S[s+1],S[s+2]]; if (t===50) o=[sk[0]*Math.pow(k,0.9),sk[1]*Math.pow(k,1.05),sk[2]*Math.pow(k,1.12)]; else if (t===100) o=shadeTo(K.j,S[s]/255,0.8,0.3); else if (t===200) o=[hc[0]*k,hc[1]*k,hc[2]*k]; d[i]=o[0]; d[i+1]=o[1]; d[i+2]=o[2]; d[i+3]=255; }
  g.putImageData(D,0,0); return lfKeep(key,c); }
// put a man (or a cooler) on the field at world (y,x)
function lfPut(img,m,z,f,face,o){ o=o||{}; const u=o.wide||1; if (!o.noShadow){ cx.fillStyle='#00000055'; cx.beginPath(); cx.ellipse(z.X,z.Y,(o.sh||0.62)*z.s,0.2*z.s,0,0,7); cx.fill(); }
  cx.save(); cx.translate(z.X+(o.ox||0)*z.s,z.Y-(o.hop||0)*z.s); if (o.rot) cx.rotate(o.rot); cx.scale(face*u,1); cx.imageSmoothingEnabled=true; cx.drawImage(img,-m.fx*f,-m.fy*f,128*f,128*f); cx.restore(); }
// draws him in a pose. false means nothing of his is ready yet
function lfMan(p,w0,k,face,helm,o){ if (MIR) face=-face; const w=lfWho(w0), kit=lfKit(w0), cell=lfCell(w,k), z=proj(p.y,p.x), half=z.s<15&&!(o&&o.full), fl=face<0, q=lfGet(w,kit,cell,helm,fl,half), m=HERO_META[cell];
  if (q) p._lf=[q,m,fl,cell]; else if (!p._lf) return false;
  const [q1,m1,f1,c1]=p._lf; lfPut(q1,m1,z,2.5*z.s/112*hrSize(w)*lfSc(c1),f1?-1:1,{wide:lfWide(w,c1),...o}); return true; }

// ----------------------- the sidelines -----------------------
// Each side has four benches, a cooler, a fan and a trunk. Every man off the field picks something to do, does it for a while, then picks again.
// Two coaches follow the ball, a trainer carries water to whoever has been out there. All of them look up when something happens.
const LF_BY=[34.2,42.4,50.6,58.8], LF_SG=t=>t==='O'?1:-1;
const lfX=(t,k)=>t==='O'?CFG.fieldW+k:-k-(k>4?2.2:2);   // the near side stands a little further back, so no head ever covers the play
const LF_GEAR=[['pc',38.3,4.7,0.62],['pt',46.5,5.1,0.6],['pc',54.7,4.7,0.62],['pf',63,4.6,0.62]];
const lfSeats=t=>LF_BY.flatMap(y=>[-1.45,0,1.45].map(d=>({y:y+d,x:lfX(t,4.9)})));
const LT={O:null,D:null};
function lfTeam(t){ let T=LT[t]; if (T&&T.g===G) return T; const R=Math.random, mk=(k,y,x,v)=>({k,v,y,x:lfX(t,x),ty:y,tx:lfX(t,x),face:R()<0.5?1:-1,until:0,pose:'',a:R()*9});
  return LT[t]={g:G,seats:lfSeats(t).map(s=>({...s,who:null})),staff:[mk('hc',P.los,2.0,t==='O'?0:1),mk('ac',P.los+6,2.3,t==='O'?1:2),mk('tr',39,3.4,t==='O'?2:3)],react:null}; }
const lfNow=()=>performance.now()/1000;
// the men on each sideline are exactly this game's rosters, less whoever is on the field. A new game clears out the last one's
function lfMuster(){ const R=G&&G.rost; if (!R||!R.us||!R.them) return; if (SIDE.r!==R){ SIDE.r=R; SIDE.p=null; SIDE.O.clear(); SIDE.D.clear(); LT.O=LT.D=null; } if (SIDE.p===P) return; const fresh=!SIDE.p; SIDE.p=P; const now=onField(P);
  for (const [t,k] of [['O','us'],['D','them']]){ const M=SIDE[t]; for (const id of [...M.keys()]) if (now.has(id)) M.delete(id); for (const who of R[k].list) if (!now.has(who.id)&&!M.has(who.id)){ const b=benchSpot(who); M.set(who.id,{who,x:b.x,y:b.y,tx:b.x,ty:b.y,vx:0,vy:0,bench:true,role:who.pos}); } } }
function lfPick(s,t,T,first){ const r=Math.random(), n=lfNow(), L=s.L; if (L.seat){ L.seat.who=null; L.seat=null; } L.with=null; const free=T.seats.filter(q=>!q.who), go=(x,y)=>{ s.tx=x; s.ty=clamp(y,30.5,69.5); if (first&&s.wx==null){ s.x=s.tx; s.y=s.ty; } };
  if (free.length&&r<(L.st==='sit'?0.25:0.62)){ const q=free.sort((a,b)=>Math.abs(a.y-s.y)-Math.abs(b.y-s.y))[Math.floor(Math.random()*Math.min(4,free.length))]; q.who=s; L.seat=q; L.st='sit'; L.lean=Math.random()<0.5?'s0':'s1'; L.until=n+9+Math.random()*16; go(q.x,q.y); }
  else if (r<0.74){ const c=LF_GEAR[Math.random()<0.5?0:2]; L.st='drink'; L.until=n+4+Math.random()*3; go(lfX(t,3.9),c[1]+(Math.random()<0.5?-1.5:1.5)); L.look=s.y<c[1]?1:-1; }
  else if (r<0.86&&!lfHeavy(s.who)){ L.st='toss'; L.until=n+7+Math.random()*7; go(lfX(t,2.9+Math.random()*0.5),32+Math.random()*36); }
  else { L.st='stand'; L.until=n+6+Math.random()*10; go(lfX(t,2.4+Math.random()*0.9),31+Math.random()*38); L.idle=Math.random(); }
  L.t0=n; }
function lfBusy(s){ return s.L&&s.L.moving; }
function lfWalk(s,v,dt){ const dx=s.tx-s.x, dy=s.ty-s.y, d=Math.hypot(dx,dy); if (d<0.12){ s.vx=s.vy=0; return false; } const u=Math.min(v,d/Math.max(dt,0.001)); s.vx=dx/d*u; s.vy=dy/d*u; s.x+=s.vx*dt; s.y+=s.vy*dt; return true; }
// what just happened, as each bench sees it
function lfMood(){ const r=P.result; if (P.phase!=='dead'||!r||P.kick&&r.type!=='fg') return null; const g=(r.spot||0)-P.los, bad=/^(int|fumble|sack)$/.test(r.type); if (r.type==='td') return {O:P.retStart!=null?-2:2,D:P.retStart!=null?2:-2}; if (r.type==='int'||r.type==='fumble') return {O:-2,D:2}; if (bad) return {O:-1,D:1}; if (r.type==='tackle'&&g>=12) return {O:1,D:-1}; if (r.type==='fg'&&/GOOD|3/.test(r.big||'')&&!/NO/.test(r.big||'')) return {O:1,D:0}; return null; }
{ const _s=sidelineTick; sidelineTick=function(dt){ try{ lfMuster(); }catch(e){} if (!LF.ok) return _s.apply(this,arguments); let mood=lfMood(); if (mood&&WD) mood={O:mood.D,D:mood.O}; const n=lfNow(), hot=mood&&LF.rp===P?null:mood; if (hot){ LF.rp=P; LF.rt=n; LF.rm=mood; } if (!mood) LF.rm=null;
  // men still leaving the field finish that first, at a run
  const keep=new Map(); for (const t of ['O','D']) for (const s of SIDE[t].values()){ s.L=s.L||{st:'',t0:n,until:0,o:Math.random()*9,fresh:1}; if (s.wx==null) keep.set(s,[s.x,s.y,s.vx,s.vy]); }
  _s.apply(this,arguments); for (const [s,k] of keep) [s.x,s.y,s.vx,s.vy]=k;
  const ball=P.carrier?P.carrier.y:P.qb.y;
  for (const t of ['O','D']){ const T=lfTeam(t); for (const q of T.seats) if (q.who&&(!SIDE[t].has(q.who.who.id)||SIDE[t].get(q.who.who.id)!==q.who)) q.who=null;
    for (const s of SIDE[t].values()){ if (s.wx!=null) continue; const L=s.L; if (n>L.until||L.st===''){ lfPick(s,t,T,L.fresh&&s.x===s.tx&&s.y===s.ty); L.fresh=0; } L.moving=lfWalk(s,1.55+(L.o%0.5),dt); if (L.moving) L.t0=n; }
    // the head coach keeps level with the ball; the other one trails him
    for (const c of T.staff){ if (c.k==='tr') continue; const want=clamp(P.los+(c.k==='hc'?-2.5:4.5)+Math.sin(n*0.13+c.a)*3,26,74); if (n>c.until){ c.until=n+2.5+Math.random()*4; if (Math.abs(want-c.y)>2.2||Math.random()<0.45) c.ty=want+(Math.random()-0.5)*4; c.pose=['c0','c1','c0','c2'][Math.floor(Math.random()*4)]; } if (lfWalk(c,1.5,dt)) c.face=c.vy>=0?1:-1; else c.face=ball>=c.y?1:-1; }
    // the trainer: fill up at the cooler, find someone, hand him a bottle, move on
    const h=T.staff[2]; if (h.to&&(!SIDE[t].has(h.to.who.id)||h.to.L.moving&&h.st!=='go')) { h.to=null; h.st=''; }
    if (!h.st){ const c=[...SIDE[t].values()].filter(s=>s.wx==null&&s.L.st==='sit'&&!s.L.moving&&!s.L.water); if (c.length&&n>h.until){ h.to=c[Math.floor(Math.random()*c.length)]; h.st='go'; h.tape=Math.random()<0.2; h.ty=h.to.y-1.05; h.tx=lfX(t,4.3); } else if (n>h.until){ h.until=n+2; h.ty=LF_GEAR[Math.random()<0.5?0:2][1]+1.4; h.tx=lfX(t,3.6); } }
    if (lfWalk(h,2.1,dt)) h.face=h.vy>=0?1:-1; else if (h.st==='go'){ h.st='give'; h.t0=n; h.face=1; } else if (h.st==='give'){ const d=n-h.t0; if (d>(h.tape?4.5:1.1)){ if (!h.tape){ h.to.L.water=n+3.4; h.to.L.until=Math.max(h.to.L.until,n+5); } h.to=null; h.st=''; h.until=n+0.8+Math.random()*2; } }
    for (const s of SIDE[t].values()) if (s.L.water&&n>s.L.water) s.L.water=0; } }; }
// which pose a man on the sideline is in right now: [cell, facing, extras]
function lfSidePose(s,t){ const L=s.L, n=lfNow(), o=L.o, m=LF.rm?LF.rm[t]:0, d=n-(LF.rt||0)-(o%1)*0.45, look=(P.carrier?P.carrier.y:P.los)>=s.y?1:-1; if (L.moving) { const c=hrCell(lfWho(s.who),'w',n*5.2+o); return [c,s.vy>=0?1:-1]; }
  if (m&&d>0&&!REDUCED){ const big=Math.abs(m)>1, T=big?4.2:2; if (d<T){ if (m>0){ const j=Math.floor(o*7)%6, up=big||L.st!=='sit'||j<3; if (!up) return ['s0',look]; const h=Math.abs(Math.sin(d*(6+o%2)))*(big?0.34:0.16)*Math.max(0,1-d/T);
        const yay=lfYay(s.who); return j===0?[yay,look,{hop:h}]:j===1?['cl',look,{hop:Math.floor(d*6)%2*0.03}]:j===2?['hi',look,{hop:d<0.7?h:0}]:j===3?['pr',look]:j===4?(big?['d'+Math.floor(d*3.4)%3,Math.floor(d*1.7)%2?1:-1]:['cl',look]):[yay,look,{hop:h*0.7}]; }
      if (L.st!=='sit') return [big&&o%3<1.2?'db':'dj',look]; } }
  if (L.st==='sit'){ if (L.water) return [n%2.4<1.7?'s2':'s0',1]; return [Math.floor((n+o*3)/7)%4===3?(L.lean==='s0'?'s1':'s0'):L.lean,Math.floor((n+o*5)/9)%3?look:-look]; }
  if (L.st==='drink') return [(n-L.t0)%2.6>0.8?'s3':'dj',L.look||1];
  if (L.st==='toss'){ const u=((n+o)%1.5)/1.5; return [u<0.1?'t0':u<0.22?'t1':'t2',look*-1,{ball:u}]; }
  const i=L.idle, c=(n+o)%8; return [i<0.4&&c<2.5?'cl':'dj',(c+i*8)%8>6?-look:look]; }
function lfBall(X,Y,s,r){ cx.save(); cx.translate(X,Y); cx.rotate(r); cx.fillStyle='#8b4a1f'; cx.strokeStyle='#2a1406'; cx.lineWidth=Math.max(0.6,s*0.05); cx.beginPath(); cx.ellipse(0,0,0.3*s,0.18*s,0,0,7); cx.fill(); cx.stroke(); cx.strokeStyle='#fff'; cx.lineWidth=Math.max(0.6,s*0.045); cx.beginPath(); cx.moveTo(-0.1*s,-0.05*s); cx.lineTo(0.1*s,-0.05*s); cx.stroke(); cx.restore(); }
function lfSideDraw(p,t){ const w=p.who; if (!w||!p.L) return false; const [k,f,o]=lfSidePose(p,t); if (!lfMan(p,w,k,f,false,o)) return false;
  if (o&&o.ball!=null){ const u=o.ball, z=proj(p.y,p.x), hx=-(MIR?-f:f)*0.62*z.s; const v=clamp((u-0.16)/0.84,0,1), h=1.55+(u<0.16?-0.1*Math.sin(u/0.16*3.1):Math.sin(v*Math.PI)*1.35); lfBall(z.X+hx,z.Y-h*z.s,z.s,v*12.6*f); } return true; }
{ const _d=drawSpriteAt; drawSpriteAt=function(p,team,opts){ try{ if (LF.ok&&HR.ok&&p.bench&&p.wx==null&&lfSideDraw(p,p.who&&SIDE.D.get(p.who.id)===p?'D':'O')) return; }catch(e){ if (!LF.err){ LF.err=1; console.error(e); } } return _d.apply(this,arguments); }; }
// staff, benches and gear join the painter's list
function lfList(list){ if (!LF.ok||P.kick&&P.kick.view==='fg') return; for (const t of ['O','D']){ const T=lfTeam(t), kit=t==='O'?(MATCH.season&&MATCH.kitU?hrNorm(MATCH.kitU):{jersey:MATCH.us.c1,helmet:MATCH.us.c2}):(MATCH.season&&MATCH.kitT?hrNorm(MATCH.kitT):{jersey:MATCH.them.c1,helmet:MATCH.them.c2}), club=t==='O'?{jersey:MATCH.us.c1,helmet:MATCH.us.c2}:{jersey:MATCH.them.c1,helmet:MATCH.them.c2}, n=lfNow();
    const add=(y,x,fn)=>{ const z=proj(y,x); if (z.X<-60||z.X>W+60||z.Y>H+z.s*3||!(z.s>0)) return; list.push({side:1,p:{x,y},lf:()=>fn(z)}); };
    for (const y of LF_BY) add(y,lfX(t,4.9)+0.12,z=>{ const q=lfStaff('pb',club,0,0); if (q) lfPut(q,HERO_META.pb,z,2.5*z.s/112*1.62,1,{noShadow:1}); });
    for (const [c,y,x,f] of LF_GEAR) add(y,lfX(t,x),z=>{ const q=lfStaff(c,club,0,0); if (q) lfPut(q,HERO_META[c],z,2.5*z.s/112*f,1,{sh:0.5}); });
    for (const c of T.staff) add(c.y,c.x,z=>{ const mv=Math.hypot(c.vx||0,c.vy||0)>0.2, m=LF.rm?LF.rm[t]:0, d=n-(LF.rt||0); let k; if (c.k==='tr') k=mv?(Math.floor(n*5+c.a)%2?'r1':'r0'):c.st==='give'?(c.tape?'r3':'r2'):'r1'; else k=mv&&!(m>1)?(Math.floor(n*4+c.a)%2?'cw1':'cw0'):m>0&&d<2.6?'c3':m<0&&d<2.6?'c2':c.pose||'c0';
      const fc=MIR?-c.face:c.face, q=lfStaff(k,club,c.v,fc<0); if (q) c._q=[q,k,fc]; if (c._q) lfPut(c._q[0],HERO_META[c._q[1]],z,2.5*z.s/112*(c.k==='tr'?0.93:0.99),c._q[2],{hop:k==='c3'&&!REDUCED?Math.abs(Math.sin(d*7))*0.12:0}); }); } }

// ----------------------- touchdowns -----------------------
// The first men there meet him one at a time: a chest bump, a high five. Everyone else reacts in his own way. Then they finish it together.
//   crew: line up and dance in step     lift: the big men put him on their shoulders     photo: squeeze in for the camera     none: they stay loose
let LF_LAST='';
{ const _t=tdStart; tdStart=function(r){ _t.apply(this,arguments); const K=TDC; if (!K||K.P!==P||K.lf||!LF.ok||REDUCED||!K.c.who) return; const w=K.c.who, big=lfHeavy(w), all=['crew','lift','photo','loose'].filter(f=>f!==LF_LAST), W_=CFG.fieldW;
  const lifters=K.m.filter(q=>q.p.who&&lfHeavy(q.p.who)); let fin=K.big?'lift':all[Math.floor(Math.random()*all.length)]; if (fin==='lift'&&(big||K.m.length<3)) fin='crew'; LF_LAST=fin;
  const solo={WR:['slide','step','shimmy','sky'],RB:['step','slide','sky'],QB:['sky','wink','step'],BIG:['spike']}[K.job], so=solo[Math.floor(Math.random()*solo.length)];
  K.T=K.big?6.4:5.4; K.lf={fin,so,ev:[],cur:null,done:0,at:K.big?3.3:2.9,lifters};
  if (so==='slide'){ K.ey=Math.min(106.6,K.ey+1.6); }
  // two run straight at him, the rest arrive when they arrive and stop in a loose crowd
  const kinds=['bump','five','bump','five']; K.m.forEach((q,i)=>{ const s=i%2?1:-1; if (i<3){ q.tx=clamp(K.ex+(i===2?-0.35:0.15*s),1,W_-1); q.ty=K.ey+s*(i===2?2.3:1.15); q.go=0.2+i*0.28; q.kind=kinds[i]; } else { const a=0.7+i*2.1, R=3.5+0.6*(i%3); q.tx=clamp(K.ex+Math.cos(a)*R*0.95,1,W_-1); q.ty=clamp(K.ey+Math.sin(a)*R,100.8,109); q.go=0.5+i*0.17; } q.o=Math.random()*9; q.j=Math.floor(Math.random()*5); });
  if (fin==='crew'||fin==='photo'||fin==='lift'){ const row=[K.c,...K.m.map(q=>q.p)].slice(0,K.big?7:6); K.lf.row=row; } }; }
{ const _t=tdTick; tdTick=function(dt){ const K=TDC, L=K&&K.lf; if (!L||K.P!==P) return _t.apply(this,arguments); const c=K.c, hold=K.m.map(q=>[q,q.p.x,q.p.y]);
  _t.apply(this,arguments); if (TDC!==K) return; const t=K.t;
  // our own legs: each man leaves on his own time and eases in instead of sliding to a stop
  for (const [q,x,y] of hold){ const p=q.p; p.x=x; p.y=y; const dx=q.tx-x, dy=q.ty-y, d=hyp(dx,dy); if (t<q.go||d<0.08){ p.vx=p.vy=0; if (t>=q.go&&q.at==null) q.at=t; continue; } const v=Math.min(d/Math.max(dt,0.001),L.go2?2.6+d*1.5:Math.min(8.4,2.2+d*2.1)); p.vx=dx/d*v; p.vy=dy/d*v; p.x+=p.vx*dt; p.y+=p.vy*dt; if (d-v*dt<0.1&&q.at==null) q.at=t; }
  // meet and greet, one at a time
  if (!L.go2){ if (L.cur&&t>L.cur.t0+L.cur.d){ const q=L.cur.q, s=q.p.y>=c.y?1:-1; q.ty=clamp(q.ty+s*0.9,100.6,109.4); q.tx=clamp(q.tx+(q.i%2?1.5:-1.3),1,CFG.fieldW-1); q.at=null; L.cur=null; } if (!L.cur&&t>K.Tr+0.45){ const q=K.m.find(o=>o.kind&&!o.met&&o.at!=null); if (q){ q.met=1; L.cur={q,k:q.kind,t0:t,d:q.kind==='bump'?0.52:0.5}; if (q.kind==='bump') setTimeout(()=>{ if (TDC===K){ SFX.thud(0.7); P.shake=Math.max(P.shake||0,0.05); } },230); else setTimeout(()=>{ if (TDC===K) SFX.slap(); },190); } } }
  if (!L.go2&&t>L.at&&L.fin!=='loose'){ L.go2=t; L.cur=null; const row=L.row, W_=CFG.fieldW, n=row.length; const sp=L.fin==='crew'?1.75:1.7, y0=clamp(K.ey,100.9+sp*(n-1)/2,109.4-sp*(n-1)/2), put=(p,x,y)=>{ if (p===c){ L.cx=x; L.cy=y; } else { const q=K.m.find(o=>o.p===p); if (q){ q.tx=clamp(x,1,W_-1); q.ty=y; q.at=null; q.go=t+Math.random()*0.15; } } };
    if (L.fin==='crew'){ const o=row.slice().sort((a,b)=>a.y-b.y); o.forEach((p,i)=>put(p,K.ex,y0+(i-(n-1)/2)*sp)); }
    if (L.fin==='photo'){ const mates=row.filter(p=>p!==c); put(c,K.ex-1.1,y0); mates.forEach((p,i)=>{ const fr=i<2; put(p,K.ex+(fr?-1.1:1.2),y0+(fr?(i?1.8:-1.8):(i-2-(mates.length-3)/2)*1.9)); }); L.front=mates.slice(0,2); }
    if (L.fin==='lift'){ const m=K.m.slice().sort((a,b)=>(lfHeavy(b.p.who||{})?1:0)-(lfHeavy(a.p.who||{})?1:0)), two=m.slice(0,2); L.two=two.map(q=>q.p); put(c,K.ex,K.ey); two.forEach((q,i)=>put(q.p,K.ex+0.25,K.ey+(i?0.85:-0.85))); m.slice(2).forEach((q,i)=>put(q.p,K.ex+(i%2?0.9:-1.0),clamp(K.ey+(i%2?1:-1)*(2.3+0.55*i),100.6,109.5))); } }
  if (L.go2&&L.cx!=null&&t>K.Tr){ const k=1-Math.exp(-5*dt); L.px=L.px??c.x; L.py=L.py??c.y; L.px+=(L.cx-L.px)*k; L.py+=(L.cy-L.py)*k; L.mv=hyp(L.cx-L.px,L.cy-L.py); c.x=L.px; c.y=L.py; }
  if (L.fin==='photo'&&L.go2&&!L.shot&&t>L.go2+1.35){ L.shot=t; try{ SFX.slap(); }catch(e){} } }; }
const lfDance=(b,f)=>{ const s=['d0','d0','d1','d1','d2','d2','d0','d3'][b%8], fl=[1,-1,1,-1,1,-1,1,1][b%8]; return [s,f?f*fl:fl]; };
// everyone's pose during it: [cell, facing, extras, bareheaded]
function lfTd(p,team){ const K=TDC, L=K&&K.lf; if (!L||K.P!==P||P.phase!=='dead'||p.hud) return null; const t=K.t, c=K.c, w=p.who; if (!w) return null; const run=(sp)=>[hrCell(lfWho(w),'w',t*8+(p.x||0)),p.vy>=0?1:-1], face=y=>y>=p.y?1:-1;
  if (team==='D'){ if (!P.def.includes(p)||hyp(p.vx||0,p.vy||0)>0.5||t<0.75) return null; const i=P.def.indexOf(p), near=hyp(p.x-c.x,p.y-c.y)<14; return near&&t<2.4&&i%2===0?['db',-1]:[i%3===1?'0':'dj',i%2?-1:1]; }
  const G2=L.go2?t-L.go2:-1, beat=Math.floor(Math.max(0,G2-0.75)/0.36), bob=Math.abs(Math.sin(Math.max(0,G2-0.75)/0.36*Math.PI))*0.07;
  if (p===c){ if (t<K.Tr) return null; const s=t-K.Tr;
    if (G2>=0){ if (L.mv>0.35) return [hrCell(lfWho(w),'w',t*7),L.cy>=p.y?1:-1];
      if (L.fin==='crew') return G2<0.75?['cl',1]:[...lfDance(beat),{hop:bob}];
      if (L.fin==='photo') return ['d2',1]; if (L.fin==='lift'){ const u=clamp((G2-0.55)/0.4,0,1), e=u*u*(3-2*u); return [u<0.2?'cl':Math.floor(t*0.9)%2?'pr':'1',1,{hop:e*1.32+(u>=1?Math.abs(Math.sin(t*6.2))*0.12:0),ox:0}]; } }
    if (L.cur){ const u=(t-L.cur.t0)/L.cur.d, f=face(L.cur.q.p.y); return L.cur.k==='bump'?['ch',f,{hop:Math.sin(clamp(u,0,1)*Math.PI)*0.62,ox:f*Math.sin(clamp(u,0,1)*Math.PI)*0.22}]:['hi',f,{hop:u<0.5?0.1*Math.sin(u*6.28):0}]; }
    if (L.so==='spike'&&s<0.8) return null;
    if (L.so==='slide'&&s<1.0) return ['kn',1,{noShadow:0}]; if (L.so==='sky'&&s<1.1) return ['pr',1]; if (L.so==='wink'&&s<1.0) return ['wk',1];
    const b=Math.floor(s/0.33); return L.so==='shimmy'?[b%4===3?'d3':'d2',b%2?1:-1,{hop:Math.abs(Math.sin(s*9.5))*0.05}]:L.so==='sky'||L.so==='wink'?(b%6<3?['1',1]:['cl',1]):[...lfDance(b),{hop:Math.abs(Math.sin(s*9.5))*0.07}]; }
  const q=K.m.find(o=>o.p===p); if (!q){ if (hyp(p.vx||0,p.vy||0)>0.5||t<0.8) return null; return [p===P.qb?(t%3<1.6?'pr':'cl'):t%2.6<1.5?'cl':lfYay(w),1]; }
  if (hyp(p.vx||0,p.vy||0)>0.6) return hyp(p.vx,p.vy)>4.2?null:run(); if (t<q.go&&!L.go2) return ['hi',1];
  if (G2>=0){ if (L.fin==='crew') return G2<0.75?['cl',1]:[...lfDance(beat),{hop:bob}];
    if (L.fin==='photo'){ const i=L.row.indexOf(p); return L.front.includes(p)?[L.front[0]===p?'kn':'d2',L.front[0]===p?1:-1]:[[lfYay(w),'pr',lfHeavy(w)?'hi':'wk','hi','d3'][i%5],1]; }
    if (L.fin==='lift'){ if (L.two.includes(p)) return G2<0.5?['cl',face(c.y)]:['li',face(c.y),{hop:G2>1&&Math.abs(Math.sin(t*6.2))*0.05}]; const j=(q.j+Math.floor((t+q.o)*0.8))%4; return [['cl',lfYay(w),'hi','cl'][j],face(c.y),j===1?{hop:Math.abs(Math.sin(t*7+q.o))*0.2}:null]; } }
  if (L.cur&&L.cur.q===q){ const u=clamp((t-L.cur.t0)/L.cur.d,0,1), f=face(c.y); return L.cur.k==='bump'?['ch',f,{hop:Math.sin(u*Math.PI)*0.62,ox:f*Math.sin(u*Math.PI)*0.22}]:['hi',f]; }
  if (q.kind&&!q.met) return ['hi',face(c.y)]; const j=(q.j+Math.floor((t+q.o)*0.95))%5; return j===0?['pr',1]:j===1?[...lfDance(Math.floor(t/0.36))]:j===2?[lfYay(w),face(c.y),{hop:Math.abs(Math.sin(t*6.5+q.o))*0.16}]:['cl',face(c.y),{hop:Math.floor(t*6+q.o)%2*0.03}]; }
{ const _d=drawSpriteAt; drawSpriteAt=function(p,team,opts){ try{ if (TDC&&TDC.lf&&LF.ok&&HR.ok&&!p.bench&&team!=='R'){ const k=lfTd(p,team); if (k&&lfMan(p,p.who,k[0],k[1],true,{full:1,...k[2]})){ const o=pickPose(p,team); p._rk=o.k; p._rf=o.face; return; }
    } }catch(e){ if (!LF.err2){ LF.err2=1; console.error(e); } } return _d.apply(this,arguments); }; }
// the photo itself
{ const _z=drawJuiceOverlay; drawJuiceOverlay=function(){ const o=_z.apply(this,arguments), L=TDC&&TDC.P===P&&TDC.lf; if (L&&L.shot){ const a=clamp(1-(TDC.t-L.shot)/0.4,0,1); if (a>0){ cx.fillStyle='rgba(255,255,255,'+(0.75*a*a)+')'; cx.fillRect(0,0,W,H); } } return o; }; }
