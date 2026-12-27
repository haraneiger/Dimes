# python3 fixes/kickdrain.py page.html : drain the clock before punts and field goals too (run once, after fixes/bar.py)
import sys
p=sys.argv[1]; s=open(p).read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:120]); s=s.replace(a,b)
rep("canDrain=()=>P.phase==='presnap'&&!P.kick&&!WD&&","kfp=()=>G.special==='fg'||G.special==='punt', lateQ=()=>G.qtr===2||G.qtr>=4, canDrain=()=>P.phase==='presnap'&&(!P.kick||kfp())&&!(lateQ()&&G.clock<=4)&&!WD&&")
# never drains past the moment both sides are lined up, and always leaves time for one more snap
rep("if (!G.running||G.hold>0||left<=5.02) P.drain=false;","const up=allSet(), pf=up?5:14, gf=up?3:11; if (!G.running||G.hold>0||left<=5.02||lateQ()&&G.clock<=3.02) P.drain=false;")
rep("ex=Math.min(dt*(22/kk),(left-5)/kk);","ex=Math.max(0,Math.min(dt*(22/kk),(left-pf)/kk,lateQ()?(G.clock-gf)/kk-dt:9));")
rep("if (P.phase!=='presnap'||P.kick||G.special) return; const sn=$('snap'),","if (P.phase!=='presnap'||(P.kick||G.special)&&!kfp()) return; const sn=$('snap'),")
rep("row.insertBefore(fb,db); }","if (!kfp()) row.insertBefore(fb,db); }")
open(p,'w').write(s); print('ok')
