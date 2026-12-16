// Each case is also the source of one new lesson. No separate copy of the answers.
window.PHASE_CASES = [
  {
    "topic": "cat-spare-matrix",
    "title": "Reject an incompatible cold spare before a plant outage",
    "platform": "Cisco C9200L-48P-4G · IOS XE 17.12 candidate, hardware data sheet only",
    "source": "https://www.cisco.com/c/en/us/products/collateral/switches/catalyst-9200-series-switches/nb-06-cat9200-ser-data-sheet-cte-en.html",
    "status": "Reference reviewed · simulated evidence · confirm exact image, entitlements and interface support before lab use",
    "risk": "High · live stacking can reload a member or change ownership. Keep the spare electrically isolated.",
    "impact": "One packing cell runs on one remaining access switch. The replacement team has a 25-minute window.",
    "topology": "Scanners → surviving C9200L → distribution. Spare in staging.",
    "symptoms": "The inventory portal lists two Catalyst 9200 family devices as interchangeable.",
    "config": "Required: C9200L stack, matched license and image\nReceived: C9200-48P, modular uplinks, C9200 stack kit",
    "output": "Inventory diff | installed C9200L-48P-4G | spare C9200-48P\nStaging | two distinct stacking kit part numbers",
    "flow": "The front-panel uplink does not form the stack fabric. An operational uplink cannot prove compatibility with the member interconnect.",
    "hypotheses": "Wrong stacking family, missing kit, incompatible image or incorrect provisioned number.",
    "workflow": "Read the chassis PID from physical labels and inventory. Compare stacking support rows before checking train, license, port numbering, power and PoE budget. Compare both ends of each cable with the bill of materials.",
    "cause": "The C9200L group uses StackWise-80. This modular C9200 spare is outside its supported member set. A software upgrade cannot change the hardware family.",
    "fix": "Stage a supported like-for-like L model and C9200L-STACK-KIT, align image and license offline, then rehearse numbering and ring closure on a separate pair.",
    "rollback": "Abort before cabling on any mismatch. Preserve the surviving member and saved port map. Keep independent access to management.",
    "validate": "Require expected serial-to-member mapping and redundant stack links. Power a test endpoint and measure DHCP and application recovery after one approved test link loss.",
    "prevent": "Procure by exact PID, kit, image, license and power envelope. Review substitutions before dispatch.",
    "questions": "Why reject the modular 9200 when its software matches? What could still fail after the spare joins?",
    "qa": [
      [
        "Why reject the modular 9200 when its software matches?",
        "Image parity cannot create a supported stacking combination. Check family membership before staging software."
      ],
      [
        "What could still fail after the spare joins?",
        "Wrong numbering can attach the wrong interface configuration. Validate port identity, PoE and the endpoint transaction."
      ]
    ],
    "verify": "show inventory\nshow version\nshow switch",
    "design": "Select one spare per compatible pool for three factories. Include transit time and the cost of operating without redundancy."
  },
  {
    "topic": "cat-supervisor-budget",
    "title": "Quantify a 9400 line-card bottleneck before replacing optics",
    "platform": "Cisco Catalyst 9400 SUP-1 versus SUP-2XL · IOS XE 17.12 candidate, hardware architecture only",
    "source": "https://www.cisco.com/c/en/us/products/collateral/switches/catalyst-9400-series-switches/nb-06-cat9400-architecture-cte-en.html",
    "status": "Reference reviewed · simulated evidence · confirm exact image, entitlements and interface support before lab use",
    "risk": "High · supervisor or line-card replacement requires a separately approved outage.",
    "impact": "A historian misses samples during camera backups. Replacing two clean uplink optics made no difference.",
    "topology": "Cameras and historians → 9400 access cards → centralized forwarding → recorder",
    "symptoms": "Loss appears only with concurrent senders. Optical receive power remains steady.",
    "config": "Lab capacity model only, not product ratings\nOffered 8 × 10 Gb/s | tested slot budget 48 Gb/s | recorder bundle 100 Gb/s",
    "output": "Same card: goodput plateaus near 47 Gb/s\nSplit across two independent test slots: 77 Gb/s\nFCS delta 0 | receiver CPU 34%",
    "flow": "Ingress ports share paths toward the supervisor forwarding complex. Compare the card path, switching resources and final output queues independently.",
    "hypotheses": "Optical errors, a hot bundle member, shared slot bandwidth or recorder backpressure.",
    "workflow": "Compute 80/48 = 1.67 offered to available. Hold packet size and destination constant. Measure each member, discard direction and receiver counters. Repeat after moving half the sources to a validated independent path.",
    "cause": "The modeled card path saturates first. SUP-1 uses UADP 2.0 XL while SUP-2XL uses UADP 3.0sec. Neither name alone specifies usable bandwidth for a given installed card.",
    "fix": "Reschedule backups and distribute sources across validated slots. Confirm chassis, card, supervisor and software support as a set before budgeting a replacement.",
    "rollback": "Move one labeled group back at a time if loss migrates. Restore the original backup cap and patch schedule.",
    "validate": "Run the same simultaneous load for two backup periods. Demand no missed historian samples and record per-slot headroom under failover.",
    "prevent": "Keep a capacity worksheet per slot and direction with sustained loads and burst measurements.",
    "questions": "Why can a 100G bundle still lose an 80G aggregate? Does moving a line card prove an ASIC defect?",
    "qa": [
      [
        "Why can a 100G bundle still lose an 80G aggregate?",
        "The limiting resource may be upstream of the bundle, or hashing may overload one component. Compare placement and member counters."
      ],
      [
        "Does moving a line card prove an ASIC defect?",
        "It changes locality and load. Repeat controlled placement tests and compare documented capacity before attributing a defect."
      ]
    ],
    "verify": "show module\nshow inventory\nshow interfaces counters errors",
    "design": "Allocate independent paths for two historian feeds under a single card loss. Show the remaining bandwidth."
  },
  {
    "topic": "cat9600-forwarding-contract",
    "title": "Requalify forwarding assumptions after a 9600 supervisor change",
    "platform": "Cisco Catalyst 9600 SUP-2 · IOS XE 17.12 candidate, supervisor architecture only",
    "source": "https://www.cisco.com/c/en/us/products/collateral/switches/catalyst-9600-series-switches/nb-06-cat9600-architecture-cte-en.html",
    "status": "Reference reviewed · simulated evidence · confirm exact image, entitlements and interface support before lab use",
    "risk": "High · migration may change hardware resource allocation and diagnostic visibility.",
    "impact": "A core refresh fails acceptance because the old ASIC monitoring dashboard reports zero entries.",
    "topology": "Dual distribution peers → 9600 chassis → service edge",
    "symptoms": "Management pings succeed. The cutover owner cannot confirm service VRF forwarding.",
    "config": "Collector profile = legacy UADP schema\nTarget = C9600X-SUP-2\nAcceptance prefixes = 192.0.2.0/24 and 2001:db8:40::/64",
    "output": "Collector: unknown ASIC fields → default 0\nIPv4 test 100/100 | IPv6 test 100/100\nRoute present, next hop resolved, physical egress counter increasing",
    "flow": "The centralized supervisor hosts forwarding silicon. SUP-2 uses Cisco Silicon One. A parser written for an earlier UADP pipeline may lose visibility even with a healthy data path.",
    "hypotheses": "Missing routes, unresolved adjacency, unsupported telemetry path or forwarding capacity exhaustion.",
    "workflow": "Match supervisor PID and image. Inspect raw collector errors before aggregating. Compare a known route, adjacency and physical egress with a uniquely tagged test flow for each family and VRF. Include an intentionally unreachable destination.",
    "cause": "The collector silently converted a missing field to zero. The two test routes work, but remaining table capacity is still unproven.",
    "fix": "Represent missing readings as unknown. Validate a supported per-platform resource source against known changes on a lab chassis. Hold further rollout until headroom is measurable.",
    "rollback": "Restore the previous monitoring profile on old hardware only. If observability is an acceptance gate, return traffic to the qualified former core before the window expires.",
    "validate": "Verify a deliberate collector failure raises a data-quality alarm. Check dual-stack flows, negative control, agreed scale margin and standby readiness.",
    "prevent": "Version telemetry schemas by PID and image. Require a raw fixture and an unknown-field test for every upgrade.",
    "questions": "Can you sign off this core with two successful pings? Why keep unknown distinct from zero occupancy?",
    "qa": [
      [
        "Can you sign off this core with two successful pings?",
        "No. They sample reachability only. Prove service paths, redundancy, resource margins and monitoring failure behavior."
      ],
      [
        "Why keep unknown distinct from zero occupancy?",
        "Zero implies measured free resources. Unknown means the capacity decision lacks evidence and should block automatic acceptance."
      ]
    ],
    "verify": "show inventory\nshow module\nshow version",
    "design": "Define a go/no-go matrix for a core with overlapping VRFs, IPv6 and per-site exceptions."
  },
  {
    "topic": "cat-cpu-policer",
    "title": "Separate CPU policing from process saturation",
    "platform": "Cisco Catalyst 9300 · IOS XE 26.x.x monitoring syntax, member 1",
    "source": "https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/26-x/configuration_guide/sec/b_26x_sec_9300_cg/configuring_control_plane_policing/r_monitoring_copp.html",
    "status": "Reference reviewed · simulated evidence · confirm exact image, entitlements and interface support before lab use",
    "risk": "Read-only measurements. Raising a shared policer can starve other control traffic.",
    "impact": "New handhelds intermittently fail to resolve the gateway. Established routed sessions carry on.",
    "topology": "Aruba APs → access VLAN → C9300 gateway → ERP",
    "symptoms": "Incident coincides with synchronized client recovery. Five-minute process CPU looks low.",
    "config": "System control-plane policy retained\nSample the same member and queue twice, 10 seconds apart",
    "output": "CPU total 24% → 29%\nARP-related queue drops 120 → 2120\nClient capture: three unanswered ARP requests then reply\nEstablished TCP ACKs continuous",
    "flow": "Resolved traffic can stay in hardware while requests requiring local processing compete for CPU admission. Hardware policing happens before a process can consume the packet.",
    "hypotheses": "Queue policing, a busy process, DAI rejection, or radio loss before wired ingress.",
    "workflow": "Correlate a client request with wired ingress. Compare DAI counters and queue-to-policer mapping on this image. Compute 200 drops/s from the interval, then repeat during a staggered join. Check whether other queues share that policer.",
    "cause": "The synchronized recovery burst exceeded shared punt admission. Low process CPU did not rule out earlier drops. A cumulative count alone would not establish causality.",
    "fix": "Stagger AP recovery in the test group. Isolate excessive sources and review broadcast domain size. Preserve platform policing while collecting a load profile.",
    "rollback": "Return to the last approved recovery schedule if endpoint recovery worsens. Stop test joins immediately if routing peers flap.",
    "validate": "Repeat with the same client count. Compare resolution p95 and drop deltas with idle values. Confirm routing adjacencies remain stable.",
    "prevent": "Record baselines by member and class, counter reset time and client join rate.",
    "questions": "Why could show policy-map control-plane look quiet during loss? Can you attribute every policer drop to one handset?",
    "qa": [
      [
        "Why could show policy-map control-plane look quiet during loss?",
        "Policy display may not reflect hardware queue activity. Correlate FED deltas with ingress captures and local service outcomes."
      ],
      [
        "Can you attribute every policer drop to one handset?",
        "No. Resolve the queue mapping and competing sources. A shared policer aggregates traffic."
      ]
    ],
    "verify": "show policy-map control-plane\nshow platform hardware fed switch 1 qos queue stats internal cpu policer"
  },
  {
    "topic": "cat-ra-trust",
    "title": "Trace a missing IPv6 default router after edge hardening",
    "platform": "Cisco Catalyst 9300 · IOS XE 17.12.x · IPv6 first-hop security",
    "source": "https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-12/configuration_guide/sec/b_1712_sec_9300_cg/configuring_ipv6_first_hop_security.html",
    "status": "Reference reviewed · simulated evidence · confirm exact image, entitlements and interface support before lab use",
    "risk": "High · misclassification can remove IPv6 service. Stage with console access and one isolated VLAN.",
    "impact": "Dual-stack shop-floor terminals pause on every application reconnect. IPv4 tests look healthy.",
    "topology": "IPv6 router → Gi1/0/24 → VLAN 120 → Gi1/0/7 → client",
    "symptoms": "New terminals have only link-local IPv6 addresses. Older clients fail later as previous lifetimes expire.",
    "config": "! Isolated access ports in VLAN 120, trusted router on port 24\nipv6 nd raguard policy ENDPOINT\n device-role host\n exit\nipv6 nd raguard policy ROUTER\n device-role router\n exit\ninterface GigabitEthernet1/0/7\n ipv6 nd raguard attach-policy ENDPOINT\n exit\ninterface GigabitEthernet1/0/24\n ipv6 nd raguard attach-policy ROUTER",
    "output": "Failed clone: Gi1/0/24 attached ENDPOINT\nRouter side: type 133 RS then 134 RA, lifetime 1800, autonomous /64\nClient side: RS seen, RA absent",
    "flow": "An RA enters on the router-facing port. Ingress role matters even when the recipient is on a correctly protected endpoint port. Hosts use the advertised router lifetime for default-router selection.",
    "hypotheses": "Router suppression, VLAN mismatch, incorrect RA Guard role or a zero lifetime.",
    "workflow": "Verify a single L2 domain with bidirectional unicast. Compare ICMPv6 types 133 and 134 on each side and inspect lifetime. Diff the two port roles. Reproduce the failed attachment only in the isolated clone.",
    "cause": "A bulk host template covered the legitimate router port. The nonzero lifetime was never delivered to clients.",
    "fix": "Assign the router role only to the verified uplink in the clean configuration shown. Keep endpoint protection. Reconnect one disposable client.",
    "rollback": "If another VLAN or endpoint receives unintended advertisements, return to the saved per-interface policy map and isolate the pilot.",
    "validate": "Require a usable address, a default route via the expected link-local router and a successful IPv6 application request. Confirm the endpoint port still has its host policy.",
    "prevent": "Bind template selection to an approved topology role. Include a fresh client and a renewal case in each rollout.",
    "questions": "Why does an IPv4 lease hide this regression? Would a DHCPv6 address prove a default router exists?",
    "qa": [
      [
        "Why does an IPv4 lease hide this regression?",
        "IPv4 configuration is independent. Check IPv6 router discovery directly and force the test application to use IPv6."
      ],
      [
        "Would a DHCPv6 address prove a default router exists?",
        "No. Inspect the router list, RA lifetime and actual IPv6 route separately."
      ]
    ],
    "verify": "show running-config interface GigabitEthernet1/0/24\nshow running-config interface GigabitEthernet1/0/7"
  },
  {
    "topic": "cat-ssm-source",
    "title": "Restore a single source-specific multicast feed",
    "platform": "Cisco Catalyst 9300 · IOS XE 17.12.x · PIM and IGMPv3",
    "source": "https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-12/configuration_guide/ip_mcast_rtng/b_1712_ip_mcast_rtng_9300_cg.pdf",
    "status": "Reference reviewed · simulated evidence · confirm exact image, entitlements and interface support before lab use",
    "risk": "High · multicast changes can replicate unwanted traffic. Use a rate-limited isolated stream.",
    "impact": "Only the new quality camera is missing from an industrial recorder. The old stream still appears.",
    "topology": "Source VLAN 110 → routed C9300 → VLAN 120 → Aruba access → recorder",
    "symptoms": "Both sources are reachable by unicast. The recorder displays no packets from 192.0.2.21.",
    "config": "! Disposable L3 switch, VLANs created and active, routing entitlement required\nip routing\nip multicast-routing\nip pim ssm default\ninterface Vlan110\n ip address 192.0.2.1 255.255.255.0\n ip pim sparse-mode\n exit\ninterface Vlan120\n ip address 198.51.100.1 255.255.255.0\n ip pim sparse-mode\n ip igmp version 3",
    "output": "IGMPv3 report: INCLUDE {192.0.2.20} group 232.1.1.10\nIngress: .21 → 232.1.1.10 UDP/5000\n(.20,G) outgoing Vlan120 | (.21,G) no interested receiver",
    "flow": "An SSM receiver requests a specific source and group. The last-hop router needs interest in that pair and a valid reverse path toward the source. Access snooping then constrains delivery to receiver ports.",
    "hypotheses": "Stale receiver filter, failed reverse path, absent PIM on the SVI or an access snooping issue.",
    "workflow": "Use /24 hosts .20 and .21 on VLAN 110 and 198.51.100.10 on VLAN 120 with their SVI gateways. Send a low-rate stream with TTL 8. Compare source, group and IGMPv3 record before inspecting RPF, output interface and access membership.",
    "cause": "The recorder profile retained the old source in its INCLUDE list. Changing the group alone cannot repair source selection.",
    "fix": "Join (.21,232.1.1.10) from a test receiver. Verify delivery before updating the recorder and retiring the former subscription.",
    "rollback": "Restore the saved .20 subscription and source if sequence gaps persist. Remove test joins, senders and disposable VLANs.",
    "validate": "Check increasing packet counts on the intended pair and recorder sequence continuity. A non-member access port should receive no steady stream under confirmed snooping.",
    "prevent": "Manage source and group together in migration manifests. Test IGMP version and querier continuity across vendors.",
    "questions": "Would adding an RP fix this default SSM group? How do you isolate an access-layer fault after the join?",
    "qa": [
      [
        "Would adding an RP fix this default SSM group?",
        "SSM builds source-specific state. Check the requested source and reverse path instead of introducing a rendezvous point."
      ],
      [
        "How do you isolate an access-layer fault after the join?",
        "Compare routed output increments with access uplink packets and per-port membership. A correct outgoing interface does not prove delivery to the recorder."
      ]
    ],
    "verify": "show ip pim interface\nshow ip igmp groups\nshow ip rpf 192.0.2.21\nshow ip mroute 232.1.1.10",
    "design": "Plan a source renumbering with parallel joins and a maximum duplicate-stream budget.",
    "protocol": "https://www.rfc-editor.org/rfc/rfc4607.html"
  },
  {
    "topic": "cat-vrf-handoff",
    "title": "Prove VRF-Lite isolation across a firewall handoff",
    "platform": "Cisco Catalyst 9300 · IOS XE 17.12.x · VRF-Lite routing lab",
    "source": "https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-12/configuration_guide/mpls/b_1712_mpls_9300_cg.pdf",
    "status": "Reference reviewed · simulated evidence · confirm exact image, entitlements and interface support before lab use",
    "risk": "High · binding a routed interface to a VRF can remove its address. Use isolated SVIs with console recovery.",
    "impact": "Industrial telemetry stops after a routed handoff migration. Office users still reach the collector.",
    "topology": "Sensor VLAN 120 → PLANT VRF → VLAN 901 → FortiGate → collector 203.0.113.8",
    "symptoms": "Global reachability passes but a test from 192.0.2.10 fails. No new firewall sessions appear.",
    "config": "! Clean lab only, VLANs 120 and 901 already forwarding\nip routing\nvrf definition PLANT\n rd 65000:120\n address-family ipv4\n exit-address-family\n exit\ninterface Vlan120\n vrf forwarding PLANT\n ip address 192.0.2.1 255.255.255.0\n exit\ninterface Vlan901\n vrf forwarding PLANT\n ip address 198.51.100.1 255.255.255.252\n exit\nip route vrf PLANT 203.0.113.8 255.255.255.255 198.51.100.2",
    "output": "Broken clone: PLANT connected 192.0.2.0/24 only | no default\nGlobal connected 198.51.100.0/30 on Vlan901\nFirewall inside RX delta for sensor = 0",
    "flow": "Ingress SVI selects the routing table. The plant host route requires a next hop reachable within PLANT. A global connected route does not satisfy this isolated design.",
    "hypotheses": "Missing VRF attachment, failed ARP on the transit, missing firewall rule or absent return route.",
    "workflow": "Configure sensor gateway .1 and firewall transit .2/30. Add firewall return via 198.51.100.1 and authorize only the test service. Compare VRF bindings, connected prefixes and selected route before looking for a session. Recreate the broken binding only on a second disposable pair.",
    "cause": "Transit SVI was left global. No usable next hop existed in PLANT, so the first packet never reached the firewall.",
    "fix": "Rebuild the isolated transit binding before assigning the address. Recheck the scoped static route and firewall return. Avoid importing the office table.",
    "rollback": "Restore both interface bindings and addresses from the saved plan. Reinstate prior static routes on both ends. Stop if office prefixes become reachable from PLANT.",
    "validate": "Require the collector transaction and its reply in one session, plus a failed attempt to a designated forbidden office service. Confirm no global default leaked in.",
    "prevent": "Treat VRF, address, route, next-hop reachability and return policy as one change unit.",
    "questions": "Why is an RD insufficient to connect this VRF to the office? Why inspect the firewall last when no sessions appear?",
    "qa": [
      [
        "Why is an RD insufficient to connect this VRF to the office?",
        "An RD distinguishes VPN prefixes. It supplies neither local route exchange nor a security decision."
      ],
      [
        "Why inspect the firewall last when no sessions appear?",
        "Prove arrival before changing enforcement. A missing first hop produces the same absence of sessions as several firewall problems."
      ]
    ],
    "verify": "show ip vrf\nshow ip route vrf PLANT\nshow ip route 198.51.100.2",
    "design": "Compare a filtered shared-services leak with a firewall handoff. Mark symmetric inspection and overlapping-address constraints."
  },
  {
    "topic": "cat-bgp-export",
    "title": "Contain a branch route leak after eBGP aggregation",
    "platform": "Cisco Catalyst 9300 · IOS XE 17.12.x · IPv4 unicast policy lab",
    "source": "https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-12/command_reference/b_1712_9300_cr.pdf",
    "status": "Reference reviewed · simulated evidence · confirm exact image, entitlements and interface support before lab use",
    "risk": "High · export filters can withdraw connectivity. Use isolated ASNs and a disposable peer.",
    "impact": "The backup WAN starts carrying transit between two providers. Branch latency triples.",
    "topology": "Lab AS 64513 → branch AS 64512 → observer AS 64514 at 192.0.2.2",
    "symptoms": "The observer accepts a transit prefix through the branch even though only one site prefix is authorized.",
    "config": "! Clean isolated lab, 192.0.2.1/30 transit already up, site /24 present\nip prefix-list SITE-ONLY seq 10 permit 198.51.100.0/24\nrouter bgp 64512\n neighbor 192.0.2.2 remote-as 64514\n address-family ipv4 unicast\n  network 198.51.100.0 mask 255.255.255.0\n  neighbor 192.0.2.2 activate\n  neighbor 192.0.2.2 prefix-list SITE-ONLY out",
    "output": "Before: observer sees 198.51.100.0/24 path 64512\nUnexpected: 203.0.113.0/24 path 64512 64513\nNo repeated ASN. Interface utilization 93%",
    "flow": "The observer can accept a loop-free AS path that violates commercial routing intent. An origin statement does not constrain exports of learned best paths.",
    "hypotheses": "Misapplied outbound filter, observer redistribution, approved backup transit or a more-specific announcement.",
    "workflow": "Pre-stage policy before connecting any peer. Use saved pre-change observations to compare eligible paths, outbound advertisements and accepted routes. Identify the first boundary that sent an unauthorized prefix. Confirm approved origin ownership separately.",
    "cause": "A broad outbound permit included routes learned from AS 64513. Loop detection cannot enforce a no-transit contract.",
    "fix": "Apply an exact site allowlist on the isolated export. Verify reevaluation and withdrawal on the observer. Use an origin constraint too if another peer can supply the authorized /24.",
    "rollback": "On authorized-route loss move service to the approved primary. Keep unintended exports contained and restore a known restrictive policy. Never restore an unrestricted peer to recover one route.",
    "validate": "Observer retains only the intended site route from this peer. Check a /25 and default are absent, site traffic returns, and transit utilization drops.",
    "prevent": "Diff intended versus advertised sets per neighbor and address family. Test negative prefixes and track route ownership.",
    "questions": "Why does maximum-prefix alone fail this two-route case? What happens if a peer originates the permitted /24?",
    "qa": [
      [
        "Why does maximum-prefix alone fail this two-route case?",
        "A small set can still contain the wrong destination. A quantity threshold and an ownership filter solve different problems."
      ],
      [
        "What happens if a peer originates the permitted /24?",
        "A prefix-only filter can pass it if selected. Verify local origination and enforce source at import or export."
      ]
    ],
    "verify": "show ip prefix-list SITE-ONLY\nshow ip bgp neighbors 192.0.2.2 advertised-routes",
    "design": "Define a branch export contract for dual carriers and a backup aggregate. Include a withdrawal test.",
    "protocol": "https://www.rfc-editor.org/info/rfc8212/"
  }
]
{
 const rows=PHASE_CASES.map(c=>({
   id:c.topic,title:c.title,platform:c.platform,source:c.source,reviewDate:'2026-12-16',
   why:c.impact+' '+c.flow,flow:c.topology,config:c.config,verify:c.verify,
   expected:c.validate,fault:c.symptoms,diagnose:c.hypotheses,
   lab:[c.workflow,'Simulated observations\n'+c.output,c.cause,c.fix,c.prevent],
   rollback:c.rollback,qa:c.qa,design:c.design,kind:'Isolated lab · '+c.risk
 }))
 addCases('cisco','Catalyst hardware qualification, traffic admission and routing boundaries',rows)
 const topics=LEARNING_HUB.vendors.find(v=>v.id==='cisco').categories.at(-1).subcategories[0].topics
 topics.forEach((t,i)=>{
   const c=PHASE_CASES[i]
   t.keyConcepts.push({term:'Verification status',detail:c.status})
   if(c.protocol)t.references.push({url:c.protocol,label:'Protocol reference'})
 })
}
