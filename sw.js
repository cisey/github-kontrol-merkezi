const CACHE='gkm-shell-v0.7.0';
const SHELL=['./','./index.html','./app.mjs?v=0.7.0','./core.mjs?v=0.7.0','./style.css?v=0.7.0','./manifest.webmanifest','./icon-192.svg','./icon-512.svg','./icon-maskable.svg'];
const scope=self.registration.scope,urls=new Set(SHELL.map(p=>new URL(p,scope).href));
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(SHELL))));
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith('gkm-shell-')&&key!==CACHE)await caches.delete(key);await self.clients.claim();})()));
self.addEventListener('fetch',event=>{
 const req=event.request,url=new URL(req.url);
 if(req.method!=='GET'||url.origin!==self.location.origin||!url.href.startsWith(scope))return;
 if(req.mode==='navigate'&&(url.pathname===new URL('./',scope).pathname||url.pathname===new URL('./index.html',scope).pathname)){
  event.respondWith((async()=>{try{return await fetch(req);}catch{const cached=await caches.open(CACHE);return await cached.match(new URL('./index.html',scope).href)||Response.error();}})());return;
 }
 if(urls.has(url.href))event.respondWith((async()=>{const cache=await caches.open(CACHE);return await cache.match(req)||fetch(req);})());
});
