import sys
f=sys.argv[1]; s=open(f,encoding='utf-8').read()
a=s.index("// iPhone home-screen apps sometimes get told"); b=s.index("</script>",a)
s=s[:a]+"""// iPhone home-screen apps sometimes get told the screen is one status bar shorter than it is (on opening, after a rotation, or coming back to the app).
// The real size is known there, so the page is locked to it the whole time. It must never depend on what iOS says from moment to moment:
// stretching the page makes iOS change its answer, and following that answer made the whole game jump between two heights.
(function(){ var R=document.documentElement, d=Object.getOwnPropertyDescriptor(window,'innerHeight'), raw=function(){ return d&&d.get?d.get.call(window):R.clientHeight; }, now='', seen='';
  function lock(){ if (navigator.standalone!==true) return 0; var h=raw(), w=window.innerWidth, a=Math.min(screen.width,screen.height), b=Math.max(screen.width,screen.height), t=w>h?a:b, side=w>h?b:a; return Math.abs(w-side)<2&&t-h<80&&h-t<2?t:0; }
  function real(){ return lock()||raw(); }
  function fit(){ var t=lock(), k=t?'lock'+t:'raw'+raw(); if (k!==now){ now=k; R.classList.toggle('appfix',!!t); if (t) R.style.setProperty('--app',t+'px'); else R.style.removeProperty('--app'); window.dispatchEvent(new Event('resize')); } if (window.scrollY) window.scrollTo(0,0); }
  try{ if (d&&d.configurable&&d.get) Object.defineProperty(window,'innerHeight',{configurable:true,get:real}); }catch(e){}
  // iOS can announce a new size when nothing the game can see has changed: don't pass that on, every listener would redraw from scratch
  window.addEventListener('resize',function(e){ fit(); if (!e.isTrusted) return; var k=window.innerWidth+'x'+real(); if (lock()&&k===seen) e.stopImmediatePropagation(); seen=k; },true);
  fit(); ['orientationchange','pageshow','focus'].forEach(function(e){ window.addEventListener(e,function(){ fit(); setTimeout(fit,150); setTimeout(fit,600); }); }); document.addEventListener('visibilitychange',function(){ setTimeout(fit,60); setTimeout(fit,500); }); setInterval(fit,1000); })();
"""+s[b:]
open(f,'w',encoding='utf-8').write(s); print('ok')
