from playwright.sync_api import sync_playwright
# a pretend iPhone home-screen app. The page is really 343 tall as far as layout goes; the number iOS reports follows how tall the page makes itself
FAKE="""Object.defineProperty(Navigator.prototype,'standalone',{get:()=>true,configurable:true}); for (const [k,v] of [['width',390],['height',844]]) Object.defineProperty(Screen.prototype,k,{get:()=>v,configurable:true});
const D=Object.getOwnPropertyDescriptor(window,'innerHeight'); window.__h=343; Object.defineProperty(window,'innerHeight',{configurable:true,get:()=>window.__h});
if (%s) addEventListener('DOMContentLoaded',()=>setInterval(()=>{ const t=document.documentElement.classList.contains('appfix')?390:343; if (t!==window.__h){ window.__h=t; window.dispatchEvent(new Event('resize')); } },80));"""
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"])
    for f in ('o.html','n.html'):
        for loop in ('true','false'):
            c=b.new_context(viewport={"width":844,"height":343}); c.add_init_script(FAKE%loop); pg=c.new_page(); er=[]; pg.on("pageerror",lambda e: er.append(str(e)[:200])); pg.goto("file:///tmp/t/"+f); pg.wait_for_timeout(1500)
            print(f,'iOS changes its answer' if loop=='true' else 'iOS stays wrong',pg.evaluate("""()=>new Promise(r=>{ const hs=[]; let n=0,ca=0,last=null; const t0=performance.now(), f=()=>{ const h=$('wrap').clientHeight; if (last!==null&&h!==last) n++; last=h; if (!hs.includes(h)) hs.push(h); performance.now()-t0<5000?requestAnimationFrame(f):r({heights:hs,jumps:n,H,innerHeight}); }; f(); })"""),er[:2]); c.close()
    # turning the phone, real resizes, and an ordinary browser
    c=b.new_context(viewport={"width":390,"height":844}); c.add_init_script(FAKE.split("const D")[0]); pg=c.new_page(); pg.goto("file:///tmp/t/n.html"); pg.wait_for_timeout(1500); o=[]
    for w,h in ((390,844),(844,343),(844,390),(844,343),(390,797),(844,390)): pg.set_viewport_size({"width":w,"height":h}); pg.wait_for_timeout(900); o.append([w,h,'->']+pg.evaluate("[$('wrap').clientWidth,$('wrap').clientHeight,W,H]"))
    print('turning',o); c.close()
    c=b.new_context(viewport={"width":844,"height":390}); pg=c.new_page(); pg.goto("file:///tmp/t/n.html"); pg.wait_for_timeout(1500); o=[]
    for w,h in ((844,340),(844,390),(932,430)): pg.set_viewport_size({"width":w,"height":h}); pg.wait_for_timeout(900); o.append([w,h,'->']+pg.evaluate("[$('wrap').clientWidth,$('wrap').clientHeight,W,H]"))
    print('browser',o); b.close()
