import sys
f=sys.argv[1]; s=open(f,encoding='utf-8').read(); d='/home/claude/dimes/tutorial/'
for a,b in (('tut_v1.js','tut.js'),('style_v1.css','style.css')):
    o=open(d+a,encoding='utf-8').read(); assert s.count(o)==1,(a,s.count(o)); s=s.replace(o,open(d+b,encoding='utf-8').read())
def r(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:80]); s=s.replace(a,b)
# flickOf: a thumb that was resting still sends no samples, so remember where it rested, or the start of the flick dragged the aim with it
r("while (s.fh.length>2 && now-s.fh[0].t>220) s.fh.shift();","while (s.fh.length>2 && now-s.fh[1].t>220) s.fh.shift();")
r("  const fh=(s.fh||[]).filter(q=>now-q.t<=170); if (fh.length<2) return null;","  const fa=s.fh||[], fi=fa.findIndex(q=>now-q.t<=170); if (fi<0) return null; const fh=fa.slice(fi); if (fi>0) fh.unshift({...fa[fi-1],t:fh[0].t-12}); if (fh.length<2) return null;")
r("const hint=PASS_MODE==='flick'","const hint=TUT&&P.drill&&/^(still|lead)$/.test(P.drill.kind)?'':PASS_MODE==='flick'")
open(f,'w',encoding='utf-8').write(s); print('ok')
