/**
 * Batch 5D.1 Cisco Catalyst SD-WAN Expert Masterclass — Module 1 (25 Topics):
 * - Subcategory 1: sdwan-service-routing-loops (10 topics, IDs sdwan5d1-rt-*)
 * - Subcategory 2: sdwan-templates-policies (15 topics, IDs sdwan5d1-cfg-*, sdwan5d1-pol-*)
 *
 * Governance notes:
 * - All CLI outputs, packet traces, API JSON, and fixtures are Simulated evidence (Device tested: 0).
 * - All IP addresses use RFC 1918 / RFC 5737 synthetic documentation ranges only.
 * - Zero employer data, zero secrets, zero credentials.
 * - Complements (does not duplicate) rt-sdwan-wan-handover-bgp-omp, sdwan-control-plane-omp, sdwan-bfd-aar-policies.
 */
(() => {
  'use strict';

  const vendors = (window.LEARNING_HUB && window.LEARNING_HUB.vendors) || [];
  const cisco = vendors.find((v) => v.id === 'cisco');

  const ensureCategory = (vendor, catDef) => {
    if (!vendor) return null;
    let cat = vendor.categories.find((c) => c.id === catDef.id);
    if (!cat) {
      cat = { ...catDef, subcategories: [] };
      vendor.categories.push(cat);
    }
    return cat;
  };

  const ensureSubcategory = (vendor, catDef, subDef) => {
    const cat = ensureCategory(vendor, catDef);
    if (!cat) return null;
    let sub = cat.subcategories.find((s) => s.id === subDef.id);
    if (!sub) {
      sub = { ...subDef, topics: [] };
      cat.subcategories.push(sub);
    }
    return sub;
  };

  const addTopic = (vendor, catDef, subDef, topic, hours = 2.5) => {
    const sub = ensureSubcategory(vendor, catDef, subDef);
    if (!sub) return;
    if (!sub.topics.some((t) => t.id === topic.id)) {
      sub.topics.push(topic);
      if (typeof vendor.estimatedHours === 'number') vendor.estimatedHours += hours;
    }
  };

  const CAT = {
    id: 'sdwan-expert-masterclass',
    name: 'Cisco Catalyst SD-WAN Expert Masterclass',
    icon: '🌐',
    summary: 'Senior/Principal-level Cisco Catalyst SD-WAN architecture covering service-side routing, OMP mutual redistribution loop prevention, dual-edge DC HA, UX 2.0 Configuration Groups, centralized/localized policies, PBR, cflowd, and policy rollback.'
  };

  const SUB_RT = {
    id: 'sdwan-service-routing-loops',
    name: 'Service-Side Routing, Mutual Redistribution & Loop Prevention',
    summary: 'Service VPN BGP/OSPF/EIGRP integration, OMP <-> BGP/OSPF loop prevention, dual-edge DC symmetry, IP SLA tracking, controlled VRF leaking, default-route design, and asymmetric hairpin triage.'
  };

  const SUB_POL = {
    id: 'sdwan-templates-policies',
    name: 'Configuration Groups, Templates & Centralized/Localized Policies',
    summary: 'UX 2.0 Configuration Groups and Feature Profiles, legacy template migration, CSV hygiene, CLI add-ons, centralized control/data policies, policy lists, localized route-maps, PBR/NAT, cflowd, and safe rollback.'
  };

  const REFS = {
    sdwanDesign: 'https://www.cisco.com/c/en/us/td/docs/solutions/CVD/SDWAN/cisco-sdwan-design-guide.html',
    sdwanRouting: 'https://www.cisco.com/c/en/us/td/docs/routers/sdwan/configuration/routing/ios-xe-17/routing-book-xe.html',
    sdwanPolicies: 'https://www.cisco.com/c/en/us/td/docs/routers/sdwan/configuration/policies/ios-xe-17/policies-book-xe.html',
    sdwanSysIf: 'https://www.cisco.com/c/en/us/td/docs/routers/sdwan/configuration/system-interface/ios-xe-17/systems-interfaces-book-xe.html',
    sdwanUx20: 'https://www.cisco.com/c/en/us/td/docs/routers/sdwan/configuration/sdwan-xe-gs-book/manage-config-groups.html',
    sdwanCmdRef: 'https://www.cisco.com/c/en/us/td/docs/routers/sdwan/command/iosxe/qualified-cli-command-reference-guide.html',
    rfc1918: 'https://www.rfc-editor.org/rfc/rfc1918',
    rfc2328: 'https://www.rfc-editor.org/rfc/rfc2328',
    rfc4271: 'https://www.rfc-editor.org/rfc/rfc4271',
    rfc4577: 'https://www.rfc-editor.org/rfc/rfc4577',
    rfc5737: 'https://www.rfc-editor.org/rfc/rfc5737',
    rfc6996: 'https://www.rfc-editor.org/rfc/rfc6996',
    rfc7011: 'https://www.rfc-editor.org/rfc/rfc7011',
    rfc7868: 'https://www.rfc-editor.org/rfc/rfc7868',
    rfc7911: 'https://www.rfc-editor.org/rfc/rfc7911'
  };

  // =========================================================================
  // SUBCATEGORY 1: sdwan-service-routing-loops (10 topics)
  // =========================================================================

  // 1
  addTopic(cisco, CAT, SUB_RT, {
    id: 'sdwan5d1-rt-service-bgp-design',
    title: 'Service-Side BGP Integration: eBGP/iBGP Peering, Private AS & Hub/DC Route Design',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Architect deterministic service-side BGP peering between Cisco Catalyst SD-WAN Edges (VPN 10/20) and LAN core switches or DC routers using private 2-byte/4-byte ASNs, eBGP preference rules, and safe mutual OMP redistribution.',
    tags: ['Catalyst SD-WAN', 'Service-Side BGP', 'eBGP', 'iBGP', 'Private AS', 'OMP'],
    overview: 'In enterprise campuses and data centers, **service-side BGP** inside a service VPN (e.g., VRF 10) provides scalable prefix exchange, explicit policy control via route-maps/communities, and native loop prevention (`AS_PATH`). **eBGP** (AD 20) is strongly preferred over iBGP (AD 200) on WAN Edge-to-LAN-core handoffs because eBGP avoids iBGP full-mesh/route-reflector overhead and natively breaks mutual redistribution loops through `AS_PATH` checks.',
    keyConcepts: [
      { term: 'Private ASN Allocation Strategy (RFC 6996)', detail: 'Assign one unique private ASN per SD-WAN site or region (e.g., `65100` for Hub DC, `65101`–`65999` for branches) or reuse a common overlay/site ASN paired with `as-override` or `allowas-in` only when explicitly required. Unique site ASNs simplify `AS_PATH` debugging and prevent accidental self-AS drops.' },
      { term: 'eBGP vs iBGP on the Service VPN', detail: 'On Cisco IOS-XE Catalyst SD-WAN, **iBGP routes are NOT redistributed into OMP by default** unless `redistribute bgp` is explicitly enabled and `bgp-redistribute-internal` / route policy is carefully tuned (risking split-horizon suppression). eBGP peering to the LAN core eliminates this trap and provides clean administrative distance (20 vs 251 for OMP).' },
      { term: 'Hub/DC Route Aggregation & Maximum-Prefix', detail: 'Always configure `neighbor <ip> maximum-prefix <limit> warning-only` (or restart threshold) and outbound prefix-list filtering toward DC cores. A runaway branch leak or accidental full-table redistribution into VPN 10 can exhaust TCAM or trigger BGP session flaps across every hub.' }
    ],
    architectureDetails: [
      { term: 'Mutual Redistribution Directionality', title: 'Mutual Redistribution Directionality', detail: 'At the DC/Hub Edge, `omp` routes enter BGP (`redistribute omp`) with a deterministic tag or community, while LAN core routes enter OMP (`router omp -> address-family ipv4 vrf 10 -> advertise bgp`). Keep summarization at the DC aggregation layer to avoid advertising thousands of `/32` host prefixes into OMP.' },
      { term: 'BFD Fast Failure Detection on LAN Peering', title: 'BFD Fast Failure Detection on LAN Peering', detail: 'Pair service-side eBGP neighbors with `fall-over bfd` (e.g., 100–300 ms × 3 on Ethernet LAN links) instead of relying on default 60/180s BGP hold timers. Ensure CoPP permits BFD UDP 3784/3785 and BGP TCP 179 without drops during CPU bursts.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Verify that service-side BGP ASN does not collide with any upstream MPLS provider ASN or remote branch ASN if `allowas-in` is omitted. Enabling `default-information originate` or unguarded `redistribute omp` on a stub branch Edge can blackhole DC traffic through the branch.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Before changing ASNs, prefix-lists, or `advertise bgp`, stage a `neighbor <ip> soft-reconfiguration inbound` capture and backup the active Configuration Group/Device Template version. Roll back atomically in Catalyst SD-WAN Manager using **Change History -> Rollback** or soft-reset inbound/outbound filters.' }
    ],
    cliConfigs: [
      {
        title: 'Service VPN 10 eBGP Peering & OMP Redistribution (Simulated evidence)',
        label: 'Service VPN 10 eBGP Peering & OMP Redistribution (Simulated evidence)',
        platform: 'Cisco IOS-XE Catalyst SD-WAN 17.15 — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
router bgp 65100
 bgp log-neighbor-changes
 address-family ipv4 vrf 10
  neighbor 10.10.0.2 remote-as 65010
  neighbor 10.10.0.2 description DC-CORE-01
  neighbor 10.10.0.2 timers 5 15
  neighbor 10.10.0.2 fall-over bfd
  neighbor 10.10.0.2 maximum-prefix 5000 80 warning-only
  neighbor 10.10.0.2 route-map RM-DC-IN in
  neighbor 10.10.0.2 route-map RM-DC-OUT out
  neighbor 10.10.0.2 activate
  redistribute omp route-map RM-OMP-TO-BGP
 exit-address-family
!
sdwan
 omp
  address-family ipv4 vrf 10
   advertise bgp
  exit-address-family`
      },
      {
        title: 'Service-Side BGP & OMP Verification Commands (Simulated evidence)',
        label: 'Service-Side BGP & OMP Verification Commands (Simulated evidence)',
        platform: 'Cisco IOS-XE Catalyst SD-WAN 17.15 — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show bgp vpnv4 unicast vrf 10 summary
show bgp vpnv4 unicast vrf 10 neighbors 10.10.0.2 advertised-routes
show bgp vpnv4 unicast vrf 10 neighbors 10.10.0.2 received-routes
show sdwan omp routes vpn 10 detail | include PREFIX|ORIGINATOR|FROM|ATTRIBUTES`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show bgp vpnv4 unicast vrf 10 summary` reports neighbor `10.10.0.2` Established with stable prefix count; `advertised-routes` shows only summarized OMP overlay prefixes tagged by `RM-OMP-TO-BGP`; `show sdwan omp routes vpn 10 detail` shows DC prefixes originated with `origin-protocol bgp`.',
    troubleshooting: [
      {
        symptom: 'BGP neighbor is Established, but remote DC prefixes never appear in OMP on branch Edges',
        causes: ['Missing `advertise bgp` under `sdwan omp address-family ipv4 vrf 10`.', 'Inbound route-map `RM-DC-IN` or prefix-list silently denies the routes, or routes are iBGP without internal redistribution allowed.'],
        resolution: ['Verify `show bgp vpnv4 unicast vrf 10 <prefix>` confirms `best` path installed in RIB.', 'Check `advertise bgp` in OMP VRF 10 and inspect `show sdwan omp routes vpn 10 <prefix>` to confirm propagation to vSmart.']
      },
      {
        symptom: 'DC core ignores SD-WAN Edge BGP advertisements or installs stale legacy MPLS path',
        causes: ['eBGP AD (20) vs legacy OSPF/EIGRP path preference or longer prefix match from MPLS CE.', 'AS-path length or missing `local-preference` / MED policy on the DC core.'],
        resolution: ['Inspect `show ip route vrf 10 <prefix>` on the DC core for longest-prefix match and AD.', 'Normalize prefix summarization and apply explicit `local-preference` on DC core inbound route-maps during migration.']
      }
    ],
    interviewQA: [
      { q: 'Why do Principal Architects prefer eBGP over iBGP for service-side SD-WAN peering to a DC core?', a: 'B1-B2: eBGP is simpler to deploy and automatically helps prevent routing loops using AS numbers. Senior Detail: eBGP carries AD 20, requires no route-reflector or full-mesh design on the service LAN, participates natively in OMP redistribution without iBGP suppression caveats, and enforces `AS_PATH` loop checks across dual-edge hubs.', difficulty: 'Senior' },
      { q: 'What happens if a branch Edge redistributes OMP into service-side BGP with a route-map that drops nothing?', a: 'B1-B2: It can leak every overlay route into the local LAN and potentially loop back into another WAN connection. Senior Detail: Unfiltered redistribution bloats the LAN core RIB/TCAM, risks turning a branch with a backdoor MPLS circuit into an unintentional transit hub, and multiplies convergence churn. Always attach strict outbound prefix-lists and tags/communities.', difficulty: 'Senior' },
      { q: 'Why should `maximum-prefix` be configured on every DC service-side BGP neighbor?', a: 'B1-B2: To protect routers from accidentally receiving too many routes and running out of memory. Senior Detail: Using `warning-only` during onboarding (and hard-cap + restart timer after baselining) prevents a misconfigured redistribution or route leak from exhausting Edge/core FIB capacity and dropping active overlay tunnels.', difficulty: 'Senior' },
      { q: 'How does private ASN numbering (RFC 6996) affect troubleshooting in a 500-site SD-WAN deployment?', a: 'B1-B2: Using clear, unique ASNs makes it easy to see which site originated a route. Senior Detail: Reusing one ASN everywhere forces `allowas-in`/`as-override`, which weakens `AS_PATH` loop detection and obscures route origin. Unique site ASNs (or regional 4-byte private ASNs `4200000000–4294967294`) preserve native loop prevention and instant origin tracing.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Lab: Service VPN 10 eBGP Peering & Summarized OMP Handover',
      objectives: ['Configure eBGP in VRF 10 with BFD and `maximum-prefix`', 'Verify mutual OMP <-> BGP advertisement with explicit route-maps'],
      steps: [
        'Draft a private ASN allocation table for 1 DC hub (`65100`/`65010`) and 3 branch sites (`65101–65103`) using RFC 1918 transit `/30` links.',
        'Author inbound/outbound prefix-lists blocking default routes and RFC 5737 test blocks from leaking unintentionally.',
        'Verify simulated `show bgp vpnv4 unicast vrf 10` and `show sdwan omp routes vpn 10` outputs for expected origin protocol and tag.'
      ]
    },
    references: [
      { label: 'Cisco Catalyst SD-WAN Routing Configuration Guide (IOS-XE 17)', url: REFS.sdwanRouting },
      { label: 'RFC 4271 — Border Gateway Protocol 4 (BGP-4)', url: REFS.rfc4271 },
      { label: 'RFC 6996 — Autonomous System (AS) Reservation for Private Use', url: REFS.rfc6996 }
    ]
  });

  // 2
  addTopic(cisco, CAT, SUB_RT, {
    id: 'sdwan5d1-rt-service-ospf-design',
    title: 'Service-Side OSPF Integration: Area Design, ABR Behavior & SD-WAN Edge Roles',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Design clean service-side OSPF topologies on Cisco Catalyst SD-WAN Edges covering area placement, ABR/ASBR role separation, stub/NSSA sizing, and passive-interface hardening.',
    tags: ['Catalyst SD-WAN', 'OSPF', 'ABR', 'ASBR', 'Area Design', 'OMP'],
    overview: 'Many campus and branch LANs run **OSPF** as their interior gateway protocol. On Cisco Catalyst SD-WAN, each service VPN runs an independent OSPF VRF process (e.g., `router ospf 10 vrf 10`). When the Edge redistributes OMP routes into OSPF, it acts as an **ASBR** generating Type 5 (or Type 7 in NSSA) external LSAs—or Type 3 summary LSAs when using BGP-like MPLS/OSPF superbackbone semantics (`domain-id`).',
    keyConcepts: [
      { term: 'Edge as ASBR vs ABR', detail: 'In standard campus integration, the WAN Edge sits in Area 0 (or a dedicated stub/NSSA transit area) and injects OMP routes as **external (O E2 / O E1)** LSAs with cost metric 1/20. Only use `area 0` on the Edge-to-core link if the campus already uses Area 0 there; never split Area 0 across disconnected WAN islands without understanding Type 3 Down-Bit behavior.' },
      { term: 'Suboptimal E2 vs E1 Metric Choice', detail: 'Default `redistribute omp` injects **Type 2 (E2)** routes where internal OSPF path cost to the ASBR is ignored unless two ASBRs share the same seed metric. In dual-edge sites with unequal LAN link speeds, prefer **E1** (accumulates internal cost) so hosts exit via the closest healthy Edge.' },
      { term: 'Stub & NSSA Considerations', detail: 'Standard stub areas and totally stubby areas **block Type 5 external LSAs**, meaning redistributed OMP routes cannot enter them. If a branch LAN core requires a stub design, configure **NSSA** (`area <id> nssa`) on the Edge and LAN switches, or inject only a default route.' }
    ],
    architectureDetails: [
      { term: 'Passive Interfaces & Point-to-Point Links', title: 'Passive Interfaces & Point-to-Point Links', detail: 'Set `passive-interface default` and enable adjacency only on L3 core-facing interfaces configured as `ip ospf network point-to-point`. This skips DR/BDR election delays (cutting adjacency bring-up from 40s to <1s) and prevents rogue OSPF hellos on user VLANs.' },
      { term: 'SPF Throttling & LSA Flood Boundaries', title: 'SPF Throttling & LSA Flood Boundaries', detail: 'Keep branch OSPF databases small by summarizing remote overlay prefixes into regional aggregates before redistributing into OSPF, or injecting `default-information originate` only for stub sites. Pair with `bfd all-interfaces` on P2P core uplinks.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Changing OSPF area types (Normal -> NSSA/Stub) or `ip ospf network point-to-point` drops the OSPF neighbor immediately and causes a brief outage. Both ends of the link must match MTU, timers, area ID, stub flags, and authentication.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Snapshot the existing OSPF LSDB (`show ip ospf vrf 10 database`) and routing table before modifying area flags or redistribution types. Keep Device Template / Configuration Group rollback ready to restore previous `router ospf` stanzas within one maintenance window.' }
    ],
    cliConfigs: [
      {
        title: 'Service VPN 10 OSPF Process with E1 Redistribution & BFD (Simulated evidence)',
        label: 'Service VPN 10 OSPF Process with E1 Redistribution & BFD (Simulated evidence)',
        platform: 'Cisco IOS-XE Catalyst SD-WAN 17.15 — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
interface GigabitEthernet0/0/2
 description TO-CAMPUS-CORE-01
 ip vrf forwarding 10
 ip address 10.10.1.1 255.255.255.252
 ip ospf network point-to-point
 ip ospf bfd
 no shutdown
!
router ospf 10 vrf 10
 router-id 10.10.255.1
 domain-id 10.10.0.1
 passive-interface default
 no passive-interface GigabitEthernet0/0/2
 timers throttle spf 50 200 5000
 redistribute omp metric 20 metric-type 1 subnets route-map RM-OMP-TO-OSPF
!
sdwan
 omp
  address-family ipv4 vrf 10
   advertise ospf external
  exit-address-family`
      },
      {
        title: 'OSPF Neighbor & LSDB Inspection (Simulated evidence)',
        label: 'OSPF Neighbor & LSDB Inspection (Simulated evidence)',
        platform: 'Cisco IOS-XE Catalyst SD-WAN 17.15 — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show ip ospf 10 neighbor
show ip ospf 10 database external 10.20.0.0
show ip route vrf 10 ospf | include O E1|O E2|O IA
show sdwan omp routes vpn 10 | include ospf`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show ip ospf 10 neighbor` displays `FULL/-` (no DR/BDR on P2P link); `show ip ospf 10 database external` shows OMP-originated routes with Type 1 metric and non-zero external tag; `show sdwan omp routes vpn 10` confirms local LAN prefixes advertised with origin `ospf`.',
    troubleshooting: [
      {
        symptom: 'OSPF neighbor stalls in EXSTART/EXCHANGE on the service-side interface',
        causes: ['IP MTU mismatch between SD-WAN Edge GigabitEthernet subinterface and campus core SVI/routed port.', 'One end uses `ip ospf mtu-ignore` masking a real jumbo/dot1q mismatch.'],
        resolution: ['Compare `show interface GigabitEthernet0/0/2 | include MTU` on both sides and align IP MTU (typically 1500).', 'Avoid permanent `ip ospf mtu-ignore` in production; fix the L2/L3 MTU root cause.']
      },
      {
        symptom: 'OMP routes are redistributed on the Edge but never appear in the campus core OSPF RIB',
        causes: ['Missing `subnets` keyword on `redistribute omp` (only classful networks exported).', 'Campus core is in a Stub or Totally Stubby area blocking Type 5 external LSAs.'],
        resolution: ['Confirm `subnets` is present and check `show ip ospf 10 database external` on the Edge.', 'Convert the area to NSSA or distribute a default route (`default-information originate`) if the core must stay stubby.']
      }
    ],
    interviewQA: [
      { q: 'What is the difference between OSPF Type 1 (E1) and Type 2 (E2) metrics when redistributing OMP into a campus?', a: 'B1-B2: E2 keeps a fixed metric, while E1 adds the internal cost to reach the Edge router. Senior Detail: With E2, all downstream switches see the same seed metric (default 20) and only use internal cost as a tie-breaker. E1 accumulates link costs hop-by-hop, ensuring deterministic closest-Edge exit in dual-edge campuses with asymmetric core links.', difficulty: 'Senior' },
      { q: 'Why does `passive-interface default` combined with `point-to-point` improve OSPF stability on SD-WAN Edges?', a: 'B1-B2: It stops unwanted OSPF neighbors and speeds up forming valid ones. Senior Detail: `passive-interface default` prevents hello leakage onto user subnets, while `point-to-point` bypasses the 40-second DR/BDR waiting timer and removes Type 2 Network LSAs from the LSDB.', difficulty: 'Senior' },
      { q: 'Why can a campus running a standard OSPF stub area not see redistributed OMP prefixes?', a: 'B1-B2: Stub areas block external routes coming from other protocols like OMP. Senior Detail: OMP redistribution generates Type 5 external LSAs (or Type 3 when using matching `domain-id` on inter-area routes). Standard stub areas reject Type 5 LSAs entirely; you must migrate to NSSA (Type 7) or inject an ABR default route.', difficulty: 'Senior' },
      { q: 'When should you enable `advertise ospf external` inside OMP VRF 10, and what is the risk?', a: 'B1-B2: Only when the local LAN has legitimate external routes from another router that remote branches must reach. Senior Detail: Enabling `advertise ospf external` carelessly at a dual-edge site can cause OMP routes redistributed into OSPF on Edge-A to be learned as `O E1/E2` on Edge-B and advertised right back into OMP unless strict `omp-tag` filtering blocks them.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Lab: VPN 10 Service-Side OSPF Integration with E1 & Passive Hardening',
      objectives: ['Configure `router ospf 10 vrf 10` with P2P interfaces and BFD', 'Validate LSDB LSA type selection (E1 vs E2) on a dual-edge topology'],
      steps: [
        'Build a 2-Edge + 1-Core topology diagram in VRF 10 with unequal core link bandwidths (10G vs 1G).',
        'Configure `redistribute omp metric 20 metric-type 1 subnets` and document how the core chooses the 10G Edge.',
        'Verify simulated `show ip ospf 10 database external` for LSA metric type, forwarding address, and external route tag.'
      ]
    },
    references: [
      { label: 'Cisco Catalyst SD-WAN Routing Configuration Guide (IOS-XE 17)', url: REFS.sdwanRouting },
      { label: 'RFC 2328 — OSPF Version 2', url: REFS.rfc2328 },
      { label: 'RFC 4577 — OSPF as the Provider/Customer Edge Protocol for BGP/MPLS IP VPNs', url: REFS.rfc4577 }
    ]
  });

  // 3
  addTopic(cisco, CAT, SUB_RT, {
    id: 'sdwan5d1-rt-service-eigrp-legacy',
    title: 'Service-Side EIGRP Integration: Legacy Plant Migrations & Metric Translation',
    level: 'Senior',
    studyTime: '2 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Integrate legacy Cisco EIGRP manufacturing plants and regional WANs into Catalyst SD-WAN service VPNs using named-mode EIGRP, explicit seed metrics, stub protection, and safe cutover patterns.',
    tags: ['Catalyst SD-WAN', 'EIGRP', 'Migration', 'Metric Translation', 'OMP', 'Legacy Plant'],
    overview: 'Industrial plants, warehouses, and legacy Cisco DMVPN networks frequently run **EIGRP** (RFC 7868). Cisco IOS-XE Catalyst SD-WAN Edges natively support **service-side EIGRP** (named mode inside `router eigrp`), enabling hitless brownfield migration without ripping and replacing OT/plant switches on day one. The primary engineering pitfall is forgetting the **explicit K-value seed metric** when redistributing OMP into EIGRP (which otherwise yields an infinite/unreachable metric).',
    keyConcepts: [
      { term: 'Explicit Seed Metric Requirement', detail: 'Unlike OSPF (default metric 20) or BGP, **OMP has no native bandwidth/delay vector**. Redistributing OMP into EIGRP without `default-metric` or `metric <bw> <delay> <rel> <load> <mtu>` (e.g., `10000 100 255 1 1500`) silently drops every redistributed route from EIGRP advertisements.' },
      { term: 'EIGRP AD Separation (90 Internal / 170 External)', detail: 'EIGRP assigns AD **90** to internal (`D`) routes and AD **170** to external (`D EX`) routes. This protects against loops compared to OMP (AD **251**), because an `EX` route redistributed from OMP is **less preferred than internal plant routes**—yet care is still required on dual-edge sites where Edge-B hears Edge-A’s `D EX` route (AD 170 < OMP 251).' },
      { term: 'EIGRP Named Mode & Tag-Based Loop Prevention', detail: 'Use **named-mode** (`router eigrp SDWAN-VRF10`) with `topology base` redistribution and `route-map` route-tagging (`set tag 65510`). Filter out tagged routes on inbound OMP redistribution (`advertise eigrp`) and prefer `eigrp stub` on branch-only Edges where appropriate.' }
    ],
    architectureDetails: [
      { term: 'Managing SIA (Stuck-in-Active) Risk', title: 'Managing SIA (Stuck-in-Active) Risk', detail: 'Legacy plants with flat EIGRP domains suffer SIA resets if a single WAN flap floods queries across slow serial/radio links. Apply `summary-address` on Edge-to-plant boundaries and mark downstream leaf plant routers as `eigrp stub connected summary` to bound the query domain.' },
      { term: 'Coexistence With Legacy DMVPN/MPLS', title: 'Coexistence With Legacy DMVPN/MPLS', detail: 'During phased migration, leave legacy MPLS EIGRP routers temporarily active with a higher `delay` (making them backup paths). Shift traffic to SD-WAN site-by-site using lower EIGRP delay or prefix summarization, verifying zero asymmetric return paths across firewalls.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Verify matching EIGRP **AS number** and **K-values** across every plant router before enabling adjacency. Never redistribute EIGRP into OMP without denying your own OMP-to-EIGRP tag; otherwise dual-edge plants immediately create routing feedback loops.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Before cutover, retain the legacy plant router’s EIGRP neighbor with artificially higher `delay 50000`. If SD-WAN validation fails, shut the Edge service-side interface or revert the SD-WAN policy/template—EIGRP DUAL instantly falls back to its feasible successor on the legacy link.' }
    ],
    cliConfigs: [
      {
        title: 'Named-Mode EIGRP in Service VPN 10 with Seed Metric (Simulated evidence)',
        label: 'Named-Mode EIGRP in Service VPN 10 with Seed Metric (Simulated evidence)',
        platform: 'Cisco IOS-XE Catalyst SD-WAN 17.15 — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
router eigrp SDWAN-VRF10
 !
 address-family ipv4 unicast vrf 10 autonomous-system 100
  af-interface default
   passive-interface
  exit-af-interface
  af-interface GigabitEthernet0/0/2
   no passive-interface
   bfd
  exit-af-interface
  topology base
   default-metric 100000 10 255 1 1500
   redistribute omp route-map RM-OMP-TO-EIGRP
  exit-af-topology
 exit-address-family
!
sdwan
 omp
  address-family ipv4 vrf 10
   advertise eigrp
  exit-address-family`
      },
      {
        title: 'EIGRP Topology & Feasible Successor Verification (Simulated evidence)',
        label: 'EIGRP Topology & Feasible Successor Verification (Simulated evidence)',
        platform: 'Cisco IOS-XE Catalyst SD-WAN 17.15 — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show eigrp address-family ipv4 vrf 10 neighbors
show eigrp address-family ipv4 vrf 10 topology 10.30.0.0/16
show ip route vrf 10 eigrp | include D EX|D `
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show eigrp address-family ipv4 vrf 10 neighbors` reports the plant switch UP with BFD active; `topology 10.30.0.0/16` shows non-infinite composite metric derived from the seed metric; routes tagged with `65510` are suppressed from re-entering OMP.',
    troubleshooting: [
      {
        symptom: 'OMP routes exist in the Edge RIB, but EIGRP neighbors receive zero redistributed routes',
        causes: ['Missing `default-metric` or inline `metric` on `redistribute omp` (infinite metric).', 'Route-map `RM-OMP-TO-EIGRP` denies prefixes due to missing sequence match.'],
        resolution: ['Add `default-metric 100000 10 255 1 1500` inside `topology base`.', 'Verify with `show eigrp address-family ipv4 vrf 10 topology` that redistributed routes carry `R redistributed` origin.']
      },
      {
        symptom: 'Dual-edge plant flips routes continuously between SD-WAN overlay and local EIGRP',
        causes: ['EIGRP external AD (170) beats OMP AD (251) on the peer Edge when Edge-A redistributes OMP into EIGRP.', 'Missing tag match/deny filter on `advertise eigrp` toward OMP.'],
        resolution: ['Set a unique route tag on `redistribute omp` (`set tag 65510`) and deny tag `65510` inside the EIGRP-to-OMP redistribution policy.', 'Validate using `show ip route vrf 10 <prefix>` on both Edges to confirm stable OMP preference.']
      }
    ],
    interviewQA: [
      { q: 'Why do OMP routes silently vanish when redistributed into EIGRP without extra metric tuning?', a: 'B1-B2: Because EIGRP needs a manual starting metric when importing routes from another protocol. Senior Detail: EIGRP computes a composite metric from bandwidth, delay, reliability, load, and MTU. Because OMP lacks these values, Cisco IOS-XE defaults the seed metric to infinity unless `default-metric` or `metric` is specified, suppressing advertisement.', difficulty: 'Senior' },
      { q: 'How does EIGRP AD 170 interact with OMP AD 251 at a dual-edge site?', a: 'B1-B2: EIGRP external routes have a lower number, so the router prefers them over OMP. Senior Detail: When Edge-A injects an OMP route (AD 251) into EIGRP, it arrives at Edge-B as `D EX` with AD 170. Without tag-based filtering or route-maps, Edge-B replaces its OMP route with the local EIGRP route and may re-advertise it back into OMP, creating a feedback loop.', difficulty: 'Senior' },
      { q: 'What is the operational benefit of `eigrp stub` and `summary-address` during a plant migration?', a: 'B1-B2: It stops a network blip from triggering slow searches across the whole plant. Senior Detail: Limiting EIGRP query scope prevents Stuck-in-Active (SIA) neighbor resets over congested legacy WAN links and keeps plant PLC/OT VLAN routing tables compact while SD-WAN cutover proceeds.', difficulty: 'Senior' },
      { q: 'Why is named-mode EIGRP preferred over classic EIGRP on modern Catalyst SD-WAN Edges?', a: 'B1-B2: Named mode puts all settings in one organized place and supports newer features cleanly. Senior Detail: Named mode unifies IPv4/IPv6 VRFs under a single `router eigrp` hierarchy, natively supports wide (64-bit) metrics for high-speed interfaces, simplifies BFD/SHA-256 auth per `af-interface`, and maps cleanly to SD-WAN feature templates and UX 2.0 profiles.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Migrating a Legacy EIGRP Plant to Catalyst SD-WAN VPN 10',
      objectives: ['Configure named-mode EIGRP with seed metric and passive-interface hardening', 'Prevent dual-edge AD 170 vs 251 feedback loops with route tags'],
      steps: [
        'Model a dual-edge plant running EIGRP AS 100 in VRF 10 with a backup legacy DMVPN link (`delay 50000`).',
        'Apply `set tag 65510` on `RM-OMP-TO-EIGRP` and deny tag `65510` on the inbound OMP redistribution policy.',
        'Trace the simulated `show eigrp address-family ipv4 vrf 10 topology` state before and after failing the primary SD-WAN tunnel.'
      ]
    },
    references: [
      { label: 'RFC 7868 — Cisco Enhanced Interior Gateway Routing Protocol (EIGRP)', url: REFS.rfc7868 },
      { label: 'Cisco Catalyst SD-WAN Routing Configuration Guide (IOS-XE 17)', url: REFS.sdwanRouting }
    ]
  });

  // 4
  addTopic(cisco, CAT, SUB_RT, {
    id: 'sdwan5d1-rt-omp-bgp-loop-prev',
    title: 'OMP <-> BGP Loop Prevention: overlay-as, as-path, Site-of-Origin (SOO) & omp-tag',
    level: 'Principal',
    studyTime: '3 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Eliminate mutual redistribution loops between Cisco Catalyst SD-WAN OMP and service-side BGP at dual-edge hubs, MPLS backdoors, and multi-homed campuses using `overlay-as`, `as-path`, Site-of-Origin (SOO), and `omp-tag`.',
    tags: ['Catalyst SD-WAN', 'OMP', 'BGP', 'Loop Prevention', 'overlay-as', 'SOO', 'omp-tag'],
    overview: 'At any **dual-edge DC or MPLS-backdoor site**, OMP (AD 251) meets eBGP (AD 20). Because **20 beats 251**, a route redistributed from OMP into BGP on Edge-1 travels across the LAN/MPLS core to Edge-2, wins over Edge-2’s OMP route, and gets re-advertised right back into OMP with a fresh originator—producing **suboptimal hairpins, control-plane churn, or persistent routing loops**. Cisco Catalyst SD-WAN provides four complementary guardrails: `overlay-as`, `AS_PATH` preservation, **Site-of-Origin (SOO)** extended community, and **`omp-tag`**.',
    keyConcepts: [
      { term: '`overlay-as` (Autonomous System Propagation)', detail: 'Setting a dedicated `overlay-as` (e.g., `65500`) under `sdwan omp` stamps OMP-originated prefixes with that AS number inside the BGP `AS_PATH` when redistributed into BGP (`send-as-path`). When the prefix wraps around through the LAN/MPLS core back to another Edge with the same `overlay-as`, BGP’s native `AS_PATH` loop check immediately rejects it.' },
      { term: '`omp-tag` & `propagate-aspath`', detail: 'When redistributing BGP into OMP and back to BGP, enabling `propagate-aspath` preserves the originating BGP ASNs across the overlay so remote hubs recognize their own AS. Pairing this with `omp-tag` (e.g., tag `1001`) lets route-maps explicitly drop OMP-injected routes from re-entering OMP.' },
      { term: 'Site-of-Origin (SOO) Extended Community', detail: 'The BGP extended community `extcommunity soo <ASN>:<site-id>` uniquely stamps routes entering from a site. On dual-homed CE/PE or dual-edge hubs connected via a shared MPLS/LAN backdoor, any route carrying the **same site’s SOO** is dropped inbound, preventing reflection back into the overlay.' }
    ],
    architectureDetails: [
      { term: 'Defense-in-Depth Stacking Order', title: 'Defense-in-Depth Stacking Order', detail: 'Never rely on a single loop-prevention knob in large enterprises. Best practice combines **(1)** `overlay-as` for BGP `AS_PATH` loop blocking, **(2)** `omp-tag` filtering on both redistribution directions, and **(3)** **SOO** (`soo 65000:100`) on MPLS-backdoor PE/CE handoffs.' },
      { term: 'Avoiding `allowas-in` Blind Spots', title: 'Avoiding `allowas-in` Blind Spots', detail: 'If a legacy MPLS provider enforces `as-override` or a site demands `allowas-in 1`, standard `AS_PATH` checks are weakened. In those topologies, **SOO + explicit `omp-tag` matching** become mandatory primary loop breakers.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Verify every Edge in the same redundant DC/hub uses the **identical `overlay-as`** only when intentional, and confirm downstream LAN cores do not reuse that ASN. Misconfiguring `overlay-as` equal to the DC core’s ASN will immediately drop all legitimate OMP routes into the DC.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Before activating `overlay-as` or SOO route-maps across dual-edge hubs, apply them on a **single secondary hub** in passive/audit mode (`show bgp ...` inspection), verify zero dropped legitimate prefixes, and retain one-click Configuration Group/Template rollback.' }
    ],
    cliConfigs: [
      {
        title: 'OMP overlay-as, AS-Path Propagation & Tagging (Simulated evidence)',
        label: 'OMP overlay-as, AS-Path Propagation & Tagging (Simulated evidence)',
        platform: 'Cisco IOS-XE Catalyst SD-WAN 17.15 — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
sdwan
 omp
  overlay-as 65500
  address-family ipv4 vrf 10
   advertise bgp
  exit-address-family
!
route-map RM-OMP-TO-BGP permit 10
 set tag 65500
 set extcommunity soo 65500:100 additive
!
route-map RM-BGP-TO-OMP deny 10
 match tag 65500
!
route-map RM-BGP-TO-OMP deny 20
 match extcommunity EXT-SOO-LOCAL
!
route-map RM-BGP-TO-OMP permit 30
!
ip extcommunity-list standard EXT-SOO-LOCAL permit soo 65500:100`
      },
      {
        title: 'Verifying AS-Path, Tag & SOO Loop Blocking (Simulated evidence)',
        label: 'Verifying AS-Path, Tag & SOO Loop Blocking (Simulated evidence)',
        platform: 'Cisco IOS-XE Catalyst SD-WAN 17.15 — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show sdwan omp summary | include overlay-as
show bgp vpnv4 unicast vrf 10 10.50.10.0/24
! Look for: Extended Community: SoO:65500:100 and AS_PATH containing 65500
show bgp vpnv4 unicast vrf 10 neighbors 10.10.0.2 received-routes | include 65500`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show bgp vpnv4 unicast vrf 10 10.50.10.0/24` displays `SoO:65500:100` and `AS_PATH` containing `65500`. On the peer hub Edge, any reflected copy is dropped by `AS_PATH` / `RM-BGP-TO-OMP` before entering OMP.',
    troubleshooting: [
      {
        symptom: 'DC core rejects all SD-WAN routes after enabling `overlay-as 65500`',
        causes: ['`overlay-as` collides with the DC core ASN or an upstream MPLS ASN already in use.', 'Strict `as-path access-list` on DC core denies private ASN `65500`.'],
        resolution: ['Select an unused RFC 6996 ASN for `overlay-as` (e.g., `65599` or 4-byte private AS).', 'Update DC core inbound `as-path` filters to permit the chosen `overlay-as`.']
      },
      {
        symptom: 'Routes from Edge-1 reappear in OMP originated by Edge-2 across a shared MPLS backdoor',
        causes: ['Provider stripped BGP `tag` (tags are locally significant) and did not preserve `SOO` or `AS_PATH`.', 'Missing `propagate-aspath` or `send-community extended` on the BGP neighbor.'],
        resolution: ['Enable `send-community extended` on BGP neighbors carrying SOO.', 'Confirm `show bgp ...` on Edge-2 displays `SoO:65500:100` and verify `RM-BGP-TO-OMP` denies it.']
      }
    ],
    interviewQA: [
      { q: 'Why is BGP route-tag alone insufficient to stop loops across an MPLS backdoor between two SD-WAN Edges?', a: 'B1-B2: Route tags do not travel between different BGP routers. Senior Detail: In Cisco IOS-XE, a route `tag` is locally significant and is not carried as a standard BGP path attribute across eBGP peers. To prevent loops across an MPLS or multi-hop BGP core, you must use attributes that traverse BGP: `overlay-as` (`AS_PATH`) and/or Site-of-Origin (`SOO` extended community).', difficulty: 'Principal' },
      { q: 'Why does eBGP AD 20 vs OMP AD 251 create an inherent redistribution hazard at dual-edge hubs?', a: 'B1-B2: The Edge trusts the local BGP route over the SD-WAN overlay route. Senior Detail: When Edge-1 injects an OMP route into LAN BGP, Edge-2 receives that same prefix via eBGP (AD 20). Because 20 < 251, Edge-2 overwrites its OMP entry, blackholes/hairpins traffic across the LAN, and re-originates the route back into OMP unless blocked by `AS_PATH`/`SOO`/`omp-tag`.', difficulty: 'Senior' },
      { q: 'What problem does `overlay-as` solve that `local-as` does not?', a: 'B1-B2: `overlay-as` stamps routes traveling across the SD-WAN overlay itself so other Edges recognize them. Senior Detail: `local-as` only modifies the AS presented on one specific BGP peering session. `overlay-as` operates at the OMP control-plane level, tagging redistributed prefixes globally so any Edge receiving a reflected copy via BGP drops it using native `AS_PATH` loop detection.', difficulty: 'Principal' },
      { q: 'When does Site-of-Origin (SOO) become mandatory instead of relying solely on `AS_PATH`?', a: 'B1-B2: When sites share the same AS number or the provider modifies AS numbers. Senior Detail: Topologies using `allowas-in` or carrier `as-override` weaken `AS_PATH` checks. The `SOO` extended community stays intact across eBGP sessions (with `send-community extended`) and deterministically blocks any route returning to its originating site.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Lab: Dual-Edge DC Mutual Redistribution Loop Stress Test',
      objectives: ['Reproduce the AD 20 vs 251 feedback loop on paper/CLI', 'Layer `overlay-as`, `SOO`, and `omp-tag` to prove deterministic loop blocking'],
      steps: [
        'Draw Hub-Edge-1 and Hub-Edge-2 connected to both SD-WAN vSmart and a shared DC BGP core (`AS 65010`).',
        'Trace a branch prefix `10.50.10.0/24` redistributed from Edge-1 OMP -> DC Core -> Edge-2 BGP before adding loop protection.',
        'Apply `overlay-as 65500` and `extcommunity soo 65500:100`, then confirm Edge-2 rejects the reflected copy.'
      ]
    },
    references: [
      { label: 'Cisco Catalyst SD-WAN Routing Configuration Guide (IOS-XE 17)', url: REFS.sdwanRouting },
      { label: 'RFC 4271 — Border Gateway Protocol 4 (BGP-4)', url: REFS.rfc4271 },
      { label: 'RFC 4577 — OSPF as PE/CE Protocol (SOO/Domain Concepts)', url: REFS.rfc4577 }
    ]
  });

  // 5
  addTopic(cisco, CAT, SUB_RT, {
    id: 'sdwan5d1-rt-omp-ospf-loop-prev',
    title: 'OMP <-> OSPF Loop Prevention: domain-id, Down-Bit, External Tag & Dual-Edge Redistribution',
    level: 'Principal',
    studyTime: '3 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Apply RFC 4577 OSPF-over-VPN loop-prevention mechanisms (`domain-id`, Down-Bit, and External Route Tag) on Cisco Catalyst SD-WAN dual-edge sites to prevent Type 3/5/7 feedback loops.',
    tags: ['Catalyst SD-WAN', 'OMP', 'OSPF', 'domain-id', 'Down-Bit', 'External Tag'],
    overview: 'At a **dual-edge OSPF site**, Edge-1 redistributes OMP (AD **251**) into OSPF (AD **110**). Because **110 beats 251**, Edge-2 learns Edge-1’s redistributed prefix from the campus LAN, replaces its OMP route in the RIB, and tries to advertise it right back into OMP. Catalyst SD-WAN prevents this by borrowing **RFC 4577 MPLS VPN PE/CE loop-prevention rules**: the **Down-Bit (DN)** on Type 3/5/7 LSAs, matching **`domain-id`**, and **External Route Tags**.',
    keyConcepts: [
      { term: 'OSPF Down-Bit (DN-Bit)', detail: 'When an Edge redistributes an OMP prefix into OSPF with the same `domain-id`, it sets the **DN-bit (0x80)** in the LSA Options field (Type 3 summary or Type 5/7 external). Any other SD-WAN Edge acting as an ABR/ASBR for that VRF **ignores DN-bit-set LSAs** during SPF route calculation, breaking the redistribution loop automatically.' },
      { term: '`domain-id` Matching Behavior', detail: 'Every Edge in the same OSPF campus domain should share an identical `domain-id` (e.g., `10.10.0.1`). If `domain-id` matches, inter-area routes can appear as **O IA (Type 3)** rather than `O E2`, preserving internal campus routing hierarchy. Mismatched `domain-id` values force Type 5 external LSAs.' },
      { term: 'External Route Tag (VPN Route Tag)', detail: 'For Type 5/7 external LSAs (especially when a non-SD-WAN ABR sits between two Edges or an older switch clears the DN-bit), the **External Route Tag** (`route-tag`, derived from the BGP/OMP ASN or manually set) provides a second loop breaker. Both Edges drop incoming Type 5/7 LSAs carrying their own `domain-tag`.' }
    ],
    architectureDetails: [
      { term: 'The DN-Bit Blind Spot on Multi-Hop / Non-PE ABRs', title: 'The DN-Bit Blind Spot on Multi-Hop / Non-PE ABRs', detail: 'If a campus switch between Edge-1 and Edge-2 runs a legacy IOS release or acts as a **non-VRF-aware router**, it may ignore the DN-bit when computing its own path, forwarding traffic toward the wrong Edge. Verify every transit switch understands Type 5/7 metric preference and tag rules.' },
      { term: 'Area 0 vs Stub/NSSA Interaction', title: 'Area 0 vs Stub/NSSA Interaction', detail: 'DN-bit works on Type 3, Type 5, and Type 7 LSAs. However, when a Type 7 LSA is translated to Type 5 at an NSSA ABR, confirm the **external tag** is preserved so the peer SD-WAN Edge recognizes and drops the reflected LSA.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Do not use `capability vrf-lite` carelessly on an SD-WAN Edge—enabling it **disables DN-bit and domain-tag loop checks**! Only configure `capability vrf-lite` on non-SD-WAN downstream switches if they must accept DN-bit LSAs from the Edge.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Capture `show ip ospf <pid> database` before modifying `domain-id` or `domain-tag`. If legitimate intra-campus routes disappear from the peer Edge’s RIB, immediately inspect LSA Options/Tag fields and roll back the template change.' }
    ],
    cliConfigs: [
      {
        title: 'OSPF domain-id & External Tag Loop Protection (Simulated evidence)',
        label: 'OSPF domain-id & External Tag Loop Protection (Simulated evidence)',
        platform: 'Cisco IOS-XE Catalyst SD-WAN 17.15 — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
router ospf 10 vrf 10
 router-id 10.10.255.1
 domain-id 10.10.0.1
 domain-tag 65510
 redistribute omp metric 20 metric-type 1 subnets route-map RM-OMP-TO-OSPF
!
route-map RM-OMP-TO-OSPF permit 10
 set tag 65510
!
! NOTE: On downstream non-SD-WAN VRF-Lite switches (ONLY if they drop DN-bit LSAs):
! capability vrf-lite`
      },
      {
        title: 'Inspecting DN-Bit & External Tag in OSPF LSDB (Simulated evidence)',
        label: 'Inspecting DN-Bit & External Tag in OSPF LSDB (Simulated evidence)',
        platform: 'Cisco IOS-XE Catalyst SD-WAN 17.15 — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show ip ospf 10 database external 10.50.10.0
! Verify: Options: (No TOS-capability, DC, Upward) -> DN bit set on SD-WAN originated LSA
! Verify: External Route Tag: 65510
show ip ospf 10 | include Domain ID|Domain Tag|Loop`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show ip ospf 10 database external 10.50.10.0` shows `External Route Tag: 65510` and the Down-Bit set. On Edge-2, the route remains sourced from **OMP (AD 251)** rather than flipped to local OSPF (AD 110).',
    troubleshooting: [
      {
        symptom: 'Downstream VRF-Lite campus switch sees the LSA in its LSDB but refuses to install it in the RIB',
        causes: ['Downstream switch runs OSPF inside a VRF and sees the **DN-bit** set by the SD-WAN Edge, assuming a loop.'],
        resolution: ['On the downstream VRF-Lite switch (NOT on the SD-WAN Edge!), configure `capability vrf-lite` inside its `router ospf` VRF process so it ignores DN-bit checks.']
      },
      {
        symptom: 'Branch prefix oscillates between OMP (251) and OSPF (110) at a dual-edge hub',
        causes: ['`capability vrf-lite` was accidentally enabled on the SD-WAN Edge itself, bypassing DN-bit protection.', 'Mismatched `domain-tag` between Edge-1 and Edge-2 or missing tag filter on `advertise ospf external`.'],
        resolution: ['Remove `capability vrf-lite` from both SD-WAN Edges immediately.', 'Align identical `domain-id` and `domain-tag` on both Edges and verify `show ip ospf 10 database external` shows the tag preserved.']
      }
    ],
    interviewQA: [
      { q: 'What is the OSPF Down-Bit (DN-bit) and why is it critical on dual-edge SD-WAN sites?', a: 'B1-B2: It is a flag that tells a second SD-WAN router not to re-import a route that already came from the SD-WAN. Senior Detail: Per RFC 4577, when an Edge redistributes OMP into OSPF, it sets the DN-bit in Type 3/5/7 LSAs. A peer Edge receiving that LSA via the LAN ignores it for SPF calculation, preventing AD 110 from overriding OMP AD 251 and looping back into the overlay.', difficulty: 'Principal' },
      { q: 'When would you legitimately configure `capability vrf-lite` and on which device?', a: 'B1-B2: Only on a regular LAN switch that runs VRFs and is wrongly dropping SD-WAN routes—never on the WAN Edge itself. Senior Detail: Enabling `capability vrf-lite` on a non-PE VRF-Lite core switch suppresses the DN-bit check so it installs legitimate routes from the SD-WAN Edge. Turning it on at the SD-WAN Edge disables loop prevention between dual Edges.', difficulty: 'Principal' },
      { q: 'What role does `domain-id` play when integrating OSPF across two SD-WAN Edges?', a: 'B1-B2: It marks both Edges as belonging to the same OSPF group. Senior Detail: Matching `domain-id` allows routes redistributed from the same OSPF domain to be treated as inter-area (`O IA`, Type 3) rather than external (`O E1/E2`, Type 5), maintaining predictable OSPF route-type precedence and clean RFC 4577 semantics.', difficulty: 'Senior' },
      { q: 'Why keep `domain-tag` configured even when DN-bit is already active?', a: 'B1-B2: As a backup safety check in case another router modifies or ignores the DN-bit. Senior Detail: Some older routers or NSSA Type-7-to-Type-5 translations require explicit external route tags to identify VPN-originated LSAs reliably. Stacking DN-bit + `domain-tag` provides defense-in-depth against dual-edge loops.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Lab: Auditing DN-Bit, domain-id & capability vrf-lite Placement',
      objectives: ['Verify RFC 4577 LSA flags in simulated dual-edge OSPF output', 'Fix a VRF-Lite downstream blackhole without breaking Edge loop prevention'],
      steps: [
        'Trace an OMP prefix `10.50.10.0/24` injected by Edge-1 into VRF 10 OSPF toward a VRF-Lite core switch and Edge-2.',
        'Explain why Edge-2 drops the LSA while the VRF-Lite switch mistakenly drops it too until `capability vrf-lite` is added on the switch.',
        'Document the rollback step if `capability vrf-lite` is ever mistakenly pasted onto Edge-1.'
      ]
    },
    references: [
      { label: 'RFC 4577 — OSPF as the Provider/Customer Edge Protocol for BGP/MPLS IP VPNs', url: REFS.rfc4577 },
      { label: 'RFC 2328 — OSPF Version 2', url: REFS.rfc2328 },
      { label: 'Cisco Catalyst SD-WAN Routing Configuration Guide (IOS-XE 17)', url: REFS.sdwanRouting }
    ]
  });

  // 6
  addTopic(cisco, CAT, SUB_RT, {
    id: 'sdwan5d1-rt-dual-edge-dc-ha',
    title: 'Dual-Edge DC/Hub Mutual Redistribution: Active/Active vs Active/Standby Symmetry',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Engineer symmetric inbound and outbound routing across dual-edge SD-WAN Hubs/DCs, comparing Active/Active ECMP against deterministic Active/Standby failover to eliminate firewall state drops.',
    tags: ['Catalyst SD-WAN', 'Dual-Edge', 'Active/Active', 'Active/Standby', 'Symmetry', 'OMP'],
    overview: 'Production data centers deploy at least **two WAN Edge routers** for chassis, carrier, and maintenance redundancy. The central architectural choice is **Active/Active** (ECMP load sharing across both hubs) vs **Active/Standby** (deterministic single-hub preference). Whenever a **stateful firewall** sits inside the DC LAN between the SD-WAN Edges and servers, **path symmetry** is mandatory—asymmetric return traffic triggers TCP state drops and silent application freezes.',
    keyConcepts: [
      { term: 'Outbound Symmetry (Branches -> DC)', detail: 'Controlled via **OMP TLOC preference** (higher wins, default 0) or **route preference** (higher wins). In Active/Standby, set DC-Edge-1 TLOC preference to `200` and DC-Edge-2 to `100` so every branch deterministically forwards to DC-Edge-1.' },
      { term: 'Inbound Symmetry (DC -> Branches)', detail: 'Controlled via **service-side BGP `local-preference` / `MED` / `AS_PATH` prepend** or **OSPF E1/E2 seed metric**. To match outbound DC-Edge-1 preference, DC-Edge-1 must advertise branch prefixes with lower MED (or higher `local-pref` on DC core) than DC-Edge-2.' },
      { term: 'Active/Active & Stateful Firewall Constraint', detail: 'Active/Active doubles aggregate throughput and halves blast radius, **but only works cleanly** if: (a) the DC firewall runs in an active/active synchronized cluster or VRF-isolated bypass, or (b) both Edges steer traffic through a single VIP/load-balancer cluster with consistent session sync.' }
    ],
    architectureDetails: [
      { term: 'TLOC Extension vs Dual Independent WANs', title: 'TLOC Extension vs Dual Independent WANs', detail: 'Using **TLOC Extension** between Edge-1 and Edge-2 lets each router use the other’s physical WAN circuit (increasing circuit availability), but requires careful MTU sizing and separate subinterface bandwidth accounting so a link failover does not oversubscribe the cross-connect.' },
      { term: 'Graceful Drain During Maintenance', title: 'Graceful Drain During Maintenance', detail: 'For hitless upgrades on DC-Edge-1 in an Active/Standby pair, lower its OMP TLOC preference **and** increase its BGP `AS_PATH` prepend / OSPF seed metric first. Wait for traffic counters to drain to near zero before reloading the chassis.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never adjust only OMP preference (outbound) without adjusting DC core BGP/OSPF preference (inbound). Half-tuned failover creates immediate asymmetric forwarding across stateful firewalls.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Test failover symmetrically by shutting the LAN/BGP interface (not just WAN) on DC-Edge-1 during a scheduled window. Measure convergence (<1s with BFD) and retain saved route-map/OMP policy versions for instant revert.' }
    ],
    cliConfigs: [
      {
        title: 'DC-Edge-1 Primary vs DC-Edge-2 Standby Symmetry Tuning (Simulated evidence)',
        label: 'DC-Edge-1 Primary vs DC-Edge-2 Standby Symmetry Tuning (Simulated evidence)',
        platform: 'Cisco IOS-XE Catalyst SD-WAN 17.15 — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! === DC-Edge-1 (Primary: OMP TLOC pref 200, BGP MED 50) ===
sdwan
 omp
  send-path-limit 4
  address-family ipv4 vrf 10
   advertise bgp
  exit-address-family
!
route-map RM-OMP-TO-BGP-PRIMARY permit 10
 set metric 50
 set tag 65500
!
! === DC-Edge-2 (Standby: OMP TLOC pref 100, BGP MED 200 + prepend) ===
route-map RM-OMP-TO-BGP-STANDBY permit 10
 set metric 200
 set as-path prepend 65100 65100
 set tag 65500`
      },
      {
        title: 'Verifying Dual-Edge Active/Standby Path Selection (Simulated evidence)',
        label: 'Verifying Dual-Edge Active/Standby Path Selection (Simulated evidence)',
        platform: 'Cisco IOS-XE Catalyst SD-WAN 17.15 — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show sdwan omp routes vpn 10 10.10.100.0/24 detail | include TLOC|PREF|STATUS
show bgp vpnv4 unicast vrf 10 10.50.10.0/24
! Compare MED (50 vs 200) and AS_PATH on DC core switches`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): On branches, `show sdwan omp routes` selects DC-Edge-1 as `C,I,R` (installed/resolved) via higher TLOC preference `200`; on the DC core, `10.50.10.0/24` selects DC-Edge-1 via lower MED `50`, confirming symmetric forward and return paths.',
    troubleshooting: [
      {
        symptom: 'TCP connections establish briefly then freeze after moving from single-edge to dual-edge DC',
        causes: ['Forward path uses DC-Edge-1 (higher OMP pref), return path uses DC-Edge-2 (equal or lower BGP MED/OSPF cost).', 'DC stateful firewall drops return SYN-ACK or ACK because it never saw the initial SYN.'],
        resolution: ['Verify both directions: `show sdwan omp routes` on a branch AND `show ip route vrf 10` on the DC server gateway.', 'Align OMP preference with service-side BGP MED/`local-pref` or OSPF metric so both directions share the same primary Edge.']
      },
      {
        symptom: 'DC-Edge-1 fails over only partially when its LAN core link dies',
        causes: ['WAN tunnels remain UP, so branches keep sending to DC-Edge-1 because OMP route is withdrawn only after BGP/OSPF adjacency times out.'],
        resolution: ['Enable BFD on the service-side BGP/OSPF peering (e.g., 100–300 ms × 3) so route withdrawal occurs sub-second.', 'Verify `omp advertise` withdraws the DC prefix immediately when the service-side neighbor drops.']
      }
    ],
    interviewQA: [
      { q: 'Why does Active/Active dual-edge hub design often fail when a stateful firewall sits behind the Edges?', a: 'B1-B2: Because traffic can go in through one router/firewall and try to come back through the other, which breaks the session. Senior Detail: Without synchronized firewall session tables or symmetric hash pinning, asymmetric flows fail TCP state inspection. Active/Standby using matched OMP preference + BGP MED/local-pref guarantees deterministic symmetry.', difficulty: 'Senior' },
      { q: 'Which two knobs must always be changed together to drain traffic off DC-Edge-1 cleanly?', a: 'B1-B2: Both the SD-WAN side preference and the local DC network preference. Senior Detail: Lowering OMP TLOC/route preference steers branch-to-DC traffic away; raising BGP MED / `AS_PATH` prepend (or OSPF metric) steers DC-to-branch return traffic away. Changing only one creates a temporary asymmetric outage.', difficulty: 'Senior' },
      { q: 'What is the operational value of `send-path-limit` on vSmart and dual-edge hubs?', a: 'B1-B2: It controls how many backup paths get advertised so failover is fast. Senior Detail: By default vSmart advertises up to 4 equal/backup paths (`send-path-limit 4`). If a DC has >4 active TLOCs across 2–3 hubs, raising this limit ensures branches pre-install standby paths in FIB for sub-second failover.', difficulty: 'Principal' },
      { q: 'How do you handle maintenance upgrades on a dual-edge hub with zero dropped TCP sessions?', a: 'B1-B2: Shift traffic gracefully to the healthy hub first, wait, then upgrade. Senior Detail: Apply a pre-staged drain policy (lower OMP pref, higher BGP MED/prepend) on Edge-1, verify interface counters drop to baseline control traffic, upgrade IOS-XE, restore policies, and validate symmetric return before draining Edge-2.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Lab: Dual-Edge DC Symmetry & Maintenance Drain Design',
      objectives: ['Align outbound OMP preference with inbound BGP MED/OSPF metrics', 'Draft a hitless drain/upgrade checklist for a dual-edge DC pair'],
      steps: [
        'Build a dual-edge DC table specifying TLOC Color, TLOC Preference, BGP `local-pref`, MED, and `AS_PATH` prepend for Edge-1 and Edge-2.',
        'Simulate failure of the DC-Edge-1 LAN link and confirm both directions converge onto DC-Edge-2 without asymmetry.',
        'Write a 5-step maintenance drain and post-upgrade rollback verification procedure.'
      ]
    },
    references: [
      { label: 'Cisco Catalyst SD-WAN Design Guide (CVD)', url: REFS.sdwanDesign },
      { label: 'Cisco Catalyst SD-WAN Routing Configuration Guide (IOS-XE 17)', url: REFS.sdwanRouting }
    ]
  });

  // 7
  addTopic(cisco, CAT, SUB_RT, {
    id: 'sdwan5d1-rt-static-tracking-sla',
    title: 'Static Routes, IP SLA Object Tracking & Failover in Service VPNs',
    level: 'Senior',
    studyTime: '2 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Replace blind static routes in SD-WAN service VPNs with IP SLA-backed object tracking and floating static fallbacks to prevent silent blackholes during downstream firewall or ISP failures.',
    tags: ['Catalyst SD-WAN', 'Static Route', 'IP SLA', 'Object Tracking', 'Failover', 'Service VPN'],
    overview: 'Even in mature BGP/OSPF environments, service VPNs still use **static routes** for next-hop firewalls, legacy appliances, or DIA gateways. A plain static route stays installed in the RIB as long as the **egress Ethernet interface remains up/up**—blackholing traffic if the downstream firewall hangs or loses its upstream ISP. Pairing static routes with **IP SLA ICMP-echo probes + Track objects** withdraws the failing route from both the local RIB and **OMP** automatically.',
    keyConcepts: [
      { term: 'Blind Static Route vs Tracked Static Route', detail: 'Adding `track <num>` to `ip route vrf 10 ...` binds route installation to the **Up/Down state** of an IP SLA probe. When the tracked target stops replying beyond timeout/threshold, the route is immediately removed from the RIB and **withdrawn from OMP**, failing traffic over to a floating static route (higher AD, e.g., 250) or peer Edge.' },
      { term: 'Delay Up / Down Dampening', detail: 'Configure `delay down <sec> up <sec>` (e.g., `down 3 up 15`) on the `track` object to prevent transient packet loss from flapping OMP updates across the entire SD-WAN fabric. Fast down detection with slower up damping protects stability.' },
      { term: 'OMP Withdrawal & `advertise static`', detail: 'Under `sdwan omp address-family ipv4 vrf 10`, `advertise static` automatically advertises **only active static routes** present in the RIB. The instant the track object flips to `Down`, OMP withdraws the prefix across vSmart.' }
    ],
    architectureDetails: [
      { term: 'Source Interface Binding', title: 'Source Interface Binding', detail: 'Always bind `ip sla` probes to the exact **service VPN VRF** and source interface (`vrf 10`, `source-interface ...`). Never probe a target that is reachable only via the floating backup route itself, or the track object will flap endlessly (recursive oscillation).' },
      { term: 'Floating Static AD Sizing', title: 'Floating Static AD Sizing', detail: 'Place primary tracked static routes at AD `1` (or `10`) and backup floating static routes at AD `200` (still better than OMP AD `251` only if you want local fallback, or `252` if you prefer remote OMP hub fallback over a degraded local appliance).' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Ensure the remote probe target permits ICMP echo from the Edge’s service-side IP and is not rate-limited by CoPP or firewall DoS policies—false-positive ICMP drops will pull a healthy production route.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Before attaching `track <num>` to a live static route, test the `ip sla` probe standalone (`show ip sla statistics`) for 5–10 minutes to confirm 100% reachability. Remove `track <num>` to revert immediately to a static entry if probe flakiness appears.' }
    ],
    cliConfigs: [
      {
        title: 'Service VPN 10 Tracked Static Route with Floating Backup (Simulated evidence)',
        label: 'Service VPN 10 Tracked Static Route with Floating Backup (Simulated evidence)',
        platform: 'Cisco IOS-XE Catalyst SD-WAN 17.15 — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
ip sla 10
 icmp-echo 10.10.200.1 source-interface GigabitEthernet0/0/2
  vrf 10
  frequency 5
  threshold 2000
  timeout 2500
ip sla schedule 10 life forever start-time now
!
track 10 ip sla 10 reachability
 delay down 3 up 15
!
ip route vrf 10 0.0.0.0 0.0.0.0 10.10.200.1 track 10
ip route vrf 10 0.0.0.0 0.0.0.0 10.10.200.254 200 name BACKUP-FW
!
sdwan
 omp
  address-family ipv4 vrf 10
   advertise static
  exit-address-family`
      },
      {
        title: 'IP SLA & Track Object Verification (Simulated evidence)',
        label: 'IP SLA & Track Object Verification (Simulated evidence)',
        platform: 'Cisco IOS-XE Catalyst SD-WAN 17.15 — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show ip sla statistics 10
show track 10
show ip route vrf 10 0.0.0.0
show sdwan omp routes vpn 10 0.0.0.0/0`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show track 10` reports `Reachability is Up`; `show ip route vrf 10 0.0.0.0` installs next-hop `10.10.200.1` (AD 1). When `10.10.200.1` stops replying, track 10 goes `Down` after 3s, and traffic shifts to `10.10.200.254` (AD 200).',
    troubleshooting: [
      {
        symptom: 'Track object oscillates Up -> Down -> Up every 15–20 seconds (route flapping)',
        causes: ['Probe target is reached through the very route being tracked (recursive loop).', 'ICMP rate limiting on the downstream firewall drops occasional SLA probes.'],
        resolution: ['Pin a `/32` host route or directly connected probe target that never depends on the tracked default/summary route.', 'Relax `frequency`/`timeout` or add `delay down 10 up 30` and verify firewall CoPP ICMP allowance.']
      },
      {
        symptom: 'Tracked static route fails locally, but remote branches never receive the backup default route',
        causes: ['Missing `advertise static` under `sdwan omp address-family ipv4 vrf 10`.', 'OMP policy filters out `0.0.0.0/0` or backup static AD 200 is beaten by another route.'],
        resolution: ['Verify `show sdwan omp routes vpn 10 0.0.0.0/0` after shutting down the primary probe target.', 'Confirm centralized control policy permits the backup Edge’s default-route origination.']
      }
    ],
    interviewQA: [
      { q: 'Why is a plain static route risky for pointing a service VPN at a downstream firewall?', a: 'B1-B2: The router keeps sending traffic to a broken firewall as long as the cable stays plugged in. Senior Detail: Ethernet interfaces remain `up/up` even if the firewall software hangs or loses its upstream ISP. Without IP SLA tracking, the static route stays active in the RIB and OMP, creating a silent blackhole.', difficulty: 'Senior' },
      { q: 'What causes a recursive track flap and how do you prevent it?', a: 'B1-B2: The health check accidentally travels over the backup path and falsely thinks the primary path is fixed. Senior Detail: Always probe a directly connected next-hop or a host reachable strictly via the primary interface. Using `source-interface` and avoiding overlapping default routes breaks the feedback cycle.', difficulty: 'Senior' },
      { q: 'Why configure asymmetric `delay down` vs `delay up` timers on a track object?', a: 'B1-B2: You want to react fast when something breaks, but wait to be sure it is stable before switching back. Senior Detail: `delay down 3 up 15` (or longer) minimizes outage time on real failures while preventing a flapping upstream link from causing repeated OMP churn and TCP resets across all branches.', difficulty: 'Senior' },
      { q: 'How does choosing AD 200 vs AD 252 for a floating static route change failover behavior in SD-WAN?', a: 'B1-B2: It decides whether the router picks its local backup first or another SD-WAN hub first. Senior Detail: OMP routes have AD 251. A floating static at AD 200 wins over OMP (preferring local site exit), whereas AD 252 yields to OMP (preferring a remote healthy hub over a degraded local backup).', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Lab: Non-Flapping IP SLA Tracked Default Route in VPN 10',
      objectives: ['Configure IP SLA, `track`, and floating static routes in VRF 10', 'Verify dampening timers and OMP withdrawal behavior'],
      steps: [
        'Write an IP SLA + `track` config pointing to primary firewall `10.10.200.1` with backup `10.10.200.254` (AD 200).',
        'Verify that the probe target cannot recurse through the floating backup path.',
        'Trace the expected state of `show track 10`, `show ip route vrf 10 0.0.0.0`, and `show sdwan omp routes` at t=0s, t=5s, and t=25s after a simulated outage.'
      ]
    },
    references: [
      { label: 'Cisco Catalyst SD-WAN Routing Configuration Guide (IOS-XE 17)', url: REFS.sdwanRouting },
      { label: 'Cisco Catalyst SD-WAN System & Interfaces Guide (IOS-XE 17)', url: REFS.sdwanSysIf }
    ]
  });

  // 8
  addTopic(cisco, CAT, SUB_RT, {
    id: 'sdwan5d1-rt-vrf-leaking-shared-svc',
    title: 'Controlled Inter-VPN Route Leaking vs Firewall-Inspected Shared Services Hub',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Compare direct inter-VPN route leaking via SD-WAN centralized control policy against firewall-inspected Shared Services Hub hairpins for DNS, AD, NTP, and jump-host access across segmented VRFs.',
    tags: ['Catalyst SD-WAN', 'VRF Leaking', 'Shared Services', 'Extranet', 'Firewall', 'Segmentation'],
    overview: 'Enterprise SD-WAN separates traffic into isolated **service VPNs** (e.g., VPN 10 Corporate, VPN 20 IoT/OT, VPN 30 Guest). Almost immediately, every VPN needs access to **shared services** (DNS, Active Directory, NTP, SIEM, SCCM) sitting in VPN 99. Architects choose between **control-plane inter-VPN route leaking** (export/import on vSmart—zero firewall cost, no L7 inspection) and a **Shared Services Hub with stateful firewall insertion** (full L4–L7 inspection and audit logging).',
    keyConcepts: [
      { term: 'Control-Plane Route Leaking (vSmart `export-to`)', detail: 'A centralized control policy matches prefixes in VPN 99 (e.g., `10.99.10.0/24`) and exports them into VPN 10 and VPN 20—and symmetrically leaks VPN 10/20 client subnets back into VPN 99 for return routing. Zero extra hops through a firewall, **but zero stateful inspection** unless paired with local ACLs or data policies.' },
      { term: 'Firewall-Inspected Shared Services Hub (Preferred for Zero Trust)', detail: 'Keep VPN 10, 20, and 99 **strictly isolated in OMP**. Terminate each service VPN as a separate subinterface/zone on a DC stateful firewall (or Cloud Security / SASE). Every cross-VPN packet traverses the firewall, enabling **App-ID, IPS, logging, and deny-by-default** enforcement.' },
      { term: 'Symmetric Return Route Leakage Risk', detail: 'Forgetting to leak **both directions** (client -> shared service AND shared service -> client) is the #1 mistake in `export-to` policies. In addition, leaking overlapping RFC 1918 branch subnets across VRFs causes prefix collisions unless NAT or clean IPAM is enforced.' }
    ],
    architectureDetails: [
      { term: 'Policy Blast Radius & Accidental Transit', title: 'Policy Blast Radius & Accidental Transit', detail: 'Never leak `0.0.0.0/0` or overly broad `/8` supernets between VPNs. Restrict leaked prefix-lists to exact `/32` or `/24` shared-service server blocks (DNS, NTP, LDAP), otherwise VPN 20 IoT devices could reach VPN 10 user endpoints directly.' },
      { term: 'Local Hub Hairpin vs Cloud Inspection', title: 'Local Hub Hairpin vs Cloud Inspection', detail: 'At scale, hairpining all branch DNS/AD lookups to a single DC firewall adds latency. Place **redundant regional Shared Services Hubs** (each with its own firewall pair) or use local read-only AD/DNS cache appliances inside high-density campuses.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Verify non-overlapping IP address space across every VPN participating in route leaking before pushing a vSmart `export-to` policy. Unintended VPN leaking can violate **PCI-DSS, HIPAA, or OT/IT compliance boundaries** immediately.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Deploy `export-to` policies scoped to a single pilot `site-list` first. Validate `show sdwan omp routes vpn 10` and end-to-end DNS/AD queries; deactivate the centralized control policy from vSmart if any unintended subnet appears across VRFs.' }
    ],
    cliConfigs: [
      {
        title: 'vSmart Centralized Control Policy Inter-VPN Route Leak (Simulated evidence)',
        label: 'vSmart Centralized Control Policy Inter-VPN Route Leak (Simulated evidence)',
        platform: 'Cisco Catalyst SD-WAN Manager / vSmart 20.15 — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
policy
 lists
  vpn-list VPN-SHARED
   vpn 99
  vpn-list VPN-CONSUMERS
   vpn 10
   vpn 20
  prefix-list PL-SHARED-DNS-NTP
   ip-prefix 10.99.10.10/32
   ip-prefix 10.99.10.11/32
 control-policy CP-EXTRANET-SHARED
  sequence 10
   match route
    vpn-list VPN-SHARED
    prefix-list PL-SHARED-DNS-NTP
   action accept
    export-to
     vpn-list VPN-CONSUMERS
  sequence 20
   match route
    vpn-list VPN-CONSUMERS
   action accept
    export-to
     vpn-list VPN-SHARED
  default-action accept`
      },
      {
        title: 'Verifying Exported OMP Routes Across VRFs (Simulated evidence)',
        label: 'Verifying Exported OMP Routes Across VRFs (Simulated evidence)',
        platform: 'Cisco IOS-XE Catalyst SD-WAN 17.15 — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show sdwan omp routes vpn 10 10.99.10.10/32
show sdwan omp routes vpn 20 10.99.10.10/32
show sdwan omp routes vpn 99 | include 10.10.|10.20.
! Confirm VPN 10 and VPN 20 CANNOT see each other's prefixes!`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): Both VPN 10 and VPN 20 receive `/32` routes for `10.99.10.10/32` and `10.99.10.11/32` inside OMP, and VPN 99 receives consumer prefixes for return traffic. VPN 10 and VPN 20 remain strictly isolated from each other.',
    troubleshooting: [
      {
        symptom: 'VPN 10 clients can send DNS packets to `10.99.10.10`, but receive zero replies',
        causes: ['Policy only leaked VPN 99 -> VPN 10 and omitted the reverse `export-to VPN-SHARED` sequence for return routes.'],
        resolution: ['Add the reverse export sequence leaking VPN 10/20 client prefixes into VPN 99.', 'Verify with `show sdwan omp routes vpn 99` that the branch subnet is installed.']
      },
      {
        symptom: 'Security audit flags VPN 20 IoT endpoints reaching VPN 10 Corporate laptops',
        causes: ['Overly broad `export-to` policy leaked entire VPNs instead of `/32` shared services, or firewall policy between zones is `permit ip any any`.'],
        resolution: ['Restrict leaked prefixes to exact `/32` server IPs or migrate to a firewall-inspected Shared Services Hub enforcing least-privilege L4–L7 rules.', 'Confirm isolation via `show sdwan omp routes vpn 20` showing zero VPN 10 prefixes.']
      }
    ],
    interviewQA: [
      { q: 'When is a firewall-inspected Shared Services Hub better than direct vSmart route leaking?', a: 'B1-B2: Whenever security requires inspecting, logging, and controlling traffic between VRFs. Senior Detail: Control-plane `export-to` leaking gives L3 reachability with zero stateful inspection or IPS. Regulated environments (PCI, OT/IT, Guest) require terminating each VRF into separate stateful firewall zones so cross-VRF access is explicitly authorized and audited.', difficulty: 'Senior' },
      { q: 'What is the #1 misconfiguration in a vSmart `export-to` extranet control policy?', a: 'B1-B2: Forgetting to leak the return routes back to the shared-services VPN. Senior Detail: Routing is bidirectional; leaking `10.99.10.10/32` into VPN 10 lets packets reach the server, but without exporting VPN 10 prefixes into VPN 99, the server cannot route replies back.', difficulty: 'Senior' },
      { q: 'Why must leaked IP address spaces never overlap across VPNs?', a: 'B1-B2: Because the router cannot tell two identical networks apart once they are placed in the same table. Senior Detail: Route leaking removes VRF isolation for matched prefixes. Overlapping RFC 1918 blocks cause shadowing or misrouted replies; if overlap is unavoidable (e.g., M&A), insert NAT inside a firewall hub instead of leaking.', difficulty: 'Principal' },
      { q: 'Does leaking VPN 99 into VPN 10 and VPN 20 automatically let VPN 10 talk to VPN 20?', a: 'B1-B2: No, unless you leak them to each other or allow forwarding through the shared router. Senior Detail: OMP prevents direct VPN 10 <-> VPN 20 reachability if only VPN 99 is exchanged. However, if a router or server in VPN 99 has IP forwarding enabled without ACLs/firewall rules, it could inadvertently bounce packets between VPN 10 and VPN 20.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Lab: Comparing vSmart `export-to` Leak vs Firewall Shared Services Hub',
      objectives: ['Design a strict `/32` DNS/NTP extranet leak policy', 'Contrast compliance posture and blast radius against a firewall hub'],
      steps: [
        'Write a vSmart `control-policy` leaking only `10.99.10.10/32` and `10.99.10.11/32` from VPN 99 to VPN 10/20 with symmetric return.',
        'Draw the alternative firewall-inspected hub diagram showing separate firewall zones per VRF.',
        'Score both options on latency, firewall throughput cost, auditability, and PCI/OT compliance.'
      ]
    },
    references: [
      { label: 'Cisco Catalyst SD-WAN Policies Configuration Guide (IOS-XE 17)', url: REFS.sdwanPolicies },
      { label: 'Cisco Catalyst SD-WAN Design Guide (CVD)', url: REFS.sdwanDesign }
    ]
  });

  // 9
  addTopic(cisco, CAT, SUB_RT, {
    id: 'sdwan5d1-rt-default-route-design',
    title: 'Default Route Propagation: Central Hub Breakout, DIA Default & Floating Fallbacks',
    level: 'Senior',
    studyTime: '2 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Design deterministic `0.0.0.0/0` default-route propagation across Catalyst SD-WAN balancing Central Hub Internet Breakout, branch Direct Internet Access (DIA), and safe floating fallbacks.',
    tags: ['Catalyst SD-WAN', 'Default Route', 'DIA', 'Central Breakout', 'SIG', 'OMP'],
    overview: 'Every branch requires a clear answer to: **where does `0.0.0.0/0` go?** In Cisco Catalyst SD-WAN, there are three primary patterns: **(1) Centralized Hub Breakout** (OMP `0.0.0.0/0` from DC/Hub firewalls), **(2) Direct Internet Access (DIA)** (service-VPN static route pointing to transport VPN 0 NAT exit `ip route vrf 10 0.0.0.0 0.0.0.0 global` or SIG tunnel), and **(3) Hybrid** (DIA/SaaS local exit via data policy + Hub `0.0.0.0/0` fallback for everything else).',
    keyConcepts: [
      { term: 'OMP Default Route Origination (Hub Only)', detail: 'Originate `0.0.0.0/0` into OMP **only from designated DC/Regional Hubs**—never accidentally from a branch with a local NAT circuit. Filter branch-originated `0.0.0.0/0` at vSmart using a centralized control policy so a branch error cannot steal global internet traffic.' },
      { term: 'DIA Default via `ip route vrf 10 ... global` vs Data Policy', detail: 'A VPN 10 `ip route vrf 10 0.0.0.0 0.0.0.0 global` (AD 1) forces **all** non-specific traffic directly out the local WAN NAT interface (and beats OMP AD 251). Prefer **centralized data policy `nat vpn 0`** (with `fallback`) for selective DIA so corporate/unknown flows safely fall back to the hub if the local broadband link fails.' },
      { term: 'Primary/Secondary Hub `0.0.0.0/0` Preference', detail: 'When two regional hubs advertise `0.0.0.0/0`, assign higher **OMP TLOC preference** (or route preference in a vSmart control policy) to the closer hub per region, preventing inter-continental internet hairpins while keeping the remote hub as an automatic standby.' }
    ],
    architectureDetails: [
      { term: 'Never Advertise DIA `global` Route to OMP', title: 'Never Advertise DIA `global` Route to OMP', detail: 'If a branch uses a static DIA route (`global`), **never** enable `advertise static` unfiltered—otherwise the branch could leak `0.0.0.0/0` into OMP and hijack neighboring branches’ internet traffic through a small broadband line.' },
      { term: 'DIA Health Probes & `fallback` Behavior', title: 'DIA Health Probes & `fallback` Behavior', detail: 'Pair selective DIA data policies (`nat use-vpn 0`) with **tracker-based NAT fallback** (`nat vpn 0 fallback`). When local ISP reachability fails, traffic seamlessly falls back to the OMP Hub `0.0.0.0/0` route instead of blackholing.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Verify regional cloud/firewall inspection compliance before switching branches from Central Hub Breakout to DIA. Direct NAT exit bypasses DC firewalls unless paired with Cisco Umbrella SIG / Zscaler / local ZBFW.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Keep Hub `0.0.0.0/0` present in OMP during DIA pilot rollouts. Reverting a branch from DIA back to Central Hub Breakout is then as fast as removing the data policy `nat vpn 0` sequence or shutting the `global` static route.' }
    ],
    cliConfigs: [
      {
        title: 'Selective DIA via Data Policy with Safe Fallback (Simulated evidence)',
        label: 'Selective DIA via Data Policy with Safe Fallback (Simulated evidence)',
        platform: 'Cisco Catalyst SD-WAN Manager / vSmart 20.15 — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
policy
 lists
  app-list APP-M365-SAAS
   app office365
  site-list SITES-DIA-PILOT
   site-id 101-120
 data-policy DP-HYBRID-DIA
  vpn-list VPN-CORP
   sequence 10
    match
     app-list APP-M365-SAAS
    action accept
     nat use-vpn 0
     nat fallback
   sequence 20
    match
     source-ip 0.0.0.0/0
    action accept
  default-action accept`
      },
      {
        title: 'Checking Active Default Route Source on Branch Edge (Simulated evidence)',
        label: 'Checking Active Default Route Source on Branch Edge (Simulated evidence)',
        platform: 'Cisco IOS-XE Catalyst SD-WAN 17.15 — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show ip route vrf 10 0.0.0.0
show sdwan omp routes vpn 10 0.0.0.0/0 detail
show sdwan policy data-policy-filter`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show ip route vrf 10 0.0.0.0` shows the Hub OMP default (`AD 251`) as the RIB default, while `show sdwan policy data-policy-filter` confirms matched `office365` flows exit locally via `nat use-vpn 0` with `fallback` enabled.',
    troubleshooting: [
      {
        symptom: 'A single branch suddenly stops accessing the internet after losing its local broadband circuit during DIA',
        causes: ['Branch uses hard `ip route vrf 10 0.0.0.0 0.0.0.0 global` without tracker or `nat fallback`, overriding OMP Hub `0.0.0.0/0`.'],
        resolution: ['Replace the hard `global` static route with a tracker-backed route or centralized data policy `nat use-vpn 0` with `fallback` so traffic reverts to Hub OMP default.']
      },
      {
        symptom: 'All EMEA branches unexpectedly send internet traffic through a small pilot branch instead of the DC Hub',
        causes: ['Pilot branch originated `0.0.0.0/0` into OMP via `advertise static` and lacked a vSmart control policy blocking non-hub default routes.'],
        resolution: ['Add a vSmart control policy rejecting `0.0.0.0/0` from any `site-list` other than approved Hubs/DCs.', 'Disable `advertise static` or filter `0.0.0.0/0` with an outbound OMP prefix-list on the branch.']
      }
    ],
    interviewQA: [
      { q: 'Why is a centralized data policy (`nat use-vpn 0` + `fallback`) safer than a hard `ip route vrf 10 0.0.0.0 0.0.0.0 global` for DIA?', a: 'B1-B2: It lets you send only selected internet traffic out locally and automatically use the hub if the local ISP dies. Senior Detail: A hard `global` static route has AD 1 and overrides OMP AD 251 for all unknown destinations. Data policy NAT applies selectively per app/prefix and integrates with `fallback` so flows gracefully return to the OMP Hub default.', difficulty: 'Senior' },
      { q: 'What vSmart guardrail prevents a rogue branch from blackholing global internet traffic?', a: 'B1-B2: A centralized policy that only allows approved data centers to advertise `0.0.0.0/0`. Senior Detail: Attach a vSmart inbound control policy sequence matching `prefix-list 0.0.0.0/0` and permitting it exclusively from `site-list DC-HUBS` (rejecting all other sites) to eliminate blast radius from accidental redistribution.', difficulty: 'Senior' },
      { q: 'Why does regional `0.0.0.0/0` preference matter in a global SD-WAN?', a: 'B1-B2: So European branches use the European internet hub instead of crossing the ocean to a US hub. Senior Detail: Using vSmart control policy `set preference` per regional `site-list` ensures lowest latency and avoids wasting expensive transoceanic WAN bandwidth while retaining cross-region failover.', difficulty: 'Senior' },
      { q: 'What security gap opens up when switching a branch from Central Hub Breakout to DIA?', a: 'B1-B2: Traffic no longer passes through the main data center firewall before hitting the internet. Senior Detail: You must replace lost DC inspection with either local Edge ZBFW/IPS/URL filtering or cloud-delivered SIG tunnels (e.g., Cisco Umbrella / SSE) before enabling DIA for general user browsing.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Lab: Hybrid Default Route Policy (Hub Breakout + Selective M365 DIA)',
      objectives: ['Author a vSmart control policy protecting `0.0.0.0/0` origination', 'Configure selective DIA data policy with safe Hub fallback'],
      steps: [
        'Write a vSmart control policy allowing `0.0.0.0/0` exclusively from Hub sites `1–2`.',
        'Create a data policy steering `office365` locally via `nat use-vpn 0` with `fallback` for branch `site-list 101-120`.',
        'Document the exact failover path when the local broadband circuit fails mid-session.'
      ]
    },
    references: [
      { label: 'Cisco Catalyst SD-WAN Policies Configuration Guide (IOS-XE 17)', url: REFS.sdwanPolicies },
      { label: 'Cisco Catalyst SD-WAN Design Guide (CVD)', url: REFS.sdwanDesign }
    ]
  });

  // 10
  addTopic(cisco, CAT, SUB_RT, {
    id: 'sdwan5d1-rt-tshoot-asym-loops',
    title: 'Troubleshooting Routing Loops, Suboptimal Hairpins & Asymmetric Return Paths',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Execute a structured, repeatable triage methodology for Catalyst SD-WAN routing loops, dual-edge hairpins, and asymmetric return paths using OMP, RIB, CEF, and Packet Trace.',
    tags: ['Catalyst SD-WAN', 'Troubleshooting', 'Routing Loop', 'Hairpin', 'Asymmetry', 'Packet Trace'],
    overview: 'Routing anomalies in Catalyst SD-WAN rarely show up as a simple `down/down` interface. They manifest as **TTL-expired drops**, **high latency from regional hairpins**, **one-way TCP freezes across firewalls**, or **CPU spikes from OMP/BGP churn**. A Principal architect troubleshoots systematically across **four planes**: (1) Control Plane (`vSmart` & `OMP`), (2) Service-Side RIB (`BGP`/`OSPF`/`EIGRP`), (3) Data Plane (`CEF` & `packet-trace`), and (4) Firewall/Stateful Inspection symmetry.',
    keyConcepts: [
      { term: 'Diagnosing Loops via `traceroute` & Repeating Hops', detail: 'An alternating A-B-A-B hop pattern in `traceroute vrf 10` confirms a forwarding loop. Immediately check **which Edge owns the route in RIB** (`OMP 251` vs `BGP 20` / `OSPF 110` / `EIGRP 170`) and verify loop-prevention attributes (`AS_PATH`, `SOO`, `DN-bit`, `domain-tag`).' },
      { term: 'Diagnosing Suboptimal Hairpins', detail: 'A hairpin occurs when branch-to-branch traffic unexpectedly transits a Hub DC because of a missing direct tunnel, overly broad Hub-and-Spoke control policy, or a `0.0.0.0/0` fallback route overriding a more-specific branch prefix.' },
      { term: 'IOS-XE `debug platform condition` Packet-Trace', detail: 'When counters look healthy yet flows silently fail, **Cisco IOS-XE Packet-Trace** captures exact ingress/egress interfaces, applied SD-WAN data policies, NAT translation, and drop reason codes (`Drop: FwDrop`, `Drop: NoRoute`, `Drop: NatFail`) with minimal CPU impact.' }
    ],
    architectureDetails: [
      { term: '4-Step Deterministic Triage Workflow', title: '4-Step Deterministic Triage Workflow', detail: 'Always run checks in order: **(1)** Compare `show sdwan omp routes vpn 10 <dst>` on source Edge, vSmart, and destination Edge; **(2)** Verify `show ip route vrf 10 <dst>` AD & next-hop on both DC Edges; **(3)** Trace actual packet lookup with `show ip cef vrf 10 <dst> detail`; **(4)** Capture bidirectional packets with Packet-Trace to catch asymmetry.' },
      { term: 'Differentiating Control-Plane Churn vs Data-Plane Loop', title: 'Differentiating Control-Plane Churn vs Data-Plane Loop', detail: 'Rapidly changing `OMP` sequence/version numbers and BGP `updates` counters rising every second point to a **mutual redistribution feedback loop** (control-plane churn). Stable routes with alternating `traceroute` hops point to a **static/PBR forwarding loop**.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Always apply strict IP/interface match conditions on IOS-XE `debug platform condition` before starting Packet-Trace on a busy hub router. Unfiltered captures can consume CPU/memory and degrade live throughput.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Always finish a Packet-Trace session with `debug platform packet-trace stop` and `clear platform condition all`. If a live redistribution loop threatens hub stability, break the loop immediately by shutting the suspect **service-side BGP/OSPF redistribution** (`no redistribute omp`) on the secondary hub first.' }
    ],
    cliConfigs: [
      {
        title: '4-Plane Loop & Asymmetry Verification Suite (Simulated evidence)',
        label: '4-Plane Loop & Asymmetry Verification Suite (Simulated evidence)',
        platform: 'Cisco IOS-XE Catalyst SD-WAN 17.15 — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Step 1: Control-plane OMP route check (compare on Edge + vSmart)
show sdwan omp routes vpn 10 10.50.10.0/24 detail | include STATUS|FROM|TLOC|ORIGIN
! Step 2: RIB administrative distance check (spot AD 20/110/170 beating OMP 251!)
show ip route vrf 10 10.50.10.0
! Step 3: Exact CEF forwarding next-hop
show ip cef vrf 10 10.50.10.0 detail
! Step 4: Forward & return traceroute inside VRF 10
traceroute vrf 10 10.50.10.10 source GigabitEthernet0/0/2`
      },
      {
        title: 'Targeted IOS-XE Packet-Trace for Silent Drops (Simulated evidence)',
        label: 'Targeted IOS-XE Packet-Trace for Silent Drops (Simulated evidence)',
        platform: 'Cisco IOS-XE Catalyst SD-WAN 17.15 — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
debug platform condition ipv4 10.50.10.10/32 both
debug platform condition start
debug platform packet-trace packet 64 fia-trace data-size 128
debug platform packet-trace start
! ... reproduce flow ...
show platform packet-trace summary
! Mandatory cleanup:
debug platform packet-trace stop
debug platform condition stop
clear platform condition all`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show platform packet-trace summary` displays exact ingress/egress interfaces and `FWD`/`DROP` verdict (e.g., `DROP: NatFail` or `FWD: Tunnel1001`). Matching forward and return Edge IDs confirm symmetry.',
    troubleshooting: [
      {
        symptom: 'Control-plane CPU spikes at 80–90% on dual-edge hubs with rising BGP/OMP update counters',
        causes: ['Mutual redistribution loop between OMP (AD 251) and service-side BGP/OSPF/EIGRP flipping route ownership continuously.'],
        resolution: ['Temporarily break the loop by removing `redistribute omp` on DC-Edge-2 to stabilize control planes.', 'Add missing `overlay-as`, `SOO`, `DN-bit`/`domain-tag`, or `omp-tag` filtering before re-enabling dual-edge redistribution.']
      },
      {
        symptom: 'Branch-to-branch ping succeeds with 95ms RTT instead of expected 12ms direct RTT',
        causes: ['Missing direct BFD tunnel between branches (symmetric NAT/firewall blocking UDP 12346), forcing Hub fallback.', 'Centralized control policy forces Hub-and-Spoke TLOC rewrite.'],
        resolution: ['Check `show sdwan bfd sessions` for missing direct branch TLOC pair.', 'Inspect `show sdwan omp routes vpn 10 <peer-branch> detail` to verify whether next-hop TLOC is the remote branch or a Hub.']
      }
    ],
    interviewQA: [
      { q: 'What is the fastest way to tell whether a dual-edge hub outage is a forwarding loop or a control-plane churn loop?', a: 'B1-B2: Check if the routing table keeps changing rapidly or stays still while packets bounce back and forth. Senior Detail: Rising BGP/OMP update rates and fluctuating route ages indicate mutual redistribution churn. Stable routes with repeating A-B-A-B hops in `traceroute` indicate a static, PBR, or data-plane forwarding loop.', difficulty: 'Principal' },
      { q: 'Why does `show ip cef vrf 10` matter even after verifying `show sdwan omp routes`?', a: 'B1-B2: Because OMP shows what was learned, while CEF shows where the router actually sends packets right now. Senior Detail: A prefix can look healthy in OMP yet be overridden in the RIB by a lower-AD protocol (e.g., BGP 20, OSPF 110, static 1) or redirected by a local PBR/data policy before CEF forwards it.', difficulty: 'Senior' },
      { q: 'What cleanup commands are mandatory after running IOS-XE Packet-Trace in production?', a: 'B1-B2: You must stop the trace and clear the match conditions so the router does not stay under extra load. Senior Detail: Run `debug platform packet-trace stop`, `debug platform condition stop`, and `clear platform condition all` immediately after reproducing the issue to avoid stale packet buffers or unintended future triggers.', difficulty: 'Senior' },
      { q: 'How do you isolate a one-way stateful firewall drop caused by asymmetric routing in 60 seconds?', a: 'B1-B2: Trace the path from client to server and from server back to client, and compare which routers they cross. Senior Detail: Check `show sdwan omp routes` on the branch (forward hub) and `show ip route vrf 10` on the DC core (return hub). Any mismatch between forward and return Edge IDs when a stateful firewall sits inline explains immediate TCP resets/freezes.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Lab: 4-Plane Triage Drill — Loop, Hairpin & Asymmetry',
      objectives: ['Classify three simulated symptoms by plane (OMP / RIB / CEF / Firewall)', 'Draft exact Packet-Trace capture + cleanup commands'],
      steps: [
        'Given Symptom A (A-B-A-B traceroute), Symptom B (95ms RTT branch-to-branch), and Symptom C (SYN-ACK dropped at DC FW), map each to its root plane.',
        'List the exact 3 `show` commands you would run first for each symptom.',
        'Write the scoped `debug platform condition` and mandatory cleanup block for a single failing flow `10.50.10.10/32`.'
      ]
    },
    references: [
      { label: 'Cisco Catalyst SD-WAN Qualified CLI Command Reference', url: REFS.sdwanCmdRef },
      { label: 'Cisco Catalyst SD-WAN Routing Configuration Guide (IOS-XE 17)', url: REFS.sdwanRouting }
    ]
  });

  // =========================================================================
  // SUBCATEGORY 2: sdwan-templates-policies (15 topics)
  // =========================================================================

  // 11
  addTopic(cisco, CAT, SUB_POL, {
    id: 'sdwan5d1-cfg-groups-feature-profiles',
    title: 'Configuration Groups & Feature Profiles (UX 2.0): Architecture vs Legacy Templates',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Architect modular Cisco Catalyst SD-WAN Manager UX 2.0 Configuration Groups using reusable Feature Profiles (System, Transport, Service, Policy Object, CLI) and compare lifecycle scaling against legacy Feature/Device Templates.',
    tags: ['Catalyst SD-WAN', 'UX 2.0', 'Configuration Groups', 'Feature Profiles', 'Templates', 'Automation'],
    overview: 'Starting with Catalyst SD-WAN Manager 20.12+, **UX 2.0 Configuration Groups** replace rigid legacy **Device Templates** with a modular, API-first hierarchy built on **Feature Profiles** (System, Transport & Management, Service, Policy Object, Embedded Security, and CLI). Unlike legacy templates—which forced teams to clone entire Device Templates for minor interface differences—Configuration Groups decouple **what features exist** from **per-site variable values** and allow independent profile reuse across sites.',
    keyConcepts: [
      { term: 'Modular Feature Profiles vs Monolithic Device Templates', detail: 'In UX 2.0, a **System Profile** (NTP, SNMP, AAA, Banner) can be shared across 10 different Configuration Groups simultaneously. Updating an NTP server inside that single System Profile automatically stages the change across every linked group—unlike legacy templates where duplicating Device Templates multiplied drift.' },
      { term: 'Workflow-Guided Topology & Parcel Architecture', detail: 'Each Feature Profile contains granular **parcels** (JSON-backed objects rendered cleanly via REST API `/v1/feature-profile/...`). Adding an optional VPN or subinterface no longer requires cloning the whole template family if designed cleanly with variable placeholders or separate Service Profiles.' },
      { term: 'API-First IaC Alignment (Terraform / Ansible)', detail: 'Configuration Groups were built around **RESTful JSON schemas** rather than legacy string-encoded feature template blobs. This dramatically simplifies GitOps pipelines, automated pre-commit diffing, and CI/CD drift remediation.' }
    ],
    architectureDetails: [
      { term: 'Designing Reusable Profile Boundaries', title: 'Designing Reusable Profile Boundaries', detail: 'Split Feature Profiles by **rate of change and ownership**: Global System Profile (NOC/SecOps standards), Regional Transport Profile (ISP/MPLS color models), Site-Type Service Profile (Small Branch / Large Campus / Hub), and Policy Object Profile (prefixes/SLA/zones).' },
      { term: 'UX 2.0 vs Legacy Feature Templates Limitations', title: 'UX 2.0 vs Legacy Feature Templates Limitations', detail: 'Verify release-specific feature parity (e.g., niche legacy serial/voice modules or custom CLI stanzas) before forcing 100% of routers onto Configuration Groups. UX 2.0 supports a dedicated **CLI Profile** as a temporary escape hatch for unsupported knobs.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'A single SD-WAN Edge router can be managed by **either** a legacy Device Template **or** a Configuration Group—never both simultaneously. Updating a shared Feature Profile affects **every** Configuration Group referencing it on the next deploy cycle.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Enable **Change Validation / Config Diff** before every Configuration Group deploy. Use Manager’s **Config Group Versioning** or automated REST API JSON exports stored in Git to revert a bad profile update cleanly.' }
    ],
    cliConfigs: [
      {
        title: 'Inspecting UX 2.0 Rendered Config & NETCONF Sync (Simulated evidence)',
        label: 'Inspecting UX 2.0 Rendered Config & NETCONF Sync (Simulated evidence)',
        platform: 'Cisco IOS-XE Catalyst SD-WAN 17.15 — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Verify router is in vManage/Manager managed mode (not CLI mode)
show sdwan system status | include vManaged|Personality|Version
! Inspect active transaction diff / running SD-WAN config rendered from Config Group
show running-config sdwan | section omp|system|interface
show netconf-yang sessions`
      },
      {
        title: 'UX 2.0 Configuration Group REST API Structure (Simulated evidence)',
        label: 'UX 2.0 Configuration Group REST API Structure (Simulated evidence)',
        platform: 'Catalyst SD-WAN Manager 20.15 REST API — Simulated evidence',
        code: `{
  "simulatedEvidence": "Device tested: 0",
  "endpoint": "GET /dataservice/v1/config-group",
  "name": "CG-BRANCH-DUAL-WAN",
  "solution": "sdwan",
  "profiles": [
    { "type": "system", "name": "FP-SYS-GLOBAL-STD" },
    { "type": "transport", "name": "FP-TRANS-INET-MPLS" },
    { "type": "service", "name": "FP-SVC-CORP-IOT-GUEST" },
    { "type": "policy-object", "name": "FP-PO-ENTERPRISE-LISTS" }
  ]
}`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `GET /dataservice/v1/config-group` returns modular profile references with independent lifecycles; `show sdwan system status` confirms `vManaged: true` and synchronized NETCONF transaction state.',
    troubleshooting: [
      {
        symptom: 'A minor change to a shared System Feature Profile unexpectedly stages edits on 400 unrelated branch routers',
        causes: ['Shared profile is referenced by multiple Configuration Groups without environment separation (Prod vs Pilot/Lab).'],
        resolution: ['Maintain separate `PILOT` and `PROD` versions of shared Feature Profiles, validate on pilot sites first, then promote changes to `PROD` groups.']
      },
      {
        symptom: 'Deployment fails with NETCONF transaction validation error on an IOS-XE Edge',
        causes: ['Variable mismatch, missing dependent interface/VRF parcel, or unsupported IOS-XE release syntax for a UX 2.0 parcel.'],
        resolution: ['Review the exact **Config Diff** and NETCONF error line in Manager task logs; verify Edge IOS-XE version against the Manager 20.x compatibility matrix.']
      }
    ],
    interviewQA: [
      { q: 'What is the biggest operational improvement UX 2.0 Configuration Groups bring over legacy Device Templates?', a: 'B1-B2: You can reuse building blocks cleanly across different router types instead of cloning whole templates. Senior Detail: Feature Profiles and JSON parcels decouple shared global standards (System/AAA/SNMP) from site-specific transport/service designs and align natively with REST API/GitOps automation—eliminating template sprawl.', difficulty: 'Senior' },
      { q: 'Why should architects separate `PILOT` and `PROD` Feature Profiles even inside Configuration Groups?', a: 'B1-B2: So testing a change does not accidentally push to all live branches at once. Senior Detail: Because a shared Feature Profile propagates updates to every linked Configuration Group on deploy, environment isolation (`PILOT` vs `PROD`) prevents a global System or Policy Object mistake from hitting production hubs simultaneously.', difficulty: 'Senior' },
      { q: 'Can a Catalyst SD-WAN Edge run a legacy Device Template and a UX 2.0 Configuration Group at the same time?', a: 'B1-B2: No, each router can only be managed by one model at a time. Senior Detail: Manager enforces exclusive ownership per device UUID. You can run legacy templates on old sites and Configuration Groups on new sites in the same fabric during phased migration, but never stack both on the same Edge.', difficulty: 'Senior' },
      { q: 'What happens if a required IOS-XE knob is missing from the UX 2.0 GUI parcels?', a: 'B1-B2: You can place it in a CLI Profile temporarily until native support arrives. Senior Detail: Treat the CLI Profile as a controlled exception with ticket tracking and code comments; review each Manager/IOS-XE upgrade to retire CLI workarounds back into native parcels for full validation and API schema safety.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Lab: Designing a Modular UX 2.0 Profile Hierarchy',
      objectives: ['Decompose a 3-archetype enterprise (Branch, Campus, Hub) into reusable Feature Profiles', 'Define change-control ownership per profile'],
      steps: [
        'List the exact Feature Profiles (`System`, `Transport`, `Service`, `Policy Object`) for Small Branch, Dual-WAN Branch, and Dual-Edge DC Hub.',
        'Identify which profiles are shared globally vs regionally vs per-archetype.',
        'Document a Pilot -> Wave 1 -> Prod promotion workflow using Config Group versioning.'
      ]
    },
    references: [
      { label: 'Cisco Catalyst SD-WAN Configuration Groups Guide (UX 2.0)', url: REFS.sdwanUx20 },
      { label: 'Cisco Catalyst SD-WAN Design Guide (CVD)', url: REFS.sdwanDesign }
    ]
  });

  // 12
  addTopic(cisco, CAT, SUB_POL, {
    id: 'sdwan5d1-cfg-legacy-templates-mig',
    title: 'Legacy Feature/Device Templates to Configuration Groups: Migration Strategy & Gotchas',
    level: 'Senior',
    studyTime: '2 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Plan a zero-downtime, wave-based migration from legacy Cisco vManage Feature/Device Templates to UX 2.0 Configuration Groups, accounting for Config Diff surprises, CLI Add-On translation, and rollback.',
    tags: ['Catalyst SD-WAN', 'Migration', 'Legacy Templates', 'Configuration Groups', 'UX 2.0', 'Config Diff'],
    overview: 'Existing brownfield SD-WAN deployments often manage hundreds of Edges with legacy **Feature/Device Templates**. Migrating to **UX 2.0 Configuration Groups** is **not** a flag day: Catalyst SD-WAN Manager provides built-in conversion/migration workflows, yet differences in **default values, parcel ordering, and CLI Add-On mappings** can trigger unexpected NETCONF diffs or interface flaps if pushed blindly across production routers.',
    keyConcepts: [
      { term: 'Zero-Traffic-Impact Goal: Empty Side-by-Side Diff', detail: 'The golden rule of template-to-Config-Group migration is verifying that the **Configuration Diff** between the running legacy Device Template config and the target Configuration Group config is **cosmetic/zero-impact** (no WAN interface reset, no OMP/BGP teardown, no VPN IP rewrite).' },
      { term: 'Wave-Based Migration Ordering', detail: 'Migrate in strict risk order: **(1) Lab/Virtual Edges** -> **(2) Single non-critical pilot branch** -> **(3) Wave of 5–10 typical branches** -> **(4) Dual-WAN/Complex campuses** -> **(5) DC/Regional Hubs last** during maintenance windows.' },
      { term: 'Legacy Policy / Localized Policy Parity', detail: 'Legacy templates reference classic Policy Lists and Localized Policies, while UX 2.0 uses **Policy Object Profiles** and **Topology/Application/Security Profiles**. Always audit every route-map, prefix-list, ACL, and SLA class before cutover.' }
    ],
    architectureDetails: [
      { term: 'Common Migration Gotchas', title: 'Common Migration Gotchas', detail: 'Watch for: (1) implicit default MTU/bandwidth values differing from legacy templates, (2) legacy `CLI Add-On` snippets failing strict UX 2.0 order checks, (3) variable naming drift breaking CSV bulk imports, and (4) missing `vrf` / `subinterface` sequence numbers.' },
      { term: 'Pre-Migration Backup Baseline', title: 'Pre-Migration Backup Baseline', detail: 'Export **full CSV device variable files**, legacy template JSONs, and `show running-config` snapshots from every Edge before migrating a wave. Store snapshots in versioned Git or secure backup storage.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Confirm Manager and Edge IOS-XE versions support the target Configuration Group migration tool cleanly. Never migrate a **hub Edge pair simultaneously**—always leave the standby hub untouched on its proven template until the primary passes validation.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'If a Configuration Group push introduces an unexpected diff or drops a tunnel, **do not hand-edit CLI**—re-attach the Edge to its original legacy Device Template using the saved CSV variables snapshot. Manager restores the prior working config atomically.' }
    ],
    cliConfigs: [
      {
        title: 'Pre- and Post-Migration Baseline Snapshot (Simulated evidence)',
        label: 'Pre- and Post-Migration Baseline Snapshot (Simulated evidence)',
        platform: 'Cisco IOS-XE Catalyst SD-WAN 17.15 — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Capture before migrating from Device Template to Config Group:
show sdwan control connections | include UP
show sdwan bfd sessions | include up
show ip route vrf 10 summary
show bgp vpnv4 unicast vrf 10 summary
show running-config | redirect bootflash:pre-ux20-mig.cfg`
      },
      {
        title: 'Comparing Running Config Against Backup (Simulated evidence)',
        label: 'Comparing Running Config Against Backup (Simulated evidence)',
        platform: 'Cisco IOS-XE Catalyst SD-WAN 17.15 — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show archive config differences bootflash:pre-ux20-mig.cfg system:running-config
! Goal: ZERO unexpected deletions on Tunnel, BGP, OMP, OSPF, or VRF stanzas`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show archive config differences` displays zero unexpected deletions or resets across `interface Tunnel`, `router bgp`, `router ospf`, and `sdwan omp`; all control connections and BFD sessions remain `UP`.',
    troubleshooting: [
      {
        symptom: 'Config Diff shows a WAN GigabitEthernet or Tunnel interface being removed and re-created during migration',
        causes: ['Mismatch in subinterface naming, encapsulation dot1q order, or color/IP variable binding inside the new Transport Profile.'],
        resolution: ['Abort the push immediately—do NOT click Deploy. Fix the Transport Profile parcel binding until the Config Diff removes zero active WAN lines.']
      },
      {
        symptom: 'Rollout halts because legacy CSV column names do not map to the new Configuration Group schema',
        causes: ['UX 2.0 auto-generates JSON parcel variable names that differ from legacy `//site_id` or custom CSV headers.'],
        resolution: ['Download the fresh blank CSV template from the target Configuration Group and script a deterministic column-mapping transform validated in Python before upload.']
      }
    ],
    interviewQA: [
      { q: 'What is the single most important check before clicking Deploy when migrating a live router to a Configuration Group?', a: 'B1-B2: Reading the configuration diff to verify nothing critical will be deleted or restarted. Senior Detail: You must confirm zero unintended changes to WAN interfaces, Tunnel/TLOC definitions, OMP/BGP/OSPF neighbors, and VRFs. Any destructive diff indicates a parcel or variable mapping mismatch—stop before deploying.', difficulty: 'Senior' },
      { q: 'Why should DC Hubs always be migrated in the final wave?', a: 'B1-B2: Because a mistake on a hub impacts all connected branches at once. Senior Detail: Hubs aggregate control/data transit, mutual redistribution, and stateful firewall symmetry. Validating UX 2.0 parity on lab, pilot, and branch archetypes first eliminates tool/template bugs before touching high-blast-radius hubs.', difficulty: 'Senior' },
      { q: 'How do you roll back cleanly if a migrated Edge experiences unexpected behavior post-cutover?', a: 'B1-B2: Re-attach the router to its old Device Template using the saved backup values. Senior Detail: Manager supports atomic re-attachment to the retained legacy Device Template + exported CSV variable snapshot. Never patch with ad-hoc CLI, which causes split-brain drift.', difficulty: 'Senior' },
      { q: 'What extra caution is required for legacy `CLI Add-On` templates during migration?', a: 'B1-B2: Old custom CLI snippets may conflict with the new layout or order of commands. Senior Detail: Audit every line in CLI Add-Ons to check whether it now exists as a native UX 2.0 parcel (avoiding duplicates) and test remaining CLI lines inside a lab Config Group to verify clean NETCONF commit ordering.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Lab: Pre-Migration Config Diff & Rollback Readiness Gate',
      objectives: ['Design a 5-wave migration schedule', 'Create a go/no-go Config Diff checklist before approving production pushes'],
      steps: [
        'Sequence 5 migration waves (Lab -> Pilot -> Small Branch -> Campus -> Dual-Edge Hubs) with soak times and exit criteria.',
        'List 6 mandatory "STOP immediately" diff signatures (e.g., `no interface Tunnel`, `no router bgp`, `no ip route`).',
        'Document the exact rollback SLA and CSV snapshot restore procedure.'
      ]
    },
    references: [
      { label: 'Cisco Catalyst SD-WAN Configuration Groups Guide (UX 2.0)', url: REFS.sdwanUx20 },
      { label: 'Cisco Catalyst SD-WAN Qualified CLI Command Reference', url: REFS.sdwanCmdRef }
    ]
  });

  // 13
  addTopic(cisco, CAT, SUB_POL, {
    id: 'sdwan5d1-cfg-variables-csv-hygiene',
    title: 'Template Variable Hygiene, CSV Bulk Onboarding & Pre-Commit Diff Validation',
    level: 'Senior',
    studyTime: '2 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Establish strict naming conventions, validation checks, and Git-backed CSV bulk onboarding hygiene to eliminate silent copy/paste typos across hundreds of Catalyst SD-WAN Edges.',
    tags: ['Catalyst SD-WAN', 'Variables', 'CSV', 'Bulk Onboarding', 'Diff Validation', 'Hygiene'],
    overview: 'At 200+ branches, manual GUI entry per device fails fast—engineers rely on **CSV bulk variable imports** into Device Templates or UX 2.0 Configuration Groups. Yet a single Excel auto-format bug (stripping leading zeros, turning `10.1.2.0` into text, or shifting a row) can assign duplicate **System IPs**, wrong **Site IDs**, or mismatched **VLAN gateways**. Rigorous variable naming, schema validation, and **pre-commit diff gating** prevent mass outages.',
    keyConcepts: [
      { term: 'Deterministic Variable Naming Convention', detail: 'Avoid vague auto-generated names like `ip_addr_1`. Adopt structured names encoding **VPN, role, and attribute**: e.g., `sys_ip`, `site_id`, `vpn0_ge000_inet_ip`, `vpn10_vlan100_gw_ip`, `vpn10_bgp_peer_ip`. Clear names slash CSV mapping errors during audits and team handovers.' },
      { term: 'Excel Hazards & Plain-UTF-8 CSV Discipline', detail: 'Microsoft Excel silently strips leading zeros, converts large numbers to scientific notation (`1E+12`), and introduces CRLF/BOM characters that break Manager parsers or API importers. Edit bulk CSVs via **VS Code, Python `csv`, or structured YAML-to-CSV generators**, never raw Excel saves.' },
      { term: 'Device-Specific vs Global Variables', detail: 'Only parameterize values that genuinely vary per site (IPs, Site ID, System IP, hostname, BGP neighbor IP). Hardcode enterprise standards (NTP servers, syslog IPs, BFD multipliers, SNMP RO/v3 policies, MTU) as **Global** so branches cannot drift.' }
    ],
    architectureDetails: [
      { term: 'Automated Pre-Flight CSV Linter Rules', title: 'Automated Pre-Flight CSV Linter Rules', detail: 'Before uploading any CSV to Manager, validate programmatically: (1) unique `csv-deviceId` / `sys_ip` / `site_id`, (2) valid IPv4 CIDR syntax & subnet containment, (3) zero trailing whitespace or empty required cells, and (4) matching header count per row.' },
      { term: 'Staged Rollout Batching', title: 'Staged Rollout Batching', detail: 'Never push a 300-row CSV update in one blind batch. Slice into **10–25 router waves** with automatic health checks (`control connections`, `BFD`, `OMP route count`) between waves.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Changing a **System IP** or **Site ID** variable on a live router forces a **control-plane / TLOC teardown and rebuild** (outage!). Lock those variables as immutable in change review after Day-0 provisioning.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Commit every approved CSV snapshot to Git (`templates/prod/wave-YYYYMMDD.csv`). Reverting a bad bulk edit means re-importing the previous Git commit CSV after verifying the diff.' }
    ],
    cliConfigs: [
      {
        title: 'Clean Bulk CSV Header & Synthetic Row Example (Simulated evidence)',
        label: 'Clean Bulk CSV Header & Synthetic Row Example (Simulated evidence)',
        platform: 'Catalyst SD-WAN Manager CSV Schema — Simulated evidence',
        code: `# (Simulated evidence) Device tested: 0
csv-status,csv-deviceId,csv-deviceIP,csv-host-name,sys_ip,site_id,vpn0_inet_ip,vpn10_lan_gw
complete,ISR1100-SIM-001,10.255.0.101,BR101-EDGE01,10.255.0.101,101,198.51.100.10/30,10.101.10.1/24
complete,ISR1100-SIM-002,10.255.0.102,BR102-EDGE01,10.255.0.102,102,198.51.100.14/30,10.102.10.1/24
# Note: RFC 5737 TEST-NET-2 (198.51.100.0/24) and RFC 1918 synthetic IPs only`
      },
      {
        title: 'Post-Push Identity Sanity Verification (Simulated evidence)',
        label: 'Post-Push Identity Sanity Verification (Simulated evidence)',
        platform: 'Cisco IOS-XE Catalyst SD-WAN 17.15 — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show sdwan system status | include System IP|Site ID|Hostname
show sdwan control local-properties | include system-ip|site-id|organization-name
show ip interface brief | exclude unassigned`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): Every uploaded CSV row passes uniqueness checks (`sys_ip`, `site_id`, `csv-deviceId`); `show sdwan system status` matches the planned branch identity with zero duplicated System IPs or control-connection resets.',
    troubleshooting: [
      {
        symptom: 'Manager rejects CSV upload with "Invalid column header" or unexpected encoding error',
        causes: ['Spreadsheet editor inserted UTF-8 BOM (`\\xef\\xbb\\xbf`), smart quotes, or renamed a header column.'],
        resolution: ['Re-save CSV as pure UTF-8 without BOM using VS Code or Python, and diff headers directly against a freshly downloaded template CSV.']
      },
      {
        symptom: 'Two branches silently steal each other’s control connections after a bulk CSV import',
        causes: ['Copy/paste row error assigned the **same `sys_ip`** to two different physical device UUIDs.'],
        resolution: ['Audit CSV for duplicate `sys_ip` values immediately; correct the wrong branch’s `sys_ip` and re-attach cleanly (expect a brief control-plane rebuild on the corrected Edge).']
      }
    ],
    interviewQA: [
      { q: 'What are the two most dangerous variables to accidentally duplicate in a CSV bulk upload?', a: 'B1-B2: The router’s System IP and its device ID/hostname, and sometimes Site ID. Senior Detail: Duplicate `sys_ip` breaks overlay identity and causes vBond/vSmart/BFD session collisions across both sites. Duplicate `site_id` disables direct IPsec tunnels between the two branches because TLOCs in the same site assume direct LAN reachability.', difficulty: 'Senior' },
      { q: 'Why should engineers avoid editing SD-WAN bulk CSVs in Microsoft Excel?', a: 'B1-B2: Excel can change formatting behind the scenes and break the file. Senior Detail: Excel strips leading zeros, converts fields to scientific notation, injects UTF-8 BOM or smart quotes, and rewrites line endings—causing silent import errors or corrupted variables.', difficulty: 'Senior' },
      { q: 'What should be hardcoded globally vs parameterized as device-specific variables?', a: 'B1-B2: Only things that are unique to each site should be variables; company standards stay fixed. Senior Detail: Parameterize IPs, Site ID, System IP, hostname, and neighbor peers. Keep NTP, AAA, SNMP, CoPP, BFD timers, and logging global to prevent configuration drift and shrink CSV error surface.', difficulty: 'Senior' },
      { q: 'How does GitOps turn CSV onboarding into a safe repeatable process?', a: 'B1-B2: Every change is checked automatically before upload and can be undone cleanly. Senior Detail: Storing source-of-truth YAML/CSV in Git enables Pull Request peer review, automated CI linting (uniqueness, CIDR math, missing fields), audit trails, and instant rollback to a known-good commit.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Lab: Pre-Flight CSV Linter & Variable Taxonomy Design',
      objectives: ['Design a strict naming schema for 10 template variables', 'Define 5 automated validation assertions for bulk CSV onboarding'],
      steps: [
        'Rename 10 messy auto-generated variables into a deterministic `<vpn>_<iface>_<role>_<attr>` convention.',
        'Build a 3-row synthetic CSV using RFC 1918 / RFC 5737 ranges and intentionally inject 1 duplicate `sys_ip` + 1 malformed CIDR.',
        'Write the exact validation rules that catch both errors before Manager upload.'
      ]
    },
    references: [
      { label: 'Cisco Catalyst SD-WAN Configuration Groups Guide (UX 2.0)', url: REFS.sdwanUx20 },
      { label: 'RFC 5737 — IPv4 Address Blocks Reserved for Documentation', url: REFS.rfc5737 }
    ]
  });

  // 14
  addTopic(cisco, CAT, SUB_POL, {
    id: 'sdwan5d1-cfg-cli-addon-risks',
    title: 'CLI Add-On Templates: Safe Use Cases, Drift Risks & Guardrails',
    level: 'Senior',
    studyTime: '1.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Define strict governance guardrails for Cisco Catalyst SD-WAN CLI Add-On Templates / CLI Profiles to prevent hidden drift, template conflicts, and IOS-XE upgrade failures.',
    tags: ['Catalyst SD-WAN', 'CLI Add-On', 'Drift', 'Governance', 'NETCONF', 'IOS-XE'],
    overview: 'A **CLI Add-On Template** (or **CLI Profile** in UX 2.0) injects raw IOS-XE commands at the **end** of the Manager-generated configuration transaction. While invaluable for brand-new IOS-XE features, niche QoS/voice knobs, or temporary TAC workarounds, unrestrained CLI Add-Ons create **shadow configuration**—invisible to native Manager diffs, prone to duplicate/conflicting stanzas, and fragile during IOS-XE upgrades.',
    keyConcepts: [
      { term: 'Merge Order & Last-Writer-Wins Risk', detail: 'CLI Add-On commands execute **after** standard feature templates/parcels inside the same NETCONF transaction. If a CLI Add-On touches an interface, `router bgp`, or `sdwan omp` stanza already managed natively, it can **silently override or fail validation** on future Manager updates.' },
      { term: 'Legitimate vs Anti-Pattern Use Cases', detail: 'Safe: newly released IOS-XE features lacking GUI parity, specific hardware platform tuning (e.g., PoE/cellular carrier scripts), or time-boxed TAC bug workarounds. Anti-pattern: putting entire VRFs, BGP peers, static routes, or security ACLs in CLI Add-Ons when native templates already support them.' },
      { term: 'Upgrade Fragility & Syntax Deprecation', detail: 'Native Manager templates automatically translate schemas across IOS-XE versions. Raw CLI Add-On lines do **not**—a deprecated IOS-XE 17.9 command left in a CLI Add-On will cause an entire branch push to fail after upgrading to 17.15.' }
    ],
    architectureDetails: [
      { term: 'Mandatory Documentation & Expiry Tag', title: 'Mandatory Documentation & Expiry Tag', detail: 'Every CLI Add-On must carry a header comment stating: **Owner, Ticket/TAC SR #, Reason Native Template Unavailable, IOS-XE Tested Version, and Review/Sunset Date**. Review quarterly to retire obsolete workarounds.' },
      { term: 'Never Duplicate Managed Objects', title: 'Never Duplicate Managed Objects', detail: 'Never mix native GUI management and CLI Add-On management for the **same sub-block** (for example, configuring `ip route vrf 10` in both GUI and CLI Add-On). Duplicate declarations generate confusing NETCONF conflict errors or phantom deletions.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Test every CLI Add-On inside a **virtual/lab Edge running the exact target IOS-XE release** before attaching it to production templates. Avoid destructive `no ...` commands unless scoped narrowly.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'When removing a CLI Add-On from a template, remember that **some IOS-XE non-default commands remain sticky** if not explicitly negated or replaced by native config—always inspect the **Config Diff** before pushing removal.' }
    ],
    cliConfigs: [
      {
        title: 'Well-Governed CLI Add-On Snippet Format (Simulated evidence)',
        label: 'Well-Governed CLI Add-On Snippet Format (Simulated evidence)',
        platform: 'Cisco IOS-XE Catalyst SD-WAN 17.15 — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! CLI-ADDON: ADDON-TCP-MSS-TUNNEL-WORKAROUND
! Owner: NetArch | Ticket: CHG-000142 | Sunset: 2026-Q4 (Retire on 17.15 native parcel)
! Precondition: Lab-validated on C8300 IOS-XE 17.15.2
ip tcp adjust-mss 1360
logging buffered 65536 informational`
      },
      {
        title: 'Auditing CLI Add-On Impact in Running Config (Simulated evidence)',
        label: 'Auditing CLI Add-On Impact in Running Config (Simulated evidence)',
        platform: 'Cisco IOS-XE Catalyst SD-WAN 17.15 — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show running-config | include logging buffered|adjust-mss
show sdwan system status | include vManaged|Version
show netconf-yang datastore running | count`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): Running config reflects the exact scoped lines with zero conflicts against native Interface/BGP/OMP templates; the Config Diff shows clean additive behavior.',
    troubleshooting: [
      {
        symptom: 'Template push fails with "invalid input detected" across 50 routers right after an IOS-XE upgrade',
        causes: ['A raw CLI Add-On contains a deprecated or modified IOS-XE command syntax from an earlier release.'],
        resolution: ['Test the CLI Add-On line-by-line on one upgraded lab Edge, remove/update the deprecated syntax, and retire any command now covered natively.']
      },
      {
        symptom: 'Removing a CLI Add-On from Manager does not remove its runtime effect cleanly on the router',
        causes: ['NETCONF merge/replace behavior or residual state created by one-shot commands (e.g., crypto/license/archive settings).'],
        resolution: ['Inspect the **Config Diff** before pushing deletion; if needed, deploy a temporary `no <command>` reversal or schedule a clean reload in a maintenance window.']
      }
    ],
    interviewQA: [
      { q: 'Why do Principal Architects treat CLI Add-On templates as temporary technical debt?', a: 'B1-B2: Because raw commands are harder to track and can break when you upgrade router software. Senior Detail: Native templates/parcels enforce schema validation, version adaptation, and clean Config Diff visibility. Raw CLI Add-Ons bypass those guardrails, invite duplicate/conflicting stanzas, and fail silently or loudly during IOS-XE upgrades.', difficulty: 'Senior' },
      { q: 'When is a CLI Add-On genuinely justified in production?', a: 'B1-B2: Only when the graphical template truly does not support a needed setting or vendor bug fix. Senior Detail: Approved cases include day-zero IOS-XE feature gaps, specific platform hardware tuning, and time-boxed TAC bug workarounds—each tagged with an owner, ticket, tested version, and quarterly sunset review.', difficulty: 'Senior' },
      { q: 'What happens if a CLI Add-On modifies an interface or BGP neighbor that is already defined in a native feature template?', a: 'B1-B2: It can overwrite the template setting or cause deployment errors. Senior Detail: Because CLI Add-Ons merge after native templates in the NETCONF transaction, overlapping definitions trigger last-writer-wins surprises or hard validation rejections during future template edits.', difficulty: 'Senior' },
      { q: 'What safeguard should always precede removing a CLI Add-On from a live production Edge?', a: 'B1-B2: Preview the exact diff and test on a lab router first to confirm nothing stays stuck or drops. Senior Detail: Validate NETCONF removal semantics on a matching IOS-XE lab node, check Config Diff for unexpected sibling deletions, and deploy to a single pilot site before fleet-wide removal.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: CLI Add-On Audit & Native Template Retirement Plan',
      objectives: ['Classify 5 sample CLI snippets as Keep / Convert to Native / Delete', 'Write a governance header standard for approved exceptions'],
      steps: [
        'Given 5 snippets (`router bgp`, `logging buffered`, `snmp-server`, `TAC bug workaround`, `ip route vrf 10`), assign each to Native vs Approved CLI Add-On.',
        'Draft a 5-field mandatory comment header required for every Pull Request adding a CLI Add-On.',
        'Define the quarterly review checklist for retiring aged CLI Add-Ons.'
      ]
    },
    references: [
      { label: 'Cisco Catalyst SD-WAN Configuration Groups Guide (UX 2.0)', url: REFS.sdwanUx20 },
      { label: 'Cisco Catalyst SD-WAN System & Interfaces Guide (IOS-XE 17)', url: REFS.sdwanSysIf }
    ]
  });

  // 15
  addTopic(cisco, CAT, SUB_POL, {
    id: 'sdwan5d1-pol-central-vs-local',
    title: 'Centralized vs Localized Policies: Where Each Executes (Controller vs Edge)',
    level: 'Senior',
    studyTime: '2 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Master the exact execution boundary between Catalyst SD-WAN Centralized Policies (vSmart control plane + pushed data plane) and Localized Policies (Edge-local service-side routing, ACLs, QoS).',
    tags: ['Catalyst SD-WAN', 'Centralized Policy', 'Localized Policy', 'vSmart', 'Edge', 'Architecture'],
    overview: 'One of the most common SD-WAN exam and architecture mistakes is confusing **where a policy is configured** vs **where it actually executes**. In Cisco Catalyst SD-WAN: **Centralized Control Policy** runs on **vSmart** (manipulating OMP routes/TLOCs across the fabric); **Centralized Data Policy & AAR** are authored on Manager/vSmart and **pushed to WAN Edges** for packet-level execution; **Localized Policies** (route-maps, ACLs, QoS, policing) are attached to Device Templates/Config Groups and **never touch vSmart**.',
    keyConcepts: [
      { term: 'Centralized Control Policy (Executes on vSmart)', detail: 'Manipulates **OMP routing updates** (`vroutes` and `TLOCs`) arriving at or leaving vSmart. Used for Hub-and-Spoke topology, regional mesh, extranet VPN leaking, service chaining, and TLOC preference pinning. **Zero per-packet CPU cost on WAN Edges.**' },
      { term: 'Centralized Data Policy / AAR (Pushed by vSmart, Executes on Edge)', detail: 'Authored centrally in one policy bundle and pushed over OMP/NETCONF to target `site-list` Edges. Evaluates **data packets in hardware/CEF** for PBR, DIA NAT steering, DSCP marking, policing, cflowd, and App-Aware Routing SLA failover.' },
      { term: 'Localized Control & Data Policy (Direct to Edge via Manager)', detail: 'Controls **non-SD-WAN service-side behavior**: BGP/OSPF/EIGRP route-maps, prefix-lists, AS-path tuning, interface IPv4/IPv6 ACLs, QoS class-maps/queuing, and local mirroring. Pushed strictly via Device Template / Configuration Group—works even if vSmart is temporarily unreachable.' }
    ],
    architectureDetails: [
      { term: 'Single Active Centralized Policy Constraint', title: 'Single Active Centralized Policy Constraint', detail: 'Only **ONE Centralized Policy** can be **Active** on vSmart at any given time (containing multiple `control-policy`, `data-policy`, `app-route-policy`, and `cflowd-template` sub-policies bound to different `site-list`s). Treat it like a carefully modularized master firewall policy.' },
      { term: 'Failure Domain Independence', title: 'Failure Domain Independence', detail: 'Because **Localized Policies** live inside the Edge’s running-config, they persist indefinitely even if vSmart drops completely. Centralized Control Policies stop updating if all vSmarts are down (though cached OMP routes remain active during the graceful restart timer).' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never deploy overlapping route filtering both in a Localized Policy **and** a Centralized Control Policy without documenting ownership—troubleshooting double-filtered prefixes between Edge RIB and vSmart OMP doubles MTTR.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Always **clone** the current active Centralized Policy before editing (`Active-v12` -> `Staging-v13`). If an activation breaks traffic, re-activate `Active-v12` in one click without hunting for manual CLI reversals.' }
    ],
    cliConfigs: [
      {
        title: 'Inspecting Centralized vs Localized Policies on an Edge (Simulated evidence)',
        label: 'Inspecting Centralized vs Localized Policies on an Edge (Simulated evidence)',
        platform: 'Cisco IOS-XE Catalyst SD-WAN 17.15 — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Policies pushed FROM vSmart (Centralized Data / AAR / cflowd):
show sdwan policy from-vsmart
show sdwan policy data-policy-filter
! Policies configured LOCALLY via Template / Config Group:
show running-config | section route-map|ip prefix-list|policy-map`
      },
      {
        title: 'Inspecting Centralized Control Policy on vSmart (Simulated evidence)',
        label: 'Inspecting Centralized Control Policy on vSmart (Simulated evidence)',
        platform: 'Cisco Catalyst SD-WAN vSmart 20.15 — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show policy from-vmanage
show omp routes vpn 10 detail | include STATUS|TLOC|PREF`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): On the Edge, `show sdwan policy from-vsmart` displays active centralized data/AAR policies (never control policies), while `show policy from-vmanage` on vSmart displays the active centralized control policy modifying OMP updates.',
    troubleshooting: [
      {
        symptom: 'Engineer creates a new Centralized Control Policy and clicks Save, but OMP routes never change',
        causes: ['Policy was saved in Manager but never **Activated** on vSmart, or it lacks an `apply-policy site-list ... control-policy ... in/out` binding.'],
        resolution: ['Verify the policy status is `Active` in Manager and confirm `show policy from-vmanage` on vSmart lists the exact `site-list` binding.']
      },
      {
        symptom: 'Localized BGP route-map blocks a prefix that vSmart Centralized Policy expects to steer',
        causes: ['Prefix was dropped locally on the Edge before ever entering the local RIB or OMP advertisement table.'],
        resolution: ['Trace ownership bottom-up: (1) Edge local route-map/RIB -> (2) Edge OMP out -> (3) vSmart `from-vmanage` control policy -> (4) Remote Edge OMP in.']
      }
    ],
    interviewQA: [
      { q: 'Where does a Centralized Control Policy actually run—on the WAN Edge or on vSmart?', a: 'B1-B2: It runs on the vSmart controller, not on the branch routers. Senior Detail: vSmart evaluates centralized control policies inbound/outbound against OMP route and TLOC advertisements, altering what prefixes/TLOCs are distributed to Edges—keeping branch router CPU free of complex topology filtering.', difficulty: 'Senior' },
      { q: 'How does a Centralized Data Policy differ in execution from a Centralized Control Policy?', a: 'B1-B2: Data policies match actual traffic packets on the branch router, even though you build them centrally. Senior Detail: Manager pushes the centralized data policy to vSmart, which sends it via OMP to target `site-list` Edges. Each Edge then applies the rules per packet in hardware/CEF (`from-service`, `from-tunnel`, `all`).', difficulty: 'Senior' },
      { q: 'How many Centralized Policies can be active on vSmart at one time?', a: 'B1-B2: Only one active policy bundle at a time. Senior Detail: That single active master policy binds multiple modular sub-policies (`control-policy`, `data-policy`, `app-route-policy`) to different `site-list`s and `vpn-list`s. Always clone the active bundle before editing so rollback is instant.', difficulty: 'Senior' },
      { q: 'Which policy type continues modifying service-side BGP routes even if all vSmart controllers are unreachable?', a: 'B1-B2: Localized Control Policy, because it lives directly on the Edge router. Senior Detail: Localized policies (route-maps, prefix-lists, ACLs, QoS) are provisioned through Device Templates/Configuration Groups directly into IOS-XE running-config with zero runtime dependency on vSmart.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Lab: Policy Placement Matrix (vSmart vs Edge)',
      objectives: ['Map 8 real-world enterprise requirements to the exact right policy type and execution node'],
      steps: [
        'Classify: (a) Hub-and-Spoke topology, (b) QoS queuing, (c) M365 DIA NAT, (d) BGP `AS_PATH` prepend, (e) App SLA failover, (f) Extranet VRF leak, (g) Interface ACL, (h) cflowd export.',
        'For each, record: Policy Family, Execution Node, Direction (`in`/`out`/`from-service`/`from-tunnel`), and CLI verification command.'
      ]
    },
    references: [
      { label: 'Cisco Catalyst SD-WAN Policies Configuration Guide (IOS-XE 17)', url: REFS.sdwanPolicies },
      { label: 'Cisco Catalyst SD-WAN Design Guide (CVD)', url: REFS.sdwanDesign }
    ]
  });

  // 16
  addTopic(cisco, CAT, SUB_POL, {
    id: 'sdwan5d1-pol-lists-taxonomy',
    title: 'Policy Lists Architecture: Site, VPN, Prefix, TLOC, Color, App & SLA-Class Lists',
    level: 'Senior',
    studyTime: '1.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Standardize reusable Catalyst SD-WAN Policy Lists (Site, VPN, Prefix, TLOC, Color, App, SLA-Class) with clean naming taxonomy, non-overlapping ranges, and safe list-update blast-radius control.',
    tags: ['Catalyst SD-WAN', 'Policy Lists', 'Site-List', 'TLOC-List', 'SLA-Class', 'App-List'],
    overview: 'Every Catalyst SD-WAN centralized policy is only as maintainable as its **Policy Lists**. Rather than embedding raw Site IDs or IP subnets inside dozens of sequences, architects build a **clean reusable list taxonomy**: `site-list`, `vpn-list`, `prefix-list` (`data-prefix-list` vs `prefix-list`), `tloc-list`, `color-list`, `app-list`, and `sla-class`. Because editing a single list **immediately updates every active policy referencing it**, list discipline is critical.',
    keyConcepts: [
      { term: '`prefix-list` vs `data-prefix-list` Distinction', detail: 'In Catalyst SD-WAN, **`prefix-list`** is used strictly in **Control Policies** (matching OMP routes), whereas **`data-prefix-list`** is used strictly in **Data Policies & AAR** (matching source/destination packet IPs). You cannot swap them across policy types.' },
      { term: 'Numeric `site-list` Range Design', detail: 'Reserve structured numeric Site ID blocks before Day 1: e.g., `1–99` DC/Regional Hubs, `100–999` North America branches, `1000–1999` EMEA branches, `2000–2999` APAC branches, `9000–9099` Lab/Pilot. Clean ranges turn `site-list` definitions into simple one-liners (`site-id 1000-1999`).' },
      { term: '`sla-class` Sizing & Realism', detail: 'Define realistic SLA classes tied to application physics (e.g., `SLA-VOICE`: 150ms latency, 1% loss, 30ms jitter; `SLA-ERP`: 200ms latency, 2% loss). Overly aggressive thresholds (e.g., 5ms latency over broadband) trigger constant tunnel thrashing.' }
    ],
    architectureDetails: [
      { term: 'TLOC-List Tuple Precision', title: 'TLOC-List Tuple Precision', detail: 'A `tloc-list` entry requires the exact 3-tuple: **System IP + Color + Encapsulation (`ipsec`/`gre`)**. A mismatch in color (e.g., `biz-internet` vs `public-internet`) causes the entire sequence to silently fail matching.' },
      { term: 'Zero-Overlap Site-List Hygiene', title: 'Zero-Overlap Site-List Hygiene', detail: 'In Manager, a single `site-id` must never unintentionally belong to two conflicting `site-list`s bound to the same policy direction (e.g., both `SITES-SPOKE` and `SITES-HUB`). Manager rejects overlapping `apply-policy` bindings on the same direction/type.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Modifying a `site-list`, `vpn-list`, or `sla-class` that is already referenced by an **Active** Centralized Policy pushes the update **immediately** upon confirmation. Test edits against a cloned policy or lab `site-list` first.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Export policy lists JSON via REST API (`/dataservice/template/policy/list/...`) into Git before bulk edits so removed entries can be restored verbatim.' }
    ],
    cliConfigs: [
      {
        title: 'Standardized Enterprise Policy Lists Taxonomy (Simulated evidence)',
        label: 'Standardized Enterprise Policy Lists Taxonomy (Simulated evidence)',
        platform: 'Cisco Catalyst SD-WAN Manager / vSmart 20.15 — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
policy
 lists
  site-list SITES-HUBS-NA
   site-id 1-2
  site-list SITES-BRANCH-NA
   site-id 100-999
  vpn-list VPN-CORP
   vpn 10
  color-list CL-PRIVATE-MPLS
   color mpls
  data-prefix-list DPL-DC-APP-NETS
   ip-prefix 10.10.100.0/24
   ip-prefix 10.10.101.0/24
  tloc-list TL-HUB1-MPLS
   tloc 10.255.0.1 color mpls encap ipsec
  sla-class SLA-VOICE-STRICT
   loss 1
   latency 150
   jitter 30`
      },
      {
        title: 'Verifying Resolved Policy Lists on vSmart (Simulated evidence)',
        label: 'Verifying Resolved Policy Lists on vSmart (Simulated evidence)',
        platform: 'Cisco Catalyst SD-WAN vSmart 20.15 — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show policy lists | include SITES-|VPN-|TL-|SLA-`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): All policy lists follow consistent prefixes (`SITES-`, `VPN-`, `DPL-`, `PL-`, `TL-`, `CL-`, `SLA-`) with zero overlapping `site-id` blocks across hub/spoke policy attachments.',
    troubleshooting: [
      {
        symptom: 'Manager rejects policy activation citing "Overlapping site-list"',
        causes: ['Two different control or data policies of the same direction are applied to `site-list`s that both contain the same `site-id` (e.g., site `150`).'],
        resolution: ['Audit `site-list` ranges, split overlapping IDs into mutually exclusive lists, and keep one clear owner per direction.']
      },
      {
        symptom: 'Data policy sequence never increments hit counter even though traffic IP matches',
        causes: ['Control-plane `prefix-list` confusion or wrong `vpn-list` ID attached to the data policy.', 'TLOC tuple typo (`public-internet` vs `biz-internet`) in `tloc-list`.'],
        resolution: ['Verify `data-prefix-list` contains the exact subnet and confirm the 3-tuple of every `tloc-list` entry matches `show sdwan control local-properties`.']
      }
    ],
    interviewQA: [
      { q: 'What is the difference between `prefix-list` and `data-prefix-list` in Catalyst SD-WAN?', a: 'B1-B2: One is for matching routes, and the other is for matching live traffic packets. Senior Detail: `prefix-list` works inside Centralized Control Policies (matching OMP advertised prefixes on vSmart), while `data-prefix-list` works inside Data Policies and AAR (matching packet source/destination IPs on WAN Edges).', difficulty: 'Senior' },
      { q: 'What three values uniquely identify a `tloc-list` entry?', a: 'B1-B2: Router System IP, WAN color, and tunnel type. Senior Detail: Every TLOC tuple is `<system-ip> <color> <encap>` (where `encap` is `ipsec` or `gre`). Getting even one field wrong prevents the policy sequence from matching anything.', difficulty: 'Senior' },
      { q: 'Why does numeric Site ID planning save massive effort later?', a: 'B1-B2: It lets you group hundreds of branches cleanly using number ranges. Senior Detail: Reserving contiguous ranges (e.g., `1–99` Hubs, `100–999` NA, `1000–1999` EMEA) keeps `site-list`s concise (`1000-1999`), prevents accidental overlap errors, and automates regional policy targeting.', difficulty: 'Senior' },
      { q: 'What happens immediately when you edit a `sla-class` that is already bound to an active AAR policy?', a: 'B1-B2: It pushes straight to all active sites using that SLA class. Senior Detail: Because list objects are referenced live by active policies, changing `SLA-VOICE` latency from `150ms` to `30ms` can immediately trigger fabric-wide tunnel failover across every branch unless staged safely in a new cloned SLA object first.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Lab: Global Site-ID & Policy List Taxonomy Blueprint',
      objectives: ['Build a zero-overlap Site ID scheme for a 3-region enterprise', 'Define standardized list prefixes across all 7 list types'],
      steps: [
        'Allocate Site ID ranges for Hubs (3 regions), Branches (3 regions), Cloud OnRamp sites, and Lab/Pilot.',
        'Author sample YAML/CLI definitions for `site-list`, `vpn-list`, `prefix-list`, `data-prefix-list`, `tloc-list`, `color-list`, and `sla-class`.'
      ]
    },
    references: [
      { label: 'Cisco Catalyst SD-WAN Policies Configuration Guide (IOS-XE 17)', url: REFS.sdwanPolicies },
      { label: 'Cisco Catalyst SD-WAN Design Guide (CVD)', url: REFS.sdwanDesign }
    ]
  });

  // 17
  addTopic(cisco, CAT, SUB_POL, {
    id: 'sdwan5d1-pol-ctrl-hub-spoke',
    title: 'Centralized Control Policy: Hub-and-Spoke Topology Filtering & Branch Isolation',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Build a clean Hub-and-Spoke Centralized Control Policy on vSmart that blocks direct branch-to-branch tunnels/routes while forcing all inter-branch traffic cleanly through dual redundant DC Hubs.',
    tags: ['Catalyst SD-WAN', 'Control Policy', 'Hub-and-Spoke', 'Topology Filtering', 'vSmart', 'TLOC'],
    overview: 'By default, Cisco Catalyst SD-WAN builds a **full-mesh** overlay where every branch learns every other branch’s TLOCs and OMP routes. For strict **compliance, IPS inspection, low-CPU branch routers, or massive scale (1,000+ sites)**, architects convert the fabric to **Hub-and-Spoke** via a vSmart **Centralized Control Policy**—filtering spoke TLOCs and rewriting spoke route next-hops to the **Hub TLOC** (or advertising only Hub summaries/defaults).',
    keyConcepts: [
      { term: 'Direction: `out` to `site-list SPOKES`', detail: 'Apply Hub-and-Spoke topology filtering **`out`** toward `site-list SITES-SPOKES` on vSmart. That keeps every spoke’s route/TLOC visible to **Hubs** (and vSmart) while stripping other spokes’ TLOCs before sending updates to a spoke.' },
      { term: 'Two Implementation Styles: TLOC Filter vs Next-Hop Rewrite', detail: 'Style A **(Route+TLOC drop with Hub `0.0.0.0/0` or summary)**: cleanest scale—spokes only store Hub routes and never build spoke-to-spoke IPsec/BFD tunnels. Style B **(Rewrite `tloc-list` to Hub TLOCs)**: preserves specific spoke prefixes in spoke RIBs while forcing forwarding via the Hub.' },
      { term: 'Tunnel Scale Reduction Benefit', detail: 'A 1,000-branch full mesh generates up to ~500,000 branch-to-branch tunnel pairs. Converting to Hub-and-Spoke slashes branch BFD/IPsec sessions to **2–4 tunnels per branch** (to redundant Hubs only), dramatically stabilizing low-end branch hardware.' }
    ],
    architectureDetails: [
      { term: 'Handling Direct Branch-to-Branch Exceptions', title: 'Handling Direct Branch-to-Branch Exceptions', detail: 'Never punch dozens of ad-hoc exceptions into a strict Hub-and-Spoke policy. If VoIP or video needs direct spoke-to-spoke media, graduate those branches to a **Regional Mesh** or dedicated `vpn-list` topology.' },
      { term: 'Watch `default-action reject` vs `accept`', title: 'Watch `default-action reject` vs `accept`', detail: 'Always include an explicit sequence permitting **Hub TLOCs and Hub prefixes** before a `default-action reject`. A careless `reject` without permitting Hub TLOCs isolates every branch instantly.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Size DC Hub throughput, WAN bandwidth, and IPsec session capacity for **hairpinning 100% of spoke-to-spoke traffic** before enforcing Hub-and-Spoke. Undersized Hubs become an immediate latency bottleneck.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Bind the Hub-and-Spoke policy initially to a pilot `site-list` of 2–3 branches. Verify `show sdwan bfd sessions` drops spoke-to-spoke pairs and branch-to-branch ping traverses the Hub; revert instantly by cloning/re-activating the prior policy.' }
    ],
    cliConfigs: [
      {
        title: 'vSmart Hub-and-Spoke Control Policy (TLOC & Route Filter) (Simulated evidence)',
        label: 'vSmart Hub-and-Spoke Control Policy (TLOC & Route Filter) (Simulated evidence)',
        platform: 'Cisco Catalyst SD-WAN Manager / vSmart 20.15 — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
policy
 control-policy CP-HUB-AND-SPOKE
  sequence 10
   match route
    site-list SITES-HUBS
    vpn-list VPN-CORP
   action accept
  sequence 20
   match tloc
    site-list SITES-HUBS
   action accept
  default-action reject
 apply-policy
  site-list SITES-SPOKES
   control-policy CP-HUB-AND-SPOKES out`
      },
      {
        title: 'Verifying Spoke Only Builds Tunnels to Hubs (Simulated evidence)',
        label: 'Verifying Spoke Only Builds Tunnels to Hubs (Simulated evidence)',
        platform: 'Cisco IOS-XE Catalyst SD-WAN 17.15 — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show sdwan bfd sessions | include 10.255.0.
! Expected: Only Hub System IPs (10.255.0.1, 10.255.0.2) appear — ZERO peer branch IPs
show sdwan omp tlocs | include TLOC
show sdwan omp routes vpn 10 0.0.0.0/0`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): On any spoke Edge, `show sdwan bfd sessions` and `show sdwan omp tlocs` display **only Hub System IPs** (`10.255.0.1`, `10.255.0.2`); spoke-to-spoke traffic transits the Hub cleanly.',
    troubleshooting: [
      {
        symptom: 'Spokes lose all connectivity to the DC Hub immediately after activating `CP-HUB-AND-SPOKE`',
        causes: ['Sequence 20 (`match tloc site-list SITES-HUBS`) was omitted, so `default-action reject` filtered out Hub TLOCs too!'],
        resolution: ['Immediately reactivate the previous Centralized Policy to restore service, add the explicit `match tloc site-list SITES-HUBS -> accept` sequence, and re-test on pilot sites.']
      },
      {
        symptom: 'Spoke-to-spoke traffic still builds direct IPsec tunnels even with Hub-and-Spoke enabled',
        causes: ['Policy was accidentally applied **`in`** on Hubs instead of **`out`** on `SITES-SPOKES`, or one branch Site ID is missing from `SITES-SPOKES`.'],
        resolution: ['Verify `apply-policy site-list SITES-SPOKES control-policy ... out` on vSmart and confirm every branch Site ID is included in `SITES-SPOKES`.']
      }
    ],
    interviewQA: [
      { q: 'Why do you need BOTH a `match route` AND a `match tloc` sequence when building a `default-action reject` Hub-and-Spoke policy?', a: 'B1-B2: Because routes tell the branch where networks live, while TLOCs tell it which routers it is allowed to build tunnels to. Senior Detail: In OMP, routes resolve recursively to TLOCs. If you permit Hub routes but let `default-action reject` drop Hub TLOCs, the routes become unresolved and the spoke loses all Hub tunnels instantly.', difficulty: 'Principal' },
      { q: 'How does Hub-and-Spoke help low-end branch routers at 1,000+ site scale?', a: 'B1-B2: It sharply reduces the number of VPN tunnels each small branch must keep open. Senior Detail: Full-mesh scales O(N²) in overlay tunnel pairs. Hub-and-Spoke caps spoke IPsec/BFD state to only the 2–4 Hub TLOCs, preserving CPU, memory, and DTLS/BFD stability.', difficulty: 'Senior' },
      { q: 'When should you use `action accept` with Hub TLOC rewrite vs dropping spoke routes and advertising only a Hub `0.0.0.0/0`?', a: 'B1-B2: Summarizing or using a Hub default route keeps branch routing tables tiny; rewriting keeps individual branch routes visible. Senior Detail: Default/summary-only yields the cleanest scale and lowest OMP churn. Use next-hop TLOC rewrite only when spokes genuinely need per-branch prefix visibility while still traversing the Hub.', difficulty: 'Principal' },
      { q: 'What is the main performance risk of switching a full-mesh fabric to Hub-and-Spoke?', a: 'B1-B2: Every branch-to-branch call or file transfer now goes through the data center, adding delay and load. Senior Detail: Ensure Hub WAN bandwidth, crypto throughput, and firewall capacity are sized for peak east-west traffic; consider Regional Mesh when regional latency matters.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Hub-and-Spoke Control Policy Validation',
      objectives: ['Author a safe `default-action reject` Hub-and-Spoke policy', 'Verify spoke TLOC isolation and Hub reachability'],
      steps: [
        'Write `CP-HUB-AND-SPOKE` permitting Hub routes and Hub TLOCs (both `vpn 10`) with `default-action reject`.',
        'Confirm what breaks if sequence 20 (`match tloc`) is deleted.',
        'Trace a ping from Branch 101 to Branch 102 via `traceroute vrf 10`.'
      ]
    },
    references: [
      { label: 'Cisco Catalyst SD-WAN Policies Configuration Guide (IOS-XE 17)', url: REFS.sdwanPolicies },
      { label: 'Cisco Catalyst SD-WAN Design Guide (CVD)', url: REFS.sdwanDesign }
    ]
  });

  // 18
  addTopic(cisco, CAT, SUB_POL, {
    id: 'sdwan5d1-pol-ctrl-regional-mesh',
    title: 'Centralized Control Policy: Regional Full-Mesh with Inter-Region Hub Transit',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Engineer a multi-region Catalyst SD-WAN topology allowing direct full-mesh connectivity inside each region (NA, EMEA, APAC) while pinning inter-region traffic cleanly through redundant Regional Hubs.',
    tags: ['Catalyst SD-WAN', 'Control Policy', 'Regional Mesh', 'Multi-Region', 'Hub Transit', 'vSmart'],
    overview: 'Global enterprises rarely want pure **full-mesh** (too many inter-continental BFD tunnels over flaky broadband) or pure **Hub-and-Spoke** (unnecessary hairpin delay inside a country). The sweet spot is **Regional Full-Mesh with Inter-Region Hub Transit**: branches in EMEA mesh directly with each other and EMEA Hubs, while traffic from EMEA to APAC transits **EMEA Hub -> APAC Hub** over reliable backbone/private links.',
    keyConcepts: [
      { term: 'Region-Scoped `site-list` & `tloc-list` Pairing', detail: 'Create one control policy per region (e.g., `CP-REGION-EMEA` applied `out` to `SITES-EMEA-BRANCH`). Permit **(1)** routes/TLOCs from `SITES-EMEA-*` directly, **(2)** permit remote-region prefixes while **rewriting their next-hop TLOC** to `TL-EMEA-HUBS`, and **(3)** reject direct remote-region spoke TLOCs.' },
      { term: 'Hub-to-Hub Inter-Region Mesh', detail: 'Regional Hubs themselves receive **full-mesh reachability to all other Regional Hubs** (`CP-REGIONAL-HUBS`), forming a high-capacity global transit backbone without exposing spoke TLOCs globally.' },
      { term: 'Scaling Bonus for BFD & IPsec', detail: 'In a 3-region × 200-branch fabric (600 sites), pure full-mesh builds ~180,000 branch pairs; Regional Mesh cuts tunnels by **~67%** while preserving low intra-region latency for voice/video.' }
    ],
    architectureDetails: [
      { term: 'Symmetric Cross-Region Policy Parity', title: 'Symmetric Cross-Region Policy Parity', detail: 'Both regions must apply **mirror-image policies**. If EMEA rewrites APAC routes to EMEA Hubs, APAC must likewise rewrite EMEA routes to APAC Hubs—otherwise return packets may try to bypass the backbone or fail silently.' },
      { term: 'Dual-Hub Failover Inside Each Region', title: 'Dual-Hub Failover Inside Each Region', detail: 'Include **both** primary and secondary Regional Hub TLOCs in `TL-EMEA-HUBS` (using `set tloc-list` or distinct preference values) so a single Regional Hub outage fails inter-region transit cleanly to its regional peer.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Verify every Hub-to-Hub backbone link (e.g., MPLS/ExpressRoute/Direct Connect) is **not filtered out** by the Hub policy itself. If Hubs lack direct Hub-to-Hub TLOCs, inter-region transit breaks completely.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Activate `CP-REGION-EMEA` on one pilot branch per region first. Run cross-region `traceroute vrf 10` (confirming `Spoke-EMEA -> Hub-EMEA -> Hub-APAC -> Spoke-APAC`) before rolling out to the full regional `site-list`.' }
    ],
    cliConfigs: [
      {
        title: 'EMEA Regional Mesh + Inter-Region Hub Transit Policy (Simulated evidence)',
        label: 'EMEA Regional Mesh + Inter-Region Hub Transit Policy (Simulated evidence)',
        platform: 'Cisco Catalyst SD-WAN Manager / vSmart 20.15 — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
policy
 control-policy CP-REGION-EMEA
  sequence 10
   match route
    site-list SITES-EMEA-ALL
    vpn-list VPN-CORP
   action accept
  sequence 20
   match route
    site-list SITES-APAC-ALL
    vpn-list VPN-CORP
   action accept
    set
     tloc-list TL-EMEA-HUBS
  sequence 30
   match tloc
    site-list SITES-EMEA-ALL
   action accept
  default-action reject
 apply-policy
  site-list SITES-EMEA-BRANCH
   control-policy CP-REGION-EMEA out`
      },
      {
        title: 'Verifying Direct Regional vs Hub-Pinned Cross-Region Path (Simulated evidence)',
        label: 'Verifying Direct Regional vs Hub-Pinned Cross-Region Path (Simulated evidence)',
        platform: 'Cisco IOS-XE Catalyst SD-WAN 17.15 — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Intra-region route (expect peer EMEA branch TLOC):
show sdwan omp routes vpn 10 10.110.10.0/24 detail | include TLOC
! Inter-region route (expect EMEA Hub TLOC rewrite):
show sdwan omp routes vpn 10 10.210.10.0/24 detail | include TLOC`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): Intra-region EMEA route `10.110.10.0/24` resolves directly to the peer EMEA branch TLOC; inter-region APAC route `10.210.10.0/24` resolves to `TL-EMEA-HUBS` with zero direct APAC branch BFD tunnels on the EMEA spoke.',
    troubleshooting: [
      {
        symptom: 'EMEA branch reaches EMEA sites fine, but drops all traffic to APAC branches',
        causes: ['Sequence 20 rewrites APAC routes to `TL-EMEA-HUBS`, but `TL-EMEA-HUBS` TLOCs were dropped or Hub-EMEA lacks a route/tunnel to Hub-APAC.'],
        resolution: ['Confirm sequence 30 includes `SITES-EMEA-ALL` (which contains EMEA Hubs) and verify `show sdwan bfd sessions` on Hub-EMEA shows Hub-APAC UP.']
      },
      {
        symptom: 'Asymmetric inter-region latency (EMEA->APAC traverses Hubs, APAC->EMEA goes direct)',
        causes: ['Mirror policy `CP-REGION-APAC` was not activated on `SITES-APAC-BRANCH`.'],
        resolution: ['Activate the symmetric APAC control policy and verify `traceroute` hops in both directions match Regional Hub pairs.']
      }
    ],
    interviewQA: [
      { q: 'Why do global enterprises choose Regional Mesh over both pure Full-Mesh and pure Hub-and-Spoke?', a: 'B1-B2: It keeps local traffic fast and direct while routing long-distance traffic safely through big regional hubs. Senior Detail: Regional Mesh slashes inter-continental BFD/IPsec tunnel state, keeps intra-region VoIP/video latency minimal, and steers cross-ocean traffic over engineered Hub-to-Hub backbones.', difficulty: 'Principal' },
      { q: 'In `CP-REGION-EMEA`, why does `set tloc-list TL-EMEA-HUBS` apply cleanly to APAC routes?', a: 'B1-B2: It tells EMEA branches to send any APAC-bound traffic to the EMEA Hub instead of trying to reach APAC directly. Senior Detail: vSmart rewrites the OMP route’s next-hop TLOC attribute before exporting to EMEA spokes, forcing inter-region transit through the Hub while keeping specific APAC prefixes visible.', difficulty: 'Principal' },
      { q: 'What happens if you forget to deploy the mirror policy in APAC?', a: 'B1-B2: Traffic goes through hubs one way and tries to go directly the other way, causing slow or broken apps. Senior Detail: Asymmetric inter-region routing bypasses backbone QoS/firewall inspection in the reverse direction and increases troubleshooting ambiguity; always roll out regional policies symmetrically.', difficulty: 'Senior' },
      { q: 'How many active control-policy `apply-policy` entries exist for a 3-region mesh?', a: 'B1-B2: One outbound policy per region’s branch group, plus hub-to-hub access. Senior Detail: Three non-overlapping branch `site-list` bindings (`EMEA`, `NA`, `APAC`) inside the single active Centralized Policy bundle, ensuring Hubs retain full cross-region reachability.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: 2-Region Mesh with Symmetric Inter-Region Hub Transit',
      objectives: ['Author symmetric `CP-REGION-EMEA` and `CP-REGION-APAC` policies', 'Verify tunnel count reduction vs pure full-mesh'],
      steps: [
        'Calculate total BFD tunnel pairs for 2 regions × 50 branches in Full-Mesh vs Regional Mesh (+2 Hubs per region).',
        'Write both `CP-REGION-EMEA` and `CP-REGION-APAC` with `set tloc-list` pointing to local regional Hubs.',
        'Trace forward and return packet paths between `EMEA-BR10` and `APAC-BR20`.'
      ]
    },
    references: [
      { label: 'Cisco Catalyst SD-WAN Design Guide (CVD)', url: REFS.sdwanDesign },
      { label: 'Cisco Catalyst SD-WAN Policies Configuration Guide (IOS-XE 17)', url: REFS.sdwanPolicies }
    ]
  });

  // 19
  addTopic(cisco, CAT, SUB_POL, {
    id: 'sdwan5d1-pol-ctrl-extranet-svc',
    title: 'Centralized Control Policy: Extranet VPNs, Service Chaining & Firewall Insertion',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Architect dynamic SD-WAN Service Chaining (`set service fw`) on vSmart to insert stateful firewalls, IPS, or load balancers transparently between branches and DC/partner extranet VPNs.',
    tags: ['Catalyst SD-WAN', 'Service Chaining', 'Firewall Insertion', 'Extranet', 'vSmart', 'OMP'],
    overview: 'In traditional WANs, forcing branch traffic through a centralized firewall required brittle PBR hacks, extra GRE tunnels, or dedicated transit VLANs on every router. Cisco Catalyst SD-WAN automates **Service Chaining** right inside the **OMP control plane**: the Hub Edge advertises a **Service Route** (`service FW vpn 10 tloc ...`) into OMP, and vSmart’s Centralized Control Policy sets `set service fw vpn 10` on targeted prefixes—dynamically steering matching traffic through the firewall with automatic failover.',
    keyConcepts: [
      { term: 'OMP Service Route Advertisement', detail: 'On the DC Hub Edge connected to a firewall (e.g., `10.10.200.1`), `sdwan omp service fw` (or `service netsvc1`–`netsvc5`) advertises the firewall’s reachability, **TLOC**, and health state to vSmart. If the firewall stops replying to tracking/BFD, the Edge withdraws the service route automatically.' },
      { term: 'vSmart `set service` Action vs `export-to`', detail: 'Use **`set service fw`** when packets stay inside the **same VPN** (e.g., branch-to-branch or branch-to-DC inspection). Combine with **`export-to`** or terminate multiple VPNs on separate firewall interfaces when crossing between distinct VPNs (extranet).' },
      { term: 'Bidirectional Symmetry Requirement', detail: 'Stateful firewall service chaining **must be applied symmetrically**: traffic from Branch-A -> Branch-B **and** Branch-B -> Branch-A must both carry `set service fw`. Applying `set service` in only one direction immediately triggers stateful TCP drops.' }
    ],
    architectureDetails: [
      { term: 'Avoiding Service Chain Loops at the Hub', title: 'Avoiding Service Chain Loops at the Hub', detail: 'Never apply `set service fw` **`out` to the Hub Edge itself** for traffic exiting the firewall toward the DC LAN! Scope the control policy strictly to **`SITES-SPOKES`** (or inside `from-service` boundaries) so packets arriving back from the firewall are forwarded directly to their destination.' },
      { term: 'Redundant Dual-Firewall Service Chain', title: 'Redundant Dual-Firewall Service Chain', detail: 'Attach **two** Hub Edges (or two firewall nodes) advertising the same `service fw` type with **TLOC preference** (Active/Standby) or ECMP (synchronized cluster). Verify both `service fw` routes appear in `show sdwan omp services` on vSmart.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Always confirm the firewall permits **hairpin/same-interface** traffic (or uses separate inside/outside subinterfaces) matching your `svc` design. Misconfigured firewall zone rules silently drop chained packets while OMP looks completely green.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Bind `CP-SVC-CHAIN-FW` first to a single pilot `vpn-list` (e.g., VPN 20 IoT/Test) and verify stateful session logs on the firewall. Roll back by re-activating the prior Centralized Policy on vSmart—zero firewall cabling changes required.' }
    ],
    cliConfigs: [
      {
        title: 'Hub Service Advertisement + vSmart Service Chaining Policy (Simulated evidence)',
        label: 'Hub Service Advertisement + vSmart Service Chaining Policy (Simulated evidence)',
        platform: 'Cisco Catalyst SD-WAN IOS-XE 17.15 / vSmart 20.15 — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! === On DC Hub Edge ===
sdwan
 omp
  address-family ipv4 vrf 10
   advertise connected
   advertise static
  exit-address-family
! Service FW advertisement (label/next-hop toward DC FW 10.10.200.1)
!
! === On vSmart Centralized Control Policy ===
policy
 control-policy CP-SVC-CHAIN-FW
  sequence 10
   match route
    vpn-list VPN-CORP
    site-list SITES-BRANCH-ALL
    prefix-list PL-SENSITIVE-APP
   action accept
    set
     service fw vpn 10 tloc-list TL-HUB-FW-PAIR
  default-action accept
 apply-policy
  site-list SITES-BRANCH-ALL
   control-policy CP-SVC-CHAIN-FW out`
      },
      {
        title: 'Verifying OMP Service Routes & Chained Prefixes (Simulated evidence)',
        label: 'Verifying OMP Service Routes & Chained Prefixes (Simulated evidence)',
        platform: 'Cisco IOS-XE Catalyst SD-WAN 17.15 — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show sdwan omp services
show sdwan omp routes vpn 10 10.10.100.0/24 detail | include SERVICE|TLOC|LABEL`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show sdwan omp services` shows `fw` service `C,I,R` pointing to `TL-HUB-FW-PAIR`; `show sdwan omp routes vpn 10 10.10.100.0/24 detail` displays the attached `service fw` label redirecting traffic through the firewall.',
    troubleshooting: [
      {
        symptom: 'Branches send packets to the Hub firewall, but return traffic never completes TCP handshake',
        causes: ['Service chaining policy applied to only one side (e.g., Branch->DC only, missing DC->Branch), causing stateful firewall asymmetric drop.'],
        resolution: ['Verify both forward and return route sequences match the firewall service label and check firewall session logs for asymmetric SYN/ACK drops.']
      },
      {
        symptom: 'Traffic blackholes when firewall hangs even though the Hub Edge interface is still up',
        causes: ['Hub service route lacks IP SLA / BFD tracking against the firewall next-hop `10.10.200.1`.'],
        resolution: ['Bind `track` / BFD liveness to the firewall service interface so OMP withdraws the `fw` service route immediately upon appliance failure.']
      }
    ],
    interviewQA: [
      { q: 'How does SD-WAN OMP Service Chaining differ from traditional router PBR for inserting a firewall?', a: 'B1-B2: It automatically steers traffic through the firewall using the routing control plane and handles failover without messy manual ACLs. Senior Detail: The Hub Edge advertises firewall reachability as an OMP service route (`service fw`). vSmart attaches that service attribute to matched prefixes dynamically—eliminating hop-by-hop PBR rules and enabling automatic withdrawal if the firewall fails.', difficulty: 'Principal' },
      { q: 'Why must `set service fw` never be applied toward the Hub Edge’s own post-firewall routes?', a: 'B1-B2: Otherwise traffic leaving the firewall could be sent right back into the firewall forever. Senior Detail: Scoping `CP-SVC-CHAIN-FW` to `SITES-BRANCH-ALL out` ensures only remote branches rewrite next-hops to the firewall TLOC, preventing hairpin loops on the Hub Edge itself.', difficulty: 'Senior' },
      { q: 'What happens if you enable service chaining in only one traffic direction through a stateful firewall?', a: 'B1-B2: Connections break because the firewall only sees half of the conversation. Senior Detail: Asymmetric return packets bypass the firewall’s session table, triggering drops/resets on return ACK packets. Always chain both directions symmetrically through the same active firewall (or synced HA pair).', difficulty: 'Senior' },
      { q: 'Which CLI command verifies that vSmart and Edges have learned the advertised firewall service?', a: 'B1-B2: `show sdwan omp services` shows the registered firewall services and their status. Senior Detail: Pair `show sdwan omp services` (verifying `C,I,R` status and TLOC) with `show sdwan omp routes vpn 10 <prefix> detail` to confirm the target prefix actually carries the `service fw` label.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Symmetric Dual-Hub Firewall Service Chaining Design',
      objectives: ['Map OMP `service fw` route flow for branch-to-DC and branch-to-branch traffic', 'Design failure withdrawal tracking'],
      steps: [
        'Draw Branch-A, Branch-B, Hub-Edge-1/2, and FW-1/2 in VPN 10 showing where the `fw` OMP label is attached and stripped.',
        'Author `CP-SVC-CHAIN-FW` scoped strictly to `SITES-BRANCH-ALL out` using `TL-HUB-FW-PAIR`.',
        'Document how traffic behaves when `FW-1` hangs (tracking withdrawal -> `FW-2`).'
      ]
    },
    references: [
      { label: 'Cisco Catalyst SD-WAN Policies Configuration Guide (IOS-XE 17)', url: REFS.sdwanPolicies },
      { label: 'Cisco Catalyst SD-WAN Design Guide (CVD)', url: REFS.sdwanDesign }
    ]
  });

  // 20
  addTopic(cisco, CAT, SUB_POL, {
    id: 'sdwan5d1-pol-ctrl-tloc-pinning',
    title: 'Centralized Control Policy: Inbound Traffic Engineering via TLOC Preference & Filtering',
    level: 'Senior',
    studyTime: '2 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Use vSmart Centralized Control Policy TLOC preference, OMP route preference, and `originator` matching to deterministically engineer inbound WAN circuit selection across dual-hub and multi-carrier fabrics.',
    tags: ['Catalyst SD-WAN', 'Control Policy', 'TLOC Preference', 'Traffic Engineering', 'OMP', 'Inbound'],
    overview: 'In Cisco Catalyst SD-WAN, **OMP best-path selection** evaluates **higher Route Preference** (default `0`) and **higher TLOC Preference** (default `0`) **before** considering ECMP or tunnel count. By modifying TLOC/route preference on **vSmart** (without touching branch configs), architects can pin inbound traffic from 500 branches onto a primary **MPLS circuit**, prefer **Hub-1 over Hub-2** per region, or drain a maintenance router instantaneously.',
    keyConcepts: [
      { term: 'OMP Best-Path Order (Preference Rules)', detail: 'Key tie-breakers on Edge/vSmart: **(1)** Active/Valid TLOC, **(2)** **Administrative Distance** (local RIB wins unless policy), **(3)** **Higher OMP Route Preference** (default 0), **(4)** **Higher TLOC Preference** (default 0), **(5)** Origin Type (`connected > static > eBGP > OSPF intra/inter > OSPF ext > EIGRP > iBGP`), **(6)** Originator IP (lowest). Higher wins for both Preference fields!' },
      { term: 'Route Preference vs TLOC Preference Blast Radius', detail: '**`set tloc-action` / `tloc preference`** affects **every route** using that WAN circuit/Edge (ideal for Primary/Standby DC Hubs). **`set preference`** on a `match route` sequence affects **only the matched prefixes** (ideal for steering a single ERP subnet to Hub-1 while keeping voice on Hub-2).' },
      { term: 'Local `preference` vs Centralized `control-policy`', detail: 'Engineers can set `tloc-preference` locally on the Hub Edge interface/OMP config, **or** centrally on vSmart. Prefer **centralized vSmart policies** when different branch regions need **different** hub preferences (e.g., EMEA prefers Frankfurt, NA prefers Dallas).' }
    ],
    architectureDetails: [
      { term: 'Per-Region Active/Standby Hub Pinning', title: 'Per-Region Active/Standby Hub Pinning', detail: 'Using `apply-policy site-list SITES-EMEA out`, set `preference 200` on Frankfurt Hub routes and `preference 100` on Dallas Hub routes. Using `site-list SITES-NA out`, invert the values. Zero local changes required on either Hub.' },
      { term: 'Backup Path Retention (`send-path-limit`)', title: 'Backup Path Retention (`send-path-limit`)', detail: 'Ensure vSmart advertises **both** primary (`200`) and standby (`100`) paths to branches (`send-path-limit >= 4`) — note that vSmart **only sends best paths** by default, so wait: verify `send-backup-paths` is enabled when relying on standby lower-preference paths for instant local failover!' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never use `preference` pinning to override an **active App-Aware Routing (AAR)** policy accidentally—remember OMP **Route/TLOC Preference** decides which **next-hop Edge** is chosen, whereas **AAR** decides which **healthy color/SLA tunnel** carries the flow toward that Edge.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Stage preference values in clean increments (`300`, `200`, `100`, `50`) so emergency overrides can be inserted without renumbering. Clone the active policy before changing preferences so rollback takes one click.' }
    ],
    cliConfigs: [
      {
        title: 'vSmart Inbound TLOC & Route Preference Pinning (Simulated evidence)',
        label: 'vSmart Inbound TLOC & Route Preference Pinning (Simulated evidence)',
        platform: 'Cisco Catalyst SD-WAN Manager / vSmart 20.15 — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
policy
 control-policy CP-EMEA-HUB-PREF
  sequence 10
   match route
    vpn-list VPN-CORP
    originator 10.255.0.1
   action accept
    set
     preference 200
  sequence 20
   match route
    vpn-list VPN-CORP
    originator 10.255.0.2
   action accept
    set
     preference 100
  default-action accept
 apply-policy
  site-list SITES-EMEA-BRANCH
   control-policy CP-EMEA-HUB-PREF out`
      },
      {
        title: 'Confirming OMP Preference & Backup Path Presence (Simulated evidence)',
        label: 'Confirming OMP Preference & Backup Path Presence (Simulated evidence)',
        platform: 'Cisco IOS-XE Catalyst SD-WAN 17.15 — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show sdwan omp routes vpn 10 10.10.100.0/24 detail | include ORIGINATOR|PREFERENCE|STATUS`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show sdwan omp routes vpn 10 10.10.100.0/24 detail` shows Hub-1 (`10.255.0.1`) with `preference 200` marked `C,I,R` (installed) and Hub-2 (`10.255.0.2`) with `preference 100` retained as backup.',
    troubleshooting: [
      {
        symptom: 'Branch uses Hub-1 fine, but takes several seconds to learn Hub-2 when Hub-1 fails',
        causes: ['vSmart `send-backup-paths` is disabled, so vSmart only advertised the single highest-preference route (`200`) until Hub-1 withdrew.'],
        resolution: ['Enable `send-backup-paths` under vSmart `omp` config so standby paths remain pre-installed on spokes for sub-second failover.']
      },
      {
        symptom: 'Higher `tloc preference` on MPLS color seems ignored for certain branch prefixes',
        causes: ['A higher **Route Preference** (which evaluates *before* TLOC preference) is set on a different Hub/originator, or a Data Policy PBR overrides CEF.'],
        resolution: ['Inspect `show sdwan omp routes vpn 10 <prefix> detail` to check Route Preference first, then TLOC Preference, then `show sdwan policy data-policy-filter`.']
      }
    ],
    interviewQA: [
      { q: 'In OMP best-path selection, does a HIGHER or LOWER preference win?', a: 'B1-B2: Higher wins—just like BGP Local Preference. Senior Detail: Both OMP **Route Preference** (default 0) and **TLOC Preference** (default 0) prefer the **higher** numeric value, and Route Preference is evaluated *before* TLOC Preference.', difficulty: 'Senior' },
      { q: 'When should you prefer a vSmart centralized preference policy over setting `tloc-preference` locally on the Hub Edge?', a: 'B1-B2: Whenever different regions need to prefer different hubs. Senior Detail: Local `tloc-preference` advertises the same preference to everyone. A centralized vSmart policy applied `out` per regional `site-list` lets EMEA prefer Hub-EMEA while NA prefers Hub-NA—without touching Hub configs.', difficulty: 'Senior' },
      { q: 'What is the scope difference between `set preference` on `match route` vs `match tloc`?', a: 'B1-B2: Route preference affects specific subnets; TLOC preference affects all traffic going to that router/circuit. Senior Detail: Use `match tloc` for whole-router draining or primary/backup Hub selection; use `match route` for per-prefix engineering (e.g., pinning one ERP subnet to a specific DC).', difficulty: 'Senior' },
      { q: 'Why does `send-backup-paths` matter when deploying Active/Standby Hub preferences?', a: 'B1-B2: So branches already know the backup hub before the primary fails. Senior Detail: Without `send-backup-paths`, vSmart suppresses lower-preference standby paths until the primary withdraws. Enabling it keeps standby routes ready for rapid failover upon BFD failure.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Lab: Multi-Region Inbound Preference Pinning',
      objectives: ['Pin NA branches to Hub-1 (`200`) and EMEA branches to Hub-2 (`200`) via vSmart policy', 'Validate OMP tie-breaker order'],
      steps: [
        'Write two `control-policy` blocks (`CP-NA-PREF`, `CP-EMEA-PREF`) using `originator` match and `preference 200/100`.',
        'Verify which Hub wins if Hub-1 has Route Preference `100` + TLOC Preference `500` vs Hub-2 Route Preference `200` + TLOC Preference `100`.',
        'Confirm why `send-backup-paths` should be enabled on vSmart.'
      ]
    },
    references: [
      { label: 'Cisco Catalyst SD-WAN Policies Configuration Guide (IOS-XE 17)', url: REFS.sdwanPolicies },
      { label: 'Cisco Catalyst SD-WAN Routing Configuration Guide (IOS-XE 17)', url: REFS.sdwanRouting }
    ]
  });

  // 21
  addTopic(cisco, CAT, SUB_POL, {
    id: 'sdwan5d1-pol-data-order-eval',
    title: 'Centralized Data Policy Evaluation Order: Sequence Matching, from-service vs from-tunnel',
    level: 'Senior',
    studyTime: '2 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Eliminate silent data-policy misses by mastering sequence evaluation order, explicit `default-action` semantics, and the exact packet directionality of `from-service`, `from-tunnel`, and `all`.',
    tags: ['Catalyst SD-WAN', 'Data Policy', 'Evaluation Order', 'from-service', 'from-tunnel', 'vSmart'],
    overview: 'A **Centralized Data Policy** evaluates packets top-down in strict numeric **sequence order** (`10`, `20`, `30`, ...) on **first-match-wins** semantics—and falls through to an **implicit `default-action drop`** if you forget to write `default-action accept`! Equally critical is binding direction: **`from-service`** inspects packets entering from the LAN toward the WAN, **`from-tunnel`** inspects packets arriving from the overlay toward the LAN, and **`all`** inspects both.',
    keyConcepts: [
      { term: 'First-Match-Wins & Sequence Number Gaps', detail: 'Always number sequences in steps of **10** (`10`, `20`, `30`) so emergency bypass rules (`5`, `15`) can be inserted cleanly later without renumbering. Once a packet matches a sequence’s `match` criteria, policy evaluation **stops immediately** and executes that sequence’s `action`.' },
      { term: '`from-service` vs `from-tunnel` vs `all`', detail: '**`from-service`**: packets arriving on a service-side VPN interface (e.g., user laptop heading to WAN/DIA/Cloud). **`from-tunnel`**: packets arriving off an IPsec/GRE overlay tunnel heading into the local LAN (ideal for inbound QoS marking, cflowd, or drop filtering). **`all`**: evaluates both directions (doubles careful review needed for NAT/PBR!).' },
      { term: 'Deadly Default: `default-action drop`!', detail: 'Unlike IOS-XE route-maps or some policy blocks, forgetting **`default-action accept`** at the end of a Centralized Data Policy **drops every unmatched packet in that VPN** the moment it activates!' }
    ],
    architectureDetails: [
      { term: 'Most-Specific Match First Principle', title: 'Most-Specific Match First Principle', detail: 'Place narrow host/app rules (e.g., `app office365`, `source-ip 10.10.10.5/32`) at lower sequence numbers (`10`, `20`), and broad subnet/catch-all policies (`source-ip 0.0.0.0/0` -> count/accept) at the bottom (`900+`).' },
      { term: 'App-Based (NBAR2/DPI) First-Packet Caveat', title: 'App-Based (NBAR2/DPI) First-Packet Caveat', detail: 'Application-aware matches (`app-list`) require **1–3 packets** (or TLS SNI/DNS cache) before DPI classifies the flow. Place L3/L4 rules above or use `count` counters to verify DPI match hits cleanly.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never put `nat use-vpn 0` or `set next-hop` on direction **`all`** without verifying return traffic behavior—binding PBR/NAT on **`from-tunnel`** can misroute inbound overlay traffic straight out the local ISP.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Always include a **`count`** action on new data policy sequences during pilot testing so `show sdwan policy data-policy-filter` proves exact hit counts before moving rules from `accept` to `drop` or `nat`.' }
    ],
    cliConfigs: [
      {
        title: 'Ordered Data Policy with Explicit Counters & Default Accept (Simulated evidence)',
        label: 'Ordered Data Policy with Explicit Counters & Default Accept (Simulated evidence)',
        platform: 'Cisco Catalyst SD-WAN Manager / vSmart 20.15 — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
policy
 data-policy DP-CORP-ORDERED
  vpn-list VPN-CORP
   sequence 10
    match
     source-data-prefix-list DPL-EXC-VIP
    action accept
     count CNT-VIP-BYPASS
   sequence 20
    match
     app-list APP-M365-SAAS
    action accept
     count CNT-M365-DIA
     nat use-vpn 0
     nat fallback
   default-action accept
 apply-policy
  site-list SITES-BRANCH-NA
   data-policy DP-CORP-ORDERED from-service`
      },
      {
        title: 'Checking Live Data Policy Hit Counters on Edge (Simulated evidence)',
        label: 'Checking Live Data Policy Hit Counters on Edge (Simulated evidence)',
        platform: 'Cisco IOS-XE Catalyst SD-WAN 17.15 — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show sdwan policy data-policy-filter
! Verify CNT-VIP-BYPASS and CNT-M365-DIA packet/byte counters increment as expected`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show sdwan policy data-policy-filter` displays `DP-CORP-ORDERED` bound `from-service` with incrementing counters on `CNT-M365-DIA` and non-zero `default-action accept` preserving all other VPN 10 flows.',
    troubleshooting: [
      {
        symptom: 'All corporate traffic in VPN 10 dies immediately after activating a new Data Policy',
        causes: ['Missing **`default-action accept`** at the end of the Data Policy (implicit drop!).'],
        resolution: ['Immediately reactivate the previous Centralized Policy; verify every `data-policy` explicitly ends with `default-action accept` (unless intentional deny-by-default).']
      },
      {
        symptom: 'Sequence 20 (`CNT-M365-DIA`) counter stays at zero even during active M365 browsing',
        causes: ['Sequence 10 matched the same source IP too broadly (first-match-wins shadowed sequence 20).', 'Policy bound `from-tunnel` instead of `from-service`.'],
        resolution: ['Check sequence 10 hit counter first, confirm direction is `from-service`, and verify NBAR2/DPI visibility is enabled on the service VPN interface.']
      }
    ],
    interviewQA: [
      { q: 'What is the #1 outage mistake engineers make when writing a Centralized Data Policy from scratch?', a: 'B1-B2: Forgetting to allow normal unmatched traffic at the bottom, which accidentally blocks everything. Senior Detail: Centralized Data Policies default to **`default-action drop`** when no explicit default action is configured. Always verify `default-action accept` is present before activating.', difficulty: 'Senior' },
      { q: 'What is the difference between `from-service`, `from-tunnel`, and `all` when applying a Data Policy?', a: 'B1-B2: `from-service` checks traffic leaving the office toward the WAN; `from-tunnel` checks traffic arriving from the WAN toward the office. Senior Detail: For DIA NAT and outbound PBR, almost always bind **`from-service`**. Applying PBR/NAT to **`all`** evaluates inbound tunnel packets too and can break return paths.', difficulty: 'Senior' },
      { q: 'Why should sequences always be spaced by 10 (`10, 20, 30`) instead of `1, 2, 3`?', a: 'B1-B2: So you have room to insert a quick fix or exception in the middle later. Senior Detail: Because evaluation is strict first-match-wins, numeric gaps allow inserting surgical bypass sequences (`15`) without renumbering and destabilizing production audit trails.', difficulty: 'Senior' },
      { q: 'Why add a `count` action to every new Data Policy sequence during pilot rollout?', a: 'B1-B2: To prove with real numbers that your rule is actually catching the traffic you expect. Senior Detail: `show sdwan policy data-policy-filter` displays per-sequence byte/packet counters in real time, confirming match logic before enabling disruptive actions like `drop`, `nat`, or `set next-hop`.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Debugging a Shadowed & Misdirected Data Policy',
      objectives: ['Fix a broken `data-policy` missing `default-action accept` and bound to `from-tunnel`', 'Verify sequence ordering and counter placement'],
      steps: [
        'Given a 3-sequence policy where sequence 10 matches `0.0.0.0/0`, sequence 20 matches `office365`, and direction is `from-tunnel`, identify all 3 bugs.',
        'Rewrite the policy cleanly with `from-service`, specific-first ordering, `count` actions, and `default-action accept`.'
      ]
    },
    references: [
      { label: 'Cisco Catalyst SD-WAN Policies Configuration Guide (IOS-XE 17)', url: REFS.sdwanPolicies },
      { label: 'Cisco Catalyst SD-WAN Qualified CLI Command Reference', url: REFS.sdwanCmdRef }
    ]
  });

  // 22
  addTopic(cisco, CAT, SUB_POL, {
    id: 'sdwan5d1-pol-data-pbr-nat',
    title: 'Centralized Data Policy: Policy-Based Routing (PBR), Next-Hop & Direct NAT Steering',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Steer critical flows independently of the RIB using Centralized Data Policy PBR (`set next-hop`, `set local-tloc-list`, `set tloc-list`) and Direct Internet/Cloud NAT (`nat use-vpn 0`) with safe failover.',
    tags: ['Catalyst SD-WAN', 'Data Policy', 'PBR', 'Next-Hop', 'Direct NAT', 'TLOC Steering'],
    overview: 'When standard routing (OMP/BGP/OSPF) cannot express fine-grained intent—such as **"send ERP traffic from Subnet A over MPLS color only, send Guest Wi-Fi straight to local ISP NAT, or steer PCI traffic to a local inspection appliance `10.10.200.5`"**—**Centralized Data Policy PBR** overrides CEF forwarding per matched flow without altering the global routing table.',
    keyConcepts: [
      { term: '`set local-tloc-list` vs `set tloc-list`', detail: '**`set local-tloc-list`** pins outbound egress **only on the local router’s WAN color** (e.g., `mpls` or `biz-internet`). **`set tloc-list`** steers traffic toward a **remote router’s TLOC** (e.g., Hub-1 IPsec TLOC). Use `restrict` only when failover to another color is strictly forbidden (default allows fallback).' },
      { term: '`set next-hop` (Local Appliance Steering)', detail: 'Redirects matched `from-service` packets directly to a local LAN IP (e.g., legacy firewall or WAN optimizer `10.10.200.5`) bypassing the VPN RIB next-hop. Always verify the next-hop is Layer-2 adjacent and reachable inside the same VRF.' },
      { term: 'Direct NAT (`nat use-vpn 0` + `nat fallback`)', detail: 'Translates service-VPN private IPs to the **transport VPN 0 NAT interface IP** and exits locally to the internet (skipping overlay IPsec). Always append **`nat fallback`** (unless compliance forbids Hub hairpin) so a local ISP outage falls back seamlessly to the Hub `0.0.0.0/0`.' }
    ],
    architectureDetails: [
      { term: 'Data Policy PBR vs App-Aware Routing (AAR)', title: 'Data Policy PBR vs App-Aware Routing (AAR)', detail: '**PBR (`local-tloc`)** steers based on *static color/path intent* (even if packet loss rises, unless `restrict` is omitted and color goes completely down). **AAR** measures **live BFD loss/latency/jitter** and switches colors dynamically. Never pin the same flow rigidly with `restrict` if you expect AAR failover!' },
      { term: 'Dual-ISP DIA Load Balancing (`nat vpn 0`)', title: 'Dual-ISP DIA Load Balancing (`nat vpn 0`)', detail: 'With two transport interfaces running NAT (`public-internet` and `biz-internet`), `nat use-vpn 0` load-shares flows across both ISPs unless constrained by a `local-tloc-list`. Stateful web sessions stay pinned per 5-tuple hash.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Verify **NAT overload** is enabled on the target VPN 0 transport interface (`ip nat inside source ... overload` via SD-WAN template/parcel) before deploying `nat use-vpn 0`. Missing VPN 0 NAT causes silent egress drops of private RFC 1918 source IPs at the ISP!' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Always pilot PBR/NAT steering on one test VLAN or branch `site-list` with `count` enabled. Revert instantly by deleting the sequence or re-activating the prior Centralized Policy.' }
    ],
    cliConfigs: [
      {
        title: 'PBR Local-TLOC, Next-Hop & Direct NAT Data Policy (Simulated evidence)',
        label: 'PBR Local-TLOC, Next-Hop & Direct NAT Data Policy (Simulated evidence)',
        platform: 'Cisco Catalyst SD-WAN Manager / vSmart 20.15 — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
policy
 data-policy DP-PBR-AND-DIA
  vpn-list VPN-CORP
   sequence 10
    match
     destination-data-prefix-list DPL-LEGACY-ERP
    action accept
     set
      local-tloc-list
       color mpls
       encap ipsec
     count CNT-ERP-MPLS
   sequence 20
    match
     app-list APP-M365-SAAS
    action accept
     nat use-vpn 0
     nat fallback
     count CNT-M365-DIA
   default-action accept
 apply-policy
  site-list SITES-BRANCH-NA
   data-policy DP-PBR-AND-DIA from-service`
      },
      {
        title: 'Verifying NAT Translations & PBR Policy Match (Simulated evidence)',
        label: 'Verifying NAT Translations & PBR Policy Match (Simulated evidence)',
        platform: 'Cisco IOS-XE Catalyst SD-WAN 17.15 — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show sdwan policy data-policy-filter
show ip nat translations | count
show sdwan bfd sessions | include mpls|biz-internet`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `CNT-ERP-MPLS` increments while ERP flows exit strictly over the `mpls` tunnel; `CNT-M365-DIA` increments and `show ip nat translations` reflects active VPN 10 -> VPN 0 DIA NAT entries.',
    troubleshooting: [
      {
        symptom: 'M365 packets match `CNT-M365-DIA` counter, yet users time out connecting to Microsoft',
        causes: ['NAT is not enabled on the VPN 0 WAN transport interface, sending raw RFC 1918 source IPs to the ISP.', 'ISP firewall drops un-NATed or asymmetric DIA traffic.'],
        resolution: ['Verify `ip nat` / DIA NAT toggle is enabled on the VPN 0 transport interface template.', 'Check `show ip nat translations` and Packet-Trace for `DROP: NatFail`.']
      },
      {
        symptom: 'ERP traffic refuses to fail over to `biz-internet` when `mpls` experiences 20% packet loss (still UP)',
        causes: ['Sequence 10 uses hard `local-tloc-list color mpls` (PBR), which only falls back when `mpls` BFD goes **completely down**—not on high loss/latency.'],
        resolution: ['Move ERP failover logic to an **App-Aware Routing (AAR)** policy referencing an `sla-class` (e.g., loss `2%`, latency `150ms`) instead of hard PBR pinning.']
      }
    ],
    interviewQA: [
      { q: 'What is the practical difference between `local-tloc-list` PBR and App-Aware Routing (AAR)?', a: 'B1-B2: PBR picks a fixed circuit as long as it is up; AAR watches line quality and switches automatically if it gets slow or drops packets. Senior Detail: Data policy `local-tloc-list` enforces hard path preference ignoring SLA degradation until BFD goes hard-down (and with `restrict`, never falls back at all). AAR dynamically evaluates BFD loss/latency/jitter against an `sla-class`.', difficulty: 'Principal' },
      { q: 'What happens if `nat use-vpn 0` is pushed to a branch whose WAN interface forgot to enable NAT?', a: 'B1-B2: Local internet traffic silently dies because private office IPs cannot cross the public internet. Senior Detail: The router redirects matched VPN 10 packets out VPN 0 without translating RFC 1918 source addresses; the upstream ISP drops them immediately. Always confirm VPN 0 NAT state first and include `nat fallback`.', difficulty: 'Senior' },
      { q: 'When should you omit `restrict` on a `local-tloc-list` action?', a: 'B1-B2: Almost always—unless company law strictly bans a traffic type from ever touching the backup circuit. Senior Detail: Leaving `restrict` off gives preferred-path engineering while keeping automatic failover if the preferred circuit fails completely. Use `restrict` only for hard compliance/security isolation.', difficulty: 'Senior' },
      { q: 'Why verify `show ip nat translations` alongside `show sdwan policy data-policy-filter` when troubleshooting DIA?', a: 'B1-B2: Counters prove the rule matched the traffic, while the NAT table proves the traffic actually got translated for the internet. Senior Detail: Correlating both commands separates policy-match bugs (zero counter) from VPN 0 egress/NAT exhaustion bugs (incrementing counter, missing translation or `NatFail`).', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Combining PBR, AAR & DIA NAT Without Policy Conflicts',
      objectives: ['Separate hard circuit pinning (PBR), SLA failover (AAR), and local breakout (DIA NAT) cleanly'],
      steps: [
        'Assign 3 flows: (a) Backup replication (`biz-internet` only via PBR), (b) Voice/ERP (AAR `SLA-VOICE` preferring `mpls`), (c) M365 (`nat use-vpn 0` + `fallback`).',
        'Explain why putting Voice in `local-tloc-list color mpls restrict` would defeat AAR during brownouts.',
        'Verify expected counters and NAT table checks.'
      ]
    },
    references: [
      { label: 'Cisco Catalyst SD-WAN Policies Configuration Guide (IOS-XE 17)', url: REFS.sdwanPolicies },
      { label: 'Cisco Catalyst SD-WAN Design Guide (CVD)', url: REFS.sdwanDesign }
    ]
  });

  // 23
  addTopic(cisco, CAT, SUB_POL, {
    id: 'sdwan5d1-pol-data-cflowd-mirror',
    title: 'Centralized Data Policy: Application Visibility, cflowd Export & Packet Mirroring',
    level: 'Senior',
    studyTime: '2 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Deploy scalable NetFlow/IPFIX (`cflowd`, RFC 7011) telemetry and targeted packet mirroring on Catalyst SD-WAN Edges without saturating WAN bandwidth or router CPU.',
    tags: ['Catalyst SD-WAN', 'cflowd', 'IPFIX', 'Application Visibility', 'Packet Mirroring', 'Telemetry'],
    overview: 'Capacity planning, anomaly detection, and SaaS troubleshooting depend on **flow-level visibility**. Cisco Catalyst SD-WAN uses **cflowd** (IPFIX v10, RFC 7011) controlled via **Centralized Data Policy** + a **`cflowd-template`** to export rich flow records (including **NBAR2 application IDs**, DSCP, VPN ID, and TLOC color) to external collectors (e.g., Stealthwatch/SNA, Kentik, SolarWinds) or Catalyst SD-WAN Analytics.',
    keyConcepts: [
      { term: '`cflowd-template` Timer & Collector Tuning', detail: 'Configure **`flow-active-timeout`** (typically `60s` for active long-lived flows), **`flow-inactive-timeout`** (`15s`), and **`sampling-interval`** (e.g., `1` for small branches or `100`–`1000` on 10G hubs) to balance forensic fidelity against collector ingest and WAN export overhead.' },
      { term: 'Enabling `cflowd` Selectively via Data Policy', detail: 'Turn on `cflowd` inside a Centralized Data Policy sequence (`action accept -> cflowd`) scoped to target `vpn-list`s and `site-list`s. This keeps export volume focused on business-critical VPNs rather than noisy management/health probes.' },
      { term: 'Targeted Packet Mirroring (ERSPAN / Data Policy `mirror`)', detail: 'For deep packet forensics (e.g., VoIP MOS glitches or TLS resets), use **ERSPAN** or localized/centralized **`mirror`** policy targeting a single host `/32` temporarily—never mirror an entire 10G trunk over the WAN.' }
    ],
    architectureDetails: [
      { term: 'Export Path & VPN Reachability', title: 'Export Path & VPN Reachability', detail: 'Explicitly define which **VPN** (`vpn 10` or `vpn 0`) and **source interface** carries IPFIX UDP packets (`2055`/`4739`) to the collector IP. Verify collector firewalls allow inbound UDP export from all branch subnets.' },
      { term: 'Hub Sampling & CPU Protection', title: 'Hub Sampling & CPU Protection', detail: 'On high-throughput DC Hubs (>1 Gbps), 1:1 unsampled `cflowd` export can generate massive UDP overhead and overload collector licensing. Use **deterministic sampling** (`1:100` or `1:500`) on hubs while keeping `1:1` on low-bandwidth branches.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Always confirm NBAR2 / **DPI** is enabled on target branches before expecting application names inside `cflowd` records. Without DPI, collectors only receive L3/L4 tuples (IP + port).' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'If a collector suffers UDP saturation or branch CPU rises, remove the `cflowd` action or detach the `cflowd-template` from the Centralized Policy; flow export halts immediately with zero forwarding interruption.' }
    ],
    cliConfigs: [
      {
        title: 'cflowd IPFIX Template & Data Policy Attachment (Simulated evidence)',
        label: 'cflowd IPFIX Template & Data Policy Attachment (Simulated evidence)',
        platform: 'Cisco Catalyst SD-WAN Manager / vSmart 20.15 — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
policy
 cflowd-template CF-ENTERPRISE-IPFIX
  flow-active-timeout 60
  flow-inactive-timeout 15
  template-refresh 60
  flow-sampling-interval 1
  collector vpn 10 address 10.99.20.50 port 4739 transport transport_udp source-interface GigabitEthernet0/0/2
 data-policy DP-CORP-CFLOWD
  vpn-list VPN-CORP
   sequence 10
    match
     source-ip 0.0.0.0/0
    action accept
     cflowd
  default-action accept
 apply-policy
  site-list SITES-BRANCH-NA
   cflowd-template CF-ENTERPRISE-IPFIX
   data-policy DP-CORP-CFLOWD from-service`
      },
      {
        title: 'Verifying cflowd Exporter & Live Flow Cache (Simulated evidence)',
        label: 'Verifying cflowd Exporter & Live Flow Cache (Simulated evidence)',
        platform: 'Cisco IOS-XE Catalyst SD-WAN 17.15 — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show sdwan app-fwd cflowd collector
show sdwan app-fwd cflowd statistics
show sdwan app-fwd cflowd flows | head 20`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show sdwan app-fwd cflowd collector` reports `10.99.20.50:4739` reachable inside VPN 10 with `exported-packets` incrementing and `dropped-packets: 0`.',
    troubleshooting: [
      {
        symptom: 'Collector receives flow records showing IP/Port only, with zero NBAR2 application names',
        causes: ['Application visibility / DPI is disabled in the branch Centralized Policy or App-Route/App-Discovery config.'],
        resolution: ['Enable DPI/Application Visibility on the target `site-list` and confirm `show sdwan policy data-policy-filter` + DPI stats show active classification.']
      },
      {
        symptom: '`show sdwan app-fwd cflowd statistics` shows zero exported packets to `10.99.20.50`',
        causes: ['Missing `cflowd-template` attachment under `apply-policy`, wrong VPN ID (`vpn 10` vs `vpn 0`), or firewall blocking UDP `4739`.'],
        resolution: ['Verify `cflowd-template` is bound to the exact `site-list`, check reachability (`ping vrf 10 10.99.20.50`), and permit UDP `4739` on intermediate firewalls.']
      }
    ],
    interviewQA: [
      { q: 'Why set `flow-active-timeout 60` instead of leaving a very long timeout on cflowd?', a: 'B1-B2: So dashboards see ongoing big file transfers every minute instead of waiting until they finish. Senior Detail: Active timeout periodically flushes long-lived TCP flows (backups, video, database syncs) into IPFIX records every 60s, preventing flat-looking spikes and delayed anomaly detection.', difficulty: 'Senior' },
      { q: 'Why do high-speed DC Hubs use flow sampling (`1:100`+) while small branches often use `1:1`?', a: 'B1-B2: To keep busy hubs from overwhelming the monitoring server and burning extra bandwidth. Senior Detail: Unsampled IPFIX at multi-Gbps hub throughput explodes UDP export volume, CPU overhead, and collector EPS costs. Sampling preserves accurate top-talker trends at a fraction of the load.', difficulty: 'Senior' },
      { q: 'What extra requirement ensures `cflowd` exports application names (e.g., `office365`, `zoom`) instead of just port 443?', a: 'B1-B2: Deep Packet Inspection (DPI / NBAR2) must be turned on for the router. Senior Detail: Encrypted web apps all share TCP 443; NBAR2/DPI inspects TLS SNI and flow signatures to attach the application ID field inside exported IPFIX records.', difficulty: 'Senior' },
      { q: 'What is the safest way to use packet mirroring in production without hurting the WAN?', a: 'B1-B2: Capture only one specific device’s traffic briefly, then turn it off right away. Senior Detail: Scope mirror ACLs to a single `/32` host IP, export to a local LAN collector (not across congested WAN links), and remove the mirror sequence immediately after saving the `.pcap`.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Enterprise cflowd IPFIX & Sampling Sizing Plan',
      objectives: ['Design `cflowd-template` timers and sampling ratios for Branches vs DC Hubs', 'Verify collector firewall ports and VPN placement'],
      steps: [
        'Write a `cflowd-template` sending IPFIX UDP 4739 to `10.99.20.50` in VPN 10 with active/inactive timeouts `60/15`.',
        'Define sampling ratios for: Small Branch (50 Mbps), Campus (500 Mbps), and Dual-Edge DC Hub (10 Gbps).',
        'List the 3 verification commands proving zero dropped export packets.'
      ]
    },
    references: [
      { label: 'RFC 7011 — Specification of the IP Flow Information Export (IPFIX) Protocol', url: REFS.rfc7011 },
      { label: 'Cisco Catalyst SD-WAN Policies Configuration Guide (IOS-XE 17)', url: REFS.sdwanPolicies }
    ]
  });

  // 24
  addTopic(cisco, CAT, SUB_POL, {
    id: 'sdwan5d1-pol-local-ctrl-bgp-ospf',
    title: 'Localized Control Policy: Service-Side Route Maps, Prefix-Lists & AS-Path Tuning',
    level: 'Senior',
    studyTime: '2 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Build clean Localized Control Policies (route-maps, prefix-lists, AS-path lists) attached via Device Templates/Configuration Groups to tune service-side BGP, OSPF, and EIGRP peering independently of vSmart.',
    tags: ['Catalyst SD-WAN', 'Localized Policy', 'Route-Map', 'Prefix-List', 'AS-Path', 'BGP'],
    overview: 'While Centralized Control Policies govern the **SD-WAN overlay (OMP on vSmart)**, **Localized Control Policies** govern each Edge’s **local service-side routing protocols (BGP, OSPF, EIGRP)**. Authored under **Configuration -> Policies -> Localized Policy** (or UX 2.0 Policy Objects) and attached directly to a **Device Template / Configuration Group**, they translate straight into native IOS-XE `route-map`, `ip prefix-list`, and `ip as-path access-list` stanzas.',
    keyConcepts: [
      { term: 'Deterministic Prefix Filtering Before OMP Entry', detail: 'Never dump raw DC/campus prefixes blindly into OMP. Use an inbound **prefix-list** inside the localized route-map to accept only valid enterprise RFC 1918 summaries (e.g., `10.10.0.0/16 le 24`) and reject `/32` host noise or unauthorized `0.0.0.0/0` leaks.' },
      { term: 'Outbound `AS_PATH` Prepending & MED', detail: 'On standby DC Edges or backup MPLS handoffs, use localized outbound route-maps to set higher **MED** (`200`) and **`as-path prepend`** (`65100 65100`), steering inbound DC-to-branch traffic deterministically onto the primary Edge.' },
      { term: 'Implicit Deny & Sequence Discipline', detail: 'IOS-XE `route-map` and `ip prefix-list` both end with an **implicit `deny any`**. Always include an explicit final `permit` sequence only when intentionally passing remaining prefixes—otherwise legitimate LAN routes vanish silently.' }
    ],
    architectureDetails: [
      { term: 'Tagging & Community Normalization', title: 'Tagging & Community Normalization', detail: 'Standardize **BGP communities** (e.g., `65100:100` DC-Primary, `65100:200` DC-Standby, `65100:999` Local-No-Export) and **route tags** (`65500` OMP-originated) inside Localized Control Policies so upstream DC cores can make clean policy decisions without brittle IP-prefix hardcoding.' },
      { term: 'Zero vSmart Dependency During Outages', title: 'Zero vSmart Dependency During Outages', detail: 'Localized Control Policies live directly in IOS-XE running-config. Even if all vSmart controllers are unreachable, local BGP/OSPF route filtering and `AS_PATH` prepending remain 100% active.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Editing a localized route-map attached to an active BGP neighbor triggers policy changes **on the next route refresh/push** (or soft-reset). Always inspect the **Config Diff** and run `clear ip bgp ... soft out/in` safely when needed.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Clone the Localized Policy before editing and keep the previous version referenced in Git/Manager history. Reverting the Device Template/Configuration Group restores exact prior IOS-XE route-maps atomically.' }
    ],
    cliConfigs: [
      {
        title: 'Localized Route-Map for Service-Side BGP Inbound/Outbound (Simulated evidence)',
        label: 'Localized Route-Map for Service-Side BGP Inbound/Outbound (Simulated evidence)',
        platform: 'Cisco IOS-XE Catalyst SD-WAN 17.15 — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
ip prefix-list PL-DC-VALID-IN seq 10 permit 10.10.0.0/16 le 24
ip prefix-list PL-DC-VALID-IN seq 20 deny 0.0.0.0/0 le 32
!
ip prefix-list PL-BRANCH-SUM-OUT seq 10 permit 10.50.0.0/16 le 24
!
route-map RM-DC-IN permit 10
 match ip address prefix-list PL-DC-VALID-IN
 set local-preference 200
!
route-map RM-DC-OUT permit 10
 match ip address prefix-list PL-BRANCH-SUM-OUT
 set metric 50
 set community 65100:100 additive
 set tag 65500`
      },
      {
        title: 'Verifying Localized Route-Map Match Counters (Simulated evidence)',
        label: 'Verifying Localized Route-Map Match Counters (Simulated evidence)',
        platform: 'Cisco IOS-XE Catalyst SD-WAN 17.15 — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show route-map RM-DC-IN
show route-map RM-DC-OUT
show ip prefix-list detail PL-DC-VALID-IN`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show route-map RM-DC-IN` displays incrementing `Policy routing matches` for valid `10.10.0.0/16 le 24` DC summaries; `RM-DC-OUT` stamps outbound branch summaries with `metric 50`, `community 65100:100`, and `tag 65500`.',
    troubleshooting: [
      {
        symptom: 'BGP neighbor is Established, but zero prefixes are accepted inbound after deploying `RM-DC-IN`',
        causes: ['Implicit `deny` at the end of `PL-DC-VALID-IN` or `RM-DC-IN` rejects subnets with mask `/25`–`/32` outside `le 24`.'],
        resolution: ['Inspect `show ip prefix-list detail PL-DC-VALID-IN` hit counters and adjust prefix-length bounds (`le 24` -> `le 26` if required).']
      },
      {
        symptom: 'DC core ignores outbound `AS_PATH` prepend configured on standby Edge',
        causes: ['DC core overrides path selection with a higher **`local-preference`** or **Weight**, which beats `AS_PATH` length in BGP best-path.'],
        resolution: ['Remember BGP order: `Weight > Local-Pref > AS-Path > Origin > MED`. Align DC core inbound `local-preference` with the SD-WAN standby design.']
      }
    ],
    interviewQA: [
      { q: 'What is the fundamental difference between a Centralized Control Policy and a Localized Control Policy?', a: 'B1-B2: Centralized controls the SD-WAN overlay (OMP on vSmart); Localized controls the router’s own LAN routing protocols (BGP/OSPF/EIGRP). Senior Detail: Localized Control Policies compile straight into IOS-XE `route-map`/`prefix-list` stanzas via templates/Config Groups and operate with zero runtime dependency on vSmart.', difficulty: 'Senior' },
      { q: 'Why do engineers prefer BGP communities inside localized route-maps over huge static prefix-lists?', a: 'B1-B2: Communities act like simple labels so you do not have to keep updating IP lists everywhere. Senior Detail: Tagging routes once at origination (`65100:100` primary, `65100:200` standby) decouples downstream DC core policy from IP addressing churn and simplifies dual-edge symmetry.', difficulty: 'Senior' },
      { q: 'Why would `as-path prepend` on a standby Edge fail to steer DC core inbound traffic away?', a: 'B1-B2: Because the DC core might have a stronger preference rule that ignores AS-path length. Senior Detail: In BGP best-path selection, `Weight` and `LOCAL_PREF` are evaluated *before* `AS_PATH`. Verify the DC core is not stamping a higher `local-preference` on the standby neighbor.', difficulty: 'Senior' },
      { q: 'What happens to legitimate prefixes if you forget the explicit final permit sequence in a route-map?', a: 'B1-B2: They get silently dropped. Senior Detail: Every IOS-XE `route-map` and `prefix-list` ends with an implicit `deny`. Always audit hit counters with `show route-map` and `show ip prefix-list detail` immediately after deployment.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Localized Route-Map & Community Standard for Dual-Edge DC',
      objectives: ['Author inbound/outbound prefix-lists + route-maps for primary and standby DC Edges', 'Verify BGP best-path interaction'],
      steps: [
        'Write `RM-DC-IN`, `RM-DC-OUT-PRIMARY` (MED 50, community `65100:100`), and `RM-DC-OUT-STANDBY` (MED 200, prepend ×2, community `65100:200`).',
        'Check prefix-list hit counters and document why `0.0.0.0/0 le 32` is explicitly denied inbound.'
      ]
    },
    references: [
      { label: 'Cisco Catalyst SD-WAN Policies Configuration Guide (IOS-XE 17)', url: REFS.sdwanPolicies },
      { label: 'Cisco Catalyst SD-WAN Routing Configuration Guide (IOS-XE 17)', url: REFS.sdwanRouting }
    ]
  });

  // 25
  addTopic(cisco, CAT, SUB_POL, {
    id: 'sdwan5d1-pol-tshoot-commit-rollback',
    title: 'Policy Activation Rollback, Transaction Lock & Dry-Run Verification (show sdwan policy)',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Operationalize zero-surprise policy changes using Manager Preview/Dry-Run diffing, clone-before-edit versioning, IOS-XE transaction locks, and rapid rollback validated via `show sdwan policy`.',
    tags: ['Catalyst SD-WAN', 'Policy Rollback', 'Transaction Lock', 'Dry-Run', 'show sdwan policy', 'Operations'],
    overview: 'Even a mathematically perfect SD-WAN policy can cause a global outage if activated directly in production without **dry-run preview**, **pilot `site-list` scoping**, and **instant rollback readiness**. Catalyst SD-WAN provides built-in guardrails: **Policy Clone/Versioning**, **Config Preview (rendered CLI)**, **NETCONF `confirm-timeout` automatic rollback** if management connectivity breaks, and deep runtime inspection via **`show sdwan policy`**. ',
    keyConcepts: [
      { term: 'Clone-Before-Edit Versioning Pattern', detail: 'Never edit the **Active** Centralized Policy in place. Always **Copy -> Rename** (`POL-GLOBAL-v24` -> `POL-GLOBAL-v25-CHG1234`), perform your edits on the inactive clone, preview the rendered policy CLI, and activate only during the approved window. Rollback = reactivate `POL-GLOBAL-v24`.' },
      { term: 'NETCONF Transaction Lock & Auto-Rollback', detail: 'If a Device Template or Configuration Group push accidentally breaks the Edge’s DTLS/TLS control connection back to **vSmart/Manager**, the Edge’s **rollback timer** (e.g., 5 minutes default) **automatically reverts** the entire committed transaction back to the last known-good config—preventing stranded remote sites.' },
      { term: 'Pre-Activation Rendered Policy Dry-Run', detail: 'Inside Manager’s **Preview** tab, inspect the exact rendered `policy` CLI (`control-policy`, `data-policy`, `app-route-policy`, `apply-policy`) line-by-line before clicking Activate. Catch missing `default-action accept`, wrong `site-list`, or inverted directions (`in` vs `out`) **before** vSmart compiles it.' }
    ],
    architectureDetails: [
      { term: 'Staged Pilot-First Activation Workflow', title: 'Staged Pilot-First Activation Workflow', detail: 'Always follow a 4-stage change workflow: **(1)** Clone active policy; **(2)** Bind new sub-policy strictly to `SITES-PILOT` (1–2 branches); **(3)** Verify `show sdwan policy from-vsmart` + `data-policy-filter` + real app probe; **(4)** Promote to regional/global `site-list`s.' },
      { term: 'Concurrent Admin Lock & Change Governance', title: 'Concurrent Admin Lock & Change Governance', detail: 'Manager locks active policy objects during deployment to prevent two engineers from pushing conflicting commits simultaneously. Coordinate global centralized policy activations through a single change owner per maintenance window.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never disable or shorten the **template rollback timer** aggressively on high-latency satellite/cellular branches—slow control reconnects can trigger false auto-rollbacks during normal template commits.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Document the exact **prior Active Policy name** and **timestamp** inside the change ticket **before** clicking Activate. If KPIs degrade (`BFD flaps`, `OMP route count drop`, `helpdesk surge`), immediately reactivate the previous version and confirm `show policy from-vmanage` reverts on vSmart.' }
    ],
    cliConfigs: [
      {
        title: 'Runtime Policy Audit Suite on Edge & vSmart (Simulated evidence)',
        label: 'Runtime Policy Audit Suite on Edge & vSmart (Simulated evidence)',
        platform: 'Cisco IOS-XE 17.15 / vSmart 20.15 — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! === On WAN Edge ===
show sdwan policy from-vsmart
show sdwan policy data-policy-filter
show sdwan policy access-list-counters
show sdwan control connections | include UP
! === On vSmart Controller ===
show policy from-vmanage
show omp routes vpn 10 | count`
      },
      {
        title: 'Safe Emergency Rollback Check (Simulated evidence)',
        label: 'Safe Emergency Rollback Check (Simulated evidence)',
        platform: 'Cisco IOS-XE Catalyst SD-WAN 17.15 — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! After reactivating prior Centralized Policy in Manager:
show sdwan policy from-vsmart | include policy|sequence|default-action
show sdwan omp summary | include routes-received|routes-sent|tlocs-received
! Confirm route counts and BFD sessions match pre-change baseline!`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): Pre-change baseline matches post-rollback `show sdwan policy from-vsmart`, `show sdwan omp summary`, and `show sdwan control connections`, confirming atomic policy reversion with zero lingering stale rules.',
    troubleshooting: [
      {
        symptom: 'A remote cellular branch reverts its own template push 5 minutes after Manager says "In Progress"',
        causes: ['The new config temporarily dropped the DTLS/TLS control connection to Manager/vSmart, triggering the Edge’s **auto-rollback timer**.'],
        resolution: ['Inspect the pushed Config Diff for WAN IP, color, firewall, or route-policy changes that break control-plane reachability to vBond/vSmart/Manager.']
      },
      {
        symptom: 'Manager rejects policy activation saying "Policy is locked / task already running"',
        causes: ['Another administrator’s template push or centralized policy activation task is still in progress on vSmart.'],
        resolution: ['Wait for the active task under **Administration -> Tasks** to finish (do NOT force-kill healthy tasks), coordinate change ownership, then retry.']
      }
    ],
    interviewQA: [
      { q: 'Why should you NEVER edit the Active Centralized Policy directly in production?', a: 'B1-B2: Because if something goes wrong, you have no clean untouched copy to switch back to immediately. Senior Detail: Cloning (`POL-v24` -> `POL-v25`) preserves an exact immutable fallback version. If activation causes unexpected drops, reactivating `POL-v24` executes a clean atomic rollback on vSmart in seconds.', difficulty: 'Senior' },
      { q: 'How does the Edge auto-rollback mechanism save remote branches from getting stranded?', a: 'B1-B2: If a new setting cuts off the router from the controller, it automatically undoes the change after a few minutes. Senior Detail: When Manager commits via NETCONF with a `confirm-timeout`, the Edge must verify control connectivity back to Manager/vSmart within that timer; otherwise IOS-XE automatically reverts the entire transaction to the prior working config.', difficulty: 'Principal' },
      { q: 'Which two CLI commands give you the fastest proof of what centralized policy is actually running right now?', a: 'B1-B2: `show policy from-vmanage` on the controller and `show sdwan policy from-vsmart` on the branch router. Senior Detail: Together they verify both ends of distribution: vSmart confirms what Manager pushed for Control/Data/AAR, while the Edge confirms the exact Data/AAR/cflowd policy active in hardware.', difficulty: 'Senior' },
      { q: 'What pre-change baseline numbers should you always capture before activating a major centralized policy?', a: 'B1-B2: How many routes, tunnels, and connections were healthy before you started. Senior Detail: Capture `show sdwan omp summary` (routes/TLOCs sent/received), `show sdwan bfd sessions` count, and `show sdwan control connections` status. Comparing post-change/post-rollback counts catches silent over-filtering immediately.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Lab: Safe Policy Activation, Dry-Run & 60-Second Rollback Drill',
      objectives: ['Execute a clone -> preview -> pilot -> rollback SOP', 'Verify pre/post baseline counters across Edge and vSmart'],
      steps: [
        'Write a 6-step change-ticket runbook covering: Baseline Capture, Clone Active Policy, CLI Preview Checks, Pilot `site-list` Test, Promote, and Rollback Trigger Criteria.',
        'Include exact `show sdwan policy`, `show policy from-vmanage`, and `show sdwan omp summary` verification commands.',
        'Define 3 quantitative rollback triggers (e.g., >10% OMP route drop, BFD session drop, control connection disconnect).'
      ]
    },
    references: [
      { label: 'Cisco Catalyst SD-WAN Policies Configuration Guide (IOS-XE 17)', url: REFS.sdwanPolicies },
      { label: 'Cisco Catalyst SD-WAN Qualified CLI Command Reference', url: REFS.sdwanCmdRef }
    ]
  });

})();
