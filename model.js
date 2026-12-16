/* Immutable revision DAG: no timestamp-based overwrite; all branches are retained. */
(function(root){
const categories={inbox:'Caixa de entrada',universe:'Universo',nations:'Nações',characters:'Personagens',timeline:'Cronologia',volumes:'Volumes',chapters:'Capítulos',scripts:'Roteiros',gallery:'Galeria'};
const statuses={draft:'Rascunho',work:'Em desenvolvimento',canon:'Canônico',discarded:'Descartado'};
const uuid=()=>crypto.randomUUID();
function groups(revs){const map=new Map();for(const r of revs){if(!map.has(r.record))map.set(r.record,[]);map.get(r.record).push(r)}return map}
function heads(revs){const used=new Set(revs.flatMap(r=>r.parents));return revs.filter(r=>!used.has(r.id)).sort((a,b)=>b.at.localeCompare(a.at)||b.id.localeCompare(a.id))}
function snapshot(record,parents,data,device){return {id:uuid(),record,parents:[...parents],at:new Date().toISOString(),device,data:JSON.parse(JSON.stringify(data))}}
function blank(category){return {category,title:'',body:'',status:'draft',tags:'',date:'',parent:'',image:'',deleted:false}}
function trim(s){return String(s||'').trim()}
function validate(revisions){
if(!Array.isArray(revisions))throw Error('Backup inválido: revisões ausentes.');
const ids=new Map();const key=/^[a-zA-Z0-9_-]{1,100}$/;const validKey=v=>typeof v==='string'&&key.test(v);
for(const r of revisions){
 if(!r||typeof r!=='object'||!validKey(r.id)||!validKey(r.record)||!validKey(r.device)||!Array.isArray(r.parents)||r.parents.some(p=>typeof p!=='string'||!key.test(p))||new Set(r.parents).size!==r.parents.length||typeof r.at!=='string'||!Number.isFinite(Date.parse(r.at)))throw Error('Revisão inválida.');
 if(ids.has(r.id))throw Error('Revisões duplicadas no arquivo.');
 const d=r.data;if(!d||!Object.hasOwn(categories,d.category)||!Object.hasOwn(statuses,d.status)||typeof d.deleted!=='boolean')throw Error('Registro inválido.');
 for(const k of ['title','body','tags','date','parent','image'])if(typeof d[k]!=='string')throw Error('Campo inválido: '+k);
 if(d.image&&!/^data:image\/(png|jpeg|webp|gif);base64,[A-Za-z0-9+/=]+$/.test(d.image))throw Error('Imagem de backup não suportada.');
 ids.set(r.id,r);
}
const visited=new Set(),visiting=new Set();
function visit(r){if(visited.has(r.id))return;if(visiting.has(r.id))throw Error('Histórico circular.');visiting.add(r.id);for(const p of r.parents){const pr=ids.get(p);if(!pr||pr.record!==r.record)throw Error('Histórico incompleto ou inconsistente.');visit(pr)}visiting.delete(r.id);visited.add(r.id)}
for(const r of revisions)visit(r);
return revisions;
}
function canonical(r){return JSON.stringify([r.id,r.record,r.parents,r.at,r.device,['category','title','body','status','tags','date','parent','image','deleted'].map(k=>r.data[k])])}
function merge(local,incoming){validate(incoming);const map=new Map(local.map(r=>[r.id,r]));const additions=[];for(const r of incoming){if(map.has(r.id)){if(canonical(map.get(r.id))!==canonical(r))throw Error('Backup contém uma revisão divergente com o mesmo identificador.')}else{map.set(r.id,r);additions.push(r)}}validate([...map.values()]);return additions}
const api={categories,statuses,uuid,groups,heads,snapshot,blank,trim,validate,merge};
if(typeof module!=='undefined')module.exports=api;else root.Model=api;
})(globalThis);
