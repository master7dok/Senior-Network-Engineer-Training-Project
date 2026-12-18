// Domain-specific review criteria and practice cases. Questions retain their original drill IDs.
window.FT_INTERVIEWS = [
 ['FortiOS fundamentals','ft-size ft-trial ft-admin ft-clock ft-relay fortios-spu-np7-offload forti-b3-np7-proxy-flow-2gb-limits',
 'Can you separate a platform limit from an access, acceleration or licensing problem?','Avoid sizing from the largest throughput figure. Record enabled profiles, traffic mix, model, build, and the surviving node budget.'],
 ['Firewall policies','ft-r-order ft-r-ipv6 ft-r-identity ft-r-local ft-r-isdb ft-r-session',
 'Can you reconstruct the first eligible policy and distinguish local termination from transit?','A displayed policy ID is not a sequence number. Include address family, ingress, actual egress, group membership and fresh-session evidence.'],
 ['NAT','ft-r-pool ft-r-reflect ft-r-overlap ft-r-exempt forti-central-snat forti-vip-publish',
 'Can you name the addresses visible to host, firewall, server and upstream peer in both directions?','Treating a successful translation as proof of return routing hides hairpin and overlapping-space failures. Draw the reverse tuple.'],
 ['Routing','ft-r-ecmp ft-r-pbr ft-r-ospf ft-r-bgp ft-r-vrf ft-r-pim fg-route-leak',
 'Can you identify the table, eligible next hop and actual forwarding result?','A route learned by BGP may never reach the forwarding table. Check recursion and policy routing before changing preferences.'],
 ['VPN','ftw-ike ftw-selectors ftw-mtu ftw-remote fg-ipsec-rekey ipsec-remote-access-fortios76 forti-b3-sslvpn-ikev2-tcp443-migration forti-b3-forticlient-ems-ikev2-rollout',
 'Can you separate negotiation, selector, routing and packet-size failures?','A live IKE SA says little about an application tuple. Compare child counters and a small versus large response.'],
 ['SD-WAN','ftw-advpn ftw-zones ftw-quality ftw-cost ftw-brownout ftw-distribution ftw-wan-wave fg-sla-return fortinet-sdwan-advpn2 forti-b3-sdwan-active-passive-sla forti-b3-sdwan-app-steering-dns-isdb forti-b3-advpn2-brownout-asymmetry',
 'Can you justify member eligibility and selection before proposing a different strategy?','A probe can end before the impaired network. Use a representative endpoint and fresh flow, then verify the reply.'],
 ['HA','ftw-election ftw-heartbeat ftw-cluster-mode ftw-sync ftw-fgsp fg-fgcp-udp fortinet-fgcp-ha forti-b3-fgcp-upgrade-maintenance-deep forti-b3-fgcp-splitbrain-debug forti-b3-fgsp-vs-virtual-clustering',
 'Can you predict who forwards, which state survives and what must reconnect?','Configuration checksums cannot demonstrate session pickup. Track application success during separate link and appliance tests.'],
 ['Security profiles','ft-tls ft-content ft-ratings ft-ips ft-fabric fortios-policy-inspection-ztna forti-b3-ztna-agentless-vs-ikev2',
 'Can you explain what the engine can actually see and which verdict enforced the decision?','A forwarding grant may precede a later security action. Correlate with the exact profile, definition version and inspection depth.'],
 ['VDOMs','ftc-mgmt ftc-quota ftc-vlink forti-vdom-path',
 'Can you maintain tenant isolation through a shared service path?','Prove each routing context, policy boundary and management responsibility independently. Include resource contention.'],
 ['FortiManager','ftc-adom ftc-preview ftc-workflow ftc-ztp fm-revision-drift fm-object-conflict fm-interface-map fm-adom-restore fm-workspace-lock fm-install-scope fortimanager-fortianalyzer forti-b3-fmg-adom-upgrade-matrix forti-b3-fmg-workspace-locking-install forti-b3-fmg-drift-revision-recovery',
 'Can you explain how approved intent becomes running configuration on a named target?','Do not equate retrieval with policy import. Compare device database, package preview, per-device mappings and installed revision.'],
 ['FortiAnalyzer','ftc-intake ftc-storage ftc-soc forti-b3-faz-ingestion-retention-sizing forti-b3-faz-event-handlers-siem-soc',
 'Can you distinguish ingestion, indexing, retention and forwarding failures?','A blank dashboard may reflect ADOM, time range or archive scope. Find the original event before increasing storage.'],
 ['FortiSwitch','ftc-switch-owner ftc-mclag ftc-desk',
 'Can you preserve controller reachability, loop prevention and endpoint authorization through a cutover?','Separate native management access from tagged user services and prove each physical failure path.'],
 ['FortiAP','ftc-ssid-path ftc-enterprise-roam',
 'Can you locate the client VLAN and first gateway after association?','An association is insufficient. Verify authentication, DHCP, policy, RF quality and continuity while roaming.'],
 ['ZTNA and SASE','ft-spa',
 'Can you trace identity, posture and resource-level authorization?','A valid IdP response alone cannot establish current device posture. Include withdrawal and connector failure in the pilot.'],
 ['Cloud security','ft-aws ft-azure ftw-cloud',
 'Can you align provider constructs, flow affinity and guest policy?','Cloud reachability changes can precede guest convergence. Compare both effective route tables and backend health over time.'],
 ['OT security','ftc-ot-visibility ftc-plant ftc-plant-restore',
 'Can you preserve local production and safety approval while containing enterprise exposure?','Avoid active discovery against operating machinery. Use passive evidence, a process owner and an independent abort path.'],
 ['Automation','ft-delta ft-facts ft-hcl fg-api-vdom',
 'Can you refuse an incomplete inventory, bound retries and prove the second run is safe?','Check scope, pagination and configuration ownership before interpreting a missing object as permission to delete it.'],
 ['Troubleshooting','ft-cpu ft-memory fg-debug-fastpath fortigate-cli-troubleshooting',
 'Can you propose two plausible causes and the least disruptive test that separates them?','Absence of debug output alone cannot establish packet loss. Confirm direction, offload, filter context and capture point.'],
 ['Architecture','ft-project-hq ft-project-wan ft-project-plant',
 'Can you defend a trade-off under a single failure and present a low-level acceptance test?','Redundant equipment may share power, carrier ducts or management dependencies. Identify the first shared failure domain.'],
 ['Production change management','ft-upgrade ftw-ha-release',
 'Can you make a go or no-go decision with a named owner and enough time to recover?','Reserve recovery time before allocating the implementation budget. A successful boot cannot replace service acceptance.']
]
window.renderFortinetInterview=(work,find,esc,link)=>{
 const domain=work.querySelector('#ft-domain'),level=work.querySelector('#ft-level')
 const bank=work.querySelector('#ft-bank')
 domain.innerHTML=FT_INTERVIEWS.map(([name],i)=>'<option value="'+i+'">'+esc(name)+'</option>').join('')
 function draw(){
  const [,ids,goal,trap]=FT_INTERVIEWS[domain.selectedIndex]
  const groups=ids.split(' ').map(id=>{
    const e=find(id),t=e.topic
    const qs=t.interviewQA.filter(q=>!level.value||(q.difficulty||t.level)===level.value)
    if(!qs.length)return ''
    return `<h3>${link(e)}</h3>
      ${qs.map(q=>`<details><summary>${esc(q.difficulty||t.level)} · ${esc(q.q)}</summary><p>${esc(q.a)}</p></details>`).join('')}
      <details><summary>Follow-up case · explain and defend your decision</summary>
      <p>${esc(t.overview)}</p><p>${esc(t.troubleshooting[0].symptom)}</p>
      <details><summary>Evidence and reasoning</summary><p>${esc(t.troubleshooting[0].causes.join(' '))}</p><p>${esc(t.troubleshooting[0].resolution.join(' '))}</p></details></details>`
  }).join('')
  bank.innerHTML='<p><b>Evaluation</b> · '+esc(goal)+'</p><p><b>Common mistake</b> · '+esc(trap)+'</p>'+(groups||'<p>No prompts at this level in the selected domain. Select all levels.</p>')
 }
 domain.onchange=level.onchange=draw
 draw()
}
