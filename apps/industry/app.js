'use strict'
const country=r=>r[3].split(', ').at(-1)
function compare(company){
 const rows=records.filter(r=>r[0]===company&&r[1]==='Facility')
 const us=uniq(rows.filter(r=>country(r)==='US').map(r=>r[3])),all=uniq(rows.map(r=>r[3]))
 return [company,all.length,us.length,all.length-us.length,uniq(rows.map(country)).sort().join(', '),all.join(' • ')]
}
function exposure(text){
 const data=parse(text),parents=new Map()
 let total=0,owned=0,foreign=0,both=0
 for(const [i,row] of data.entries()){
 const [supplier,p,a,b,v]=row
 if(row.length!==5||!supplier||!p||!(/^[A-Z]{2}$/.test(a)&&/^[A-Z]{2}$/.test(b))||!/^\d{1,11}(\.\d{1,2})?$/.test(v)||+v<=0)throw Error('Check row '+(i+1)+' and use positive spend.')
 const n=Math.round(+v*100),key=p.toLowerCase(),g=parents.get(key)||{name:p,country:a,amount:0}
 if(g.country!==a)throw Error('Resolve inconsistent country for '+p)
 g.amount+=n;parents.set(key,g)
 total+=n;if(a!=='US')owned+=n;if(b!=='US')foreign+=n;if(a!=='US'&&b!=='US')both+=n
 }
 if(!Number.isSafeInteger(total))throw Error('Split this batch to retain cent precision.')
 const list=[...parents.values()].sort((a,b)=>b.amount-a.amount)
 return {total,owned,foreign,either:owned+foreign-both,list,hhi:list.reduce((a,x)=>a+10000*(x.amount/total)**2,0)}
}
// UI
const headers=['Company or agency','Type','Year','Location','Finding','Source']
let filtered=[],comparison=[]
const options=(id,xs)=>uniq(xs).sort().forEach(x=>$(id).add(new Option(x,x)))
options('kind',records.map(x=>x[1]));options('geo',records.map(country).filter(Boolean))
function show(){
 filtered=searchRows($('q').value).filter(x=>(!$('kind').value||x[1]===$('kind').value)&&(!$('geo').value||country(x)===$('geo').value))
 metrics('stats',[['Matching records',filtered.length],['Organizations',uniq(filtered.map(x=>x[0])).length],['Reported places',uniq(filtered.filter(x=>x[1]==='Facility').map(x=>x[3])).length],['Distinct sources',uniq(filtered.map(x=>x[5].split('#')[0])).length]])
 $('coverage').textContent=filtered.length?'Select a company to narrow the index. Records are ordered by year.':'No matches. Reset the filters or run an external research search.'
 $('export').disabled=!filtered.length
 table('grid',headers,filtered.map(x=>{const b=node('button',x[0]);b.className='alt';b.onclick=()=>{$('q').value=x[0];$('kind').value=$('geo').value='';show()};return [b,...x.slice(1,5),link('Original ↗',x[5])]}))
}
const ch=['Company','Places','US','Outside US','Countries','Reported locations']
function draw(){
 comparison=[$('left').value,$('right').value].map(compare)
 table('comparison',ch,comparison.map(r=>r.slice(0,5)))
 const a=comparison[0][5].split(' • '),b=comparison[1][5].split(' • ')
 $('common').textContent=comparison[0][0]===comparison[1][0]?'Choose different companies.':'Shared places in this index · '+(a.filter(s=>b.includes(s)).join(' / ')||'None documented')
}
for(const id of ['left','right']){options(id,records.filter(r=>r[1]==='Facility').map(r=>r[0]));$(id).onchange=draw}
$('right').selectedIndex=1;draw()
$('q').oninput=$('geo').onchange=$('kind').onchange=show
$('reset').onclick=()=>{$('q').value=$('geo').value=$('kind').value='';show()}
$('save').onclick=()=>download('locations.csv',csv([ch,...comparison]),'text/csv')
$('export').onclick=()=>download('records.csv',csv([headers,...filtered]),'text/csv')
$('brief').onclick=()=>{location.href='../apps/research/index.html#'+encodeURIComponent($('q').value||filtered[0]?.[0]||'')}
$('print').onclick=()=>window.print()
$('spend').oninput=()=>{$('risk').textContent='';$('shares').replaceChildren()}
$('empty').onclick=()=>{$('spend').value='';$('spend').oninput()}
$('run').onclick=()=>{
 $('spend').oninput()
 try{
 const {total,owned,foreign,either,list,hhi}=exposure($('spend').value),pct=x=>(100*x/total).toFixed(1)+'%'
 $('risk').textContent='Foreign ownership '+pct(owned)+' · Overseas production '+pct(foreign)+' · Either '+pct(either)+' · Spend HHI '+Math.round(hhi)+' / 10,000 (sum of squared parent percentages, not market concentration).'
 table('shares',['Parent','Country','USD','Share'],list.map(x=>[x.name,x.country,(x.amount/100).toFixed(2),pct(x.amount)]))
 }catch(e){$('risk').textContent=e.message}
}
$('sample').onclick=()=>{$('spend').value='Mill A,North,DE,US,40000\nMill B,North,DE,MX,20000\nMill C,South,US,US,40000';$('run').click()}
window.addEventListener('pagehide',()=>$('empty').click())
show()
