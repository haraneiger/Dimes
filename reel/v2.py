# second cut of the edit, on a file that already has the first: sound that always plays, a scoreboard on every play, losses told properly. Run once.
import sys
p=sys.argv[1]; s=open(p,encoding='utf8').read()
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:90],s.count(a)); s=s.replace(a,b)
# ---- sound: the edit is a video, so only the main sound switch mutes it. The crowd bed goes quiet under it.
i=s.index("  try{ X.buf=MUS.on&&SND.on?await"); j=s.index("edRoll(); return true; }",i)
s=s[:i]+"""  if (SND.on&&!EDL.buf[ed.track]){ const d=document.createElement('div'); d.className='edLd'; d.textContent='Cutting your edit…'; el.appendChild(d); try{ await Promise.race([edTune(ed.track),new Promise(r=>setTimeout(r,6000))]); }catch(e){ console.error(e); } d.remove(); } if (EDX!==X) return false; await """+s[j:]
r("function edRoll(){ const X=EDX; if (!X||!X.ed) return; edHush();","async function edRoll(){ const X=EDX; if (!X||!X.ed) return; edHush(); X.st='load'; if (AC&&AC.state!=='running') try{ await Promise.race([AC.resume(),new Promise(r=>setTimeout(r,500))]); }catch(e){} if (EDX!==X) return; X.buf=SND.on?EDL.buf[X.ed.track]:null; if (crowdG&&AC) crowdG.gain.setTargetAtTime(0.0001,AC.currentTime,0.12);")
r("X.st='run'; X.i=0;","X.st='run'; X.i=0; X.ac=-1; X.still=0;")
r("g.gain.value=0.62;","g.gain.value=0.85;")
r("if (X.t0!=null&&AC) X.b=(AC.currentTime-X.t0)/EB; else X.b+=dt/EB;","if (X.t0!=null&&AC){ if (AC.currentTime===X.ac) X.still+=dt; else X.still=0; X.ac=AC.currentTime; if (X.still>1.2) X.t0=null; } if (X.t0!=null) X.b=(AC.currentTime-X.t0)/EB; else X.b+=dt/EB;")
r("""e[1]==='hit'?SFX.thud&&SFX.thud(0.55):e[1]==='roar'?SFX.cheer&&SFX.cheer(1):e[1]==='groan'?SFX.groan&&SFX.groan(0.8):edWhoosh();""","""if (X.t0!=null) e[1]==='hit'?SFX.thud(0.45):e[1]==='roar'?SFX.cheer(0.45):e[1]==='wh'?edWhoosh():0;""")
r("exponentialRampToValueAtTime(0.14,t+0.12)","exponentialRampToValueAtTime(0.07,t+0.12)")
r("{ const _t=toPresnap; toPresnap=function(){ if (rpLive()) rpOpen();","{ const _t=toPresnap; toPresnap=function(){ if (rpLive()){ rpOpen(); if (G.qtr>=4&&AC&&SND.on&&!EDL.pre){ EDL.pre=1; setTimeout(async()=>{ for (const k of ['hype','clutch','loss']) try{ await edTune(k); }catch(e){ console.error(e); } },400); } }")
r("  #edx .edBt{position:absolute;","  #edx .edLd{position:absolute;inset:0;display:grid;place-items:center;color:#ffd84a;font:400 18px Bungee,sans-serif}\n  #edx .edBt{position:absolute;")
# ---- a small scoreboard on every play, so you always know where in the game you are
r("  for (const x of ed.txt) if (b>=x.b&&b<x.e)","  if (s.c&&s.c.q&&s.c.sc) edBug(g,ed,s,b,sh);\n  for (const x of ed.txt) if (b>=x.b&&b<x.e)")
r("sh.yd=edFoc(s.c,ms)[1]-s.c.R.los;","sh.ms=ms; sh.yd=edFoc(s.c,ms)[1]-s.c.R.los;")
r("function eCopy(g){","""function edBug(g,ed,s,b,sh){ const c=s.c, k=ed.k, n=c.sc.slice(), pts=c.kind==='td'||c.six&&!c.bad||c.td?0:c.kind==='otd'||c.six?1:-1, hit=pts>=0&&c.R.dead!=null&&sh.ms>=c.R.dead-30; if (hit) n[pts]+=6; const t=['','1ST','2ND','3RD','4TH'][c.q]||'OT', w=330; eIn(g,EW/2,LS?EH*0.075:EH*0.085,()=>{ g.fillStyle='#070b18e0'; g.beginPath(); g.roundRect(-w/2,-27,w,54,12); g.fill(); g.lineWidth=3; g.strokeStyle=hit?'#ffe14a':k.c2; g.stroke(); const T=(s,x,f,col,al)=>eTxt(g,s,x,1,f,{flat:1,c:col,al,mw:90}); T(k.us.ab,-w/2+14,22,'#fff','left'); T(String(n[0]),-w/2+104,32,'#ffe14a'); T(t,0,20,'#9fb4e8'); T(String(n[1]),w/2-104,32,'#fff'); T(k.them.ab,w/2-14,22,'#fff','right'); }); }
function eCopy(g){""")
r("e:s.b1+9,y:LS?460","e:1e9,y:LS?460"); r("up=!LS&&EDX?0.925:1","up=!LS&&EDX?0.87:1")
# ---- which losses are a joke: only a hiding or a thrown-away lead. The rest get a proper edit.
r("else if (st.D<0){ // ----","else if (st.k==='bad'||st.k==='blown'){ // ----")
r("track='hype'; const best=","track='hype'; const lost=st.D<0, dn=st.E.find(e=>e.s[1]-e.s[0]>=Math.max(9,st.down*0.75))||st.dn, aft=c=>dn&&(c.q>dn.q||c.q===dn.q&&c.clk<=dn.c), arc=st.down>=9&&good.filter(c=>c.R&&aft(c)).length>=2; if (arc) for (let i=good.length-1;i>=0;i--) if (!aft(good[i])) good.splice(i,1);\n    const best=")
r("tie:['NOBODY\\nBLINKED']}[st.k]","tie:['NOBODY\\nBLINKED'],closeloss:['WE WENT\\nDOWN SWINGING','LEFT IT ALL\\nOUT THERE'],heart:['THAT CLOSE','LEFT IT ALL\\nOUT THERE'],loss:['KEEP\\nSWINGING','NOT DONE\\nYET']}[st.k]")
r("sh.push({b0:2,b1:4,card:'vs',fl:1}); man(4,6,st.k==='star'?star:hero,{fl:1}); tx.push({k:'slam',b:4.2,e:6,s:pick(H),y:1040,f:104});",
  "sh.push({b0:2,b1:4,card:'vs',fl:1,novs:arc?1:0}); if (arc) score(2.1,4,dn.s,{y:640,t:'down '+(dn.s[1]-dn.s[0])+' in '+QS(dn.q)}); man(4,6,st.k==='star'?star:hero,{fl:1}); tx.push({k:'slam',b:4.2,e:6,s:arc?'SO WHAT.':pick(H),y:1040,f:arc?150:104});")
r("st.D>0?'ON TO THE NEXT':{","st.D>0?'ON TO THE NEXT':{closeloss:'SO CLOSE',heart:'ONE PLAY AWAY',loss:'WE GO AGAIN',")
r("const four=R.slice(0,3), two=R.slice(3,7); four.sort((a,b)=>a.q-b.q);","const tm=(a,b)=>a.q-b.q||b.clk-a.clk, all=R.slice(0,7), nf=all.length>=7?3:all.length===6?2:all.length>=5?3:all.length===4?2:all.length, four=all.slice(0,nf), two=all.slice(nf).sort(tm); four.sort(tm);")
r("else if (st.k==='bad'||st.k==='blown'){ // ----","else if ((st.k==='bad'||st.k==='blown')&&(bad.filter(c=>c.R).length>=2||good.filter(c=>c.R).length<2)){ // ----")
r("bad:","bad:",0) if False else None
r("loss:['KEEP\\nSWINGING','NOT DONE\\nYET']}[st.k]","loss:['KEEP\\nSWINGING','NOT DONE\\nYET'],bad:['WE STILL\\nCOOKED'],blown:['WE STILL\\nCOOKED']}[st.k]")
r("loss:'WE GO AGAIN',","loss:'WE GO AGAIN',bad:'WE GO AGAIN',blown:'WE GO AGAIN',")
r("peak(28,best,[QN(best.q),","peak(28,best,[lost?'still swinging':'watch this',")
r("const best=(st.k==='defense'","const lastTD=arc?good.filter(c=>c.R&&(c.kind==='td'||c.td)).sort((a,b)=>b.q-a.q||a.clk-b.clk)[0]:null, best=lastTD||(st.k==='defense'")
r("LS?1.2:0.655*up)*EH+(1-eOut(u/0.4))*EH*0.25,(LS?10.4:5.7)*z,L?'0':'1'","LS?1.2:0.655*up)*EH+(1-eOut(u/0.4))*EH*0.25,(LS?10.4:5.7)*z,L||s.sc[0]<s.sc[1]?'0':'1'")
i=s.index("for (const c of four){ if (c.R) good4(8+4*n"); j=s.index("if (!n){ const O=tds",i)
s=s[:i]+"const bl=all.slice(0,nf+two.length-two.length%2).sort(tm).map(c=>[c]); for (let z=0;z<Math.floor(two.length/2);z++){ let m=-1,v=1e9; for (let i=0;i+1<bl.length;i++) if (bl[i].length===1&&bl[i+1].length===1&&bl[i][0].score+bl[i+1][0].score<v){ v=bl[i][0].score+bl[i+1][0].score; m=i; } if (m<0) break; bl.splice(m,2,[bl[m][0],bl[m+1][0]]); } for (const x of bl.slice(0,5)){ const b=8+4*n; if (x[1]){ good2(b,x[0]); good2(b+2,x[1],{cam:cam2()}); } else if (x[0].R) good4(b,x[0],{fl:1}); else kick(b,b+4,x[0]); n++; }\n    "+s[j:]   # in the order they happened; the two smallest neighbours share a bar
# ---- their touchdowns, twice at most and never the same line
r("s:f.kind==='int'?'DIME!!!':f.kind==='otd'?'GOT HIM!!!':'HERE WE GO'","s:f.kind==='int'?'DIME!!!':f.kind==='otd'?'EASY TACKLE':'HERE WE GO'")
r("f.kind==='otd'?'nobody had him'","f.kind==='otd'?'never mind'")
r("const restB=bad.filter(c=>c!==f&&!(c.score<2.4))","const oc=[\"defense wins\\nchampionships\",\"anyone want to\\ntackle him\"], cnt={}, restB=bad.filter(c=>c!==f&&!(c.score<2.4)&&(cnt[c.kind]=(cnt[c.kind]||0)+1)<=2)")
r("c.kind==='otd'?'defense wins\\nchampionships'","c.kind==='otd'?oc.shift()||'again'")
r("c.kind==='int'?'he learned from it':c.kind==='otd'?oc","c.kind==='int'?(cnt.ic?'any day now':(cnt.ic=1,'he learned from it')):c.kind==='otd'?oc")
# ---- no line twice in one edit
r("last=S2[S2.length-1]; last.b1=last.b0+12;","last=S2[S2.length-1], said=new Set(); last.b1=last.b0+12; for (let i=0;i<T2.length;i++){ const x=T2[i]; if (x.k==='cap'||x.k==='slam'&&!/^(GOOD|TOUCHDOWN|WAIT|FOR|IT)$/.test(x.s)){ const v=x.k+x.s; if (said.has(v)) T2.splice(i--,1); else said.add(v); } }")
open(p,'w',encoding='utf8').write(s); print('v2 in')
