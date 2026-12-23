# Adds the Club to any current version of the game. Each anchor must appear exactly once, or it stops and says which.
# usage: python3 club/apply.py <index.html without the Club> <output.html>
import os,sys
src,dst=sys.argv[1:3]; d=os.path.join(os.path.dirname(os.path.abspath(__file__)),'')
s=open(src).read()
assert 'THE CLUB: what Dime bucks buy' not in s,'already applied'
def rep(a,b,n=1):
    global s
    c=s.count(a); assert c==n,(c,a[:90]); s=s.replace(a,b)
rep("if (y<0) col=MATCH.us.c1; if (y>=100) col=MATCH.them.c1;","col=clTurf(y,col); if (y<0) col=clEZ(0).c; if (y>=100) col=clEZ(1).c;")
rep("proj(y+0.625,CFG.fieldW),proj(y,CFG.fieldW)],MATCH.us.c1);","proj(y+0.625,CFG.fieldW),proj(y,CFG.fieldW)],clEZ(0).c);")
rep("proj(y+0.625,CFG.fieldW),proj(y,CFG.fieldW)],MATCH.them.c1);","proj(y+0.625,CFG.fieldW),proj(y,CFG.fieldW)],clEZ(1).c); clMow(yMin,yMax);")
rep("drawGroundRot(endzoneDecal(THEM_N().toUpperCase(),MATCH.them.c1,true),101.6,108.4,47,6.3);","clPaintEZ(1);")
rep("drawGroundRot(endzoneDecal(US_N().toUpperCase(),MATCH.us.c1,false),-8.4,-1.6,47,6.3);","clPaintEZ(0);")
rep("drawGround(midLogo(),46.6,53.4,CFG.mid+3.4,CFG.mid-3.4,0.92);","clMid();")
rep("shirts=['#d23a31','#d23a31','#d23a31','#f0b429','#f0b429','#ffffff','#2e4373','#d23a31']","shirts=clHome()?clShirts(clHome().t):['#d23a31','#d23a31','#d23a31','#f0b429','#f0b429','#ffffff','#2e4373','#d23a31']")
rep("cx.fillText(MATCH.us.ab,x,y-12.6*s)","cx.fillText((clHome()?clHome().t:MATCH.us).ab,x,y-12.6*s)")
# the field-goal camera: same grass and end zone
rep("(Math.floor(y/5)%2===0)?'#5c9442':'#3f7d45'); }\n  quad(c,[[0,100],[53.3,100],[53.3,110],[0,110]],'#1d3f8c');","clTurf(y,(Math.floor(y/5)%2===0)?'#5c9442':'#3f7d45')); }\n  quad(c,[[0,100],[53.3,100],[53.3,110],[0,110]],clHome()?clEZ(1).c:'#1d3f8c');")
rep("[53.3,y+0.625],[0,y+0.625]],'#22489c');","[53.3,y+0.625],[0,y+0.625]],clHome()?clMix(clEZ(1).c,'#ffffff',0.05):'#22489c');")
rep("cx.strokeStyle='#0c1d45'; cx.strokeText(THEM_N().toUpperCase(),0,0); cx.fillStyle='#f2f4f8'; cx.fillText(THEM_N().toUpperCase(),0,0);","cx.strokeStyle=clHome()?clMix(clEZ(1).c,'#000000',0.45):'#0c1d45'; cx.strokeText(clEZ(1).n.toUpperCase(),0,0); cx.fillStyle='#f2f4f8'; cx.fillText(clEZ(1).n.toUpperCase(),0,0);")
rep("tot=W.cash+posV, pnl=tot-MK_BANK;","tot=W.cash+posV, pnl=tot-(W.base??MK_BANK);")
rep("t==='markets'?marketsTab():","t==='markets'?marketsTab():t==='club'?clubTab():")
i=s.index('  /* ---- loading: the broadcast'); s=s[:i]+open(d+'club.css').read()+s[i:]
a='</script>\n<button id="krBtn"'; assert s.count(a)==1; s=s.replace(a,open(d+'club.js').read()+'\n'+a)
open(dst,'w').write(s); print('ok',len(s))
