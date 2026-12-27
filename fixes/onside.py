# python3 fixes/onside.py page.html : onside kicks, yours and theirs (run once, after grow.py)
import sys,os
here=os.path.dirname(os.path.abspath(__file__)); p=sys.argv[1]; s=open(p).read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:120]); s=s.replace(a,b)
rep("  if (r.type==='ko'){ G.after=null;","  if (r.type==='ko' && r.onWin){ G.after=null; newDrive(G); G.running=false; G.admin=true; G.los=clamp(Math.round(r.spot),1,99); G.down=1; G.fd=Math.min(100,G.los+10); const qm = G.clock<=0 ? endQuarter(G) : ''; return ['Your ball at '+yardTxt(G.los),qm].filter(Boolean).join(' · '); }\n  if (r.type==='ko'){ G.after=null;")
rep("const t= ko ? (a.ty>=100?","const t= k.onside ? 'Onside' : ko ? (a.ty>=100?")
rep("const t= ko ? 'Pull back to kick off, let go in the green'","const t= k.onside ? 'Pull back, aim it, let go in the green' : ko ? 'Pull back to kick off, let go in the green'")
rep("cx.rotate(k.st==='flight'?k.ft*9:0)","cx.rotate(k.st==='flight'?k.ft*9:k.st==='onside'&&!k.onW?k.ot*13:0)")
end="// ---- box scores: what every man did, game by game ----"; assert s.count(end)==1
s=s.replace(end,open(os.path.join(here,'onside.js')).read()+end)
open(p,'w').write(s); print('ok',len(s))
