// Run from the project root with Chromium installed. Uses an isolated profile.
const fs=require('node:fs'),path=require('node:path'),os=require('node:os')
const {pathToFileURL}=require('node:url')
const http=require('node:http'),{execFile}=require('node:child_process')
const assert=require('node:assert/strict')
const chrome=process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe'
const files=['index.html','styles.css',...Array.from(fs.readFileSync('index.html','utf8').matchAll(/script defer src="([^"]+)"/g),m=>m[1])]
const root=fs.mkdtempSync(path.join(os.tmpdir(),'hub-check-'))
for(const f of files){
 const dest=path.join(root,f)
 fs.mkdirSync(path.dirname(dest),{recursive:true})
 fs.copyFileSync(f,dest)
}
function test(){
 const $=s=>document.querySelector(s)
 const click=s=>$(s).click()
 const check=x=>{if(!x)throw Error('check failed '+location.hash)}
 const route=s=>{location.hash=s;window.dispatchEvent(new Event('hashchange'))}
 window.onload=async()=>{
 try{
 check($('#main-content').children.length)
 document.dispatchEvent(new KeyboardEvent('keydown',{key:'/'}))
 check(document.activeElement===$('#global-search'))
 document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape'}))
 check(document.activeElement!==$('#global-search'))
 $('#global-search').value='OSPF'
 $('#global-search').dispatchEvent(new Event('input'))
 check($('.search-result-card'))
 click('#clear-search-btn')
 function search(q){
   $('#global-search').value=q
   $('#global-search').dispatchEvent(new Event('input'))
 }
 search('a')
 click('#more-results')
 check(document.querySelectorAll('.search-results-list a').length>80)
 search('Автоматизація мереж')
 check($('.search-result-card[href^="#/vendor/automation/"]'))
 search('Sieci chmurowe')
 check($('.search-result-card[href^="#/vendor/cloud/"]'))
 search(ROLE_DECK[87][1])
 check($('a[href="#/academy/role/87"]'))
 click('#clear-search-btn')
 route('/academy/role/87')
 check($('#card h2').textContent===ROLE_DECK[87][1])
 route('/academy/weeks/9')
 check($('#work details[open] summary').textContent.includes(WEEKS[9].title))
 route('/academy/panels/fiber')
 check($('#panel').value==='fiber')
 route('/academy/career')
 check($('#engineering-role-tracks')&&document.querySelectorAll('#engineering-role-tracks > details').length===9)
 check($('#english-leadership-phrasebook')&&document.querySelectorAll('#english-leadership-phrasebook > details').length===6)
 check($('#competency-readiness-matrix')&&document.querySelectorAll('#competency-readiness-matrix tbody tr').length===14&&document.querySelectorAll('#competency-readiness-matrix input[type="checkbox"]').length===70)
 click('#competency-readiness-matrix input[type="checkbox"]')
 check(JSON.parse(localStorage.sne_academy_v1).competency_matrix?.['Enterprise Networking']?.Theoretical===true)
 click('#competency-readiness-matrix input[type="checkbox"]')
 route('/academy/tshoot')
 check(document.querySelectorAll('#tshoot-scenario-select option').length===95)
 click('[data-action="start-stage2"]')
 click('[data-probe-id="pan-probe-policy-nat"]')
 click('[data-action="start-stage3"]')
 click('[data-hyp-id="pan-hyp-1"]')
 click('[data-rem-id="pan-act-safe"]')
 check($('#work').textContent.includes('Scenario complete'))
 click('.lang-btn[data-lang="uk"]')
 check($('#work h2').textContent.includes('Етап 1'))
 click('.lang-btn[data-lang="pl"]')
 check($('#work h2').textContent.includes('Etap 1'))
 click('.lang-btn[data-lang="en"]')
 route('/academy/pan')
 check(document.querySelectorAll('#pan-advanced-missions details').length===15)
 route('/academy/projects')
 check(document.querySelectorAll('#academy-arch-assignments > article > details').length===14)
 check(document.querySelectorAll('#academy-migration-projects > article > details').length===9)
 check(document.querySelectorAll('#academy-config-reviews > article > details').length===6)
 check($('#academy-python-projects a[href="labs/config-drift-gitops/drift_checker.py"][download]'))
 check($('#academy-python-projects a[href="labs/evpn-vxlan-consistency/check_evpn_vxlan.py"][download]'))
 check($('#academy-python-projects a[href="labs/f5-as3-policy-auditor/audit_as3.py"][download]'))
 check($('#academy-python-projects a[href="labs/pki-chain-crl-ocsp-auditor/audit_pki_chain.py"][download]'))
 check($('#academy-python-projects a[href="labs/cisco-svl-redundancy-validator/validate_svl.py"][download]'))
 check($('#academy-python-projects a[href="labs/cisco-poe-budget-planner/plan_poe_budget.py"][download]'))
 check($('#academy-python-projects a[href="labs/rt-bgp-bestpath-auditor/audit_bgp_bestpath.py"][download]'))
 check($('#academy-python-projects a[href="labs/rt-bfd-fhrp-convergence/audit_bfd_fhrp.py"][download]'))
 check(document.querySelectorAll('#academy-python-projects a[download]').length===108)
 route('/vendor/services/adc-load-balancing-f5/f5-enterprise-engineering/svc-f5-tmm-cmp-architecture')
 check($('#main-content').textContent.includes('TMM'))
 route('/vendor/services/enterprise-pki-certificates/pki-ca-enrollment-revocation/svc-pki-two-tier-offline-root-subca')
 check($('#main-content').textContent.includes('Offline Root CA'))
 route('/academy/projects')
 click('.lang-btn[data-lang="pl"]')
 check($('#academy-arch-assignments h2').textContent.includes('(14)')&&!$('#academy-arch-assignments').textContent.includes('undefined'))
 click('.lang-btn[data-lang="uk"]')
 check($('#academy-migration-projects h2').textContent.includes('(9)')&&!$('#academy-migration-projects').textContent.includes('undefined'))
 click('.lang-btn[data-lang="en"]')
 route('/vendor/core-engineering/routing-ospf-bgp-evpn/bgp-deep-dive/bgp-communities-rpki-graceful-restart')
 check($('#sec-cli a[href="labs/bgp-leak/bgp-leak.clab.yml"][download]'))
 route('/vendor/automation')
 route('/vendor/core-engineering/network-automation-iac/python-netbox-cicd/python-nornir-netbox-cicd')
 check($('#sec-cli a[href="labs/inventory-compliance/audit_inventory.py"][download]'))
 route('/vendor/automation/observability-gitops-lifecycle/gitops-telemetry-secrets-swim/auto-gitops-gitlab-github-cicd')
 check($('#sec-cli a[href="labs/config-drift-gitops/drift_checker.py"][download]'))
 route('/vendor/automation/python-iac-testing-pipelines/state-sot-digital-twin/auto-netbox-graphql-webhooks')
 check($('#sec-cli a[href="labs/netbox-reconciliation/reconcile_netbox.py"][download]'))
 route('/vendor/arista/arista-evpn-vxlan-ebgp/arista-evpn-overlay-border-dci/arista-evpn-vxlan-deep-tshoot')
 check($('#sec-cli a[href="labs/evpn-vxlan-consistency/check_evpn_vxlan.py"][download]'))
 route('/vendor/cloud-native/cilium-calico-cni-deep-dive/calico-scale-e2e-packet-traces/cn-end-to-end-enterprise-k8s-packet-flow')
 check($('#sec-cli a[href="labs/k8s-connectivity-evidence/analyze_k8s_evidence.py"][download]'))
 route('/vendor/palo-alto/practice-pan-shared-identity/incident-labs/pan-cert-lifecycle')
 check($('#sec-cli a[href="labs/cert-expiry-audit/audit_certs.py"][download]'))
 route('/vendor/cisco/cisco-hw-forwarding/cat9k-hardware-models/c9k-hw-c9500-vs-9500x')
 check($('#main-content').textContent.includes('Silicon One Q200'))
 click('.lang-btn[data-lang="uk"]')
 check(!$('#main-content').textContent.includes('undefined'))
 click('.lang-btn[data-lang="pl"]')
 check(!/[\u0400-\u04FF]/.test($('#main-content').textContent))
 click('.lang-btn[data-lang="en"]')
 route('/vendor/cisco/campus-switching/stackwise-svl-upgrades/c9k-ha-svl-c9500-48y4c-blueprint')
 check($('#sec-cli a[href="labs/cisco-svl-redundancy-validator/validate_svl.py"][download]'))
 route('/academy/cisco')
 check($('#c5a-opt-out').textContent.includes('OVERLOAD'))
 $('#c5a-poe-volt').value='115'
 $('#c5a-poe-p1').value='1900'
 click('#c5a-poe-run')
 check($('#c5a-poe-out').textContent.includes('1500'))
 click('#c5a-stp-grade')
 check($('#c5a-stp-res').textContent.includes('PASS'))
 route('/academy/panels/cisco-c9500-capstone-defense')
 click('#begin')
 check($('#round').textContent.trim().length>20)
 route('/vendor/cisco/routing-sdwan/bgp-enterprise-wan/rt-bgp-13-step-bestpath')
 check($('#main-content').textContent.includes('AS_PATH')&&$('#sec-cli a[href="labs/rt-bgp-bestpath-auditor/audit_bgp_bestpath.py"][download]'))
 click('.lang-btn[data-lang="uk"]')
 check(!$('#main-content').textContent.includes('undefined'))
 click('.lang-btn[data-lang="pl"]')
 check(!/[\u0400-\u04FF]/.test($('#main-content').textContent))
 click('.lang-btn[data-lang="en"]')
 route('/academy/routing')
 check($('#rt-bgp-sim')&&$('#rt-ospf-sim')&&$('#rt-lpm-trainer')&&$('#rt-redist-sim'))
 click('#rt-bgp-run')
 check($('#rt-bgp-out').textContent.trim().length>15)
 click('#rt-ospf-run')
 check($('#rt-ospf-out').textContent.trim().length>15)
 click('#rt-lpm-run')
 check($('#rt-lpm-out').textContent.trim().length>15)
 click('#rt-sub-run')
 check($('#rt-sub-out').textContent.trim().length>15)
 click('#rt-ocost-run')
 check($('#rt-ocost-out').textContent.trim().length>15)
 click('#rt-bfd-run')
 check($('#rt-bfd-out').textContent.trim().length>15)
 click('#rt-qos-run')
 check($('#rt-qos-out').textContent.trim().length>15)
 click('#rt-red-run')
 check($('#rt-red-out').textContent.trim().length>15)
 click('.lang-btn[data-lang="pl"]')
 check(!/[\u0400-\u04FF]/.test($('#work').textContent))
 click('.lang-btn[data-lang="en"]')
 route('/academy/panels/cisco-rt-bgp-bestpath-wan-panel')
 click('#begin')
 check($('#round').textContent.trim().length>20)
 route('/vendor/palo-alto/panos-security-architecture/pan-packet-flow-identity/pan-sp3-session-lifecycle')
 check($('#main-content').textContent.includes('Slowpath'))
 route('/vendor/cloud/cloud-architecture-connectivity/aws-vpc-transit-core/cloud-aws-tgw-rt-propagation')
 check($('#main-content').textContent.includes('Transit Gateway'))
 route('/vendor/services/adc-load-balancing-f5/f5-bigip-ltm-dns/svc-f5-ltm-fullproxy-snat')
 check($('#main-content').textContent.includes('BIG-IP'))
 route('/vendor/cloud-native/k8s-cilium-networking/cni-ebpf-calico/k8s-cilium-ebpf-bgp-hubble')
 check($('#main-content').textContent.includes('Cilium'))
  route('/vendor/cisco/datacenter-nxos/nxos-vpc-mastery/vpc-consistency-checks')
 check($('#sec-phase-incidents')&&!$('#sec-phase-incidents details').open)
 click('#sec-phase-incidents details summary')
 check($('#sec-phase-incidents details').open)
 click('.lang-btn[data-lang="uk"]')
 check($('#sec-phase-incidents details summary')&&!$('#sec-phase-incidents').textContent.includes('undefined'))
 click('.lang-btn[data-lang="en"]')
 for(const [id,,,,,,choices,key] of FIELD_REVIEWS){
   route('/academy/evidence/'+id)
   check($('#investigation').value===id)
   click('[data-decision="'+key+'"]')
   check($('#reason').textContent.startsWith('1/1')&&$('#handoff').open)
   check($('#handoff > a:last-child').hash==='#/academy/panels/field-'+id)
   check(document.querySelectorAll('#handoff a').length===5)
 }
 const fieldNote=$('#handoff textarea')
 fieldNote.value='timeline <script>test<\/script>'
 fieldNote.dispatchEvent(new Event('input',{bubbles:true}))
 const hash=location.hash
 click('#skip-link')
 check(document.activeElement===$('#main-content')&&location.hash===hash)
 route('/academy/library/cli')
 check($('#lib-kind').value==='cli')
 click('#lib-more')
 check(document.querySelectorAll('#lib-list details').length===48)
 $('#lib-vendor').value='cloud'
 $('#lib-text').value='ErrorPortAllocation'
 $('#lib-text').dispatchEvent(new Event('input',{bubbles:true}))
 check($('#lib-list a').hash.endsWith('/aws-nat-ports'))
 check($('#lib-filters').scrollWidth<=$('#lib-filters').clientWidth+2)
 route('/academy/library/design')
 check($('#lib-list details'))
 route('/academy/library/glossary')
 check($('#lib-kind').value==='glossary'&&document.querySelectorAll('#lib-list details').length>=24)
 route('/vendor/cisco/datacenter-nxos/nxos-vpc-mastery/vpc-consistency-checks')
 check($('#sec-related a.doc-link-chip'))
 route('/academy/fortinet')
 check(document.querySelectorAll('#work tbody tr').length===37)
 check(document.querySelectorAll('#ft-domain option').length===20)
 for(let i=0;i<20;i++){
   $('#ft-domain').selectedIndex=i
   $('#ft-domain').dispatchEvent(new Event('change'))
   check($('#ft-bank details'))
 }
 $('#ft-lab').value='ftw-ike'
 $('#ft-lab').dispatchEvent(new Event('change'))
 check($('#ft-appliance')&&$('#ft-appliance').querySelectorAll('h3').length===4)
 $('#ft-lab').value='ft-project-plant'
 $('#ft-lab').dispatchEvent(new Event('change'))
 const plan=$('#ft-bench a[download]')
 check(plan.download==='ft-project-plant-change-plan.md'&&decodeURIComponent(plan.href).includes('last rollback decision'))
 $('#ft-bench textarea').value='simulated test'
 $('#ft-bench textarea').dispatchEvent(new Event('input',{bubbles:true}))
 check(JSON.parse(localStorage.sne_academy_v1)['topic:fortinet::ft-project-plant']==='simulated test')
 for(const [index,n] of [7,30,60].entries()){
   $('#ft-plan').selectedIndex=index
   $('#ft-plan').dispatchEvent(new Event('change'))
   check(document.querySelectorAll('#ft-days details').length===n)
 }
 check(document.querySelectorAll('#ft-results details').length>=100)
 $('#ft-query').value='conserve'
 $('#ft-query').dispatchEvent(new Event('input'))
 check($('#ft-results details'))
 route('/academy/panels/forti-security')
 check($('#panel').value==='forti-security')
 search('Conserve mode and recovery hysteresis')
 check($('.search-result-card[href$="/ft-memory"]'))
 click('#clear-search-btn')
 click('.lang-btn[data-lang="pl"]')
 route('/vendor/fortinet/practice-ft-size/incident-labs/ft-memory')
 if(matchMedia('(max-width:980px)').matches){
   check($('#topic-sidebar').classList.contains('collapsed'))
   click('#sidebar-toggle-btn')
   check(document.activeElement===$('#close-compact-menu'))
   document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape'}))
   check($('#topic-sidebar').classList.contains('collapsed')&&document.activeElement===$('#sidebar-toggle-btn'))
 }
 check($('#main-content').textContent.includes('histereza'))
 const originalCommands=[...document.querySelectorAll('.cli-pre code')].map(e=>e.textContent)
 check(originalCommands[1].includes('diagnose hardware sysinfo conserve'))
 click('.lang-btn[data-lang="uk"]')
 check($('#main-content').textContent.includes('гістерезис'))
 check(originalCommands.every((s,i)=>s===document.querySelectorAll('.cli-pre code')[i].textContent))
 click('.lang-btn[data-lang="pl"]')
 route('/drill')
 click('#drill-english')
 check($('#drill-english').checked)
 click('#drill-reveal-btn')
 check($('#drill-case').textContent.includes('Production follow-up'))
 click('#drill-case summary')
 check($('#drill-case').open)
 click('#drill-english')
 click('.lang-btn[data-lang="uk"]')
 check(document.documentElement.lang==='uk')
 click('.lang-btn[data-lang="en"]')
 let counter=0
 for(const v of LEARNING_HUB.vendors)for(const c of v.categories)for(const s of c.subcategories)for(const t of s.topics){
   if(counter++%10!==Number(location.search.slice(1)))continue
   route('/vendor/'+[v.id,c.id,s.id,t.id].join('/'))
   check($('#topic-notes')&&$('#topic-bookmark-btn').dataset.topicKey===v.id+'::'+t.id)
   const exercise=ENCOR_CHECKS.find(r=>r[0]===t.id)
   if(exercise){
     for(const [i,lang] of [[1,'pl'],[2,'uk'],[0,'en']]){
       click('.lang-btn[data-lang="'+lang+'"]')
       check($('#encor-trace pre').textContent===exercise[2])
       check($('#encor-trace summary').textContent===exercise[3][i])
       click('#encor-trace summary')
       check($('#encor-trace details').open&&$('#encor-trace p').textContent===exercise[4][i])
       check($('#encor-trace a').hash.startsWith('#/vendor/'))
     }
   }
   for(const cfg of t.cliConfigs.filter(c=>c.file)){
     const file=$('a[download="'+cfg.file+'"]')
     check(file&&decodeURIComponent(file.href.split(',').slice(1).join(','))===cfg.code)
   }
 }
 click('#topic-bookmark-btn')
 click('#topic-complete-btn')
 check(JSON.parse(localStorage.sne_hub_completed).length===1&&JSON.parse(localStorage.sne_hub_bookmarks).length===1)
 route('/home')
 check(JSON.parse(localStorage.sne_recent_routes).length===6)
 route('/roadmap');check($('.roadmap-checkbox'))
 route('/drill');check($('#main-content').textContent.length>100)
 click('#drill-english');check($('#drill-english').checked)
 route('/academy/cases')
 click('#design')
 check(document.querySelectorAll('#results article').length===LEARNING_HUB.vendors.flatMap(v=>v.categories.flatMap(c=>c.subcategories.flatMap(s=>s.topics))).filter(t=>t.designBrief&&t.expected).length)
 click('#results a')
 route('/academy/career')
 check(document.querySelectorAll('#engineering-role-tracks > details').length===9)
 click('.lang-btn[data-lang="uk"]')
 check($('#engineering-role-tracks > details summary')&&!$('#engineering-role-tracks').textContent.includes('undefined'))
 click('.lang-btn[data-lang="en"]')
 route('/academy')
 click('#mock')
 for(let i=0;i<5;i++){click('#reveal');click('[data-score="2"]')}
 check($('#history').textContent.includes('10/15'))
 route('/academy/panels')
 click('#begin')
 for(let i=0;i<5;i++){click('#compare');click('[data-mark="3"]')}
 check($('#history').textContent.includes('15/15')&&document.querySelectorAll('#round a').length===4)
 route('/academy/quiz')
 click('#complete')
 for(let i=0;i<DIAGNOSTICS.length;i++){
   const row=DIAGNOSTICS.find(r=>r[1]===$('#question h2').textContent)
   const buttons=[...document.querySelectorAll('[data-option]')]
   buttons.find(b=>(b.textContent===row[2])===(i>0)).click()
   check($('#feedback').textContent.includes(row[5]))
   click('#next-choice')
 }
 check($('#question a')&&$('#history').textContent.includes((DIAGNOSTICS.length-1)+'/'+DIAGNOSTICS.length))
 route('/academy/weeks');check(document.querySelectorAll('[data-done]').length===12)
 click('[data-done]')
 route('/academy/pan');check(document.querySelectorAll('[data-done]').length===30)
 const n=$('[data-note]')
 n.value='</textarea><i id="bad">test</i>'
 n.dispatchEvent(new Event('input',{bubbles:true}))
 route('/academy/weeks');check($('[data-done]').checked)
 route('/academy/pan');check(!$('#bad')&&$('[data-note]').value===n.value)
 route('/academy/career');check($('#export'))
 let payload
 window.Blob=class {constructor(parts){payload=parts[0]}}
 URL.createObjectURL=()=> 'blob:test'
 HTMLAnchorElement.prototype.click=()=>{}
 click('#export')
 const backup=JSON.parse(payload)
 check(backup.completed.length===1&&backup.bookmarks.length===1&&backup.records.history.length===3+FIELD_REVIEWS.length)
 const isolated=document.createElement('main')
 const storage={completed:'test_c',bookmarks:'test_b',drill:'test_d'}
 const state={route:{track:'career'},lang:'en',topicByKey:new Set([...backup.completed,'fortinet::ft-project-plant']),completed:new Set(),bookmarks:new Set(),drillStatus:{}}
 let reloaded=false
 localStorage.removeItem('sne_academy_v1')
 renderAcademy(isolated,state,String,storage,()=>{reloaded=true})
 const restore=isolated.querySelector('#restore')
 await restore.onchange({target:{files:[{size:2,text:async()=>'{}'}]}})
 check(isolated.querySelector('#notice').textContent.includes('failed'))
 const input={target:{files:[{size:payload.length,text:async()=>payload}]}}
 const set=Storage.prototype.setItem
 Storage.prototype.setItem=function(k,v){
   if(k==='test_d')throw Error('simulated quota')
   set.call(this,k,v)
 }
 await restore.onchange(input)
 Storage.prototype.setItem=set
 check(!reloaded&&localStorage.getItem('test_c')===null&&localStorage.getItem('sne_academy_v1')===null)
 await restore.onchange(input)
 check(reloaded&&JSON.parse(localStorage.test_c)[0]===backup.completed[0])
 check(JSON.parse(localStorage.test_b)[0]===backup.bookmarks[0])
 check(JSON.parse(localStorage.sne_academy_v1).history[0]===backup.records.history[0])
 check(JSON.parse(localStorage.sne_academy_v1)['topic:fortinet::ft-project-plant']==='simulated test')
 check(JSON.parse(localStorage.sne_academy_v1)['field:optics']===fieldNote.value)
 if(window.hubErrors.length)throw Error(window.hubErrors.join(' / '))
 document.body.dataset.result='passed'
 }catch(e){document.body.dataset.result=e.stack}
 }
}
const index=path.join(root,'index.html')
fs.writeFileSync(index,fs.readFileSync(index,'utf8').replace('<head>',`<head><script>
window.hubErrors=[]
addEventListener('error',e=>hubErrors.push(e.message))
addEventListener('unhandledrejection',e=>hubErrors.push(String(e.reason)))
const logError=console.error
console.error=(...args)=>{hubErrors.push(args.join(' '));logError(...args)}
</script>`))
fs.appendFileSync(index,'<script>('+test.toString()+')()</script>')
const server=http.createServer((req,res)=>{
 const f=req.url.slice(1).split('?')[0]
 if(!files.includes(f))return res.writeHead(404).end()
 res.setHeader('Content-Type',f.endsWith('.js')?'text/javascript':f.endsWith('.css')?'text/css':'text/html')
 res.end(fs.readFileSync(path.join(root,f)))
})
server.listen(0,'127.0.0.1',async()=>{
 try{
 for(const [w,url] of [[390,pathToFileURL(index).href],[1440,'http://127.0.0.1:'+server.address().port+'/index.html']]){
 for(const batch of [0,1,2,3,4,5,6,7,8,9]){
 const {stdout}=await require('node:util').promisify(execFile)(chrome,['--headless','--disable-gpu','--no-first-run','--user-data-dir='+path.join(root,'profile'+w+'-'+batch),'--window-size='+w+',900','--dump-dom',url+'?'+batch],{windowsHide:true,timeout:20000,maxBuffer:5000000})
 const result=stdout.match(/<body[^>]*data-result="([^"]*)"/)?.[1]
 console.log(w,result||stdout.slice(-600))
 assert.equal(result,'passed')
 }
 }
 }finally{server.close()}
})
