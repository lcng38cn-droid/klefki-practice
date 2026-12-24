const CACHE='klefki-training-v4';
self.addEventListener('install',event=>event.waitUntil((async()=>{const c=await caches.open(CACHE);await c.addAll(['./','./index.html','./manifest.webmanifest']);await self.skipWaiting()})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const k of await caches.keys())if(k!==CACHE)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',event=>{if(event.request.method!=='GET')return;event.respondWith((async()=>{const c=await caches.open(CACHE);try{const r=await fetch(event.request);if(r.ok)c.put(event.request,r.clone());return r}catch{return await c.match(event.request)||Response.error()}})())});
