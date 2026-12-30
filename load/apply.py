# Puts load/start.css and load/start.js into index.html (replacing earlier copies). Run stats/apply.py after it: the stats wrap these.
import os,re
d=os.path.dirname(os.path.abspath(__file__)); f=d+'/../index.html'; s=open(f,encoding='utf-8').read(); rd=lambda n:open(d+'/'+n,encoding='utf-8').read()
for A,Z,b,before in (('<style id="dimeStartCss">\n','</style><!--/dimeStartCss-->',rd('start.css'),'</head>'),('<script id="dimeStart">\n','</script><!--/dimeStart-->',rd('start.js'),"<script>(function(){ var B='")):
    i=s.find(A)
    if i>=0: j=s.index(Z,i)+len(Z); s=s[:i]+s[j:].lstrip('\n')
    assert s.count(before)==1,(before,s.count(before))
    if before.startswith('<script'):
        k=s.find('<script id="dimeStats">'); before='<script id="dimeStats">' if k>=0 else before
    s=s.replace(before,A+b+Z+'\n'+before,1)
i=s.index('<div id="rotate"'); j=s.index('</div></div>',i)+12
s=s[:i]+'''<div id="rotate" class="ovl"><div class="box">
    <div class="ph"></div><h2>Turn your phone sideways</h2>
    <p>Dime plays in landscape, with both thumbs.</p>
    <p class="lk">Not turning? Switch off rotation lock in your phone's quick settings.</p>
    <button id="rotGo">Play upright anyway</button>
  </div></div>'''+s[j:]
open(f,'w',encoding='utf-8').write(s); print('ok')
