# puts rig.js and half.js into ../index.html, right after breaks (they wrap its functions); run again after editing either, and after breaks/apply.py.
import os
D=os.path.dirname(os.path.abspath(__file__))+'/'; I=D+'../index.html'; s=open(I,encoding='utf8').read()
a,b='/*half*/\n','/*/half*/\n'; js=a+open(D+'rig.js',encoding='utf8').read()+open(D+'half.js',encoding='utf8').read()+b
if a in s: i=s.index(a); j=s.index(b)+len(b); s=s[:i]+js+s[j:]
else: m='/*/breaks*/\n'; assert s.count(m)==1; i=s.index(m)+len(m); s=s[:i]+js+s[i:]
open(I,'w',encoding='utf8').write(s); print('half',len(js))
