# rb.py ROOT SECS LABEL [JS] : YOUR runs through the real engine, no drawing. Back with every rating set to 65..97, steered away from traffic, with and without a juke
import subprocess,time,random,sys
from playwright.sync_api import sync_playwright
ROOT,SECS,LAB=sys.argv[1],int(sys.argv[2]),sys.argv[3]; X=sys.argv[4] if len(sys.argv)>4 else ''; PORT=str(random.randint(9000,9900)); sv=subprocess.Popen(['python3','-m','http.server',PORT],cwd=ROOT,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(.8)
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"]); g=b.new_page(viewport={"width":844,"height":390}); er=[]; g.on("pageerror",lambda e: er.append(str(e.stack)[:300])); g.on("console",lambda m: er.append(m.text[:200]) if m.type=='error' and 'ERR_' not in m.text else None); g.route("**posthog.com**",lambda r:r.abort())
    g.add_init_script("""(()=>{ const r=performance.now.bind(performance), raf=window.requestAnimationFrame.bind(window); window.zHOLD=false; performance.now=()=>window.zHOLD?window.zHT:r(); window.__rt=r; window.requestAnimationFrame=f=>raf(t=>{ if (!window.zHOLD) f(t); else raf(()=>{}); }); })()""")
    g.goto(f'http://127.0.0.1:{PORT}/index.html'); g.wait_for_timeout(2500); g.evaluate(open('/tmp/w/sn_start.txt').read()); g.wait_for_timeout(2600)
    print(LAB,g.evaluate("""()=>{ const e=document.getElementById('gd'); if (e) e.remove(); $('toss').style.display='none'; try{ CLS&&CLS.end(); }catch(e){} """+X+"""; window.zHT=performance.now(); window.zHOLD=true; window.zR={}; const inf=P.recs.find(r=>r.role==='RB'); window.zD=P.def.map(d=>d.who&&d.who.ovr);
      window.zB=ms=>{ const t0=__rt(), runs=Object.keys(FORMS).flatMap(f=>FORMS[f].plays.filter(x=>PLAYS[x]&&PLAYS[x].run).map(x=>[f,x])); while (__rt()-t0<ms) for (const ov of [76,87,95]) for (const jk of [0,1]){ const [f,x]=runs[Math.floor(Math.random()*runs.length)]; G.after=null; G.final=false; G.special=null; G.clock=290; G.qtr=1; G.calling=false; G.los=35; G.down=1; G.fd=45; G.pendDrive=null; toPresnap(); pickPlay(f,x);
          for (const r of P.recs) if (r.role==='RB'&&r.who){ const w=r.who=JSON.parse(JSON.stringify(r.who)); w.ovr=ov; for (const k in w.rat) w.rat[k]=ov; w.tr=null; w.trait=null; w.traits=null; } for (const d of P.def) if (d.who){ const w=d.who=JSON.parse(JSON.stringify(d.who)); w.ovr=74; for (const k in w.rat) w.rat[k]=74; } snap(P); let n=0, nj=0; const h=1/120;
          while (P.phase!=='dead'&&n++<120*14){ zHT+=8.33; step(P,h); if (P.phase==='run'&&P.carrier&&n%3===0){ const c=P.carrier; if (P.handoffT!=null&&P.t-P.handoffT<0.9){ P.input.steer=null; continue; } let ax=0,ay=1,nr=99,nd=null; for (const d of P.def){ if (d.stumble>0) continue; const dx=c.x-d.x,dy=d.y-c.y,dd=hyp(dx,dy); if (dd<nr){ nr=dd; nd=d; } if (dy<-1||dd>8) continue; const w=1/Math.max(1,dd*dd); ax+=Math.sign(dx||1)*w*6; ay-=w*1.2; } if (c.x<3) ax+=1; if (c.x>CFG.fieldW-3) ax-=1; ay=Math.max(0.5,ay); const m=hyp(ax,ay); P.input.steer={x:ax/m,y:ay/m}; if (jk&&!P.gp&&nr>1.8&&nr<3&&nd.y>c.y) juke(P,Math.sign(c.x-nd.x)||1); } }
          const r=P.result; if (!r) continue; const k=ov+(jk?' juke':''); (zR[k]=zR[k]||[]).push([(r.type==='td'?100:r.spot)-35,P.broke||0,P.ankles||0]); } }; return [inf&&inf.who&&JSON.stringify(inf.who.rat),zD]; }"""))
    t=time.time()
    while time.time()-t<SECS: g.evaluate("zB(3000)")
    R=g.evaluate("zR")
    for k in sorted(R):
        L=R[k]; n=len(L); y=sorted(x[0] for x in L); br=[x[1] for x in L]; print(f"  {LAB:5}{k:8} n {n} yds {sum(y)/n:5.2f} median {y[n//2]:5.2f} broken/run {sum(br)/n:.2f}  any {sum(b>0 for b in br)/n:.0%} 2+ {sum(b>1 for b in br)/n:.1%} 3+ {sum(b>2 for b in br)/n:.1%}  20yd+ {sum(v>=20 for v in y)/n:.1%} ankles {sum(x[2] for x in L)/n:.2f}")
    print(er[:3]) if er else None; b.close()
sv.kill()
