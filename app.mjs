import {GitHubClient,runState,labels,filterRepos,summarize,countStates,branchPaths,actionFresh,readSavedActions,saveActions,comparePath,documentPath,decodeDocument,auditFiles,healthChecks,readFavorites,saveFavorites,favoriteOrder,saveRepoSnapshot,readRepoSnapshot,releaseAssets,pagesInfo,jobsPath,jobInfo,openWork,projectActivity,rustBranchInfo,validatedRuns,setFavorite,writeActionRecord,mergeActionRecord,validOwner,rustScanSummary,purgeExpired,ACTION_TTL,parseRepoLabels,readRepoLabels,writeRepoLabels,repoLabelCatalog,filterByRepoLabel,labelKey,repoLabelStorageKey} from './core.mjs?v=1.1.0';
const $=id=>document.getElementById(id),client=new GitHubClient({quotaStorage:storage(),withLock:fn=>navigator.locks?navigator.locks.request('github-kontrol-merkezi-api-v1',fn):fn(),onBudget:updateQuota});let repos=[],states={},generation=0,scanning=false,detailGeneration=0,report='',activeOwner='',favorites=new Set(),onlyFavorites=false,snapshotMode=false,view='repos',rustResults=Object.create(null),rustBusy=false,rustGeneration=0,scanEpoch=0,dialogReturnKey=null,pageLimit=50,rustLimit=50,activeDetail=null,detailObservedAt=null,lastFreshSignature='',lastPurge=0,labelCache=new Map(),labelEdit=null,selectedGroup='all';const el=(tag,text,cls)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n;};function link(text,url){const a=el('a',text);try{const u=new URL(url);if(u.protocol==='https:'&&u.hostname==='github.com'){a.href=u.href;a.target='_blank';a.rel='noopener noreferrer';}}catch{}return a;}function updateQuota(){const reason=client.budgetReason();$('quota').textContent=client.remaining===null?'Kalan API isteği: bilinmiyor':'Kalan API isteği: '+client.remaining;if(reason)$('quota').textContent+=' · '+reason;}function note(t){$('notice').textContent=t;updateQuota();}function storage(){try{return localStorage;}catch{return null;}}function labelsFor(repo){return labelCache.get(repo.id)||[];}
function refreshRepoLabels(){labelCache=new Map(repos.map(repo=>[repo.id,readRepoLabels(storage(),activeOwner,repo)]));}
function renderGroupFilter(){
 const select=$('group-filter'),catalog=repoLabelCatalog(repos,labelsFor);
 select.replaceChildren(new Option('Tüm gruplar','all'),new Option('Etiketsiz ('+catalog.unlabelled+')','untagged'));
 for(const group of catalog.labels)select.add(new Option(group.name+' ('+group.count+')','label:'+group.key));
 const found=[...select.options].some(x=>x.value===selectedGroup);if(!found&&repos.length)selectedGroup='all';select.value=found?selectedGroup:'all';
}
function visible(){return favoriteOrder(filterByRepoLabel(filterRepos(repos,$('search').value,$('filter').value,states),selectedGroup,labelsFor),favorites,onlyFavorites);}
function openLabelEditor(repo){
 labelEdit={owner:activeOwner,repo,expected:readRepoLabels(storage(),activeOwner,repo),focusKey:'labels:'+repo.id};
 $('labels-repo').textContent=repo.full_name;$('labels-input').value=labelEdit.expected.join(', ');$('labels-status').textContent='';
 const row=$('labels-suggestions');row.replaceChildren();
 for(const item of repoLabelCatalog(repos,labelsFor).labels){
  const b=el('button',item.name,'label-chip');b.type='button';b.onclick=()=>{try{const list=parseRepoLabels($('labels-input').value+', '+item.name);$('labels-input').value=list.join(', ');$('labels-status').textContent='';}catch(e){$('labels-status').textContent=e.message;}};row.append(b);
 }
 $('labels-dialog').showModal();$('labels-input').focus();
}
$('labels-cancel').onclick=$('labels-close').onclick=()=>$('labels-dialog').close();
$('labels-dialog').addEventListener('close',()=>{const key=labelEdit?.focusKey;labelEdit=null;if(key)restoreFocus(key);});
$('labels-form').onsubmit=async e=>{
 e.preventDefault();const edit=labelEdit;if(!edit||edit.owner!==activeOwner||!repos.some(r=>r.id===edit.repo.id)){$('labels-status').textContent='Depo listesi değişti. Düzenlemeyi yeniden açın.';return;}
 let values;try{values=parseRepoLabels($('labels-input').value);}catch(error){$('labels-status').textContent=error.message;return;}
 $('labels-save').disabled=true;
 try{
  const save=()=>writeRepoLabels(storage(),edit.owner,edit.repo,values,edit.expected);
  const result=navigator.locks?await navigator.locks.request(repoLabelStorageKey(edit.owner,edit.repo),save):save();
  if(labelEdit!==edit)return;
  if(!result.ok){$('labels-status').textContent=result.reason==='conflict'?'Başka sekmede etiketler değişti. Vazgeçip yeniden açın.':'Etiketler kaydedilemedi. Tarayıcı depolama iznini kontrol edin.';return;}
  refreshRepoLabels();$('labels-dialog').close();render();$('labels-feedback').textContent='Etiketler kaydedildi.';
 }catch{$('labels-status').textContent='Etiketler kaydedilemedi.';}
 finally{$('labels-save').disabled=false;}
};function date(s){const t=typeof s==='string'||typeof s==='number'?new Date(s):null;return t&&Number.isFinite(t.getTime())?t.toLocaleString('tr-TR'):'Bilinmiyor';}function shortSha(s){return typeof s==='string'&&s?s.slice(0,12):'Bilinmiyor';}function restoreFocus(key){if(!key)return;const node=[...document.querySelectorAll('[data-focus-key]')].find(x=>x.dataset.focusKey===key&&!x.disabled&&x.getClientRects().length);(node||(key.startsWith('rust:')&&view==='rust'?$('rust-search'):$('favorites'))).focus({preventScroll:true});}function render(){renderGroupFilter();lastFreshSignature=JSON.stringify(repos.map(r=>actionFresh(r,states[r.full_name])));const focused=document.activeElement,key=focused?.dataset?.focusKey;renderViews();const m=$('metrics');m.replaceChildren();const counts=countStates(repos,states);for(const [key,label] of [['all','Depo'],['success','Son başarı'],['failure','Son hata'],['running','Devam eden'],['empty','Kayıt yok'],['unknown','Taranmadı'],['other','Diğer'],['error','Hata']]){const box=el('button',undefined,'metric '+key);box.type='button';box.dataset.state=key;box.dataset.focusKey='metric:'+key;box.setAttribute('aria-pressed',String($('filter').value===key));box.setAttribute('aria-label',label+': '+counts[key]);box.append(el('b',counts[key]),el('small',label));box.onclick=()=>{$('filter').value=key;pageLimit=50;render();};m.append(box);}const list=$('repos');list.replaceChildren();const shown=visible();$('favorites').setAttribute('aria-pressed',String(onlyFavorites));$('favorites').textContent='★ Favoriler ('+repos.filter(r=>favorites.has(r.full_name)).length+')';$('list-count').textContent=shown.length+'/'+repos.length+' depo';$('scan-all').textContent=(shown.length>pageLimit?'Filtredeki ':'Görünen ')+shown.length+' depoyu yenile';$('load-more').hidden=view!=='repos'||shown.length<=pageLimit;$('load-more').textContent='Daha fazla göster ('+Math.min(pageLimit,shown.length)+'/'+shown.length+')';const estimate=shown.filter(r=>snapshotMode||!actionFresh(r,states[r.full_name])).length;$('budget-preview').textContent='Akıllı tarama: en çok '+estimate+' istek · Zorla: '+shown.length+' · Ayrıntılar için 5 istek rezerv.';for(const r of shown.slice(0,pageLimit)){const state=states[r.full_name]||{state:'unknown'},card=el('article',undefined,'repo'),top=el('div',undefined,'repo-top');const title=el('div',undefined,'repo-name');const star=el('button',favorites.has(r.full_name)?'★':'☆','star');star.type='button';star.dataset.focusKey='star:'+r.full_name;star.setAttribute('aria-label',r.name+' favori');star.setAttribute('aria-pressed',String(favorites.has(r.full_name)));star.onclick=()=>{const selected=!favorites.has(r.full_name);if(selected)favorites.add(r.full_name);else favorites.delete(r.full_name);if(setFavorite(storage(),activeOwner,r.full_name,selected))favorites=readFavorites(storage(),activeOwner);else note('Favori yalnız bu oturumda saklanıyor.');render();};title.append(star,el('strong',r.name));top.append(title,el('span',(state.checkedAt&&!actionFresh(r,state)?'Eski: ':'')+(state.run?'Son çalışma ('+(state.run.head_branch||'dal bilinmiyor')+'): ':'')+(labels[state.state]||labels.unknown),`status ${state.checkedAt&&!actionFresh(r,state)?'stale':state.state}`));card.append(top);if(r.description)card.append(el('p',r.description,'muted description'));card.append(el('p',`${r.language||'Dil belirtilmemiş'} · ${r.default_branch} · ${r.archived?'Arşiv · ':''}Son push: ${date(r.pushed_at)}`,'muted'));if(state.checkedAt)card.append(el('p',(state.saved?'Saklanan sonuç · ':'Son sorgu · ')+date(state.checkedAt)+(actionFresh(r,state)?'':' · Güncelleme önerilir'),'muted'));if(state.run)card.append(el('p',`Son çalışma: ${state.run.name} · Dal: ${state.run.head_branch||'Bilinmiyor'} · SHA: ${shortSha(state.run.head_sha)} · ${date(state.run.updated_at)}`,'muted'));if(state.error)card.append(el('p','Son sorgu başarısız: '+state.error+' · '+date(state.attemptAt),'muted'));const tags=labelsFor(r);if(tags.length){const row=el('div',undefined,'label-chips');for(const name of tags){const chip=el('button',name,'label-chip');chip.type='button';chip.dataset.focusKey='tag:'+r.id+':'+labelKey(name);chip.setAttribute('aria-label',name+' grubunu filtrele');chip.onclick=()=>{selectedGroup='label:'+labelKey(name);$('group-filter').value=selectedGroup;pageLimit=50;render();};row.append(chip);}card.append(row);}const links=el('div',undefined,'links'),b=el('button','Detay / devir');b.dataset.focusKey='detail:'+r.full_name;b.onclick=()=>details(r);b.disabled=!navigator.onLine;const edit=el('button','Etiketle','label-edit');edit.type='button';edit.dataset.focusKey='labels:'+r.id;edit.setAttribute('aria-label',r.name+' etiketlerini düzenle');edit.onclick=()=>openLabelEditor(r);links.append(b,edit,link('Depo',r.html_url),link('Actions',r.html_url+'/actions'));if(state.run)links.append(link('Son çalışma',state.run.html_url));card.append(links);list.append(card);}if(!list.children.length)list.append(el('p','Gösterilecek depo yok.','muted'));if(key&&!focused.isConnected&&!$('details').open)restoreFocus(key);}
async function load(force=false){
 const g=++generation;if($('details').open)$('details').close();if($('labels-dialog').open)$('labels-dialog').close();purgeExpired(storage());pageLimit=50;rustLimit=50;scanning=false;scanEpoch++;rustGeneration++;rustBusy=false;$('rust-stop').disabled=true;$('rust-search').value='';rustResults=Object.create(null);$('rust-notice').textContent='';$('snapshot-notice').hidden=true;$('stop').disabled=true;$('scan').disabled=true;$('scan-all').disabled=true;
 const owner=$('owner').value.trim();if(owner.toLowerCase()!==activeOwner.toLowerCase()){$('search').value='';$('filter').value='all';selectedGroup='all';$('group-filter').value='all';onlyFavorites=false;}activeOwner=owner;favorites=readFavorites(storage(),owner);snapshotMode=false;repos=[];states={};labelCache=new Map();note('Depolar yükleniyor…');render();
 try{
  if(!navigator.onLine)throw Error('Çevrimdışı');
  const result=await client.repos(owner,force);if(g!==generation)return;repos=result.repos;refreshRepoLabels();try{storage()?.setItem('gkm-last-owner',owner);}catch{}saveRepoSnapshot(storage(),owner,result);states=readSavedActions(storage(),owner,repos);note(repos.length+' depo bulundu'+(result.unstable?' · Kısmi liste: sayfalama sırasında depo sırası değişmiş olabilir. Yükle ile yeniden sorgulayın.':result.truncated?' · İlk 2000 kayıt; kısmi liste.':'')+'.');
 }catch(e){
  if(g!==generation)return;
  const saved=readRepoSnapshot(storage(),owner);if(saved){try{storage()?.setItem('gkm-last-owner',owner);}catch{}repos=saved.repos;refreshRepoLabels();states=readSavedActions(storage(),owner,repos);snapshotMode=true;$('snapshot-notice').textContent='Depo listesi önbellekten: '+date(saved.time);$('snapshot-notice').hidden=false;note('Saklanan depo listesi · '+date(saved.time)+' · '+e.message+(saved.truncated?' · Kısmi liste':''));}else note(e.message);
 }finally{if(g===generation){$('scan').disabled=!repos.length||!navigator.onLine;$('scan-all').disabled=!repos.length||!navigator.onLine;render();}}
}
function stopScan(reason){scanEpoch++;scanning=false;$('stop').disabled=true;$('scan').disabled=!repos.length||!navigator.onLine;$('scan-all').disabled=!repos.length||!navigator.onLine;if(reason)note(reason);}
async function scan(force=false){
 if(scanning||!navigator.onLine)return;
 scanning=true;const g=generation,token=++scanEpoch,owner=activeOwner,items=visible().slice();
 const current=()=>g===generation&&token===scanEpoch&&scanning;
 $('scan').disabled=true;$('scan-all').disabled=true;$('stop').disabled=false;let count=0,skipped=0,errors=0,unsaved=0,shared=0,stopReason='';
 try{for(const r of items){
  if(!current())break;
  if(!force&&!snapshotMode&&actionFresh(r,states[r.full_name])){count++;skipped++;continue;}
  const budget=client.budgetReason(true);if(budget){stopReason=budget;break;}
  const path='/repos/'+r.full_name+'/actions/runs?per_page=1',pending=client.pending.has(path),attemptAt=client.pendingSince.get(path)??Date.now();let incoming;
  if(pending){shared++;note('Mevcut istek bekleniyor: '+r.name+' · Yeni GET gönderilmedi.');}
  try{const data=await client.get(path,{force:true,bulk:true});if(!current())break;const run=validatedRuns(data)[0];incoming={repoId:r.id,state:runState(run),run,totalCount:data.total_count,checkedAt:client.cache.get(path)?.time??Date.now(),resultAt:attemptAt,attemptAt,pushedAt:r.pushed_at};client.invalidateRepo(r.full_name);delete rustResults[r.full_name];invalidateDetail(r);}
  catch(e){if(!current())break;const budget=client.budgetReason(true);if(budget&&/Toplu tarama durdu|API kotası tükendi|API kota sınırı; tekrar/.test(e.message)){stopReason=budget;break;}incoming={repoId:r.id,state:'error',error:e.message,attemptAt};errors++;}
  if(!current())break;
  const persist=()=>{if(!current())return null;const merged=mergeActionRecord(states[r.full_name],incoming);const result=writeActionRecord(storage(),owner,r,merged);return {entry:result.entry||merged,persisted:result.persisted};};
  let result;try{result=navigator.locks?await navigator.locks.request('gkm-action:'+owner.toLowerCase()+':'+r.full_name,persist):persist();}catch{result=persist();}
  if(!current())break;
  if(result?.entry)states[r.full_name]=result.entry;
  if(!result?.persisted)unsaved++;
  count++;render();note('Actions: '+count+'/'+items.length+' · Önbellek: '+skipped);
 }}catch(e){errors++;stopReason='Tarama güvenli durduruldu: '+(e?.message||String(e));}finally{
 if(current()){scanning=false;$('scan').disabled=!navigator.onLine;$('scan-all').disabled=!navigator.onLine;$('stop').disabled=true;note('Tarama '+(count===items.length?'tamamlandı':'durdu')+': '+count+'/'+items.length+' · Önbellek: '+skipped+' · Hata: '+errors+(unsaved?' · Cihaza kaydedilemedi: '+unsaved:'')+(shared?' · Paylaşılan mevcut istek: '+shared:'')+(stopReason?' · '+stopReason:''));render();}}
}
function section(root,title,items,formatter){root.append(el('h3',title));if(!Array.isArray(items)){root.append(el('p','Veri alınamadı.','muted'));return;}if(!items.length){root.append(el('p','Kayıt bulunmadı.','muted'));return;}const list=el('ul');for(const item of items)list.append(el('li',formatter(item)));root.append(list);}
async function readArray(path,key,options){try{let data=await client.get(path,options);if(key==='runs')data=validatedRuns(data);if(!Array.isArray(data)||data.some(x=>!x||typeof x!=='object'))throw Error('Beklenmeyen yanıt');if(key==='commits'&&data.some(x=>typeof x.sha!=='string'))throw Error('Geçersiz commit');if(key==='branches'&&data.some(x=>typeof x.name!=='string'))throw Error('Geçersiz dal');if(key==='docs')data=data.filter(x=>x.type==='file'&&typeof x.name==='string'&&/^(README|AGENTS|STATUS|ROADMAP|DEVIR|ARCHITECTURE|AUDIT_TRACKER)(\..*)?$/i.test(x.name));return data;}catch{return null;}}
function markDetailOld(message){report='';$('copy').disabled=true;$('copy-status').textContent=message;const status=$('branch-status');if(status&&!status.classList.contains('stale')){status.className='status stale';status.prepend('Eski ayrıntı: ');}if(!$('detail-stale')){const banner=el('p',message,'status stale');banner.id='detail-stale';$('detail-body').prepend(banner);}}
function invalidateDetail(r){if($('details').open&&activeDetail?.full_name===r.full_name){detailGeneration++;activeDetail=null;detailObservedAt=null;markDetailOld('Depo için daha yeni sorgu var. Ayrıntıyı kapatıp tekrar açın.');}}
async function details(r,preferredBranch=null){
 if(!$('details').open)dialogReturnKey=document.activeElement?.dataset?.focusKey||null;
 const g=++detailGeneration,root=$('detail-body'),prefix='/repos/'+r.full_name;activeDetail=r;detailObservedAt=null;
 report='';$('copy').disabled=true;$('copy-status').textContent='';$('detail-title').textContent=r.name;root.replaceChildren(el('p','Dallar alınıyor…'));if(!$('details').open)$('details').showModal();
 const branches=await readArray(prefix+'/branches?per_page=100','branches',{force:true});if(g!==detailGeneration)return;
 root.replaceChildren(el('p','Varsayılan dal: '+r.default_branch+' · Açık issue/PR: '+(r.open_issues_count??'?')),link('GitHub üzerinde aç',r.html_url));
 const label=el('label','İncelenen dal');label.htmlFor='detail-branch';const select=el('select');select.id='detail-branch';const names=[...new Set([r.default_branch,...(branches||[]).map(x=>x.name)])];
 for(const name of names){const option=el('option',name);option.value=name;select.append(option);}
 if(preferredBranch&&names.includes(preferredBranch))select.value=preferredBranch;root.append(label,select);if(!branches)root.append(el('p','Dal listesi alınamadı; yalnız varsayılan dal sorgulanabilir.','muted'));else if(branches.length===100)root.append(el('p','İlk 100 dal listelendi.','muted'));
 const content=el('div');content.id='branch-content';root.append(content);let request=0;
 async function showBranch(){
  const n=++request,branch=select.value;report='';$('copy').disabled=true;$('copy-status').textContent='';content.replaceChildren(el('p','Dal verileri alınıyor…'));
  const current=()=>g===detailGeneration&&n===request&&$('details').open;
  const d={branch,branches,head:null};
  const paths=branchPaths(r.full_name,branch);
  d.commits=await readArray(paths.commits,'commits',{force:true});if(!current())return;
  d.head=d.commits?.[0]?.sha||null;
  for(const [key,path] of Object.entries({runs:paths.runs,docs:d.head?prefix+'/contents?ref='+encodeURIComponent(d.head):null,releases:prefix+'/releases?per_page=5'})){if(!current())return;d[key]=path?await readArray(path,key,{force:key!=='docs'}):null;}
  if(!current())return;
  d.observedAt=Date.now();detailObservedAt=d.observedAt;d.health=healthChecks(r,d);
  content.replaceChildren(el('p','Dal ucu: '+(d.head?.slice(0,12)||'Doğrulanamadı'),'muted'),el('p','Dal sorgusunun gözlem zamanı: '+date(d.observedAt)+' · Anlık görüntü; canlı garanti değildir.','muted'),link('Dalı GitHub üzerinde aç',r.html_url+'/tree/'+encodeURIComponent(branch)));
  const recent=d.runs?.[0];const status=d.runs===null?'error':runState(recent);const mismatch=!!(d.head&&recent?.head_sha&&d.head!==recent.head_sha),unverified=!!recent&&(!d.head||!recent.head_sha);const state=el('p',(mismatch?'Farklı committe son Actions: ':unverified?'SHA doğrulanamadı — son Actions: ':'Son Actions: ')+labels[status],'status '+(mismatch||unverified?'stale':status));state.id='branch-status';content.append(state);
  if(recent){content.append(el('p','Actions commit: '+(shortSha(recent.head_sha)),'muted'));if(d.head&&recent.head_sha&&d.head!==recent.head_sha)content.append(el('p','Son Actions dalın güncel commitinden farklı.','muted'));content.append(link('Son çalışmayı aç',recent.html_url));}
  const health=el('details',undefined,'health');health.append(el('summary','Proje sağlık kontrolleri'));health.append(el('p','Sınırlı göstergelerdir; güvenlik veya tam test denetimi değildir.','muted'));for(const h of d.health){const line=el('div',undefined,'health-line');line.append(el('span',h.name),el('span',h.reason,'health-'+h.state));health.append(line);}content.append(health);
  section(content,'Son commitler (seçilen dal)',d.commits,x=>x.sha.slice(0,8)+' · '+(x.commit?.message?.split('\n')[0]||''));
  section(content,'Son 10 Actions (seçilen dal)',d.runs,x=>x.name+' · '+labels[runState(x)]+' · '+(x.conclusion||x.status));
  section(content,'Sürümler (depo genelinde, ilk 5)',d.releases,x=>x.tag_name+(x.prerelease?' · Ön sürüm':''));
  if(Array.isArray(d.releases))for(const release of d.releases){
   const assets=releaseAssets(release),group=el('details',undefined,'health');group.append(el('summary',release.tag_name+' · '+assets.length+' dosya'));
   group.append(link('GitHub sürümünü aç',release.html_url));
   for(const a of assets){const row=el('div',undefined,'doc-line');row.append(link(a.name,a.browser_download_url),el('span',(a.size/1048576).toFixed(2)+' MB','muted'));group.append(row);}content.append(group);
  }
  section(content,'Kök devir belgeleri (seçilen dal, bağlantılar)',d.docs,x=>x.name);
  const refreshReport=()=>{if(current()&&Date.now()-d.observedAt<ACTION_TTL){report=summarize(r,d);$('copy').disabled=false;}else if(current()){report='';$('copy').disabled=true;$('copy-status').textContent='Dal sorgusu eski. Ayrıntıyı kapatıp yeniden açın.';}};
  d.jobReports=[];
  if(Array.isArray(d.runs)&&d.runs.length){
   const jobsPanel=el('details',undefined,'health');jobsPanel.append(el('summary','Actions iş ve adım ayrıntıları'));jobsPanel.append(el('p','Seçilen çalışmanın işlerindeki adımlar ve GitHub kayıt bağlantıları. Tam log içeriği burada alınmaz.','muted'));
   for(const run of d.runs){const line=el('div',undefined,'doc-line'),output=el('div'),button=el('button','İşleri göster');line.append(link(run.name+' · '+labels[runState(run)],run.html_url),button);jobsPanel.append(line,output);button.disabled=!Number.isSafeInteger(run.id)||run.id<=0;
    button.onclick=async()=>{button.disabled=true;output.replaceChildren(el('p','İşler sorgulanıyor…'));try{
     const info=jobInfo(await client.get(jobsPath(r.full_name,run),{force:true}));if(!current())return;
     d.jobReports=d.jobReports.filter(x=>x.id!==run.id);d.jobReports.push({id:run.id,attempt:run.run_attempt,info});
     output.replaceChildren(el('p',info.jobs.length+'/'+info.total+' iş'+(info.partial?' · Kısmi liste':'')+' · Deneme: '+(run.run_attempt||'Bilinmiyor'),'muted'));
     for(const job of info.jobs){const group=el('details',undefined,'job-group');group.open=runState(job)==='failure';group.append(el('summary',job.name+' · '+labels[runState(job)]));if(job.html_url)group.append(link('GitHub iş kaydını aç',job.html_url));if(job.steps===null)group.append(el('p','Adım bilgisi sağlanmadı.','muted'));else if(!job.steps.length)group.append(el('p','Adım kaydı yok.','muted'));else for(const step of job.steps){const s=el('div',undefined,'health-line');s.append(el('span',step.name),el('span',step.conclusion||step.status,'status '+runState(step)));group.append(s);}output.append(group);}refreshReport();
    }catch(e){if(current()){d.jobReports=d.jobReports.filter(x=>x.id!==run.id);output.replaceChildren(el('p','İşler alınamadı: '+e.message,'muted'));refreshReport();}}finally{if(current())button.disabled=false;}};
   }content.append(jobsPanel);
  }
  const work=el('details',undefined,'health');work.append(el('summary','Açık Issue ve Pull Request'));
  const workButton=el('button','Açık işleri getir'),workResult=el('div');workResult.id='work-result';work.append(el('p','Depo genelinde, güncellenme tarihine göre ilk 100 açık kayıt. Dal filtresi uygulanmaz.','muted'),workButton,workResult);content.append(work);
  workButton.onclick=async()=>{workButton.disabled=true;workResult.replaceChildren(el('p','Açık işler alınıyor…'));try{
   const result=openWork(await client.get(prefix+'/issues?state=open&sort=updated&direction=desc&per_page=100',{force:true}));if(!current())return;d.openWork=result;
   workResult.replaceChildren(el('p',result.issues.length+' Issue · '+result.pulls.length+' PR'+(result.partial?' · İlk 100 kayıt; liste kısmi olabilir.':''),'muted'));
   for(const [name,items] of [['Issue',result.issues],['Pull Request',result.pulls]]){workResult.append(el('h3',name));if(!items.length)workResult.append(el('p','Alınan kayıtlarda bulunmadı.','muted'));for(const item of items){const row=el('div',undefined,'work-line');row.append(link('#'+item.number+' '+item.title,item.html_url),el('small',date(item.updated_at)));workResult.append(row);}}refreshReport();
  }catch(e){if(current()){delete d.openWork;workResult.replaceChildren(el('p','Açık işler doğrulanamadı: '+e.message,'muted'));refreshReport();}}finally{if(current())workButton.disabled=false;}};

  if(branch!==r.default_branch){
   const compare=el('button','Varsayılan dalla karşılaştır');compare.type='button';const baseSha=branches?.find(b=>b.name===r.default_branch)?.commit?.sha;compare.disabled=!baseSha||!d.head;const output=el('p','','muted');output.id='compare-result';if(compare.disabled)output.textContent='Karşılaştırma için iki doğrulanmış commit SHA gerekli.';content.append(compare,output);
   compare.onclick=async()=>{compare.disabled=true;output.textContent='Karşılaştırılıyor…';try{const c=await client.get(comparePath(r.full_name,baseSha,d.head),{force:true});if(!current())return;if(!['ahead','behind','diverged','identical'].includes(c.status)||!Number.isInteger(c.ahead_by)||!Number.isInteger(c.behind_by)||c.ahead_by<0||c.behind_by<0)throw Error('Beklenmeyen karşılaştırma yanıtı');d.comparison={base:r.default_branch,head:branch,baseSha,headSha:d.head,status:c.status,ahead:c.ahead_by,behind:c.behind_by};output.textContent=r.default_branch+' → '+branch+' · '+c.ahead_by+' ileri / '+c.behind_by+' geri commit · '+({ahead:'İleride',behind:'Geride',diverged:'Ayrışmış',identical:'Aynı'}[c.status])+' · Sabit SHA: '+baseSha.slice(0,12)+' → '+d.head.slice(0,12);refreshReport();}catch(e){if(current()){delete d.comparison;output.textContent='Karşılaştırma alınamadı: '+e.message;refreshReport();}}finally{if(current())compare.disabled=false;}};
  }
  d.documentTexts=[];
  function attachDoc(root,x){
   const path=x.path||x.name,line=el('div',undefined,'doc-line'),read=el('button','Oku'),preview=el('pre');preview.hidden=true;
   const source=r.html_url+'/blob/'+encodeURIComponent(d.head||branch)+'/'+path.split('/').map(encodeURIComponent).join('/');
   line.append(link(path,source),read);root.append(line,preview);read.disabled=!d.head;
   read.onclick=async()=>{
    if(!preview.hidden){preview.hidden=true;read.textContent='Oku';return;}
    const existing=d.documentTexts.find(y=>y.name===path);
    if(existing){preview.textContent=existing.text+(existing.truncated?'\n[Önizleme kısaltıldı.]':'');preview.hidden=false;read.textContent='Gizle';return;}
    read.disabled=true;preview.hidden=false;preview.textContent='Belge alınıyor…';
    try{const raw=await client.get(documentPath(r.full_name,path,d.head));if(!current())return;const doc=decodeDocument(raw);d.documentTexts.push({name:path,ref:d.head,...doc});preview.textContent=doc.text+(doc.truncated?'\n[Önizleme kısaltıldı.]':'');read.textContent='Gizle';refreshReport();}
    catch(e){if(current()){preview.textContent='Belge okunamadı: '+e.message;read.textContent='Gizle';}}
    finally{if(current())read.disabled=false;}
   };
  }
  if(Array.isArray(d.docs))for(const x of d.docs)attachDoc(content,x);
  const audit=el('details',undefined,'health');audit.append(el('summary','Bağımsız denetim / kabul belgeleri'));
  audit.append(el('p','Dosya adı ve yoluna göre keşif yapılır. Bir raporun varlığı denetimin başarılı olduğunu kanıtlamaz.','muted'));
  const auditButton=el('button','Denetim belgelerini bul'),auditResult=el('div');auditResult.id='audit-result';auditButton.disabled=!d.head;audit.append(auditButton,auditResult);content.append(audit);
  auditButton.onclick=async()=>{
   auditButton.disabled=true;auditResult.replaceChildren(el('p','Commit dosya ağacı okunuyor…'));
   try{
    const commit=await client.get(prefix+'/git/commits/'+encodeURIComponent(d.head));if(!current())return;
    const treeSha=commit?.tree?.sha;if(typeof treeSha!=='string'||!treeSha)throw Error('Commit ağacı doğrulanamadı.');
    const tree=await client.get(prefix+'/git/trees/'+encodeURIComponent(treeSha)+'?recursive=1');if(!current())return;
    d.audit=auditFiles(tree);
    auditResult.replaceChildren(el('p',d.audit.files.length+' belge gösteriliyor'+(d.audit.partial?' · Kısmi liste':'')+'.','muted'));
    for(const x of d.audit.files)attachDoc(auditResult,x);
    if(!d.audit.files.length)auditResult.append(el('p',d.audit.partial?'Kısmi ağaçta eşleşme yok; başka belge olabilir.':'Dosya adı ölçütüne uyan belge bulunmadı.','muted'));
    refreshReport();
   }catch(e){if(current()){delete d.audit;auditResult.replaceChildren(el('p','Denetim dizini alınamadı: '+e.message,'muted'));auditButton.disabled=false;refreshReport();}}
  };
  const pages=el('details',undefined,'health');pages.append(el('summary','GitHub Pages yayın bilgisi'));
  const pagesButton=el('button','Yayın durumunu sorgula'),pagesResult=el('div');pagesResult.id='pages-result';pages.append(el('p','GitHub API yayın bilgisi; sitenin erişilebilirliğini ayrıca doğrulamaz.','muted'),pagesButton,pagesResult);content.append(pages);
  pagesButton.onclick=async()=>{pagesButton.disabled=true;pagesResult.replaceChildren(el('p','Sorgulanıyor…'));try{const raw=await client.get(prefix+'/pages',{force:true});if(!current())return;const info=pagesInfo(raw);d.pages=info;const a=el('a','Canlı siteyi aç');a.href=info.url;a.target='_blank';a.rel='noopener noreferrer';pagesResult.replaceChildren(el('p','Durum: '+(info.status||'Bilinmiyor')+' · Kaynak: '+(info.branch||'Bilinmiyor')+(info.path?' '+info.path:''),'muted'),a);refreshReport();}catch(e){if(current()){delete d.pages;pagesResult.replaceChildren(el('p','Yayın bilgisi doğrulanamadı: '+e.message+' (Pages kapalı veya erişim yetkisi yok olabilir).','muted'));refreshReport();}}finally{if(current())pagesButton.disabled=false;}};
  refreshReport();
 }
 select.onchange=showBranch;await showBranch();
}
function setView(next){view=next;renderViews();}
function renderViews(){
 for(const name of ['repos','activity','rust'])$('view-'+name).setAttribute('aria-pressed',String(view===name));
 $('repo-controls').hidden=view!=='repos';$('repos').hidden=view!=='repos';$('load-more').hidden=view!=='repos'||visible().length<=pageLimit;$('activity-panel').hidden=view!=='activity';$('rust-panel').hidden=view!=='rust';
 if(view==='activity'){
  const root=$('activity-panel');root.replaceChildren(el('p','Son push ve sorgulanmış Actions hareketleri · En fazla 50 kayıt. Tam commit geçmişi değildir.','muted'));
  const events=projectActivity(repos,states);
  if(!events.length)root.append(el('p','Henüz hareket kaydı yok.','muted'));
  for(const e of events){const row=el('article',undefined,'activity-row');row.append(link(e.name,e.url),el('span',e.kind==='push'?'Son push':(e.stale?'Eski: ':'')+(labels[e.state]||'Bilinmiyor')+' · '+(e.branch||'Dal bilinmiyor'),'status '+(e.stale?'stale':e.state||'')),el('small',date(e.time)));if(e.kind==='actions')row.append(el('small','Son sorgu: '+date(e.checkedAt)+(e.saved?' · Saklanan':'')));root.append(row);}
 }
 if(view==='rust'){
  $('rust-scan').disabled=rustBusy||!repos.length||!navigator.onLine;
  const root=$('rust-list'),focused=document.activeElement,focusKey=root.contains(focused)?focused.dataset.focusKey:null;root.replaceChildren();
  const query=$('rust-search').value.trim().toLocaleLowerCase('tr');const sorted=repos.filter(r=>!query||r.name.toLocaleLowerCase('tr').includes(query)).sort((a,b)=>Number(rustResults[b.full_name]?.state==='found')-Number(rustResults[a.full_name]?.state==='found'));
  $('rust-more').hidden=sorted.length<=rustLimit;$('rust-more').textContent='Daha fazla göster ('+Math.min(rustLimit,sorted.length)+'/'+sorted.length+')';$('rust-count').textContent=Math.min(rustLimit,sorted.length)+'/'+sorted.length+' gösteriliyor · '+repos.length+' toplam';
  for(const r of sorted.slice(0,rustLimit)){const info=rustResults[r.full_name],row=el('article',undefined,'activity-row');row.append(el('strong',r.name));
   const text=!info?'Taranmadı':({found:'Rust dalı bulundu',absent:'Rust-migration dalı listede yok',partial:'Kısmi dal listesi',unknown:'Doğrulanamadı'}[info.state]);
   row.append(el('span',text,'status '+(info?.state==='found'?'success':'')));
   if(info?.checkedAt)row.append(el('small','Son sorgu: '+date(info.checkedAt)));if(info?.error)row.append(el('small',info.error));
   for(const b of info?.branches||[]){const line=el('div',undefined,'doc-line'),button=el('button','Dalı incele');button.disabled=!navigator.onLine;button.dataset.focusKey='rust:'+r.full_name+':'+b.name;button.onclick=()=>details(r,b.name);line.append(el('span',b.name+' · '+(b.sha?.slice(0,12)||'SHA bilinmiyor')),button);row.append(line);}
   root.append(row);
  }
  if(focusKey&&!focused.isConnected&&!$('details').open)restoreFocus(focusKey);
 }
}
async function scanRust(){
 if(rustBusy||!navigator.onLine)return;
 rustBusy=true;$('rust-stop').disabled=false;const token=++rustGeneration,items=repos.slice();
 let attempted=0,verified=0,partial=0,failed=0,reason='';
 const summary=()=>rustScanSummary(items.length,attempted,verified,partial,failed);
 $('rust-notice').textContent=summary();renderViews();
 try{
  for(const r of items){
   if(token!==rustGeneration||!navigator.onLine)break;
   reason=client.budgetReason(true)||'';if(reason)break;
   let info;
   try{const path='/repos/'+r.full_name+'/branches?per_page=100',branches=await client.get(path,{force:true,bulk:true});if(token!==rustGeneration)return;info={...rustBranchInfo(branches),checkedAt:client.cache.get(path)?.time};}
   catch(e){if(token!==rustGeneration)return;if(e?.code==='GKM_BUDGET'){reason=e.message;break;}info={state:'unknown',branches:[],error:e?.message||'Sorgu başarısız'};}
   if(token!==rustGeneration)return;
   attempted++;
   if(info.state==='unknown')failed++;else if(info.state==='partial')partial++;else verified++;
   rustResults[r.full_name]={...info};
   $('rust-notice').textContent=summary();renderViews();
  }
 }catch(e){reason='Tarama güvenli durduruldu: '+(e?.message||String(e));}
 finally{if(token===rustGeneration){rustBusy=false;$('rust-stop').disabled=true;$('rust-notice').textContent=summary()+(attempted<items.length?' · Tarama durdu.':failed||partial?' · Tarama bitti; tüm sonuçlar doğrulanmadı.':' · Tüm sonuçlar doğrulandı.')+(reason?' '+reason:'');renderViews();}}
}
for(const name of ['repos','activity','rust'])$('view-'+name).onclick=()=>setView(name);
$('rust-scan').onclick=scanRust;function stopRust(){rustGeneration++;rustBusy=false;$('rust-stop').disabled=true;$('rust-notice').textContent+=' · Rust taraması durduruldu; başlamış ağ isteği tamamlanabilir.';renderViews();}$('rust-stop').onclick=stopRust;$('rust-search').oninput=()=>{rustLimit=50;renderViews();};$('rust-more').onclick=()=>{rustLimit+=50;renderViews();};
$('load-more').onclick=()=>{pageLimit+=50;render();};$('favorites').onclick=()=>{onlyFavorites=!onlyFavorites;pageLimit=50;render();};$('owner-form').onsubmit=e=>{e.preventDefault();load(true);};$('search').oninput=()=>{pageLimit=50;render();};$('filter').onchange=()=>{pageLimit=50;render();};$('group-filter').onchange=()=>{selectedGroup=$('group-filter').value;pageLimit=50;render();};$('scan').onclick=()=>scan(false);$('scan-all').onclick=()=>scan(true);$('stop').onclick=()=>stopScan('Tarama durduruldu. Başlamış ağ isteği tamamlanabilir.');$('close').onclick=()=>$('details').close();$('details').addEventListener('close',()=>{detailGeneration++;activeDetail=null;detailObservedAt=null;restoreFocus(dialogReturnKey);dialogReturnKey=null;});$('copy').onclick=async()=>{if(!report||detailObservedAt===null||Date.now()-detailObservedAt>=ACTION_TTL){report='';$('copy').disabled=true;$('copy-status').textContent='Dal sorgusu eski. Ayrıntıyı yeniden açın.';return;}try{await navigator.clipboard.writeText(report);$('copy-status').textContent='Özet kopyalandı.';}catch{$('copy-status').textContent='Kopyalama izni yok. Özeti aşağıdan seçebilirsiniz.';const t=el('textarea');t.value=report;t.rows=10;$('copy-status').append(t);t.select();}};function theme(t){document.documentElement.dataset.theme=t;$('theme').textContent=t==='dark'?'☀':'☾';$('theme').setAttribute('aria-label',t==='dark'?'Açık temaya geç':'Koyu temaya geç');try{localStorage.setItem('gkm-theme',t);}catch{}}let initial=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';try{initial=localStorage.getItem('gkm-theme')||initial;}catch{}theme(initial);$('theme').onclick=()=>theme(document.documentElement.dataset.theme==='dark'?'light':'dark');try{const owner=storage()?.getItem('gkm-last-owner');if(owner&&validOwner(owner))$('owner').value=owner;}catch{}load();
function connectivity(){ $('offline-notice').hidden=navigator.onLine;if(!navigator.onLine&&rustBusy)stopRust();if(!navigator.onLine&&scanning)stopScan('Tarama çevrimdışı bağlantı nedeniyle durduruldu.');if(!scanning){$('scan').disabled=!repos.length||!navigator.onLine;$('scan-all').disabled=!repos.length||!navigator.onLine;}render(); }
addEventListener('online',connectivity);addEventListener('offline',connectivity);connectivity();
if('serviceWorker' in navigator&&location.protocol!=='file:'){
 let reg,hadController=!!navigator.serviceWorker.controller,reloading=false;
 function offer(){const waiting=reg?.waiting;$('update-notice').hidden=!waiting||!navigator.serviceWorker.controller;}
 navigator.serviceWorker.addEventListener('controllerchange',()=>{if(hadController&&!reloading){reloading=true;location.reload();}hadController=true;});
 navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).then(r=>{reg=r;offer();r.addEventListener('updatefound',()=>{const installing=r.installing;installing?.addEventListener('statechange',()=>{if(installing.state==='installed')offer();});});r.update().catch(()=>{});}).catch(e=>console.warn('PWA kaydı başarısız:',e));
 $('apply-update').onclick=()=>{if(!reg?.waiting)return;$('apply-update').disabled=true;reg.waiting.postMessage({type:'ACTIVATE_UPDATE'});};
 addEventListener('online',()=>reg?.update().catch(()=>{}));
}

addEventListener('storage',event=>{if(event.key==='gkm-api-budget-v1'){updateQuota();return;}if(!activeOwner)return;const owner=activeOwner.toLowerCase(),key=event.key;
 if(key==='gkm-repos-v2:'+owner){const stored=readRepoSnapshot(storage(),activeOwner);if(stored){const moved=repos.some(r=>stored.repos.some(x=>x.full_name.toLowerCase()===r.full_name.toLowerCase()&&x.id!==r.id));if(moved){if(scanning)stopScan('Depo kimliği değişti; yeniden yükleyin.');if(rustBusy)stopRust();for(const r of repos)client.invalidateRepo(r.full_name);if($('details').open)$('details').close();repos=stored.repos;refreshRepoLabels();states=readSavedActions(storage(),activeOwner,repos);rustResults=Object.create(null);snapshotMode=true;$('snapshot-notice').textContent='Başka sekmede depo kimliği değişti; Yükle ile doğrulayın.';$('snapshot-notice').hidden=false;render();}}}
 if(key===null||key.startsWith('gkm-repo-label-v1:'+owner+':')){refreshRepoLabels();render();}
 if(key===null||key.startsWith('gkm-favorite-v2:'+owner+':')||key==='gkm-favorites-v1:'+owner){favorites=readFavorites(storage(),activeOwner);render();}if(key===null||key.startsWith('gkm-action-v3:'+owner+':')||key.startsWith('gkm-action-v2:'+owner+':')||key==='gkm-actions-v1:'+owner){const saved=readSavedActions(storage(),activeOwner,repos);for(const r of repos){const entry=saved[r.full_name];if(entry){const old=states[r.full_name],merged=mergeActionRecord(old,entry);if(merged){if((merged.resultAt??0)>(old?.resultAt??0)){client.invalidateRepo(r.full_name);delete rustResults[r.full_name];invalidateDetail(r);}states[r.full_name]={...merged,saved:true};}}else if(states[r.full_name]?.saved)delete states[r.full_name];}render();}});

// Time-based state changes are local re-evaluations, not GitHub requests.
function refreshLocalTime(){
 const now=Date.now();if(now<lastPurge||now-lastPurge>=30000){purgeExpired(storage(),now);lastPurge=now;}updateQuota();let changed=false;
 for(const r of repos){const old=states[r.full_name];if(!old)continue;if([old.checkedAt,old.attemptAt].filter(Number.isFinite).every(t=>now>=t&&now-t<86400000))continue;const next=mergeActionRecord(null,old,now);if(!next){delete states[r.full_name];changed=true;}else if(old.checkedAt!==next.checkedAt||old.state!==next.state){states[r.full_name]={...next,saved:old.saved};changed=true;}}
 const signature=JSON.stringify(repos.map(r=>actionFresh(r,states[r.full_name],now)));
 if(changed||signature!==lastFreshSignature){lastFreshSignature=signature;render();}
 if($('details').open&&detailObservedAt!==null&&now-detailObservedAt>=ACTION_TTL){markDetailOld('Dal sorgusu eski. Ayrıntıyı yeniden açın.');}
}
setInterval(refreshLocalTime,1000);document.addEventListener('visibilitychange',()=>{if(!document.hidden){lastPurge=0;refreshLocalTime();}});
