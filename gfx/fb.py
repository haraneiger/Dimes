from kk import *
with sync_playwright() as p:
    b,pg=boot(p); pg.wait_for_timeout(1200); pg.add_style_tag(content="#toss{display:none!important}")
    pg.evaluate("()=>{ window.GX_HOLD=0; G.tossed=true; G.pendDrive={start:30}; startWatch(); }"); pg.wait_for_timeout(5000); print('watching their drive',pg.evaluate("[!!WD,FL.on,FL.mir,FL.d.some(v=>!(v>=0))]")); pg.screenshot(path='wd.png')
    for q in (1,0): print('level',q,pg.evaluate("(q)=>{GX.q=q;clApply();render();return [gxOn(),ART.stands.width]}",q)); pg.wait_for_timeout(300)
    pg.evaluate("GX.q=2;clApply();GX.gl.getExtension('WEBGL_lose_context').loseContext()"); pg.wait_for_timeout(600); print('chip lost',pg.evaluate("[gxOn(),(clApply(),render(),1)]"))
    # weather spread over many games
    print(pg.evaluate("()=>{ const c={}; const g=MATCH.game.g; for (const ab of ['BUF','MIA','DAL','SEA','GB']) for(let w=0;w<18;w++) for(let i=0;i<20;i++){ MATCH.home=teamBy(ab)||MATCH.home; MATCH.game.week=w; SEASON.seed=i*77+w; GX.wx=null; const x=gxWx(); const k=x.name; (c[ab]=c[ab]||{})[k]=(c[ab][k]||0)+1; } return c; }"))
    print(pg.er[:4]); b.close()
