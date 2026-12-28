import json,sys
f=sys.argv[1]; s=open(f).read(); p=json.load(open('/home/claude/beat/pack.json'))
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:80]); s=s.replace(a,b)
import re
m=re.search(r"const THEME_SRC='[^']+';",s); s=s[:m.start()]+"const TRK="+json.dumps(p['trk'])+", STG="+json.dumps(p['stg'])+";"+s[m.end():]
m=re.search(r"SHARE_AAC='[^']+'",s); s=s[:m.start()]+"SHARE_AAC='"+p['share']+"'"+s[m.end():]
r("SHBAR=4*60/146","SHBAR=4*60/156"); r("bars=Math.min(28,Math.max(Math.ceil((b*EB+4)/SHBAR),5))","bars=Math.min(30,Math.max(Math.ceil((b*EB+4)/SHBAR),5))")
r("n.loopStart=0.4; n.loopEnd=0.4+32*4*60/146; g.gain.value=0; g.gain.setTargetAtTime(0.42","n.loopStart=0.4; n.loopEnd=0.4+TRK.tape[0]; g.gain.value=0; g.gain.setTargetAtTime(0.6")
i=s.index("async function tpTheme(){"); j=s.index("const b=atob(THEME_SRC.split(',')[1])",i); k=s.index("\n",j); s=s[:j]+"return EDL.theme=await mxDec(TRK.tape[1]); }"+s[k:]
r("W_.end==='pick6'){ SFX.cheer&&SFX.cheer(1); }","W_.end==='pick6'){ SFX.cheer&&SFX.cheer(1); sting('take'); }")
r("btns:[{t:'Buy',l:'YOURS!',f:()=>{ const c=clMine(); if (S.wallet.cash<it[2]||clOwn(c,cat,id)) return;","btns:[{t:'Buy',l:'YOURS!',f:()=>{ const c=clMine(); if (S.wallet.cash<it[2]||clOwn(c,cat,id)) return; sting('buy');")
r("(b*EB+4)","(b*EB+4)")
i=s.index("async function musStart(){"); j=s.index("\nfunction musMix(){",i); s=s[:i]+"async function musStart(){}   // replaced by the soundtrack section at the end"+s[j:]
r('<button id="helpGo">Play</button>','<p style="opacity:.55;font-size:11px">Some instrument sounds: FluidR3 GM by Frank Wen, CC BY 3.0, adapted.</p><button id="helpGo">Play</button>')
e=[m.start() for m in re.finditer("</script>",s)][1]; s=s[:e]+open('/home/claude/beat/mx.js').read()+s[e:]
assert 'THEME_SRC' not in s, s[s.index('THEME_SRC')-80:][:200]
open(f,'w').write(s); print('MB',round(len(s)/1e6,2))
