# puts breaks.js into ../index.html, right after crowd (it wraps functions from soul, stops, tackle and crowd); run again after editing it.
import os
D=os.path.dirname(os.path.abspath(__file__))+'/'; I=D+'../index.html'; s=open(I,encoding='utf8').read()
a,b='/*breaks*/\n','/*/breaks*/\n'; js=a+open(D+'breaks.js',encoding='utf8').read()+b
if a in s: i=s.index(a); j=s.index(b)+len(b); s=s[:i]+js+s[j:]
else: m='/*/crowd*/\n'; assert s.count(m)==1; i=s.index(m)+len(m); s=s[:i]+js+s[i:]
open(I,'w',encoding='utf8').write(s); print('breaks',len(js))
