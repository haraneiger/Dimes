import sys
f=sys.argv[1]; s=open(f,encoding='utf-8').read()
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]); s=s.replace(a,b)
js=open('/home/claude/dimes/fumble/fum.js',encoding='utf-8').read()
r("// ======================= THEIR FIELD GOALS:",js+"// ======================= THEIR FIELD GOALS:")
r("fumbleP: 0.10","fumbleP: 0.134")
r("{ endPlay(P,{type:'fumble', big:'FUMBLE', sub:'Juked in traffic and lost it'}); return true; }".replace('{ ','{ ',1),"{ fuStart(P); return true; }")
r("  if (P.phase==='ret'){ P.t+=dt; retStep(P,dt); updateFx(P,dt); return; }","  if (P.phase==='ret'){ P.t+=dt; retStep(P,dt); updateFx(P,dt); return; }\n  if (P.phase==='fum'){ fuStep(P,dt); updateFx(P,dt); return; }")
r("P.phase==='ret'||(P.kick&&P.phase==='kick');","P.phase==='ret'||P.phase==='fum'||(P.kick&&P.phase==='kick');",2)
r("P.phase==='ret'||P.phase==='kick') && !G.inTry","P.phase==='ret'||P.phase==='fum'||P.phase==='kick') && !G.inTry")
r("  if (P.kick && (P.phase==='kick'||P.phase==='dead')){ const kp_=","  if (P.fum && (P.phase==='fum'||P.phase==='dead') && !p.hud) return fuPose(p,team,a,spd);\n  if (P.kick && (P.phase==='kick'||P.phase==='dead')){ const kp_=")
r("  if (G.calling) tf=G.los+0.17*W/sMid();","  if (P.fum && (P.phase==='fum'||P.phase==='dead')) tf=P.fum.ball.y+lead*0.2;\n  if (G.calling) tf=G.los+0.17*W/sMid();")
r("function muZoom(){ const k=P&&P.kick;","function muZoom(){ const k=P&&(P.fum||P.kick);")
r("  const L=P.loose; if (!L) return;\n","  const L=P.loose; if (!L) return;\n  if (P.phase==='fum'){ const g=proj(L.y,L.x,0), r=g.s*(0.9+0.18*Math.sin((P.vt||0)*14)); cx.strokeStyle='#ffe14a'; cx.globalAlpha=0.85; cx.lineWidth=Math.max(2,g.s*0.09); cx.beginPath(); cx.ellipse(g.X,g.Y,r,r*0.34,0,0,7); cx.stroke(); cx.globalAlpha=1; }\n")
# the tape: the ball is on film, the moment is the ball coming out, touchbacks are not returns
r("kc=P.kick&&P.kick.carrier; if (P.phase!==R.ph){","kc=P.kick&&P.kick.carrier; if (P.phase!==R.ph){ if (P.phase==='fum') R.ev.push(['fum',t]); else")
r("foc=P.picker&&P.retStart!=null?P.picker:P.carrier||kc||null;","foc=P.picker&&P.retStart!=null?P.picker:P.fum?P.fum.rec||P.fum.by:P.carrier||kc||null;")
r("else if (P.kick&&P.kick.ball&&!['ret'","else if (P.phase==='fum'&&P.loose) b=[P.loose.x,P.loose.y,P.loose.h]; else if (P.kick&&P.kick.ball&&!['ret'")
r("/sack|fum/.test(c.kind)?en:","c.kind==='fum'?edEv(c,'fum')??en:/sack/.test(c.kind)?en:")
r("if (mine&&(r.retTD||y>=25))","if (mine&&k.carrier&&!r.tb&&(r.retTD||y>=25))")
# his real job first, then touchdowns
a=s.index("function hrLine(w){"); b=s.index("\n",a)
s=s[:a]+"""function hrLine(w){ const s=G.pst&&w.ref&&G.pst[w.ref.id]; if (!s) return ''; const n=(v,a,b)=>(v||0)+' '+(v===1?a:b), L=[]; if (s.pyd) L.push([s.pyd,(s.comp||0)+'/'+(s.att||0)+', '+s.pyd+' yards']); if (s.car) L.push([s.ryd||0,n(s.car,'carry','carries')+', '+n(s.ryd,'yard','yards')]); if (s.rec) L.push([s.recyd||0,n(s.rec,'catch','catches')+', '+n(s.recyd,'yard','yards')]); L.sort((x,y)=>y[0]-x[0]); const td=(s.rectd||0)+(s.rtd||0)+(s.ptd||0)+(s.rettd||0), o=L.map(x=>x[1]); if (td) o.splice(1,0,td+' TD'); return o.slice(0,2).join(' · '); }"""+s[b:]
open(f,'w',encoding='utf-8').write(s); print('ok')
