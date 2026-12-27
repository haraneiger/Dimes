# python3 prime/prime.py page.html : game windows, broadcast shows, markets that move window by window (run once, after fixes/onside.py)
import sys,os,base64
here=os.path.dirname(os.path.abspath(__file__)); p=sys.argv[1]; s=open(p).read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:120]); s=s.replace(a,b)
# markets: only the teams that played move
rep("const t = f>0 ? Math.pow(f,0.93)*Math.exp(0.12*R.g()) : 1e-7;","const t = f>0 ? Math.pow(f,0.93)*Math.exp(mkJit(k,id,R.g())) : 1e-7;")
rep("M.q[id]+MK_ALPHA*(aim-M.q[id])","M.q[id]+mkRate(k,id)*(aim-M.q[id])")
rep("if (last && last.w===label && !last.i) M.hist","if (last && last.w===label && (!last.i || MKW==='close' && last.s)) M.hist")
rep("else if (kind==='dpoy') v=defScore(s);\n    else v=Math.max(offScore(s), defScore(s)*2.6);\n    if (v>bs)","else if (kind==='dpoy') v=defScore(s);\n    else v=Math.max(offScore(s), defScore(s)*2.6);\n    v*=pwBoost(p); if (v>bs)")
rep("v*=s._v; if (v>bs)","v*=s._v*pwBoost(p); if (v>bs)")
# your game ends, the week might not
rep("else { advance(S); autosave(); showResult(M.week,true); } }","else { pwAfter(S); autosave(); showResult(M.week,true); } }")
rep("function lastResult(S){ for (let w=Math.min(S.week,S.weeks.length)-1;","function lastResult(S){ for (let w=Math.min(S.week,S.weeks.length-1);")
rep("if (myGame(S,w)) n++; return n; };","{ const g=myGame(S,w); if (g&&g.hs==null) n++; } return n; };")
# hub
rep("else if (nu.kind==='bye') next=","else if (nu.kind==='rest') next=pwRestCard(S,nu);\n  else if (nu.kind==='bye') next=")
rep("""next='<div class="zcard poster" style="width:300px;flex:none;gap:9px;--ca:'+me.c1+';--cb:'+opp.c1+'">'""","""next='<div class="zcard poster'+(g.s?' pwP':'')+'" style="width:300px;flex:none;gap:9px;--ca:'+me.c1+';--cb:'+opp.c1+(g.s?';--c:'+PW[g.s].c+';--bg:url('+PW_ART[g.s+'b']+')':'')+'">'""")
rep("""+'<div class="lbl" style="display:flex;justify-content:space-between"><span>'+(nu.kind==='po'?""","""+(g.s?'<div class="pwL">'+pwEm(g.s,34)+'<b>'+pwTitle(S,g,nu.kind==='po'?null:S.week)+'</b><span>'+(nu.kind==='po'?PW[g.s].t:'Week '+(S.week+1))+', '+(home?'home':'away')+(nu.kind==='po'?'':'<br>'+PW[g.s].t)+'</span></div>':'<div class="lbl" style="display:flex;justify-content:space-between"><span>'+(nu.kind==='po'?""")
rep("""'WEEK '+(S.week+1)+' · NEXT GAME')+'</span><span style="color:#ffd84a">'+(home?'HOME':'AWAY')+'</span></div>'""","""'WEEK '+(S.week+1)+' · NEXT GAME')+'</span><span style="color:#ffd84a">'+(home?'HOME':'AWAY')+'</span></div>')""")
rep("""return '<div class="body">'+next+'<div style="flex:1;display:flex;flex-direction:column;gap:10px;min-width:0">'+stand+lastC+'</div>'""","""return '<div class="body">'+next+'<div style="flex:1;display:flex;flex-direction:column;gap:8px;min-width:0">'+pwStrip(S)+'<div style="flex:1;display:flex;gap:10px;min-height:0"><div style="flex:1;display:flex;flex-direction:column;gap:10px;min-width:0">'+stand+lastC+'</div>'""")
rep("""+recordOf(S,S.me).gp+' of 17 games played</div></div>':'')+'</div></div>'; }""","""+recordOf(S,S.me).gp+' of 17 games played</div></div>':'')+'</div></div></div></div>'; }""")
# schedule and league scores
rep("""'<span class="orec">'+wl(oR)+'</span></span>'+res+'</div>'""","""'<span class="orec">'+wl(oR)+'</span></span>'+(done&&!pwPrime(g)?'':pwTag(g,w))+res+'</div>'""") if s.count("""'<span class="orec">'+wl(oR)+'</span></span>'+res+'</div>'""") else rep("""<span class="orec">'+wl(oR)+'</span></span>'+res+'</div>'""","""<span class="orec">'+wl(oR)+'</span></span>'+(done&&!pwPrime(g)?'':pwTag(g,w))+res+'</div>'""")
rep("+L.map((g,i)=>{ const done=g.hs!=null, one=","+L.map((g,i)=>[g,i]).sort((x,y)=>PWO.indexOf(x[0].s)-PWO.indexOf(y[0].s)).map(([g,i],n,A)=>{ const hd=!po&&g.s&&(!n||A[n-1][0].s!==g.s)?'<div class=\"lgH\" style=\"--c:'+PW[g.s].c+'\">'+pwEm(g.s,24)+pwTitle(S,g,w)+'<span>'+PW[g.s].t+'</span></div>':'', done=g.hs!=null, one=")
rep("return '<button class=\"jb lgC'+","return hd+'<button class=\"jb lgC'+")
# the gate
rep("*(po?2:1)*(sim?0.5:1)/5)*5; S.gates[k]=v; clMove(S,v); S.lastGate={k,v,n:cr.n,sim}; } }","*(po?2:pwPrime(g)?1.5:1)*(sim?0.5:1)/5)*5; S.gates[k]=v; clMove(S,v); S.lastGate={k,v,n:cr.n,sim,pr:!po&&pwPrime(g)}; } }")
rep("(L.sim?' · half pay when simmed':'')","(L.pr?' · prime time 1.5×':'')+(L.sim?' · half pay when simmed':'')")
# light
rep("  { const g=cx.createLinearGradient(0,farEdge,0,H); g.addColorStop(0,'rgba(255,214,150,0.16)');","  if (!pwWash(farEdge)){ const g=cx.createLinearGradient(0,farEdge,0,H); g.addColorStop(0,'rgba(255,214,150,0.16)');")
rep("function drawBeams(farEdge,t){ // two light towers sweep slow beams across the field\n","function drawBeams(farEdge,t){ // two light towers sweep slow beams across the field\n  if (pwNow()==='SE') return;   // not at one in the afternoon\n")
# css, art, module
i=s.index("  #fa{position:fixed;inset:0;"); s=s[:i]+open(os.path.join(here,'prime.css')).read()+s[i:]
art={}
for k in ['TH','SE','SL','SN','MN']:
    for a,f in ((k,k+'q.png'),(k+'b',k+'bq.png')): art[a]='data:image/png;base64,'+base64.b64encode(open(os.path.join(here,'art',f),'rb').read()).decode()
js='const PW_ART={'+','.join("%s:'%s'"%(k,v) for k,v in art.items())+'};\n'+open(os.path.join(here,'prime.js')).read()
end="<script>if('serviceWorker' in navigator"; assert s.count(end)==1; e=s.index(end); j=s.rindex('</script>',0,e); s=s[:j]+js+s[j:]
open(p,'w').write(s); print('ok',len(s))
