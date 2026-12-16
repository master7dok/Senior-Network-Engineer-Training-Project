const fs=require('node:fs'), assert=require('node:assert/strict')
global.window=global
for(const [,file] of fs.readFileSync('index.html','utf8').matchAll(/script defer src="([^"]+)"/g)){
 new Function(fs.readFileSync(file,'utf8'))
 if(file.startsWith('data/')) require('./'+file)
}
const {vendors,roadmap}=LEARNING_HUB, routes=new Set(), ids=new Set(), titles=new Set()
const prompts=new Set()
const checkText=(s,id)=>assert(typeof s==='string'&&s.trim().length>0,id)
const unique=(items,id)=>assert.equal(new Set(items.map(x=>x.id)).size,items.length,id)
unique(vendors,'vendor IDs')
for(const v of vendors){
 unique(v.categories,v.id)
 for(const c of v.categories)unique(c.subcategories,c.id)
 for(const c of v.categories.filter(c=>c.id.startsWith('practice-'))){
   for(const lang of ['pl','uk'])checkText(LEARNING_I18N[lang].vendors[v.id]?.categories[c.id]?.name,c.id)
 }
}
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
 if(!o?.title||o.interviewQA?.length!==t.interviewQA.length){
   assert(t.reviewDate&&!o,'Legacy translation regression '+id)
   gaps++
 }
 }
 if(t.reviewDate){
   assert(t.interviewQA.length>=2,id)
   assert(t.cliConfigs.length>=2&&t.troubleshooting.length&&t.references.length,id)
   for(const x of [t.expected,t.labExercise.title,...t.labExercise.objectives,...t.labExercise.steps,...t.architectureDetails.map(d=>d.detail||d)])checkText(x,id)
   for(const x of t.troubleshooting)for(const y of [x.symptom,...x.causes,...x.resolution])checkText(y,id)
   for(const r of t.references)assert.equal(new URL(r.url).protocol,'https:',id)
 }
 for(const q of t.interviewQA){
   checkText(q.q,id);checkText(q.a,id)
   const prompt=q.q.trim().toLowerCase()
   assert(!prompts.has(prompt),'Repeated prompt '+id)
   prompts.add(prompt);qa++
 }
 for(const b of t.cliConfigs){assert(b.code,id);cli++}
 labs+=Number(!!t.labExercise)
 faults+=t.troubleshooting.length
 }
 }
}
const items=roadmap.phases.flatMap(p=>p.weeks.flatMap(w=>w.items))
const missing=items.filter(i=>!routes.has([i.vendorId,i.categoryId,i.subcategoryId,i.topicId].join('/')))
console.log({vendors:vendors.length,categories,subs,topics:ids.size,cli,qa,labs,faults,gaps,items:items.length,missing:missing.length},missing[0])
assert.equal(missing.length,0)
unique(INTERVIEW_PANELS,'panel IDs')
for(const row of DIAGNOSTICS){
 assert.equal(row.length,6)
 row.forEach(x=>checkText(x,row[0]))
 assert.equal(new Set(row.slice(2,5)).size,3,row[0])
 assert.equal([...ids].filter(k=>k.endsWith('/'+row[0])).length,1,row[0])
}
assert(INTERVIEW_PANELS.length>=20)
for(const p of INTERVIEW_PANELS){
 checkText(p.brief,p.id)
 checkText(p.answer,p.id)
 assert.equal(new Set(p.topics).size,4)
 for(const id of p.topics)assert.equal([...ids].filter(k=>k.endsWith('/'+id)).length,1,id)
}
assert.equal(ROLE_DECK.length,100)
assert.equal(new Set(ROLE_DECK.map(q=>q[1])).size,ROLE_DECK.length)
assert.equal(new Set(ROLE_DECK.map(q=>q[0])).size,14)
for(const row of ROLE_DECK)assert(row.length===3&&row.every(s=>typeof s==='string'&&s.trim()))
for(const [rows,n] of [[PAN_PATH,30],[WEEKS,12]]){
 assert.equal(rows.length,n)
 assert.equal(new Set(rows.map(r=>r.title)).size,n)
 for(const r of rows){
  for(const id of r.readings)assert.equal([...ids].filter(k=>k.endsWith('/'+id)).length,1,id)
  if(rows===WEEKS)assert(r.deliverable&&INTERVIEW_PANELS.some(p=>p.id===r.panel))
  for(const field of ['title','lesson','task','check','source'])assert(typeof r[field]==='string'&&r[field].trim(),r.title)
  assert.equal(new URL(r.source).protocol,'https:')
 }
}
console.log({role:ROLE_DECK.length,pan:PAN_PATH.length,weeks:WEEKS.length})
