# python3 fixes/depth.py page.html : the depth chart shows everyone who plays, and part-time players can be made starters (run once)
import sys
p=sys.argv[1]; s=open(p).read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:110]); s=s.replace(a,b)
# the four hidden spots
rep("['WR3',80,37]],\n  D:","['WR3',80,37],['FB',20,17],['WR4',20,80],['TE2',40,80]],\n  D:")
rep("['FS',80,34],['SS',80,66]],","['FS',80,34],['SS',80,66],['NCB',80,10]],")
rep("function backupFor(r,p){ return r.bench.find(b=>b.pos===p.pos) || null; }","""// part-time spots: on the team and in some plays, but not one of the eleven
const SUBJ=/^(WR4|TE2|FB|NCB)$/, jobIn=(r,p)=>Object.keys(r.by).find(k=>k!=='KR'&&r.by[k]===p);
function backupFor(r,p){ const j=jobIn(r,p), L=r.bench.filter(b=>b.pos===p.pos); if (!SUBJ.test(j)) for (const k of ['WR4','TE2','NCB']) if (r.by[k]&&r.by[k].pos===p.pos) L.push(r.by[k]); return L.sort((a,b)=>b.ovr-a.ovr)[0] || null; }
// the starter a part-timer would replace: the weakest one at his position
function starterFor(r,p){ return Object.keys(r.by).filter(k=>k!=='KR'&&!SUBJ.test(k)&&r.by[k].pos===p.pos).sort((a,b)=>r.by[a].ovr-r.by[b].ovr)[0] || null; }""")
rep("bi=r.bench.findIndex(p=>p.id===benchId); if (bi<0||!r.by[job]) return false;","""bi=r.bench.findIndex(p=>p.id===benchId);
  if (bi<0&&r.by[job]){ // two men already in the lineup trade places
    const inn=r.list.find(p=>p.id===benchId), out=r.by[job], jb=inn&&Object.keys(r.by).find(k=>k!=='KR'&&r.by[k]===inn); if (!inn||inn===out||!jb||inn.pos!==out.pos) return false; const a=r.list.indexOf(out), b=r.list.indexOf(inn);
    r.by[job]=inn; r.by[jb]=out; inn.job=job; out.job=jb; r.list[a]=inn; r.list[b]=out; r.by.KR=r.by.WR3; if (!replay){ r.swaps=r.swaps||[]; r.swaps.push([job,benchId]); } return true; }
  if (bi<0||!r.by[job]) return false;""")
rep("(j===SZ.pick?' sel':'')+'\" aria-label","(j===SZ.pick?' sel':'')+(SUBJ.test(j)?' sub':'')+'\" aria-label")
rep("<span>'+(j==='KR'?'KR':p.pos)+'</span>","<span>'+(j==='KR'?'KR':j==='TE2'?'2nd TE':j==='WR4'?'4th WR':j==='NCB'?'Slot CB':p.pos)+'</span>")
rep("const p=r.by[SZ.pick], bu=backupFor(r,p), keys","const p=r.by[SZ.pick], bu=backupFor(r,p), sub=SUBJ.test(SZ.pick), up=sub&&starterFor(r,p), keys")
rep("""<span class="zlt">Backup</span><span>'+(bu?esc(bu.short)+' · '+bu.ovr:'none')+'</span>""","""<span class="zlt">'+(up?'Would replace':'Backup')+'</span><span>'+(up?esc(r.by[up].short)+' · '+r.by[up].ovr:bu?esc(bu.short)+' · '+bu.ovr:'none')+'</span>""")
rep("font-weight:700\">Player card</button>'+(bu?'","font-weight:700\">Player card</button>'+(bu||up?'")
rep("box-shadow:none\">Start backup</button>'","box-shadow:none\">'+(up?'Make starter':'Start '+(bu.backup?'backup':esc(bu.last)))+'</button>'")
rep("bu=backupFor(r,p); if (!bu) return; swapStarter(S,S.me,v,bu.id);","bu=backupFor(r,p), up=SUBJ.test(v)&&starterFor(r,p); if (up){ if (!swapStarter(S,S.me,up,p.id)) return; SZ.pick=up; } else { if (!bu) return; swapStarter(S,S.me,v,bu.id); }")
# stars are men who start
rep("list.filter(p=>!/^(K|P|LS)$/.test(p.pos)).slice().sort((a,b)=>b.ovr-(b.pos","list.filter(p=>!/^(K|P|LS)$/.test(p.pos)&&!SUBJ.test(jobIn(S.rosters[ab],p))).slice().sort((a,b)=>b.ovr-(b.pos")
rep("Math.max(46,Math.min(92,innerHeight-332))","Math.max(44,Math.min(84,innerHeight-346))")
rep("  #season .pframe .hrc{align-self:end}","  #season .dfield .losT{white-space:nowrap} #season .pslot.sub{border-style:dashed} #season .pframe .hrc{align-self:end}")
# names on gold cards were black on black
rep("#season .pslot.sub{border-style:dashed}","#season .pslot.sub{border-style:dashed} #season .pslot{color:#fff!important}")
# lineup changes were forgotten the second time a save was opened
rep("for (const [job,bid] of sw) swapStarter(S,ab,job,bid,true);","{ for (const [job,bid] of sw) swapStarter(S,ab,job,bid,true); S.rosters[ab].swaps=sw.slice(); }")
open(p,'w').write(s); print('ok')
