# puts brain.js into ../index.html as the last thing in the game script. Safe to run again.
# table.json (what each play gains against each call) is made by table.py, which plays the real game thousands of times.
import os,json
D=os.path.dirname(os.path.abspath(__file__))+'/'; I=D+'../index.html'; s=open(I,encoding='utf8').read()
t=open(D+'table.json').read() if os.path.exists(D+'table.json') else '{}'
x='/*brain*/\n'+open(D+'brain.js',encoding='utf8').read().replace('/*TABLE*/{}/*END*/',t)+'/*/brain*/\n'
a,b='/*brain*/\n','/*/brain*/\n'
if a in s: i=s.index(a); j=s.index(b)+len(b)
else: q='/*/strip*/\n'; assert s.count(q)==1; i=j=s.index(q)+len(q)
open(I,'w',encoding='utf8').write(s[:i]+x+s[j:]); print('brain in')
