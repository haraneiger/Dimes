# puts tackle.js into ../index.html as the last block of the game script (after brain). Safe to run again.
import os
D=os.path.dirname(os.path.abspath(__file__))+'/'; I=D+'../index.html'; s=open(I,encoding='utf8').read()
s=s.replace('const rateBreak=(c,d)=>','let rateBreak=(c,d)=>'); assert 'let rateBreak=(c,d)=>' in s
x0,x1="P.carrier&&!P.dv&&!(P.jk","P.carrier&&!P.dv&&!P.gp&&!(P.jk"   # no DIVE button while he's wrapped up
if x1 not in s: assert s.count(x0)==1; s=s.replace(x0,x1)
a,b='/*tackle*/\n','/*/tackle*/\n'; x=a+open(D+'tackle.js',encoding='utf8').read()+b
if a in s: i=s.index(a); j=s.index(b)+len(b)
else: q='/*/brain*/\n'; assert s.count(q)==1; i=j=s.index(q)+len(q)
open(I,'w',encoding='utf8').write(s[:i]+x+s[j:]); print('tackle in')
