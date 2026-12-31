// ======================= THE BLADE: the scoreboard =======================
// Two states. Big when nobody is playing (kickoff, touchdown, final), and one small shape for everything else that never changes size or place during a drive.
// It leans the way the ball is going. The small one fits in the strip under the near sideline, so no part of the field is ever covered.
// The old #bug stays in the page, hidden: the rest of the game still writes the clock, downs and team names there, and the playbook reads them.
const BL={k:'',sab:0,obs:0,L:0,R:0,p0:0,who:'',done:null,g:null,in0:0,us:null,them:null,x0:0,x1:0,on:false};
{ const b=$('bug'), h='<div class="m"><div class="k"><i class="mt" style="background:#d9dfea"></i><div class="bk"></div>'+
    '<div class="c" data-b="ck" style="background:#0c0f18"><div class="u"><span class="t" data-b="kq" style="font-weight:700;font-size:17px;color:#c3cbdd"></span><span class="t" data-b="kc" style="font-weight:900;font-size:31px"></span><span class="t" data-b="kp" style="font-weight:700;font-size:17px"></span></div></div>'+
    '<div class="c" data-b="rd"><div class="u"><span class="t" data-b="rt" style="font-weight:800;font-size:16px;color:#0c0f18"></span></div></div>'+
    '<div class="c" data-b="dd"><div class="u"><span class="t" data-b="dt" style="font-weight:800;font-size:19px"></span></div></div>'+
    ['1','2'].map(n=>'<div class="c" data-b="t'+n+'"><i class="st" data-b="sa'+n+'"></i><i class="st" data-b="sb'+n+'" style="background:#fff"></i><div class="u"><img data-b="lg'+n+'" alt=""><span class="t" data-b="sd'+n+'" style="font-weight:800;font-size:16px"></span><span class="t" data-b="nm'+n+'" style="font-weight:900;font-size:29px"></span><span class="t" data-b="rc'+n+'" style="font-weight:700;font-size:14px"></span><span class="t pp" data-b="pp'+n+'"><i></i><i></i><i style="margin:0"></i></span></div></div><div class="c" data-b="s'+n+'"><div class="u"><span class="t" data-b="sc'+n+'" style="font-weight:900;font-size:47px"></span></div></div>').join('')+
    '<div class="pour p0" data-b="pour"><div class="u"><b>TOUCHDOWN</b><img data-b="pa" alt="" style="left:17px"><img data-b="pb" alt="" style="right:17px"></div></div><i class="cut" data-b="cut"></i></div></div><i id="blHome"></i>';
  const e=document.createElement('div'); e.id='blade'; e.setAttribute('aria-hidden','true'); e.innerHTML=h; b.parentNode.insertBefore(e,b.nextSibling); BL.el=e; BL.m=e.firstChild; BL.sk=BL.m.firstChild; BL.un=[...e.querySelectorAll('.u')]; BL.e={}; for (const q of e.querySelectorAll('[data-b]')) BL.e[q.dataset.b]=q;
  b.parentNode.insertBefore($('toBtn'),e.nextSibling); }
const blHex=c=>[1,3,5].map(i=>parseInt(c.substr(i,2),16)), blMix=(c,d,k)=>{ const a=blHex(c), b=blHex(d); return '#'+a.map((v,i)=>Math.round(v+(b[i]-v)*k).toString(16).padStart(2,'0')).join(''); }, blLum=c=>{ const [r,g,b]=blHex(c); return (r*.299+g*.587+b*.114)/255; };
const blPan=c=>{ let x=c, n=0; while (blLum(x)<0.13&&n++<9) x=blMix(x,'#ffffff',0.05); while (blLum(x)>0.5&&n++<9) x=blMix(x,'#000000',0.12); return x; };   // white letters have to read on it, and it can't melt into the clock
const blBase=()=>Math.max(2,BL.sab-5);
// what the bar is about: teams, records, seeds, the round. Worked out once a game.
function blTeams(){ const S=MATCH.season?S_():null, g=MATCH.game, po=!!(S&&g&&g.po), rd=po?(g.round!=null?g.round:S.playoffs.round):0, T=[MATCH.us,MATCH.them], q=BL.e, o={po,rd,c:[],t:T}; let a=blPan(T[0].c1), b=blPan(T[1].c1); if (clDist(a,b)<45) b=blLum(b)>0.3?blMix(b,'#000000',0.45):blMix(b,'#ffffff',0.22); o.c=[a,b];
  T.forEach((t,i)=>{ const n=i+1, c2=clDist(t.c2,o.c[i])<60?'#ffffff':t.c2, r=S?recordOf(S,t.ab):null; q['t'+n].style.background=o.c[i]; q['sa'+n].style.background=c2; q['lg'+n].src=LOGOS[t.ab]||''; q['lg'+n].style.visibility=LOGOS[t.ab]?'':'hidden'; q['nm'+n].textContent=t.ab; q['rc'+n].textContent=r?r.w+'-'+r.l+(r.t?'-'+r.t:''):''; const sd=po?seeds(S,teamBy(t.ab).conf).indexOf(t.ab)+1:0; q['sd'+n].textContent=sd||''; q['sd'+n].style.color=c2; q['sc'+n].style.color=blLum(t.c1)>0.55?'#1b2030':t.c1; });
  q.rt.textContent=['WILD CARD','DIVISIONAL','CONF. FINAL','CHAMPIONSHIP'][rd]||''; o.metal=po?(rd===3?'#ffd84a':'#d9dfea'):''; o.cell=po?(rd===3?'#f0cb5e':'#d9dfea'):'#ffffff'; q.rd.style.background=o.metal||'#d9dfea'; BL.sk.firstChild.style.background=o.metal||'#d9dfea'; BL.T=o; }
function blLabel(){ if (PEN&&PEN.plan){ const n=PEN.plan.kind==='offset'?'OFFSETTING':((PEN.plan.PN||{}).name||'FLAG').toUpperCase(); return [n==='PASS INTERFERENCE'?'PASS INT.':n.length>13?'FLAG':n,1]; }
  if (P.phase!=='presnap'&&(P.flags||[]).some(f=>f.fly)) return ['FLAG',1];
  if (G.final) return ['',0]; const dn=(d,n)=>ordinal(Math.min(4,d)).toUpperCase()+' & '+n;
  if (WD&&WD.fgv&&WD.pat!=null) return ['EXTRA POINT',0];
  if (WD) return [WD.end==='td'&&WD.state!=='pre'?'TOUCHDOWN':dn(WD.down,WD.fd>=100?'GOAL':Math.max(1,Math.round(WD.fd-WD.yl))),0];
  const t=$('bugDD').textContent.split(' · ')[0].toUpperCase(); if (P.phase==='dead'&&P.result&&P.result.type==='td') return ['TOUCHDOWN',0]; return [t==='CHANGE OF POSSESSION'?'THEIR BALL':t,0]; }
// the room at the bottom of the screen: whatever button is showing on either side, the bar stays between them
function blRoom(now){ if (now-BL.obs<110) return; BL.obs=now; if ($('blHome').offsetHeight!==BL.sab) resize(); const cs=getComputedStyle($('hud')), w=W, il=Math.max(0,parseFloat(cs.paddingLeft)-12), ir=Math.max(0,parseFloat(cs.paddingRight)-12); let L=il+8, R=w-ir-8;
  if (!TV.on) for (const e of document.querySelectorAll('#calls.mini .card.cur,#calls.mini .preB,#calls.mini #snap,#drvSkip,#autoBtn,#krBtn,#dvBtn')){ const r=e.getBoundingClientRect(); if (!r.width||r.bottom<H-70||getComputedStyle(e).visibility==='hidden') continue; if (r.left+r.width/2<w/2) L=Math.max(L,r.right+8); else R=Math.min(R,r.left-8); }
  if (R-L<200){ L=il+8; R=w-ir-8; } BL.L=L; BL.R=R;
  // the small bar's place: clear of every button that can turn up, showing or not, so it never has to step aside
  const sz=w+'x'+H+'|'+il+'|'+ir; if (BL.sz!==sz){ BL.sz=sz; BL.SL=il+(w<760?164:176); BL.SR=w-ir-(w<760?174:192); } if (!TV.on&&!G.pbOpen){ if (L<w*0.42) BL.SL=Math.max(BL.SL,L); if (R>w*0.58) BL.SR=Math.min(BL.SR,R); } }
function blTick(){ if (!G||!P||!MATCH) return; const now=performance.now(), e=BL.e, tv=TV.on;
  if (BL.g!==G||BL.gk!==MATCH.us.ab+MATCH.them.ab+(MATCH.season?S_().week+S_().phase:'')){ if (BL.g!==G){ BL.fresh=G.qtr===1&&G.clock>=60&&!G.stats.att&&!G.score&&!G.opp; BL.in0=0; BL.done=null; BL.us=BL.them=null; } BL.g=G; BL.gk=MATCH.us.ab+MATCH.them.ab+(MATCH.season?S_().week+S_().phase:''); blTeams(); BL.k=''; }
  const T=BL.T, inPlay=$('toss').style.display!=='flex'&&!CLS, up=(V3&&V3.mode==='qb')||!!QC, hide=!inPlay||(G.pbOpen&&(P.phase==='presnap'||G.calling))||(tv&&tv.kind==='bench'&&false);
  if (BL.hid!==hide){ BL.hid=hide; BL.el.style.opacity=hide?0:1; }
  blRoom(now);
  // a new game: the bar opens from a sliver, big, then settles
  if (BL.fresh&&!hide&&inGame()){ BL.fresh=false; BL.in0=now; }
  const ti=BL.in0?now-BL.in0:1e9, intro=ti<2500;
  // touchdowns: theirs or ours, once each
  const mine=P.phase==='dead'&&P.result&&P.result.type==='td'&&!WD, theirs=WD&&WD.end==='td'&&WD.state!=='pre'&&WD.state!=='live', key=mine?P:theirs?WD:null, go=mine?(tv?tv.kind==='td':!TDC):theirs;
  if (key&&go&&BL.done!==key){ BL.done=key; BL.p0=now; BL.who=mine?0:1; e.pour.style.background=T.c[BL.who]; e.pa.src=e.pb.src=LOGOS[T.t[BL.who].ab]||''; }
  const tp=BL.p0?now-BL.p0:1e9, pour=tp<380?0:tp<2700?1:tp<3150?2:0, hold=key&&(BL.done!==key||tp<2700);
  const us=+$('scUs').dataset.v||0, th=+$('scThem').dataset.v||0; if (BL.us==null||!hold){ if (BL.us!=null&&us!==BL.us) blPop(e.sc1); if (BL.them!=null&&th!==BL.them) blPop(e.sc2); BL.us=us; BL.them=th; }
  const fin=G.final&&!G.show, big=!up&&(intro||fin||tp<3300||(key&&go)), ball=fin?(BL.us>=BL.them?0:1):(WD||G.pendDrive)?1:0, [lab,flag]=key?[big?'':BL.lab||'',0]:pour?['',0]:blLabel(), qt=fin?(BL.us===BL.them?'TIE':T.t[ball].ab+' WINS'):$('bugQ').textContent.toUpperCase(), ck=fin?'FINAL':$('bugClk').textContent, pc=fin||big&&!intro?'':$('bugPc').textContent;
  const toOn=!hide&&!big&&!fin&&!up&&!TUT&&!(tv&&tv.kind==='td'), toOk=toOn&&G.to.us>0&&G.running&&(WD?WD.state==='post'||WD.state==='pre':P.phase==='presnap'||G.calling), xl=big?0:53;
  // the shape: slim if it fits, without the round if that helps, tight if not, and scaled only as a last resort
  const Lr=big?BL.L:BL.SL, Rr=big?BL.R:BL.SR, room=Rr-Lr-xl, wS=2*(146+46)+236, md=big?'big':room>=wS?'slim':room>=430?'tight':'mini', B=md==='big', mn=md==='mini', tg=md==='tight'||mn, po=T.po&&B;
  const Hh=B?48:32, tw=B?188:mn?44:tg?96:146, sw=B?56:mn?37:tg?40:46, dw=mn?86:tg?92:104, cw=mn?106:tg?112:132, M=B?96:dw+cw+(po?104:0), w=2*(tw+sw)+M, k=Math.min(1,(up?Math.min(W-16,w)*0.82/w:room/w)), m0=tw+sw, cx0=clamp(W/2,Lr+xl+w*k/2,Math.max(Lr+xl+w*k/2,Rr-w*k/2)), base=B?blBase()+(po?28:10):blBase();
  BL.on=!hide&&!up; BL.x0=cx0-w*k/2; BL.x1=cx0+w*k/2;
  const closed=intro&&ti<60, K=[md,ball,lab,flag,qt,ck,pc,BL.us,BL.them,G.to.us,G.to.them,Math.round(cx0),k.toFixed(3),base,pour,closed,fin,up,H].join('|');
  { const b=$('toBtn'), a=toOn+'|'+toOk+'|'+Math.round(BL.x0)+'|'+G.to.us+'|'+blBase(); if (a!==BL.to){ BL.to=a; b.classList.toggle('no',!toOk); b.style.visibility=toOn?'visible':'hidden'; b.style.pointerEvents=toOk?'auto':'none'; b.style.left=(BL.x0-51)+'px'; b.style.bottom=blBase()+'px'; b.style.setProperty('--n',G.to.us); } }   // always there, dim when you can't call one
  if (K===BL.k) return; BL.k=K;
  if (!key&&!big) BL.lab=lab;
  const px=n=>n+'px', C=(n,x,ww,y,h,o)=>{ const s=e[n].style; s.left=px(x); s.width=px(ww); s.bottom=px(y); s.height=px(h); if (o!=null) s.opacity=o; }, Q=(n,x,y,s)=>{ const t=e[n].style; t.left=px(x); t.top=px(y); t.transform='translate(-50%,-50%) scale('+s+')'; }, tx=(n,v)=>{ if (e[n].textContent!==v) e[n].textContent=v; };
  const fit=(n,mx)=>{ const v=e[n].textContent, f=BL.fw=BL.fw||{}, key2=n+v; if (!(key2 in f)||!f[key2]) f[key2]=e[n].offsetWidth; return f[key2]?Math.min(1,mx/f[key2]):1; };
  tx('kq',qt); tx('kc',ck); tx('kp',pc===''?'':':'+String(pc).padStart(2,'0')); if (lab||!B) tx('dt',lab); tx('sc1',String(BL.us)); tx('sc2',String(BL.them));
  const s=BL.m.style; s.left=px(cx0-w/2); s.width=px(w); s.height=px(Hh); if (up){ s.bottom=px(H-(46+Hh)); } else s.bottom=px(base); s.transform='scale('+k+')'; s.clipPath=closed?'inset(-40px 49.6% -40px 49.6%)':'inset(-40px -30px)';
  const d=ball?12:-12; BL.sk.style.transform='skewX('+d+'deg)'; for (const u of BL.un) u.style.transform='skewX('+-d+'deg)'; $('toBtn').style.transform='skewX('+d+'deg)';
  BL.sk.firstChild.style.opacity=T.po?1:0;
  C('t1',0,tw,0,Hh); C('t2',w-tw,tw,0,Hh); C('s1',tw,sw,0,Hh); C('s2',w-tw-sw,sw,0,Hh);
  C('ck',B?m0:m0+(!ball||po?dw:0),B?96:cw,0,Hh); if (B) C('dd',ball?w-tw-sw:m0-134,134,lab?48:22,23,lab?1:0); else C('dd',m0+(ball?M-dw:0),dw,0,Hh,1);
  if (B) C('rd',0,w,-20,20,po?1:0); else C('rd',m0+(ball?0:M-104),104,0,Hh,po?1:0); Q('rt',B?w/2:52,B?10:16,B?1:0.95);
  Q('dt',B?67:dw/2,B?11.5:16,fit('dt',B?118:mn?70:tg?76:86)*(tg?0.94:1)); e.dd.style.background=flag?'#ffe14d':T.c[ball]; e.dt.style.color=flag?'#0c0f18':'#fff';
  const solo=B&&pc==='', nk=fit('nm1',46), nk2=fit('nm2',46);
  if (B){ Q('kc',48,16,fit('kc',74)); Q('kq',solo?48:35,37,fit('kq',solo?78:40)*0.94); Q('kp',64,37,0.94); } else if (tg){ const o=mn?-2:0; Q('kc',(solo?64:56)+o,16,0.8*fit('kc',62)); Q('kq',(solo?24:18)+o,17.5,0.88*fit('kq',30)); Q('kp',93+o*2,17.5,0.88); } else { Q('kc',solo?78:66,16,0.87*fit('kc',66)); Q('kq',solo?33:25,17.5,fit('kq',36)); Q('kp',109,17.5,1); }
  e.kc.style.color=!fin&&$('bugClk').style.color==='rgb(255, 216, 74)'?'#ffd84a':'#fff'; e.kp.style.color=pc!==''&&+pc<=5?'#ff8a78':'#fff';
  for (const n of [1,2]){ const sd=n===1?'left':'right', E=(q,x,y,z,o)=>{ const t=e[q+n].style; t[sd]=px(x); t.top=px(y); t.transform='scale('+z+')'; t.transformOrigin=sd+' top'; if (o!=null) t.opacity=o; }, sh=T.po&&!tg?1:0, nn=n===1?nk:nk2;
    e['sa'+n].style[sd]=0; e['sa'+n].style.width=px(B?5:4); e['sb'+n].style[sd]=px(B?8:6); e['sb'+n].style.width=px(B?3:2);
    const g=e['lg'+n].style; g[sd]=px(B?17:mn?7:tg?10:13); g.transform='scale('+(B?1:tg?0.5:0.55)+')'; g.transformOrigin=sd+' bottom';
    if (B){ E('sd',86,17,1,sh); E('nm',87+10*sh,24-16.5*nn,1.14*nn,1); E('rc',142+9*sh,10,1,1); E('pp',142+9*sh,28,1,1); } else if (tg){ E('sd',47,9,0.7,0); E('nm',48,12-11.3*nn,0.78*nn,mn?0:1); E('rc',70,3,0.7,0); E('pp',49,24,0.62,mn?0:1); } else { E('sd',53,9,1,sh); E('nm',55+9*sh,16-13.5*nn,0.93*nn,1); E('rc',103+8*sh,3,0.93,0); E('pp',103+8*sh,12,0.9,1); }
    [...e['pp'+n].children].forEach((q,i)=>{ q.className=i<(n===1?G.to.us:G.to.them)?'':'off'; q.style.transform='skewX('+d+'deg)'; });
    const lose=fin&&BL.us!==BL.them&&ball!==n-1; e['s'+n].style.background=lose?'#1b2030':T.cell; Q('sc'+n,sw/2,Hh/2,(B?1:tg?0.68:0.72)*fit('sc'+n,B?48:52)); e['sc'+n].style.opacity=lose?0.6:1; e['sc'+n].style.filter=lose?'brightness(0) invert(1)':''; }
  // the cut and the colour behind it
  if (pour!==BL.po){ const p=e.pour, r=BL.who===1, was=BL.po; BL.po=pour; p.classList.toggle('p0',pour===0); if (pour===1&&was!==1){ p.style.transition='none'; p.style.clipPath=r?'inset(-30px 0 -10px 100%)':'inset(-30px 100% -10px 0)'; e.cut.style.transition='none'; e.cut.style.left=r?px(w-6):'-6px'; void p.offsetWidth; p.style.transition=''; e.cut.style.transition=''; e.cut.style.opacity=1; e.cut.style.left=r?'-6px':px(w-6); setTimeout(()=>{ e.cut.style.opacity=0; },470); }
    p.style.clipPath=pour===1?'inset(-30px 0 -10px 0)':(pour===2)!==r?'inset(-30px 0 -10px 100%)':'inset(-30px 100% -10px 0)'; } }
function blPop(e){ if (REDUCED) return; e.classList.remove('pop'); void e.offsetWidth; e.classList.add('pop'); }
// people on the near bench are only heads above the bar: fade them out where they pass behind it
function blHide(z){ if (!BL.on||QC||z.Y<proj(camY,-0.6).Y+2) return 1; const a=BL.x0-(QC?2:54), b=BL.x1+2; return z.X<=a||z.X>=b?1:clamp(1-Math.min(z.X-a,b-z.X)/14,0,1); }
{ const _b=bugTick; bugTick=function(){ const r=_b.apply(this,arguments); try{ blTick(); }catch(e){ if (!BL.err){ BL.err=1; console.error(e); } } return r; }; }
{ const _t=tvFrame; tvFrame=function(){ const r=_t.apply(this,arguments); try{ blTick(); }catch(e){ if (!BL.err){ BL.err=1; console.error(e); } } return r; }; }   // the field stops drawing during a TV shot, the scoreboard doesn't
// iPhones keep a strip at the bottom for the home bar: the near sideline moves up just enough for the bar to sit between the two
{ const _r=resize; resize=function(){ const r=_r.apply(this,arguments); try{ BL.sab=$('blHome').offsetHeight; BL.k=''; const top=H*0.2, bot=Math.min(H*0.9,H-(blBase()+37)); if (bot<H*0.9-0.5){ const dn=CAM.D, df=CAM.D+CFG.fieldW; F=(bot-top)/(CAM.Hc*(1/dn-1/df)); horizon=bot-CAM.Hc*F/dn; } }catch(e){ console.error(e); } return r; }; resize(); }
document.fonts&&document.fonts.ready.then(()=>{ BL.fw={}; BL.k=''; });
