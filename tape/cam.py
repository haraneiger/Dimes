# puts tape/cam.js into ../index.html and hooks it up; safe to run again after editing cam.js
import os
D=os.path.dirname(os.path.abspath(__file__))+'/'; I=D+'../index.html'; s=open(I,encoding='utf8').read()
js='/*tapecam*/\n'+open(D+'cam.js',encoding='utf8').read()+'/*/tapecam*/\n'; a,b='/*tapecam*/\n','/*/tapecam*/\n'
if a in s: i=s.index(a); s=s[:i]+js+s[s.index(b)+len(b):]
else:
    m='// ---- the caption bar: when, who, what\n'; assert s.count(m)==1; s=s.replace(m,js+m)
if 'TPC.e||BC.e' in s: open(I,'w',encoding='utf8').write(s); print('tapecam in'); raise SystemExit   # the hooks below are in, and cam/ has since built on them
def r(x,y,n=1):
    global s
    if y in s: return
    assert s.count(x)==n,(x[:80],s.count(x)); s=s.replace(x,y)
# the camera
i=s.index("    else { QC=null; const s=405/(v(cam.yd)*0.8)") if "    else { QC=null; const s=405/(v(cam.yd)*0.8)" in s else -1
if i>=0: s=s[:i]+"    else { QC=null; tcAim(c,ms,cam); } tcCrowd(c,ms);\n"+s[s.index('\n',i)+1:]
if "TPC.q=0; [CAM" not in s: r("finally{ P=sP; G=sG; [CAM.D,CAM.Hc,F,horizon,camY,QC]=sM; }","finally{ P=sP; G=sG; TPC.e=0; [CAM.D,CAM.Hc,F,horizon,camY,QC]=sM; }")
# the stands: one size, hung from the far wall
r("  cx.fillStyle='#141b26'; cx.fillRect(0,0,W, QC?H:farEdge); gxSky(farEdge);\n","  const fe=!QC&&TPC.e||farEdge, fo=farEdge-fe; if (typeof GX!=='undefined') GX.fo=fo;\n  if (farEdge>0||!TPC.e){ cx.fillStyle='#141b26'; cx.fillRect(0,0,W, QC?H:farEdge); if (fo){ cx.save(); cx.translate(0,Math.min(0,fo)); } gxSky(fo?Math.max(fe,farEdge):farEdge); if (fo){ cx.restore(); GX.fe=fe; cx.save(); cx.translate(0,fo); }\n")
r("const h=farEdge+2, w=st.naturalWidth*h/st.naturalHeight, X0=QC","const h=fe+2, w=st.naturalWidth*h/st.naturalHeight, X0=QC")
r("FANS.edge=farEdge;","FANS.edge=fe;")
r("    drawFans(farEdge, performance.now()/1000);\n  } else for (const [u,v,c] of crowd){ const yy=farEdge*","    drawFans(fe, performance.now()/1000);\n  } else for (const [u,v,c] of crowd){ const yy=fe*")
r("  // sideline areas\n  const yMin=","  if (fo) cx.restore(); }\n  // sideline areas\n  const yMin=")
r("poly([proj(yMin,QC?-30:-8),proj(yMax,QC?-30:-8),","poly([proj(yMin,QC?-30:TPC.e?-22:-8),proj(yMax,QC?-30:TPC.e?-22:-8),")
r("(REDUCED?0:t*22))%w+w)%w-w; cx.fillStyle=clLum(B)","(REDUCED||TPC.e?0:t*22))%w+w)%w-w; cx.fillStyle=clLum(B)")   # the message board holds still on the tape
r("lv===1?11:4)/58*fe, off=","lv===1?11:4)/58*fe+(GX.fo||0), off=")
# the replay angle: the far stands turn with the camera instead of being stuck to the screen
r("X0=QC?-camY*5:proj(0,CFG.fieldW+6).X; FANS.x0=X0;","X0=QC?(TPC.q?projQ(124,CFG.mid).X:-camY*5):proj(0,CFG.fieldW+6).X; FANS.x0=X0;")
r("G=sG; TPC.e=0; [CAM.D","G=sG; TPC.e=TPC.q=0; [CAM.D")
r("qcBasis(); QC.fp=H*v(cam.fp||0.95)*(LS?1.45:1);","qcBasis(); TPC.q=1; QC.fp=H*v(cam.fp||0.95)*(LS?1.45:1);")
# a score gets a moment to breathe
r("(/sack|int|fum/.test(c.kind)?700:450)","(/sack|int|fum/.test(c.kind)?700:/^o?td$/.test(c.kind)||c.td?1050:450)")
open(I,'w',encoding='utf8').write(s); print('tapecam in')
