# python3 moves/moves.py page.html : free agents and trades during the season (run once, after fixes/kickdrain.py)
import sys,os
here=os.path.dirname(os.path.abspath(__file__)); p=sys.argv[1]; s=open(p).read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:130]); s=s.replace(a,b)
rep("t==='off'?offTab():","t==='off'?offTab():t==='trade'?tradeTab():")
# traded picks in the draft
rep("return o&&o.step==='draft'?o.order[o.pick%32]:null;","return o&&o.step==='draft'?tmOwn(S_(),o.order[o.pick%32],Math.floor(o.pick/32)+1):null;")
rep("rk=S.off.step==='draft'||S.off.step==='camp'?0:Array.from({length:OF_RDS},(_,r)=>ofRk(r*32+i+1)).reduce((a,b)=>a+b,0);","pk=ofPicksOf(S,ab), rk=S.off.step==='draft'||S.off.step==='camp'?0:pk.map(n=>ofRk(n+1)).reduce((a,b)=>a+b,0);")
rep("Math.max(0,37-OF_RDS-L.length)*OF_MIN","Math.max(0,37-pk.length-L.length)*OF_MIN")
rep("for (let i=o.pick;i<OF_RDS*32;i++) if (i%32===ix) return i-o.pick; return null;","const n=ofPicksOf(S,S.me).find(n=>n>=o.pick); return n==null?null:n-o.pick;")
rep("mine:()=>Array.from({length:OF_RDS},(_,r)=>r*32+ix+1).filter(n=>n>o.pick)","mine:()=>ofPicksOf(S,S.me).map(n=>n+1).filter(n=>n>o.pick)")
rep("P=Array.from({length:OF_RDS},(_,r)=>r*32+ix+1).filter(n=>n>o.pick)","P=ofPicksOf(S,S.me).map(n=>n+1).filter(n=>n>o.pick)")
# free agents carry over
rep("  mv.sort((a,b)=>Math.abs(b[3]-b[2])-Math.abs(a[3]-a[2]));","  tmToOff(S,w,R); mv.sort((a,b)=>Math.abs(b[3]-b[2])-Math.abs(a[3]-a[2]));")
rep("clGrown(N,S); saveSeason(N,slot);","clGrown(N,S); N.fa0=w.fa.filter(p=>p.ovr>=58).sort((a,b)=>b.ovr-a.ovr).slice(0,44).map(ofPack); saveSeason(N,slot);")
a="  @media (prefers-reduced-motion:reduce){ #pw *"; assert s.count(a)==1; s=s.replace(a,open(os.path.join(here,'moves.css')).read()+a)
end="<script>if('serviceWorker' in navigator"; assert s.count(end)==1; e=s.index(end); j=s.rindex('</script>',0,e); s=s[:j]+open(os.path.join(here,'moves.js')).read()+s[j:]
open(p,'w').write(s); print('ok',len(s))
