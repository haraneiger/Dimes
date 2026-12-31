# puts the close-up repairs into ../index.html, right after soul (they change its data); run again after soul/apply.py or after fix.py.
# the lines this needs in hrSprite, jrFront and the touchdown scene are edited in place in index.html and, for soul and jersey, in their own files too.
import os,json
D=os.path.dirname(os.path.abspath(__file__))+'/'; I=D+'../index.html'; s=open(I,encoding='utf8').read(); F=json.load(open(D+'fix.json'))
for c,k in (('LF_SRC','LF'),('SO_SRC','SO')):
    i=s.index("const %s='"%c)+len("const %s='"%c); j=s.index("'",i); s=s[:i]+F['src'][k][1]+s[j:]
a,b='/*closeups*/\n','/*/closeups*/\n'; js=a+open(D+'closeups.js',encoding='utf8').read().replace('/*FIX*/',json.dumps(F['meta'],separators=(',',':')))+b
if a in s: i=s.index(a); j=s.index(b)+len(b); s=s[:i]+js+s[j:]
else: m='/*/soul*/\n'; assert s.count(m)==1; i=s.index(m)+len(m); s=s[:i]+js+s[i:]
open(I,'w',encoding='utf8').write(s); print('closeups',len(js))
