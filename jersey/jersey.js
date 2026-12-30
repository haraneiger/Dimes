// ---- the uniform: every club wears its own symbol on the chest, its own trim on the sleeves and collar ----
const JR_EMB=/*EMB*/;
const JR_KIT=new Map(), JR_C=new Map();
// whose shirt is this? The colours say so first (a man who just signed is already in the new club's kit), then his team
function jrClub(p,kit){ if (/^#(343b52|5a6484)$/i.test(kit.jersey)) return ''; if (!JR_KIT.size) for (const id of ['throw','black','white','alt','home']) for (const t of TEAMS){ const k=clKit(t,id); JR_KIT.set((k.jersey+k.helmet).toLowerCase(),t.ab); }
  const hit=JR_KIT.get((kit.jersey+kit.helmet).toLowerCase()); if (hit) return hit; let ab=(p.ref||p).team; if (ab==='O') ab=MATCH.us.ab; else if (ab==='D') ab=MATCH.them.ab; return JR_EMB[ab]?ab:''; }
function jrLook(p,kit){ const ab=jrClub(p,kit), key=ab+kit.jersey+kit.helmet, o=JR_C.get(key); if (o) return o; const t=teamBy(ab), far=(c,n)=>clDist(c,kit.jersey)>=n, light=clLum(kit.jersey)>150, dark=t&&clLum(t.c1)<130?t.c1:'#1a1f33';
  const trim=[kit.helmet,t&&t.c2,t&&t.c1,'#ffffff'].find(c=>c&&far(c,95))||(light?'#1a1f33':'#ffffff'), e=ab&&JR_EMB[ab];
  // a colour that would vanish into this shirt is swapped for one that won't
  const cols=e?e[0].map((c,i)=>far(c,i?70:110)?c:light?(i?clMix(dark,'#ffffff',0.35):dark):(i?trim:'#ffffff')):null;
  const v={ab,trim,ink:light?dark:'#ffffff',emb:e?e[1]:null,cols:cols&&cols.map(hexRGB),jersey:hexRGB(kit.jersey)}; JR_C.set(key,v); return v; }
// collar and chest. Returns how far the number moves down to make room for the symbol
function jrFront(d,what,m,p,J,flip,cell,put){ if (m.hx==null) return 0; const tc=hexRGB(J.trim), hit=[];
  for (let y=m.hy+8;y<m.hy+21;y++) for (let x=m.hx-11;x<m.hx+14;x++){ const i=y*128+x; if (what[i]===100&&(what[i-128]===50||what[i-129]===50&&what[i-1]!==100||what[i-127]===50&&what[i+1]!==100)) hit.push(i); } for (const i of hit) put(i*4,tc[0],tc[1],tc[2]);
  if (!J.emb||!m.nx) return 0; const X0=m.nx-5, Y0=m.hy+17, free=(x0,y0,w,h)=>{ let n=0; for (let y=0;y<h;y++) for (let x=0;x<w;x++) if (what[(y0+y)*128+x0+x]===100) n++; return n/(w*h); };
  const num=p.num!=null&&!/^(QB0|S0|RB0|K1)$/.test(cell); let drop=0, x0=X0, y0=Y0; const mid=free(X0,Y0,11,11)>=0.8;
  if (mid&&(!num||free(m.nx-6,m.hy+30,12,7)>0.72)) drop=num?10:0;
  else { // a ball or crossed arms in the way: wear it on whatever part of the chest shows, clear of the number
    let best=null; for (let y=m.hy+12;y<m.hy+34;y++) for (let x=m.nx-25;x<m.nx+16;x++){ if (x<1||x>115||num&&x+11>m.nx-7&&x<m.nx+7&&y+11>m.hy+19&&y<m.hy+28) continue; const f=free(x,y,11,11); if (f<0.86) continue; const c=(1-f)*60+Math.abs(x+5-m.nx)*0.5+Math.abs(y-m.hy-17)*0.7; if (!best||c<best[0]) best=[c,x,y]; }
    if (!best) return 0; x0=best[1]; y0=best[2]; }
  for (let k=0;k<121;k++){ const c='abc'.indexOf(J.emb[k]); if (c<0) continue; const x=x0+(flip?10-k%11:k%11), i=(y0+Math.floor(k/11))*128+x; if (what[i]===100){ const q=J.cols[c]; put(i*4,q[0],q[1],q[2]); } } return drop; }
