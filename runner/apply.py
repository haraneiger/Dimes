# their runners play like yours. Puts runner.js into ../index.html after defense/. Safe to run again
import os
D=os.path.dirname(os.path.abspath(__file__))+'/'; I=D+'../index.html'; s=open(I,encoding='utf8').read()
a,b='/*runner*/\n','/*/runner*/\n'; js=a+open(D+'runner.js',encoding='utf8').read()+b
if a in s: i=s.index(a); j=s.index(b)+len(b)
else: m='/*/defense*/\n'; assert s.count(m)==1; i=j=s.index(m)+len(m)
s=s[:i]+js+s[j:]
open(I,'w',encoding='utf8').write(s); print('runner in')
