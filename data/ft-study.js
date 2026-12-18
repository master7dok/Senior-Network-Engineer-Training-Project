(()=>{
 const v=LEARNING_HUB.vendors.find(v=>v.id==='fortinet')
 const topics=v.categories.flatMap(c=>c.subcategories.flatMap(s=>s.topics))
 const added=topics.filter(t=>/^ft[wc]?-/.test(t.id))
 const builds=window.FT_BUILDS={...window.FT_CAMPUS_BUILD,...window.FT_ROUTING_BUILD,...window.FT_WAN_BUILD}
 for(const t of added){
   const project=t.id.startsWith('ft-project-')
   t.studyTime=(project?120:t.designBrief?45:t.id==='ft-delta'?40:30)+' min'
   t.reviewDate='2026-12-16'
   t.keyConcepts[0].term='Scope · '+t.reviewDate
   const cfg=t.cliConfigs[0]
   const mode=project?'Architecture worksheet':cfg.file?cfg.title:/^config /m.test(cfg.code)?'Appliance fragment · isolated lab':'Simulated exercise · review offline'
   t.tags.push(mode)
   t.labExercise.objectives.unshift(mode+' · '+t.studyTime+' · '+t.architectureDetails[0])
   if(!cfg.file)cfg.title=mode
   t.cliConfigs[1].title='Verification plan · simulated evidence'
   if(builds[t.id]){
     const [requirements,configuration,acceptance,cleanup]=builds[t.id]
     t.tags.push('Appliance lab')
     t.cliConfigs.push({title:'Independent appliance build · lab only',platform:cfg.platform,code:requirements+'\n\n'+configuration},
       {title:'Acceptance and recovery · unexecuted',platform:cfg.platform,code:acceptance+'\n\n'+cleanup})
     t.keyConcepts.push({term:'Optional hands-on extension · allow another 60–120 min',
       detail:'Use the separate build addressing and prerequisites. Keep all networks isolated. Save a restorable configuration and an independent management path. Without equipment, use the primary exercise and record physical testing as pending.'})
   }
   t.interviewQA.forEach((q,i)=>{
     if(i===0&&!project)q.difficulty='Mid'
     if((project||t.designBrief)&&i===t.interviewQA.length-1)q.difficulty='Architect'
   })
 }
 const byId=id=>topics.find(t=>t.id===id)
 const ref=(id,label,url)=>byId(id).references.push({label,url})
 ref('ft-upgrade','Supported models · example release','https://docs.fortinet.com/document/fortigate/7.6.4/fortios-release-notes/760203/introduction-and-supported-models')
 ref('ft-upgrade','PSIRT · check before each wave','https://fortiguard.fortinet.com/psirt')
 ref('ft-upgrade','FortiManager compatibility library','https://docs.fortinet.com/product/fortimanager/7.6')
 ref('ft-upgrade','Analyzer feature support','https://docs.fortinet.com/document/fortianalyzer/7.6.4/release-notes/385600')
 ref('ft-ips','Subscription status','https://docs.fortinet.com/document/fortimanager/7.6.4/administration-guide/685996/view-licensing-status')
 ref('ftw-ike','IKEv2 · RFC 7296','https://www.rfc-editor.org/rfc/rfc7296')
 ref('ipsec-remote-access-fortios76','FortiOS 7.6.3 · IKE TCP port','https://docs.fortinet.com/document/fortigate/7.6.3/administration-guide/567401/dialup-ipsec-vpn-using-custom-tcp-port')
 ref('fortios-policy-inspection-ztna','Low-memory exceptions','https://docs.fortinet.com/document/fortigate/7.4.0/new-features/519079/proxy-related-features-no-longer-supported-on-fortigate-2-gb-ram-models-7-4-4')
 v.estimatedHours=Math.round(topics.reduce((n,t)=>n+parseFloat(t.studyTime)*(/hour/.test(t.studyTime)?60:1),0)/60)
 const panels=[
 ['gate','Senior FortiGate Engineer','After a VLAN migration, DHCP works but partner access fails. Explain your first five minutes and your stop condition.','Anchor the test to a client, timestamp and destination. Compare current VLAN, DNS, fresh session, policy order, translated address and reply. Roll back the changed boundary if required denies or critical applications fail.','ft-relay ft-r-order ft-r-pool ft-r-session'],
 ['security','Senior Network Security Engineer','A managed browser works but an ERP client fails after inspection rollout. The supplier wants a global exception. How do you respond?','Compare trust stores and key pinning on the pilot. Establish which protection would be lost and obtain application-owner approval for the smallest time-bound exception. Test another destination and retain negative evidence.','ft-tls ft-content ft-ips ft-spa'],
 ['wan','Fortinet SD-WAN Engineer','Two hundred branches report green probes and poor calls in one region. Design a reversible response.','Group by common provider and overlay. Compare call path and probe target, loss, jitter and selected rule for new calls. Shift a small cohort only after testing spare capacity and return paths. Stop if regional quality worsens.','ftw-brownout ftw-quality ftw-advpn ftw-wan-wave'],
 ['incident','Enterprise Firewall Troubleshooting Specialist','New transactions fail during backup. Existing transfers continue. Describe your evidence collection sequence.','Establish onset and blast radius. Correlate setup rate, process samples, conserve events and application logs. Reduce batch concurrency with its owner before disruptive diagnostics. Validate new transactions and inspection coverage together.','ft-cpu ft-memory ftw-sync ftc-intake'],
 ['architect','Network Security Architect','Connect two plants with overlapping networks and a shared historian. Explain how to survive loss of a regional gateway.','Allocate unique aliases and document both translation directions. Separate tenant routing and industrial DMZ controls. Keep local production independent of WAN loss. Validate a single surviving path and a prohibited office-to-cell request before extending the pilot.','ft-r-overlap ftc-vlink ftc-plant ft-size']
 ].map(([id,title,brief,answer,ids])=>({id:'forti-'+id,title,brief,answer,topics:ids.split(' ')}))
 INTERVIEW_PANELS.push(...panels)
 const boot=['ft-size ft-admin','ft-r-order ft-r-pool','ft-r-ecmp ft-r-bgp','ftw-ike ftw-selectors','ftw-election ftw-sync','ftw-zones ftw-brownout','ft-cpu ft-memory']
 const engineer=['ft-trial ft-admin','ft-relay ft-clock','ft-r-order ft-r-local','ft-r-identity ft-r-isdb','ft-r-session ft-r-ipv6','ft-r-pool ft-r-reflect','ft-r-overlap ft-r-exempt','ft-r-ecmp ft-r-pbr','ft-r-ospf ft-r-bgp','ft-r-vrf ft-r-pim','ftw-ike ftw-selectors','ftw-mtu ftw-remote','ftw-cloud ftw-advpn','ftw-zones ftw-quality','ftw-cost ftw-distribution','ftw-brownout ftw-wan-wave','ftw-election ftw-heartbeat','ftw-sync ftw-cluster-mode','ftw-fgsp ftw-ha-release','ft-tls ft-ips','ft-content ft-ratings','ftc-mgmt ftc-vlink','ftc-adom ftc-preview','ftc-intake ftc-soc','ftc-switch-owner ftc-ssid-path','ftc-ot-visibility ftc-plant','ft-spa ft-azure','ft-facts ft-delta','ft-memory ft-cpu','ft-size ft-upgrade']
 const advanced=['ftc-quota ftc-workflow','ftc-ztp fm-interface-map','fm-revision-drift fm-object-conflict','fm-workspace-lock fm-install-scope','fm-adom-restore ftc-storage','ft-fabric ft-hcl','fg-api-vdom ft-delta','ft-aws ft-azure','ftc-mclag ftc-desk','ftc-enterprise-roam ft-spa','forti-central-snat forti-vip-publish','forti-vdom-path fg-route-leak','fg-debug-fastpath fg-fgcp-udp','ft-project-hq','fg-sla-return fg-ipsec-rekey','ftw-cloud ftw-advpn','ftw-distribution ftw-cost','ftw-wan-wave ftc-ztp','ft-project-wan','ftc-ot-visibility ftc-plant-restore','ftc-plant ftc-vlink','ft-project-plant','fortios-spu-np7-offload forti-b3-np7-proxy-flow-2gb-limits','fortios-policy-inspection-ztna forti-b3-ztna-agentless-vs-ikev2','fortinet-sdwan-advpn2 forti-b3-sdwan-active-passive-sla forti-b3-sdwan-app-steering-dns-isdb forti-b3-advpn2-brownout-asymmetry','ipsec-remote-access-fortios76 forti-b3-sslvpn-ikev2-tcp443-migration forti-b3-forticlient-ems-ikev2-rollout','fortinet-fgcp-ha forti-b3-fgcp-upgrade-maintenance-deep forti-b3-fgcp-splitbrain-debug forti-b3-fgsp-vs-virtual-clustering','fortimanager-fortianalyzer forti-b3-fmg-adom-upgrade-matrix forti-b3-fmg-workspace-locking-install forti-b3-fmg-drift-revision-recovery','fortigate-cli-troubleshooting forti-b3-faz-ingestion-retention-sizing forti-b3-faz-event-handlers-siem-soc','ft-upgrade ftc-plant-restore']
 window.FT_PATHS=[boot,engineer,engineer.concat(advanced)]

 window.fortinetStudy=(work,state,esc,note)=>{
   const rows=state.topicEntries.filter(e=>e.vendor.id==='fortinet')
   const find=id=>rows.find(e=>e.topic.id===id)
   const link=e=>`<a href="${esc(e.route)}">${state.completed.has(e.key)?'✓ ':''}${esc(e.topic.title)}</a>`
   const heading=['Study plan','Plan nauki','План навчання'][['en','pl','uk'].indexOf(state.lang)]
   const table=(headers,data)=>`<div style="overflow:auto"><table><thead><tr>${headers.map(h=>'<th>'+h+'</th>').join('')}</tr></thead><tbody>${data.map(row=>'<tr>'+row.slice(0,-1).map((s,i)=>'<td>'+(i?'':'<a href="'+esc(row.at(-1))+'" target="_blank" rel="noopener">')+esc(s)+(i?'':'</a>')+'</td>').join('')+'</tr>').join('')}</tbody></table></div>`
   work.innerHTML=`
    <article><h2>${heading}</h2>
    <p>English labs · Start with a console and an isolated range, or use the simulated evidence. The first 30 days are shared by both engineering programs. Complete the preceding day or demonstrate its expected result before moving on.</p>
    <select aria-label="${heading}" id="ft-plan"><option>7-day interview bootcamp</option><option>30-day engineer</option><option>60-day advanced</option></select>
    <div id="ft-days"></div></article>
    <article><h2>Incident practice · isolated rehearsal</h2>
    <label>Lab <select id="ft-lab" style="max-width:100%">${added.map(t=>'<option value="'+t.id+'">'+esc(t.title)+'</option>').join('')}</select></label>
    <div id="ft-bench"></div></article>
    <article><h2>Timed panels</h2>${panels.map(p=>'<p><a href="#/academy/panels/'+p.id+'">'+esc(p.title)+'</a></p>').join('')}
    <p>Score 0 for an unsafe guess, 1 for a plausible hypothesis, 2 for a discriminating test with expected evidence and 3 for including containment, recovery and verification. Rehearse any round below 2.</p></article>
    <article><h2>Troubleshooting encyclopedia</h2>
    <p>All incidents are simulations. Capture the VDOM, direction, time and original tuple first. Read the topology before choosing a test. Keep diagnostics bounded and redact identifiers. A fragment may assume existing objects or interfaces.</p>
    <details><summary>Diagnostic commands and stop procedures</summary>${table(['Command','Scope','Simulated','Interpretation','Risk and cleanup'],window.FT_COMMANDS||[])}</details>
    <label>Symptom or command <input type="search" id="ft-query"></label><div id="ft-results"></div></article>
    <article><h2>Interview bank</h2>
    <p>Give a 30-second answer before opening the model response. Use the follow-up case to expand your answer and defend your choice of evidence.</p>
    <select aria-label="Interview domain" id="ft-domain"></select>
    <select aria-label="Interview difficulty" id="ft-level"><option value="">All levels</option>${[...new Set(topics.flatMap(t=>t.interviewQA.map(q=>q.difficulty||t.level)))].map(level=>'<option>'+esc(level)+'</option>').join('')}</select>
    <div id="ft-bank"></div></article>
    <article><h2>Skill matrix and interviews</h2>
    <p>Counts reflect completed topics. For a live drill use the Fortinet vendor filter and select a level. Give your first answer in 30 seconds. Then show evidence, an alternative diagnosis and a safe recovery.</p>
    ${v.categories.map(c=>{
      const set=rows.filter(e=>e.category.id===c.id)
      return '<details><summary>'+esc(c.name)+' · '+set.filter(e=>state.completed.has(e.key)).length+' / '+set.length+'</summary>'+set.map(e=>'<p>'+link(e)+'</p>').join('')+'</details>'
    }).join('')}
    <p><a href="#/drill">Interview drills</a> · <a href="#/academy/cases">Whiteboard exercises</a></p></article>
    <article><h2>Migration decisions</h2>${table(['Comparison','Architecture','Workflow','Evidence','Limit and test'],window.FT_MIGRATIONS||[])}</article>
    <article><h2>Qualification route · December 2026</h2>
    <p>The <a href="https://helpdesk.training.fortinet.com/support/solutions/articles/73000665750-how-will-the-nse-program-be-expanded-from-5-levels-to-8-levels-">15 July transition</a> retired the FCF, FCA, FCP, FCSS and FCX program names. Check issued credential status separately. Use the current <a href="https://helpdesk.training.fortinet.com/support/solutions/articles/73000665753">prerequisite table</a> before booking.</p>
    <p>Operations → NSE 4 in FortiOS. Prepare for the proctored Administrator exam with interface, policy, NAT, routing and VPN labs. Reproduce ${link(find('ft-r-order'))} without notes.</p>
    <p>Campus or WAN lead → active NSE 4 and one qualifying proctored <a href="https://training.fortinet.com/local/staticpage/view.php?page=nse_5_secure_networking">NSE 5 Secure Networking exam</a> within two years. Pick FortiSwitch Administrator, Secure Wireless LAN Administrator or SD-WAN Core Administrator. Rehearse ${link(find('ftc-mclag'))} or ${link(find('ftw-wan-wave'))}.</p>
    <p>Architecture → active NSE 4 plus an active Secure Networking NSE 5 or 6 and the NSE 7 Secure Networking Architect exam. Defend all three capstones. Map your evidence to a <a href="https://nofluffjobs.com/pl/job/network-and-firewall-operations-engineer-darize-warsaw">Warsaw operations role</a> by explaining BGP failure, DNS evidence and a cross-platform change.</p></article>`
   window.renderFortinetInterview(work,find,esc,link)
   const select=work.querySelector('#ft-plan')
   function days(){
     const path=FT_PATHS[select.selectedIndex]
     work.querySelector('#ft-days').innerHTML=path.map((ids,i)=>{
       const group=ids.split(' ').map(find)
       const minutes=group.reduce((n,e)=>n+parseFloat(e.topic.studyTime)*(/hour/.test(e.topic.studyTime)?60:1),0)
       const panel=i===path.length-1?panels[select.selectedIndex===0?3:select.selectedIndex===1?0:4]:null
       const t=group[0].topic
       return `<details><summary>Day ${i+1} · ${minutes+10+(panel?11:0)} min · ${esc(t.title)}</summary>
       ${group.map(e=>'<p>'+link(e)+'</p>').join('')}
       <p>Complete each lab and retain sanitized evidence. ${esc(t.labExercise.objectives.at(-1))}</p>
       <p>Explain aloud · ${esc(t.interviewQA[0].q)}</p>
       ${(i+1)%5===0?'<p>Checkpoint · Reconstruct the path without notes and show one failed and one successful test. Repeat if either is missing.</p>':''}
       ${panel?'<a href="#/academy/panels/'+panel.id+'">Finish with '+panel.title+'</a>':''}</details>`
     }).join('')
   }
   select.onchange=days
   days()
   const lab=work.querySelector('#ft-lab')
   function bench(){
     const e=find(lab.value)
     const t=e.topic
     const f=t.troubleshooting[0]
     const [setup,verify]=t.cliConfigs
     const build=builds[t.id]
     const mop=[
       '# '+t.title, 'Lab only · '+setup.platform, t.architectureDetails[0],
       '## Authorization','Owner / reviewer / service contact / time zone / change ID',
       'Impact × likelihood / controls / residual exposure / risk owner',
       'Start / last rollback decision / recovery minutes / planned end',
       '## Preconditions','Support matrix / release notes / PSIRT / compatibility / backup ID and restore proof / independent console',
       'Baseline positive and negative transaction / UTC / policy ID / route / session / log receipt',
       '## Controlled rehearsal',setup.title,setup.code,...t.labExercise.steps.slice(0,-1),
       '## Acceptance',verify.code,t.expected,'Actual result / deviations / observer / timestamps',
       '## Stop on unauthorized access, lost visibility or missed recovery budget',t.labExercise.steps.at(-1),
       'Repeat baseline including denied traffic. Record business sign-off and follow-up owner.',
       ...(build?['## Separate appliance rehearsal · do not combine topologies',...build]:[])
     ].join('\n\n')
     work.querySelector('#ft-bench').innerHTML=`
       <p>${link(e)} · ${esc(t.studyTime)} · ${esc(setup.title)}</p>
       <p>${esc(t.architectureDetails[0])}</p><p>${esc(f.symptom)}</p>
       <details><summary>Inspect the supplied setup</summary><pre style="white-space:pre-wrap">${esc(setup.code)}</pre></details>
       <p>Write two hypotheses. Choose one test and predict the result for each hypothesis. Record a stop condition and a negative test.</p>
       ${note('topic:'+e.key)}
       <details><summary>Compare the evidence and decision</summary>
       <pre style="white-space:pre-wrap">${esc(verify.code)}</pre><p>${esc(f.causes.join(' '))}</p><p>${esc(f.resolution.join(' '))}</p></details>
       ${build?'<details id="ft-appliance"><summary>Independent appliance lab · 60–120 additional minutes</summary>'+build.map((s,i)=>'<h3>'+['Requirements and addressing','Build in isolation','Test and observe','Restore'][i]+'</h3><p style="white-space:pre-wrap">'+esc(s)+'</p>').join('')+'</details>':''}
       <a download="${t.id}-change-plan.md" href="data:text/plain;charset=utf-8,${encodeURIComponent(mop)}">Download change plan and validation checklist</a>`
   }
   lab.onchange=bench
   bench()
   const query=work.querySelector('#ft-query')
   function incidents(){
     const q=query.value.trim().toLowerCase()
     const matches=rows.flatMap(e=>e.topic.troubleshooting.map(f=>({e,f}))).filter(({e,f})=>JSON.stringify([e.topic.title,e.topic.cliConfigs,f]).toLowerCase().includes(q))
     work.querySelector('#ft-results').innerHTML='<p>'+matches.length+' incidents</p>'+matches.map(({e,f})=>`<details><summary>${esc(f.symptom)}</summary><p>${link(e)}</p><p>${esc(f.causes.join(' '))}</p><p>${esc(f.resolution.join(' '))}</p></details>`).join('')
   }
   query.oninput=incidents
   incidents()
 }
})()
