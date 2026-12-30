// Newest files when online, the saved copy when offline.
const NAME="oet-prep-2",FILES=["./", "manifest.webmanifest", "lib/three.min.js", "icons/icon-192.png", "app.js", "boot.js", "content.js", "g3.js", "learn.js", "media.js", "more.js", "more2.js", "units.js", "units2.js"];
self.addEventListener("install",e=>e.waitUntil(caches.open(NAME).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==NAME&&n.startsWith("oet-prep")).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{if(e.request.method!=="GET"||new URL(e.request.url).origin!==location.origin)return;e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open(NAME).then(x=>x.put(e.request,c))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match("./"))))});
