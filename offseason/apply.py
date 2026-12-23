# Adds the offseason and Free Agency Night (--preview adds a test shortcut on the home screen; ?fa opens the show on its own). Needs the Club tab and the theme music in place.
# usage: python3 offseason/apply.py <index.html> <output.html> [--preview]
import os,sys
src,dst=sys.argv[1:3]; d=os.path.join(os.path.dirname(os.path.abspath(__file__)),'')
s=open(src).read(); assert 'FREE AGENCY NIGHT (preview)' not in s,'already applied'
def rep(x,y):
    global s
    assert s.count(x)==1,(s.count(x),x[:80]); s=s.replace(x,y)
rep("t==='club'?clubTab():","t==='club'?clubTab():t==='off'?offTab():")
rep('data-a="nextseason" data-l="AGAIN!" style="min-height:44px;padding:0 20px;font-family:Bungee,sans-serif;font-size:15px">New season</button>','data-a="nextseason" style="min-height:44px;padding:0 20px;font-family:Bungee,sans-serif;font-size:15px">Start the offseason</button>')
c='  /* ---- loading: the broadcast'; assert s.count(c)==1; s=s.replace(c,open(d+'fa.css').read()+c)
e='</script>\n<button id="krBtn"'; assert s.count(e)==1
s=s.replace(e,('window.OF_PREVIEW=true;\n' if '--preview' in sys.argv else '')+open(d+'off.js').read()+'\n'+open(d+'fa.js').read()+'\n'+e); open(dst,'w').write(s); print('ok',len(s))
