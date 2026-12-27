# cloud shadows lie on the grass: placed in field yards, drifting slowly on the wind, not tied to the screen. Run once.
import sys
p=sys.argv[1]; s=open(p,encoding='utf8').read()
a=s.index("cx.fillStyle='rgba(6,30,24,0.10)'; for (let i=0;i<2;i++){"); b=s.index("cx.fill(); } }",a)+len("cx.fill(); } }")
s=s[:a]+"clClouds(t); }"+s[b:]
f="function pwWash(farEdge){"; assert s.count(f)==1
s=s.replace(f,"""const CLOUDS=[[8,36,1],[54,17,0.85],[99,40,1.1],[146,24,0.9]], CLOUD_P=[[0,0,14,6.5],[11,3,9.5,5],[-11,-2.2,8.5,4.2],[3,-4.2,9,3.8]];   // [yard line, across, size]; puffs: [along, across, half length, half width]
function clClouds(t){ cx.save(); cx.beginPath(); { const a=proj(-14,0), b=proj(-14,CFG.fieldW+6); cx.rect(0,b.Y,W,H-b.Y); } cx.clip(); cx.fillStyle='rgba(6,30,24,0.10)';
  for (const [y0,x0,k] of CLOUDS){ const y=((y0+t*0.45+40)%180+180)%180-40, l=proj(y-24*k,x0).X, r=proj(y+24*k,x0).X; if (r<-20||l>W+20) continue; cx.beginPath();   // about a yard every two seconds, then round again from beyond the far end zone
    for (const [dy,dx,a,b] of CLOUD_P){ for (let i=0;i<=36;i++){ const n=i/36*Math.PI*2, q=proj(y+(dy+Math.cos(n)*a)*k,x0+(dx+Math.sin(n)*b)*k); i?cx.lineTo(q.X,q.Y):cx.moveTo(q.X,q.Y); } cx.closePath(); } cx.fill(); } cx.restore(); }
"""+f)
open(p,'w',encoding='utf8').write(s); print('ok')
