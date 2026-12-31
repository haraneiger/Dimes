# plays every play against every call in the real game and writes table.json: [average gain, chance of 2,4,7,10,15,20+, disaster]
# needs the test helpers (a headless browser with simlib.LIB loaded); run again if the physics or the calls change
import sys,json; sys.path.insert(0,'/home/claude/t')
from simlib import *
with sim() as g:
    out={}
    for near,los,ds,N in (('f',35,10,130),('g',92,8,50)):
        out[near]={}
        for k in g.evaluate("()=>Object.keys(PLAYS).filter(k=>FORM_ORDER.some(f=>FORMS[f].plays.includes(k)))"):
            out[near][k]=g.evaluate("""([k,los,ds,N])=>{ const F=FORM_ORDER.filter(f=>FORMS[f].plays.includes(k)), o={}; for (const id of BR_IDS){ const G_=[]; let bad=0; for(let i=0;i<N;i++){ const r=SIM({form:F[i%F.length],play:k,los,ds,call:id}); G_.push(r.g); if(r.to) bad++; } const p=t=>+(G_.filter(x=>x>=Math.min(t,100-los)-0.3).length/N).toFixed(2); o[id]=[+(G_.reduce((a,b)=>a+Math.min(b,40),0)/N).toFixed(1),p(2),p(4),p(7),p(10),p(15),p(20),+(bad/N).toFixed(2)]; } return o; }""",[k,los,ds,N])
    json.dump(out,open('/home/claude/dl/Dimes/brain/table.json','w'),separators=(',',':')); print(g.er[:3])
    for k,v in out['f'].items(): print(k.ljust(9),' '.join(f'{c[:5]}:{r[0]:4.1f}' for c,r in v.items()))
