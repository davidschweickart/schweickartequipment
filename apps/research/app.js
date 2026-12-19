'use strict'
const fields=['Organization','Topic','Period','Location','Finding','Source','Grade']
function investigate(query){
 const hits=searchRows(query)
 const owners=uniq(hits.filter(r=>r[1]==='Acquisition'&&r[4].toLowerCase().includes(query.toLowerCase())).map(r=>r[0]))
 const context=records.filter(r=>owners.includes(r[0])&&['Facility','Acquisition'].includes(r[1])&&!hits.includes(r))
 return [...hits.map(r=>[...r,'Primary record']),...context.map(r=>[...r,'Buyer context only'])]
}
function cleanNotices(data){
 if(!Array.isArray(data.results))throw Error('Unexpected notice format')
 const rows=[],seen=new Set()
 for(const n of data.results){
 if(!/^https:\/\/www\.federalregister\.gov\/documents\//.test(n.html_url)||typeof n.title!=='string'||seen.has(n.html_url))continue
 seen.add(n.html_url);rows.push(['Federal Register','Notice match',n.publication_date||'Undated','US',n.title,n.html_url,'Search lead'])
 }
 return rows
}
function claims(entity,key){
 return uniq((entity.claims?.[key]||[]).filter(c=>c.rank!=='deprecated'&&!c.qualifiers?.P582).map(c=>c.mainsnak?.datavalue?.value?.id).filter(s=>/^Q\d+$/.test(s))).slice(0,8)
}
function gaps(rows){
 const has=t=>rows.some(r=>r[1]===t&&r[6]==='Primary record')
 return [
 !has('Acquisition')&&'No direct acquisition record in the local matches.',
 !has('Facility')&&'No directly matched manufacturing location. Verify the product and production site.',
 !has('Competition')&&'No direct competitive set documented. Confirm substitutes by product specification.',
 'Current ultimate control, order volumes, supplier allocations and product-level dependence require additional evidence. A named buyer or nearby factory does not prove a supply relationship.'
 ].filter(Boolean)
}
async function request(url){
 const ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),12000)
 try{
 const r=await fetch(url,{signal:ctrl.signal,credentials:'omit',referrerPolicy:'no-referrer',redirect:'error'})
 if(!r.ok)throw Error('Request unavailable')
 return await r.json()
 }finally{clearTimeout(timer)}
}
function wiki(params){
 const url=new URL('https://www.wikidata.org/w/api.php')
 url.search=new URLSearchParams({origin:'*',format:'json',...params})
 return request(url)
}
async function resolve(id){
 if(!/^Q\d+$/.test(id))throw Error('Invalid entity')
 const rows=[],visited=new Set()
 for(let step=0;step<4;step++){
 if(visited.has(id))break
 visited.add(id)
 const data=await wiki({action:'wbgetentities',ids:id,props:'claims|labels|descriptions',languages:'en'})
 const e=data.entities[id],name=e.labels?.en?.value||id,source='https://www.wikidata.org/wiki/'+id
 const props=step?{P749:'Parent lead'}:{P749:'Parent lead',P127:'Owner lead',P159:'Headquarters',P17:'Country',P1056:'Product',P452:'Industry'}
 const pairs=Object.entries(props).flatMap(([k,label])=>claims(e,k).map(x=>[x,label]))
 rows.push([name,'Entity',new Date().toISOString().slice(0,10),'',e.descriptions?.en?.value||id,source,'Community lead'])
 if(!pairs.length)break
 const names=(await wiki({action:'wbgetentities',ids:uniq(pairs.map(p=>p[0])).join('|'),props:'labels',languages:'en'})).entities
 for(const [q,label] of pairs)rows.push([name,label,'Check dates','',(names[q]?.labels?.en?.value||q)+' ('+q+')',source,'Community lead'])
 const next=claims(e,'P749');if(next.length!==1)break
 id=next[0]
 }
 return rows
}
// UI
let run=0,subject='',baseRows=[],rows=[],report='',status=''
function render(extra=[]){
 rows=[...baseRows,...extra]
 const box=$('brief');box.replaceChildren()
 report=''
 function line(tag,s){box.append(node(tag,s));report+=s+'\n'}
 line('small','Research brief / '+new Date().toISOString().slice(0,10))
 line('h2',subject)
 line('p',status)
 const primary=rows.filter(r=>r[6]==='Primary record')
 line('p',primary.length+' direct records · '+uniq(primary.map(r=>r[5].split('#')[0])).length+' original documents · '+(rows.length-primary.length)+' contextual records or leads')
 const sources=uniq(rows.map(r=>r[5]))
 for(const topic of uniq(rows.map(r=>r[1]))){
 line('h3',topic)
 for(const [org,type,date,location,finding,url,grade] of rows.filter(r=>r[1]===topic)){
 const number=sources.indexOf(url)+1
 const s=[org,date,location,finding,grade].filter(Boolean).join(' · ')
 const p=node('p',s+' ');p.append(link('['+number+']',url));box.append(p);report+=s+' ['+number+']\n'
 }
 }
 line('h3','Unresolved questions')
 for(const gap of gaps(rows))line('p',gap)
 if(!rows.length)line('p','No records found. Try a shorter company name or search the public sources.')
 if(sources.length)line('h3','Sources')
 sources.forEach((u,i)=>{const s='['+(i+1)+'] '+u;box.append(link(s,u),node('br',''));report+=s+'\n'})
 $('csv').disabled=!rows.length
}
async function build(online){
 const q=$('term').value.trim(),current=++run
 $('options').replaceChildren();$('message').textContent=''
 if(!q){$('message').textContent='Enter a research subject.';return}
 subject=q;baseRows=investigate(q);status='Industrial index · source dates vary.';render()
 if(!online)return
 $('message').textContent='Searching public records…'
 const url=new URL('https://www.federalregister.gov/api/v1/documents.json')
 url.search=new URLSearchParams({'conditions[term]':q,per_page:20,order:'newest'})
 const [fr,wd]=await Promise.allSettled([request(url).then(cleanNotices),wiki({action:'wbsearchentities',search:q,language:'en',limit:6})])
 if(current!==run)return
 if(fr.status==='fulfilled')baseRows.push(...fr.value)
 const choices=(wd.value?.search||[]).filter(x=>/^Q\d+$/.test(x.id))
 status+=' Federal Register · '+(fr.status==='fulfilled'?fr.value.length+' recent matches.':'unavailable.')+' Wikidata · '+(Array.isArray(wd.value?.search)?choices.length+' candidate(s).':'unavailable.')
 $('message').textContent=status;render()
 if(choices.length)$('options').append(node('h3','Select an entity to trace'))
 for(const c of choices){
 const p=node('p',''),b=node('button',c.label+' · '+c.id)
 p.append(b,' '+(c.description||''));$('options').append(p)
 b.onclick=async()=>{
 const token=++run
 $('message').textContent='Tracing public ownership statements…';render()
 try{
 const result=await resolve(c.id)
 if(run!==token)return
 render(result);$('message').textContent='Added '+result.length+' leads. Verify dates in original records.'
 }catch{if(run===token)$('message').textContent='Entity lookup unavailable. The index and any notice results remain available.'}
 }
 }
 if(fr.status==='rejected')$('options').append(link('Check Federal Register directly',url.href))
 if(!choices.length)$('options').append(' ',link('Search Wikidata directly','https://www.wikidata.org/wiki/Special:Search?search='+encodeURIComponent(q)))
}
$('local').onclick=()=>build(false);$('online').onclick=()=>build(true)
$('term').oninput=()=>{run++;$('options').replaceChildren();$('message').textContent='Run a search to replace the displayed report.'}
$('term').onkeydown=e=>{if(e.key==='Enter')build(false)}
document.querySelectorAll('[data-query]').forEach(b=>b.onclick=()=>{$('term').value=b.dataset.query;build(false)})
$('save').onclick=()=>download('research.txt',report)
$('csv').onclick=()=>download('evidence.csv',csv([fields,...rows]),'text/csv')
$('print').onclick=()=>window.print()
try{if(location.hash.length>1)$('term').value=decodeURIComponent(location.hash.slice(1)).slice(0,120)}catch{}
build(false)
