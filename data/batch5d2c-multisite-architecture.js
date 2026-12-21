/**
 * Batch 5D.2C EVPN Multi-Site, DCI & NDFC Expert Masterclass — Module A (14 Topics):
 * - Category: evpn-multisite-dci-ndfc-masterclass
 * - Subcategory: ms-evpn-architecture (14 topics, IDs ms5d2c-arch-*)
 *
 * Reference Environment (EuroForge):
 * - DC-ALPHA (site-id 100, ASN 65100): ALPHA-BGW-01/02 (VIP 10.100.100.1, PIPs 10.100.0.11/12)
 * - DC-BETA  (site-id 200, ASN 65200): BETA-BGW-01/02  (VIP 10.200.100.1, PIPs 10.200.0.21/22)
 * - DR-GAMMA (site-id 300, ASN 65300): GAMMA-BGW-01/02 (VIP 10.230.100.1, PIPs 10.230.0.31/32)
 * - ISN Route Servers (ASN 65099): ISN-RS-01/02 (10.255.99.11/12)
 * - TENANT-ERP (L3VNI 50100, stretched L2VNI 10110) & TENANT-OT-WMS (L3VNI 50200, L3-only)
 *
 * Governance notes:
 * - All CLI outputs and verification snippets are Simulated evidence (Device tested: 0).
 * - All IP addresses use RFC 1918 / RFC 5737 synthetic documentation ranges only.
 * - Zero employer data, zero secrets, zero credentials.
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

  const addTopic = (vendor, catDef, subDef, topic, hours = 2.0) => {
    const sub = ensureSubcategory(vendor, catDef, subDef);
    if (!sub) return;
    if (!sub.topics.some((t) => t.id === topic.id)) {
      sub.topics.push(topic);
      if (typeof vendor.estimatedHours === 'number') vendor.estimatedHours += hours;
    }
  };

  const CAT = {
    id: 'evpn-multisite-dci-ndfc-masterclass',
    name: 'EVPN Multi-Site, DCI & NDFC Expert Masterclass',
    icon: '🌐',
    summary: 'Principal-level Cisco Nexus 9000 NX-OS 10.3/10.4 EVPN Multi-Site, Inter-Site Network (ISN) DCI engineering, Tenant Routed Multicast (TRM), CloudSec encryption, and Cisco Nexus Dashboard Fabric Controller (NDFC) orchestration across EuroForge multi-region data centers.'
  };

  const SUB_ARCH = {
    id: 'ms-evpn-architecture',
    name: 'EVPN Multi-Site Control Plane & Architecture',
    summary: 'Autonomous fabric boundaries, site-local iBGP vs inter-site eBGP EVPN control planes, site-id isolation, Multi-Site vs Multi-Pod/ACI/Flat VXLAN, RFC 7432/8365/9014 vs NX-OS nuances, ISN underlay, RS vs full-mesh, BGW VIP/PIP route re-origination, Type 1-5 scope, L2+L3 vs L3-only tenancy, IR vs TRM BUM handling, Anycast vs vPC BGW scale, and supported NX-OS 10.3/10.4 topologies.'
  };

  const REFS = {
    nxVxlanBook104: 'https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/104x/configuration/vxlan/cisco-nexus-9000-series-nx-os-vxlan-configuration-guide-release-104x.html',
    nxVxlanMultisite104: 'https://www.cisco.com/c/en/us/td/docs/switches/datacenter/nexus9000/sw/104x/vxlan/configuration/guide/b-cisco-nexus-9000-series-nx-os-vxlan-configuration-guide-104x/m-configuring-vxlan-evpn-multisite.html',
    nxScalability104: 'https://www.cisco.com/c/en/us/td/docs/dcn/nexus9000/sw/104x/scalability/guide/b-cisco-nexus-9000-verified-scalability-config-104x.html',
    ciscoMsWhitePaper: 'https://www.cisco.com/c/en/us/products/collateral/switches/nexus-9000-series-switches/white-paper-c11-739942.html',
    ciscoVpcBgwWhitePaper: 'https://www.cisco.com/c/en/us/products/collateral/switches/nexus-9000-series-switches/white-paper-c11-738358.html',
    rfc4684: 'https://www.rfc-editor.org/rfc/rfc4684',
    rfc7348: 'https://www.rfc-editor.org/rfc/rfc7348',
    rfc7432: 'https://www.rfc-editor.org/rfc/rfc7432',
    rfc8365: 'https://www.rfc-editor.org/rfc/rfc8365',
    rfc9014: 'https://www.rfc-editor.org/rfc/rfc9014',
    rfc9136: 'https://www.rfc-editor.org/rfc/rfc9136'
  };

  // =========================================================================
  // 1. ms5d2c-arch-single-vs-multisite
  // =========================================================================
  addTopic(cisco, CAT, SUB_ARCH, {
    id: 'ms5d2c-arch-single-vs-multisite',
    title: 'Single Stretched EVPN Fabric vs EVPN Multi-Site Autonomous Fabrics',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Contrast stretching one IGP/BGP EVPN fabric across metro fiber against terminating VXLAN tunnels at Border Gateways (BGWs) to preserve independent failure, scale, and change domains across DC-ALPHA, DC-BETA, and DR-GAMMA.',
    tags: ['EVPN Multi-Site', 'DCI', 'Failure Domain', 'BGW', 'Autonomous Fabric', 'EuroForge'],
    overview: 'Extending a single Spine-Leaf VXLAN EVPN fabric across two metro data centers looks deceptively simple: stretch the underlay IGP, extend BGP EVPN Route Reflector sessions over dark fiber, and let Leaf VTEPs encapsulate directly end-to-end. In production, however, a single stretched fabric couples every site into one **IGP flooding domain**, one **underlay multicast/BUM tree**, and one **end-to-end VTEP mesh**, turning a localized fiber flap or rogue BUM storm in `DC-ALPHA` into a cross-site outage in `DC-BETA`. **Cisco VXLAN EVPN Multi-Site** solves this by keeping each data center as a completely autonomous EVPN fabric (`DC-ALPHA` site-id `100` / ASN `65100`, `DC-BETA` site-id `200` / ASN `65200`, `DR-GAMMA` site-id `300` / ASN `65300`) and terminating both data-plane VXLAN tunnels and control-plane BGP EVPN sessions at dedicated **Border Gateways (BGWs)**.',
    keyConcepts: [
      { term: 'Autonomous Fabric Per Site (No Shared Underlay IGP)', detail: 'In EVPN Multi-Site, `DC-ALPHA` runs its own internal IGP (OSPF/IS-IS), PIM RP, and site-local VTEP loopbacks (`10.100.0.0/16`). Neither OSPF LSAs nor internal Leaf VTEP `/32` loopbacks cross the Inter-Site Network (**ISN**); only BGW VIPs (`10.100.100.1`, `10.200.100.1`, `10.230.100.1`) and optional PIPs are advertised across sites.' },
      { term: 'VXLAN Tunnel Termination & Re-Encapsulation at BGWs', detail: 'In a single stretched fabric, `ALPHA-LEAF-01` encapsulates directly to `BETA-LEAF-01`, forcing N-squared VTEP peering and head-end replication across WAN links. With EVPN Multi-Site, `ALPHA-LEAF-01` sends VXLAN packets only to `ALPHA-BGW-01/02` (`10.100.100.1`), which decapsulate and re-encapsulate toward `BETA-BGW-01/02` (`10.200.100.1`).' },
      { term: 'BUM & ARP Suppression Isolation', detail: 'Stretched fabrics expose every Leaf VTEP to remote ARP/ND storms and BUM floods across expensive DCI circuits. EVPN Multi-Site localizes site BUM trees to the site boundary, enforces **per-site ingress replication** or **TRM** at BGWs, and prevents remote MAC churn from destabilizing local Spine-Leaf tables unless an endpoint genuinely moves across sites.' },
      { term: 'Independent Upgrade, Maintenance & Software Blast Radius', detail: 'Because `DC-ALPHA`, `DC-BETA`, and `DR-GAMMA` share no underlay IGP or internal iBGP Route Reflectors, EuroForge engineers can upgrade NX-OS on `DC-ALPHA` Spines or change `TENANT-ERP` local VTEP policies without risking control-plane churn in `DC-BETA` or `DR-GAMMA`.' }
    ],
    architectureDetails: [
      {
        term: 'Single Stretched Fabric vs EVPN Multi-Site Forwarding Boundary',
        title: 'Single Stretched Fabric vs EVPN Multi-Site Forwarding Boundary',
        detail: 'ASCII Architecture Comparison:\n```\nA) Single Stretched Fabric (Coupled Blast Radius)\n  [ALPHA-LEAF-01] ====== Direct End-to-End VXLAN + Shared IGP/PIM ======> [BETA-LEAF-01]\n  (Shared IGP LSAs, N*M VTEP tunnels, remote BUM floods hit every rack)\n\nB) EVPN Multi-Site Autonomous Fabrics (EuroForge Reference)\n  DC-ALPHA (site-id 100, AS 65100)       ISN (L3 Only)        DC-BETA (site-id 200, AS 65200)\n  [ALPHA-LEAF-01]--VXLAN-->[ALPHA-BGW-01/02]==VXLAN(VIP)==>[BETA-BGW-01/02]--VXLAN-->[BETA-LEAF-01]\n                            10.100.100.1                     10.200.100.1\n```'
      },
      {
        term: 'Hardware VTEP Peer Scale Protection',
        title: 'Hardware VTEP Peer Scale Protection',
        detail: 'Every Nexus 9000 Leaf ASIC has a finite hardware NVE peer table (typically 512–1,024 remote VTEP peers depending on platform/release). Stretching a single fabric across three 200-leaf sites would consume 600 VTEP entries per Leaf. EVPN Multi-Site hides all remote Leaves behind each remote site Anycast BGW VIP (`10.200.100.1`, `10.230.100.1`), reducing remote VTEP adjacency per Leaf to its own local site plus local BGWs.'
      },
      {
        term: 'Precondition & Risk Warning',
        title: 'Precondition & Risk Warning',
        detail: 'Never enable `evpn multisite border-gateway` on Spines or Leaves that lack physical DCI/ISN uplinks or dedicated `loopback100` VIP reachability; misplacing BGW termination on a Spine that cannot perform VXLAN-to-VXLAN hardware loopback/re-encapsulation on unsupported ASICs causes silent data-plane drops for stretched `TENANT-ERP` L2VNI `10110`.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Take an NX-OS `checkpoint pre-ms-arch` on `ALPHA-BGW-01/02` prior to activating Multi-Site peerings, keep DCI eBGP EVPN neighbors in `shutdown` until underlay VIP reachability (`10.100.100.1` <-> `10.200.100.1`) passes jumbo-MTU ping tests, and isolate a misbehaving site instantly via `neighbor <isn-rs-ip> shutdown` or `rollback running-config checkpoint pre-ms-arch`.'
      }
    ],
    cliConfigs: [
      {
        title: 'Verify Site-Local VTEP Isolation vs BGW VIP Termination on ALPHA-BGW-01 (Simulated evidence)',
        label: 'Verify Site-Local VTEP Isolation vs BGW VIP Termination on ALPHA-BGW-01 (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9336C-FX2 BGW) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Confirm ALPHA-BGW-01 tracks site-id 100, PIP loopback0, and Anycast VIP loopback100
show evpn multisite border-gateway
show nve interface nve 1 detail
show nve peers | include 10.100|10.200|10.230
! Expected: local Leafs appear under site-internal NVE peers; remote sites appear ONLY via 10.200.100.1 / 10.230.100.1`
      },
      {
        title: 'Baseline Autonomous Multi-Site Border Gateway Stanza on ALPHA-BGW-01 (Simulated evidence)',
        label: 'Baseline Autonomous Multi-Site Border Gateway Stanza on ALPHA-BGW-01 (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9336C-FX2 BGW) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
configure terminal
  evpn multisite border-gateway 100
    delay-restore time 300
  interface loopback0
    ip address 10.100.0.11/32
  interface loopback100
    ip address 10.100.100.1/32
  interface nve1
    no shutdown
    host-reachability protocol bgp
    source-interface loopback0
    multisite border-gateway interface loopback100`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show evpn multisite border-gateway` reports Site ID `100` (`Up`), `show nve interface nve 1 detail` shows `Source-Interface: loopback0 (10.100.0.11)` and `Multi-Site BGW Interface: loopback100 (10.100.100.1)`, and `show nve peers` confirms remote sites `DC-BETA` (`10.200.100.1`) and `DR-GAMMA` (`10.230.100.1`) terminate strictly at the BGW VIPs rather than individual remote Leaves.',
    comparisonTable: {
      title: 'Single Stretched EVPN Fabric vs Cisco EVPN Multi-Site Architecture',
      headers: ['Architectural Dimension', 'Single Stretched EVPN Fabric', 'EVPN Multi-Site (EuroForge Model)'],
      rows: [
        ['Underlay IGP Scope', 'One shared OSPF/IS-IS domain across DCI links', 'Independent IGP per site (`DC-ALPHA`, `DC-BETA`, `DR-GAMMA`)'],
        ['VTEP Tunnel Termination', 'End-to-end Leaf-to-Leaf across WAN/DCI', '2-stage: Leaf -> Local BGW VIP -> Remote BGW VIP -> Remote Leaf'],
        ['NVE Hardware Peer Consumption', 'Scales with sum of all Leaves across all sites', 'Bounded to local Leaves + remote site BGW VIPs'],
        ['BUM / Multicast Blast Radius', 'Site A BUM/PIM events propagate directly into Site B', 'Contained per site; BGWs replicate/filter across DCI'],
        ['Control Plane Coupling', 'Shared iBGP RRs & single ASN failure domain', 'Site-local iBGP/RR decoupled from inter-site eBGP EVPN'],
        ['Change & Upgrade Isolation', 'High cross-site regression risk during fabric changes', 'Autonomous per-site maintenance and NX-OS upgrades']
      ]
    },
    troubleshooting: [
      {
        symptom: 'ALPHA-LEAF-01 installs remote DC-BETA Leaf PIPs directly in `show nve peers`, causing high NVE peer count and asymmetrical drops',
        causes: [
          'DCI BGP EVPN session was peered directly between Spines or without `peer-type fabric-external` on `ALPHA-BGW-01/02`, bypassing BGW route re-origination.',
          'Underlay routing leaked `DC-BETA` Leaf `loopback0` `/32` routes across the ISN instead of summarizing/advertising only BGW VIPs.'
        ],
        resolution: [
          'Configure `peer-type fabric-external` under `address-family l2vpn evpn` for all ISN/DCI eBGP neighbors on `ALPHA-BGW-01/02` and `BETA-BGW-01/02`.',
          'Apply outbound underlay prefix-lists toward the ISN permitting only BGW VIPs (`10.100.100.1/32`) and PIPs (`10.100.0.11-12/32`), blocking Leaf VTEP `/32` leaks.'
        ]
      },
      {
        symptom: 'Stretched TENANT-ERP traffic blackholes for 3 minutes after ALPHA-BGW-01 reboots during maintenance',
        causes: [
          '`delay-restore time` is still at default or set too high/low relative to site-internal IGP/BGP EVPN convergence.',
          'DCI tracking (`evpn multisite dci-tracking`) brought up DCI interfaces before `ALPHA-BGW-01` finished learning local `TENANT-ERP` EVPN routes from `ALPHA-SPINE-01/02`.'
        ],
        resolution: [
          'Verify `delay-restore time 300` (or calibrated to full site-local BGP/IGP convergence) under `evpn multisite border-gateway 100` alongside `evpn multisite fabric-tracking` and `dci-tracking`.',
          'Check `show evpn multisite border-gateway` to ensure `Delay-Restore` countdown completes only after Spine iBGP EVPN sessions are `Established`.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Autonomous Site Boundary Design & VTEP Peer Reduction Math',
      objectives: ['Calculate NVE peer table savings across 3 EuroForge sites using BGW VIP aggregation', 'Validate underlay prefix isolation between DC-ALPHA and the ISN'],
      steps: [
        'Given 120 Leaves in DC-ALPHA, 100 Leaves in DC-BETA, and 40 Leaves in DR-GAMMA, compute the NVE peer count on `ALPHA-LEAF-01` under a single stretched fabric vs EVPN Multi-Site.',
        'Draft the `ALPHA-BGW-01` prefix-list toward ISN peers that permits `10.100.100.1/32` and `10.100.0.11/32` while denying `10.100.0.100/24` Leaf VTEPs.',
        'Verify with `show evpn multisite border-gateway` (simulated) that site-id `100` activates `loopback100` as the Anycast VIP.'
      ]
    },
    interviewQA: [
      { q: 'Why do production enterprises avoid stretching a single VXLAN EVPN fabric across multiple data centers over dark fiber?', a: 'B1-B2: Stretching one fabric connects every site into a single failure domain where one IGP flap or broadcast storm hits all data centers. Senior Detail: A stretched fabric shares one underlay IGP, one multicast/BUM tree, and direct Leaf-to-Leaf VTEP tunnels across the DCI. That inflates NVE hardware peer consumption, pushes remote ARP/BUM traffic over WAN circuits, and couples software upgrades across sites. Follow-up: What replaces Leaf-to-Leaf tunneling in EVPN Multi-Site? Two-stage VXLAN termination through each site Border Gateway Anycast VIP (`10.100.100.1` <-> `10.200.100.1`).', difficulty: 'Foundation' },
      { q: 'How does EVPN Multi-Site decouple DC-ALPHA (ASN 65100) from DC-BETA (ASN 65200) at both the underlay and overlay layers?', a: 'B1-B2: Each site runs its own internal routing and talks to other sites only through Border Gateways. Senior Detail: Underlay OSPF/IS-IS and Leaf VTEP `/32` loopbacks remain strictly inside each site; the ISN only routes BGW VIPs and PIPs. In the overlay, site-local iBGP EVPN sessions stay inside `ASN 65100` / `65200`, while BGWs establish eBGP EVPN sessions across the ISN with `peer-type fabric-external` to re-originate routes. Follow-up: Does the ISN require VXLAN NVE interfaces? No, the ISN is pure Layer 3 IP transit.', difficulty: 'Intermediate' },
      { q: 'What happens to hardware VTEP scaling on ALPHA-LEAF-01 as EuroForge adds DR-GAMMA (40 Leaves) and a fourth future region?', a: 'B1-B2: Leaf switches do not see remote Leaves at all, so their VTEP tables stay small. Senior Detail: Because `BETA-BGW-01/02` and `GAMMA-BGW-01/02` re-originate EVPN routes with next-hop set to their Anycast VIPs (`10.200.100.1`, `10.230.100.1`) and `ALPHA-BGW-01/02` re-originate them locally with `10.100.100.1`, `ALPHA-LEAF-01` only sees `10.100.100.1` as the single remote VTEP for all external sites. Follow-up: Which CLI command confirms remote Leafs are hidden? `show nve peers` on `ALPHA-LEAF-01`.', difficulty: 'Senior' },
      { q: 'An application team asks for sub-millisecond L2 vMotion between DC-ALPHA and DC-BETA and claims BGW re-encapsulation adds prohibitive latency. How do you evaluate and respond?', a: 'B1-B2: BGW forwarding happens in hardware ASICs in microseconds, whereas speed-of-light fiber delay dominates DCI latency. Senior Detail: Nexus 9300-FX2/FX3/GX BGWs perform VXLAN decapsulation and re-encapsulation at line rate (~1–3 microseconds via internal loopback/ASIC recirculation), which is negligible compared to 5 microseconds/km optical propagation delay over metro/regional fiber. If fiber RTT exceeds vMotion tolerances (e.g., >10ms), L3-only or storage replication redesign is required regardless of Multi-Site vs stretched fabric. Follow-up: When would you choose L3-only (`TENANT-OT-WMS`) instead of stretched L2 (`TENANT-ERP`)? Whenever applications do not strictly require shared IP subnets across sites.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco VXLAN EVPN Multi-Site Design and Deployment White Paper', url: REFS.ciscoMsWhitePaper },
      { label: 'Cisco Nexus 9000 NX-OS 10.4(x) VXLAN Configuration Guide — EVPN Multi-Site', url: REFS.nxVxlanMultisite104 }
    ]
  });

  // =========================================================================
  // 2. ms5d2c-arch-local-vs-intersite-cp
  // =========================================================================
  addTopic(cisco, CAT, SUB_ARCH, {
    id: 'ms5d2c-arch-local-vs-intersite-cp',
    title: 'Site-Local Control Planes (iBGP/RR) vs Inter-Site eBGP EVPN Control Plane',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Architect the two-tier MP-BGP EVPN hierarchy: site-local iBGP Route Reflectors inside AS 65100/65200/65300 paired with inter-site eBGP EVPN peerings marked `peer-type fabric-external`.',
    tags: ['iBGP', 'eBGP EVPN', 'Route Reflector', 'fabric-external', 'ASN', 'Control Plane'],
    overview: 'A defining strength of **Cisco EVPN Multi-Site** is its strict separation between the **intra-site control plane** and the **inter-site control plane**. Inside `DC-ALPHA` (`ASN 65100`), `ALPHA-BGW-01` and `ALPHA-BGW-02` behave as ordinary EVPN clients peering via **iBGP** with `ALPHA-SPINE-01/02` (Route Reflectors). Facing the ISN toward `ISN-RS-01/02` (`ASN 65099`) or directly toward `BETA-BGW-01/02` (`ASN 65200`), those same BGWs act as **eBGP EVPN speakers** tagged with `peer-type fabric-external`. That single keyword instructs NX-OS to treat the peer as a Multi-Site boundary—triggering route re-origination, Site-ID loop tagging, and RT ASN rewriting.',
    keyConcepts: [
      { term: 'Site-Local iBGP EVPN Mesh via Spine Route Reflectors', detail: 'Within `DC-ALPHA` (`ASN 65100`), Leaves and BGWs establish iBGP `l2vpn evpn` sessions to `ALPHA-SPINE-01/02`. Spines preserve `next-hop-self` off (standard RR behavior) and carry `send-community extended` so local Leaf PIPs remain unchanged inside `DC-ALPHA`.' },
      { term: 'Inter-Site eBGP EVPN & `peer-type fabric-external`', detail: 'On BGWs facing the ISN, `address-family l2vpn evpn` requires `peer-type fabric-external` (alongside `ebgp-multihop` when peering via loopbacks). Without `peer-type fabric-external`, NX-OS treats the eBGP session as an intra-fabric eBGP Clos peer and fails to perform Multi-Site VIP re-origination and split-horizon suppression.' },
      { term: 'Automatic RT ASN Rewriting (`rewrite-evpn-rt-asn`)', detail: 'Because `DC-ALPHA` (`ASN 65100`), `DC-BETA` (`ASN 65200`), and `DR-GAMMA` (`ASN 65300`) use distinct ASNs, auto-derived Route Targets (`65100:10110`) would not match `65200:10110` across sites unless aligned. Enabling `rewrite-evpn-rt-asn` on `fabric-external` peers rewrites the origin ASN in auto-RTs to match the peering/local ASN, or admins can configure explicit uniform RTs (e.g. `route-target both 65000:10110`).' },
      { term: 'Decoupling Intra-Site eBGP Clos from Inter-Site eBGP DCI', detail: 'Even if a site uses eBGP internally (e.g., 2-stage eBGP Clos per RFC 7938), Multi-Site BGWs still distinguish internal peers (`peer-type fabric-internal` / default) from external DCI peers (`peer-type fabric-external`), preserving site-boundary semantics.' }
    ],
    architectureDetails: [
      {
        term: 'Two-Tier EVPN Control-Plane Hierarchy Across EuroForge',
        title: 'Two-Tier EVPN Control-Plane Hierarchy Across EuroForge',
        detail: 'ASCII BGP EVPN Peering Hierarchy:\n```\n  [ALPHA-LEAF-01] <--- iBGP EVPN (AS 65100) ---> [ALPHA-SPINE-01/02 (RR)]\n                                                         |\n                                                iBGP EVPN (AS 65100)\n                                                         |\n                                                         v\n  [ALPHA-BGW-01/02] <-- eBGP EVPN (fabric-external) --> [ISN-RS-01/02 (AS 65099)]\n                                                         |\n                                                eBGP EVPN (fabric-external)\n                                                         v\n                                                 [BETA-BGW-01/02 (AS 65200)]\n```'
      },
      {
        term: 'Explicit Uniform Route Targets vs `rewrite-evpn-rt-asn`',
        title: 'Explicit Uniform Route Targets vs `rewrite-evpn-rt-asn`',
        detail: 'In topologies with a third-party Route Server (`ISN-RS-01/02` in `ASN 65099`), `rewrite-evpn-rt-asn` can rewrite `65100:10110` to `65099:10110` if misapplied on the RS, breaking RT import on `DC-BETA`. Best practice in EuroForge with Route Servers is to configure **explicit uniform RTs** (e.g., `65000:50100` for `TENANT-ERP` VRF and `65000:10110` for EVPN L2VNI `10110`) or use `rewrite-evpn-rt-asn` carefully only on direct BGW-to-BGW eBGP peerings.'
      },
      {
        term: 'Precondition & Risk Warning',
        title: 'Precondition & Risk Warning',
        detail: 'Do not omit `send-community extended` on either the site-local iBGP RR sessions or the inter-site eBGP EVPN sessions; stripping extended communities drops Route Targets, Encapsulation Type (`VXLAN`), Router MAC, and Multi-Site Site-ID/Sticky-MAC attributes, silently breaking remote forwarding.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'When modifying `peer-type fabric-external` or RT rewrite policies on `ALPHA-BGW-01`, apply changes first under a soft reconfiguration window on `ALPHA-BGW-02` while verifying `show bgp l2vpn evpn` route counts on `ALPHA-BGW-01`. If unexpected route withdrawals occur, revert via `no peer-type fabric-external` or restore from `checkpoint pre-cp-change`.'
      },
        { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Precondition: verify distinct site-local RR cluster IDs and inter-site eBGP ASNs before peering BGWs; Operational risk: mixing site-local iBGP and inter-site eBGP sessions on the same peer-template can leak local VTEP next-hops across DCI.' }
      ],
    cliConfigs: [
      {
        title: 'ALPHA-BGW-01 Site-Local iBGP RR vs Inter-Site eBGP EVPN Configuration (Simulated evidence)',
        label: 'ALPHA-BGW-01 Site-Local iBGP RR vs Inter-Site eBGP EVPN Configuration (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9336C-FX2 BGW) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
router bgp 65100
  router-id 10.100.0.11
  address-family l2vpn evpn
    retain route-target all
  ! Site-local RR peering (internal fabric)
  neighbor 10.100.0.1
    remote-as 65100
    update-source loopback0
    address-family l2vpn evpn
      send-community extended
  ! Inter-site eBGP EVPN peering to ISN-RS-01 (ASN 65099)
  neighbor 10.255.99.11
    remote-as 65099
    ebgp-multihop 5
    update-source loopback0
    address-family l2vpn evpn
      send-community extended
      peer-type fabric-external`
      },
      {
        title: 'Verify Control-Plane Session Types & Re-Originated Route Paths (Simulated evidence)',
        label: 'Verify Control-Plane Session Types & Re-Originated Route Paths (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9336C-FX2 BGW) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show bgp l2vpn evpn summary
show bgp l2vpn evpn neighbors 10.255.99.11 | include Peer-type|Extended|Next-Hop
show bgp l2vpn evpn vni 10110
! Confirm 10.255.99.11 shows Peer-type: fabric-external and Type-2/Type-3 routes carry Extended Communities`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show bgp l2vpn evpn neighbors 10.255.99.11` confirms `Peer-type: fabric-external`, `Extended community` capability negotiated, and `show bgp l2vpn evpn vni 10110` displays local `DC-ALPHA` routes received via `10.100.0.1` alongside remote `DC-BETA` / `DR-GAMMA` routes learned from `10.255.99.11`.',
    comparisonTable: {
      title: 'Site-Local iBGP EVPN vs Inter-Site eBGP EVPN Control Plane',
      headers: ['Control-Plane Attribute', 'Site-Local iBGP (Leaf <-> Spine RR)', 'Inter-Site eBGP (BGW <-> ISN-RS / Remote BGW)'],
      rows: [
        ['Autonomous System', 'Uniform site ASN (`65100`, `65200`, or `65300`)', 'Distinct ASNs per site + `65099` for ISN-RS'],
        ['NX-OS `peer-type` Setting', 'Default (`fabric-internal`)', 'Mandatory `peer-type fabric-external`'],
        ['Next-Hop Handling', 'Unchanged by Spine RR (points to Leaf VTEP PIP)', 'Re-originated at BGW to Anycast VIP (`10.100.100.1`)'],
        ['Route Target Alignment', 'Auto RT (`ASN:VNI`) matches natively inside site', 'Explicit shared RT (`65000:VNI`) or `rewrite-evpn-rt-asn`'],
        ['Loop Prevention', 'BGP `Originator-ID` & `Cluster-List`', 'BGP `AS_PATH` + EVPN Multi-Site `Site-ID`']
      ]
    },
    troubleshooting: [
      {
        symptom: 'BGP EVPN session between ALPHA-BGW-01 and ISN-RS-01 is Established, but remote DC-BETA MACs never appear in ALPHA-LEAF-01 L2RIB',
        causes: [
          '`peer-type fabric-external` was omitted on the `ISN-RS-01` neighbor under `ALPHA-BGW-01`, preventing Multi-Site route re-origination.',
          'Auto-derived Route Targets (`65200:10110` vs `65100:10110`) do not match across `ASN 65099` without explicit shared RTs or `rewrite-evpn-rt-asn`.'
        ],
        resolution: [
          'Verify `peer-type fabric-external` is applied on all inter-site eBGP EVPN neighbors on every BGW.',
          'Standardize explicit `route-target both 65000:10110` under `evpn -> vni 10110 l2` and `route-target both 65000:50100` under `vrf context TENANT-ERP` across all three sites.'
        ]
      },
      {
        symptom: 'ALPHA-BGW-01 drops EVPN updates from BETA-BGW-01 after passing through ISN-RS-01 due to AS-path or missing extended communities',
        causes: [
          '`send-community extended` was missed on `ISN-RS-01` or on one of the BGW eBGP neighbors.',
          'If sites ever reused the same ASN (not recommended, but seen in migrations), eBGP rejects routes containing the local ASN without `allowas-in` or `as-override`.'
        ],
        resolution: [
          'Confirm `send-community extended` is enabled bidirectionally on every `l2vpn evpn` neighbor statement.',
          'Use unique ASNs per site (`65100`, `65200`, `65300`) and verify `show bgp l2vpn evpn <prefix>` shows intact RT and Encap:VXLAN communities.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Configuring Dual-Plane iBGP/eBGP EVPN Sessions on ALPHA-BGW-01',
      objectives: ['Separate internal RR peering from `fabric-external` ISN peering', 'Verify EVPN RT community preservation across ASN 65099'],
      steps: [
        'Draft the complete `router bgp 65100` block for `ALPHA-BGW-01` peering with `ALPHA-SPINE-01/02` (iBGP) and `ISN-RS-01/02` (eBGP `fabric-external`).',
        'Check why `retain route-target all` is required on `ALPHA-BGW-01` even when `TENANT-ERP` is configured locally.',
        'Trace a Type-2 MAC/IP route from `BETA-LEAF-01` (`AS 65200`) through `ISN-RS-01` (`AS 65099`) to `ALPHA-BGW-01` (`AS 65100`) and list the `AS_PATH` and `RT` at each hop.'
      ]
    },
    interviewQA: [
      { q: 'What exact function does `peer-type fabric-external` perform on a Cisco NX-OS Border Gateway?', a: 'B1-B2: It marks an eBGP EVPN neighbor as crossing a site boundary so the BGW translates internal VTEP routes into Multi-Site routes. Senior Detail: Without `peer-type fabric-external`, NX-OS treats an eBGP EVPN session as an intra-fabric Clos peering and keeps local Leaf PIP next-hops instead of re-originating EVPN routes with the BGW Anycast VIP and Multi-Site Site-ID semantics. Follow-up: Should `peer-type fabric-external` ever be placed on Spine-to-BGW internal iBGP sessions? No, internal sessions must remain `fabric-internal` (default).', difficulty: 'Foundation' },
      { q: 'Why does EuroForge assign distinct BGP ASNs (`65100`, `65200`, `65300`, `65099`) to each site and the ISN Route Servers?', a: 'B1-B2: Unique ASNs let BGP detect routing loops naturally between sites using `AS_PATH`. Senior Detail: Distinct site ASNs ensure clean eBGP `AS_PATH` loop prevention across `ISN-RS-01/02` without needing `allowas-in` hacks that weaken loop checks, while also allowing clear per-site BGP policy boundaries and clean NDFC fabric isolation. Follow-up: What happens to auto-generated Route Targets (`route-target auto`) when ASNs differ across sites? Auto-RTs embed the local ASN (`65100:10110` vs `65200:10110`), so explicit shared RTs or `rewrite-evpn-rt-asn` are required.', difficulty: 'Intermediate' },
      { q: 'Why is `rewrite-evpn-rt-asn` safe on direct BGW-to-BGW eBGP peerings yet risky when ISN Route Servers (`ASN 65099`) sit in the middle?', a: 'B1-B2: A Route Server in a middle ASN can rewrite the RT to its own ASN if not carefully controlled, breaking import on the destination site. Senior Detail: When `ALPHA-BGW-01` sends `65100:10110` with `rewrite-evpn-rt-asn` to `ISN-RS-01` (`AS 65099`), the RT matches `65099:10110`; unless `BETA-BGW-01` also rewrites outbound/inbound RTs consistently, `BETA-BGW-01` drops the route. Explicit uniform RTs (such as `65000:10110`) eliminate ASN-dependent RT translation ambiguity across Route Servers. Follow-up: Does `ISN-RS-01` need `TENANT-ERP` VRFs configured locally? No, it only needs `retain route-target all` under `l2vpn evpn`.', difficulty: 'Senior' },
      { q: 'What control-plane failure occurs if `retain route-target all` is missing on ALPHA-BGW-01 or ISN-RS-01?', a: 'B1-B2: BGP discards EVPN routes for any tenant VNI not configured locally on that router, stopping propagation to downstream neighbors. Senior Detail: By default, BGP EVPN drops incoming routes whose Route Targets do not match a local VRF or L2VNI import RT. Because `ISN-RS-01` has zero tenant VRFs/VNIs and a Spine/BGW may need to store/reflect routes cleanly during staged provisioning, omitting `retain route-target all` causes silent route filtering at the Route Server or BGW. Follow-up: Which RFC mechanism can optimize this later without dropping needed RTs? RFC 4684 Route Target Constraint (`rtfilter`).', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS 10.4(x) VXLAN Configuration Guide — EVPN Multi-Site', url: REFS.nxVxlanMultisite104 },
      { label: 'Cisco VXLAN EVPN Multi-Site Design and Deployment White Paper', url: REFS.ciscoMsWhitePaper }
    ]
  });

  // =========================================================================
  // 3. ms5d2c-arch-site-id-boundaries
  // =========================================================================
  addTopic(cisco, CAT, SUB_ARCH, {
    id: 'ms5d2c-arch-site-id-boundaries',
    title: 'Multi-Site Identifiers (site-id), EVPN Scope Isolation & Failure-Domain Boundaries',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Examine how the 48-bit `site-id` scopes BGW pairs (`100`, `200`, `300`), enforces Ethernet Segment / DF-free BUM split-horizon, and bounds routing and L2 forwarding faults.',
    tags: ['site-id', 'Failure Domain', 'Split-Horizon', 'Loop Prevention', 'BGW', 'Scope'],
    overview: 'In a multi-BGW site such as `DC-ALPHA` (`ALPHA-BGW-01` and `ALPHA-BGW-02`), two active Border Gateways share the same Anycast VIP (`10.100.100.1`) while peering independently with remote sites. Without a shared **Multi-Site Identifier (`site-id`)**, `ALPHA-BGW-01` and `ALPHA-BGW-02` could re-advertise each other’s re-originated routes back into `DC-ALPHA` or forward remote BUM packets received from `DC-BETA` back out toward `DR-GAMMA` or a sibling BGW. Assigning `evpn multisite border-gateway 100` to both `ALPHA-BGW-01` and `ALPHA-BGW-02` binds them into one logical Multi-Site gateway domain, establishing deterministic **loop prevention** and **failure-domain isolation**.',
    keyConcepts: [
      { term: '48-Bit Site-ID Identity (`1` to `2,814,749,767,110,655`)', detail: 'In NX-OS 10.4(x), `evpn multisite border-gateway <ms-id>` accepts a 48-bit integer (6-byte value, often aligned to site ASN or site number like `100`, `200`, `300`). Every BGW serving the same physical site **must** share the exact same `site-id`, while distinct sites **must** use globally unique `site-id` values.' },
      { term: 'Multi-Site DF / Designated Forwarder & Split-Horizon', detail: 'For stretched L2VNI `10110`, multiple BGWs inside `DC-ALPHA` (`site-id 100`) coordinate BUM forwarding using an EVPN Multi-Site **Designated Forwarder (DF)** election (Type-4 Ethernet Segment route or Multi-Site DF state) so only one BGW per site injects remote BUM traffic into the local fabric—preventing duplicate BUM frames.' },
      { term: 'Control-Plane Route Filtering by Site-ID', detail: 'BGWs encode their `site-id` into re-originated EVPN attributes/extended communities (and Type-4 ES routes). If `ALPHA-BGW-02` receives an EVPN route via `ISN-RS-01` that originated from `site-id 100` (`ALPHA-BGW-01`), it recognizes its own `site-id` and rejects re-injection back into `DC-ALPHA`.' },
      { term: 'Failure-Domain Boundary Semantics', detail: 'Site-ID boundaries align with three fault perimeters: (1) Underlay IGP / PIM boundary, (2) Local VTEP PIP boundary, and (3) DCI link/fabric-tracking isolation boundary (`fabric-tracking` vs `dci-tracking`), ensuring a site-internal Spine failure does not flap `DC-BETA` underlay tables.' }
    ],
    architectureDetails: [
      {
        term: 'Site-ID Scope & Multi-BGW Loop Prevention Model',
        title: 'Site-ID Scope & Multi-BGW Loop Prevention Model',
        detail: 'ASCII Site-ID Boundary Map:\n```\n  DC-ALPHA (site-id 100)                 DC-BETA (site-id 200)\n  +----------------------------------+   +----------------------------------+\n  | [ALPHA-BGW-01]    [ALPHA-BGW-02] |   | [BETA-BGW-01]     [BETA-BGW-02]  |\n  |  VIP:10.100.100.1  VIP:10.100... |   |  VIP:10.200.100.1  VIP:10.200... |\n  |  BUM DF=Active     BUM DF=Backup |   |  BUM DF=Active     BUM DF=Backup |\n  +---------|---------------|--------+   +---------|---------------|--------+\n            |               |                      |               |\n            +=======[ISN-RS-01/02 (site-id mismatch -> accept)]====+\n  *ALPHA-BGW-02 drops routes tagged site-id 100 from ISN-RS-01 (No hair-pin loop!)*\n```'
      },
      {
        term: 'Link-State Tracking (`fabric-tracking` vs `dci-tracking`)',
        title: 'Link-State Tracking (`fabric-tracking` vs `dci-tracking`)',
        detail: 'A BGW must know whether it is isolated from its own fabric or from the DCI. Marking Spine uplinks with `evpn multisite fabric-tracking` and ISN uplinks with `evpn multisite dci-tracking` enables NX-OS to automatically shut down the Multi-Site VIP (`loopback100`) if **all** DCI links fail (preventing blackholing of site-local traffic sent to a DCI-isolated BGW) or if **all** fabric links fail.'
      },
      {
        term: 'Precondition & Risk Warning',
        title: 'Precondition & Risk Warning',
        detail: 'Never configure the same `site-id` on BGWs in two separate physical data centers (`DC-ALPHA` and `DC-BETA`), and never configure mismatched `site-id` values (`100` vs `101`) on `ALPHA-BGW-01` and `ALPHA-BGW-02` sharing VIP `10.100.100.1`. Duplicate `site-id` across sites causes BGWs to drop each other’s routes as same-site loops; mismatched `site-id` inside one site triggers duplicate BUM flooding and MAC flapping.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Because changing `evpn multisite border-gateway <id>` tears down Multi-Site NVE state and resets VIP participation, verify `site-id` allocation in an IPAM/NDFC inventory table before applying. If an incorrect `site-id` is deployed on a standby BGW, shut down its DCI interfaces first (`interface Eth1/49-50 -> shutdown`), correct `evpn multisite border-gateway 100`, verify `show evpn multisite border-gateway`, and then `no shutdown` the DCI ports.'
      }
    ],
    cliConfigs: [
      {
        title: 'Configure Site-ID 100 with Fabric-Tracking and DCI-Tracking on ALPHA-BGW-01 (Simulated evidence)',
        label: 'Configure Site-ID 100 with Fabric-Tracking and DCI-Tracking on ALPHA-BGW-01 (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9336C-FX2 BGW) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
configure terminal
  evpn multisite border-gateway 100
    delay-restore time 300
  ! Spine-facing underlay uplinks
  interface Ethernet1/1-2
    description TO-ALPHA-SPINE-01-02
    no switchport
    evpn multisite fabric-tracking
  ! ISN-facing DCI uplinks
  interface Ethernet1/49-50
    description TO-ISN-PE-01-02
    no switchport
    evpn multisite dci-tracking`
      },
      {
        title: 'Inspect Multi-Site Tracking State & DF Election Per L2VNI (Simulated evidence)',
        label: 'Inspect Multi-Site Tracking State & DF Election Per L2VNI (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9336C-FX2 BGW) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show nve multisite fabric-links
show nve multisite dci-links
show evpn multisite dci-es-state
show bgp l2vpn evpn route-type 4`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show nve multisite fabric-links` and `dci-links` list `Eth1/1-2` and `Eth1/49-50` as `Up`, keeping `loopback100` (`10.100.100.1`) active, while `show bgp l2vpn evpn route-type 4` confirms Type-4 Ethernet Segment routes carrying `site-id 100` for deterministic Multi-Site DF election.',
    comparisonTable: {
      title: 'Site-ID Misconfiguration Failure Signatures',
      headers: ['Scenario', 'Root Misconfiguration', 'Observed Control/Data-Plane Impact'],
      rows: [
        ['Correct EuroForge Allocation', 'ALPHA=`100`, BETA=`200`, GAMMA=`300`', 'Clean inter-site route acceptance; single DF per site for BUM'],
        ['Duplicate `site-id` Across Sites', 'ALPHA=`100` and BETA=`100`', 'BGWs treat remote routes as same-site loop and drop inter-site reachability'],
        ['Mismatched `site-id` Within Same Site', 'ALPHA-BGW-01=`100`, ALPHA-BGW-02=`101`', 'Dual DF election, duplicate BUM frames, and MAC flapping across `10.100.100.1`'],
        ['Missing `dci-tracking` on DCI Uplinks', 'All DCI links down yet `loopback100` stays Up', 'Local `DC-ALPHA` traffic hashes to isolated BGW and blackholes']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Duplicate broadcast/ARP packets and continuous MAC move alerts inside DC-ALPHA for stretched L2VNI 10110',
        causes: [
          '`ALPHA-BGW-01` (`site-id 100`) and `ALPHA-BGW-02` (`site-id 101`) were provisioned with mismatched Site IDs.',
          'Both BGWs elect themselves as Designated Forwarder for separate Site IDs and inject identical remote BUM frames into `DC-ALPHA`.'
        ],
        resolution: [
          'Run `show evpn multisite border-gateway` on both `ALPHA-BGW-01` and `ALPHA-BGW-02` to verify identical Site ID `100`.',
          'Standardize `evpn multisite border-gateway 100` on both BGWs and confirm single DF status via `show bgp l2vpn evpn route-type 4`.'
        ]
      },
      {
        symptom: '50% packet loss from DC-ALPHA Leaves to TENANT-ERP hosts in DC-BETA when ALPHA-BGW-01 loses all ISN uplinks',
        causes: [
          'DCI-facing physical interfaces on `ALPHA-BGW-01` lack `evpn multisite dci-tracking`.',
          '`ALPHA-BGW-01` continues advertising Anycast VIP `10.100.100.1/32` into `DC-ALPHA` IGP despite having zero DCI paths.'
        ],
        resolution: [
          'Apply `evpn multisite dci-tracking` to all DCI/ISN parent interfaces on `ALPHA-BGW-01/02`.',
          'Test by shutting DCI links on one BGW and confirming `loopback100` (`10.100.100.1`) withdraws from `DC-ALPHA` OSPF/IS-IS immediately.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Validating Site-ID Scope & DCI-Tracking Failover',
      objectives: ['Verify `fabric-tracking` and `dci-tracking` withdrawal behavior', 'Analyze Type-4 ES route exchange between same-site BGWs'],
      steps: [
        'Inspect `ALPHA-BGW-01` and `ALPHA-BGW-02` config templates to verify both declare `evpn multisite border-gateway 100` and share `10.100.100.1/32`.',
        'Trace what happens to `loopback100` if `Eth1/49` and `Eth1/50` (`dci-tracking`) both go `down` on `ALPHA-BGW-01`.',
        'Confirm `ALPHA-LEAF-01` shifts all `10.100.100.1` traffic exclusively to `ALPHA-BGW-02` once `loopback100` is withdrawn from site IGP.'
      ]
    },
    interviewQA: [
      { q: 'Why do ALPHA-BGW-01 and ALPHA-BGW-02 require the exact same `site-id 100` while DC-BETA uses `site-id 200`?', a: 'B1-B2: BGWs in the same data center share one `site-id` so they act as a single logical gateway, while different data centers need unique IDs so they accept each other’s routes. Senior Detail: Sharing `site-id 100` allows `ALPHA-BGW-01` and `ALPHA-BGW-02` to run DF election for BUM split-horizon and reject hair-pinned updates from `ISN-RS-01` originating from their own site. Distinct `site-id 200` on `DC-BETA` ensures inter-site routes are accepted. Follow-up: What integer range does NX-OS 10.4 support for `site-id`? 1 to 2,814,749,767,110,655 (48-bit).', difficulty: 'Foundation' },
      { q: 'How do `evpn multisite fabric-tracking` and `evpn multisite dci-tracking` prevent silent blackholing?', a: 'B1-B2: They monitor Spine and DCI uplinks and shut down the BGW Anycast VIP if a BGW loses all paths to one side. Senior Detail: Because `ALPHA-BGW-01` and `ALPHA-BGW-02` both advertise `10.100.100.1/32`, a DCI-isolated `ALPHA-BGW-01` would still attract half of `ALPHA-LEAF-01` flows unless `dci-tracking` withdraws `loopback100`. Similarly, `fabric-tracking` brings down `loopback100` if all Spine uplinks fail so `DC-BETA` stops sending flows to a fabric-isolated BGW. Follow-up: Which command verifies interface tracking status? `show nve multisite dci-links` and `show nve multisite fabric-links`.', difficulty: 'Intermediate' },
      { q: 'Why does NX-OS advertise EVPN Type-4 routes across Multi-Site BGWs when no physical vPC/ESI server is attached to the BGWs?', a: 'B1-B2: BGWs use Type-4 Ethernet Segment routes to coordinate which BGW handles BUM traffic for each site. Senior Detail: Even when servers are single-attached to Leaves, the pair of Anycast BGWs in `DC-ALPHA` forms a virtual Interconnect Ethernet Segment (derived from `site-id 100` / VIP). Exchanging Type-4 ES routes enables deterministic Designated Forwarder election per VNI across `ALPHA-BGW-01/02` without duplicate BUM injection. Follow-up: Does `DC-BETA` need to participate in `DC-ALPHA` DF election? No, DF election is scoped per `site-id`.', difficulty: 'Senior' },
      { q: 'During a split-brain where DCI links stay up on ALPHA-BGW-01/02 yet their fabric-tracking links to DC-ALPHA Spines fail on ALPHA-BGW-01 only, how does traffic recover?', a: 'B1-B2: `ALPHA-BGW-01` shuts down its VIP and stops attracting traffic from `DC-BETA`, shifting everything to `ALPHA-BGW-02`. Senior Detail: When all `fabric-tracking` links go down on `ALPHA-BGW-01`, NX-OS brings down the Multi-Site VIP (`loopback100`) and tears down its contribution to `10.100.100.1` reachability toward the ISN. Remote BGWs (`BETA-BGW-01/02`) converge their underlay ECMP path for `10.100.100.1` solely onto `ALPHA-BGW-02` (`10.100.0.12`). Follow-up: Why must `delay-restore time` be configured alongside tracking? To keep `loopback100` suppressed after link recovery until Spine iBGP EVPN tables fully repopulate.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS 10.4(x) VXLAN Configuration Guide — EVPN Multi-Site', url: REFS.nxVxlanMultisite104 },
      { label: 'RFC 9014 — Interconnect Solution for Ethernet VPN (EVPN) Overlay Networks', url: REFS.rfc9014 }
    ]
  });

  // =========================================================================
  // 4. ms5d2c-arch-multisite-vs-multipod-aci
  // =========================================================================
  addTopic(cisco, CAT, SUB_ARCH, {
    id: 'ms5d2c-arch-multisite-vs-multipod-aci',
    title: 'EVPN Multi-Site vs Multi-Pod vs Cisco ACI Multi-Site vs Flat VXLAN Extension',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Compare four enterprise DCI architectures across control-plane isolation, APIC/controller scope, VXLAN termination, BUM scaling, and operational blast radius to justify EuroForge selection of NX-OS EVPN Multi-Site.',
    tags: ['Multi-Site', 'Multi-Pod', 'Cisco ACI', 'Flat VXLAN', 'DCI Comparison', 'Architecture'],
    overview: 'Principal architects frequently have to defend **NX-OS EVPN Multi-Site** against three competing DCI paradigms: **EVPN Multi-Pod** (single logical fabric stretched over an Inter-Pod Network), **Cisco ACI Multi-Site** (policy-driven APIC/MSO orchestration with MPLS/VXLAN Spine-to-Spine DCI), and **Flat VXLAN Extension** (extending Spine-Leaf directly over L2/L3 DCI without BGWs). Each model trades off **control-plane autonomy**, **single-pane policy**, and **hardware cost**. Understanding these exact architectural boundaries prevents costly misdeployments—such as deploying Multi-Pod across high-latency WAN links or confusing ACI Spine-based Multi-Site with NX-OS Leaf-layer BGWs.',
    keyConcepts: [
      { term: 'NX-OS EVPN Multi-Site (Autonomous Fabrics + BGW Termination)', detail: 'Each site runs an independent NX-OS EVPN fabric with dedicated BGWs (`ALPHA-BGW-01/02`) terminating VXLAN tunnels and re-originating BGP EVPN routes. Best suited for geographically separated data centers (`DC-ALPHA`, `DC-BETA`, `DR-GAMMA`) requiring strict fault isolation.' },
      { term: 'EVPN Multi-Pod (Single Control Plane / IPN Stretched Underlay)', detail: 'In a Multi-Pod NX-OS design, multiple Spine-Leaf pods within one campus share a **single** logical EVPN control plane (shared Spine RRs or inter-pod iBGP) and end-to-end Leaf-to-Leaf VXLAN encapsulation over an Inter-Pod Network (**IPN**). Lower latency for intra-campus pod scaling, but shares one blast radius.' },
      { term: 'Cisco ACI Multi-Site (APIC + Nexus Dashboard Orchestrator)', detail: 'In Cisco ACI, **Spine switches** (EX/FX/GX) perform Multi-Site VXLAN/EVPN translation directly—there are no Leaf-layer BGWs. Independent APIC clusters per site are coordinated by **Nexus Dashboard Orchestrator (NDO)** for stretched Tenant/EPG/Bridge Domain policy, whereas NX-OS Multi-Site uses **NDFC** and standard BGP EVPN.' },
      { term: 'Flat VXLAN Extension (No BGW Boundary)', detail: 'Stretching a single fabric directly over dark fiber or L2 DCI without BGWs eliminates gateway hops but exposes every Leaf to remote IGP flaps, N-squared VTEP tables, and shared BUM replication across the WAN.' }
    ],
    architectureDetails: [
      {
        term: 'DCI Architectural Boundary Comparison',
        title: 'DCI Architectural Boundary Comparison',
        detail: 'ASCII Structural Contrast:\n```\n1) Flat VXLAN / Multi-Pod:  [Pod1-Leaf] <====== End-to-End VXLAN + Shared CP ======> [Pod2-Leaf]\n2) NX-OS EVPN Multi-Site:   [Leaf] -> [BGW VIP] === Re-originated VXLAN/eBGP ===> [BGW VIP] -> [Leaf]\n3) Cisco ACI Multi-Site:    [Leaf] -> [ACI Spine (ISN TEP)] === EVPN/VXLAN ===> [ACI Spine] -> [Leaf]\n                            (APIC Cluster 1)     <-- NDO Policy -->     (APIC Cluster 2)\n```'
      },
      {
        term: 'Why EuroForge Standardized on NX-OS EVPN Multi-Site',
        title: 'Why EuroForge Standardized on NX-OS EVPN Multi-Site',
        detail: 'EuroForge operates three autonomous regions (`DC-ALPHA`, `DC-BETA`, `DR-GAMMA`) across diverse WAN circuits where `TENANT-ERP` requires selective L2 stretch (`10110`) and `TENANT-OT-WMS` requires strict L3-only routing (`50200`). NX-OS EVPN Multi-Site delivers standards-aligned BGP EVPN interoperability, zero shared IGP across WANs, and clean NDFC multi-fabric governance without ACI APIC lock-in.'
      },
      {
        term: 'Precondition & Risk Warning',
        title: 'Precondition & Risk Warning',
        detail: 'Never mix ACI Multi-Site Spines and NX-OS EVPN Multi-Site BGWs into the same VXLAN-to-VXLAN overlay control plane expecting plug-and-play L2 stretching; ACI encodes proprietary policy tags (SGT/pcTag in the VXLAN GBP header) and ISN-TEP semantics that differ from standard NX-OS EVPN Multi-Site unless interconnected via L3 handoff (VRF-Lite / SR-MPLS).'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Before migrating a legacy Multi-Pod or Flat VXLAN campus pair into separate NX-OS Multi-Site fabrics, stand up the new BGW pair in parallel with `L3VNI`-only test VRFs (`TENANT-OT-WMS`), validate end-to-end routing and failover, and retain legacy direct-peered Spine links disabled (not deleted) until cutover validation passes.'
      },
        { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Rollback: capture NX-OS baseline checkpoints before converting any transitional DCI extension to Multi-Site; revert peer-group templates and remove temporary VNI extensions in reverse order.' }
      ],
    cliConfigs: [
      {
        title: 'Inspect NX-OS Multi-Site BGW Role & Route-Type Summary vs Multi-Pod Absence (Simulated evidence)',
        label: 'Inspect NX-OS Multi-Site BGW Role & Route-Type Summary vs Multi-Pod Absence (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9336C-FX2 BGW) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Verify BGW operates in Multi-Site mode (not flat VXLAN/Multi-Pod)
show evpn multisite border-gateway
show bgp l2vpn evpn summary | include 65100|65099
show nve vni 10110 detail
! Confirm Multi-Site VIP 10.100.100.1 is bound and remote VTEP peers map to remote BGW VIPs`
      },
      {
        title: 'Enforce Multi-Site Boundary Policy on ALPHA-BGW-01 Preventing Flat Leaf Leakage (Simulated evidence)',
        label: 'Enforce Multi-Site Boundary Policy on ALPHA-BGW-01 Preventing Flat Leaf Leakage (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9336C-FX2 BGW) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
configure terminal
  ip prefix-list PL-ISN-EXPORT-VIP seq 10 permit 10.100.100.1/32
  ip prefix-list PL-ISN-EXPORT-VIP seq 20 permit 10.100.0.11/32
  ip prefix-list PL-ISN-EXPORT-VIP seq 30 permit 10.100.0.12/32
  ip prefix-list PL-ISN-EXPORT-VIP seq 99 deny 0.0.0.0/0 le 32
  route-map RM-ISN-UNDERLAY-OUT permit 10
    match ip address prefix-list PL-ISN-EXPORT-VIP`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show evpn multisite border-gateway` confirms autonomous Multi-Site BGW enforcement, and `RM-ISN-UNDERLAY-OUT` guarantees only `10.100.100.1/32` and BGW PIPs exit `DC-ALPHA`, structurally preventing a flat VXLAN or Multi-Pod Leaf-to-Leaf stretch.',
    comparisonTable: {
      title: 'DCI Architecture Matrix: NX-OS EVPN Multi-Site vs Multi-Pod vs Cisco ACI Multi-Site vs Flat VXLAN',
      headers: ['Engineering Criterion', 'NX-OS EVPN Multi-Site', 'NX-OS EVPN Multi-Pod', 'Cisco ACI Multi-Site', 'Flat VXLAN Extension'],
      rows: [
        ['Control-Plane Blast Radius', 'Isolated per site (iBGP local + eBGP DCI)', 'Single shared EVPN control plane across pods', 'Isolated APIC cluster per site; NDO coordinates', 'Single shared IGP + BGP RR across all sites'],
        ['VXLAN Tunnel Termination', 'Terminated & re-encapsulated at BGWs', 'End-to-end Leaf-to-Leaf across IPN', 'Terminated & translated at ACI Spines', 'End-to-end Leaf-to-Leaf across DCI'],
        ['Gateway Hardware Role', 'Dedicated/Border Leaf BGWs (N9300-FX2/FX3/GX)', 'No BGWs; Spines forward IP underlay', 'ACI Modular/Fixed Spines (EX/FX/GX)', 'No BGWs; Leaves peer directly'],
        ['Underlay Protocol Over DCI', 'Unicast IP only (IR) or PIM ASM/Bidir (TRM)', 'Routed IPN with PIM Bidir/ASM for BUM', 'ISN L3 IP + OSPF/BGP + optional PIM for BUM', 'Full site IGP (OSPF/IS-IS) stretched over DCI'],
        ['BUM & Fault Isolation', 'Per-site DF & split-horizon at BGWs', 'Shared BUM flood domain per VNI across pods', 'Spine HREP / multicast per-site boundary', 'Unbounded BUM flood across WAN/dark fiber'],
        ['Management / Orchestration', 'NX-OS CLI / Ansible / NDFC', 'NX-OS CLI / NDFC single fabric', 'APIC per site + Nexus Dashboard Orchestrator', 'Single fabric controller / CLI'],
        ['Typical Geographic Scope', 'Metro to multi-region WAN (`DC-ALPHA`..`DR-GAMMA`)', 'Same campus / metro low-RTT (<5 ms)', 'Multi-DC enterprise ACI estates', 'Single DC hall / adjacent buildings only']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Engineering team accidentally deploys Multi-Pod-style Spine-to-Spine iBGP across metro dark fiber, causing DC-BETA outages whenever DC-ALPHA OSPF recalculates',
        causes: [
          'OSPF Area 0 was stretched across DCI dark fiber, merging `DC-ALPHA` and `DC-BETA` into one underlay LSDB.',
          'Spines peer via iBGP EVPN directly across sites without BGWs or `peer-type fabric-external`.'
        ],
        resolution: [
          'Terminate OSPF Area 0 at `ALPHA-BGW-01/02` and run separate eBGP/ISN routing across the DCI.',
          'Deploy EVPN Multi-Site BGWs (`site-id 100` / `200`) and migrate cross-site tunnels from Spine-bypassed Leaf-to-Leaf to BGW VIPs.'
        ]
      },
      {
        symptom: 'Attempted VXLAN EVPN Multi-Site peering between a legacy ACI Spine pod and NX-OS ALPHA-BGW-01 fails to forward tenant L2 frames',
        causes: [
          'Cisco ACI uses VXLAN-GPO/GBP headers with ACI-specific pcTag/class-ID policy semantics and Spine ISN-TEP translation.',
          'NX-OS EVPN Multi-Site expects standard VXLAN (RFC 7348) + NX-OS BGW Type-2/3/5 semantics rather than ACI APIC policy encoding.'
        ],
        resolution: [
          'Interconnect ACI and NX-OS EVPN Multi-Site fabrics using Layer 3 VRF-Lite eBGP (Type-5 external handoff) or NDO-supported L3 handoff rather than direct VXLAN-to-VXLAN BGW peering.',
          'Keep stretched L2VNIs (`10110`) strictly between NX-OS Multi-Site fabrics.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Architecture Selection Trade-Off Scoring for EuroForge DCI',
      objectives: ['Score NX-OS Multi-Site vs Multi-Pod vs ACI Multi-Site against 6 enterprise constraints', 'Design the ISN underlay prefix filter blocking flat Leaf leakage'],
      steps: [
        'Compare RTT tolerance, APIC licensing dependency, and NVE peer limits across all 4 DCI models using the comparison matrix.',
        'Identify which EuroForge tenant (`TENANT-ERP` vs `TENANT-OT-WMS`) drives the requirement for selective L2VNI termination at BGWs.',
        'Document the exact control-plane and data-plane changes needed to convert a 2-pod flat fabric into a Multi-Site pair.'
      ]
    },
    interviewQA: [
      { q: 'What is the core architectural difference between EVPN Multi-Pod and EVPN Multi-Site on Cisco Nexus 9000?', a: 'B1-B2: Multi-Pod shares one fabric control plane across pods, while Multi-Site keeps each site independent behind Border Gateways. Senior Detail: In Multi-Pod, Leaf VTEPs encapsulate directly end-to-end across an IPN and share one EVPN control plane and BUM domain. In EVPN Multi-Site, each site runs autonomous IGP and iBGP RRs, and BGWs terminate VXLAN tunnels and re-originate eBGP EVPN routes across the ISN. Follow-up: Which model handles higher WAN RTT and strict fault isolation better? EVPN Multi-Site.', difficulty: 'Foundation' },
      { q: 'How does Cisco ACI Multi-Site differ from NX-OS EVPN Multi-Site in where VXLAN translation happens?', a: 'B1-B2: ACI translates VXLAN tunnels on the Spine switches, whereas NX-OS NX-OS Multi-Site translates on Border Gateway Leaf switches. Senior Detail: ACI Multi-Site runs on modular/fixed ACI Spines controlled by APIC + Nexus Dashboard Orchestrator (NDO), preserving ACI GBP/pcTag policy across sites. NX-OS EVPN Multi-Site uses dedicated or co-located Border Gateways (BGWs) at the Leaf/Border layer orchestrated by NDFC or standard NX-OS CLI. Follow-up: Can ACI Multi-Site Spines natively form an L2 VXLAN Multi-Site BGW tunnel with NX-OS BGWs? No, use L3 VRF-Lite/eBGP handoff between ACI and NX-OS fabrics.', difficulty: 'Intermediate' },
      { q: 'Why does Flat VXLAN Extension break down operationally at scale even if dark fiber has low latency?', a: 'B1-B2: Low latency does not fix shared blast radius, hardware VTEP limits, or cross-site BUM flooding. Senior Detail: Without BGWs, every Leaf in Site A must maintain NVE peer state to every Leaf in Site B, IGP LSA floods cross dark fiber on every link flap, and ingress replication or underlay multicast spans every rack across both buildings. Any human error in Site A IGP or Spine RR policy immediately hits Site B. Follow-up: How many remote VTEP entries does `ALPHA-LEAF-01` store for `DC-BETA` under EVPN Multi-Site? Zero remote Leaf entries—only `10.100.100.1` (its own site BGW VIP).', difficulty: 'Senior' },
      { q: 'A CTO asks whether EuroForge can start with Multi-Pod between DC-ALPHA and DC-BETA (2 ms RTT) and add DR-GAMMA (18 ms RTT) later. What do you advise?', a: 'B1-B2: Start with EVPN Multi-Site from day one because migrating a live Multi-Pod fabric to Multi-Site later requires re-architecting control and data planes. Senior Detail: Multi-Pod shares one ASN, one EVPN RR mesh, and end-to-end Leaf VTEPs, whereas adding `DR-GAMMA` over 18 ms WAN requires Multi-Site autonomy. Retrofitting BGWs into a live Multi-Pod design is disruptive because Leaf-to-Leaf tunnels must transition to BGW VIPs. Deploying NX-OS EVPN Multi-Site upfront scales cleanly from 2 to 3+ regions. Follow-up: What if a single metro campus still needs local expansion? You can scale Leaves inside `DC-ALPHA` horizontally under `site-id 100`.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco VXLAN EVPN Multi-Site Design and Deployment White Paper', url: REFS.ciscoMsWhitePaper },
      { label: 'Cisco Nexus 9000 NX-OS 10.4(x) VXLAN Configuration Guide', url: REFS.nxVxlanBook104 }
    ]
  });

  // =========================================================================
  // 5. ms5d2c-arch-standards-vs-cisco-nxos
  // =========================================================================
  addTopic(cisco, CAT, SUB_ARCH, {
    id: 'ms5d2c-arch-standards-vs-cisco-nxos',
    title: 'Standards-Based RFC 7432/8365/9014 EVPN vs Cisco NX-OS EVPN Multi-Site Implementation Nuances',
    level: 'Principal',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Distinguish IETF RFC 7432, RFC 8365, RFC 9014 (DCI/UMR), and RFC 9136 (IP Prefix) mechanisms from Cisco NX-OS 10.4(x) Multi-Site proprietary extensions and multi-vendor interop caveats.',
    tags: ['RFC 7432', 'RFC 8365', 'RFC 9014', 'RFC 9136', 'NX-OS', 'Interoperability'],
    overview: 'While **MP-BGP EVPN** is standardized across **RFC 7432** (BGP MPLS-Based Ethernet VPN), **RFC 8365** (NVO3 VXLAN/NVGRE overlay), **RFC 9014** (Interconnect Solution for EVPN Overlay Networks), and **RFC 9136** (IP Prefix Advertisement), multi-vendor DCI interoperability remains subtle. Cisco NX-OS **EVPN Multi-Site** predated final publication of RFC 9014 and introduced NX-OS-specific behaviors—most notably **Anycast BGW VIP sharing**, **`peer-type fabric-external`**, **Site-ID tracking**, and **BGP EVPN Type-4 ES derivation from `site-id`**—that differ from Juniper/Arista DCI Gateways or RFC 9014 Interconnect Ethernet Segments (I-ES) + Unknown MAC Routes (UMR).',
    keyConcepts: [
      { term: 'RFC 7432 / RFC 8365 Core Wire Compatibility', detail: 'Inside an EVPN fabric and across eBGP EVPN peers, NX-OS exchanges standard AFI 25 / SAFI 70 NLRIs: Type-2 (MAC/IP), Type-3 (IMET), Type-4 (Ethernet Segment), and Type-5 (IP Prefix per RFC 9136), carrying VXLAN Encapsulation Extended Community (`Encap Type 8`) and Router MAC.' },
      { term: 'RFC 9014 Interconnect (I-ES & UMR) vs NX-OS BGW Model', detail: 'RFC 9014 formalizes **Interconnect Ethernet Segments (I-ES)**, **Decoupled vs Integrated** gateway models, and **Unknown MAC Routes (UMR)** to keep remote MAC tables off access Leaves. Cisco NX-OS Multi-Site already achieves Leaf MAC/VTEP scaling in part via BGW VIP next-hop rewriting, though NX-OS BGWs still advertise host Type-2 routes across sites rather than relying on UMR summarization.' },
      { term: 'NX-OS Proprietary `site-id` & Anycast VIP Semantics', detail: 'Cisco NX-OS uses `evpn multisite border-gateway <site-id>` and `multisite border-gateway interface loopback100` to automatically generate a consistent virtual ES/DF state and Anycast VIP without requiring manual 10-byte ESI configuration on DCI interfaces.' },
      { term: 'Multi-Vendor DCI Interoperability Boundary', detail: 'If EuroForge interconnects a Cisco Nexus 9000 site (`DC-ALPHA`) with a non-Cisco EVPN fabric (e.g., Arista EOS or Juniper QFX), direct VXLAN-to-VXLAN Multi-Site BGW peering can hit DF/Type-4/ESI and BUM split-horizon mismatches. L3-only **Type-5 / VRF-Lite eBGP** or standards-compliant **RFC 9014** L3 handoffs are far safer across vendors.' }
    ],
    architectureDetails: [
      {
        term: 'RFC Standards Stack vs Cisco NX-OS 10.4 Multi-Site Extensions',
        title: 'RFC Standards Stack vs Cisco NX-OS 10.4 Multi-Site Extensions',
        detail: 'ASCII Standards-to-Implementation Mapping:\n```\n  IETF Standard Layer                      Cisco NX-OS 10.4 Multi-Site Realization\n  -------------------------------------    ---------------------------------------------\n  RFC 7348 (VXLAN Data Plane)         ==>  interface nve1, UDP 4789, 50B IPv4 overhead\n  RFC 7432 + 8365 (EVPN NVO3)         ==>  AFI 25 / SAFI 70 (Type 2, 3, 4) + Encap Type 8\n  RFC 9136 (EVPN IP Prefix Route)     ==>  Type-5 routes (L3VNI 50100/50200 + GW IP/RMAC)\n  RFC 9014 (EVPN Overlay Interconnect)==>  NX-OS BGW VIP + peer-type fabric-external + site-id\n```'
      },
      {
        term: 'Router MAC (RMAC) & ARP/ND Extended Community Nuances',
        title: 'Router MAC (RMAC) & ARP/ND Extended Community Nuances',
        detail: 'In Symmetric IRB (`TENANT-ERP` L3VNI `50100`), NX-OS BGWs rewrite the **Router MAC** extended community to their own BGW RMAC when re-originating Type-2 IP and Type-5 routes across `fabric-external` peers, ensuring inner Ethernet destination MACs resolve to the BGW performing VXLAN-to-VXLAN routing.'
      },
      {
        term: 'Precondition & Risk Warning',
        title: 'Precondition & Risk Warning',
        detail: 'Never assume a third-party DCI router or non-Cisco BGW interprets Cisco `site-id` Type-4 ES routes or Anycast VIP BUM split-horizon identically; connecting a non-Cisco VXLAN gateway into the same Anycast VIP (`10.100.100.1`) or same `site-id` without lab verification risks silent BUM loops or duplicate packet delivery.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'When introducing non-Cisco peers at a site boundary, deploy L3-only VRF-Lite eBGP or isolated test L2VNI/L3VNI instances first, validate Type-2/Type-5 NLRI decoding via `show bgp l2vpn evpn detail`, and keep a tested rollback route-map (`route-map RM-DENY-ALL`) ready to drop mismatched inter-vendor EVPN routes immediately.'
      }
    ],
    cliConfigs: [
      {
        title: 'Inspect Extended Communities (Encap:VXLAN, RMAC, Sticky/Seq) on Re-Originated Routes (Simulated evidence)',
        label: 'Inspect Extended Communities (Encap:VXLAN, RMAC, Sticky/Seq) on Re-Originated Routes (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9336C-FX2 BGW) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show bgp l2vpn evpn 10.10.110.50/32 detail
show bgp l2vpn evpn route-type 5 10.11.210.0/24 detail
! Verify Extended Community: RT:65000:50100 ENCAP:8 Router MAC:<BGW-RMAC>`
      },
      {
        title: 'Verify RFC 7348 / 8365 / 9136 NVE & BGP EVPN Capabilities on ALPHA-BGW-01 (Simulated evidence)',
        label: 'Verify RFC 7348 / 8365 / 9136 NVE & BGP EVPN Capabilities on ALPHA-BGW-01 (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9336C-FX2 BGW) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show bgp l2vpn evpn neighbors 10.255.99.11 | include capability|AFI|SAFI|ENCAP
show nve vni 50100 detail
show system internal l2fwder mac | include 10110`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show bgp l2vpn evpn 10.10.110.50/32 detail` displays standard AFI 25 / SAFI 70 Type-2 NLRI with `ENCAP:8` (VXLAN per RFC 8365), `Router MAC` rewritten to `ALPHA-BGW-01`, and `RT:65000:10110` / `RT:65000:50100` for Symmetric IRB across `DC-ALPHA` and `DC-BETA`.',
    comparisonTable: {
      title: 'IETF RFC EVPN Interconnect (RFC 9014) vs Cisco NX-OS 10.4 Multi-Site',
      headers: ['Feature / Mechanism', 'IETF RFC 7432/8365/9014 Standard', 'Cisco NX-OS 10.4 EVPN Multi-Site'],
      rows: [
        ['Overlay Encapsulation', 'RFC 7348 VXLAN (`ENCAP:8`) / NVGRE / MPLS', 'RFC 7348 VXLAN (`ENCAP:8`) over IPv4/IPv6 underlay'],
        ['Gateway Segment Identity', 'Explicit 10-byte I-ES ESI + Type-4 ES route', '48-bit `site-id` (`evpn multisite border-gateway`) auto-deriving DF/ES'],
        ['Next-Hop Rewriting', 'GW updates BGP Next-Hop to GW VTEP', 'Re-originated with Anycast VIP (`10.100.100.1`) or PIP (CloudSec)'],
        ['MAC Table Scaling at Edge', 'Optional Unknown MAC Route (UMR) in RFC 9014', 'Full Type-2 MAC/IP propagation across BGWs; VIP hides remote Leaves'],
        ['IP Prefix Routing', 'RFC 9136 EVPN Type-5 IP Prefix routes', 'Type-5 routes with L3VNI (`50100`/`50200`) + BGW RMAC rewrite']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Inter-vendor eBGP EVPN peer sends Type-2 MAC/IP route without Router MAC or with non-VXLAN Encap, causing L3 forwarding failure for TENANT-ERP',
        causes: [
          'Remote non-Cisco peer omits `ENCAP:8` (VXLAN) or `Router MAC` extended community required for Symmetric IRB.',
          'Route-map on remote peer strips unknown BGP extended communities.'
        ],
        resolution: [
          'Inspect `show bgp l2vpn evpn <prefix> detail` on `ALPHA-BGW-01` to verify presence of `ENCAP:8` and `Router MAC`.',
          'Enable `send-community extended` end-to-end or transition cross-vendor DCI to L3 VRF-Lite / Type-5 handoff.'
        ]
      },
      {
        symptom: 'Duplicate BUM floods occur when peering a third-party gateway with NX-OS Anycast BGWs',
        causes: [
          'Third-party gateway does not participate in NX-OS `site-id` Type-4 ES DF election.',
          'Both gateways independently forward IMET (Type-3) BUM traffic into the local fabric.'
        ],
        resolution: [
          'Never mix third-party VXLAN gateways inside the same NX-OS Multi-Site `site-id` pair.',
          'Use homogeneous Cisco Nexus 9000 BGWs per site (`ALPHA-BGW-01/02`) and terminate heterogeneous interconnects via L3 VRF-Lite.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Decoding EVPN Extended Communities Across BGW Boundaries',
      objectives: ['Map RFC 7432/8365/9014/9136 attributes in NX-OS BGP outputs', 'Evaluate multi-vendor L2 vs L3 DCI handoff risks'],
      steps: [
        'Examine `show bgp l2vpn evpn 10.10.110.50/32 detail` output fields and tag each attribute to RFC 7432, RFC 8365, or NX-OS Multi-Site.',
        'Identify why Symmetric IRB requires Router MAC rewriting at `ALPHA-BGW-01` when advertising `10.10.110.50/32` to `DC-BETA`.',
        'Design an architectural justification for using L3 VRF-Lite rather than VXLAN BGW stitching if `DR-GAMMA` uses a non-Cisco leaf fabric.'
      ]
    },
    interviewQA: [
      { q: 'Which IETF RFCs govern VXLAN encapsulation, EVPN control plane, IP Prefix routing, and EVPN DCI interconnect?', a: 'B1-B2: RFC 7348 defines VXLAN, RFC 7432/8365 define EVPN over NVO3, RFC 9136 defines Type-5 IP prefixes, and RFC 9014 defines EVPN overlay interconnect. Senior Detail: Together they separate data-plane VXLAN framing (UDP 4789) from AFI 25/SAFI 70 signaling (`ENCAP:8`), while RFC 9014 formalizes multi-site gateway interconnect models (Decoupled vs Integrated, I-ES, UMR). Follow-up: Does NX-OS Multi-Site rely on RFC 9014 UMR? No, NX-OS BGWs propagate Type-2 host routes across sites while hiding remote Leaf PIPs behind the BGW VIP.', difficulty: 'Foundation' },
      { q: 'How does NX-OS EVPN Multi-Site differ from RFC 9014 in how it handles multi-homed Border Gateways?', a: 'B1-B2: RFC 9014 uses manually defined Interconnect Ethernet Segments, whereas NX-OS derives redundancy automatically from `site-id` and Anycast VIPs. Senior Detail: In NX-OS, configuring `evpn multisite border-gateway 100` and sharing `loopback100` (`10.100.100.1`) across `ALPHA-BGW-01/02` creates an implicit active-active VIP for unicast ECMP plus Type-4 DF election for BUM split-horizon without manual 10-byte ESI engineering on every DCI link. Follow-up: When does NX-OS still use PIPs instead of VIPs? When `dci-advertise-pip` is enabled (such as for CloudSec or TRM/vPC BGW scenarios).', difficulty: 'Intermediate' },
      { q: 'Why must a Border Gateway rewrite the Router MAC extended community on re-originated Type-2 and Type-5 EVPN routes?', a: 'B1-B2: Because the remote site sends routed VXLAN packets to the BGW, not directly to the original Leaf switch. Senior Detail: In Symmetric IRB (`TENANT-ERP` L3VNI `50100`), the ingress VTEP (`BETA-LEAF-01`) sets the inner destination MAC of the VXLAN-encapsulated IP packet to the advertised Router MAC (`RMAC`) of the next-hop VTEP. Since `BETA-BGW-01` sends the packet to `ALPHA-BGW-01` (`10.100.100.1`), `ALPHA-BGW-01` must put its own RMAC into the re-originated route so it recognizes and routes the inner frame upon decapsulation. Follow-up: Which command shows the BGW RMAC? `show nve interface nve 1 detail` or `show bgp l2vpn evpn <prefix> detail`.', difficulty: 'Senior' },
      { q: 'If EuroForge acquires a company running non-Cisco EVPN switches in a fourth site, should you peer them directly as a Multi-Site BGW to `ISN-RS-01`?', a: 'B1-B2: No—direct VXLAN Multi-Site peering across different vendors risks incompatible DF, Type-4, and BUM split-horizon behavior. Senior Detail: While RFC 7432/8365/9136 wire formats match for basic unicast, vendor-specific Multi-Site extensions (NX-OS `site-id` Type-4 ES, Anycast VIP BUM suppression, and CloudSec PIP signaling) are not guaranteed to interoperate cleanly. Interconnect the acquired site via L3 VRF-Lite eBGP (or Type-5 border handoff) for `TENANT-OT-WMS` and migrate L2 workloads cleanly if needed. Follow-up: What verification confirms RMAC and Encap compatibility even on an L3 EVPN test? `show bgp l2vpn evpn detail` verifying `ENCAP:8` and valid `Router MAC`.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'RFC 9014 — Interconnect Solution for Ethernet VPN (EVPN) Overlay Networks', url: REFS.rfc9014 },
      { label: 'RFC 8365 — A Network Virtualization Overlay Solution Using EVPN', url: REFS.rfc8365 },
      { label: 'RFC 9136 — IP Prefix Advertisement in EVPN', url: REFS.rfc9136 }
    ]
  });

  // =========================================================================
  // 6. ms5d2c-arch-underlay-isn-reqs
  // =========================================================================
  addTopic(cisco, CAT, SUB_ARCH, {
    id: 'ms5d2c-arch-underlay-isn-reqs',
    title: 'Multi-Site Inter-Site Network (ISN) & Underlay Routing Requirements',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Specify the strict Layer 3 requirements for the Inter-Site Network (ISN): Anycast VIP/PIP reachability, jumbo MTU, BFD sub-second failover, ECMP hashing, and zero VXLAN state inside ISN routers.',
    tags: ['ISN', 'Underlay', 'Anycast VIP', 'BFD', 'Jumbo MTU', 'ECMP'],
    overview: 'The **Inter-Site Network (ISN)** is the Layer 3 routed transport connecting `DC-ALPHA`, `DC-BETA`, and `DR-GAMMA` Border Gateways. Critically, the ISN carries **zero VXLAN awareness**: ISN routers (`ISN-PE-01/02`, MPLS/IP core, or dark-fiber L3 switches) do not run `feature nv overlay`, do not maintain `nve1` interfaces, and do not inspect inner tenant VLANs or VRFs. Their sole mandate is deterministic, high-MTU IP reachability between BGW **Anycast VIPs** (`10.100.100.1`, `10.200.100.1`, `10.230.100.1`) and **PIPs** (`10.100.0.11/12`, `10.200.0.21/22`, `10.230.0.31/32`), paired with fast failure detection (**BFD**) and UDP-port entropy ECMP.',
    keyConcepts: [
      { term: 'Zero VXLAN State in the ISN', detail: 'ISN routers forward standard IPv4 (or IPv6) UDP port `4789` packets purely based on outer BGW VIP/PIP `/32` routes. This allows EuroForge to traverse carrier MPLS L3VPN, dark-fiber IP cores, or dedicated L3 DCI routers without touching carrier VXLAN hardware limits.' },
      { term: 'Anycast VIP (`/32`) + PIP (`/32`) Reachability & ECMP', detail: 'Both `ALPHA-BGW-01` and `ALPHA-BGW-02` advertise `10.100.100.1/32` (`loopback100`) into the ISN underlay (typically via eBGP IPv4 unicast or OSPF/IS-IS), giving `DC-BETA` and `DR-GAMMA` **active-active ECMP** paths across both BGWs. Unique PIPs (`10.100.0.11/32`, `10.100.0.12/32` on `loopback0`) are also advertised to source inter-site eBGP EVPN sessions and CloudSec/TRM traffic.' },
      { term: 'ISN MTU Overhead Budget (>= 1550B / 9216B Target)', detail: 'Standard IPv4 VXLAN adds **50 bytes** (54 bytes if outer 802.1Q tagged); adding **CloudSec** encryption adds another ~32 bytes (82–86 bytes total). Every ISN link and carrier circuit must pass **jumbo MTU** (`9216` end-to-end, or at minimum `1554`–`1600` bytes without fragmentation) because VXLAN DF-bit packets drop silently on undersized WAN links.' },
      { term: 'Sub-Second BFD & BGP Fast External Fallover', detail: 'Because BGW-to-ISN links often traverse optical transponders or WAN L2 circuits where physical link loss may not propagate immediately, enabling **BFD** (`bfd interval 50 min_rx 50 multiplier 3` or calibrated to WAN RTT) on ISN underlay peerings ensures `10.100.100.1/32` reconverges across surviving paths in sub-second timeframes.' }
    ],
    architectureDetails: [
      {
        term: 'EuroForge ISN Underlay Routing & Encapsulation Boundary',
        title: 'EuroForge ISN Underlay Routing & Encapsulation Boundary',
        detail: 'ASCII ISN Transport Path:\n```\n  [ALPHA-BGW-01] (VIP 10.100.100.1 / PIP 10.100.0.11)\n       |  eBGP IPv4 Unicast + BFD (MTU 9216)          \n       v                                              \n  [ISN Core (Pure IP Routing - NO NVE/VXLAN)]  <== ECMP across UDP 4789 src-port\n       ^                                              \n       |  eBGP IPv4 Unicast + BFD (MTU 9216)          \n  [BETA-BGW-01/02] (VIP 10.200.100.1 / PIPs 10.200.0.21-22)\n```'
      },
      {
        term: 'ISN Underlay Routing Protocol Choices (eBGP IPv4 vs IGP)',
        title: 'ISN Underlay Routing Protocol Choices (eBGP IPv4 vs IGP)',
        detail: 'Cisco strongly recommends **eBGP IPv4 Unicast** (with `maximum-paths` enabled on ISN and BGWs) across DCI uplinks rather than stretching site OSPF/IS-IS into the ISN. eBGP provides explicit prefix filtering (`PL-ISN-EXPORT-VIP`), prevents IGP LSA flooding across WAN links, and isolates site-internal OSPF timers from WAN jitter.'
      },
      {
        term: 'Precondition & Risk Warning',
        title: 'Precondition & Risk Warning',
        detail: 'Never advertise `10.100.100.1/32` into the ISN without `evpn multisite dci-tracking` enabled on DCI ports and `maximum-paths` enabled in BGP IPv4 unicast (`maximum-paths 4`). Without `maximum-paths`, `BETA-BGW-01` installs only one path to `10.100.100.1/32`, stranding 50% of BGW capacity; without `df-bit` jumbo MTU testing, 1500-byte tenant TCP flows will suffer silent PMTUD blackholing.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Validate ISN underlay MTU before turning up EVPN overlays by running `ping <remote-vip> packet-size 8900 df-bit source loopback100`. If BFD timer tuning triggers false flaps across a high-jitter WAN link, relax BFD multipliers (`multiplier 5` / `min_rx 250`) or detach BFD on the affected WAN subinterface without tearing down the site-internal fabric.'
      }
    ],
    cliConfigs: [
      {
        title: 'Configure ISN Underlay eBGP IPv4 Unicast, BFD & Jumbo MTU on ALPHA-BGW-01 (Simulated evidence)',
        label: 'Configure ISN Underlay eBGP IPv4 Unicast, BFD & Jumbo MTU on ALPHA-BGW-01 (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9336C-FX2 BGW) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
configure terminal
  feature bfd
  interface Ethernet1/49
    description TO-ISN-PE-01
    no switchport
    mtu 9216
    ip address 172.16.100.1/31
    bfd interval 100 min_rx 100 multiplier 3
    evpn multisite dci-tracking
    no shutdown
  router bgp 65100
    address-family ipv4 unicast
      network 10.100.0.11/32
      network 10.100.100.1/32
      maximum-paths 4
    neighbor 172.16.100.0
      remote-as 65099
      bfd
      address-family ipv4 unicast
        route-map RM-ISN-UNDERLAY-OUT out`
      },
      {
        title: 'Verify Anycast VIP ECMP Paths, BFD State & Jumbo DF-Bit Path MTU (Simulated evidence)',
        label: 'Verify Anycast VIP ECMP Paths, BFD State & Jumbo DF-Bit Path MTU (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9336C-FX2 BGW) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show ip route 10.200.100.1/32
show bfd neighbors
ping 10.200.100.1 source 10.100.100.1 packet-size 1600 df-bit
ping 10.200.100.1 source 10.100.100.1 packet-size 8900 df-bit`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show ip route 10.200.100.1/32` displays equal-cost paths via `ALPHA-BGW-01` ISN uplinks (`maximum-paths 4`), `show bfd neighbors` reports `Up`, and `df-bit` jumbo pings at `1600` and `8900` bytes succeed with 0% loss.',
    comparisonTable: {
      title: 'ISN Underlay Design Options for BGW VIP/PIP Transport',
      headers: ['ISN Underlay Criterion', 'eBGP IPv4 Unicast (Recommended)', 'Stretched OSPF / IS-IS Across ISN'],
      rows: [
        ['Fault & LSA Isolation', 'Complete; only explicit `/32` VIP/PIP routes exchanged', 'LSA/LSP churn propagates across WAN links'],
        ['Prefix Filtering Granularity', 'Inbound/outbound `prefix-list` / `route-map` per peer', 'Limited filtering inside same OSPF area / IS-IS level'],
        ['Anycast VIP Load Sharing', 'Requires `maximum-paths` + `bgp multipath` across AS', 'Native IGP ECMP across equal-cost metrics'],
        ['BFD Integration', 'Per-neighbor `bfd` triggers sub-second BGP withdrawal', 'Per-interface `ip ospf bfd` / `isis bfd`'],
        ['Carrier MPLS L3VPN Fit', 'Native PE-CE eBGP handoff at WAN boundary', 'Requires sham-links / multi-area complexity']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Small SSH/ICMP packets succeed between DC-ALPHA and DC-BETA, while ERP database replication and large HTTP payloads stall',
        causes: [
          'An intermediate ISN switch or carrier L2 circuit enforces `1500`-byte MTU, dropping VXLAN-encapsulated 1550-byte frames with `DF=1`.',
          'Interface MTU was raised on `ALPHA-BGW-01` (`9216`) but missed on `ISN-PE-01` or `BETA-BGW-01`.'
        ],
        resolution: [
          'Run stepped `ping <remote-vip> source loopback100 packet-size <1500..9000> df-bit` hop-by-hop across the ISN to locate the exact MTU bottleneck.',
          'Raise physical and L3 MTU to `9216` (or minimum `1600` across WAN circuits with CloudSec headroom) on every ISN hop.'
        ]
      },
      {
        symptom: 'Only BETA-BGW-01 receives inter-site VXLAN traffic from DC-ALPHA while BETA-BGW-02 DCI links sit idle',
        causes: [
          '`maximum-paths` is missing under `router bgp` `address-family ipv4 unicast` on `ALPHA-BGW-01/02` or ISN core routers.',
          '`BETA-BGW-02` advertises `10.200.100.1/32` with a worse AS-path or MED via a backup WAN link.'
        ],
        resolution: [
          'Configure `maximum-paths 4` (or `maximum-paths eibgp`) under `address-family ipv4 unicast` and ensure equal `AS_PATH` length / MED across `BETA-BGW-01` and `BETA-BGW-02`.',
          'Confirm multiple next-hops appear in `show ip route 10.200.100.1/32`.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: ISN Underlay MTU Budget & Anycast VIP ECMP Verification',
      objectives: ['Calculate exact VXLAN and CloudSec MTU minimums across ISN circuits', 'Verify eBGP multipath and BFD failover for `10.200.100.1/32`'],
      steps: [
        'Calculate minimum required ISN IP MTU for 1500B tenant frames with (a) standard IPv4 VXLAN, (b) outer 802.1Q VXLAN, and (c) CloudSec-encrypted Multi-Site VXLAN.',
        'Draft the `ALPHA-BGW-01` eBGP IPv4 unicast configuration advertising `10.100.100.1/32` and `10.100.0.11/32` with `bfd` and `maximum-paths 4`.',
        'Verify how `ALPHA-BGW-01` handles `10.200.100.1/32` when `BETA-BGW-01` and `BETA-BGW-02` advertise identical metrics through `ISN-PE-01/02`.'
      ]
    },
    interviewQA: [
      { q: 'Does the Inter-Site Network (ISN) need `feature nv overlay`, VXLAN VNIs, or tenant VRFs configured?', a: 'B1-B2: No, the ISN is purely a standard Layer 3 IP network that routes outer VXLAN packets between BGW loopbacks. Senior Detail: ISN routers only need `/32` IP reachability to BGW Anycast VIPs (`10.100.100.1`, `10.200.100.1`, `10.230.100.1`) and PIPs (`loopback0`), plus sufficient MTU for VXLAN headers. Keeping the ISN VXLAN-agnostic lets EuroForge traverse MPLS L3VPN, dark fiber, or IP backbones without touching tenant state. Follow-up: What minimum MTU must the ISN support for unencrypted 1500B tenant frames? 1550 bytes untagged (1554 bytes 802.1Q tagged), with 9216 bytes recommended.', difficulty: 'Foundation' },
      { q: 'Why must both the BGW Anycast VIP (`loopback100`) and unique PIP (`loopback0`) be reachable across the ISN?', a: 'B1-B2: The VIP handles data-plane ECMP load sharing across BGWs, while unique PIPs identify individual BGWs for BGP peering and specific control/data functions. Senior Detail: Remote BGWs send VXLAN data traffic to `10.100.100.1` (Anycast VIP) so ISN ECMP distributes flows across `ALPHA-BGW-01` and `ALPHA-BGW-02`. Meanwhile, eBGP EVPN sessions (`ISN-RS-01`), CloudSec SAs, vPC BGW underlay traffic, and TRM sources require unique per-device `loopback0` PIPs (`10.100.0.11`, `10.100.0.12`). Follow-up: Which CLI command checks VIP reachability with jumbo frames? `ping <remote-vip> source <local-vip> packet-size 8900 df-bit`.', difficulty: 'Intermediate' },
      { q: 'How does BFD interact with eBGP IPv4 unicast on ISN links during an optical transponder brownout?', a: 'B1-B2: BFD detects forwarding failure in milliseconds and triggers immediate BGP route withdrawal instead of waiting 90–180 seconds for BGP hold timers. Senior Detail: When DWDM/carrier equipment masks a remote fiber cut so local SFP link light stays up, standard BGP waits up to 180s to age out. Per-neighbor `bfd` drops the eBGP session within `3 x 100ms = 300ms`, removing the dead path to `10.200.100.1/32` and shifting flows onto the healthy BGW/ISN path. Follow-up: Should you use aggressive 50ms BFD timers across a trans-continental 40ms RTT WAN? No, tune BFD intervals above 2x–3x worst-case RTT jitter to avoid false flaps.', difficulty: 'Senior' },
      { q: 'Why do you configure `maximum-paths` on the ISN IPv4 underlay even when the ISN uses a single carrier AS?', a: 'B1-B2: Without `maximum-paths`, BGP selects only one best path to `10.200.100.1/32`, leaving the second BGW unused for inbound traffic. Senior Detail: Both `BETA-BGW-01` and `BETA-BGW-02` originate `10.200.100.1/32` into eBGP. By default BGP installs a single best path based on lowest Router-ID/peer IP. Enabling `maximum-paths` (and `bgp bestpath as-path multipath-relax` if traversing different ISN transit ASNs) installs equal-cost paths to both BGWs so ISN routers hash flows by outer UDP source port across both gateways. Follow-up: What happens if one BGW sits behind a longer `AS_PATH`? Equal-cost multipath will ignore it unless paths are balanced or `multipath-relax` is evaluated carefully.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco VXLAN EVPN Multi-Site Design and Deployment White Paper', url: REFS.ciscoMsWhitePaper },
      { label: 'Cisco Nexus 9000 NX-OS 10.4(x) VXLAN Configuration Guide — EVPN Multi-Site', url: REFS.nxVxlanMultisite104 }
    ]
  });

  // =========================================================================
  // 7. ms5d2c-arch-overlay-fullmesh-vs-rs
  // =========================================================================
  addTopic(cisco, CAT, SUB_ARCH, {
    id: 'ms5d2c-arch-overlay-fullmesh-vs-rs',
    title: 'Overlay eBGP Full-Mesh vs Multi-Site Route Servers (ISN-RS-01/02): Scalability, Next-Hop Unchanged & RT-Constraint',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Compare direct BGW-to-BGW eBGP full-mesh against external Multi-Site Route Servers (`ISN-RS-01/02`, AS 65099), focusing on `next-hop-unchanged`, `retain route-target all`, `AS_PATH`, and RFC 4684 RT-Constraint.',
    tags: ['Route Server', 'eBGP Full-Mesh', 'next-hop-unchanged', 'RFC 4684', 'ISN-RS', 'Scalability'],
    overview: 'As an enterprise scales beyond two data centers—such as EuroForge interconnecting `DC-ALPHA`, `DC-BETA`, and `DR-GAMMA` (6 BGWs total, or 10+ BGWs across 5 future regions)—maintaining an **eBGP EVPN full-mesh** between every pair of BGWs grows quadratically (`N*(N-1)/2` sessions). Inserting redundant **Multi-Site EVPN Route Servers** (`ISN-RS-01` and `ISN-RS-02` in `ASN 65099`) reduces per-BGW peering to just two sessions regardless of site count. However, unlike standard IP routers, an eBGP EVPN Route Server **must not** put itself in the data path: it requires **`next-hop-unchanged`**, **`retain route-target all`**, **`send-community extended`**, and careful **Route Target Constraint (RFC 4684)** design.',
    keyConcepts: [
      { term: 'Quadratic Mesh (`N*(N-1)/2`) vs Linear Route Server Scaling (`2N`)', detail: 'With 6 BGWs across 3 EuroForge sites, a full-mesh requires `6*5/2 = 15` eBGP EVPN sessions; at 10 sites (20 BGWs), full-mesh hits `190` sessions and every new site touches every existing BGW. With `ISN-RS-01/02`, each BGW maintains only **2** inter-site eBGP sessions, and adding Site #4 requires touching only the new BGWs and the two Route Servers.' },
      { term: 'Mandatory `next-hop-unchanged` on `ISN-RS-01/02`', detail: 'Standard eBGP rewrites `NEXT_HOP` to the sender’s IP (`10.255.99.11`). Because `ISN-RS-01/02` are pure control-plane devices with no NVE interfaces, rewriting `NEXT_HOP` would divert VXLAN data traffic into the Route Server and blackhole every packet. Configuring `next-hop-unchanged` preserves `10.100.100.1` / `10.200.100.1` as the VXLAN tunnel destination.' },
      { term: 'Mandatory `retain route-target all` on Route Servers', detail: 'Because `ISN-RS-01/02` instantiate zero tenant VRFs (`TENANT-ERP`, `TENANT-OT-WMS`) and zero L2VNIs (`10110`), default BGP EVPN filtering would silently discard every incoming EVPN route. `retain route-target all` under `address-family l2vpn evpn` disables local RT import filtering so the Route Server stores and reflects all tenant routes.' },
      { term: 'RFC 4684 Route Target Constraint (`rtfilter`) for Scale', detail: 'When `TENANT-OT-WMS` exists only in `DC-ALPHA` and `DC-BETA` while `DR-GAMMA` hosts only `TENANT-ERP`, flooding `TENANT-OT-WMS` routes to `GAMMA-BGW-01/02` wastes memory. Enabling **RFC 4684 (`address-family ipv4 rtfilter`)** lets BGWs signal only their imported RTs to `ISN-RS-01/02`, suppressing irrelevant tenant updates.' }
    ],
    architectureDetails: [
      {
        term: 'Full-Mesh eBGP vs Dedicated ISN-RS-01/02 Control-Plane Topology',
        title: 'Full-Mesh eBGP vs Dedicated ISN-RS-01/02 Control-Plane Topology',
        detail: 'ASCII Control-Plane Scaling Contrast:\n```\n  Full-Mesh (O(N^2) sessions)             Route Server Model (O(2N) sessions)\n  [ALPHA-BGW-01/02]---[BETA-BGW-01/02]    [ALPHA-BGW-01/02]    [BETA-BGW-01/02]\n         \\    \\       /    /                      \\     \\      /     /\n          \\    \\     /    /                        v     v    v     v\n           [GAMMA-BGW-01/02]                       [ISN-RS-01] [ISN-RS-02] (AS 65099)\n                                                         ^     ^\n                                                         |     |\n                                                    [GAMMA-BGW-01/02]\n```'
      },
      {
        term: 'Multi-Site Route Server Platform Choice',
        title: 'Multi-Site Route Server Platform Choice',
        detail: 'Because `ISN-RS-01/02` never forward VXLAN data-plane packets, they do not need high-radix 100G ASICs or NVE hardware tables; they can run on dedicated Nexus 9300 control-plane appliances, Cisco Catalyst 8000v / IOS-XRv virtual route reflectors, or NX-OS 9000v control-plane VMs—provided the OS supports `l2vpn evpn`, `next-hop-unchanged`, `retain route-target all`, and sufficient BGP RIB memory.'
      },
      {
        term: 'Precondition & Risk Warning',
        title: 'Precondition & Risk Warning',
        detail: 'Never enable `next-hop-self` or forget `next-hop-unchanged` on `ISN-RS-01/02` outbound eBGP policies; even a single missing `next-hop-unchanged` statement causes BGWs to build NVE tunnels toward `10.255.99.11` (the Route Server), immediately blackholing all inter-site traffic.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Always deploy `ISN-RS-01` and `ISN-RS-02` as an active-active pair so maintenance or policy edits affect one RS at a time. Before activating `rtfilter` (RFC 4684) on a live Route Server, note that adding a new address-family resets the BGP session unless Graceful Restart (`bgp graceful-restart`) is enabled; stage on `ISN-RS-02` first while `ISN-RS-01` holds all routes.'
      },
        { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Rollback: maintain an active backup direct eBGP BGW neighbor group or revert to the pre-change ISN Route-Server neighbor configuration via saved NX-OS checkpoint before draining routes.' }
      ],
    cliConfigs: [
      {
        title: 'ISN-RS-01 (ASN 65099) Multi-Site EVPN Route Server Configuration (Simulated evidence)',
        label: 'ISN-RS-01 (ASN 65099) Multi-Site EVPN Route Server Configuration (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Control-Plane Route Server) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
router bgp 65099
  router-id 10.255.99.11
  address-family l2vpn evpn
    retain route-target all
  template peer TP-MS-BGW
    ebgp-multihop 5
    update-source loopback0
    address-family l2vpn evpn
      send-community extended
      next-hop-unchanged
  neighbor 10.100.0.11
    remote-as 65100
    inherit peer TP-MS-BGW
  neighbor 10.200.0.21
    remote-as 65200
    inherit peer TP-MS-BGW
  neighbor 10.230.0.31
    remote-as 65300
    inherit peer TP-MS-BGW`
      },
      {
        title: 'Verify Unchanged BGW VIP Next-Hops & RT-Constraint Filtering on ISN-RS-01 (Simulated evidence)',
        label: 'Verify Unchanged BGW VIP Next-Hops & RT-Constraint Filtering on ISN-RS-01 (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Control-Plane Route Server) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show bgp l2vpn evpn summary
show bgp l2vpn evpn 10.10.110.50/32
! Confirm Next-Hop remains 10.100.100.1 (DC-ALPHA VIP), NOT 10.255.99.11 (ISN-RS-01)
show bgp ipv4 rtfilter summary`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show bgp l2vpn evpn 10.10.110.50/32` on `ISN-RS-01` and `BETA-BGW-01` shows `next-hop` preserved as `10.100.100.1` (never `10.255.99.11`), and `show bgp l2vpn evpn summary` confirms linear `2N` peering per BGW.',
    comparisonTable: {
      title: 'Inter-Site Control-Plane Topology: Direct Full-Mesh vs ISN Route Servers',
      headers: ['Design Metric', 'Direct eBGP Full-Mesh', 'Dedicated ISN Route Servers (`ISN-RS-01/02`)'],
      rows: [
        ['Session Count (3 Sites / 6 BGWs)', '15 inter-site BGP sessions', '12 sessions total (2 per BGW; linear growth)'],
        ['Session Count (6 Sites / 12 BGWs)', '66 inter-site BGP sessions', '24 sessions total (still 2 per BGW)'],
        ['New Site Onboarding Touchpoints', 'Must update every existing BGW in all sites', 'Configure only new BGWs + `ISN-RS-01/02`'],
        ['Next-Hop Handling', 'Native eBGP sets Next-Hop to sending BGW VIP', 'Requires explicit `next-hop-unchanged` on RS'],
        ['RT Retention & Filtering', 'BGWs use `retain route-target all` locally', 'RS requires `retain route-target all` + optional `rtfilter`'],
        ['Control-Plane Fault Isolation', 'Peer session failure affects 1 BGW pair', 'Dual RS (`01/02`) eliminates single point of failure']
      ]
    },
    troubleshooting: [
      {
        symptom: 'BETA-BGW-01 installs NVE peer `10.255.99.11` (ISN-RS-01) and drops all inter-site TENANT-ERP VXLAN packets',
        causes: [
          '`next-hop-unchanged` was omitted from the `l2vpn evpn` neighbor/template configuration on `ISN-RS-01`.',
          'Standard eBGP overwrote `10.100.100.1` with `10.255.99.11`, pointing VXLAN data traffic at a control-plane-only Route Server.'
        ],
        resolution: [
          'Add `next-hop-unchanged` under `address-family l2vpn evpn` on `ISN-RS-01` and `ISN-RS-02` toward all BGW neighbors.',
          'Issue `clear bgp l2vpn evpn * soft` and verify `show nve peers` on `BETA-BGW-01` shows `10.100.100.1` instead of `10.255.99.11`.'
        ]
      },
      {
        symptom: 'ISN-RS-01 accepts EVPN routes from ALPHA-BGW-01 in `Received`, yet advertises 0 routes to BETA-BGW-01',
        causes: [
          '`retain route-target all` is missing under `router bgp 65099 -> address-family l2vpn evpn` on `ISN-RS-01`.',
          'Without local VRFs/VNIs matching `65000:10110`, `ISN-RS-01` silently rejects routes before storing them in BGP RIB.'
        ],
        resolution: [
          'Configure `retain route-target all` under `address-family l2vpn evpn` on both `ISN-RS-01` and `ISN-RS-02`.',
          'Verify `show bgp l2vpn evpn summary` displays non-zero `PfxRcd` and `show bgp l2vpn evpn neighbors 10.200.0.21 advertised-routes` populates.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Deploying Dual Multi-Site Route Servers (ISN-RS-01/02) with `next-hop-unchanged`',
      objectives: ['Calculate session reduction across 3–6 EuroForge sites', 'Verify `next-hop-unchanged` and `retain route-target all` on `ISN-RS-01`'],
      steps: [
        'Compare total eBGP sessions for 3, 4, and 6 dual-BGW sites under Full-Mesh vs `ISN-RS-01/02`.',
        'Write the `ISN-RS-01` BGP template for `DC-ALPHA`, `DC-BETA`, and `DR-GAMMA` including `next-hop-unchanged`, `retain route-target all`, and `ebgp-multihop 5`.',
        'Explain how adding `address-family ipv4 rtfilter` prevents `DR-GAMMA` from receiving `TENANT-OT-WMS` routes if `GAMMA-BGW-01/02` do not host `L3VNI 50200`.'
      ]
    },
    interviewQA: [
      { q: 'When should an enterprise choose Multi-Site Route Servers (`ISN-RS-01/02`) over a direct eBGP full-mesh between BGWs?', a: 'B1-B2: With only two sites, direct BGW full-mesh is simple; at three or more sites, Route Servers prevent quadratic BGP session sprawl. Senior Detail: Direct peering between 2 sites (4 BGWs) requires only 4 inter-site sessions, whereas 5 sites (10 BGWs) require 45 sessions and touch every existing BGW during new site turn-ups. Deploying `ISN-RS-01/02` bounds each BGW to 2 inter-site sessions regardless of total regions. Follow-up: What happens if both `ISN-RS-01` and `ISN-RS-02` go offline simultaneously? Existing BGP sessions time out and routes withdraw unless Graceful Restart / Long-Lived GR is configured.', difficulty: 'Foundation' },
      { q: 'Why are `next-hop-unchanged` and `retain route-target all` both mandatory on an eBGP EVPN Route Server?', a: 'B1-B2: `retain route-target all` prevents the RS from dropping routes for VRFs it does not own, and `next-hop-unchanged` keeps data traffic flowing directly between BGWs. Senior Detail: Since `ISN-RS-01` has no tenant VRFs or NVE interfaces, without `retain route-target all` it discards all incoming EVPN NLRIs. Without `next-hop-unchanged`, eBGP overwrites `10.100.100.1` with `10.255.99.11`, diverting VXLAN encapsulation into the control-plane RS. Follow-up: Does `ISN-RS-01` need `peer-type fabric-external`? No, `peer-type fabric-external` belongs on the BGWs, not on the RS.', difficulty: 'Intermediate' },
      { q: 'How does RFC 4684 Route Target Constraint (`rtfilter`) improve Route Server and BGW scale in multi-tenant environments?', a: 'B1-B2: RT-Constraint tells the Route Server which tenants each site actually hosts so it stops sending unneeded routes. Senior Detail: By negotiating `address-family ipv4 rtfilter`, `GAMMA-BGW-01` advertises RT membership for `65000:50100` (`TENANT-ERP`) and omits `65000:50200` (`TENANT-OT-WMS`) if OT/WMS is absent in `DR-GAMMA`. `ISN-RS-01` builds an outbound RT filter per BGW, saving BGP RIB memory and CPU on BGWs that do not host every tenant. Follow-up: Why must `retain route-target all` still be carefully paired or checked with RT-Constraint? The RS must receive all RTs from BGWs via `rtfilter` to know who wants what.', difficulty: 'Senior' },
      { q: 'If `ISN-RS-01` runs on virtual appliances inside DC-ALPHA and DC-BETA, how do you prevent a site power loss from isolating the surviving sites control plane?', a: 'B1-B2: Place `ISN-RS-01` and `ISN-RS-02` in separate failure domains (or outside the site overlays in the WAN/cloud) and ensure their loopbacks route via the ISN underlay. Senior Detail: Hosting both Route Servers inside `DC-ALPHA` creates a fate-sharing trap: if `DC-ALPHA` loses power, `DC-BETA` and `DR-GAMMA` lose their inter-site control plane too. Place `ISN-RS-01` in `DC-ALPHA` OOB/ISN core, `ISN-RS-02` in `DC-BETA` (or a third neutral PoP like `DR-GAMMA`), and advertise their `/32` loopbacks independently over the ISN underlay. Follow-up: What happens if `ALPHA-BGW-01` uses `rewrite-evpn-rt-asn` while peering with `ISN-RS-01`? It can rewrite auto-RTs to `65099:VNI`, so use explicit shared RTs instead.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco VXLAN EVPN Multi-Site Design and Deployment White Paper', url: REFS.ciscoMsWhitePaper },
      { label: 'RFC 4684 — Constrained Route Distribution (Route Target Constraint)', url: REFS.rfc4684 }
    ]
  });

  // =========================================================================
  // 8. ms5d2c-arch-route-reorigination
  // =========================================================================
  addTopic(cisco, CAT, SUB_ARCH, {
    id: 'ms5d2c-arch-route-reorigination',
    title: 'EVPN Route Re-origination at Border Gateways (Local VTEP -> BGW VIP/PIP Substitution)',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Trace the exact two-stage BGP EVPN re-origination pipeline at Border Gateways: replacing Leaf PIPs with Anycast VIPs (or PIPs), rewriting Router MACs, handling Dual RDs, and preserving MAC mobility sequence numbers.',
    tags: ['Route Re-origination', 'Anycast VIP', 'PIP', 'Dual RD', 'RMAC', 'BGW'],
    overview: 'Route **re-origination** is the heart of Cisco EVPN Multi-Site. Unlike a passive Route Reflector that forwards NLRIs untouched, a Border Gateway (`ALPHA-BGW-01`) **terminates** the site-local EVPN route learned from `ALPHA-LEAF-01` (`10.100.0.101`) and **originates a brand-new EVPN route** toward `ISN-RS-01` (`fabric-external`), and vice versa in the inbound direction. During re-origination, the BGW substitutes the Next-Hop (`10.100.0.101` -> `10.100.100.1`), swaps the **Router MAC** to its own RMAC, assigns an appropriate **Route Distinguisher (RD)**, and copies critical attributes like **MAC Mobility Extended Community** sequence numbers so cross-site vMotion still converges cleanly.',
    keyConcepts: [
      { term: 'Outbound Re-Origination (Site-Internal Leaf -> Anycast VIP)', detail: 'When `ALPHA-BGW-01` receives a Type-2 (`10.10.110.50/32`) or Type-5 (`10.11.210.0/24`) route from `ALPHA-LEAF-01` (`10.100.0.101`), it installs the route locally, then re-originates a new EVPN NLRI toward `ISN-RS-01` with `NEXT_HOP = 10.100.100.1` (Anycast VIP) and `Router MAC = ALPHA-BGW-01 RMAC`.' },
      { term: 'Inbound Re-Origination (Remote VIP -> Local VIP)', detail: 'When `BETA-BGW-01` receives `10.10.110.50/32` with `NEXT_HOP = 10.100.100.1` from `ISN-RS-01`, it programs its own hardware NVE adjacency to `10.100.100.1`, and then re-originates the route into `DC-BETA` iBGP RRs with `NEXT_HOP = 10.200.100.1` (`DC-BETA` BGW VIP) so `BETA-LEAF-01` encapsulates only to its local BGWs.' },
      { term: 'Dual RD Support & Multi-BGW Path Preservation', detail: 'If `ALPHA-BGW-01` and `ALPHA-BGW-02` both re-originated the same Type-2 MAC route with identical RDs (`site-id:VNI`), `ISN-RS-01` (without Add-Path) would only reflect **one** best path (`ALPHA-BGW-01`), hiding `ALPHA-BGW-02` from BGP RIB visibility. NX-OS **Dual RD** assigns a distinct primary/secondary RD per BGW (or unique PIP-derived RD) so Route Servers reflect paths from both BGWs.' },
      { term: 'MAC Mobility Sequence Preservation & `dci-advertise-pip`', detail: 'When a VM moves from `ALPHA-LEAF-01` to `BETA-LEAF-01`, the incremented `MAC Mobility` sequence number (`Seq: 1`) must survive BGW re-origination across both sites so the old site purges the stale MAC. Additionally, enabling `dci-advertise-pip` causes Type-2/5 routes to carry the BGW VIP for unicast while Type-3/CloudSec or vPC BGW can leverage PIP.' }
    ],
    architectureDetails: [
      {
        term: 'End-to-End Route Re-Origination Pipeline (ALPHA-LEAF-01 -> BETA-LEAF-01)',
        title: 'End-to-End Route Re-Origination Pipeline (ALPHA-LEAF-01 -> BETA-LEAF-01)',
        detail: 'ASCII Re-Origination Walkthrough:\n```\n  1) ALPHA-LEAF-01 (10.100.0.101) originates Type-2: 10.10.110.50, NH=10.100.0.101, RMAC=LEAF01\n        |\n        v  [iBGP via ALPHA-SPINE-01/02]\n  2) ALPHA-BGW-01 re-originates to ISN-RS-01:         NH=10.100.100.1 (VIP), RMAC=ALPHA-BGW-01\n        |\n        v  [eBGP next-hop-unchanged via ISN-RS-01]\n  3) BETA-BGW-01 programs remote NVE=10.100.100.1,\n     re-originates into DC-BETA iBGP:               NH=10.200.100.1 (VIP), RMAC=BETA-BGW-01\n        |\n        v  [iBGP via BETA-SPINE-01/02]\n  4) BETA-LEAF-01 installs local NVE=10.200.100.1 -> Sends VXLAN to BETA-BGW-01/02!\n```'
      },
      {
        term: 'Wait-for-RIB / FIB Programming vs Control-Plane Race Conditions',
        title: 'Wait-for-RIB / FIB Programming vs Control-Plane Race Conditions',
        detail: 'NX-OS BGWs do not blindly re-originate local EVPN routes unless the local VTEP (`10.100.0.101`) is reachable in the site underlay and the VNI (`10110` / `50100`) is locally instantiated on the BGW (`interface nve1 -> member vni 10110`). Missing a stretched VNI on a BGW prevents re-origination across sites—even with `retain route-target all`.'
      },
      {
        term: 'Precondition & Risk Warning',
        title: 'Precondition & Risk Warning',
        detail: 'Every stretched L2VNI (`10110`) and L3VNI (`50100`) must be explicitly instantiated on **both** `ALPHA-BGW-01` and `ALPHA-BGW-02` (VLAN, VNI mapping, SVI/VRF, and `nve1` membership). If `VNI 10110` exists on `ALPHA-BGW-01` yet is missing on `ALPHA-BGW-02`, `ALPHA-BGW-02` fails to re-originate or install `10110` routes, causing 50% blackholing for flows hashed onto `10.100.100.1`.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Verify symmetric VNI provisioning across BGW pairs using `show nve vni` before adding `multisite ingress-replication` or bringing up DCI links. If asymmetric re-origination is detected after a VNI change, withdraw the affected BGW cleanly by shutting its DCI links (`dci-tracking` drops `10.100.100.1`) while repairing the VNI stanza.'
      },
        { term: 'Precondition, Risk & Rollback', title: 'Precondition, Risk & Rollback', detail: 'Precondition & Risk: verify matching Anycast VIP and unique PIP assignments across BGW peers before enabling route re-origination, as stale VIPs blackhole inter-site flows. Rollback: shut down only the newly onboarded eBGP DCI neighbor group and restore the baseline checkpoint.' }
      ],
    cliConfigs: [
      {
        title: 'Trace Next-Hop & Router-MAC Transformation Across ALPHA-BGW-01 (Simulated evidence)',
        label: 'Trace Next-Hop & Router-MAC Transformation Across ALPHA-BGW-01 (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9336C-FX2 BGW) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Compare internal route received from ALPHA-LEAF-01 vs route advertised to ISN-RS-01
show bgp l2vpn evpn 10.10.110.50/32
show bgp l2vpn evpn neighbors 10.255.99.11 advertised-routes | include 10.10.110.50|Next
show l2route evpn mac-ip all | include 10.10.110.50`
      },
      {
        title: 'Provision Stretched TENANT-ERP L2VNI 10110 & L3VNI 50100 on ALPHA-BGW-01 for Re-Origination (Simulated evidence)',
        label: 'Provision Stretched TENANT-ERP L2VNI 10110 & L3VNI 50100 on ALPHA-BGW-01 for Re-Origination (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9336C-FX2 BGW) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
configure terminal
  vlan 110
    vn-segment 10110
  vlan 3901
    vn-segment 50100
  interface nve1
    member vni 10110
      multisite ingress-replication
    member vni 50100 associate-vrf
  evpn
    vni 10110 l2
      rd auto
      route-target import 65000:10110
      route-target export 65000:10110`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show bgp l2vpn evpn 10.10.110.50/32` displays the local path via `10.100.0.101`, while `advertised-routes` toward `10.255.99.11` shows the re-originated entry with `Next Hop: 10.100.100.1` and `ALPHA-BGW-01` Router MAC.',
    comparisonTable: {
      title: 'Route Attribute Transformation During BGW Re-Origination',
      headers: ['EVPN Route Field', 'Site-Local (ALPHA-LEAF-01 -> ALPHA-BGW-01)', 'Re-Originated (ALPHA-BGW-01 -> ISN-RS-01)'],
      rows: [
        ['BGP Next-Hop', '`10.100.0.101` (Leaf PIP)', '`10.100.100.1` (BGW Anycast VIP)'],
        ['Router MAC ExtComm', '`ALPHA-LEAF-01` System RMAC', '`ALPHA-BGW-01` System RMAC'],
        ['Route Distinguisher (RD)', 'Leaf RD (`10.100.0.101:32877`)', 'BGW RD / Dual RD (`10.100.0.11:...` or Site-RD)'],
        ['Route Target (RT)', '`65000:10110` / `65000:50100`', 'Preserved (or rewritten if `rewrite-evpn-rt-asn`)'],
        ['MAC Mobility Sequence', '`Seq: N` (e.g. `0` or `1`)', 'Preserved (`Seq: N`) across site boundary']
      ]
    },
    troubleshooting: [
      {
        symptom: 'ALPHA-BGW-01 receives Type-2 route for 10.10.110.50/32 from ALPHA-LEAF-01, yet never advertises it to ISN-RS-01',
        causes: [
          'L2VNI `10110` (or its VLAN `110` / `vn-segment 10110`) is missing under `interface nve1` or `evpn` on `ALPHA-BGW-01`.',
          '`multisite ingress-replication` (or DCI multicast group) is missing under `member vni 10110` on `interface nve1`.'
        ],
        resolution: [
          'Verify `member vni 10110` with `multisite ingress-replication` and `member vni 50100 associate-vrf` are configured identically on `ALPHA-BGW-01` and `ALPHA-BGW-02`.',
          'Check `show nve vni 10110` shows `Mode: CP`, `State: Up`, and `MS IR: Enabled`.'
        ]
      },
      {
        symptom: 'During VM vMotion from DC-ALPHA to DC-BETA, traffic from DR-GAMMA continues hitting DC-ALPHA VIP 10.100.100.1',
        causes: [
          'Sticky bit or missing MAC Mobility sequence propagation caused `DC-BETA` to advertise `Seq: 0` instead of `Seq: 1`.',
          'Silent VM did not emit a GARP/RARP upon arrival in `DC-BETA`, so `BETA-LEAF-01` has not learned and advertised the moved MAC yet.'
        ],
        resolution: [
          'Verify `show bgp l2vpn evpn <mac> detail` shows `MAC Mobility` sequence incremented (`Seq: 1`) on `BETA-BGW-01` and `GAMMA-BGW-01`.',
          'Trigger GARP/ping from the migrated VM or check hypervisor vSwitch "Notify Switches" setting so `BETA-LEAF-01` learns the MAC immediately.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Tracing Two-Stage Next-Hop & RMAC Re-Origination',
      objectives: ['Map every field change from Leaf PIP to BGW VIP to Remote BGW VIP', 'Verify VNI provisioning requirements on BGW pairs'],
      steps: [
        'Write out all 4 hops of a Type-2 MAC/IP route from `ALPHA-LEAF-01` (`10.100.0.101`) to `BETA-LEAF-01` (`10.200.0.101`) showing `Next-Hop`, `RMAC`, and `AS_PATH` at each step.',
        'Explain why `BETA-LEAF-01` installs `10.200.100.1` instead of `10.100.100.1` in its hardware NVE peer table.',
        'Describe the exact failure signature if `ALPHA-BGW-02` lacks `member vni 10110` while advertising `10.100.100.1/32`.'
      ]
    },
    interviewQA: [
      { q: 'Why does a Border Gateway replace the Leaf VTEP Next-Hop with its own Anycast VIP (`10.100.100.1`) during EVPN route re-origination?', a: 'B1-B2: Replacing the Leaf PIP with the BGW VIP terminates the VXLAN tunnel at the site border and hides internal Leaf topology from remote sites. Senior Detail: Remote sites only need to reach `10.100.100.1` to deliver traffic to any host in `DC-ALPHA`, bounding remote NVE peer tables, hiding internal Leaf churn, and allowing ECMP distribution across `ALPHA-BGW-01/02`. Follow-up: Does `BETA-LEAF-01` ever see `10.100.100.1`? No, `BETA-BGW-01/02` re-originate the route again into `DC-BETA` with `10.200.100.1`.', difficulty: 'Foundation' },
      { q: 'Why must a stretched L2VNI (`10110`) be configured on ALPHA-BGW-01/02 even though no servers connect directly to the BGWs?', a: 'B1-B2: A BGW cannot terminate, bridge, or re-originate VXLAN traffic for a VNI that does not exist in its own NVE and VLAN database. Senior Detail: Unlike an L3 core router or Spine Route Reflector, a BGW is a data-plane VXLAN VTEP that decapsulates and re-encapsulates frames for `VNI 10110`. Without `vlan 110 -> vn-segment 10110`, `evpn -> vni 10110 l2`, and `interface nve1 -> member vni 10110`, NX-OS drops the route and never re-originates it across the DCI. Follow-up: What about `L3VNI 50100`? It must also be instantiated on every BGW via `vrf context TENANT-ERP` and `member vni 50100 associate-vrf`.', difficulty: 'Intermediate' },
      { q: 'How does Dual RD on NX-OS 10.4 BGWs help when `ISN-RS-01/02` sit between active-active BGW pairs?', a: 'B1-B2: Dual RD gives each BGW a distinct Route Distinguisher so the Route Server reflects paths from both BGWs instead of hiding one. Senior Detail: In standard BGP without Add-Path, an RR or Route Server selects one best path per `(RD, Prefix)` key. If `ALPHA-BGW-01` and `ALPHA-BGW-02` shared an identical `site-id:VNI` RD, `ISN-RS-01` would drop the second BGW path. Using unique per-BGW RDs (`rd auto` from `loopback0`) or NX-OS Dual RD preserves both BGWs in the RS RIB for resilience and fast failover. Follow-up: How does `DC-BETA` still load-balance to `DC-ALPHA` even if only `10.100.100.1` is needed? Because both BGWs share `10.100.100.1` in the ISN underlay ECMP.', difficulty: 'Senior' },
      { q: 'During an inter-site VM live migration from `ALPHA-LEAF-01` to `BETA-LEAF-01`, what breaks if a BGW drops or resets the MAC Mobility sequence number?', a: 'B1-B2: Other sites cannot tell which location is newer, causing traffic to split or stick to the old site. Senior Detail: RFC 7432 MAC Mobility relies on monotonically increasing sequence numbers (`Seq: 0` -> `Seq: 1`). When `BETA-LEAF-01` learns the moved MAC and advertises `Seq: 1`, `BETA-BGW-01` must preserve `Seq: 1` when re-originating to `ISN-RS-01`, and `ALPHA-BGW-01` must preserve `Seq: 1` when re-originating to `ALPHA-LEAF-01` so `ALPHA-LEAF-01` withdraws its stale `Seq: 0` route. Resetting `Seq` to `0` triggers tie-breaker fallback or permanent duplicate MAC suppression. Follow-up: What command confirms the current sequence number on a BGW? `show bgp l2vpn evpn <mac> detail`.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS 10.4(x) VXLAN Configuration Guide — EVPN Multi-Site', url: REFS.nxVxlanMultisite104 },
      { label: 'Cisco VXLAN EVPN Multi-Site Design and Deployment White Paper', url: REFS.ciscoMsWhitePaper }
    ]
  });

  // =========================================================================
  // 9. ms5d2c-arch-intersite-propagation-scope
  // =========================================================================
  addTopic(cisco, CAT, SUB_ARCH, {
    id: 'ms5d2c-arch-intersite-propagation-scope',
    title: 'What Stays Site-Local vs What Propagates Across Site Boundaries (Type 1/2/3/4/5)',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Classify every BGP EVPN NLRI (Type 1, Type 2, Type 3, Type 4, Type 5) by whether it remains trapped inside DC-ALPHA or is selectively re-originated across the ISN to DC-BETA and DR-GAMMA.',
    tags: ['EVPN Route Types', 'Type 1', 'Type 2', 'Type 3', 'Type 4', 'Type 5'],
    overview: 'A frequent misconception in EVPN Multi-Site design is assuming every BGP EVPN route inside `DC-ALPHA` floods across the DCI to `DC-BETA`. In reality, Cisco NX-OS Border Gateways enforce strict **route-type scope isolation**. Site-local **Type-1 (Ethernet Auto-Discovery)** and **Type-4 (Ethernet Segment)** routes generated for server-facing vPC/ESI multihoming stay strictly inside `DC-ALPHA`—because `DC-BETA` has zero reason to know which local Leaf ports a server uses. Conversely, **Type-2 (MAC/IP)**, **Type-3 (IMET)**, and **Type-5 (IP Prefix)** routes for stretched VNIs/VRFs are selectively re-originated across `fabric-external` peers, while BGWs synthesize their own **Multi-Site Type-4** routes for site-level DF coordination.',
    keyConcepts: [
      { term: 'Site-Local Only: Server-Facing Type-1 (EAD) & Leaf Type-4 (ES)', detail: 'When a bare-metal host or hypervisor dual-homes to `ALPHA-LEAF-01/02` via vPC or EVPN ESI, the resulting Type-1 EAD-per-ES/EAD-per-EVI and Leaf Type-4 ES routes stay confined to `DC-ALPHA` (`AS 65100`). `ALPHA-BGW-01/02` never leak Leaf-level ESI topology across the ISN.' },
      { term: 'Stretched L2VNI Only: Type-2 MAC/IP & Type-3 IMET (`10110`)', detail: 'Type-2 MAC-only and MAC+IP host routes plus Type-3 Inclusive Multicast Ethernet Tag (**IMET**) routes for stretched `TENANT-ERP` L2VNI `10110` are re-originated by `ALPHA-BGW-01/02` toward `DC-BETA` and `DR-GAMMA`. Non-stretched local L2VNIs (`10210` in `TENANT-OT-WMS`) stay completely site-local.' },
      { term: 'Multi-Site Border Type-4 ES Routes (BGW-to-BGW Only)', detail: 'Although Leaf ES Type-4 routes stay local, BGWs themselves exchange Multi-Site Type-4 routes across `fabric-external` / site boundaries derived from their `site-id` (`100`, `200`, `300`) to track peer BGW liveness and elect a single Designated Forwarder per site.' },
      { term: 'Inter-Site L3 Reachability: Type-5 IP Prefix (`50100`, `50200`)', detail: 'EVPN **Type-5** subnet/summary prefixes propagate across sites for both `TENANT-ERP` (`L3VNI 50100`) and L3-only `TENANT-OT-WMS` (`L3VNI 50200`), allowing `DC-ALPHA` (`10.11.210.0/24`) and `DC-BETA` (`10.12.220.0/24`) to route without stretching any L2 broadcast domain.' }
    ],
    architectureDetails: [
      {
        term: 'EVPN Route-Type Scope Matrix Across EuroForge Boundaries',
        title: 'EVPN Route-Type Scope Matrix Across EuroForge Boundaries',
        detail: 'ASCII Boundary Filter:\n```\n  Inside DC-ALPHA (Leaf <-> BGW)          Boundary Filter at ALPHA-BGW         Across ISN -> DC-BETA\n  ------------------------------          --------------------------         ---------------------\n  Type-1 (Leaf vPC/ESI EAD)          ==>  [DROPPED / SITE-LOCAL ONLY]\n  Type-4 (Leaf Server ESI)           ==>  [DROPPED / SITE-LOCAL ONLY]\n  Type-2 (Local-only L2VNI 10210)    ==>  [DROPPED (No DCI/RT match)]\n  Type-2 (Stretched L2VNI 10110)     ==>  [RE-ORIGINATED -> VIP]        ==>  Type-2 (NH=10.100.100.1)\n  Type-3 (IMET for L2VNI 10110)      ==>  [RE-ORIGINATED -> VIP/PIP]    ==>  Type-3 (IR BUM list)\n  Type-4 (BGW Multi-Site ES 100)     ==>  [GENERATED BY BGW]            ==>  Type-4 (DF / Site Tracking)\n  Type-5 (L3VNI 50100 / 50200)       ==>  [RE-ORIGINATED -> VIP]        ==>  Type-5 (NH=10.100.100.1)\n```'
      },
      {
        term: 'ARP/ND Host Route Leakage vs Summarized Type-5 Design',
        title: 'ARP/ND Host Route Leakage vs Summarized Type-5 Design',
        detail: 'For `TENANT-OT-WMS` (`L3VNI 50200`, L3-only), `DC-ALPHA` hosts in `10.11.210.0/24` only need the `/24` Type-5 prefix (or aggregate `/16`) advertised across the ISN—not `/32` Type-2 host routes! Keeping `L2VNI 10210` site-local automatically prevents `/32` Type-2 host-route explosion across `DC-BETA` and `DR-GAMMA`, conserving hardware host-route tables.'
      },
      {
        term: 'Precondition & Risk Warning',
        title: 'Precondition & Risk Warning',
        detail: 'Never advertise `TENANT-OT-WMS` local L2VNI (`10210`) under `evpn -> vni 10210 l2` with a shared cross-site Route Target or `multisite ingress-replication` if the design intent is L3-only; doing so leaks local Type-2 and Type-3 BUM routes across the ISN and risks overlapping-VLAN collisions across sites.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Audit `show bgp l2vpn evpn neighbors 10.255.99.11 advertised-routes` after onboarding any new VNI to verify that only intended L2VNIs (`10110`) and L3VNIs (`50100`, `50200`) cross the ISN. If a site-local L2VNI (`10210`) accidentally leaks Type-2/Type-3 routes, remove `multisite ingress-replication` from `member vni 10210` on the BGWs (or omit `10210` from BGW `nve1` altogether) and keep its RT site-unique.'
      }
    ],
    cliConfigs: [
      {
        title: 'Verify Filtered vs Propagated EVPN Route Types on ALPHA-BGW-01 (Simulated evidence)',
        label: 'Verify Filtered vs Propagated EVPN Route Types on ALPHA-BGW-01 (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9336C-FX2 BGW) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show bgp l2vpn evpn neighbors 10.255.99.11 advertised-routes | include \\[1\\]|\\[2\\]|\\[3\\]|\\[4\\]|\\[5\\]
show bgp l2vpn evpn route-type 1
show bgp l2vpn evpn route-type 5 vni 50200`
      },
      {
        title: 'Enforce L3-Only Type-5 Isolation for TENANT-OT-WMS on ALPHA-BGW-01 (Simulated evidence)',
        label: 'Enforce L3-Only Type-5 Isolation for TENANT-OT-WMS on ALPHA-BGW-01 (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9336C-FX2 BGW) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! TENANT-OT-WMS uses L3VNI 50200 only on BGWs; local L2VNI 10210 stays on ALPHA Leaves/Spines
configure terminal
  vlan 3902
    name L3VNI-TENANT-OT-WMS
    vn-segment 50200
  vrf context TENANT-OT-WMS
    vni 50200
    rd auto
    address-family ipv4 unicast
      route-target both 65000:50200
      route-target both 65000:50200 evpn
  interface nve1
    member vni 50200 associate-vrf`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `advertised-routes` toward `10.255.99.11` contains zero Leaf Type-1/Type-4 routes and zero `L2VNI 10210` routes, while propagating Type-2/Type-3 for `L2VNI 10110`, BGW Type-4 for `site-id 100`, and Type-5 for `L3VNI 50100` and `50200`.',
    comparisonTable: {
      title: 'EVPN Route-Type Propagation Across Multi-Site Boundaries',
      headers: ['EVPN Route Type', 'Purpose', 'Propagates Across ISN?', 'BGW Behavior'],
      rows: [
        ['Type-1 (EAD-ES / EAD-EVI)', 'Local Leaf ESI / vPC aliasing & mass-withdraw', 'No (Site-Local Only)', 'Consumed locally by `ALPHA-BGW-01/02`; never advertised to `ISN-RS-01`'],
        ['Type-2 (MAC / MAC+IP)', 'Host reachability in stretched L2VNI (`10110`)', 'Yes (Stretched L2VNIs only)', 'Re-originated with VIP `10.100.100.1` + BGW RMAC; local-only L2VNIs stay internal'],
        ['Type-3 (IMET)', 'BUM Ingress Replication peer discovery', 'Yes (Stretched L2VNIs only)', 'Re-originated for `10110` (`multisite ingress-replication`)'],
        ['Type-4 (Leaf Server ES)', 'Leaf-level multihomed server DF election', 'No (Site-Local Only)', 'Filtered at site boundary'],
        ['Type-4 (BGW Multi-Site ES)', 'BGW site-level DF & peering health (`site-id`)', 'Yes (BGW-to-BGW / RS)', 'Generated by BGWs per `site-id` for BUM split-horizon'],
        ['Type-5 (IP Prefix)', 'Subnet/external/L3-only VRF routing (`50100`/`50200`)', 'Yes (Shared Tenant VRFs)', 'Re-originated with VIP `10.100.100.1` + BGW RMAC']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Host-route (/32) tables on BETA-LEAF-01 unexpectedly fill up with TENANT-OT-WMS endpoints from DC-ALPHA',
        causes: [
          'L2VNI `10210` was inadvertently stretched onto `ALPHA-BGW-01/02` and `BETA-BGW-01/02` with `multisite ingress-replication` and shared RT.',
          'Type-2 `/32` MAC-IP host routes are propagating across sites instead of summarized Type-5 `/24` prefixes via `L3VNI 50200`.'
        ],
        resolution: [
          'Remove `L2VNI 10210` from BGW `nve1` Multi-Site configuration (`no member vni 10210` on BGWs if BGWs host no OT-WMS servers).',
          'Advertise only `10.11.210.0/24` as an EVPN Type-5 prefix under `TENANT-OT-WMS` (`L3VNI 50200`).'
        ]
      },
      {
        symptom: 'Server attached via vPC/ESI on ALPHA-LEAF-01/02 fails fast convergence locally, or engineer looks for Type-1 EAD routes on BETA-BGW-01',
        causes: [
          'Misconception that Type-1 EAD routes should appear on remote BGWs for `DC-ALPHA` hosts.',
          'Or internal `ALPHA-SPINE-01/02` RR session dropped Type-1 routes inside `DC-ALPHA`.'
        ],
        resolution: [
          'Confirm Type-1 EAD routes exist inside `DC-ALPHA` on `ALPHA-BGW-01` via `show bgp l2vpn evpn route-type 1`; verify they are absent by design on `BETA-BGW-01`.',
          'Remember `DC-BETA` relies only on `ALPHA-BGW-01/02` VIP `10.100.100.1`, never on `DC-ALPHA` Leaf Type-1 aliasing.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Auditing Route-Type Boundary Filtering on ALPHA-BGW-01',
      objectives: ['Separate site-local Type-1/4 from cross-site Type-2/3/5', 'Verify L3-only prefix efficiency for `TENANT-OT-WMS`'],
      steps: [
        'List all 5 EVPN route types present inside `DC-ALPHA` and classify which 3 types cross `ISN-RS-01` for `TENANT-ERP` vs which 1–2 types cross for `TENANT-OT-WMS`.',
        'Calculate BGP RIB savings in `DR-GAMMA` when `TENANT-OT-WMS` propagates one `/24` Type-5 route instead of 500 `/32` Type-2 host routes.',
        'Inspect `ALPHA-BGW-01` NVE configuration to confirm `L2VNI 10210` is omitted from Multi-Site stretch.'
      ]
    },
    interviewQA: [
      { q: 'Why do server-facing EVPN Type-1 (EAD) routes never propagate across an EVPN Multi-Site boundary to remote data centers?', a: 'B1-B2: Remote sites only need to reach the local BGW Anycast VIP, not individual Leaf switches attached to a server. Senior Detail: Type-1 EAD-per-ES and EAD-per-EVI routes exist for intra-site aliasing and mass-withdrawal across Leaves sharing a server ESI. Since `BETA-BGW-01` encapsulates strictly to `10.100.100.1` (`ALPHA-BGW-01/02`), `DC-ALPHA` Leaf-level ESI topology stays hidden behind the VIP. Follow-up: What happens if a server NIC fails on `ALPHA-LEAF-01`? `ALPHA-BGW-01/02` use the site-local Type-1 withdraw to steer decapsulated packets to `ALPHA-LEAF-02` without notifying `DC-BETA`.', difficulty: 'Foundation' },
      { q: 'Which EVPN route types cross the ISN for a stretched Layer 2 VNI (`10110`) vs an L3-only VRF (`50200`)?', a: 'B1-B2: Stretched L2VNIs exchange Type-2 and Type-3 routes (plus BGW Type-4), while L3-only VRFs exchange only Type-5 IP Prefix routes. Senior Detail: For `TENANT-ERP` (`10110` + `50100`), BGWs re-originate Type-2 MAC/IP, Type-3 IMET, and Type-5 routes alongside BGW Type-4 ES routes. For `TENANT-OT-WMS` (`50200` L3-only), no L2VNI is stretched onto the BGWs, so only Type-5 IP prefixes cross the ISN. Follow-up: Why does `TENANT-OT-WMS` still need `L3VNI 50200` on the BGWs? Because inter-site VXLAN routing uses Symmetric IRB encapsulated in `VNI 50200`.', difficulty: 'Intermediate' },
      { q: 'If TENANT-ERP hosts in DC-ALPHA communicate across L3 to TENANT-ERP hosts in a different subnet in DC-BETA, which route types are actually used?', a: 'B1-B2: Inter-subnet traffic can use either Type-2 host IP routes (if both subnets are stretched) or Type-5 subnet routes (if site-local subnets exist). Senior Detail: If `10.10.110.0/24` (`L2VNI 10110`) is stretched and `10.10.120.0/24` (`L2VNI 10120`) is local to `DC-BETA`, `ALPHA-LEAF-01` resolves the `/24` Type-5 route for `10.10.120.0/24` pointing to `10.100.100.1` (`L3VNI 50100`), which routes across the BGWs to `BETA-BGW-01` and down to `BETA-LEAF-01`. Follow-up: Which VNI header appears on the wire across the ISN for that routed flow? `L3VNI 50100`.', difficulty: 'Senior' },
      { q: 'How can an architect inadvertently leak `/32` Type-2 host routes into remote sites for a supposedly L3-only tenant, and how do you audit against it?', a: 'B1-B2: By accidentally putting the site-local L2VNI onto the BGWs with a shared Route Target. Senior Detail: Even if `DC-ALPHA` uses `VLAN 210` (`10210`) and `DC-BETA` uses `VLAN 220` (`10220`), configuring `vni 10210 l2` on `ALPHA-BGW-01` with `multisite ingress-replication` causes `ALPHA-BGW-01` to re-originate Type-2/Type-3 routes into `ISN-RS-01`. Audit `show bgp l2vpn evpn neighbors <rs-ip> advertised-routes` to verify zero Type-2/Type-3 entries exist for L3-only VRFs. Follow-up: Does `advertise-pip` change this? No, VNI membership on `nve1` controls which L2VNIs are stretched.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS 10.4(x) VXLAN Configuration Guide — EVPN Multi-Site', url: REFS.nxVxlanMultisite104 },
      { label: 'RFC 7432 — BGP MPLS-Based Ethernet VPN', url: REFS.rfc7432 }
    ]
  });

  // =========================================================================
  // 10. ms5d2c-arch-tenant-extension-models
  // =========================================================================
  addTopic(cisco, CAT, SUB_ARCH, {
    id: 'ms5d2c-arch-tenant-extension-models',
    title: 'Tenant Extension Models: Stretched L2VNI + L3VNI vs L3-Only VRF Interconnect',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Contrast stretched Layer 2 + Layer 3 tenants (`TENANT-ERP`: L2VNI `10110` + L3VNI `50100`) with L3-only routed tenants (`TENANT-OT-WMS`: L3VNI `50200`) including Asymmetric VNI translation and Distributed Anycast Gateway behavior.',
    tags: ['TENANT-ERP', 'TENANT-OT-WMS', 'L2VNI', 'L3VNI', 'L3-Only', 'Anycast Gateway'],
    overview: 'Not every tenant spanning `DC-ALPHA`, `DC-BETA`, and `DR-GAMMA` should stretch Layer 2 subnets. EuroForge intentionally splits its workloads into two architectural patterns: **`TENANT-ERP`** uses **Stretched L2VNI + L3VNI** (`L2VNI 10110` + `L3VNI 50100`) to preserve `10.10.110.0/24` IP continuity during active-active clustering and DR failover, whereas **`TENANT-OT-WMS`** uses **L3-Only VRF Interconnect** (`L3VNI 50200` only), keeping industrial/warehouse subnets (`10.11.210.0/24` in `DC-ALPHA`, `10.12.220.0/24` in `DC-BETA`) strictly site-local. Choosing L3-only wherever L2 adjacency is unnecessary slashes BUM traffic across the ISN, eliminates cross-site broadcast blast radius, and supports clean BGP summarization.',
    keyConcepts: [
      { term: 'Model A: Stretched L2VNI + L3VNI (`TENANT-ERP`: `10110` + `50100`)', detail: 'Same VLAN/VNI (`10110`) and **Distributed Anycast Gateway** (`10.10.110.1/24`, identical virtual MAC `0000.2222.3333`) exist on Leaves in all connected sites. Intra-subnet traffic stays inside `L2VNI 10110` across BGWs, while inter-subnet traffic routes at the closest Leaf/BGW via `L3VNI 50100`.' },
      { term: 'Model B: L3-Only VRF Interconnect (`TENANT-OT-WMS`: `L3VNI 50200`)', detail: 'Only `L3VNI 50200` (`vrf context TENANT-OT-WMS`) is instantiated on BGWs; local L2VNIs (`10210` in `DC-ALPHA`, `10220` in `DC-BETA`) stay purely on local Leaves. BGWs exchange only EVPN **Type-5** IP prefixes (`10.11.210.0/24`, `10.12.220.0/24`), eliminating inter-site ARP/BUM entirely.' },
      { term: 'Egress-Optimized Local Gateway vs Ingress Tromboning', detail: 'When a stretched `TENANT-ERP` VM in `DC-ALPHA` (`10.10.110.50`) sends traffic to an external subnet or another VRF subnet (`10.10.120.50`), `ALPHA-LEAF-01` routes it locally using its Distributed Anycast Gateway (`10.10.110.1`) rather than tromboning across the DCI—provided return-path host routes or ingress policies align.' },
      { term: 'Asymmetric VNIs Across Merged Sites (NX-OS 10.4)', detail: 'In brownfield mergers where `DC-ALPHA` already assigned `L2VNI 10110` and `DC-BETA` assigned `L2VNI 20110`, NX-OS 10.4 supports **Asymmetric VNIs in Multi-Site** by mapping distinct local VNIs to manually aligned shared Route Targets on the BGWs—though symmetric VNIs remain the clean EuroForge standard.' }
    ],
    architectureDetails: [
      {
        term: 'TENANT-ERP (L2+L3) vs TENANT-OT-WMS (L3-Only) Data-Plane Encapsulation',
        title: 'TENANT-ERP (L2+L3) vs TENANT-OT-WMS (L3-Only) Data-Plane Encapsulation',
        detail: 'ASCII Tenant Model Comparison:\n```\n  TENANT-ERP (Stretched L2+L3)\n  [ALPHA-LEAF: VLAN 110 / L2VNI 10110] --(VNI 10110)--> [ALPHA-BGW] ==(VNI 10110/50100)==> [BETA-BGW]\n  *Same subnet 10.10.110.0/24 & Anycast GW 10.10.110.1 across all sites; ARP/BUM traverses DCI*\n\n  TENANT-OT-WMS (L3-Only Interconnect)\n  [ALPHA-LEAF: 10.11.210.0/24 L2VNI 10210] --(L3VNI 50200)--> [ALPHA-BGW] ==(L3VNI 50200 ONLY)==> [BETA-BGW]\n  *Distinct site subnets; ZERO L2VNI on BGW; ZERO inter-site ARP/BUM*\n```'
      },
      {
        term: 'Return-Path Tromboning Watch-Out in Stretched L2 + North-South Egress',
        title: 'Return-Path Tromboning Watch-Out in Stretched L2 + North-South Egress',
        detail: 'While Distributed Anycast Gateway handles East-West routing locally, **North-South** return traffic from WAN/Internet firewalls into a stretched `10.10.110.0/24` subnet can land at `DC-ALPHA` Border Leaves even if the VM moved to `DC-BETA`, crossing the DCI via `L2VNI 10110` unless `/32` Type-2 host-route injection (or local firewall state sync) steers ingress to the active site.'
      },
      {
        term: 'Precondition & Risk Warning',
        title: 'Precondition & Risk Warning',
        detail: 'Never stretch `L2VNI 10110` across sites with mismatched `fabric forwarding anycast-gateway-mac` values between `DC-ALPHA` and `DC-BETA`. If `ALPHA-LEAF-01` uses `0000.2222.3333` and `BETA-LEAF-01` uses `0000.2222.4444` for `10.10.110.1`, VMs migrating between sites retain stale gateway MAC entries in ARP caches and lose default-gateway connectivity until ARP ages out.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'When onboarding a new tenant like `TENANT-OT-WMS`, always start in **L3-only** mode (`L3VNI 50200`) first; adding a stretched L2VNI later is non-disruptive, whereas un-stretching an active L2 subnet after hosts span multiple sites requires re-IPing workloads. If a stretched `10110` deployment causes DCI BUM saturation, constrain `10110` back to a single site by removing `multisite ingress-replication` on the secondary site BGWs after migrating VMs out.'
      }
    ],
    cliConfigs: [
      {
        title: 'TENANT-ERP Stretched L2VNI 10110 + L3VNI 50100 vs TENANT-OT-WMS L3-Only on ALPHA-BGW-01 (Simulated evidence)',
        label: 'TENANT-ERP Stretched L2VNI 10110 + L3VNI 50100 vs TENANT-OT-WMS L3-Only on ALPHA-BGW-01 (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9336C-FX2 BGW) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
configure terminal
  ! TENANT-ERP: L3VNI 50100 + stretched L2VNI 10110
  vrf context TENANT-ERP
    vni 50100
    rd auto
    address-family ipv4 unicast
      route-target both 65000:50100
      route-target both 65000:50100 evpn
  ! TENANT-OT-WMS: L3VNI 50200 only (no L2VNI on BGW nve1)
  vrf context TENANT-OT-WMS
    vni 50200
    rd auto
    address-family ipv4 unicast
      route-target both 65000:50200
      route-target both 65000:50200 evpn
  interface nve1
    member vni 10110
      multisite ingress-replication
    member vni 50100 associate-vrf
    member vni 50200 associate-vrf`
      },
      {
        title: 'Verify Anycast Gateway MAC Consistency & VRF Route Redistribution (Simulated evidence)',
        label: 'Verify Anycast Gateway MAC Consistency & VRF Route Redistribution (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9336C-FX2 BGW & Leaf) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show running-config | include anycast-gateway-mac
show bgp l2vpn evpn vni 50100
show bgp l2vpn evpn vni 50200
show ip route vrf TENANT-OT-WMS`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show running-config | include anycast-gateway-mac` confirms identical virtual GW MAC across sites, `show bgp l2vpn evpn vni 50200` displays only Type-5 prefixes (`10.11.210.0/24`, `10.12.220.0/24`), and `TENANT-ERP` (`50100` + `10110`) carries both L2 host mobility and L3 inter-subnet routing.',
    comparisonTable: {
      title: 'Tenant Extension Models: TENANT-ERP (L2+L3) vs TENANT-OT-WMS (L3-Only)',
      headers: ['Engineering Criterion', 'Stretched L2VNI + L3VNI (`TENANT-ERP`)', 'L3-Only VRF Interconnect (`TENANT-OT-WMS`)'],
      rows: [
        ['VNIs Configured on BGWs', 'Both `L2VNI 10110` and `L3VNI 50100`', '`L3VNI 50200` only (local L2VNIs stay off BGWs)'],
        ['IP Subnet Design', 'Shared subnet (`10.10.110.0/24`) across sites', 'Unique subnet per site (`10.11.210.0/24` vs `10.12.220.0/24`)'],
        ['Inter-Site BUM / ARP', 'Crosses DCI (bounded by ARP suppression & BGW IR)', 'Zero L2 BUM or ARP traffic crosses the DCI'],
        ['EVPN Routes Across ISN', 'Type-2 MAC/IP, Type-3 IMET, Type-4, Type-5', 'Type-5 IP Prefix routes only'],
        ['Workload Mobility', 'Live vMotion / IP preservation across DCs', 'DNS / GSLB / BGP failover across distinct subnets'],
        ['Failure Blast Radius', 'Shared L2 subnet exposure for `10110`', 'Broadcast domain strictly isolated to each site']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Migrated TENANT-ERP VM loses default gateway 10.10.110.1 connectivity for minutes after moving from DC-ALPHA to DC-BETA',
        causes: [
          '`fabric forwarding anycast-gateway-mac` differs between `DC-ALPHA` Leaves and `DC-BETA` Leaves.',
          'The VM ARP cache still maps `10.10.110.1` to the `DC-ALPHA` virtual MAC, which is unknown on `BETA-LEAF-01`.'
        ],
        resolution: [
          'Standardize `fabric forwarding anycast-gateway-mac 0000.2222.3333` identically across every Leaf in `DC-ALPHA`, `DC-BETA`, and `DR-GAMMA`.',
          'Flush/refresh ARP on the guest or wait for ARP aging once MAC alignment is applied.'
        ]
      },
      {
        symptom: 'TENANT-OT-WMS hosts in DC-ALPHA (10.11.210.0/24) cannot reach DC-BETA (10.12.220.0/24) despite both sites learning Type-5 routes',
        causes: [
          'NVE `member vni 50200 associate-vrf` or `vlan 3902 -> vn-segment 50200` was omitted on one of the BGWs (`BETA-BGW-01`).',
          'Or `advertise l2vpn evpn` is missing under `router bgp -> vrf TENANT-OT-WMS -> address-family ipv4 unicast` on `ALPHA-LEAF-01`.'
        ],
        resolution: [
          'Verify `member vni 50200 associate-vrf` and `vrf context TENANT-OT-WMS` match across all BGWs and Leaves.',
          'Check `show ip route 10.12.220.0/24 vrf TENANT-OT-WMS` on `ALPHA-LEAF-01` shows `segid: 50200` and `tunnelid: 10.100.100.1`.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Provisioning Dual-Model Multi-Tenancy (TENANT-ERP vs TENANT-OT-WMS)',
      objectives: ['Differentiate BGW VNI stanzas for L2+L3 vs L3-only tenants', 'Verify Anycast Gateway MAC uniformity across EuroForge'],
      steps: [
        'Write the BGW configuration differences between `TENANT-ERP` (`10110`/`50100`) and `TENANT-OT-WMS` (`50200`) on `ALPHA-BGW-01`.',
        'Verify why `TENANT-OT-WMS` avoids any `multisite ingress-replication` configuration on `nve1`.',
        'Simulate a VM move in `TENANT-ERP` and identify why `fabric forwarding anycast-gateway-mac` must match on `ALPHA-LEAF-01` and `BETA-LEAF-01`.'
      ]
    },
    interviewQA: [
      { q: 'Why should an architect default to L3-only VRF interconnect (`TENANT-OT-WMS`) rather than stretching L2VNIs (`TENANT-ERP`) everywhere?', a: 'B1-B2: L3-only keeps broadcast storms, ARP traffic, and host MAC tables confined to each data center. Senior Detail: Only workloads with hard clustering or legacy IP-pinning requirements justify stretched L2 (`10110`). L3-only (`L3VNI 50200`) eliminates Type-2/Type-3 overhead across the ISN, permits clean `/24` or `/16` Type-5 route summarization, and eliminates cross-site L2 failure domains. Follow-up: What VNI must still exist on the BGWs for an L3-only tenant? Only the `L3VNI` (`50200 associate-vrf`).', difficulty: 'Foundation' },
      { q: 'How does Distributed Anycast Gateway prevent traffic tromboning when a stretched TENANT-ERP host routes between subnets?', a: 'B1-B2: Every Leaf hosts the same gateway IP and MAC, so inter-subnet routing happens immediately at the local Leaf. Senior Detail: When `10.10.110.50` in `DC-ALPHA` sends packets to `10.10.120.80` in `DC-BETA`, `ALPHA-LEAF-01` acts as `10.10.110.1` (`0000.2222.3333`), routes the packet locally into `L3VNI 50100`, and sends it straight toward `10.100.100.1` -> `10.200.100.1` without first bridging across `L2VNI 10110`. Follow-up: What happens if the Anycast Gateway MAC differs between `DC-ALPHA` and `DC-BETA`? Migrated VMs experience blackholed gateway traffic until their ARP cache expires.', difficulty: 'Intermediate' },
      { q: 'How does NX-OS 10.4 Asymmetric VNI in Multi-Site work, and when should it be used?', a: 'B1-B2: It lets two sites connect stretched services even if they already assigned different internal VNI numbers. Senior Detail: Under Asymmetric VNI support on NX-OS 10.4, `DC-ALPHA` (`L2VNI 10110`) and `DC-BETA` (`L2VNI 20110`) map their local VNIs to shared manual Route Targets on the BGWs, which translate the VNI values during VXLAN re-encapsulation. Use it strictly as a brownfield merger bridge; keep symmetric VNIs (`10110`, `50100`) as the greenfield standard to avoid operational confusion. Follow-up: Can NX-OS BGWs translate both L2VNIs and L3VNIs asymmetrically? Yes, when configured with matching manual RTs per NX-OS 10.4 guidelines.', difficulty: 'Senior' },
      { q: 'Why does North-South ingress from a WAN router into a stretched `TENANT-ERP` subnet (`10.10.110.0/24`) sometimes trombone across the DCI even with Distributed Anycast Gateway?', a: 'B1-B2: External WAN routers see the whole `/24` subnet advertised from both data centers and may send return traffic to the wrong site. Senior Detail: Even if `10.10.110.50` currently runs in `DC-BETA`, both `DC-ALPHA` and `DC-BETA` Border Leaves advertise `10.10.110.0/24` to the WAN. Return traffic landing in `DC-ALPHA` must bridge across `L2VNI 10110` over the ISN to `DC-BETA`. Mitigate by advertising `/32` Type-2 host routes into North-South BGP (EVPN Host Route Injection / LISP / RHI) or pinning active workloads to their primary WAN site. Follow-up: Does `TENANT-OT-WMS` suffer from this? No, because each site owns a unique `/24` (`10.11.210.0/24` vs `10.12.220.0/24`).', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS 10.4(x) VXLAN Configuration Guide — EVPN Multi-Site', url: REFS.nxVxlanMultisite104 },
      { label: 'Cisco VXLAN EVPN Multi-Site Design and Deployment White Paper', url: REFS.ciscoMsWhitePaper }
    ]
  });

  // =========================================================================
  // 11. ms5d2c-arch-multisite-bum-ir
  // =========================================================================
  addTopic(cisco, CAT, SUB_ARCH, {
    id: 'ms5d2c-arch-multisite-bum-ir',
    title: 'Multi-Site BUM Handling with Ingress Replication (TRM-free IR & BGW Split-Horizon)',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Analyze how Ingress Replication (IR) handles Broadcast, Unknown Unicast, and Multicast across the ISN without underlay PIM, including Type-3 IMET lists, BGW DF election, and VXLAN split-horizon.',
    tags: ['BUM', 'Ingress Replication', 'Type-3 IMET', 'Split-Horizon', 'DF Election', 'IR'],
    overview: 'Carrier WANs, MPLS L3VPNs, and cloud/dark-fiber DCI circuits frequently prohibit **PIM Multicast** in the underlay. **Multi-Site Ingress Replication (IR)** enables full stretched-L2 BUM forwarding (`TENANT-ERP` `L2VNI 10110`) over a pure **unicast** ISN. Each BGW learns remote BGW VIPs via **EVPN Type-3 (IMET)** routes and maintains an explicit per-VNI head-end replication list. Crucially, the internal fabric can still run **underlay multicast** (PIM ASM/Bidir) inside `DC-ALPHA` while the DCI side uses **Ingress Replication**—with BGW **Designated Forwarder (DF)** election and **split-horizon** preventing loops and duplicate BUM delivery.',
    keyConcepts: [
      { term: 'Independent Fabric vs DCI BUM Modes', detail: 'NX-OS decouples site-internal BUM from DCI BUM: `DC-ALPHA` can run `mcast-group 239.1.1.110` inside `AS 65100` while `ALPHA-BGW-01/02` configure `multisite ingress-replication` toward `DC-BETA` and `DR-GAMMA` over an IR-only unicast ISN.' },
      { term: 'Type-3 IMET Peer Discovery & Head-End Replication', detail: 'Each BGW originates an EVPN **Type-3 IMET** route for `L2VNI 10110` with PMSI Tunnel Attribute = `Ingress Replication` and Tunnel ID = Anycast VIP (`10.100.100.1`). When `ALPHA-BGW-01` (acting as DF) receives a local BUM frame from `DC-ALPHA`, it creates one unicast VXLAN copy per remote site VIP (`10.200.100.1`, `10.230.100.1`).' },
      { term: 'BGW DF Election & Per-Site Single-Copy Injection', detail: 'Inside `DC-ALPHA`, both `ALPHA-BGW-01` and `ALPHA-BGW-02` listen to local BUM traffic, yet only the elected **Multi-Site DF** for `VNI 10110` forwards that BUM frame out onto the DCI toward remote sites. Likewise, when a remote site sends a BUM packet to `10.100.100.1`, ECMP delivers it to one `ALPHA-BGW`, which injects it into `DC-ALPHA`—and **never** reflects it back out to `DR-GAMMA`.' },
      { term: 'DCI Split-Horizon Rule', detail: 'A packet arriving at `ALPHA-BGW-01` from a **DCI peer** (`BETA-BGW-01`) is permitted to flood *only* into `DC-ALPHA` (`fabric-internal`), never back out to `DR-GAMMA` (`fabric-external`). `BETA-BGW-01` itself already sent a separate IR copy directly to `DR-GAMMA` (`10.230.100.1`).' }
    ],
    architectureDetails: [
      {
        term: 'Multi-Site Ingress Replication & Split-Horizon Forwarding Walk',
        title: 'Multi-Site Ingress Replication & Split-Horizon Forwarding Walk',
        detail: 'ASCII BUM IR Walk:\n```\n  1) Host in DC-ALPHA sends ARP Broadcast on L2VNI 10110 (suppressed if ARP-suppression hits)\n  2) ALPHA-LEAF-01 replicates locally (Fabric Mcast/IR) -> hits ALPHA-BGW-01 (DF) & ALPHA-BGW-02 (Non-DF)\n  3) ALPHA-BGW-02 drops DCI copy (Non-DF); ALPHA-BGW-01 (DF) replicates unicast IR:\n       ---> Copy 1 to 10.200.100.1 (DC-BETA VIP)\n       ---> Copy 2 to 10.230.100.1 (DR-GAMMA VIP)\n  4) BETA-BGW-01 receives DCI BUM -> Floods ONLY inside DC-BETA (Split-Horizon blocks DCI->DCI!)\n```'
      },
      {
        term: 'ARP Suppression Synergy Across the ISN',
        title: 'ARP Suppression Synergy Across the ISN',
        detail: 'Enabling `suppress-arp` on Leaf L2VNIs (`10110`) drastically reduces inter-site IR bandwidth consumption: because `ALPHA-LEAF-01` already learns `DC-BETA` host IP-to-MAC bindings via re-originated Type-2 routes, `ALPHA-LEAF-01` proxies ARP replies locally instead of generating BUM floods across the DCI.'
      },
      {
        term: 'Precondition & Risk Warning',
        title: 'Precondition & Risk Warning',
        detail: 'Never enable `multisite ingress-replication` on `ALPHA-BGW-01` while leaving `BETA-BGW-01` configured for DCI multicast underlay on the same L2VNI (`10110`); mixing IR and DCI-multicast on the same VNI across sites breaks BUM delivery. Also monitor DCI link bandwidth if `suppress-arp` is disabled or many unknown-unicast/IP-multicast flows exist.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'If a misbehaving application causes an inter-site BUM storm over `L2VNI 10110`, apply **storm-control** (`storm-control broadcast level 1.00`) on edge host ports first, verify `suppress-arp` is active on all Leaves, and if necessary isolate the offending VNI from DCI replication cleanly via `no multisite ingress-replication` under `interface nve1 -> member vni 10110` on the BGWs.'
      }
    ],
    cliConfigs: [
      {
        title: 'Hybrid Site-Multicast + DCI Ingress Replication Configuration on ALPHA-BGW-01 (Simulated evidence)',
        label: 'Hybrid Site-Multicast + DCI Ingress Replication Configuration on ALPHA-BGW-01 (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9336C-FX2 BGW) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
configure terminal
  interface nve1
    member vni 10110
      ! Fabric-side uses local underlay multicast; DCI-side uses unicast Ingress Replication
      mcast-group 239.1.1.110
      multisite ingress-replication
  ! Confirm ARP suppression on Leaves for VLAN 110 / VNI 10110
  interface nve1
    member vni 10110
      suppress-arp`
      },
      {
        title: 'Verify Multi-Site IR Peer List, Type-3 IMET Routes & DF Ownership (Simulated evidence)',
        label: 'Verify Multi-Site IR Peer List, Type-3 IMET Routes & DF Ownership (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9336C-FX2 BGW) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show nve vni 10110 ingress-replication
show bgp l2vpn evpn route-type 3 vni 10110
show evpn multisite dci-es-state | include 10110`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show nve vni 10110 ingress-replication` lists remote BGW VIPs `10.200.100.1` and `10.230.100.1` under `Multi-Site IR`, `show bgp l2vpn evpn route-type 3` shows Type-3 IMET entries per site, and `dci-es-state` confirms one active DF per site.',
    comparisonTable: {
      title: 'Multi-Site BUM Transport: Ingress Replication vs DCI Multicast Underlay',
      headers: ['BUM Dimension', 'DCI Ingress Replication (IR)', 'DCI Underlay Multicast (PIM)'],
      rows: [
        ['ISN Underlay Requirement', 'Pure unicast IP routing only (carrier/MPLS friendly)', 'End-to-end PIM ASM/Bidir + RP across ISN'],
        ['Head-End Replication Load', 'BGW DF sends 1 copy per remote site VIP (2 copies for 3 sites)', 'BGW sends 1 copy to DCI multicast group; ISN replicates'],
        ['Fabric-Side Independence', 'Works seamlessly with local PIM OR local IR inside sites', 'Requires aligned PIM/split-horizon across site & DCI'],
        ['Configuration Complexity', 'Low (`multisite ingress-replication` + Type-3 IMET)', 'High (ISN PIM, RP, `split-horizon per-site`, MSDP/Anycast RP)'],
        ['CloudSec Encryption Compatibility', 'Supported (unicast IR with `dci-advertise-pip`)', 'Restricted / unsupported across multicast DCI groups']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Unicast works after static ARP/MAC learning, yet ARP requests and L2 multicast in L2VNI 10110 never cross between DC-ALPHA and DC-BETA',
        causes: [
          '`multisite ingress-replication` (or DCI multicast) was omitted under `interface nve1 -> member vni 10110` on one BGW.',
          'Type-3 IMET routes lack matching RTs or are blocked by a BGP route-map.'
        ],
        resolution: [
          'Verify `multisite ingress-replication` appears under `member vni 10110` on every BGW in `DC-ALPHA`, `DC-BETA`, and `DR-GAMMA`.',
          'Check `show nve vni 10110 ingress-replication` to confirm remote VIPs (`10.200.100.1`, `10.230.100.1`) are populated.'
        ]
      },
      {
        symptom: 'DR-GAMMA hosts receive duplicate broadcast frames from DC-ALPHA during steady-state operation',
        causes: [
          'Both `ALPHA-BGW-01` and `ALPHA-BGW-02` elected themselves DF due to mismatched `site-id` or blocked Type-4 ES routes on `ISN-RS-01`.',
          'Or split-horizon between `fabric-internal` and `fabric-external` failed due to missing `peer-type fabric-external`.'
        ],
        resolution: [
          'Confirm Type-4 BGW ES routes pass cleanly through `ISN-RS-01/02` and both `ALPHA-BGW` nodes show `site-id 100`.',
          'Verify `show evpn multisite dci-es-state` shows `ALPHA-BGW-01` as DF and `ALPHA-BGW-02` as non-DF for `VNI 10110`.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Tracing Type-3 IMET & Split-Horizon BUM Replication Across 3 EuroForge Sites',
      objectives: ['Verify hybrid fabric-multicast + DCI-IR configuration', 'Trace BGW DF and split-horizon packet suppression'],
      steps: [
        'Trace an ARP broadcast from `ALPHA-LEAF-01` (`L2VNI 10110`) through `ALPHA-BGW-01` (DF) and `ALPHA-BGW-02` (Non-DF) to `DC-BETA` and `DR-GAMMA`.',
        'Explain why `BETA-BGW-01` never forwards a BUM frame arriving from `10.100.100.1` onward to `10.230.100.1`.',
        'Calculate the total unicast IR copies sent by `ALPHA-BGW-01` if EuroForge expands from 3 sites to 8 sites.'
      ]
    },
    interviewQA: [
      { q: 'Can DC-ALPHA use PIM multicast inside the local fabric while using unicast Ingress Replication across the ISN?', a: 'B1-B2: Yes, NX-OS separates internal fabric BUM handling from DCI BUM handling per VNI. Senior Detail: You can keep `mcast-group 239.1.1.110` for efficient hardware multicast inside `DC-ALPHA` while adding `multisite ingress-replication` for the DCI side under `member vni 10110`. The BGW DF translates local multicast BUM packets into unicast IR copies for `10.200.100.1` and `10.230.100.1` without requiring PIM across the WAN. Follow-up: Which BGP route type builds the DCI IR peer list? EVPN Type-3 (IMET).', difficulty: 'Foundation' },
      { q: 'How do ALPHA-BGW-01 and ALPHA-BGW-02 prevent sending two copies of every broadcast frame across the ISN?', a: 'B1-B2: They elect a single Designated Forwarder (DF) per site for each stretched VNI so only one BGW replicates out to the DCI. Senior Detail: Using Multi-Site Type-4 ES signaling tied to `site-id 100`, `ALPHA-BGW-01` and `ALPHA-BGW-02` run a deterministic DF election per VNI. Both receive local BUM frames, but the non-DF BGW suppresses outbound DCI replication while the DF BGW sends one IR copy per remote VIP. Follow-up: What happens if the DF BGW (`ALPHA-BGW-01`) loses its DCI links? `dci-tracking` triggers re-election so `ALPHA-BGW-02` immediately assumes the DF role.', difficulty: 'Intermediate' },
      { q: 'What is the Multi-Site VXLAN split-horizon rule, and why is it critical in a 3-site topology like EuroForge?', a: 'B1-B2: A BGW never forwards BUM traffic received from one remote site out to another remote site. Senior Detail: When `BETA-BGW-01` receives a BUM packet from `DC-ALPHA` across a `fabric-external` DCI link, split-horizon restricts flooding strictly to `DC-BETA` internal NVE peers (`fabric-internal`). Without this rule, `BETA-BGW-01` would replicate `DC-ALPHA` broadcasts into `DR-GAMMA`, creating duplicate packets and potential forwarding loops across the 3-site triangle. Follow-up: Why does `DR-GAMMA` still receive the BUM packet? Because `ALPHA-BGW-01` sends a direct IR copy to `10.230.100.1`.', difficulty: 'Senior' },
      { q: 'Why does Multi-Site Ingress Replication scale more predictably in Multi-Site than single-fabric Leaf-level IR?', a: 'B1-B2: Leaves only replicate to local Leaves/BGWs, and the BGW only replicates once per remote *site*, not once per remote *Leaf*. Senior Detail: In a 3-site estate of 260 Leaves, Leaf-level IR would send 259 copies per BUM frame across the WAN. With EVPN Multi-Site, `ALPHA-BGW-01` sends just **2** DCI IR copies (one to `10.200.100.1`, one to `10.230.100.1`), and each remote BGW leverages its own site-local multicast or local IR tree. Combined with `suppress-arp`, DCI BUM utilization stays minimal. Follow-up: When would you still choose DCI multicast over DCI IR? Only if scaling to dozens of sites with high-volume L2 multicast where WAN PIM is fully supported.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco VXLAN EVPN Multi-Site Design and Deployment White Paper', url: REFS.ciscoMsWhitePaper },
      { label: 'Cisco Nexus 9000 NX-OS 10.4(x) VXLAN Configuration Guide — EVPN Multi-Site', url: REFS.nxVxlanMultisite104 }
    ]
  });

  // =========================================================================
  // 12. ms5d2c-arch-multisite-bum-mcast
  // =========================================================================
  addTopic(cisco, CAT, SUB_ARCH, {
    id: 'ms5d2c-arch-multisite-bum-mcast',
    title: 'Multi-Site BUM with Underlay Multicast / Tenant Routed Multicast (TRM) Prerequisites & Caveats',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Evaluate Multi-Site DCI underlay multicast (`split-horizon per-site`) and Tenant Routed Multicast (TRM / ngMVPN) across EuroForge sites, detailing PIM/RP topologies, PIP caveats, and NX-OS 10.4 release constraints.',
    tags: ['TRM', 'ngMVPN', 'Multicast Underlay', 'PIM', 'split-horizon per-site', 'Anycast RP'],
    overview: 'When an enterprise runs high-throughput **L2/L3 IP multicast** applications across data centers—such as market data feeds, replication streams, or distributed OT telemetry—unicast Ingress Replication across the DCI can waste WAN bandwidth. Cisco NX-OS supports two distinct multicast extensions in Multi-Site: (1) **DCI Underlay Multicast** for L2 BUM (`multisite mcast-group`), and (2) **Multi-Site Tenant Routed Multicast (TRM)** using `feature ngmvpn` (BGP MVPN Type-1/3/5/7 routes) to route L3 multicast across VRFs (`TENANT-ERP` / `TENANT-OT-WMS`). Both introduce strict **PIM**, **Rendezvous Point (RP)**, **Anycast vs PIP**, and **`split-horizon per-site`** prerequisites.',
    keyConcepts: [
      { term: 'DCI Underlay Multicast (`mcast-group`) vs `split-horizon per-site`', detail: 'When using PIM ASM in the ISN underlay for L2 BUM (`multisite mcast-group 239.200.1.110`), Anycast BGWs sharing `10.100.100.1` would fail standard RPF or loop unless `split-horizon per-site` is enabled under `evpn multisite border-gateway 100` (and unique PIPs/multisite-mcast rules are respected).' },
      { term: 'Tenant Routed Multicast (TRM) Over Multi-Site (`feature ngmvpn`)', detail: 'TRM extends Layer 3 tenant multicast (`(S,G)` / `(*,G)`) across `L3VNI 50100` / `50200` using BGP **IPv4/IPv6 MVPN** address families (`address-family ipv4 mvpn`). On the DCI side, NX-OS 10.4 supports TRM with either a **PIM multicast ISN** or **TRM over Ingress Replication (IR) on the DCI**.' },
      { term: 'RP Placement Architecture (RP-Everywhere vs External RP)', detail: 'In Multi-Site TRM, **RP-Everywhere** (PIM Anycast RP + MSDP or BGP MVPN SA inside each site) keeps intra-site multicast joins local while sharing active `(S,G)` sources across BGWs via MVPN Type-5 (Source Active) and Type-7 (Source-Tree Join) routes—avoiding cross-WAN RP tromboning.' },
      { term: 'Strict Hardware & Feature Caveats (NX-OS 10.4)', detail: 'In NX-OS 10.4(x), check exact hardware compatibility: **vPC BGW** has explicit restrictions with IPv6 multicast underlays; **CloudSec** cannot encrypt DCI underlay multicast groups; and `ip multicast multipath sg-hash next-hop-based` is required on TRM VRFs for ECMP hashing across BGWs.' }
    ],
    architectureDetails: [
      {
        term: 'Multi-Site TRM Control & Data Plane Across EuroForge',
        title: 'Multi-Site TRM Control & Data Plane Across EuroForge',
        detail: 'ASCII Multi-Site TRM Blueprint:\n```\n  DC-ALPHA (site-id 100)                     ISN (Unicast IR or PIM)       DC-BETA (site-id 200)\n  [Source 10.10.110.50] -> [ALPHA-LEAF-01]                                 [BETA-LEAF-01] -> [Receiver]\n                                |  (MVPN + L3VNI 50100)                         ^\n                                v                                               |\n                           [ALPHA-BGW-01/02] ======(BGP ipv4 mvpn via ISN-RS)===> [BETA-BGW-01/02]\n                           (Local RP-Everywhere)                            (Local RP-Everywhere)\n```'
      },
      {
        term: 'TRM with Multicast Underlay vs TRM with IR DCI Underlay',
        title: 'TRM with Multicast Underlay vs TRM with IR DCI Underlay',
        detail: 'Since NX-OS 10.2/10.3/10.4, **TRM Multi-Site with Ingress Replication on the DCI** allows EuroForge to run PIM ASM inside `DC-ALPHA` and `DC-BETA` while traversing a unicast-only ISN (with `ipv4 mvpn` signaling on `ISN-RS-01/02`), avoiding the operational burden of running PIM + MSDP across WAN carriers.'
      },
      {
        term: 'Precondition & Risk Warning',
        title: 'Precondition & Risk Warning',
        detail: 'Never enable `feature ngmvpn` and `address-family ipv4 mvpn` on BGWs without also enabling `ip igmp snooping vxlan`, verifying `send-community extended` on MVPN neighbors (including `ISN-RS-01/02`), and confirming `Rendezvous Point` reachability in every tenant VRF. Missing `ipv4 mvpn` on `ISN-RS-01/02` silently drops cross-site `(S,G)` source-active state while unicast EVPN still appears healthy.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Enable TRM per-VRF on a single test VRF (`TENANT-OT-WMS`) before applying `ip pim sparse-mode` to production `TENANT-ERP` SVIs. Capture a `checkpoint pre-trm-multisite` snapshot; if MVPN route exchange triggers high CPU or multicast loops, remove `address-family ipv4 mvpn` under the VRF and shut down the test multicast group without impacting unicast Type-2/Type-5 routing.'
      },
        { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Rollback: revert TRM/multicast underlay group bindings under `evpn multisite border-gateway` and restore `multisite ingress-replication` from the pre-change checkpoint.' }
      ],
    cliConfigs: [
      {
        title: 'Enable Multi-Site TRM (`ngmvpn`) & BGP MVPN Control Plane on ALPHA-BGW-01 (Simulated evidence)',
        label: 'Enable Multi-Site TRM (`ngmvpn`) & BGP MVPN Control Plane on ALPHA-BGW-01 (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9336C-FX2 BGW) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
configure terminal
  feature ngmvpn
  ip igmp snooping vxlan
  evpn multisite border-gateway 100
    split-horizon per-site
  vrf context TENANT-ERP
    ip multicast multipath sg-hash next-hop-based
    address-family ipv4 mvpn
      route-target both 65000:50100
  router bgp 65100
    neighbor 10.255.99.11
      address-family ipv4 mvpn
        send-community extended
        peer-type fabric-external`
      },
      {
        title: 'Verify MVPN Neighbor State, Type-5/7 Routes & Tenant Multicast Forwarding (Simulated evidence)',
        label: 'Verify MVPN Neighbor State, Type-5/7 Routes & Tenant Multicast Forwarding (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9336C-FX2 BGW) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show bgp ipv4 mvpn summary
show bgp ipv4 mvpn vrf TENANT-ERP
show ip mroute vrf TENANT-ERP
show nve vni 50100 detail`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show bgp ipv4 mvpn summary` shows `Established` MVPN peering with `ISN-RS-01/02`, `show bgp ipv4 mvpn vrf TENANT-ERP` displays Type-5 Source-Active and Type-7 Join routes, and `show ip mroute vrf TENANT-ERP` confirms clean cross-site `(S,G)` RPF via `L3VNI 50100`.',
    comparisonTable: {
      title: 'Multi-Site Multicast Strategies on Cisco NX-OS 10.4',
      headers: ['Criteria', 'L2 BUM IR Only (No TRM)', 'TRM Over DCI IR', 'TRM Over DCI PIM Multicast'],
      rows: [
        ['Routed L3 Tenant Multicast', 'Not supported (L2 flooding only per VLAN)', 'Supported (`feature ngmvpn` + `ipv4/v6 mvpn`)', 'Supported (`feature ngmvpn` + `ipv4/v6 mvpn`)'],
        ['ISN Underlay PIM Required?', 'No (Pure unicast ISN)', 'No (PIM inside sites; IR across ISN)', 'Yes (PIM ASM/Bidir + RP across ISN)'],
        ['BGW `split-horizon per-site`', 'Handled automatically by IR split-horizon', 'Required if underlay uses multicast', 'Required under `evpn multisite border-gateway`'],
        ['CloudSec DCI Encryption', 'Supported (`dci-advertise-pip`)', 'Check release matrix (unicast IR)', 'Unsupported on multicast underlay groups'],
        ['Operational Complexity', 'Minimal', 'Moderate (MVPN AF + RP-Everywhere)', 'High (ISN PIM + RP + MVPN + RPF)']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Local receivers in DC-ALPHA receive TENANT-ERP multicast stream 239.10.10.50, while receivers in DC-BETA receive nothing',
        causes: [
          '`address-family ipv4 mvpn` was activated on `DC-ALPHA` and `DC-BETA` BGWs, yet forgotten on `ISN-RS-01/02` (or missing `retain route-target all` under `ipv4 mvpn`).',
          'Missing `ip multicast multipath sg-hash next-hop-based` or `ip pim sparse-mode` on `L3VNI 50100` SVI (`Vlan3901`).'
        ],
        resolution: [
          'Verify `address-family ipv4 mvpn` with `retain route-target all` and `next-hop-unchanged` on `ISN-RS-01/02`.',
          'Check `show bgp ipv4 mvpn vrf TENANT-ERP` on `BETA-BGW-01` for Type-5 Source-Active routes from `DC-ALPHA` and verify `Vlan3901` has `ip pim sparse-mode`.'
        ]
      },
      {
        symptom: 'Duplicate multicast packets or RPF drops occur on Anycast BGWs when using PIM multicast across the ISN',
        causes: [
          '`split-horizon per-site` was omitted under `evpn multisite border-gateway 100`.',
          'Anycast VIP `10.100.100.1` creates RPF ambiguity across `ALPHA-BGW-01` and `ALPHA-BGW-02` for multicast underlay streams.'
        ],
        resolution: [
          'Enable `split-horizon per-site` under `evpn multisite border-gateway` on all BGWs.',
          'Validate PIM RPF paths (`show ip rpf`) and consider migrating DCI underlay from PIM to TRM-over-IR if carrier PIM instability persists.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Designing RP-Everywhere & MVPN Signaling for Multi-Site TRM',
      objectives: ['Configure `feature ngmvpn` and `ipv4 mvpn` on BGWs and `ISN-RS-01`', 'Compare TRM-over-IR vs TRM-over-PIM operational trade-offs'],
      steps: [
        'Draft the `address-family ipv4 mvpn` configuration needed on `ISN-RS-01` (`retain route-target all` + `next-hop-unchanged`) alongside `ALPHA-BGW-01`.',
        'Trace how a receiver IGMP Join in `DC-BETA` (`TENANT-ERP`) triggers an MVPN Type-7 join toward `DC-ALPHA`.',
        'List 3 preconditions required before enabling `multisite mcast-group` across a carrier ISN.'
      ]
    },
    interviewQA: [
      { q: 'What is the difference between Multi-Site L2 BUM multicast underlay and Multi-Site Tenant Routed Multicast (TRM)?', a: 'B1-B2: L2 BUM multicast only carries flooded L2 broadcast/multicast inside one VLAN, whereas TRM routes L3 IP multicast across different subnets and tenant VRFs. Senior Detail: L2 BUM underlay (`mcast-group`) replaces Ingress Replication for VNI `10110` flooding. TRM (`feature ngmvpn`) uses BGP `ipv4/ipv6 mvpn` routes to dynamically build multicast trees across `L3VNI 50100` / `50200` between senders and receivers in separate subnets and separate sites. Follow-up: Does TRM require a PIM-enabled ISN in NX-OS 10.4? No, TRM over Multi-Site supports Ingress Replication on the DCI.', difficulty: 'Foundation' },
      { q: 'Why does Cisco recommend RP-Everywhere inside each site for Multi-Site TRM rather than placing one central RP in DC-ALPHA?', a: 'B1-B2: Local RPs inside every site prevent multicast control traffic and initial streams from crossing the WAN unnecessarily. Senior Detail: With RP-Everywhere (Anycast RP inside `DC-ALPHA`, `DC-BETA`, and `DR-GAMMA`), local receivers register with their site RP and local sources use shortest-path trees inside the site, while BGP MVPN Type-5 Source-Active routes announce active `(S,G)` streams across sites only when remote receivers exist. Follow-up: What happens if `DC-ALPHA` loses connectivity and the sole RP lived in `DC-ALPHA`? `DC-BETA` internal multicast breaks too—RP-Everywhere eliminates that single point of failure.', difficulty: 'Intermediate' },
      { q: 'What problem does `split-horizon per-site` solve on Anycast Border Gateways using a multicast DCI underlay?', a: 'B1-B2: It prevents Anycast BGWs in the same site from looping or duplicating multicast packets received over the DCI back into the DCI or sibling BGW. Senior Detail: Because `ALPHA-BGW-01` and `ALPHA-BGW-02` share `10.100.100.1` and receive the same multicast underlay group across the DCI, `split-horizon per-site` enforces strict ingress-to-egress isolation so traffic received from `fabric-external` stays strictly within `site-id 100` without bouncing back out. Follow-up: Which NVE feature requires `ip igmp snooping vxlan` globally? TRM.', difficulty: 'Senior' },
      { q: 'When evaluating NX-OS 10.4 Multi-Site TRM with IPv6 multicast underlays or CloudSec encryption, what hardware and mode caveats must you verify?', a: 'B1-B2: Certain hardware combinations like vPC BGW or CloudSec do not support every multicast underlay mode. Senior Detail: Per NX-OS 10.4(x) VXLAN documentation, vPC Border Gateways carry restrictions against IPv6 multicast underlays (PIMv6), and CloudSec DCI tunnel encryption requires unicast PIP-based tunnels (`dci-advertise-pip`) rather than multicast underlay groups. Always check the release notes and `Cisco Nexus 9000 Verified Scalability Guide` for exact ASIC (FX2/FX3/GX/H2R/9800) TRM limits before finalizing hardware BOMs. Follow-up: Why is `sg-hash next-hop-based` configured under TRM VRFs? To distribute `(S,G)` flows deterministically across multiple BGW ECMP paths.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS 10.4(x) VXLAN Configuration Guide — EVPN Multi-Site', url: REFS.nxVxlanMultisite104 },
      { label: 'Cisco Nexus 9000 Verified Scalability Guide, Release 10.4(x)', url: REFS.nxScalability104 }
    ]
  });

  // =========================================================================
  // 13. ms5d2c-arch-redundancy-scalability
  // =========================================================================
  addTopic(cisco, CAT, SUB_ARCH, {
    id: 'ms5d2c-arch-redundancy-scalability',
    title: 'Multi-Site BGW Redundancy, Platform Scale Limits (Anycast vs vPC BGW) & Release Constraints',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Compare Anycast BGW (2–6 independent BGWs per site) against vPC BGW pairs across hardware platform eligibility, CloudSec/TRM support, scale limits (MAC, VNI, VIP/PIP, NVE peers), and NX-OS 10.3/10.4 release constraints.',
    tags: ['Anycast BGW', 'vPC BGW', 'Scale Limits', 'Nexus 9000', 'Redundancy', 'NX-OS 10.4'],
    overview: 'Border Gateway redundancy in Cisco NX-OS EVPN Multi-Site comes in two distinct models: **Anycast BGW** and **vPC BGW**. **Anycast BGW** deploys 2 to 6 standalone Nexus 9000 switches (`ALPHA-BGW-01/02`) with no vPC peer-link, sharing `loopback100` (`10.100.100.1`) for horizontal active-active ECMP scale. **vPC BGW** pairs exactly two switches into a vPC domain—useful when servers, firewalls, or legacy DCI trunks also attach directly to the BGWs—at the cost of a vPC peer-link, a 2-node cap per site, and tighter feature/hardware restrictions in NX-OS 10.3/10.4.',
    keyConcepts: [
      { term: 'Anycast BGW (2–6 BGWs, Zero vPC Peer-Link)', detail: 'Anycast BGWs operate as independent L3 nodes sharing `site-id` and Anycast VIP `10.100.100.1`. Because there is no vPC peer-link or MCT dependency, sites can scale horizontally from 2 up to **6 BGWs per site** (platform/release dependent) and upgrade one BGW at a time with clean ECMP drain.' },
      { term: 'vPC BGW (2-Node Pair for Locally Attached Endpoints/FWs)', detail: 'vPC BGW combines vPC redundancy with Multi-Site termination when firewalls, load balancers, or legacy switches must dual-home directly into the BGW pair. Requires a vPC peer-link, peer-keepalive, shared Anycast VIP (`10.100.100.1`) plus vPC secondary IP, and **caps the site at 2 BGWs**.' },
      { term: 'Platform ASIC & NX-OS 10.3/10.4 Eligibility', detail: 'VXLAN EVPN Multi-Site requires Cloud Scale ASICs: Nexus 9300-EX (limited), **9300-FX/FX2/FX3**, **9300-GX/GX2**, **9332D-H2R / 9364C-H1**, Nexus 9500 with -EX/-FX/-GX line cards, and Nexus 9800 (with release-specific 10.4 support). Legacy 9300-PQ/PX/TX or 1st-gen Ale/Alpine switches cannot perform Multi-Site VXLAN re-encapsulation.' },
      { term: 'Multidimensional Scale Limits (NVE Peers, VNIs, Host MAC/IP)', detail: 'BGWs hold the **union** of local site routes and all stretched remote site routes. Even though VIPs hide remote Leaf VTEPs, BGW hardware TCAM/LPM/MAC tables must accommodate total stretched Type-2 MACs, Type-5 prefixes, stretched L2VNIs, and IR head-end replication lists per the **Cisco Nexus 9000 Verified Scalability Guide (10.4(x))**.' }
    ],
    architectureDetails: [
      {
        term: 'Anycast BGW vs vPC BGW Structural & Failure Comparison',
        title: 'Anycast BGW vs vPC BGW Structural & Failure Comparison',
        detail: 'ASCII Redundancy Models:\n```\n  Model 1: Anycast BGW (EuroForge Standard)         Model 2: vPC BGW (Direct Dual-Homed Edge)\n  [ALPHA-BGW-01]    [ALPHA-BGW-02] ... [BGW-06]     [BGW-01] === vPC Peer-Link === [BGW-02]\n   (No peer-link! Pure L3 ECMP via 10.100.100.1)       |  (Supports direct vPC FW/Host)  |\n   Supports 2..6 BGWs, CloudSec, IPv6 Mcast            +-----[Firewall / Legacy L2]-----+\n                                                       (Max 2 BGWs; vPC restrictions apply)\n```'
      },
      {
        term: 'Why EuroForge Uses Anycast BGWs (Not vPC BGWs)',
        title: 'Why EuroForge Uses Anycast BGWs (Not vPC BGWs)',
        detail: 'EuroForge terminates all servers, storage, and stateful firewalls on dedicated Leaves/Service Leaves, leaving `ALPHA-BGW-01/02`, `BETA-BGW-01/02`, and `GAMMA-BGW-01/02` as dedicated Anycast BGWs. This eliminates vPC peer-link split-brain scenarios at the DCI border, supports scaling beyond 2 BGWs if DCI bandwidth grows, and preserves full NX-OS 10.4 feature parity (including CloudSec and IPv6 multicast underlays).'
      },
      {
        term: 'Precondition & Risk Warning',
        title: 'Precondition & Risk Warning',
        detail: 'Never mix an Anycast BGW and a vPC BGW inside the same `site-id`, and never deploy Nexus 9300-EX/FX switches at multi-site scale without checking **multidimensional** verified limits in NX-OS 10.4(x) (combining VXLAN + Multi-Site + TRM + CloudSec). Exceeding TCAM or VNI replication limits triggers silent route install failures or hardware flood fallback.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Before upgrading NX-OS or expanding BGW count (`2 -> 4`), gracefully isolate one BGW by applying `bgp graceful-shutdown` or shutting its `dci-tracking` uplinks so `delay-restore` and `loopback100` withdrawal shift 100% of DCI flows to healthy peers before maintenance begins. Retain `checkpoint` configs and dual-boot NX-OS images to revert cleanly.'
      }
    ],
    cliConfigs: [
      {
        title: 'Audit BGW Hardware Scale Utilization & TCAM/NVE Tables on ALPHA-BGW-01 (Simulated evidence)',
        label: 'Audit BGW Hardware Scale Utilization & TCAM/NVE Tables on ALPHA-BGW-01 (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9336C-FX2 BGW) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show evpn multisite border-gateway
show nve vni summary
show system routing mode
show hardware access-list resource utilization
show bgp l2vpn evpn summary`
      },
      {
        title: 'Graceful Maintenance Drain of ALPHA-BGW-01 via DCI-Tracking Shutdown (Simulated evidence)',
        label: 'Graceful Maintenance Drain of ALPHA-BGW-01 via DCI-Tracking Shutdown (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9336C-FX2 BGW) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
configure terminal
  ! Step 1: Isolate DCI uplinks so dci-tracking withdraws Anycast VIP 10.100.100.1
  interface Ethernet1/49-50
    shutdown
  ! Step 2: Confirm traffic shifted cleanly to ALPHA-BGW-02 via show ip route 10.100.100.1 on Spine
  ! Step 3: Perform upgrade / maintenance, then restore with delay-restore protection
  interface Ethernet1/49-50
    no shutdown`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show nve vni summary` and `show hardware access-list resource utilization` confirm BGW VNI/TCAM utilization remains within NX-OS 10.4(x) verified profile bounds, while shutting `dci-tracking` links cleanly drains `ALPHA-BGW-01` onto `ALPHA-BGW-02`.',
    comparisonTable: {
      title: 'Anycast BGW vs vPC BGW Comparison (Cisco NX-OS 10.4(x))',
      headers: ['Engineering Parameter', 'Anycast BGW (Recommended)', 'vPC BGW'],
      rows: [
        ['Maximum BGWs Per Site', 'Up to 6 BGWs per site (scale-out)', 'Strictly 2 BGWs (1 vPC pair)'],
        ['vPC Peer-Link Required?', 'No (Pure Layer 3 / Spine-connected)', 'Yes (vPC peer-link + peer-keepalive)'],
        ['Direct Dual-Homed Servers/FWs on BGW', 'No (Use dedicated Service/Compute Leaves)', 'Yes (Supports vPC orphan/dual-homed ports)'],
        ['IPv6 Multicast Underlay Support', 'Supported on eligible 10.4 platforms', 'Restricted / unsupported on vPC BGW'],
        ['CloudSec Encryption Support', 'Supported (`dci-advertise-pip`)', 'Requires PIP/vPC caveats check per release'],
        ['Maintenance & Failover Behavior', 'Clean per-BGW ECMP drain via `dci-tracking`', 'vPC peer-link failure / Type-1 mismatch considerations']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Newly provisioned 3rd BGW (ALPHA-BGW-03) fails to install stretched L2VNIs or triggers vPC inconsistency errors',
        causes: [
          'The site was originally built as a **vPC BGW** pair (`feature vpc`), which cannot scale beyond 2 BGWs.',
          'Or `ALPHA-BGW-03` uses an unsupported older ASIC / mismatched `system routing template` for VXLAN Multi-Site.'
        ],
        resolution: [
          'Verify `show vpc` vs Anycast BGW architecture; migrate from vPC BGW to pure Anycast BGW (moving dual-homed hosts onto dedicated Leaves) before adding BGW-03..06.',
          'Check hardware platform and `show system routing mode` against NX-OS 10.4(x) Multi-Site eligibility.'
        ]
      },
      {
        symptom: 'BGW crashes or stops installing remote Type-2/Type-5 routes as EuroForge scales past 50,000 stretched endpoints',
        causes: [
          'Unplanned stretching of non-essential L2VNIs inflated MAC/ARP/Type-2 hardware tables beyond multidimensional Verified Scalability limits.',
          'BGWs share hardware limits with local Leaf roles when servers are co-located on BGWs instead of using dedicated Border Gateways.'
        ],
        resolution: [
          'Offload host ports from BGWs (dedicated BGW role) and convert non-L2-dependent tenants to L3-only (`TENANT-OT-WMS` pattern).',
          'Audit `show mac address-table count` and `show ip route summary vrf all` against Cisco 10.4 Verified Scalability tables.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Anycast vs vPC BGW Sizing & Graceful Drain Procedure',
      objectives: ['Select BGW mode for EuroForge sites based on scale and feature constraints', 'Execute a zero-guesswork BGW maintenance drain workflow'],
      steps: [
        'Evaluate why EuroForge requires Anycast BGWs in `DC-ALPHA`, `DC-BETA`, and `DR-GAMMA` instead of vPC BGWs (consider future 4-BGW scale, CloudSec, and zero peer-link fate sharing).',
        'Document the exact pre-check, drain, upgrade, and post-check commands for patching `ALPHA-BGW-01` while `ALPHA-BGW-02` carries live `TENANT-ERP` traffic.',
        'Explain why `delay-restore time 300` protects traffic when `ALPHA-BGW-01` returns to service.'
      ]
    },
    interviewQA: [
      { q: 'What is the maximum number of Border Gateways per site under Anycast BGW vs vPC BGW, and why?', a: 'B1-B2: Anycast BGW scales from 2 up to 6 gateways per site, while vPC BGW is limited to 2 switches. Senior Detail: Anycast BGWs have no vPC peer-link or dual-control-plane state synchronization, so each BGW acts as an independent L3 node advertising `10.100.100.1/32` into ECMP. vPC BGWs are inherently bound to a two-chassis vPC domain. Follow-up: When is vPC BGW still justified? In compact fabrics where firewalls or servers must dual-home directly onto the BGWs themselves.', difficulty: 'Foundation' },
      { q: 'Why do Nexus 9000 Border Gateways face tighter hardware table pressure than standard Leaf switches?', a: 'B1-B2: Leaves only store routes for the VLANs and VRFs attached to their own rack, whereas BGWs must store every stretched VNI and VRF across all sites. Senior Detail: Every stretched `TENANT-ERP` L2VNI (`10110`), every stretched `L3VNI` (`50100`, `50200`), and every remote site Type-2/Type-5 route must reside in BGW hardware tables simultaneously. Co-locating servers on BGWs further consumes TCAM/MAC capacity, which is why dedicated BGWs are recommended at scale. Follow-up: Which document lists exact unidimensional vs multidimensional BGW limits? Cisco Nexus 9000 Verified Scalability Guide (10.4(x)).', difficulty: 'Intermediate' },
      { q: 'How does `delay-restore time` protect stretched traffic during BGW reboot or uplink recovery?', a: 'B1-B2: It pauses Anycast VIP activation until the recovering BGW finishes learning internal routes from the Spines. Senior Detail: When `ALPHA-BGW-01` boots, physical interfaces and IGP come up seconds before Spine iBGP EVPN sessions finish downloading tens of thousands of `TENANT-ERP` routes. Without `delay-restore`, `ALPHA-BGW-01` would attract traffic to `10.100.100.1` and blackhole flows until BGP finishes converging. Holding `loopback100` down for `delay-restore time 300` (or tuned to convergence) keeps traffic safely on `ALPHA-BGW-02`. Follow-up: Does `delay-restore` affect site-local Spine-to-Leaf traffic? No, only Multi-Site BGW participation.', difficulty: 'Senior' },
      { q: 'In NX-OS 10.4(x), what platform and feature trade-offs must you check before choosing vPC BGW for a brownfield data center?', a: 'B1-B2: vPC BGW restricts scale to 2 nodes and carries feature exclusions such as IPv6 multicast underlay limits and stricter vPC/PIP rules. Senior Detail: Beyond the 2-node cap, vPC BGW requires a high-bandwidth vPC peer-link, careful `orphan-port` / L3-over-vPC considerations, and lacks support for features like IPv6 multicast underlays documented in NX-OS 10.4(x). Furthermore, CloudSec and TRM interactions require strict verification of PIP advertisement (`dci-advertise-pip`) and vPC secondary IP rules. Where possible, terminate firewalls on dedicated Service Leaves and keep BGWs pure Anycast. Follow-up: Can a site run Anycast BGWs in `DC-ALPHA` and vPC BGWs in `DR-GAMMA`? Yes—since sites are autonomous, `site-id 100` and `site-id 300` can use different BGW modes independently.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 Verified Scalability Guide, Release 10.4(x)', url: REFS.nxScalability104 },
      { label: 'Cisco VXLAN EVPN Multi-Site with vPC BGW White Paper', url: REFS.ciscoVpcBgwWhitePaper }
    ]
  });

  // =========================================================================
  // 14. ms5d2c-arch-supported-deployment-models
  // =========================================================================
  addTopic(cisco, CAT, SUB_ARCH, {
    id: 'ms5d2c-arch-supported-deployment-models',
    title: 'Supported NX-OS 10.3/10.4 EVPN Multi-Site Topologies (Back-to-Back, Dedicated ISN, Dual-Homed Sites)',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Map the officially supported NX-OS 10.3/10.4 EVPN Multi-Site physical and logical topologies—Back-to-Back BGW, Dedicated ISN Core, Dual-Homed BGW-to-ISN, and Hub-and-Spoke/Partial-Mesh—highlighting unsupported anti-patterns.',
    tags: ['Topologies', 'Back-to-Back', 'Dedicated ISN', 'Dual-Homed', 'NX-OS 10.4', 'EuroForge'],
    overview: 'Even when BGP EVPN configurations look syntactically valid, deploying an unsupported physical or Spine-Leaf placement breaks Multi-Site `fabric-tracking`, `dci-tracking`, or VXLAN recirculation. Cisco NX-OS 10.3/10.4 documents clear **supported Multi-Site deployment topologies**: (1) **Back-to-Back Direct BGW** (two metro sites connected directly over dark fiber with zero intermediate ISN routers), (2) **Dedicated L3 ISN Core** (3+ sites like EuroForge `DC-ALPHA`, `DC-BETA`, `DR-GAMMA` interconnected via L3 PE/ISN switches and `ISN-RS-01/02`), and (3) **Dual-Homed BGW-to-ISN** with redundant uplinks to Spine and ISN planes. Conversely, placing BGW functionality on Spines with Leaf-bypass or dual-attaching a BGW directly into two sites without separate site IDs is unsupported.',
    keyConcepts: [
      { term: 'Model 1: Back-to-Back BGW Topology (2-Site Dark Fiber)', detail: 'Used when only `DC-ALPHA` and `DC-BETA` exist across metro dark fiber without intermediate L3 routers. `ALPHA-BGW-01/02` connect directly to `BETA-BGW-01/02` via P2P `/31` links, running direct eBGP IPv4 underlay + eBGP EVPN `fabric-external` without needing `ISN-RS-01/02`.' },
      { term: 'Model 2: Dedicated ISN + Route Servers (3+ Sites — EuroForge)', detail: 'When adding `DR-GAMMA` (or carrier WAN/MPLS L3VPN), BGWs peer via L3 ISN switches (`ISN-PE-01/02`) and optionally delegate EVPN control plane to `ISN-RS-01/02` (`AS 65099`). Supports arbitrary site count and disparate WAN circuits.' },
      { term: 'Model 3: Dual-Homed BGW Placement (Border Leaf vs Co-Located BGW)', detail: 'In a Clos fabric, BGWs sit as **Border Gateways at the Leaf tier** (dual-homed upstream to `ALPHA-SPINE-01/02` via `fabric-tracking` links and upstream/outward to `ISN-PE-01/02` via `dci-tracking` links). Each BGW connects only to its **own** site Spines.' },
      { term: 'Unsupported Topologies & Anti-Patterns', detail: 'Avoid: (a) **Daisy-chaining sites** where `DR-GAMMA` reaches `DC-BETA` through `DC-ALPHA` BGWs as transit, (b) **Co-locating BGW on Spines** on platforms lacking recirculation/BGW support, and (c) **Cross-connecting `ALPHA-BGW` directly to `BETA-SPINE`**, which collapses autonomous site boundaries.' }
    ],
    architectureDetails: [
      {
        term: 'Supported NX-OS 10.3/10.4 Topologies Diagram',
        title: 'Supported NX-OS 10.3/10.4 Topologies Diagram',
        detail: 'ASCII Supported Topologies:\n```\n  1) Back-to-Back (2 Sites, No ISN)        2) Dedicated ISN + Route Servers (EuroForge 3-Site)\n  [ALPHA-SPINE-01/02]  [BETA-SPINE-01/02]  [ALPHA-SPINE]     [BETA-SPINE]     [GAMMA-SPINE]\n       |       |            |       |            |                 |                |\n  [ALPHA-BGW-01/02]====[BETA-BGW-01/02]    [ALPHA-BGW-01/02] [BETA-BGW-01/02] [GAMMA-BGW-01/02]\n    (Direct /31 P2P + eBGP EVPN)                 \\                 |                /\n                                                  +=======[ISN Core + ISN-RS-01/02]======+\n```'
      },
      {
        term: 'Why Daisy-Chained Multi-Site Transit Is Discouraged/Unsupported',
        title: 'Why Daisy-Chained Multi-Site Transit Is Discouraged/Unsupported',
        detail: 'BGWs enforce split-horizon between `fabric-external` interfaces (`DCI-to-DCI` forwarding is blocked for BUM and VXLAN BGW transit). Therefore, every site participating in a stretched L2VNI or L3VNI must have direct IP underlay reachability across the ISN to every other site BGW VIP (`10.100.100.1` <-> `10.200.100.1` <-> `10.230.100.1`), rather than transiting through an intermediate site’s BGWs.'
      },
      {
        term: 'Precondition & Risk Warning',
        title: 'Precondition & Risk Warning',
        detail: 'Never connect `ALPHA-BGW-01` DCI uplinks back into `ALPHA-SPINE-01` (sharing physical fabric links for both `fabric-tracking` and `dci-tracking` without strict subinterface/VRF underlay isolation unless following the explicit NX-OS Single-Uplink/Dual-Homed Spine-connected DCI design guidelines); misconfigured tracking causes cascading VIP withdrawal loops.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'When migrating from a 2-site Back-to-Back dark-fiber topology (`DC-ALPHA` <-> `DC-BETA`) to a 3-site Dedicated ISN topology (`+ DR-GAMMA`), insert `ISN-PE` / `ISN-RS-01/02` in parallel on secondary DCI ports, migrate EVPN peering per BGW (`BGW-02` then `BGW-01`) while keeping the direct P2P links as backup until ISN convergence is verified, then decommission the legacy direct links cleanly.'
      }
    ],
    cliConfigs: [
      {
        title: 'Validate Dual-Homed Spine & ISN Interfaces on ALPHA-BGW-01 (Simulated evidence)',
        label: 'Validate Dual-Homed Spine & ISN Interfaces on ALPHA-BGW-01 (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9336C-FX2 BGW) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show nve multisite fabric-links
show nve multisite dci-links
show lldp neighbors | include SPINE|ISN-PE
show ip route 10.200.100.1/32 10.230.100.1/32`
      },
      {
        title: 'Back-to-Back vs Dedicated ISN BGP Neighbor Adaptation on ALPHA-BGW-01 (Simulated evidence)',
        label: 'Back-to-Back vs Dedicated ISN BGP Neighbor Adaptation on ALPHA-BGW-01 (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9336C-FX2 BGW) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Dedicated ISN + Route Server mode (EuroForge 3-Site):
configure terminal
  router bgp 65100
    ! Dual-homed P2P underlay to ISN-PE-01/02 (AS 65099)
    neighbor 172.16.100.0
      remote-as 65099
      bfd
      address-family ipv4 unicast
        route-map RM-ISN-UNDERLAY-OUT out
    neighbor 172.16.100.2
      remote-as 65099
      bfd
      address-family ipv4 unicast
        route-map RM-ISN-UNDERLAY-OUT out
    ! Multi-hop eBGP EVPN to ISN-RS-01/02
    neighbor 10.255.99.11
      remote-as 65099
      ebgp-multihop 5
      update-source loopback0
      address-family l2vpn evpn
        send-community extended
        peer-type fabric-external`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show nve multisite fabric-links` shows dual `Up` links to `ALPHA-SPINE-01/02`, `dci-links` shows dual `Up` links to `ISN-PE-01/02`, and `show ip route` confirms direct ISN paths to both `DC-BETA` (`10.200.100.1/32`) and `DR-GAMMA` (`10.230.100.1/32`) without transiting another site BGW.',
    comparisonTable: {
      title: 'Supported NX-OS 10.3/10.4 EVPN Multi-Site Deployment Topologies',
      headers: ['Topology Model', 'Site Count', 'ISN Infrastructure', 'EVPN Peering Pattern', 'EuroForge Suitability'],
      rows: [
        ['Back-to-Back Direct BGW', '2 Sites Only', 'None (Direct P2P dark fiber)', 'Direct BGW-to-BGW eBGP', 'Interim 2-site phase only'],
        ['Dedicated ISN + Direct eBGP', '2–4 Sites', 'L3 ISN / MPLS WAN routers', 'Full-mesh BGW eBGP (`fabric-external`)', 'Moderate; touches every BGW on expansion'],
        ['Dedicated ISN + Route Servers', '3+ Sites (Scale-Out)', 'L3 ISN + `ISN-RS-01/02`', 'Hub-spoke eBGP EVPN to RS (`next-hop-unchanged`)', 'Target EuroForge architecture (`DC-ALPHA`/`BETA`/`GAMMA`)'],
        ['BGW-on-Spine / Cross-Site Transit', 'Unsupported Anti-Pattern', 'Daisy-chained BGWs', 'Indirect transit / shared fabric links', 'Prohibited (violates split-horizon & scale rules)']
      ]
    },
    troubleshooting: [
      {
        symptom: 'DR-GAMMA hosts can reach DC-ALPHA, and DC-ALPHA can reach DC-BETA, yet DR-GAMMA cannot reach DC-BETA when ISN underlay lacks direct GAMMA-to-BETA VIP routing',
        causes: [
          'Topology was accidentally wired as a daisy-chain (`DR-GAMMA -> DC-ALPHA -> DC-BETA`) assuming `ALPHA-BGW-01` would forward DCI-to-DCI VXLAN traffic.',
          'BGW Multi-Site split-horizon blocks `fabric-external` to `fabric-external` forwarding.'
        ],
        resolution: [
          'Ensure the ISN underlay provides full any-to-any Layer 3 IP reachability among `10.100.100.1`, `10.200.100.1`, and `10.230.100.1`.',
          'Do not rely on intermediate site BGWs as VXLAN transit hops; peer all sites across the routed ISN.'
        ]
      },
      {
        symptom: 'Shutting down one ISN uplink on ALPHA-BGW-01 triggers false `dci-tracking` isolation even though the second ISN link is still up',
        causes: [
          'Only one DCI link was tagged with `evpn multisite dci-tracking`, or the second link was left out of the DCI tracking group.',
          'Or `ALPHA-BGW-01` was single-homed to one ISN PE router that rebooted.'
        ],
        resolution: [
          'Dual-home every BGW to redundant ISN routers (`ISN-PE-01` and `ISN-PE-02`) and apply `evpn multisite dci-tracking` on **all** DCI-facing interfaces.',
          'Verify `show nve multisite dci-links` lists at least two `Up` interfaces per BGW so losing one link preserves `loopback100`.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Migrating From Back-to-Back BGW to 3-Site Dedicated ISN Topology',
      objectives: ['Design dual-homed BGW-to-Spine and BGW-to-ISN physical uplinks', 'Eliminate daisy-chain transit dependencies before onboarding DR-GAMMA'],
      steps: [
        'Sketch the EuroForge 3-site physical/logical topology showing `ALPHA-SPINE-01/02`, `ALPHA-BGW-01/02`, `ISN-PE-01/02`, `ISN-RS-01/02`, `BETA-BGW-01/02`, and `GAMMA-BGW-01/02`.',
        'Verify which interfaces receive `fabric-tracking` vs `dci-tracking` on `GAMMA-BGW-01`.',
        'Outline the hitless cutover steps to move `DC-ALPHA` <-> `DC-BETA` from direct back-to-back eBGP EVPN onto `ISN-RS-01/02`.'
      ]
    },
    interviewQA: [
      { q: 'When is a Back-to-Back EVPN Multi-Site topology valid, and when must you transition to a Dedicated ISN?', a: 'B1-B2: Back-to-Back works when connecting exactly two data centers over dark fiber; three or more sites or carrier WANs require a Dedicated ISN. Senior Detail: In Back-to-Back mode, `ALPHA-BGW-01/02` wire directly to `BETA-BGW-01/02` via P2P links. Once `DR-GAMMA` is added or traffic crosses MPLS/DWDM/carrier L3 services, a dedicated ISN provides any-to-any `/32` VIP routing and cleanly supports `ISN-RS-01/02` without daisy-chaining BGWs. Follow-up: Does Back-to-Back still require `site-id` and `peer-type fabric-external`? Yes.', difficulty: 'Foundation' },
      { q: 'Why are EVPN Multi-Site BGWs prohibited from acting as VXLAN-to-VXLAN transit hubs between two other remote sites?', a: 'B1-B2: Multi-Site BGWs block forwarding traffic received from one DCI link back out to another DCI link to prevent loops. Senior Detail: Because `fabric-external` interfaces enforce Multi-Site split-horizon, `ALPHA-BGW-01` will not hairpin VXLAN packets arriving from `GAMMA-BGW-01` toward `BETA-BGW-01`. All sites sharing a stretched VNI must maintain direct IP underlay connectivity across the ISN between their BGW VIPs. Follow-up: What happens if a carrier link between `DC-BETA` and `DR-GAMMA` fails? The ISN IP underlay (not the BGWs) must reroute `10.200.100.1` <-> `10.230.100.1` around the cut.', difficulty: 'Intermediate' },
      { q: 'In a dual-homed BGW deployment, what is the proper placement and interface-tracking split for a Border Gateway?', a: 'B1-B2: Each BGW sits at the Leaf layer, dual-homed up to its own site Spines (`fabric-tracking`) and out to redundant ISN routers (`dci-tracking`). Senior Detail: Separating internal Spine links (`Eth1/1-2` with `fabric-tracking`) from external ISN links (`Eth1/49-50` with `dci-tracking`) allows NX-OS to diagnose exactly which plane failed and withdraw `loopback100` (`10.100.100.1`) cleanly whenever all links in *either* plane drop. Follow-up: Should a BGW ever connect directly to another site Spine? No, that violates autonomous site boundaries.', difficulty: 'Senior' },
      { q: 'How do you execute a hitless migration from a 2-site Back-to-Back Multi-Site topology to a 3-site Dedicated ISN with Route Servers (`ISN-RS-01/02`)?', a: 'B1-B2: Bring up the ISN underlay and Route Server peerings in parallel before draining and removing the direct Back-to-Back sessions. Senior Detail: Stand up `ISN-PE-01/02` and `ISN-RS-01/02` (`AS 65099`), verify `10.100.100.1` <-> `10.200.100.1` reachability and jumbo MTU across the ISN, and peer `ALPHA-BGW-02` and `BETA-BGW-02` to `ISN-RS-01/02` first (preferring shorter/clean MED or draining `BGW-01` via `dci-tracking`). Once `ISN-RS` routes are verified active, migrate `BGW-01`, decommission direct links, and onboard `DR-GAMMA`. Follow-up: Why migrate one BGW at a time? So the second BGW preserves continuous active forwarding during BGP peering transitions.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS 10.4(x) VXLAN Configuration Guide — EVPN Multi-Site', url: REFS.nxVxlanMultisite104 },
      { label: 'Cisco VXLAN EVPN Multi-Site Design and Deployment White Paper', url: REFS.ciscoMsWhitePaper }
    ]
  });

})();
