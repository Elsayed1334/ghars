const C='ghars-v10';
const ASSETS=['./','./index.html','./style.css','./app.js','./data.js','./data-years.js','./data-week.js','./img/icon-192.png','./fonts/cairo-400.woff2','./fonts/cairo-700.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET') return;
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(res=>{
    const cp=res.clone(); caches.open(C).then(c=>c.put(e.request,cp)).catch(()=>{}); return res;
  }).catch(()=>caches.match('./index.html'))));
});
