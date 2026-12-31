// ======================= THE OTHER SIDELINE =======================
// Opponents that play football. Three parts:
//  1. calls: real fronts (3, 4, 5, 6 on the line), fifteen calls, and disguises that show one picture and play another
//  2. a coordinator who guesses what you're about to run from your formation, the situation and your film, then picks what stops it
//  3. a quarterback who reads the field, feels the rush, and throws for the marker
// They never see the play you picked. They only know what a real sideline would: your formation, your habits, the down and the clock.
const BR={call:null, table:/*TABLE*/{}/*END*/, T:[2,4,7,10,15,20]};
const BR_CALLS={ // fam: the family the old code knows it by. w: how often a coordinator reaches for it before he knows anything about you
  man1:{fam:'C1',w:1.0,name:'Man free'}, press:{fam:'C1',w:0.7,name:'Press man'}, man2:{fam:'C1',w:0.55,name:'Two-man'},
  cov2:{fam:'C2',w:0.8,name:'Cover 2'}, tampa:{fam:'C2',w:0.5,name:'Tampa 2'}, cov3:{fam:'C3',w:1.2,name:'Cover 3'}, quarters:{fam:'C2',w:0.7,name:'Quarters'},
  zblitz:{fam:'C3',w:0.6,name:'Zone blitz off the edge'}, ablitz:{fam:'C3',w:0.5,name:'Zone blitz up the middle'}, creep:{fam:'C3',w:0.6,name:'Creeper'},
  five:{fam:'BLITZ',w:0.65,name:'Five-man pressure'}, zero:{fam:'BLITZ',w:0.3,name:'All-out blitz'},
  box:{fam:'C1',w:0.5,name:'Loaded box'}, prevent:{fam:'C2',w:0.0,name:'Prevent'}, goal:{fam:'BLITZ',w:0.0,name:'Goal line'} };
const BR_IDS=Object.keys(BR_CALLS), brDraw=(ids,w)=>{ let r=rand()*w.reduce((a,b)=>a+b,0); for (let i=0;i<ids.length;i++){ if ((r-=w[i])<0) return ids[i]; } return ids[ids.length-1]; };
const brOff=()=>(typeof TUT!=='undefined'&&!!TUT)||!!DEMO;

// ---------- 1. LINING UP ----------
function brFront(call,pers,goalLine){ const heavy=!/^1[01]$/.test(pers||'11');
  if (call==='goal') return 'goal'; if (call==='prevent') return 'three';
  if (call==='box') return heavy?'bear':'bearN';
  if (heavy) return brDraw(['base','okie'],[1,1]);
  return brDraw(['nickel','odd'],[call==='zero'||call==='tampa'?1:0.55,call==='tampa'?0.2:0.45]); }
function brBuild(P,C){ const L=P.los, D=P.def, R=P.recs, M=CFG.mid, id=C.id, F=C.front, k3=C.need, react0=id=>BR_CALLS[id].fam==='C2'||BR_CALLS[id].fam==='C3'?0.8:1;
  const mk=(role,grp,x,y,o)=>{ const d={role,grp,lx:x,mode:'hook',x,y,x0:x,y0:y,vx:0,vy:0,spd:CFG.covSpd[role]||6.3,react:CFG.react[role],stumble:0,tried:false,angle:rr(role==='DL'?0.6:0.75,role==='DL'?0.9:1),...o}; D.push(d); return d; };
  // who's out there
  const dl=[], edge=[], lb=[]; const line=(xs)=>xs.forEach(x=>dl.push(mk('DL',xs.length===3?'DL3':'DL',x,L+1,{ln:1}))), E=x=>edge.push(mk('LB','EDGE',x,L+1.1,{ln:1,edge:1}));
  const cl=mk('CB','CB',R[0].x+0.5,L+6), cr=mk('CB','CB',R[2].x-0.5,L+6); let nb=null; const N=()=>{ nb=mk('NB','NB',R[1].x+0.5,L+4.5); }, B=(x,y)=>lb.push(mk('LB','LB',x,L+(y||5)));
  if (F==='nickel'){ N(); line([21.2,24.8,28.5,32.1]); B(23.6); B(30.2); }
  else if (F==='odd'){ N(); line([22.4,M,30.9]); E(C.flip?18.9:34.4); B(24); B(29.6); }
  else if (F==='three'){ N(); line([22.4,M,30.9]); B(19.5); B(M); B(34); }
  else if (F==='bearN'){ N(); line([21.4,24.9,28.4,31.9]); E(C.flip?18.3:35.1); B(M,4.2); }
  else if (F==='base'){ line([21.2,24.8,28.5,32.1]); B(20.6,4.6); B(M,5); B(32.8,4.6); }
  else if (F==='okie'){ line([22.6,M,30.7]); E(18.7); E(34.6); B(24.2); B(29.2); }
  else if (F==='bear'){ line([21.6,25,28.3,31.7]); E(18.3); E(35); B(M,4.2); }
  else { line([22.8,25.4,27.9,30.5]); E(19.6); E(33.7); B(M,3.2); }
  const s1=mk('S','S',M,L+14), s2=mk('S','S',38,L+9);
  // coverage jobs
  const zn=(d,mode,x,y,o)=>{ d.mode=mode; d.x=d.x0=x; d.y=d.y0=L+y; d.react*=0.8; Object.assign(d,o||{}); return d; };
  const mn=(d,ri,y,o)=>{ if (!R[ri]) return false; d.mode='man'; d.ri=ri; const r=R[ri]; d.x=r.role==='RB'&&r.y<L-2?d.x:r.x+(r.x<M?0.5:-0.5); d.y=L+y; d.lag=rr(CFG.lag[0],CFG.lag[1]); d.c0=d.y-r.y; Object.assign(d,o||{}); return true; };
  const rush=(d,beat,spd)=>{ d.mode='rush'; d.beat=beat; d.rspd=spd||(d.ln?CFG.dlSpd:CFG.blitzSpd); d.angle=rr(0.6,0.9); d.react=CFG.react.DL; return d; };
  const slow=()=>rr(1.1,1.8), pick=(p)=>rand()<p?rr(0.38,0.6):slow();   // a blitzer nobody picks up is the hot read's problem
  let rushers=[...dl,...edge], drop=[...lb], blitz=[];
  if (F==='odd'&&!['zblitz','ablitz','creep','five','zero'].includes(id)&&rand()<0.25){ const e=edge[0], x=lb[0]; rushers=[...dl,x]; drop=[lb[1],e]; blitz=[x]; }   // the fourth rusher isn't always the man you think
  if (F==='okie'&&!['zblitz','ablitz','five','zero','box'].includes(id)){ const i=rand()<0.5?0:1; rushers=[...dl,edge[i]]; drop=[edge[1-i],...lb]; }
  const near=(x)=>[...lb].sort((a,b)=>Math.abs(a.x-x)-Math.abs(b.x-x))[0];
  const bl=(d,p)=>{ if (!d||rushers.includes(d)) return; blitz.push(d); rushers.push(d); drop=drop.filter(q=>q!==d); d.bz=p; };
  let nbB=false, ssB=false;
  if (id==='zblitz'||id==='five'){ const v=rand(); if (nb&&v<0.45){ nbB=true; bl(nb,0.45); } else if (v<0.72&&id==='five'){ ssB=true; bl(s2,0.45); } else bl(drop.filter(d=>d.role==='LB')[rand()<0.5?0:drop.length-1],0.3); }
  if (id==='ablitz'){ bl(near(M-1.5),0.3); if (rushers.length<5) bl(near(M+1.5),0.2); }
  if (id==='creep'){ const v=rand(), who=nb&&v<0.5?nb:drop[Math.floor(rand()*drop.length)]; if (who===nb) nbB=true; const out=who.x<M?rushers.reduce((a,b)=>a.x>b.x?a:b):rushers.reduce((a,b)=>a.x<b.x?a:b); rushers=rushers.filter(d=>d!==out); bl(who,0.5); drop.push(out); }   // four still come, just not the four you counted
  if (id==='zero'){ bl(near(M),0.35); if (rushers.length<6) bl(s2,0.6); if (rushers.includes(s2)) ssB=true; }
  if (/five|zblitz|ablitz|box/.test(id)) while (rushers.length>5){ const x=rushers.filter(d=>d.edge&&!blitz.includes(d)).sort(()=>rand()-0.5)[0]; if (!x) break; rushers=rushers.filter(d=>d!==x); drop.push(x); }
  // rush lanes
  const three=rushers.length===3; for (const d of rushers) if (d.ln) rush(d,rr(CFG.beat4[0],CFG.beat4[1])*(three?1.25:1)); else rush(d,pick(d.bz||0.25));
  brRushPlan(P,rushers.filter(d=>d.ln),three);
  // under-coverage landmarks sit at the marker when it's a passing down
  const U=k3?clamp(k3-1,6.5,13.5):0, uy=y=>U?Math.max(y,U):y, um=U?{mx:Math.max(13,U+3)}:{}, fam=id;
  const under=(ds,xs)=>{ const a=[...ds].sort((p,q)=>p.x-q.x), n=a.length; xs=xs.slice(0,n); while (xs.length<n) xs.push([M,20,34,M][xs.length%4]); xs.sort((p,q)=>p-q); a.forEach((d,i)=>{ const x=xs[i], out=x<16||x>37; zn(d,out?'curl':'hook',x,uy(d.role==='DL'?4.5:7),{...um,...(d.role==='DL'?{react:0.5}:{})}); }); };
  const manAll=(o)=>{ const py=o.press?1.5:o.off?8:6; mn(cl,0,py,o.press?{c0:1.4,pr:1}:0); mn(cr,2,py,o.press?{c0:1.4,pr:1}:0); const pool=[]; if (nb&&!nbB) pool.push(nb); if (!ssB&&!o.two) pool.push(s2); const L_=()=>{ const i=drop.findIndex(d=>d.role==='LB'); return i<0?null:drop.splice(i,1)[0]; };
    let y=pool.shift()||L_(); if (y) mn(y,1,o.press?2.2:4.5,o.press?{c0:1.8,pr:1}:0); const rb=L_()||pool.shift(); if (rb) mn(rb,3,5);
    if (R[4]){ const t=pool.shift()||L_(); if (t) mn(t,4,4.5); else if (o.zero){ mn(s1,4,8); o.used=1; } } return pool; };
  if (id==='man1'||id==='press'||id==='five'){ const rest=manAll({press:id==='press'||id==='five'&&rand()<0.5, off:k3>=9&&id==='man1'}); zn(s1,'deep1',M,15.5); for (const s of rest) zn(s,'hook',30.5,uy(9),um); under(drop,[24.5,31]); }
  else if (id==='man2'){ manAll({two:1,press:rand()<0.6}); zn(s1,'deepL',14,14); zn(s2,'deepR',39.5,14); under(drop,[M,31]); }
  else if (id==='zero'){ const o={press:rand()<0.6,zero:1}, rest=manAll(o); if (!o.used) zn(s1,'hook',M,8.5,{mx:20}); for (const s of rest) zn(s,'hook',M,9); under(drop,[M]); }
  else if (id==='box'){ const o={press:rand()<0.4}, rest=manAll(o); zn(s1,'deep1',M,13); for (const s of rest) zn(s,'hook',C.lean<0?22:31.5,4.6); under(drop,[M]); for (const d of drop) d.y=L+4; }
  else if (id==='goal'){ const o={press:1,zero:1}, rest=manAll(o); if (!o.used) zn(s1,'hook',M,5); for (const s of rest) zn(s,'hook',32,3.5); under(drop,[M]); for (const d of drop) d.y=L+3; }
  else if (id==='cov2'||id==='tampa'){ zn(cl,'flat',7,5); zn(cr,'flat',46.3,5); zn(s1,'deepL',14,14); zn(s2,'deepR',39.5,14); under([...(nb?[nb]:[]),...drop],[16,36.5,M,22]); if (id==='tampa'){ const m=[...drop].sort((a,b)=>Math.abs(a.x-M)-Math.abs(b.x-M))[0]; if (m) Object.assign(m,{y:L+8,y0:L+10,mx:22,mode:'hook'}); } }
  else if (id==='quarters'||id==='prevent'){ const pv=id==='prevent', far=pv?clamp(C.togoal-6,14,22):14; zn(cl,'thirdL',R[0].x+1,pv?11:7.5); zn(cr,'thirdR',R[2].x-1,pv?11:7.5); zn(s1,'deepL',19,far); zn(s2,'deepR',34.3,far); for (const [d,c] of [[cl,8],[s1,19.5],[s2,33.8],[cr,45.3]]) d.qx={cx:c,w:c===8||c===45.3?9:7.5,min:pv?far:c===8||c===45.3?10:12}; under([...(nb&&!nbB?[nb]:[]),...drop],pv?[12,41,M,20,33]:[15,38,M,22]); }
  else { // three deep: cover 3, the fire zones, the creeper
    zn(cl,'thirdL',R[0].x+1,7); zn(cr,'thirdR',R[2].x-1,7); zn(s1,'deep1',M,14.5); const u=[...(nb&&!nbB?[nb]:[]),s2,...drop]; under(u,u.length<=3?[14.5,38.5,M]:[13.5,40,23,31]); }
  // what your film says: lean to the side you live on, and fit the run where you like to run it
  if (C.side) for (const d of D) if (d.mode==='hook'||d.mode==='deep1'){ d.x0+=C.side*1.7; d.x=d.x0; }
  if (C.runSide&&(C.pRun||0)>0.5) for (const d of lb) if (d.mode!=='man'&&!d.ln&&d.mode!=='rush'){ d.x+=C.runSide*1.1; d.x0=d.x; }
  if ((C.pRun||0)>0.62) for (const d of D) if ((d.role==='LB'||d.role==='S'&&d.mode==='hook')&&d.mode!=='rush'&&!d.ln) d.y=Math.max(L+3.4,d.y-1.6);
  if (C.pRun!=null&&C.pRun<0.18&&!k3) for (const d of D) if (d.role==='LB'&&d.mode==='hook') d.y+=1;
  const top=END_Y-1; for (const d of D){ if (d.y>top) d.y=top; if (d.y0>top) d.y0=top; }   // near the goal line there's only so much field to defend
  for (const d of D) if (d.ln&&d.mode!=='rush'){ d.x=d.lx; d.y=L+1.1; if (d.mode==='man') d.c0=1.6; }   // he drops from the line, so you see a rusher until the ball moves
  P.brain=C; }
function brRushPlan(P,DL,three){ if (CFG.noPlans||!DL.length) return; DL=[...DL].sort((a,b)=>a.x-b.x); const n=DL.length, day=rand(); let gf=clamp(1+gauss()*0.13,0.78,1.3);
  P.rushDay=day<0.15?'suffocate':day>0.85?'clean':'normal'; if (P.rushDay==='suffocate') gf*=0.8; if (P.rushDay==='clean') gf*=1.2; const pk=t=>brDraw(t.map(x=>x[1]),t.map(x=>x[0]));
  const plan=DL.map((d,i)=>i===0||i===n-1?pk([[.4,'speed'],[.22,'bull'],[.2,'spin'],[.18,'stalemate']]):pk([[.35,'bull'],[.32,'swim'],[.33,'stalemate']]));
  if (n>=4&&rand()<0.24){ const l=rand()<0.5; plan[l?0:n-1]='crash'; plan[l?1:n-2]='loop'; }   // a twist
  if (P.rushDay==='suffocate') plan.forEach((p,i)=>{ if (p==='stalemate') plan[i]=i===0||i===n-1?'speed':'swim'; }); if (P.rushDay==='clean'&&!plan.includes('stalemate')) plan[Math.floor(rand()*n)]='stalemate';
  DL.forEach((d,i)=>{ d.move=plan[i]; d.side=d.x<CFG.mid?-1:1; d.beat=plan[i]==='stalemate'?99:d.beat*RUSH[plan[i]]*gf; d.att=plan[i]==='stalemate'?rr(1.0,2.0):(d.beat-1.5>0.7?d.beat-1.5:null); });
  if (rand()<(P.rushDay==='suffocate'?0.1:three?0.015:0.04)){ const d=DL[Math.floor(rand()*n)]; if (d.move==='stalemate') d.move=rand()<0.5?'speed':'swim'; d.beat=rr(1.0,1.45); d.att=null; P.whiff=true; } }

// ---------- DISGUISE: show one thing, play another ----------
const BR_PIC={two:'2 high safeties',one:'1 high safety',zero:'nobody deep'};
function brShow(P,C){ const L=P.los, D=P.def, M=CFG.mid, id=C.id; for (const d of D){ d.ax=d.x; d.ay=d.y; d.sx=d.x; d.sy=d.y; d.ph=rand()*6.283; d.wx=0; d.wy=0; d.wt=rr(0.8,3); }
  const S=D.filter(d=>d.role==='S'), lbs=D.filter(d=>d.role==='LB'&&!d.ln), nb=D.find(d=>d.role==='NB'), cb=D.filter(d=>d.role==='CB'), at=(d,x,y)=>{ if (d){ d.sx=x; d.sy=Math.min(END_Y-1,L+y); } };
  const truth=S.filter(d=>/^deep/.test(d.mode)).length===2?'two':S.some(d=>/^deep/.test(d.mode))?'one':'zero', tight=C.togoal<12||id==='goal'||id==='prevent';
  const hide=!tight&&rand()<(C.hide??0.6); let pic=truth;
  if (hide){ pic=truth==='two'?'one':truth==='one'?(rand()<0.85?'two':'zero'):(rand()<0.6?'two':'one'); }
  const paint=p=>{ const a=S[0].ax<=S[1].ax?S:[S[1],S[0]]; if (p==='two'){ at(a[0],16.5,13.5); at(a[1],37,13.5); } else if (p==='one'){ const dp=S.find(d=>/^deep1/.test(d.mode))||a[0], o=S.find(d=>d!==dp); at(dp,M,15); at(o,o.ax<M?18:35.5,7); } else { at(a[0],20,8); at(a[1],33.5,8); } };
  if (pic!==truth) paint(pic);
  // the men around the line: a walked-up linebacker may be coming or may be bluffing
  const blz=lbs.filter(d=>d.mode==='rush'), sit=lbs.filter(d=>d.mode!=='rush'); let mug=0;
  if (!tight||id==='goal'){ const p=blz.length?0.5:C.passy?0.34:0.16; if (rand()<p){ const w=lbs.slice(0,2); w.forEach((d,i)=>{ at(d,w.length>1?[25.2,28.1][i]:M-1.4,1.5); mug++; }); if (w.length>1&&w[0].ax>w[1].ax){ const q=w[0].sx; w[0].sx=w[1].sx; w[1].sx=q; } } else if (blz.length&&rand()<0.6) for (const d of blz) at(d,d.ax,5); }
  if (nb&&!tight){ if (nb.mode==='rush'){ if (rand()<0.55) at(nb,nb.ax,4.6); else at(nb,lerp(nb.ax,M,0.35),1.8); } else if (rand()<0.2) at(nb,lerp(nb.ax,M,0.3),1.8); }   // sometimes the slot corner shows and bails
  const ss=S.find(d=>d.mode==='rush'); if (ss&&pic===truth) at(ss,ss.ax,rand()<0.5?6.5:12);
  for (const d of cb){ if (tight) continue; const q=rand(), press=d.c0!=null&&d.c0<2; if (press? q<0.3 : q<0.28) at(d,d.ax,press?7:1.6); }   // press bails, off creeps up
  for (const d of D) if (d.ln) d.wt=1e9;   // men on the line stay put
  // and sometimes the picture changes again while you're looking at it
  P.reshow=null; if (!tight&&rand()<0.34){ const old=D.map(d=>[d.sx,d.sy]), next=pic==='two'?'one':'two'; paint(next); const now=S.map(d=>[d.sx,d.sy]); D.forEach((d,i)=>{ d.sx=old[i][0]; d.sy=old[i][1]; }); P.reshow={at:rr(4.5,9),S:now}; }
  for (const d of D){ d.x=d.sx; d.y=d.sy; if (d.role==='CB'||d.role==='NB'){ d.y=Math.max(L+1.2,d.y+rr(-0.3,0.6)); d.x+=rr(-0.5,0.5); } }
  P.dlShift=rand()<0.35?{at:rr(3,11),dx:(rand()<0.5?-1:1)*0.9}:null; P.pt=0;
  const up=D.filter(d=>d.sy<L+2.3&&d.role!=='CB').length, down=D.filter(d=>d.role==='DL').length;
  P.show='brain'; SHOW_TELL.brain='<b>'+down+' linemen'+(up>down?', '+up+' at the line':'')+'</b> · '+BR_PIC[pic]; P.pic=pic; }

// ---------- plugging it in ----------
{ const _m=makePlay; makePlay=function(G_,k,d,f,kick){ let c=null;
    if (!kick&&!brOff()&&!(G_===G&&G.special)){ if (G_===G) c=G.dcall||null; else if (WD) c=brCall(brCtxThem(f,k)); }
    const pers=(FORMS[f]||formOf(G_)).pers; if (c){ c={...c}; if (!c.front||c.pers!==pers){ c.pers=pers; c.front=brFront(c.id,pers); c.flip=rand()<0.5; if (G_===G&&G.dcall) G.dcall={...c}; } }
    BR.call=c; try{ const P_=_m.call(this,G_,k,c?BR_CALLS[c.id].fam:d,f,kick); if (c&&P_.flip&&P_.reshow){ P_.reshow.S.forEach(s=>{ s[0]=CFG.fieldW-s[0]; }); } if (c&&P_.flip) for (const q of P_.def) if (q.qx) q.qx.cx=CFG.fieldW-q.qx.cx; return P_; } finally { BR.call=null; } };
  const _b=buildDefense; buildDefense=function(P,key){ return BR.call?brBuild(P,BR.call):_b.apply(this,arguments); };
  const _d=disguise; disguise=function(P,key){ if (!BR.call) return _d.apply(this,arguments); brShow(P,P.brain); };
  const _l=presnapLife; presnapLife=function(P,dt){ const r=P.reshow; if (r&&(P.pt>r.at||P.motion)){ const S=P.def.filter(d=>d.role==='S'); if (!P.motion) S.forEach((d,i)=>{ d.sx=r.S[i][0]; d.sy=r.S[i][1]; d.wt=P.pt+rr(2,4); }); P.reshow=null; } return _l.apply(this,arguments); };
  // the formation changes: they get to answer it
  const _r=reform; reform=function(){ if (!G.special&&!brOff()&&P&&P.brain&&P.brain.pers!==formOf(G).pers) G.defCall=pickDef(G); return _r.apply(this,arguments); };
  // on the snap an outside rusher standing up is a lineman like any other: somebody blocks him
  const _s=snap; snap=function(P){ if (P.brain&&P.phase==='presnap'){ for (const d of P.def) if (d.edge&&d.mode==='rush'){ d.role='DL'; if (!P.ol.some(o=>o.link===d)){ let b=null,bd=1e9; for (const o of P.ol){ if (o.link) continue; const q=Math.abs(o.x-d.x); if (q<bd){ bd=q; b=o; } } if (b) b.link=d; } } } const was=P.phase, r=_s.apply(this,arguments); if (P.brain&&was==='presnap'&&P.phase==='live') for (const d of P.def) if (d.mode==='man'){ const r0=P.recs[d.ri]; if (r0&&!r0.runBack) d.c0=clamp(d.y-r0.y+(d.y-r0.y<4?1.9:0.4),2.6,9);   // he plays from where he really stands: up close he turns and runs with him
      if (!d.pr) continue; const r=P.recs[d.ri], w=r&&!r.runBack&&P.motion?.ri!==d.ri?clamp(0.3+0.09*rz(d,'Press')-0.1*rz(r,'Release')+gauss()*0.12,0.04,0.62):0; if (w>0.05){ const R=r.R; for (const q of R.segs){ q.t0+=w; q.t1+=w; } R.tEnd+=w; R.segs.unshift({t0:0,t1:w,a:[...R.segs[0].a],b:[...R.segs[0].a]}); d.lag=Math.max(0.05,d.lag-0.05); r.jam=w; } }   // hands on him at the line: a jam costs a receiver a beat, unless he's quick off it
    return r; };
  // quarters: four men deep, each with his own fourth of the field
  const _z=zoneMove; zoneMove=function(P,d,dt){ if (!d.qx) return _z.apply(this,arguments); const q=d.qx, L=P.los; let deep=null; for (const r of P.recs) if (Math.abs(r.x-q.cx)<q.w&&(!deep||r.y>deep.y)) deep=r;
    let tx=deep?lerp(q.cx,deep.x,0.75):q.cx, ty=Math.max(L+q.min,deep?deep.y+3.5:0); const aim=P.input.aim; if (aim&&P.phase==='live'&&aim.y>L+10) tx=lerp(tx,aim.x,0.25); steerTo(d,tx,Math.min(ty,END_Y),d.spd,24,dt,4); };
  // run blocking by the numbers: a light line leaves linemen free to climb, a loaded one leaves a man unblocked
  const _run=runLive; runLive=function(P,dt){ const was=P.phase, r=_run.apply(this,arguments); if (P.brain&&was==='live'&&P.phase==='run'){ for (const d of P.def) if (d.ln&&d.shedT>P.t+0.35) d.shedT=P.t+(d.shedT-P.t)*1.25; const h=P.hole, free=5-P.def.filter(d=>d.ln&&d.mode==='rush').length, L=P.def.filter(d=>d.role==='LB'&&d.mode!=='rush').sort((a,b)=>hyp(a.x-h.x,a.y-h.y)-hyp(b.x-h.x,b.y-h.y));
      L.forEach((d,i)=>{ if (i<free){ if (!d.shedT){ d.shedT=P.t+rr(0.6,1.3); d.pushX=Math.sign(d.x-h.x)||1; } } else if (d.climb){ d.shedT=0; d.climb=false; } }); } return r; };
  // who's on the field, by front
  const _st=staffDefense; staffDefense=function(P,by,team='D'){ if (!P.brain||P.kick) return _st.apply(this,arguments); const J={DL:['DE1','DT1','DT2','DE2'],DL3:['DE1','DT1','DT2'],EDGE:['DE2','SAM'],LB:['MIKE','WILL','SAM'],CB:['CB1','CB2'],NB:['NCB'],S:['FS','SS']}, used=new Set(), sp=d=>({o:d,tx:d.sx??d.x,ty:d.sy??d.y});
    if (P.def.filter(d=>d.grp==='DL').length===4) J.EDGE=['SAM','WILL']; 
    for (const g of ['DL','DL3','EDGE','CB','NB','S','LB']){ const a=P.def.filter(d=>d.grp===g).map(sp); if (!a.length) continue; const who=J[g].filter(j=>!used.has(j)).slice(0,a.length); while (who.length<a.length) who.push(['NCB','SAM','WILL','MIKE','DE2','SS','FS','DT2','DE1'].find(j=>!used.has(j)&&!who.includes(j))); who.forEach(j=>used.add(j)); const m=bestMatch(a,who.map(j=>by[j]),travel(team)); a.forEach((s,i)=>{ s.o.who=m[i]; }); }
    const ri=P.keyOn?P.recs.findIndex(r=>r.role===P.keyOn):-1, c=P.def.filter(d=>d.role==='CB'&&d.mode==='man'), on=c.find(d=>d.ri===ri), off=c.find(d=>d!==on); if (on&&off&&on.who!==by.CB1&&off.who===by.CB1){ const q=on.who; on.who=off.who; off.who=q; } };   // your favourite receiver draws their best corner, wherever he lines up
}

// ---------- 2. THE COORDINATOR ----------
const brRun=k=>!!(PLAYS[k]&&PLAYS[k].run), brDn=(dn,ds)=>dn>=3?(ds>=7?'L':ds>=3?'M':'S'):dn===2&&ds>=8?'2':dn===2&&ds<=3?'s':'1';
function brStore(){ if (MATCH.season&&SEASON) return SEASON.film||(SEASON.film=[]); if (!BR.q){ try{ BR.q=JSON.parse(localStorage.getItem('dime.film')||'[]'); }catch(e){ BR.q=[]; } if (!Array.isArray(BR.q)) BR.q=[]; } return BR.q; }
const brGid=()=>G.gid||(G.gid=Math.floor(rand()*1e6)+1);
// every snap goes on film: [game, play, formation, down kind, depth thrown, side, gain, their call]
{ const _l=learn; learn=function(G_,P){ const o=_l.apply(this,arguments); try{ if (G_===G&&!brOff()&&!P.kick&&!G.special&&PLAYS[P.playKey]){ const r=P.result||{}, b=P.ball, run=brRun(P.playKey), g=r.type==='td'?100-P.los:r.type==='tackle'||r.type==='sack'?r.spot-P.los:0, sd=run?((runOf(P)||{}).side||0):b?Math.sign(Math.round((b.tx-CFG.mid)/6)):0;
      const e=[brGid(),P.playKey,G.form||'doubles',brDn(G.down,G.fd-G.los),b?Math.round(b.ty-P.los):0,sd,Math.round(g),P.brain?P.brain.id:'',r.type==='int'||r.type==='fumble'?1:0], F=brStore(); F.push(e); if (F.length>90) F.splice(0,F.length-90); if (F===BR.q) try{ localStorage.setItem('dime.film',JSON.stringify(F)); }catch(x){} } }catch(x){ console.error(x); } return o; }; }
// what you'll probably run: league habits first, then your film, with tonight counting most
function brGuess(form,dn,ds,yl,film,gid,passP){ const F=FORMS[form]||FORMS.doubles, k=brDn(dn,ds), pl=F.plays, W={}, runs=pl.filter(brRun), pass=pl.filter(p=>!brRun(p)); let pp=passP!=null?passP:k==='L'?0.92:k==='M'?0.8:k==='S'?0.42:k==='2'?0.68:k==='s'?0.4:0.52; if (F.pers==='10') pp=Math.max(pp,0.75); else if (/^2/.test(F.pers)) pp*=0.62; if (!runs.length) pp=1; if (!pass.length) pp=0;
  const fit=p=>{ const t=playType(p); return k==='L'||dn>=3&&ds>=7?(t==='Deep'?1.4:t==='Medium'?1.6:0.6):k==='S'?(t==='Quick'?1.8:0.7):1; }; const sum=pass.reduce((s,p)=>s+fit(p),0)||1;
  for (const p of runs) W[p]=6*(1-pp)/runs.length; for (const p of pass) W[p]=6*pp*fit(p)/sum;
  let sd=0, sw=0, rs=0, rw=0; const n=film.length; for (let i=n-1,age=0;i>=0;i--,age++){ const e=film[i], now=e[0]===gid, w=(now?1.5:0.32)*Math.pow(now?0.96:0.985,age)*(e[2]===form?1.3:0.75)*(e[3]===k?1.4:0.5);
    if (W[e[1]]!=null) W[e[1]]+=w; else { const t=playType(e[1]), same=pl.filter(p=>playType(p)===t); for (const p of same) W[p]+=0.6*w/same.length; }
    if (brRun(e[1])){ rs+=e[5]*w; rw+=w; } else if (e[4]){ sd+=e[5]*w; sw+=w; } }
  const T=Object.values(W).reduce((a,b)=>a+b,0); for (const p in W) W[p]/=T; const lean=(a,b)=>b>3&&Math.abs(a/b)>0.34?Math.sign(a):0;
  return {W, pRun:runs.reduce((s,p)=>s+W[p],0), side:lean(sd,sw), runSide:lean(rs,rw)}; }
// how good a play is against a call, for this down: [average gain, chance of 2, 4, 7, 10, 15, 20+, disaster]
function brRow(play,call,near){ const t=BR.table[near?'g':'f']; return t&&t[play]&&t[play][call]||null; }
function brAtLeast(r,d){ const T=BR.T; if (d<=T[0]) return r[1]; for (let i=1;i<T.length;i++) if (d<=T[i]) return lerp(r[i],r[i+1],(d-T[i-1])/(T[i]-T[i-1])); return r[6]*Math.pow(0.93,d-20); }
function brWorth(r,x){ if (!r) return 0; const d=Math.min(x.ds,x.togoal), mean=Math.min(r[0],x.togoal), td=brAtLeast(r,x.togoal);
  if (x.last) return 3*td; if (x.dn>=3) return 2.1*brAtLeast(r,d)+0.03*mean-1.1*r[7]+(x.togoal<=20?td:0)+(x.guard?1.2*r[6]:0);
  return 0.075*mean+0.75*brAtLeast(r,Math.max(2,d*(x.dn===1?0.45:0.65)))+0.4*brAtLeast(r,d)+(x.togoal<=12?0.9*td:0)-1.1*r[7]+(x.guard?1.4*r[6]:0); }
function brLegal(x){ const ids=[], w=[], put=(k,m)=>{ ids.push(k); w.push((BR_CALLS[k].w||1)*m); }, heavy=!/^1[01]$/.test(x.pers||'11'), red=x.togoal<=12;
  const lastPlay=x.last, vict=x.guard&&x.clock<45;
  for (const k of BR_IDS){ if (k==='prevent'){ if (lastPlay||vict&&x.togoal>25||x.dn>=3&&x.ds>=17&&x.togoal>25) put(k,lastPlay?9:2.5); continue; }
    if (k==='goal'){ if (x.togoal<=3||heavy&&x.ds<=1&&x.dn>=3) put(k,2.6); continue; }
    if (lastPlay&&x.togoal>20&&/zero|five|blitz|box|press|goal/.test(k)) continue; if (red&&/quarters|tampa|man2/.test(k)) continue; if (k==='box'&&(x.dn>=3&&x.ds>=5||x.pers==='10')) continue; if (k==='man2'&&heavy) continue; if (k==='zero'&&x.guard) continue; put(k,1); }
  return [ids,w]; }
function brCall(x){ const g=brGuess(x.form,x.dn,x.ds,x.yl,x.film,x.gid,x.passP), [ids,w]=brLegal(x), near=x.togoal<=14;
  const seen={}; for (const e of x.film) if (e[0]===x.gid&&e[7]){ const q=seen[e[7]]||(seen[e[7]]=[0,0]); q[0]+=clamp(e[6],-8,25)-6; q[1]++; }
  const V=ids.map(id=>{ let v=0; for (const p in g.W){ const r=brRow(p,id,near); if (r) v+=g.W[p]*brWorth(r,x); } const s=seen[id]; if (s) v+=0.045*s[0]/(s[1]+2); return v; });   // what's been getting torched tonight gets called less
  const mn=Math.min(...V), tau=x.tau||0.12, W=ids.map((id,i)=>w[i]*Math.exp(-(V[i]-mn)/tau)); const last=x.film.slice(-2).filter(e=>e[0]===x.gid).map(e=>e[7]); ids.forEach((id,i)=>{ if (last.length===2&&last[0]===id&&last[1]===id) W[i]*=0.25; });   // no coordinator calls the same thing three times running
  const id=brDraw(ids,W), passy=g.pRun<0.35;
  return {id, passy, pRun:g.pRun, side:g.side, runSide:g.runSide, need:x.dn>=3&&x.ds>=6||x.dn===2&&x.ds>=12?Math.min(x.ds,x.togoal):0, togoal:x.togoal, hide:x.dn>=3?0.7:0.55, pers:x.pers, lean:g.runSide||1, ids, W}; }
function brCtxYou(){ const ds=Math.max(1,G.fd-G.los), togoal=100-G.los, L=G.opp-G.score, late=(G.qtr===2||G.qtr>=4)&&G.clock<=120, end=G.qtr===2||G.qtr>=4;
  return {form:G.form||'doubles', pers:formOf(G).pers, dn:G.twoPt?4:G.down, ds:G.twoPt?2:ds, yl:G.los, togoal, clock:G.clock, film:brStore(), gid:brGid(), last:!G.twoPt&&end&&G.clock<=8&&togoal>12&&(G.qtr===2||L>0), guard:G.qtr>=4&&L>0&&L<=8&&G.clock<=150&&togoal>20, passP:late&&(L>0||G.qtr===2)?0.86:G.qtr>=4&&L<0&&G.clock<=150?0.3:null}; }
{ const _p=pickDef; BR.old=_p; pickDef=function(G_){ if (G_!==G||brOff()||G.special||WD) { if (G_===G) G.dcall=null; return _p.apply(this,arguments); } G.adj=null; const c=brCall(brCtxYou()); delete c.ids; delete c.W; c.front=brFront(c.id,c.pers); c.flip=rand()<0.5; G.dcall=c; return BR_CALLS[c.id].fam; }; }

// ---------- 3. THEIR OFFENSE ----------
const brThem=()=>G.wfilm||(G.wfilm=[]);
function brCtxThem(form,play){ return {form, pers:(FORMS[form]||FORMS.doubles).pers, dn:WD.down, ds:Math.max(1,WD.fd-WD.yl), yl:WD.yl, togoal:100-WD.yl, clock:G.clock, film:brThem(), gid:1, tau:0.3}; }   // your own defense studies them too
wdCall=function(){ const x={dn:WD.down, ds:Math.max(1,WD.fd-WD.yl), togoal:100-WD.yl, clock:G.clock, last:(G.qtr===2||G.qtr>=4&&oppLead(G)<0)&&G.clock<=7}, m=oppTempo(G), k=brDn(x.dn,x.ds), near=x.togoal<=14, film=brThem();
  let pp=k==='L'?0.93:k==='M'?0.82:k==='S'?0.4:k==='2'?0.68:k==='s'?0.42:0.52; if (x.togoal<=3) pp=Math.min(pp,0.45); if (m==='hurry') pp=Math.max(pp,x.ds<=1?0.6:0.86); if (m==='milk') pp=x.dn>=3&&x.ds>=4?0.62:0.28; if (x.last) pp=1;
  const pass=rand()<pp, O=[], w=[], cnt={}; film.slice(-9).forEach(e=>{ cnt[e[1]]=(cnt[e[1]]||0)+1; }); const got={}; film.forEach(e=>{ const q=got[e[1]]||(got[e[1]]=[0,0]); q[0]+=clamp(e[6],-8,25)-5.5; q[1]++; });
  for (const fk of FORM_ORDER){ const pr=FORMS[fk].pers; if (pass&&x.dn>=3&&x.ds>=7&&/^2/.test(pr)) continue; if (m==='hurry'&&/^2|12/.test(pr)) continue; if (!pass&&x.ds<=2&&pr==='10') continue; for (const p of FORMS[fk].plays){ if (brRun(p)===pass) continue; if (PLAYS[p].pa&&(m==='hurry'||k==='L')) continue;
      let v=0, n=0; for (const id of ['man1','cov2','cov3','quarters','five','zblitz','press']){ const r=brRow(p,id,near); if (r){ v+=brWorth(r,x); n++; } } v=n?v/n:0; const q=got[p]; if (q) v+=0.05*q[0]/(q[1]+2); O.push([fk,p]); w.push(Math.exp(v/0.2)*Math.pow(0.45,cnt[p]||0)/Math.sqrt(FORM_ORDER.filter(f=>FORMS[f].plays.includes(p)).length)); } }
  if (!O.length) return ['doubles',pass?'curl':'izone']; return O[brDraw(O.map((_,i)=>i),w)]; };
{ const _r=wdResolve; wdResolve=function(){ try{ const r=P.result||{}, g=r.type==='td'?100-P.los:r.type==='tackle'||r.type==='sack'?r.spot-P.los:0, b=P.ball, F=brThem(); if (!brOff()&&WD) F.push([1,P.playKey,Object.keys(FORMS).find(f=>FORMS[f]===P.form)||'doubles',brDn(WD.down,WD.fd-WD.yl),b?Math.round(b.ty-P.los):0,brRun(P.playKey)?(runOf(P)||{}).side||0:b?Math.sign(Math.round((b.tx-CFG.mid)/6)):0,Math.round(g)||0,P.brain?P.brain.id:'']); if (F.length>60) F.shift(); }catch(e){ console.error(e); } return _r.apply(this,arguments); }; }
// The quarterback. He goes through his receivers one at a time, on a clock, and can only throw to a man he has looked at.
// A smart one reads faster and sees the man sitting in the lane. When the rush gets there he slides, dumps it off, throws it away, runs, or eats it.
// the window, as he'd judge it: how far short the nearest defender falls when the ball gets there, and who's sitting in the lane
function brWindow(P,pr,T,dist,arc,blind){ const qb=P.qb, ux=(pr.x-qb.x)/dist, uy=(pr.y-qb.y)/dist; let m=9; for (const d of P.def){ if (d.mode==='rush'||blind&&blind.has(d)) continue; const rc=d.react+(d.mode==='man'?0.12:0), k=Math.min(T,rc), v=d.spd||8, px=d.x+(d.vx||0)*k, py=d.y+(d.vy||0)*k; m=Math.min(m,hyp(px-pr.x,py-pr.y)-v*Math.max(0,T-rc));
    const al=(px-qb.x)*ux+(py-qb.y)*uy; if (al>2&&al<dist-1.5&&4*(CFG.g*T*T/8)*(al/dist)*(1-al/dist)+2<3.2) m=Math.min(m,0.7*(Math.abs((px-qb.x)*uy-(py-qb.y)*ux)-Math.max(0,al/dist*T-rc)*v*0.6)); } return m; }
function brQB(P,x){ const qb=P.qb; if (P.phase!=='live'||!qb.hasBall||brRun(P.playKey)) return; const t=P.t, L=P.los; let Q=P.rd;
  if (!Q){ const aw=rz(qb,'Awareness'), need=x.fd-L; const depth=r=>routePos(r.R,2.6).y-L, want=x.dn>=3?need+2:Math.min(need+3,12); const sit=P.def.filter(d=>/^deep/.test(d.mode)&&d.sy>L+11).length;
    const rs=P.recs.filter(r=>r.role!=='RB').map(r=>{ const d=depth(r); let s=-Math.abs(d-want)*(x.dn>=3?0.22:0.12)+gauss()*0.7; if (x.dn>=3&&d<need-0.5) s-=1.6; if (d>18) s+=sit>=2?-0.5:0.35; return {r,s}; }).sort((a,b)=>b.s-a.s).map(q=>q.r); const rb=P.recs.find(r=>r.role==='RB'); if (rb) rs.push(rb);
    Q=P.rd={aw, order:rs, step:clamp(0.46-0.05*aw,0.36,0.6), t0:clamp(1.08-0.05*aw,0.95,1.25)+(PLAYS[P.playKey].pa?0.35:0), blind:new Set(P.def.filter(d=>d.mode!=='rush'&&rand()<clamp(0.13-0.055*aw,0.03,0.24))), cool:clamp(1-0.2*rz(qb,'Pocket sense'),0.6,1.4), quit:rr(3.1,3.9), nerve:rand()}; }
  if (t<Q.t0-0.35) return; const n=Q.order.length, i=Math.max(0,Math.floor((t-Q.t0)/Q.step)), seen=Q.order.slice(0,Math.min(n,i+1)), cur=Q.order[i%n];
  if (cur) P.input.aim={x:cur.x+(cur.vx||0)*0.5,y:cur.y+(cur.vy||0)*0.5};   // his eyes: the defense can follow them too
  let near=null, nd=1e9; for (const d of P.def) if (d.mode==='rush'&&(t>=d.beat||d.role!=='DL'&&d.beat<0.8)){ const q=hyp(d.x-qb.x,d.y-qb.y); if (q<nd){ nd=q; near=d; } } const hot=nd<4.6*Q.cool, dead=nd<2.1;
  if (t<Q.t0&&!hot) return; const look=hot&&t<Q.t0+Q.step?Q.order.filter(r=>r===seen[0]||r===Q.order[n-1]||r===Q.order[1]):seen;
  let best=null, bs=-1e9; for (const r of look){ if (r.role==='RB'&&t<1.3&&!hot) continue; const idx=Q.order.indexOf(r), fresh=idx===i%n||hot||t>Q.t0+Q.step*n; if (!fresh&&r!==Q.order[0]&&rand()<0.5) continue;
    for (const arc of [0.12,0.38,0.72]){ const d0=hyp(r.x-qb.x,r.y-qb.y); if (arc>0.6&&d0<13) continue; let T=Math.max(0.3,d0/flightSpeed(d0,arc)), pr=predictRec(P,r,T); const d1=hyp(pr.x-qb.x,pr.y-qb.y); T=Math.max(0.3,d1/flightSpeed(d1,arc)); pr=predictRec(P,r,T); if (pr.x<1.5||pr.x>CFG.fieldW-1.5||pr.y>END_Y+0.5||d1>CFG.maxThrow-3) continue;
      const ok=brWindow(P,pr,T,d1,arc,hot?null:Q.blind), gain=pr.y-L, past=pr.y>=x.fd-0.3, pc=clamp(ok>0?0.62+0.1*ok:0.62+0.075*ok,0.05,0.92), pi=clamp(0.045-0.02*ok,0.005,0.2);
      let s=pc*(3+Math.min(gain,24)*0.16+(past?(x.dn>=3?4:0.8):0)+(gain>=100-L-0.5?1:0))-pi*(x.last||x.dn>=4?3:11)-(x.dn>=4&&!past?3:0); if (s>bs){ bs=s; best={r,pr,ok,past,arc,d1}; } } }
  let bar=t<1.5?2.7:t<2.1?2.1:t<2.7?1.4:t<3.3?0.5:-0.6; bar-=0.25*(rz(qb,'Arm')>0.8?1:0); if (hot) bar-=0.9; if (dead) bar-=1.2; if (x.dn>=4||x.last) bar-=1.6; if (best&&best.past&&x.dn===3) bar-=0.7; if (best&&x.dn===3&&!best.past&&!hot&&t<2.6) bar+=3;   // on third down he waits for the marker before he settles
  if (best&&best.ok>bar){ throwBall(P,best.pr.x-qb.x,best.pr.y-qb.y,best.d1,best.arc); return; }
  if (near&&nd<5*Q.cool){ // move in the pocket, away from him, and don't back up into the next one
    const s=qb.x-near.x>=0?1:-1; P.input.move={x:s*(hot?0.8:0.45),y:near.y>qb.y+1?-0.25:0.45}; }
  if (dead&&!Q.gone&&t>1.1){ Q.gone=1; if (Q.nerve<0.42+0.12*Q.aw&&x.dn<4&&!x.last){ const sd=qb.x<CFG.mid?-1:1; throwBall(P,sd*(Math.abs(CFG.mid-qb.x)+30),9,34,0.5); return; } }
  if (t>Q.quit){ const lane=!P.def.some(d=>Math.abs(d.x-qb.x)<4.5&&d.y>qb.y-1&&d.y<L+7&&!(d.mode==='rush'&&t<d.beat)); if ((lane||x.dn>=4)&&(rz(qb,'Speed')>-0.6||x.dn>=4)&&t<Q.quit+2.2){ P.input.move={x:0,y:1}; } else if (x.dn<4&&!x.last){ const sd=qb.x<CFG.mid?-1:1; throwBall(P,sd*(Math.abs(CFG.mid-qb.x)+30),9,34,0.5); } else if (best) throwBall(P,best.pr.x-qb.x,best.pr.y-qb.y,best.d1,best.arc); } }
// your own defense no longer plays with one hand tied: it was slowed down to give the old quarterback a chance
WD_CFG.beat4=()=>CFG.beat4.map(x=>x*0.94); WD_CFG.covSpd=()=>{ const o={}; for (const k in CFG.covSpd) o[k]=CFG.covSpd[k]*0.975; return o; }; WD_CFG.react=()=>{ const o={}; for (const k in CFG.react) o[k]=CFG.react[k]*1.1; return o; }; WD_CFG.catchContested=0.46;
{ const _w=wdAI; wdAI=function(dt){ if (WD&&P.wd&&P.phase==='live'&&P.qb.hasBall&&!brRun(P.playKey)){ P.input.move=null; return brQB(P,{fd:WD.fd,dn:WD.down,last:(G.qtr===2||G.qtr>=4&&oppLead(G)<0)&&G.clock<=7}); } if (WD&&P.wd) P.input.aim=null; return _w.apply(this,arguments); }; }
