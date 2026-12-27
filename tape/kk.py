from playwright.sync_api import sync_playwright
import subprocess,base64
def boot(p):
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"]); pg=b.new_page(viewport={"width":844,"height":390}); pg.er=[]; pg.on("pageerror",lambda e: pg.er.append(str(e.stack)[:400])); pg.on("console",lambda m: pg.er.append(m.text[:300]) if m.type=='error' and 'version' not in m.text and 'ERR_F' not in m.text else None); pg.goto("file:///tmp/t/n.html"); pg.wait_for_timeout(2500)
    pg.evaluate("window.PW_OFF=true;localStorage.setItem('dime.tutDone','1');SEASON=newSeason('BUF',21);SEASON.slot=1;clAttach(SEASON);SZ.modal=null;SZ.propsGo=true;szShow('hub');ACT.play()"); pg.wait_for_timeout(1500); pg.evaluate("CLS&&CLS.end()"); pg.wait_for_timeout(2500); pg.evaluate("$('toss').style.display='none';G.tossed=true;G.after=null;G.special=null;G.pendDrive=null"); return b,pg
def film(pg,name,n,step,cols=5):
    fs=[]
    for i in range(n): f=f'/tmp/t/{name}{i:02d}.jpg'; pg.screenshot(path=f,type='jpeg',quality=75); fs.append(f); pg.wait_for_timeout(step)
    subprocess.run(['montage']+fs+['-resize','440x','-tile',f'{cols}x','-geometry','+3+3',f'/tmp/t/{name}.jpg'])
if __name__=='__main__':
  with sync_playwright() as p:
    b,pg=boot(p)
    # our punt, their man drops it
    pg.evaluate("""()=>{ window._pl=puntLand; puntLand=P=>{ const k=P.kick; k.ret.x=k.land.x; k.ret.y=k.land.y; muStart(P); }; G.los=35;G.down=4;G.fd=45;G.special='punt';toPresnap(); for (const q of [...P.recs,...P.ol,P.qb,...P.def]) q.walk=false; doSnap(); }"""); pg.wait_for_timeout(1000)
    print(pg.evaluate("[P.phase,P.kick.st]")); pg.evaluate("()=>{ const k=P.kick; k.shot={dx:2,dy:42,dist:42,arc:0.6,power:.8,tx:CFG.mid+2,ty:P.qb.y+42}; k.st='swing'; k.sw=0; }"); pg.wait_for_function("P.kick.st==='muff'",timeout=20000); film(pg,'mu',20,190); print(pg.evaluate("[P.kick.st,P.kick.muWin,P.result,G.los,G.down,G.pendDrive]")); pg.wait_for_timeout(1500); print(pg.evaluate("[P.result&&P.result.big,P.result&&P.result.sub,G.los,G.down,G.pendDrive]"))
    # their punt, we drop it
    pg.evaluate("()=>{ G.pendDrive=null;$('drvBox')&&($('drvBox').style.display='none');G.calling=false;G.special='pr';G.after=null;G.los=70;G.prLOS=70;G.prLand=68;toPresnap(); for (const q of [...P.recs,...P.ol,P.qb,...P.def]) q.walk=false; doSnap(); }"); pg.wait_for_function("P.kick&&P.kick.st==='flight'",timeout=15000); pg.evaluate("()=>{ const o=krStep; krStep=function(P,dt){ const k=P.kick; if (k.st==='flight'&&k.ft>k.T-0.02){ krStep=o; return looseBall(P,true); } return o.apply(this,arguments); }; }"); pg.wait_for_function("P.kick.st==='muff'",timeout=15000); film(pg,'mr',20,190); pg.wait_for_timeout(1500); print(pg.evaluate("[P.kick&&P.kick.st,P.result&&P.result.big,P.result&&P.result.sub,G.los,G.pendDrive]"))
    # their field goals: watched, then simmed
    for good in (1,0):
        pg.evaluate("(g)=>{ G.calling=false;G.special=null;G.after=null;$('drvBox')&&($('drvBox').style.display='none'); fgMake=()=>!!g; oppFourth=()=>'fg'; G.qtr=2;G.clock=200;G.pendDrive={start:g?70:62}; startWatch(); WD.down=4; WD.state='post'; WD.t=0; WD.rem=0; wdNext(); }",good); film(pg,'fg%d'%good,12,430,4); pg.wait_for_timeout(1200); print(good,pg.evaluate("[!!WD,G.opp,G.after,G.los,P.phase,P.kick?P.kick.kind:null,G.clock,!!document.getElementById('drvSkip')]"))
    pg.evaluate("()=>{ G.special=null;G.after=null; const o=simDrive; let n=0; simDrive=function(G,s){ const g=JSON.stringify([G.clock,G.qtr]); return o(G,s); }; oppFourth=(G,yl)=>yl>55?'fg':'punt'; fgMake=()=>true; G.pendDrive={start:66}; window.B4=G.opp; let k=0; finishDrive(true); }"); pg.wait_for_timeout(900); print('sim',pg.evaluate("[!!WD,WD&&WD.simfg,G.opp-B4,P.kick&&P.kick.dist]")); pg.mouse.click(400,150); pg.wait_for_timeout(600); print('tapped',pg.evaluate("[!!WD,G.opp-B4,P.result&&P.result.big,P.result&&P.result.sub,$('bBig').textContent]")); print(pg.er[:5]); b.close()
