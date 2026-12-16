// Translate the compact incident authoring format into the original curriculum schema.
(() => {
 const vendors=window.LEARNING_HUB.vendors
 const fixtures={
   'pan-api-job-proof':'job_gate.py','fg-api-vdom':'inventory_gate.py','nios-wapi-page':'pages.py',
   'zia-pac-decision':'pac-fixture.js','tf-validate-contract':'main.tf','tf-plan-exit':'main.tf',
   'ansible-check-scope':'preview.yml','ansible-peer-assert':'gate.yml',
   'netbox-page-integrity':'pages.cjs','netbox-scope-filters':'scope.cjs'
 }
 const domains = [
   ['services','Application and Security Services','SVC','◇','Service delivery, traffic management and security operations'],
   ['cloud','Cloud Networking','CLOUD','☁','AWS, Azure and Google Cloud routing decisions across hybrid boundaries'],
   ['automation','Network Automation','AUTO','⚙','Change safety, model-driven interfaces and reproducible Python tests']
 ]

 window.addCases=(vendorId,name,cases)=>{
   let v=vendors.find(v=>v.id===vendorId)
   if(!v){
     const [id,domain,shortCode,icon,tagline]=domains.find(row=>row[0]===vendorId)
     v={id,name:domain,shortCode,icon,tagline,accentColor:'#31c8cb',versionFocus:'Engineering labs · 2026-12-15',estimatedHours:0,categories:[],officialDocs:[]}
     vendors.push(v)
   }
   const topics=cases.map(x=>{
     const reviewDate=x.reviewDate||window.addCases.reviewDate||'2026-12-15'
     const {id,title,platform,source,why,flow,config,verify,expected,fault,diagnose,lab,rollback,qa}=x
     const steps=s=>Array.isArray(s)?s:[s]
     const file=x.file||(platform.startsWith('Python 3.11+')?id+'.py':fixtures[id])
     let code=config
     if(fixtures[id]){
       const lines=config.split('\n')
       const comment=/\.(js|cjs)$/.test(file)?'// ':'# '
       const count=id==='netbox-scope-filters'?4:1
       code=lines.map((line,i)=>i<count?comment+line:line).join('\n')
     }
     const risk=/^(c9300-install-gate|c9300-next-boot|pan-upgrade-ha|pan-software-stage|panorama-standalone-import)$/.test(id)
       ?'Disruptive runbook · isolated lab only'
       :id==='fg-debug-fastpath'?'Debugging · isolated lab only'
       :file?'Offline fixture · '+file:'Lab only · configuration or fixture'
     const topic={
       id,title,level:'Senior',studyTime:'60 min',tags:[platform,'Incident lab','EN'],
       reviewDate,expected,overview:why,
       keyConcepts:[{term:'Scope · '+reviewDate,detail:platform+' · Isolated practice only. Use licensed images or a disposable tenant. Check release support and save a baseline before changing state.'},
         {term:'Change risk and recovery',detail:rollback}],
       architectureDetails:[flow],
       cliConfigs:[{title:risk,platform,code,file},
         {title:'Verification · isolated lab',platform,code:verify}],
       troubleshooting:[{symptom:fault,causes:[diagnose],resolution:[...steps(lab),'Expected evidence (simulated) · '+expected,rollback]}],
       interviewQA:qa.map(([q,a],i)=>({q,a,difficulty:i?'Expert':'Senior'})),
       labExercise:{title,objectives:[fault,'Expected evidence (simulated) · '+expected],steps:[...steps(lab),rollback]},
       references:[{url:source,label:platform+' · technical reference'}]
     }
     if(x.second){
       const [symptom,reason,fix]=x.second
       topic.troubleshooting.push({symptom,causes:[reason],resolution:[fix,expected,rollback]})
     }
     if(x.design){
       topic.designBrief=x.design
       topic.architectureDetails.push(x.design,'Score one point each for trust boundaries, forwarding and return paths, failure containment and a measurable rollback gate.')
     }
     if(x.kind)topic.cliConfigs[0].title=x.kind
     return topic
   })
   const id='practice-'+cases[0].id
   v.categories.push({id,name,icon:'◈',summary:topics.map(t=>t.title).join(' · '),
     subcategories:[{id:'incident-labs',name:'Incident labs · English',summary:name,topics}]})
   v.estimatedHours+=topics.length
   if(!v.officialDocs.length)v.officialDocs=topics.flatMap(t=>t.references)
 }
})()
