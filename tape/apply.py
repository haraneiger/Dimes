# the highlight tape takes over from the hype edit. Run once: python3 tape/apply.py index.html
import sys,os
p=sys.argv[1]; s=open(p,encoding='utf8').read(); assert 'function tpPlan' not in s,'already in'
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:90],s.count(a)); s=s.replace(a,b)
i=s.index('function edBuild(T){'); j=s.index('const ED_TUNE={',i); e=s.index('\n',j)+1
s=s[:i]+open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'tape.js'),encoding='utf8').read()+s[e:]   # the old cut and its three tracks go
i=s.index('async function edTune(n){'); s=s[:i]+s[s.index('\n',i)+1:]
i=s.index("  if (SND.on&&!EDL.buf[ed.track]){"); j=s.index("await edRoll(); return true; }",i); s=s[:i]+"  "+s[j:]
i=s.index("async function edRoll(){ const X=EDX; if (!X||!X.ed) return; edHush(); X.st='load';"); j=s.index("function edWhoosh(){",i); s=s[:i]+s[j:]
i=s.index("function edWhoosh(){"); s=s[:i]+s[s.index('\n',i)+1:]
i=s.index("function edTick(now){ const X=EDX; if (X.st!=='run') return; const dt=Math.min(0.1,(now-X.pt)/1000); X.pt=now;"); j=s.index("function edClose(){",i); s=s[:i]+s[j:]
i=s.index(" if (G.qtr>=4&&AC&&SND.on&&!EDL.pre){"); j=s.index("},400); }",i)+len("},400); }"); s=s[:i]+" if (G.qtr>=4&&AC&&SND.on&&!EDL.pre){ EDL.pre=1; setTimeout(()=>{ tpTheme().catch(()=>{}); },400); }"+s[j:]
r("el.querySelector('.edAg').onclick=()=>edRoll();","el.querySelector('.edAg').onclick=()=>edRoll(); EDX.cv.addEventListener('pointerup',e=>{ const r=EDX&&EDX.cv.getBoundingClientRect(); if (r) tpJump(e.clientX-r.left<r.width*0.3?-1:1); });")
r("{t:'Watch the edit',","{t:'Watch highlights',")
r("return EDX?[0,900]:_m();","return EDX?[0,18000]:_m();")
r("clips:[],max:14,","clips:[],max:18,")
# nothing shakes, flashes or tints on the tape
r("let z=1.03+0.05*beat","let z=ed.tape?1.005:1.03+0.05*beat"); r("if (!s.gray&&ELITE<1){ g.globalCompositeOperation='soft-light';","if (!s.gray&&ELITE<1&&!ed.tape){ g.globalCompositeOperation='soft-light';")
r("V.addColorStop(1,'rgba(0,0,10,.72)');","V.addColorStop(1,ed.tape?'rgba(0,0,10,.38)':'rgba(0,0,10,.72)');")
# recovered kicks go on the tape, and so do their field goals
r("if (kc&&!R.kc){","if (P.kick&&P.kick.st==='muff'&&!R.mf){ R.mf=1; R.ev.push(['muff',t]); } if (kc&&!R.kc){")
r("w=k.pl.map(q=>q.p).find(p=>side.includes(p))||near(side)[0], nm=","w=k.rec=k.pl.map(q=>q.p).find(p=>side.includes(p))||near(side)[0], nm=")
r("{ const _ak=applyKick; applyKick=function(G_,P_){ const r=P_.result, k=P_.kick; try{ if (rpLive()&&r&&k){ if (r.type==='kr'){","{ const _ak=applyKick; applyKick=function(G_,P_){ const r=P_.result, k=P_.kick; try{ if (rpLive()&&r&&k){ if (k.rec&&k.pl){ rpKeep({kind:'muff',score:5.5,y:0,bad:r.lost||r.type==='punt'&&!r.muff?1:undefined,...rpWho(k.rec),rid:k.rec._rid},P_); } else if (r.type==='kr'){")
r("k.who=R.them.by.K?R.them.by.K.short:'';","k.who=R.them.by.K?R.them.by.K.short:''; (G.rkO=G.rkO||[]).push({y:d,good:good?1:0,sc:[G.score,G.opp],q:G.qtr,clk:Math.max(0,Math.round(G.clock))});")
r("kicks:(G.rk||[]).slice(),","kicks:(G.rk||[]).slice(),okicks:(G.rkO||[]).slice(),")
open(p,'w',encoding='utf8').write(s); print('tape in',round(len(s)/1e6,2),'MB')
