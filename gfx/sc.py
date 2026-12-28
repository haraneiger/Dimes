import sys
from playwright.sync_api import sync_playwright
def go(html,out,scenes,dpr=2,W=844,H=390):
  with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"]); pg=b.new_page(viewport={"width":W,"height":H},device_scale_factor=dpr); er=[]; pg.on("pageerror",lambda e: er.append(str(e.stack)[:400])); pg.on("console",lambda m: er.append(m.text[:400]) if m.type in('error','warning') and 'version' not in m.text and 'ERR_F' not in m.text else None); pg.goto("file:///tmp/t/"+html); pg.wait_for_timeout(2500)
    pg.evaluate("window.PW_OFF=true;window.GX_HOLD=1;localStorage.setItem('dime.tutDone','1');SEASON=newSeason('BUF',21);SEASON.slot=1;clAttach(SEASON);SZ.modal=null;SZ.propsGo=true;szShow('hub');ACT.play()"); pg.wait_for_timeout(1500); pg.evaluate("CLS&&CLS.end()"); pg.wait_for_timeout(3500); pg.add_style_tag(content="#toss,#help{display:none!important}")
    for n,s,wk,wx,js,wait in scenes:
        pg.evaluate("""([s,wk,wx,js])=>{ PAUSED=false; G.tossed=true; MATCH.game.g.s=s; MATCH.game.week=wk; if (typeof GX!=='undefined'){ GX.wx=null; if (wx){ const x=gxWx(); Object.assign(x,{rain:0,snow:0,fog:0},wx); } GX.skyAt=-1e9; } applyMatchArt(); MATCH.home=wx&&wx.away?MATCH.them:MATCH.home; $('drvBox')&&($('drvBox').style.display='none'); G.pendDrive=null;G.calling=false;G.special=null;G.after=null;G.qtr=2;G.clock=200;G.los=40;G.down=1;G.fd=50;G.sel=Object.keys(PLAYS)[0];G.form=FORM_ORDER.find(f=>FORMS[f].plays.includes(G.sel));toPresnap(); for (const q of [...P.recs,...P.ol,P.qb,...P.def]) q.walk=false; doSnap(); }""",[s,wk,wx,js]); pg.wait_for_timeout(700)
        if js: pg.evaluate(js); pg.wait_for_timeout(wait)
        pg.evaluate("PAUSED=true"); pg.wait_for_timeout(120); pg.screenshot(path=f'/tmp/t/{out}_{n}.png')
    print(er[:4]); b.close()
