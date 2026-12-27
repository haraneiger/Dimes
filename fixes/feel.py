# python3 fixes/feel.py page.html : the Dec 27 list. Menus, wording, kicking, returns, dive, flip, drain clock, box scores, careers, names, crowd (run once)
import sys,base64,os
here=os.path.dirname(os.path.abspath(__file__)); p=sys.argv[1]; s=open(p).read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:120]); s=s.replace(a,b)
rd=lambda f:open(os.path.join(here,f)).read()
# ---- pause: the bet slip went in again each time the button was pressed twice
rep("h=PAUSED&&el&&prPauseHTML(); if (h){","h=PAUSED&&el&&!el.querySelector('.prp')&&prPauseHTML(); if (h){")
# ---- yard lines: always whose side of the field
rep("'OUT AT YOUR '+Math.round(100-R.y) : k.kind==='ko'?'OUT AT THE '+Math.round(100-R.y)","'OUT AT '+yardTxt(100-R.y).toUpperCase() : k.kind==='ko'?'OUT AT '+yardTxt(R.y).toUpperCase()")
rep("'TACKLED AT YOUR '+Math.round(100-R.y) : 'TACKLED AT THE '+Math.round(100-R.y)","'TACKLED AT '+yardTxt(100-R.y).toUpperCase() : 'TACKLED AT '+yardTxt(R.y).toUpperCase()")
rep("'DOWNED AT YOUR '+Math.round(clamp(b.y,1,99))","'DOWNED AT '+yardTxt(clamp(b.y,1,99)).toUpperCase()",2)
rep("THEM_N()+' recover at your '+Math.round(r.spot)","THEM_N()+' recover at '+yardTxt(r.spot)")
rep("THEM_N()+' ball at their '+Math.round(start)","THEM_N()+' ball at '+driveYard(Math.round(start))")
rep("THEM_N()+' ball at their '+start","THEM_N()+' ball at '+driveYard(start)")
# ---- their drive: yards are how far they actually moved the ball, penalties and all
rep("return {start, plays, pts, end, land, yl, used, summary: np+' plays, '+yards+' yds, '+fmt(used)+' · '+how};",
    "const lastP=plays[plays.length-1], net=Math.round(end==='td'?100-start:end==='safety'?-start:end==='int'&&lastP?lastP.yl-start:yl-start);\n  return {start, plays, pts, end, land, yl, used, how, net, summary: np+(np===1?' play, ':' plays, ')+(net<0?'lost '+(-net):net)+(Math.abs(net)===1?' yard':' yards')+' from '+driveYard(start)+', '+fmt(used)};")
rep("D.end==='half'?'HALFTIME':'YOUR BALL', sub:THEM_N()+' drive: '+D.summary, spot:G.los};","(({half:'HALFTIME',punt:'THEY PUNT',int:'INTERCEPTED!',fumble:'FUMBLE! YOU GOT IT',downs:'STOPPED ON 4TH DOWN',fgmiss:'FIELD GOAL MISSED',safety:'SAFETY! +2'})[D.end]||'YOUR BALL'), sub:D.summary+(G.after||D.end==='half'?'':' · Your ball at '+yardTxt(G.los)), spot:G.los, drv:D.end};")
# ---- no line of scrimmage or down and distance for a play that isn't coming
rep("if (G.fd<100 && G.special!=='ko'","if (G.fd<100 && !G.after && !G.pendDrive && G.special!=='ko'")
rep(": G.pendDrive ? 'CHANGE OF POSSESSION' :",": G.pendDrive ? 'CHANGE OF POSSESSION' : G.after==='pr' ? 'PUNT RETURN' : G.after==='kr' ? 'KICK RETURN' :")
# ---- kicks in the air: one smooth arc, all the way down
rep("const ez = hyp(R.x-k.land.x,R.y-k.land.y)<1.6 ? CATCH_Z : 0;","const ez = kzEase(k,hyp(R.x-k.land.x,R.y-k.land.y)<1.6 ? CATCH_Z : 0,dt);")
rep("const R0=k.ret, ez = R0 && hyp(R0.x-k.land.x,R0.y-k.land.y)<1.6 ? CATCH_Z : 0;","const R0=k.ret, ez = kzEase(k,R0 && hyp(R0.x-k.land.x,R0.y-k.land.y)<1.6 ? CATCH_Z : 0,dt);")
rep("const zv=b.z<2?b.z:2+(b.z-2)*0.5,","const zv=b.z*0.5+1-Math.exp(-b.z/2),")
# ---- a pure punt or kickoff goes where you aimed it; the wind still leans on it a little
rep("along=a.dist*loss*(1+(0.5-a.arc)*0.08)+gauss()*(1+a.dist*0.03), lat=gauss()*(0.6+a.dist*0.02)+kickError(g,true)*(0.6+a.dist/60);",
    "ac={perfect:0.16,good:0.6,weak:0.85}[g]??1, along=a.dist*loss*(g==='perfect'?1:1+(0.5-a.arc)*0.08)+gauss()*(1+a.dist*0.03)*ac, lat=(gauss()*(0.6+a.dist*0.02)+kickError(g,true)*(0.6+a.dist/60))*(g==='over'||g==='late'?1:ac); if (g==='perfect'){ w.x*=0.35; w.y*=0.35; }")
# ---- the punter holds the ball he's drawn holding
rep("if (k.st==='psnap') return {...base,k:'U0',face:-1};\n    if (k.st==='pcatch') return {...base,k: k.pc<0.22?'U1'","if (k.st==='psnap') return {...base,k:'20',face:-1};\n    if (k.st==='pcatch') return {...base,k: k.pc<0.22?'U1'")
rep("return {...base,k: k.ft<0.08?'U3':'U4', face:-1}; }","return {...base,k:'U4', face:-1}; }")
rep("if (k.st==='snap') return {...base,k:'e1'};","if (k.st==='snap') return {...base,k:'00'};")
rep("if (k.kind==='kr' && k.st==='set') return;","if (k.kind==='kr' && (k.st==='set'||k.st==='pcatch')) return;")
rep("k.pc<0.67 ? (spd>0.5?runKey('D',a,4):'U1')","k.pc<0.67 ? 'U1'")
rep("k.sw<0.24?(spd>0.5?runKey('O',a,4):'e0')","k.sw<0.24?'e0'")
# ---- field goals: the camera goes with the ball
rep("function kv(){ const L=P.los; return {x:CFG.mid, y:L-7-11, z:3.4, f:H*0.98, hz:H*0.47}; }","function kv(){ const L=P.los; return kvFollow({x:CFG.mid, y:L-7-11, z:3.4, f:H*0.98, hz:H*0.47}); }")
rep("  { const a=kp(c,0,L,0), b=kp(c,53.3,L,0); cx.strokeStyle='#4aa3ff'","  if (L>c.y+1.5){ const a=kp(c,0,L,0), b=kp(c,53.3,L,0); cx.strokeStyle='#4aa3ff'")
rep("for (const p of people) backPerson(c,p.x,p.y,p.t,p.o);","for (const p of people) if (p.y>c.y+4) backPerson(c,p.x,p.y,p.t,p.o);")
rep("  if (k.st==='aim'){ const f=1-clamp(k.aimT/KK.blockFG,0,1), q=kp(c,CFG.mid,L-7,0);","  fgCall(c);\n  if (k.st==='aim'){ const f=1-clamp(k.aimT/KK.blockFG,0,1), q=kp(c,CFG.mid,L-7,0);")
rep("  const py=b.y; b.x+=b.vx*dt; b.y+=b.vy*dt; b.z+=b.vz*dt;\n","  const py=b.y; b.x+=b.vx*dt; b.y+=b.vy*dt; b.z+=b.vz*dt; if (!k.crossed){ (k.tr=k.tr||[]).push([b.x,b.y,b.z]); if (k.tr.length>70) k.tr.shift(); if (b.y>103&&!k.slo){ k.slo=1; P.slow=0.14; } }\n")
# ---- flip a play
rep("const runOf=(P)=>PLAYS[P.playKey].run;","const runOf=(P)=>{ const r=PLAYS[P.playKey].run; return r&&P.flip ? P.fRun||(P.fRun={...r,side:-r.side}) : r; };")
rep("const bt=PLAYS[P.playKey].boot; if (bt","const bt=(PLAYS[P.playKey].boot||0)*(P.flip?-1:1); if (bt")
rep("steerTo(r, CFG.mid-1.0, P.los-4.6,","steerTo(r, CFG.mid-(P.flip?-1:1), P.los-4.6,")
rep("if (G.special||P.kick||G.form!==fk||tR","if (G.special||P.kick||G.form!==fk||!!P.flip!==!!G.flip||tR")
# ---- drain the clock
rep("const e = G.hold>0 ? (G.hold-=dt, null) : presnapClock(G,P,dt);","const e = G.hold>0 ? (G.hold-=dt, null) : drainClock(dt);")
# ---- a diving catch slides instead of hanging there
rep("ct==='DIVING' || P.catchInfo.type" if False else "if (contested || P.catchInfo.type==='DIVING' || P.catchInfo.type==='HIGH-POINT') P.slow=0.3;","if (contested || P.catchInfo.type==='HIGH-POINT') P.slow=0.3; else if (P.catchInfo.type==='DIVING') P.slow=0.08;")
rep("const settle=E.kind==='dive'?1:1-Math.pow(t/T,1.6),","const settle=E.kind==='dive'?Math.max(0,1-t/0.16):1-Math.pow(t/T,1.6),")
rep("MV.DC[Math.min(2,Math.floor(t/T*3))]","MV.DC[t<0.1?1:t<0.24?2:3]")
rep("if (E.kind==='dive' && P.phase==='dead'){ ex.k=mv().DC.length?MV.DC[3]:'65'; return ex; }","if (E.kind==='dive' && P.phase==='dead'){ const gu=mv().GU, up=t-0.95; ex.k=up>0&&gu.length?seqAt(gu,up,0.75):mv().DC.length?MV.DC[3]:'65'; ex.face=p._df||1; return ex; }")
rep("if (E.kind==='dive') ex.ballAt=true;","if (E.kind==='dive'){ ex.ballAt=true; p._df=face; }")
rep("(isDive(PC.dd,PC.bh)?'64':hi?'61':'b0')","(isDive(PC.dd,PC.bh)?(mv().DC.length?MV.DC[PC.tt>0.13?0:1]:'64'):hi?'61':'b0')")
rep("ex.k==='64'?0.7:0.35); ex.hand={bx:PC.bx,by:PC.by,bh:PC.bh,w:e,fixed:ex.k==='64'","ex.k==='64'||ex.k[0]==='D'?0.7:0.35); ex.hand={bx:PC.bx,by:PC.by,bh:PC.bh,w:e,fixed:ex.k==='64'||ex.k[0]==='D'")
# ---- the close-up of a kicker is the man on the roster page: his kicking pose has no number or beard
rep("pose:'1',kit:k})+'<div><small>'","pose:/^(K|P)$/.test(w.pos)?'0':'1',kit:k})+'<div><small>'")
# ---- hub: the players stand in the room that's left
rep("h=Math.max(58,Math.min(92,innerHeight-308)); return '<div class=\"hrVs\">'","h=92; return '<div class=\"hrVs\">'")
# ---- box scores
rep("const s=simScore(S,g.h,g.a,R); g.hs=s.hs; g.as=s.as; boxStats(S,g.h,s.hs,R);","const s=simScore(S,g.h,g.a,R), bx=bxSnap(S,g); g.hs=s.hs; g.as=s.as; boxStats(S,g.h,s.hs,R);",2)
rep("defenseStats(S,g.h,R); defenseStats(S,g.a,R); }","defenseStats(S,g.h,R); defenseStats(S,g.a,R); bxSave(bx,g); }",2)
rep("  const g=M.g; let us=G.score, them=G.opp;","  const g=M.g, bx=bxSnap(S,g); let us=G.score, them=G.opp;")
rep("defenseStats(S,S.me,R); defenseStats(S,opp,R);","defenseStats(S,S.me,R); defenseStats(S,opp,R); bxSave(bx,g); if (G.qs) g.qs=G.qs;")
rep("const s=simScore(S,g.h,g.a,R); g.hs=s.hs; g.as=s.as; }\n  const win=","const s=simScore(S,g.h,g.a,R); g.hs=s.hs; g.as=s.as; bxGhost(S,g); }\n  const win=")
rep("return '<div class=\"srow'+cls+'\">'+wkp+'<span class=\"ha '","return '<div class=\"srow'+cls+'\"'+(done?' data-a=\"box\" data-v=\"'+w+'|'+wk.indexOf(g)+'\" role=\"button\"':'')+'>'+wkp+'<span class=\"ha '")
rep("return '<div class=\"body\" style=\"flex-direction:column;gap:8px\"><div class=\"zrow\">'+shineT(S.year+' schedule',18)","if (SZ.lgw!=null) return leagueScores(S);\n  return '<div class=\"body\" style=\"flex-direction:column;gap:8px\"><div class=\"zrow\">'+shineT(S.year+' schedule',18)")
rep("font-size:12px;font-weight:700;box-shadow:none\">Sim to playoffs</button>':'')+'</div>'","font-size:12px;font-weight:700;box-shadow:none\">Sim to playoffs</button>':'')+'<button class=\"jb dark\" data-a=\"lgw\" data-v=\"on\" style=\"'+(S.phase==='reg'?'':'margin-left:auto;')+'min-height:34px;padding:0 12px;font-size:12px;font-weight:700;box-shadow:none\">League scores</button></div>'")
# ---- careers
rep("w=ofW(S)" if False else "if (S.off) return; S.mkNews=null;","if (S.off) return; crStore(S); S.mkNews=null;")
rep("N.hist=hist;","N.hist=hist; N.nv=2; N.car=crKeep(S.car,ros,y);")
rep("['Stats & traits','Look'].map(","['Stats & traits','Look','Career'].map(")
rep("  else { const sw=(k,cols)=>cols.map(","  else if (SZ.cardTab===2) right=crHTML(S,p);\n  else { const sw=(k,cols)=>cols.map(")
rep("'<div class=\"stg'+(x.t.ab===me?' me':'')+'\" style=\"grid-template-columns:'+gc+'\"><span class=\"mut\">'+(i+1)","'<div class=\"stg'+(x.t.ab===me?' me':'')+'\" data-a=\"who\" data-v=\"'+x.p.id+'\" role=\"button\" style=\"cursor:pointer;grid-template-columns:'+gc+'\"><span class=\"mut\">'+(i+1)")
# ---- names
rep("const y=S.year+1, hist=S.hist, N=newSeason(me,seed);","nmFix({rosters:ros,me,seed,soft:1}); for (const t of TEAMS){ const r=ros[t.ab], by={...r.by}; for (const b of r.bench) by[b.job]=b; lg[t.ab]=OF_JOBS.map(([j])=>ofPack(by[j])); }\n  const y=S.year+1, hist=S.hist, N=newSeason(me,seed);")
rep("rosters[t.ab]=genRoster(t, seed*31+i*977); });\n","rosters[t.ab]=genRoster(t, seed*31+i*977); }); nmFix({rosters,me:myAb,seed});\n")
rep("S.rosters[t.ab]=genRoster(t, D.seed*31+i*977); });\n","S.rosters[t.ab]=genRoster(t, D.seed*31+i*977); }); if (!(D.nv>=2)) nmFix(S);\n")
rep("w.pr.sort((a,b)=>ofBoard(b)-ofBoard(a)); SZ.tab='off'; ofSave(); }","nmDraft(w,S.seed+S.year); w.pr.sort((a,b)=>ofBoard(b)-ofBoard(a)); SZ.tab='off'; ofSave(); }")
# ---- the module, its styles and its sounds
b64=lambda n:base64.b64encode(open(os.path.join(here,'..','sound',n+'.mp3'),'rb').read()).decode()
js=rd('feel.js').replace('/*CROWD*/{}','{'+','.join(n+":'"+b64(n)+"'" for n in ('bed','cheer','roar','groan'))+'}')
end="hrStar(w,lab,MATCH.season?mine:w.team==='O'); } } }catch(e){ console.error(e); } return x; }; }"
assert s.count(end)==1; s=s.replace(end,end+"\n"+js)
css="  #season .dfield .losT{white-space:nowrap}"; assert s.count(css)==1; s=s.replace(css,rd('feel.css')+css)
open(p,'w').write(s); print('ok',len(s))
