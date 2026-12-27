# muffs you can watch, and the other team's field goals. Run once: python3 kicks/apply.py index.html
import sys,os
p=sys.argv[1]; s=open(p,encoding='utf8').read(); assert 'function muStart' not in s,'already in'
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:90],s.count(a)); s=s.replace(a,b)
r("if (rand()<0.03){ k.muff=true; SFX.groan(0.2); SFX.cheer(1); return finishPunt(P,{muff:true,spot:l.y,big:'MUFFED!',sub:'Your ball'}); }","if (rand()<0.05) return muStart(P);   // a twentieth of them; you come up with six in ten, so it's worth what it always was\n   ")
r("if (b && !held && (k.kind==='ko'","if (b && !held && !k.hideB && (k.kind==='ko'")
r("cx.rotate(k.st==='flight'?k.ft*9:","cx.rotate(k.st==='flight'?k.ft*9:k.st==='muff'||k.st==='pile'?k.mr||0:")
r("if (good) W_.pts=3; wdKickClock(4); return; }","if (good) W_.pts=3; W_.fgd=fgd; W_.fgv=1; wdKickClock(4); if (!wfSet(good,fgd)) W_.fgv=0; return; }")
r("(WD&&WD.end==='td'&&WD.state!=='pre'?WD.pts:WD&&WD.end==='fg'?3:0)","(WD&&WD.fgv?(WD.fgDone&&WD.fgGood?3:0):WD&&WD.end==='td'&&WD.state!=='pre'?WD.pts:WD&&WD.end==='fg'?3:0)")
r("  if (WD) return;\n  if (P.phase==='dead'){ if (performance.now()-deadReal>450","  if (WD){ if (WD.simfg&&WD.t>0.5) wfEnd(); return; }\n  if (P.phase==='dead'){ if (performance.now()-deadReal>450")
r("const head= k.pat ? 'Extra point' :","const head= k.opp ? k.who+' · '+k.dist+' yards' : k.pat ? 'Extra point' :")
r("ok=k.good, col=ok?'95,225,140':'255,95,80'","ok=k.good, col=ok!==!!k.opp?'95,225,140':'255,95,80'")
r("  const fgv=P.kick && P.kick.view==='fg';\n  if (V3)","  const fgv=P.kick && P.kick.view==='fg'; if (!fgv) muZoom();\n  if (V3)")
r("if (P.phase==='dead'&&bannerShown) return; cx.save(); cx.globalAlpha=a;","if (P.phase==='dead'&&bannerShown&&!k.opp) return; cx.save(); cx.globalAlpha=a;")
r("cx.beginPath(); cx.ellipse(0,0,0.42*q.s,0.26*q.s,0,0,7); cx.fill(); cx.stroke(); cx.restore(); }\n  if (k.st==='aim'||k.st==='snap'){","const mb=k.st==='muff'?1.3:1; cx.beginPath(); cx.ellipse(0,0,0.42*q.s*mb,0.26*q.s*mb,0,0,7); cx.fill(); cx.stroke(); if (mb>1){ cx.beginPath(); cx.moveTo(-0.2*q.s,0); cx.lineTo(0.2*q.s,0); cx.stroke(); } cx.restore(); }\n  if (k.st==='aim'||k.st==='snap'){")
r("cx.strokeText(txt,W/2,H*0.9); cx.fillStyle='rgb('+col+')'; cx.fillText(txt,W/2,H*0.9);","const ty=k.opp?H*0.6:H*0.9; cx.strokeText(txt,W/2,ty); cx.fillStyle='rgb('+col+')'; cx.fillText(txt,W/2,ty);")
e=s.index("<script>if('serviceWorker' in navigator"); j=s.rindex('</script>',0,e); s=s[:j]+'\n'+open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'kicks2.js'),encoding='utf8').read()+s[j:]
open(p,'w',encoding='utf8').write(s); print('in')
