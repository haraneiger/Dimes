# Puts stats.js in index.html as its own script tag, replacing any earlier copy. python3 stats/apply.py
import re,os
d=os.path.dirname(os.path.abspath(__file__)); f=d+'/../index.html'; s=open(f,encoding='utf-8').read(); js=open(d+'/stats.js',encoding='utf-8').read()
A,Z='<script id="dimeStats">','</script><!--/dimeStats-->'
i=s.find(A)
if i>=0: j=s.index(Z,i)+len(Z); s=s[:i]+s[j:].lstrip('\n')
m="<script>(function(){ var B='"; assert s.count(m)==1
v=re.search(r"var B='(\d+)'",s).group(1)
s=s.replace(m,A+"window.DIME_B='"+v+"';\n"+js+Z+'\n'+m); open(f,'w',encoding='utf-8').write(s); print('ok',v)
