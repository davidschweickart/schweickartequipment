const by=id=>document.getElementById(id)
function tag(name,text){const n=document.createElement(name);n.textContent=text;return n}
function a(name,path){const n=tag('a',name);n.href=path;return n}
function row(parent,cells){const r=by(parent).insertRow();cells.forEach(x=>{const c=r.insertCell();if(typeof x==='object')c.append(x);else c.textContent=x})}
const {systems,roles,stats}=portfolio
for(const [title,question,process,example,state,next,ids] of systems){
 const box=tag('details',''),head=tag('summary',title)
 head.append(tag('span',question))
 box.append(head,tag('p',process),tag('small','Review example'),tag('p',example),tag('small','Roles'),tag('p',ids.map(i=>roles[i][0]).join(' · ')),tag('small',state),tag('p','Next · '+next))
 by('systems-list').append(box)
}
function filter(){
 const query=by('q').value.toLowerCase().trim()
 const hits=roles.filter(x=>x.join(' ').toLowerCase().includes(query))
 by('roles').replaceChildren()
 hits.forEach(r=>row('roles',r))
 by('matches').textContent=hits.length+' of '+roles.length+' documented roles'
}
by('q').oninput=filter;filter()
by('summary').textContent=stats.edition+' · '+stats.records+' observations · '+stats.organizations+' organizations and agencies · '+stats.documents+' source documents'
for(const {dataset,description,rows,documents} of stats.datasets){
 const cell=tag('span','')
 cell.append(a('CSV','data/'+dataset+'.csv'),' · ',a('JSON','data/'+dataset+'.json'))
 row('datasets',[description,rows,documents,cell])
}
