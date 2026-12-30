const VERSION='1.1.0',CACHE='gkm-shell-v'+VERSION+'-footer';
const SHELL=['./','./index.html','./app.mjs?v='+VERSION,'./core.mjs?v='+VERSION,'./style.css?v='+VERSION,'./manifest.webmanifest','./icon-192.svg','./icon-512.svg','./icon-maskable.svg'];
const scope=self.registration.scope,urls=new Set(SHELL.map(p=>new URL(p,scope).href));
const htmlKeys=['./index.html','./'].map(p=>new URL(p,scope).href);
async function sameVersion(response){if(!response?.ok)return false;try{const html=await response.clone().text();return html.includes('src="app.mjs?v='+VERSION+'"')&&html.includes('href="style.css?v='+VERSION+'"');}catch{return false;}}
function recovery(){return new Response('<!doctype html><html lang="tr"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>GitHub Kontrol Merkezi</title><main style="max-width:35rem;margin:3rem auto;padding:1rem;font:16px system-ui"><h1>Uygulama kabuğu eksik</h1><p>Bağlantınızı açıp sayfayı yeniden yükleyin. Yeni bir sürüm bekliyorsa güncelleme tamamlandıktan sonra tekrar deneyin. Yerel favorileriniz ve etiketleriniz silinmedi.</p><p><a href="./">Yeniden dene</a></p></main></html>',{status:503,headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'}});}
async function restoreNavigation(){
 const cache=await caches.open(CACHE);
 for(const key of htmlKeys){const response=await cache.match(key);if(await sameVersion(response)){for(const other of htmlKeys)if(other!==key&&!(await sameVersion(await cache.match(other))))try{await cache.put(other,response.clone());}catch{}return response;}}
 try{const response=await fetch(new Request(htmlKeys[0],{cache:'reload',redirect:'error'}));if(await sameVersion(response)){for(const key of htmlKeys)try{await cache.put(key,response.clone());}catch{}return response;}}catch{}
 // Never use HTML from another version or expose an opaque network error.
 return recovery();
}
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(CACHE);
 try{
  await cache.addAll(SHELL.map(path=>new Request(new URL(path,scope),{cache:'reload'})));
  for(const key of htmlKeys)if(!(await sameVersion(await cache.match(key))))throw Error('Sürüm kabuğu tutarsız');
 }catch(e){await caches.delete(CACHE);throw e;}
})()));
self.addEventListener('message',event=>{if(event.data?.type==='ACTIVATE_UPDATE')event.waitUntil(self.skipWaiting());});
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith('gkm-shell-')&&key!==CACHE)await caches.delete(key);await self.clients.claim();})()));
self.addEventListener('fetch',event=>{
 const req=event.request,url=new URL(req.url);
 if(req.method!=='GET'||url.origin!==self.location.origin||!url.href.startsWith(scope))return;
 if(req.mode==='navigate'&&(url.pathname===new URL('./',scope).pathname||url.pathname===new URL('./index.html',scope).pathname)){
  event.respondWith(restoreNavigation());return;
 }
 if(urls.has(url.href))event.respondWith((async()=>{const cache=await caches.open(CACHE);return await cache.match(req)||fetch(req);})());
});
