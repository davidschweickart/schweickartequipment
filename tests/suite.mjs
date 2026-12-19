import assert from 'node:assert/strict'
import {readFileSync,existsSync} from 'node:fs'
import {resolve,dirname} from 'node:path'
import {Script} from 'node:vm'
const read=p=>readFileSync(p,'utf8')
for(const path of ['index.html','apps/recovery/index.html','apps/research/index.html','intelligence/index.html']){
 const html=read(path)
 for(const [,url] of html.matchAll(/(?:href|src)="([^"]+)"/g)){
 if(!url.startsWith('https:')&&!url.startsWith('#'))assert.ok(existsSync(resolve(dirname(path),url.split("#")[0])),url)
 }
}
const models=['industry','research','recovery'].map(p=>read('apps/'+p+'/app.js'))
for(const script of models)new Script(script)
const source=read('apps/common.js')+'\n'+read('apps/records.js')+'\n'+models.map(s=>s.split('// UI')[0]).join('\n')
const app=new Script(source+'\n;({audit,totals,parse,csv,schemas,sample,compare,exposure,investigate,records,cleanNotices,claims})').runInNewContext()
const files=Object.fromEntries(Object.entries(app.schemas).map(([k,h],i)=>[k,h+'\n'+app.sample[i]]))
const review=(changes={})=>app.audit({...files,...changes},'2018-08-15')
assert.deepEqual([...app.totals(review())],[10000,2500,10000,10000,10000,0])
assert.equal(review().find(x=>x.invoice==='TEST-2').late,36)
assert.equal(review({orders:files.orders.replace('100,100,25','100,99,25')}).filter(x=>x.held).length,2)
assert.equal(review({invoices:files.invoices.replace('TEST-4','TEST-3')}).filter(x=>x.held).length,2)
assert.equal(review({contracts:files.contracts.replace('2018-05-31','2018-06-30')}).filter(x=>x.held).length,2)
assert.equal(review({orders:files.orders.replace(',21,',',404,')}).filter(x=>x.held).length,1)
assert.equal(review({invoices:files.invoices.replace('150,50','150,160')}).filter(x=>x.held).length,1)
assert.throws(()=>review({invoices:files.invoices.replace('3.25','3.251')}))
assert.throws(()=>review({invoices:files.invoices.replace('2018-06-10','2018-02-30')}))
assert.throws(()=>app.parse('a,"incomplete'))
assert.equal(app.parse('a,"x,y"\r\nb,"a""b"')[1][1],'a"b')
assert.ok(app.csv([['=cmd']]).includes("'="))
const risk=app.exposure('A,X,DE,US,40\nB,X,DE,MX,20\nC,Y,US,US,40')
assert.equal(risk.hhi,5200);assert.equal(risk.either,6000)
assert.throws(()=>app.exposure('A,X,DE,US,40\nB,X,US,MX,20'))
assert.ok(app.compare('Deere')[1]>=14)
assert.ok(app.records.length>=124)
for(const row of app.records){assert.equal(row.length,6);assert.match(row[5],/^https:\/\//)}
assert.ok(app.investigate('White Drive').some(r=>r[3].includes('Hopkinsville')))
assert.equal(app.investigate('no-such-entity-2391').length,0)
assert.equal(app.cleanNotices({results:[{title:'test',html_url:'javascript:alert(1)'}]}).length,0)
const a={title:'one',html_url:'https://www.federalregister.gov/documents/test'}
assert.equal(app.cleanNotices({results:[a,a]}).length,1)
assert.equal(app.claims({claims:{P749:[{rank:'deprecated',mainsnak:{datavalue:{value:{id:'Q1'}}}}]}},'P749').length,0)
assert.doesNotMatch(models[2]+read('apps/common.js'),/fetch\(|XMLHttpRequest|localStorage|sendBeacon|innerHTML/)
assert.ok(read('apps/recovery/index.html').includes("connect-src 'none'"))
console.log('All application checks passed')
