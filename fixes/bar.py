# python3 fixes/bar.py page.html : bottom bar before the snap, nothing behind the scoreboard (run once, after prime/home.py)
import sys,os
here=os.path.dirname(os.path.abspath(__file__)); p=sys.argv[1]; s=open(p).read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:120]); s=s.replace(a,b)
rep("""'<div class="n">'+SPECIAL[G.special].name+' <span style="opacity:.6;font-weight:600">▴</span></div>'""","""'<div class="n"><span>'+SPECIAL[G.special].name+' ▴</span></div>'""")
rep("""'<div class="n"><span style="opacity:.6;font-weight:600">'+formOf(G).name+'</span> '+PLAYS[G.sel].name+' <span style="opacity:.6;font-weight:600">▴</span></div>'""","""'<div class="n"><span class="fm">'+formOf(G).name+'</span><span>'+PLAYS[G.sel].name+' ▴</span></div>'""")
rep("mk('preB'+(G.flip?' on':''),'&#8644;',","mk('preB'+(G.flip?' on':''),'<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M4 8h14M14 3.5 18.5 8 14 12.5M20 16H6M10 11.5 5.5 16 10 20.5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>',")
a="  body.demo #dvBtn,body.hlOn #dvBtn"; i=s.index(a); j=s.index("\n",s.index("  .preB{flex:none;",i))+1
s=s[:j]+open(os.path.join(here,'bar.css')).read()+s[j:]
a='<body>\n<div id="wrap">'; assert s.count(a)==1; s=s.replace(a,'<body>\n'+open(os.path.join(here,'screen.js')).read()+'<div id="wrap">')
open(p,'w').write(s); print('ok',len(s))
