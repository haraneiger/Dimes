// ======================= MENUS: the playoff race, and one Club tab =======================
// ---- one Club tab: what you're building, and Markets as the second page ----
NAV_GROUPS.splice(NAV_GROUPS.findIndex(g=>g.n==='Markets'),1); { const c=NAV_GROUPS.find(g=>g.n==='Club'); c.tabs=['club','markets']; c.go=()=>SZ.subCl||'club'; }
const mnBank=S=>{ const k=SZ.tab, c=clMine(); return '<div class="mnBank"><span class="bung">'+fmtD(S.wallet.cash)+'</span><span class="zseg">'+[['club','Build'],['markets','Markets']].map(([t,n])=>'<button class="'+(k===t?'on':'')+'" data-a="tab" data-v="'+t+'">'+n+'</button>').join('')+'</span><span>'+(k==='club'?'Home games pay up to '+fmtD(CL_LV[c.lv].gate+60):'Winnings go to your club')+'</span></div>'; };
{ const _c=clubTab; clubTab=function(){ const h=_c.apply(this,arguments); return mnBank(S_())+h; }; } { const _m=marketsTab; marketsTab=function(){ const S=S_(); if (!S.clubbed) clAttach(S); const h=_m.apply(this,arguments); return mnBank(S)+h; }; }
GD.markets[0]='Club';

// ---- the playoff race: who's in, who's out, how far back. Standings and Stats are untouched ----
{ const g=NAV_GROUPS.find(g=>g.n==='League'); g.tabs.push('race'); TAB_ORDER.splice(TAB_ORDER.indexOf('stats'),0,'race'); PENTA.splice(5,0,5);
  g.go=S=>SZ.subLg==='race'&&S.phase!=='reg'?'standings':SZ.subLg||'standings'; g.sub=S=>S.phase==='reg'?[['standings','Standings'],['race','Playoff race'],['stats','Stats']]:[['standings','Standings'],['stats','Stats']]; }
{ const _t=ACT.tab; ACT.tab=function(v){ if (v==='club'||v==='markets') SZ.subCl=v; if (v==='race'){ SZ.subLg=v; if (SZ.tab!=='race') SZ.conf=myTeam().conf; } return _t.apply(this,arguments); }; }
const rcGB=(a,b)=>((a.w-b.w)+(b.l-a.l))/2, rcN=n=>n===0.5?'half a game':n+(n===1?' game':' games');
function raceTab(){ const S=S_(), c=SZ.conf, sd=seeds(S,c), inn=sd.map(a=>recordOf(S,a)), rest=sortTeams(S,TEAMS.filter(t=>t.conf===c&&!sd.includes(t.ab)).map(t=>t.ab)), last=inn[6], me=S.me, N=ab=>esc(teamShort(teamBy(ab)));
  const left=ab=>{ let n=0; for (let w=0;w<S.weeks.length;w++) if (S.weeks[w].some(g=>g.hs==null&&(g.h===ab||g.a===ab))) n++; return n; };
  const wk=ab=>{ const g=(S.weeks[S.week]||[]).find(g=>g.h===ab||g.a===ab); if (!g) return '<span class="tw">Bye</span>'; const o=g.h===ab?g.a:g.h; return '<span class="tw"><i style="font-style:normal">'+(g.h===ab?'vs':'at')+'<b style="font-weight:600"> '+o+'</b></i>'+chipH(teamBy(o),22,20,7)+'</span>'; };
  const row=(r,n,gb,cls)=>'<div class="rcR'+(n?'':' ch')+(r.ab===me?' me':'')+'">'+n+chipH(teamBy(r.ab),26,24,8)+'<span class="nm">'+N(r.ab)+'</span><span class="rec">'+wl(r)+'</span>'+(n?'':'<span class="gb '+(cls||'')+'">'+gb+'</span>')+wk(r.ab)+'</div>';
  const hd=x=>'<div class="rcR hd'+(x?' ch':'')+'"><span></span><span></span>'+(x?'':'<span></span>')+'<span class="rec">W–L</span>'+(x?'<span class="gb">'+x+'</span>':'')+'<span class="tw">This week</span></div>';
  const A=inn.map((r,i)=>row(r,'<span class="seed'+(i<4?' div':'')+'">'+(i+1)+'</span>')).join('');
  const B=rest.slice(0,7).map(r=>{ const g=Math.max(0,rcGB(last,r)), out=r.w+left(r.ab)<last.w; return row(r,'',out?'Out':g?g+' back':'Tied',out?'out':g<=1?'hot':''); }).join('');
  let say=''; if (!recordOf(S,me).gp) say='Everyone starts even. Seven teams from each conference get in.'; else if (c===myTeam().conf){ const i=sd.indexOf(me), r=recordOf(S,me); if (i>=0){ const g=rcGB(r,rest[0]); say='<b>You\'re in</b> as the '+['1st','2nd','3rd','4th','5th','6th','7th'][i]+' seed, '+(g>0?rcN(g)+' ahead of ':'level with ')+N(rest[0].ab)+'.'; } else { const g=rcGB(last,r); say='<b>You\'re out</b> for now, '+(g>0?rcN(g)+' behind ':'level with ')+N(last.ab)+'.'; } }
  return '<div class="body" style="flex-direction:column;gap:8px"><div class="rcTop">'+['E','W'].map(k=>'<button class="seg jb'+(k===c?' zon':'')+'" data-a="conf" data-v="'+k+'">'+CONF_NAME[k]+'</button>').join('')+'<p>'+say+'</p></div>'
    +'<div class="rcG"><div class="zcard"><div class="lbl">IN IF THE SEASON ENDED TODAY</div>'+hd('')+A+'</div><div class="zcard"><div class="lbl">CHASING THE LAST SPOT</div>'+hd('Behind')+B+'</div></div></div>'; }
{ const _p=playoffsTab; playoffsTab=function(){ if (SZ.tab!=='race') return _p.apply(this,arguments); if (S_().phase==='reg') return raceTab(); SZ.tab='standings'; return standingsTab(); }; }
GD.race=['League','The playoff race','Seven teams from each conference get in. The left side is in right now. The right side shows how far back everyone else is, and who they play this week.'];
