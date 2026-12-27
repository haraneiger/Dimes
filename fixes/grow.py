# python3 fixes/grow.py page.html : ratings read six higher everywhere, and players grow by how they play (run once, after feel.py)
# The engine keeps its own scale (76 is an average starter), so nothing about how games play, contracts or old saves moves. SV() is what people see.
import sys,re,os
here=os.path.dirname(os.path.abspath(__file__)); p=sys.argv[1]; s=open(p).read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:120]); s=s.replace(a,b)
pat=re.compile(r"(?:(?<=\+)|(?<=\?)|(?<=:)|(?<=textContent=))((?:[A-Za-z_$][\w$]*)(?:\.[\w$]+|\[[^\]\[]{1,40}\]){0,4}\.(?:ovr|off|def|lo|hi))(?=\+'|\+\(|:bu\?|:'none'|;)")
cnt=[0]
def f(m):
    if m.group(1)=='S.off': return m.group(1)
    cnt[0]+=1; return 'SV('+m.group(1)+')'
s=pat.sub(f,s); print('labels',cnt[0]); assert cnt[0]==26
rep("(i?oR.ovr:SV(mR.ovr))" if "(i?oR.ovr:SV(mR.ovr))" in s else "(i?oR.ovr:mR.ovr)","SV(i?oR.ovr:mR.ovr)")
rep("(ph==='reveal'?'??':p.ovr)+'","(ph==='reveal'?'??':SV(p.ovr))+'"); rep("const rng=p=>p.lo+","const rng=p=>SV(p.lo)+")
rep("[['Overall',tr.ovr,'#ffd84a'],['Offense',tr.off,'#fff'],['Defense',tr.def,'#fff']]","[['Overall',SV(tr.ovr),'#ffd84a'],['Offense',SV(tr.off),'#fff'],['Defense',SV(tr.def),'#fff']]")
rep("\"><i style=\"width:'+v+'%\"></i></div><span style=\"width:20px;text-align:right;font-weight:700\">'+v+'</span>","\"><i style=\"width:'+SV(v)+'%\"></i></div><span style=\"width:20px;text-align:right;font-weight:700\">'+SV(v)+'</span>")
rep("ofTier(o)+'\">'+o+'</b>'","ofTier(o)+'\">'+SV(o)+'</b>'")
rep("your starter: '+s+'</small></span><em class","your starter: '+SV(s)+'</small></span><em class")
rep("' is a '+ofStarter(ofMine(),p.pos)+'","' is a '+SV(ofStarter(ofMine(),p.pos))+'")
rep("<small>Your starter: '+s+(","<small>Your starter: '+SV(s)+(")
rep("(ph==='win'?F.was:starter(p.pos)).ovr+'","SV((ph==='win'?F.was:starter(p.pos)).ovr)+'")
rep("<b>'+d.from+'</b>","<b>'+SV(d.from)+'</b>"); rep("d.to+'</b>","SV(d.to)+'</b>")
rep("e.textContent=v; e.style.color=TCOL[tierOf(v)]","e.textContent=SV(v); e.style.color=TCOL[tierOf(v)]")
rep("'Backs up a '+st","'Backs up a '+SV(st)")
rep("</small></span><b>'+v+'</b></div>').join('')||'<div class=\"mut\" style=\"font-size:13px\">Nobody hung","</small></span><b>'+SV(v)+'</b></div>').join('')||'<div class=\"mut\" style=\"font-size:13px\">Nobody hung")
rep("<span>'+x[2]+'</span>","<span>'+SV(x[2])+'</span>")
rep("A YEAR OLDER</div>","HOW THEY GREW</div>")
rep("(o.mv.map(([n,p,a,b])=>'<div class=\"ofMv\"><span class=\"ofN\">'+esc(n)+' <small>'+p+'</small></span><b>'+a+'</b><i>→</i><b style=\"color:'+(b>a?'#5fd38a':'#ff7a6b')+'\">'+b+'</b></div>')","(o.mv.map(([n,p,a,b,w])=>'<div class=\"ofMv\"><span class=\"ofN\">'+esc(n)+' <small>'+p+(w?' · '+w:'')+'</small></span><b>'+SV(a)+'</b><i>→</i><b style=\"color:'+(b>a?'#5fd38a':'#ff7a6b')+'\">'+SV(b)+'</b></div>')")
# ---- growth
rep("if (S.off) return; crStore(S);","if (S.off) return; mkTick(S); crStore(S); const pf=grYear(S);")
rep("w.t[t.ab]=[...r.list,...r.bench].map(ofClone); }","w.t[t.ab]=[...r.list,...r.bench].map(q=>{ const c=ofClone(q), g=pf[q.id]; if (g){ c.pf=g[0]; c.pw=g[1]; } return c; }); }")
rep("if (p.ovr>90&&d>0) d*=0.45; d=Math.round(d);","d+=(p.pf||0)-GR_EVEN; if (p.ovr>88&&d>0) d*=p.ovr>92?0.2:0.4; d=Math.round(d);")
rep("mv.push([p.short,p.pos,o,p.ovr]); return true;","mv.push([p.short,p.pos,o,p.ovr,p.pw&&(/quiet|rough/.test(p.pw)?d<0:d>0)?p.pw:d<0&&p.age>=30?'age':'']); delete p.pf; delete p.pw; return true;")
rep("if (D.looks[p.id]){ p.look=D.looks[p.id]; p.lookEdited=true; p.tone=Math.min(2,Math.floor(p.look.skin/2)); } }","if (D.looks[p.id]){ p.look=D.looks[p.id]; p.lookEdited=true; p.tone=Math.min(2,Math.floor(p.look.skin/2)); } if (D.gr&&D.gr[p.id]) grAdd(p,D.gr[p.id]); }")
rep("  if (S.week>=S.weeks.length && S.phase==='reg') startPlayoffs(S);\n","  if (S.week%4===0) grCheck(S);\n  if (S.week>=S.weeks.length && S.phase==='reg') startPlayoffs(S);\n")
rep("+'<div class=\"mut\" style=\"font-size:11px\">'+esc(statLine(p))+'</div>'; }","+grLine(S,p)+'<div class=\"mut\" style=\"font-size:11px\">'+esc(statLine(p))+'</div>'; }")
rep("<span style=\"color:#ffd84a\">'+SV(p.ovr)+'</span></span><span style=\"font-size:11px","<span style=\"color:#ffd84a\">'+grMark(S,p)+SV(p.ovr)+'</span></span><span style=\"font-size:11px")
end="// ---- names: a big pool, and nobody in the league"; assert s.count(end)==1
s=s.replace(end,open(os.path.join(here,'grow.js')).read()+end)
css="  #season .dfield .losT{white-space:nowrap}"; assert s.count(css)==1
s=s.replace(css,"  .grM{font-size:9px;font-weight:700;margin-right:3px} .grL{display:flex;align-items:center;gap:8px;font-size:12px;background:#161d33;border-radius:8px;padding:6px 10px} .grL b{font-weight:700} .grP{display:flex;justify-content:center;gap:14px;flex-wrap:wrap} .grP>div{display:flex;flex-direction:column;align-items:center;font-size:12px;color:#a9b5d6;min-width:92px} .grP b{color:#fff;font-size:13px} .grP .n{font:400 19px Bungee,sans-serif;color:#5fe18c;animation:popin .4s ease-out both} .grD{font-size:12px;color:#a9b5d6}\n"+css)
open(p,'w').write(s); print('ok',len(s))
