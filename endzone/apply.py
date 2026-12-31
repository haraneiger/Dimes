# puts endzone.js into ../index.html, after the kicking view. Safe to run again after an edit
import os
D=os.path.dirname(os.path.abspath(__file__))+'/'; I=D+'../index.html'; s=open(I,encoding='utf8').read()
js='/*endzone*/\n'+open(D+'endzone.js',encoding='utf8').read()+'/*/endzone*/\n'
if '/*endzone*/\n' in s: i=s.index('/*endzone*/\n'); j=s.index('/*/endzone*/\n')+len('/*/endzone*/\n')
else: i=j=s.index('/*/kickview*/\n')+len('/*/kickview*/\n')
s=s[:i]+js+s[j:]
s=s.replace("return 16+EZ_IN; }","return 44+EZ_IN; }")   # a little more room behind the end line
a="g.lineWidth=10; g.strokeStyle='#ffffff'; g.fillStyle=col; g.letterSpacing='14px';\n    g.strokeText(name,w/2,h/2+8);"
if a in s: s=s.replace(a,"g.lineWidth=10; g.strokeStyle='#ffffff'; g.fillStyle=col; g.letterSpacing='14px'; { const mw=g.measureText(name).width; if (mw>w-26) g.font='400 '+Math.floor(150*(w-26)/mw)+'px Bungee,sans-serif'; }   // the whole name fits, first letter to last\n    g.strokeText(name,w/2,h/2+8);")
a="cx.fillRect(sx,sy,1.5,1.5); }   // a few stars over the rim"
if a in s and 'the same sky as the rest' not in s: s=s.replace(a,a+"\n  if (gxOn()) gxSkyTo(0,0,W,Math.max(20,wallTop.Y+4),0.42);   // the same sky as the rest of the game")
open(I,'w',encoding='utf8').write(s); print('in')
