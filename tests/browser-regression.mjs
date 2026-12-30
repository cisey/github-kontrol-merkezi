import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
const root='/github-kontrol-merkezi/',version='1.1.0',cacheName='gkm-shell-v'+version+'-footer';
const names=['index.html','app.mjs','core.mjs','style.css','sw.js','manifest.webmanifest','icon-192.svg','icon-512.svg','icon-maskable.svg'];
const mime={html:'text/html',mjs:'text/javascript',js:'text/javascript',css:'text/css',webmanifest:'application/manifest+json',svg:'image/svg+xml'};
let differentHtml=false,htmlUnavailable=false;
const server=createServer(async(req,res)=>{try{const u=new URL(req.url,'http://localhost'),name=u.pathname===root?'index.html':u.pathname.slice(root.length);if(!u.pathname.startsWith(root)||!names.includes(name))return res.writeHead(404).end();if(htmlUnavailable&&name==='index.html'){res.destroy();return;}let body=await readFile(new URL('../'+name,import.meta.url),'utf8');if(differentHtml&&name==='index.html')body=body.replaceAll(version,'9.9.9');res.writeHead(200,{'content-type':mime[name.split('.').pop()],'cache-control':'no-store'}).end(body);}catch{res.writeHead(500).end();}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const origin='http://127.0.0.1:'+server.address().port,url=origin+root;
let browser;
try{
 browser=await chromium.launch({headless:true});
 const context=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
 const repo=(id=1,name='demo')=>({id,name,full_name:'cisey/'+name,html_url:'https://github.com/cisey/'+name,private:false,visibility:'public',default_branch:'main',pushed_at:'2026-12-26T00:00:00Z'});
 const A='a'.repeat(40),B='b'.repeat(40);let id=1,sha=A,conclusion='success',rust=true,malformed=false,long=false,privateCollision=false,drift=false,remaining=60,getCalls=0,scans=0,branchCalls=0;
 const longName='feature/'+'x'.repeat(84),unsafeTitle='Sıradan **başlık** [not](https://example.invalid/)';
 await context.addInitScript(()=>Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async text=>{window.__copied=text;}}}));
 const denied=[];
 await context.route('**/*',async route=>{
  const req=route.request(),u=new URL(req.url());
  if(u.origin===origin)return route.continue();
  if(u.origin!=='https://api.github.com'){denied.push(req.url());return route.abort();}
  const headers={'access-control-allow-origin':'*','access-control-allow-methods':'GET, OPTIONS','access-control-allow-headers':'accept,x-github-api-version','access-control-expose-headers':'x-ratelimit-remaining,x-ratelimit-reset','x-ratelimit-remaining':String(remaining),'x-ratelimit-reset':String(Math.floor(new Date('2026-12-26T23:59:00Z').getTime()/1000))};
  if(req.method()==='OPTIONS')return route.fulfill({status:204,headers});
  assert.equal(req.method(),'GET');assert.equal(req.headers().authorization,undefined);
  getCalls++;remaining--;headers['x-ratelimit-remaining']=String(remaining);let data;
  if(u.pathname==='/users/cisey/repos'){
   if(drift){data=u.searchParams.get('page')==='1'?Array.from({length:100},(_,i)=>repo(i+1,'r'+(i+1))):[repo(100,'r100')];}
   else data=[privateCollision?{...repo(id),visibility:'private'}:repo(id)];
  }else if(u.pathname.endsWith('/branches')){branchCalls++;data=[{name:'main',commit:{sha}},...(rust?[{name:'rust-migration',commit:{sha}}]:[])];}
  else if(u.pathname.endsWith('/commits'))data=[{sha,commit:{message:'commit '+sha[0]}}];
  else if(u.pathname.endsWith('/actions/runs')){
   const card=u.searchParams.get('per_page')==='1';if(card)scans++;
   data=malformed?{total_count:2,workflow_runs:[]}:{total_count:1,workflow_runs:[{id:1,name:'CI',head_sha:sha,head_branch:long&&card?longName:'main',status:'completed',conclusion,html_url:'https://github.com/cisey/demo/actions/runs/1'}]};
  }else if(u.pathname.endsWith('/contents'))data=[];
  else if(u.pathname.endsWith('/releases'))data=[{tag_name:'test-2',prerelease:true,html_url:'https://github.com/cisey/demo/releases/tag/test-2'}];
  else if(u.pathname.endsWith('/issues'))data=[{number:1,state:'open',title:unsafeTitle,html_url:'https://example.invalid/'}];
  else return route.fulfill({status:404,headers,json:{}});
  return route.fulfill({status:200,headers,json:data});
 });
 const p=await context.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.clock.install({time:new Date('2026-12-26T12:00:00Z')});
 await p.goto(url);await p.locator('#repos article').waitFor();await p.evaluate(()=>navigator.serviceWorker.ready);await p.waitForFunction(()=>!!navigator.serviceWorker.controller);
 const scan=async(force=true)=>{await p.locator(force?'#scan-all':'#scan').click();await p.waitForFunction(()=>document.querySelector('#stop').disabled);};
 const open=async()=>{await p.getByRole('button',{name:'Detay / devir'}).click();await p.locator('#copy:enabled').waitFor();};
 await scan();assert.match(await p.locator('#repos .status').innerText(),/Başarılı/);await open();assert.match(await p.locator('#branch-content').innerText(),/aaaaaaaaaaaa/);
 await p.locator('#copy').click();assert.match(await p.evaluate(()=>window.__copied),/a{40}/);await p.locator('#close').click();
 await p.locator('#view-rust').click();await p.locator('#rust-scan').click();await p.getByText('Rust dalı bulundu',{exact:true}).waitFor();await p.locator('#view-repos').click();
 sha=B;conclusion='failure';rust=false;await scan();assert.match(await p.locator('#repos .status').innerText(),/Başarısız/);const oldCalls=getCalls;await open();assert(getCalls>oldCalls);
 assert.match(await p.locator('#branch-content').innerText(),/bbbbbbbbbbbb/);assert.match(await p.locator('#branch-status').innerText(),/Başarısız/);
 await p.getByText('Açık Issue ve Pull Request',{exact:true}).click();await p.getByRole('button',{name:'Açık işleri getir'}).click();await p.locator('#work-result a').waitFor();
 await p.locator('#copy').click();const report=await p.evaluate(()=>window.__copied);
 assert.match(report,/b{40}/);assert.doesNotMatch(report,/a{40}/);assert(report.includes('` '+unsafeTitle+' `'));assert(report.includes('` test-2 ` · Ön sürüm'));assert(!report.includes('<https://example.invalid/>'));
 assert.match(await p.locator('#quota').innerText(),new RegExp('Kalan API isteği: '+remaining+'\\b'));
 await p.locator('#close').click();await p.locator('#view-rust').click();const oldBranch=branchCalls;await p.locator('#rust-scan').click();await p.getByText('Rust-migration dalı listede yok',{exact:true}).waitFor();assert(branchCalls>oldBranch);await p.locator('#view-repos').click();
 // Same full_name and push time is a new identity.
 id=2;conclusion='success';await p.locator('#owner-form button').click();await p.locator('#repos article').waitFor();assert.match(await p.locator('#repos .status').innerText(),/Henüz sorgulanmadı/);
 const oldScans=scans;await scan(false);assert.equal(scans,oldScans+1);assert.match(await p.locator('#repos .status').innerText(),/Başarılı/);
 // Inconsistent network evidence does not erase the last valid result.
 malformed=true;await scan();assert.match(await p.locator('#repos .status').innerText(),/Eski:.*Başarılı/);assert.match(await p.locator('#repos').innerText(),/Beklenmeyen/);
 malformed=false;long=true;await scan();for(const width of [320,390,768,1366]){await p.setViewportSize({width,height:844});for(const theme of ['light','dark']){await p.evaluate(t=>document.documentElement.dataset.theme=t,theme);assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);}}
 // Freshness and budget estimate advance without network calls.
 const oldNetwork=getCalls;assert.match(await p.locator('#budget-preview').innerText(),/en çok 0 istek/);
 await p.clock.fastForward(301000);await p.waitForFunction(()=>document.querySelector('#budget-preview').textContent.includes('en çok 1 istek'));assert.equal(getCalls,oldNetwork);assert.match(await p.locator('#repos .status').innerText(),/Eski:/);
 // Public/private contradiction fails closed and exact last verified public snapshot stays.
 privateCollision=true;await p.locator('#owner-form button').click();await p.locator('#snapshot-notice').waitFor({state:'visible'});assert.match(await p.locator('#snapshot-notice').innerText(),/önbellekten/);
 assert.equal(await p.evaluate(()=>JSON.parse(localStorage.getItem('gkm-repos-v2:cisey')).repos[0].visibility),'public');privateCollision=false;
 // Moving pagination only presents a clearly partial result and never replaces complete snapshot.
 drift=true;await p.locator('#owner-form button').click();await p.waitForFunction(()=>document.querySelector('#notice').textContent.includes('Kısmi liste'));
 assert.equal(await p.evaluate(()=>JSON.parse(localStorage.getItem('gkm-repos-v2:cisey')).repos.length),1);drift=false;await p.locator('#owner-form button').click();await p.getByRole('button',{name:'demo favori'}).waitFor();
 await p.getByRole('button',{name:'demo favori'}).click();await p.evaluate(()=>localStorage.setItem('unrelated-value','keep'));
 await p.clock.fastForward(8*86400000);await p.waitForFunction(()=>localStorage.getItem('gkm-repos-v2:cisey')===null&&localStorage.getItem('gkm-action-v3:cisey:cisey%2Fdemo:1')===null&&localStorage.getItem('gkm-action-v3:cisey:cisey%2Fdemo:2')===null);
 assert.equal(await p.evaluate(()=>localStorage.getItem('unrelated-value')),'keep');assert.equal(await p.getByRole('button',{name:'demo favori'}).getAttribute('aria-pressed'),'true');assert.match(await p.locator('#repos .status').innerText(),/Henüz sorgulanmadı/);
 // Partial cache recovery: sibling works offline and repairs missing key.
 const remove=async both=>p.evaluate(async({name,both,base})=>{const c=await caches.open(name);await c.delete(new URL('index.html',base).href);if(both)await c.delete(base);},{name:cacheName,both,base:url});
 await remove(false);await context.setOffline(true);await p.reload();await p.getByRole('heading',{name:'GitHub Kontrol Merkezi'}).waitFor();assert(await p.evaluate(async({name,base})=>!!await (await caches.open(name)).match(new URL('index.html',base).href),{name:cacheName,base:url}));
 await context.setOffline(false);await remove(true);await p.reload();await p.getByRole('heading',{name:'GitHub Kontrol Merkezi'}).waitFor();assert(await p.evaluate(async({name,base})=>!!await (await caches.open(name)).match(base),{name:cacheName,base:url}));
 await remove(true);htmlUnavailable=true;await context.setOffline(true);const recoveryResponse=await p.reload();assert.equal(recoveryResponse.status(),503);assert(recoveryResponse.fromServiceWorker());await p.getByRole('heading',{name:'Uygulama kabuğu eksik'}).waitFor();await context.setOffline(false);htmlUnavailable=false;
 differentHtml=true;await p.reload();await p.getByRole('heading',{name:'Uygulama kabuğu eksik'}).waitFor();assert.equal(await p.evaluate(async({name,base})=>!!await (await caches.open(name)).match(base),{name:cacheName,base:url}),false);
 differentHtml=false;await p.reload();await p.getByRole('heading',{name:'GitHub Kontrol Merkezi'}).waitFor();
 assert.deepEqual(errors,[]);assert.deepEqual(denied,[]);
 console.log('Audit 01–10: current branch/identity, evidence, Markdown, public visibility, quota/expiry, 8 layouts, pagination, partial/offline/mixed-version PWA recovery passed.');
 await context.close();
}finally{await browser?.close();await new Promise(r=>server.close(r));}
