# the near bench from behind: puts bench.js into ../index.html after the kicking view, and the two small hooks into the sidelines (also in life/life.js). Safe to run again
import os
D=os.path.dirname(os.path.abspath(__file__))+'/'; I=D+'../index.html'; s=open(I,encoding='utf8').read()
js='/*bench*/\n'+open(D+'bench.js',encoding='utf8').read()+'/*/bench*/\n'
if '/*bench*/\n' in s: i=s.index('/*bench*/\n'); j=s.index('/*/bench*/\n')+len('/*/bench*/\n')
else: i=j=s.index('/*/kickview*/\n')+len('/*/kickview*/\n')
s=s[:i]+js+s[j:]; L=D+'../life/life.js'; l=open(L,encoding='utf8').read()
for a,b in (("for (const y of LF_BY) add(y,lfX(t,4.9)+0.12,","for (const y of LF_BY) add(y,lfX(t,4.9)+(t==='D'&&bkOn()?-0.12:0.12),"),
  ("      const q=lfStaff(k,club,c.v,c.face<0); if (q){","      if (t==='D'&&bkOn()&&/^c/.test(k)){ const w=/^cw/.test(k)?bkStep(c.vx,c.vy,c.step):null, q=bkStaff(w?w[0]:k==='c3'?'up':'st',club,c.v,w?w[1]:false,w?0:c.face<0?-1:1); if (q) c._b=q; if (c._b){ if (!c._q){ c.vis=n; c._q=[c._b,'c0',1]; } lfPut(c._b,BK.M,z,2.5*z.s/112*1.02,1,{alpha:clamp((n-c.vis)/0.3,0.05,1),hop:k==='c3'&&!REDUCED?Math.abs(Math.sin(d*7))*0.12:0}); return; } }\n      const q=lfStaff(k,club,c.v,c.face<0); if (q){")):
    if b not in s: assert s.count(a)==1,a[:50]; s=s.replace(a,b)
    if b not in l: assert l.count(a)==1,a[:50]; l=l.replace(a,b)
open(I,'w',encoding='utf8').write(s); open(L,'w',encoding='utf8').write(l); print('bench in')
