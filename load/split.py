# Moves big art and sound out of index.html into assets/ (named by content), so the page itself is small and the rest arrives when it's needed.
# Ran once on 2026-12-30. The three sprite sheets were made by load/atlas.py. Needs /tmp/sh/{base,d1,d2}_100.webp.
import re,base64,hashlib
f='index.html'; s=open(f,encoding='utf-8').read(); n0=len(s)
def put(name,b,ext):
    p='assets/%s-%s.%s'%(name,hashlib.sha1(b).hexdigest()[:8],ext); open(p,'wb').write(b); return p
def ext(b): return 'webp' if b[8:12]==b'WEBP' else 'png' if b[:4]==b'\x89PNG' else 'aac' if b[0]==0xff and b[1]&0xf6==0xf0 else 'm4a' if b[4:8]==b'ftyp' else 'ogg' if b[:4]==b'OggS' else 'wav' if b[:4]==b'RIFF' else 'mp3'
def one(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:90]); s=s.replace(a,b)
def const(var,name):
    global s
    m=re.search(r"const "+var+r"='(?:data:[a-z/0-9.+-]+;base64,)?([A-Za-z0-9+/=]+)'",s); b=base64.b64decode(m[1]); p=put(name,b,ext(b)); s=s[:m.start()]+"const "+var+"='"+p+"'"+s[m.end():]; return p
def table(start,end,pre,lim=300):   # every long string value inside an object literal
    global s
    i=s.index(start); j=s.index(end,i); part=s[i:j]
    def r(m):
        b=base64.b64decode(m[3]); return m[1]+put(pre+m[1].strip('"\': ').split('"')[0],b,ext(b))+m[4]
    part=re.sub(r"""((?:"?\w+"?): ?(?:\[[\d.]+, ?)?["'])(data:[a-z/]+;base64,)?([A-Za-z0-9+/=]{%d,})(["'])"""%lim,r,part); s=s[:i]+part+s[j:]
A=[put(n,open('/tmp/sh/%s_100.webp'%x,'rb').read(),'webp') for n,x in (('players','base'),('players-b','d1'),('players-c','d2'))]
m=re.search(r"const ATLAS_SRC='data:image/webp;base64,[A-Za-z0-9+/=]+'",s); s=s[:m.start()]+"const ATLAS_SRC="+str(A)+s[m.end():]
const('STANDS_SRC','stands'); const('HERO_SRC','heroes'); const('SHARE_AAC','share')
table('const LOGOS={','};','logo-'); table('const TRK={','};\n','music-'); table('const CR={src:{','}','crowd-'); table("const PW_ART={","};",'sky-')
# the player sheets: one full sheet, plus only the pixels that differ for the other two skin tones
one("ART.atlas.src=ATLAS_SRC;","""// one full sheet plus, for the other two skin tones, only the pixels that differ (load/atlas.py). Keeps trying if the connection drops.
ART.got=0; { const im=[], load=(k,n)=>{ const i=new Image(); i.onload=()=>{ im[k]=i; ART.got++; if (im[0]&&im[1]&&im[2]) build(); }; i.onerror=()=>setTimeout(()=>load(k,n+1),Math.min(8000,700*n)); i.src=ATLAS_SRC[k]+(n>1?'?r='+n:''); };
  const build=()=>{ const W=im[0].naturalWidth, H=im[0].naturalHeight, mk=i=>{ const c=document.createElement('canvas'); c.width=W; c.height=H; c.getContext('2d').drawImage(i,0,0); return c; }, pg=[mk(im[0])], S=605;
    for (const t of [1,2]){ const c=mk(im[0]), g=c.getContext('2d'), q=document.createElement('canvas'); q.width=W; q.height=S; const h=q.getContext('2d',{willReadFrequently:true});
      for (let y=0;y<H;y+=S){ h.clearRect(0,0,W,S); h.drawImage(im[t],0,-y); const a=h.getImageData(0,0,W,S), b=g.getImageData(0,y,W,S), A=new Uint32Array(a.data.buffer), B=new Uint32Array(b.data.buffer); let n=0; for (let i=0;i<A.length;i++) if (A[i]){ B[i]=A[i]; n=1; } if (n) g.putImageData(b,0,y); }
      pg.push(c); }
    ART.pg=pg; ART.atlas.onload(); };
  ATLAS_SRC.forEach((u,k)=>load(k,1)); }""")
one("try{ ART.pg=pagesOf(ART.atlas); }catch(e){ ART.pg=null; }","if (!ART.pg) try{ ART.pg=pagesOf(ART.atlas); }catch(e){ ART.pg=null; }")
# sound: fetched when wanted, after the players are in
one("const mxDec=async b64=>{ const b=atob(b64), u=new Uint8Array(b.length); for (let i=0;i<u.length;i++) u[i]=b.charCodeAt(i); return","const netBytes=async u=>{ for (let n=1;;n++) try{ const r=await fetch(u); if (!r.ok) throw Error(r.status); return new Uint8Array(await r.arrayBuffer()); }catch(e){ if (n>5) throw e; await new Promise(k=>setTimeout(k,1000*n)); } };\nconst mxDec=async src=>{ const u=await netBytes(src); return")
one("musStart=async function(){ if (!MUS.on||!SND.on||MUS.load) return;","musStart=async function(){ if (!ART.ready||!MUS.on||!SND.on||MUS.load||performance.now()<(MUS.wait||0)) return;")
one("catch(e){ console.error(e); MUS.on=false; } MUS.load=null; };","catch(e){ console.error(e); MUS.wait=performance.now()+20000; } MUS.load=null; };")
one("for (const n in CR.src){ const bin=atob(CR.src[n]), u=new Uint8Array(bin.length); for (let i=0;i<bin.length;i++) u[i]=bin.charCodeAt(i); AC.decodeAudioData(","for (const n in CR.src) (async()=>{ while (!ART.ready) await new Promise(k=>setTimeout(k,300)); let u; try{ u=await netBytes(CR.src[n]); }catch(e){ return; } AC.decodeAudioData(")
one("s.start(0,0.5+Math.random()*6); },()=>{}); } }; }","s.start(0,0.5+Math.random()*6); },()=>{}); })(); }; }")
one("function shAudio(){ if (SHA) return SHA; const b=atob(SHARE_AAC), u=new Uint8Array(b.length); for (let i=0;i<u.length;i++) u[i]=b.charCodeAt(i); const f=[];","async function shAudio(){ if (SHA) return SHA; const u=await netBytes(SHARE_AAC), f=[];")
one("const A=shAudio(), want","const A=await shAudio(), want")
one("</title>\n","</title>\n"+''.join('<link rel="preload" as="image" href="%s">\n'%a for a in A))
open(f,'w',encoding='utf-8').write(s); print(n0,'->',len(s))
print('left over',[(len(x),s.find(x)) for x in re.findall(r'[A-Za-z0-9+/=]{12000,}',s)])
