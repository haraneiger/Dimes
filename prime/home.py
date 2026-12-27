# python3 prime/home.py page.html : the pregame show is filmed at the home team's own stadium, and rivals upgrade theirs (run once, after prime.py)
import sys,os
here=os.path.dirname(os.path.abspath(__file__)); p=sys.argv[1]; s=open(p).read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:130]); s=s.replace(a,b)
# rivals: a level that can grow; a club you used to run keeps what you built
rep("function clRival(ab){ const h=clHash(ab), r=h%10; return {rival:true, lv:r<3?2:r<7?3:r<9?4:5, own:[], td:{}, on:{","function clRival(ab,S0){ const h=clHash(ab), r=h%10, S1=S0||SEASON, was=clLoad(ab), b0=r<3?2:r<7?3:r<9?4:5; return {rival:true, lv:Math.max(b0,S1&&S1.sl&&S1.sl[ab]||0,was?was.lv:0), own:[], td:{}, on:was&&was.own&&was.own.length?{...CL_DEF,...was.on}:{")
rep("N.lg=lg; N.rosters=ros; N.slot=slot; saveSeason(N,slot);","N.lg=lg; N.rosters=ros; N.slot=slot; clGrown(N,S); saveSeason(N,slot);")
# the stage takes the window's sky
rep("function clStage(t,c,LW,LH){ const lv=c.lv, key=[t.ab,lv,LW,LH,c.on.ez,c.on.turf,c.td.towels?1:0].join();","function clStage(t,c,LW,LH,sk){ sk=sk&&pwImg(sk+'b').naturalWidth?sk:''; const SK=sk?PW_SKY[sk]:null, lv=c.lv, key=[t.ab,lv,LW,LH,c.on.ez,c.on.turf,c.td.towels?1:0,sk].join();")
rep("g.fillStyle='#dd7c42'; g.fillRect(0,hz,LW,40);\n    for (let i=0;i<50;i++){","g.fillStyle=SK?SK[3]:'#dd7c42'; g.fillRect(0,hz,LW,40); if (SK) clSky(g,sk,LW,hz);\n    if (!SK) for (let i=0;i<50;i++){")
rep("g.fillStyle=R()<0.5?'#2b2648':'#352c53'; g.fillRect(x,gy-h-10,w,h+10); g.fillStyle='#e9b45f';","g.fillStyle=R()<0.5?SK?SK[0]:'#2b2648':SK?SK[1]:'#352c53'; g.fillRect(x,gy-h-10,w,h+10); g.fillStyle=SK?SK[2]:'#e9b45f';")
rep("S=clStage(t,c,LW,LH), E=o.E??0.4,","S=clStage(t,c,LW,LH,o.sky||pwNow()), E=o.E??0.4,")
# the show: backdrop, camera, emblem on the big board
rep("g.imageSmoothingEnabled=false; if (ok(bg)){ const z=(REDUCED?1.04","let bd=null; if (PS.home){ if (PS.dark<0.98) bd=pwStadium(g,w,h,now,PS.crane??1,PS.E,PS.bdo?PS.bdo():{}); if (PS.dark>0){ g.fillStyle='rgba(4,6,14,'+PS.dark+')'; g.fillRect(-20,-20,w+40,h+40); } } g.imageSmoothingEnabled=false; if (!PS.home&&ok(bg)){ const z=(REDUCED?1.04")
rep("const x=w*(0.08+0.168*i), a=(REDUCED?0.2","const x=w*(0.08+0.168*i); if (PS.home&&(i===2||i===3)) continue; const a=(REDUCED?0.2")
rep("clRgba(i%2?P_.c:P_.c2,0.36*E+0.08)","clRgba(i%2?P_.c:P_.c2,(0.36*E+0.08)*(PS.home?0.6:1))")
rep("  if (PS.emb>0&&ok(em)) pwMark(","  if (bd){ const m=PS.act==='intro'?PS.onb:0; PS.ey+=(Math.max(bd.y,h*0.15)-PS.ey)*m; PS.es+=(Math.max(h*0.25,Math.min(bd.h*1.12,h*0.31))-PS.es)*m; g.fillStyle=clMix(P_.ink,'#000000',0.35); g.fillRect(bd.x-bd.w/2,bd.y-bd.h/2,bd.w,bd.h); const G=g.createRadialGradient(bd.x,bd.y,2,bd.x,bd.y,bd.w*0.55); G.addColorStop(0,clRgba(P_.c2,0.95)); G.addColorStop(1,clRgba(P_.c2,0)); g.fillStyle=G; g.fillRect(bd.x-bd.w/2,bd.y-bd.h/2,bd.w,bd.h); g.fillStyle='rgba(0,0,0,.18)'; for (let y=bd.y-bd.h/2;y<bd.y+bd.h/2;y+=4) g.fillRect(bd.x-bd.w/2,y,bd.w,1.5); g.globalAlpha=1; }\n  if (PS.emb>0&&ok(em)) pwMark(")
rep("skip:false,cel:null,","skip:false,cel:null,home:null,cam:null,crane:1,onb:0,bdo:null,")
# act one
rep("pwOpen(g.s,'intro',{cb,title,A,H,","const HM=pwHome(g.h), mineH=g.h===S.me, kk=w!=null?'w'+w:'p'+S.playoffs.round, fans=mineH?clCrowd(S,HM.c,kk).n:Math.round(CL_LV[HM.c.lv].cap*0.94), fresh=!mineH&&(S.slN||[]).includes(g.h); pwOpen(g.s,'intro',{home:HM,cb,title,A,H,")
rep("PS.ui.innerHTML=side(A,PS.pa[0],'l')+","PS.bdo=()=>({txt:title,txt2:fans.toLocaleString('en-US')+' FANS',kind:PS.t>3.75?'td':'',led:PS.t>3.75?A.name.toUpperCase()+' AT '+H.name.toUpperCase():null}); PS.ui.innerHTML='<div class=\"pwVn\"><b class=\"bung\">'+esc(clStadium(HM.t,HM.c))+'</b><span>'+fans.toLocaleString('en-US')+' fans</span>'+(fresh?'<i>New this season</i>':'')+'</div>'+side(A,PS.pa[0],'l')+")
rep("PS.shade=0.3*mv;","PS.shade=0.12*mv; PS.veil=0.82-0.5*mv; PS.crane=REDUCED?1:pc((t-2.35)/1.25)**2*(3-2*pc((t-2.35)/1.25)); PS.onb=PS.home&&PS.home.c.lv>2?pe((t-2.7)/0.6):0; if (PS.home.c.lv<3){ PS.es-=h*0.04*mv; PS.ey-=h*0.025*mv; }")
rep("pwLogo(g,T_,X,h*0.42,h*0.62,0.42*u);\n","pwLogo(g,T_,X,h*0.42,h*0.62,0.2*u);\n"); rep("G.addColorStop(0,clRgba(T_.c1,0.75*u))","G.addColorStop(0,clRgba(T_.c1,0.42*u))")
rep("const u=pe((t-2.5)/1.2), walk=t<3.7, fy=h*0.86,","pwRun(g,w,h,t-3.0,PS.H.ab); const u=pe((t-2.5)/1.2), walk=t<3.7, fy=h*0.86,")
rep("pO('walk',2.5,()=>{ PS.el.classList.add('teams');","pO('vn',1.45,()=>PS.el.classList.add('vn')); pO('walk',2.5,()=>{ PS.el.classList.remove('vn'); PS.el.classList.add('teams');")
rep("pwWord(g,PS.title,cx0,h*0.82,h*0.155,","pwWord(g,PS.title,cx0,h*0.78,h*0.15,")
# watched games and flexed games: whoever is hosting
rep("  pwOpen(s,'live',{cb,S,L,","  pwOpen(s,'live',{home:one?pwHome(L[0].h):null,cb,S,L,"); rep("PS.dark=t<0.35?1-t/0.35:0; PS.veil=0.9;","PS.dark=t<0.35?1-t/0.35:0; PS.veil=PS.home?0.6:0.9;"); rep("PS.shade=0.5*m; PS.E=0.75;","PS.shade=(PS.home?0.34:0.5)*m; PS.E=PS.cel&&(PS.cel[1]>1e8||t-PS.cel[1]<1.4)?0.95:0.55;")
rep("pwLogo(g,T_,X,h*0.4,h*0.5,0.35);","pwLogo(g,T_,X,h*0.4,h*0.5,0.22);")
rep("pwOpen(g.s,'flex',{cb","pwOpen(g.s,'flex',{home:pwHome(g.h),cb"); rep("PS.dark=t<0.8?1:0; PS.E=0.9;","PS.dark=t<0.8?1:0; PS.crane=0.25; PS.E=0.9;")
# one stadium visit per game: the pregame show has already shown it
rep("return pwIntro(S,nu.g,()=>_s());","return pwIntro(S,nu.g,()=>{ CL_SEEN=S.seed+':'+(S.phase==='post'?'p'+S.playoffs.round:S.week); _s(); });")
css="  #pw .pwVn{position:absolute;left:0;right:0;bottom:3%;display:flex;justify-content:center;align-items:baseline;gap:12px;opacity:0;transform:translateY(10px);transition:.25s;text-shadow:0 2px 4px #000;font-size:14px;font-weight:700} #pw.vn .pwVn{opacity:1;transform:none} #pw .pwVn b{font-size:clamp(15px,5vh,20px)} #pw .pwVn i{font-style:normal;background:#5fd38a;color:#04240f;border-radius:5px;padding:2px 8px;text-shadow:none;font-size:12px}\n"
a="  @media (prefers-reduced-motion:reduce){ #pw *"; assert s.count(a)==1; s=s.replace(a,css+a)
a="// ---- wiring ----\n{ const _s=startSeasonGame;"; assert s.count(a)==1; s=s.replace(a,open(os.path.join(here,'home.js')).read()+a)
open(p,'w').write(s); print('ok',len(s))
