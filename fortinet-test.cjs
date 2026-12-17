// Run from the repository root with the pre-Fortinet checkpoint in Git.
require('./validate.cjs')
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const {execFileSync,spawnSync}=require('node:child_process')
const prior=vm.createContext({})
prior.window=prior
const read=f=>execFileSync('git',['show','6fac746:'+f],{encoding:'utf8',maxBuffer:8000000})
for(const [,f] of read('index.html').matchAll(/script defer src="(data\/[^"]+)"/g))vm.runInContext(read(f),prior,{filename:f})
const routes=env=>Array.from(env.LEARNING_HUB.vendors).flatMap(v=>v.categories.flatMap(c=>c.subcategories.flatMap(s=>s.topics.map(t=>[v.id,c.id,s.id,t.id].join('/')))))
const current=new Set(routes(global))
for(const path of routes(prior))assert(current.has(path),path)
for(const pv of prior.LEARNING_HUB.vendors){
 assert(LEARNING_HUB.vendors.some(cv=>cv.id===pv.id),'missing baseline vendor '+pv.id)
}
function vendorStats(env,v){
 if(!v) return {topics:0,questions:0,faults:0,blocks:0,exercises:0,designs:0,pl:0,uk:0}
 const ts=Array.from(v.categories.flatMap(c=>c.subcategories.flatMap(s=>s.topics)))
 const blocks=ts.flatMap(t=>t.cliConfigs)
 const sum=f=>ts.reduce((n,t)=>n+f(t),0)
 const count=lang=>sum(t=>+!!env.LEARNING_I18N[lang].vendors[v.id]?.topics[t.id]?.title)
 return {topics:ts.length,questions:sum(t=>t.interviewQA.length),faults:sum(t=>t.troubleshooting.length),
  blocks:blocks.length,exercises:sum(t=>+!!t.labExercise),designs:sum(t=>+!!t.designBrief),
  pl:count('pl'),uk:count('uk')}
}
const comparison=['# Release comparison · 16 December 2026','',
 'Measured against the Git tree at 6fac746 before the Fortinet phase. The subsequent multi-vendor phase began at 412 topics, 924 embedded questions, 456 incidents and 868 mixed blocks. Counts exclude standalone interview decks and additional assignments.','',
 '|Domain|Topics|Embedded questions|Incidents|Mixed blocks|Exercises|Design briefs|PL|UK|',
 '|---|---:|---:|---:|---:|---:|---:|---:|---:|']
const totals=Array.from({length:8},()=>[0,0])
for(const v of LEARNING_HUB.vendors){
 const old=prior.LEARNING_HUB.vendors.find(row=>v.id===row.id)
 const stats=vendorStats(global,v)
 const baseline=vendorStats(prior,old)
 const pairs=Object.keys(stats).map((key,i)=>{
   totals[i][0]+=baseline[key]
   totals[i][1]+=stats[key]
   return baseline[key]+' → '+stats[key]
 })
 comparison.push('|'+[v.name,...pairs].join('|')+'|')
 if(old){
  const map=new Map(v.categories.flatMap(c=>c.subcategories.flatMap(s=>s.topics.map(t=>[t.id,t]))))
  for(const t of old.categories.flatMap(c=>c.subcategories.flatMap(s=>s.topics))){
    const now=map.get(t.id)
    assert(now.cliConfigs.length>=t.cliConfigs.length,t.id)
    assert.deepEqual(now.interviewQA.slice(0,t.interviewQA.length).map(q=>q.q),Array.from(t.interviewQA,q=>q.q),t.id)
  }
 }
}
comparison.push('|Total|'+totals.map(p=>p.join(' → ')).join('|')+'|','',
 'Exercises count topic records including design worksheets and simulations. Mixed blocks include CLI, GUI steps, scripts and synthetic data. PL and UK count topic overlays. CLI bodies come from English. The historical inventory and source coverage are in [INVENTORY.md](INVENTORY.md). See [FORTINET_BACKLOG.md](FORTINET_BACKLOG.md) for Fortinet lab modes, timing and execution evidence.')
const links=new Set(fs.readFileSync('fortinet-links.txt','utf8').trim().split(/\r?\n/).filter(l=>l.startsWith('200 ')).map(l=>l.split(' ')[1]))
function analyze(env){
 const v=env.LEARNING_HUB.vendors.find(v=>v.id==='fortinet')
 const subs=v.categories.flatMap(c=>c.subcategories)
 const ts=Array.from(subs.flatMap(s=>s.topics))
 const n=f=>ts.reduce((sum,t)=>sum+f(t),0)
 const urls=new Set(ts.flatMap(t=>t.references.map(r=>r.url)))
 const blocks=ts.flatMap(t=>t.cliConfigs)
 return {ts,stats:{categories:v.categories.length,subcategories:subs.length,topics:ts.length,questions:n(t=>t.interviewQA.length),
  incidents:n(t=>t.troubleshooting.length),blocks:blocks.length,withConfigStanza:blocks.filter(b=>/^config /m.test(b.code)).length,
  exercises:n(t=>+!!t.labExercise),applianceExtensions:Object.keys(env.FT_BUILDS||{}).length,designs:n(t=>+!!t.designBrief),panels:env.INTERVIEW_PANELS.filter(p=>p.topics.every(id=>ts.some(t=>t.id===id))).length,
  minutes:n(t=>parseFloat(t.studyTime)*(/hour/.test(t.studyTime)?60:1)),cardHours:v.estimatedHours,
  urls:urls.size,http200:[...urls].filter(u=>links.has(u)).length,
  pl:n(t=>+!!env.LEARNING_I18N.pl.vendors.fortinet.topics[t.id]),uk:n(t=>+!!env.LEARNING_I18N.uk.vendors.fortinet.topics[t.id])}}
}
const before=analyze(prior),{ts,stats}=analyze(global)
console.table({before:before.stats,after:stats})
const find=id=>ts.find(t=>t.id===id)
for(const old of before.ts){
 const t=find(old.id)
 assert.deepEqual(t.interviewQA.map(q=>q.q),Array.from(old.interviewQA,q=>q.q))
}
assert.deepEqual(FT_PATHS.map(p=>p.length),[7,30,60])
for(const path of FT_PATHS)for(const d of path)for(const id of d.split(' '))assert(find(id),id)
assert.equal(new Set(FT_PATHS[2].join(' ').split(' ')).size,ts.length)
assert.equal(FT_INTERVIEWS.length,20)
assert.deepEqual(FT_INTERVIEWS.flatMap(r=>r[1].split(' ')).sort(),ts.map(t=>t.id).sort())
assert(stats.applianceExtensions>=50)
for(const [id,parts] of Object.entries(FT_BUILDS)){
 assert(find(id)&&parts.length===4&&parts.every(item=>typeof item==='string'&&item.trim()),id)
}
for(const table of [FT_COMMANDS,FT_MIGRATIONS])for(const row of table){
 assert.equal(row.length,6)
 assert(row.every(s=>typeof s==='string'&&s.trim()))
 assert(links.has(row.at(-1)),row.at(-1))
}
assert.equal(stats.urls,stats.http200)
assert(stats.topics>=80&&stats.questions>=250&&stats.incidents>=100&&stats.designs>=15&&stats.panels>=5)
const delta=find('ft-delta').cliConfigs[0].code
const python=process.env.PYTHON||'python3'
function run(code,status){
 const r=spawnSync(python,['-I','-c',code],{encoding:'utf8',timeout:5000})
 assert.equal(r.status,status,r.error?.message||r.stderr)
 return r.stdout
}
assert.equal(run(find('fg-api-vdom').cliConfigs[0].code,0).trim(),'HOLD')
const fixtures={'task_gate.py':'RECONCILE\nVERIFY\nSCOPE','log_pages.py':'COMPLETE\nINCOMPLETE\nDUPLICATE','restore_gate.py':'RESTORE TEST\nHOLD\nHOLD','overlay_manifest.py':WORKSHOP_OUTPUTS['overlay_manifest.py']}
for(const [file,out] of Object.entries(fixtures)){
 const cfg=ts.flatMap(t=>t.cliConfigs).find(b=>b.file===file)
 assert.equal(run(cfg.code,0).trim().replaceAll('\r',''),out)
}
assert.equal(JSON.parse(run(delta,1)).order,true)
run(delta.split('if __name__')[0]+`
a = [{"policyid":1}]
assert not any(compare(a,a).values())
assert compare(a,[{"policyid":1,"action":"deny"}])["changed"] == [1]
assert compare(a,[{"policyid":2}])["removed"] == [1]
for rows in ([],a+a,[{"policyid":True}]):
    try:
        index(rows)
    except ValueError:
        continue
    raise AssertionError("accepted invalid inventory")
`,0)
console.log('PASS baseline routes, original prompts, study days, source ledger and offline Python fixtures')
if(process.argv.includes('--report')){
 fs.writeFileSync('RELEASE_COMPARISON.md',comparison.join('\n')+'\n')
 const report=['# Fortinet backlog · 16 December 2026','','Generated with `node fortinet-test.cjs --report`. The comparison point is 6fac746. HTTP success refers to the current access check for each URL, including older links. It does not validate every claim or command.','','|Measure|Checkpoint|Current|','|---|---:|---:|',...Object.keys(stats).map(k=>'|'+[k,before.stats[k],stats[k]].join('|')+'|'),
 '','Blocks include GUI workflows, synthetic inputs and verification plans. withConfigStanza counts blocks with a line starting with config. The hours card rounds the core study times. Exercises include simulations and architecture work. Optional appliance extensions add 60–120 minutes each. Six Python fixtures have automated run evidence. No appliances were used.','','## Remaining acceptance work','',
 '- Verify all fragments against the exact CLI, hardware and entitlement combinations on disposable licensed systems. Check output and cleanup for all 28 diagnostic procedures. Run the three designs against distinct failure domains.',
 '- Verify the independent hands-on builds on isolated equipment. Keep practical GUI procedures separate from executable CLI counts.',
 '- Extend incident-specific negative tests, output transcripts and prevention notes. Complete the expanded interview rubric for each prompt and editorial review of overlapping concepts.',
 '- Finish PL and UK technical overlays. Keep English CLI and code identical. Test Ansible and Terraform with reviewed dependencies.',
 '- Review the model-specific recommended patch, PSIRT, support lifecycle, versions and certification details again before deployment or booking.',
 '','## Additional verification · researched concepts, live work pending','',
 ...['FortiManager and FortiAnalyzer API integration against licensed test instances','Encrypted backup scheduling and live recovery automation','Switch-interface conversion with loopback management','Zone migration and IPv6 neighbor evidence','VIP groups and double NAT across SD-WAN','AS-path, community and redistribution loop policy','Virtual cluster failure domains','FortiGuard contract validation','OT protocol trace interpretation on sanitized captures','SASE entitlement and CASB policy verification'].map(s=>'- [ ] '+s+' · no execution evidence yet'),
 '','## Implemented register','',
 'Each row has passed static validation. Browser checks run separately. Source titles and HTTP results are in fortinet-links.txt. Appliance commands require independent review.','',
 '|Topic ID|Lesson|Source access|Run evidence|Remaining work|','|---|---|---|---|---|']
 for(const t of ts){
  const executed=t.cliConfigs.some(b=>b.file?.endsWith('.py'))
  const translated=LEARNING_I18N.pl.vendors.fortinet.topics[t.id]&&LEARNING_I18N.uk.vendors.fortinet.topics[t.id]
  report.push('|'+[t.id,t.title.replaceAll('|','/'),t.references.length+' HTTP 200',executed?'Offline Python passed':'No execution claim',(translated?'':'PL / UK · ')+(executed?'live scope review':'validate lab and release')].join('|')+'|')
 }
 fs.writeFileSync('FORTINET_BACKLOG.md',report.join('\n')+'\n')
}
