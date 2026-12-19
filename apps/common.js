'use strict'
const $=id=>document.getElementById(id)
const uniq=xs=>Array.from(new Set(xs))
function node(tag,value){const el=document.createElement(tag);el.textContent=value;return el}
function link(label,url){
 const el=node('a',label);el.href=url;el.rel='noopener noreferrer';return el
}
function download(name,value,type='text/plain'){
 const url=URL.createObjectURL(new Blob([value],{type:type+';charset=utf-8'}))
 const a=link('',url);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),5000)
}
function csv(rows){
 return rows.map(row=>row.map(x=>{
  let s=String(x??'')
  if(typeof x==='string'&&/^\s*[=+@-]/.test(s))s="'"+s
  return '"'+s.replaceAll('"','""')+'"'
 }).join(',')).join('\r\n')
}
function parse(text){
 if(text.length>5000000)throw Error('Use CSV files smaller than 5 MB.')
 text=text.replace(/^\uFEFF/,'').replace(/\r\n?/g,'\n')
 let rows=[],row=[],v='',q=false,end=false
 for(let i=0;i<=text.length;i++){
  const ch=text[i]??'\n'
  if(q){if(ch==='"'){if(text[i+1]==='"'){v+='"';i++}else{q=false;end=true}}else v+=ch}
  else if(ch===','||ch==='\n'){
   row.push(v.trim());end=false;v=''
   if(ch==='\n'){if(row.some(Boolean))rows.push(row);row=[]}
  }else if(ch==='"'&&!v&&!end)q=true
  else if(ch==='"'||end)throw Error('Invalid CSV quoting near record '+(rows.length+1))
  else v+=ch
 }
 if(q||!rows.length||rows.some(r=>r.length!==rows[0].length))throw Error('Check CSV quotes, headers and column counts.')
 return rows
}
function table(id,header,rows){
 const t=node('table',''),h=t.createTHead().insertRow(),body=t.createTBody()
 for(const x of header)h.append(node('th',x))
 for(const row of rows){const tr=body.insertRow();for(const x of row){let td=tr.insertCell();if(x instanceof Node)td.append(x);else td.textContent=x}}
 $(id).replaceChildren(t)
}
function metrics(id,items){
 $(id).replaceChildren(...items.map(([key,value])=>{let box=node('div','');box.append(node('small',key),node('strong',value));return box}))
}
function searchRows(q,rows=records){
 const words=q.toLowerCase().replace(/john deere/g,'deere').replace(/parker[- ]hannifin/g,'parker').split(/[^\p{L}\d]+/u).filter(Boolean)
 return rows.filter(r=>words.every(w=>r.slice(0,5).join(' ').toLowerCase().includes(w)))
}
