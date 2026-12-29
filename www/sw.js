// يحفظ اللعبة عشان تشتغل من غير إنترنت (نسخة الويب / الآيفون)
const CACHE='chickdoctor-v4';
const CORE=['./','./index.html','./manifest.webmanifest','./icons/icon-180.png','./icons/icon-192.png','./icons/icon-512.png','./fonts/cairo-arabic-800-normal.woff2','./fonts/cairo-arabic-900-normal.woff2','./fonts/cairo-latin-800-normal.woff2','./fonts/cairo-latin-900-normal.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  e.respondWith(caches.open(CACHE).then(c=>c.match(r,{ignoreSearch:true}).then(hit=>{const net=fetch(r).then(res=>{if(res.ok&&res.status===200)c.put(r,res.clone());return res;}).catch(()=>hit);return hit||net;})));});
