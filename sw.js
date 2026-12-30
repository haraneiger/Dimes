// The page: newest first, saved copy when offline. Art and sound (assets/): named by content, so a saved copy is always right and is never downloaded twice.
const C='dime-v3', A='dime-assets', HOME='./index.html', FILES=[HOME,'./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-180.png'];
self.addEventListener('install',e=>{ e.waitUntil(caches.open(C).then(c=>c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate',e=>{ e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C&&k!==A).map(k=>caches.delete(k))))); self.clients.claim(); });
// drop saved art the newest page no longer mentions
async function tidy(r){ const t=await r.text(), c=await caches.open(A); if (!t.includes('assets/')) return; for (const q of await c.keys()) if (!t.includes('assets/'+q.url.split('/assets/')[1].split('?')[0])) await c.delete(q); }
self.addEventListener('fetch',e=>{ const q=e.request, u=new URL(q.url);
  if (q.method!=='GET'||u.origin!==location.origin||u.pathname.endsWith('/version.txt')) return;
  if (u.pathname.includes('/assets/')) return e.respondWith(caches.open(A).then(async c=>{ const h=await c.match(q,{ignoreSearch:true}); if (h) return h; const r=await fetch(q); if (r.status===200) e.waitUntil(c.put(u.origin+u.pathname,r.clone())); return r; }));
  const home=q.mode==='navigate';
  e.respondWith(fetch(q,{cache:'no-store'}).then(r=>{ if (r.ok){ const a=r.clone(), b=home?r.clone():null; e.waitUntil(caches.open(C).then(c=>c.put(home?HOME:q,a)).then(()=>b&&tidy(b)).catch(()=>{})); } return r; })
    .catch(()=>caches.match(home?HOME:q,{ignoreSearch:true})));
});
