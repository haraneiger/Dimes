# python3 apply.py page.html  -> puts the players into the menus and the game (run once, after the offseason shows are in)
import sys,os
p=sys.argv[1]; s=open(p).read(); d=os.path.dirname(os.path.abspath(__file__))+'/'
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:110]); s=s.replace(a,b)
rep("const portImg=(p,size,jersey)=>'<img","const portImg=(p,size,jersey)=>typeof hrImg==='function'&&HR.ok?hrImg(p,size,jersey):'<img")
# depth chart: each man stands on his card
rep("text-align:left\">'+portImg(p,30,jer)+'<span","text-align:left\">'+hrTag(p,{h:60,pose:j===SZ.pick?'s':'0',cls:'pf'})+'<span")
rep("left:calc('+x+'% - 56px)","z-index:'+Math.round(y)+';left:calc('+x+'% - 56px)")
# player card: he stands in his own spotlight; tap him
rep("+portImg(p,140,jer)+'<div class=\"zrow\" style=\"width:100%\">'","+'<div class=\"hrStage hrTap\" style=\"--hc:'+jer+';width:100%;flex:1;min-height:0\">'+hrTag(p,{h:Math.min(236,innerHeight-178),pose:'s'})+'</div><div class=\"zrow\" style=\"width:100%\">'")
rep("Saved as you go. Skin tone and build show on the field too.","Saved as you go. This is how he looks everywhere: the shows, the bench, and up close after a big play.")
# stats: the leader takes the stage beside the table
i=s.index("  const hero = top ? '<div class=\"zcard poster\""); j=s.index("  const head='<div class=\"stg\"",i)
s=s[:i]+"""  const hero = top ? '<div class="zcard hrLead"><div class="hrStage hrTap" style="--hc:'+top.t.c1+';flex:1;min-height:0">'+hrTag(top.p,{h:Math.max(96,Math.min(168,innerHeight-236)),pose:'1'})+'</div><div class="zrow" style="gap:8px">'+chipH(top.t,34,34,11)+'<div style="min-width:0;flex:1"><div class="nm" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">'+esc(top.p.short)+'</div><span class="zlt" style="font-size:12px">'+top.p.pos+' · '+esc(teamShort(top.t))+'</span></div></div><div class="zrow" style="align-items:baseline"><span class="vl">'+statTxt(key,statVal(top.p,key))+'</span><span class="lbl">'+cols.find(c=>c[0]===key)[1]+'</span></div></div>' : '<div class="zcard" style="flex:1"><span class="mut">No stats yet. Play or sim a week.</span></div>';
"""+s[j:]
rep("'<span style=\"display:flex;gap:6px;align-items:center;min-width:0\">'+chipH(x.t)+'<span style=\"white-space:nowrap;overflow:hidden;text-overflow:ellipsis\">'+esc(x.p.short)","'<span style=\"display:flex;gap:6px;align-items:center;min-width:0\">'+hrTag(x.p,{h:26,bust:1,kit:hrKit(x.t.ab)})+chipH(x.t)+'<span style=\"white-space:nowrap;overflow:hidden;text-overflow:ellipsis\">'+esc(x.p.short)") if s.count("'<span style=\"display:flex;gap:6px;align-items:center;min-width:0\">'+chipH(x.t)+'<span style=\"white-space:nowrap;overflow:hidden;text-overflow:ellipsis\">'+esc(x.p.short)")==1 else rep("min-width:0\">'+chipH(x.t)+'<span style=\"white-space:nowrap;overflow:hidden;text-overflow:ellipsis\">'+esc(x.p.short)","min-width:0\">'+hrTag(x.p,{h:26,bust:1,kit:hrKit(x.t.ab)})+chipH(x.t)+'<span style=\"white-space:nowrap;overflow:hidden;text-overflow:ellipsis\">'+esc(x.p.short)")
rep("+pills+hero+'<div class=\"zcard\" style=\"flex:1;min-height:0;overflow:auto\">'+head+rows+'</div></div>'; }","+pills+'<div style=\"display:flex;gap:10px;flex:1;min-height:0\">'+hero+(top?'<div class=\"zcard\" style=\"flex:1;min-width:0;min-height:0;overflow:auto\">'+head+rows+'</div>':'')+'</div></div>'; }")
rep("cols.map(()=>'58px')","cols.map(()=>innerWidth<760?'44px':'58px')")
# the hub: next week's stars face off, your best man on your own card, faces beside the leaders
rep("'<div class=\"zlt\" style=\"font-size:12px;text-align:center\">Watch out for: '+star.pos+' '+esc(star.short)+', '+star.ovr+' overall</div>'","(()=>{ const mn=hrBest(S,S.me), th=hrBest(S,opp.ab), h=Math.max(58,Math.min(92,innerHeight-308)); return '<div class=\"hrVs\">'+hrTag(mn,{h,pose:'s'})+'<span class=\"zlt\">Watch out for<b>'+esc(th.short)+'</b>'+th.pos+', '+th.ovr+' overall</span>'+hrTag(th,{h,pose:'0',flip:1})+'</div>'; })()")
rep("chipH(t,56,56,17)+'<span style=\"font-size:13px","chipH(t,46,46,15)+'<span style=\"font-size:13px")
rep("esc(teamShort(teamBy(last.opp)))+'</span></div>':'<div class=\"zlt\" style=\"font-size:12px\">'+S.year+' starts here. Good luck.</div>')+'</div>';","esc(teamShort(teamBy(last.opp)))+'</span></div>':'<div class=\"zlt\" style=\"font-size:12px\">'+S.year+' starts here. Good luck.</div>')+(()=>{ const b=hrBest(S,S.me), l=statLine(b).replace(/^This season: /,''); return '<div class=\"hrMine\">'+hrTag(b,{h:Math.max(46,Math.min(92,innerHeight-332)),pose:'s'})+'<div><span class=\"zlt\">Your star</span><b>'+esc(b.short)+'</b><span class=\"mut\">'+b.pos+' · '+b.ovr+(/no stats/.test(l)?'':' · '+esc(l.split(' · ')[0]))+'</span></div></div>'; })()+'</div>';")
rep("white-space:nowrap\">'+lab+'</span><span style=\"flex:1;min-width:0","white-space:nowrap\">'+lab+'</span>'+(p?hrTag(p,{h:22,bust:1,kit:hrKit(p.team)}):'')+'<span style=\"flex:1;min-width:0")
rep('<span class="mut" style="width:96px;flex:none;white-space:nowrap">','<span class="mut" style="width:60px;flex:none;white-space:nowrap">')
rep("lead('pyd','Passing yards')+lead('ryd','Rushing yards')+lead('recyd','Receiving yards')","lead('pyd','Passing')+lead('ryd','Rushing')+lead('recyd','Receiving')")
rep("trophySVG(56)+'<div class=\"lbl\">'+S.year+' CHAMPIONS</div>","'<div style=\"display:flex;align-items:flex-end;justify-content:center\">'+trophySVG(44)+hrTag(hrBest(S,S.champion),{h:108,pose:'1',cls:'hrTap'})+'</div><div class=\"lbl\">'+S.year+' CHAMPIONS</div>")
# awards night and the markets
rep("+trophySVG(40)\n","+(hrPodium(S,N)||trophySVG(40))\n")
rep("text-align:left\">'+N.map(n=>","text-align:left\">'+N.filter(n=>n.k==='champ'||!mkFind(S,n.id)).map(n=>")
rep("  return chipH(t,26,18,8)+'<span class=\"mkN\">'+esc(p.short)","  return hrTag(p,{h:28,bust:1,kit:hrKit(p.team)})+(innerWidth<760?'':chipH(t,26,18,8))+'<span class=\"mkN\">'+esc(p.short)")
i=s.index("  /* ---- Draft Night ---- */"); s=s[:i]+open(d+'everywhere.css').read().lstrip('\n')+s[i:]
# end of the main script: after the shows
a="if (window.FA_PREVIEW||/[?&]fa\\b/.test(location.search))"; assert s.count(a)==1; i=s.index("\n}\n",s.index(a))+3
s=s[:i]+open(d+'everywhere.js').read()+s[i:]
open(p,'w').write(s); print('applied',len(s))
