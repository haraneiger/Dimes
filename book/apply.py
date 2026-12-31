# puts book.js and book.css into ../index.html, after the top strip (strip/). Safe to run again
import os
D=os.path.dirname(os.path.abspath(__file__))+'/'; I=D+'../index.html'; s=open(I,encoding='utf8').read()
for n,f,after in (('book','book.js','/*/strip*/\n'),('bookcss','book.css','/*/stripcss*/\n')):
    a,b='/*%s*/\n'%n,'/*/%s*/\n'%n; x=a+open(D+f,encoding='utf8').read()+b
    if a in s: i=s.index(a); j=s.index(b)+len(b)
    else: assert s.count(after)==1; i=j=s.index(after)+len(after)
    s=s[:i]+x+s[j:]
a="ck.innerHTML='<b>'+$('bugDD').textContent+'</b> '+$('bugQ').textContent+' '+$('bugClk').textContent+' <span class=\"'+(+pcl<=5?'hot':'')+'\">'+pcl+'</span>';"   # the header clock is drawn by book.js
if a in s: assert s.count(a)==1; s=s.replace(a,'bkClock();')
assert "bkClock(); } }" in s
x,y='try{ if (!rpLive()) return; if (P.phase','try{ if (!rpLive()&&(DEMO||TUT||WD)) return; if (P.phase'   # rpQuick: quick games keep the last play too, for the replay behind the playbook
if x in s: assert s.count(x)==1; s=s.replace(x,y)
open(I,'w',encoding='utf8').write(s); print('book in')
