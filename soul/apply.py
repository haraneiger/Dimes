# puts soul.js, soul.css and the pose sheet into ../index.html; run again after editing any of them (and after life/apply.py)
import hashlib,os,re,shutil,glob
D=os.path.dirname(os.path.abspath(__file__))+'/'; I=D+'../index.html'; s=open(I,encoding='utf8').read()
name='assets/soul-%s.png'%hashlib.sha256(open(D+'soul.png','rb').read()).hexdigest()[:8]
for f in glob.glob(D+'../assets/soul-*.png'): os.remove(f)
shutil.copy(D+'soul.png',D+'../'+name)
crew='assets/tvcrew-%s.png'%hashlib.sha256(open(D+'crew.png','rb').read()).hexdigest()[:8]
for f in glob.glob(D+'../assets/tvcrew-*.png'): os.remove(f)
shutil.copy(D+'crew.png',D+'../'+crew)
js='/*soul*/\n'+(open(D+'soul.js',encoding='utf8').read()+open(D+'tv.js',encoding='utf8').read()).replace('/*TVCREW*/',crew).replace('/*SOSRC*/',name).replace('/*SOMETA*/',open(D+'soul.json').read())+'/*/soul*/\n'
css='/*soulcss*/\n'+open(D+'soul.css',encoding='utf8').read()+'/*/soulcss*/\n'
for a,b,x,after in (('/*soul*/\n','/*/soul*/\n',js,'/*/life*/\n'),('/*soulcss*/\n','/*/soulcss*/\n',css,'/*/lifecss*/\n')):
    if a in s: i=s.index(a); j=s.index(b)+len(b); s=s[:i]+x+s[j:]
    else: assert s.count(after)==1; i=s.index(after)+len(after); s=s[:i]+x+s[i:]
# hrSprite learns that some poses live on a third sheet
if 'm.z?SO:' not in s:
    for a,b in (('m.b&&!LF.ok) return null','m.b&&!(m.z?SO:LF).ok) return null'),('Z=m.b?LF:HR;','Z=m.z?SO:m.b?LF:HR;')): assert s.count(a)==1,a; s=s.replace(a,b)
if 'm.a&&S[' not in s: a='if (X>=0&&Y>=0&&X<128&&Y<128) put('; assert s.count(a)==1; s=s.replace(a,'if (X>=0&&Y>=0&&X<128&&Y<128&&!(m.a&&S[off+((Y0+Y)*W+X0+X)*4+1]===7)) put(')   # hands in front of the helmet
if 'm.nf&&' not in s:   # a dab hides the face, and hair stays behind the arm
    for x,y in (('const m=HERO_META[cell], L=p.look; if (!HR.ok','const m=HERO_META[cell], L=m&&m.nf&&p.look?{...p.look,beard:0,eyeBlack:0,band:0}:p.look; if (!HR.ok'),('m.v&&d[(Y*128+X)*4+3]&&what[Y*128+X]!==50) continue; hair(','m.v&&d[(Y*128+X)*4+3]&&what[Y*128+X]!==50||m.a&&S[off+((Y0+Y)*W+X0+X)*4+1]===7) continue; hair(')): assert s.count(x)==1,x; s=s.replace(x,y)
a="&&$('drvBox')?.style.display!=='flex') clScene('td'); },Math.max(1500,tdWait())); }"   # the stadium cutaway used to land on top of the celebration
if a in s: i=s.index(a); j=s.rindex('      const P0=P; setTimeout(',0,i); s=s[:j]+'    }'+s[i+len(a):]
if 'LF_SRC,SO_SRC,' not in s: a='LF_SRC,SHARE_AAC'; assert s.count(a)==1; s=s.replace(a,'LF_SRC,SO_SRC,SHARE_AAC')
s=s.replace('LF_SRC,SO_SRC,SHARE_AAC','LF_SRC,SO_SRC,TV.crew.src,SHARE_AAC')   # saved for offline play
open(I,'w',encoding='utf8').write(s); print(name)
