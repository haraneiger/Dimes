# puts cam.js into ../index.html; run again after editing them (after board/apply.py if that was run).
import os
D=os.path.dirname(os.path.abspath(__file__))+'/'; I=D+'../index.html'; s=open(I,encoding='utf8').read()
js='/*cam*/\n'+open(D+'cam.js',encoding='utf8').read()+'/*/cam*/\n'
for a,b,x,after in (('/*cam*/\n','/*/cam*/\n',js,'/*/board*/\n'),):
    if a in s: i=s.index(a); j=s.index(b)+len(b); s=s[:i]+x+s[j:]
    else: assert s.count(after)==1; i=s.index(after)+len(after); s=s[:i]+x+s[i:]
def r(a,b):
    global s
    if b in s: return
    assert s.count(a)==1,(s.count(a),a); s=s.replace(a,b)
r("  // camera follows the action downfield\n","  // camera follows the action downfield\n  bcTick(dt);\n")
r("const fe=!QC&&TPC.e||farEdge","const fe=!QC&&(TPC.e||BC.e)||farEdge")
r("if (farEdge>0||!TPC.e){","if (farEdge>0||!(TPC.e||BC.e)){")
s=s.replace("QC?-30:TPC.e?-22:-8","QC?-30:TPC.e||BC.e?-22:-8")
r("const S=efSlice(i,z.s), hop","const bz=TPC.e||QC?1:F/(BC.F||F), S=efSlice(i,z.s/bz), hop")   # the end-zone seats are painted once, at the resting size
r("cx.drawImage(S.c,0,-S.h+hop,S.w,S.h);","cx.drawImage(S.c,0,-S.h*bz+hop,S.w*bz,S.h*bz);")
r("  // sideline areas\n","  if (typeof GX!=='undefined') GX.ge=farEdge;\n  // sideline areas\n")
open(I,'w',encoding='utf8').write(s); print('cam',len(js))
