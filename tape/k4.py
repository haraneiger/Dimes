from playwright.sync_api import sync_playwright
import sys; sys.path.insert(0,'/tmp/t'); from kk import boot
with sync_playwright() as p:
    b,pg=boot(p)
    for mode in ('normal','muff'):
        print(mode,pg.evaluate("""(mode)=>{ const o={}; let ex=null; for (let i=0;i<120;i++){ G.after=null;G.pendDrive=null;G.final=false;G.special='pr';G.los=70;G.prLOS=70;G.prLand=60; toPresnap(); for (const q of [...P.recs,...P.ol,P.qb,...P.def]) q.walk=false; doSnap(); const k=P.kick; let n=0, m=0, mx=0; while (P.phase==='kick'&&n++<6000){ P.vt=(P.vt||0)+1/120; if (mode==='muff'&&!m&&k.st==='flight'&&k.ft>k.T-0.02){ m=1; k.ret.x=k.land.x; k.ret.y=k.land.y; k.ball.x=k.land.x; k.ball.y=k.land.y; muStart(P); } krStep(P,1/120); if (k.st==='ret') mx=Math.max(mx,Math.hypot(k.ret.vx||0,k.ret.vy||0)); } const r=P.result||{}, y=r.spot, key=(n>=6000?'HUNG':!Number.isFinite(y)?'NaN':y<-10||y>110?'WILD':r.lost?'lost':'ok')+(mx>12?' fast':''); o[key]=(o[key]||0)+1; if (key!=='ok'&&key!=='lost'&&!ex) ex=[r.big,mx,k.land,k.st]; } P.phase='presnap';G.special=null;toPresnap(); return [o,ex]; }""",mode))
    print(pg.er[:3]); b.close()
