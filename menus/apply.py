# puts menus.js and menus.css into ../index.html: the script just before the stats, the styles at the end of the head. Safe to run again
import os
D=os.path.dirname(os.path.abspath(__file__))+'/'; I=D+'../index.html'; s=open(I,encoding='utf8').read()
for tag,f,name,before in (('script','menus.js','dimeMenus','<script id="dimeStats">'),('style','menus.css','dimeMenusCss','</head>')):
    a='<%s id="%s">\n'%(tag,name); b='</%s><!--/%s-->\n'%(tag,name); x=a+open(D+f,encoding='utf8').read()+b
    if a in s: i=s.index(a); j=s.index(b)+len(b)
    else: assert s.count(before)==1; i=j=s.index(before)
    s=s[:i]+x+s[j:]
open(I,'w',encoding='utf8').write(s); print('menus in')
