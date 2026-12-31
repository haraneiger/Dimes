# defenders react after a play. Puts stops.js into ../index.html after suit/. Needs soul/, life/ and heroes/. Safe to run again
import os
D=os.path.dirname(os.path.abspath(__file__))+'/'; I=D+'../index.html'; s=open(I,encoding='utf8').read()
x='/*stops*/\n'+open(D+'stops.js',encoding='utf8').read()+'/*/stops*/\n'
if '/*stops*/\n' in s: i=s.index('/*stops*/\n'); j=s.index('/*/stops*/\n')+len('/*/stops*/\n')
else: i=j=s.index('/*/suit*/\n')+len('/*/suit*/\n')
s=s[:i]+x+s[j:]
a='callable() && performance.now()-deadReal>1500'; b=a+' && !dsHold()'
if b not in s: assert s.count(a)==1; s=s.replace(a,b)
open(I,'w',encoding='utf8').write(s); print('stops in')
