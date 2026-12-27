# python3 prime/quiet.py page.html : a calm hub; the other windows play by themselves in the background (run once, after moves/moves.py)
import sys,os
here=os.path.dirname(os.path.abspath(__file__)); p=sys.argv[1]; s=open(p).read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:130]); s=s.replace(a,b)
rep("min-width:0\">'+pwStrip(S)+'<div","min-width:0\">'+'<div")
# after your game the card is already about the next one
rep("function hubTab(){ const S=S_(), me=myTeam(), nu=nextUp(), Lr=leaders(S);","function hubTab(){ const S=S_(), me=myTeam(), n0=nextUp(), wk=S.week+(n0.kind==='rest'?1:0), ng=n0.kind==='rest'?myGame(S,wk):null, nu=n0.kind==='rest'?ng?{kind:'game',g:ng,week:wk}:{kind:'bye',week:wk}:n0, Lr=leaders(S);")
rep("pwTitle(S,g,nu.kind==='po'?null:S.week)","pwTitle(S,g,nu.kind==='po'?null:wk)")
rep("(nu.kind==='po'?PW[g.s].t:'Week '+(S.week+1))+', '","(nu.kind==='po'?PW[g.s].t:'Week '+(wk+1))+', '")
rep("else if (nu.kind==='rest') next=pwRestCard(S,nu);\n  ","")
i=s.index("else if (nu.kind==='bye') next="); j=s.index("'WEEK '+(S.week+1)" if "'WEEK '+(S.week+1)" in s[i:i+400] else "WEEK '+(S.week+1)",i); s=s[:j]+s[j:].replace("S.week+1","wk+1",1)
rep("nxt=w===S.week&&S.phase==='reg';","nxt=w===S.week+(nextUp().kind==='rest'?1:0)&&S.phase==='reg';")
rep("const _t=ACT.lgw","const _t=ACT.lgw",s.count("const _t=ACT.lgw"))
# the last week ends with your game: nothing is left hanging before the playoffs
rep("pwWindow(S,s); if (pwLeft(S).length) return false; advance(S); return true; }","pwWindow(S,s); if (S.week<S.weeks.length-1&&pwLeft(S).length) return false; advance(S); return true; }")
# the badge is part of the tab, so the highlight is measured with it
rep("{n:'Trades',tabs:['trade'],go:()=>'trade'}","{get n(){ const S=S_(), k=S&&S.tm&&S.tm.offers&&tmTrades(S)?S.tm.offers.length:0; return 'Trades'+(k?'<u class=\"tmDot\">'+k+'</u>':''); },tabs:['trade'],go:()=>'trade'}")
rep("const b=document.querySelector('#season .ztab[data-v=\"trade\"]'); if (b&&S&&S.tm&&S.phase==='reg'&&S.tm.offers.length&&tmTrades(S)) b.insertAdjacentHTML('beforeend','<u class=\"tmDot\">'+S.tm.offers.length+'</u>');","")
# what just happened, next to the odds
rep("+(S.mkt[kk].res?' ✓':'')+'</button>').join('')+'</div>';","+(S.mkt[kk].res?' ✓':'')+'</button>').join('')+(S.phase==='reg'&&LV.txt&&performance.now()-LV.at<45000?'<span class=\"mkNow\"><i></i>'+esc(LV.txt)+'</span>':'')+'</div>';")
css="""  #season .mkRow.fu{animation:mkFu .9s} #season .mkRow.fd{animation:mkFd .9s} #season .mkRow.big{animation-duration:2.2s} @keyframes mkFu{0%,25%{background:#2f9e5c99}} @keyframes mkFd{0%,25%{background:#c23c3099}} #season .mkNow{margin-left:auto;display:flex;align-items:center;gap:6px;font-size:13px;font-weight:700;color:#dfe7ff} #season .mkNow i{width:8px;height:8px;border-radius:50%;background:#ff4a3a;animation:pwBl 1s infinite}
"""
a="  @media (prefers-reduced-motion:reduce){ #pw *"; assert s.count(a)==1; s=s.replace(a,css+a)
end="<script>if('serviceWorker' in navigator"; e=s.index(end); j=s.rindex('</script>',0,e); s=s[:j]+open(os.path.join(here,'quiet.js')).read()+s[j:]
open(p,'w').write(s); print('ok',len(s))
