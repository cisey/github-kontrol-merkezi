import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
const root='/github-kontrol-merkezi/',version='1.1.0',next='1.1.1-test';
let deployed=version;
const names=['index.html','app.mjs','core.mjs','style.css','sw.js','manifest.webmanifest','icon-192.svg','icon-512.svg','icon-maskable.svg'];
const mime={html:'text/html',mjs:'text/javascript',js:'text/javascript',css:'text/css',webmanifest:'application/manifest+json',svg:'image/svg+xml'};
const server=createServer(async(req,res)=>{try{const u=new URL(req.url,'http://localhost'),name=u.pathname===root?'index.html':u.pathname.slice(root.length);if(!u.pathname.startsWith(root)||!names.includes(name)){res.writeHead(404).end();return;}let text=await readFile(new URL('../'+name,import.meta.url),'utf8');if(deployed===next)text=text.replaceAll(version,next);res.writeHead(200,{'content-type':mime[name.split('.').pop()],'cache-control':'no-store'}).end(text);}catch{res.writeHead(500).end();}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
let browser;
try{
 browser=await chromium.launch({headless:true});
 const context=await browser.newContext(),url='http://127.0.0.1:'+server.address().port+root;
 const repos=Array.from({length:500},(_,i)=>({id:i+1,private:false,name:'project-'+String(i).padStart(3,'0'),full_name:'cisey/project-'+String(i).padStart(3,'0'),default_branch:'main',description:'Ölçek testi '+i,html_url:'https://github.com/cisey/project-'+String(i).padStart(3,'0'),pushed_at:'2026-12-16T00:00:00Z'}));
 let actionCalls=0,remaining=59;
 await context.route('https://api.github.com/**',async route=>{
  const req=route.request(),u=new URL(req.url()),headers={'access-control-allow-origin':'*','access-control-allow-methods':'GET, OPTIONS','access-control-allow-headers':'accept,x-github-api-version','access-control-expose-headers':'x-ratelimit-remaining,x-ratelimit-reset','x-ratelimit-remaining':String(remaining),'x-ratelimit-reset':String(Math.floor(Date.now()/1000)+1800)};
  if(req.method()==='OPTIONS')return route.fulfill({status:204,headers});
  if(u.pathname==='/users/cisey/repos'){const n=Number(u.searchParams.get('page'));return route.fulfill({status:200,headers,json:repos.slice((n-1)*100,n*100)});}
  if(u.pathname.endsWith('/actions/runs')){actionCalls++;remaining--;headers['x-ratelimit-remaining']=String(remaining);return route.fulfill({status:200,headers,json:{total_count:0,workflow_runs:[]}});}
  return route.fulfill({status:404,headers,json:{}});
 });
 const a=await context.newPage(),b=await context.newPage(),errors=[];for(const p of [a,b])p.on('pageerror',e=>errors.push(e.message));
 await a.goto(url);await a.locator('#repos article').first().waitFor();await a.waitForFunction(()=>document.querySelector('#list-count').textContent==='500/500 depo');
 await a.evaluate(()=>navigator.serviceWorker.ready);await a.waitForFunction(()=>!!navigator.serviceWorker.controller);
 await b.goto(url);await b.locator('#repos article').first().waitFor();await b.waitForFunction(()=>document.querySelector('#list-count').textContent==='500/500 depo');
 assert.equal(await a.locator('#repos article').count(),50);
 await a.locator('#view-rust').click();assert.equal(await a.locator('#rust-list article').count(),50);await a.locator('#rust-more').click();assert.equal(await a.locator('#rust-list article').count(),100);await a.locator('#rust-search').fill('project-499');assert.equal(await a.locator('#rust-list article').count(),1);assert.match(await a.locator('#rust-list').innerText(),/project-499/);await a.locator('#view-repos').click();
 const measurements=[];
 for(const width of [320,390,768,1440]){await a.setViewportSize({width,height:844});for(const theme of ['light','dark']){await a.evaluate(t=>document.documentElement.dataset.theme=t,theme);assert.equal(await a.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);const elapsed=await a.evaluate(()=>{const input=document.querySelector('#search'),start=performance.now();input.value='project-';input.dispatchEvent(new Event('input'));return performance.now()-start;});measurements.push({width,theme,filterMs:Math.round(elapsed*100)/100});assert.equal(await a.locator('#repos article').count(),50);}}
 await a.locator('#load-more').click();assert.equal(await a.locator('#repos article').count(),100);
 await a.locator('#search').fill('project-499');assert.equal(await a.locator('#repos article').count(),1);assert.match(await a.locator('#repos').innerText(),/project-499/);
 await b.locator('#search').fill('project-498');
 // Inject a valid quota observation, then exercise the real shared Web Lock and API response.
 await a.evaluate(()=>localStorage.setItem('gkm-api-budget-v1',JSON.stringify({remaining:6,reset:(Math.floor(Date.now()/1000)+1800)*1000,blockedUntil:0,observed:Date.now()})));
 remaining=6;
 await Promise.all([a.locator('#scan-all').click(),b.locator('#scan-all').click()]);
 await Promise.all([a.waitForFunction(()=>document.querySelector('#stop').disabled),b.waitForFunction(()=>document.querySelector('#stop').disabled)]);
 assert.equal(actionCalls,1,'only one request above the five-request reserve');
 // Keep both tabs open while a new, separately cached version is installed.
 await a.evaluate(()=>caches.open('foreign-cache-audit'));
 deployed=next;
 await a.evaluate(async()=>{const r=await navigator.serviceWorker.getRegistration();await r.update();});
 await a.locator('#apply-update').waitFor({state:'visible'});
 await context.setOffline(true);await a.reload();await a.locator('#apply-update').waitFor({state:'visible'});assert.match(await a.locator('footer').innerText(),/v1\.1\.0/);
 await context.setOffline(false);
 await a.locator('#apply-update').click();
 await Promise.all([a.waitForFunction(v=>document.querySelector('footer')?.textContent.includes(v),next),b.waitForFunction(v=>document.querySelector('footer')?.textContent.includes(v),next)]);
 await context.setOffline(true);await a.reload();await a.locator('#repos article').first().waitFor();assert.match(await a.locator('footer').innerText(),/v1\.1\.1-test/);
 const keys=await a.evaluate(()=>caches.keys());assert(keys.includes('foreign-cache-audit'));assert(keys.includes('gkm-shell-v'+next+'-footer'));assert(!keys.includes('gkm-shell-v'+version+'-footer'));
 assert.deepEqual(errors,[]);
 console.log('GKM audit: 500 repositories, layout/filter measurements:',JSON.stringify(measurements));
 console.log('GKM audit: shared quota and two-version PWA passed.');
 await context.close();
}finally{await browser?.close();await new Promise(r=>server.close(r));}
