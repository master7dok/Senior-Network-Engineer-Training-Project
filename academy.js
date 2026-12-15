window.renderAcademy = function(main,state,esc,keys) {
  const key='sne_academy_v1'
  let records={}
  try { records=JSON.parse(localStorage.getItem(key)) || {} } catch {}
  const save=()=>{
    try { localStorage.setItem(key,JSON.stringify(records)) }
    catch { main.querySelector('#notice').textContent='Storage unavailable. Export before leaving.' }
  }
  const tracks={
    role:['Aristocrat · Kraków','Aristocrat · Kraków','Aristocrat · Краків'],
    pan:['PAN-OS practice','Ćwiczenia PAN-OS','Практика PAN-OS'],
    weeks:['Weekly labs','Laboratoria tygodniowe','Щотижневі лабораторії'],
    career:['Career & progress','Kariera i postępy','Кар’єра та прогрес']
  }
  const lang=['en','pl','uk'].indexOf(state.lang)
  const track=Object.hasOwn(tracks,state.route.track)?state.route.track:'role'
  const deck=window.ROLE_DECK
  const groups=[...new Set(deck.map(q=>q[0]))]
  const $=s=>main.querySelector(s)
  main.innerHTML=`<section class="academy"><nav>${Object.entries(tracks).map(([id,label])=>
    `<a href="#/academy/${id}" ${track===id?'aria-current="page"':''}>${label[lang]}</a>`).join('')}</nav>
    <p role="status" id="notice"></p><h1>${tracks[track][lang]}</h1><div id="work"></div></section>`
  const work=$('#work')
  const note=id=>`<label>Evidence & study notes<textarea data-note="${id}" rows="3" placeholder="Record your reasoning without credentials or internal data.">${esc(records[id]||'')}</textarea></label>`
  work.oninput=e=>{
    const id=e.target.dataset.note
    if(id){records[id]=e.target.value;save()}
  }
  if(track==='career'){
    work.innerHTML=`<article><h2>Readiness by skill</h2>Self-rated at 2 or higher / available prompts
    ${groups.map(g=>{
      const qs=deck.filter(q=>q[0]===g)
      return `<p>${esc(g)} · ${qs.filter(q=>records['q'+deck.indexOf(q)]?.score>=2).length} / ${qs.length}</p>`
    }).join('')}
    <h3>Choose your evidence</h3>
    <p>Senior engineer · Demonstrate fault isolation across a switch stack and Aruba migration. Add an anonymized before/after validation report to your portfolio.</p>
    <p>Security engineer · Prioritize PAN-OS session evidence and NAT over a second switching credential. Use the <a href="https://www2.paloaltonetworks.com/services/education/palo-alto-networks-ngfw-engineer">Next-Generation Firewall Engineer objectives</a> as a checklist.</p>
    <p>Architect · Draw failure domains and compare routed access with stretched VLANs. Pair a high-level decision record with a low-level port, addressing and test plan.</p>
    <p>Principal · Explain how to govern exceptions across 48 sites. Identify a pilot, decision owner, stop criteria and evidence required before the next wave.</p></article>
    <article><h2>English rehearsal</h2>
    <p>“I support infrastructure across about 48 sites in ten European countries. My strongest examples come from campus switching, wireless migration and inventory automation. My hands-on Palo Alto experience is limited. I would start by tracing a session and validating the expected policy and translation.”</p>
    <p>STAR · Choose a real Cisco-to-Aruba cutover. What production constraint mattered? Which acceptance test did you own? What did you change after testing? Cite a verified outcome. Repeat with an inventory discrepancy and a firmware window. Use the strongest evidence in a CV bullet and a sanitized LinkedIn project summary.</p>
    <p>Ask the manager which regions own firewall policy and how they measure wireless reliability. Ask the recruiter whether the indicated PLN 18,000 gross monthly is base pay, how on-call is compensated and what flexibility exists for global ownership. This is your supplied offer context, not market data.</p>
    ${note('career')}</article>
    <article><h2>Portable progress</h2>Includes topic completion, bookmarks, drill ratings and Academy records. Import merges missing entries. Local values win conflicts.
    <p><button id="export">Export JSON</button> <label>Import JSON <input type="file" id="restore" accept=".json"></label></p></article>`
    $('#export').onclick=()=>{
      const data={version:1,records,completed:[...state.completed],bookmarks:[...state.bookmarks],drill:state.drillStatus}
      const a=document.createElement('a')
      a.href=URL.createObjectURL(new Blob([JSON.stringify(data)],{type:'application/json'}))
      a.download='academy-progress.json'
      a.click()
      setTimeout(()=>URL.revokeObjectURL(a.href),5000)
    }
    $('#restore').onchange=async e=>{
      const file=e.target.files[0]
      if(!file)return
      try{
        if(file.size>5000000)throw Error()
        const d=JSON.parse(await file.text())
        if(d.version!==1)throw Error()
        const updates={}
        for(const name of ['completed','bookmarks']){
          if(!Array.isArray(d[name])||!d[name].every(x=>state.topicByKey.has(x)))throw Error()
          updates[keys[name]]=[...new Set([...state[name],...d[name]])]
        }
        for(const [name,obj] of Object.entries({records:d.records,drill:d.drill})){
          if(!obj||typeof obj!=='object'||Array.isArray(obj))throw Error()
          for(const [id,value] of Object.entries(obj)){
            if(name==='drill'){
              if(!state.qaPool.some(q=>q.qaKey===id)||!['gotIt','reviewAgain'].includes(value))throw Error()
            }else if(!valid(id,value))throw Error()
          }
        }
        updates[key]={...d.records,...records}
        updates[keys.drill]={...d.drill,...state.drillStatus}
        for(const [k,v] of Object.entries(updates))localStorage.setItem(k,JSON.stringify(v))
        location.reload()
      }catch{$('#notice').textContent='Import failed. Check file version, content and storage space.'}
    }
    return
  }
  function valid(id,v){
    if(id.startsWith('topic:'))return state.topicByKey.has(id.slice(6))&&typeof v==='string'
    if(/^(career|notes?\d+|pan\d+|weeks\d+)$/.test(id))return typeof v==='string'
    if(/^done(pan|weeks)\d+$/.test(id))return typeof v==='boolean'
    if(id==='hours')return [8,16,24].includes(v)
    if(id==='history')return Array.isArray(v)&&v.every(x=>typeof x==='string')
    return /^q\d+$/.test(id)&&[0,1,2,3].includes(v?.score)&&Number.isFinite(v.due)
  }
  if(track!=='role'){
    const pan=track==='pan', rows=pan?window.PAN_PATH:window.WEEKS
    const readings=state.topicEntries.filter(e=>e.vendor.id==='palo-alto')
    work.innerHTML=`<p>${pan?'Days 1–7 · intensive bootcamp. Continue through day '+rows.length+' for advanced practice. Pair with the Palo Alto vendor lessons.':'Hours per week <select aria-label="Hours per week" id="hours">'+[8,16,24].map(h=>`<option ${h===(records.hours||16)?'selected':''}>${h}</option>`).join('')+'</select> <span id="budget"></span>'}</p>
    <p>Use isolated, authorized labs only. Snapshot first and restore after testing. Examples have not been tested on vendor appliances.</p>
    ${pan?`<details><summary>Companion lessons · ${readings.length}</summary>${readings.map(e=>`<p><a href="${esc(e.route)}">${esc(e.topic.title)}</a></p>`).join('')}</details>`:''}
    <p id="count"></p>${rows.map((r,i)=>`<details><summary>${pan?'Day':'Week'} ${i+1} · ${esc(r.title)}</summary>
      <p>${esc(r.lesson)}</p><a href="${esc(r.source)}">Reference ↗</a>
      <h3>Practice</h3><p>${esc(r.task)}</p>
      <details><summary>Acceptance criteria</summary><p>${esc(r.check)}</p></details>
      ${note(track+i)}<label><input type="checkbox" data-done="done${track+i}" ${records['done'+track+i]?'checked':''}> Verified</label></details>`).join('')}`
    function refresh(){
      $('#count').textContent=rows.filter((_,i)=>records['done'+track+i]).length+' / '+rows.length+' verified'
      if(!pan){
        const n=Number($('#hours').value)/8
        $('#budget').textContent=` · ${96*n} h total · each week ${2*n} h reading / ${4*n} h lab / ${n} h interview / ${n} h validation`
      }
    }
    work.onchange=e=>{
      if(e.target.dataset.done)records[e.target.dataset.done]=e.target.checked
      if(e.target.id==='hours')records.hours=Number(e.target.value)
      save();refresh()
    }
    refresh()
    return
  }
  work.innerHTML=`<p>${deck.length} predicted questions based on the role brief. No confirmed employer questions. Practise aloud in English.</p>
    <p>7 days · pair each day with the day seven places ahead. 14 days · one group daily. Start with a 30-second position, then give evidence and a rollback decision.</p>
    <select id="group" aria-label="Practice group"><option value="-1">All questions</option><option value="-2">Weak or due</option>${groups.map((g,i)=>`<option value="${i}">Day ${i+1} · ${esc(g)}</option>`).join('')}</select>
    <input id="find" type="search" aria-label="Search answers and prompts" placeholder="Search role deck">
    <button id="mock">Start 5-question mock</button><div id="card"></div><details><summary>Mock history</summary><div id="history"></div></details>`
  let queue,index,mock,total,timer
  window.academyStop=()=>clearInterval(timer)
  function start(timed){
    mock=timed
    index=total=0
    const g=Number($('#group').value)
    queue=deck.map((_,i)=>i).filter(i=>{
      const r=records['q'+i]
      return (g===-1||(g===-2?r&&(r.score<2||r.due<=Date.now()):deck[i][0]===groups[g]))&&deck[i].join(' ').toLowerCase().includes($('#find').value.toLowerCase())
    })
    if(mock){
      for(let i=queue.length-1;i>0;i--){
        const j=Math.floor(Math.random()*(i+1))
        ;[queue[i],queue[j]]=[queue[j],queue[i]]
      }
      queue=queue.slice(0,5)
    }
    show()
  }
  function show(){
    clearInterval(timer)
    const card=$('#card'), i=queue[index]
    $('#history').textContent=(records.history||[]).join('\n')||'No completed mocks.'
    if(i===undefined){
      card.textContent=queue.length?'Session complete · '+total+' / '+queue.length*3:'No matches. Change the group or search.'
      return
    }
    const [group,q,a]=deck[i]
    card.innerHTML=`<article><small>${index+1} / ${queue.length} · ${esc(group)}</small><h2 tabindex="-1">${esc(q)}</h2>
      <p id="clock"></p>${note('note'+i)}<button id="reveal">Compare answer</button>
      <div id="answer" hidden><p>${esc(a)}</p><p>Self-assessment · one point each for correct reasoning, specific verification and a safe next action.</p>
      ${[0,1,2,3].map(n=>`<button data-score="${n}">${n} / 3</button>`).join('')}</div></article>`
    function reveal(){
      clearInterval(timer)
      $('#reveal').hidden=true
      $('#answer').hidden=false
      $('[data-score]').focus()
    }
    $('#reveal').onclick=reveal
    if(index||mock)$('#card h2').focus()
    if(mock){
      const end=Date.now()+90000
      timer=setInterval(()=>{
        const left=Math.max(0,Math.ceil((end-Date.now())/1000))
        $('#clock').textContent=left+' s'
        if(!left)reveal()
      },250)
    }
    card.querySelectorAll('[data-score]').forEach(b=>b.onclick=()=>{
      const score=Number(b.dataset.score)
      records['q'+i]={score,due:Date.now()+[0,1,3,7][score]*86400000}
      total+=score
      if(++index===queue.length&&mock){
        records.history=[new Date().toLocaleString()+' · '+total+'/'+(3*index),...(records.history||[])]
      }
      save();show()
    })
  }
  $('#mock').onclick=()=>start(true)
  $('#group').onchange=$('#find').oninput=()=>start(false)
  start(false)
}
