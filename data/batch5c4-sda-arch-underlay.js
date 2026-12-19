/**
 * Batch 5C.4 Cisco SD-Access Enterprise Fabric Masterclass — Module 1 (20 Topics):
 * - Subcategory 1: sda-architecture-roles (10 topics, IDs sda5c4-arch-*)
 * - Subcategory 2: sda-underlay-isis-lanauto (10 topics, IDs sda5c4-underlay-*)
 *
 * Governance notes:
 * - All CLI outputs, packet traces, API JSON, and fixtures are Simulated evidence (Device tested: 0).
 * - All IP addresses use RFC 1918 / RFC 5737 synthetic documentation ranges only.
 * - Zero employer data, zero secrets, zero credentials.
 * - Complements (does not duplicate) existing sd-access-fabric / sda-lisp-vxlan-architecture / trustsec-* topics.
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
    id: 'sda-enterprise-fabric-masterclass',
    name: 'Cisco SD-Access Enterprise Fabric Masterclass',
    icon: '🕸️',
    summary: 'Production-grade Cisco SD-Access campus fabric architecture, node roles, VNs/SGTs, multi-site transit, IS-IS underlay, LAN Automation, MTU 9100, BFD, multicast, security, and deep troubleshooting.'
  };

  const SUB_ARCH = {
    id: 'sda-architecture-roles',
    name: 'SD-Access Architecture, Fabric Roles & Segmentation Design',
    summary: 'Campus fabric evolution, Edge/CP/Border/FIAB roles, Catalyst 9000 matrix, Virtual Networks, Anycast Gateway, macro/micro-segmentation, multi-site transit, Shared Services VRF, and multivendor comparison.'
  };

  const SUB_UNDERLAY = {
    id: 'sda-underlay-isis-lanauto',
    name: 'SD-Access Underlay: IS-IS, LAN Automation, MTU, BFD & Hardening',
    summary: 'Routed IP underlay design, flat Level-2 IS-IS, LAN Automation vs brownfield, MTU 9100 engineering, BFD tuning, Loopback0 RLOC rules, multicast replication, security/CoPP, and fault triage.'
  };

  const REFS = {
    sdaCvd: 'https://www.cisco.com/c/en/us/td/docs/solutions/CVD/Campus/cisco-sda-design-guide.html',
    sdaCompat: 'https://www.cisco.com/c/en/us/solutions/enterprise-networks/software-defined-access/compatibility-matrix.html',
    catcUg: 'https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center/2-3-7/user_guide/b_cisco_catalyst_center_ug_2_3_7.html',
    catcLanAuto: 'https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center/2-3-7/user_guide/b_cisco_catalyst_center_ug_2_3_7/m_automate-underlay-network.html',
    iosxeIsis: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/rtng/b_1715_rtng_9300_cg/configuring_integrated_is_is.html',
    iosxeTrustsec: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sec/b_1715_sec_9300_cg/configuring_cisco_trustsec.html',
    rfc1918: 'https://www.rfc-editor.org/rfc/rfc1918',
    rfc3021: 'https://www.rfc-editor.org/rfc/rfc3021',
    rfc4607: 'https://www.rfc-editor.org/rfc/rfc4607',
    rfc5304: 'https://www.rfc-editor.org/rfc/rfc5304',
    rfc5305: 'https://www.rfc-editor.org/rfc/rfc5305',
    rfc5310: 'https://www.rfc-editor.org/rfc/rfc5310',
    rfc5737: 'https://www.rfc-editor.org/rfc/rfc5737',
    rfc5880: 'https://www.rfc-editor.org/rfc/rfc5880',
    rfc6830: 'https://www.rfc-editor.org/rfc/rfc6830',
    rfc7348: 'https://www.rfc-editor.org/rfc/rfc7348',
    rfc7432: 'https://www.rfc-editor.org/rfc/rfc7432',
    rfc7761: 'https://www.rfc-editor.org/rfc/rfc7761',
    rfc8365: 'https://www.rfc-editor.org/rfc/rfc8365',
    rfc9300: 'https://www.rfc-editor.org/rfc/rfc9300',
    rfc9301: 'https://www.rfc-editor.org/rfc/rfc9301'
  };

  // =========================================================================
  // 1. Campus Fabric Evolution vs 3-Tier STP/L2 Campus
  // =========================================================================
  addTopic(cisco, CAT, SUB_ARCH, {
    id: 'sda5c4-arch-campus-evolution',
    title: 'Campus Fabric Evolution vs 3-Tier STP/L2 Campus',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Evaluate why large enterprises migrate from traditional 3-tier access/distribution/core STP designs to Cisco SD-Access routed-access overlays, quantifying operational complexity, blast-radius containment, and segmentation tradeoffs.',
    tags: ['SD-Access', 'Campus Architecture', 'STP', 'Routed Access', 'Overlay', 'Segmentation'],
    overview: 'Legacy **3-tier campus networks** couple user VLANs and IP subnets tightly to physical switch trunks, forcing Spanning Tree Protocol (STP) to block redundant uplinks and turning closet moves into trunk-pruning tickets. **Cisco SD-Access** decouples endpoint identity from physical location by building a loop-free L3 routed underlay and running a **LISP/VXLAN-GPO overlay** on top—trading STP/VLAN sprawl for centralized Catalyst Center lifecycle management, ISE dependency, and higher troubleshooting abstraction.',
    keyConcepts: [
      { term: 'Failure Domain & Blocked Bandwidth', detail: 'In a traditional L2-access/L3-distribution design, broadcast storms and BPDUs span every switch carrying a VLAN, and STP blocks 50% of redundant uplinks (unless compensated by StackWise/SVL/VSS/vPC). A routed L3 underlay eliminates STP on uplinks and turns all parallel links into active ECMP forwarding paths.' },
      { term: 'Mobility Without VLAN Stretching', detail: 'Classic campuses stretch VLANs across buildings to support Wi-Fi roaming, printer moves, or legacy building management systems. SD-Access eliminates L2 trunk stretching via a **Distributed Anycast Gateway**—every Edge switch serves the same gateway IP/MAC while LISP tracks the endpoint `/32` or `/128` host route.' },
      { term: 'Operational Tradeoff: Complexity Shift', detail: 'SD-Access removes manual VLAN/ACL/trunk drift but introduces **control-plane and platform coupling**: Catalyst Center (orchestration), ISE (identity/SGT), IS-IS underlay, LISP map-cache, and VXLAN encapsulation. Small campuses with flat requirements (<500 endpoints) often pay higher TCO than classic routed access.' }
    ],
    architectureDetails: [
      { term: 'Broadcast & Unknown Unicast Containment', title: 'Broadcast & Unknown Unicast Containment', detail: 'Traditional L2 VLANs flood ARP, DHCP, and BUM frames across every trunked closet. SD-Access terminates ARP locally at the Edge switch via Anycast Gateway and LISP control-plane lookup; L2 flooding is explicitly enabled only when required (e.g., mDNS/OT protocols) with head-end replication or underlay multicast.' },
      { term: 'IP Address Space Efficiency', title: 'IP Address Space Efficiency', detail: 'Classic closet-per-VLAN designs fragment IPv4 space into many half-empty `/24` subnets per floor and function. An SD-Access Fabric Site can pool an entire building or campus into fewer, larger `/22` or `/21` Anycast subnets shared across Edge nodes while preserving micro-segmentation via SGTs.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Migrating from 3-tier STP to SD-Access is **not** a hitless in-place CLI toggle: underlay links become L3 routed with MTU 9100, and hardware must meet SD-Access Catalyst 9000 role requirements. Running mixed non-fabric trunks into Edge switches without Fabric Enabled / L2 Handoff breaks identity consistency and can introduce bridging loops.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Adopt a **per-closet or greenfield-core coexistence** migration: retain legacy distribution SVIs as the authoritative gateway during pilot waves, migrate access switches behind a Border L2 Handoff, and maintain documented pre-cutover startup-config backups so an Edge switch can revert to classic access-port VLAN mode inside a single maintenance window.' }
    ],
    cliConfigs: [
      {
        title: 'Classic 3-Tier STP/SVI vs SD-Access Routed-Access Check (Simulated evidence)',
        label: 'Classic 3-Tier STP/SVI vs SD-Access Routed-Access Check (Simulated evidence)',
        platform: 'Cisco IOS-XE 17.15 (Catalyst 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! === Legacy 3-Tier Distribution/Access Verification ===
show spanning-tree summary | include Mode|Blocking
show vlan brief | count active
show etherchannel summary
! Typical legacy finding: BLK ports on alternate uplinks + VLANs stretched across 20+ closets

! === SD-Access Routed Underlay Verification ===
show ip route isis | include 10.100.0.
show isis neighbors detail | include State|Interface
show ip cef 10.100.0.10 detail
! Expected: All uplinks active via ECMP L3 routed ports; zero STP blocking between closets`
      },
      {
        title: 'Overlay Mobility & Anycast Gateway Verification (Simulated evidence)',
        label: 'Overlay Mobility & Anycast Gateway Verification (Simulated evidence)',
        platform: 'Cisco IOS-XE 17.15 (Catalyst 9300 Edge) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Verify no L2 trunk stretching on Fabric Edge uplinks
show interfaces trunk
! Verify VRF-scoped Anycast Gateway SVI + LISP host mobility tracking
show ip interface brief Vlan1021
show lisp instance-id 4099 ipv4 database | include 10.20.10.
show lisp instance-id 4099 ipv4 map-cache | include 10.20.10.`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): On the legacy switch, `show spanning-tree summary` reports Rapid-PVST/MST blocking ports and dozens of stretched VLANs; on the SD-Access Edge, `show interfaces trunk` returns empty on uplinks, `show isis neighbors` shows two parallel P2P L3 adjacencies UP, and `show ip cef 10.100.0.10 detail` confirms equal-cost load sharing.',
    comparisonTable: {
      title: '3-Tier STP Campus vs Routed Access vs Cisco SD-Access',
      headers: ['Dimension', 'Classic 3-Tier (L2 Access)', 'Classic Routed Access (L3)', 'Cisco SD-Access Fabric'],
      rows: [
        ['Uplink Utilization', '50% blocked w/o SVL/VSS/MLAG', '100% ECMP active', '100% ECMP active'],
        ['IP Subnet Mobility', 'Manual VLAN stretching across trunks', 'No (subnet bound to closet)', 'Yes (Anycast GW + LISP EID)'],
        ['Macro-Segmentation', 'VRF-Lite hop-by-hop config', 'VRF-Lite / MPLS-in-Campus', 'Automated VN (VXLAN VNID 1:1 VRF)'],
        ['Micro-Segmentation', 'Distributed port/VLAN ACLs', 'dACLs / port ACLs / SGT', 'Inline VXLAN-GPO SGT + SGACL matrix'],
        ['Primary Dependency', 'STP/FHRP tuning only', 'IGP/DHCP tuning only', 'Catalyst Center + ISE + IS-IS + LISP']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Legacy switches migrated to a closet still experience slow failover (~30s) or intermittent packet loss after adding an Edge node',
        causes: ['Legacy L2 port remains bridged back into the old distribution while SD-Access expects a pure routed uplink or controlled L2 handoff.', 'BPDU Guard or PortFast disabled on endpoint-facing Edge ports, triggering STP listening/learning delays.'],
        resolution: ['Audit `show interfaces trunk` and `show cdp neighbors` to confirm zero unintended L2 backdoor cables to legacy switches.', 'Enable `spanning-tree portfast` and `bpduguard` via Catalyst Center closed/low-impact templates on host ports; keep uplinks pure L3 `no switchport`.']
      },
      {
        symptom: 'Operations team reports longer mean-time-to-resolve (MTTR) after SD-Access cutover compared to 3-tier VLANs',
        causes: ['NOC lacks visibility into underlay-vs-overlay separation and tries to debug LISP/VXLAN issues using only `show mac address-table` and `show ip arp`.', 'Insufficient Catalyst Center Assurance / telemetry training prior to go-live.'],
        resolution: ['Standardize a 4-layer triage checklist: (1) Underlay IS-IS/MTU/BFD, (2) Endpoint Auth/ISE/SGT, (3) LISP EID DB & Map-Cache, (4) VXLAN NVE & Border BGP.', 'Train Tier-1/2 staff on `show access-session`, `show lisp instance-id`, and Catalyst Center Client 360 Path Trace before expanding beyond pilot buildings.']
      }
    ],
    interviewQA: [
      { q: 'What core architectural problem of a 3-tier STP campus does Cisco SD-Access solve without sacrificing redundant uplinks?', a: 'B1-B2: SD-Access replaces L2 uplinks running STP with a routed L3 underlay so every link forwards traffic actively, while still letting users keep their IP when moving between closets. Senior Detail: Traditional 3-tier designs force a choice between blocking redundant paths with STP or stretching VLANs (expanding broadcast/TCN blast radii). SD-Access pairs a flat Level-2 IS-IS ECMP underlay with a LISP/VXLAN-GPO overlay and Anycast Gateway, containing failures per link/node while preserving campus-wide mobility.', difficulty: 'Senior' },
      { q: 'When would you explicitly recommend NOT deploying Cisco SD-Access and sticking with classic routed access?', a: 'B1-B2: When a site is small, simple, and does not need dynamic segmentation or fabric-wide IP mobility. Senior Detail: If a campus has fewer than ~500 ports, minimal east-west micro-segmentation requirements, no dedicated Catalyst Center/ISE operations team, or heterogeneous multivendor access switches, classic L3 routed access (with optional IBNS 2.0 + dACLs) delivers lower TCO, simpler troubleshooting, and fewer critical control-plane dependencies.', difficulty: 'Principal' },
      { q: 'How does SD-Access eliminate the "IP waste" typical of per-closet VLAN designs?', a: 'B1-B2: It shares one large subnet across many access switches instead of slicing separate small subnets per floor. Senior Detail: Because every Edge node runs the same Anycast Gateway IP/MAC for a VN pool, a single `/22` (1,022 hosts) can span an entire building with zero trunk stretching. Role-based isolation inside that subnet moves from IP/VLAN slicing to SGTs, drastically cutting subnet exhaustion and firewall ACL sprawl.', difficulty: 'Senior' },
      { q: 'Why do stakeholders underestimate the operational shift when moving from STP to SD-Access?', a: 'B1-B2: Because the network behaves like an automated software system instead of standalone CLI boxes. Senior Detail: Troubleshooting shifts from reading one switch CLI to correlating five planes: underlay IGP/MTU, Catalyst Center provisioning templates, ISE AAA/SGT authorization, LISP Pub/Sub host registration, and VXLAN-GPO encapsulation. Without runbooks, Assurance onboarding, and strict brownfield boundaries, MTTR spikes during early incidents.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Lab: Architectural Tradeoff Scoring — 3-Tier STP vs Routed Access vs SD-Access',
      objectives: ['Map failure domains for a 20-closet campus across all three architectures', 'Quantify IP subnet savings and operational prerequisites for SD-Access'],
      steps: [
        'Diagram a 2-building campus (10 closets each, 4 VLANs: Corp, Voice, IoT, Guest) using classic 3-tier STP and highlight every blocked link and stretched trunk.',
        'Redesign the same campus using SD-Access: calculate subnet count reduction moving from per-closet `/24` pools to building-wide `/22` Anycast pools.',
        'List 5 mandatory operational prerequisites (licensing, Catalyst Center/ISE HA, MTU 9100 hardware, NOC runbooks, rollback window) before approving Wave 1.'
      ]
    },
    references: [
      { label: 'Cisco SD-Access Solution Design Guide (CVD)', url: REFS.sdaCvd },
      { label: 'RFC 6830 — Locator/ID Separation Protocol (LISP)', url: REFS.rfc6830 },
      { label: 'RFC 7348 — Virtual eXtensible Local Area Network (VXLAN)', url: REFS.rfc7348 }
    ]
  });

  // =========================================================================
  // 2. Fabric Node Roles (Edge, CP, Internal/External/Anywhere Border, Intermediate)
  // =========================================================================
  addTopic(cisco, CAT, SUB_ARCH, {
    id: 'sda5c4-arch-node-roles',
    title: 'Fabric Node Roles: Edge, Control Plane, Borders & Intermediate Nodes',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Distinguish every Cisco SD-Access fabric node persona—Edge, Control Plane, Internal/External/Anywhere Border, and Intermediate—and correctly decide when to separate or collocate roles based on scale and traffic profiles.',
    tags: ['SD-Access Roles', 'Edge Node', 'Control Plane', 'Border Node', 'Intermediate Node', 'PxTR'],
    overview: 'Every switch inside an SD-Access Fabric Site performs one or more well-defined **control-plane or data-plane personas**. Understanding which node runs LISP Map-Server/Map-Resolver, which encapsulates VXLAN-GPO, and which routes unknown external prefixes prevents asymmetric traffic flows, suboptimal tromboning, and oversubscribed CPU/TCAM tables.',
    keyConcepts: [
      { term: 'Fabric Edge Node (xTR)', detail: 'Connects wired endpoints and Fabric APs. Acts as LISP ITR/ETR and VXLAN VTEP, hosts the Anycast Gateway SVIs, performs 802.1X/MAB authentication against ISE, assigns SGTs, and enforces ingress/egress SGACLs.' },
      { term: 'Control Plane Node (CP / MS-MR)', detail: 'Maintains the **Host Tracking Database (HTDB)** mapping every Endpoint ID (EID: IPv4, IPv6, MAC) to the owning Edge Node RLOC (`Loopback0`). Does **NOT** forward user data-plane traffic unless collocated with a Border or Intermediate node.' },
      { term: 'Border Nodes (Internal / External / Anywhere)', detail: '**Internal Border** learns known enterprise prefixes (DC, branches) and registers them in CP—never advertises `0.0.0.0/0` default to unknown destinations. **External Border** holds the default route (`0.0.0.0/0` -> Internet/WAN/unknown outside) and acts as Proxy-xTR (PxTR). **Anywhere Border** combines both roles when enterprise routes and Internet exit share the same upstream pair.' },
      { term: 'Intermediate Node (Underlay Only)', detail: 'Pure L3 transit router (typically distribution/core C9500/C9600/C9300 aggregation) running IS-IS and jumbo MTU 9100. It has **zero** LISP/VXLAN/VN/SGT awareness; it simply routes outer IP packets between Loopback0 RLOCs at line rate.' }
    ],
    architectureDetails: [
      { term: 'Internal vs External Border Traffic Flow', title: 'Internal vs External Border Traffic Flow', detail: 'In a split-border campus, an Edge node queries CP for a known Data Center prefix `198.51.100.0/24` and receives the **Internal Border** RLOC. For an unknown public destination like `203.0.113.50`, CP responds with negative/default Proxy-ETR guidance directing traffic to the **External Border**—preventing Internet traffic from tromboning through internal DC firewalls.' },
      { term: 'Collocation Best Practice by Site Size', title: 'Collocation Best Practice by Site Size', detail: 'Small/medium sites commonly collocate **CP + Border** on a pair of Catalyst 9500/9600 switches to save rack space and cost. Very large campuses (>10,000–25,000 endpoints or heavy Border BGP churn) should **separate** dedicated CP nodes from high-throughput Border nodes so BGP/data-plane spikes cannot starve LISP MS/MR registration.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Configuring an **Internal Border** to import `0.0.0.0/0` accidentally turns it into a de facto External Border, diverting Internet egress toward the DC or causing blackholes if it drops non-corporate routes. Always validate `import external routes` toggles and BGP prefix-lists before provisioning borders in Catalyst Center.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Before converting a node role or removing a collocated role in Catalyst Center, verify a redundant healthy peer owns the role (e.g., secondary CP/Border active). Capture `show lisp site`, `show lisp session`, and `show bgp vrf all summary` so role rollback can be executed cleanly via Provision -> Fabric Infrastructure without isolating live Edge switches.' }
    ],
    cliConfigs: [
      {
        title: 'Control Plane & Anywhere Border Role Inspection (Simulated evidence)',
        label: 'Control Plane & Anywhere Border Role Inspection (Simulated evidence)',
        platform: 'Cisco IOS-XE 17.15 (Catalyst 9500 CP+Border) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Verify Control Plane (MS/MR) instance & registered Edge sites
show lisp service ipv4 server summary
show lisp site | include Site|Instance|Count
show lisp session established

! Verify Border external VRF-Lite / BGP handoff (Corp_VN -> external WAN/FW)
show bgp vrf Corp_VN ipv4 unicast summary
show lisp instance-id 4099 ipv4 map-cache 0.0.0.0/0`
      },
      {
        title: 'Intermediate Node Pure Underlay Verification (Simulated evidence)',
        label: 'Intermediate Node Pure Underlay Verification (Simulated evidence)',
        platform: 'Cisco IOS-XE 17.15 (Catalyst 9600 Intermediate Core) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Confirm zero LISP / NVE overlay config exists on pure Intermediate node
show running-config | section router lisp|interface nve
! Expected: empty output!

! Confirm pure underlay IP routing + MTU 9100
show isis neighbors
show ip route isis summary
show interfaces TenGigabitEthernet1/0/1 | include MTU`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): On the CP+Border pair, `show lisp service ipv4 server summary` reports active Edge RLOC sessions and registered EID counts, and `show bgp vrf Corp_VN ipv4 unicast summary` shows Established handoff neighbors. On the Intermediate node, `show running-config | section router lisp|interface nve` is empty while IS-IS routes all Loopback0 `/32` prefixes with MTU 9100.',
    comparisonTable: {
      title: 'SD-Access Fabric Node Personas at a Glance',
      headers: ['Role', 'LISP Function', 'VXLAN Encap/Decap', 'Endpoint Facing', 'Recommended Hardware'],
      rows: [
        ['Edge Node', 'xTR (ITR + ETR)', 'Yes (VTEP)', 'Yes (Wired + Fabric AP)', 'C9200*, C9300, C9400'],
        ['Control Plane Node', 'MS/MR (HTDB)', 'No (Control only)', 'No', 'C9500, C9600 (C9300 small)'],
        ['Internal Border', 'PxTR (Known Prefixes)', 'Yes (VTEP)', 'No (VRF-Lite/SD-Access Transit)', 'C9500, C9600'],
        ['External Border', 'PxTR (`0.0.0.0/0` Default)', 'Yes (VTEP)', 'No (Internet/WAN Exit)', 'C9500, C9600'],
        ['Anywhere Border', 'PxTR (Known + Default)', 'Yes (VTEP)', 'No (Combined Exit)', 'C9500, C9600'],
        ['Intermediate Node', 'None', 'None', 'No (Underlay L3 Only)', 'C9300/C9500/C9600']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Campus clients reach internal servers (`198.51.100.0/24`) normally, but Internet-bound traffic (`203.0.113.50`) fails or hits the wrong firewall',
        causes: ['No External/Anywhere Border configured to originate default-ETR/Proxy-ETR path into the fabric.', 'Border BGP peer advertises `0.0.0.0/0` into the wrong VRF or lacks `default-originate` / route-map approval.'],
        resolution: ['Inspect `show lisp instance-id <id> ipv4 map-cache 0.0.0.0/0` on an Edge switch to verify the active PxTR RLOC.', 'Verify External Border role assignment and `show bgp vrf <VN> ipv4 unicast 0.0.0.0/0` reachability to the next-hop firewall/WAN router.']
      },
      {
        symptom: 'Intermediate core switch drops VXLAN traffic or rejects Catalyst Center provisioning with role mismatch error',
        causes: ['Intermediate node was erroneously added to the fabric with Edge or Border attributes, or lacks L3 MTU 9100 on core uplinks.', 'Unsupported ASIC/license level assigned when attempting to collocate Border functionality on an access-tier switch.'],
        resolution: ['Remove unintended overlay roles from the Intermediate node and leave it purely in the IS-IS underlay inventory.', 'Confirm `mtu 9100` on every routed interface and verify `ping <edge-rloc> source loopback0 size 1600 df-bit` passes symmetrically.']
      }
    ],
    interviewQA: [
      { q: 'Why does an SD-Access Intermediate node NOT need LISP, VXLAN, or SGT support in hardware?', a: 'B1-B2: Because it only forwards outer IP packets between switch loopbacks. Senior Detail: Once the Edge or Border wraps the user frame in VXLAN-GPO (UDP 4789), the Intermediate core sees standard unicast (or underlay multicast) IPv4 packets sourced/destined to `Loopback0` RLOCs. It requires high-PPS L3 routing, ECMP, QoS trust/PHB, and jumbo MTU 9100—keeping core switches simple and scalable.', difficulty: 'Senior' },
      { q: 'Compare Internal Border, External Border, and Anywhere Border in a multi-exit enterprise campus.', a: 'B1-B2: Internal handles known corporate routes, External handles the default route to Internet/unknown sites, and Anywhere handles both. Senior Detail: Separating Internal and External Borders prevents Internet traffic from tromboning across DC core firewalls while guaranteeing known RFC 1918 enterprise prefixes route over MPLS/SD-WAN. Anywhere Border consolidates both functions when one upstream firewall/router pair terminates every external exit.', difficulty: 'Senior' },
      { q: 'Does user data traffic pass through a dedicated SD-Access Control Plane node?', a: 'B1-B2: No—data traffic flows directly between Edge and Border switches over the underlay. Senior Detail: The CP node is strictly a control-plane directory (LISP MS/MR holding the HTDB). Edge switches query it (or subscribe via LISP Pub/Sub) to learn destination RLOCs, then encapsulate VXLAN-GPO straight to the egress Edge or Border. Data passes through a CP node physically only if it is collocated with a Border or sits on the underlay IP forwarding path.', difficulty: 'Senior' },
      { q: 'When should you physically decouple Control Plane nodes from Border nodes?', a: 'B1-B2: On large campuses with tens of thousands of endpoints or heavy external routing churn. Senior Detail: Dedicated CP nodes isolate HTDB memory, LISP TCP/TLS session scale, and registration CPU from BGP table flaps, NAT/firewall handoff bursts, and high-rate east-west Border throughput. Separating them also allows independent IOS-XE upgrade waves and cleaner blast-radius isolation.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Lab: Role Placement Blueprint for a Split-Border Campus',
      objectives: ['Assign Edge, CP, Internal Border, External Border, and Intermediate roles across a 4-layer campus BOM', 'Trace exact packets for intra-VN, DC-bound, and Internet-bound flows'],
      steps: [
        'Given 12 access closets, 2 aggregation switches, 2 core switches, 1 DC firewall pair, and 1 Internet perimeter firewall pair, assign each SD-Access persona and justify any collocation.',
        'Trace Packet Flow A (`Corp -> Corp` on different Edges), Flow B (`Corp -> DC 198.51.100.10`), and Flow C (`Corp -> Internet 203.0.113.50`), noting which RLOC answers each LISP lookup.',
        'Identify single points of failure and verify what happens if one Internal Border loses its BGP peer.'
      ]
    },
    references: [
      { label: 'Cisco SD-Access Solution Design Guide — Fabric Roles', url: REFS.sdaCvd },
      { label: 'RFC 9301 — LISP Control Plane Specification', url: REFS.rfc9301 },
      { label: 'RFC 9300 — LISP Data Plane Specification', url: REFS.rfc9300 }
    ]
  });

  // =========================================================================
  // 3. Control Plane Node Scale, Redundancy (>=2 CP Nodes) & Failure Domains
  // =========================================================================
  addTopic(cisco, CAT, SUB_ARCH, {
    id: 'sda5c4-arch-cp-scale-redundancy',
    title: 'Control Plane Node Scale, Redundancy (>=2 CP Nodes) & Failure Domains',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Engineer highly available SD-Access Control Plane designs using two or more active-active CP nodes across diverse failure domains, honoring HTDB EID limits, LISP Pub/Sub session scale, and split-brain avoidance.',
    tags: ['Control Plane', 'HTDB', 'High Availability', 'LISP Pub/Sub', 'Failure Domains', 'Scale'],
    overview: 'The **Control Plane (CP) node** is the authoritative brain of an SD-Access Fabric Site—if every CP node becomes unreachable, new endpoints fail to register, roaming freezes, and cache misses blackhole. Production designs **always deploy a minimum of two dedicated or collocated CP nodes** operating **active-active** (every Edge and Border registers simultaneously to all CP nodes, NOT active/standby).',
    keyConcepts: [
      { term: 'Active-Active Simultaneous Registration', detail: 'Every Edge and Border node builds concurrent LISP control sessions to **both** CP-1 and CP-2 (or up to 6 CP nodes per site in ultra-large designs). Because every CP node holds an identical copy of the HTDB, losing one CP node causes zero registration loss and sub-second lookup failover.' },
      { term: 'Scale Dimensions (Not Just Endpoint Count!)', detail: 'CP sizing depends on **four** independent dimensions: (1) total IPv4/IPv6/MAC EIDs in HTDB (dual-stack multiplies entries 2–3×!), (2) number of fabric nodes/xTRs maintaining TCP/Pub-Sub sessions, (3) number of VNs/instances, and (4) churn rate (roaming, DHCP renewals, VDI reboots).' },
      { term: 'Failure Domain Diversity', detail: 'Deploying CP-1 and CP-2 in the **same rack, same UPS, or single SVL chassis** creates a correlated outage! Always place CP nodes on separate physical hardware in distinct power/cooling zones (ideally separate MDFs/buildings connected by redundant fiber paths).' }
    ],
    architectureDetails: [
      { term: 'Why Two Separate Switches Beat One SVL Pair for CP', title: 'Why Two Separate Switches Beat One SVL Pair for CP', detail: 'A StackWise Virtual (SVL) pair shares **one control plane** (`IOSd`/LISP process). Software bugs, ISSU hiccups, or config pushes can impact both chassis together. For maximum availability, deploy **two standalone CP nodes** (`CP-01` and `CP-02`) with independent IOS-XE instances and upgrade them in separate waves.' },
      { term: 'LISP Pub/Sub Synchronization & State Recovery', title: 'LISP Pub/Sub Synchronization & State Recovery', detail: 'Under LISP Pub/Sub (Catalyst Center 2.3.x + IOS-XE 17.9+), reliable TCP-based Map-Register/Subscribe sessions push updates quickly. When a failed CP node reboots, Edge/Border nodes automatically re-register their local EIDs upon session recovery, rebuilding the HTDB cleanly without manual intervention.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Check the **Cisco SD-Access Compatibility Matrix** for exact validated EID and Fabric Node ceilings per platform (e.g., C9500-48Y4C vs C9500X vs C9600 SUP-1/SUP-2). Exceeding CPU/memory ceilings on an undersized CP node during morning login storms causes delayed Map-Replies and widespread connectivity flaps.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'When upgrading CP IOS-XE or adding/replacing a CP node: (1) confirm ALL Edge/Border nodes report `Established` sessions to both CP nodes, (2) drain/upgrade **one** CP node while monitoring `show lisp site` stability on the survivor, (3) confirm full EID count parity on the upgraded CP before touching the second CP.' }
    ],
    cliConfigs: [
      {
        title: 'Dual CP Node Parity & Registration Audit (Simulated evidence)',
        label: 'Dual CP Node Parity & Registration Audit (Simulated evidence)',
        platform: 'Cisco IOS-XE 17.15 (Catalyst 9500/9600 CP) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Run identically on CP-01 (10.100.0.1) and CP-02 (10.100.0.2) and compare totals!
show lisp service ipv4 server summary | include Total|Registered|EIDs
show lisp service ipv6 server summary | include Total|Registered|EIDs
show lisp session established | count Established
show processes cpu sorted | exclude 0.00% | head 10
show memory statistics | include Processor`
      },
      {
        title: 'Edge Node Dual-CP Session & Pub/Sub Health Check (Simulated evidence)',
        label: 'Edge Node Dual-CP Session & Pub/Sub Health Check (Simulated evidence)',
        platform: 'Cisco IOS-XE 17.15 (Catalyst 9300 Edge) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Confirm Edge has active Established LISP sessions to BOTH CP nodes
show lisp session | include 10.100.0.1|10.100.0.2|State
! Inspect Map-Server registration status and publication flags
show lisp instance-id 4099 ipv4 map-server
show lisp instance-id 4099 ipv4 publication-prefix`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): Both `CP-01` and `CP-02` report matching `Total Registered EIDs` (within transient roaming delta <1%), identical `Established` session counts covering every Edge and Border node, and low control-plane CPU (<20%). Each Edge shows two active LISP sessions (`10.100.0.1` and `10.100.0.2`).',
    troubleshooting: [
      {
        symptom: 'CP-01 and CP-02 report significantly different registered EID counts (e.g., 12,400 vs 8,100)',
        causes: ['Asymmetric underlay reachability or firewall/ACL blocking TCP/UDP 4342 between a subset of Edge closets and CP-02.', 'Missing CP-02 Loopback0 in Edge provisioning template (partial Catalyst Center task failure).'],
        resolution: ['On an Edge missing from CP-02, run `show lisp session` and test `ping 10.100.0.2 source loopback0` and traceroute.', 'Reconcile Edge Fabric role/map-server config via Catalyst Center Provision -> Reprovision Fabric Node after clearing the underlay block.']
      },
      {
        symptom: 'Morning 08:30 login storm causes CP node CPU spikes (>85%) and slow initial pings for 2–5 minutes',
        causes: ['Legacy non-Pub/Sub pull-mode flood, excessive silent-host polling, or undersized CP platform (e.g., C9300 running CP for >500 switches/dual-stack).', 'BGP churn from a collocated Border competing for IOSd CPU cycles.'],
        resolution: ['Verify LISP Pub/Sub mode is enabled across the site and review `show lisp service ipv4 map-cache` churn counters.', 'Separate CP onto dedicated C9500/C9600 hardware (or add a 3rd/4th CP node per CVD scale limits) and rate-limit unnecessary BGP external flaps.']
      }
    ],
    interviewQA: [
      { q: 'Why does Cisco recommend two standalone switches instead of one StackWise Virtual (SVL) chassis for SD-Access Control Plane redundancy?', a: 'B1-B2: Two standalone switches stay independent if one has a software crash or needs an upgrade. Senior Detail: SVL combines two physical boxes into a single logical control plane (`IOSd`/LISP process). A critical IOS-XE bug, corrupted config push, or control-plane CPU spike kills both SVL members at once, wiping out the entire site HTDB. Standalone CP-01 and CP-02 provide true control-plane fault isolation and zero-downtime staggered upgrades.', difficulty: 'Principal' },
      { q: 'How do Edge switches behave if one of two SD-Access Control Plane nodes suddenly powers off?', a: 'B1-B2: Traffic keeps flowing because Edge switches register with both CP nodes at the same time. Senior Detail: SD-Access CP redundancy is active-active, not active/standby. Every Edge and Border maintains concurrent TCP/Pub-Sub sessions and registers all local EIDs to both CP-01 and CP-02. When CP-01 fails, CP-02 already possesses the complete HTDB and immediately serves new lookups and mobility updates while existing map-cache forwarding continues uninterrupted.', difficulty: 'Senior' },
      { q: 'Why does enabling IPv6 dual-stack dramatically affect Control Plane HTDB sizing?', a: 'B1-B2: Every device registers multiple addresses instead of just one IPv4 address. Senior Detail: A single dual-stack workstation typically generates an IPv4 EID, one or more IPv6 global/ULA EIDs, a link-local address (if tracked), and a Layer-2 MAC EID—multiplying HTDB entries by 2–4× compared to IPv4-only campuses. Always size CP memory and EID limits against worst-case dual-stack entry counts, not raw headcount.', difficulty: 'Senior' },
      { q: 'What happens if a site deploys ONLY one Control Plane node and it crashes during business hours?', a: 'B1-B2: Existing cached connections may keep working briefly, but new users and roaming devices stop working. Senior Detail: Existing forwarding relies on cached RLOCs in the Edge map-cache until timers expire or destinations change. However, new DHCP/802.1X endpoints cannot register, roaming clients cannot update their RLOC, and any cache miss fails lookup—turning a single switch outage into a campus-wide partial blackout. Single CP is strictly unacceptable outside small lab or FIAB branches.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Control Plane Parity & Dual-CP Failover Drill',
      objectives: ['Validate HTDB EID count parity across CP-01 and CP-02', 'Document exact CLI evidence required to prove zero-loss CP failover'],
      steps: [
        'Write a short validation checklist comparing `show lisp service ipv4/ipv6 server summary` and `show lisp session established` across two CP nodes.',
        'Model a 15,000-endpoint dual-stack campus (1.0 IPv4 + 2.0 IPv6 + 1.0 MAC per endpoint) and verify total EIDs against official Cisco Catalyst 9500/9600 compatibility matrix guidance.',
        'Draft a 5-step rolling IOS-XE upgrade MOP ensuring at least one healthy CP node maintains 100% session coverage throughout the window.'
      ]
    },
    references: [
      { label: 'Cisco SD-Access Compatibility & Scale Matrix', url: REFS.sdaCompat },
      { label: 'Cisco SD-Access Design Guide — Control Plane Redundancy', url: REFS.sdaCvd },
      { label: 'RFC 9301 — LISP Control Plane Protocol', url: REFS.rfc9301 }
    ]
  });

  // =========================================================================
  // 4. Fabric-in-a-Box (FIAB) Branch Architecture, Limits & Migration Path
  // =========================================================================
  addTopic(cisco, CAT, SUB_ARCH, {
    id: 'sda5c4-arch-fiab-branch',
    title: 'Fabric-in-a-Box (FIAB) Branch Architecture, Limits & Migration Path',
    level: 'Senior',
    studyTime: '2 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Architect compact remote branches using SD-Access Fabric-in-a-Box (FIAB), recognize its single-node/stack blast-radius and scale limits, and plan clean upgrades to distributed Edge+CP/Border sites as branches grow.',
    tags: ['FIAB', 'Branch Design', 'Catalyst 9300', 'Embedded WLC', 'Single Stack', 'Migration'],
    overview: '**Fabric-in-a-Box (FIAB)** collapses **Control Plane, Border, Edge, and optionally Embedded Wireless Controller (EWC on Catalyst 9800)** roles into a **single Catalyst 9300/9400/9200-supported switch or StackWise stack**. It brings consistent VN/SGT segmentation and Catalyst Center automation to small branches (typically <200–400 users) without paying for a separate core/distribution pair.',
    keyConcepts: [
      { term: 'All-in-One Control + Border + Edge', detail: 'Because every wired port and Fabric AP terminates on the same switch stack, most intra-branch switching stays local in hardware. The stack runs its own local HTDB/LISP CP instance, VRF-Lite/IP/SD-Access Transit Border handoff to the WAN router, and Edge 802.1X/SGT enforcement.' },
      { term: 'Embedded Wireless Controller (C9800-EWC)', detail: 'Small branches can run a Catalyst 9800 EWC directly on the Catalyst 9300/9400 stack (switch-hosted container/image) managing local Fabric APs (check exact Cisco compatibility matrix for AP/client limits and IOS-XE train parity—often ~100–200 APs max depending on platform).' },
      { term: 'The StackWise Single-Control-Plane Risk', detail: 'A FIAB stack shares **one active switch supervisor**. If the active switch suffers an IOS-XE crash, power fault, or reboot, StackWise SSO protects data plane briefly (or reloads the branch if non-redundant), and upgrading IOS-XE without xFSU/ISSU causes a brief full-branch outage.' }
    ],
    architectureDetails: [
      { term: 'When FIAB Makes Sense (vs Non-Fabric Branch)', title: 'When FIAB Makes Sense (vs Non-Fabric Branch)', detail: 'FIAB shines when an enterprise already runs Catalyst Center + ISE + SD-Access Transit across HQ/regionals and wants **uniform policy/VNs/SGTs** at 10–100 small branches (clinics, retail stores, satellite offices) with minimal rack units (1–2U stack + WAN router).' },
      { term: 'Hard Operational & Scale Boundaries', title: 'Hard Operational & Scale Boundaries', detail: 'FIAB **cannot** scale endlessly by daisy-chaining extra closets as L2 switches—once you need a second wiring closet (IDF), you must introduce either a second Edge switch connected via routed IS-IS links (transitioning FIAB into `CP+Border+Edge` serving remote Edges) or migrate to a dedicated CP+Border pair.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Confirm **exact hardware PID** (e.g., C9300/C9300X/C9300LM—note C9200 does NOT support every FIAB/EWC combination!) and WAN latency to centralized ISE PSNs / Catalyst Center. High RTT (>150–200 ms) or packet loss to ISE breaks 802.1X auth unless local ISE PSN or critical-auth/closed-mode fallbacks are engineered.' },
      { term: 'Deterministic Migration Path (FIAB → Multi-Switch Site)', title: 'Deterministic Migration Path (FIAB → Multi-Switch Site)', detail: 'To grow out of FIAB: (1) preserve the branch VN/IP pools and Transit config, (2) install redundant C9500 CP+Border nodes in the MDF, (3) bring up routed IS-IS MTU 9100 links to the existing stack, (4) transition the old FIAB stack to pure **Edge** role in Catalyst Center after migrating Border handoff and CP registration.' }
    ],
    cliConfigs: [
      {
        title: 'FIAB Switch Stack Role & Embedded WLC Status Check (Simulated evidence)',
        label: 'FIAB Switch Stack Role & Embedded WLC Status Check (Simulated evidence)',
        platform: 'Cisco IOS-XE 17.15 (Catalyst 9300X FIAB) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Verify StackWise-480/1T ring & SSO readiness on FIAB stack
show switch
show redundancy states | include my state|peer state|mode
! Verify combined CP + Border + Edge LISP persona locally
show lisp service ipv4 server summary | include Total|EIDs
show lisp instance-id 4099 ipv4 database | include 10.20.10.
show bgp vrf Corp_VN ipv4 unicast summary`
      },
      {
        title: 'FIAB WAN Border Handoff & ISE Survivability Verification (Simulated evidence)',
        label: 'FIAB WAN Border Handoff & ISE Survivability Verification (Simulated evidence)',
        platform: 'Cisco IOS-XE 17.15 (Catalyst 9300X FIAB) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Verify routed handoff to SD-WAN / CE router (no L2 sprawl)
show ip route vrf Corp_VN 0.0.0.0
! Verify AAA critical-auth fallback for WAN-isolated branch survival
show aaa servers | include Server|State|Dead
show running-config | section policy-map type control subscriber`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show switch` shows a 2- or 3-member ring in `Ready` state with `SSO` active; `show lisp service ipv4 server summary` confirms local EID registration; `show bgp vrf Corp_VN ipv4 unicast summary` reports an Established handoff to the local SD-WAN/CE router; `show aaa servers` shows reachable primary/secondary ISE PSNs with critical-auth configured.',
    troubleshooting: [
      {
        symptom: 'Branch wireless APs fail to join or reboot intermittently on a FIAB switch after IOS-XE upgrade',
        causes: ['Embedded WLC software version mismatch with the Catalyst 9300 base image or insufficient flash/boot memory.', 'Control/management VLAN or AP join interface changed during FIAB re-provisioning.'],
        resolution: ['Verify Catalyst Center Compatibility Matrix for exact C9300 + EWC image pairing and AP model support.', 'Inspect `show wireless summary`, `show ap summary`, and local switch flash free space (`dir flash:`).']
      },
      {
        symptom: 'Entire small branch loses network authentication whenever the single MPLS/SD-WAN uplink flaps for 30 seconds',
        causes: ['No local ISE PSN at the branch and missing 802.1X `inaccessible` (Critical Auth / Critical Voice) C3PL policy actions.', 'RADIUS deadtime/retransmit timers too aggressive for transient WAN jitter.'],
        resolution: ['Configure IBNS 2.0 `authentication event server dead` critical VLAN/SGT fallback so already-authenticated and booting users stay online during WAN loss.', 'Tune RADIUS timeout/retransmit and deploy redundant WAN circuits before tightening closed-mode 802.1X.']
      }
    ],
    interviewQA: [
      { q: 'What SD-Access roles are collapsed inside a Fabric-in-a-Box (FIAB) branch switch stack?', a: 'B1-B2: One switch stack acts as the Edge, Control Plane, and Border at the same time (and optionally hosts the wireless controller). Senior Detail: FIAB combines xTR/VTEP (Edge), MS/MR/HTDB (Control Plane), and PxTR/VRF-Lite handoff (Border) on a single Catalyst 9300/9400 stack, plus optional Catalyst 9800 Embedded WLC—delivering full VN/SGT policy parity for small sites without dedicated core chassis.', difficulty: 'Senior' },
      { q: 'What is the biggest availability tradeoff of choosing FIAB over a distributed CP+Border + Edge design?', a: 'B1-B2: Everything depends on one logical switch stack instead of separate independent switches. Senior Detail: Even with dual power supplies and StackWise SSO, all FIAB fabric roles share a single active control plane. An IOS-XE defect, control-plane memory exhaustion, or mandatory reload hits wired access, wireless control, routing handoff, and LISP simultaneously. Branches requiring zero-downtime upgrades or >2 closets should graduate to dedicated CP+Border pairs.', difficulty: 'Senior' },
      { q: 'How do you handle a branch that outgrows FIAB and adds two new wiring closets?', a: 'B1-B2: You turn the original FIAB into a normal Edge switch (or core) and connect the new closets with routed links. Senior Detail: Either extend the site temporarily with routed IS-IS links making the FIAB stack serve as `CP+Border+Edge` for remote Edge switches (within scale limits), or—preferably—introduce two standalone C9500 CP+Border nodes in the MDF, migrate WAN handoffs and LISP sessions, and re-role the original FIAB stack purely to Edge.', difficulty: 'Principal' },
      { q: 'Why is RADIUS/ISE survivability especially critical for FIAB branches?', a: 'B1-B2: Because small branches usually do not have their own local ISE server and must authenticate across the WAN. Senior Detail: If the WAN drops or exhibits high RTT (>150 ms) with packet loss, 802.1X/MAB requests time out. Without IBNS 2.0 Critical Auth (preserving existing sessions and assigning fallback VNs/SGTs to newly connected devices), a brief WAN blip becomes a total LAN outage for branch staff.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: FIAB Branch Sizing & Growth-Trigger Blueprint',
      objectives: ['Validate when a branch qualifies for FIAB vs classic non-fabric vs distributed SD-Access', 'Draft an expansion trigger matrix for migrating FIAB to dedicated CP+Border'],
      steps: [
        'Classify 3 sample branches: (a) 25-user sales office with 3 APs, (b) 180-user clinic with 20 APs and strict IoT medical SGTs, (c) 650-user plant with 5 IDFs.',
        'Define 4 quantitative graduation triggers (AP count, IDF count, WAN SLA, downtime tolerance) that force moving from FIAB to dedicated CP+Border.',
        'Document the rollback-safe steps to migrate the WAN VRF-Lite handoff from FIAB to a new C9500 Border pair.'
      ]
    },
    references: [
      { label: 'Cisco SD-Access Design Guide — Fabric-in-a-Box', url: REFS.sdaCvd },
      { label: 'Cisco SD-Access Hardware & Software Compatibility Matrix', url: REFS.sdaCompat },
      { label: 'Cisco Catalyst Center 2.3.7 User Guide', url: REFS.catcUg }
    ]
  });

  // =========================================================================
  // 5. Catalyst 9200/9300/9400/9500/9600 Hardware Role Matrix & Licensing
  // =========================================================================
  addTopic(cisco, CAT, SUB_ARCH, {
    id: 'sda5c4-arch-catalyst-hw-matrix',
    title: 'Catalyst 9200/9300/9400/9500/9600 Role Matrix & Licensing Considerations',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Select the right Cisco Catalyst 9000 platform family, ASIC tier, and Smart Licensing tier (Essentials vs Advantage / DNA) for every SD-Access role—avoiding costly hardware dead-ends like deploying C9200 where full multi-VN fabric or Border roles are required.',
    tags: ['Catalyst 9200', 'Catalyst 9300', 'Catalyst 9400', 'Catalyst 9500', 'Catalyst 9600', 'Licensing'],
    overview: 'Not every Catalyst 9000 switch supports every SD-Access persona equally! ASIC capabilities (UADP 2.0/3.0, Silicon One Q200), TCAM sizes, VRF/VN scale, inline SGT/SGACL limits, MACsec support, and **Network/DNA Advantage licensing** dictate whether a chassis can act as a full Edge, Control Plane, Border, FIAB, or Extended Node—and **exact ceilings shift by IOS-XE release and PID**.',
    keyConcepts: [
      { term: 'DNA/Network Advantage vs Essentials Trap', detail: 'Full SD-Access Fabric Edge, Control Plane, Border, VRF/VN, and TrustSec inline SGT **require Network Advantage + Cisco DNA/Catalyst Advantage** licensing! Network Essentials (and C9200L/C9200) carry strict limitations (for example, C9200 typically supports **limited** Fabric Edge VN counts—verify current Compatibility Matrix before purchasing).' },
      { term: 'Catalyst 9200 vs 9300 vs 9400 (Access/Edge Tier)', detail: '**C9200/9200L**: Entry-level access; historically capped at **1 User VN** (+ default/infra) or reduced scale and **no** CP/Border/FIAB roles. **C9300/9300X**: Workhorse Fabric Edge (high VN/SGT/MACsec/mGig/UPOE+ scale; also supports FIAB and small-site CP/Border). **C9400**: Modular chassis Edge for high-density IDF closets with dual-supervisor SSO.' },
      { term: 'Catalyst 9500 vs 9600 (Core/CP/Border Tier)', detail: '**C9500 / C9500X (Silicon One)**: Fixed-form aggregation/core ideal for dedicated CP, Internal/External/Anywhere Border, and high-speed 25G/40G/100G/400G underlay Intermediate nodes. **C9600 (SUP-1/SUP-2)**: Flagship modular campus core/Border/CP delivering maximum TCAM, route scale, buffer depth, and dual-SUP redundancy.' }
    ],
    architectureDetails: [
      { term: 'Checking Exact Matrix Before Any BOM Sign-Off', title: 'Checking Exact Matrix Before Any BOM Sign-Off', detail: 'Cisco adjusts VN counts, SGT counts, SGACL limits, EVPN/LISP Pub-Sub support, and IOS-XE minimum versions across sub-models (`C9300-L`, `C9300`, `C9300X`, `C9500H`, `C9500X`). **Never** design a BOM from memory—always pull the live **SD-Access Hardware & Software Compatibility Matrix** for your target IOS-XE train (e.g., 17.12/17.15).' },
      { term: 'ASIC & Scale Asymmetry (UADP vs Silicon One)', title: 'ASIC & Scale Asymmetry (UADP vs Silicon One)', detail: 'Fixed C9200 (`UADP 2.0 Mini`) has smaller route/VRF/ACL TCAM than C9300 (`UADP 2.0/3.0` or `UADP 2.0` on C9300X `UADP 2.0SEC`!). Deploying high-VN or large SGACL matrices across mixed C9200/C9300 closets exposes the weakest-link switch first—causing TCAM exhaustion and punted software forwarding.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Do **not** skip Cisco **Smart Licensing Using Policy (SLUP)** validation or assume a subscription lapse disables forwarding immediately—confirm current Cisco DNA/Catalyst term renewal requirements, as losing Advantage eligibility violates compliance and blocks Catalyst Center automation features.' },
      { term: 'Deterministic Rollback / Replacement Planning', title: 'Deterministic Rollback / Replacement Planning', detail: 'When auditing brownfield Catalyst fleets for SD-Access readiness, flag every C9200L/Essentials PID early and decide between: (a) hardware refresh to C9300, (b) license uplift only (`DNA/Network Advantage` addon), or (c) relegating unsupported legacy switches to **Extended Node** / L2-handoff behind a compliant C9300 Edge.' }
    ],
    cliConfigs: [
      {
        title: 'Catalyst 9000 License Tier, Hardware PID & SDM Template Audit (Simulated evidence)',
        label: 'Catalyst 9000 License Tier, Hardware PID & SDM Template Audit (Simulated evidence)',
        platform: 'Cisco IOS-XE 17.15 (Catalyst 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Verify hardware PID, software train, and active license boot level
show inventory | include NAME:|PID:
show version | include IOS XE|uptime|Model Number
show license summary | include Status|network-advantage|dna-advantage
! Verify active SDM/TCAM template supports SD-Access (VXLAN/LISP/SGT)
show sdm prefer
show platform hardware fed switch active fwd-asic resource tcam utilization`
      },
      {
        title: 'Verify Catalyst 9500/9600 Core Role Capacity & Transceivers (Simulated evidence)',
        label: 'Verify Catalyst 9500/9600 Core Role Capacity & Transceivers (Simulated evidence)',
        platform: 'Cisco IOS-XE 17.15 (Catalyst 9500X/9600) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Confirm routing/VRF scale headroom and MTU capabilities
show ip route summary
show vrf summary
show interfaces transceiver properties | include TenGig|TwentyFive|HundredGig`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show license summary` confirms `network-advantage` and `dna-advantage` active (not `essentials`); `show sdm prefer` confirms an SD-Access/VLAN/Core-compatible template; `show platform hardware fed switch active fwd-asic resource tcam utilization` shows ample free IPv4/IPv6/SGACL entries (<70% utilized).',
    comparisonTable: {
      title: 'Catalyst 9000 SD-Access Role Matrix (Verify Current Official Compatibility Matrix!)',
      headers: ['Platform Family', 'Fabric Edge', 'Control Plane / Border', 'FIAB', 'Key Design Note / Caveat'],
      rows: [
        ['C9200 / C9200L', 'Limited (check VN cap)', 'No (Unsupported)', 'No*', 'Low TCAM/VN limits; best for small single-VN closets (verify PID matrix)'],
        ['C9300 / C9300L / C9300X', 'Yes (Full)', 'Small/Medium only*', 'Yes (9300/9300X)', 'Standard enterprise Edge; 9300X adds 100G/IPsec/scale; Advantage req.'],
        ['C9400 (SUP-1/SUP-2)', 'Yes (Full)', 'No / Limited*', 'No*', 'High-density modular IDF Edge with dual-SUP SSO'],
        ['C9500 / C9500X', 'Not typical', 'Yes (Primary Choice)', 'No', 'Dedicated CP, Internal/External Border, or Core Intermediate'],
        ['C9600 (SUP-1/SUP-2)', 'Not typical', 'Yes (Highest Scale)', 'No', 'Flagship modular core/Border/CP; verify Silicon One Q200 features']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Catalyst Center blocks provisioning a newly deployed switch as Fabric Edge with "Incompatible License / Capability" error',
        causes: ['Switch booted in `network-essentials` mode instead of `network-advantage`.', 'Hardware PID (e.g., C9200L) exceeds allowed VN count or lacks required IOS-XE golden image version.'],
        resolution: ['Verify `show license summary` and `show version | include License`; convert boot level via `license boot level network-advantage addon dna-advantage` and reload in a change window.', 'Cross-check exact PID and IOS-XE release against Cisco SD-Access Compatibility Matrix before re-attempting provisioning.']
      },
      {
        symptom: 'Switch forwards normally for most users, but new SGACL entries fail to program in hardware with TCAM exhaustion logs',
        causes: ['Wrong SDM template active (default template not optimized for SD-Access security/LISP scale).', 'Mixed lower-TCAM model (e.g., C9200) forced to hold an oversized enterprise SGACL matrix.'],
        resolution: ['Audit `show platform hardware fed switch active fwd-asic resource tcam utilization` and `show sdm prefer`.', 'Prune unused SGACL cells/contracts in ISE, apply the recommended SDM template, or upgrade constrained closets to C9300/C9300X hardware.']
      }
    ],
    interviewQA: [
      { q: 'Why is deploying Catalyst 9200L switches into an SD-Access Edge closet a potential architectural trap?', a: 'B1-B2: C9200L has tighter hardware limits and cannot handle as many Virtual Networks or advanced fabric roles as C9300. Senior Detail: Entry-level C9200/C9200L models use reduced ASIC TCAM and historically carry strict user-VN caps (often 1–4 user VNs depending on model/release), lack CP/Border/FIAB capability, and cannot run the same TrustSec/MACsec/EWC features as C9300/9300X. Always verify exact PID ceilings in Cisco’s live Compatibility Matrix before approving a BOM.', difficulty: 'Senior' },
      { q: 'Which license tier is mandatory on Catalyst 9000 switches for full SD-Access Fabric Edge, Border, and Control Plane features?', a: 'B1-B2: Network Advantage (paired with DNA/Catalyst Advantage subscription), not Essentials. Senior Detail: While Network Essentials handles basic L2/routed access, VRF/VN macro-segmentation, LISP/VXLAN fabric automation, Border BGP/VRF-Lite orchestration, and TrustSec inline SGACL enforcement require Advantage licensing—and note that changing boot levels (`license boot level network-advantage`) requires a switch reload.', difficulty: 'Senior' },
      { q: 'Why do large campuses choose Catalyst 9500X or 9600 SUP-2 over standard Catalyst 9300 for Border and Control Plane roles?', a: 'B1-B2: They offer much bigger memory, routing tables, higher-speed ports, and better hardware redundancy. Senior Detail: C9500X/C9600 Silicon One Q200 platforms provide deep buffers, 25G/100G/400G uplinks, massive RIB/FIB/HTDB capacity, and optional dual-supervisor modularity (C9600) needed to absorb east-west border aggregation, external BGP peering, and tens of thousands of dual-stack EID registrations without CPU starvation.', difficulty: 'Principal' },
      { q: 'What is the role of the SDM template on Catalyst 9000 switches in SD-Access?', a: 'B1-B2: It decides how switch hardware memory (TCAM) is split between routes, MACs, ACLs, and security tags. Senior Detail: Different ASIC allocations govern LISP/VXLAN tunnels, IPv4/IPv6 routes, and TrustSec SGACL entries. Running an inappropriate SDM template can exhaust one table (e.g., security ACLs) even while total switch CPU and RAM look idle.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Catalyst 9000 Fleet Readiness & Licensing Audit',
      objectives: ['Classify a mixed brownfield fleet (C9200L, C9300, C9400, C9500) by SD-Access role eligibility', 'Estimate reload windows required for Essentials-to-Advantage license upgrades'],
      steps: [
        'Build a spreadsheet matrix for 4 fictitious PIDs (`C9200L-48P-4G`, `C9300-48U-A`, `C9407R-SUP1`, `C9500-48Y4C-A`) showing supported roles, license status, and replacement/uplift cost drivers.',
        'Record the exact IOS-XE verification commands (`show inventory`, `show license summary`, `show sdm prefer`, TCAM utilization) to run read-only across the fleet.',
        'Flag any single point of failure where an access model lacks dual power, stack bandwidth, or Advantage licensing.'
      ]
    },
    references: [
      { label: 'Cisco SD-Access Compatibility Matrix', url: REFS.sdaCompat },
      { label: 'Cisco SD-Access Solution Design Guide (CVD)', url: REFS.sdaCvd },
      { label: 'Cisco Catalyst Center 2.3.7 User Guide', url: REFS.catcUg }
    ]
  });

  // =========================================================================
  // 6. Virtual Networks (VNs), IP Pool & Anycast Gateway Design Principles
  // =========================================================================
  addTopic(cisco, CAT, SUB_ARCH, {
    id: 'sda5c4-arch-vn-anycast-gw',
    title: 'Virtual Networks (VNs), IP Pool & Anycast Gateway Design Principles',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Design scalable SD-Access Virtual Networks (VNs), non-overlapping IP pools, and Distributed Anycast Gateways that minimize subnet sprawl, protect DHCP/ARP scaling, and avoid Catalyst Center re-IPing traps.',
    tags: ['Virtual Network', 'VRF', 'Anycast Gateway', 'IP Pool', 'VNID', 'INFRA_VN'],
    overview: 'In Cisco SD-Access, a **Virtual Network (VN)** is an isolated Layer-3 routing instance (mapped 1:1 to a **VRF** and a 24-bit **VXLAN VNID** + LISP Instance-ID). Inside each VN, Catalyst Center creates **IP Pools** rendered as **Anycast Gateway SVIs**—identical IP and virtual MAC programmed on every Edge switch in the Fabric Site—letting endpoints roam seamlessly with zero subnet change.',
    keyConcepts: [
      { term: 'VN Sizing Discipline (Keep VNs Minimal!)', detail: 'Every VN multiplies routing tables, BGP peers at the Border, firewall sub-interfaces/VRFs, and TCAM overhead. Best practice: deploy **only a handful of macro VNs** (e.g., `Campus_VN`, `IoT_VN`, `Guest_VN`, `OT_VN`, plus reserved `INFRA_VN`) and handle role-based separation inside each VN using **SGTs**.' },
      { term: 'Special `INFRA_VN` (Global / Underlay-Adjacent)', detail: '`INFRA_VN` hosts Fabric **AP management interfaces** and Extended Node management—it maps to the global routing table / underlay (in modern designs) so APs reach Catalyst Center and WLCs reliably without recursive overlay dependencies.' },
      { term: 'Anycast Gateway Mechanics', detail: 'Every Fabric Edge node shares the exact same gateway IP (e.g., `10.20.10.1/22`) and **virtual MAC** (e.g., `0000.0c9f.fxxx` or Fabric-configured MAC). When a host sends an ARP request for `10.20.10.1`, the **local** Edge replies immediately and routes packets directly—eliminating FHRP (HSRP/VRRP) election chatter and tromboning.' }
    ],
    architectureDetails: [
      { term: 'IP Pool Sizing & Subnet Mask Strategy', title: 'IP Pool Sizing & Subnet Mask Strategy', detail: 'Avoid creating dozens of tiny `/26` or `/24` pools per closet. Instead, reserve contiguous **non-overlapping** `/21` or `/22` pools at the Global level, carve `/22` or `/23` child pools per Fabric Site/Building, and keep Layer-2 flooding **OFF** by default unless legacy OT/mDNS apps prove they require L2 broadcast.' },
      { term: 'Why Static Gateway + Wireless Roaming Needs Careful Naming', title: 'Why Static Gateway + Wireless Roaming Needs Careful Naming', detail: 'Wired and wireless clients sharing the **same** IP Pool name must stay within the same VN and Fabric Site; splitting Wi-Fi into separate SSIDs mapped to different IP pools breaks seamless Layer-2/Layer-3 session continuity. Also confirm DHCP Lease Times (`4–8 hrs` corporate, `1–2 hrs` guest) prevent exhaustion in dense buildings.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Do **NOT** overlap IP pool CIDRs across VNs unless you run strict NAT/firewalls at every Border—overlapping pools break Shared Services access and confuse ISE/SIEM correlation. Also reserve `.1`–`.10` or follow Catalyst Center’s default gateway assignment cleanly before issuing pools to live clients; changing a live pool prefix forces full re-addressing.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Always pilot a **new** IP pool / VLAN mapping on a test Edge port group before migrating production SSIDs or access templates. If DHCP relay or routing fails, reassign endpoints back to the legacy pool/VLAN via ISE authorization profile change + CoA—preserving the old pool intact until 100% of clients migrate.' }
    ],
    cliConfigs: [
      {
        title: 'Anycast Gateway SVI, VRF/VN & LISP Instance-ID Check (Simulated evidence)',
        label: 'Anycast Gateway SVI, VRF/VN & LISP Instance-ID Check (Simulated evidence)',
        platform: 'Cisco IOS-XE 17.15 (Catalyst 9300 Edge) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Verify VN -> VRF -> LISP Instance-ID -> Anycast SVI mapping
show vrf detail Corp_VN | include Interfaces|VPN ID
show running-config interface Vlan1021
! Expected snippet: vrf forwarding Corp_VN | ip address 10.20.10.1 255.255.252.0
!   ip dhcp relay information option | mac-address 0000.0c9f.f021 (Anycast vMAC)
show lisp instance-id 4099 ipv4 database | include EID-prefix`
      },
      {
        title: 'Verify DHCP Relay Option 82 & Reverse Path on Border (Simulated evidence)',
        label: 'Verify DHCP Relay Option 82 & Reverse Path on Border (Simulated evidence)',
        platform: 'Cisco IOS-XE 17.15 (Edge + Border) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Edge: confirm DHCP snooping / relay helper points to Shared Services DHCP (192.0.2.50)
show running-config interface Vlan1021 | include helper|dhcp
! Border: confirm Corp_VN summarizes /22 cleanly toward DC/DHCP server
show bgp vrf Corp_VN ipv4 unicast 10.20.8.0/22`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `Vlan1021` is bound to `Corp_VN` (`LISP Instance-ID 4099`), carries identical Anycast IP `10.20.10.1/22` and virtual MAC across all Edge nodes, relays DHCP requests with Option 82/giaddr toward `192.0.2.50`, and Border advertises the summarized `/22` pool cleanly upstream.',
    troubleshooting: [
      {
        symptom: 'Clients receive DHCP OFFERs inconsistently or fail renewal after roaming to a new Edge switch',
        causes: ['DHCP server (`192.0.2.50`) lacks return route to the Edge Loopback0 or VN IP pool subnet via the Border.', 'Option 82 / `ip dhcp relay` Link Selection / Server Override misconfigured between Edge SVI and Shared Services VRF.'],
        resolution: ['Verify Border advertises the VN pool prefix to the Shared Services / DHCP router and confirm return route points back to the Border.', 'Capture DHCP Discover/Offer on the Edge (`monitor capture`) confirming `giaddr` and relay sub-options (`Option 82` sub-option 5 / 11) match Cisco SD-Access expectations.']
      },
      {
        symptom: 'Two Edge switches have duplicate IP warnings or traffic loops inside a single Anycast SVI',
        causes: ['Non-fabric switch accidentally bridged two different Edge switch access ports together, connecting identical Anycast vMACs at Layer 2.', 'Manual CLI edited the virtual MAC or IP on one Edge switch, creating drift from Catalyst Center intent.'],
        resolution: ['Trace MAC flaps / STP BPDUGuard alerts to remove the unintended L2 bridge cable immediately.', 'Never edit Anycast SVI IPs/vMACs manually; run Catalyst Center Compliance Check and remediate drift back to template intent.']
      }
    ],
    interviewQA: [
      { q: 'Why do experienced SD-Access architects create only 3–6 Virtual Networks instead of 30+ VNs per campus?', a: 'B1-B2: Fewer VNs keep routing, firewalls, and switches much simpler and faster to operate. Senior Detail: Every VN maps 1:1 to a VRF, LISP Instance-ID, VXLAN VNID, Border BGP peer/VRF-Lite sub-interface, and upstream firewall zone. Creating 30 VNs explodes BGP/firewall complexity and hardware TCAM consumption. Use VNs strictly for hard L3 isolation boundaries (e.g., Corp, IoT, Guest, OT) and use SGTs for granular role-based rules inside each VN.', difficulty: 'Principal' },
      { q: 'How does the SD-Access Anycast Gateway avoid using HSRP or VRRP on every switch?', a: 'B1-B2: Every Edge switch shares the exact same gateway IP and virtual MAC locally, so no switch has to elect an active/standby router. Senior Detail: Because all Edge nodes terminate the same SVI IP/vMAC with zero L2 uplink spanning between closets, each switch responds directly to local host ARP requests for the default gateway and immediately routes or VXLAN-encapsulates the packet—eliminating FHRP hello overhead, failover timers, and east-west gateway tromboning.', difficulty: 'Senior' },
      { q: 'What is the purpose of `INFRA_VN` and why should corporate users never be placed inside it?', a: 'B1-B2: `INFRA_VN` is reserved for fabric infrastructure devices like Access Points, not regular end users. Senior Detail: Placing APs and Extended Nodes in `INFRA_VN` keeps fabric control/CAPWAP management reachable over the global routing table alongside Catalyst Center and WLCs—isolating end-user broadcast/attack traffic inside dedicated user VNs while keeping infrastructure operational even if a user VN policy breaks.', difficulty: 'Senior' },
      { q: 'Why is DHCP Option 82 (specifically Link Selection / Sub-option 5) critical with an Anycast Gateway?', a: 'B1-B2: Because the same gateway IP exists on many switches, the DHCP server needs to know which specific switch to send the reply back to. Senior Detail: Without Link Selection + Server ID Override, if a DHCP server replies to the shared Anycast IP (`10.20.10.1`), LISP/routing can deliver the DHCPOFFER to the *wrong* Edge switch! Sub-options carry the Edge switch’s unique `Loopback0` RLOC as the return target while keeping the subnet selection tied to `10.20.10.0/22`.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Lab: Non-Overlapping Multi-Site VN & IP Pool Allocation Plan',
      objectives: ['Design a summarized 4-VN IP addressing plan using RFC 1918 space', 'Verify Option 82 relay mechanics mentally across two Edges sharing one `/22` pool'],
      steps: [
        'Carve non-overlapping global pools inside `10.20.0.0/16` for `Corp_VN`, `IoT_VN`, `Guest_VN`, and `OT_VN` across 3 sites (HQ `/21`, Branch-A `/22`, Branch-B `/23`), reserving `INFRA_VN` separately.',
        'Trace a DHCP Discover packet from a host on Edge-2 (`Loopback0 10.100.0.12`) in `Corp_VN` (`10.20.10.0/22`) to DHCP server `192.0.2.50`, specifying `giaddr` and Option 82 sub-options.',
        'Identify where the Border summarizes the `/22` pool and what happens if a static IP clashes with the Anycast Gateway `.1`.'
      ]
    },
    references: [
      { label: 'Cisco SD-Access Design Guide — Virtual Networks & IP Pools', url: REFS.sdaCvd },
      { label: 'RFC 1918 — Address Allocation for Private Internets', url: REFS.rfc1918 },
      { label: 'RFC 7348 — VXLAN Frame Format & VNID', url: REFS.rfc7348 }
    ]
  });

  // =========================================================================
  // 7. Macro-Segmentation (VRF/VN) vs Micro-Segmentation (SGT/SGACL)
  // =========================================================================
  addTopic(cisco, CAT, SUB_ARCH, {
    id: 'sda5c4-arch-macro-micro-seg',
    title: 'Macro-Segmentation (VRF/VN) vs Micro-Segmentation (SGT/SGACL) Architecture',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Combine VRF/VN macro-segmentation and TrustSec SGT/SGACL micro-segmentation into a coherent campus Zero-Trust architecture without blowing up firewall VRF counts or switch SGACL TCAM.',
    tags: ['Macro-Segmentation', 'Micro-Segmentation', 'VRF', 'SGT', 'SGACL', 'VXLAN-GPO', 'Zero Trust'],
    overview: 'Effective SD-Access security layers **two complementary mechanisms**: **Macro-segmentation** separates major trust zones into independent Layer-3 **Virtual Networks (VNs / VRFs)** that cannot communicate at all unless explicitly routed through a firewall or Extranet policy. **Micro-segmentation** operates **inside** each VN using **16-bit Security Group Tags (SGTs)** carried inside the **VXLAN-GPO** header and enforced by hardware **SGACLs** at the **egress** Edge/Border switch.',
    keyConcepts: [
      { term: 'Macro-Segmentation = Hard L3 Isolation (VNID / VRF)', detail: 'Examples: `Corp_VN`, `Guest_VN`, `OT_VN`, `PCI_VN`. No packet crosses between two VNs inside the fabric without exiting through an **external firewall** (recommended for compliance/stateful inspection) or controlled Extranet/Shared-Services leaking.' },
      { term: 'Micro-Segmentation = Stateful-Free Role Rules (SGT / SGACL)', detail: 'Examples inside `Corp_VN`: `Employees (SGT 10)`, `Contractors (SGT 11)`, `VoIP_Phones (SGT 20)`, `Printers (SGT 30)`. Switch ASICs enforce **egress SGACLs** (`Source SGT -> Destination SGT`) using the **VXLAN-GPO** tag—eliminating IP-based ACL churn when users roam.' },
      { term: 'Egress Enforcement Rule (Classic TrustSec)', detail: 'To keep ingress ASICs fast, Cisco SD-Access classifies and **tags** at ingress (`Edge-1`), carries the `SGT` across the fabric in VXLAN-GPO UDP 4789, and **enforces** the SGACL matrix at **egress** (`Edge-2` or `Border`) where the destination SGT is known locally (unless egress tag is already learned via CP/SXP for ingress optimization on supported platforms).' }
    ],
    architectureDetails: [
      { term: 'Where Stateful Inspection Still Beats SGACLs', title: 'Where Stateful Inspection Still Beats SGACLs', detail: 'SGACLs are **stateless L3/L4 hardware filters** (permit TCP/443, deny SMB/445)—they do **NOT** perform deep packet inspection (DPI), TLS decryption, IDS/IPS, or application-ID (`app-id`). Always route **inter-VN** flows (`Guest -> Corp`, `IoT -> DC`, `OT -> IT`) through a next-gen firewall (`PAN-OS` / `FTD`) that consumes SGTs natively via SXP/pxGrid/Inline CMD.' },
      { term: 'Avoiding SGACL Matrix Explosion', title: 'Avoiding SGACL Matrix Explosion', detail: 'A 100-SGT matrix creates `10,000` theoretical cells! Keep SGT counts disciplined (`15–40` core business roles), rely on a **default catch-all contract** (`Permit IP` during monitor phase, transitioning deliberately to `Deny IP` on high-risk IoT/OT pairs), and group identical devices under shared SGTs rather than inventing per-department tags unnecessarily.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Enabling `Deny` SGACLs across a live campus **before** validating `cts role-based counters` in **Monitor/Permit-with-Log** mode silently breaks print queues, VoIP signaling, AD Kerberos, and patching agents. Always run SGACLs in **monitor-only / non-blocking phase** first, review ISE/Syslog hit counters, and flip cells to `Deny` in staged waves.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'During an unexpected block after pushing a TrustSec matrix update from ISE/Catalyst Center, immediately flip the offending `(src-SGT, dst-SGT)` cell back to **`Permit IP`** in the TrustSec matrix and trigger CoA/policy refresh (`cts refresh policy`)—restoring service in seconds without disabling 802.1X or tearing down the VN.' }
    ],
    cliConfigs: [
      {
        title: 'Inspect VXLAN-GPO SGT Enforcement & SGACL Counters (Simulated evidence)',
        label: 'Inspect VXLAN-GPO SGT Enforcement & SGACL Counters (Simulated evidence)',
        platform: 'Cisco IOS-XE 17.15 (Catalyst 9300 Edge) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Verify active role-based enforcement status & downloaded SGACL matrix
show cts role-based permissions from 11 to 10
show cts role-based permissions to 30
show cts role-based counters
! Verify local SGT binding for authenticated endpoint & VXLAN encapsulation
show cts role-based sgt-map vrf Corp_VN all`
      },
      {
        title: 'Verify Border SGT Propagation (CMD / SXP) to External Firewall (Simulated evidence)',
        label: 'Verify Border SGT Propagation (CMD / SXP) to External Firewall (Simulated evidence)',
        platform: 'Cisco IOS-XE 17.15 (Catalyst 9500 Border) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Verify inline Cisco Meta Data (CMD) tagging on Border-to-Firewall link
show cts interface TenGigabitEthernet1/0/2
! Verify SXP peer connection (when firewall uses SXP instead of inline CMD)
show cts sxp connections brief
show cts sxp sgt-map brief | include 10.20.`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show cts role-based permissions from 11 to 10` shows the downloaded ISE SGACL contract (`DENY_SMB_ALLOW_HTTPS`) in `Active` state; `show cts role-based counters` increments `SW/HW Permit` and `HW Deny` hits cleanly; `show cts interface` on the Border handoff confirms inline CMD `SGT propagate: Enabled` toward the firewall.',
    comparisonTable: {
      title: 'Macro-Segmentation (VN) vs Micro-Segmentation (SGT) vs NGFW Inspection',
      headers: ['Attribute', 'Macro (VN / VRF)', 'Micro (SGT / SGACL)', 'External NGFW (PAN-OS / FTD)'],
      rows: [
        ['Isolation Mechanism', '24-bit VXLAN VNID / Separate RIB', '16-bit SGT + Stateless SGACL', 'Stateful Session + App-ID + IPS'],
        ['Enforcement Location', 'Fabric-wide L3 separation', 'Egress Edge / Border ASIC', 'Border-attached Firewall Pair'],
        ['Best Used For', 'Corp vs Guest vs IoT vs OT', 'Contractors vs Staff vs Printers', 'Inter-VN, Internet, PCI, DPI'],
        ['Scale Sweet Spot', '3–10 VNs per campus', '15–40 SGTs (focused matrix)', 'All cross-zone stateful traffic']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Printer (`SGT 30`) becomes unreachable from `Employees (SGT 10)` immediately after pushing a new TrustSec matrix change',
        causes: ['Missing TCP/9100 or UDP/161 permit ACE in the SGACL assigned to cell `(10 -> 30)`.', 'Switch stale PAC/environment data failed to download updated SGACL from ISE PSN.'],
        resolution: ['Run `show cts role-based permissions from 10 to 30` and `show cts role-based counters` on the egress Edge holding the printer.', 'Check `show cts environment-data` and force `cts refresh policy` after correcting the SGACL cell in ISE.']
      },
      {
        symptom: 'Traffic exits a Fabric Border to the firewall, but firewall logs show SGT = `0 (Unknown)`',
        causes: ['Border handoff uses plain routed VRF-Lite without inline CMD (`cts manual`) or SXP/pxGrid sharing.', 'Intermediate L2 switch or unsupported transceiver strips CMD EtherType `0x8909` before reaching the firewall.'],
        resolution: ['Verify `show cts interface <handoff-if>` confirms inline tagging `ON` (and peer supports CMD), or deploy SXP/ISE pxGrid integration between ISE and the NGFW.', 'Validate end-to-end MTU accounts for CMD header (+8 bytes) on non-VXLAN links.']
      }
    ],
    interviewQA: [
      { q: 'What is the fundamental difference between macro-segmentation and micro-segmentation in Cisco SD-Access?', a: 'B1-B2: Macro-segmentation puts major groups into completely separate virtual networks (VNs), while micro-segmentation controls who talks to whom *inside* one network using tags (SGTs). Senior Detail: VNs map 1:1 to VRFs and 24-bit VXLAN VNIDs for strict L3 routing isolation (requiring an external firewall to cross). SGTs carry a 16-bit identity tag inside the VXLAN-GPO header so switch ASICs apply stateless SGACLs between user/device roles without subnetting each role.', difficulty: 'Senior' },
      { q: 'Why does SD-Access carry the SGT inside VXLAN-GPO across the underlay instead of only enforcing ACLs at the ingress switch?', a: 'B1-B2: Because the ingress switch often does not know the destination user’s role tag before forwarding the packet. Senior Detail: Inline VXLAN-GPO preserves the source SGT across any Intermediate switch hop until the frame reaches the **egress** Edge/Border switch, which already knows the locally attached destination’s SGT and enforces the exact `(src-SGT -> dst-SGT)` SGACL in hardware without querying every destination mapping first.', difficulty: 'Senior' },
      { q: 'When should you NOT rely solely on SGACLs and instead send traffic through a Next-Gen Firewall?', a: 'B1-B2: Anytime you need stateful inspection, deep packet inspection, threat prevention, or compliance logging across trust zones. Senior Detail: Switch SGACLs are stateless L3/L4 TCAM filters—they cannot inspect TLS payloads, validate App-ID, block exploits via IPS, or enforce full stateful return-path checks for asymmetric cross-VN traffic. Route all inter-VN and high-compliance (OT/PCI/Guest) flows through an NGFW.', difficulty: 'Principal' },
      { q: 'How do you safely introduce `Deny` SGACLs into a brownfield campus without breaking business applications?', a: 'B1-B2: Start in observe/monitor mode, verify real traffic logs first, and switch rules to block in small waves. Senior Detail: Deploy SGT classification and `Permit IP` with logging / counter tracking (Wait: confirm ASIC logging impact to avoid CPU punt storms!) using NetFlow/Stealthwatch/Catalyst Center telemetry for 2–4 weeks, whitelist discovered dependencies (AD, patching, printers), then flip specific cells from `Permit` to `Deny` inside controlled change windows with instant rollback to `Permit IP`.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Lab: Zero-Trust Campus Matrix Design (4 VNs × 8 SGTs)',
      objectives: ['Separate macro VN boundaries from micro SGT controls cleanly', 'Design a staged monitor-to-enforce rollout plan minimizing outage risk'],
      steps: [
        'Map 8 roles (`Exec`, `Staff`, `Contractor`, `VoIP`, `Printer`, `HVAC_BMS`, `Camera`, `Guest`) into the minimum necessary VNs (`Corp_VN`, `IoT_VN`, `Guest_VN`).',
        'Write concise SGACL rules for `(Contractor -> Staff)`, `(Staff -> Printer)`, and `(Camera -> HVAC_BMS)`, noting which flows MUST traverse the external NGFW instead of SGACLs.',
        'Draft a rollback card referencing `show cts role-based permissions` and `cts refresh policy`.'
      ]
    },
    references: [
      { label: 'Cisco IOS-XE 17.15 TrustSec Configuration Guide', url: REFS.iosxeTrustsec },
      { label: 'Cisco SD-Access Design Guide — Segmentation', url: REFS.sdaCvd },
      { label: 'RFC 7348 — VXLAN Encapsulation', url: REFS.rfc7348 }
    ]
  });

  // =========================================================================
  // 8. SD-Access Site Hierarchy, Fabric Domains & Multi-Site Transit
  // =========================================================================
  addTopic(cisco, CAT, SUB_ARCH, {
    id: 'sda5c4-arch-sites-domains-transit',
    title: 'SD-Access Site Hierarchy, Fabric Domains & Multi-Site Transit Design',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Structure Catalyst Center Site Hierarchies, independent Fabric Sites, and Fabric Domains cleanly, and choose between SD-Access Transit and IP Transit (SD-WAN / MPLS / Dark Fiber) with full VN and SGT continuity.',
    tags: ['Multi-Site', 'Fabric Site', 'Fabric Domain', 'SD-Access Transit', 'IP Transit', 'Transit Control Plane'],
    overview: 'Scaling Cisco SD-Access beyond a single building requires deciding **where one Fabric Site ends and another begins**. A **Fabric Site** is an independent IS-IS/LISP/CP failure domain (typically one campus or large building); a **Fabric Domain** groups multiple Fabric Sites sharing common VNs, SGTs, and a **Transit** fabric that interconnects their Border nodes.',
    keyConcepts: [
      { term: 'Site Hierarchy (Global → Area → Building → Floor)', detail: 'Catalyst Center uses the Network Hierarchy purely for **shared settings** (NTP, DNS, AAA, Syslog, SNMP, IP pools, device credentials) and Assurance grouping. Putting buildings in the same Area does **NOT** merge them into one Fabric Site automatically.' },
      { term: 'Fabric Site = Fault & Control-Plane Boundary', detail: 'Each Fabric Site has its **own** IS-IS underlay, **own** LISP Control Plane (HTDB), and **own** Edge/Border nodes. Never stretch a single Fabric Site across high-latency WAN links—WAN packet loss breaks LISP registrations, CAPWAP, and underlay BFD.' },
      { term: 'SD-Access Transit vs IP Transit', detail: '**SD-Access Transit** extends native VXLAN-GPO + VNID + SGT end-to-end across campus/metro dark fiber or high-MTU IP using dedicated **Transit Control Plane (TCP)** nodes. **IP Transit** hands off plain BGP/VRF-Lite (with optional inline CMD/SXP) to **MPLS, SD-WAN, or legacy WAN cores**—mandatory when WAN lacks MTU 9100 or mixes non-Cisco routers.' }
    ],
    architectureDetails: [
      { term: 'Transit Control Plane (TCP) Role in SD-Access Transit', title: 'Transit Control Plane (TCP) Role in SD-Access Transit', detail: 'In SD-Access Transit, Border nodes of Fabric Site A and Fabric Site B register their **site summary IP pools** (NOT individual `/32` host routes!) into a centralized pair of **Transit Control Plane (TCP)** nodes. When Site A talks to Site B, Site A’s Border looks up Site B’s Border RLOC in the TCP and forwards **VXLAN-GPO directly** preserving both VN and SGT without CMD/SXP hop-by-hop.' },
      { term: 'Why IP Transit Dominates Wide-Area Enterprise Networks', title: 'Why IP Transit Dominates Wide-Area Enterprise Networks', detail: 'SD-Access Transit requires **end-to-end IP reachability between Border Loopbacks + Jumbo MTU (~1550+/9100)**—rarely available across carrier MPLS/broadband SD-WAN circuits. **IP Transit** via BGP/VRF-Lite connects cleanly to Catalyst 8000 SD-WAN, carrier MPLS L3VPN, or NGFWs using standard `1500`-byte MTU (carrying SGTs via SXP, pxGrid, or SD-WAN SGT support).' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never connect two separate Fabric Sites over an unsegmented Layer-2 VLAN or allow Transit Border summarization to overlap with a local site IP pool. Misconfigured Transit Control Plane reachability or MTU < 1550 across metro dark fiber causes inter-site traffic to blackhole selectively on large TCP segments while ICMP pings succeed.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'When onboarding a new Fabric Site onto a shared Transit, keep a secondary **legacy WAN/IP Transit** path active with higher BGP AS-path / MED preference until inter-site ping (`df-bit` size `1400`–`1500`+ over overlay) and SGT counters verify cleanly. Remove legacy failover only after 48+ hours of steady telemetry.' }
    ],
    cliConfigs: [
      {
        title: 'SD-Access Transit Control Plane (TCP) Site Registration Check (Simulated evidence)',
        label: 'SD-Access Transit Control Plane (TCP) Site Registration Check (Simulated evidence)',
        platform: 'Cisco IOS-XE 17.15 (Catalyst 9600 Transit CP) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Verify Site-A and Site-B Border nodes registered summary EID prefixes into TCP
show lisp service ipv4 server summary | include Sites|EIDs
show lisp instance-id 4099 ipv4 server | include 10.20.8.0/22|10.20.12.0/22
! Verify cross-site VXLAN-GPO Border-to-Border RLOC reachability & jumbo MTU
ping 10.100.2.1 source loopback0 size 1600 df-bit`
      },
      {
        title: 'IP Transit BGP/VRF-Lite Multi-Site Handoff Check (Simulated evidence)',
        label: 'IP Transit BGP/VRF-Lite Multi-Site Handoff Check (Simulated evidence)',
        platform: 'Cisco IOS-XE 17.15 (Site Border -> SD-WAN/MPLS) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Verify per-VN eBGP handoff toward WAN CE/SD-WAN router (standard 1500 MTU OK)
show bgp vrf Corp_VN ipv4 unicast summary
show bgp vrf IoT_VN ipv4 unicast summary
! Confirm site summary advertised cleanly (zero /32 host-route leakage to WAN!)
show bgp vrf Corp_VN ipv4 unicast neighbors 192.0.2.2 advertised-routes`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): On SD-Access Transit, the Transit Control Plane tracks **site summary prefixes** (`/22`), NOT individual endpoints, and Border-to-Border `ping ... size 1600 df-bit` passes cleanly. On IP Transit, eBGP peers per VN (`Corp_VN`, `IoT_VN`) advertise clean summarized site prefixes with zero `/32` host-route leakage into the WAN.',
    comparisonTable: {
      title: 'SD-Access Transit vs IP Transit (Campus/Metro vs WAN)',
      headers: ['Criterion', 'SD-Access Transit', 'IP Transit (BGP / VRF-Lite)'],
      rows: [
        ['Encapsulation Across Sites', 'Native VXLAN-GPO (UDP 4789)', 'Standard IP (VRF-Lite / MPLS / SD-WAN)'],
        ['MTU Requirement', 'Jumbo (>=1550 / 9100 rec.)', 'Standard 1500 bytes works'],
        ['SGT Preservation', 'Native end-to-end in VXLAN-GPO', 'Needs CMD, SXP, pxGrid, or SD-WAN SGT'],
        ['Control Plane', 'Transit Control Plane (TCP) Pair', 'BGP per VN (standard routing)'],
        ['Best Fit', 'Multi-building metro campus / dark fiber', 'Global WAN, MPLS, Broadband SD-WAN']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Site-A hosts reach Site-B local printers via ping, but SMB file transfers and RDP freeze across SD-Access Transit',
        causes: ['Metro fiber / provider circuit between Site-A Border and Site-B Border only passes 1500-byte frames, silently dropping VXLAN-GPO encapsulated packets.', 'DF bit set with missing ICMP Fragmentation Needed messages across an intermediate firewall/router.'],
        resolution: ['Test Border-to-Border underlay path with `ping <siteB-border-rloc> source loopback0 size 1550 df-bit` and `1600`.', 'Upgrade metro transit MTU to >=1600/9100, or fall back to **IP Transit** (no outer VXLAN overhead) across that carrier circuit.']
      },
      {
        symptom: 'Inter-site routing stops after adding a second Border at Site-B using IP Transit',
        causes: ['Border BGP peer missing VN handoff sub-interface or route-map blocking the new `/22` summary prefix.', 'Asymmetric return path where Site-B advertises into WAN while Site-A firewall drops stateful return traffic.'],
        resolution: ['Check `show bgp vrf <VN> ipv4 unicast neighbors <peer> advertised-routes` and `received-routes` on **both** Border nodes.', 'Confirm symmetric routing weights (MED/AS-path) so outbound and return flows traverse the same stateful firewall pair.']
      }
    ],
    interviewQA: [
      { q: 'Why must you NOT stretch a single SD-Access Fabric Site across a high-latency WAN connecting two cities?', a: 'B1-B2: Because every switch in one Fabric Site depends closely on the same underlay routing and Control Plane—WAN latency and drops break the whole site. Senior Detail: A single Fabric Site shares one flat IS-IS domain, one HTDB/LISP CP cluster, and tight BFD/CAPWAP expectations. Treating two cities as separate Fabric Sites joined via Transit isolates WAN instability, keeps local CP lookups sub-millisecond, and prevents local L2/broadcast issues from crossing the WAN.', difficulty: 'Senior' },
      { q: 'What prefix granularity does a Transit Control Plane (TCP) store in SD-Access Transit?', a: 'B1-B2: Only site-level IP subnet summaries—not every individual laptop or phone IP. Senior Detail: Local site CP nodes track every `/32` and `/128` EID, whereas Borders register only aggregated IP pool summaries (e.g., `/22` or `/21`) into the Transit Control Plane. That keeps TCP memory tiny and shields remote sites from local wireless roaming churn.', difficulty: 'Principal' },
      { q: 'When should an architect select IP Transit instead of SD-Access Transit?', a: 'B1-B2: Whenever the link between sites is a carrier WAN/MPLS/SD-WAN that cannot carry jumbo VXLAN frames or belongs to a non-Cisco backbone. Senior Detail: IP Transit hands off clean per-VN BGP/VRF-Lite links over standard 1500-byte MTU, works seamlessly with Palo Alto/Fortinet firewalls and SD-WAN routers, and avoids carrier MTU blackholes. You preserve SGT semantics where needed via inline CMD, SXP, or SD-WAN metadata propagation.', difficulty: 'Senior' },
      { q: 'How does Catalyst Center’s Site Hierarchy differ from a Fabric Domain?', a: 'B1-B2: Site Hierarchy organizes locations and shared settings; a Fabric Domain defines which sites interconnect through the fabric policy model. Senior Detail: `Global -> Area -> Building -> Floor` governs inherited telemetry, AAA/NTP/DNS settings, and IP pool scoping. A Fabric Site defines the IS-IS/LISP fault domain, while a Fabric Domain links multiple Fabric Sites that share consistent VNs, SGTs, and Transit connectivity.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Multi-Site Campus & WAN Transit Architecture Blueprint',
      objectives: ['Choose SD-Access Transit vs IP Transit across mixed metro fiber and global MPLS links', 'Verify BGP summary hygiene at IP Transit Borders'],
      steps: [
        'Given HQ (3 buildings on owned 100G dark fiber), Regional Office (100 Mbps MPLS), and 15 small branches (broadband SD-WAN), select the Fabric Site boundaries and Transit type for each link.',
        'Draft the exact `Transit Control Plane` placement and confirm why two separate TCP nodes belong in different HQ buildings.',
        'List the exact prefix-list rule preventing `/32` host-route leakage into the MPLS IP Transit Border.'
      ]
    },
    references: [
      { label: 'Cisco SD-Access Design Guide — Multi-Site Transit', url: REFS.sdaCvd },
      { label: 'RFC 9301 — LISP Control Plane', url: REFS.rfc9301 },
      { label: 'RFC 7348 — VXLAN Encapsulation', url: REFS.rfc7348 }
    ]
  });

  // =========================================================================
  // 9. Shared Services VRF Design (DNS, DHCP, AD, ISE, NTP, Syslog)
  // =========================================================================
  addTopic(cisco, CAT, SUB_ARCH, {
    id: 'sda5c4-arch-shared-services-vrf',
    title: 'Shared Services VRF Design: DNS, DHCP, AD, ISE, NTP & Syslog',
    level: 'Senior',
    studyTime: '2 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Connect every isolated user VN (Corp, IoT, Guest, Voice) to essential campus services—DNS, DHCP, Active Directory, ISE, NTP, and Syslog—safely via a Shared Services VRF/Zone without collapsing macro-segmentation.',
    tags: ['Shared Services', 'VRF', 'Extranet', 'DNS', 'DHCP', 'ISE', 'NTP', 'Syslog'],
    overview: 'By design, SD-Access **Virtual Networks (VNs)** cannot talk to one another—yet almost every VN needs core infrastructure: **DHCP** to get an IP, **DNS** to resolve names, **NTP** for valid TLS/Kerberos timestamps, and **ISE** for web-auth/posture/BYOD! Placing these servers in a controlled **Shared Services VRF (or DC Fusion Zone)** accessed via **Firewall inspection or Extranet Policy** preserves isolation while keeping the campus operational.',
    keyConcepts: [
      { term: 'Two Integration Patterns: Fusion/Firewall vs Extranet VN', detail: '**External Fusion Router / NGFW (Recommended):** Every VN exits the Border over VRF-Lite into a stateful firewall/router that enforces strict allow-lists to `Shared_Services_VRF` (`192.0.2.0/24`). **Extranet / Route Leaking:** Directly leaks Shared Services prefixes into user VNs on the Border (faster/cheaper, **zero** stateful inspection—avoid for untrusted `Guest_VN`!).' },
      { term: 'Mandatory Least-Privilege Service Ports', detail: 'Even Shared Services must NOT expose `permit ip any any`! `Guest_VN` needs only DNS (UDP/53) and ISE Guest Portal (TCP/8443/8905), **never** Active Directory (TCP/389/445/88) or SNMP/Syslog. `IoT_VN` may need DHCP/DNS/NTP only, NOT domain controllers.' },
      { term: 'Underlay vs Overlay Reachability for Fabric Devices', detail: '**Switches and APs** (`INFRA_VN` / Loopback0 underlay) reach ISE RADIUS/TACACS, Catalyst Center, NTP, and Syslog over the **underlay/global routing table**, whereas **endpoints** inside `Corp_VN`/`Guest_VN` reach DHCP, DNS, AD, and ISE Client Provisioning portals across the **overlay Border**.' }
    ],
    architectureDetails: [
      { term: 'DHCP Relay Return Path & Guest Isolation', title: 'DHCP Relay Return Path & Guest Isolation', detail: 'For `Guest_VN`, best practice terminates DHCP either on a dedicated isolated guest DHCP scope/firewall interface or via strictly scoped helper pointing to the Guest DHCP VLAN—ensuring compromised guest clients cannot pivot into internal corporate DNS/Infoblox management planes.' },
      { term: 'Active Directory & ISE Posture Dependency Chain', title: 'Active Directory & ISE Posture Dependency Chain', detail: 'Endpoints running EAP-TLS/Posture/BYOD inside `Corp_VN` must reach **ISE PSN portal VIPs** (`TCP/8443`, `TCP/8905`, `TCP/8909`), **CRL/OCSP responders** (`TCP/80/443`), and **AD** (`UDP/53`, `UDP/88`, `TCP/389/636`) *before* full posture compliance. Add these Shared Services IPs to the **pre-auth ACL/SGACL** carefully.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Using Border **Extranet VRF leaking** (`vrf leaking` / `import route-target`) between `Corp_VN` and `Guest_VN` turns the Border into a stateless bridge—bypassing the firewall completely! Reserve Extranet leaking strictly for **identical-trust** services (e.g., DNS/NTP server `/32` VIPs) only when stateful inspection is explicitly waived by InfoSec.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Test every Shared Service reachability path (`DHCP`, `DNS`, `AD`, `ISE portal`, `NTP`) from a pilot VLAN inside each VN before migrating closets. Keep a narrow emergency allow-list rule on the NGFW ready to re-enable blocked discovery ports without dropping the entire VRF segregation.' }
    ],
    cliConfigs: [
      {
        title: 'Shared Services Route Leaking & Border Return Path Check (Simulated evidence)',
        label: 'Shared Services Route Leaking & Border Return Path Check (Simulated evidence)',
        platform: 'Cisco IOS-XE 17.15 (Catalyst 9500 Border) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Verify each VN receives ONLY intended Shared Services /32 or /24 prefixes
show ip route vrf Corp_VN 192.0.2.50
show ip route vrf IoT_VN 192.0.2.50
show ip route vrf Guest_VN 192.0.2.50
! Confirm Guest_VN CANNOT see internal AD DC (192.0.2.100)!
show ip route vrf Guest_VN 192.0.2.100`
      },
      {
        title: 'Verify Underlay Infrastructure Services Reachability (Simulated evidence)',
        label: 'Verify Underlay Infrastructure Services Reachability (Simulated evidence)',
        platform: 'Cisco IOS-XE 17.15 (Catalyst 9300 Edge) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Fabric switch management reachability uses Loopback0 / Global (NOT Corp_VN)
show ntp associations | include 192.0.2.
show logging | include Logging host
show aaa servers | include 192.0.2.
ping 192.0.2.20 source loopback0 repeat 3`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `Corp_VN` resolves paths to DHCP (`192.0.2.50`), DNS, AD (`192.0.2.100`), and ISE portal; `Guest_VN` shows **no** route to AD (`192.0.2.100`) and reaches Guest DNS/ISE redirect portal only through the NGFW. Underlay switch NTP/Syslog/AAA all respond cleanly via `Loopback0`.',
    troubleshooting: [
      {
        symptom: 'Guest Wi-Fi clients obtain an IP address, but ISE captive portal redirect times out endlessly',
        causes: ['Firewall or pre-auth ACL blocks `TCP/8443` / `TCP/8905` from `Guest_VN` to the ISE PSN Portal VIP (`192.0.2.20`).', 'DNS resolution inside `Guest_VN` fails to resolve the ISE PSN FQDN, causing TLS certificate mismatch or redirect loop.'],
        resolution: ['Verify `show ip route vrf Guest_VN 192.0.2.20` and firewall hit counters for `TCP/8443` and `UDP/53`.', 'Test `nslookup` from a guest test client confirming the FQDN resolves to the exact reachable PSN VIP on the portal certificate SAN.']
      },
      {
        symptom: 'Endpoints in `Corp_VN` lose Kerberos / AD sign-in and TLS certificates fail validation intermittently',
        causes: ['Skewed system clock (>5 min drift) because `IoT_VN`/`Corp_VN` or switch Loopbacks cannot reach NTP (`UDP/123`).', 'OCSP/CRL HTTP URL blocked by Border SGACL or Shared Services firewall rule.'],
        resolution: ['Audit `show ntp associations` on fabric nodes and confirm `UDP/123` + `TCP/80` (CRL/OCSP) are permitted from client subnets to Shared Services.', 'Ensure symmetric routing exists between `Corp_VN` and the AD/PKI server subnet via the Fusion firewall.']
      }
    ],
    interviewQA: [
      { q: 'Why is routing Guest VN to Shared Services through a stateful firewall safer than using Border Extranet VRF leaking?', a: 'B1-B2: A firewall inspects what traffic actually passes between Guest and internal servers, while VRF leaking just opens a raw routing path. Senior Detail: Extranet leaking (`route-target import/export`) stitches VRFs together inside the Border ASIC with zero stateful inspection or App-ID logging—one overly broad prefix or stolen IP exposes internal DNS/AD/DHCP planes. Using an external NGFW enforces strict least-privilege L4/L7 rules and provides audit visibility.', difficulty: 'Senior' },
      { q: 'Explain the two separate paths used to reach ISE: switch RADIUS traffic vs client web-auth portal traffic.', a: 'B1-B2: Switches talk to ISE over their own management underlay, while user laptops hit the ISE web portal from inside their user VN. Senior Detail: RADIUS/TACACS (`UDP/1812-1813`, `TCP/49`) originates from the Edge switch `Loopback0` in the global/underlay routing table. Captive portal, CWA, BYOD, and posture (`TCP/8443/8905/8909`) originate from the endpoint inside `Corp_VN`/`Guest_VN` and traverse the Border to the Shared Services zone.', difficulty: 'Principal' },
      { q: 'Which minimum Shared Services ports must remain open in a pre-auth policy for corporate endpoints using CWA/Posture?', a: 'B1-B2: DHCP, DNS, the ISE portal ports, and certificate validation paths before the user logs in fully. Senior Detail: Allow `UDP/67-68` (DHCP), `UDP/53` (DNS), `TCP/80/443/8443/8905/8909` to the ISE PSN VIPs (portal/redirect/posture), plus `TCP/80` to CRL/OCSP if needed—while explicitly denying broad lateral traffic (`SMB/445`, `RDP/3389`, internal subnets) until authorization completes.', difficulty: 'Senior' },
      { q: 'Why does NTP failure silently break both 802.1X EAP-TLS and Active Directory inside SD-Access?', a: 'B1-B2: Security certificates and domain logins check timestamps; wrong clocks look like expired or forged requests. Senior Detail: Kerberos rejects tickets with clock skew >5 minutes by default, and X.509 EAP-TLS/RadSec/CatC API handshakes fail if a switch/endpoint clock predates `NotBefore` or exceeds `NotAfter`. Protect `UDP/123` reachability across both underlay Loopbacks and endpoint VNs.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Shared Services Least-Privilege Matrix Across 4 VNs',
      objectives: ['Map exact services and ports permitted for `Corp_VN`, `IoT_VN`, `Guest_VN`, and `INFRA_VN`', 'Audit Extranet leaking vs NGFW Fusion routing tradeoffs'],
      steps: [
        'Build a 4-VN × 6-Service matrix (`DHCP`, `DNS`, `AD`, `ISE Portal`, `NTP`, `Syslog`) marking every cell `ALLOW (ports)`, `NGFW-ONLY`, or `DENY`.',
        'Identify which services must be reachable from **Underlay/Loopback0** vs **User VN Overlay**.',
        'Specify one prefix-list safety guard verifying `Guest_VN` never learns `192.0.2.100/32` (AD DC).'
      ]
    },
    references: [
      { label: 'Cisco SD-Access Design Guide — Shared Services & Extranet', url: REFS.sdaCvd },
      { label: 'Cisco Catalyst Center 2.3.7 User Guide', url: REFS.catcUg },
      { label: 'RFC 5737 — IPv4 Documentation Addresses', url: REFS.rfc5737 }
    ]
  });

  // =========================================================================
  // 10. SD-Access vs EVPN-VXLAN vs Aruba Dynamic Segmentation
  // =========================================================================
  addTopic(cisco, CAT, SUB_ARCH, {
    id: 'sda5c4-arch-sda-vs-evpn-vs-aruba',
    title: 'Objective Comparison: SD-Access vs EVPN-VXLAN vs Aruba Dynamic Segmentation',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Compare Cisco SD-Access (LISP/VXLAN-GPO), standards-based BGP EVPN-VXLAN, and HPE Aruba Dynamic Segmentation (User-Based Tunneling / GBP) objectively—equipping architects to defend platform decisions without vendor hype.',
    tags: ['Architecture Comparison', 'EVPN-VXLAN', 'Aruba Dynamic Segmentation', 'UBT', 'LISP', 'Multivendor'],
    overview: 'Principal architects are judged on **fit-for-purpose tradeoffs**, not vendor loyalty. **Cisco SD-Access** excels at deeply integrated Catalyst + ISE + Catalyst Center campus automation; **BGP EVPN-VXLAN** dominates data centers and multivendor standards-first campus backbones; **HPE Aruba Dynamic Segmentation** blends ClearPass role policy with **User-Based Tunneling (UBT)** or AOS-CX GBP overlays—each carrying distinct operational, licensing, and migration penalties.',
    keyConcepts: [
      { term: 'Control Plane Philosophy', detail: 'SD-Access uses **LISP Pub/Sub** (pull/subscribe host directory built for massive campus roaming scale & minimal state on Edge). **EVPN-VXLAN** (RFC 7432 / 8365) uses **MP-BGP EVPN** route types (RT-2/3/5), ubiquitous in DC/SP and multivendor fabrics. **Aruba Dynamic Segmentation** uses **ClearPass + ArubaOS/AOS-CX**: either centralized **UBT** (GRE/PAPI/IPsec to gateways) or distributed **EVPN-VXLAN + GBP**.' },
      { term: 'Data Plane & Tag Carrying', detail: 'SD-Access embeds 16-bit **SGT** inside **VXLAN-GPO** (UDP 4789). Standards EVPN-VXLAN carries VRF/VNID natively (with proprietary or emerging **GBP/GPO** extensions for micro-segmentation—watch vendor interop!). Aruba UBT tunnels user frames to a Mobility Gateway (centralized firewalling/policy), whereas AOS-CX GBP uses VXLAN-GBP distributed tags.' },
      { term: 'Lock-In & Operational Skill Reality', detail: 'SD-Access locks access/core/automation tightly to Catalyst 9000 + Catalyst Center + ISE (high GUI automation, proprietary orchestration). EVPN-VXLAN offers vendor choice (Cisco/Arista/Juniper/Cumulus/AOS-CX) and familiar BGP skills, but requires DIY/Ansible/Controller orchestration for 802.1X micro-segmentation. Aruba UBT works over *third-party L2* (good brownfield!), yet concentrates throughput on gateways.' }
    ],
    architectureDetails: [
      { term: 'Campus Scale vs Data Center Heritage', title: 'Campus Scale vs Data Center Heritage', detail: 'EVPN-VXLAN was born in **Data Centers** (relatively static VMs/containers, uniform leaf-spine cabling, BGP-savvy SREs). Campuses feature unpredictable silent IoT devices, rapid Wi-Fi roaming, PoE closets, and 802.1X churn—exactly where LISP’s on-demand EID resolution (or Aruba’s centralized gateway role engine) lowers state churn on low-end access switches.' },
      { term: 'Brownfield & Multivendor Transition Flexibility', title: 'Brownfield & Multivendor Transition Flexibility', detail: 'If you are migrating 2,000 APs and hundreds of switches from Cisco to Aruba over 3 years, Aruba **Dynamic Segmentation (UBT)** can tunnel untrusted/IoT ports to Aruba Gateways even across mixed closets temporarily. Conversely, if a campus is 95% Catalyst 9000 + ISE with zero plans to replace access silicon, SD-Access leverages existing investment cleanly.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never assume two vendors’ "EVPN-VXLAN with Group Policy/GBP" extensions interoperate on day one—verify RFC alignment, VXLAN header bit positions (GPO vs GBP vs proprietary SGT), and MTU overhead in a real proof-of-concept lab before signing a multivendor RFP.' },
      { term: 'Deterministic Evaluation Framework', title: 'Deterministic Evaluation Framework', detail: 'Score candidate architectures using **6 weighted criteria**: (1) existing hardware/skill reuse, (2) licensing 5-year TCO, (3) 802.1X/NAC depth (`ISE` vs `ClearPass`), (4) brownfield coexistence effort, (5) east-west wireless/wired gateway sizing, and (6) **exit cost / lock-in** if switching vendors in year 7.' }
    ],
    cliConfigs: [
      {
        title: 'Control-Plane Comparison: SD-Access LISP vs EVPN Type-2 Inspection (Simulated evidence)',
        label: 'Control-Plane Comparison: SD-Access LISP vs EVPN Type-2 Inspection (Simulated evidence)',
        platform: 'Cisco IOS-XE 17.15 vs Standards EVPN CLI — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! === Cisco SD-Access (LISP Pub/Sub host lookup) ===
show lisp instance-id 4099 ipv4 map-cache
show nve peers
show cts role-based permissions from 10 to 20

! === Standards EVPN-VXLAN Campus/DC Equivalent (conceptual IOS-XE / BGP) ===
show bgp l2vpn evpn summary
show bgp l2vpn evpn route-type 2
show nve vni`
      },
      {
        title: 'Decision-Matrix Scorecard Script — Python 3.11+ Stdlib (Simulated evidence)',
        label: 'Decision-Matrix Scorecard Script — Python 3.11+ Stdlib (Simulated evidence)',
        platform: 'Python 3.11+ (Offline Evaluation Aid) — Simulated evidence',
        code: `# (Simulated evidence) Device tested: 0
weights = {"nac_depth": 0.25, "brownfield": 0.20, "multivendor": 0.20, "automation": 0.20, "tco": 0.15}
scores = {
    "Cisco_SDA":  {"nac_depth": 5, "brownfield": 3, "multivendor": 1, "automation": 5, "tco": 2},
    "EVPN_VXLAN": {"nac_depth": 2, "brownfield": 3, "multivendor": 5, "automation": 3, "tco": 4},
    "Aruba_DS":   {"nac_depth": 5, "brownfield": 4, "multivendor": 3, "automation": 4, "tco": 3},
}
for name, s in scores.items():
    total = sum(s[k] * weights[k] for k in weights)
    print(f"{name:12s} weighted_score={total:.2f}/5.00")`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): CLI blocks illustrate LISP EID lookup vs BGP EVPN Type-2 MAC/IP distribution; the offline Python helper computes illustrative weighted totals (`Cisco_SDA`, `EVPN_VXLAN`, `Aruba_DS`) demonstrating how changing `multivendor` or `tco` weights flips the winning architecture objectively.',
    comparisonTable: {
      title: 'Objective Architecture Matrix: SD-Access vs EVPN-VXLAN vs Aruba Dynamic Segmentation',
      headers: ['Dimension', 'Cisco SD-Access', 'BGP EVPN-VXLAN', 'Aruba Dynamic Segmentation'],
      rows: [
        ['Control Plane', 'LISP Pub/Sub (Central CP)', 'MP-BGP EVPN (Distributed)', 'ClearPass + UBT / AOS-CX EVPN'],
        ['Data Plane', 'VXLAN-GPO (VNID + SGT)', 'VXLAN (RFC 7348) / GBP*', 'GRE/IPsec Tunnel (UBT) or VXLAN-GBP'],
        ['Orchestrator / NAC', 'Catalyst Center + ISE', 'Multi-vendor + Ansible/NDFC/CVP', 'Aruba Central + ClearPass'],
        ['Multivendor Access', 'Low (Catalyst 9k core)', 'High (standards base)*', 'Medium (UBT works over 3P L2)'],
        ['Main Weakness', 'Tight lock-in & DNA cost', 'DIY 802.1X micro-seg complexity', 'Gateway bottleneck in pure UBT mode']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Executive RFP compares SD-Access and EVPN-VXLAN solely on licensing sticker price and chooses EVPN without budgeting automation labor',
        causes: ['Missed hidden operational cost of building custom NAC-to-EVPN dynamic segmentation, troubleshooting scripts, and wireless fabric integration.', 'Ignored hardware transition costs (training staff from Catalyst/ISE to BGP/EVPN/Ansible).'],
        resolution: ['Present a 5-year **Total Cost of Ownership (TCO)** comparing licensing + gateway/switch BOM + engineering FTE hours for day-2 operations.', 'Run a timed lab bake-off scoring onboarding a new IoT VLAN/role, tracing a roaming client, and rolling back a bad policy change.']
      },
      {
        symptom: 'Aruba UBT or Cisco SD-Access pilot hits unexpected throughput/MTU ceiling on legacy intermediate links',
        causes: ['Encapsulation overhead (VXLAN-GPO ~50B, GRE/IPsec ~40–70B+) omitted from intermediate switch MTU calculations.', 'Gateway cluster undersized for east-west UBT hairpin traffic.'],
        resolution: ['Measure real encapsulated packet overhead on pilot links before production cutover and verify jumbo MTU end-to-end.', 'Size gateways or choose distributed VXLAN-GBP/SD-Access Edge enforcement for heavy east-west workloads (e.g., medical imaging, video).']
      }
    ],
    interviewQA: [
      { q: 'Why do many enterprises run BGP EVPN-VXLAN in the Data Center yet choose Cisco SD-Access (LISP/VXLAN) in the Campus?', a: 'B1-B2: Data centers have mostly static servers and multivendor leaf-spine switches, while campuses have moving wireless users, IoT, and heavy 802.1X integration. Senior Detail: In a campus, LISP Pub/Sub keeps Edge switch tables lean by decoupling endpoint mobility from BGP route-table churn and integrates tightly with ISE SGTs and Fabric C9800 WLCs through Catalyst Center—whereas DC EVPN excels at multivendor BGP interoperability and relatively stable workload MAC/IP tables.', difficulty: 'Principal' },
      { q: 'How does Aruba Dynamic Segmentation (UBT) differ operationally from Cisco SD-Access distributed enforcement?', a: 'B1-B2: Aruba UBT can tunnel user traffic back to a central gateway, while SD-Access switches and tags traffic right at the local access port. Senior Detail: UBT sends untrusted/role-matched flows over tunnels to Aruba Mobility Gateways for centralized firewalling and role enforcement—simplifying brownfield multivendor switch coexistence at the cost of gateway sizing and hairpinning. Distributed SD-Access (and AOS-CX EVPN-GBP) enforces policies directly at the access ASIC line rate.', difficulty: 'Principal' },
      { q: 'What is the biggest hidden caveat when vendors claim "standards-based EVPN-VXLAN with micro-segmentation"?', a: 'B1-B2: Basic VXLAN connectivity is standardized, but role-based group tags inside VXLAN vary across vendors. Senior Detail: RFC 7432/8365/7348 standardize MAC/IP distribution and VNID isolation, NOT universal cross-vendor group-policy tag encoding (Cisco VXLAN-GPO/SGT vs VXLAN-GBP drafts vs proprietary headers). Always validate multi-vendor tag preservation in a live POC before promising seamless cross-vendor micro-segmentation.', difficulty: 'Principal' },
      { q: 'Give one fair reason to pick Cisco SD-Access and one fair reason to walk away from it.', a: 'B1-B2: Pick it if you are all-in on Catalyst 9000 + ISE and want automated segmentation; walk away if you require strict multivendor hardware freedom or want lower recurring licensing TCO. Senior Detail: SD-Access minimizes day-2 toil inside homogeneous Cisco campuses via Catalyst Center Assurance, LAN Automation, and native ISE/C9800 integration. Conversely, proprietary orchestration, Advantage/DNA recurring costs, and Catalyst 9k lock-in make EVPN-VXLAN or hybrid alternatives stronger when vendor independence is a board-level requirement.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Defensible Multivendor Campus Fabric RFP Scorecard',
      objectives: ['Build an unbiased weighted scoring sheet for SD-Access vs EVPN-VXLAN vs Aruba Dynamic Segmentation', 'Run a Python sensitivity check verifying how weights alter the recommendation'],
      steps: [
        'Modify the Python scorecard above for two real-world personas: (a) Cisco-heavy hospital prioritizing ISE + instant micro-segmentation, and (b) cost-sensitive university demanding multivendor leaf/access bids.',
        'List 3 POC exit-criteria tests (roaming latency, SGT/role preservation across borders, rollback speed) required before vendor selection.',
        'Write a 5-sentence executive summary stating risks and mitigations without vendor hype.'
      ]
    },
    references: [
      { label: 'Cisco SD-Access Solution Design Guide (CVD)', url: REFS.sdaCvd },
      { label: 'RFC 7432 — BGP MPLS-Based Ethernet VPN (EVPN)', url: REFS.rfc7432 },
      { label: 'RFC 8365 — Network Virtualization Overlay (NVO3) EVPN', url: REFS.rfc8365 }
    ]
  });


  // =========================================================================
  // 11. Underlay Design Goals: Routed IP Reachability, Loopback /32, ECMP, Zero Host Routes
  // =========================================================================
  addTopic(cisco, CAT, SUB_UNDERLAY, {
    id: 'sda5c4-underlay-design-goals',
    title: 'Underlay Design Goals: Routed IP Reachability, Loopback /32, ECMP & Zero Host Routes',
    level: 'Senior',
    studyTime: '2 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Define the exact architectural contract of an SD-Access underlay: fast, boring, loop-free Layer-3 reachability between switch Loopback0 RLOCs, full ECMP utilization, and zero endpoint host-route pollution.',
    tags: ['SD-Access Underlay', 'ECMP', 'Loopback0', 'RLOC', 'Routed Access', 'RIB Hygiene'],
    overview: 'The **#1 golden rule** of any overlay fabric is: **keep the underlay painfully boring and rock-solid.** The SD-Access underlay exists for exactly **one** job—delivering resilient, high-MTU, equal-cost IP reachability between **Routing Locators (`Loopback0 /32`)** and infrastructure management servers (Catalyst Center, ISE, WLC, NTP, Syslog). End-user IP addresses and `/32` host routes **never** belong inside the underlay IGP.',
    keyConcepts: [
      { term: 'Routed Point-to-Point Uplinks (`no switchport`)', detail: 'Every inter-switch link inside the fabric underlay is a Layer-3 routed interface (`/30` or `/31` per RFC 3021)—zero STP BPDUs, zero trunk VLAN pruning errors, and fast hardware-driven ECMP hashing across parallel core/aggregation uplinks.' },
      { term: 'Tiny, Predictable Routing Table (Zero Host Routes)', detail: 'In a 200-switch Fabric Site with 15,000 endpoints, the underlay IS-IS RIB carries only **~200 `/32` Loopbacks** plus P2P link prefixes (or passive-only optimizations)—NOT 15,000 client IPs! Endpoint churn, Wi-Fi roaming, and DHCP storms cause **zero** underlay SPF recalculations.' },
      { term: 'Symmetric ECMP & Polarization Avoidance', detail: 'With VXLAN encapsulation, outer UDP source ports are hashed from inner packet 5-tuple entropy (RFC 7348), spreading flows evenly across ECMP underlay links—provided hardware CEF load-sharing uses **unique per-switch hash seeds** (`universal` / L4 port hashing) to avoid ECMP polarization.' }
    ],
    architectureDetails: [
      { term: 'Mandatory Separation of Underlay vs Overlay Addressing', title: 'Mandatory Separation of Underlay vs Overlay Addressing', detail: 'Assign a dedicated, contiguous RFC 1918 block for the underlay (e.g., `10.100.0.0/22` for Loopbacks and `10.100.4.0/22` for `/31` P2P links) completely separate from user VN pools (`10.20.0.0/16`). Security ACLs, NetFlow dashboards, and routing filters become trivial to audit when one prefix equals "fabric infrastructure" and another equals "users".' },
      { term: 'Do NOT Over-Engineer the Underlay with Policy', title: 'Do NOT Over-Engineer the Underlay with Policy', detail: 'Avoid PBR, complex route-maps, traffic-engineering redistribution, or stateful firewalls sitting **between** Edge and Border/CP nodes in the underlay! A stateful firewall in the underlay drops asymmetric ECMP VXLAN flows and shatters sub-second failover.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never redistribute BGP user VN routes or DHCP/endpoint subnets into the underlay IS-IS process. Doing so destroys overlay separation, bloats Core RIB/TCAM, and triggers campus-wide SPF storms whenever a wireless subnet flaps.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'When onboarding or changing underlay links, verify alternate ECMP path capacity (`show ip route isis <rloc>`) **before** shutting any link (`shutdown` / maintenance drain via IS-IS `overload-bit`). Restore cleanly by removing overload-bit or re-enabling the interface while verifying neighbor count returns to baseline.' }
    ],
    cliConfigs: [
      {
        title: 'Underlay Health & Zero-Host-Route Hygiene Audit (Simulated evidence)',
        label: 'Underlay Health & Zero-Host-Route Hygiene Audit (Simulated evidence)',
        platform: 'Cisco IOS-XE 17.15 (Catalyst 9500 Core/Border) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Verify compact IS-IS RIB (only /32 Loopbacks and /30-/31 P2P links)
show ip route isis summary
show ip route isis | include 10.100.0.
! Verify ZERO user VN pools (10.20.x.x) appear in global IS-IS table!
show ip route isis | include 10.20.
! Expected: empty output!

! Verify ECMP paths toward remote Edge Loopback0 RLOC
show ip cef 10.100.0.12 detail`
      },
      {
        title: 'Verify CEF Load-Sharing Algorithm for VXLAN Entropy (Simulated evidence)',
        label: 'Verify CEF Load-Sharing Algorithm for VXLAN Entropy (Simulated evidence)',
        platform: 'Cisco IOS-XE 17.15 (Catalyst 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Confirm L4-aware CEF load balancing for outer UDP 4789 ECMP paths
show ip cef summary | include load-sharing
show platform software fed switch active ip load-sharing
! Check per-interface counters to confirm balanced ECMP forwarding
show interfaces TenGigabitEthernet1/1/1 TenGigabitEthernet1/1/2 | include rate|output errors`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show ip route isis summary` lists only ~200 `/32` Loopbacks and P2P transit links; `show ip route isis | include 10.20.` returns empty (zero overlay leakage); `show ip cef 10.100.0.12 detail` displays 2+ equal-cost next-hops distributing VXLAN flows evenly across uplinks.',
    troubleshooting: [
      {
        symptom: 'One of two parallel 10G/25G underlay uplinks carries 95% of traffic while the peer link sits nearly idle',
        causes: ['Single elephant flow hashing onto one UDP source port, OR CEF load-sharing missing L4/universal hashing causing ECMP polarization across hops.', 'Asymmetric IS-IS interface metrics (e.g., manual cost edit or mismatched LAN Automation link speed metric).'],
        resolution: ['Inspect `show isis topology` and `show ip cef <rloc> detail` to confirm equal IGP metric across both links.', 'Verify `ip cef load-sharing algorithm include-ports source destination` (or platform-recommended universal hash) so VXLAN outer UDP source ports distribute cleanly.']
      },
      {
        symptom: 'Underlay IS-IS routing table suddenly spikes by thousands of routes after a Border change',
        causes: ['Accidental `redistribute bgp` or `redistribute static` inserted into `router isis`, leaking overlay VN prefixes into the global underlay table.'],
        resolution: ['Audit `show running-config | section router isis` and remove unintended redistribution immediately.', 'Confirm prefix counts drop back to baseline Loopback0 + P2P transit links and verify LISP/VXLAN sessions remain stable.']
      }
    ],
    interviewQA: [
      { q: 'Why must end-user subnets and `/32` host routes NEVER be advertised into the SD-Access underlay IGP?', a: 'B1-B2: Because the overlay handles users, and keeping them out of the underlay keeps the core fast and stable. Senior Detail: In SD-Access, endpoint mobility and `/32` host tracking live exclusively inside the LISP HTDB. Advertising user/host prefixes into IS-IS causes massive SPF churn during roaming storms, expands Core FIB/TCAM usage needlessly, and destroys the failure-domain separation between underlay transport and overlay services.', difficulty: 'Senior' },
      { q: 'Why should you NEVER insert a stateful firewall between Fabric Edge and Border switches inside the underlay?', a: 'B1-B2: Switches send encrypted-like VXLAN packets over multiple parallel paths, which confuses a stateful firewall. Senior Detail: ECMP underlay forwarding routinely splits outbound and return VXLAN-GPO tunnels across different links/paths. A stateful firewall in the underlay cannot inspect inner VN/SGT flows cleanly, drops asymmetric outer UDP 4789 packets, adds latency, and eliminates line-rate convergence. Place firewalls **outside** Borders in the overlay handoff path.', difficulty: 'Principal' },
      { q: 'How does VXLAN encapsulation achieve good ECMP distribution across parallel underlay uplinks?', a: 'B1-B2: The sending switch hashes each user conversation into a different outer UDP source port so core switches spread flows evenly. Senior Detail: Per RFC 7348, the ingress VTEP hashes the inner frame’s L2/L3/L4 headers (IP/port 5-tuple) into the outer UDP source port (destination port is fixed at `4789`). Intermediate switches running L4-aware CEF load-sharing see unique UDP tuples per flow and distribute traffic cleanly across ECMP paths without reordering packets within a single TCP flow.', difficulty: 'Senior' },
      { q: 'What is the practical benefit of assigning a dedicated RFC 1918 block exclusively for underlay Loopbacks and `/31` links?', a: 'B1-B2: You can instantly tell infrastructure traffic apart from user traffic in logs, routes, and security rules. Senior Detail: Dedicated underlay addressing (e.g., `10.100.0.0/22`) enables trivial prefix-list filtering (blocking overlay leaks), clean Loopback ACL protection (`permit 10.100.0.0/22` to control planes), effortless NetFlow baseline accounting, and unambiguous troubleshooting when scanning routing tables or packet captures.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Underlay IP Allocation & ECMP Verification Checklist',
      objectives: ['Size non-overlapping underlay Loopback0 and `/31` P2P pools for a 250-switch campus', 'Validate zero overlay route leakage using read-only IOS-XE checks'],
      steps: [
        'Carve `10.100.0.0/21` into a `/23` Loopback0 pool (512 switches) and `/22` P2P transit pool (512 `/31` links per RFC 3021), reserving room for growth.',
        'Document the 4 commands verifying (a) compact IS-IS RIB, (b) zero `10.20.x.x` user pool leakage, (c) active ECMP paths, and (d) balanced interface counters.',
        'Explain how `overload-bit` drains an Intermediate switch gracefully before maintenance.'
      ]
    },
    references: [
      { label: 'Cisco SD-Access Design Guide — Underlay Network', url: REFS.sdaCvd },
      { label: 'RFC 3021 — Using 31-Bit Prefixes on IPv4 P2P Links', url: REFS.rfc3021 },
      { label: 'RFC 7348 — VXLAN UDP Source Port Entropy', url: REFS.rfc7348 }
    ]
  });

  // =========================================================================
  // 12. IS-IS Underlay Fundamentals (NET/NSAP, Level-2 Flat, P2P, Metric Wide)
  // =========================================================================
  addTopic(cisco, CAT, SUB_UNDERLAY, {
    id: 'sda5c4-underlay-isis-fundamentals',
    title: 'IS-IS Underlay Fundamentals: NET/NSAP, Flat Level-2, P2P & Wide Metrics',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Master why Cisco LAN Automation standardizes on flat Level-2 Integrated IS-IS with wide metrics and point-to-point links—and decode NSAP/NET addressing so you can audit and troubleshoot any SD-Access underlay confidently.',
    tags: ['IS-IS', 'NSAP', 'NET', 'Level-2', 'Wide Metrics', 'Point-to-Point', 'CLNS'],
    overview: 'Even if your team lives and breathes OSPF, Cisco SD-Access (and **LAN Automation**) standardizes on **Integrated IS-IS** for the campus underlay. Operating directly over **Layer-2 frames** (no IP adjacency header dependency!), IS-IS delivers rock-solid stability, clean **TLV extensibility**, effortless **IPv4+IPv6 single-topology/multi-topology support**, and simple **flat Level-2** scaling across hundreds of campus switches.',
    keyConcepts: [
      { term: 'NET / NSAP Structure (`49.0001.1010.0000.0012.00`)', detail: 'Every IS-IS router requires a unique **Network Entity Title (NET)**: `AFI` (`49` = private local), `Area ID` (`0001`), **6-byte `System ID`** (commonly zero-padded from `Loopback0`, e.g., `10.100.0.12` -> `0101.0000.0012`!), and `NSEL` (`00` = router itself). **Duplicate System IDs break the entire LSP database!**' },
      { term: 'Flat Level-2 Single-Area Design', detail: 'LAN Automation configures **`is-type level-2-only`** on every switch in the Fabric Site using one Area ID (typically `49.0001`). Eliminating Level-1/Level-2 area boundaries avoids L1/L2 default-route leaks, sub-optimal exit paths, and complex ATT-bit troubleshooting inside a single campus.' },
      { term: 'Point-to-Point (`isis network point-to-point`) & Wide Metrics', detail: 'Setting routed Ethernet uplinks to **`point-to-point`** skips **DIS (Designated IS)** election, cuts CSNP/PSNP database chatter, and halves adjacency convergence time. Enabling **`metric-style wide`** (RFC 5305, 24-bit link metric vs legacy 6-bit narrow max 63!) allows clean bandwidth-proportional metrics and modern TLVs/TE/SR compatibility.' }
    ],
    architectureDetails: [
      { term: 'Why IS-IS Beats OSPF for Automated Fabric Underlays', title: 'Why IS-IS Beats OSPF for Automated Fabric Underlays', detail: 'IS-IS separates routing protocol reachability (CLNS Layer-2 IIH frames) from IP addressing—reducing IP-change edge cases during PnP bootstrap. New address families (IPv6 underlay) plug into existing TLVs cleanly, and every router in a flat L2 domain holds a compact, identical LSP database with fewer LSA types (only LSPs/CSNPs/PSNPs) than OSPF LSAs 1–7.' },
      { term: 'Default Metric Trap (`10` on Every Link!)', title: 'Default Metric Trap (`10` on Every Link!)', detail: 'By default on Cisco IOS-XE, **every** IS-IS interface starts with metric **`10`** regardless of whether it is `1G`, `10G`, `25G`, or `100G`! If a closet has both a `10G` primary link and a `1G` backup link without explicit `isis metric` tuning or `auto-cost`, IS-IS treats them as **equal-cost** ECMP and congests the `1G` link immediately!' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Do **NOT** mix `metric-style narrow` (default legacy!) and `metric-style wide` neighbors in the same IS-IS domain—routers running mismatched metric styles cannot install each other’s prefixes properly (TLVs 2/128 vs 22/135). Always standardize `metric-style wide` globally before adding switches.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Never change `is-type` or `net` live on an active Core/Border without verifying an out-of-band console/management path—changing the **NET/System ID** tears down **all** adjacencies and resets the router’s LSPs immediately. Revert by restoring the original `net` stanza and clearing stalled sessions only if needed.' }
    ],
    cliConfigs: [
      {
        title: 'Baseline Flat Level-2 IS-IS Underlay Stanza (Simulated evidence)',
        label: 'Baseline Flat Level-2 IS-IS Underlay Stanza (Simulated evidence)',
        platform: 'Cisco IOS-XE 17.15 (Catalyst 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
router isis
 net 49.0001.0101.0000.0012.00
 domain-password <REDACTED_KEYCHAIN_SECRET>
 is-type level-2-only
 metric-style wide
 log-adjacency-changes
 passive-interface Loopback0
!
interface TenGigabitEthernet1/1/1
 description UPLINK-TO-CORE-01
 no switchport
 mtu 9100
 ip address 10.100.4.0 255.255.255.254
 ip router isis
 isis network point-to-point
 isis circuit-type level-2-only
 isis metric 10 level-2
 clns mtu 1497`
      },
      {
        title: 'IS-IS Adjacency, Wide-Metric & LSDB Audit Commands (Simulated evidence)',
        label: 'IS-IS Adjacency, Wide-Metric & LSDB Audit Commands (Simulated evidence)',
        platform: 'Cisco IOS-XE 17.15 — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show isis neighbors detail
show isis database verbose | include Metric|IP-Extended|Hostname
show clns interface TenGigabitEthernet1/1/1 | include Type|MTU|Metric
show isis topology`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show isis neighbors detail` confirms `L2` `UP` P2P adjacency (no DR/DIS election) with matching wide-metric TLVs; `show isis database verbose` displays `IP-Extended` (TLV 135) Loopback0 `/32` reachability and consistent hostname-to-System-ID mapping.',
    troubleshooting: [
      {
        symptom: 'Two switches form an IS-IS adjacency (`UP`), yet routes are missing from `show ip route isis`',
        causes: ['One switch runs `metric-style narrow` (TLV 128) while the neighbor runs `metric-style wide` (TLV 135), so SPF ignores the foreign reachability TLV.', 'Missing `ip router isis` on `Loopback0` or `passive-interface` omitted/mismatched.'],
        resolution: ['Run `show isis database verbose` and confirm both switches advertise `Extended IP Reachability` (TLV 135) under `metric-style wide`.', 'Standardize `metric-style wide` across every node in the Fabric Site and verify `Loopback0` carries `ip router isis` and `passive-interface Loopback0`.']
      },
      {
        symptom: 'IS-IS adjacency flaps constantly between `INIT` and `DOWN` or fails to elect a DIS on an Ethernet link',
        causes: ['One side configured `isis network point-to-point` while the peer remained default `broadcast` (Ethernet LAN).', 'Mismatched `clns mtu` / physical L2 MTU causing padded IIH Hellos to drop silently.'],
        resolution: ['Verify `show clns interface <if>` on **both** ends matches `Network type: point-to-point` and identical L2/CLNS MTU.', 'Apply `isis network point-to-point` on both routed switch ends and verify `show isis neighbors` stabilizes in `UP`.']
      }
    ],
    interviewQA: [
      { q: 'Decode the IS-IS NET `49.0001.0101.0000.0012.00` into its four parts and explain why Cisco pads Loopback0 into the System ID.', a: 'B1-B2: It contains a private area prefix, the area number, a unique switch ID, and a trailing `00` selector. Senior Detail: `49` = AFI (private/local address family), `0001` = Area ID, `0101.0000.0012` = 6-byte System ID (zero-padded representation of IP `10.100.0.12` -> `010.100.000.012`), and `00` = NSEL (router process itself). Encoding Loopback0 guarantees global uniqueness within the campus and lets engineers map LSPs to switch IPs instantly.', difficulty: 'Senior' },
      { q: 'Why does SD-Access configure `is-type level-2-only` instead of a classic Level-1/Level-2 area hierarchy?', a: 'B1-B2: A single flat Level-2 domain is simpler, avoids routing mistakes between areas, and easily scales to hundreds of campus switches. Senior Detail: Campus SD-Access underlays hold only Loopback `/32`s and P2P links—well within a single flat L2 LSP database (typically 100–1,000 routers). Skipping L1/L2 boundaries avoids suboptimal ATT-bit default exits, inter-area summarization traps (which break `/32` RLOC checks!), and unnecessary operational complexity.', difficulty: 'Senior' },
      { q: 'Why is `metric-style wide` mandatory in modern IS-IS underlays instead of legacy narrow metrics?', a: 'B1-B2: Legacy narrow metrics cap interface cost at 63 and lack modern protocol extensions. Senior Detail: RFC 5305 wide metrics expand link cost to 24 bits (up to ~16.7 million) and introduce TLVs 22/135 supporting traffic engineering, sub-TLVs, Segment Routing, and clean differentiation between 1G/10G/25G/100G links. Mixing narrow and wide styles breaks prefix installation even when adjacencies show `UP`.', difficulty: 'Senior' },
      { q: 'What happens if a switch has one 10G uplink and one 1G backup uplink with default IOS-XE IS-IS settings?', a: 'B1-B2: IS-IS treats both links equally and sends half the traffic down the slow 1G link! Senior Detail: Unlike OSPF’s reference bandwidth formula, IOS-XE IS-IS defaults **every** interface metric to `10` regardless of link speed. Unless you explicitly raise the 1G link metric (e.g., `isis metric 100 level-2`) or configure `auto-cost`, ECMP hashes 50% of traffic onto the 1G link, causing severe congestion and tail drops.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Lab: IS-IS NET Encoding & Wide-Metric Costing Workbook',
      objectives: ['Encode 4 Loopback0 IPs accurately into valid NET strings', 'Assign deterministic wide metrics across 1G/10G/25G/100G links'],
      steps: [
        'Convert `10.100.0.1`, `10.100.0.15`, `10.100.0.102`, and `10.100.1.254` into valid zero-padded `49.0001.xxxx.xxxx.xxxx.00` NET addresses.',
        'Define an enterprise IS-IS metric table for `100G`, `40G`, `25G`, `10G`, and `1G` links ensuring parallel equal-speed links ECMP while slower backups remain standby.',
        'Write a verification snippet checking both `point-to-point` mode and `TLV 135` wide-metric advertisements.'
      ]
    },
    references: [
      { label: 'Cisco IOS-XE 17.15 Integrated IS-IS Configuration Guide', url: REFS.iosxeIsis },
      { label: 'RFC 5305 — IS-IS Extensions for Traffic Engineering (Wide Metrics)', url: REFS.rfc5305 },
      { label: 'Cisco SD-Access Design Guide — IS-IS Underlay', url: REFS.sdaCvd }
    ]
  });

  // =========================================================================
  // 13. LAN Automation Discovery Flow, PnP, Seed/Peer Switches & /30-/31 Addressing
  // =========================================================================
  addTopic(cisco, CAT, SUB_UNDERLAY, {
    id: 'sda5c4-underlay-lan-automation',
    title: 'LAN Automation Discovery Flow, PnP, Seed/Peer Switches & /30-/31 Addressing',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Trace the exact step-by-step Cisco Catalyst Center LAN Automation bootstrap—from factory-default PnP discovery through Seed/Peer temporary DHCP relay, IS-IS peering, /31 link allocation, and stopping automation cleanly to avoid rogue discovery.',
    tags: ['LAN Automation', 'PnP', 'Seed Switch', 'Peer Switch', 'DHCP', 'IS-IS', 'Catalyst Center'],
    overview: '**LAN Automation** is Catalyst Center’s zero-touch engine that converts brand-new, **factory-default** Catalyst 9000 switches into a fully routed, MTU-9100, flat Level-2 **IS-IS underlay** automatically. Mastering every step—PnP agent, temporary Seed DHCP pool, Link-local/Loopback assignment, and `/30` or `/31` conversion—lets engineers debug stuck sessions in minutes instead of blindly restarting workflows.',
    keyConcepts: [
      { term: 'Seed Switch vs Peer Seed vs Discovered Switch', detail: 'The **Primary Seed** is already discovered/managed by Catalyst Center and connects to new factory-default switches directly (up to **2 hops** per standard LAN Automation session!). A **Peer Seed** adds active/active redundancy (`SVL` or dual standalone cores) so discovered closets build redundant ECMP uplinks automatically.' },
      { term: 'Internal PnP Bootstrap Flow', detail: '1) Catalyst Center configures a **temporary DHCP server/pool** (typically `/22`–`/24` or selected pool) + SVI/temp VLAN on the Seed, pushing Option 43 pointing to Catalyst Center IP. 2) Factory-default switches boot, pull a temp IP, and contact Catalyst Center PnP. 3) Catalyst Center provisions `Loopback0`, **MTU 9100**, **IS-IS**, and `/30` or `/31` routed P2P links—then **deletes** the temporary DHCP/SVI config when you click **Stop**!' },
      { term: 'Address Efficiency: `/31` (RFC 3021) vs `/30`', detail: 'Modern Catalyst Center releases default to **`/31` point-to-point links** (2 usable IPs per link vs 4 IPs per `/30`), cutting underlay link pool consumption in **half**—critical in large 500-switch campuses!' }
    ],
    architectureDetails: [
      { term: 'Strict "Day-0 / Factory-Default" Requirement', title: 'Strict "Day-0 / Factory-Default" Requirement', detail: 'Discovered switches **must have zero startup-config** (or `write erase` + `reload` without `vlan.dat`) so Cisco **PnP** triggers automatically! Any pre-existing hostname, AAA line, or static IP causes PnP to stay silent and stall LAN Automation at `0 devices discovered`.' },
      { term: 'Why You MUST Click "Stop" Immediately After Discovery', title: 'Why You MUST Click "Stop" Immediately After Discovery', detail: 'Leaving LAN Automation running keeps the temporary PnP/DHCP pool and open discovery config active on Seed ports! Clicking **Stop** cleanly tears down temporary SVIs/DHCP pools, locks discovered links into final routed IS-IS P2P mode, and adds switches to Catalyst Center Inventory as **Managed**—forgetting to stop leaves stale temp configs and risks accidentally wiping/claiming a misplugged switch.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never select a **production routed uplink** or trunk carrying live legacy users as a LAN Automation Seed discovery port—Catalyst Center temporarily modifies port configs during bootstrap and can isolate active VLANs! Always designate explicit unused Seed ports or run inside an approved greenfield build window.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'If a LAN Automation session stalls mid-way: (1) capture the Catalyst Center task log + Seed `show run | section dhcp|Vlan`, (2) **Stop** the session cleanly in the UI to roll back temporary Seed configs, (3) console into the stuck Day-0 switch to check `show pnp trace` / `show ip interface brief` before re-erasing and retrying.' }
    ],
    cliConfigs: [
      {
        title: 'Inspect Seed Switch Temporary DHCP & Option 43 State (Simulated evidence)',
        label: 'Inspect Seed Switch Temporary DHCP & Option 43 State (Simulated evidence)',
        platform: 'Cisco IOS-XE 17.15 (Catalyst 9500 Primary Seed) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Verify Seed switch has reachability to Catalyst Center (192.0.2.10) via Loopback0
ping 192.0.2.10 source loopback0 repeat 3
! During ACTIVE LAN Automation session only: verify temp DHCP pool & Option 43
show running-config | section ip dhcp pool
show ip dhcp binding
! After clicking STOP: confirm temp pool removed & P2P /31 links active!
show ip interface brief | include 10.100.4.
show isis neighbors`
      },
      {
        title: 'Factory-Default Switch PnP Discovery Triage (Simulated evidence)',
        label: 'Factory-Default Switch PnP Discovery Triage (Simulated evidence)',
        platform: 'Cisco IOS-XE 17.15 (Console on Day-0 Catalyst 9300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Verify zero startup-config and check PnP agent state
show startup-config
show pnp profile
show pnp tasks
show ip interface brief | include up
! Confirm Option 43 IP matches Catalyst Center VIP (192.0.2.10)
show dhcp lease | include Server|Option`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): While active, `show ip dhcp binding` lists newly booted switches receiving temporary IPs with Option 43 pointing to Catalyst Center (`192.0.2.10`); after clicking **Stop**, temp DHCP bindings disappear, uplinks transition to `10.100.4.x/31` routed P2P links with `mtu 9100`, and `show isis neighbors` reports `UP`.',
    troubleshooting: [
      {
        symptom: 'LAN Automation stays stuck at "0 devices discovered" despite cabling 10 new Catalyst 9300 switches to the Seed',
        causes: ['Switches were previously staged/configured (not factory-default), disabling automatic PnP boot.', 'IP address pool lacks free addresses, Option 43 unreachable (firewall/ACL blocking TCP/443 or TCP/80 to Catalyst Center from temp pool), or wrong Seed ports selected.'],
        resolution: ['Console into one switch: verify `show startup-config` is empty (`PnP` active) and check `show ip interface brief` for a temp DHCP lease.', 'Confirm firewall allows `TCP/80` & `TCP/443` from the LAN Automation IP Pool directly to Catalyst Center VIP (`192.0.2.10`).']
      },
      {
        symptom: 'LAN Automation discovers switches cleanly, but after clicking Stop one uplink fails to form IS-IS adjacency',
        causes: ['One discovered link was connected to a **Peer** fiber pair with asymmetric polarity/low optical Rx or exceeded 2-hop depth.', 'Partial Catalyst Center task timeout left one end in temp VLAN mode while the other converted to L3 `/31`.'],
        resolution: ['Inspect `show interfaces <if> status`, `show interfaces <if> transceiver`, and compare `show run interface <if>` on both ends.', 'Clean up the stranded config carefully or re-run a targeted single-link LAN Automation / manual L3 IS-IS P2P parity fix matching the adjacent links.']
      }
    ],
    interviewQA: [
      { q: 'Walk through the high-level steps Cisco Catalyst Center LAN Automation performs to turn factory-default switches into an IS-IS underlay.', a: 'B1-B2: It sets up a temporary DHCP server on a Seed switch, lets new switches download their settings automatically via PnP, and then turns those links into permanent routed IS-IS links. Senior Detail: (1) Seed gets a temp DHCP pool + Option 43 pointing to Catalyst Center. (2) Day-0 switches boot, receive temp IPs, and register with PnP over HTTPS. (3) Catalyst Center pushes `Loopback0`, hostname, credentials, MTU 9100, and IS-IS. (4) Stopping the session removes the temp DHCP pool and flips connecting ports into `/30` or `/31` routed P2P IS-IS links.', difficulty: 'Senior' },
      { q: 'Why must newly cabled switches be strictly factory-default (no startup-config) for LAN Automation?', a: 'B1-B2: Because Cisco Plug and Play (PnP) only starts automatically on a blank switch. Senior Detail: If a switch carries an old `startup-config`, AAA block, or static VLAN/IP config, the PnP Discovery Agent does not send DHCP Option 43/60 requests or honor Catalyst Center claiming templates. Erasing both `startup-config` and `vlan.dat` (then reloading) restores Day-0 state.', difficulty: 'Senior' },
      { q: 'What is the operational risk of forgetting to click "Stop" after a LAN Automation session finishes discovering switches?', a: 'B1-B2: It leaves temporary DHCP discovery settings live on the Seed switch. Senior Detail: An active LAN Automation session keeps temporary discovery SVIs/DHCP pools open on designated interfaces—leaving unused configs, failing compliance checks, preventing final P2P cleanup on some links, and risking accidental claiming or outage if a technician plugs another blank switch into a Seed port later.', difficulty: 'Senior' },
      { q: 'Why does LAN Automation prefer `/31` subnets over `/30` for point-to-point switch uplinks?', a: 'B1-B2: `/31` saves half the IP addresses on every link between two switches. Senior Detail: Per RFC 3021, a `/31` uses both addresses (no wasted network or broadcast address), requiring only 2 IPs per link instead of 4—halving underlay pool exhaustion on large multi-building campuses with hundreds of parallel routed uplinks.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Pre-Flight Checklist for a Dual-Seed LAN Automation Wave',
      objectives: ['Prevent all top-5 LAN Automation stalls before touching hardware', 'Calculate exact `/24` or `/22` pool sizing for 60 switches + 120 uplinks'],
      steps: [
        'Calculate exact IP demand for 60 new Edge switches: 60 `Loopback0 /32` + 120 P2P links using `/31` vs `/30`.',
        'List the 5 firewall ports/reachability tests between the LAN Automation pool and Catalyst Center VIP (`TCP/80`, `TCP/443`, `UDP/67-68`, `ICMP`, `NTP UDP/123`).',
        'Write a crisp Stop-and-Verify procedure confirming temporary DHCP pools are deleted cleanly.'
      ]
    },
    references: [
      { label: 'Cisco Catalyst Center — Automate Underlay Network (LAN Automation)', url: REFS.catcLanAuto },
      { label: 'Cisco Catalyst Center 2.3.7 User Guide', url: REFS.catcUg },
      { label: 'RFC 3021 — 31-Bit Prefixes for Point-to-Point Links', url: REFS.rfc3021 }
    ]
  });

  // =========================================================================
  // 14. Manual / Brownfield Underlay vs LAN Automation
  // =========================================================================
  addTopic(cisco, CAT, SUB_UNDERLAY, {
    id: 'sda5c4-underlay-manual-vs-lanauto',
    title: 'Manual & Brownfield Underlay vs LAN Automation: Selection Criteria & Drift Pitfalls',
    level: 'Senior',
    studyTime: '2 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Choose objectively between LAN Automation (greenfield) and manual/automated CLI brownfield underlays (OSPF/EIGRP/IS-IS), recognizing configuration-drift traps and coexistence requirements.',
    tags: ['Brownfield', 'Manual Underlay', 'LAN Automation', 'OSPF', 'EIGRP', 'IS-IS', 'Config Drift'],
    overview: 'Not every enterprise can wipe 150 production closets to factory-default! Cisco SD-Access **supports any routed IP underlay** (IS-IS, OSPF, EIGRP, or even BGP) as long as **every Loopback0 `/32` is reachable with jumbo MTU 9100**. Deciding between **LAN Automation** and a **Manual/Brownfield underlay** comes down to outage tolerance, existing IGP standardization, and strict template drift control.',
    keyConcepts: [
      { term: 'When LAN Automation Wins', detail: 'Greenfield buildings, full hardware refresh waves (swapping old Catalyst 3850/4500 for blank C9300/9500), and teams lacking mature Ansible/Terraform underlay pipelines. Minimal manual typos, consistent `mtu 9100`, uniform IS-IS wide metrics, and instant Catalyst Center inventory onboarding.' },
      { term: 'When Manual / Brownfield Underlay Wins', detail: 'Live hospitals/factories that **cannot wipe configs**, campuses standardized strictly on **OSPF** (or existing routed-access EIGRP/BGP), non-Cisco intermediate cores in the transit path, or strict NetDevOps/GitOps shops templating configs via **Ansible/Nornir/Python** rather than GUI wizards.' },
      { term: 'The Hybrid Drift Trap', detail: 'Starting a campus with LAN Automation, then hand-adding 15 closets via copy-pasted CLI later (different NET format, missing `passive-interface`, missing `mtu 9100`, or narrow vs wide metrics) creates **silent inconsistencies** that blow up months later during ISSU upgrades or BFD tuning.' }
    ],
    architectureDetails: [
      { term: 'Supported Non-IS-IS Brownfield IGPs', title: 'Supported Non-IS-IS Brownfield IGPs', detail: 'SD-Access overlay (LISP/VXLAN) is **completely agnostic** to whether Loopback0 `/32`s are exchanged via **IS-IS, OSPF Area 0, or EIGRP**—provided there are **no summarization traps** hiding `/32` RLOCs, **all** routed interfaces carry jumbo MTU (`9100`), and convergence meets business SLAs (BFD enabled!).' },
      { term: 'Template / GitOps Discipline for Manual Underlays', title: 'Template / GitOps Discipline for Manual Underlays', detail: 'If building a manual underlay, **never** type configs ad hoc! Generate every switch stanza from a single **Jinja2 / NetBox / Catalyst Center Day-N CLI template** enforcing identical `Loopback0`, P2P `/31`, `mtu 9100`, `metric-style wide` (or OSPF ref-bandwidth), BFD timers, and AAA/NTP/Syslog.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never mix **OSPF** and **IS-IS** inside the same Fabric Site underlay with mutual redistribution unless executing a temporary, time-boxed migration! Two-way IGP redistribution adds AD/loop risks and unpredictable ECMP metrics—keep one clean IGP per Fabric Site.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'For brownfield OSPF-to-IS-IS migrations, run **parallel ships-in-the-night**: bring up IS-IS alongside OSPF first (leaving OSPF at lower AD `110` vs IS-IS `115`!), validate identical `Loopback0` route tables via Python diff, then adjust AD or remove OSPF per-switch—allowing instant fallback simply by restoring OSPF preference.' }
    ],
    cliConfigs: [
      {
        title: 'Brownfield OSPF vs IS-IS Administrative Distance Audit (Simulated evidence)',
        label: 'Brownfield OSPF vs IS-IS Administrative Distance Audit (Simulated evidence)',
        platform: 'Cisco IOS-XE 17.15 (Brownfield Core) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Verify active IGP source and AD for remote Loopback0 RLOCs during coexistence
show ip route 10.100.0.12
! Default IOS-XE AD: OSPF=110 (wins during ships-in-the-night), IS-IS=115
show ip ospf neighbor
show isis neighbors
! Check for unwanted mutual redistribution inside either routing process
show running-config | section router ospf|router isis | include redistribute`
      },
      {
        title: 'Automated Drift Check: Verify MTU & P2P Mode Parity (Simulated evidence)',
        label: 'Automated Drift Check: Verify MTU & P2P Mode Parity (Simulated evidence)',
        platform: 'Cisco IOS-XE 17.15 (Read-Only Compliance Audit) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Flag any routed link missing MTU 9100 or running non-P2P IS-IS mode
show interfaces | include is up, line protocol|MTU
show clns interface | include line protocol|Network type|MTU
! Cross-check Catalyst Center Inventory Reachability & Managed state
show run | include ^hostname|ip router isis|system mtu`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): During ships-in-the-night migration, `show ip route 10.100.0.12` shows OSPF (`110`) preferred while `show isis neighbors` confirms parallel `UP` L2 adjacencies with zero redistribution. Drift audit confirms `MTU 9100` and `point-to-point` on every routed link.',
    comparisonTable: {
      title: 'LAN Automation vs Manual / GitOps Brownfield Underlay',
      headers: ['Criterion', 'Catalyst Center LAN Automation', 'Manual / GitOps Brownfield Underlay'],
      rows: [
        ['Requires Blank Switch?', 'Yes (Factory-default PnP)', 'No (Preserves existing config)'],
        ['IGP Options', 'IS-IS Level-2 only', 'IS-IS, OSPF, EIGRP, or BGP'],
        ['Typical Best Use', 'Greenfield buildings & rip-and-replace', 'Live 24×7 brownfield / non-Cisco cores'],
        ['Drift Risk', 'Low (if used exclusively)', 'High if CLI typed ad hoc (Low w/ GitOps)'],
        ['2-Hop / Seed Prep', 'Yes (Seed + Peer + Temp DHCP)', 'No (direct SSH/NETCONF push)']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Manual brownfield switch added to Fabric fails LISP session setup despite ping succeeding to Catalyst Center',
        causes: ['Manual CLI omitted `passive-interface Loopback0` or `ip router isis`/`ip ospf area 0` on `Loopback0`.', 'Manual underlay used `/24` summarization hiding individual `/32` RLOCs from remote Edges.'],
        resolution: ['Run `ping <cp-rloc> source loopback0` and `traceroute <cp-rloc> source loopback0` from the new Edge switch.', 'Ensure `Loopback0` is advertised as a `/32` inside the IGP with no area/border summarization hiding it.']
      },
      {
        symptom: 'After mixing LAN Automation and manual CLI switches, 3 closets experience intermittent 15-second drops or MTU blackholes',
        causes: ['Hand-built manual links missed `mtu 9100`, `isis network point-to-point`, or `metric-style wide`.', 'Duplicate NET System ID pasted accidentally from another closet’s notepad template!'],
        resolution: ['Compare `show isis database` System IDs for duplicates and audit every link’s `show clns interface` against the golden LAN Automation baseline.', 'Standardize remediation through Catalyst Center Compliance templates or GitOps automation—ban manual notepad copy-paste.']
      }
    ],
    interviewQA: [
      { q: 'Is IS-IS strictly mandatory for Cisco SD-Access, or can you run OSPF/EIGRP in a brownfield underlay?', a: 'B1-B2: IS-IS is only mandatory if you use LAN Automation; brownfield campuses can use OSPF, EIGRP, or BGP too. Senior Detail: LISP and VXLAN-GPO simply require **Loopback0 `/32` IP reachability** and **jumbo MTU (~1550+/9100)** between Fabric nodes. If an existing 24×7 campus already runs clean OSPF Area 0 with BFD and MTU 9100, reusing OSPF avoids risky IGP churn—just remember Catalyst Center LAN Automation itself exclusively automates IS-IS.', difficulty: 'Senior' },
      { q: 'How do you safely migrate an existing campus underlay from OSPF to IS-IS without dropping live traffic?', a: 'B1-B2: Run both routing protocols side by side first, verify they match, and only then switch over and remove OSPF. Senior Detail: Because IOS-XE default Administrative Distance prefers OSPF (`110`) over IS-IS (`115`), you can enable flat Level-2 IS-IS (`ships-in-the-night`) across all switches with **zero** traffic shift and zero redistribution. After verifying identical `/32` topology/ECMP parity and MTU, lower IS-IS AD (or raise OSPF AD) per-change window with instant rollback if anomalies appear.', difficulty: 'Principal' },
      { q: 'What is the #1 danger of mixing LAN Automation for Wave 1 with copy-pasted manual CLI for Wave 2?', a: 'B1-B2: Small human typos create hidden mismatches that break routing or large packets later. Senior Detail: Manual CLI drifts routinely drop `mtu 9100`, omit `isis network point-to-point`, mismatch `metric-style wide`, forget `passive-interface`, or clone duplicate NET System IDs. If manual provisioning is unavoidable, render configs strictly from parameterized Jinja2/GitOps templates matching the LAN Automation baseline.', difficulty: 'Senior' },
      { q: 'Name two situations where LAN Automation is the WRONG tool.', a: 'B1-B2: When switches cannot be factory-reset, or when non-Cisco routers sit in the middle of the campus core. Senior Detail: LAN Automation requires Day-0 Cisco Catalyst switches reachable within standard Seed/Peer topologies (typically 2 hops per wave) using temporary PnP DHCP. Live production brownfield switches or mixed Arista/Juniper/Aruba cores cannot execute Catalyst Center PnP underlay automation.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Greenfield vs Brownfield Underlay Decision & Ships-in-the-Night Plan',
      objectives: ['Choose LAN Automation vs Manual/GitOps IGP objectively', 'Draft a zero-redistribution OSPF-to-IS-IS coexistence check'],
      steps: [
        'Evaluate 2 scenarios: (a) new 8-floor HQ tower with blank C9300/C9500 boxes, (b) live hospital running OSPF Area 0 on C9400/C9600 with 99.99% uptime SLA.',
        'For scenario (b), write the exact AD comparison (`110` vs `115`) confirming IS-IS won’t hijack traffic while being deployed.',
        'List 6 mandatory parameters any GitOps Jinja2 manual underlay template must enforce.'
      ]
    },
    references: [
      { label: 'Cisco SD-Access Design Guide — Brownfield & Manual Underlay', url: REFS.sdaCvd },
      { label: 'Cisco Catalyst Center — LAN Automation Guide', url: REFS.catcLanAuto },
      { label: 'Cisco IOS-XE 17.15 IS-IS Configuration Guide', url: REFS.iosxeIsis }
    ]
  });

  // =========================================================================
  // 15. Underlay MTU 9100 End-to-End Engineering, L2 vs L3 Mismatches & Verification
  // =========================================================================
  addTopic(cisco, CAT, SUB_UNDERLAY, {
    id: 'sda5c4-underlay-mtu-9100',
    title: 'Underlay MTU 9100 End-to-End Engineering: L2 vs L3 Mismatches & Verification',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Calculate exact VXLAN-GPO (+ optional IPsec/MACsec) packet overhead, configure consistent L2 and L3 jumbo MTU 9100 across every Catalyst 9000 hop, and detect silent MTU blackholes rapidly.',
    tags: ['MTU 9100', 'VXLAN Overhead', 'Jumbo Frames', 'DF-bit', 'PMTUD', 'CLNS MTU'],
    overview: 'A single **1500-byte** bottleneck link inside an SD-Access underlay produces the most frustrating failure in enterprise networking: **ICMP pings (`64 bytes`), DNS, and SSH succeed, while HTTPS, SMB, RDP, and TLS handshakes freeze completely!** Because **VXLAN-GPO** wraps the user’s entire Ethernet frame inside an outer UDP/IP header (+50 bytes min, **+54 bytes** with 802.1Q, more with IPsec/MACsec), Cisco standardizes on **`MTU 9100`** end-to-end across every routed underlay interface.',
    keyConcepts: [
      { term: 'Exact VXLAN-GPO Byte Overhead Breakdown', detail: 'Inner standard payload: `1500B` IP + `14B` Ethernet = `1514B`. **Outer VXLAN-GPO adds `+50 bytes`**: Outer Ethernet (`14B`, or `18B` w/ 802.1Q) + Outer IPv4 (`20B`) + Outer UDP (`8B`) + VXLAN-GPO header (`8B`) = **`1550B` IP MTU** (minimum!) or **`1564–1568B` L2 frame**. Adding **IPv6 underlay (+20B)** or **MACsec (+32B)** or **IPsec (+~50–70B)** pushes minimum further! Setting **`9100`** provides generous headroom.' },
      { term: 'L2 `system mtu` vs L3 `ip mtu` vs `mtu` vs `clns mtu`', detail: 'On Catalyst 9000 IOS-XE: `system mtu 9100` sets the **switch-wide L2 frame max** (requires reload on some legacy platforms; dynamic on modern Cat9k!). Interface `mtu 9100` sets the **physical/L3 interface MTU**, `ip mtu` sets IPv4-only MTU (defaults to interface MTU), and **`clns mtu`** governs IS-IS Hello padding (`<= 1497` standard, matching peer).' },
      { term: 'Why Path MTU Discovery (PMTUD) Often Fails', detail: 'Hosts send TCP packets with **DF=1**. When an undersized `1500B` link drops the `1550B` VXLAN packet, intermediate routers send ICMP "Fragmentation Needed" back to the **outer VTEP Loopback0**, NOT reliably to the inner user endpoint—and firewalls frequently drop ICMP Type 3 Code 4 anyway, creating a permanent silent blackhole!' }
    ],
    architectureDetails: [
      { term: 'Every Single Hop Counts (Including Patch/Fiber Media!)', title: 'Every Single Hop Counts (Including Patch/Fiber Media!)', detail: 'One overlooked optical DWDM mux, leased dark-fiber carrier NID, Intermediate switch port-channel, or inline TAP configured at `1500` or `1522` bytes breaks VXLAN transit across that ECMP path **only for flows hashed onto that bad link**—creating baffling intermittent timeouts!' },
      { term: 'Why 9100 Specifically (Not 9000 or 9216)?', title: 'Why 9100 Specifically (Not 9000 or 9216)?', detail: 'Different switch ASICs and optical platforms cap max frames slightly differently (e.g., `9000` IP, `9198` or `9216` L2). Cisco Catalyst Center standardizes on **`9100`** because it leaves clean overhead room for L2/dot1q/VXLAN/MPLS/MACsec headers across every Catalyst 9000 family without bumping into `9216` platform ceilings.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Test jumbo frames with **`df-bit` AND exact size** (`size 1600`, `size 9000` or `9100` matching L3 IP MTU)! Note that raising `system mtu` on older Catalyst platforms or changing OSPF/IS-IS MTU settings can reset adjacencies if peers mismatch. Verify **both** directions symmetrically.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Before altering `mtu` on an active routed link in a live campus, inspect `show isis neighbors` and `show ip ospf neighbor` (remember OSPF strictly enforces MTU matching during ExStart!). If an adjacency stalls, revert `mtu` on both ends immediately or use `ip ospf mtu-ignore` ONLY as a short emergency diagnostic (never permanent!).' }
    ],
    cliConfigs: [
      {
        title: 'Underlay MTU 9100 Configuration & Verification (Simulated evidence)',
        label: 'Underlay MTU 9100 Configuration & Verification (Simulated evidence)',
        platform: 'Cisco IOS-XE 17.15 (Catalyst 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Verify system-wide L2 MTU and routed L3 uplink MTU
show system mtu
show interfaces TenGigabitEthernet1/1/1 | include MTU
show ip interface TenGigabitEthernet1/1/1 | include MTU
show clns interface TenGigabitEthernet1/1/1 | include MTU

! Configure jumbo MTU on underlay P2P interface
interface TenGigabitEthernet1/1/1
 mtu 9100
 ip mtu 9100`
      },
      {
        title: 'Active DF-Bit Jumbo Probe Test Between RLOCs (Simulated evidence)',
        label: 'Active DF-Bit Jumbo Probe Test Between RLOCs (Simulated evidence)',
        platform: 'Cisco IOS-XE 17.15 (Edge-1 -> Edge-2 / Border) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Step 1: Test minimum VXLAN-GPO clearance (1550B IP payload w/ DF-bit!)
ping 10.100.0.12 source loopback0 size 1550 df-bit repeat 5
! Step 2: Test full jumbo 9000B / 9100B clearance
ping 10.100.0.12 source loopback0 size 9000 df-bit repeat 5
! Note: repeat across ALL ECMP paths (multiple source IPs / traceroute checks)!
traceroute 10.100.0.12 source loopback0`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show system mtu` and `show interfaces ... | include MTU` both report `9100`; `ping 10.100.0.12 source loopback0 size 1550 df-bit` and `size 9000 df-bit` return `!!!!! (100% success)`. Any `M` or `.` output pinpoints an exact MTU blackhole on that ECMP hop!',
    troubleshooting: [
      {
        symptom: 'Users can ping servers and browse small HTTP pages, yet large HTTPS downloads, TLS 1.3 certs, and SMB copies stall randomly for ~50% of users',
        causes: ['One of two ECMP underlay uplinks (or a metro carrier NID) sits at `MTU 1500` instead of `9100`, dropping VXLAN-GPO packets >1450B inner payload.', 'Firewall drops ICMP Fragmentation Needed messages preventing PMTUD fallback.'],
        resolution: ['Run `ping <remote-rloc> source loopback0 size 1600 df-bit` across **each** individual next-hop / shut suspect ECMP link temporarily in a window to isolate.', 'Fix `mtu 9100` on **both** ends of the offending link and re-test `size 9000 df-bit` cleanly.']
      },
      {
        symptom: 'IS-IS neighbor stays stuck in `INIT` after raising interface `mtu 9100` on one side of a link',
        causes: ['IS-IS pads IIH Hellos to the full interface MTU (`hello-padding` enabled by default!). One end sends `9100B` Hellos that the `1500B` peer drops silently!'],
        resolution: ['Check `show interfaces <if> | include giants|MTU` on the `1500B` peer.', 'Set identical `mtu 9100` (and verify `clns mtu` consistency) on **both** sides of the P2P link.']
      }
    ],
    interviewQA: [
      { q: 'Why does a 1500-byte underlay link silently break HTTPS/SMB while ping works in Cisco SD-Access?', a: 'B1-B2: VXLAN adds extra wrapper bytes to every packet, so full-size user packets exceed 1500 bytes and get dropped. Senior Detail: VXLAN-GPO adds `+50 bytes` (`14B` eth + `20B` IPv4 + `8B` UDP + `8B` VXLAN-GPO), pushing a `1500B` inner IP packet to `1550B` IP (`1564–1568B` L2 frame). Small pings (`64–100B`) pass effortlessly, whereas `DF=1` TLS/SMB packets drop silently because ICMP Fragmentation Needed goes to the outer VTEP (or gets dropped by firewalls), never reaching the client cleanly.', difficulty: 'Senior' },
      { q: 'Calculate the minimum outer IP MTU required for a 1500-byte inner IPv4 packet carried over VXLAN-GPO + IPv4 underlay + MACsec.', a: 'B1-B2: Start at 1500 and add VXLAN, outer IP/UDP, inner Ethernet, and MACsec headers. Senior Detail: Inner IP (`1500B`) + Inner Ethernet (`14B`) + VXLAN-GPO (`8B`) + Outer UDP (`8B`) + Outer IPv4 (`20B`) = `1550B` outer IP MTU. Adding MACsec (`+32B` SecTAG/ICV) brings it to **`1582B`** minimum (plus `+4B` per 802.1Q tag). Setting **`MTU 9100`** covers VXLAN, IPv6 underlay (+20B), IPsec, and dot1q safely with massive margin.', difficulty: 'Principal' },
      { q: 'Why can an MTU mismatch on only ONE of two ECMP links feel like a "random ghost bug"?', a: 'B1-B2: Half the user flows take the good link and work, while the other half take the bad link and hang! Senior Detail: VXLAN outer UDP source-port hashing deterministically maps some user TCP 5-tuples onto Link A (`9100B` OK) and others onto Link B (`1500B` drops!). Reconnecting a browser changes the client ephemeral port, sometimes flipping the user to the healthy link—making engineers falsely blame the application server.', difficulty: 'Principal' },
      { q: 'Why does changing an interface to `mtu 9100` on only one side break an IS-IS adjacency immediately?', a: 'B1-B2: Because IS-IS pads its Hello packets up to the full interface MTU to catch mismatches on purpose. Senior Detail: Default IOS-XE IS-IS `hello-padding` fills IIH frames to the link MTU (`clns mtu`, up to `1497` or full L2 depending on config). If one side exceeds the peer’s physical L2 receive MTU, the peer drops the Hellos as giants/oversized frames—preventing a broken adjacency from passing traffic before MTU is aligned.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: End-to-End Jumbo MTU Calculation & ECMP Blackhole Hunt',
      objectives: ['Compute exact overhead for IPv4 vs IPv6 underlay + VXLAN-GPO + MACsec', 'Prove full-path MTU clearance with DF-bit ping tests'],
      steps: [
        'Tabulate minimum L3 IP MTU and L2 frame MTU for: (a) IPv4 + VXLAN-GPO, (b) IPv6 + VXLAN-GPO, (c) IPv4 + VXLAN-GPO + 802.1Q + MACsec.',
        'Describe how to isolate a `1500B` link sitting inside a 4-way ECMP core without impacting users outside a brief test.',
        'Document the exact IOS-XE commands checking `system mtu`, interface `mtu`, `ip mtu`, and `clns mtu`.'
      ]
    },
    references: [
      { label: 'Cisco SD-Access Design Guide — Underlay MTU', url: REFS.sdaCvd },
      { label: 'RFC 7348 — VXLAN Encapsulation Overhead', url: REFS.rfc7348 },
      { label: 'Cisco IOS-XE 17.15 IS-IS Configuration Guide', url: REFS.iosxeIsis }
    ]
  });

  // =========================================================================
  // 16. BFD for IS-IS Underlay Fast Convergence & Timer Tuning
  // =========================================================================
  addTopic(cisco, CAT, SUB_UNDERLAY, {
    id: 'sda5c4-underlay-bfd-tuning',
    title: 'BFD for IS-IS Underlay Fast Convergence & Timer Tuning Without CPU Storms',
    level: 'Principal',
    studyTime: '2 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Accelerate SD-Access underlay failover from multi-second IS-IS Hello timeouts to predictable sub-second convergence using BFD (RFC 5880)—without inducing CPU storms or false-positive route flaps during ISSU or microbursts.',
    tags: ['BFD', 'IS-IS', 'Fast Convergence', 'RFC 5880', 'Async vs Echo', 'CoPP'],
    overview: 'Even when an optical transceiver drops silently (unidirectional fiber cut or intermediate media converter hiding LOS), default IS-IS Hello timers (`10s` hello / `30s` hold) take **up to 30 seconds** to remove a dead next-hop! **Bidirectional Forwarding Detection (BFD, RFC 5880)** decouples rapid failure detection from the routing protocol, letting a single lightweight hardware/offloaded session trigger immediate IS-IS teardown across parallel ECMP paths.',
    keyConcepts: [
      { term: 'Default IS-IS vs Tuned BFD Convergence Math', detail: 'IS-IS default hold = `30s` (or `fast-hello` 1s). With **BFD `interval 250 min_rx 250 multiplier 3`** (a safe campus starting point!), detection time is `250 ms × 3 = 750 ms`! Ultra-aggressive `50 ms × 3 = 150 ms` is feasible on hardware-offloaded core links—but risks **false flaps** on CPU-busy access stacks or software-switched BFD platforms.' },
      { term: 'BFD Echo Mode vs Asynchronous Mode', detail: '**Echo mode** loops probes straight back through the neighbor’s forwarding plane (data plane!)—lowest CPU overhead when supported, verifying hardware forwarding health. **Async mode** exchanges periodic control packets between BFD state machines (`UDP/3784`). Note: **verify exact Catalyst 9000 IOS-XE offload & Echo caveats** before enabling!' },
      { term: 'Dampening & Fast-Reroute Synergy', detail: 'Combining BFD with **IS-IS SPF/LSP throttle timers** (`prc-interval`, `spf-interval`, `lsp-gen-interval`) and optional **TI-LFA / IP FRR (Remote LFA)** prevents micro-flapping links from thrashing the FIB while achieving sub-second blackhole recovery.' }
    ],
    architectureDetails: [
      { term: 'Hardware Offload vs Software CPU Punt Danger', title: 'Hardware Offload vs Software CPU Punt Danger', detail: 'If a switch runs BFD in **software (`IOSd` punt)** instead of ASIC hardware offload, **one** heavy CPU spike (SNMP walk, debug command, AAA burst, BGP table update) stalls BFD replies for 3 intervals -> **false-positive adjacency drop** -> campus-wide ECMP re-convergence -> even higher CPU spike (cascading **CPU storm**!).' },
      { term: 'Protect BFD in Control Plane Policing (CoPP)', title: 'Protect BFD in Control Plane Policing (CoPP)', detail: 'BFD control frames (`UDP/3784`, Echo `UDP/3785`) share the CPU queue with other control traffic when punted. Always assign BFD to the **highest-priority CoPP class** (never drop alongside SNMP/ICMP/bulk telnet) and verify zero CoPP drops on `show policy-map control-plane`!' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never copy-paste `interval 50 min_rx 50 multiplier 3` blindly onto every Catalyst 9200/9300 StackWise access closet or across dark-fiber DWDM rings with `5–20 ms` jitter! Always start conservatively (`250 ms × 3` or `300 ms × 3` = `750–900 ms`), verify **actual jitter + CoPP drops** for 2 weeks, and tighten only if SLAs (VoIP/OT) genuinely demand faster failover.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'If BFD triggers false flaps after activation, remove BFD non-disruptively **per-interface** (`no isis bfd`) or disable `no bfd all-interfaces` inside `router isis`—IS-IS adjacencies remain **UP** using normal Hello timers immediately with zero traffic blackout while root cause (CPU/optics/CoPP) is analyzed.' }
    ],
    cliConfigs: [
      {
        title: 'Conservative Campus BFD for IS-IS Stanza (Simulated evidence)',
        label: 'Conservative Campus BFD for IS-IS Stanza (Simulated evidence)',
        platform: 'Cisco IOS-XE 17.15 (Catalyst 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
router isis
 bfd all-interfaces
 fast-flood 10
 spf-interval 5 50 200
 prc-interval 5 50 200
 lsp-gen-interval 5 50 200
!
interface TenGigabitEthernet1/1/1
 no switchport
 mtu 9100
 bfd interval 250 min_rx 250 multiplier 3
 isis network point-to-point
 isis bfd
! Optional: disable echo if platform/security policy prefers pure async
! no bfd echo`
      },
      {
        title: 'BFD Session Health, Hardware Offload & Flap Counter Audit (Simulated evidence)',
        label: 'BFD Session Health, Hardware Offload & Flap Counter Audit (Simulated evidence)',
        platform: 'Cisco IOS-XE 17.15 — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show bfd neighbors details | include NeighAddr|State|Detect|Interval|Uptime|RH
show bfd summary
show isis neighbors detail | include BFD|State|Holdtime
show policy-map control-plane input | include BFD|dropped`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show bfd neighbors details` confirms `State: Up`, negotiated `Interval: 250 ms`, `Detect Time: 750 ms` (`multiplier 3`), stable multi-week `Uptime` (zero flaps!), and `show policy-map control-plane` shows **0 dropped packets** in the BFD/routing class.',
    troubleshooting: [
      {
        symptom: 'BFD sessions bounce repeatedly during routine SNMP polling, config saves, or Catalyst Center Assurance sweeps',
        causes: ['Timers set far too aggressively (`50 ms × 3`) on software-punted BFD control plane.', 'CoPP throttling or queueing BFD alongside bulk management traffic.'],
        resolution: ['Relax timers immediately to `bfd interval 250 min_rx 250 multiplier 3` (or `300 × 3`), verify `show bfd neighbors details` stabilizes, and move BFD into a dedicated high-priority CoPP class.', 'Investigate high CPU contributors with `show processes cpu sorted`.']
      },
      {
        symptom: 'IS-IS adjacency is `UP`, but `show bfd neighbors` shows `State: Down` or missing session',
        causes: ['One side enabled `isis bfd` without the peer supporting/enabling it (note: `bfd all-interfaces` may NOT tear down IS-IS depending on `strict` mode!).', 'Interface ACL or uRPF blocking `UDP/3784` (control) / `UDP/3785` (echo).'],
        resolution: ['Verify `show clns interface <if> | include BFD` on **both** neighbors and inspect interface ACL hit counters for `UDP/3784-3785`.', 'Confirm BFD timers and Echo mode compatibility match on both ends.']
      }
    ],
    interviewQA: [
      { q: 'Why does Cisco SD-Access pair BFD with IS-IS even when fiber links support Carrier-Delay / LOS detection?', a: 'B1-B2: Because a link can stay "physically up" even when data stops passing across an intermediate box or dirty fiber. Senior Detail: Unidirectional fiber breaks, silent optical transceiver hangs, L2 media converters, or metro DWDM failures mask physical Link-Down/LOS signals. Without BFD, IS-IS waits up to `30s` (default holdtime) to drop the dead next-hop; BFD detects data/control forwarding loss in `<1 second` regardless of physical carrier state.', difficulty: 'Senior' },
      { q: 'How can setting BFD timers to `50 ms × 3` trigger a campus-wide CPU storm?', a: 'B1-B2: If a switch gets busy for just a fraction of a second, it misses three quick BFD checks and falsely drops its links—making the rest of the network even busier recalculating routes. Senior Detail: When BFD runs in software (`IOSd`) instead of dedicated ASIC offload, any transient CPU burst stalls timers past `150 ms`, dropping healthy ECMP adjacencies simultaneously. That floods LSP updates across the entire flat Level-2 IS-IS domain, raising CPU on neighbors and causing cascading multi-switch flaps.', difficulty: 'Principal' },
      { q: 'What is the difference between BFD Asynchronous mode and BFD Echo mode?', a: 'B1-B2: Async sends control checks between both routers’ brains, while Echo bounces a fast test packet straight through the neighbor’s forwarding hardware. Senior Detail: Async (`UDP/3784`) runs periodic control packets directly between BFD state machines. Echo (`UDP/3785`) transmits probes with destination=self that the peer forwards back via its hardware data plane—offloading peer CPU and proving real data-plane forwarding, though strict uRPF/ACLs or platform caps can block Echo.', difficulty: 'Senior' },
      { q: 'How do you roll back BFD safely on a live link if it begins false-flapping?', a: 'B1-B2: Turn off BFD on the routing protocol or link—the normal IS-IS adjacency stays right up! Senior Detail: Executing `no isis bfd` on the interface (or `no bfd all-interfaces` under `router isis`) gracefully disengages BFD triggering while keeping the established IS-IS neighbor intact via standard Hello/Hold timers, giving engineers calm time to inspect optics, jitter, CPU, and CoPP.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: BFD Timer Tuning & Failover Calculation Matrix',
      objectives: ['Compute detection times across 3 BFD profiles', 'Audit CoPP priority protection and graceful rollback steps'],
      steps: [
        'Compare detection time and flap tolerance for: `50 ms × 3`, `150 ms × 3`, `250 ms × 3`, and `300 ms × 4` (e.g., across a DWDM metro ring).',
        'Identify which switch tiers (Core C9600 vs Access C9300 StackWise vs FIAB) warrant conservative vs tighter timers.',
        'Draft the exact 3-command pre-check and rollback sequence (`show bfd neighbors details`, `no isis bfd`, `show isis neighbors`).'
      ]
    },
    references: [
      { label: 'RFC 5880 — Bidirectional Forwarding Detection (BFD)', url: REFS.rfc5880 },
      { label: 'Cisco IOS-XE 17.15 IS-IS Configuration Guide', url: REFS.iosxeIsis },
      { label: 'Cisco SD-Access Design Guide — Convergence & BFD', url: REFS.sdaCvd }
    ]
  });

  // =========================================================================
  // 17. Loopback0 RLOC Selection, Summarization Traps & /32 Reachability Rules
  // =========================================================================
  addTopic(cisco, CAT, SUB_UNDERLAY, {
    id: 'sda5c4-underlay-loopback-rloc',
    title: 'Loopback0 RLOC Selection, Summarization Traps & /32 Reachability Rules',
    level: 'Principal',
    studyTime: '2 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Protect the single most important address on every SD-Access switch—`Loopback0` (the LISP RLOC & VXLAN VTEP source IP)—against summarization blackholes, duplicate assignments, and unstable physical-interface dependencies.',
    tags: ['Loopback0', 'RLOC', 'VTEP', 'Summarization', 'Host Route /32', 'Catalyst Center'],
    overview: 'In Cisco SD-Access, **`Loopback0` IS the switch’s identity.** It simultaneously serves as the **LISP Routing Locator (RLOC)**, the **VXLAN VTEP outer source/destination IP**, the **Catalyst Center management/SSH/NETCONF endpoint**, and typically the **RADIUS/TACACS/Syslog/NTP source interface**. Breaking `/32` reachability to `Loopback0`—especially through careless **route summarization**—breaks every control and data-plane tunnel immediately.',
    keyConcepts: [
      { term: 'Why Physical Interfaces MUST Never Be RLOCs', detail: 'A physical uplink drops whenever a single cable pulls out or a transceiver fails—tearing down LISP sessions, VXLAN tunnels, and RADIUS sockets even when redundant ECMP paths remain healthy! Virtual `Loopback0` stays `UP/UP` permanently as long as the switch itself is alive.' },
      { term: 'The `/32` Summarization Trap (Why NOT Summarize Loopbacks!)', detail: 'Summarizing `10.100.0.0/22` at an Intermediate core or ABR breaks **two things** immediately: (1) Edge-1 can lose exact shortest-path visibility to Edge-2’s true `/32` RLOC (causing suboptimal tromboning or blackholes if a switch splits off!), and (2) **LISP RLOC probing / BGP next-hop reachability / MPLS-style checks** expect an exact `/32` entry! **NEVER summarize Loopback0 inside a Fabric Site.**' },
      { term: 'IP Uniqueness & `Loopback0` vs `Vlan` Management', detail: 'Every switch in the Fabric Site needs a **globally unique `/32` `Loopback0`** (`255.255.255.255` mask) carved strictly from a contiguous Loopback pool. Avoid running Catalyst Center discovery against transient P2P `/31` link IPs—always manage switches via `Loopback0`!' }
    ],
    architectureDetails: [
      { term: 'What Happens When Summarization Meets Partial Failure', title: 'What Happens When Summarization Meets Partial Failure', detail: 'Suppose Core-A and Core-B both advertise summary `10.100.0.0/24` instead of individual `/32` Loopbacks. When Edge-12 loses its uplink to Core-A (remaining reachable **only** via Core-B), Core-A **still** advertises `10.100.0.0/24`—attracting half of all VXLAN packets destined for Edge-12 into a **50% blackhole**!' },
      { term: 'Exact `/32` Rule for External Services (ISE / Catalyst Center)', title: 'Exact `/32` Rule for External Services (ISE / Catalyst Center)', detail: 'Outside the Fabric Site (toward the DC/ISE/Catalyst Center), summarizing the **entire campus Loopback block** (e.g., `10.100.0.0/22` advertised **out** of the Border toward DC) **IS** great hygiene—just **never** summarize *inside* the Fabric Site’s IS-IS domain where Edge/CP/Border nodes resolve each other’s RLOCs!' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Changing `Loopback0` IP on a live provisioned Fabric Edge node **destroys** its LISP registrations, NVE VTEP peers, Catalyst Center device inventory correlation, and ISE NAS client record (`NAD` IP!). Treat `Loopback0` as immutable after Day-0 provisioning—re-IP only via full controlled de-provision/re-provision.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Before modifying any route-filter, prefix-list, or area boundary touching `10.100.0.0/22`, capture `show ip route isis 10.100.0.0 255.255.252.0 longer-prefixes` on a CP node and verify exact `/32` count equals total fabric switch count. Revert any filter immediately if `/32` count drops.' }
    ],
    cliConfigs: [
      {
        title: 'Verify Exact `/32` Loopback0 RLOC Presence & NVE Source Binding (Simulated evidence)',
        label: 'Verify Exact `/32` Loopback0 RLOC Presence & NVE Source Binding (Simulated evidence)',
        platform: 'Cisco IOS-XE 17.15 (Catalyst 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Verify Loopback0 mask is /32 and bound to NVE1, LISP, AAA, and Catalyst Center
show ip interface brief Loopback0
show running-config interface Loopback0
show running-config interface nve1 | include source-interface
show ip route 10.100.0.0 255.255.252.0 longer-prefixes | include /32
! Confirm NO summary prefix (/24 or /22) hides /32 RLOCs inside IS-IS!
show ip route isis 10.100.0.12`
      },
      {
        title: 'Audit RADIUS / Catalyst Center Management Source Binding (Simulated evidence)',
        label: 'Audit RADIUS / Catalyst Center Management Source Binding (Simulated evidence)',
        platform: 'Cisco IOS-XE 17.15 — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show running-config | include source-interface|ip radius source|ip tacacs source|logging source|ntp source
! Expected: ALL management & AAA protocols anchored to Loopback0!`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `Loopback0` is `/32` (`255.255.255.255`), `nve1` uses `source-interface Loopback0`, `show ip route 10.100.0.0 255.255.252.0 longer-prefixes` reports exact `/32` entries for every switch (no hidden summaries), and RADIUS/TACACS/NTP/Syslog all source from `Loopback0`.',
    troubleshooting: [
      {
        symptom: 'ISE rejects 802.1X requests with "Unknown NAD / Network Device not found" after an Edge failover',
        causes: ['`ip radius source-interface Loopback0` missing, so packets egress with a P2P `/31` IP instead of the registered `Loopback0` NAS IP!', 'Switch moved traffic onto a secondary uplink whose IP is absent from ISE Network Devices list.'],
        resolution: ['Verify `show run | include radius source` and configure `ip radius source-interface Loopback0` (and matching `tacacs`, `logging`, `ntp`, `ssh`).', 'Confirm `Loopback0` IP matches the exact NAD entry in Cisco ISE.']
      },
      {
        symptom: 'Duplicate `Loopback0` IP causes flapping SSH sessions, random LISP disconnects, and broken traffic between two closets',
        causes: ['Manual CLI template copied identical `Loopback0` address onto a second switch without IPAM reservation.'],
        resolution: ['Check `show isis database` / `show cdp neighbors detail` for two distinct hostnames advertising the same `10.100.0.x/32`.', 'Immediately isolate the newly added duplicate switch, assign a unique IPAM-allocated `/32` Loopback0, update NET System ID to match, and re-onboard cleanly.']
      }
    ],
    interviewQA: [
      { q: 'Why must you NEVER summarize `Loopback0` addresses inside an SD-Access Fabric Site’s IS-IS underlay?', a: 'B1-B2: Summarizing hides individual switch addresses and breaks traffic when a single link fails. Senior Detail: Inside the fabric, every Edge, CP, and Border needs the exact `/32` path to each peer’s `Loopback0` RLOC. If two cores advertise a `/24` summary and one Edge loses its link to Core-A, Core-A keeps attracting traffic for the `/24` summary and **blackholes** packets instead of failing over cleanly through Core-B. Summarize the Loopback block only **leaving** the site toward the external WAN/DC.', difficulty: 'Principal' },
      { q: 'Why must `Loopback0` be configured as a `/32` and used as the source for RADIUS, TACACS+, Syslog, and NVE1?', a: 'B1-B2: A loopback stays up even if one cable fails, giving every service one stable IP identity for the switch. Senior Detail: Anchoring LISP RLOC, VXLAN `nve1`, Catalyst Center management, and ISE RADIUS (`NAD`) to the same immutable `/32` `Loopback0` eliminates IP changes during ECMP uplink failover, prevents "Unknown NAD" authentication outages, and guarantees consistent tracking across logs and monitoring tools.', difficulty: 'Senior' },
      { q: 'What breaks immediately if an engineer accidentally assigns a duplicate `Loopback0` IP to a newly added switch?', a: 'B1-B2: Both switches claim the same address, causing random disconnects and broken traffic across the fabric. Senior Detail: IS-IS ECMPs or blackholes the `/32` between two unrelated switches, LISP Control Plane overwrites EID-to-RLOC mappings violently between them, VXLAN decaps fail on the wrong VTEP, and Catalyst Center/ISE cannot tell which physical switch sent packets. Always allocate Loopbacks from IPAM or LAN Automation.', difficulty: 'Senior' },
      { q: 'Where IS summarizing the campus `Loopback0` block (`10.100.0.0/22`) actually recommended?', a: 'B1-B2: At the outer Border leaving the campus toward the data center or WAN—not inside the campus itself. Senior Detail: Advertising a single `/22` summary from the Border/Core toward external DC firewalls, ISE, and Catalyst Center keeps global enterprise routing tables compact and shields the WAN from local link flaps, while every node *inside* the campus retains full `/32` RLOC precision.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Loopback0 RLOC Integrity & Summarization Trap Simulation',
      objectives: ['Audit a campus Loopback `/32` pool for gaps, duplicates, and missing source bindings', 'Trace the exact blackhole caused by summarizing inside a dual-core campus'],
      steps: [
        'Draw a dual-core topology (`Core-A`, `Core-B`, `Edge-12`) where `Edge-12` loses its link to `Core-A`. Compare forwarding with `/32` advertisements vs a `/24` summary.',
        'List the 5 IOS-XE global commands pinning management & overlay planes to `Loopback0`.',
        'Verify the exact `/32` count check comparing `show ip route ... longer-prefixes` against Catalyst Center switch inventory count.'
      ]
    },
    references: [
      { label: 'Cisco SD-Access Design Guide — Loopback0 & RLOCs', url: REFS.sdaCvd },
      { label: 'RFC 9300 — LISP Data Plane (RLOCs)', url: REFS.rfc9300 },
      { label: 'Cisco IOS-XE 17.15 IS-IS Configuration Guide', url: REFS.iosxeIsis }
    ]
  });

  // =========================================================================
  // 18. Underlay Multicast: SSM/ASM PIM, Head-End Replication vs Native Multicast
  // =========================================================================
  addTopic(cisco, CAT, SUB_UNDERLAY, {
    id: 'sda5c4-underlay-multicast',
    title: 'Underlay Multicast: ASM/SSM PIM, Head-End Replication vs Native Multicast Tradeoffs',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Choose wisely between Head-End Replication (HER) and Native Underlay Multicast (PIM ASM/SSM) for SD-Access Layer-2 flooding and overlay multicast—balancing replication efficiency against PIM/RP operational complexity.',
    tags: ['Underlay Multicast', 'PIM-SSM', 'PIM-ASM', 'Head-End Replication', 'HER', 'BUM Traffic', 'RFC 7761'],
    overview: 'Even inside an L3-routed SD-Access fabric, some traffic still needs **one-to-many delivery**: **overlay multicast** (IPTV, paging, imaging, trading feeds) and **BUM / L2 flooding** (when enabled for legacy OT/mDNS). SD-Access supports **two underlay transport strategies**: **Head-End Replication (HER)** (simple unicast copies—zero PIM!) and **Native Underlay Multicast** (**PIM-ASM** or **PIM-SSM**—scalable single-copy core replication, higher operational complexity).',
    keyConcepts: [
      { term: 'Head-End Replication (HER / Ingress Replication)', detail: 'The ingress Edge switch creates **one unicast VXLAN copy per interested remote Edge switch** and sends them across standard unicast IS-IS! **Pros:** zero PIM, zero RP/MSDP, trivial debugging. **Cons:** scales poorly if 80+ Edge switches share a high-bitrate multicast group or heavy broadcast L2-flooding subnet (bandwidth multiplies `N×` on the ingress uplink!).' },
      { term: 'Native Underlay Multicast (PIM-SSM vs PIM-ASM)', detail: 'Uses **PIM-SSM (RFC 4607, `232.0.0.0/8`)**—recommended modern choice, **zero Rendezvous Point (RP)!**—or legacy **PIM-ASM (`239.x.x.x`)** with Anycast RP/MSDP across the underlay. The ingress Edge sends **one** encapsulated packet; Intermediate core switches replicate efficiently only toward Edge switches that actually joined the group.' },
      { term: 'Two Separate Multicast Planes (Never Conflate!)', detail: 'Distinguish **Underlay Multicast** (`Loopback0` VTEPs joining outer group `232.x.x.x` or `239.x.x.x` for VXLAN transport) from **Overlay Multicast** (user endpoints running IGMP inside `Corp_VN` for IPTV/paging). Catalyst Center maps overlay multicast groups onto underlay transport groups cleanly.' }
    ],
    architectureDetails: [
      { term: 'Default Rule: Start with HER Unless Justified!', title: 'Default Rule: Start with HER Unless Justified!', detail: 'For standard enterprise campuses (normal office VLANs, L2 flooding OFF, zero high-bandwidth IPTV/Ghost imaging across 50+ closets), **HER is drastically simpler** and eliminates PIM/RP outages completely. Turn on **Native Underlay Multicast (SSM preferred!)** only when high-rate multicast (e.g., digital signage, factory telemetry, video walls, imaging) fans out to **many** Edge switches simultaneously.' },
      { term: 'RPF (Reverse Path Forwarding) Alignment Rule', title: 'RPF (Reverse Path Forwarding) Alignment Rule', detail: 'Native PIM depends strictly on **RPF checks passing** against the IS-IS unicast routing table! Asymmetric routes, missing `ip pim sparse-mode` on *any* Intermediate transit link, or `Loopback0` missing PIM will silently discard multicast traffic—even while unicast pings work 100%!' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never deploy **PIM-ASM** without redundant **Anycast RP + MSDP** (or PIM-SSM to avoid RPs completely!). Also verify **exact Catalyst 9200/9300/9500 hardware limits** for multicast replication queues and maximum `(*,G)/(S,G)` entries before turning on L2 flooding + multicast campus-wide.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'If Native Underlay Multicast suffers RPF/RP drops during deployment, Catalyst Center allows reverting low-rate/small-site groups back to **HER** (unicast underlay) while debugging `show ip mroute` / `show ip rpf` cleanly—preserving unicast user connectivity untouched.' }
    ],
    cliConfigs: [
      {
        title: 'Underlay PIM-SSM Multicast Verification (Simulated evidence)',
        label: 'Underlay PIM-SSM Multicast Verification (Simulated evidence)',
        platform: 'Cisco IOS-XE 17.15 (Catalyst 9500 Core / Edge) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Verify PIM neighbors match IS-IS unicast underlay neighbors 1:1!
show ip pim neighbor
show isis neighbors
! Verify SSM range & active underlay (S,G) multicast forwarding tree
show ip pim ssm range
show ip mroute 232.1.1.10
! Verify RPF check passes toward ingress Edge Loopback0 (10.100.0.11)
show ip rpf 10.100.0.11`
      },
      {
        title: 'Head-End Replication (HER) Peer & Overlay Multicast Check (Simulated evidence)',
        label: 'Head-End Replication (HER) Peer & Overlay Multicast Check (Simulated evidence)',
        platform: 'Cisco IOS-XE 17.15 (Catalyst 9300 Edge) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Inspect NVE replication type & remote VTEP peer list (HER vs Multicast)
show nve vni detail | include VNI|Mcast|IR|Type
! Verify overlay IGMP snooping / VRF multicast state for Corp_VN
show ip igmp vrf Corp_VN groups
show ip mroute vrf Corp_VN summary`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): Under Native SSM, `show ip pim neighbor` mirrors `show isis neighbors` on every P2P link, `show ip rpf 10.100.0.11` resolves via IS-IS with zero RPF failures, and `show ip mroute 232.1.1.10` lists valid `OIL` interfaces toward joined Edges. Under HER, `show nve vni detail` confirms unicast Ingress Replication (`IR`) with zero PIM dependency.',
    comparisonTable: {
      title: 'Head-End Replication (HER) vs Native Underlay Multicast (PIM-SSM / ASM)',
      headers: ['Factor', 'Head-End Replication (HER)', 'Native PIM-SSM', 'Native PIM-ASM'],
      rows: [
        ['Underlay Protocol', 'None (Pure unicast IS-IS)', 'PIM-SSM (`232.0.0.0/8`)', 'PIM-ASM + Anycast RP/MSDP'],
        ['Bandwidth Scaling', 'Poor (`N×` copies on ingress)', 'Excellent (1 copy per link)', 'Excellent (1 copy per link)'],
        ['Operational Complexity', 'Very Low', 'Medium (no RP!)', 'High (RP/MSDP/BSR faults)'],
        ['Best Fit', 'Standard office / small fan-out', 'Large IPTV / paging / OT fan-out', 'Legacy ASM-only apps']
      ]
    },
    troubleshooting: [
      {
        symptom: 'IPTV / paging multicast plays cleanly on the sender’s Edge switch but drops on every remote Edge switch under Native Multicast',
        causes: ['Missing `ip pim sparse-mode` on one Intermediate core interface or `Loopback0`, breaking the PIM tree.', 'RPF check failure (`show ip rpf` mismatch) because an underlay link lacks PIM while carrying the lowest IS-IS metric.'],
        resolution: ['Run `show ip pim neighbor` side-by-side with `show isis neighbors` on every hop along the path—every IS-IS link must have a matching PIM neighbor!', 'Run `show ip rpf <source-rloc>` and inspect `show ip mroute <group> count` for `RPF failures`.']
      },
      {
        symptom: 'Enabling L2 Flooding with Head-End Replication saturates a closet’s 1G uplink during morning broadcasts/imaging',
        causes: ['Ingress Edge replicates every broadcast/unknown-unicast/multicast frame `N×` (once per remote Edge in the flooded pool).'],
        resolution: ['Keep **L2 Flooding OFF** on standard IT VLANs (rely on LISP ARP handling).', 'For mandatory high-fan-out flooding/imaging, upgrade uplink speed or migrate that VN/pool to **Native Underlay PIM-SSM**.']
      }
    ],
    interviewQA: [
      { q: 'Compare Head-End Replication (HER) vs Native Underlay Multicast in Cisco SD-Access.', a: 'B1-B2: HER sends separate unicast copies to each switch (simple, no multicast routing needed), while Native Multicast sends one copy that the core duplicates efficiently. Senior Detail: HER requires zero PIM/RP configuration and simplifies day-2 triage, making it ideal when L2 flooding is off or multicast fan-out is small. Native Multicast scales high-bitrate one-to-many streams (IPTV, paging, OT) across 50+ closets without exhausting ingress Edge uplink bandwidth.', difficulty: 'Senior' },
      { q: 'Why is PIM-SSM strongly preferred over PIM-ASM for a greenfield SD-Access Native Underlay Multicast deployment?', a: 'B1-B2: SSM removes the need for a Rendezvous Point (RP), which eliminates a major source of failures. Senior Detail: PIM-SSM (RFC 4607, `232.0.0.0/8`) builds shortest-path `(S,G)` trees straight from LISP/IGMPv3-learned sources with **zero** RP, Anycast RP, MSDP, or shared-tree `(*,G)` switchover complexity—drastically cutting multicast operational bugs.', difficulty: 'Principal' },
      { q: 'Why must every IS-IS underlay transit link also run PIM when Native Underlay Multicast is enabled?', a: 'B1-B2: Because multicast checks the shortest routing path backward—if that path does not speak PIM, packets get dropped! Senior Detail: PIM’s Reverse Path Forwarding (RPF) check consults the unicast IS-IS RIB to find the best interface back to the source RLOC. If IS-IS picks a link that lacks `ip pim sparse-mode` (even if another parallel link has PIM), RPF rejects the multicast stream silently.', difficulty: 'Senior' },
      { q: 'When does Head-End Replication become dangerous on an access closet uplink?', a: 'B1-B2: When one device blasts heavy multicast or broadcast traffic to dozens of other switches at the same time. Senior Detail: Sending a `50 Mbps` imaging or video stream via HER to `40` remote Edge switches multiplies egress traffic on the sender’s uplink to **`2 Gbps`** (`40 × 50 Mbps`), immediately choking a `1G` uplink and causing microburst drops across VoIP/corp traffic on the same trunk.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: HER vs PIM-SSM Bandwidth Math & RPF Audit',
      objectives: ['Quantify uplink saturation threshold for HER across fan-out sizes', 'Verify 1:1 IS-IS-to-PIM neighbor parity'],
      steps: [
        'Calculate ingress Edge uplink utilization for a `40 Mbps` IPTV stream replicated via HER vs PIM-SSM across `5`, `20`, and `60` remote Edge switches.',
        'Specify when you would stay on HER vs enable PIM-SSM.',
        'Write the exact 3 commands catching an RPF mismatch (`show ip pim neighbor`, `show isis neighbors`, `show ip rpf`).'
      ]
    },
    references: [
      { label: 'Cisco SD-Access Design Guide — Underlay Multicast', url: REFS.sdaCvd },
      { label: 'RFC 4607 — Source-Specific Multicast (SSM)', url: REFS.rfc4607 },
      { label: 'RFC 7761 — Protocol Independent Multicast - Sparse Mode (PIM-SM)', url: REFS.rfc7761 }
    ]
  });

  // =========================================================================
  // 19. Underlay Security, Routing Authentication & Management Plane Isolation
  // =========================================================================
  addTopic(cisco, CAT, SUB_UNDERLAY, {
    id: 'sda5c4-underlay-security-copp',
    title: 'Underlay Security, Routing Authentication & Management Plane Isolation (ACLs & CoPP)',
    level: 'Principal',
    studyTime: '2 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Harden the SD-Access underlay against rogue router injections, unauthorized VTEP spoofing, and control-plane DoS attacks using IS-IS cryptographic auth, Loopback/VTY ACLs, CoPP, and strict management-plane isolation.',
    tags: ['Underlay Security', 'IS-IS Authentication', 'CoPP', 'VTY ACL', 'MACsec', 'RFC 5310'],
    overview: 'Compromising an **overlay VN** affects one tenant; compromising the **underlay** hands an attacker **total control of every VN, every switch, and every VXLAN tunnel**! Hardening the SD-Access underlay applies defense-in-depth: **cryptographic IS-IS authentication** (HMAC-SHA via RFC 5310), **optional link-level MACsec**, strict **CoPP rate-limiting**, **VTY/SNMP/API ACLs**, and blocking **user-VN endpoints from ever reaching `Loopback0`**.',
    keyConcepts: [
      { term: 'IS-IS Cryptographic Authentication (RFC 5304 / 5310)', detail: 'Protect both **IIH Hellos** (interface-level) and **LSP/CSNP/PSNP** (domain-level) with **key-chain HMAC-SHA-256** (prefer over legacy cleartext or MD5!). Key-chains enable **zero-downtime key rotation** (`accept-lifetime` / `send-lifetime` overlap).' },
      { term: 'Management-Plane Isolation (Zero User Access to Loopback0!)', detail: 'User endpoints inside `Corp_VN`, `IoT_VN`, and `Guest_VN` must **never** SSH, SNMP, NETCONF, or send spoofed UDP 4789/4342 toward `10.100.0.0/22` (`Loopback0`). Restrict `vty` lines, SNMP, HTTP/RESTCONF, and Control Plane LISP ports strictly to authorized jump-hosts, Catalyst Center, and peer RLOCs.' },
      { term: 'Control Plane Policing (CoPP) & Hardware ACLs', detail: 'CoPP protects the Catalyst 9000 supervisor CPU from traffic floods (ARP, ICMP, rogue DHCP, malformed VXLAN/LISP, Telnet/SSH scans) by separating **critical** (`IS-IS`, `BFD`, `LISP`, `BGP`, `RADIUS`), **management** (`SSH`, `SNMP`), and **junk/unknown** classes with safe police rates.' }
    ],
    architectureDetails: [
      { term: 'Why Link-Layer MACsec Matters on Inter-Closet Fiber', title: 'Why Link-Layer MACsec Matters on Inter-Closet Fiber', detail: 'Standard VXLAN-GPO is **unencrypted** on the wire! On fiber traversing public conduits, parking garages, or leased metro dark fiber, enable **switch-to-switch MACsec (802.1AE, 256-bit GCM)** on Catalyst 9300/9500/9600 underlay uplinks—encrypting every outer VXLAN + IS-IS + BFD frame at line rate with **zero extra CPU** (watch +32B MTU overhead, trivially absorbed by `MTU 9100`!).' },
      { term: 'Watch Catalyst Center Auth Synchronization!', title: 'Watch Catalyst Center Auth Synchronization!', detail: 'If you enable IS-IS key-chain authentication **outside** Catalyst Center (via manual CLI), subsequent **LAN Automation** sessions or template pushes can fail to join! Coordinate key-chains through Catalyst Center Day-N templates (or documented golden config) using placeholder secrets managed in your vault—never hardcode keys in Git!' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Enabling `isis authentication mode md5` or `sha-256` on **one** side immediately drops the live IS-IS adjacency! Always stage key-chains with **overlap/rollover** or execute **both sides inside an approved window** with out-of-band console access ready. Never lock yourself out with a typo’d `line vty` ACL—apply `reload in 10` safety timer only after team approval or verify access via a second active SSH session first.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Keep a **second open SSH session** when tightening `vty` ACLs or `CoPP`. If management drops or CoPP increments `dropped` on `IS-IS`/`BFD`/`LISP`, immediately remove the changed `access-class` / revert `policy-map` from the spare session (or console) and re-baseline legitimate packet rates before re-applying.' }
    ],
    cliConfigs: [
      {
        title: 'IS-IS Key-Chain Auth (RFC 5310 HMAC-SHA) & VTY Hardening (Simulated evidence)',
        label: 'IS-IS Key-Chain Auth (RFC 5310 HMAC-SHA) & VTY Hardening (Simulated evidence)',
        platform: 'Cisco IOS-XE 17.15 (Catalyst 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
key chain ISIS_UNDERLAY_KEYS
 key 1
  key-string <REDACTED_KEYCHAIN_SECRET>
  cryptographic-algorithm hmac-sha-256
  accept-lifetime 00:00:00 Jan 1 2026 infinite
  send-lifetime 00:00:00 Jan 1 2026 infinite
!
router isis
 authentication mode sha-256 level-2
 authentication key-chain ISIS_UNDERLAY_KEYS level-2
!
interface TenGigabitEthernet1/1/1
 isis authentication mode sha-256 level-2
 isis authentication key-chain ISIS_UNDERLAY_KEYS level-2
!
ip access-list standard MGMT_VTY_ALLOWED
 permit 192.0.2.10   ! Catalyst Center
 permit 192.0.2.30 0.0.0.15  ! Authorized bastion/jump subnet
 deny   any log`
      },
      {
        title: 'Audit CoPP Drops, MACsec Link Status & Unintended Open Services (Simulated evidence)',
        label: 'Audit CoPP Drops, MACsec Link Status & Unintended Open Services (Simulated evidence)',
        platform: 'Cisco IOS-XE 17.15 — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show policy-map control-plane input | include Class-map:|conformed|exceeded|violated
show mka sessions
show macsec summary
show key chain ISIS_UNDERLAY_KEYS
show running-config | include ip http server|ip finger|service pad|snmp-server community`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show key chain ISIS_UNDERLAY_KEYS` displays valid `hmac-sha-256` active key (no cleartext), `show policy-map control-plane` shows **0 drops** on `IS-IS`/`BFD`/`LISP`/`BGP` classes, `show mka sessions` shows `Secured` MACsec on exposed fiber links, and legacy HTTP/SNMPv2c default strings are absent.',
    troubleshooting: [
      {
        symptom: 'IS-IS adjacency drops immediately after rotating or deploying authentication key-chain',
        causes: ['Clock skew on one switch outside `accept-lifetime`/`send-lifetime` window, causing key mismatch.', 'Algorithm mismatch (`md5` vs `hmac-sha-256`) or typo in key-string on one end.'],
        resolution: ['Verify `show clock` and `show key chain` `currently active` flag on **both** neighbors.', 'Ensure identical `key <id>`, algorithm, and overlapping lifetime windows—use `debug isis adj-packets` briefly in lab/window if needed (disable immediately after!).']
      },
      {
        symptom: 'Catalyst Center loses SSH/Telemetry sync or LISP sessions flap under heavy broadcast/scan traffic',
        causes: ['Over-aggressive custom CoPP rate-limit dropping `SSH/NETCONF`, `LISP`, or `BFD` frames.', 'CoPP class placed bulk management or unknown traffic ahead of critical routing protocols.'],
        resolution: ['Inspect `show policy-map control-plane input` for rising `exceeded/violated` counters in critical classes.', 'Adjust CIR/PIR thresholds upward for legitimate Catalyst Center Assurance telemetry and protect `BFD`/`IS-IS`/`LISP` in the highest-priority class.']
      }
    ],
    interviewQA: [
      { q: 'Why does the SD-Access underlay require separate encryption (like MACsec) if traffic crosses untrusted dark fiber?', a: 'B1-B2: Because standard VXLAN does not encrypt traffic—anyone who taps the fiber can read everything! Senior Detail: RFC 7348 VXLAN-GPO encapsulates inner frames in plaintext UDP 4789, exposing user payloads, VNs, SGTs, and unencrypted IS-IS/LISP metadata on exposed fiber conduits. Enabling link-layer **MACsec (802.1AE, 256-bit GCM)** on Catalyst 9000 uplinks encrypts everything at hardware line rate (adding ~32 bytes, easily covered by `MTU 9100`).', difficulty: 'Principal' },
      { q: 'How do you rotate IS-IS authentication keys across a 100-switch production campus with zero adjacency drops?', a: 'B1-B2: Add the new key alongside the old one first so switches accept both, switch everyone over to send with the new key, then expire the old one. Senior Detail: Using IOS-XE `key chain` with overlapping `accept-lifetime` and staggered `send-lifetime` (RFC 5310 HMAC-SHA-256), Phase 1 pushes `key 2` (accept-only active), Phase 2 overlaps `send` on `key 2` across all switches, and Phase 3 retires `key 1` cleanly—zero Hellos or LSPs dropped!', difficulty: 'Principal' },
      { q: 'Why should CoPP treat IS-IS, BFD, and LISP differently from SNMP polling and ICMP pings?', a: 'B1-B2: If someone floods the switch with pings or scans, you still need routing and control traffic to survive! Senior Detail: Control Plane Policing protects the supervisor CPU by segregating traffic classes. Placing `ICMP`, bulk `SNMP`, and unauthorized `SSH/Telnet` in tightly policed classes while granting high-priority bandwidth to `IS-IS`, `BFD`, `LISP`, `BGP`, and `RADIUS` ensures a DDoS scan or monitoring burst cannot knock down the fabric underlay.', difficulty: 'Senior' },
      { q: 'Why must user-VN endpoints be explicitly blocked from reaching switch `Loopback0` addresses?', a: 'B1-B2: Users only need their own gateway, never direct access to switch management brains. Senior Detail: Allowing endpoints to hit `10.100.0.0/22` invites credential brute-force on SSH/RESTCONF, SNMP enumeration, CPU exhaustion via CoPP hits, and potential spoofed UDP 4789/4342 packets. Keep `Loopback0` strictly unreachable from user VNs and enforce explicit `vty`/API ACLs.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Underlay Hardening & Zero-Downtime Key Rotation Audit',
      objectives: ['Design an overlapping RFC 5310 key-chain rotation timeline', 'Audit CoPP classes for IS-IS, BFD, LISP, and management isolation'],
      steps: [
        'Write a 3-phase timeline table for rotating `key 1` -> `key 2` (`hmac-sha-256`) with overlapping `accept-lifetime` / `send-lifetime` timestamps.',
        'Classify 8 traffic types (`IS-IS`, `BFD`, `LISP 4342`, `RADIUS`, `Catalyst Center NETCONF`, `SNMP`, `ICMP`, `Unknown`) into 4 CoPP priority buckets.',
        'Verify that none of the placeholder credentials in your draft config contain plaintext secrets.'
      ]
    },
    references: [
      { label: 'RFC 5310 — IS-IS Generic Cryptographic Authentication', url: REFS.rfc5310 },
      { label: 'RFC 5304 — IS-IS Cryptographic Authentication', url: REFS.rfc5304 },
      { label: 'Cisco IOS-XE 17.15 IS-IS Configuration Guide', url: REFS.iosxeIsis }
    ]
  });

  // =========================================================================
  // 20. Underlay Troubleshooting: IS-IS Drops, MTU Blackholes, Duplicate Loopback/NET
  // =========================================================================
  addTopic(cisco, CAT, SUB_UNDERLAY, {
    id: 'sda5c4-underlay-troubleshooting',
    title: 'Underlay Troubleshooting Playbook: IS-IS Drops, MTU Blackholes & Duplicate NET/RLOC',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Execute a deterministic, bottom-up troubleshooting playbook for the hardest SD-Access underlay outages: flapping IS-IS adjacencies, asymmetric ECMP MTU blackholes, duplicate System IDs/Loopback0s, and optics/CRC errors.',
    tags: ['Troubleshooting', 'IS-IS', 'MTU Blackhole', 'Duplicate NET', 'Duplicate Loopback', 'Playbook'],
    overview: 'When an SD-Access overlay looks "randomly broken"—roaming drops, LISP sessions flap, SMB hangs, or one closet disappears—**resist the urge to debug LISP/SGT/ISE first!** Nine times out of ten, the root cause sits down in **Layer 1–3 of the underlay**: dirty fiber CRCs, mismatched IS-IS P2P/metric/auth, a hidden `1500B` MTU link on one ECMP leg, or a cloned **NET System ID / Loopback0 IP**.',
    keyConcepts: [
      { term: 'Deterministic 5-Step Underlay Triage Order', detail: '**1) Physical/Optics:** interface errors, CRC, DOM Rx power. **2) L2/L3 MTU:** `mtu 9100` + `df-bit` size `1550/9000` ping across paths. **3) Identity Uniqueness:** unique `NET` System ID + unique `Loopback0 /32`. **4) IS-IS/BFD Health:** neighbor `UP`, `L2`, `point-to-point`, `metric-style wide`, auth match, `0` BFD flaps. **5) Global RIB/ECMP Hygiene:** exact `/32` Loopbacks, zero overlay leakage.' },
      { term: 'Signature of Duplicate NET System ID', detail: 'When two switches share `49.0001.0101.0000.0012.00`, IS-IS **constantly overwrites sequence numbers**—triggering `ISIS-4-CONFLICT` / `SYSTIME` / rapid LSP regeneration, wild CPU spikes, and both switches vanishing/reappearing from the topology every few seconds!' },
      { term: 'Signature of Single-Leg Optical / CRC Degradation', detail: 'A fiber link can stay **`up/up`** and keep IS-IS `UP` while losing `1–3%` of large frames (input errors/CRC!). Users experience terrible voice/video and random TLS stalls strictly when hashed onto that degraded ECMP path—check **`show interfaces counters errors`** and **`DOM Rx dBm`** every time!' }
    ],
    architectureDetails: [
      { term: 'Separate Underlay Faults From Overlay Symptoms Fast', title: 'Separate Underlay Faults From Overlay Symptoms Fast', detail: 'If **`ping <remote-rloc> source loopback0 size 1550 df-bit repeat 20`** shows **any** packet loss, variable RTT spikes, or `M` (frag needed), **stop debugging LISP, VXLAN, ISE, and SGTs immediately**—fix the underlay first! No overlay protocol can out-engineer a broken transport path.' },
      { term: 'Isolating Degraded ECMP Legs Without Guesswork', title: 'Isolating Degraded ECMP Legs Without Guesswork', detail: 'When a 2- or 4-way ECMP core hides one bad link (`1500B` MTU or dirty fiber), test **each physical hop directly** (using the neighbor’s `/31` P2P IP, **not** the Loopback0 ECMP target!) with `ping <peer-p2p-ip> size 9000 df-bit repeat 100`. That isolates the exact faulty cable/port immediately without disrupting ECMP!' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never run unfiltered `debug isis adj-packets` or `debug isis update-packets` globally on a busy Core/CP during an active CPU storm—console/CPU flooding can crash an unstable `IOSd`! Prefer read-only `show` snapshots, targeted `show logging | include ISIS|BFD|ADJ`, and short `show interfaces` counter deltas first.' },
      { term: 'Deterministic Stabilization & Rollback', title: 'Deterministic Stabilization & Rollback', detail: 'When a single degraded ECMP uplink actively harms production users (CRC storms or `1500B` blackhole), apply **`isis overload-bit`** (or cleanly `shutdown` that one redundant uplink **after verifying alternate ECMP bandwidth headroom!**) to restore 100% clean traffic immediately while repairing optics/transceivers/MTU.' }
    ],
    cliConfigs: [
      {
        title: 'Master 60-Second Underlay Triage Macro (Simulated evidence)',
        label: 'Master 60-Second Underlay Triage Macro (Simulated evidence)',
        platform: 'Cisco IOS-XE 17.15 (Read-Only Triage) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! 1. Physical / Optics / CRC Check
show interfaces counters errors | exclude 0 +0 +0 +0
show interfaces TenGigabitEthernet1/1/1 transceiver detail | include dBm|Temp|Alarm
! 2. Duplicate NET / LSP Churn / Adjacency Check
show logging | include ISIS|BFD|DUP|CONFLICT|UPDOWN
show isis hostname
show isis neighbors detail | include State|Interface|Holdtime|BFD
! 3. Direct P2P Jumbo MTU Isolation (bypasses ECMP ambiguity!)
ping 10.100.4.1 size 9000 df-bit repeat 50`
      },
      {
        title: 'Detect Duplicate NET System ID & LSP Regeneration Storm (Simulated evidence)',
        label: 'Detect Duplicate NET System ID & LSP Regeneration Storm (Simulated evidence)',
        platform: 'Cisco IOS-XE 17.15 (Catalyst 9500 Core) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Compare Seq Num jumping rapidly across repeated runs -> duplicate NET signature!
show isis database | include 0101.0000.0012
! Verify exact IP-to-System-ID mapping & interface IP uniqueness
show ip route isis 10.100.0.12
show cdp neighbors detail | include Device ID|IP address:|Interface:`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): Triage cleanly isolates either (a) `input errors / CRC` + low Rx power (`<-14 dBm` alarm) on a degraded fiber, (b) `0%` loss on direct P2P `ping 10.100.4.1 size 9000 df-bit` proving healthy MTU, or (c) rapidly jumping LSP `Seq Number` in `show isis database` exposing a duplicate NET System ID between two switches.',
    troubleshooting: [
      {
        symptom: 'Campus experiences periodic 30-second freezes, high Core CPU, and two Edge closets alternating unreachable every few seconds',
        causes: ['Duplicate IS-IS **NET System ID** configured on two switches (often cloned from a manual template!).', 'Each switch sees its own LSP sequence number challenged by the clone and floods purge/regeneration storms continuously.'],
        resolution: ['Run `show isis database` twice 5 seconds apart looking for rapid `Seq` jumps or `show logging | include duplicate|IS-IS`.', 'Change the newly added switch’s `net` to match its unique `Loopback0` IP (e.g., `49.0001.0101.0000.0013.00`) and clear stalled LSPs cleanly.']
      },
      {
        symptom: 'Direct Loopback0 ping (`100 bytes`) succeeds 100%, yet VoIP and SMB fail intermittently across two parallel Core links',
        causes: ['One fiber uplink suffers dirty LC connector / failing SFP causing intermittent CRC drops on larger frames, OR sits at `MTU 1500` dropping VXLAN packets.', 'ECMP hides the fault because only ~50% of conversations hash onto the degraded path.'],
        resolution: ['Run `show interfaces counters errors` (check 2-minute delta!) and test **each physical P2P `/31` neighbor IP individually** with `size 9000 df-bit repeat 100`.', 'Shut the degraded redundant leg immediately (confirming capacity on the survivor) to restore user service, then clean/replace the fiber/SFP or fix MTU before returning it to ECMP.']
      }
    ],
    interviewQA: [
      { q: 'Give your exact step-by-step first 5 minutes when an SD-Access Edge closet starts dropping sessions randomly.', a: 'B1-B2: Check the underlay from the bottom up—cables/optics first, then jumbo MTU, then IS-IS/BFD, and only then LISP or ISE. Senior Detail: (1) `show interfaces counters errors` + DOM Rx `dBm` for silent CRC/optical loss. (2) Direct P2P `df-bit size 9000` ping across **each** uplink individually to bypass ECMP masking. (3) `show isis neighbors` & `show bfd neighbors` for flaps/mismatches. (4) `show logging` & `show isis database` for duplicate NET/LSP churn. (5) Only once underlay proves 100% clean, escalate to LISP/NVE/ISE.', difficulty: 'Principal' },
      { q: 'How do you recognize a duplicate IS-IS NET System ID in the CLI, and why is it so destructive?', a: 'B1-B2: The same switch ID keeps overwriting itself in the routing table, making logs and CPU go crazy while both switches disappear on and off. Senior Detail: Look for `show isis database` showing abnormally rapid `Seq Num` increments, `ISIS` duplicate-system-ID/conflict syslog alerts, and fluctuating hostnames in `show isis hostname`. Because both routers regenerate competing LSPs for the same System ID, SPF continually recomputes conflicting graphs and blackholes both switches’ Loopbacks.', difficulty: 'Principal' },
      { q: 'Why test each `/31` neighbor IP directly instead of only pinging `Loopback0` during an MTU or CRC blackhole hunt?', a: 'B1-B2: Pinging `Loopback0` goes over whichever parallel path the switch picks, hiding which specific cable is bad. Senior Detail: `ping <peer-p2p-ip> size 9000 df-bit repeat 100` forces packets strictly across **one exact physical link** without ECMP hashing unpredictability—immediately proving which fiber, SFP, or link MTU is failing while keeping production untouched.', difficulty: 'Senior' },
      { q: 'What is the fastest safe mitigation when one of two ECMP underlay links shows 3% CRC drops during business hours?', a: 'B1-B2: Temporarily remove the bad link from service so 100% of traffic uses the healthy parallel link while you swap the cable or optic. Senior Detail: Verify the surviving ECMP link can carry peak load, then gracefully `shutdown` (or raise IS-IS metric heavily / isolate) the degraded link inside minutes—instantly halting packet loss and VoIP/SMB resets while field techs inspect DOM levels, clean LC ferrules, or replace the SFP.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Fault-Injection Triage Table (4 Classic Underlay Failures)',
      objectives: ['Recognize exact CLI fingerprints for MTU blackhole, duplicate NET, P2P/broadcast mismatch, and dirty SFP', 'Match each fault to the fastest low-risk mitigation'],
      steps: [
        'For each of the 4 faults (`MTU 1500 on 1 ECMP leg`, `Duplicate NET`, `P2P vs Broadcast`, `Dirty LC fiber 2% CRC`), list: (a) user symptom, (b) #1 killer CLI command, (c) safe immediate mitigation, and (d) permanent fix.',
        'Verify your diagnostic sequence never runs unfiltered `debug` commands on a production Core during a CPU spike.',
        'Practice executing the full 5-step read-only triage playbook under 60 seconds.'
      ]
    },
    references: [
      { label: 'Cisco SD-Access Design Guide — Underlay Troubleshooting', url: REFS.sdaCvd },
      { label: 'Cisco IOS-XE 17.15 Integrated IS-IS Configuration Guide', url: REFS.iosxeIsis },
      { label: 'RFC 5880 — BFD Fault Detection', url: REFS.rfc5880 }
    ]
  });

})();
