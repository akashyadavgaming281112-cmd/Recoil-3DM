const C='recoil-arena-v1',URLS=['./','index.html','manifest.webmanifest','icon.svg','https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>Promise.allSettled(URLS.map(u=>c.add(u)))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const same=new URL(e.request.url).origin===location.origin;
const keep=r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r};
e.respondWith(same?fetch(e.request).then(keep).catch(()=>caches.match(e.request)):caches.match(e.request).then(m=>m||fetch(e.request).then(keep)))});
