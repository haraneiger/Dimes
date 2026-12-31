// ======================= PLAY STATS (stats/README.md) =======================
// Anonymous: a random ID per install, no name, no location. Off switch behind the ? button during a game.
(function(){
 var KEY='phc_BxGKVvzV9ZeNyVKHrcaMgWkjPUDZBNh5P7LK5QKZk6CS', HOST='https://us.i.posthog.com';          // PostHog project token: write-only, meant to be public. Empty = events wait on the phone.
 if (location.hostname!=='haraneiger.github.io') return;   // never counts test copies
 var IDLE=120000, GAP=1800000, CAP=500;
 function get(k){ try{ return localStorage.getItem(k); }catch(e){ return null; } }
 function set(k,v){ try{ localStorage.setItem(k,v); return true; }catch(e){ return false; } }
 function del(k){ try{ localStorage.removeItem(k); }catch(e){} }
 function v7(t){ var b=new Uint8Array(16), i, h=''; crypto.getRandomValues(b); for (i=5;i>=0;i--){ b[i]=t%256; t=Math.floor(t/256); }
  b[6]=b[6]&15|112; b[8]=b[8]&63|128; for (i=0;i<16;i++) h+=(b[i]+256).toString(16).slice(1)+(i===3||i===5||i===7||i===9?'-':''); return h; }
 function dayNo(t){ var d=new Date(t); return Math.round(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5); }
 var off=get('dime.telOff')==='1'||navigator.globalPrivacyControl===true;
 var had=false; try{ for (var i=0;i<localStorage.length;i++) if (/^dime/i.test(localStorage.key(i))) had=true; }catch(e){}
 var id=null, first=0, opens=0, src='direct', ses=null, lastIn=Date.now(), acc={menu:0,season:0,quick:0,tutorial:0}, busy=false, fly={}, up=0, sent=0, tapped=false, errs=0;
 // ?from=tiktok on a shared link: where this player first came from, kept from then on
 function from(){ var m=/[?&]from=([a-z0-9_-]{1,20})(?=&|$)/i.exec(location.search); return m?m[1].toLowerCase():'direct'; }
 function who(){ var o=null; try{ o=JSON.parse(get('dime.tel')||'null'); }catch(e){}
  if (!o||!o.id){ o={id:v7(Date.now()),first:Date.now(),opens:0,early:had,from:from()}; }
  id=o.id; first=o.first; opens=o.opens; src=o.from=o.from||'direct'; return o; }
 function q(){ try{ var a=JSON.parse(get('dime.telQ')||'[]'); return Array.isArray(a)?a:[]; }catch(e){ return []; } }
 // opened by the phone in the background with nobody looking: not a visit. Counted, and sent with the next real game_ready.
 var bg=document.hidden, seen=bg?0:performance.now(); if (bg) set('dime.telBg',(+get('dime.telBg')||0)+1);
 function shown(){ if (bg){ bg=false; seen=performance.now(); } }
 var app=navigator.standalone===true||(window.matchMedia&&(matchMedia('(display-mode: standalone)').matches||matchMedia('(display-mode: fullscreen)').matches));
 var dev=/iPhone|iPod/.test(navigator.userAgent)?'iPhone':/iPad/.test(navigator.userAgent)||(/Mac/.test(navigator.userAgent)&&navigator.maxTouchPoints>1)?'iPad':/Android/.test(navigator.userAgent)?'Android':'computer';
 function ev(name,props){ if (off||!id||!ses) return; var now=Date.now(), a=q(), p={ $session_id:ses.id, $process_person_profile:false, $geoip_disable:true, $ip:'0.0.0.0', $lib:'dime',
   version:(get('dime.telV')||''), home_screen_app:!!app, device:dev, source:src, day:dayNo(now)-dayNo(first), visit:opens };
  for (var k in props||{}) p[k]=props[k];
  a.push({uuid:v7(now),event:name,distinct_id:id,properties:p,timestamp:new Date(now).toISOString()}); if (a.length>CAP) a=a.slice(-CAP); set('dime.telQ',JSON.stringify(a)); }
 function send(){ if (off||!KEY||busy||navigator.onLine===false) return; var a=q().slice(0,50); if (!a.length) return; busy=true;
  var done={}; a.forEach(function(e){ done[e.uuid]=1; }); fly=done;
  fetch(HOST+'/batch/',{method:'POST',keepalive:true,headers:{'Content-Type':'text/plain'},body:JSON.stringify({api_key:KEY,batch:a})}).then(function(r){ busy=false; fly={};
   if (r.ok){ var l=q().filter(function(e){ return !done[e.uuid]; }); set('dime.telQ',JSON.stringify(l)); if (l.length) send(); } }).catch(function(){ busy=false; fly={}; }); }
 // leaving: hand what's left to the phone to deliver, even if another send is still going
 function leave(){ if (off||!KEY||navigator.onLine===false) return; var a=q().filter(function(e){ return !fly[e.uuid]; }).slice(0,50); if (!a.length) return;
  var ok=false; try{ ok=!!navigator.sendBeacon&&navigator.sendBeacon(HOST+'/batch/',new Blob([JSON.stringify({api_key:KEY,batch:a})],{type:'text/plain'})); }catch(e){}
  if (ok){ var d={}; a.forEach(function(e){ d[e.uuid]=1; }); set('dime.telQ',JSON.stringify(q().filter(function(e){ return !d[e.uuid]; }))); } else send(); }
 function keep(){ if (ses){ ses.at=Date.now(); set('dime.telS',JSON.stringify(ses)); } }
 // a visit: opening the game, or coming back to it after 30 minutes away
 function visit(){ if (off) return; var o=who(), s=ses; if (!s) try{ s=JSON.parse(get('dime.telS')||'null'); }catch(e){}
  if (s&&s.id&&Date.now()-s.at<GAP){ ses=s; keep(); return; }
  o.opens=(o.opens||0)+1; opens=o.opens; if (!set('dime.tel',JSON.stringify(o))) { off=true; return; }
  var t=Date.now(); ses={id:v7(t),at:t,at0:t}; keep(); sent=0; tapped=false; ev('game_open',{returning:opens>1,played_before_stats:!!o.early,upright:innerHeight>innerWidth}); }
 function flush(){ var t=acc.menu+acc.season+acc.quick+acc.tutorial; if (t<1) return;
  ev('play_time',{seconds:t,menu_seconds:acc.menu,season_seconds:acc.season,quick_seconds:acc.quick,tutorial_seconds:acc.tutorial,upright_seconds:up}); up=0; sent++; acc={menu:0,season:0,quick:0,tutorial:0}; }
 function safe(f){ try{ return f(); }catch(e){ return null; } }
 function mode(){ return safe(function(){ return TUT?'tutorial':inGame()?(MATCH.game?'season':'quick'):'menu'; })||'menu'; }
 ['pointerdown','pointermove','touchstart','keydown'].forEach(function(n){ addEventListener(n,function(){ lastIn=Date.now(); },{capture:true,passive:true}); });
 var lastT=Date.now();
 setInterval(function(){ var now=Date.now(), dt=now-lastT; lastT=now; if (off||document.hidden||now-lastIn>IDLE) return;
  if (ses&&now-ses.at>=GAP){ flush(); ses=null; visit(); }      // phone left open on the table, then picked up again
  var m=mode(), w=Math.min(2,Math.round(dt/1000)); acc[m]+=w; if (innerHeight>innerWidth) up+=w; keep();
  if ((m==='season'||m==='quick')&&!G.tel){ G.tel=1; ev('game_start',{mode:m}); }   // saved with the game, so resuming isn't a second start
  if (acc.menu+acc.season+acc.quick+acc.tutorial>=(sent<1?5:sent<3?15:60)){ flush(); send(); } },1000);   // early and often at first, so a short visit still counts
 function away(){ if (off) return; flush(); keep(); leave(); }
 document.addEventListener('visibilitychange',function(){ if (document.hidden) away(); else { shown(); lastT=lastIn=Date.now(); visit(); send(); } });
 addEventListener('pagehide',away); addEventListener('online',send);
 // how far a short visit got: art loaded, first tap; and anything that broke
 var rd=setInterval(function(){ if (!safe(function(){ return ART.ready; })) return; clearInterval(rd); ev('game_ready',{load_seconds:Math.round((performance.now()-(seen||0))/100)/10,background_loads:+get('dime.telBg')||0}); if (ses) del('dime.telBg'); send(); },250);
 addEventListener('pointerdown',function(e){ if (bg&&!off){ shown(); visit(); } if (tapped) return; tapped=true; var b=e.target&&e.target.closest?e.target.closest('[data-a],button'):null; ev('first_tap',{on:b?(b.getAttribute('data-a')||b.id||'button'):'screen',after_seconds:Math.round((Date.now()-(ses?ses.at0||Date.now():Date.now()))/1000)}); },{capture:true,passive:true});
 function bad(m,w){ if (errs++<3){ ev('game_error',{message:String(m||'').slice(0,200),where:String(w||'').slice(0,120)}); send(); } }
 addEventListener('error',function(e){ if (e.message) bad(e.message,(e.lineno||'')+':'+(e.colno||'')); }); addEventListener('unhandledrejection',function(e){ bad(e.reason&&e.reason.message||e.reason,'promise'); });
 function fin(m){ safe(function(){ ev('game_finish',{mode:m,result:G.score>G.opp?'win':G.score<G.opp?'loss':'tie',points:G.score,opponent_points:G.opp}); send(); }); }
 safe(function(){ var f=seasonFinal; seasonFinal=function(){ fin('season'); return f.apply(this,arguments); }; });
 safe(function(){ var f=quickFinal; quickFinal=function(){ fin('quick'); return f.apply(this,arguments); }; });
 safe(function(){ var f=beginSeason; beginSeason=function(ab){ ev('season_start',{team:ab}); return f.apply(this,arguments); }; });
 safe(function(){ var f=tutStart; tutStart=function(){ ev('tutorial_start'); return f.apply(this,arguments); }; });
 safe(function(){ var f=tutEnd; tutEnd=function(){ safe(function(){ if (TUT){ var s=TUT_STEPS[TUT.i].id; ev('tutorial_end',{finished:s==='end',last_step:s}); } }); return f.apply(this,arguments); }; });
 // the switch, at the bottom of the help page (? during a game)
 safe(function(){ var go=document.getElementById('helpGo'), p=document.createElement('p'), b=document.createElement('button'); p.style.cssText='opacity:.75;font-size:12px'; b.id='telBtn'; b.type='button';
  b.style.cssText='font:inherit;color:inherit;background:none;border:1px solid currentColor;border-radius:8px;padding:8px 12px;margin-left:8px;min-height:36px';
  function lab(){ b.textContent=off?'Off · turn on':'On · turn off'; b.setAttribute('aria-pressed',String(!off)); }
  b.onclick=function(){ off=!off; if (off){ set('dime.telOff','1'); del('dime.telQ'); del('dime.tel'); del('dime.telS'); id=ses=null; } else { del('dime.telOff'); visit(); } acc={menu:0,season:0,quick:0,tutorial:0}; lab(); };
  p.textContent='Anonymous play stats (time played, games finished) help improve Dime.'; p.appendChild(b); lab(); go.parentNode.insertBefore(p,go); });
 window.DIME_EV=function(n,p){ ev(n,p); send(); };
 set('dime.telV',window.DIME_B||''); if (!bg) visit(); send();
})();
