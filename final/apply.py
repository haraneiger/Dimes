# puts final.js and final.css into ../index.html, just before the stats and after net. Run after net/apply.py; safe to run again
import os,json
D=os.path.dirname(os.path.abspath(__file__))+'/'; I=D+'../index.html'; s=open(I,encoding='utf8').read()
css=open(D+'final.css',encoding='utf8').read(); js=open(D+'final.js',encoding='utf8').read().replace('FN_CSS',json.dumps(css),1)
a='<script id="dimeFinal">\n'; b='</script><!--/dimeFinal-->\n'; x=a+js+b
if a in s: i=s.index(a); j=s.index(b)+len(b)
else: m='<script id="dimeStats">'; assert s.count(m)==1; i=j=s.index(m)
s=s[:i]+x+s[j:]; open(I,'w',encoding='utf8').write(s); print('final',len(x))
