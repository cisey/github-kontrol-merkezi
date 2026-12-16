const CACHE='gkm-shell-v0.8.1';
const SHELL=['./','./index.html','./app.mjs?v=0.8.1','./core.mjs?v=0.8.1','./style.css?v=0.8.1','./manifest.webmanifest','./icon-192.svg','./icon-512.svg','./icon-maskable.svg'];
const scope=self.registration.scope,urls=new Set(SHELL.map(p=>new URL(p,scope).href));
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(SHELL.map(path=>new Request(new URL(path,scope),{cache:'reload'}))))));
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith('gkm-shell-')&&key!==CACHE)await caches.delete(key);await self.clients.claim();})()));
self.addEventListener('fetch',event=>{
 const req=event.request,url=new URL(req.url);
 if(req.method!=='GET'||url.origin!==self.location.origin||!url.href.startsWith(scope))return;
 if(req.mode==='navigate'&&(url.pathname===new URL('./',scope).pathname||url.pathname===new URL('./index.html',scope).pathname)){
  event.respondWith((async()=>{try{const response=await fetch(req);if(response.ok)return response;throw Error('Navigation HTTP '+response.status);}catch{const cached=await caches.open(CACHE);return await cached.match(new URL('./index.html',scope).href)||Response.error();}})());return;
 }
 if(urls.has(url.href))event.respondWith((async()=>{const cache=await caches.open(CACHE);return await cache.match(req)||fetch(req);})());
});
