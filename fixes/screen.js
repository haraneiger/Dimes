<script>
// iPhone home-screen apps sometimes get told the screen is one status bar shorter than it is (after a rotation, or coming back to the app).
// There the real size is known, so use it, only while the two disagree: --app is the height everything fills, and innerHeight agrees with it.
(function(){ var R=document.documentElement, d=Object.getOwnPropertyDescriptor(window,'innerHeight'), raw=function(){ return d&&d.get?d.get.call(window):R.clientHeight; }, now=0;
  function real(){ var h=raw(), w=window.innerWidth; if (navigator.standalone!==true) return h; var a=Math.min(screen.width,screen.height), b=Math.max(screen.width,screen.height), t=w>h?a:b, side=w>h?b:a; return Math.abs(w-side)<2&&t>h&&t-h<80?t:h; }
  function fit(){ var h=real(), off=h!==raw(); if (h+(off?.5:0)!==now){ now=h+(off?.5:0); R.classList.toggle('appfix',off); if (off) R.style.setProperty('--app',h+'px'); else R.style.removeProperty('--app'); window.dispatchEvent(new Event('resize')); } if (window.scrollY) window.scrollTo(0,0); }
  try{ if (d&&d.configurable&&d.get) Object.defineProperty(window,'innerHeight',{configurable:true,get:real}); }catch(e){}
  fit(); ['resize','orientationchange','pageshow','focus'].forEach(function(e){ window.addEventListener(e,function(){ fit(); setTimeout(fit,150); setTimeout(fit,600); }); }); document.addEventListener('visibilitychange',function(){ setTimeout(fit,60); setTimeout(fit,500); }); setInterval(fit,1000); })();
</script>
