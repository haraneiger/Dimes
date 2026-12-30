// ======================= A NEW PLAYER'S FIRST MINUTE, AND THE HOME SCREEN PROMPT (load/README.md) =======================
(function(){
 var ev=function(n,p){ try{ window.DIME_EV&&DIME_EV(n,p); }catch(e){} };
 function get(k){ try{ return localStorage.getItem(k); }catch(e){ return null; } } function put(k,v){ try{ localStorage.setItem(k,v); }catch(e){} }
 function saves(){ try{ return [1,2,3].some(function(n){ return !!saveSummary(n); }); }catch(e){ return false; } }
 function isNew(){ try{ return !TUT_DONE()&&!get('dime.tutAsk')&&!liveRead()&&!saves(); }catch(e){ return false; } }
 // ---- the players may still be downloading: wait for them before anything on the field, never show stand-ins
 var held=null;
 function art(f){ if (ART.ready) return f(); held=f; var b=document.getElementById('artWait'); if (b) return; b=document.createElement('div'); b.id='artWait'; b.innerHTML='<div class="bung">Players taking the field</div><div class="bar"><i></i></div><small></small>'; $('wrap').appendChild(b);
  var t0=Date.now(), iv=setInterval(function(){ var s=(Date.now()-t0)/1000; b.querySelector('i').style.width=Math.max((ART.got||0)*30,Math.min(90,s*6))+'%'; if (s>15) b.querySelector('small').textContent='Slow connection. This only happens the first time.';
   if (!ART.ready) return; clearInterval(iv); b.remove(); var g=held; held=null; g&&g(); },150); }
 function hold(o,k){ var f=o[k]; o[k]=function(){ var a=arguments, me=this; return art(function(){ return f.apply(me,a); }); }; }
 hold(ACT,'quick'); hold(ACT,'resume'); { var _ss=startSeasonGame; startSeasonGame=function(){ return art(_ss); }; }
 // ---- first visit: straight to one throw. Then lead him, run, juke, lob, call a play, score. The long version stays in How to play.
 var ORD=['still','lead','move','juke','loft','call','snap','throw','td','end'], ix=function(id){ return TUT_STEPS.findIndex(function(s){ return s.id===id; }); }, cur=function(){ return TUT&&TUT_STEPS[TUT.i]?TUT_STEPS[TUT.i].id:''; };
 var st=TUT_STEPS[ix('still')], stText=st.text; st.text=function(){ return TUT&&TUT.fr&&!TUT.helped?'Hit your man. <b>Right thumb</b> down anywhere, <b>drag back</b> like a slingshot, ring on the marker, let go.':typeof stText==='function'?stText():stText; };
 ACT.firstplay=function(){ art(function(){ put('dime.tutAsk','1'); tutStart(); TUT.fr=1; TUT.miss=0; tutGo(ix('still')); }); };
 { var _g=tutGo; tutGo=function(i){ if (TUT&&TUT.fr){ var c=cur(), p=ORD.indexOf(c); if (i===TUT.i+1){ if (c==='thr1'){ TUT.helped=1; i=ix('still'); } else if (p>=0&&p<ORD.length-1) i=ix(ORD[p+1]); } if (TUT_STEPS[i].id==='end') TUT.fr=0; } return _g.call(this,i); }; }
 // two misses on the very first throw: spell it out, one thumb movement at a time
 { var _d=drillDone; drillDone=function(ok){ var r=_d.apply(this,arguments); if (TUT&&TUT.fr&&!ok&&!TUT.helped&&cur()==='still'&&++TUT.miss===2){ var T=TUT; setTimeout(function(){ if (TUT===T&&cur()==='still'&&!TUT.helped) tutGo(ix('thr1')); },1100); } return r; }; }
 { var _r=tutRender; tutRender=function(){ var r=_r.apply(this,arguments); if (TUT&&TUT.fr){ var el=$('tut'), p=ORD.indexOf(cur()), n=el.querySelector('.tstep'), s=el.querySelector('.tskip'); if (cur()==='thr1') p=0; if (n&&p>=0) n.textContent=(p+1)+' of '+(ORD.length-1); var sg=el.querySelector('.tseg'); if (sg&&p>=0){ sg.innerHTML=ORD.slice(0,-1).map(function(x,j){ return '<i class="'+(j<p?'d':j===p?'c':'')+'"></i>'; }).join(''); } if (s){ s.textContent='Skip to a game'; s.onclick=function(e){ e.stopPropagation(); tutEnd(true); }; } } return r; }; }
 { var _s=szRender; szRender=function(){ var r=_s.apply(this,arguments); if (SZ.screen!=='home'||!isNew()) return r; var b=$('season').querySelector('.jb.gold[data-a="newseason"]'); if (!b) return r;
   var n=document.createElement('button'); n.className='jb inR gold shine breathe'; n.dataset.a='firstplay'; n.dataset.l='GO!'; n.id='fpBtn'; n.innerHTML='<span class="bung">Play now</span><span>Your first throw in 10 seconds</span>'; b.className='jb inR dark glass'; b.parentNode.insertBefore(n,b); return r; }; }
 // someone new who picks a season or a quick game first gets the same short start if they want it
 new MutationObserver(function(){ var a=$('tAsk'); if (!a||a.dataset.fr) return; a.dataset.fr=1; a.querySelector('.ttx').textContent='Learn by playing. Your first throw takes about ten seconds.'; var g=a.querySelector('.tgo'); g.textContent='Show me'; g.onclick=function(){ a.remove(); ACT.firstplay(); }; }).observe($('wrap'),{childList:true});
 // ---- after the first finished game: put it on the home screen. Once, never in the installed app, never on a computer.
 var UA=navigator.userAgent, app=navigator.standalone===true||matchMedia('(display-mode: standalone)').matches||matchMedia('(display-mode: fullscreen)').matches, ios=/iPhone|iPad|iPod/.test(UA)||(/Mac/.test(UA)&&navigator.maxTouchPoints>1), droid=/Android/.test(UA),
  inside=/Instagram|FBAN|FBAV|TikTok|musical_ly|Bytedance|BytedanceWebview|Snapchat|Reddit|GSA\/|Line\//i.test(UA), chr=/CriOS|FxiOS|EdgiOS/.test(UA), bip=null, due=0;
 addEventListener('beforeinstallprompt',function(e){ if (!droid) return; e.preventDefault(); bip=e; });
 function ask(){ if (app||(!ios&&!droid)||get('dime.a2hs')) return; due=Date.now()+1800; }
 { var _q=quickFinal; quickFinal=function(){ var r=_q.apply(this,arguments); ask(); return r; }; var _sf=seasonFinal; seasonFinal=function(){ var r=_sf.apply(this,arguments); ask(); return r; }; }
 setInterval(function(){ if (!due||Date.now()<due||document.hidden||TUT) return; var q=$('qfin'), on=(q&&q.style.display==='flex')||($('season').style.display!=='none'&&!SZ.modal); if (!on||EDX||(typeof PS!=='undefined'&&PS&&PS.on)||(typeof CLS!=='undefined'&&CLS)) return; due=0; if (get('dime.a2hs')) return; put('dime.a2hs','1'); sheet(); },500);
 function sheet(){ var d=document.createElement('div'); d.id='a2hs'; var share='<svg width="17" height="21" viewBox="0 0 17 21" aria-hidden="true"><path d="M5 8H2v11h13V8h-3M8.5 13V2M5 5l3.5-3.5L12 5" fill="none" stroke="#6fb4ff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var fresh=ios?'<p class="sm">'+(saves()?'Seasons you started here stay in this browser. The home screen version starts fresh.':'Add it before you start a season: the home screen version keeps its own saves.')+'</p>':'', body;
  if (inside) body='<ol><li>Tap the <b>menu</b> in the corner of this screen</li><li>Choose <b>Open in '+(ios?'Safari':'Chrome')+'</b> or <b>Open in browser</b></li><li>Then add Dime from there</li></ol>';
  else if (ios) body='<ol><li>Tap '+share+' <b>Share</b>'+(chr?' at the top':' in your browser bar')+(chr?'':' (it may be behind <b>•••</b>)')+'</li><li>Scroll down and tap <b>Add to Home Screen</b></li><li>Tap <b>Add</b></li></ol>';
  else body=bip?'<p>Android will ask you to confirm.</p>':'<ol><li>Tap the <b>menu</b> (three dots)</li><li>Tap <b>Add to Home screen</b> or <b>Install app</b></li></ol>';
  d.innerHTML='<div class="bx" role="dialog" aria-label="Add Dime to your home screen"><img src="icon-192.png" alt=""><div class="tx"><h3>Good game. Keep Dime one tap away.</h3><p>Add it to your home screen: full screen, no browser bars.</p>'+body+fresh+'<div class="bt">'+(bip&&!inside?'<button class="y">Add to home screen</button><button class="n">Not now</button>':'<button class="n y2">Got it</button>')+'</div></div></div>';
  $('wrap').appendChild(d); ev('install_prompt',{kind:inside?'in_app_browser':ios?'ios':bip?'android_button':'android_steps'}); var t=performance.now()+500;
  d.onpointerdown=d.onclick=function(e){ e.stopPropagation(); }; d.querySelector('.n').onclick=function(){ if (performance.now()>t) d.remove(); };
  var y=d.querySelector('.y'); if (y) y.onclick=function(){ d.remove(); var b=bip; bip=null; b.prompt(); b.userChoice.then(function(c){ ev('install_choice',{added:c.outcome==='accepted'}); }).catch(function(){}); }; }
 window.DIME_A2HS=sheet;
 { var lk=document.querySelector('#rotate .lk'); if (lk&&ios) lk.textContent='Not turning? Swipe down from the top right corner and tap the lock icon to turn off rotation lock.'; }
 // ---- keep everything on the phone once the game is up, so the next visit is quick and works offline
 var kept=false; setInterval(function(){ if (kept||!ART.ready||document.hidden||performance.now()<25000||!('caches' in window)||(navigator.connection&&navigator.connection.saveData)) return; kept=true;
  (async function(){ try{ var c=await caches.open('dime-assets'), L=[].concat(ATLAS_SRC,[STANDS_SRC,HERO_SRC,SHARE_AAC],Object.values(LOGOS),Object.values(PW_ART),Object.values(TRK).map(function(x){ return x[1]; }),Object.values(STG),Object.values(CR.src)); for (var u of L) if (!await c.match(u)){ var r=await fetch(u); if (r.ok) await c.put(u,r); } }catch(e){ kept=false; } })(); },5000);
 if (SZ.screen==='home'&&$('season').style.display!=='none') szRender();
})();
