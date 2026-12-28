from kk import *
with sync_playwright() as p:
    b,pg=boot(p)
    # many fumbles, stepped fast on real plays
    print(pg.evaluate("""()=>{ const R={n:0,lost:0,kept:0,bad:[],t:[],who:0,move:[]}; const sf=[SFX.whistle,SFX.cheer]; const P0=P;
      for (let i=0;i<600;i++){ const los=5+Math.floor(Math.random()*88); P=makePlay({los},FORMS.doubles.plays[0],'C2','doubles',true); const c=P.recs[0]; P.phase='run'; P.carrier=c; c.y=Math.min(99,los+Math.random()*12); c.x=2+Math.random()*(CFG.fieldW-4); P.def.forEach((d,j)=>{ d.x=c.x+(Math.random()-.5)*(j<2?4:20); d.y=c.y+(Math.random()-.2)*(j<2?4:14); }); const y0=c.y; fuStart(P); let t=0; while(P.phase==='fum'&&t<9){ step(P,1/120); t+=1/120; } R.n++; const r=P.result; if (!r){ R.bad.push('noend'); continue; } r.type==='fumble'?R.lost++:R.kept++; R.t.push(t); R.move.push(Math.abs(r.spot-y0));
        const side=r.type==='fumble'?P.def:[...P.recs,...P.ol,P.qb]; if (!side.includes(P.fum.rec)) R.bad.push('side'); if (!P.fum.pl.some(q=>q.p===P.fum.rec)) R.who++; if (!(r.spot>=1&&r.spot<=99)||P.carrier!==c||P.loose) R.bad.push('x'); }
      P=P0; const s=a=>{a.sort((x,y)=>x-y);return [a[0],a[a.length>>1],a[a.length-1]].map(v=>+v.toFixed(2))}; return [R.n,R.lost,R.kept,R.bad.slice(0,5),R.bad.length,'recoverer not in pile',R.who,s(R.t),s(R.move)]; }"""))
    pg.wait_for_timeout(1500); pg.add_style_tag(content='#toss{display:none!important}')
    for name,win in (('fl',1),('fk',0)):
        pg.evaluate("(w)=>{ $('drvBox')&&($('drvBox').style.display='none'); $('calls').style.display='none'; G.pendDrive=null;G.calling=false;G.special=null;G.after=null;G.qtr=2;G.clock=200;G.los=40;G.down=1;G.fd=50;G.sel=Object.keys(PLAYS).find(k=>PLAYS[k].run);G.form=FORM_ORDER.find(f=>FORMS[f].plays.includes(G.sel));toPresnap(); for (const q of [...P.recs,...P.ol,P.qb,...P.def]) q.walk=false; doSnap(); window.FW=w; const o=fuStart; window.O_=window.O_||o; fuStart=P=>{ O_(P); P.fum.win=!!FW; }; }",win)
        pg.wait_for_function("P.phase==='run'&&P.carrier&&P.carrier.y>P.los+0.5||P.phase==='dead'",timeout=15000); print(pg.evaluate("[P.phase,P.phase==='run'&&(fuStart(P),1)]")); film(pg,name,20,190); print(name,pg.evaluate("[P.result,G.los,G.down,G.pendDrive,$('bBig').textContent,$('bSub').textContent,RP.clips.map(c=>c.kind+' '+c.P+' '+JSON.stringify(c.R.ev))]")); pg.wait_for_timeout(1500)
    # theirs
    pg.evaluate("()=>{ G.calling=false;G.special=null;G.after=null;$('drvBox')&&($('drvBox').style.display='none');$('calls').style.display='none';G.pendDrive={start:30}; FW=1; startWatch(); }")
    try:
        pg.wait_for_function("WD&&WD.state==='live'&&P.phase==='run'&&P.carrier",timeout=40000); pg.evaluate("fuStart(P)"); film(pg,'ft',16,200); print('theirs',pg.evaluate("[WD&&WD.msg,WD&&WD.end,G.los,P.result&&P.result.sub]"))
    except Exception as e: print('WD',str(e)[:100])
    print(pg.er[:5]); b.close()
