const C='ccarf-v12',F=['./','index.html','d1.js','d2.js','d3.js','d4.js','d5.js','d6.js','d7.js','d8.js','d9.js','d10.js','d11.js','d12.js','flows.js','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// Mạng trước, mất mạng mới dùng bản lưu: có bản mới là thấy ngay
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request)))});
