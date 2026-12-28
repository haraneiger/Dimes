# plays the whole tutorial with real touches on the screen, like a person would
import sys,math
from playwright.sync_api import sync_playwright
MISS='miss' in sys.argv; W,H=844,390
for a in sys.argv[1:]:
    if 'x' in a and a[0].isdigit(): W,H=map(int,a.split('x'))
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"]); pg=b.new_page(viewport={"width":W,"height":H},device_scale_factor=1.5); er=[]; pg.on("pageerror",lambda e: er.append(str(e.stack)[:400])); pg.on("console",lambda m: er.append(m.text[:300]) if m.type=='error' and 'ERR_F' not in m.text and 'version' not in m.text else None)
    pg.goto("file:///tmp/t/n.html"); pg.wait_for_timeout(3000); pg.evaluate("window.GX_HOLD=1"); n=[0]
    def shot(t): pg.screenshot(path=f'pt_{n[0]:02d}_{t}.png'); n[0]+=1
    pg.click('[data-a="newseason"]'); pg.wait_for_timeout(700); shot('ask'); pg.click('#tAsk .tgo'); pg.wait_for_timeout(1500); shot('hi'); shot('hi2'); pg.click('#tut .tgo2' if 'fast' in sys.argv else '#tut .tgo')
    import time; t0=time.time(); seen=set(); dn=False; last=None; missed=set(); down=False; m=pg.mouse; ls=t0
    while time.time()-t0<330:
        try: s=pg.evaluate("()=>{ if(!TUT) return null; const s=TUT_STEPS[TUT.i],D=P.drill||{},c=P.carrier,pj=(y,x)=>{const q=proj(y,x);return [q.X,q.Y]}; return {co:D.co&&D.st==='go'?{k:D.k,btn:!!D.co[D.k].btn,hand:D.co[D.k].hand,on:!!(D.tg&&D.tg.on),aim:!!D.co[D.k].aim,need:!!D.co[D.k].need,n:D.co.length}:null,id:s.id,i:TUT.i,ph:P.phase,st:D.st,tst:TUT.st,msg:TUT.msg,tg:D.tg,qb:P.qb&&pj(P.qb.y,P.qb.x),tp:D.tg&&pj(D.tg.y,D.tg.x),c:c&&[c.x,c.y],cone:D.cones&&(D.cones.find(q=>!q.hit)||null),inR:D.inRange,beat:D.beat,dive:D.dive,gain:AIM_GAIN,h:c&&P.def[0]&&[P.def[0].x,P.def[0].y],pb:G.pbOpen,rec:P.recs.map(r=>{const q=predictRec(P,r,1);return {p:pj(q.y,q.x),op:Math.min(...P.def.map(d=>Math.hypot(d.x-q.x,d.y-q.y)))}})} }")
        except Exception as e: print('ev',e); break
        if not s: break
        k=s['id']
        if k!=last: print(round(time.time()-t0,1),k); last=k; pg.wait_for_timeout(350); shot(k); continue
        if k=='end': break
        if s['co']:
            c=s['co']; key=k+str(c['k']); pull=globals().setdefault('PULL',[0,0]); new=key not in seen
            if new: seen.add(key); pg.wait_for_timeout(500); shot(f"{k}_{c['k']}")
            if c['btn']: pg.wait_for_timeout(200); pg.click('.tbtns.one .tgo'); continue
            h=c['hand'] or ['','']; LX,LY,RX,RY=W*.17,H*.62,W*.83,H*.62
            if MISS and h[1] in('left','lift') and h[0]=='R' and k not in missed and down: missed.add(k); m.up(); down=False; pg.wait_for_timeout(500); shot(k+'_slip'); continue
            if h[0]=='L' and h[1]!='lift':
                if not down: m.move(LX,LY); m.down(); down=True
                d={'press':(0,0),'right':(50,0),'up':(0,-50),'down':(0,50)}[h[1]]; m.move(LX+d[0],LY+d[1])
            elif h[0]=='L': 
                if down: m.up(); down=False
            elif h[1]=='flick' and k=='jk1':
                pg.evaluate("([x,y])=>{const o={pointerId:77,bubbles:true,clientX:x,clientY:y,pointerType:'touch'};cv.dispatchEvent(new PointerEvent('pointerdown',o));setTimeout(()=>{cv.dispatchEvent(new PointerEvent('pointermove',{...o,clientY:y-60}));cv.dispatchEvent(new PointerEvent('pointerup',{...o,clientY:y-60}))},40)}",[RX,RY])
            elif h[1]=='press':
                if not down: m.move(RX,RY); m.down(); down=True
            elif s['ph']=='live' and (c['aim'] or h[1]=='left' or c['need']):
                if s['tp'] and (c['aim'] or c['k']>4):
                    g=s['gain']; pull[:]=[(s['tp'][0]-s['qb'][0])/g,(s['tp'][1]-s['qb'][1])/g]
                    if h[1] in('lift','flick') and c['on']:
                        if h[1]=='lift': m.up(); down=False
                        else:
                            shot(k+'_fl'); pg.evaluate('([x,y])=>new Promise(r=>{let i=0;const o=k=>({pointerId:1,bubbles:true,clientX:x,clientY:y-13*k,pointerType:"mouse"});const f=()=>{i++;cv.dispatchEvent(new PointerEvent("pointermove",o(i)));if(i<6)setTimeout(f,12);else{cv.dispatchEvent(new PointerEvent("pointerup",o(i)));r()}};f()})',[RX-pull[0],RY-pull[1]]); m.up(); down=False
                        pg.wait_for_timeout(300); continue
                else: pull[:]=[60,0]
                if new and c['aim']: m.move(RX-pull[0]*.5,RY-pull[1]*.5); pg.wait_for_timeout(400); shot(f"{k}_{c['k']}h")
                m.move(RX-pull[0],RY-pull[1])
            pg.wait_for_timeout(120); continue
        if k=='call':
            q=pg.query_selector('#cards .tPick'); 
            if q: q.click(); pg.wait_for_timeout(500)
            continue
        if k=='snap': pg.wait_for_timeout(600); pg.click('#snap') if pg.is_visible('#snap') else None; continue
        if s['ph']=='live' and (s['st']=='go' or k=='throw'):
            tp=s['tp'] if s['tg'] else None
            if k=='throw': pg.wait_for_timeout(500); s=pg.evaluate("()=>{const pj=(y,x)=>{const q=proj(y,x);return [q.X,q.Y]}; return {qb:pj(P.qb.y,P.qb.x),rec:P.recs.map(r=>{const q=predictRec(P,r,1);return {p:pj(q.y,q.x),op:Math.min(...P.def.map(d=>Math.hypot(d.x-q.x,d.y-q.y)))}}),gain:AIM_GAIN}}"); tp=max(s['rec'],key=lambda r:r['op'])['p']
            if not tp: continue
            g=s['gain']; X0,Y0=W*0.87,H*0.72; bad=MISS and k not in missed; dx,dy=(tp[0]-s['qb'][0])/g,(tp[1]-s['qb'][1])/g
            if bad: dx*=.45; missed.add(k)
            m.move(X0,Y0); m.down(); m.move(X0-dx*.6,Y0-dy*.6); pg.wait_for_timeout(120); m.move(X0-dx,Y0-dy); pg.wait_for_timeout(260)
            if k+'a' not in seen: seen.add(k+'a'); shot(k+'_aim')
            if k!='throw':
                q=pg.evaluate("()=>{const g=P.drill&&P.drill.tg;if(!g)return null;const p=proj(g.y,g.x),z=proj(P.qb.y,P.qb.x);return [p.X-z.X,p.Y-z.Y]}")
                if q and not bad: dx,dy=q[0]/g,q[1]/g; m.move(X0-dx,Y0-dy)
            if k=='loft': 
                pg.evaluate('([x,y])=>new Promise(r=>{let i=0;const o=k=>({pointerId:1,bubbles:true,clientX:x,clientY:y-13*k,pointerType:"mouse"});const f=()=>{i++;cv.dispatchEvent(new PointerEvent("pointermove",o(i)));if(i<6)setTimeout(f,12);else{cv.dispatchEvent(new PointerEvent("pointerup",o(i)));r()}};f()})',[X0-dx,Y0-dy])
            m.up(); pg.wait_for_timeout(300); continue
        if s['ph']=='run' and s['c'] and (s['st']=='go' or k=='throw'):
            cx,cy=s['c']; X0,Y0=W*0.2,H*0.6
            if s['cone']: tx,ty=s['cone']['x'],s['cone']['y']
            else: tx,ty=cx,cy+10
            if not down: m.move(X0,Y0); m.down(); down=True
            a=math.hypot(tx-cx,ty-cy) or 1; m.move(X0+50*(ty-cy)/a,Y0-50*(tx-cx)/a)
            if s['inR'] and not s['beat']:
                if k+'j' not in seen: seen.add(k+'j'); shot(k+'_juke')
                if MISS and k+'m' not in missed: missed.add(k+'m'); pg.wait_for_timeout(900); continue
                pg.evaluate("([x,y])=>{const o={pointerId:77,bubbles:true,clientX:x,clientY:y,pointerType:'touch'};const c=cv;c.dispatchEvent(new PointerEvent('pointerdown',o));setTimeout(()=>{c.dispatchEvent(new PointerEvent('pointermove',{...o,clientY:y-60}));c.dispatchEvent(new PointerEvent('pointerup',{...o,clientY:y-60}))},40)}",[W*0.85,H*0.6])
            if s['dive']:
                shot('td_dive'); pg.evaluate("()=>{const b=$('dvBtn').getBoundingClientRect(),o={pointerId:78,bubbles:true,clientX:b.x+9,clientY:b.y+9};$('dvBtn').dispatchEvent(new PointerEvent('pointerdown',o));$('dvBtn').dispatchEvent(new PointerEvent('pointerup',o))}")
        elif down: m.up(); down=False
        if s['msg'] and s['msg']+k not in seen: seen.add(s['msg']+k); pg.wait_for_timeout(250); shot(k+'_msg'); print('   ',s['msg'])
        pg.wait_for_timeout(40)
    if down: m.up()
    print('total',round(time.time()-t0),'s'); pg.wait_for_timeout(600); shot('end'); print(pg.evaluate("[!!TUT&&TUT_STEPS[TUT.i].id,TUT&&TUT.s,localStorage.getItem('dime.tutDone')]")); print('errors',er[:5]); b.close()
