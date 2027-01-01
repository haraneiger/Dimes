# sim.py ROOT SECS LABEL [JS] : their drives through the real engine, no drawing, fixed 1/60 steps. Prints scoring and tackle numbers
import subprocess,time,random,sys
from playwright.sync_api import sync_playwright
ROOT,SECS,LAB=sys.argv[1],int(sys.argv[2]),sys.argv[3]; X=sys.argv[4] if len(sys.argv)>4 else ''; PORT=str(random.randint(9000,9900)); sv=subprocess.Popen(['python3','-m','http.server',PORT],cwd=ROOT,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(.8)
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"]); g=b.new_page(viewport={"width":844,"height":390}); er=[]; g.on("pageerror",lambda e: er.append(str(e.stack)[:300])); g.on("console",lambda m: er.append(m.text[:200]) if m.type=='error' and 'ERR_' not in m.text else None); g.route("**posthog.com**",lambda r:r.abort())
    g.add_init_script("""(()=>{ const r=performance.now.bind(performance), raf=window.requestAnimationFrame.bind(window); window.OFF=0; window.HOLD=false; performance.now=()=>window.HOLD?window.zHT:r()+OFF; window.__rt=r; window.requestAnimationFrame=f=>raf(t=>{ if (!window.HOLD) f(t); }); })()""")
    g.goto(f'http://127.0.0.1:{PORT}/index.html'); g.wait_for_timeout(2500); g.evaluate(open('/tmp/w/sn_start.txt').read()); g.wait_for_timeout(2600)
    g.evaluate("""()=>{ const e=document.getElementById('gd'); if (e) e.remove(); $('toss').style.display='none'; CLS&&CLS.end(); """+X+""";
      window.zHT=performance.now(); window.HOLD=true; tvCut=()=>{}; window.zT=[]; window.zD=[]; window.zJ=0; window.zV=0; window.HL=[];
      const _jk=juke; juke=function(){ const o=_jk.apply(this,arguments); if (o!==false) zJ++; return o; };
      window.batch=ms=>{ const t0=__rt(), dt=1/60; while (__rt()-t0<ms){ G.after=null; G.final=false; G.clock=290; G.qtr=1; G.running=true; G.calling=false; CLS=null; G.pendDrive={start:28,why:'punt'}; startWatch(); let n=0, seen=null; const W_=WD; if (!W_) { console.error('no drive'); break; }
        while (WD===W_&&!W_.end&&n++<60*240){ zHT+=1000*dt; G.clock=290; wdTick(dt); if (WD!==W_||W_.end) break; wdAI(dt); step(P,dt/2); step(P,dt/2); const r=P.result; if (r&&r!==seen&&P.phase==='dead'){ seen=r; if (P.dv) zV++; zT.push([P.caught?1:0,r.type,P.tk&&P.tk.k==='gp'?P.tk.gp.t:-1,P.broke||0,P.yac||0,r.spot-P.los,P.tk?P.tk.k:'none']); } }
        zD.push([W_.end==='td'?7:W_.pts,W_.yds,W_.n,W_.end]); CLS=null; WD=W_; wdTune(false); WD=null; MIR=false; OURP=null; } return zD.length; }; }""")
    t=time.time()
    while time.time()-t<SECS: g.evaluate("batch(3000)")
    d,T,J,V=g.evaluate("[zD,zT,zJ,zV]"); from collections import Counter; m=max(1,len(d)); av=lambda L:round(sum(L)/max(1,len(L)),2)
    print(f"{LAB:9} drives {m} pts {av([x[0] for x in d])} yds/play {round(sum(x[1] for x in d)/max(1,sum(x[2] for x in d)),2)}",dict(Counter(x[3] for x in d)),f"jukes/drive {J/m:.2f} dives/drive {V/m:.2f}")
    for w in (0,1):
        L=[t for t in T if t[0]==w and t[1]=='tackle']; S=[t[2] for t in L if t[2]>=0]; print('   ',['run','catch'][w],len(L),'yds',av([t[5] for t in L]),'struggle',av(S),'broken',av([t[3] for t in L]),'yac',av([t[4] for t in L]),dict(Counter(t[6] for t in L)))
    print(er[:3]) if er else None; b.close()
sv.kill()
