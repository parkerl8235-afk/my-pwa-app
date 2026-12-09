const CACHE='garden-plan-v6235-seed-import-frost-weeks';
const A=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./garden-map.png'];
// Bypass the browser HTTP cache on install so a stale index.html is never re-cached.
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>Promise.all(A.map(u=>c.add(new Request(u,{cache:'reload'}))))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  // Pages: network first (so updates show immediately), fall back to cache offline.
  if(e.request.mode==='navigate'){
    e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match('./index.html'))));
    return;
  }
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));
});
