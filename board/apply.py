# puts board.js, board.css and the three fonts into ../index.html; run again after editing them. Order does not matter, except the first time (after soul/apply.py).
import base64,os
D=os.path.dirname(os.path.abspath(__file__))+'/'; I=D+'../index.html'; s=open(I,encoding='utf8').read()
f=''.join("  @font-face{font-family:'Blade';font-style:italic;font-weight:%d;font-display:block;size-adjust:76%%;src:url(data:font/woff2;base64,%s) format('woff2')}\n"%(w,base64.b64encode(open(D+'rb%d.woff2'%(w-200),'rb').read()).decode()) for w in (700,800,900))   # Rubik, the game's own lettering, scaled to sit where a narrower face used to
js='/*board*/\n'+open(D+'board.js',encoding='utf8').read()+'/*/board*/\n'; css='/*boardcss*/\n'+f+open(D+'board.css',encoding='utf8').read()+'/*/boardcss*/\n'
for a,b,x,after in (('/*board*/\n','/*/board*/\n',js,'/*/soul*/\n'),('/*boardcss*/\n','/*/boardcss*/\n',css,'/*/soulcss*/\n')):
    if a in s: i=s.index(a); j=s.index(b)+len(b); s=s[:i]+x+s[j:]
    else: assert s.count(after)==1; i=s.index(after)+len(after); s=s[:i]+x+s[i:]
open(I,'w',encoding='utf8').write(s); print('board',len(js),len(css))
