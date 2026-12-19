'use strict'
const schemas={
 contracts:'account,sku,from,through,rate',
 orders:'account,po,line,sku,ordered,received,price',
 invoices:'account,invoice,item,po,line,issued,due,units,price,paid,deduction,approved'
}
const sample=[
 'CITY,8x20-H,2018-01-01,,3.00\nCITY,8x20-D,2018-01-01,,24.00\nCITY,8x50-D,2018-01-01,2018-05-31,25.00\nCITY,8x50-D,2018-06-01,,26.00',
 'CITY,4500097594,21,8x20-H,100,100,3.00\nCITY,4500097594,22,8x20-D,100,100,24.00\nCITY,4500097594,30,8x50-D,100,100,25.00',
 'CITY,TEST-1,1,4500097594,21,2018-06-10,2018-07-10,100,3.25,325,0,0\nCITY,TEST-2,1,4500097594,22,2018-06-10,2018-07-10,100,24,2250,150,50\nCITY,TEST-3,1,4500097594,30,2018-06-20,2018-07-20,60,25,1500,0,0\nCITY,TEST-4,1,4500097594,30,2018-06-25,2018-07-25,40,25,1000,0,0'
]
const titles=['Contracts','Purchase orders & receipts','Invoice lines & settlements']
const money=n=>n==null?'—':(n/100).toLocaleString('en-US',{style:'currency',currency:'USD'})
function requireThat(ok,msg){if(!ok)throw Error(msg)}
function date(s){
 requireThat(/^\d{4}-\d\d-\d\d$/.test(s)&&Number.isFinite(Date.parse(s))&&new Date(s).toISOString().slice(0,10)===s,'Invalid date. Use YYYY-MM-DD.')
 return Date.parse(s)/86400000
}
function safe(n){requireThat(Number.isSafeInteger(n)&&Math.abs(n)<1e14,'Amount exceeds supported precision. Split the batch.');return n}
function readRows(k,text){
 const [head,...body]=parse(text),names=schemas[k].split(',')
 requireThat(head.length===names.length&&names.every(n=>head.includes(n)),k+': download the template and check the headers.')
 requireThat(body.length&&body.length<=50000,k+': supply 1–50,000 records.')
 return body.map((cells,i)=>{
  const row={}
  try{
   for(const n of names){
    let v=cells[head.indexOf(n)]
    requireThat((v||n==='through')&&v.length<160,'Invalid '+n)
    if(['ordered','received','units'].includes(n)){
     requireThat(/^\d{1,8}$/.test(v)&&(+v>0||n==='received'),'Invalid '+n);v=+v
    }else if(['rate','price','paid','deduction','approved'].includes(n)){
     requireThat(/^\d{1,10}(\.\d{1,2})?$/.test(v),'Invalid USD value in '+n)
     v=Math.round(Number(v)*100)
    }else if(['from','through','issued','due'].includes(n)&&v)date(v)
    row[n]=v
   }
   requireThat(!row.through||row.from<=row.through,'Contract dates reversed')
   requireThat(!row.issued||row.issued<=row.due,'Due before issue date')
   return row
  }catch(e){throw Error(k+' record '+(i+1)+': '+e.message)}
 })
}
const key=(...xs)=>JSON.stringify(xs)
const lineKey=x=>key(x.account,x.po,x.line)
function group(rows,fn){
 const m=new Map()
 for(const x of rows){const k=fn(x);if(!m.has(k))m.set(k,[]);m.get(k).push(x)}
 return m
}
function audit(files,asof){
 const today=date(asof),terms=group(readRows('contracts',files.contracts),x=>key(x.account,x.sku))
 const orders=group(readRows('orders',files.orders),lineKey)
 const bills=readRows('invoices',files.invoices),groups=group(bills,lineKey)
 const id=x=>key(x.account,x.invoice,x.item),sig=x=>key(lineKey(x),x.issued,x.units,x.price)
 const ids=group(bills,id),copies=group(bills,sig)
 const out=[]
 for(const [k,lines] of groups){
  const pos=orders.get(k)||[],p=pos[0],issues=[]
  if(pos.length!==1)issues.push(pos.length?'Duplicate PO line':'Missing PO')
  if(lines.some(x=>ids.get(id(x)).length>1))issues.push('Duplicate invoice key')
  if(lines.some(x=>copies.get(sig(x)).length>1))issues.push('Possible duplicate charge')
  const qty=lines.reduce((a,x)=>a+x.units,0)
  if(p&&qty>p.ordered)issues.push('Over order')
  if(p&&qty>p.received)issues.push('Over receipt')
  if(p&&p.received>p.ordered)issues.push('Excess receipt')
  for(const x of lines){
   requireThat(x.issued<=asof,'Invoice after review date. Check the date selector.')
   const problems=[...issues],amount=safe(x.units*x.price)
   if(x.approved>x.deduction||x.paid+x.deduction>amount)problems.push('Check settlement')
   const termsFor=(terms.get(key(x.account,p?.sku))||[]).filter(t=>t.from<=x.issued&&(!t.through||t.through>=x.issued))
   if(p&&termsFor.length!==1)problems.push(termsFor.length?'Overlapping rates':'No effective rate')
   const rate=termsFor.length===1?termsFor[0].rate:null
   const held=problems.length>0,delta=held?null:safe((rate-x.price)*x.units)
   const mismatch=!!p&&(p.price!==x.price||(rate!=null&&p.price!==rate))
   const open=held?null:amount-x.paid-x.approved, disputed=held?null:x.deduction-x.approved
   const late=open>0?Math.max(0,today-date(x.due)):0
   const flags=[...problems]
   if(mismatch)flags.push('PO mismatch')
   if(delta>0)flags.push('Underbilled')
   if(delta<0)flags.push('Overbilled')
   if(disputed)flags.push('Unapproved deduction')
   if(late)flags.push('Overdue')
   const action=held?'Verify source records':delta<0?'Check customer credit':delta>0?'Verify price effective date':disputed?'Request deduction support':late?'Reconcile payment':mismatch?'Check PO revision':open?'Monitor due date':'Matched'
   out.push({...x,sku:p?.sku||'',poRate:p?.price,rate,amount,delta,mismatch,held,open,disputed,late,flags:flags.join(' / '),action})
  }
 }
 return out.sort((a,b)=>Number(b.held)-Number(a.held)||Math.max(Math.abs(b.delta),b.open)-Math.max(Math.abs(a.delta),a.open)||b.late-a.late)
}
function totals(rows){
 const sum=fn=>rows.reduce((a,x)=>safe(a+fn(x)),0)
 return [sum(x=>Math.max(0,x.delta)),sum(x=>Math.max(0,-x.delta)),sum(x=>x.open||0),sum(x=>x.disputed||0),sum(x=>x.late?x.open:0),sum(x=>Number(x.held))]
}
const headings=['Account','Invoice','Item','PO','Line','SKU','Flags','Next step','Units','Rate','PO price','Billed price','Billed','Variance','Open','Disputed','Days late','Due']
function values(x){return [x.account,x.invoice,x.item,x.po,x.line,x.sku,x.flags,x.action,x.units,...[x.rate,x.poRate,x.price,x.amount,x.delta,x.open,x.disputed].map(money),x.held?'—':x.late,x.due]}
// UI
let output=[],shown=[]
const keys=Object.keys(schemas)
function reset(){
 output=[];shown=[];$('results').hidden=true;$('error').textContent='';$('provenance').replaceChildren()
 for(const id of ['metrics','summary','queue','accounts','count'])$(id).replaceChildren()
}
for(const [i,k] of keys.entries()){
 const box=node('details',''),title=node('summary',(i+1)+' · '+titles[i])
 const file=node('input','');file.type='file';file.accept='.csv,text/csv';file.setAttribute('aria-label',titles[i]+' CSV')
 const area=node('textarea','');area.id=k;area.rows=6;area.setAttribute('aria-label',titles[i]);area.spellcheck=false;area.autocomplete='off'
 const button=node('button','Download template');button.className='alt';button.onclick=()=>download(k+'.csv',schemas[k]+'\n','text/csv')
 file.onchange=async()=>{
  const f=file.files[0];if(!f)return
  reset();area.value='';const rev=area.dataset.token=String(Number(area.dataset.token||0)+1)
  try{if(f.size>5000000)throw Error('File too large');const s=await f.text();if(rev===area.dataset.token){reset();area.value=s;readRows(k,s)}}catch(e){$('error').textContent=e.message}finally{file.value=''}
 }
 area.oninput=()=>{area.dataset.token=String(Number(area.dataset.token||0)+1);reset()}
 box.append(title,file,area,button);$('inputs').append(box)
}
const labels=['Potential shortfall','Potential credits','Open balance','Disputed portion','Past due portion','Held lines']
function figures(rows){return totals(rows).map((x,i)=>i===5?x:money(x))}
function filter(){
 const q=$('find').value.toLowerCase(),mode=$('filter').value
 shown=output.filter(x=>[x.account,x.invoice,x.sku,x.po].join(' ').toLowerCase().includes(q)&&({All:true,Held:x.held,Pricing:x.delta,Deductions:x.disputed,Overdue:x.late,'PO mismatch':x.mismatch})[mode])
 $('count').textContent=shown.length+' matching lines. Showing up to 300. Totals include all reconciled lines.'
 table('queue',headings,shown.slice(0,300).map(values))
}
function calculate(){
 const texts=Object.fromEntries(keys.map(k=>[k,$(k).value]))
 $('error').textContent='';$('results').hidden=true
 try{
 output=audit(texts,$('asof').value)
 const stats=figures(output)
 metrics('metrics',labels.map((l,i)=>[l,stats[i]]))
 $('summary').textContent=output.length+' invoice lines · '+output.filter(x=>x.flags).length+' flagged. Held lines are excluded from monetary totals. Disputed and past due amounts can overlap.'
 $('find').value='';$('filter').selectedIndex=0;filter()
 table('accounts',['Account',...labels],Array.from(group(output,x=>x.account),([a,rr])=>[a,...figures(rr)]))
 $('results').hidden=false
 }catch(e){$('error').textContent=e.message}
}
$('example').onclick=()=>{
 reset();keys.forEach((k,i)=>{$(k).oninput();$(k).value=schemas[k]+'\n'+sample[i]});$('asof').value='2018-08-15'
 $('provenance').append(link('San Diego PO 4500097594','https://apps.sandiego.gov/directories/purchasing/pdf/pos/2018/4500097594.pdf#page=3'),' · Lines 21, 22 and 30 use published quantities and prices before tax. All contracts, receipts, invoices, deductions and payments here are fictional. No actual billing problem is alleged.')
 calculate()
}
$('clear').onclick=()=>{reset();keys.forEach(k=>{$(k).oninput();$(k).value=schemas[k]+'\n'});$('find').value='';$('asof').value=new Date().toISOString().slice(0,10)}
$('run').onclick=calculate;$('asof').oninput=reset;$('filter').onchange=$('find').oninput=filter
$('export').onclick=()=>download('review.csv',csv([headings,...shown.map(values)]),'text/csv')
$('report').onclick=()=>download('reconciliation.txt',['Review date '+$('asof').value,$('provenance').textContent,'Review candidates only. Held lines excluded. Disputes and aging overlap open amounts.',...figures(output).map((x,i)=>labels[i]+'  '+x),'',csv([headings,...output.map(values)])].join('\n'))
$('clear').click()
window.addEventListener('pagehide',()=>$('clear').click())
