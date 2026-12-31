# puts strip.js and strip.css into ../index.html, right after the scoreboard (board/), whose font it uses. Safe to run again
import os
D=os.path.dirname(os.path.abspath(__file__))+'/'; I=D+'../index.html'; s=open(I,encoding='utf8').read()
for n,f,after in (('strip','strip.js','/*/board*/\n'),('stripcss','strip.css','/*/boardcss*/\n')):
    a,b='/*%s*/\n'%n,'/*/%s*/\n'%n; x=a+open(D+f,encoding='utf8').read()+b
    if a in s: i=s.index(a); j=s.index(b)+len(b)
    else: assert s.count(after)==1; i=j=s.index(after)+len(after)
    s=s[:i]+x+s[j:]
a=" cx.strokeText(head,16,74); cx.fillText(head,16,74);"   # the kick's title is on the plate
if a in s: assert s.count(a)==1; s=s.replace(a,'')
open(I,'w',encoding='utf8').write(s); print('strip in')
