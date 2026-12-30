# puts the club emblems and trim into ../index.html. Run stripes.py first if either player sheet changed, then this
import hashlib,os,re,shutil,subprocess,sys
D=os.path.dirname(os.path.abspath(__file__))+'/'; R=D+'../'; s=open(R+'index.html').read()
for f in ('heroes','life'):
    n='assets/%s-%s.png'%(f,hashlib.sha256(open(D+f+'.png','rb').read()).hexdigest()[:8]); shutil.copy(D+f+'.png',R+n); s,k=re.subn(r"(const %s=')assets/%s-\w+\.png'"%({'heroes':'HERO_SRC','life':'LF_SRC'}[f],f),lambda m:m.group(1)+n+"'",s); assert k==1; print(n)
js='/*jersey*/\n'+open(D+'jersey.js').read().replace('/*EMB*/',subprocess.check_output([sys.executable,D+'emblems.py'],text=True).strip())+'/*/jersey*/\n'
if '/*jersey*/\n' in s: i=s.index('/*jersey*/\n'); j=s.index('/*/jersey*/\n')+len('/*/jersey*/\n'); s=s[:i]+js+s[j:]
else:
    def r(a,b):
        global s
        assert s.count(a)==1,(s.count(a),a[:70]); s=s.replace(a,b)
    r('function hrSprite(p,kit,cell,helm,flip,nc){',js+'function hrSprite(p,kit,cell,helm,flip,nc){')
    r("L.eyeBlack,helm?1:0,flip?1:0].join(); let cv=HR.c.get(key)","L.eyeBlack,helm?1:0,flip?1:0,jrClub(p,kit)].join(); let cv=HR.c.get(key)")
    r("K=kitOf({jersey:kit.jersey,helmet:kit.helmet,c1:kit.jersey,c2:kit.helmet}), sk=hexRGB(HR_SKIN","K=kitOf({jersey:kit.jersey,helmet:kit.helmet,c1:kit.jersey,c2:kit.helmet}), JR=jrLook(p,kit), tc=hexRGB(JR.trim), sk=hexRGB(HR_SKIN")
    r("put(i,o[0],o[1],o[2]); } else put(i,S[s],S[s+1],S[s+2]); }\n","put(i,o[0],o[1],o[2]); } else if (c===250){ const k=Math.min(1,S[s]/245); put(i,tc[0]*k,tc[1]*k,tc[2]*k); } else put(i,S[s],S[s+1],S[s+2]); }\n  const drop=jrFront(d,what,m,p,JR,flip,cell,put);\n")
    r("ink=clLum(kit.jersey)>150?'#1a1f33':'#ffffff', q=hexRGB(ink);","q=hexRGB(JR.ink);")
    r("y=m.hy+20+Math.floor(b/5), i=y*128+x; if (what[i]===100)","y=m.hy+20+drop+Math.floor(b/5), i=y*128+x; if (what[i]===100)")
    r("kit.jersey+kit.helmet+cell+(helm?'h':'')","kit.jersey+kit.helmet+jrClub(w,kit)+cell+(helm?'h':'')")
open(R+'index.html','w').write(s)
