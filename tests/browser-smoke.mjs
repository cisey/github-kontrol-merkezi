import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
const mime={html:'text/html',mjs:'text/javascript',js:'text/javascript',css:'text/css',webmanifest:'application/manifest+json',svg:'image/svg+xml'};
const server=createServer(async(req,res)=>{try{const path=new URL(req.url,'http://localhost').pathname;const name=path==='/'?'index.html':path.slice(1);if(!['index.html','app.mjs','core.mjs','style.css','sw.js','manifest.webmanifest','icon-192.svg','icon-512.svg','icon-maskable.svg'].includes(name)){res.writeHead(404).end();return;}res.writeHead(200,{'content-type':mime[name.split('.').pop()]});res.end(await readFile(new URL('../'+name,import.meta.url)));}catch{res.writeHead(500).end();}});
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
let browser;
try {
browser=await chromium.launch({headless:true});
const page=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
const errors=[];page.on('pageerror',e=>errors.push(e.message));
const repo={id:1,private:false,name:'example',full_name:'cisey/example',html_url:'https://github.com/cisey/example',default_branch:'main',language:'JavaScript',description:'Test',pushed_at:'2026-12-16T09:00:00Z'};
let calls=0,scanCalls=0;
await page.route('https://api.github.com/**',async route=>{
 const req=route.request(),headers={'access-control-allow-origin':'*','access-control-allow-methods':'GET, OPTIONS','access-control-allow-headers':'accept,x-github-api-version','access-control-expose-headers':'x-ratelimit-remaining','x-ratelimit-remaining':'59'};
 if(req.method()==='OPTIONS'){await route.fulfill({status:204,headers});return;}
 const url=new URL(req.url()),path=url.pathname;
 let data;
 if(path==='/users/cisey/repos'){calls++;data=[repo];}
 else if(path==='/repos/cisey/example/branches')data=[{name:'main',commit:{sha:'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa'}},{name:'rust-migration',commit:{sha:'bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb'}}];
 else if(path==='/repos/cisey/example/commits'){const rust=url.searchParams.get('sha')==='rust-migration';data=[{sha:rust?'bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb':'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',commit:{message:rust?'Rust change':'Main change'}}];}
 else if(path==='/repos/cisey/example/actions/runs'){if(url.searchParams.get('per_page')==='1')scanCalls++;const rust=url.searchParams.get('branch')==='rust-migration';data={total_count:1,workflow_runs:[{id:rust?12:11,run_attempt:2,name:'CI',status:'completed',conclusion:rust?'failure':'success',head_branch:rust?'rust-migration':'main',head_sha:rust?'bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb':'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',html_url:'https://github.com/cisey/example/actions/runs/1'}]};}
 else if(path==='/repos/cisey/example/contents'){const rust=url.searchParams.get('ref')==='bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb';data=[{type:'file',name:rust?'DEVIR.md':'README.md',html_url:'https://github.com/cisey/example/blob/'+(rust?'rust-migration/DEVIR.md':'main/README.md')}];}
 else if(path==='/repos/cisey/example/compare/aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa...bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb')data={status:'ahead',ahead_by:3,behind_by:0};
 else if(path==='/repos/cisey/example/contents/DEVIR.md'&&url.searchParams.get('ref')==='bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb'){const b=Buffer.from('Rust kalan görev');data={type:'file',encoding:'base64',size:b.length,content:b.toString('base64')};}
 else if(path==='/repos/cisey/example/git/commits/bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb')data={tree:{sha:'tree-b'}};
 else if(path==='/repos/cisey/example/git/trees/tree-b')data={truncated:false,tree:[{type:'blob',path:'rust/AUDIT_TRACKER.md'}]};
 else if(path==='/repos/cisey/example/contents/rust/AUDIT_TRACKER.md'&&url.searchParams.get('ref')==='bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb'){const b=Buffer.from('Bağımsız denetim bulgusu');data={type:'file',encoding:'base64',size:b.length,content:b.toString('base64')};}
 else if(path==='/repos/cisey/example/releases')data=[{tag_name:'v1',html_url:'https://github.com/cisey/example/releases/tag/v1',assets:[{name:'example.exe',size:1048576,browser_download_url:'https://github.com/cisey/example/releases/download/v1/example.exe'}]}];
 else if(path==='/repos/cisey/example/actions/runs/12/attempts/2/jobs')data={total_count:1,jobs:[{name:'Rust build',status:'completed',conclusion:'failure',html_url:'https://github.com/cisey/example/actions/runs/12/job/99',steps:[{name:'cargo test',status:'completed',conclusion:'failure'}]}]};
 else if(path==='/repos/cisey/example/issues')data=[{number:1,title:'Fix test',state:'open',html_url:'https://github.com/cisey/example/issues/1'},{number:2,title:'Rust PR',state:'open',pull_request:{},html_url:'https://github.com/cisey/example/pull/2'}];
 else if(path==='/repos/cisey/example/pages')data={html_url:'https://cisey.github.io/example/',status:'built',source:{branch:'main',path:'/'}};
 else{await route.fulfill({status:404,headers,json:{message:'unexpected route'}});return;}
 await route.fulfill({status:200,headers,json:data});
});
await page.goto('http://127.0.0.1:'+server.address().port+'/');
await page.locator('#repos article').waitFor({timeout:10000});
assert.match(await page.locator('#notice').innerText(),/1 depo bulundu/);
assert.equal(calls,1);
assert.equal(await page.locator('.metric[data-state="unknown"] b').innerText(),'1');
assert.equal(await page.locator('.metric[data-state="success"] b').innerText(),'0');
assert.equal(await page.locator('.metric').count(),8);
assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
assert.match(await page.locator('#repos').innerText(),/example/);
await page.locator('#scan').click();
await page.locator('#repos .status.success').waitFor({timeout:10000});
assert.match(await page.locator('#repos .status').innerText(),/Başarılı/);
assert.equal(await page.locator('.metric[data-state="success"] b').innerText(),'1');
assert.equal(await page.locator('.metric[data-state="unknown"] b').innerText(),'0');
await page.locator('.metric[data-state="failure"]').click();
assert.equal(await page.locator('#repos article').count(),0);
await page.locator('.metric[data-state="all"]').click();
assert.equal(await page.locator('#repos article').count(),1);
await page.getByRole('button',{name:'example favori'}).click();
assert.equal(await page.getByRole('button',{name:'example favori'}).getAttribute('aria-pressed'),'true');
await page.locator('#favorites').click();
assert.equal(await page.locator('#repos article').count(),1);
await page.locator('#favorites').click();
await page.locator('#view-activity').click();
assert.equal(await page.locator('#activity-panel').isVisible(),true);
assert.match(await page.locator('#activity-panel').innerText(),/Son push/);
await page.locator('#view-rust').click();
assert.match(await page.locator('#rust-list').innerText(),/Taranmadı/);
await page.locator('#rust-scan').click();
await page.getByRole('button',{name:'Dalı incele'}).waitFor({timeout:10000});
assert.match(await page.locator('#rust-list').innerText(),/Rust dalı bulundu/);
await page.getByRole('button',{name:'Dalı incele'}).click();
await page.locator('#branch-status.failure').waitFor({timeout:10000});
assert.equal(await page.locator('#detail-branch').inputValue(),'rust-migration');
await page.locator('#close').click();
await page.locator('#view-repos').click();
await page.getByRole('button',{name:'Detay / devir'}).click();
await page.locator('#branch-status.success').waitFor({timeout:10000});
assert.match(await page.locator('#branch-content').innerText(),/Main change/);
await page.locator('#detail-branch').selectOption('rust-migration');
await page.locator('#branch-status.failure').waitFor({timeout:10000});
const branchText=await page.locator('#branch-content').innerText();
assert.match(branchText,/Rust change/);
assert.match(branchText,/DEVIR.md/);
assert.doesNotMatch(branchText,/Main change|README.md/);
assert.equal(await page.locator('#copy').isEnabled(),true);
await page.getByText('Actions iş ve adım ayrıntıları',{exact:true}).click();
await page.getByRole('button',{name:'İşleri göster'}).click();
await page.getByText('cargo test',{exact:true}).waitFor({timeout:10000});
assert.match(await page.locator('.job-group').innerText(),/failure/);
await page.getByText('Açık Issue ve Pull Request',{exact:true}).click();
await page.getByRole('button',{name:'Açık işleri getir'}).click();
await page.locator('#work-result a').first().waitFor({timeout:10000});
assert.equal(await page.locator('#work-result a').count(),2);
assert.match(await page.locator('#work-result').innerText(),/1 Issue · 1 PR/);
await page.getByRole('button',{name:'Varsayılan dalla karşılaştır'}).click();
await page.waitForFunction(()=>document.querySelector('#compare-result').textContent.includes('3 ileri / 0 geri'));
await page.getByRole('button',{name:'Oku',exact:true}).click();
await page.waitForFunction(()=>document.querySelector('#branch-content pre').textContent.includes('Rust kalan görev'));
await page.getByText('Proje sağlık kontrolleri',{exact:true}).click();
assert.match(await page.locator('.health').first().innerText(),/Başarısız/);
await page.getByText('Bağımsız denetim / kabul belgeleri',{exact:true}).click();
await page.getByRole('button',{name:'Denetim belgelerini bul'}).click();
await page.locator('#audit-result a').waitFor({timeout:10000});
assert.equal(await page.locator('#audit-result a').innerText(),'rust/AUDIT_TRACKER.md');
await page.locator('#audit-result button').click();
await page.waitForFunction(()=>document.querySelector('#audit-result pre').textContent.includes('Bağımsız denetim bulgusu'));
await page.getByText('v1 · 1 dosya',{exact:true}).click();
assert.equal(await page.getByRole('link',{name:'example.exe'}).getAttribute('href'),'https://github.com/cisey/example/releases/download/v1/example.exe');
await page.getByText('GitHub Pages yayın bilgisi',{exact:true}).click();
await page.getByRole('button',{name:'Yayın durumunu sorgula'}).click();
await page.locator('#pages-result a').waitFor({timeout:10000});
assert.equal(await page.locator('#pages-result a').getAttribute('href'),'https://cisey.github.io/example/');
await page.locator('#close').click();
await page.reload();
await page.locator('#repos .status.success').waitFor({timeout:10000});
assert.match(await page.locator('#repos').innerText(),/Saklanan sonuç/);assert.equal(await page.getByRole('button',{name:'example favori'}).getAttribute('aria-pressed'),'true');
await page.locator('#scan').click();
await page.waitForFunction(()=>document.querySelector('#notice').textContent.includes('Önbellek: 1'));
assert.equal(scanCalls,1);
await page.locator('#scan-all').click();
await page.waitForFunction(()=>document.querySelector('#notice').textContent.includes('Önbellek: 0'));
assert.equal(scanCalls,2);
await page.evaluate(()=>navigator.serviceWorker.ready);
await page.waitForFunction(()=>!!navigator.serviceWorker.controller);
assert.equal(await page.evaluate(async()=>{const m=await (await fetch('./manifest.webmanifest')).json();return m.display==='standalone'&&m.scope==='./';}),true);
assert.equal(await page.evaluate(async()=>{const c=await caches.open('gkm-shell-v1.1.0-footer');return !!(await c.match(new URL('./index.html',location.href).href));}),true);
await page.context().setOffline(true);
await page.reload();
await page.locator('#offline-notice').waitFor({state:'visible',timeout:10000});
assert.equal(await page.locator('h1').innerText(),'GitHub Kontrol Merkezi');await page.locator('#repos article').waitFor({timeout:10000});assert.match(await page.locator('#notice').innerText(),/Saklanan depo listesi/);assert.equal(await page.locator('#scan').isDisabled(),true);
await page.context().setOffline(false);
assert.deepEqual(errors,[]);
const multi=await browser.newContext({viewport:{width:390,height:844}});
try{
 const ra={...repo,id:101,name:'Alpha',full_name:'cisey/Alpha',html_url:'https://github.com/cisey/Alpha'},rb={...repo,id:102,name:'Beta',full_name:'cisey/Beta',html_url:'https://github.com/cisey/Beta'},rc={...repo,id:103,name:'Custom',full_name:'other/Custom',html_url:'https://github.com/other/Custom'};
 let branchGate,branchSeen=false,malformedAlpha=false,failAlpha=false,holdAlpha=false,releaseAlpha,releaseBeta,seenAlpha=false,seenBeta=false,holdBeta=false,alphaCalls=0,betaCalls=0;
 let gateA=new Promise(resolve=>{releaseAlpha=resolve;});const gateB=new Promise(resolve=>{releaseBeta=resolve;});
 await multi.route('https://api.github.com/**',async route=>{
  const req=route.request(),headers={'access-control-allow-origin':'*','access-control-allow-methods':'GET, OPTIONS','access-control-allow-headers':'accept,x-github-api-version','access-control-expose-headers':'x-ratelimit-remaining','x-ratelimit-remaining':'59'};
  if(req.method()==='OPTIONS'){await route.fulfill({status:204,headers});return;}
  const p=new URL(req.url()).pathname;
  if(p==='/users/cisey/repos'||p==='/users/other/repos'){await route.fulfill({status:200,headers,json:p.includes('/other/')?[rc]:[ra,rb]});return;}
  if(p.endsWith('/branches')){if(p.includes('/Alpha/'))return route.fulfill({status:200,headers,json:[{name:'rust-migration',commit:{sha:'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa'}}]});branchSeen=true;await branchGate;return route.fulfill({status:503,headers,json:{message:'temporary'}});}
  if(p.includes('/actions/runs')){
   const isA=p.includes('/Alpha/');if(isA)alphaCalls++;else betaCalls++;
   if(isA&&holdAlpha){seenAlpha=true;await gateA;}
   if(!isA&&holdBeta){seenBeta=true;await gateB;}
   if(isA&&failAlpha){await route.fulfill({status:503,headers,json:{message:'temporary'}});return;}
   await route.fulfill({status:200,headers,json:{total_count:1,workflow_runs:[{id:111,name:'CI',status:'completed',conclusion:'success',head_branch:'main',head_sha:isA&&malformedAlpha?73:'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',html_url:'https://github.com/cisey/Alpha/actions/runs/111'}]}});return;
  }
  await route.fulfill({status:404,headers,json:{}});
 });
 const url='http://127.0.0.1:'+server.address().port+'/',p1=await multi.newPage(),p2=await multi.newPage();
 await Promise.all([p1.goto(url),p2.goto(url)]);
 await p1.locator('#repos article').first().waitFor();await p2.locator('#repos article').first().waitFor();
 const starA=p1.getByRole('button',{name:'Alpha favori'});await starA.focus();await starA.press('Space');
 assert.equal(await p1.evaluate(()=>document.activeElement?.getAttribute('aria-label')),'Alpha favori');
 await p2.getByRole('button',{name:'Beta favori'}).click();
 await p1.waitForFunction(()=>document.querySelector('[aria-label="Beta favori"]').getAttribute('aria-pressed')==='true');
 await p2.waitForFunction(()=>document.querySelector('[aria-label="Alpha favori"]').getAttribute('aria-pressed')==='true');
 await p1.reload();await p1.locator('#repos article').first().waitFor();
 assert.equal(await p1.getByRole('button',{name:'Alpha favori'}).getAttribute('aria-pressed'),'true');
 assert.equal(await p1.getByRole('button',{name:'Beta favori'}).getAttribute('aria-pressed'),'true');
 await p2.getByRole('button',{name:'Alpha favori'}).click();
 await p1.waitForFunction(()=>document.querySelector('[aria-label="Alpha favori"]').getAttribute('aria-pressed')==='false');
 await p1.locator('#scan-all').click();await p1.waitForFunction(()=>document.querySelector('#notice').textContent.includes('tamamlandı: 2/2'));
 failAlpha=true;await p1.locator('#scan-all').click();await p1.waitForFunction(()=>document.querySelector('#notice').textContent.includes('Hata: 1'));
 await p1.reload();await p1.locator('#repos article').first().waitFor();
 assert.match(await p1.locator('#repos').innerText(),/Son sorgu başarısız: GitHub HTTP 503/);
 assert.equal(await p1.locator('#repos .status.stale').count(),1);assert.equal(await p1.locator('#repos .status.success').count(),1);
 await p1.evaluate(()=>navigator.serviceWorker.ready);await p1.waitForFunction(()=>!!navigator.serviceWorker.controller);
 await multi.setOffline(true);await p1.reload();await p1.locator('#repos article').first().waitFor();
 assert.equal(await p1.locator('#repos .status.stale').count(),1);assert.equal(await p1.locator('#repos .status.success').count(),1);
 await multi.setOffline(false);
 failAlpha=false;holdAlpha=true;holdBeta=true;
 await p1.locator('#search').fill('Alpha');assert.match(await p1.locator('#scan-all').innerText(),/Görünen 1 depo/);
 await p1.locator('#scan-all').click();for(let i=0;!seenAlpha&&i<250;i++)await new Promise(r=>setTimeout(r,20));assert(seenAlpha,'Alpha isteği başlamalı');
 await p1.locator('#stop').click();await p1.locator('#search').fill('Beta');await p1.locator('#scan-all').click();
 // The common request queue must keep Beta behind Alpha, while the old scan consumer stays cancelled.
 await p1.waitForTimeout(100);assert.equal(seenBeta,false,'Beta ortak kuyrukta beklemeli');
 releaseAlpha();for(let i=0;!seenBeta&&i<250;i++)await new Promise(r=>setTimeout(r,20));assert(seenBeta,'Beta isteği başlamalı');assert.equal(await p1.locator('#stop').isEnabled(),true);assert.doesNotMatch(await p1.locator('#notice').innerText(),/tamamlandı: 1\/1/);releaseBeta();
 await p1.waitForFunction(()=>document.querySelector('#notice').textContent.includes('tamamlandı: 1/1'));
 assert.equal(alphaCalls,3);assert.equal(betaCalls,3);
 holdAlpha=false;holdBeta=false;malformedAlpha=true;await p1.locator('#search').fill('');await p1.locator('#scan-all').click();await p1.waitForFunction(()=>document.querySelector('#notice').textContent.includes('tamamlandı: 2/2')&&document.querySelector('#notice').textContent.includes('Hata: 1'));assert.equal(await p1.locator('#stop').isDisabled(),true);assert.match(await p1.locator('#repos').innerText(),/Beklenmeyen Actions yanıtı/);assert.equal(await p1.locator('#repos .status.stale').count(),1);assert.equal(await p1.locator('#repos .status.success').count(),1);
 const key='gkm-action-v3:cisey:'+encodeURIComponent('cisey/Alpha')+':101';assert.equal(await p1.evaluate(k=>JSON.parse(localStorage.getItem(k)).run.head_sha,key),'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa');
 await p1.evaluate(k=>{const x=JSON.parse(localStorage.getItem(k));x.run.head_sha=73;localStorage.setItem(k,JSON.stringify(x));},key);await p1.reload();await p1.locator('#repos article').first().waitFor();assert.match(await p1.locator('#repos').innerText(),/geçersiz|Beklenmeyen Actions yanıtı/);assert.equal(await p1.locator('#scan-all').isEnabled(),true);malformedAlpha=false;await p1.locator('#scan-all').click();await p1.waitForFunction(()=>document.querySelector('#notice').textContent.includes('tamamlandı: 2/2')&&document.querySelector('#notice').textContent.includes('Hata: 0'));assert.equal(await p1.evaluate(k=>JSON.parse(localStorage.getItem(k)).run.head_sha,key),'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa');
 // Same-deposit restart consumes the existing in-flight GET, explicitly disclosed.
 holdAlpha=true;seenAlpha=false;let releaseSame;const sameGate=new Promise(r=>releaseSame=r);gateA=sameGate;await p1.locator('#search').fill('Alpha');const before=alphaCalls;await p1.locator('#scan-all').click();for(let i=0;!seenAlpha&&i<250;i++)await new Promise(r=>setTimeout(r,20));assert(seenAlpha);await p1.locator('#stop').click();await p1.locator('#scan-all').click();await p1.waitForFunction(()=>document.querySelector('#notice').textContent.includes('Mevcut istek bekleniyor'));assert.equal(alphaCalls,before+1);releaseSame();await p1.waitForFunction(()=>document.querySelector('#notice').textContent.includes('Paylaşılan mevcut istek: 1'));assert.equal(alphaCalls,before+1);holdAlpha=false;
 let releaseBranch;branchGate=new Promise(r=>releaseBranch=r);await p1.locator('#view-rust').click();await p1.locator('#rust-scan').click();for(let i=0;!branchSeen&&i<250;i++)await new Promise(r=>setTimeout(r,20));assert(branchSeen);const branchButton=p1.getByRole('button',{name:'Dalı incele'});await branchButton.waitFor();await branchButton.focus();const beforeScroll=await p1.evaluate(()=>scrollY);releaseBranch();await p1.waitForFunction(()=>document.querySelector('#rust-stop').disabled);assert.match(await p1.locator('#rust-notice').innerText(),/Denendi: 2\/2 · Doğrulandı: 1 · Kısmi: 0 · Doğrulanamadı: 1 · Henüz denenmedi: 0/);assert.match(await p1.locator('#rust-notice').innerText(),/tüm sonuçlar doğrulanmadı/);assert.equal(await p1.evaluate(()=>document.activeElement?.dataset.focusKey),'rust:cisey/Alpha:rust-migration');assert.equal(await p1.evaluate(()=>scrollY),beforeScroll);await p1.evaluate(()=>{const s=document.querySelector('#rust-search');s.value='Beta';s.dispatchEvent(new Event('input'));});assert.equal(await p1.evaluate(()=>document.activeElement.id),'rust-search');await p1.locator('#view-repos').click();
 await p1.locator('#owner').fill('other');await p1.locator('#owner-form button').click();await p1.getByRole('button',{name:'Custom favori'}).waitFor();assert.equal(await p1.locator('#search').inputValue(),'');
 await multi.setOffline(true);await p1.reload();await p1.getByRole('button',{name:'Custom favori'}).waitFor();
 assert.equal(await p1.locator('#owner').inputValue(),'other');
 assert.match(await p1.locator('#notice').innerText(),/Saklanan depo listesi/);
}finally{await multi.close();}
console.log('Chromium: gerçek fetch ile depo yükleme ve Actions taraması geçti (taklit API).');
} finally {await browser?.close();await new Promise(resolve=>server.close(resolve));}
