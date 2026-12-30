import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {readFile,mkdir} from 'node:fs/promises';
const root='/github-kontrol-merkezi/';
const files=['index.html','app.mjs','core.mjs','style.css','sw.js','manifest.webmanifest','icon-192.svg','icon-512.svg','icon-maskable.svg'];
const mime={html:'text/html',mjs:'text/javascript',js:'text/javascript',css:'text/css',webmanifest:'application/manifest+json',svg:'image/svg+xml'};
const server=createServer(async(req,res)=>{try{const path=new URL(req.url,'http://localhost').pathname,name=path===root?'index.html':path.slice(root.length);if(!path.startsWith(root)||!files.includes(name))return res.writeHead(404).end();res.writeHead(200,{'content-type':mime[name.split('.').pop()],'cache-control':'no-store'}).end(await readFile(new URL('../'+name,import.meta.url)));}catch{res.writeHead(500).end();}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const origin='http://127.0.0.1:'+server.address().port,url=origin+root;
const fixture=(owner,id,name,description)=>({id,name,full_name:owner+'/'+name,html_url:'https://github.com/'+owner+'/'+name,description,language:'JavaScript',private:false,visibility:'public',default_branch:'main',pushed_at:'2026-12-28T15:00:00Z'});
let repos=[fixture('cisey',1,'ornek-atlas','Sentetik harita projesi'),fixture('cisey',2,'ornek-aliskanlik','Sentetik mobil uygulama'),fixture('cisey',3,'ornek-analiz','Sentetik analiz aracı'),fixture('cisey',4,'uzun-proje-adi-'.repeat(8)+'beta','Sentetik uzun başlık testi')];
let browser,apiCalls=0,scanCalls=[];
try{
 browser=await chromium.launch({headless:true,...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{})});
 const context=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
 await context.route('**/*',async route=>{const req=route.request(),u=new URL(req.url());if(u.origin===origin)return route.continue();
  if(u.origin!=='https://api.github.com')return route.abort();assert(['OPTIONS','GET'].includes(req.method()));
  const headers={'access-control-allow-origin':'*','access-control-allow-methods':'GET, OPTIONS','access-control-allow-headers':'accept,x-github-api-version','access-control-expose-headers':'x-ratelimit-remaining','x-ratelimit-remaining':'55'};
  if(req.method()==='OPTIONS')return route.fulfill({status:204,headers});assert.equal(req.headers().authorization,undefined);apiCalls++;
  if(u.pathname==='/users/cisey/repos')return route.fulfill({headers,json:repos});
  if(u.pathname==='/users/other/repos')return route.fulfill({headers,json:[fixture('other',1,'ornek-atlas','Başka hesap')]});
  if(u.pathname.endsWith('/actions/runs')){scanCalls.push(u.pathname);return route.fulfill({headers,json:{total_count:0,workflow_runs:[]}});}
  await route.fulfill({status:404,headers,json:{}});
 });
 const p=await context.newPage(),err=[];p.on('pageerror',e=>err.push(e.message));
 await p.goto(url);await p.locator('#repos article').first().waitFor();await p.evaluate(()=>navigator.serviceWorker.ready);
 if(process.env.BASELINE){
  await mkdir(process.env.BASELINE,{recursive:true});for(const width of [320,390,1366])for(const theme of ['light','dark']){await p.setViewportSize({width,height:844});await p.evaluate(t=>document.documentElement.dataset.theme=t,theme);await p.screenshot({path:process.env.BASELINE+'/'+width+'-'+theme+'.png',fullPage:true});}
  console.log('Baseline captured with synthetic fixtures.');
 }else{
  await p.waitForFunction(()=>!!navigator.serviceWorker.controller);
  const editor=name=>p.getByRole('button',{name:name+' etiketlerini düzenle'});
  const add=async(name,text)=>{await editor(name).click();await p.locator('#labels-input').fill(text);await p.locator('#labels-save').click();await p.locator('#labels-dialog').waitFor({state:'hidden'});};
  const before=apiCalls;
  await add('ornek-atlas','Atlas, Mobil, atlas');await add('ornek-aliskanlik','Mobil, Aktif');await add('ornek-analiz','Analiz');
  assert.equal(apiCalls,before,'label assignment must not make GitHub request');
  assert.match(await p.locator('#notice').innerText(),/4 depo bulundu/,'labels must not hide API load status');
  assert.match(await p.locator('#group-filter').innerText(),/Mobil \(2\)/);
  await p.locator('#group-filter').selectOption('label:mobil');assert.equal(await p.locator('#repos article').count(),2);
  await p.locator('#search').fill('atlas');assert.equal(await p.locator('#repos article').count(),1);
  await p.locator('#search').fill('');await p.locator('#favorites').click();assert.equal(await p.locator('#repos article').count(),0);
  await p.locator('#favorites').click();await p.locator('#group-filter').selectOption('untagged');assert.equal(await p.locator('#repos article').count(),1);
  await p.locator('#group-filter').selectOption('all');
  await p.getByRole('button',{name:'Atlas grubunu filtrele'}).click();assert.equal(await p.locator('#group-filter').inputValue(),'label:atlas');assert.equal(await p.locator('#repos article').count(),1);
  await p.locator('#group-filter').selectOption('all');
  // User can cancel without altering labels and keyboard focus returns to editor.
  await editor('ornek-atlas').click();await p.locator('#labels-input').fill('İptal');await p.keyboard.press('Escape');await p.locator('#labels-dialog').waitFor({state:'hidden'});
  await p.waitForFunction(()=>document.activeElement?.dataset.focusKey==='labels:1');
  assert.match(await p.locator('#repos article').first().innerText(),/Atlas/);
  // Bounds and contrast roles, long text, focus and no overflow.
  const evidence=process.env.EVIDENCE;if(evidence)await mkdir(evidence,{recursive:true});
  for(const width of [320,390,1366])for(const theme of ['light','dark']){
   await p.setViewportSize({width,height:844});if(await p.locator('html').getAttribute('data-theme')!==theme)await p.locator('#theme').click();await p.locator('h1').click();
   assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),width+' '+theme+' overflow');
   const small=await p.locator('button:not([disabled]), select, input, textarea').evaluateAll(elements=>elements.flatMap(el=>{const r=el.getBoundingClientRect();return r.width>0&&r.height>0&&(r.width<43.5||r.height<43.5)?[{id:el.id,text:el.textContent,rect:[r.width,r.height]}]:[];}));
   assert.deepEqual(small,[],width+' '+theme+' small touch targets');
   if(evidence)await p.screenshot({path:evidence+'/'+width+'-'+theme+'.png',fullPage:true});
  }
  await p.setViewportSize({width:320,height:740});
  await editor('ornek-atlas').click();await p.locator('#labels-dialog').waitFor();
  assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  assert(await p.locator('#labels-save').isVisible());
  assert(await p.locator('#labels-save').evaluate(el=>{const r=el.getBoundingClientRect();return r.width>=44&&r.height>=44;}));
  if(evidence)await p.screenshot({path:evidence+'/label-editor-320.png',fullPage:false});
  await p.locator('#labels-cancel').click();
  await p.setViewportSize({width:390,height:844});
  await p.locator('#theme').click();const theme=await p.locator('html').getAttribute('data-theme');
  await p.reload();await p.locator('#repos article').first().waitFor();
  assert.equal(await p.locator('html').getAttribute('data-theme'),theme);
  assert.match(await p.locator('#group-filter').innerText(),/Mobil \(2\)/);
  // Real multi-tab storage synchronisation, same-repo stale editor conflict.
  const q=await context.newPage();await q.goto(url);await q.locator('#repos article').first().waitFor();
  await editor('ornek-atlas').click();await p.locator('#labels-input').fill('Eski düzenleme');
  await q.getByRole('button',{name:'ornek-atlas etiketlerini düzenle'}).click();await q.locator('#labels-input').fill('Atlas, Yeni');await q.locator('#labels-save').click();await q.locator('#labels-dialog').waitFor({state:'hidden'});
  await p.locator('#labels-save').click();await p.getByText('Başka sekmede etiketler değişti. Vazgeçip yeniden açın.',{exact:true}).waitFor();await p.locator('#labels-cancel').click();
  assert.match(await p.locator('#group-filter').innerText(),/Yeni \(1\)/);
  // Group-filtered scan touches just this repo, not all repos.
  await p.locator('#group-filter').selectOption('label:yeni');const currentCalls=scanCalls.length;
  await p.locator('#scan-all').click();await p.waitForFunction(()=>document.querySelector('#stop').disabled);
  assert.deepEqual(scanCalls.slice(currentCalls),['/repos/cisey/ornek-atlas/actions/runs']);
  await p.locator('#group-filter').selectOption('all');
  // Per-account and per-ID isolation.
  await p.locator('#owner').fill('other');await p.locator('#owner-form button').click();await p.waitForFunction(()=>document.getElementById('list-count').textContent==='1/1 depo');
  assert.doesNotMatch(await p.locator('#group-filter').innerText(),/Atlas|Yeni/);
  await p.locator('#owner').fill('cisey');await p.locator('#owner-form button').click();await p.waitForFunction(()=>document.getElementById('list-count').textContent==='4/4 depo');
  assert.match(await p.locator('#group-filter').innerText(),/Yeni \(1\)/);
  repos=[fixture('cisey',10,'ornek-atlas','Yeniden oluşturulmuş depo'),...repos.slice(1)];await p.locator('#owner-form button').click();await p.waitForFunction(()=>document.getElementById('list-count').textContent==='4/4 depo');
  assert.doesNotMatch(await p.locator('#group-filter').innerText(),/Yeni/);
  await context.setOffline(true);await p.reload();await p.locator('#repos article').first().waitFor();assert.match(await p.locator('#offline-notice').innerText(),/Çevrimdışı/);
  await add('ornek-atlas','Çevrimdışı');assert.match(await p.locator('#group-filter').innerText(),/Çevrimdışı \(1\)/);
  await context.setOffline(false);assert.deepEqual(err,[]);
  console.log('PASS group edit, filter, cancel/focus, quota-free labels, theme, 6 viewports, multi-tab conflict, scoped scanning, owner/id isolation, offline editing.');
 }
}finally{await browser?.close();server.close();}
