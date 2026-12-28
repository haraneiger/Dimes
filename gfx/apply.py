import sys
f=sys.argv[1]; s=open(f,encoding='utf-8').read()
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:100]); s=s.replace(a,b)
r("\nconst SHARE_AAC=","\n"+open('/home/claude/dimes/gfx/gfx.js',encoding='utf-8').read()+"\nconst SHARE_AAC=")
r("cx.fillStyle='#141b26'; cx.fillRect(0,0,W, QC?H:farEdge);","cx.fillStyle='#141b26'; cx.fillRect(0,0,W, QC?H:farEdge); gxSky(farEdge);")
r("clEZ(1).c); clMow(yMin,yMax);","clEZ(1).c); clMow(yMin,yMax); gxGround();")
r("  if (!pwWash(farEdge)){ const g=","  if (!(gxOn()&&!QC)&&!pwWash(farEdge)){ const g=")
r("  for (const f of P.fx){ const q=proj(f.y-1.5,f.x,3.2);","  gxAir(true);\n  for (const f of P.fx){ const q=proj(f.y-1.5,f.x,3.2);")
r("edMan(p,{sw:c.R.sw}); const B=at.ball;","edMan(p,{sw:c.R.sw}); gxAir(false); const B=at.ball;")
# shadows
r("  cx.save(); cx.fillStyle='#00000040'; cx.beginPath(); cx.ellipse(q.X,q.Y,0.7*s,0.22*s,0,0,7); cx.fill();","  cx.save(); gxShadow(q.X,q.Y,s,0.85);")
r("  cx.fillStyle='#00000055'; cx.beginPath(); cx.ellipse(q.X,q.Y,0.62*s,0.2*s,0,0,7); cx.fill();\n","  gxShadow(q.X,q.Y,s);\n")
r("{ cx.fillStyle='#00000055'; cx.beginPath(); cx.ellipse(q.X,q.Y,0.62*s,0.2*s,0,0,7); cx.fill(); }","gxShadow(q.X,q.Y,s);")
# sprites
r("  if (bot<0) return; const defSprite=","  if (bot<0) return; if (GX.bake) setTimeout_: { break setTimeout_; } const defSprite=")
s=s.replace("if (GX.bake) setTimeout_: { break setTimeout_; } ","")
r("    if (o){ px[i]=o[0]; px[i+1]=o[1]; px[i+2]=o[2]; } } }","    if (o){ px[i]=o[0]; px[i+1]=o[1]; px[i+2]=o[2]; } } if (GX.bake) gxRim(px,slot,top,bot); }")
# the stadium strip: the sky behind it is real now, the town and the lamps follow the hour
r("function clStrip(t,lv){ const key=t.ab+lv;","function clStrip(t,lv){ const LT=gxOn()?gxTod():null, key=t.ab+lv+(LT?gxS():'');")
r("  ['#2c2a55','#3f3764','#5d446f','#86506e','#b25f58','#dd7c42'].forEach(","  if (!LT) ['#2c2a55','#3f3764','#5d446f','#86506e','#b25f58','#dd7c42'].forEach(")
r("g.fillStyle='#2b2748'; g.fillRect(x,30-h,w,h+4); g.fillStyle='#e9b45f'; for (let k=0;k<w*h/40;k++)","g.fillStyle=LT?(R()<0.4?clMix(LT.town[0],LT.c[2],0.22):LT.town[0]):'#2b2748'; g.fillRect(x,30-h,w,h+4); g.fillStyle=LT?LT.town[1]:'#e9b45f'; for (let k=0;k<w*h/40;k++)")
r("g.fillStyle='#fff6d0'; for (let i=0;i<w-2;i+=3)","g.fillStyle=LT&&!LT.n?'#c9d3e2':'#fff6d0'; for (let i=0;i<w-2;i+=3)")
r("  const o=document.createElement('canvas'); o.width=W0*3; o.height=H0*3; const q=","  if (LT){ g.globalCompositeOperation='source-atop'; g.fillStyle=LT.tint; g.fillRect(0,0,W0,H0); const wx=gxWx(); if (wx.snow){ g.fillStyle='rgba(240,246,255,.55)'; for (let x=0;x<W0;x+=2) if (R()<0.6) g.fillRect(x,48,2,1); } g.globalCompositeOperation='source-over'; if (!LT.n) lamp.length=0; }\n  const o=document.createElement('canvas'); o.width=W0*3; o.height=H0*3; const q=")
r("function clApply(){ const H=clHome();","function clApply(){ gxInit(); const H=clHome()||(gxOn()&&(MATCH.home||MATCH.us)&&{t:MATCH.home&&MATCH.season?MATCH.home:MATCH.us,c:{lv:4}});")
# the tape is filmed in the stadium the game was played in
r("X.keep=[{...MATCH},ART.pgTeam,ART.pgSwap,ART.carryD,ART.puntD,JU.hype,FANS.e];","X.keep=[{...MATCH},ART.pgTeam,ART.pgSwap,ART.carryD,ART.puntD,JU.hype,FANS.e,ART.stands];")
r("[ART.pgTeam,ART.pgSwap,ART.carryD,ART.puntD]=T.art; JU.hype=1; FANS.e=1; }","[ART.pgTeam,ART.pgSwap,ART.carryD,ART.puntD]=T.art; const dm=DEMO; try{ DEMO=null; clApply(); }catch(e){} finally{ DEMO=dm; } JU.hype=1; FANS.e=1; }")
r("[,ART.pgTeam,ART.pgSwap,ART.carryD,ART.puntD,JU.hype,FANS.e]=k; EDX.keep=null;","[,ART.pgTeam,ART.pgSwap,ART.carryD,ART.puntD,JU.hype,FANS.e,ART.stands]=k; FANS.list=null; EDX.keep=null;")
# frame watch
r("  P.vt=(P.vt||0)+rdt;\n","  P.vt=(P.vt||0)+rdt; gxWatch(dt);\n")
open(f,'w',encoding='utf-8').write(s); print('ok')
