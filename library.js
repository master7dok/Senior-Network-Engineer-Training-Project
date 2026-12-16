// Browse existing records by evidence type. Do not infer safety from a CLI verb.
window.renderLibrary=(work,state,esc)=>{
 const tr=(en,pl,uk)=>({en,pl,uk})[state.lang]
 const options=values=>values.map(([id,label])=>`<option value="${esc(id)}">${esc(label)}</option>`).join('')
 const rows=state.topicEntries
 const levels=[...new Set(rows.flatMap(e=>e.topic.interviewQA.map(q=>q.difficulty||e.topic.level)))].sort()
 const roleIds=new Set([...PAN_PATH,...WEEKS].flatMap(r=>r.readings))
 const panels=new Set(INTERVIEW_PANELS.flatMap(p=>p.topics))
 const kinds=[
  ['lab',tr('Laboratories','Laboratoria','Лабораторії')],
  ['cli',tr('Command reference and procedures','Polecenia i procedury','Команди й процедури')],
  ['fault',tr('Troubleshooting','Diagnostyka','Діагностика')],
  ['design',tr('Design scenarios','Scenariusze projektowe','Проєктні сценарії')],
  ['qa',tr('Interview answers','Odpowiedzi rekrutacyjne','Відповіді на співбесіді')]
 ]
 const all=tr('All','Wszystkie','Усі')
 const select=(name,label,values)=>`<label>${label} <select id="lib-${name}">${options(values)}</select></label>`
 work.innerHTML=`<article id="lib-filters">
 ${select('kind',tr('Library','Biblioteka','Бібліотека'),kinds)}
 ${select('vendor',tr('Domain','Domena','Домен'),[['',all],...state.vendors.map(v=>[v.id,v.name])])}
 ${select('level',tr('Question level','Poziom pytania','Рівень питання'),[['',all],...levels.map(l=>[l,l])])}
 ${select('priority',tr('Used in','Wykorzystanie','Використання'),[['',all],['panel',tr('Timed panels','Rozmowy próbne','Пробні співбесіди')],['plan',tr('Scheduled reading','Plan nauki','План навчання')]])}
 ${select('status',tr('Progress','Postęp','Прогрес'),[['',all],['open',tr('Unfinished','Niezakończone','Незавершені')],['done',tr('Completed','Ukończone','Завершені')]])}
 <label>${tr('Technology or phrase','Technologia lub fraza','Технологія або фраза')} <input type="search" id="lib-text"></label>
 </article>
 <p>${tr('Reference only. Check version, scope and recovery before using a procedure. Blocks can mix configuration, diagnostic commands and sample data.','Sprawdź wersję, zakres i sposób wycofania zmian. Bloki mogą zawierać konfigurację, diagnostykę i przykładowe dane.','Перевірте версію, обсяг і процедуру відновлення. Блоки можуть містити конфігурацію, діагностику й приклади даних.')}</p>
 <p id="lib-count" role="status"></p><div id="lib-list"></div><button id="lib-more">${tr('Show more','Pokaż więcej','Показати ще')}</button>`
 const el=id=>work.querySelector('#lib-'+id)
 if(kinds.some(([k])=>k===state.route.item))el('kind').value=state.route.item
 let hits=[],offset=0
 function append(){
  const target=el('list')
  const page=hits.slice(offset,offset+24)
  target.insertAdjacentHTML('beforeend',page.map(({e,label,body})=>`
   <details><summary>${state.completed.has(e.key)?'✓ ':''}${esc(e.vendor.name)} · ${esc(label)}</summary>
   <p><a href="${esc(e.route)}">${esc(e.topic.title)}</a> · ${esc(e.topic.studyTime)}</p>
   <pre style="white-space:pre-wrap;overflow-wrap:anywhere">${esc(body)}</pre></details>`).join(''))
  offset+=page.length
  el('more').hidden=offset>=hits.length
  el('count').textContent=offset+' / '+hits.length
 }
 function list(){
  const [kind,vendor,level,priority,status]=['kind','vendor','level','priority','status'].map(id=>el(id).value)
  const q=el('text').value.trim().toLowerCase()
  hits=[]
  for(const e of rows){
   const t=e.topic
   if(vendor&&e.vendor.id!==vendor)continue
   if(status&&state.completed.has(e.key)!==(status==='done'))continue
   if(priority&&!(priority==='panel'?panels:roleIds).has(t.id))continue
   const qa=t.interviewQA.filter(a=>!level||level===(a.difficulty||t.level))
   if(level&&!qa.length)continue
   const common=[t.title,...t.tags,e.category.name].join(' ').toLowerCase().includes(q)
   const record=(label,parts)=>{
     const body=parts.filter(Boolean).join('\n\n')
     if(common||(label+' '+body).toLowerCase().includes(q))hits.push({e,label,body})
   }
   if(kind==='cli')for(const b of t.cliConfigs)record(t.title+' · '+b.title,[window.commandContextLabel(b,state.lang),b.platform,b.code])
   if(kind==='fault')for(const f of t.troubleshooting)record(f.symptom,[...f.causes,...f.resolution])
   if(kind==='design'&&t.designBrief)record(t.title,[t.designBrief,t.expected])
   if(kind==='qa')for(const a of qa)record(a.q,[a.a])
   if(kind==='lab'&&t.labExercise)record(t.title,[...t.labExercise.objectives,...t.labExercise.steps])
  }
  el('list').replaceChildren()
  offset=0
  append()
 }
 el('filters').oninput=list
 el('more').onclick=append
 list()
}
