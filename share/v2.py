# Share makes the whole game's summary, not one play. Run once on a file that has share/apply.py in it.
import sys,os,base64,re
D=os.path.dirname(os.path.abspath(__file__)); p=sys.argv[1]; s=open(p,encoding='utf8').read(); assert 'ECARD.sum' not in s,'already in'
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:90],s.count(a)); s=s.replace(a,b)
i=s.index("// ---- what goes in it: straight into the action"); j=s.index("{ const _l=ETK.low; ETK.low=",i); s=s[:i]+open(os.path.join(D,'sum.js'),encoding='utf8').read()+s[j:]
i=s.index("  let A=null,O=null; edIn(T);"); j=s.index("\n",i); s=s[:i]+"  let A=null; edIn(T); try{ A=shBuild(T); }catch(e){ console.error(e); } finally{ edOut(); }"+s[j:]
i=s.index("  const t=e=>Math.round(e.dur)+' sec', nm="); j=s.index("\n",i); s=s[:i]+"  go(A,T.us.ab+' '+T.fin[0]+'-'+T.fin[1]+' '+T.them.ab); }"+s[j:]
r("(A?'Needs a newer iPhone update':'Nothing to share yet')","(A?'Needs a newer iPhone update':'That didn\\'t work')"); r("'None of your big plays from this game were filmed. Play a few and they\\'ll be here.'","'The summary couldn\\'t be put together for this game.'")
r("'<h3>Making your video</h3>","'<h3>Making your game summary</h3>"); r("<p>Tall video, music included.</p>","<p>Your whole game in '+Math.round(ed.dur)+' seconds, with music.</p>")
r("ECARD.open=function(g,b,s,k){ const u=b-s.b0,","ECARD.open=function(g,b,s,k){ const u=s.now?9:b-s.b0,")
r("if (s.card!=='end') tpBar(g,ed,b);","if (s.card!=='end'&&s.card!=='sum'&&!s.now) tpBar(g,ed,b);")
r("if (ed.share) return eIn(g,0,0,()=>eTxt(","if (ed.share) return eIn(g,0,0,()=>{ eTxt(g,'DIME',84,64,38,{c:'#ffd84a',dc:'#7a1420'}); eTxt(")
r("{al:'left',ff:'Rubik',a:0.85})); return _b","{al:'left',ff:'Rubik',a:0.85}); }); return _b")
i=s.index("const SHARE_AAC='"); j=s.index("\n",i); s=s[:i]+"const SHARE_AAC='"+base64.b64encode(open(os.path.join(D,'theme.aac'),'rb').read()).decode()+"';"+s[j:]
open(p,'w',encoding='utf8').write(s); print('v2',round(len(s)/1e6,2),'MB')
