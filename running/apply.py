# back and front views for men running across the field. Puts running.js into ../index.html after bench/, plus one hook in drawSpriteAt. Safe to run again
import os
D=os.path.dirname(os.path.abspath(__file__))+'/'; I=D+'../index.html'; s=open(I,encoding='utf8').read()
a,b='/*running*/\n','/*/running*/\n'; js=a+open(D+'running.js',encoding='utf8').read()+b
if a in s: i=s.index(a); j=s.index(b)+len(b)
else: m='/*/bench*/\n'; assert s.count(m)==1; i=j=s.index(m)+len(m)
s=s[:i]+js+s[j:]
h="  if (!(typeof ruMan==='function'&&ruMan(p,team,pose,a,AX,AY,s,sx,sy*sqf))) drawAt(1,0);\n"
if h not in s: assert s.count("\n  drawAt(1,0);\n")==1; s=s.replace("\n  drawAt(1,0);\n","\n"+h)
open(I,'w',encoding='utf8').write(s); print('running in')
