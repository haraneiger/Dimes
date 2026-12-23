# Makes player ratings and traits matter during plays. usage: python3 ratings/apply.py <index.html> <output.html>
import os,sys
src,dst=sys.argv[1:3]; d=os.path.join(os.path.dirname(os.path.abspath(__file__)),''); s=open(src).read(); assert 'RATINGS ON THE FIELD' not in s,'already applied'
def rep(a,b,n=1):
    global s
    c=s.count(a); assert c==n,(c,a[:110]); s=s.replace(a,b)
rep("// ======================= PLAYS & ROUTES =======================",open(d+'ratings.js').read()+"\n// ======================= PLAYS & ROUTES =======================")
rep("  P.phase='live'; P.t=0; }\nfunction pumpFake","  ratePlay(P); P.phase='live'; P.t=0; }\nfunction pumpFake")
rep("steerTo(r,b.tx,b.ty,CFG.recSpd[r.role],30,dt,20)","steerTo(r,b.tx,b.ty,recV(r),30,dt,20)")
rep("r.faking=false; r.R=routeBuild(r.x, r.y, CFG.recSpd[r.role],","r.faking=false; r.R=routeBuild(r.x, r.y, recV(r),")
rep("maxS=CFG.carSpd[c.role];","maxS=CFG.carSpd[c.role]*(c.sm||1);")
rep("const spd=brk?Math.min(CFG.breakdownSpd,CFG.pursuitSpd[d.role]):CFG.pursuitSpd[d.role];","const spd=(brk?Math.min(CFG.breakdownSpd,CFG.pursuitSpd[d.role]):CFG.pursuitSpd[d.role])*(d.sm||1);")
rep("top=esc?CFG.qbEscSpd:CFG.qbShuffleSpd;","top=esc?CFG.qbEscSpd*(qb.sm||1):CFG.qbShuffleSpd;")
rep("  const d=nearestRusher(P); if (d<S.pressR) s+=S.press*(S.pressR-d);\n","  const d=nearestRusher(P), pr=d<S.pressR?S.press*(S.pressR-d):0;\n")
rep("  s+= sp<3.6 ? 0.1*sp : 0.36+0.35*(sp-3.6);\n  return s;","  s+= sp<3.6 ? 0.1*sp : 0.36+0.35*(sp-3.6);\n  return rateSigma(P,s,pr,dist);")
rep("v=flightSpeed(d,arc), T=Math.max(0.25,d/v);\n  P.ball=","v=flightSpeed(d,arc)*(1+(1-arc)*(0.035*rz(qb,'Arm')+(hasTr(qb,'Gunslinger')?0.04:0))), T=Math.max(0.25,d/v);\n  P.ball=")
rep("clamp(CFG.catchContested+Pl.catch*away-(crowd>=2?0.12:0),0.05,0.95) : CFG.catchOpen;","clamp(CFG.catchContested+Pl.catch*away-(crowd>=2?0.12:0)+rateCatch(P,best,nDef,true),0.05,0.95) : CFG.catchOpen+rateCatch(P,best,nDef,false);")
rep("*(crowd>=2?1.35:1));\n","*(crowd>=2?1.35:1)*(nDef?ratePick(P,nDef):1));\n")
rep("if (lane){ pi*=0.45; pd*=0.8; }","if (lane){ pi*=0.45; pd*=0.8; } pi*=ratePick(P,best); pd*=clamp(1+0.08*rz(best,'Ball skills'),0.8,1.2);")
rep("(alone?1.05:0.8));".replace("(alone","(open?1.25:alone"),"(open?1.25:alone?1.05:0.8))*rateBreak(c,d);")
rep("rand() < timing*who*Math.pow(0.6, P.jkN||0)","rand() < timing*who*rateJuke(c,d)*Math.pow(0.6, P.jkN||0)")
rep("spot:c.y + (kind==='behind'?0.8:kind==='front'?-0.3:0.2),","spot:Math.min(99.4,c.y + (kind==='behind'?0.8:kind==='front'?-0.3:0.2)+rateLean(c)),")
rep("lbs[0].climb=true; } // a lineman climbs to the backer\n","lbs[0].climb=true; } // a lineman climbs to the backer\n    rateRun(P);\n")
rep("best.shedT=P.t+rr(0.45,1.1);","best.shedT=P.t+rr(0.45,1.1)*clamp(1+0.18*rz(o,'Blocking')-0.12*rz(best,'Run stop')+(hasTr(o,'Sixth lineman')?0.2:0),0.6,1.6);")
rep("hyp(d.x-qb.x,d.y-qb.y)<CFG.sackR){\n","hyp(d.x-qb.x,d.y-qb.y)<CFG.sackR && !(P.slipD===d && P.t<P.slipT)){\n        if (!P.slipD && hasTr(qb,'Escape artist') && rand()<0.4){ P.slipD=d; P.slipT=P.t+0.7; d.vx*=-0.4; d.vy*=0.6; fx(P,qb.x,qb.y+1.5,'SLIPS THE SACK','#7df0b0',15); P.slow=0.25; continue; }\n")
rep("function fgMake(fgd){ return rand()<clamp(1.02-(fgd-20)*0.019,0.25,0.98); }","function fgMake(fgd){ return rand()<clamp(1.02-(fgd-20)*0.019+rateFgOpp()*(fgd>35?1.4:0.7),0.2,0.99); }")
# simmed opponent drives
rep("  const plays=[]; let yl=clamp(Math.round(start),1,99), down=1,","  const rd=rateSim(G);\n  const plays=[]; let yl=clamp(Math.round(start),1,99), down=1,")
rep("if (rand()<0.065){ y=-Math.round(rr(3,9));","if (rand()<0.065*(1-0.025*rd)){ y=-Math.round(rr(3,9));")
rep("else if (rand()<0.026){ y=Math.round(rr(6,24)); pl.kind='int';","else if (rand()<0.026*(1-0.03*rd)){ y=Math.round(rr(6,24)); pl.kind='int';")
rep("else if (rand()<0.64){ pl.tgt=","else if (rand()<0.64+0.005*rd){ pl.tgt=")
rep("3+(-Math.log(1-rand()))*7.5))","3+(-Math.log(1-rand()))*7.5*(1+0.014*rd)))")
rep("Math.round(4.0+gauss()*3.3)","Math.round(4.0+0.07*rd+gauss()*3.3)")
# kicking
rep("w=0.085-0.04*clamp((d-30)/25,0,1); return {lo:hi-w, hi}; }","K=rateK(), w=(0.085-0.04*clamp((d-30)/25,0,1))*clamp(1+0.2*rz(K,'Accuracy')+(G&&G.qtr>=4&&hasTr(K,'Ice veins')?0.2:0),0.65,1.5); return {lo:hi-w, hi}; }")
rep("j={power:clamp(a.power*(1+gauss()*0.012),0,1.02)*(g==='over'?1.02:1),","kl=1+0.035*Math.max(0,rz(rateK(),'Power'))+(hasTr(rateK(),'Big leg')?0.03:0), j={power:clamp(a.power*(1+gauss()*0.012),0,1.02)*(g==='over'?1.02:1)*kl,")
# say what the traits really do
rep("Reads the defense faster: his hot read is lit before the snap.","Stays calm: pressure hurts his throws much less.")
rep("Big hits that jar the ball loose.","Big hits that break up tough catches.")
open(dst,'w').write(s); print('ok',len(s))
