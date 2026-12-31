# puts crowd.js into ../index.html, last in the main script (it wraps functions from soul, stops, kicks and tackle); run again after editing it.
import os
D=os.path.dirname(os.path.abspath(__file__))+'/'; I=D+'../index.html'; s=open(I,encoding='utf8').read()
a,b='/*crowd*/\n','/*/crowd*/\n'; js=a+open(D+'crowd.js',encoding='utf8').read()+b
if a in s: i=s.index(a); j=s.index(b)+len(b); s=s[:i]+js+s[j:]
else: m='\n</script>\n<!--dimeStart-->'; m=m if s.count(m)==1 else '/*/tackle*/\n'; assert s.count(m)==1; i=s.index(m)+(0 if m[0]=='\n' else len(m)); s=s[:i]+('\n' if m[0]=='\n' else '')+js+s[i:]
open(I,'w',encoding='utf8').write(s); print('crowd',len(js))
