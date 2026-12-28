from kk import *
with sync_playwright() as p:
    b,pg=boot(p); pg.wait_for_timeout(1500); pg.add_style_tag(content="#toss{display:none!important}")
    pg.evaluate("()=>{ G.calling=false;G.special=null;G.after=null;G.qtr=2;G.clock=200;G.los=40;G.down=1;G.fd=50;G.sel=Object.keys(PLAYS).find(k=>PLAYS[k].run);G.form=FORM_ORDER.find(f=>FORMS[f].plays.includes(G.sel));toPresnap(); for (const q of [...P.recs,...P.ol,P.qb,...P.def]) q.walk=false; doSnap(); }")
    pg.wait_for_function("P.phase==='run'&&P.carrier&&P.carrier.y>P.los",timeout=15000); pg.evaluate("fuStart(P);P.fum.win=true"); pg.wait_for_function("P.phase==='dead'&&RP.clips.length",timeout=15000); pg.wait_for_timeout(1700)
    print(pg.evaluate("[RP.clips[0].R.f.filter(f=>f[1]).length,RP.clips[0].kind,edAct(RP.clips[0]),tpMap(0,RP.clips[0],false)]"))
    # returns: touchback, out of bounds, a real one
    print(pg.evaluate("""()=>{ const out=[]; for (const [n,k,r] of [['touchback',{kind:'kr',land:{y:-5},ret:P.recs[0]},{type:'kr',spot:35,tb:true}],['kick oob',{kind:'kr',land:{y:3},ret:P.recs[0]},{type:'kr',spot:40}],['real 40',{kind:'kr',land:{y:3},ret:P.recs[0],carrier:P.recs[0]},{type:'kr',spot:43}]]){ const a=RP.clips.length, g=JSON.stringify([G.los,G.down]), k0=P.kick, r0=P.result; P.kick=k; P.result=r; try{ applyKick(G,P); }catch(e){} out.push([n,RP.clips.length-a]); P.kick=k0; P.result=r0; } const w=P.recs[0].who; G.pst[w.ref.id]={ref:w.ref,car:12,ryd:86,rec:5,recyd:26,rtd:1}; out.push(hrLine(w)); G.pst[w.ref.id]={ref:w.ref,att:30,comp:21,pyd:260,ptd:2,car:3,ryd:9}; out.push(hrLine(w)); return out; }"""))
    pg.evaluate("window.PW_OFF=false;0"); 
    pg.evaluate("()=>{ RP.clips.length=1; window.ED_ON=true; G.qtr=4; edOut(); window.TT=edKeep(); TT.fin=[0,3]; if(TT) edOpen(TT); }"); pg.wait_for_timeout(4200); print(pg.evaluate("[!!TT,!!EDX,EDX&&EDX.st]")); film(pg,'tp',12,330,4); print(pg.er[:4]); b.close()
