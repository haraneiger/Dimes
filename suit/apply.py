# clean helmets and numbers for the men in the play. Puts suit.js into ../index.html after the bench (bench/), and the few hooks it needs. Safe to run again
import os,re
D=os.path.dirname(os.path.abspath(__file__))+'/'; R=D+'../'; I=R+'index.html'; s=open(I,encoding='utf8').read()
x='/*suit*/\n'+open(D+'suit.js',encoding='utf8').read()+'/*/suit*/\n'
if '/*suit*/\n' in s: i=s.index('/*suit*/\n'); j=s.index('/*/suit*/\n')+len('/*/suit*/\n')
else: i=j=s.index('/*/bench*/\n')+len('/*/bench*/\n')
s=s[:i]+x+s[j:]
def clean(t): return re.sub(r"\.px=(g\.getImageData\(0,0,(?:im|c)\.width,(?:im|c)\.height\)\.data)",r".px=pxClean(\1)",t)
s=clean(s); assert s.count('.px=pxClean(')==4,s.count('.px=pxClean(')
for f in ('heroes/heroes.js','heroes/heroes.built.js','kicks/kickview.js','life/life.js','soul/soul.js'):
    t=open(R+f,encoding='utf8').read(); n=clean(t)
    if n!=t: open(R+f,'w',encoding='utf8').write(n)
for a,b in (("i+=4,j++) m[j]=d[i];","i+=4,j++) m[j]=pxMask(d[i]);"),
  ("    cx.drawImage(IMG,atlasX,atlasY,m.w,m.h,-m.ax*f,-m.ay*f,m.w*f,m.h*f);\n    if (pose.ballAt","    cx.drawImage(IMG,atlasX,atlasY,m.w,m.h,-m.ax*f,-m.ay*f,m.w*f,m.h*f); suitLay(p.who,srcK,a.fs<0,m,f);\n    if (pose.ballAt")):
    if b not in s: assert s.count(a)==1,(s.count(a),a); s=s.replace(a,b)
open(I,'w',encoding='utf8').write(s); print('suit in')
