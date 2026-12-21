window.renderAcademy = function(main,state,esc,keys,reload=()=>location.reload()) {
  const key='sne_academy_v1'
  let records={}
  try { records=JSON.parse(localStorage.getItem(key)) || {} } catch {}
  const save=()=>{
    try { localStorage.setItem(key,JSON.stringify(records)) }
    catch { main.querySelector('#notice').textContent='Storage unavailable. Export before leaving.' }
  }
  const tracks={
    evidence:['Evidence challenges','Analiza dowodów','Аналіз даних'],
    tshoot:['Troubleshooting simulator','Symulator diagnostyki','Симулятор діагностики'],
    library:['Practice library','Biblioteka ćwiczeń','Бібліотека вправ'],
    fortinet:['Fortinet engineering','Inżynieria Fortinet','Інженерія Fortinet'],
    cisco:['Cisco Expert Hub','Ekspert Cisco i Narzędzia','Експертний хаб Cisco'],
    routing:['Routing & BGP/OSPF Simulators','Symulatory Routing & BGP/OSPF','Симулятори маршрутизації BGP/OSPF'],
    nac:['NAC Policy & 802.1X Simulators','Symulatory Polityk NAC i 802.1X','Симулятори політик NAC та 802.1X'],
    'catalyst-center':['Catalyst Center Workbench','Laboratorium Catalyst Center','Стенд Catalyst Center'],
    wireless:['Wireless & RF Workbench','Warsztat Wireless & RF','Стенд Wireless та RF'],
    sda:['SD-Access Fabric Workbench','Warsztat SD-Access Fabric','Стенд SD-Access Fabric'],
    sdwan:['Catalyst SD-WAN Workbench (10 Tools)','Warsztat Catalyst SD-WAN (10 narzędzi)','Стенд Catalyst SD-WAN (10 інструментів)'],
    nexus:['Nexus & Data Center Workbench (8 Tools)','Warsztat Nexus & Data Center (8 narzędzi)','Стенд Nexus & Data Center (8 інструментів)'],
    evpn:['VXLAN & BGP EVPN Workbench (10 Tools)','Warsztat VXLAN i BGP EVPN (10 narzędzi)','Стенд VXLAN та BGP EVPN (10 інструментів)'],
    multisite:['EVPN Multi-Site, DCI & NDFC Workbench (10 Tools)','Warsztat EVPN Multi-Site, DCI i NDFC (10 narzędzi)','Стенд EVPN Multi-Site, DCI та NDFC (10 інструментів)'],
    aci:['Cisco ACI Engineering Workbench (12 Tools)','Warsztat Cisco ACI (12 narzędzi)','Інженерний стенд Cisco ACI (12 інструментів)'],
    'lab-center':['Lab Center 2.0 & Proxmox Readiness','Centrum Laboratoriów 2.0 i Proxmox','Центр лабораторій 2.0 і Proxmox'],
    'practical-path':['Practical Learning Path (12 Weeks)','Ścieżka Praktyczna (12 tygodni)','Практичний маршрут (12 тижнів)'],
    cases:['Incident & design labs','Awarie i projektowanie','Інциденти й проєктування'],
    projects:['Architecture & Migrations','Architektura i migracje','Архітектура та міграції'],
    panels:['Mock interviews','Rozmowy próbne','Пробні співбесіди'],
    quiz:['Diagnostic quiz','Test diagnostyczny','Діагностичний тест'],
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
  main.innerHTML=`<section class="academy">
    <select id="academy-jump" aria-label="${['Academy section','Sekcja akademii','Розділ академії'][lang]}">${Object.entries(tracks).map(([id,label])=>`<option value="${id}" ${track===id?'selected':''}>${label[lang]}</option>`).join('')}</select>
    <nav>${Object.entries(tracks).map(([id,label])=>
    `<a href="#/academy/${id}" ${track===id?'aria-current="page"':''}>${label[lang]}</a>`).join('')}</nav>
    <p role="status" id="notice"></p><h1>${tracks[track][lang]}</h1><div id="work"></div></section>`
  const work=$('#work')
  $('#academy-jump').onchange=e=>{location.hash='/academy/'+e.target.value}
  const note=id=>`<label>Evidence & study notes<textarea data-note="${id}" rows="3" placeholder="Record your reasoning without credentials or internal data.">${esc(records[id]||'')}</textarea></label>`
  work.oninput=e=>{
    const id=e.target.dataset.note
    if(id){records[id]=e.target.value;save()}
  }
  if(track==='evidence'){
    const bank=window.FIELD_REVIEWS
    work.innerHTML=`<article><label>Cross-vendor investigation <select id="investigation">${bank.map(([id,title])=>`<option value="${id}">${esc(title)}</option>`).join('')}</select></label>
      <p>All evidence is simulated. Choose the most defensible next action, then explain what would disprove it. The first choice is scored against a fixed key. The timed interview is self-rated.</p>
      <div id="evidence"></div></article>`
    const select=$('#investigation')
    if(bank.some(row=>row[0]===state.route.item))select.value=state.route.item
    function showEvidence(){
      const [id,title,brief,answer,topics,trace,choices,key,task]=bank.find(row=>row[0]===select.value)
      const entries=topics.split(' ').map(topic=>state.topicEntries.find(e=>e.topic.id===topic))
      $('#evidence').innerHTML=`<h2>${esc(title)}</h2>
        <pre style="white-space:pre-wrap;overflow-wrap:anywhere">${esc(trace)}</pre>
        ${choices.map(([choice],i)=>`<button data-decision="${i}">${esc(choice)}</button>`).join('')}
        <p id="reason" role="status"></p><details id="handoff" hidden><summary>Handoff and related labs</summary>
        <p>${esc(task)}</p>${note('field:'+id)}
        ${entries.map(e=>`<p><a href="${esc(e.route)}">${esc(e.topic.title)}</a></p>`).join('')}
        <a href="#/academy/panels/field-${id}">Start the timed panel</a></details>`
      work.querySelectorAll('[data-decision]').forEach(button=>button.onclick=()=>{
        const idx=Number(button.dataset.decision)
        const score=Number(idx===key)
        $('#reason').textContent=score+'/1 · '+choices[idx][1]+(score?'':' Recommended action · '+choices[key][0])
        work.querySelectorAll('[data-decision]').forEach(b=>b.disabled=true)
        $('#handoff').hidden=false
        $('#handoff').open=true
        records.history=[new Date().toLocaleString()+' · '+title+' · '+score+'/1',...(records.history||[])]
        save()
      })
    }
    select.onchange=showEvidence
    showEvidence()
    return
  }
  if(track==='tshoot'&&typeof window.renderTshootSim==='function')return window.renderTshootSim(work,state,esc)
  if(track==='library')return window.renderLibrary(work,state,esc)
  if(track==='fortinet')return window.fortinetStudy(work,state,esc,note)
  if(track==='cisco'&&typeof window.renderCiscoTools==='function')return window.renderCiscoTools(work,state,esc,note)
  if(track==='routing'&&typeof window.renderRoutingTools==='function')return window.renderRoutingTools(work,state,esc,note)
  if(track==='nac'&&typeof window.renderNacTools==='function')return window.renderNacTools(work,state,esc,note)
  if(track==='catalyst-center'&&typeof window.renderCatcTools==='function')return window.renderCatcTools(work,state,esc,note)
  if(track==='wireless'&&typeof window.renderWirelessTools==='function')return window.renderWirelessTools(work,state,esc,note)
  if(track==='sda'&&typeof window.renderSdaTools==='function')return window.renderSdaTools(work,state,esc,note)
  if(track==='sdwan'&&typeof window.renderSdwanTools==='function')return window.renderSdwanTools(work,state,esc,note)
  if(track==='nexus'&&typeof window.renderNexusTools==='function')return window.renderNexusTools(work,state,esc,note)
  if(track==='evpn'&&typeof window.renderEvpnTools==='function')return window.renderEvpnTools(work,state,esc,note)
  if(track==='multisite'&&typeof window.renderMultisiteTools==='function')return window.renderMultisiteTools(work,state,esc,note)
  if(track==='aci'&&typeof window.renderAciTools==='function')return window.renderAciTools(work,state,esc,note)
  if(track==='lab-center'&&typeof window.renderLabCenter==='function')return window.renderLabCenter(work,state,esc,note)
  if(track==='practical-path'&&typeof window.renderPracticalPath==='function')return window.renderPracticalPath(work,state,esc,note)
  if(track==='projects'){
    const projI18n=(window.LEARNING_I18N&&window.LEARNING_I18N[state.lang]&&window.LEARNING_I18N[state.lang].academyProjects)||{}
    const sec=projI18n.sections||{}
    const lbl=projI18n.labels||{}
    const fmtCount=(tpl,n)=>String(tpl||'').replaceAll('{count}',String(n))
    const archList=window.ARCHITECTURE_ASSIGNMENTS||[]
    const migList=window.MIGRATION_PROJECTS||[]
    const cfgList=window.CONFIG_REVIEWS||[]
    const archHtml=archList.map((a,i)=>{
      const ov=(projI18n.architectureAssignments&&projI18n.architectureAssignments[a.id])||{}
      const reqs=ov.requirements||a.requirements||[]
      const cons=ov.constraints||a.constraints||[]
      const dels=ov.deliverables||a.deliverables||[]
      const rub=ov.gradingRubric||a.gradingRubric||[]
      const ref=ov.referenceSolution||a.referenceSolution||{}
      return `<details><summary>${i+1}. ${esc(ov.title||a.title)} · <small>${esc(ov.roleFocus||a.roleFocus)}</small></summary>
        <p><strong>${esc(lbl.businessDrivers||'Business Drivers:')}</strong> ${esc(ov.businessDrivers||a.businessDrivers)}</p>
        <h4>${esc(lbl.requirements||'Requirements')}</h4><ul>${reqs.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>
        <h4>${esc(lbl.constraints||'Constraints')}</h4><ul>${cons.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>
        <h4>${esc(lbl.deliverables||'Deliverables')}</h4><ul>${dels.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>
        <h4>${esc(lbl.gradingRubric||'Grading Rubric')}</h4><ul>${rub.map(g=>`<li><strong>${esc(g.criterion)} (${esc(g.weight)}):</strong> ${esc(g.expectation)}</li>`).join('')}</ul>
        ${note('proj:'+a.id)}
        <details><summary>${esc(lbl.refSolutionSummary||'Reference Solution & Validation Checklist (Simulated)')}</summary>
          <p>${esc(ref.hldSummary||a.referenceSolution.hldSummary)}</p>
          <ul>${(ref.addressingMatrix||a.referenceSolution.addressingMatrix||[]).map(m=>`<li><code>${esc(m)}</code></li>`).join('')}</ul>
          <pre class="cli-pre" style="white-space:pre-wrap;overflow-wrap:anywhere"><code>${esc(ref.validationChecklist||a.referenceSolution.validationChecklist)}</code></pre>
        </details></details>`
    }).join('')
    const migHtml=migList.map((m,i)=>{
      const ov=(projI18n.migrationProjects&&projI18n.migrationProjects[m.id])||{}
      const waves=(m.waves||[]).map((w,wi)=>{
        const wov=(ov.waves&&ov.waves[wi])||{}
        return {
          wave:wov.wave||w.wave,
          name:wov.name||w.name,
          scope:wov.scope||w.scope,
          steps:wov.steps||w.steps||w.actions||[],
          exitCriteria:wov.exitCriteria||w.exitCriteria||''
        }
      })
      const gates=ov.verificationGates||m.verificationGates
      const traps=ov.commonFailureTraps||m.commonFailureTraps
      const tplLines=[
        `# Migration Runbook Template: ${m.title}`,
        `Source: ${m.sourcePlatform}`,
        `Target: ${m.targetPlatform}`,
        '',
        `## Business Scope & Risk\n${m.scopeAndRisk}`,
        '',
        '## Migration Waves & Cutover Gates',
        ...waves.map(w=>`### ${w.wave}${w.name?' — '+w.name:''}\nScope: ${w.scope||''}\n${(w.steps||[]).map((s,si)=>`${si+1}. [ ] ${s}`).join('\n')}\nExit Criteria: ${w.exitCriteria}`),
        '',
        gates?`## Verification Gates\n${gates.map(g=>`- [ ] ${g}`).join('\n')}`:'',
        '',
        `## Deterministic Rollback Trigger & Procedure\n${m.rollbackPlan||''}`,
        '',
        traps?`## Risk Register / Common Failure Traps\n${traps.map(f=>`- ${f}`).join('\n')}`:''
      ].filter(Boolean).join('\n')
      return `<details><summary>${i+1}. ${esc(ov.title||m.title)} (${esc(ov.sourcePlatform||m.sourcePlatform)} → ${esc(ov.targetPlatform||m.targetPlatform)})</summary>
        <p><strong>${esc(lbl.scopeAndRisk||'Scope & Risk:')}</strong> ${esc(ov.scopeAndRisk||m.scopeAndRisk)}</p>
        <p><a class="btn" href="data:text/markdown;charset=utf-8,${encodeURIComponent(tplLines)}" download="${esc(m.id)}-template.md">${esc(lbl.downloadTemplate||'Download Migration Template (.md)')}</a></p>
        ${waves.map(w=>`<h4>${esc(w.wave)}${w.name?' · '+esc(w.name):''}</h4>${w.scope?`<p><em>${esc(w.scope)}</em></p>`:''}<ul>${w.steps.map(act=>`<li>${esc(act)}</li>`).join('')}</ul>${w.exitCriteria?`<p><small>✓ ${esc(w.exitCriteria)}</small></p>`:''}`).join('')}
        ${gates?`<h4>${esc(lbl.verificationGates||'Verification Gates')}</h4><ul>${gates.map(v=>`<li>${esc(v)}</li>`).join('')}</ul>`:''}
        ${(ov.rollbackPlan||m.rollbackPlan)?`<p><strong>${esc(lbl.rollbackPlan||'Deterministic Rollback:')}</strong> ${esc(ov.rollbackPlan||m.rollbackPlan)}</p>`:''}
        ${traps?`<h4>${esc(lbl.commonFailureTraps||'Common Failure Traps')}</h4><ul>${traps.map(f=>`<li>${esc(f)}</li>`).join('')}</ul>`:''}
        ${note('proj:'+m.id)}</details>`
    }).join('')
    const cfgHtml=cfgList.map((c,i)=>{
      const ov=(projI18n.configReviews&&projI18n.configReviews[c.id])||{}
      const defs=ov.defectsAnalysis||c.defectsAnalysis||[]
      const revTitle=lbl.revealDefects?fmtCount(lbl.revealDefects,c.hiddenDefectsCount):`Reveal Defects (${c.hiddenDefectsCount}) & Corrected Baseline`
      return `<details><summary>${i+1}. ${esc(ov.title||c.title)} · <small>${esc(ov.vendorPlatform||c.vendorPlatform)} (${c.hiddenDefectsCount} ${esc(lbl.defectsUnit||'defects')})</small></summary>
        <p><strong>${esc(lbl.context||'Context:')}</strong> ${esc(ov.businessContext||c.businessContext)}</p>
        <pre class="cli-pre" style="white-space:pre-wrap;overflow-wrap:anywhere"><code>${esc(c.flawedConfig)}</code></pre>
        ${note('proj:'+c.id)}
        <details><summary>${esc(revTitle)}</summary>
          <ul>${defs.map(d=>`<li><strong>${esc(d.defect)}:</strong> ${esc(d.impact)}</li>`).join('')}</ul>
          <h4>${esc(lbl.correctedConfig||'Corrected Configuration')}</h4>
          <pre class="cli-pre" style="white-space:pre-wrap;overflow-wrap:anywhere"><code>${esc(c.correctedConfig)}</code></pre>
          <h4>${esc(lbl.rollback||'Rollback')}</h4>
          <pre class="cli-pre" style="white-space:pre-wrap;overflow-wrap:anywhere"><code>${esc(c.rollbackCommand)}</code></pre>
        </details></details>`
    }).join('')
    const pyLabs=[
      ['labs/config-drift-gitops/','Config Drift & GitOps','drift_checker.py','intended_baseline.json'],
      ['labs/pre-post-validation/','Pre/Post Maintenance Validator','validator.py','pre_state.json'],
      ['labs/netbox-reconciliation/','NetBox API Reconciliation','reconcile_netbox.py','mock_netbox_api.json'],
      ['labs/firmware-lifecycle/','Enterprise Firmware Lifecycle','firmware_planner.py','fleet_inventory.json'],
      ['labs/health-compliance-reporting/','Health & Compliance Reporter','health_compliance.py','telemetry_feed.json'],
      ['labs/interface-health-analyzer/','Multivendor Interface Health Analyzer','analyze_interfaces.py','interface_snapshots.json'],
      ['labs/bgp-policy-validator/','BGP Routing Policy & Prefix Validator','validate_bgp_policy.py','bgp_intended.json'],
      ['labs/evpn-vxlan-consistency/','EVPN-VXLAN Consistency Checker','check_evpn_vxlan.py','fabric_state.json'],
      ['labs/k8s-connectivity-evidence/','K8s Connectivity Evidence Analyzer','analyze_k8s_evidence.py','cluster_evidence.json'],
      ['labs/migration-readiness-assessor/','Migration Readiness & Risk Assessor','assess_migration.py','migration_plan.json'],
      ['labs/f5-as3-policy-auditor/','F5 AS3 Policy Auditor','audit_as3.py','as3_declaration.json'],
      ['labs/fw-nat-shadow-analyzer/','Firewall NAT & Rule-Shadow Analyzer','analyze_nat_shadow.py','fw_policies.json'],
      ['labs/ddi-split-dns-consistency/','DDI Split-Horizon & SOA Checker','check_split_dns.py','ddi_views.json'],
      ['labs/sse-pac-bypass-validator/','SSE PAC & Bypass Validator','validate_pac_sse.py','sse_steering_bundle.json'],
      ['labs/pki-chain-crl-ocsp-auditor/','Enterprise PKI Chain & CRL Auditor','audit_pki_chain.py','pki_inventory.json'],
      ['labs/e2e-packet-path-tracer/','E2E Hybrid Packet Path Tracer','trace_e2e_path.py','hybrid_topology.json'],
      ['labs/cdn-waf-origin-verifier/','CDN & WAF Origin Verifier','verify_cdn_origin.py','edge_zones.json'],
      ['labs/ztna-posture-scim-reconciler/','ZTNA Posture & SCIM Reconciler','reconcile_ztna_scim.py','idp_ztna_state.json'],
      ['labs/cisco-stack-health-analyzer/','Cisco StackWise Health Analyzer','analyze_stack.py','sample_input.json'],
      ['labs/cisco-svl-redundancy-validator/','Cisco SVL & DAD Redundancy Validator','validate_svl.py','sample_input.json'],
      ['labs/cisco-etherchannel-analyzer/','Cisco EtherChannel & LACP Analyzer','analyze_etherchannel.py','sample_input.json'],
      ['labs/cisco-stp-root-validator/','Cisco STP Root & Guard Validator','validate_stp.py','sample_input.json'],
      ['labs/cisco-optical-budget-calc/','Cisco Optical Link Budget & Overload Calc','calc_optical_budget.py','sample_input.json'],
      ['labs/cisco-poe-budget-planner/','Cisco C9300 PoE & StackPower N+1 Planner','plan_poe_budget.py','sample_input.json'],
      ['labs/cisco-iosxe-upgrade-readiness/','Cisco IOS-XE Upgrade Readiness Checker','check_upgrade_readiness.py','sample_input.json'],
      ['labs/cisco-hardware-lifecycle-report/','Cisco 50-Site Hardware Lifecycle Auditor','audit_lifecycle_report.py','sample_input.json'],
      ['labs/rt-bgp-bestpath-auditor/','BGP Best-Path & Policy Auditor','audit_bgp_bestpath.py','sample_input.json'],
      ['labs/rt-ospf-lsdb-analyzer/','OSPF LSDB SPF & FA Analyzer','analyze_ospf_lsdb.py','sample_input.json'],
      ['labs/rt-redist-loop-detector/','Redistribution AD & Loop Detector','detect_redist_loops.py','sample_input.json'],
      ['labs/rt-ipv6-ndp-acl-auditor/','IPv6 ICMPv6 & RA-Guard Auditor','audit_ipv6_ndp_acl.py','sample_input.json'],
      ['labs/rt-qos-policy-validator/','IOS-XE MQC QoS & 2P6Q3T Validator','validate_qos_policy.py','sample_input.json'],
      ['labs/rt-mcast-rpf-auditor/','Multicast RPF & Anycast-RP Auditor','audit_mcast_rpf.py','sample_input.json'],
      ['labs/rt-bfd-fhrp-convergence/','Asymmetric BFD & FHRP Preempt Auditor','audit_bfd_fhrp.py','sample_input.json'],
      ['labs/rt-isis-area-leak-checker/','IS-IS NET, Wide-Metric & Leak Checker','check_isis_area_leak.py','sample_input.json'],
      ['labs/rt-vrf-mpls-leak-auditor/','VRF RD/RT & MPLS LDP Leak Auditor','audit_vrf_mpls_leak.py','sample_input.json'],
      ['labs/rt-mtu-mss-pmtud-calc/','Tunnel Overhead, MTU & MSS Auditor','audit_mtu_mss.py','sample_input.json'],
      ['labs/nac-psn-capacity-planner/','ISE PSN Capacity & Failover Planner','plan_psn_capacity.py','sample_input.json'],
      ['labs/nac-cert-eku-validator/','802.1X / EAP-TLS EKU & SAN Validator','validate_nac_cert_eku.py','sample_input.json'],
      ['labs/nac-policy-consistency-checker/','ISE Authorization & dACL Shadow Checker','check_nac_policies.py','sample_input.json'],
      ['labs/nac-switch-session-analyzer/','Catalyst IBNS 2.0 Auth Session Analyzer','analyze_switch_sessions.py','sample_input.json'],
      ['labs/nac-radius-attr-mapper/','Multivendor RADIUS Attribute & CoA Mapper','map_radius_attrs.py','sample_input.json'],
      ['labs/nac-ise-auth-trend-analyzer/','ISE MnT Live Log Failure Trend Analyzer','analyze_ise_auth_trends.py','sample_input.json'],
      ['labs/nac-endpoint-inventory-recon/','NAC Endpoint Profiling & CMDB Reconciler','reconcile_nac_endpoints.py','sample_input.json'],
      ['labs/nac-radius-acct-analyzer/','RADIUS Accounting Interim & Zombie Auditor','analyze_radius_acct.py','sample_input.json'],
      ['labs/nac-dyn-vlan-validator/','Dynamic VLAN, Voice VLAN & SGT Matrix Checker','validate_dyn_vlans.py','sample_input.json'],
      ['labs/nac-migration-readiness/','50-Site Monitor-to-Closed Readiness Assessor','assess_nac_migration.py','sample_input.json'],
      ['labs/catc-aruba-central-normalizer/','CatC + Aruba Central Schema Normalizer','normalize_catc_aruba.py','sample_input.json'],
      ['labs/catc-capacity-dashboard-builder/','50-Site Capacity & Hardware Role Dashboard Builder','build_capacity_dashboard.py','sample_input.json'],
      ['labs/catc-change-report-generator/','SWIM & Template Pre/Post Change Evidence Generator','generate_change_report.py','sample_input.json'],
      ['labs/catc-event-webhook-processor/','Catalyst Center Webhook Deduplicator & SIEM Router','process_catc_webhooks.py','sample_input.json'],
      ['labs/catc-health-trend-analyzer/','Device Health Multi-Week Memory & CRC Trend Analyzer','analyze_health_trends.py','sample_input.json'],
      ['labs/catc-inventory-collector/','4,000-Device Paginated Inventory & /count Collector','collect_catc_inventory.py','sample_input.json'],
      ['labs/catc-lifecycle-reporter/','EoSW / EoL Lifecycle & Golden Refresh Reporter','generate_lifecycle_report.py','sample_input.json'],
      ['labs/catc-logical-physical-reconciler/','StackWise/SVL Logical-to-Physical Chassis Reconciler','reconcile_logical_physical.py','sample_input.json'],
      ['labs/catc-multisite-config-compliance/','50-Site NTP/Syslog/SNMPv3/RADIUS Drift Auditor','check_multisite_compliance.py','sample_input.json'],
      ['labs/catc-netbox-reconciler/','Non-Destructive NetBox vs CatC SSOT Conflict Classifier','reconcile_catc_netbox.py','sample_input.json'],
      ['labs/catc-pagination-validator/','1-Based Offset Pagination & /count Integrity Validator','validate_catc_pagination.py','sample_input.json'],
      ['labs/catc-stack-svl-validator/','StackWise & C9500 SVL Serial/Member Health Validator','validate_stack_svl.py','sample_input.json'],
      ['labs/catc-swim-compliance-analyzer/','Golden Software Compliance & PID Variance Analyzer','analyze_swim_compliance.py','sample_input.json'],
      ['labs/catc-swim-readiness-engine/','2,000-Switch Flash (2.5x) & SWIM Readiness Engine','evaluate_swim_readiness.py','sample_input.json'],
      ['labs/catc-topology-graph-builder/','Physical vs Logical Topology Anomaly & Diversity Auditor','build_catc_topology.py','sample_input.json'],
      ['labs/wifi-ap-inventory-reconciler/','Wireless AP Exact Serial/MAC Inventory Reconciler','reconcile_ap_inventory.py','sample_input.json'],
      ['labs/wifi-channel-utilization-analyzer/','RF Channel Utilization, CCI/ACI & DFS Analyzer','analyze_channel_util.py','sample_input.json'],
      ['labs/wifi-client-roaming-analyzer/','Client Roaming Delta, Sticky & Ping-Pong Analyzer','analyze_roaming.py','sample_input.json'],
      ['labs/wifi-rssi-snr-auditor/','Primary/Secondary RSSI, SNR & Asymmetry Auditor','audit_rssi_snr.py','sample_input.json'],
      ['labs/wifi-rf-profile-compliance/','EU ETSI 2.4/5/6 GHz RF Profile Compliance Checker','check_rf_profile.py','sample_input.json'],
      ['labs/wifi-ap-join-log-analyzer/','C9800 CAPWAP/DTLS/Cert AP Join Log Triage Tool','analyze_ap_join_logs.py','sample_input.json'],
      ['labs/wifi-radius-session-correlator/','802.1X / RADIUS / 4-Way / DHCP Timeline Correlator','correlate_radius_sessions.py','sample_input.json'],
      ['labs/wifi-poe-capacity-planner/','Wi-Fi 6E/7 AP PoE/802.3bt & Thermal Capacity Planner','plan_wifi_poe.py','sample_input.json'],
      ['labs/wifi-site-migration-readiness/','50-Site Cisco-to-Aruba Fail-Safe Readiness Gate','evaluate_wifi_migration.py','sample_input.json'],
      ['labs/wifi-client-health-dashboard/','Wireless Client Health & Degraded-Site KPI Builder','build_wifi_health_dashboard.py','sample_input.json'],
      ['labs/wifi-ssid-policy-comparator/','C9800 WLAN/Policy vs Aruba AOS 10 SSID/Role Diff','compare_ssid_policies.py','sample_input.json'],
      ['labs/wifi-cisco-aruba-normalizer/','C9800 & Aruba Central Canonical Schema Normalizer','normalize_cisco_aruba_wifi.py','sample_input.json'],
      ['labs/sda-lisp-mapcache-analyzer/','SD-Access LISP Map-Cache & Silent-Host Analyzer','analyze_lisp_mapcache.py','sample_input.json'],
      ['labs/sda-vxlan-mtu-auditor/','SD-Access VXLAN-GPO / CMD / MACsec MTU Auditor','audit_vxlan_mtu.py','sample_input.json'],
      ['labs/sda-underlay-isis-checker/','SD-Access IS-IS Underlay NET / MTU / BFD Checker','check_isis_underlay.py','sample_input.json'],
      ['labs/sda-sgt-matrix-auditor/','SD-Access TrustSec SGT Matrix & TCAM Auditor','audit_sgt_matrix.py','sample_input.json'],
      ['labs/sda-fabric-role-validator/','SD-Access Catalyst Hardware Role & HA Validator','validate_fabric_roles.py','sample_input.json'],
      ['labs/sda-border-fusion-route-checker/','SD-Access Border & Fusion VRF-Lite/BGP Checker','check_border_fusion.py','sample_input.json'],
      ['labs/sda-anycast-gw-consistency/','SD-Access Anycast Gateway MAC/IP/VLAN Consistency','check_anycast_gw.py','sample_input.json'],
      ['labs/sda-extended-node-auditor/','SD-Access IE-3400 Extended Node & REP Auditor','audit_extended_nodes.py','sample_input.json'],
      ['labs/sda-host-mobility-tracker/','SD-Access Host Mobility & Flap Tracker','track_host_mobility.py','sample_input.json'],
      ['labs/sda-migration-readiness-engine/','SD-Access 15-Gate Fail-Safe Migration Readiness','assess_sda_migration.py','sample_input.json'],
      ['labs/sdwan-device-inventory/','SD-WAN Device Inventory & Version Compliance Auditor','audit_inventory.py','sample_input.json'],
      ['labs/sdwan-control-connections/','SD-WAN Control Connection State & DTLS/TLS Checker','check_control.py','sample_input.json'],
      ['labs/sdwan-cert-expiry/','SD-WAN Certificate Expiry & Renewal Window Auditor','audit_certs.py','sample_input.json'],
      ['labs/sdwan-omp-reconciler/','SD-WAN OMP Best-Path & Preference Reconciler','reconcile_omp.py','sample_input.json'],
      ['labs/sdwan-tloc-consistency/','SD-WAN TLOC Color & Restrict Consistency Checker','check_tloc.py','sample_input.json'],
      ['labs/sdwan-bfd-analyzer/','SD-WAN BFD Session Liveness & Flap Analyzer','analyze_bfd.py','sample_input.json'],
      ['labs/sdwan-sla-monitor/','SD-WAN SLA Class Loss/Latency/Jitter Evaluator','evaluate_sla.py','sample_input.json'],
      ['labs/sdwan-aar-selector/','SD-WAN AAR Path Selection & Oscillation Detector','select_aar_path.py','sample_input.json'],
      ['labs/sdwan-loop-prevention/','SD-WAN OMP/BGP/OSPF Redistribution Loop Detector','detect_loops.py','sample_input.json'],
      ['labs/sdwan-policy-consistency/','SD-WAN Centralized Policy & Shadowing Auditor','audit_policy.py','sample_input.json'],
      ['labs/sdwan-vpn-segmentation/','SD-WAN Service VPN Segmentation & Leak Auditor','audit_vpn_seg.py','sample_input.json'],
      ['labs/sdwan-qos-planner/','SD-WAN QoS, IPsec Overhead & MSS Capacity Planner','plan_qos.py','sample_input.json'],
      ['labs/sdwan-wan-cost-optimizer/','SD-WAN WAN Circuit TCO & ROI Optimizer','optimize_wan_cost.py','sample_input.json'],
      ['labs/sdwan-migration-readiness/','SD-WAN Fail-Safe Migration Readiness Gate Engine','check_readiness.py','sample_input.json'],
      ['labs/sdwan-config-drift/','SD-WAN Configuration Group Drift Detector','detect_drift.py','sample_input.json'],
      ['labs/nexus-capacity-planner/','Nexus DC Capacity & Oversubscription Planner','plan_dc_capacity.py','sample_input.json','test_capacity_planner.py'],
      ['labs/nexus-vpc-consistency/','Nexus vPC Type-1/Type-2 Consistency Auditor','audit_vpc_consistency.py','sample_input.json','test_vpc_consistency.py'],
      ['labs/nexus-vpc-failure-matrix/','Nexus vPC Stateful Failure Matrix Evaluator','evaluate_vpc_failures.py','sample_input.json','test_vpc_failures.py'],
      ['labs/nexus-lacp-analyzer/','Nexus LACP & Port-Channel Bundle Analyzer','analyze_lacp_bundles.py','sample_input.json','test_lacp_analyzer.py'],
      ['labs/nexus-vlan-trunk-auditor/','Nexus VLAN, Native & Trunk Consistency Auditor','audit_vlan_trunks.py','sample_input.json','test_vlan_trunks.py'],
      ['labs/nexus-optical-budget/','Nexus Optical Power Budget & Margin Calculator','calc_optical_budget.py','sample_input.json','test_optical_budget.py'],
      ['labs/nexus-interface-errors/','Nexus Interface CRC, DOM & Microburst Analyzer','analyze_interface_errors.py','sample_input.json','test_interface_errors.py'],
      ['labs/nexus-mac-movement/','Nexus MAC Movement & Loop Detector','detect_mac_movement.py','sample_input.json','test_mac_movement.py'],
      ['labs/nexus-routing-health/','Nexus Underlay RIB/FIB, OSPF/BGP & HSRP Checker','check_routing_health.py','sample_input.json','test_routing_health.py'],
      ['labs/nexus-hardware-inventory/','Nexus 9000 Chassis, Airflow & TCAM Inventory Auditor','audit_nexus_inventory.py','sample_input.json','test_nexus_inventory.py'],
      ['labs/nexus-upgrade-readiness/','Nexus NX-OS 64-Bit Upgrade & ISSU Readiness Gate','check_upgrade_readiness.py','sample_input.json','test_upgrade_readiness.py'],
      ['labs/nexus-config-drift/','Nexus Golden Configuration Drift Detector','detect_nxos_drift.py','sample_input.json','test_nxos_drift.py'],
      ['labs/evpn-fabric-capacity/','EVPN Spine-Leaf Fabric Capacity & ECMP Planner','plan_evpn_fabric.py','sample_input.json','test_evpn_fabric.py'],
      ['labs/evpn-underlay-reachability/','EVPN Underlay VTEP, BFD & Jumbo MTU Auditor','audit_underlay_reachability.py','sample_input.json','test_underlay_reachability.py'],
      ['labs/evpn-vtep-inventory/','EVPN NVE, PIP/VIP & VNI Peer Inventory Auditor','audit_vtep_inventory.py','sample_input.json','test_vtep_inventory.py'],
      ['labs/evpn-vlan-vni-auditor/','EVPN VLAN-to-L2VNI & Tenant L3VNI Consistency Auditor','audit_vlan_vni.py','sample_input.json','test_vlan_vni.py'],
      ['labs/evpn-route-interpreter/','EVPN Route Type 1-5 NLRI & FIB Eligibility Interpreter','interpret_evpn_routes.py','sample_input.json','test_evpn_routes.py'],
      ['labs/evpn-rt-import-matrix/','EVPN RD vs Route Target Tenant Import Simulator','evaluate_rt_import.py','sample_input.json','test_rt_import.py'],
      ['labs/evpn-tenant-isolation/','EVPN Multi-Tenant VRF, L3VNI & Leak Policy Auditor','audit_tenant_isolation.py','sample_input.json','test_tenant_isolation.py'],
      ['labs/evpn-mac-mobility/','EVPN MAC/IP Mobility & Duplicate-Freeze Analyzer','analyze_mac_mobility.py','sample_input.json','test_mac_mobility.py'],
      ['labs/evpn-bum-replication/','EVPN BUM Ingress Replication vs Multicast Analyzer','analyze_bum_replication.py','sample_input.json','test_bum_replication.py'],
      ['labs/evpn-arp-consistency/','EVPN ARP Suppression, L2RIB & Type-2 Consistency Auditor','audit_arp_consistency.py','sample_input.json','test_arp_consistency.py'],
      ['labs/evpn-irb-packet-walk/','EVPN Symmetric vs Asymmetric IRB Packet Walk Engine','simulate_irb_walk.py','sample_input.json','test_irb_walk.py'],
      ['labs/evpn-mtu-calculator/','VXLAN IPv4/IPv6 Encapsulation Overhead & MTU Calculator','calc_vxlan_mtu.py','sample_input.json','test_vxlan_mtu.py'],
      ['labs/evpn-ecmp-health/','EVPN Spine-Leaf ECMP Symmetry & Brownout Checker','check_evpn_ecmp.py','sample_input.json','test_evpn_ecmp.py'],
      ['labs/evpn-overlay-health/','EVPN 13-Layer Fail-Closed Overlay Health Assessor','assess_overlay_health.py','sample_input.json','test_overlay_health.py'],
      ['labs/evpn-migration-readiness/','EVPN Single-Fabric Migration Readiness Gate Engine','check_evpn_migration.py','sample_input.json','test_evpn_migration.py'],
      ['labs/multisite-dci-capacity/','Multi-Site DCI Capacity & Replication Budget Planner','plan_dci_capacity.py','sample_input.json','test_dci_capacity.py'],
      ['labs/multisite-replication-window/','Multi-Site BDP & Replication Window Analyzer','calc_replication_window.py','sample_input.json','test_replication_window.py'],
      ['labs/multisite-path-diversity/','Multi-Site SRLG & Physical Path Diversity Auditor','audit_srlg_diversity.py','sample_input.json','test_srlg_diversity.py'],
      ['labs/multisite-bgw-health/','EVPN Multi-Site Border Gateway Health Auditor','check_bgw_health.py','sample_input.json','test_bgw_health.py'],
      ['labs/multisite-fabric-tracking/','BGW Fabric-Tracking & DCI-Tracking Failure Evaluator','evaluate_bgw_tracking.py','sample_input.json','test_bgw_tracking.py'],
      ['labs/multisite-route-propagation/','Multi-Site EVPN Route Propagation & FIB Tracer','trace_multisite_routes.py','sample_input.json','test_multisite_routes.py'],
      ['labs/multisite-tenant-extension/','Multi-Site Tenant VRF & Stretched VNI Parity Auditor','audit_tenant_extension.py','sample_input.json','test_tenant_extension.py'],
      ['labs/multisite-return-path/','Multi-Site Cross-Site & Firewall Return-Path Verifier','verify_return_path.py','sample_input.json','test_return_path.py'],
      ['labs/multisite-ndfc-inventory/','NDFC / Nexus Dashboard Inventory Reconciler','audit_ndfc_inventory.py','sample_input.json','test_ndfc_inventory.py'],
      ['labs/multisite-ndfc-drift/','NDFC 5-State Configuration Drift & Compliance Detector','detect_ndfc_drift.py','sample_input.json','test_ndfc_drift.py'],
      ['labs/multisite-ndfc-task-monitor/','NDFC Async Task, Retry & Partial-Deploy Monitor','monitor_ndfc_tasks.py','sample_input.json','test_ndfc_tasks.py'],
      ['labs/multisite-maintenance-readiness/','Nexus GIR & Multi-Site Maintenance Readiness Gate','check_gir_readiness.py','sample_input.json','test_gir_readiness.py'],
      ['labs/multisite-dr-dependencies/','Multi-Site Disaster Recovery Cross-Team Dependency Gate','evaluate_dr_dependencies.py','sample_input.json','test_dr_dependencies.py'],
      ['labs/multisite-rto-rpo/','Multi-Site Recovery Time (RTO) & Point (RPO) Analyzer','calc_rto_rpo.py','sample_input.json','test_rto_rpo.py'],
      ['labs/multisite-incident-timeline/','Multi-Site NTP-Skewed Incident Timeline Correlator','correlate_incident_timeline.py','sample_input.json','test_incident_timeline.py'],
      ['labs/aci-fabric-inventory/','ACI Fabric Inventory, TEP, Infra VLAN & Quorum Validator','audit_fabric_inventory.py','sample_input.json','test_fabric_inventory.py'],
      ['labs/aci-apic-cluster-health/','ACI APIC Cluster Health & Quorum Validator','check_apic_cluster.py','sample_input.json','test_apic_cluster.py'],
      ['labs/aci-managed-object-parser/','ACI Managed Object (imdata) Parser & Fault Correlator','parse_aci_mo.py','sample_input.json','test_aci_mo.py'],
      ['labs/aci-dn-relationship-validator/','ACI DN Hierarchy & tDn Relationship Validator','validate_dn_relations.py','sample_input.json','test_dn_relations.py'],
      ['labs/aci-vlan-pool-auditor/','ACI Static/Dynamic VLAN Pool & Infra Collision Auditor','audit_vlan_pools.py','sample_input.json','test_vlan_pools.py'],
      ['labs/aci-access-policy-checker/','ACI Access Policy Chain Dependency Verifier','check_access_policies.py','sample_input.json','test_access_policies.py'],
      ['labs/aci-epg-binding-validator/','ACI EPG Static Path & Fault F0467 Validator','validate_epg_bindings.py','sample_input.json','test_epg_bindings.py'],
      ['labs/aci-tenant-dependency-map/','ACI Tenant -> VRF -> BD -> EPG Dependency Mapper','map_tenant_dependencies.py','sample_input.json','test_tenant_dependencies.py'],
      ['labs/aci-bd-subnet-auditor/','ACI Bridge Domain Flags & Subnet Scope Auditor','audit_bd_subnets.py','sample_input.json','test_bd_subnets.py'],
      ['labs/aci-contract-matrix/','ACI Consumer/Provider Contract & Scope Decision Matrix','evaluate_contract_matrix.py','sample_input.json','test_contract_matrix.py'],
      ['labs/aci-filter-validator/','ACI vzFilter/vzEntry Inverted-Port & TCP Rule Validator','validate_filters.py','sample_input.json','test_filters.py'],
      ['labs/aci-endpoint-reconciliation/','ACI Leaf EPM vs Spine COOP vs APIC Endpoint Reconciler','reconcile_endpoints.py','sample_input.json','test_endpoint_reconciliation.py'],
      ['labs/aci-mac-movement/','ACI Endpoint Mobility, Rogue EP & Duplicate-IP Detector','detect_ep_mobility.py','sample_input.json','test_ep_mobility.py'],
      ['labs/aci-l3out-routing/','ACI L3Out BGP/OSPF Peering & Transit-Loop Auditor','audit_l3out_routing.py','sample_input.json','test_l3out_routing.py'],
      ['labs/aci-external-epg-classifier/','ACI External EPG LPM Classification vs Route-Control Auditor','classify_external_epg.py','sample_input.json','test_external_epg.py'],
      ['labs/aci-config-drift/','ACI Intended MIT vs APIC Snapshot vs Concrete Drift Detector','detect_aci_drift.py','sample_input.json','test_aci_drift.py'],
      ['labs/aci-migration-readiness/','ACI Brownfield Migration & Maintenance Group Fail-Closed Gate','check_aci_migration.py','sample_input.json','test_aci_migration.py'],
      ['labs/aci-fault-timeline/','ACI NTP-Skewed Fault, Event & aaaModLR Timeline Correlator','correlate_aci_faults.py','sample_input.json','test_aci_faults.py']
    ]
    const archTitle=sec.architecture?`${sec.architecture} (${archList.length})`:`Enterprise Architecture Assignments (${archList.length})`
    const migTitle=sec.migrations?`${sec.migrations} (${migList.length})`:`Multi-Wave Migration Projects (${migList.length})`
    const cfgTitle=sec.configReviews?`${sec.configReviews} (${cfgList.length})`:`Advanced Flawed Configuration Reviews (${cfgList.length})`
    const pyTitle=sec.pythonProjects?fmtCount(sec.pythonProjects,pyLabs.length):`Offline Python Automation Suites (${pyLabs.length})`
    work.innerHTML=`<section id="academy-arch-assignments"><article><h2>${esc(archTitle)}</h2>
      <p>${esc(sec.architectureHint||'Design HLD/LLD blueprints, failure domains, and IPAM summarization before expanding the reference checklist.')}</p>${archHtml}</article></section>
      <section id="academy-migration-projects"><article><h2>${esc(migTitle)}</h2>
      <p>${esc(sec.migrationsHint||'Execute phased migrations with zero-guess cutover gates and deterministic rollback deadlines.')}</p>${migHtml}</article></section>
      <section id="academy-config-reviews"><article><h2>${esc(cfgTitle)}</h2>
      <p>${esc(sec.configReviewsHint||'Identify every hidden production defect in the proposed config before revealing corrections and rollbacks.')}</p>${cfgHtml}</article></section>
      <section id="academy-python-projects"><article><h2>${esc(pyTitle)}</h2>
      <p>${esc(sec.pythonProjectsHint||'Downloadable Python 3.11+ stdlib-only projects with synthetic fixtures and unit tests:')}</p>
      <p>${pyLabs.map(([dir,lblTxt,py,js,testPy])=>`<a class="btn" href="${dir}README.md" download>${esc(lblTxt)} (README)</a> <a class="btn" href="${dir}${py}" download>${esc(py)}</a> <a class="btn" href="${dir}${js}" download>${esc(js)}</a>${testPy?` <a class="btn" href="${dir}${testPy}" download>${esc(testPy)}</a>`:''}`).join(' ')}</p></article></section>`
    return
  }
  if(track==='cases'){
    const rows=state.topicEntries.filter(e=>e.topic.expected)
    work.innerHTML=`<label>Domain <select id="domain"><option value="">All</option>${state.vendors.map(v=>`<option value="${esc(v.id)}">${esc(v.name)}</option>`).join('')}</select></label>
      <label><input type="checkbox" id="design"> Whiteboard only</label>
      <label><input type="checkbox" id="open-only"> Unfinished</label>
      <input type="search" id="case-search" placeholder="Find a symptom" aria-label="Find a symptom">
      <div id="results"></div>`
    function list(){
      const query=$('#case-search').value.trim().toLowerCase()
      const found=rows.filter(e=>(!$('#domain').value||$('#domain').value===e.vendor.id)
        &&(!$('#design').checked||e.topic.designBrief)
        &&(!$('#open-only').checked||!state.completed.has(e.key))
        &&e.searchFields.some(f=>f.text.toLowerCase().includes(query)))
      $('#results').innerHTML=`<p role="status">${found.length} / ${rows.length}</p>`+found.map(e=>
        `<article><small>${esc(e.vendor.name)} · ${esc(e.topic.studyTime)} ${state.completed.has(e.key)?'✓':''}</small>
        <h3><a href="${esc(e.route)}">${esc(e.topic.title)}</a></h3>${esc($('#design').checked?e.topic.designBrief:e.topic.troubleshooting[0].symptom)}</article>`).join('')
    }
    work.oninput=list
    list()
    return
  }
  if(track==='career'){
    work.innerHTML=window.renderCareerPaths(state,records,esc)+`<article><h2>Readiness by skill</h2>Self-rated at 2 or higher / available prompts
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
        const saved=new Map(Object.keys(updates).map(k=>[k,localStorage.getItem(k)]))
        const changed=[]
        try {
          for(const [k,v] of Object.entries(updates)){
            localStorage.setItem(k,JSON.stringify(v))
            changed.push(k)
          }
        }catch(error){
          for(const k of changed.reverse()){
            if(saved.get(k)===null)localStorage.removeItem(k)
            else localStorage.setItem(k,saved.get(k))
          }
          throw error
        }
        reload()
      }catch{$('#notice').textContent='Import failed. Check file version, content and storage space.'}
    }
    return
  }
  function valid(id,v){
    if(id.startsWith('field:'))return typeof v==='string'&&FIELD_REVIEWS.some(row=>'field:'+row[0]===id)
    if(id.startsWith('panel:'))return typeof v==='string' && window.INTERVIEW_PANELS.some(p=>Array.from({length:5},(_,i)=>'panel:'+p.id+':'+i).includes(id))
    if(id.startsWith('cisco5a:'))return typeof v==='string'
    if(id.startsWith('topic:'))return state.topicByKey.has(id.slice(6))&&typeof v==='string'
    if(id.startsWith('proj:'))return typeof v==='string'&&[...(window.ARCHITECTURE_ASSIGNMENTS||[]),...(window.MIGRATION_PROJECTS||[]),...(window.CONFIG_REVIEWS||[])].some(x=>'proj:'+x.id===id)
    if(id.startsWith('panadv:'))return typeof v==='string'&&(window.PAN_ADVANCED_EXERCISES||[]).some(x=>'panadv:'+x.id===id)
    if(/^(career|notes?\d+|pan\d+|weeks\d+)$/.test(id))return typeof v==='string'
    if(/^done(pan|weeks)\d+$/.test(id))return typeof v==='boolean'
    if(id==='hours')return [8,16,24].includes(v)
    if(id==='competency_matrix')return Boolean(v&&typeof v==='object'&&!Array.isArray(v)&&Object.values(v).every(r=>r&&typeof r==='object'&&!Array.isArray(r)&&Object.values(r).every(x=>typeof x==='boolean')))
    if(id==='history')return Array.isArray(v)&&v.every(x=>typeof x==='string')
    return /^q\d+$/.test(id)&&[0,1,2,3].includes(v?.score)&&Number.isFinite(v.due)
  }
  if(track==='quiz'){
    const bank=window.DIAGNOSTICS
    const shuffle=items=>{
      for(let i=items.length-1;i>0;i--){
        const j=Math.floor(Math.random()*(i+1))
        ;[items[i],items[j]]=[items[j],items[i]]
      }
      return items
    }
    work.innerHTML=`<p>One point per correct choice. Each answer includes a worked explanation. Completed attempts appear in exam history.</p>
      <button id="sample">Random 10</button> <button id="complete">All ${bank.length}</button>
      <div id="question"></div><details><summary>Exam history</summary><p id="history"></p></details>`
    const previous=()=>$('#history').textContent=(records.history||[]).join('\n')||'No completed attempts.'
    previous()
    function run(count){
      const rows=shuffle([...bank]).slice(0,count)
      const wrong=[]
      let n=0
      const question=$('#question')
      function advance(){
        if(n===rows.length){
          const result='Diagnostic quiz · '+(n-wrong.length)+'/'+n
          question.innerHTML=`<article><h2 tabindex="-1">${result}</h2>${wrong.map(e=>`<p><a href="${esc(e.route)}">${esc(e.topic.title)}</a></p>`).join('')}</article>`
          records.history=[new Date().toLocaleString()+' · '+result,...(records.history||[])]
          save()
          previous()
          $('#question h2').focus()
          return
        }
        const [id,prompt,answer,b,c,reason]=rows[n]
        const entry=state.topicEntries.find(e=>e.topic.id===id)
        const options=shuffle([answer,b,c])
        question.innerHTML=`<article><small>${n+1}/${count} · ${esc(entry.vendor.name)}</small>
          <h2 tabindex="-1">${esc(prompt)}</h2>
          ${options.map((label,i)=>`<p><button data-option="${i}">${esc(label)}</button></p>`).join('')}
          <div id="feedback" aria-live="polite"></div></article>`
        $('#question h2').focus()
        question.querySelectorAll('button').forEach(button=>button.onclick=()=>{
          const ok=options[button.dataset.option]===answer
          if(!ok)wrong.push(entry)
          question.querySelectorAll('button').forEach(el=>el.disabled=true)
          $('#feedback').innerHTML=`<h3 tabindex="-1">${ok?'Correct':'Review'} · ${esc(answer)}</h3><p>${esc(reason)}</p><button id="next-choice">${n+1===count?'Show score':'Next question'}</button>`
          $('#feedback h3').focus()
          $('#next-choice').onclick=()=>{n++;advance()}
        })
      }
      advance()
    }
    $('#sample').onclick=()=>run(10)
    $('#complete').onclick=()=>run(bank.length)
    return
  }
  if(track==='panels'){
    const panels=window.INTERVIEW_PANELS
    const pLoc=(p)=>(window.LEARNING_I18N&&window.LEARNING_I18N[state.lang]&&window.LEARNING_I18N[state.lang].interviewPanels&&window.LEARNING_I18N[state.lang].interviewPanels[p.id])||p
    work.innerHTML=`<p>Five rounds in English · 3 minutes to brief the panel, then 2 minutes per incident. Answers are self-rated. Changing tracks ends the current session.</p>
      <select aria-label="Interview" id="panel">${panels.map(p=>`<option value="${p.id}">${esc(pLoc(p).title||p.title)}</option>`).join('')}</select>
      <button id="begin">Begin interview</button><div id="round"></div><details><summary>Exam history</summary><p id="history"></p></details>`
    const history=()=>$('#history').textContent=(records.history||[]).join('\n')||'No completed interviews.'
    history()
    if(panels.some(p=>p.id===state.route.item))$('#panel').value=state.route.item
    let timer
    window.academyStop=()=>clearInterval(timer)
    $('#begin').onclick=()=>{
      const panel=panels.find(p=>p.id===$('#panel').value)
      const loc=pLoc(panel)
      const topics=panel.topics.map(id=>state.topicEntries.find(e=>e.topic.id===id)).filter(Boolean)
      const tasks=[[loc.brief||panel.brief,loc.answer||panel.answer],...topics.map(({topic:t})=>{
        const issue=t.troubleshooting[0]
        const clip=t.cliConfigs[1]||t.cliConfigs[0]
        return [(t.architectureDetails[0]?.detail||t.architectureDetails[0]||'')+'\n\n'+issue.symptom+'\n\nExplain your next test, expected evidence and recovery decision.',
          [issue.causes[0],clip?clip.code:'',t.expected,t.labExercise.steps.at(-1)].join('\n\n')]
      })]
      $('#panel').disabled=true
      $('#begin').hidden=true
      let n=0
      const scores=[]
      function next(){
        clearInterval(timer)
        const round=$('#round')
        if(n===tasks.length){
          const result=panel.title+' · '+scores.reduce((a,b)=>a+b,0)+'/15 · '+scores.join(' / ')
          records.history=[new Date().toLocaleString()+' · '+result,...(records.history||[])]
          save()
          history()
          round.innerHTML=`<article><h2 tabindex="-1">${esc(result)}</h2>Review the four cases${topics.map((e,i)=>`<p>${scores[i+1]}/3 · <a href="${esc(e.route)}">${esc(e.topic.title)}</a></p>`).join('')}</article>`
          $('#panel').disabled=false
          $('#begin').hidden=false
          $('#round h2').focus()
          return
        }
        round.innerHTML=`<article><h2 tabindex="-1">Round ${n+1} / 5</h2><p>${esc(tasks[n][0])}</p>
          <strong id="remaining"></strong>${note('panel:'+panel.id+':'+n)}
          <button id="compare">Compare answer</button><div id="guide" hidden>
          <p>${esc(tasks[n][1])}</p><p>One point each for a defensible decision, specific evidence and a safe recovery plan.</p>
          ${[0,1,2,3].map(i=>`<button data-mark="${i}">${i} / 3</button>`).join('')}</div></article>`
        $('#round h2').focus()
        const end=Date.now()+(n?120000:180000)
        function reveal(){
          clearInterval(timer)
          $('#compare').hidden=true
          $('#guide').hidden=false
          $('[data-mark]').focus()
        }
        const tick=()=>{
          const remaining=Math.max(0,Math.ceil((end-Date.now())/1000))
          $('#remaining').textContent=remaining+' s'
          if(!remaining)reveal()
        }
        $('#compare').onclick=reveal
        round.querySelectorAll('[data-mark]').forEach(b=>b.onclick=()=>{
          scores.push(+b.dataset.mark)
          n++
          next()
        })
        timer=setInterval(tick,250)
        tick()
      }
      next()
    }
    return
  }
  if(track!=='role'){
    const pan=track==='pan', rows=pan?window.PAN_PATH:window.WEEKS
    const byId=new Map(state.topicEntries.map(e=>[e.topic.id,e]))
    const links=row=>row.readings.map(id=>byId.get(id)).map(e=>`<li><a href="${esc(e.route)}">${esc(e.topic.title)}</a> · ${esc(e.topic.studyTime)}</li>`).join('')
    const readings=state.topicEntries.filter(e=>e.vendor.id==='palo-alto')
    work.innerHTML=`<p>${pan?'Days 1–7 · intensive bootcamp. Continue through day '+rows.length+' for advanced practice. Pair with the Palo Alto vendor lessons.':'Hours per week <select aria-label="Hours per week" id="hours">'+[8,16,24].map(h=>`<option ${h===(records.hours||16)?'selected':''}>${h}</option>`).join('')+'</select> <span id="budget"></span>'}</p>
    <p>Use isolated, authorized labs only. Snapshot first and restore after testing. Examples have not been tested on vendor appliances.</p>
    ${pan?`<details><summary>Companion lessons · ${readings.length}</summary>${readings.map(e=>`<p><a href="${esc(e.route)}">${esc(e.topic.title)}</a></p>`).join('')}</details>`:''}
    <p id="count"></p>${rows.map((r,i)=>`<details><summary>${pan?'Day':'Week'} ${i+1} · ${esc(r.title)}</summary>
      <p>${esc(r.lesson)}</p><a href="${esc(r.source)}">Reference ↗</a>
      <h3>Related cases</h3><ol>${links(r)}</ol>
      <h3>Practice</h3><p>${esc(r.task)}</p>
      ${pan?'':`<h3>Weekly assessment</h3><p>${esc(r.deliverable)}</p><a href="#/academy/panels/${esc(r.panel)}">Open mock · ${esc(window.INTERVIEW_PANELS.find(p=>p.id===r.panel).title)}</a>`}
      <details><summary>Acceptance criteria</summary><p>${esc(r.check)}</p></details>
      ${note(track+i)}<label><input type="checkbox" data-done="done${track+i}" ${records['done'+track+i]?'checked':''}> Verified</label></details>`).join('')}${pan && Array.isArray(window.PAN_ADVANCED_EXERCISES) ? `<section id="pan-advanced-missions"><article><h2>PAN-OS Extended Missions (31–45)</h2><p>Interconnected enterprise labs pairing with the 15 advanced Palo Alto lessons. Use isolated labs only.</p>${(()=>{
        const panAdvOv=(window.LEARNING_I18N&&window.LEARNING_I18N[state.lang]&&window.LEARNING_I18N[state.lang].panAdvancedExercises)||[]
        return window.PAN_ADVANCED_EXERCISES.map((m,mi)=>{
          const ov=panAdvOv[mi]||{}
          const linked=byId.get(m.targetTopicId)
          return `<details><summary>${esc(ov.title||m.title)} · <small>${esc(m.prerequisiteDays)}</small></summary>
            <p><strong>Scenario:</strong> ${esc(ov.businessScenario||m.businessScenario)}</p>
            <p><strong>Topology:</strong> ${esc(ov.topology||m.topology)}</p>
            ${linked?`<p><strong>Target Lesson:</strong> <a href="${esc(linked.route)}">${esc(linked.topic.title)}</a></p>`:''}
            <ol>${(ov.guiAndCliSteps||m.guiAndCliSteps||[]).map(st=>`<li>${esc(st)}</li>`).join('')}</ol>
            <pre class="cli-pre" style="white-space:pre-wrap;overflow-wrap:anywhere"><code>${esc((m.verificationCmds||[]).join('\n'))}</code></pre>
            <p><strong>Expected (Simulated):</strong> ${esc(ov.expectedSimulated||m.expectedSimulated)}</p>
            <p><strong>Rollback Gate:</strong> ${esc(ov.rollbackGate||m.rollbackGate)}</p>
            ${note('panadv:'+m.id)}</details>`
        }).join('')
      })()}</article></section>` : ''}`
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
    if(/^\d+$/.test(state.route.item)){
      const group=work.querySelectorAll(':scope > details')[Number(state.route.item)+(pan?1:0)]
      if(group){
        group.open=true
        requestAnimationFrame(()=>group.querySelector('summary').focus())
      }
    }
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
  if(/^\d+$/.test(state.route.item)&&deck[Number(state.route.item)]){
    index=Number(state.route.item)
    show()
  }
}
