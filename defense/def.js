// ======================= THE DEFENDER'S CLOSE-UP =======================
// A real broadcast leaves the wide shot about a second after a sack or a pass broken up and goes to the man who did it: from the waist up, on the sideline camera, and it stays on
// him while he does his thing. When his teammates get there it eases back to let them in. What he does depends on his job first and on who he is second. Notes and sources: README.md.
Object.assign(HERO_META,/*POSES*/); Object.assign(JR_FIX,/*FIX*/);
// ---- what they do ----  [pose, seconds, {v: walks at, n: nods, s: rocks, p: pumps, k: the ground shakes, hop, away}]
const DFW=(t,v,o)=>['w',t,{v:v||1.3,...o}], dfN=(n,...q)=>Array.from({length:n},()=>q).flat();
const DF_NO=[...dfN(4,['hf0',.17],['ao',.25])], DF_WAG=dfN(5,['fw0',.17],['fw1',.17]), DF_TIE=dfN(4,['rp',.13],['ra',.13]), DF_LOCK=dfN(3,['hf0',.2,{k:.35}],['hf5',.2,{k:.35}]);
const DF={
 // a corner tells everybody the ball is not coming his way: no good, the finger, the lockdown fists, arms folded at the man he covered
 pbu:{ show:[[...DF_NO,DFW(.7),['er',1.0,{n:1}],['ao',1.0,{p:1}]]], ice:[[DFW(.7,1.0),...DF_WAG,['ls',1.5,{n:1}]]], hot:[[...DF_NO,['yl',1.1,{s:1}],['fx',1.0,{p:1,k:1}]],[...DF_LOCK,['hf1',.8],['yl',1.2,{s:1}]]], bro:[[...DF_NO,DFW(.6),...DF_WAG]], goof:[[...DF_WAG,['sh',.9,{n:1}],...DF_LOCK,['hf1',.7]]], kid:[[...DF_NO,['db',.7,{hop:.2}],['ao',1.1,{hop:.16}]]] },
 // a lineman gets up roaring: a stomp and a flex, the knot tied on his knees, a big man's dance, or a slow bow
 sackDL:{ show:[[['yl',.9,{s:1}],['d0',.24],['d1',.24],['d0',.24],['d1',.24],['d2',.5,{k:.8}],['fx',1.3,{p:1,k:1}]]], ice:[[['yl',.8,{s:1}],DFW(.6,1.0),['bo',.9],['sa',.7],['ls',1.0,{n:1}]]], hot:[[['yl',1.2,{s:1}],['hf2',.34],['fx',1.2,{p:1,k:1.4}],['ao',1.2,{s:1}]],[['hf2',.3],['fx',.7,{p:1,k:1.4}],['yl',1.5,{s:1}],['pt',.8]]], bro:[[['yl',1.0,{s:1}],['pr',.9],['ao',1.3,{p:1}]]], goof:[[['yl',.6,{s:1}],...DF_TIE,['kn',1.3,{s:1}]]], kid:[[['yl',.9,{hop:.12}],...DF_TIE,['kn',.9,{s:1}],['fx',.9,{p:1,k:1}]]] },
 // a linebacker or a blitzing back: quicker, more running, more arms
 sack:{ show:[[DFW(.5,2.2),['hf4',.4],['hf2',.3],['fx',1.2,{p:1,k:1.2}],['er',1.0,{n:1}]]], ice:[[DFW(.9,1.1),['sa',.9],['ls',1.4,{n:1}]]], hot:[[['yl',1.0,{s:1}],['hf1',.4],['ao',1.3,{s:1,k:1}],['yl',.7,{away:1,s:1}]],[['hf4',.4],['hf3',.4,{k:1.2}],['yl',1.3,{s:1}],['fx',.9,{p:1}]]], bro:[[['yl',.8,{s:1}],['pt',.8],['fx',1.2,{p:1,k:1}]]], goof:[[['yl',.5,{s:1}],...DF_TIE,['kn',1.2,{s:1}]]], kid:[[['hf4',.5,{hop:.22}],['db',.6,{hop:.16}],['ao',1.3,{hop:.12}]]] },
 // the ball is ours: the arm goes out the other way like a referee's, then he runs with his arms out
 take:{ show:[[['fb',.8,{k:.6}],['ar_',1.2],['er',1.1,{n:1}]]], ice:[[['fb',1.0,{k:.6}],DFW(.7,1.0),['ls',1.3,{n:1}]]], hot:[[['yl',1.0,{s:1}],['fb',.8,{k:1}],['fx',1.2,{p:1,k:1}]]], bro:[[['fb',.8,{k:.6}],['pr',.9],['ao',1.2,{p:1}]]], goof:[[['ar_',1.4],['fb',.8,{k:.8}],['sh',.9,{n:1}]]], kid:[[['db',.6,{hop:.2}],['ar_',1.1],['yl',1.0,{s:1}]]] },
 // fourth down: the whole defense is walking off
 stop:{ show:[[['fb',.9,{k:.8}],...DF_NO,['er',1.0,{n:1}]]], ice:[[['fb',1.1,{k:.6}],DFW(.6,1.0),['no',1.2,{n:1}]]], hot:[[['fb',.7,{k:1}],['yl',1.3,{s:1}],['fx',1.0,{p:1,k:1}]]], bro:[[['fb',.8,{k:.8}],['ao',1.2,{p:1}],['cl',.8]]], goof:[[['fb',.8,{k:.8}],['hf2',.3],['fx',1.2,{p:1,k:1}]]], kid:[[['hf4',.4,{hop:.2}],['fb',.8,{k:.6}],['ao',1.1,{hop:.12}]]] } };
DF.stuff={}; for (const k in DF.sack) DF.stuff[k]=DF.sack[k];
const dfTop=a=>{ const w=lfWho(a.w), m=HERO_META[lfCell(w,soCell(w,a.r&&a.r.cell||'w1'))]; return m&&m.hy?(m.fy-m.hy+15)*TVU*hrSize(w)*(m.sc||1):2.42; };   // how high his head is in this pose, in yards: the camera keeps it in the picture
const dfSum=q=>q.reduce((a,s)=>a+s[1],0);
// one man in his run of poses. Nothing is ever held dead still: he walks, nods, rocks or pumps through it
function dfPlay(S,a,q,t,dt){ let i=0; while (i<q.length-1&&t>=q[i][1]) t-=q[i++][1]; const [k,len,o={}]=q[i], fresh=S.bt!==i; S.bt=i; if (fresh&&o.k){ S.kick=0.05*o.k; if (o.k>=0.8) try{ SFX.thud(0.35*o.k); }catch(e){} }
  a.f=null; if (k==='w'||k==='ar_'){ const v=k==='w'?o.v:3.0; a.x+=a.face*v*dt; a.g=(a.g||0)+v*dt; const n=Math.floor(a.g/(v>2?0.66:0.42))%4; a.r=k==='w'?{cell:(v>2?'j':'w')+n,hop:n%2?0.02:0}:{cell:'ao',hop:Math.abs(Math.sin(a.g*3.2))*0.09,rot:Math.sin(t*5.2)*0.13}; return o; }
  const e=Math.min(1,t/0.12); a.r={cell:k,hop:(o.hop?Math.abs(Math.sin(t*7.5))*o.hop:0)+(o.p?Math.max(0,Math.sin(t*11))*0.035:0),rot:(o.s?Math.sin(t*8.5)*0.035:o.n?Math.sin(t*4.6)*0.022:0)*e}; if (o.away) a.f=-a.face; return o; }
// ---- the scene ----
const dfOrd=n=>['','First','Second','Third','Fourth','Fifth','Sixth'][n]||n+'th';
function dfScene(kind,w,mates,foe,cap,o){ const him=soul(w), hv=lfHeavy(w), set=DF[kind==='sack'&&hv?'sackDL':kind], solo=dsPick(kind+him,set[him]||set.hot), L=dfSum(solo), dir=Math.random()<0.5?1:-1, opp=!!o.opp, [m1,m2,m3]=mates;
  const S={kind:'def',opp,mute:opp&&!hcMine()?false:opp,t:0,cx:-0.4*dir,A:[],dir,zoom:1,s0:0.30,hc:1.3,zw:19,soft:0.26,big:o.big}, t1=0.5, t2=t1+L, two=!opp&&m1&&(o.big||Math.random()<0.6);
  const k1=!two?null:hv&&lfHeavy(m1)?(Math.random()<0.6?'ch':'tp'):({bro:'tp',ice:'bp',hot:'ch',show:'bp',goof:'ch',kid:'ch'})[soul(m1)], t3=t2+0.12, t4=t3+(two?0.95:0), t5=t4+(two&&m2&&o.big?0.75:0); S.T=two?t5+1.35:t2+0.75; S.end=t2;
  const A={w,x:-1.1*dir,z:0,face:dir,me:1}, B=two&&{w:m1,x:9*dir,z:0.02,face:-dir}, C=two&&o.big&&m2&&{w:m2,x:-9*dir,z:0.32,face:dir}, E=!opp&&m3&&o.big&&{w:m3,x:-8*dir,z:1.25,face:dir}; S.a=A; S.A=[A,B,C,E].filter(Boolean);
  // behind him, out of focus: the man he beat, somebody from his line, an official, their bench
  foe.slice(0,3).forEach((p,i)=>S.A.push({w:p,x:dir*[3.3,-4.2,6.6][i],z:[4.0,6.4,8.2][i],face:[-dir,dir,-dir][i],q:i?null:[['db',1.7],['dj',9]],v:i?[0,-dir*0.9,dir*0.8][i]:0})); S.A.push({ref:1,x:-dir*2.6,z:9.5,face:dir});
  (o.bench||[]).slice(0,6).forEach((p,i)=>S.A.push({w:p,x:-9+i*3.5+(i%2)*0.8,z:15.6+(i%3)*0.5,face:i%2?1:-1,q:opp!==!!o.far?[['cl',1.1],['yl',1.0],['cl',9]]:[['dj',9]]}));
  let hit=0, hit2=0; const slap=k=>{ try{ SFX.slap(); }catch(e){} S.kick=k; };
  S.step=dt=>{ const t=S.t; let b={}; if (t<t1){ const v=lerp(o.run?4.6:2.2,1.2,t/t1); tvGo(A,A.x+dir*9,v,dt,v>2.6); } else if (t<t2){ A.face=dir; b=dfPlay(S,A,solo,t-t1,dt); }
    if (B){ const at=A.x+dir*(k1==='tp'?tvGap(m1,'tp',w,'tp'):tvGap(w,k1,m1,k1)); if (t<t3){ if (t>t3-1.5){ const d=Math.abs(at-B.x), l=Math.max(0.05,t3-t); tvGo(B,at,Math.min(8,d/l),dt,d/l>2.6); B.face=-dir; } else B.r={cell:'j0'}; if (t>=t2){ A.f=null; A.r={cell:k1==='ch'?'yl':'w1'}; } }
      else if (t<t4){ const u=t-t3; A.f=B.f=null; A.face=dir; B.face=-dir; B.x=at; if (!hit){ hit=1; slap(k1==='ch'?0.1:0.05); }
        if (k1==='ch'){ const on=u<0.46, h=Math.sin(clamp(u/0.46,0,1)*Math.PI)*0.4; A.r={cell:on?'ch':'yl',hop:h,rot:on?0:Math.sin(u*9)*0.03}; B.r={cell:on?'ch':'yl',hop:h}; if (!on) B.x=at+dir*0.7*Math.min(1,(u-0.46)*4); }
        else if (k1==='tp'){ const beat=Math.abs(Math.sin(u*8)); A.r={cell:'yl',hop:0.02*beat,rot:0.02*Math.sin(u*8)}; B.r={cell:'tp'}; B.x=at-dir*0.05*beat; } else { A.r={cell:u<0.5?'bp':'pt'}; B.r={cell:u<0.5?'bp':'cl'}; } }
      else { B.f=null; tvGo(B,A.x+dir*(k1==='ch'?2.6:2.4),1.6,dt); } }
    if (C&&t>t4-1.2){ const at=A.x-dir*tvGap(m2,'tp',w,'tp'), tc=t4+0.08; if (t<tc){ const d=Math.abs(at-C.x), l=Math.max(0.05,tc-t); tvGo(C,at,Math.min(8,d/l),dt,d/l>2.6); C.face=dir; } else if (t<t5+0.1){ C.r={cell:'tp'}; C.x=at+dir*0.05*Math.abs(Math.sin((t-tc)*8)); if (!hit2){ hit2=1; slap(0.05); } } }
    if (E&&t>t2-0.9){ const at=A.x-dir*2.15; if (!E.in&&!tvGo(E,at,6.4,dt,true)); else { E.in=E.in||t; tvPlay(E,[['yl',1.0],['cl',9]],t-E.in); E.face=Math.sign(A.x-E.x)||dir; } }
    if (B&&t>=t4&&t<t5){ A.f=null; A.r={cell:'yl',rot:Math.sin(t*8)*0.025}; }
    if (t>=(B?t5:t2)){ A.f=null; tvGo(A,A.x+dir*9,1.5,dt); if (C&&t>t5+0.15){ C.f=null; tvGo(C,C.x+dir*9,1.45,dt); } }
    for (const q of S.A) if (q!==A&&q!==B&&q!==C&&q!==E&&q.ref==null){ if (q.q) tvPlay(q,q.q,t+(q.z>9?q.x:0),q.z>9); else if (q.v) tvGo(q,q.x+q.v*9,Math.abs(q.v),dt); }
    // the operator: finds him from the knees up, pushes in to the waist while he's on his own, eases back when company comes. He tips down with a man who drops to his knees
    const alone=t<t3-0.42||!B, wide=/^(ao|fx|da1|pt|fb)/.test(A.r&&A.r.cell||'')?0.94:1, z=t<t1*0.6?1:alone?1.85*wide:1.1, top=k1==='ch'&&t>=t3&&t<t4?2.65:Math.min(2.6,dfTop(A)), aim=A.x+(alone?dir*0.12:t<t4?0.42*(B.x-A.x):0);
    S.zoom+=(z-S.zoom)*Math.min(1,dt*(z>S.zoom?2.6:3.6)); const hc=top-(0.385-0.16*(S.zoom-1))/(S.s0*S.zoom); S.hc=t<0.05?hc:S.hc+(hc-S.hc)*Math.min(1,dt*7); S.cx+=(aim-S.cx)*Math.min(1,dt*(t<0.2?30:5)); };
  S.l3={t:1.0,to:S.T-0.5,w:null,a:(w.num!=null?'#'+w.num+' ':'')+(w.first?w.first+' ':'')+w.last,b:cap};
  S.done=()=>{ DS.t=DS.T+1; if (opp) deadReal=Math.min(performance.now()-700,Math.max(deadReal,performance.now()-900)); else if (WD){ WD.t=Math.max(WD.t,1.15); WD.tv=1; if (typeof dnOff==='function') dnOff(); } }; return S; }
// ---- when ----
// kept rare on purpose, about three a game: a close-up seen too often is a wait. One a drive at most (a takeaway or a fourth-down stop still gets its own) and four sacks and broken-up passes a game.
// yours: sacks, takeaways, fourth-down stops, and a pass broken up on third down, twice a game and never on two drives running. Theirs: sacks and takeaways, on his own and shorter, two a game
function dfPlan(r,a,lv,dk,D,def){ DS.cu=null; const g=soG(), opp=!WD, w=a.who, n=g.df||(g.df={n:0,m:0,pb:0,by:{},d:0}), pb=r.type==='inc', kind=r.type==='sack'?'sack':r.type==='int'||r.type==='fumble'?'take':pb?'pbu':D.down>=4&&lv===3?'stop':'stuff';
  const c=n.by[w.id]||(n.by[w.id]={}); c[kind]=(c[kind]||0)+1; if (!tvOk()||typeof hcMine!=='function'||G.final||lv<2||kind==='stuff'||opp&&(!/^(sack|take)$/.test(kind)||n.n>=2||r.six)||WD&&/^(half|final|safety|pick6)$/.test(WD.end||'')) return; if (opp) n.n++; else { if (n.wd!==WD){ n.wd=WD; n.last=n.now||0; n.now=0; } const end=kind==='take'||kind==='stop'||D.down>=4; if (!end&&(n.now||n.m>=4)||pb&&!end&&(D.down<3||n.last||n.pb>=2)) return; n.now=1; if (!end) n.m++; if (pb&&!end) n.pb++; }
  const yd=Math.round(Math.abs((Number.isFinite(r.spot)?r.spot:P.los)-P.los)), dd=ordinal(D.down)+' & '+(D.fd>=100?'goal':Math.max(1,Math.round(D.fd-P.los))), k=c[kind], cap=kind==='sack'?(k>1?dfOrd(k)+' sack of the game':'Sack'+(yd>0?', loss of '+yd:'')):kind==='take'?(r.type==='int'?(k>1?dfOrd(k)+' interception of the game':'Interception'):'Forced the fumble'):kind==='pbu'?(k>1?dfOrd(k)+' pass broken up today':'Broke up the pass on '+dd):kind==='stop'?'Stopped them on '+dd:yd>0&&r.spot<P.los?'Tackle for a loss of '+yd:'The stop on '+dd;
  const d=p=>hyp(p.x-a.x,p.y-a.y), near=def.filter(p=>p!==a).sort((x,y)=>d(x)-d(y)).map(p=>p.who), t=pb&&P.target&&P.target.who?P.target:r.type==='sack'||r.type==='int'?P.qb:P.carrier||P.qb, foe=[t,...[...P.ol,...P.recs,P.qb].filter(p=>p!==t&&p.who).sort((x,y)=>d(x)-d(y))].filter(p=>p&&p.who).map(p=>p.who), R=rostersFor(G), far=Math.random()<0.5;
  DS.cu={S:dfScene(kind,w,near,foe,cap,{opp,big:lv===3,run:kind!=='pbu',far:far?1:0,bench:(far?R.us:R.them).list.filter(p=>p.pos!=='K').slice(8,14)}),P,at:kind==='sack'?1.35:r.type==='int'?1.35:pb?1.15:1.35,warm:null}; const S=DS.cu.S, W_=[]; for (const q of S.A.slice(0,3)) if (q.w) for (const k of ['w0','w1','w2','w3',...(q===S.a?['yl','ao','fx']:['j0','j1','j2','j3','tp'])]) W_.push([q.w,k]); DS.cu.warm=W_; }
function dfTick(){ const C=DS.cu; if (!C) return; if (C.P!==P||P.phase!=='dead'||PEN||G.final||G.calling){ DS.cu=null; return; } const q=C.warm.pop(); if (q){ const z=lfWho(q[0]); lfGet(z,lfKit(q[0]),lfCell(z,soCell(z,q[1])),true,false,false); }
  if (DS.t<C.at||TV.on||PAUSED||CLS||TDC||WD&&WD.state!=='post'||!WD&&!bannerShown) return; DS.cu=null; if (!tvOk()) return; tvCut(C.S); }
{ const _r=render; render=function(){ try{ dfTick(); }catch(e){ DS.cu=null; if (!DS.err){ DS.err=1; console.error(e); } } return _r.apply(this,arguments); }; }
{ const _a=afterOurPossession; afterOurPossession=function(){ if (TV.on&&TV.on.kind==='def') return; DS.cu=null; return _a.apply(this,arguments); }; }
