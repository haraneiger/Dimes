// ======================= LIFE: what they do between moments =======================
// A second sheet of poses, in the same format as the heroes: tossing a ball, dancing, sitting, drinking, high fives, plus the coaches, the trainer and the gear.
// Three users: the player cam on the title screen, both sidelines, and everyone who isn't lying down after a touchdown.
const LF_SRC='/*SRC*/';
Object.assign(HERO_META,/*META*/);
HERO_META.px={...HERO_META.pt};   // the trunk: soul/ has a celebration called pt
const LF={ok:false,c:new Map(),made:0,looks:new WeakMap(),kit:{},st:new Map(),props:{}};
{ const im=new Image(); im.onload=()=>{ try{ const c=document.createElement('canvas'); c.width=im.width; c.height=im.height; const g=c.getContext('2d',{willReadFrequently:true}); g.drawImage(im,0,0); LF.w=im.width; LF.h=im.height/2; LF.px=pxClean(g.getImageData(0,0,im.width,im.height).data); LF.ok=true; }catch(e){} }; im.src=LF_SRC; }
const lfHash=s=>{ let h=2166136261; s=String(s); for (let i=0;i<s.length;i++) h=Math.imul(h^s.charCodeAt(i),16777619); return (h>>>0)/4294967296; };
// a quick game's players carry a skin tone but no face: give each one a look he keeps
function lfWho(w){ if (w.look) return w; let q=LF.looks.get(w); if (!q){ const R=lrng(Math.floor(lfHash(w.id+w.last)*1e9)+1), look=makeLook(R,w.pos); if (w.tone!=null) look.skin=w.tone*2+(R()<0.5?0:1); q={...w,look,ref:w.ref||null}; if (!q.ref) delete q.ref; LF.looks.set(w,q); } return q; }
function lfKit(w){ const k=(w.ref||w).team+'/'+w.team+'/'+MATCH.us.ab+MATCH.them.ab+(MATCH.season&&MATCH.kitT?MATCH.kitT.jersey+MATCH.kitU.jersey:''), n=performance.now(), o=LF.kit[k]; if (o&&n-o.at<700) return o.v; const v=hrKitIn(w); LF.kit[k]={at:n,v}; return v; }
// in a quick game the men on the field wear the brighter red and blue their art was painted in: match it, so a sub doesn't change shirts on his way to the bench
{ const _k=hrKitIn, F={'#9a2020':'#c93631','#0f2448':'#304476'}; hrKitIn=function(w){ const k=_k.apply(this,arguments); return !MATCH.season&&k&&F[k.jersey]?{...k,jersey:F[k.jersey]}:k; }; }
const lfHeavy=w=>/^(OL|DL)$/.test(hrPos(w));
// every pose has to look like the same man: big men have their own drawings (…H), and the slighter positions are drawn a little narrower
const lfWide=(w,cell)=>HERO_META[cell].b&&!lfHeavy(w)&&/^(QB|WR|CB|S|K)$/.test(hrPos(w))?0.9:1, lfSc=cell=>HERO_META[cell].sc||1;
// a celebration without a second football in it
const lfYay=w=>/^(QB|RB|WR|TE)$/.test(hrPos(w))?'pr':'1';
const lfCell=(w,k)=>k[0]==='d'&&k.length===2&&k[1]<'4'&&lfHeavy(w)?'g'+k[1]:HERO_META[k+'H']&&lfHeavy(w)?k+'H':k==='w'?hrCell(w,'w',0):k==='0'||k==='1'?hrPos(w)+k:k;
const LF_CAP=1300;
function lfKeep(key,cv){ if (LF.c.size>=LF_CAP) LF.c.delete(LF.c.keys().next().value); LF.c.set(key,cv); return cv; }
// new drawings get a few milliseconds a frame, so nothing ever hitches; until his is ready he holds the last one
function lfRoom(){ const n=performance.now(); if (n-(LF.fr||0)>12){ LF.fr=n; LF.bud=4.5; } return LF.bud>0; }
const lfSpent=t=>{ LF.bud=(LF.bud||0)-(performance.now()-t); };
function lfGet(w,kit,cell,helm,flip,half,now){ const key=w.id+'|'+w.num+'|'+kit.jersey+kit.helmet+cell+(helm?'h':'')+(flip?'f':'')+(half?'s':'')+Object.values(w.look).join(), hit=LF.c.get(key); if (hit){ LF.c.delete(key); LF.c.set(key,hit); return hit; }
  if (!now&&!lfRoom()) return null; const n=performance.now(), q=hrSprite(w,kit,cell,helm,flip,1); if (!q) return null; if (!half){ lfSpent(n); return lfKeep(key,q); }
  const c=document.createElement('canvas'); c.width=c.height=64; const g=c.getContext('2d'); g.imageSmoothingEnabled=true; g.drawImage(q,0,0,64,64); lfSpent(n); return lfKeep(key,c); }
// coaches and trainers: their own face and hair, the club's colour on the shirt
const LF_CREW=[{skin:1,hair:'#9b9b9b'},{skin:4,hair:'#2a2320'},{skin:0,hair:'#6b3d22'},{skin:3,hair:'#1c1410'}];
function lfStaff(cell,kit,v,flip){ const key='#'+cell+kit.jersey+v+(flip?'f':''), hit=LF.c.get(key); if (hit) return hit; if (!LF.ok) return null; if (!lfRoom()) return null; const t0=performance.now();
  const m=HERO_META[cell], W=LF.w, S=LF.px, off=LF.h*W*4, X0=m.i%7*128, Y0=Math.floor(m.i/7)*128, c=document.createElement('canvas'); c.width=c.height=128; const g=c.getContext('2d'), D=g.createImageData(128,128), d=D.data, K=kitOf({jersey:kit.jersey,helmet:kit.helmet,c1:kit.jersey,c2:kit.helmet}), Q=LF_CREW[v], sk=hexRGB(HR_SKIN[Q.skin]), hc=hexRGB(Q.hair);
  for (let y=0;y<128;y++) for (let x=0;x<128;x++){ const s=((Y0+y)*W+X0+x)*4; if (!S[s+3]) continue; const i=(y*128+x)*4, t=S[off+s], k=S[s]/128; let o=[S[s],S[s+1],S[s+2]]; if (t===50) o=[sk[0]*Math.pow(k,0.9),sk[1]*Math.pow(k,1.05),sk[2]*Math.pow(k,1.12)]; else if (t===100) o=shadeTo(K.j,S[s]/255,0.8,0.3); else if (t===200) o=[hc[0]*k,hc[1]*k,hc[2]*k]; d[i]=o[0]; d[i+1]=o[1]; d[i+2]=o[2]; d[i+3]=255; }
  g.putImageData(D,0,0); lfSpent(t0); return lfKeep(key,c); }
// put a man (or a cooler) on the field at world (y,x)
function lfPut(img,m,z,f,face,o){ o=o||{}; const u=o.wide||1, al=(o.alpha==null?1:o.alpha)*(typeof blHide==='function'?blHide(z):1); if (al<=0.02) return; const g0=cx.globalAlpha; cx.globalAlpha=g0*al; if (!o.noShadow){ cx.fillStyle='#00000055'; cx.beginPath(); cx.ellipse(z.X,z.Y,(o.sh||0.62)*z.s,0.2*z.s,0,0,7); cx.fill(); }
  cx.save(); cx.translate(z.X+(o.ox||0)*z.s,z.Y-(o.hop||0)*z.s); if (o.rot) cx.rotate(o.rot); cx.scale(face*u,o.sy||1); cx.imageSmoothingEnabled=true; cx.drawImage(img,-m.fx*f,-m.fy*f,128*f,128*f); cx.restore(); cx.globalAlpha=g0; }
// draws him in a pose. false means nothing of his is ready yet
function lfMan(p,w0,k,face,helm,o){ const sd=o&&o.side; if (MIR&&!sd) face=-face; const w=lfWho(w0), kit=lfKit(w0), cell=lfCell(w,k), z=sd?lfP(p.y,p.x):proj(p.y,p.x), half=z.s<15&&!(o&&o.full), fl=face<0, q=lfGet(w,kit,cell,helm,fl,half), m=HERO_META[cell];
  if (q) p._lf=[q,m,fl,cell]; else if (!p._lf) return false;
  const [q1,m1,f1,c1]=p._lf; lfPut(q1,m1,z,2.5*z.s/112*hrSize(w)*lfSc(c1),f1?-1:1,{wide:lfWide(w,c1),...o}); return true; }

// ----------------------- the sidelines -----------------------
// Each side has four benches, a cooler, a fan and a trunk. Every man off the field picks something to do, does it for a while, then picks again.
// Two coaches follow the ball, a trainer carries water to whoever has been out there. All of them look up when something happens.
const LF_BY=[34.2,42.4,50.6,58.8], LF_SG=t=>t==='O'?1:-1;
const lfX=(t,k)=>t==='O'?CFG.fieldW+k:-(4.1+(k-2)*0.5);   // the near side is packed into the strip between the white line and the edge of the screen: low enough that no head covers the play, high enough that a man sitting down is still in the picture
const LF_GEAR=[['pc',38.3,4.7,0.62],['px',46.5,5.1,0.6],['pc',54.7,4.7,0.62],['pf',63,4.6,0.62]];
const lfSeats=t=>LF_BY.flatMap(y=>[-1.45,0,1.45].map(d=>({y:y+d,x:lfX(t,4.9)})));
const LT={O:null,D:null};
function lfTeam(t){ let T=LT[t]; if (T&&T.g===G) return T; const R=Math.random, mk=(k,y,x,v)=>({k,v,y,x:lfX(t,x),ty:y,tx:lfX(t,x),face:R()<0.5?1:-1,until:0,pose:'',a:R()*9});
  return LT[t]={g:G,seats:lfSeats(t).map(s=>({...s,who:null})),staff:[mk('hc',P.los,2.0,t==='O'?0:1),mk('ac',P.los+6,2.3,t==='O'?1:2),mk('tr',39,3.4,t==='O'?2:3)],react:null}; }
const lfNow=()=>performance.now()/1000;
// The sidelines live in the picture, not in the play: when the ball changes hands the field is mirrored, and nobody on a bench may move because of it.
const lfP=(y,x)=>proj(MIR?100-y:y,x), lfBallY=()=>{ const y=P.carrier?P.carrier.y:P.phase==='presnap'?P.los:P.qb.y; return WD?100-y:y; }, lfLos=()=>WD?100-P.los:P.los;
// Nobody appears or vanishes. A man coming off the field jogs in from the edge with his helmet on; a man going on runs from wherever he was to the edge.
const LF_MEN={O:{known:new Map(),out:[]},D:{known:new Map(),out:[]}};
const lfEdge=t=>lfX(t,1.0);
function lfMuster(){ const R=G&&G.rost; if (!R||!R.us||!R.them) return; const n=lfNow(), nu=SIDE.r!==R; if (nu){ SIDE.r=R; SIDE.p=null; SIDE.O.clear(); SIDE.D.clear(); LT.O=LT.D=null; LF.warm=null; LF.wd=!!WD; for (const t of ['O','D']){ LF_MEN[t].known.clear(); LF_MEN[t].out.length=0; } }
  if (LF.wd!==!!WD){ LF.wd=!!WD; for (const t of ['O','D']) for (const s of SIDE[t].values()) if (s.wx!=null){ s.wx=null; s.wy=null; } }
  if (SIDE.p!==P){ SIDE.p=P; const now=onField(P); for (const [t,k] of [['O','us'],['D','them']]){ const M=SIDE[t]; for (const id of [...M.keys()]) if (now.has(id)) M.delete(id); for (const who of R[k].list) if (!now.has(who.id)&&!M.has(who.id)){ const b=benchSpot(who); M.set(who.id,{who,x:b.x,y:b.y,tx:b.x,ty:b.y,vx:0,vy:0,bench:true,role:who.pos}); } } }
  for (const t of ['O','D']){ const V=LF_MEN[t], M=SIDE[t], T=lfTeam(t); for (const [id,s] of V.known) if (!M.has(id)){ if (s.L&&s.L.seat){ s.L.seat.who=null; s.L.seat=null; } if (LF.went&&LF.went.has(id)) continue; if (s.wx==null&&s.L&&lfAlpha(s,n)>0.3) V.out.push({who:s.who,x:s.x,y:s.y,vx:0,vy:0,bench:true,L:{...s.L,st:'out',water:0,moving:true,born:null,helm:1,gone:n},_lf:s._lf}); }
    for (const [id,s] of M){ const o=V.known.get(id); if (o===s) continue; if (o&&s.wx==null){ s.L=o.L; s.x=o.x; s.y=o.y; s.tx=o.tx; s.ty=o.ty; s._lf=o._lf; if (s.L.seat) s.L.seat.who=s; continue; }
      s.L={st:'',t0:n,until:0,o:lfHash(id)*9,look:1}; if (s.wx!=null){ s.L.helm=1; continue; } if (nu){ s.L.fresh=1; continue; }
      s.x=lfEdge(t); s.y=clamp(lfBallY()+(Math.random()-0.5)*22,31,69); s.L.helm=1; s.L.born=n+Math.random()*1.3; lfPick(s,t,T); }
    V.known=new Map(M); for (let i=V.out.length-1;i>=0;i--) if (n-V.out[i].L.gone>3||V.out[i].L.end&&n>V.out[i].L.end) V.out.splice(i,1); } LF.went=null; }
const lfAlpha=(s,n)=>{ const L=s.L; let a=1; if (L.born!=null) a=clamp((n-L.born)/0.4,0,1); if (L.vis!=null) a=Math.min(a,clamp((n-L.vis)/0.3,0,1)); if (L.end) a=Math.min(a,clamp((L.end-n)/0.35,0,1)); return a; };
// a sub who's near enough runs on from his place on the bench rather than from the white line
{ const _b=subIn; subIn=function(P_,prev,jog){ const at=new Map(); if (jog&&LF.ok) for (const t of ['O','D']) for (const [id,s] of LF_MEN[t].known) if (s.wx==null) at.set(id,s); const r=_b.apply(this,arguments); if (at.size){ LF.went=new Set(); for (const o of [...P_.recs,...P_.ol,P_.qb,...P_.def]) if (o.who&&o.sub&&o.walk){ const q=at.get(o.who.id); if (q&&Math.abs(q.y-o.y)<14){ o.x=q.x; o.y=q.y; LF.went.add(o.who.id); } } } return r; }; }
// somewhere nobody else is standing or heading
function lfSpot(s,t,T,x,y0,sp){ let best=null; for (let i=0;i<9;i++){ const y=clamp(y0+(i?(Math.random()-0.5)*sp:0),30.8,69.2); let d=9; for (const q of SIDE[t].values()) if (q!==s&&q.wx==null) d=Math.min(d,Math.hypot(q.ty-y,(q.tx-x)*0.8)); for (const c of T.staff) d=Math.min(d,Math.hypot(c.ty-y,(c.tx-x)*0.8)); if (!best||d>best[0]) best=[d,y]; if (d>1.7) break; } return best[1]; }
function lfPick(s,t,T,first){ const r=Math.random(), n=lfNow(), L=s.L; if (L.seat){ L.seat.who=null; L.seat=null; } const free=T.seats.filter(q=>!q.who), go=(x,y)=>{ s.tx=x; s.ty=y; if (first){ s.x=x; s.y=y; } }, near=first?31+Math.random()*38:s.y;
  if (free.length&&r<(L.st==='sit'?0.25:0.66)){ const q=free.sort((a,b)=>Math.abs(a.y-near)-Math.abs(b.y-near))[Math.floor(Math.random()*Math.min(3,free.length))]; q.who=s; L.seat=q; L.st='sit'; L.lean=Math.random()<0.5?'s0':'s1'; L.until=n+12+Math.random()*20; go(q.x,q.y); return; }
  if (r<0.78){ const cs=[]; for (const c of [LF_GEAR[0],LF_GEAR[2]]) for (const d of [-1.5,1.5]){ const y=c[1]+d, x=lfX(t,3.9); if (![...SIDE[t].values()].some(q=>q!==s&&Math.hypot(q.ty-y,q.tx-x)<1.2)) cs.push([x,y,-Math.sign(d)]); } if (cs.length){ const c=cs.sort((a,b)=>Math.abs(a[1]-near)-Math.abs(b[1]-near))[0]; L.st='drink'; L.until=n+5+Math.random()*3; L.side=c[2]; go(c[0],c[1]); return; } }
  if (r<0.87&&!lfHeavy(s.who)){ L.st='toss'; L.until=n+8+Math.random()*7; const x=lfX(t,2.9+Math.random()*0.4); go(x,lfSpot(s,t,T,x,near,16)); return; }
  L.st='stand'; L.until=n+9+Math.random()*12; L.idle=Math.random(); const x=lfX(t,2.4+Math.random()*0.9); go(x,lfSpot(s,t,T,x,near,16)); }
function lfWalk(s,v,dt){ const dx=s.tx-s.x, dy=s.ty-s.y, d=Math.hypot(dx,dy); if (d<0.1){ s.vx=s.vy=0; return false; } const u=Math.min(v,Math.max(0.7,d*2.2),d/Math.max(dt,0.001)); s.vx=dx/d*u; s.vy=dy/d*u; s.x+=s.vx*dt; s.y+=s.vy*dt; return true; }
// draw the common poses ahead of time, a couple of milliseconds a frame and never during a play
function lfWarm(){ if (P.phase==='live'||P.phase==='run'||P.phase==='air') return; if (!LF.warm){ const q=[]; for (const c of ['pb','pc','px','pf','c0','c1','c2','c3','cw0','cw1','r0','r1','r2','r3']) for (const t of ['O','D']) for (const f of [0,1]) q.push([0,c,t,f]); for (const c of ['w0','dj','s0','s1','w1','w2','w3']) for (const t of ['O','D']) for (const s of SIDE[t].values()) for (const f of [0,1]) q.push([s.who,c,t,f]); LF.warm=q; }
  const t0=performance.now(); while (LF.warm.length&&performance.now()-t0<2.2&&lfRoom()){ const [w0,c,t,f]=LF.warm.shift(); if (!w0){ lfStaff(c,lfClub(t),c[0]==='p'?0:c[0]==='r'?(t==='O'?2:3):(t==='O'?0:1),!!f); if (c[0]==='c') lfStaff(c,lfClub(t),t==='O'?1:2,!!f); continue; } const w=lfWho(w0); if (c[0]==='w'&&c>'w1'&&!/^w3/.test(hrCell(w,'w',0))) continue; lfGet(w,lfKit(w0),c[0]==='w'?hrCell(w,'w',+c[1]):lfCell(w,c),false,!!f,lfHalf(t)); } }
const lfHalf=t=>{ try{ return lfP(50,lfX(t,3)).s<15; }catch(e){ return t==='O'; } };   // the camera may still be setting up
const lfClub=t=>t==='O'?{jersey:MATCH.us.c1,helmet:MATCH.us.c2}:{jersey:MATCH.them.c1,helmet:MATCH.them.c2};
// what just happened, as each bench sees it
function lfMood(){ const r=P.result; if (P.phase!=='dead'||!r||P.kick&&r.type!=='fg') return null; const g=(r.spot||0)-P.los, bad=/^(int|fumble|sack)$/.test(r.type); if (r.type==='td') return {O:P.retStart!=null?-2:2,D:P.retStart!=null?2:-2}; if (r.type==='int'||r.type==='fumble') return {O:-2,D:2}; if (bad) return {O:-1,D:1}; if (r.type==='tackle'&&g>=12) return {O:1,D:-1}; if (r.type==='fg'&&/GOOD|3/.test(r.big||'')&&!/NO/.test(r.big||'')) return {O:1,D:0}; return null; }
{ const _s=sidelineTick; sidelineTick=function(dt){ if (!LF.ok) return _s.apply(this,arguments); try{ lfMuster(); lfWarm(); }catch(e){ if (!LF.err4){ LF.err4=1; console.error(e); } } let mood=lfMood(); if (mood&&WD) mood={O:mood.D,D:mood.O}; const n=lfNow(); if (mood&&LF.rp!==P){ LF.rp=P; LF.rt=n; LF.rm=mood; } if (!mood) LF.rm=null;
  // men still leaving the field finish that first, at a run; the rest move by the rules below
  const keep=new Map(); for (const t of ['O','D']) for (const s of SIDE[t].values()) if (s.wx==null) keep.set(s,[s.x,s.y,s.vx,s.vy]);
  _s.apply(this,arguments); for (const [s,k] of keep) [s.x,s.y,s.vx,s.vy]=k;
  const ball=lfBallY(), los=lfLos();
  for (const t of ['O','D']){ const T=lfTeam(t); for (const q of T.seats) if (q.who&&(!SIDE[t].has(q.who.who.id)||SIDE[t].get(q.who.who.id)!==q.who)) q.who=null;
    for (const s of SIDE[t].values()){ const L=s.L; if (s.wx!=null||!L) continue; if (n>L.until||L.st===''){ lfPick(s,t,T,L.fresh); L.fresh=0; } if (Math.abs(ball-s.y)>3&&n>(L.lk||0)){ const v=ball>s.y?1:-1; if (v!==L.look){ L.look=v; L.lk=n+1.5; } } if (L.born!=null&&n<L.born){ L.moving=true; continue; }
      if (n<(L.trT||0)+0.3&&L.kd===0&&L.moving) continue;   // on his feet first, then he goes
      const far=Math.hypot(s.tx-s.x,s.ty-s.y); L.moving=lfWalk(s,L.helm&&far>5?3.9:1.55+(L.o%0.5),dt); if (L.moving) L.t0=n; else L.helm=0; }
    for (const s of LF_MEN[t].out){ s.tx=lfEdge(t)-LF_SG(t)*0.3; s.ty=clamp(s.y+clamp(ball-s.y,-5,5),28,72); if (n<(s.L.trT||0)+0.3&&s.L.kd===0) continue; const dx=s.tx-s.x, d=Math.hypot(dx,s.ty-s.y)||1, v=Math.min(5.5,2+(n-s.L.gone)*6); s.vx=dx/d*v; s.vy=(s.ty-s.y)/d*v; s.x+=s.vx*dt; s.y+=s.vy*dt; if (!s.L.end&&Math.abs(dx)<1.3) s.L.end=n+0.35; }
    // the head coach keeps level with the ball; the other one trails him
    for (const c of T.staff){ if (c.k==='tr') continue; const want=clamp(los+(c.k==='hc'?-2.5:4.5)+Math.sin(n*0.13+c.a)*3,26,74), off=Math.abs(want-c.y); if (n>c.until){ c.until=n+3+Math.random()*4; if (off>2.2||Math.random()<0.45) c.ty=want+(Math.random()-0.5)*4; c.pose=['c0','c1','c0','c2'][Math.floor(Math.random()*4)]; } if (lfWalk(c,off>10?3.2:1.5,dt)) c.face=c.vy>=0?1:-1; else if (Math.abs(ball-c.y)>2.5) c.face=ball>=c.y?1:-1; }
    // the trainer: fill up at the cooler, find someone, hand him a bottle, move on
    const h=T.staff[2]; if (h.to&&(!SIDE[t].has(h.to.who.id)||SIDE[t].get(h.to.who.id)!==h.to||h.to.L.moving)) { h.to=null; h.st=''; }
    if (!h.st){ const c=[...SIDE[t].values()].filter(s=>s.wx==null&&s.L&&s.L.st==='sit'&&!s.L.moving&&!s.L.water); if (c.length&&n>h.until){ h.to=c[Math.floor(Math.random()*c.length)]; h.to.L.until=Math.max(h.to.L.until,n+14); h.st='go'; h.tape=Math.random()<0.2; h.ty=h.to.y-1.05; h.tx=lfX(t,4.3); } else if (n>h.until){ h.until=n+3; h.ty=LF_GEAR[Math.random()<0.5?0:2][1]+0.2; h.tx=lfX(t,3.3); } }
    if (lfWalk(h,2.1,dt)) h.face=h.vy>=0?1:-1; else if (h.st==='go'){ h.st='give'; h.t0=n; h.face=1; } else if (h.st==='give'){ const d=n-h.t0; if (d>(h.tape?4.5:1.1)){ if (!h.tape){ h.to.L.water=n+3.4; h.to.L.until=Math.max(h.to.L.until,n+5); } h.to=null; h.st=''; h.until=n+0.8+Math.random()*2; } }
    for (const s of SIDE[t].values()) if (s.L&&s.L.water&&n>s.L.water) s.L.water=0; } }; }
// which pose a man on the sideline is in right now: [cell, facing, extras]
function lfSidePose(s,t){ const L=s.L, n=lfNow(), o=L.o, m=LF.rm?LF.rm[t]:0, d=n-(LF.rt||0)-(o%1)*0.45, look=L.look||1; if (L.moving){ const v=Math.hypot(s.vx||0,s.vy||0); L.step=(L.step||o)+Math.min(0.05,n-(L.sn||n))*(2.2+v*1.7); L.sn=n; return [hrCell(lfWho(s.who),'w',L.step),(Math.abs(s.vy)>0.25?s.vy>0:L.wf!==-1)?(L.wf=1):(L.wf=-1)]; } L.sn=n;
  if (m&&d>0&&!REDUCED){ const big=Math.abs(m)>1, T=big?4.2:2; if (d<T){ if (m>0){ const j=Math.floor(o*7)%6, up=big||L.st!=='sit'||j<3; if (up){ const h=Math.abs(Math.sin(d*(6+o%2)))*(big?0.34:0.16)*Math.max(0,1-d/T), yay=lfYay(s.who); return j===0?[yay,look,{hop:h}]:j===1?['cl',look,{hop:Math.floor(d*6)%2*0.03}]:j===2?['hi',look,{hop:d<0.7?h:0}]:j===3?['pr',look]:j===4?(big?['d'+Math.floor(d*3.4)%3,Math.floor(d*1.7)%2?1:-1]:['cl',look]):[yay,look,{hop:h*0.7}]; } }
      else if (L.st!=='sit') return [big&&o%3<1.2?'db':'dj',look]; } }
  if (L.st==='sit'){ if (L.water) return [(L.water-n)%2.4>0.7?'s2':'s0',1]; return [Math.floor((n+o*3)/9)%4===3?(L.lean==='s0'?'s1':'s0'):L.lean,look]; }
  if (L.st==='drink') return [(n-L.t0)%2.8>0.9?'s3':'dj',L.side||1];
  if (L.st==='toss'){ const u=((n+o)%1.5)/1.5; return [u<0.1?'t0':u<0.22?'t1':'t2',-look,{ball:u}]; }
  const i=L.idle, c=(n+o)%9; return [i<0.4&&c<2.5?'cl':'dj',look]; }
function lfBall(X,Y,s,r){ cx.save(); cx.translate(X,Y); cx.rotate(r); cx.fillStyle='#8b4a1f'; cx.strokeStyle='#2a1406'; cx.lineWidth=Math.max(0.6,s*0.05); cx.beginPath(); cx.ellipse(0,0,0.3*s,0.18*s,0,0,7); cx.fill(); cx.stroke(); cx.strokeStyle='#fff'; cx.lineWidth=Math.max(0.6,s*0.045); cx.beginPath(); cx.moveTo(-0.1*s,-0.05*s); cx.lineTo(0.1*s,-0.05*s); cx.stroke(); cx.restore(); }
const lfSits=k=>/^s[012]/.test(k)?1:0;
function lfSideDraw(p,t){ const w=p.who, L=p.L; if (!w||!L) return false; const n=lfNow(), a=lfAlpha(p,n); let [k,f,o]=lfSidePose(p,t), sy=1; const kd=lfSits(k);
  // sitting down and getting up take a third of a second: he bends, then he's there
  if (L.kd===undefined) L.kd=kd; else if (L.kd!==kd){ L.kd=kd; L.trT=n; } const u=(n-(L.trT||-9))/0.32; if (u<1&&!REDUCED){ if (kd){ if (u<0.5){ k='dj'; sy=1-0.3*u; } else sy=1.12-0.24*(u-0.5); } else if (u<0.5){ k=L.lean||'s0'; sy=1+0.24*u; } else sy=0.85+0.3*(u-0.5); o=u<0.5?null:o; }
  if (L.ff!==f){ if (L.ff&&n-(L.fft||0)<0.5) f=L.ff; else { L.ff=f; L.fft=n; } }   // nobody spins back and forth
  if (a<=0) return true; const ok=lfMan(p,w,k,f,!!L.helm,{...o,side:1,alpha:a,sy}); if (!ok){ L.vis=n+0.05; return true; }
  if (o&&o.ball!=null){ const v0=o.ball, z=lfP(p.y,p.x), hx=-f*0.62*z.s, v=clamp((v0-0.16)/0.84,0,1), h=1.55+(v0<0.16?-0.1*Math.sin(v0/0.16*3.1):Math.sin(v*Math.PI)*1.35); lfBall(z.X+hx,z.Y-h*z.s,z.s,v*12.6*f); } return true; }
{ const _d=drawSpriteAt; drawSpriteAt=function(p,team,opts){ try{ if (LF.ok&&HR.ok&&p.bench&&p.wx==null&&lfSideDraw(p,p.who&&SIDE.D.get(p.who.id)===p?'D':'O')) return; }catch(e){ if (!LF.err){ LF.err=1; console.error(e); } } return _d.apply(this,arguments); }; }
// staff, benches, gear and the men on their way out join the painter's list
function lfList(list){ if (!LF.ok||P.kick&&P.kick.view==='fg') return; const n=lfNow(); for (const t of ['O','D']){ const T=lfTeam(t), club=lfClub(t);
    const add=(y,x,fn)=>{ const z=lfP(y,x); if (z.X<-90||z.X>W+90||z.Y>H+z.s*3||!(z.s>0)) return; list.push({side:1,p:{x,y},lf:()=>fn(z)}); };
    for (const s of LF_MEN[t].out) add(s.y,s.x,()=>lfSideDraw(s,t));
    for (const y of LF_BY) add(y,lfX(t,4.9)+(t==='D'&&bkOn()?-0.12:0.12),z=>{ const q=lfStaff('pb',club,0,0); if (q) lfPut(q,HERO_META.pb,z,2.5*z.s/112*1.62,1,{noShadow:1}); });
    for (const [c,y,x,f] of LF_GEAR) add(y,lfX(t,x),z=>{ const q=lfStaff(c,club,0,0); if (q) lfPut(q,HERO_META[c],z,2.5*z.s/112*f,1,{sh:0.5}); });
    for (const c of T.staff) add(c.y,c.x,z=>{ const v=Math.hypot(c.vx||0,c.vy||0), mv=v>0.2, m=LF.rm?LF.rm[t]:0, d=n-(LF.rt||0); c.step=(c.step||c.a)+Math.min(0.05,n-(c.sn||n))*(1.6+v*1.6); c.sn=n; let k; if (c.k==='tr') k=mv?(Math.floor(c.step)%2?'r1':'r0'):c.st==='give'?(c.tape?'r3':'r2'):'r1'; else k=mv&&!(m>1)?(Math.floor(c.step)%2?'cw1':'cw0'):m>0&&d<2.6?'c3':m<0&&d<2.6?'c2':c.pose||'c0';
      if (t==='D'&&bkOn()&&/^c/.test(k)){ const w=/^cw/.test(k)?bkStep(c.vx,c.vy,c.step):null, q=bkStaff(w?w[0]:k==='c3'?'up':'st',club,c.v,w?w[1]:false,w?0:c.face<0?-1:1); if (q) c._b=q; if (c._b){ if (!c._q){ c.vis=n; c._q=[c._b,'c0',1]; } lfPut(c._b,BK.M,z,2.5*z.s/112*1.02,1,{alpha:clamp((n-c.vis)/0.3,0.05,1),hop:k==='c3'&&!REDUCED?Math.abs(Math.sin(d*7))*0.12:0}); return; } }
      const q=lfStaff(k,club,c.v,c.face<0); if (q){ if (!c._q) c.vis=n; c._q=[q,k,c.face]; } if (c._q) lfPut(c._q[0],HERO_META[c._q[1]],z,2.5*z.s/112*(c.k==='tr'?0.93:0.99),c._q[2],{alpha:clamp((n-c.vis)/0.3,0.05,1),hop:k==='c3'&&!REDUCED?Math.abs(Math.sin(d*7))*0.12:0}); }); } }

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
