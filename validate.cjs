const fs=require('node:fs'), assert=require('node:assert/strict')
global.window=global
for(const [,file] of fs.readFileSync('index.html','utf8').matchAll(/script defer src="([^"]+)"/g)){
 new Function(fs.readFileSync(file,'utf8'))
 if(file.startsWith('data/')) require('./'+file)
}
const {vendors,roadmap}=LEARNING_HUB, routes=new Set(), ids=new Set(), titles=new Set()
let categories=0,subs=0,cli=0,qa=0,labs=0,faults=0,gaps=0
for(const v of vendors) for(const c of v.categories){
 categories++
 for(const s of c.subcategories){
 subs++
 for(const t of s.topics){
 const id=v.id+'/'+t.id
 assert(!ids.has(id)&&t.title&&t.overview,id)
 ids.add(id)
 routes.add([v.id,c.id,s.id,t.id].join('/'))
 if(titles.has(t.title)) console.warn('Repeated',t.title)
 titles.add(t.title)
 for(const lang of ['pl','uk']){
 const o=LEARNING_I18N[lang].vendors[v.id]?.topics[t.id]
 if(!o?.title||o.interviewQA?.length!==t.interviewQA.length) gaps++
 }
 for(const q of t.interviewQA){assert(q.q&&q.a,id);qa++}
 for(const b of t.cliConfigs){assert(b.code,id);cli++}
 labs+=Number(!!t.labExercise)
 faults+=t.troubleshooting.length
 }
 }
}
const items=roadmap.phases.flatMap(p=>p.weeks.flatMap(w=>w.items))
const missing=items.filter(i=>!routes.has([i.vendorId,i.categoryId,i.subcategoryId,i.topicId].join('/')))
console.log({vendors:vendors.length,categories,subs,topics:ids.size,cli,qa,labs,faults,gaps,items:items.length,missing:missing.length},missing[0])
assert.equal(missing.length+gaps,0)
assert.equal(ROLE_DECK.length,100)
assert.equal(new Set(ROLE_DECK.map(q=>q[1])).size,ROLE_DECK.length)
assert.equal(new Set(ROLE_DECK.map(q=>q[0])).size,14)
for(const row of ROLE_DECK)assert(row.length===3&&row.every(s=>typeof s==='string'&&s.trim()))
for(const [rows,n] of [[PAN_PATH,30],[WEEKS,12]]){
 assert.equal(rows.length,n)
 assert.equal(new Set(rows.map(r=>r.title)).size,n)
 for(const r of rows){
  for(const field of ['title','lesson','task','check','source'])assert(typeof r[field]==='string'&&r[field].trim(),r.title)
  assert.equal(new URL(r.source).protocol,'https:')
 }
}
console.log({role:ROLE_DECK.length,pan:PAN_PATH.length,weeks:WEEKS.length})
