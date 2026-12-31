// ======================= HEROES: every man in the shows looks like himself =======================
// Helmet off. Each position has its own body, a stance and a celebration; skin, hair, beard, headband, eye black and number come from the player's own look (the one on his card).
// The sheet's top half is art stored as light and shade, the bottom half says what each pixel is: 50 skin, 100 jersey, 150 helmet, 200 hair.
const HERO_META=/*META*/;
const HERO_SRC='/*SRC*/';
const HR={ok:false,px:null,c:new Map()};
{ const im=new Image(); im.onload=()=>{ try{ const c=document.createElement('canvas'); c.width=im.width; c.height=im.height; const g=c.getContext('2d',{willReadFrequently:true}); g.drawImage(im,0,0); HR.w=im.width; HR.h=im.height/2; HR.px=pxClean(g.getImageData(0,0,im.width,im.height).data); HR.ok=true; }catch(e){} }; whenSeen(()=>{ im.src=HERO_SRC; }); }
const HR_POS={FB:'RB',P:'K',LS:'OL'}, hrPos=p=>HR_POS[p.pos]||(HERO_META[p.pos+'0']?p.pos:'LB'), HR_WALK={WR:'w1',CB:'w1',K:'w1',OL:'w3',DL:'w3'}, HR_SIZE={RB:0.95,CB:0.95,K:0.95,OL:1.05,DL:1.04,TE:1.03};
const HR_SKIN=['#f6d2b8','#e8b48f','#c98d63','#a8693f','#7d4a2b','#5a3521'], HR_HAIR=['#1c1410','#4a2c18','#d6b25a','#9a3e1c','#9b9b9b'];
const HR_NUM=['01110100011000110001100011000101110','00100011000010000100001000010001110','01110100010000100010001000100011111','11111000100010000010000011000101110','00010001100101010010111110001000010','11111100001111000001000011000101110','00110010001000011110100011000101110','11111000010001000100010000100001000','01110100011000101110100011000101110','01110100011000101111000010001001100'];
const hrCell=(p,pose,t)=>pose==='w'?(w=>w+'_'+Math.floor(t)%(w==='w3'?4:2))(HR_WALK[hrPos(p)]||'w2'):hrPos(p)+pose;
const hrSize=p=>(HR_SIZE[hrPos(p)]||1)*(1+clamp((p.ht||74)-74,-4,5)*0.006), hrWide=p=>[0.95,1,1.03,1.05][p.look.build??1];
function hrSprite(p,kit,cell,helm,flip){ const m=HERO_META[cell], L=p.look; if (!HR.ok||!m||!L) return null; const key=[cell,kit.jersey,kit.helmet,p.num,L.skin,L.hair,L.hairC,L.beard,L.band,L.eyeBlack,helm?1:0,flip?1:0].join(); let cv=HR.c.get(key); if (cv) return cv;
  cv=document.createElement('canvas'); cv.width=cv.height=128; const g=cv.getContext('2d'), D=g.createImageData(128,128), d=D.data, S=HR.px, W=HR.w, off=HR.h*W*4, K=kitOf({jersey:kit.jersey,helmet:kit.helmet,c1:kit.jersey,c2:kit.helmet}), sk=hexRGB(HR_SKIN[L.skin||0]), hc=hexRGB(HR_HAIR[L.hairC||0]), what=new Uint8Array(16384), X0=m.i%7*128, Y0=Math.floor(m.i/7)*128;
  const put=(i,r,q,b)=>{ d[i]=r; d[i+1]=q; d[i+2]=b; d[i+3]=255; }, skin=(i,k)=>put(i,sk[0]*Math.pow(k,0.9),sk[1]*Math.pow(k,1.05),sk[2]*Math.pow(k,1.12)), hair=(i,k)=>put(i,hc[0]*k,hc[1]*k,hc[2]*k);
  for (let y=0;y<128;y++) for (let x=0;x<128;x++){ const s=((Y0+y)*W+X0+x)*4; if (!S[s+3]) continue; const i=(y*128+x)*4, c=S[off+s]; what[i>>2]=c; if (c===50) skin(i,S[s]/128); else if (c===100||c===150){ const o=c===100?shadeTo(K.j,S[s]/255,0.8,0.3):shadeTo(K.h,S[s]/255,0.88,0.25); put(i,o[0],o[1],o[2]); } else put(i,S[s],S[s+1],S[s+2]); }
  // his number, on whatever part of the chest shows
  if (p.num!=null&&!/^(QB0|S0|RB0|K1)$/.test(cell)){ const n=String(p.num), w=n.length*6-1, ink=clLum(kit.jersey)>150?'#1a1f33':'#ffffff', q=hexRGB(ink); for (let k=0;k<n.length;k++) for (let b=0;b<35;b++) if (HR_NUM[+n[k]][b]==='1'){ const x0=k*6+b%5, x=m.nx-(w>>1)+(flip?w-1-x0:x0), y=m.hy+20+Math.floor(b/5), i=y*128+x; if (what[i]===100) put(i*4,q[0],q[1],q[2]); } }
  const layer=n=>{ const j=HERO_META[n]; if (j==null) return; for (let y=0;y<44;y++) for (let x=0;x<44;x++){ const s=((512+y)*W+j*44+x)*4, X=m.hx-20+x, Y=m.hy-20+y; if (!S[s+3]||X<0||Y<0||X>127||Y>127) continue; hair((Y*128+X)*4,S[s]/128); } };
  const at=(x,y,r,q,b)=>{ const i=((m.hy+y)*128+m.hx+x)*4; if (d[i+3]) put(i,r,q,b); }, open=/1$/.test(cell)&&!/^(K|CB|w)/.test(cell);
  if (L.beard===1){ for (let y=5;y<13;y++) for (let x=-2;x<11;x++){ const i=(m.hy+y)*128+m.hx+x; if (what[i]===50&&(x+y)%2===0){ d[i*4]*=0.74; d[i*4+1]*=0.76; d[i*4+2]*=0.8; } } } else if (L.beard) layer((open?'o':'b')+(L.beard-1));
  if (L.eyeBlack) for (const [x,y] of [[2,4],[3,4],[4,4],[8,4],[9,4]]) at(x,y,18,14,14);
  if (helm){ if (L.hair===3||L.hair===6) layer('h'+L.hair); const H=hrHelm(kit); if (H) for (const [x,y,r,q,b] of H){ const X=m.hx+x, Y=m.hy+y; if (X>=0&&Y>=0&&X<128&&Y<128) put((Y*128+X)*4,r,q,b); } }
  else if (L.hair!==7) layer('h'+(L.hair||0));
  if (L.band&&!helm) for (let x=-9;x<13;x++) for (let y=-6;y<-3;y++){ const k=y===-4?200:245; at(x,y,k,k,k+5); }
  g.putImageData(D,0,0); if (HR.c.size>260) HR.c.delete(HR.c.keys().next().value); HR.c.set(key,cv); return cv; }
// the game's own helmet, lifted off its running back and sized to these heads: for when they're on the field
const HR_HELM={}; function hrHelm(kit){ const key=kit.jersey+kit.helmet; if (HR_HELM[key]) return HR_HELM[key]; const a=clSprite({jersey:'#d22828',helmet:'#f0c23a'},'00',1), q=clSprite(kit,'00',1); if (!a||!q) return null; const A=a.getContext('2d').getImageData(0,0,60,30).data, Q=q.getContext('2d').getImageData(0,0,60,30).data, out=[];
  for (let y=0;y<30;y++) for (let x=29;x<60;x++){ const i=(y*60+x)*4; if (A[i+3]<150) continue; const [h,s,v]=rgb2hsv(A[i]/255,A[i+1]/255,A[i+2]/255), hole=x>42&&x<56&&y>13; if (hole&&h>8&&h<36&&s>0.3||hole&&v<0.3||y>19&&(h<12||h>340)&&s>0.45||y>20&&x<37||y>26&&v<0.45) continue; out.push([x-46,y-16,Q[i],Q[i+1],Q[i+2]]); } return HR_HELM[key]=out; }
// head and shoulders, for the small cards
function hrBust(p,kit,g,w,h){ const c=hrCell(p,0,0), q=hrSprite(p,kit,c), m=HERO_META[c]; if (!q) return false; g.imageSmoothingEnabled=false; g.clearRect(0,0,w,h); g.drawImage(q,m.hx-28,m.hy-20,60,60,0,0,w,h); return true; }
