# back and front views for men running across the field. Puts running.js into ../index.html after bench/, plus one hook in drawSpriteAt. Safe to run again
import os
D=os.path.dirname(os.path.abspath(__file__))+'/'; I=D+'../index.html'; s=open(I,encoding='utf8').read()
a,b='/*running*/\n','/*/running*/\n'; js=a+open(D+'running.js',encoding='utf8').read()+b
if a in s: i=s.index(a); j=s.index(b)+len(b)
else: m='/*/bench*/\n'; assert s.count(m)==1; i=j=s.index(m)+len(m)
s=s[:i]+js+s[j:]
h="  if (!(typeof ruMan==='function'&&ruMan(p,team,pose,a,AX,AY,s,sx,sy*sqf))) drawAt(1,0);\n"
if h not in s: assert s.count("\n  drawAt(1,0);\n")==1; s=s.replace("\n  drawAt(1,0);\n","\n"+h)
h0="    cx.drawImage(IMG,atlasX,atlasY,m.w,m.h,-m.ax*f,-m.ay*f,m.w*f,m.h*f);\n    if (pose.ballAt"; h1="    if (!(typeof rtDraw==='function'&&rtDraw(pose,IMG,atlasX,atlasY,m,f))) cx.drawImage(IMG,atlasX,atlasY,m.w,m.h,-m.ax*f,-m.ay*f,m.w*f,m.h*f);\n    if (pose.ballAt"
h2=h1.replace('    if (pose.ballAt','    if (pose.tuck'); h3=h0.replace('    if (pose.ballAt','    if (pose.tuck')
if h1 not in s and h2 not in s:
  o,n=(h3,h2) if h3 in s else (h0,h1); assert s.count(o)==1; s=s.replace(o,n)
open(I,'w',encoding='utf8').write(s); print('running in')
