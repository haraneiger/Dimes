# puts life.js, cam.js, life.css and the pose sheet into ../index.html; run again after editing any of them
import hashlib,os,re,shutil
D=os.path.dirname(os.path.abspath(__file__))+'/'; I=D+'../index.html'; s=open(I).read()
name='assets/life-%s.png'%hashlib.sha256(open(D+'life.png','rb').read()).hexdigest()[:8]; shutil.copy(D+'life.png',D+'../'+name)
js='/*life*/\n'+(open(D+'life.js').read()+open(D+'cam.js').read()).replace('/*SRC*/',name).replace('/*META*/',open(D+'life.json').read())+'/*/life*/\n'
css='/*lifecss*/\n'+open(D+'life.css').read()+'/*/lifecss*/\n'
for a,b,x in (('/*life*/\n','/*/life*/\n',js),('/*lifecss*/\n','/*/lifecss*/\n',css)):
    assert s.count(a)==1 and s.count(b)==1; i=s.index(a); j=s.index(b)+len(b); s=s[:i]+x+s[j:]
open(I,'w').write(s); print(name)
