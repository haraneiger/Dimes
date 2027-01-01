# puts kickview.js and the kicking art into ../index.html. Safe to run again after editing either (run build.py first if the art changed)
import hashlib,os,shutil,glob
D=os.path.dirname(os.path.abspath(__file__))+'/'; I=D+'../index.html'; s=open(I,encoding='utf8').read()
name='assets/kicks-%s.png'%hashlib.sha256(open(D+'kicks.png','rb').read()).hexdigest()[:8]; shutil.copy(D+'kicks.png',D+'../'+name)
js='/*kickview*/\n'+open(D+'kickview.js',encoding='utf8').read().replace('/*KSSRC*/',name).replace('/*KSMETA*/',open(D+'kicks.json').read())+'/*/kickview*/\n'
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:100]); s=s.replace(a,b)
if '/*kickview*/' in s: i=s.index('/*kickview*/\n'); j=s.index('/*/kickview*/\n')+len('/*/kickview*/\n'); s=s[:i]+js+s[j:]
else:
    i=s.index('/*/soul*/\n')+len('/*/soul*/\n'); s=s[:i]+js+s[i:]
    # the run-up takes its real time
    r("if (k.sw>=0.14) launch(P); return; }","if (k.sw>=(k.kind==='fg'?KF.T:0.14)) launch(P); return; }")
    # the scene: posts, refs, players and ball are drawn by kfScene; the old cut-outs only if the art hasn't loaded
    a=s.index("  // uprights (on the end line), gooseneck base behind them"); b=s.index("  if (!ballBehind) drawKBall(c);",a); b=s.index('\n',b)+1; s=s[:a]+"  if (KS.ok) kfScene(c); else {\n"+s[a:b]+"  }\n"+s[b:]
    r("if (k.tr) k.tr.forEach(","if (!KS.ok&&k.tr) k.tr.forEach("); r("if (q&&q.d>1&&P.phase!=='dead'){ const r=Math.max(6.5,q.s*0.42);","if (!KS.ok&&q&&q.d>1&&P.phase!=='dead'){ const r=Math.max(6.5,q.s*0.42);")
    r("g=cx.createRadialGradient(W*lx,ly,2,W*lx,ly,90); g.addColorStop(0,'#fff8e0'); g.addColorStop(0.08,'#fff2c0aa'); g.addColorStop(1,'#fff2c000'); cx.fillStyle=g; cx.fillRect(W*lx-90,ly-90,180,180);","g=cx.createRadialGradient(W*lx,ly,2,W*lx,ly,30); g.addColorStop(0,'#fff2c02e'); g.addColorStop(1,'#fff2c000'); cx.fillStyle=g; cx.fillRect(W*lx-30,ly-30,60,60);")   # no big glows round the lamps
    a=s.index("cx.save(); cx.translate(q.X,q.Y); cx.rotate(k.st==='flight'?k.ft*9:k.st==='muff'"); b=s.index("cx.restore(); }",a)+len("cx.restore(); }"); s=s[:a]+"if (!(b.z<0.5&&k.st!=='flight'&&(k.kind==='ko'||k.kind==='kr'&&!k.punt)&&/^(aim|approach|swing|set)$/.test(k.st))) kBall(q.X,q.Y,0.46*q.s*(k.st==='muff'?1.25:1),k.st==='flight'?k.ft*11:k.st==='muff'||k.st==='pile'?k.mr||0:k.st==='onside'&&!k.onW?k.ot*13:0); }"+s[b:]
    r("if (d===P.def[10] && k.punt && k.ft<0.55) continue;","if (d===P.def[10] && k.ft<0.55) continue;")   # their kicker finishes his kick before he runs
    # both end zones fit: the camera may slide until the near corner of the end line is in the picture
    r("const half=0.5*W/sMid(), lo=-10+half*0.96, hi=110-half*0.96+tdPan(); tf=clamp(tf,lo,hi);       // the end line is the edge of the shot","const half=0.5*W/sMid(), nr=(0.5*W-EZ_PAD())*CAM.D/F, lo=Math.min(-10+half*0.96,-10+nr), hi=Math.max(110-nr,110-half*0.96+tdPan()); tf=clamp(tf,lo,hi);       // the whole end zone is in the shot, near corner included")
    r("const presnapCam=()=>P.los+0.17*W/sMid();","const presnapCam=()=>P.los+0.17*W/sMid();\nlet EZ_IN=null; addEventListener('resize',()=>{ EZ_IN=null; }); function EZ_PAD(){ if (EZ_IN==null){ const e=document.createElement('i'); e.style.cssText='position:fixed;visibility:hidden;padding-left:env(safe-area-inset-left);padding-right:env(safe-area-inset-right)'; document.body.appendChild(e); const c=getComputedStyle(e); EZ_IN=Math.max(parseFloat(c.paddingLeft)||0,parseFloat(c.paddingRight)||0); e.remove(); } return 16+EZ_IN; }   // clear of the notch")
    # their extra points and touchback punts
    r("W_.pts=rand()<0.96?7:6; txt+=' · extra point '+(W_.pts===7?'good':'no good'); }","W_.pts=rand()<0.96?7:6; W_.pat=W_.pts===7; }")
    r("G.opp+=pat?7:6; G.after='kr';","G.opp+=pat?7:6; G.oppPat=pat; G.after='kr';")
    r("(WD.fgDone&&WD.fgGood?3:0)","(WD.pat!=null?(WD.base||0)+6+(WD.fgDone&&WD.fgGood?1:0):WD.fgDone&&WD.fgGood?3:0)"); r("WD.state!=='pre'?WD.pts:","WD.state!=='pre'?(WD.pat!=null?6:WD.pts):")
    r("dd.textContent = WD ? THEM_N()","dd.textContent = WD&&WD.fgv&&WD.pat!=null ? THEM_N().toUpperCase()+' · EXTRA POINT' : WD ? THEM_N()")
    r("if (l>=100) G.los=20; else { G.after='pr'; G.prLOS=clamp(Math.round(100-D.yl),1,99); G.prLand=l; G.los=G.prLOS; } }","G.after='pr'; G.prLOS=clamp(Math.round(100-D.yl),1,99); G.prLand=Math.min(l,106); G.los=G.prLOS; }")
    r("if (W_.land>=100) W_.msg2=R.them.by.P.short+' punts it into the end zone · touchback'; else W_.msg2=","W_.msg2=")
    r("if (W_.t>2.2){ if (W_.rem>0)","if (W_.t>(W_.end==='punt'?1.5:2.2)){ if (W_.rem>0)")
    r("(land>=100?'into the end zone, touchback':'it away · you field it')","'it away · you field it'")
    # skipping the rest of a drive still shows the kick at the end of it
    r("  else { const D=simDrive(G,W_.yl); D.pts=D.pts; G.pendDrive=null; applyDrive(G,D); }\n","  else { const D=simDrive(G,W_.yl); if (okShow(okPlay(D),()=>skipDone(D))) return; return skipDone(D); }\n  skipDone(null); }\nfunction skipDone(D){ if (D){ G.pendDrive=null; applyDrive(G,D); }\n")
    r("function wfSet(good,d){","function wfSet(good,d,pat){"); r("k.who=R.them.by.K?R.them.by.K.short:''; (G.rkO=","k.who=R.them.by.K?R.them.by.K.short:''; if (pat) k.pat=1; else (G.rkO=")
    r("const head= k.opp ? k.who+' · '+k.dist+' yards'","const head= k.opp ? k.who+' · '+(k.pat?'extra point':k.dist+' yards')")
    a=s.index("const D=FGPRE=simDrive(G,G.pendDrive.start), L=D.plays"); b=s.index("  }; }\n",a) if "  }; }\n" in s[a:a+3000] else -1
    e=s.index("return W_.go(); } }; }",a)+len("return W_.go(); } }; }"); s=s[:a]+"const D=FGPRE=simDrive(G,G.pendDrive.start); if (!okShow(okPlay(D),()=>_f.call(null,show))) return _f.call(this,show); }; }"+s[e:]
    r("const ty=k.opp?H*0.6:H*0.9;","const ty=KS.ok?H*0.5:k.opp?H*0.6:H*0.9;"); r("let go in the green',W/2,H*0.86","let go in the green',W*0.745,H*0.84",2); r("if (!s){ cx.font='700 20px Rubik,sans-serif'; cx.textAlign='center'; cx.fillStyle='#fff'; cx.strokeText('Pull back and hold","if (!s){ cx.font='700 16px Rubik,sans-serif'; cx.textAlign='center'; cx.fillStyle='#fff'; cx.strokeText('Pull back and hold")
    r("TV.crew.src,SHARE_AAC","TV.crew.src,KS.src,SHARE_AAC")
# the kick camera (kzOn in kickview.js): one picture, no chase, no slow motion, no freeze on a doink. Skipped once it's in
if 'kzOn(); drawKickBackdrop' not in s:
    a=s.index("function kvFollow(c){"); b=s.index('\n',a); s=s[:a]+"function kvFollow(c){ return c; }   // the move itself is kzOn, kicks/kickview.js"+s[b:]
    r("  drawKickBackdrop(c);\n  if (L>c.y+1.5)","  kzOn(); drawKickBackdrop(c);\n  if (L>c.y+1.5)"); r("  // aim: the first stretch of the flight, without the wind","  kzOff();\n  // aim: the first stretch of the flight, without the wind")
    r(" if (b.y>103&&!k.slo){ k.slo=1; P.slow=0.14; }",""); r("if (doink){ SFX.slap(); JU.hitstop=0.12; JU.punch=0.5; }","if (doink){ SFX.slap(); JU.punch=0.5; }")
    r("if (!k.short){ cx.fillStyle='rgba('+col+','+0.16*a+')'; cx.fillRect(A.X,B.Y,B.X-A.X,A.Y-B.Y); }","if (!k.short){ kzOn(); cx.fillStyle='rgba('+col+','+0.16*a+')'; cx.fillRect(A.X,B.Y,B.X-A.X,A.Y-B.Y); kzOff(); }")
    r("P.kick&&P.kick.pat?'EXTRA POINT':'FIELD GOAL TRY'","P.kick&&P.kick.crossed?'':P.kick&&P.kick.pat?'EXTRA POINT':'FIELD GOAL TRY'")   # the call goes up in its place
    r("const ty=KS.ok?H*0.5:k.opp?H*0.6:H*0.9;","const ty=H*0.22;")   # clear of the ball
open(I,'w',encoding='utf8').write(s); print(name)
