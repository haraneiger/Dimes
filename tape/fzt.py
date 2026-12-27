from playwright.sync_api import sync_playwright
import json,sys,base64,subprocess
R='/home/claude/dimes/reel/'; C=json.load(open(R+'clips21.json'))+[]
for c in json.load(open(R+'clips54.json')): C.append(c)
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"]); pg=b.new_page(viewport={"width":844,"height":390}); er=[]; pg.on("pageerror",lambda e: er.append(str(e.stack)[:300])); pg.on("console",lambda m: er.append(m.text[:300]) if m.type=='error' and 'version' not in m.text and 'ERR_F' not in m.text else None); pg.goto("file:///tmp/t/n.html"); pg.wait_for_timeout(2500)
    pg.evaluate("""()=>{localStorage.setItem('dime.tutDone','1');PW_OFF=true;const S=newSeason('BUF',21);SEASON=S;S.slot=1;clAttach(S);S.pws=S.year;pwEnsure(S);SZ.modal=null;SZ.propsGo=true;szShow('hub');ACT.play()}"""); pg.wait_for_timeout(1500); pg.evaluate("CLS&&CLS.end()"); pg.wait_for_function("$('toss').style.display==='flex'"); pg.wait_for_timeout(2500)
    pg.evaluate("""C=>{ window.requestAnimationFrame=()=>0; const S=SEASON, L=S.rosters.BUF.list, D=S.rosters[MATCH.them.ab].list, by=j=>L.find(p=>p.job===j)||L.find(p=>p.pos===j); let sd=1; const r=()=>{ sd=(sd*16807)%2147483647; return sd/2147483647; }; window.RR=r;
      window.mk=()=>{ const tl=[[0,0,1,0]], clips=[], kicks=[]; let u=0,t=0; const n=Math.floor(r()*12), bias=r(), pool=C.map(c=>({...c})); const QL=180; let tm=[]; for (let i=0;i<n;i++) tm.push(r()); tm.sort(); const at=x=>[1+Math.min(3,Math.floor(x*4)),Math.round(QL*(1-(x*4)%1))];
        const take=(kind)=>{ const o=pool.filter(c=>c.kind===kind&&!c._u); if (!o.length) return null; const c=o[Math.floor(r()*o.length)]; c._u=1; return c; };
        for (const x of tm){ const [q,k]=at(x), us=r()<bias, fg=r()<0.35; if (us){ if (fg){ const y=20+Math.floor(r()*38); kicks.push({kind:'fg',good:1,y,sc:[u,t],q,clk:k,score:1.6+Math.max(0,y-40)/8}); u+=3; tl.push([u,t,q,k]); } else { const c=take('td'); if (c&&r()<0.8) clips.push({...c,_u:0,bad:undefined,sc:[u,t],q,clk:k,pass:1}); u+=6; tl.push([u,t,q,k]); u+=1; tl.push([u,t,q,k]); } } else { t+=fg?3:7; tl.push([u,t,q,k]); } }
        const m=Math.floor(r()*7); for (let i=0;i<m;i++){ const c=take(['int','sack','ankles','long','int','sack'][Math.floor(r()*6)]); if (!c) continue; const [q,k]=at(r()); const l=tl.filter(e=>e[2]<q||e[2]===q&&e[3]>=k).pop()||tl[0]; let kd=c.kind, bad=c.bad; if (/int|sack/.test(kd)&&r()<0.5){ kd='d'+kd; bad=undefined; c.R={...c.R,sw:1}; } const w=D.find(p=>p.short===(c.D||c.P)); clips.push({...c,_u:0,kind:kd,bad:bad?1:undefined,P:c.D||c.P,id:kd==='int'?(r()<0.5?'x':'y'+i):c.hero,y:Math.abs(Math.round(c.y)),sc:[l[0],l[1]],q,clk:k}); }
        const po=r()<0.15?Math.floor(r()*4):null; let fin=[u,t]; if (po!=null&&u===t) fin=r()<0.5?[u+3,t]:[u,t+3]; const st={ryd:Math.floor(r()*170),rtd:Math.floor(r()*4)}, p=by('RB');
        return {S,M:{...MATCH},g:null,po,wk:Math.floor(r()*17),us:teamBy('BUF'),them:teamBy(MATCH.them.ab),clips:clips.map(c=>{ const {_u,path,...z}=c; return z; }),tl,kicks,pog:n+m?{p,ln:'12 carries, '+st.ryd+' yards',s:st}:null,stat:()=>'',fin,art:[ART.pgTeam,ART.pgSwap,ART.carryD,ART.puntD]}; }; window.EG=document.createElement('canvas').getContext('2d'); }""",C)
    out=pg.evaluate("""()=>{ const bad=[],len=[],N={}; window.KEEP={}; edLay(1384,640); for (let i=0;i<1500;i++){ const T=mk(); T.okicks=[]; T.clips.forEach(c=>{ if (c.kind==='int'||c.kind==='sack') c.bad=1; }); let d; try{ d=edBuild(T); }catch(e){ bad.push(i+' THROW '+String(e.stack).slice(0,300)); continue; } len.push((d.beats)*EB); N[d.plan.length]=(N[d.plan.length]||0)+1; const key=d.plan.length>=9?'long':d.plan.length>=4?'mid':'short'; (KEEP[key]=KEEP[key]||[]).push(T); const B=m=>bad.push(i+' '+m);
        let p=0; for (const s of d.shots){ if (Math.abs(s.b0-p)>0.02) B('gap'); p=s.b1; if (s.map) for (let z=0;z<s.map.length;z++){ if (!Number.isFinite(s.map[z][0]+s.map[z][1])) B('nan'); if (z&&(s.map[z][0]<s.map[z-1][0]-1e-6||s.map[z][1]<s.map[z-1][1])) B('time runs back'); } }
        let l=-1; for (const x of d.plan){ if (x.t<l) B('out of order'); l=x.t; } const want=stScores(T.tl,T.fin).length, got=d.plan.filter(x=>x.e).length; if (want!==got) B('scores '+got+'/'+want); let a=[0,0]; for (const x of d.plan) if (x.e){ if (x.e.p[0]!==a[0]||x.e.p[1]!==a[1]) B('score jump'); a=x.e.s; } if (a[0]!==T.fin[0]||a[1]!==T.fin[1]) B('final');
        if (/undefined|NaN|null/.test(d.txt.map(x=>x.s+x.t+x.w).join())) B('undef '+d.txt.map(x=>x.s+'/'+x.t+'/'+x.w).find(z=>/undefined|NaN|null/.test(z))); } len.sort((a,b)=>a-b); return [N,'seconds: shortest/middle/longest',len[0].toFixed(0),len[750].toFixed(0),len[len.length-1].toFixed(0),'problems',bad.length,[...new Set(bad)].slice(0,8)]; }""")
    for o in out: print(o)
    # pictures: one of each story, landscape
    W=sys.argv[1] if len(sys.argv)>1 else ''
    if W:
        import os
        for k in W.split(','):
            n=pg.evaluate("""([k,ps])=>{ if (!KEEP[k]) return 0; const L=KEEP[k].filter(t=>t.clips.length>=3); window.TT=(L.length?L:KEEP[k])[0]; edLay(ps?720:1384,ps?1280:640); EG.canvas.width=EW; EG.canvas.height=EH; edStage(); window.DD=edBuild(TT); EDX={T:TT}; for (const t of [DD.k.us,DD.k.them]) pwLogo(EG,t,-99,-99,1,0); return DD.beats+2; }""",[k,len(sys.argv)>2]); pg.wait_for_timeout(500)
            if not n: print('none',k); continue
            N=24; fs=[]
            for i in range(N):
                x=0.7+(n-3)*i/(N-1); d=pg.evaluate("b=>{ window.performance.now=()=>b*400+5000; edIn(TT); try{ edFrame(EG,DD,b); } finally{ edOut(); } return EG.canvas.toDataURL('image/jpeg',0.8); }",x); f=f'/tmp/t/fz{i:02d}.jpg'; open(f,'wb').write(base64.b64decode(d.split(',')[1])); fs.append(f)
            subprocess.run(['montage']+fs+['-resize','440x' if len(sys.argv)<3 else '220x','-tile','4x' if len(sys.argv)<3 else '10x','-geometry','+3+3','-background','#222',f'/tmp/t/fzs_{k}.jpg']); print(k,pg.evaluate("[TT.fin,DD.beats*EB,DD.txt.map(x=>x.w+' '+x.s+' '+x.t)]"))
    print(er[:6]); b.close()
