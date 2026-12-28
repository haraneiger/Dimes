from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"]); pg=b.new_page(viewport={"width":844,"height":390},device_scale_factor=1.5); er=[]; pg.on("pageerror",lambda e: er.append(str(e.stack)[:300])); pg.goto("file:///tmp/t/n.html"); pg.wait_for_timeout(2500); pg.evaluate("window.GX_HOLD=1;tutStart()"); m=pg.mouse
    for id,k,x in (('run1',2,700),('thr1',2,150)):
        pg.evaluate("([i,k])=>{tutGo(TUT_STEPS.findIndex(s=>s.id===i));P.drill.k=k;coIn(P.drill)}",[id,k]); pg.wait_for_timeout(300); m.move(x,250); m.down(); pg.wait_for_timeout(500); print(id,pg.evaluate("document.querySelector('#tut .ttx').textContent")); m.up()
    # throw let go early, off the marker: nothing thrown, sent back a step
    pg.evaluate("()=>{tutGo(TUT_STEPS.findIndex(s=>s.id==='thr1'));P.drill.k=2;coIn(P.drill)}"); m.move(700,250); m.down(); pg.wait_for_timeout(500); m.move(690,250); pg.wait_for_timeout(200); m.up(); pg.wait_for_timeout(500); print('let go early:',pg.evaluate("[P.phase,P.drill.k,document.querySelector('#tut .ttx').textContent]"))
    # skip every step, exit half way, quick path, two thumbs at once
    pg.evaluate("tutGo(0)"); pg.wait_for_timeout(300); pg.click('#tut .tgo'); n=0
    while pg.query_selector('.tnx') and n<30: pg.click('.tnx'); pg.wait_for_timeout(250); n+=1
    print('skipped',n,pg.evaluate("TUT_STEPS[TUT.i].id")); pg.click('.tskip'); pg.wait_for_timeout(600); print('home',pg.evaluate("[TUT,SZ.screen,!!$('tHand')]"))
    pg.evaluate("localStorage.removeItem('dime.tutDone');tutStart()"); pg.wait_for_timeout(500); pg.click('.tgo2'); o=[]
    for i in range(20):
        o.append(pg.evaluate("TUT_STEPS[TUT.i].id")); 
        if not pg.query_selector('.tnx'): break
        pg.click('.tnx'); pg.wait_for_timeout(200)
    print('quick path',o,er[:3]); b.close()
