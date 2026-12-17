const VERSION='1.0.0',CACHE='gkm-shell-v'+VERSION+'-footer';
const SHELL=['./','./index.html','./app.mjs?v='+VERSION,'./core.mjs?v='+VERSION,'./style.css?v='+VERSION,'./manifest.webmanifest','./icon-192.svg','./icon-512.svg','./icon-maskable.svg'];
const scope=self.registration.scope,urls=new Set(SHELL.map(p=>new URL(p,scope).href));
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(CACHE);
 try{
  await cache.addAll(SHELL.map(path=>new Request(new URL(path,scope),{cache:'reload'})));
  for(const name of ['./','./index.html']){const html=await (await cache.match(new URL(name,scope).href)).text();if(!html.includes('app.mjs?v='+VERSION)||!html.includes('style.css?v='+VERSION))throw Error('Sürüm kabuğu tutarsız');}
 }catch(e){await caches.delete(CACHE);throw e;}
})()));
self.addEventListener('message',event=>{if(event.data?.type==='ACTIVATE_UPDATE')event.waitUntil(self.skipWaiting());});
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith('gkm-shell-')&&key!==CACHE)await caches.delete(key);await self.clients.claim();})()));
self.addEventListener('fetch',event=>{
 const req=event.request,url=new URL(req.url);
 if(req.method!=='GET'||url.origin!==self.location.origin||!url.href.startsWith(scope))return;
 if(req.mode==='navigate'&&(url.pathname===new URL('./',scope).pathname||url.pathname===new URL('./index.html',scope).pathname)){
  event.respondWith((async()=>{const cache=await caches.open(CACHE);return await cache.match(new URL('./index.html',scope).href)||Response.error();})());return;
 }
 if(urls.has(url.href))event.respondWith((async()=>{const cache=await caches.open(CACHE);return await cache.match(req)||fetch(req);})());
});
