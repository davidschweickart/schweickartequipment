// Run from the repository root with Node.js 18 or newer.
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { Script } from 'node:vm';

const read = path => readFileSync(path,'utf8');
const catalog = JSON.parse(read('catalog.json'));
const root = read('examples.html');
const guide = read('README.md');
const paths = new Set(catalog.map(c=>c.path));
assert.equal(paths.size, catalog.length);
assert.equal(new Set(catalog.map(c=>c.slug)).size, catalog.length);
assert.equal([...root.matchAll(/<article /g)].length,catalog.length);
assert.equal(new Set(catalog.map(c=>c.division)).size,5);
const scripts = new Map();

for(const path of ['',...paths]){
  const prefix = path ? path+'/' : '';
  const html = path ? read(prefix+'index.html') : root;
  const md = read(prefix+'README.md');
  if(path){
    assert.ok(root.includes('href="'+path+'/index.html"'),path);
    assert.ok(guide.includes(']('+path+'/)'),path);
    assert.ok(html.includes('href="'+(path.includes('/')?'../../':'../')+'index.html"'),path);
  }
  for(const match of [...md.matchAll(/\]\(([^)]+)\)/g),...html.matchAll(/<a [^>]*?href="([^"]+)"/g)]){
    const url=match[1].split('#')[0];
    if(!url || url.startsWith('https:')) continue;
    assert.ok(existsSync(resolve(prefix,url)),prefix+url);
  }
  const code=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]).join('\n');
  assert.ok(code.length,path);
  new Script(code,{filename:prefix+'index.html'});
  scripts.set(path,code);
  assert.doesNotMatch(html,/<script[^>]+src=|<iframe|sendBeacon\(|XMLHttpRequest|localStorage|sessionStorage/i);
  if(path!=='projects/federal-register-monitor') assert.doesNotMatch(code,/\bfetch\s*\(/);
}
function model(path){
  // Test only the model declared before the first UI binding.
  const source=scripts.get(path).split('const field=')[0];
  return new Script(source+'\nrun').runInNewContext();
}
const price=model('industrial-revenue-recovery');
assert.equal(price('A,Part,20,145.25,140\nB,Other,4,300,305')[0],'$105.00 underbilled · $20.00 overbilled');
assert.equal(price('A,Part,5,10.05,10')[0],'$0.25 underbilled · $0.00 overbilled');
assert.throws(()=>price('A,X,-5,1,2'));
assert.throws(()=>price('A,X,2,0.001,0'));
const rfq=model('rfq-intelligence');
assert.match(rfq('A,X,500,Won,OK\nB,Y,1,Lost,Price\nC,Z,90,Open,Next\nD,T,4,Declined,Size')[0],/^50.0%.*\$500.00 won.*\$90.00 open/);
assert.match(rfq('A,X,1,Open,Next')[0],/^N\/A/);
assert.throws(()=>rfq('A,X,500,Won,OK\nA,Y,1,Lost,Price'));
const atlas=model('industrial-ownership-atlas');
assert.equal(atlas('eAtOn')[2][0][2],'Danfoss');
assert.equal(atlas('Parker')[2].length,2);
assert.equal(atlas('absent')[2].length,0);
for(const row of atlas('')[2])assert.ok(scripts.get('projects/industrial-acquisition-research').includes(row[3]));
function scenario(slug,expected){
 const path='projects/'+slug;
 const fn=model(path);
 const sample=read(path+'/index.html').match(/<textarea[^>]*>([^<]+)</)[1];
 assert.equal(fn(sample)[0],expected);
 assert.throws(()=>fn(''));
 assert.throws(()=>fn(sample+',extra'));
 return fn;
}
const dependency=scenario('american-industrial-dependency','40.0% foreign-owned · 20.0% made abroad · 60.0% either');
assert.match(dependency('Part,A,DE,DE,1')[0],/100.0% either/);
assert.throws(()=>dependency('Part,A,DE,US,0'));
const lab=scenario('agent-performance-lab','4 attempts · 2 agents');
assert.equal(lab('1,A,error,5,1')[2][0][2],'—');
assert.equal(lab('1,A,error,5,1\n2,A,pass,1,1')[2][0][6],'$2.00');
assert.throws(()=>lab('1,A,error,5,1\n1,A,pass,1,1'));
const audit=scenario('purchase-order-auditor','$200.00 above matched value · $30.00 below');
assert.match(audit('A,2,2,1,2,2')[0],/^\$0.00 /);
assert.throws(()=>audit('A,2,2,1,2,2.001'));
const impact=scenario('industrial-economic-impact','$10,000.00 estimated incremental cost');
assert.throws(()=>impact('A,10,2,2,-1,1,2'));
assert.equal(impact('A,10,2,0,0,0,0')[2][0][1],'$0.20');
console.log('Passed catalog, links, script syntax and model checks for '+catalog.length+' projects.');

const dash=read('intelligence/scenarios.html');
const dashboard=dash.split('<script>')[1].split('</script>')[0];
new Script(dashboard);
const m=new Script(dashboard.split('const by=')[0]+';({outage,select,events,tools})').runInNewContext();
assert.equal(m.events.length,8);
assert.equal(m.select('Ownership','parker').length,2);
assert.equal(m.select('Plants','Indiana').length,1);
assert.equal(m.select('Trade','Parker').length,0);
for(const row of m.events)assert.match(row[4],/^https:\/\//);
assert.equal(m.tools.length,5);
for(const [title,q,path] of m.tools){
 assert.ok(paths.has(path));
 assert.ok(read(path+'/index.html').includes('id="compare"'));
 assert.ok(read(path+'/preview.svg').includes('<svg'));
}
assert.equal(m.outage(10,240,40,50,250)[1],10000);
assert.equal(m.outage(10,240,60,50,250)[0],0);
assert.equal(m.outage(2,0,60,100,1)[0],120);
assert.throws(()=>price('A,X,9999999,9999999999,0'));
console.log('Dashboard and flagship checks passed');

await import('./suite.mjs');
const bundle=new Script(read('systems/public.js')+'\nportfolio').runInNewContext();
assert.equal(bundle.systems.length,bundle.stats.systems);
assert.equal(bundle.roles.length,bundle.stats.roles);
const observations=JSON.parse(read('data/industrial.json'));
assert.equal(new Set(observations.map(x=>x.record_id)).size,bundle.stats.records);
assert.equal(new Set(observations.map(x=>x.source_id)).size,bundle.stats.documents);
for(const system of bundle.systems)for(const i of system[6])assert.ok(bundle.roles[i]);
for(const id of ['systems','agents','data','research'])assert.ok(read('index.html').includes('id="'+id+'"'));
new Script(read('systems/site.js'));
