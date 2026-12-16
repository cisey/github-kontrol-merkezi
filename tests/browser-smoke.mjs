import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
const mime={html:'text/html',mjs:'text/javascript',css:'text/css'};
const server=createServer(async(req,res)=>{try{const path=new URL(req.url,'http://localhost').pathname;const name=path==='/'?'index.html':path.slice(1);if(!['index.html','app.mjs','core.mjs','style.css'].includes(name)){res.writeHead(404).end();return;}res.writeHead(200,{'content-type':mime[name.split('.').pop()]});res.end(await readFile(new URL('../'+name,import.meta.url)));}catch{res.writeHead(500).end();}});
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
let browser;
try {
browser=await chromium.launch({headless:true});
const page=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
const errors=[];page.on('pageerror',e=>errors.push(e.message));
const repo={id:1,name:'example',full_name:'cisey/example',html_url:'https://github.com/cisey/example',default_branch:'main',language:'JavaScript',description:'Test',pushed_at:'2026-12-16T09:00:00Z'};
let calls=0;
await page.route('https://api.github.com/**',async route=>{
 const req=route.request(),headers={'access-control-allow-origin':'*','access-control-allow-methods':'GET, OPTIONS','access-control-allow-headers':'accept,x-github-api-version','access-control-expose-headers':'x-ratelimit-remaining','x-ratelimit-remaining':'59'};
 if(req.method()==='OPTIONS'){await route.fulfill({status:204,headers});return;}
 const url=new URL(req.url()),path=url.pathname;
 let data;
 if(path==='/users/cisey/repos'){calls++;data=[repo];}
 else if(path==='/repos/cisey/example/branches')data=[{name:'main',commit:{sha:'aaaaaaaaaaaa'}},{name:'rust-migration',commit:{sha:'bbbbbbbbbbbb'}}];
 else if(path==='/repos/cisey/example/commits'){const rust=url.searchParams.get('sha')==='rust-migration';data=[{sha:rust?'bbbbbbbbbbbb':'aaaaaaaaaaaa',commit:{message:rust?'Rust change':'Main change'}}];}
 else if(path==='/repos/cisey/example/actions/runs'){const rust=url.searchParams.get('branch')==='rust-migration';data={workflow_runs:[{name:'CI',status:'completed',conclusion:rust?'failure':'success',head_branch:rust?'rust-migration':'main',head_sha:rust?'bbbbbbbbbbbb':'aaaaaaaaaaaa',html_url:'https://github.com/cisey/example/actions/runs/1'}]};}
 else if(path==='/repos/cisey/example/contents'){const rust=url.searchParams.get('ref')==='rust-migration';data=[{type:'file',name:rust?'DEVIR.md':'README.md',html_url:'https://github.com/cisey/example/blob/'+(rust?'rust-migration/DEVIR.md':'main/README.md')}];}
 else if(path==='/repos/cisey/example/releases')data=[];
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
assert.deepEqual(errors,[]);
console.log('Chromium: gerçek fetch ile depo yükleme ve Actions taraması geçti (taklit API).');
} finally {await browser?.close();await new Promise(resolve=>server.close(resolve));}
