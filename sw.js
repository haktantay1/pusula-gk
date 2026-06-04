/* Pusula GK — service worker (offline-first) */
const CACHE = "pusula-gk-v2";
const ASSETS = ["./","./index.html","./questions.js","./manifest.webmanifest",
  "./icon-192.png","./icon-512.png","./icon-512-maskable.png","./apple-touch-icon-180.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{const req=e.request;if(req.method!=="GET")return;
  e.respondWith(caches.match(req).then(c=>c||fetch(req).then(res=>{
    const u=new URL(req.url);
    if(res&&res.status===200&&(u.origin===location.origin||/gstatic|googleapis/.test(u.host))){const cp=res.clone();caches.open(CACHE).then(c=>c.put(req,cp))}
    return res}).catch(()=>c)))});
