"""Build public snapshots exclusively from reviewed, versioned public inputs."""
from pathlib import Path
import csv,json,hashlib,collections,io,sys
root=Path(__file__).resolve().parents[1]
def emit(path,text):
 p=root/path
 if '--check' in sys.argv:
  if not p.exists() or p.read_text()!=text:raise ValueError('Out of date: '+path)
 else:p.write_text(text)
def dump(x):return json.dumps(x,indent=2,ensure_ascii=False)+'\n'
def export(name,rows):
 buf=io.StringIO();w=csv.DictWriter(buf,fieldnames=list(rows[0]),lineterminator='\n');w.writeheader();w.writerows(rows)
 emit('data/'+name+'.csv',buf.getvalue());emit('data/'+name+'.json',dump(rows))
data=json.loads((root/'apps/records.js').read_text().split('=',1)[1].strip().removesuffix(';'))
roles=json.loads((root/'data/roles.json').read_text())
systems=json.loads((root/'systems/register.json').read_text())
assert set(range(len(roles)))=={i for s in systems for i in s[-1]}
records=[];sources={}
for row in data:
 assert len(row)==6 and row[-1].startswith('https://') and '?' not in row[-1]
 url=row[-1].split('#')[0]
 sid='S'+hashlib.sha256(url.encode()).hexdigest()[:10]
 sources.setdefault(sid,dict(source_id=sid,document=url,records=0))['records']+=1
 rid='R'+hashlib.sha256(json.dumps(row).encode()).hexdigest()[:12]
 records.append(dict(record_id=rid,**dict(zip(['organization','kind','period','location','finding','citation'],row)),source_id=sid))
assert len(set(r['record_id'] for r in records))==len(records)
catalog=[]
for key,kind,desc in [('industrial',None,'All selected observations'),('footprint','Facility','Manufacturing location observations'),('transactions','Acquisition','Historical acquisitions'),('events','Facility event','Facility announcements and changes'),('trade','Trade','Trade and competition proceedings'),('procurement','Procurement','Public order references'),('markets','Market','Reported market measures'),('competition','Competition','Competitive set disclosures')]:
 subset=[r for r in records if not kind or r['kind']==kind];export(key,subset)
 catalog.append(dict(dataset=key,description=desc,rows=len(subset),documents=len(set(r['source_id'] for r in subset))))
export('sources',list(sources.values()))
export('responsibilities',[dict(role=a,work=b,handoff=c) for a,b,c in roles])
stats=dict(edition='2026-12-19',records=len(records),places=len(set(r['location'] for r in records if r['kind']=='Facility')),organizations=len(set(r['organization'] for r in records)),documents=len(sources),systems=len(systems),roles=len(roles),datasets=catalog)
emit('data/manifest.json',dump(stats))
print({k:v for k,v in stats.items() if k!='datasets'})
emit('systems/public.js','const portfolio = '+dump(dict(systems=systems,roles=roles,stats=stats))+';\n')
