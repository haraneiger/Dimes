import sys,re
f=sys.argv[1]; s=open(f,encoding='utf-8').read(); d='/home/claude/dimes/tutorial/'
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:100]); s=s.replace(a,b)
r("\nconst SHARE_AAC=","\n"+open(d+'tut.js',encoding='utf-8').read()+"\nconst SHARE_AAC=")
i=s.index("  .tutGlow{position:relative;"); j=s.index("</style>",i); s=s[:j]+open(d+'style.css').read()+s[j:]
a=s.index("    <h1>Dime</h1>\n"); b=s.index('<button id="helpGo">',a); s=s[:a]+open(d+'help.html').read().lstrip('\n')+s[b:]
r("Pull back to throw · let go fast for a bullet, hold still to loft it","Pull back to throw · let go when the ring is on your man")
r("Drag to steer · swipe to juke as he commits","Left thumb runs · flick right to juke")
r("A playable handheld football prototype","A playable handheld football game")
r("&&!P.kick.dv);","&&!P.kick.dv);",1)
a=s.index("const dvLive=()=>"); b=s.index("\n",a); L=s[a:b]; q="!(typeof TUT!=='undefined'&&TUT)&&"; assert L.count(q)==1; s=s[:a]+L.replace(q,"(!(typeof TUT!=='undefined'&&TUT)||tutDive())&&")+s[b:]
r("  if (WD || (P.phase!=='live' && P.phase!=='run')) return;\n  if (G.stats.att>=3","  if (WD || (typeof TUT!=='undefined'&&TUT) || (P.phase!=='live' && P.phase!=='run')) return;\n  if (G.stats.att>=3")
r("he presses the hole until you do","he follows his blocks until you do")
open(f,'w',encoding='utf-8').write(s); print('tutorial ok')
