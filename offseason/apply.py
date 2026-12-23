# Adds Free Agency Night (preview only: opens with ?fa, or with --preview it opens by itself). Needs the Club tab and the theme music in place.
# usage: python3 offseason/apply.py <index.html> <output.html> [--preview]
import os,sys
src,dst=sys.argv[1:3]; d=os.path.join(os.path.dirname(os.path.abspath(__file__)),'')
s=open(src).read(); assert 'FREE AGENCY NIGHT (preview)' not in s,'already applied'
c='  /* ---- loading: the broadcast'; assert s.count(c)==1; s=s.replace(c,open(d+'fa.css').read()+c)
e='</script>\n<button id="krBtn"'; assert s.count(e)==1
s=s.replace(e,('window.FA_PREVIEW=true;\n' if '--preview' in sys.argv else '')+open(d+'fa.js').read()+'\n'+e); open(dst,'w').write(s); print('ok',len(s))
