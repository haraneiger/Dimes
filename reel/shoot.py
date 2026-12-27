# shoot.py <which> [stills b1,b2,...|film]
from playwright.sync_api import sync_playwright
import sys,json,time,base64,subprocess
which=sys.argv[1]; mode=sys.argv[2]
SD={'hype':(21,'BUF'),'clutch':(32,'MIA'),'loss':(54,'LAW')}[which]
R='/home/claude/dimes/reel/'
html=open('/tmp/t/live_now.html').read(); end="<script>if('serviceWorker' in navigator"; e=html.index(end); j=html.rindex('</script>',0,e); html=html[:j]+open(R+'edit.js').read()+open(R+'cuts.js').read()+html[j:]
open(f'/tmp/t/sh_{which}.html','w').write(html)
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"]); pg=b.new_page(viewport={"width":844,"height":390}); er=[]; pg.on("pageerror",lambda e: er.append(str(e.stack)[:400])); pg.on("console",lambda m: er.append(m.text[:300]) if m.type=='error' else None); pg.goto(f"file:///tmp/t/sh_{which}.html"); pg.wait_for_timeout(2500)
    pg.evaluate("""([sd,ab])=>{localStorage.setItem('dime.tutDone','1');PW_OFF=true;const S=newSeason(ab,sd);SEASON=S;S.slot=1;clAttach(S);S.pws=S.year;pwEnsure(S);myGame(S,0).s=['SN','SL','SE','MN'][sd%4];SZ.modal=null;SZ.propsGo=true;szShow('hub');ACT.play()}""",list(SD)); pg.wait_for_timeout(1500); pg.evaluate("CLS&&CLS.end()"); pg.wait_for_function("$('toss').style.display==='flex'"); pg.wait_for_timeout(3000)
    C=json.load(open(f'{R}clips{SD[0]}.json'))
    pg.evaluate("""([C,w])=>{ window.requestAnimationFrame=()=>0; window.C=C; const c=EC(); window.EG=c.getContext('2d'); JU.hype=1; FANS.e=1; edStage(); const f=C[0].R.us; window.ED=w==='hype'?cutHype(C,SEASON):w==='clutch'?cutClutch(C,SEASON):cutLoss(C,SEASON,0); let T=0; window.setT=b=>{ T=b*EB*1000+5000; }; performance.now=()=>T; for (const t of [ED.k.us,ED.k.them]) pwLogo(EG,t,0,0,10,1); }""",[C,which]); pg.wait_for_timeout(600)
    shot=lambda bt: base64.b64decode(pg.evaluate("(b)=>{ JU.hype=1; setT(b); edFrame(EG,ED,b); return EG.canvas.toDataURL('image/jpeg',0.93); }",bt).split(',')[1])
    if mode!='film':
        bs=[float(x) for x in mode.split(',')]; t=time.time()
        for i,x in enumerate(bs): open(f'/tmp/t/st_{i:02d}.jpg','wb').write(shot(x))
        print(round((time.time()-t)/len(bs),2),'s/frame'); subprocess.run(['montage']+[f'/tmp/t/st_{i:02d}.jpg' for i in range(len(bs))]+['-resize','300x','-tile','6x','-geometry','+4+4','-background','#222',f'/tmp/t/sheet_{which}.jpg'])
    else:
        fps=30; n=int((pg.evaluate("ED.beats")*60/146+2.0)*fps); ff=subprocess.Popen(['ffmpeg','-y','-v','error','-f','image2pipe','-framerate',str(fps),'-c:v','mjpeg','-i','-','-c:v','libx264','-preset','medium','-crf','19','-pix_fmt','yuv420p',f'/tmp/t/v_{which}.mp4'],stdin=subprocess.PIPE); t=time.time()
        for i in range(n): ff.stdin.write(shot(i/fps/(60/146)))
        ff.stdin.close(); ff.wait(); json.dump(pg.evaluate("({shots:ED.shots.map(s=>[s.b0,s.cut?0:1,s.fl?1:0]),hits:[].concat(...ED.shots.map(s=>s.hits||[])),roar:ED.roar,groan:ED.groan||[],beats:ED.beats})"),open(f'/tmp/t/a_{which}.json','w')); print(which,n,'frames',round(time.time()-t),'s')
    print(list(dict.fromkeys(er))[:5]); b.close()
