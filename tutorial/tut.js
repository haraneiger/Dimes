// ======================= THE TUTORIAL: every lesson is first spelled out one thumb movement at a time, then tried for real; it ends with a touchdown =======================
const T_MORE=[['style','Throw styles'],['lob','Deep ball'],['pocket','Pocket moves'],['run','Run the ball'],['motion','Read the defense'],['fg','Field goals']], T_LESSONS=7;
const tKnown=()=>{ try{ return JSON.parse(localStorage.getItem('dime.tutX')||'[]'); }catch(e){ return []; } };
{ const old=Object.fromEntries(TUT_STEPS.map(s=>[s.id,s])), S=(id,o)=>Object.assign(old[id]||{id},o);
  const flickHow=()=>PASS_MODE==='hold'?'Pull back, then hold still until the ring turns <b style="color:#ff9a3c">orange</b>. Let go.':PASS_MODE==='auto'?'Aim at him and let go. The game floats it over for you.':'Aim at him, then <b>flick up</b> as you let go.';
  const main=[
    S('hi',{title:'Welcome to Dime',text:'We will go one step at a time, and the game waits for you. It ends with a touchdown.',btn:'Show me everything',btn2:'I know the basics'}),
    {id:'run1',les:1,title:'Run',drill:'co',full:1,base:'move',play:'slants'},
    S('move',{les:1,title:'Run',text:'Now run through the three <b style="color:#ffa94d">cones</b> with your <b>left thumb</b>. Slide it a little to jog, all the way to sprint.'}),
    {id:'thr1',les:2,title:'Throw',drill:'co',full:1,base:'still',play:'slants'},
    S('still',{les:2,title:'Throw',need:1,text:'Your turn. He runs out and stops. <b>Right thumb</b> down, <b>drag back</b>, ring on the marker, let go.',sub:n=>n?'Caught':'Complete one pass'}),
    {id:'lead1',les:3,title:'Lead him',drill:'co',full:1,base:'lead',play:'slants'},
    S('lead',{les:3,title:'Lead him',need:2,slow:0.6,text:()=>(TUT&&TUT.dn>0&&!TUT.dmiss)?'Again, with no marker. Throw to where he is <b>going</b>, not where he is.':'He is on the move now, so throw to where he is <b>going</b>. The marker shows you where.'}),
    {id:'jk1',les:4,title:'Make him miss',drill:'co',full:1,base:'juke',play:'slants'},
    S('juke',{les:4,title:'Make him miss',need:1,text:'Now at full speed. Run at him. When he turns <b style="color:#ffd84a">gold</b>, <b>flick your right thumb</b> up or down.',sub:n=>n?'Beat him':'Get past the gold line'}),
    {id:'lob1',les:5,title:'Lob it',drill:'co',full:1,base:'loft',play:'slants'},
    S('loft',{les:5,title:'Lob it',need:1,styles:false,text:()=>'He is in the way, so throw it over him. '+flickHow(),sub:n=>n?'Over the top':'Complete one lob'}),
    {id:'rules',les:6,title:'How it works',drill:'co',full:1,base:'field',play:'slants'},
    S('call',{les:6,title:'Call a play',text:()=>G.pbStep==='form'?'Before every play, you pick one. Tap <b>Short pass</b>.':'Now tap <b>Slants</b>.'}),
    S('snap',{les:6,title:'Snap it',text:'The dotted lines show where your receivers will run. Tap <b>SNAP</b>, bottom right, to start the play.'}),
    S('throw',{les:6,title:'Find the open man',keep:1,text:'<b>Right thumb</b> down, <b>drag back</b>, ring in front of a man with no defender near him, let go.'}),
    {id:'td',les:7,title:'Score',drill:'td',need:1,play:'slants',gesture:'pad',text:'Everything together. <b>Throw</b> it to him, <b>run right</b>, <b>flick</b> past the defender, then tap <b>DIVE</b>.',sub:n=>n?'Touchdown':'28 yards to go'},
    {id:'end',title:'You can play',menu:true,text:''} ];
  main[main.length-1].text=()=>TUT&&TUT.short?'Replay the basics, or pick one thing to practice.':tutRecap();
  const more=[
    S('style',{x:'style',title:'Throw styles',btn:'Try a bullet',text:'Pick how you throw a <b style="color:#ff9a3c">lob</b>. Anything else is a <b style="color:#6fe7ff">bullet</b>.<br><b>Flick:</b> flick up as you let go. <b>Auto:</b> the game decides.<br><b>Hold:</b> hold still until the ring turns orange.'}),
    S('zip',{x:'style',stop:true,title:'Fire a bullet',need:1,text:()=>'Now a safety jumps anything that hangs. '+BULLET_HOW[PASS_MODE],sub:n=>n?'Right on time':'Complete one bullet'}),
    S('lob',{x:'lob',stop:true,title:'Deep ball',text:()=>'Four men go deep. Drop a <b style="color:#ff9a3c">lob</b> on one of them. '+flickHow()}),
    S('pocket',{x:'pocket',stop:true,title:'Pocket moves',text:'<b>Left thumb</b> slides your quarterback away from the rush. Slide first, then throw. Push all the way to take off running.'}),
    S('run',{x:'run',stop:true,title:'Run the ball',text:'This one is a handoff. Steer the back with your <b>left thumb</b> into the gap.'}),
    S('motion',{x:'motion',stop:true,title:'Read the defense',text:'<b>Tap a receiver</b> before the snap to move him. If a defender follows, it is man coverage. If they just shift, it is zone.'}),
    S('fg',{x:'fg',stop:true,title:'Field goals',text:'Open <b>Special teams</b> and pick <b>Field goal</b>.'}) ];
  old.throw.judge=r=>r.caught?['Complete! That is the whole passing game.',true]:r.tries>=3?['Close enough. You will get plenty more in a game.',true]:r.sack?['Sacked. Let it go a little sooner.',false]:['Not this time. Lead him a bit more.',false];
  TUT_STEPS.length=0; TUT_STEPS.push(...main,...more); }
Object.assign(DRILL_TXT.move,{dead:'Out of bounds. Stay inside the white lines.'}); Object.assign(DRILL_TXT.still,{inc:'Missed him. Wait until your ring is on the marker, then let go.'}); Object.assign(DRILL_TXT.lead,{inc:'Not quite. Throw it in front of him.'}); DRILL_TXT.juke.hit='You left him behind!';
DRILL_TXT.td={hit:'TOUCHDOWN!',inc:'Missed him. Throw it in front of him.',tackled:'He got you. Flick when he turns gold.',out:'Out of bounds. Stay inside the white lines.',short:'Stopped short. Dive when you see DIVE!',ran:'Throw it first, then run.'};
const T_END=()=>TUT_STEPS.findIndex(s=>s.id==='end'), tStep=()=>TUT&&TUT_STEPS[TUT.i], tPlural=(n,a,b)=>n+' '+(n===1?a:b);
function tutRecap(){ const s=TUT.s||{}, a=s.att||0, L=[]; if (a) L.push('completed '+(s.cmp||0)+' of '+tPlural(a,'pass','passes')); if (s.beat) L.push('beat '+tPlural(s.beat,'defender','defenders')); if (s.td) L.push('scored under the lights'); const t=L.length>1?L.slice(0,-1).join(', ')+' and '+L[L.length-1]:L[0]; return t?'You '+t+'. Win games, earn money and build your stadium.':'Win games, earn money and build your stadium.'; }
function tutStamp(t,ok){ const el=$('tut'); if (!el||!t) return; const o=$('tStamp'); if (o) o.remove(); const d=document.createElement('div'); d.id='tStamp'; d.className=ok?'ok':'no'; d.textContent=t; $('wrap').appendChild(d); setTimeout(()=>d.remove(),1500); }
// ---- which light the lessons are in: a bright afternoon to learn, the night lights for the touchdown ----
const tutWin=w=>{ if (TUT&&TUT.win!==w){ TUT.win=w; try{ GX.skyAt=-1e9; clApply(); }catch(e){} } };
{ const _s=tutStart; tutStart=function(short){ document.body.classList.add('tutOn'); TUT={i:0,win:'SE'}; const r=_s.apply(this,arguments); TUT.win='SE'; TUT.s={att:0,cmp:0,beat:0,td:0}; if (short===true){ TUT.short=true; tutGo(T_END()); } return r; };
  const _g=tutGo; tutGo=function(i){ const c=TUT_STEPS[TUT.i]; if (TUT.xo&&c&&c.stop&&i===TUT.i+1){ try{ const k=tKnown(); if (!k.includes(c.x)) localStorage.setItem('dime.tutX',JSON.stringify([...k,c.x])); }catch(e){} TUT.xo=null; TUT.short=true; i=T_END(); }
    if (TUT.quick) while (TUT_STEPS[i].full) i++;
    const s=TUT_STEPS[i]; TUT.lastK=null; document.body.classList.toggle('tutDrill',!!(s.drill||s.menu||s.btn)); tutWin(s.id==='td'||s.id==='end'?'SN':'SE'); if (s.menu){ TUT.i=i; tutField({los:30,down:1,fd:40,book:false}); try{ localStorage.setItem('dime.tutDone','1'); }catch(e){} } return _g.call(this,i); };
  const _e=tutEnd; tutEnd=function(to){ document.body.classList.remove('tutOn','tutDrill'); const o=$('tStamp'); if (o) o.remove(); $('dvBtn').classList.remove('tutGlow'); banner(null); const r=_e.call(this,to===true); try{ clApply(); }catch(e){} if (to==='season') ACT.newseason(); return r; }; }
// ---- the last lesson: catch, juke, dive, touchdown ----
{ const _d=drillSetup; drillSetup=function(s){ if (s.drill==='co') return coSetup(s,_d,0); if (s.drill!=='td'){ _d.apply(this,arguments); if (s.drill==='move'&&P.drill) P.drill.cones.forEach((q,i)=>{ q.x=CFG.mid+[-5,6,-6][i]; q.y=P.los+[8,16,25][i]; }); return; }
    tutField({los:72,down:1,fd:82}); const D=P.drill={kind:'td',st:'go'}, M=CFG.mid; for (const o of P.ol) o.link=null; snap(P); $('calls').style.display='none';
    const rec=P.recs.find(r=>r.role==='X')||P.recs.find(r=>r.role!=='RB'), d=P.def.find(q=>q.role==='S')||P.def[0], e=P.def.find(q=>q!==d&&q.role==='CB')||P.def[1]; P.recs=[rec]; P.ol=[]; P.def=[d,e];
    const sd=rec.x<M?1:-1; rec.x=M-sd*10; rec.y=P.los; rec.vx=rec.vy=0; rec.hist=[]; rec.improv=false; rec.R=routeBuild(rec.x,rec.y,5.8,{pts:[[0,5],[sd*30,9]]}); D.hold=[[d,M+sd*1,P.los+17],[e,M+sd*21,99]]; for (const [q,x,y] of D.hold){ q.x=x; q.y=y; q.vx=q.vy=0; q.stumble=0; q.walk=false; q.shedT=0; q.bite=null; q.missed=false; q.mode='pursue'; if (!isFinite(q.angle)) q.angle=0.9; } P.qb.hasBall=true; P.slow=0; };
  const _t=drillTick; drillTick=function(s){ const D=P.drill; if (!D) return; if (D.co&&D.st==='go') return coTick(D,s); if (D.st==='go'&&P.recs[0]&&(P.phase==='live'||P.phase==='air')) tutAim(D);
    if (D.kind!=='td'||D.st!=='go'){ const b=D.st; _t.apply(this,arguments); if (TUT&&P.drill===D&&b==='go'&&D.st==='wait'&&D.kind!=='move') tutCount(D); return; }
    for (const [q,x,y] of D.hold) if (!isFinite(q.x)||!isFinite(q.y)||!isFinite(q.vx)||!isFinite(q.vy)){ q.x=x; q.y=y; q.vx=q.vy=0; }
    const T=DRILL_TXT.td, c=P.carrier, [d,e]=P.def, still=q=>{ const h=D.hold.find(x=>x[0]===q); q.x=h[1]; q.y=h[2]; q.vx=q.vy=0; };
    if (P.phase==='live'||P.phase==='air'){ if (d) still(d); if (e) still(e); }
    if (P.phase==='run'){ if (c===P.qb){ endPlay(P,{type:'tackle',spot:c.y,big:'',sub:''}); bannerShown=true; return drillDone(false,T.ran); } if (!D.ct) D.ct=1; const m=hyp(c.x-d.x,c.y-d.y), cl=((c.x-d.x)*(d.vx-c.vx)+(c.y-d.y)*(d.vy-c.vy))/(m||1); D.inRange=d.stumble<=0&&!D.beat&&m>=CFG.jukeMin&&m<=CFG.jukeMax&&cl>CFG.closingMin; D.near=m<7&&d.stumble<=0&&!D.beat; if (d.stumble>0) D.beat=true; if (c.y<92&&e) still(e); D.dive=c.y>96.4&&!P.dv; $('dvBtn').classList.toggle('tutGlow',D.dive); }
    if (P.phase==='dead'){ $('dvBtn').classList.remove('tutGlow'); D.dive=false; const r=P.result||{}; if (r.type==='td'){ drillDone(true,T.hit); D.at+=2300; TUT.s.td=1; tutCount(D); return; } bannerShown=true; banner(null); drillDone(false,/OUT OF/.test(r.big||'')?T.out:!D.ct?T.inc:P.result&&P.result.spot>95?T.short:T.tackled); tutCount(D); } };
  const _r=drillDone; drillDone=function(ok,msg){ const k=P.drill.kind, r=_r.apply(this,arguments); if (k!=='td') tutStamp(ok?({move:'NICE RUN',still:'CAUGHT!',lead:'IN STRIDE!',loft:'OVER THE TOP!',zip:'BULLET!',juke:'ANKLES!'})[k]:'TRY AGAIN',ok); if (ok&&k!=='td'){ SFX.cheer(0.7); SFX.chime&&SFX.chime(); confetti(26,['#ffd84a','#5ee08a','#ffffff']); buzz(20); } return r; }; }
function tutCount(D){ if (!TUT||!TUT.s) return; const s=TUT.s, thr=D.kind!=='juke'; if (thr&&(P.stats_att||P.caught)){ s.att++; if (P.caught) s.cmp++; } if (D.beat) s.beat++; }
// ---- where the ball should go: a marker that knows where he'll be when it gets there ----
function tutAim(D){ const r=P.recs[0]; D.tg=null; if (!r||P.phase!=='live'||!TUT) return; const lob=D.kind==='loft', arc=lob?0.9:0.12; let T=0.8, q=r; for (let i=0;i<4;i++){ q=predictRec(P,r,T); const d=Math.max(3,hyp(q.x-P.qb.x,q.y-P.qb.y)); T=Math.max(0.25,d/flightSpeed(d,arc)); } const show=D.co?!!(D.co[D.k]||{}).aim:D.kind!=='lead'||TUT.dn<1||TUT.dmiss>0; const a=P.input.aim; D.tg={x:q.x,y:q.y,show,on:!!a&&hyp(a.x-q.x,a.y-q.y)<1.9}; if (D.tg.on&&!D.was&&show) buzz(8); D.was=D.tg.on; }
{ const _t=tutDraw; tutDraw=function(){ _t.apply(this,arguments); const D=P.drill, s=tStep(); if (!D||!s||!s.drill||D.st!=='go') return; const now=performance.now()/1000, say=(t,X,Y,c,z=17)=>{ cx.font='400 '+z+'px Bungee, sans-serif'; cx.textAlign='center'; cx.lineJoin='round'; cx.lineWidth=5; cx.strokeStyle='#0b1020'; cx.strokeText(t,X,Y); cx.fillStyle=c; cx.fillText(t,X,Y); cx.textAlign='left'; };
    const g=D.tg; if (g&&g.show&&P.phase==='live'){ const p=proj(g.y,g.x), k=g.on?1:1+0.12*Math.sin(now*6), R=1.9*p.s*k, c=g.on?'#5ee08a':'#ffd84a'; cx.save(); cx.lineWidth=g.on?5:3.5; cx.strokeStyle=c; cx.fillStyle=g.on?'rgba(94,224,138,.28)':'rgba(255,216,74,.14)'; if (!g.on) cx.setLineDash([9,6]); cx.beginPath(); cx.ellipse(p.X,p.Y,R,R*0.42,0,0,7); cx.fill(); cx.stroke(); cx.setLineDash([]); if (!(D.co&&g.on)) say(g.on?(D.kind==='loft'&&PASS_MODE==='flick'?'FLICK UP!':D.kind==='loft'&&PASS_MODE==='hold'?'HOLD, THEN LET GO':'LET GO!'):'AIM HERE',p.X,p.Y+R*0.42+20,c); cx.restore(); }
    const c=P.carrier; if (c&&P.phase==='run'&&(D.kind==='juke'||D.kind==='td')){ const p=proj(c.y,c.x), d=P.def[0]; cx.save(); if (D.kind==='td'&&d&&!D.beat) gcircle(d.y,d.x,D.inRange?2.2:3.2,D.inRange?'#ffd84a':'#ffffff66',D.inRange?4:2); if (D.dive) say('DIVE!',p.X,p.Y-3.0*p.s,'#ffd84a',24); else if (D.inRange&&!D.co) say('FLICK!',p.X,p.Y-3.0*p.s,'#ffd84a',24); else if (D.kind==='td') say('RUN \u2192',p.X,p.Y-3.0*p.s,'#ffffff',18); cx.restore(); }
    if (D.co){ if (D.kind==='lead'&&g&&g.show&&P.phase==='live'&&P.recs[0]){ const a=proj(P.recs[0].y,P.recs[0].x), b=proj(g.y,g.x), w=(performance.now()/40)%14; cx.save(); cx.strokeStyle='#ffffff'; cx.lineWidth=3; cx.setLineDash([8,6]); cx.lineDashOffset=-w; cx.beginPath(); cx.moveTo(a.X+10,a.Y); cx.lineTo(b.X,b.Y); cx.stroke(); cx.restore(); } coDraw(D,say); } }; }
// in a lesson a well-timed move always works: he learns the timing here and the odds later
{ const _j=juke; juke=function(P_,dir){ const D=P_.drill, ok=TUT&&D&&(D.kind==='juke'||D.kind==='td')&&D.inRange, r=_j.apply(this,arguments); if (r&&ok){ const d=P_.def[0]; if (d.stumble<=0){ d.stumble=CFG.stumble; P_.fx=P_.fx.filter(f=>f.text!=='HE READ IT'); P_.slow=0.35; P_.ankles=1; fx(P_,P_.carrier.x,P_.carrier.y+1.5,'ANKLES!','#ffd84a',20); buzz(25); } D.beat=true; } return r; };
  const _s=tutSlow; tutSlow=function(){ const s=tStep(), D=P.drill; if (D&&D.co&&D.st==='go'){ const c=D.co[D.k]||{}; return P.phase==='air'?0.8:c.fz?0.0015:c.sl||1; } if (s&&s.drill==='td'&&TUT.st==='run'&&D&&D.st==='go'){ if (P.phase==='run') return D.dive?0.3:D.inRange?0.13:D.near?0.55:1; return P.phase==='live'?0.8:1; } if (s&&s.drill==='juke'&&D&&D.st==='go'&&D.inRange) return 0.13; return _s.apply(this,arguments); }; }   // everything nearly stops while the flick is there to be made
const tutDive=()=>!!(TUT&&P.drill&&P.drill.kind==='td'&&P.drill.dive);
// ---- the card ----
tutRender=function(){ const el=$('tut'); if (!el||!TUT) return; const s=TUT_STEPS[TUT.i], D=P.drill||{}, need=s.need||1; let text=D.co?coText(D):typeof s.text==='function'?s.text():s.text; const co=D.co&&D.st==='go'?D.co[D.k]||{}:null; const snapNow=TUT.st==='run'&&P.phase==='presnap'&&(s.needSnap||(s.id==='motion'&&P.motion))&&!G.pbOpen;
  if (snapNow&&!TUT.msg&&!(s.phase&&s.phase.presnapMoved&&P.motion)) text+=' <b class="tsub">Tap SNAP to start.</b>'; if (TUT.msg) text=TUT.msg; else if (s.phase){ const k=(s.phase.presnapMoved&&P.phase==='presnap'&&P.motion)?'presnapMoved':P.phase; if (s.phase[k]) text=s.phase[k]; } if (TUT.st==='run'&&s.nudge){ const q=s.nudge(); if (q) text=q; }
  const prog=D.co?(TUT.msg||D.co.length<2?'':'<div class="tst">'+D.co.map((_,j)=>'<i class="'+(j<D.k?'d':j===D.k?'c':'')+'"></i>').join('')+'</div>'):s.drill?'<div class="tprog">'+(need>1?Array.from({length:need},(_,j)=>'<i class="'+(j<(TUT.dn||0)?'on':'')+'"></i>').join(''):'')+'<span>'+s.sub(Math.min(TUT.dn||0,need))+'</span></div>':'';
  const showG=D.co?false:s.drill?(D.st==='go'&&(s.gesture==='pad'?P.phase==='live':s.gesture==='flick'?!!(D.inRange||D.near):P.phase==='run')):TUT.st==='run'&&s.gesture&&!TUT.msg&&(s.gesture!=='pad'&&s.gesture!=='stick'||P.phase==='live')&&(s.gesture!=='steer'||P.phase==='run')&&(s.gesture!=='tapRec'||(P.phase==='presnap'&&!P.motion))&&(s.gesture!=='meter'||(P.phase==='kick'&&P.kick&&P.kick.st==='aim'));
  let ges=s.gesture; if (s.drill==='td'&&P.phase==='run') ges=D.inRange||D.near?'flick':'steer'; if (s.drill==='juke'&&!(D.inRange||D.near)&&P.phase==='run') ges='steer'; const G_=showG||(s.drill==='juke'||s.drill==='td')&&D.st==='go'&&P.phase==='run'&&!D.beat&&!D.co;
  const mode=s.drill?'drill':G.pbOpen?'book':(TUT.st==='run'&&!s.btn&&!s.menu&&(['live','air','run','ret','fum'].includes(P.phase)||(P.kick&&P.phase!=='dead'&&P.phase!=='presnap')))?'live':'full', side=(s.gesture==='stick'||s.gesture==='steer'||(P.phase==='run'&&s.gesture!=='flick'))?'l':'r', fresh=TUT.drawn!==TUT.i; TUT.drawn=TUT.i; el.className='m-'+mode+(s.menu?' menu':'')+(s.id==='hi'?' hi':'')+(s.drill==='td'&&TUT.ok===true?' party':'')+(D.co?' coach':'')+(s.keep&&!TUT.msg?' keep':''); const kn=tKnown();
  el.innerHTML='<div class="tcard'+(fresh?' enter':'')+(TUT.ok===true?' good':TUT.ok===false?' miss':'')+'">'+(s.les?'<div class="tseg">'+Array.from({length:T_LESSONS},(_,j)=>'<i class="'+(j+1<s.les?'d':j+1===s.les?'c':'')+'"></i>').join('')+'</div>':'')
    +'<div class="ttop">'+(s.les?'<span class="tstep">'+s.les+' of '+T_LESSONS+'</span>':s.x?'<span class="tstep">Practice</span>':'')+'<span class="ttl">'+(s.menu&&TUT.short?'Practice':s.title)+'</span>'+(s.menu||s.x||s.id==='hi'?'':'<button class="tnx">Skip step</button>')+'<button class="tskip">'+(s.menu?'Home':s.x?'Back':'Exit')+'</button></div><div class="ttx">'+text+prog+'</div>'+(s.styles?styleChips():'')
    +(s.btn&&TUT.st==='run'?'<div class="tbtns"><button class="tgo">'+s.btn+'</button>'+(s.btn2?'<button class="tgo2" data-t="fast">'+s.btn2+'</button>':'')+'</div>':'')
    +(s.menu?'<div class="tbtns">'+(TUT.short?'<button class="tgo" data-t="again">Replay the basics</button><button class="tgo2" data-t="quick">Quick game</button>':'<button class="tgo" data-t="season">Start a season</button><button class="tgo2" data-t="quick">Quick game</button>')+'</div><div class="tmore">'+(TUT.short?'':'<span>Practice more</span>')+T_MORE.map(([k,n])=>'<button data-x="'+k+'" class="'+(kn.includes(k)?'dn':'')+'">'+(kn.includes(k)?'&#10003; ':'')+n+'</button>').join('')+'</div>':'')+'</div>'
    +(co&&co.btn?'<div class="tbtns one"><button class="tgo" data-t="co">Next</button></div>':'')+'<div class="tpill s-'+side+'">'+text+'</div>'+(G_?'<div class="tgest g-'+ges+'"><i></i>'+(ges==='steer'||ges==='stick'?'<em class="l">left thumb</em>':ges==='flick'?'<em class="r">flick right thumb</em>':'')+'</div>':'');
  el.style.display='block'; const q=(c,f)=>el.querySelectorAll(c).forEach(b=>b.onclick=e=>{ e.stopPropagation(); f(b); }); q('.tskip',()=>s.x?(TUT.xo=null,TUT.short=true,tutGo(T_END())):tutEnd(false)); q('.tstyle button',b=>{ setPassMode(b.dataset.m); tutRender(); });
  q('.tbtns button',b=>{ const t=b.dataset.t; SFX.click&&SFX.click(); if (t==='season') return tutEnd('season'); if (t==='quick') return tutEnd(true); if (t==='again'){ TUT.short=false; TUT.quick=false; TUT.s={att:0,cmp:0,beat:0,td:0}; return tutGo(0); } if (t==='co') return coNext(P.drill); TUT.quick=t==='fast'; tutGo(TUT.i+1); }); q('.tnx',()=>{ TUT.msg=null; TUT.ok=null; tutGo(TUT.i+1); }); q('.tmore button',b=>{ TUT.xo=b.dataset.x; tutGo(TUT_STEPS.findIndex(z=>z.x===TUT.xo)); });
  document.querySelectorAll('.tutGlow').forEach(e=>{ if (e.id!=='dvBtn') e.classList.remove('tutGlow'); }); if (s.glow&&TUT.st==='run'){ const t=s.glow(); if (t) t.classList.add('tutGlow'); } else if (snapNow) $('snap').classList.add('tutGlow'); };
ACT.howto=()=>tutStart(TUT_DONE());
{ const o=$('helpBtn').onclick; $('helpBtn').onclick=function(){ o.apply(this,arguments); $('help').scrollTop=0; }; }
// ---- somebody's first time: ask once, before a season or a game, and never again ----
{ const gate=k=>{ const _f=ACT[k]; ACT[k]=function(v){ let asked=TUT_DONE(); try{ asked=asked||!!localStorage.getItem('dime.tutAsk')||!!SEASON||!!liveBtn()||[1,2,3].some(n=>!!saveSummary(n)); }catch(e){} if (asked) return _f.apply(this,arguments); const w=document.createElement('div'); w.id='tAsk'; w.innerHTML='<div class="tcard"><div class="ttl">First time playing?</div><div class="ttx">We will show you everything, one step at a time. It ends with a touchdown.</div><div class="tbtns"><button class="tgo">Teach me</button><button class="tgo2">I know how</button></div></div>'; $('wrap').appendChild(w); const go=t=>{ w.remove(); try{ localStorage.setItem('dime.tutAsk','1'); }catch(e){} t?tutStart():_f.call(ACT,v); }; w.querySelector('.tgo').onclick=()=>go(true); w.querySelector('.tgo2').onclick=()=>go(false); }; }; gate('newseason'); gate('quick'); }

// ======================= SPELLED OUT: one instruction at a time, and the game waits until it's done =======================
// a step: t what to say, btn a Next button, hand [side, movement], pt what to point at, aim show the marker, fz hold the world still, ok when it's done, back where to go if it goes wrong
const coPtr=k=>{ let r=null; for (const p of ptrs.values()) if (p.kind===k) r=p; return r; }, coR=()=>coPtr('sling'), coL=()=>coPtr('stick'), coHeld=(D,p,ms)=>{ if (!p){ D.hl=0; return false; } D.hl=D.hl||performance.now(); return performance.now()-D.hl>ms; };
const coUs=(o,l)=>()=>{ const p=o(); return p&&{y:p.y,x:p.x,l}; }, coRight=l=>()=>({y:camY+(W*0.27)/sMid(),x:CFG.mid,l,go:1});
const THL='<b class="lt">left thumb</b>', THR='<b class="rt">right thumb</b>';
// tell him which way to move the thumb, not just that it's wrong
function coAimHint(D){ const g=D.tg, a=P.input.aim; if (!g||!a) return 'Drag back until the <b class="bl">blue ring</b> is on the gold marker.'; if (g.on) return 'Right there. Hold it.'; const p=proj(g.y,g.x), q=proj(a.y,a.x), dx=p.X-q.X, dy=p.Y-q.Y; if (Math.abs(dx)>=Math.abs(dy)*1.2) return dx>0?'Drag <b>further back</b>, to the left. The <b class="bl">blue ring</b> goes further.':'A bit too far. Ease your thumb <b>back to the right</b>.'; return dy<0?'Move your thumb <b>down</b> a little. The <b class="bl">ring</b> goes up.':'Move your thumb <b>up</b> a little. The <b class="bl">ring</b> goes down.'; }
const coLift=(D,then)=>coR()?then:'Put your '+THR+' back in the circle and keep it down.';
const CO={
  run1:[
    {t:'This is <b>you</b>. You have the ball.',btn:1,pt:coUs(()=>P.carrier,'YOU')},
    {t:'You always run to the <b>right</b>. The end zone is that way, and reaching it scores.',btn:1,pt:coRight('END ZONE')},
    {t:'Put your '+THL+' in the circle, and <b>keep it there</b>.',hand:['L','press'],ok:D=>coHeld(D,coL(),300)},
    {t:()=>coL()?'Keep it down and slide it <b>right</b>. He runs forward.':'Keep your '+THL+' down on the circle.',hand:['L','right'],in:D=>D.a=P.carrier.y,ok:D=>P.carrier.y>D.a+6},
    {t:()=>coL()?'Now slide it <b>up</b>. He turns toward the crowd.':'Keep your '+THL+' down on the circle.',hand:['L','up'],in:D=>D.a=P.carrier.x,ok:D=>P.carrier.x>D.a+4},
    {t:()=>coL()?'Now slide it <b>down</b>. He turns the other way.':'Keep your '+THL+' down on the circle.',hand:['L','down'],in:D=>D.a=P.carrier.x,ok:D=>P.carrier.x<D.a-5},
    {t:'Lift your thumb. He <b>stops</b>.',hand:['L','lift'],ok:D=>{ D.hl=coL()?0:D.hl||performance.now(); return !coL()&&performance.now()-D.hl>450; }} ],
  thr1:[
    {t:'This is your <b>quarterback</b>. He throws the ball.',btn:1,pt:coUs(()=>P.qb,'QUARTERBACK')},
    {t:'This is your <b>receiver</b>. You are throwing it to him.',btn:1,pt:coUs(()=>P.recs[0],'RECEIVER')},
    {t:'Put your '+THR+' in the circle, and <b>keep it there</b>.',hand:['R','press'],ok:D=>coHeld(D,coR(),300)},
    {t:D=>coLift(D,'Keep it down and drag it <b>back, to the left</b>. Like pulling a slingshot.'),hand:['R','left'],need:1,back:2,ok:()=>coR()&&coR().len>40},
    {t:'See the <b class="bl">blue ring</b> on the field? That is <b>where the ball will land</b>.',need:1,back:2,ok:D=>coHeld(D,coR(),2600)},
    {t:coAimHint,aim:1,need:1,back:2,ok:D=>coHeld(D,D.tg&&D.tg.on,450)},
    {t:D=>P.phase!=='live'?'There it goes...':D.tg&&!D.tg.on?coAimHint(D):'Perfect. Now <b>lift your thumb</b> to throw.',hand:['R','lift'],aim:1,need:1,back:2,thr:1,ok:()=>P.caught} ],
  lead1:[
    {t:'Watch this receiver. This time he <b>keeps running</b>.',pt:coUs(()=>P.recs[0],'WATCH HIM'),ok:()=>P.t>1.5},
    {t:'The ball takes a moment to get there. Throw <b>at</b> him now and it lands <b>behind</b> him.',btn:1,fz:1,pt:coUs(()=>P.recs[0],'HE IS HERE NOW')},
    {t:'So throw <b>in front</b> of him, to where he is about to be. The marker shows you the spot.',btn:1,fz:1,aim:1},
    {t:'We stopped the clock. '+THR.replace('right','Right')+' in the circle, and keep it down.',hand:['R','press'],fz:1,aim:1,ok:D=>coHeld(D,coR(),250)},
    {t:D=>coLift(D,coAimHint(D)),hand:['R','left'],fz:1,aim:1,need:1,back:3,ok:D=>coHeld(D,D.tg&&D.tg.on,450)},
    {t:D=>P.phase!=='live'?'Watch him run right to it...':D.tg&&!D.tg.on?coAimHint(D):'Now <b>lift your thumb</b>.',hand:['R','lift'],fz:1,aim:1,need:1,back:3,thr:1,ok:()=>P.caught} ],
  jk1:[
    {t:'This is a <b>defender</b>. If he grabs you, the play is over.',btn:1,fz:1,pt:coUs(()=>P.def[0],'DEFENDER')},
    {t:'You can dodge him with a quick flick of your '+THR+'. That move is called a <b>juke</b>.',btn:1,fz:1,pt:coUs(()=>P.carrier,'YOU')},
    {t:'First, run at him. '+THL.replace('left','Left')+' down, slide it <b>right</b>.',hand:['L','right'],sl:0.8,ok:D=>D.inRange},
    {t:'Now! <b>Flick</b> your '+THR+' <b>up</b>. Quick, like striking a match.',hand:['R','flick'],fz:1,ok:D=>D.beat},
    {t:'You made him miss! Keep running to the gold line.',hand:['L','right'],sl:0.8,ok:D=>P.carrier.y>=D.goal} ],
  lob1:[
    {t:'Watch. Your receiver runs <b>behind</b> this defender.',pt:coUs(()=>P.recs[0],'WATCH HIM'),ok:()=>P.t>3.9},
    {t:'A normal throw flies low, so this man would catch it.',btn:1,fz:1,pt:coUs(()=>P.def[0],'IN THE WAY')},
    {t:'You need a <b class="or">lob</b>: a high throw that goes <b>over</b> him.',btn:1,fz:1,aim:1},
    {t:THR.replace('right','Right')+' in the circle, and keep it down.',hand:['R','press'],fz:1,aim:1,ok:D=>coHeld(D,coR(),250)},
    {t:D=>coLift(D,coAimHint(D)),hand:['R','left'],fz:1,aim:1,need:1,back:3,ok:D=>coHeld(D,D.tg&&D.tg.on,450)},
    {t:D=>P.phase!=='live'?'Up and over...':PASS_MODE==='hold'?'Hold still until the ring turns <b class="or">orange</b>, then lift.':PASS_MODE==='auto'?'Now lift your thumb. The game makes it a lob for you.':D.low?'That one was not a flick. Pull back, then <b>flick up fast</b> and let go in one move.':'Now <b>flick up fast</b> and let go, all in one move.',hand:['R','flick'],fz:1,aim:1,need:1,back:3,thr:1,lob:1,ok:()=>P.caught} ],
  rules:[
    {t:'Now a real play, eleven against eleven. <b>You are in red.</b>',btn:1},
    {t:'Every play starts at the <b class="bu">blue line</b>.',btn:1,pt:()=>({y:G.los,x:CFG.mid,l:'START HERE'})},
    {t:'You get <b>four tries</b> to reach the <b class="ye">yellow line</b>. Reach it, and you get four more.',btn:1,pt:()=>({y:G.fd,x:CFG.mid,l:'GET TO HERE'})},
    {t:'Keep doing that until you reach the end zone. That is a <b>touchdown</b>.',btn:1,pt:coRight('END ZONE')} ] };
for (const s of TUT_STEPS) if (CO[s.id]) s.co=CO[s.id];
function coSetup(s,_d,k){ if (s.base==='field'){ tutField({los:30,down:1,fd:40}); P.drill={kind:'field',st:'go'}; } else _d.call(null,{...s,drill:s.base}); const D=P.drill; D.co=s.co; D.k=k; D.cones=null;
  if (s.id==='thr1'){ const q=P.recs[0]; q.x=CFG.mid-4; q.y=P.los+10; q.vx=q.vy=0; q.R=routeBuild(q.x,q.y,6,{pts:[[0,0]],end:'sit'}); }
  if (s.id==='lead1'){ const q=P.recs[0]; q.x=CFG.mid-6; q.y=P.los; q.R=routeBuild(q.x,q.y,6.2,{pts:[[0,55]]}); }   // straight up the field, so 'ahead of him' is plain to see
  coIn(D); }
function coIn(D){ const c=D.co[D.k]; D.hl=0; D.at0=performance.now(); D.txt=null; if (c&&c.in) c.in(D); }
function coNext(D){ if (!D||!D.co||D.st!=='go') return; const c=D.co[D.k]; D.k++; if (!c.btn){ SFX.chime&&SFX.chime(); buzz(12); } coIn(D);
  if (D.k>=D.co.length){ if (D.kind==='field') return tutGo(TUT.i+1); const y=(P.carrier||P.qb).y; if (P.phase!=='dead') endPlay(P,{type:'tackle',spot:y,big:'',sub:''}); bannerShown=true; banner(null); D.k=D.co.length-1; drillDone(true,{move:'That is running. Your left thumb steers him.',still:'You threw a pass! Drag back, aim the ring, let go.',lead:'He ran right into it. Always throw ahead of him.',juke:'That is a juke. Wait until he is close, then flick.',loft:'Right over his head.'}[D.kind]||'Good.'); D.at+=1100; if (D.kind!=='move') tutCount(D); return; }
  tutRender(); }
const coText=D=>{ const c=D.co[D.k]||{}; if (c.hand&&P.phase!=='air'){ if (c.hand[0]==='R'&&!coR()&&!coPtr('flick')&&coL()&&D.kind!=='juke') return 'That is the left side. Use the circle on the <b>right</b>, with your '+THR+'.'; if (c.hand[0]==='L'&&!coL()&&coPtr('flick')) return 'That is the right side. Use the circle on the <b>left</b>, with your '+THL+'.'; } return typeof c.t==='function'?c.t(D):c.t; };
function coRedo(D,k,why){ const low=D.low; coSetup(tStep(),CO_D,k); P.drill.low=low; if (why) tutStamp(why,false); tutRender(); }
function coTick(D,s){ const c=D.co[D.k]; if (!c) return; if (P.recs[0]&&(P.phase==='live'||P.phase==='air')) tutAim(D);
  if (D.dx!=null&&P.def[0]&&P.phase!=='dead'){ const d=P.def[0]; d.x=D.dx; d.y=D.dy; d.vx=d.vy=0; }                      // the man in the lane stands still
  if (D.kind==='juke'&&P.phase==='run'){ const q=P.carrier, d=P.def[0], m=hyp(q.x-d.x,q.y-d.y); D.inRange=d.stumble<=0&&!D.beat&&m<=Math.max(CFG.jukeMin+0.9,CFG.jukeMax*0.8); if (D.k<2){ d.vx=d.vy=0; } }
  if (P.phase==='dead'){ bannerShown=true; banner(null); const w=D.kind==='juke'?2:D.kind==='move'?2:0; return coRedo(D,w,'ONCE MORE'); }                // dropped, stepped out, tackled: straight back to it
  if (c.need&&P.phase==='live'&&!coR()&&performance.now()-D.at0>200){ D.k=c.back; coIn(D); }
  else if (c.ok&&c.ok(D)) return coNext(D);
  const t=coText(D); if (t!==D.txt){ D.txt=t; tutRender(); } coHand(D); }
let CO_D=null; { const src=drillSetup; CO_D=function(s){ return src.call(null,s); }; }
// letting go in a spelled-out step only throws once the ring is right (and, for a lob, once it really was a flick)
{ const _t=throwBall; throwBall=function(P_,dx,dy,dist,arc){ const D=P_.drill; if (!TUT||!D||!D.co||D.st!=='go') return _t.apply(this,arguments); const c=D.co[D.k]||{}, g=D.tg; if (!c.thr||!g) return false; const m=hyp(dx,dy)||1, x=P_.qb.x+dx/m*dist, y=P_.qb.y+dy/m*dist; if (hyp(x-g.x,y-g.y)>5) return false; if (c.lob){ if (arc<0.42){ D.low=1; return false; } arc=0.9; } else arc=0.12;
    const gx=g.x-P_.qb.x, gy=g.y-P_.qb.y, r=_t.call(this,P_,gx,gy,hyp(gx,gy),arc); if (r&&P_.ball){ P_.ball.tx=g.x; P_.ball.ty=g.y; D.low=0; } return r; }; }
// ---- the thumb: shows where, then which way ----
const THUMB='<svg viewBox="0 0 60 92"><path d="M12 92V40C10 14 18 3 31 3s20 11 18 37l-1 52z" fill="#f3c6a0" stroke="#0b1020" stroke-width="3"/><path d="M20 26C20 14 24 9 31 9s10 5 10 17c0 8-4 11-10 11s-11-3-11-11z" fill="#fbe3d0" stroke="#d79f78" stroke-width="1.5"/></svg>';
function coHand(D){ const c=D.co[D.k], el=$('tut'), h=c&&c.hand; let o=$('tHand'); if (!h||P.phase==='air'||D.st!=='go'){ if (o) o.remove(); return; } const L=h[0]==='L', p=L?coL():coR()||(h[1]==='flick'?coPtr('flick'):null); const key=h.join('-')+(p?' on':''); if (!o){ o=document.createElement('div'); o.id='tHand'; $('wrap').appendChild(o); } if (o.dataset.k!==key){ o.dataset.k=key; o.className='s-'+h[0]+' m-'+h[1]+(p?' on':''); o.innerHTML='<u></u><em></em><i>'+THUMB+'</i>'+(h[1]==='press'&&!p?'<b>'+(L?'LEFT':'RIGHT')+' THUMB HERE</b>':''); }
  o.style.left=(p?p.x0:W*(L?0.17:0.83))+'px'; o.style.top=(p?p.y0:H*0.62)+'px'; }
// ---- point at what the words are about ----
function coDraw(D,say){ const c=D.co[D.k], q=c&&c.pt&&c.pt(); if (!q) return; const p=proj(q.y,q.x), b=Math.sin(performance.now()/170)*4; cx.save(); if (q.go){ const X=W*0.60+b*2.5, Y=H*0.56; cx.fillStyle='#ffd84a'; cx.strokeStyle='#0b1020'; cx.lineWidth=5; cx.lineJoin='round'; cx.beginPath(); cx.moveTo(X,Y-13); cx.lineTo(X+90,Y-13); cx.lineTo(X+90,Y-34); cx.lineTo(X+136,Y); cx.lineTo(X+90,Y+34); cx.lineTo(X+90,Y+13); cx.lineTo(X,Y+13); cx.closePath(); cx.stroke(); cx.fill(); say(q.l,X+62,Y+62,'#ffd84a',22); }
  else { const Y=p.Y-2.5*p.s-6+b; cx.fillStyle='#ffd84a'; cx.strokeStyle='#0b1020'; cx.lineWidth=5; cx.lineJoin='round'; cx.beginPath(); cx.moveTo(p.X,Y); cx.lineTo(p.X-13,Y-19); cx.lineTo(p.X+13,Y-19); cx.closePath(); cx.stroke(); cx.fill(); gcircle(q.y,q.x,1.5,'#ffd84a',3); say(q.l,p.X,p.Y+24+0.4*p.s,'#ffd84a',19); } cx.restore(); }
{ const off=()=>{ const o=$('tHand'); if (o) o.remove(); }; const _g=tutGo; tutGo=function(){ off(); return _g.apply(this,arguments); }; const _e=tutEnd; tutEnd=function(){ off(); return _e.apply(this,arguments); }; const _d=drillDone; drillDone=function(){ off(); return _d.apply(this,arguments); }; }
