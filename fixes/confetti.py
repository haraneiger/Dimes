# Fixes the smeared, frozen confetti: iOS can report the old upright size while the phone turns, so the layer was wiped only part way down.
# usage: python3 fixes/confetti.py <index.html> <output.html>
import sys
s=open(sys.argv[1]).read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:90]); s=s.replace(a,b)
rep("function fxSize(){ const d=Math.min(2,window.devicePixelRatio||1); FXC.width=innerWidth*d; FXC.height=innerHeight*d; fx2.setTransform(d,0,0,d,0,0); } fxSize(); addEventListener('resize',fxSize);",
"""// sized from what's really on screen, and checked every frame: iOS can still report the upright size while the phone is turning
function fxSize(){ const d=Math.min(2,window.devicePixelRatio||1), w=Math.round((FXC.clientWidth||innerWidth)*d), h=Math.round((FXC.clientHeight||innerHeight)*d);
  if (FXC.width!==w||FXC.height!==h){ FXC.width=w; FXC.height=h; } fx2.setTransform(d,0,0,d,0,0); }
function fxWipe(){ fxSize(); fx2.save(); fx2.setTransform(1,0,0,1,0,0); fx2.clearRect(0,0,FXC.width,FXC.height); fx2.restore(); }   // always the whole layer
fxSize(); addEventListener('resize',()=>{ fxWipe(); for (const ms of [120,400,1000]) setTimeout(()=>{ fxSize(); const w=document.getElementById('wrap'); if (w && (w.clientWidth!==W||w.clientHeight!==H)) resize(); },ms); });   // look again once the turn has settled, the field too""")
rep("else { fxRun=false; fx2.clearRect(0,0,innerWidth,innerHeight); } }","else { fxRun=false; fxWipe(); } }")
rep("fxLast=now; fx2.clearRect(0,0,innerWidth,innerHeight);","fxLast=now; fxWipe();")
open(sys.argv[2],'w').write(s); print('ok',len(s))
