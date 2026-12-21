/**
 * Batch 5D.2C EVPN Multi-Site, DCI & NDFC Masterclass — Resilience & Disaster Recovery (10 Topics):
 * - Category: evpn-multisite-dci-ndfc-masterclass
 * - Subcategory: ms-resilience-dr (10 topics, IDs ms5d2c-dr-*)
 *
 * EuroForge Reference Environment:
 * - Sites: DC-ALPHA (Site 100, AS 65100), DC-BETA (Site 200, AS 65200), DR-GAMMA (Site 300, AS 65300)
 * - DCI/ISN: DCI-CARRIER-A (SRLG-A), DCI-CARRIER-B (SRLG-B), ISN-RS-1/ISN-RS-2 (AS 65000)
 * - Tenants/VRFs: TENANT-ERP (L3VNI 50100), TENANT-OT-WMS (L3VNI 50200), TENANT-SHARED (L3VNI 50300)
 * - Security & Management: FW-ALPHA-HA, FW-BETA-HA, FW-GAMMA-HA, ND-CLUSTER-01
 *
 * Governance notes:
 * - All CLI outputs and verification snippets are Simulated evidence (Device tested: 0).
 * - All IP addresses use RFC 1918 / RFC 5737 synthetic documentation ranges only.
 * - Zero employer data, zero secrets, zero credentials.
 * - Never claim network convergence alone guarantees application recovery.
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
    id: 'evpn-multisite-dci-ndfc-masterclass',
    name: 'EVPN Multi-Site, DCI & NDFC Masterclass',
    icon: '🛰️',
    summary: 'Principal-grade Cisco NX-OS EVPN Multi-Site, Data Center Interconnect (DCI), NDFC automation, storage replication, cross-site resilience, and end-to-end disaster recovery engineering for EuroForge multi-DC environments.'
  };

  const SUB_DR = {
    id: 'ms-resilience-dr',
    name: 'Multi-Site Resilience & Disaster Recovery',
    summary: 'HA vs DR architectures, RTO/RPO and synchronous/asynchronous storage replication, DNS/GSLB/LB/NGFW/DB recovery dependencies, split-brain fencing, controlled failback sequencing, non-network failure forensic cases, and 30 numbered Multi-Site Failure Matrix cases.'
  };

  const REFS = {
    nxMultiSite104: 'https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/104x/configuration/vxlan/cisco-nexus-9000-series-nx-os-vxlan-configuration-guide-release-104x/m_configuring_vxlan_evpn_multi_site.html',
    nxVxlanBook104: 'https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/104x/configuration/vxlan/cisco-nexus-9000-series-nx-os-vxlan-configuration-guide-release-104x.html',
    nxVxlanEvpn104: 'https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/104x/configuration/vxlan/cisco-nexus-9000-series-nx-os-vxlan-configuration-guide-release-104x/m_configuring_vxlan_bgp_evpn.html',
    nxVpc104: 'https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/104x/configuration/interfaces/cisco-nexus-9000-series-nx-os-interfaces-configuration-guide-release-104x/m_configuring_vpcs_9x.html',
    ciscoMultiSiteWP: 'https://www.cisco.com/c/en/us/products/collateral/switches/nexus-9000-series-switches/white-paper-c11-739942.html',
    ndfcGuide12: 'https://www.cisco.com/c/en/us/td/docs/dcn/ndfc/1213/configuration/fabric-controller/cisco-ndfc-fabric-controller-configuration-guide-1213.html',
    rfc7432: 'https://www.rfc-editor.org/rfc/rfc7432',
    rfc8365: 'https://www.rfc-editor.org/rfc/rfc8365',
    rfc9014: 'https://www.rfc-editor.org/rfc/rfc9014',
    rfc5880: 'https://www.rfc-editor.org/rfc/rfc5880',
    rfc7911: 'https://www.rfc-editor.org/rfc/rfc7911',
    rfc4724: 'https://www.rfc-editor.org/rfc/rfc4724',
    dellSrdfMetro: 'https://infohub.delltechnologies.com/en-us/t/dell-powermax-and-vmax-all-flash-srdf-metro-overview-and-best-practices/',
    netappSnapMirror: 'https://docs.netapp.com/us-en/ontap/data-protection/snapmirror-replication-concept.html',
    nist80034: 'https://csrc.nist.gov/publications/detail/sp/800-34/rev-1/final'
  };

  // =========================================================================
  // 1. ms5d2c-dr-ha-vs-dr-models
  // =========================================================================
  addTopic(cisco, CAT, SUB_DR, {
    id: 'ms5d2c-dr-ha-vs-dr-models',
    title: 'High Availability (HA) vs Disaster Recovery (DR) & Active/Active vs Active/Passive Architecture',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Separate intra-site High Availability from cross-site Disaster Recovery across EuroForge DC-ALPHA (Site 100), DC-BETA (Site 200), and DR-GAMMA (Site 300), and determine when Active/Active L3 vs Active/Passive cold/warm topologies protect business continuity.',
    tags: ['HA', 'DR', 'Active/Active', 'Active/Passive', 'Multi-Site', 'Blast Radius', 'EuroForge'],
    overview: 'High Availability (**HA**) and Disaster Recovery (**DR**) solve fundamentally different failure domains. HA masks component-level faults inside a single facility—such as a Spine switch reboot, a vPC leaf failure, or an `FW-ALPHA-HA` unit failover—without losing active sessions. DR survives catastrophic site-level events—utility power loss, metro fiber severance, or ransomware corruption—by restoring validated business services in a geographically independent site (`DC-BETA` or `DR-GAMMA`). Treating an **Active/Active stretched L2VNI** between `DC-ALPHA` and `DC-BETA` as a complete DR strategy is a classic architectural trap: stretched fabrics isolate BUM storms at the Border Gateway (BGW), yet still propagate human configuration mistakes, database corruption, and malware laterally unless independent state boundaries and recovery playbooks exist. Furthermore, healthy EVPN convergence alone never guarantees application recovery.',
    keyConcepts: [
      { term: 'Fault-Domain Isolation: Intra-Site HA vs Cross-Site DR', detail: 'Intra-site HA relies on dual-homed vPC leaves, ECMP Spine diversity, redundant `ALPHA-BGW-1`/`ALPHA-BGW-2` pairs, and active/standby `FW-ALPHA-HA` clusters inside `DC-ALPHA` (Site 100). Cross-site DR assumes `DC-ALPHA` is completely unreachable or untrusted and recovers workloads onto independent power, cooling, storage, and security domains in `DC-BETA` (Site 200) or `DR-GAMMA` (Site 300).' },
      { term: 'Active/Active L3 (GSLB) vs Stretched L2 Active/Active', detail: 'In **Active/Active L3**, `DC-ALPHA` (`10.100.50.0/24`) and `DC-BETA` (`10.200.50.0/24`) advertise distinct Type-5 prefixes and rely on GSLB/DNS and asynchronous/database-level replication. In **Stretched L2 Active/Active** (`L2VNI 30110` for `TENANT-ERP`), BGWs rewrite VTEP next-hops to Anycast BGW VIPs (`10.100.255.100` / `10.200.255.200`) so workloads migrate without re-IPing, at the cost of tight RTT and synchronous storage dependencies.' },
      { term: 'Active/Passive (Warm/Cold) DR at DR-GAMMA (Site 300)', detail: 'EuroForge `DR-GAMMA` (Site 300, AS `65300`) operates 28 ms RTT away as an **Active/Passive** regional recovery vault. Under normal conditions, `TENANT-ERP` and `TENANT-OT-WMS` VIPs are not advertised from `DR-GAMMA`; compute stays scaled down (pilot-light or cold), and storage receives asynchronous snapshots (`SRDF/A` / `SnapMirror Async`) isolated from metro `DCI-CARRIER-A/B` outages.' },
      { term: 'Why Network HA Does Not Equal Application DR', detail: 'Even with dual BGWs, sub-second BFD over `DCI-CARRIER-A/B`, and 100% EVPN reachability, an application fails DR acceptance if the database remains locked in read-only standby, `FW-BETA-HA` drops mid-flight asymmetric flows, or `TENANT-SHARED` AD/DNS/KMS is unreachable.' }
    ],
    architectureDetails: [
      {
        term: 'EuroForge 3-Site HA & DR Reference Architecture',
        title: 'EuroForge 3-Site HA & DR Reference Architecture',
        detail: 'ASCII Reference Blueprint:\n```\n [DC-ALPHA (Site 100, AS 65100)] <--- 2.8-3.4ms RTT ---> [DC-BETA (Site 200, AS 65200)]\n  ALPHA-BGW-1/2 (VIP 10.100.255.100)  DCI-CARRIER-A/B       BETA-BGW-1/2 (VIP 10.200.255.200)\n  FW-ALPHA-HA | ARRAY-ALPHA-01        (SRLG-A / SRLG-B)     FW-BETA-HA | ARRAY-BETA-01\n               \\                                                   /\n                \\------- ~28ms RTT Async ISN / WAN (ISN-RS-1/2) --/\n                                         |\n                                         v\n                         [DR-GAMMA (Site 300, AS 65300)]\n                      GAMMA-BGW-1/2 (VIP 10.30.255.30)\n                      FW-GAMMA-HA | ARRAY-GAMMA-01 (Cold/Warm DR)\n```'
      },
      {
        term: 'Multi-Site BGW Boundary & Shared Fate Limits',
        title: 'Multi-Site BGW Boundary & Shared Fate Limits',
        detail: 'Per RFC 9014 and Cisco EVPN Multi-Site, `ALPHA-BGW-1/2` terminate intra-site VXLAN tunnels and re-encapsulate cross-site frames using `10.100.255.100`, suppressing unknown-unicast floods and isolating intra-site Spine/Leaf flaps. However, shared control-plane automation (`ND-CLUSTER-01`), stretched `L2VNI 30110` ARP/MAC domains, and synchronous storage replication still bind `DC-ALPHA` and `DC-BETA` into a coupled metro fault zone—justifying `DR-GAMMA` as an unstretched air-gapped/async third site.'
      },
      {
        term: 'Precondition & Risk Warning',
        title: 'Precondition & Risk Warning',
        detail: 'Never classify a stretched L2VNI between `DC-ALPHA` and `DC-BETA` as standalone Disaster Recovery, and never enable stretched `TENANT-OT-WMS` or `TENANT-ERP` routing across `DR-GAMMA` until storage promotion, firewall policy synchronization, and split-brain fencing gates are confirmed. Premature Type-5 advertisement from an unready DR site blackholes live production traffic.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Before modifying Multi-Site BGW role parameters or DR route advertisement policies, capture an NX-OS `checkpoint pre-ms-dr-change` on all BGWs (`ALPHA-BGW-1/2`, `BETA-BGW-1/2`, `GAMMA-BGW-1/2`) and export the `ND-CLUSTER-01` fabric intent snapshot. Apply an outbound BGP `graceful-shutdown` or prefix-filter block on `DR-GAMMA` first; rollback requires applying `rollback running-config checkpoint pre-ms-dr-change` and verifying `show bgp l2vpn evpn summary`.'
      }
    ],
    cliConfigs: [
      {
        title: 'Verify Multi-Site BGW HA, DCI Tracking & Fabric Tracking on DC-ALPHA (Simulated evidence)',
        label: 'Verify Multi-Site BGW HA, DCI Tracking & Fabric Tracking on DC-ALPHA (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9336C-FX2 BGW) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Run on ALPHA-BGW-1 (Site 100, AS 65100) to validate HA and Multi-Site boundaries
show nve multisite dci-links
show nve multisite fabric-links
show nve interface nve 1 detail
show bgp l2vpn evpn summary`
      },
      {
        title: 'Configure EVPN Multi-Site BGW Site-ID, Anycast VIP & Delay-Restore (Simulated evidence)',
        label: 'Configure EVPN Multi-Site BGW Site-ID, Anycast VIP & Delay-Restore (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9336C-FX2 BGW) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
configure terminal
  evpn multisite border-gateway 100
    delay-restore time 300
  interface loopback100
    description Multi-Site-Anycast-BGW-VIP-DC-ALPHA
    ip address 10.100.255.100/32
  interface nve1
    multisite border-gateway interface loopback100
  interface Ethernet1/1
    description DCI-CARRIER-A-to-ISN-RS-1
    no switchport
    mtu 9216
    evpn multisite dci-tracking
  interface Ethernet1/49
    description Fabric-Uplink-to-ALPHA-SPINE-1
    no switchport
    mtu 9216
    evpn multisite fabric-tracking`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show nve multisite dci-links` reports `Eth1/1` (`DCI-CARRIER-A`) and `Eth1/2` (`DCI-CARRIER-B`) as `Up`, `show nve multisite fabric-links` confirms `Eth1/49-50` `Up` toward local Spines, `nve1` shows Anycast VIP `10.100.255.100` active after the 300s `delay-restore` window, and `show bgp l2vpn evpn summary` shows established sessions to `ISN-RS-1` (`10.250.0.11`) and `ISN-RS-2` (`10.250.0.12`).',
    comparisonTable: {
      title: 'EuroForge Resilience Models: Intra-Site HA vs Metro Active/Active vs Regional DR',
      headers: ['Engineering Criterion', 'Intra-Site HA (DC-ALPHA)', 'Metro Active/Active (ALPHA <-> BETA)', 'Regional Active/Passive DR (DR-GAMMA)'],
      rows: [
        ['Primary Failure Scope Masked', 'Single PSU, Spine, Leaf, vPC peer, FW unit', 'Single-site outage if L3/DB decoupled', 'Total metro disaster, dual-site power/ransomware'],
        ['RTT & Transport Constraint', '< 0.2 ms intra-DC 100G/400G Clos', '< 5 ms RTT across DCI-CARRIER-A/B', '25-50 ms WAN/ISN async link'],
        ['Typical RPO / RTO Target', 'RPO = 0 / RTO < 1-5 seconds', 'RPO = 0 (sync) / RTO = 30s-10m (app-gated)', 'RPO = 1-15 min (async) / RTO = 30-120 min'],
        ['Control-Plane Coupling', 'Single fabric BGP EVPN AS 65100', 'BGW Multi-Site + stretched L2/L3VNI', 'Isolated AS 65300; Type-5 gated until failover'],
        ['Shared-Fate Risk', 'Low for hardware; high for facility power', 'High for bad config push or DB corruption', 'Lowest; air-gapped/immutable async snapshots']
      ]
    },
    troubleshooting: [
      {
        symptom: 'ALPHA-BGW-1 withdraws Anycast VIP 10.100.255.100 from OSPF/BGP even though DCI-CARRIER-A and DCI-CARRIER-B show physical link Up',
        causes: [
          'All ports marked `evpn multisite fabric-tracking` went down or lost LLDP/IGP adjacency to `DC-ALPHA` Spines.',
          'BGW detected fabric isolation and intentionally shut down DCI encapsulation to prevent blackholing cross-site traffic.'
        ],
        resolution: [
          'Inspect `show nve multisite fabric-links` and `show ip ospf neighbors` on `ALPHA-BGW-1` to locate the failed Spine uplinks.',
          'Verify `ALPHA-BGW-2` still holds healthy fabric-tracking links and carries site 100 cross-site flows until `ALPHA-BGW-1` uplinks recover and `delay-restore` expires.'
        ]
      },
      {
        symptom: 'Management expects zero-downtime DR after stretching L2VNI 30110 to DC-BETA, yet an NDFC bad ACL deployment breaks TENANT-ERP in both sites simultaneously',
        causes: [
          'Stretched Active/Active fabrics share configuration templates pushed from `ND-CLUSTER-01` and replicate L2/L3 policy errors immediately.',
          'HA stretching eliminates single-DC hardware outage for L2 adjacency, not logical/human/security blast radius.'
        ],
        resolution: [
          'Roll back the `ND-CLUSTER-01` intent or NX-OS checkpoint per site starting with `DC-BETA` to restore service.',
          'Transition DR governance to staged canary deployments (`DC-BETA` or `DR-GAMMA` validation ring) and keep `DR-GAMMA` decoupled for true DR.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Mapping EuroForge Fault Domains & Validating BGW Tracking Boundaries',
      objectives: [
        'Classify single-component HA events vs site-wide DR triggers across DC-ALPHA, DC-BETA, and DR-GAMMA',
        'Verify `evpn multisite fabric-tracking` and `dci-tracking` state transitions on a simulated BGW pair'
      ],
      steps: [
        'Draw the failure blast radius for `TENANT-ERP` (stretched `L2VNI 30110`) vs `TENANT-OT-WMS` (site-local `L2VNI 30210` with Type-5 routing) across `DC-ALPHA`, `DC-BETA`, and `DR-GAMMA`.',
        'On `ALPHA-BGW-1`, review `show nve multisite dci-links` and `show nve multisite fabric-links` outputs and trace how `delay-restore time 300` protects against premature VIP attraction.',
        'Document three non-network blockers that keep `TENANT-ERP` offline even after `ALPHA-BGW-2` converges EVPN routes in < 2 seconds.'
      ]
    },
    interviewQA: [
      { q: 'What is the fundamental engineering difference between High Availability (HA) and Disaster Recovery (DR) in a VXLAN EVPN multi-site architecture?', a: 'B1-B2: HA keeps workloads running during local hardware failures, while DR recovers services when an entire site fails. Senior Detail: HA operates inside a fault domain (`DC-ALPHA` vPC leaves, redundant spines, `ALPHA-BGW-1/2`, `FW-ALPHA-HA`) to mask single-component faults with near-zero RTO. DR addresses site-wide disasters (power, cooling, fiber cuts, corruption) using an independent fault domain (`DC-BETA` or `DR-GAMMA`) with separate storage, security, and recovery playbooks. Follow-up: Does network EVPN convergence alone deliver DR? No—storage promotion, GSLB, firewall state, and application/DB startup determine actual recovery.', difficulty: 'Foundation' },
      { q: 'Why can an Active/Active stretched L2VNI between DC-ALPHA and DC-BETA actually worsen blast radius compared to Active/Passive L3 DR?', a: 'B1-B2: Stretching Layer 2 connects both sites more tightly, so bad changes or database corruption can spread between them. Senior Detail: Even though EVPN Multi-Site BGWs contain unknown-unicast BUM floods and terminate VXLAN tunnels, stretched L2 segments share IP/MAC identity, synchronous storage write domains, and often unified NDFC policy pushes. A bad firewall rule, split-brain write, or malware outbreak can impact both metro sites simultaneously. Follow-up: How does EuroForge mitigate this risk? By maintaining `DR-GAMMA` (Site 300) as an unstretched asynchronous recovery site.', difficulty: 'Intermediate' },
      { q: 'How do `evpn multisite fabric-tracking` and `evpn multisite dci-tracking` prevent silent blackholing on a dual-BGW site?', a: 'B1-B2: Tracking shuts down the BGW site VIP if it loses either all fabric links or all DCI links. Senior Detail: If `ALPHA-BGW-1` loses all Spine uplinks (`fabric-tracking`) while keeping DCI links up, `DC-BETA` would still send traffic to `10.100.255.100` via `ALPHA-BGW-1`, dropping frames. Tracking forces `ALPHA-BGW-1` to withdraw the Anycast BGW VIP (`10.100.255.100`) and disable `nve1` multisite encapsulation, shifting 100% of cross-site flows cleanly to `ALPHA-BGW-2`. Follow-up: Why set `delay-restore time 300`? To let OSPF/BGP underlay and intra-site Type-2/Type-5 routes fully populate before re-attracting DCI traffic.', difficulty: 'Senior' },
      { q: 'Executive leadership asks why EuroForge needs DR-GAMMA (Site 300) when DC-ALPHA and DC-BETA already run EVPN Multi-Site over dual carriers. How do you justify Site 300?', a: 'B1-B2: Two metro sites 3 ms apart share regional utility, carrier conduit, and synchronous replication risks that a third distant site avoids. Senior Detail: Quantify three shared-fate risks between `DC-ALPHA` and `DC-BETA`: (1) regional grid/metro corridor hazards or undocumented SRLG overlaps, (2) synchronous storage / stretched L2 logical corruption propagating instantaneously, and (3) lack of an independent quorum witness for split-brain fencing. `DR-GAMMA` (28 ms away) provides air-gapped async snapshots, independent AS `65300` routing, and an external witness plane. Follow-up: What is the trade-off for `DR-GAMMA`? Higher async RPO (minutes) and longer cold/warm RTO compared to metro failover.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS VXLAN EVPN Multi-Site Configuration Guide 10.4(x)', url: REFS.nxMultiSite104 },
      { label: 'Cisco VXLAN EVPN Multi-Site Design & Deployment White Paper', url: REFS.ciscoMultiSiteWP },
      { label: 'NIST SP 800-34 Rev. 1: Contingency Planning Guide for Federal Information Systems', url: REFS.nist80034 }
    ]
  });

  // =========================================================================
  // 2. ms5d2c-dr-rto-rpo-storage
  // =========================================================================
  addTopic(cisco, CAT, SUB_DR, {
    id: 'ms5d2c-dr-rto-rpo-storage',
    title: 'RTO, RPO, Synchronous vs Asynchronous Storage Replication & DCI Bandwidth/Latency Constraints',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Translate business RPO and RTO SLAs into concrete DCI optical latency budgets, Bandwidth-Delay Product (BDP) sizing, QoS isolation, and synchronous vs asynchronous storage replication constraints across EuroForge sites.',
    tags: ['RTO', 'RPO', 'SRDF/S', 'SRDF/A', 'SnapMirror', 'BDP', 'DCI Latency', 'QoS'],
    overview: 'Business continuity contracts are defined by **RPO (Recovery Point Objective)**—the maximum tolerable age of lost transactions—and **RTO (Recovery Time Objective)**—the total elapsed duration from disaster occurrence until validated end-user service restoration. Achieving RPO = 0 requires **synchronous storage replication** (`SRDF/S`, `SRDF/Metro`, or `SnapMirror Sync`) between `ARRAY-ALPHA-01` and `ARRAY-BETA-01`, where every host write awaits acknowledgement across the DCI before completing. Because light travels in single-mode fiber at ~5 microseconds per kilometer (~10 us RTT/km), every 1 ms of DCI RTT directly adds 1 ms to database write I/O latency. Conversely, **asynchronous replication** to `DR-GAMMA` (~28 ms RTT) shields application write latency from distance, but introduces non-zero RPO and creates massive DCI bandwidth catch-up storms if `DCI-CARRIER-A/B` capacity or TCP window/BDP tuning is neglected.',
    keyConcepts: [
      { term: 'RPO vs RTO vs WRT (Work Recovery Time)', detail: 'Network engineers often confuse BGP failover time (~1-3 seconds) with **RTO**. True RTO equals `Detection Time + Decision/Fencing Time + Storage Promotion + Network/FW/GSLB Cutover + OS/DB Crash-Recovery + Application Acceptance (WRT)`. A 2-second EVPN failover still results in a 45-minute RTO if database redo-log replay takes 40 minutes.' },
      { term: 'Synchronous Replication & Optical RTT Budget (< 5 ms)', detail: 'Under `SRDF/S` or `SnapMirror Sync`, `ARRAY-ALPHA-01` buffers a host write, transmits it over DCI to `ARRAY-BETA-01`, and waits for the remote array NVRAM write-ack before returning `SCSI GOOD` to `TENANT-ERP`. EuroForge maintains `DCI-CARRIER-A` (2.8 ms RTT) and `DCI-CARRIER-B` (3.4 ms RTT); exceeding ~5–8 ms RTT causes storage array write-coalescing stalls or forces automatic suspension to async mode.' },
      { term: 'Asynchronous Replication & DCI Bandwidth-Delay Product (BDP)', detail: 'To `DR-GAMMA` (28 ms RTT), `ARRAY-ALPHA-01` acknowledges local writes immediately and ships periodic delta-sets (`SRDF/A` cycles every 15–60 seconds). Required DCI bandwidth must cover **peak write-change rate + 30% catch-up headroom**, and TCP-based IP replication requires `BDP = Bandwidth x RTT` socket buffering (e.g., 10 Gbps at 28 ms RTT = `35 MB` in-flight window) plus lossless/low-drop MTU 9216 forwarding.' },
      { term: 'QoS Priority Isolation: Protecting Storage & EVPN Control Plane', detail: 'When `TENANT-ERP` VXLAN traffic, VM migrations, and storage replication share `DCI-CARRIER-A/B`, an unpoliced backup burst causes bufferbloat, inflating RTT and triggering synchronous replication timeouts or BGP BFD flaps. Strict QoS classes must reserve highest priority for BGP/BFD control traffic, dedicated low-latency queuing for sync storage, and WRED/ECN shaping for bulk async replication.' }
    ],
    architectureDetails: [
      {
        term: 'Sync vs Async Replication Latency & Buffer Math',
        title: 'Sync vs Async Replication Latency & Buffer Math',
        detail: 'EuroForge Optical & BDP Budget:\n```\nMetro Sync (DC-ALPHA <-> DC-BETA):\n  DCI-CARRIER-A: ~280 km optical path => ~2.8 ms RTT (Sync OK, <= 5 ms target)\n  DCI-CARRIER-B: ~340 km optical path => ~3.4 ms RTT (Sync OK, +0.6 ms asymmetric jitter)\n  Warning: Reroute onto backup WAN (> 10 ms RTT) => Sync I/O stall!\n\nRegional Async (DC-ALPHA -> DR-GAMMA):\n  WAN/ISN Path : ~2,800 km optical/MPLS => ~28 ms RTT\n  BDP @ 10 Gbps: 10e9 bps * 0.028 s / 8 = 35,000,000 bytes (~33.4 MiB window)\n  Peak Delta   : 3.2 Gbps ERP/OT write burst => Min 5 Gbps reserved DCI class\n```'
      },
      {
        term: 'Synchronous Quorum Witness Requirement',
        title: 'Synchronous Quorum Witness Requirement',
        detail: 'In active/active storage (`SRDF/Metro` or `MetroCluster`), if `DCI-CARRIER-A/B` break while both `ARRAY-ALPHA-01` and `ARRAY-BETA-01` remain powered, one array must stay online and the other must immediately fence its LUNs to prevent split-brain writes. That arbitration MUST live at a third independent site (`DR-GAMMA` witness or external management quorum) reachable over a path completely independent of `DCI-CARRIER-A/B`.'
      },
      {
        term: 'Precondition & Risk Warning',
        title: 'Precondition & Risk Warning',
        detail: 'Never route synchronous storage replication (`ARRAY-ALPHA-01 <-> ARRAY-BETA-01`) over a failover path that exceeds the storage vendor RTT ceiling (typically 5 ms for EuroForge `TENANT-ERP` SLA) without first switching storage to asynchronous mode, and never allow jumbo-frame fragmentation or unqueued bulk backups on DCI links carrying sync I/O.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Before applying DCI QoS re-marking or optical path changes, snapshot NX-OS BGW configurations (`checkpoint pre-dci-qos`), confirm storage replication state is `Synchronized` (not `SyncInProg`), and apply policy-maps on one carrier (`DCI-CARRIER-B`) while keeping `DCI-CARRIER-A` untouched. If RTT or queue drops rise (`show policy-map interface`), remove the `service-policy` immediately and verify BFD/storage latency recovery.'
      },
        { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Rollback: pause replication QoS/bandwidth-cap adjustments and revert DCI interface prioritization policies to pre-change checkpoints if tail latency impacts synchronous `SRDF/S` writes.' }
      ],
    cliConfigs: [
      {
        title: 'Audit DCI Queuing Drops, ECN/WRED & Control-Plane Priority on ALPHA-BGW-1 (Simulated evidence)',
        label: 'Audit DCI Queuing Drops, ECN/WRED & Control-Plane Priority on ALPHA-BGW-1 (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9336C-FX2 BGW) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Inspect QoS queues and optical/CRC counters on DCI-CARRIER-A and DCI-CARRIER-B
show policy-map interface ethernet 1/1
show queuing interface ethernet 1/1
show interface ethernet 1/1 counters errors
show interface ethernet 1/1 transceiver details`
      },
      {
        title: 'Validate Jumbo Path MTU (9216B) & BFD Stability Across DCI Carriers (Simulated evidence)',
        label: 'Validate Jumbo Path MTU (9216B) & BFD Stability Across DCI Carriers (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9336C-FX2 BGW) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Verify end-to-end 9216B jumbo path (9188B ICMP payload + 28B IP/ICMP header = 9216B)
ping 10.250.0.11 source-interface loopback0 df-bit packet-size 9188 count 20
ping 10.200.255.200 source-interface loopback100 df-bit packet-size 9100 count 20
show bfd neighbors
show ip route 10.200.255.200`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show queuing interface ethernet 1/1` confirms zero tail drops in the priority control-plane and sync-storage queues, `ping ... df-bit packet-size 9188` succeeds 20/20 proving clean 9216B DCI jumbo transport without fragmentation, and `show bfd neighbors` shows steady sub-second detection across `DCI-CARRIER-A/B` with RTT < 3.5 ms.',
    comparisonTable: {
      title: 'Storage Replication Modes vs EuroForge DCI Network Requirements',
      headers: ['Engineering Parameter', 'Synchronous (SRDF/S / Metro)', 'Asynchronous (SRDF/A / SnapMirror)', 'Cold Backup / Immutable Vault'],
      rows: [
        ['EuroForge Pair', 'DC-ALPHA <-> DC-BETA', 'DC-ALPHA -> DR-GAMMA', 'DC-ALPHA/BETA -> DR-GAMMA Vault'],
        ['Achievable RPO', '0 (Zero committed data loss)', 'Seconds to 15 minutes', 'Hours (daily/hourly schedule)'],
        ['Maximum DCI RTT Tolerance', '<= 5 ms (hard I/O sensitivity)', '25-100+ ms (BDP buffered)', 'Irrelevant (batch TCP/S3 transfer)'],
        ['Host Write Latency Impact', 'Directly adds DCI RTT to every write', 'Zero direct impact (local NVRAM ack)', 'Zero impact outside backup IO load'],
        ['Primary Network Failure Risk', 'Tail latency/jitter freezes ERP DB writes', 'Bandwidth exhaustion creates RPO lag', 'Snapshot window misses under congestion']
      ]
    },
    troubleshooting: [
      {
        symptom: 'TENANT-ERP database commit times jump from 1.8 ms to 14 ms immediately after DCI-CARRIER-A maintenance',
        causes: [
          'All synchronous storage replication shifted onto `DCI-CARRIER-B`, or onto a backup MPLS path with higher physical distance/RTT.',
          'Storage array stays in synchronous mode while traversing the longer path, directly adding ~12 ms RTT to every database write.'
        ],
        resolution: [
          'Verify active DCI path via `traceroute` and optical RTT measurements; confirm `DCI-CARRIER-A` restoration.',
          'If elevated RTT persists > 5 ms, coordinate with the Storage team to transition `ARRAY-ALPHA-01` replication to asynchronous mode until optical restoration.'
        ]
      },
      {
        symptom: 'Async replication to DR-GAMMA lags behind its 15-minute RPO target despite 10 Gbps DCI interface showing only 45% average utilization',
        causes: [
          'Micro-bursts or TCP window stalls due to MTU mismatch (1500B clamp in ISN) or insufficient TCP receive/send socket buffers for the 28 ms RTT BDP (~33.4 MiB).',
          'Packet drops in default best-effort QoS queue force TCP congestion window collapse on every loss event.'
        ],
        resolution: [
          'Test DF-bit jumbo path across the ISN to `DR-GAMMA` and eliminate any 1500B bottleneck.',
          'Assign dedicated bandwidth reservation and WRED/ECN shaping on DCI egress queues and verify storage appliance TCP window scaling (RFC 7323).'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Sizing EuroForge DCI Bandwidth, BDP & Sync Latency Budgets',
      objectives: [
        'Calculate exact Bandwidth-Delay Product (BDP) and write-latency penalty for EuroForge DCI links',
        'Verify jumbo MTU and QoS queue isolation on NX-OS BGW DCI interfaces'
      ],
      steps: [
        'Calculate the BDP for a 10 Gbps link from `DC-ALPHA` to `DR-GAMMA` at 28 ms RTT and determine minimum TCP window size.',
        'Compute the worst-case database write-IOPS collapse if `TENANT-ERP` single-threaded sequential writes move from a 2.8 ms DCI link to an 18 ms MPLS backup path.',
        'Inspect simulated `show queuing interface` and `ping ... df-bit` commands to verify zero fragmentation and zero control-plane drops.'
      ]
    },
    interviewQA: [
      { q: 'Why does a 1-second BGP EVPN failover NOT mean EuroForge achieved a 1-second RTO?', a: 'B1-B2: Network convergence only restores packet paths; databases, storage arrays, and applications still need time to recover. Senior Detail: RTO measures elapsed time from failure until validated business transactions succeed. Even if `ALPHA-BGW-2` or `BETA-BGW-2` converges EVPN routes in < 2 seconds, RTO includes disaster declaration, fencing, storage LUN promotion, firewall/GSLB convergence, OS boot, DB crash/redo replay, and smoke testing. Follow-up: What is the difference between RPO and WRT? RPO is tolerable data loss prior to failure; WRT (Work Recovery Time) is post-IT verification and data reconciliation time.', difficulty: 'Foundation' },
      { q: 'How does DCI latency directly throttle synchronous storage replication performance in TENANT-ERP?', a: 'B1-B2: Every synchronous write waits for the remote site to confirm receipt over the DCI, slowing down the database. Senior Detail: Under `SRDF/S` or `SnapMirror Sync`, `ARRAY-ALPHA-01` cannot return `SCSI GOOD` to the ERP host until frames traverse `DCI-CARRIER-A/B`, hit `ARRAY-BETA-01` NVRAM, and return an ack. Adding 10 ms RTT adds 10 ms to every sequential write I/O, collapsing IOPS for single-threaded commit logs. Follow-up: What happens if DCI RTT exceeds the array timeout? The array suspends synchronous mode or pauses host I/O depending on consistency policy.', difficulty: 'Intermediate' },
      { q: 'Why can an asynchronous replication link to DR-GAMMA fall hours behind its RPO even when average interface utilization is under 50%?', a: 'B1-B2: TCP window limits, packet drops, or MTU clamping throttle high-latency flows long before the link hits 100%. Senior Detail: Over a 28 ms RTT path to `DR-GAMMA`, a 10 Gbps flow needs a ~33.4 MiB Bandwidth-Delay Product window. A single un-ECN tail drop or a 1500-byte MTU clamp in the ISN forces TCP CUBIC/Reno to slash cwnd, capping throughput to tens of Mbps while storage write deltas keep accumulating. Follow-up: Which two NX-OS checks diagnose this? `ping ... df-bit packet-size 9188` and `show queuing interface` drop counters.', difficulty: 'Senior' },
      { q: 'Design the DCI QoS hierarchy when TENANT-ERP VXLAN flows, SRDF/S sync I/O, and SRDF/A bulk replication share DCI-CARRIER-A and DCI-CARRIER-B.', a: 'B1-B2: Put control traffic first, sync storage next with guaranteed low latency, and shape bulk async replication so it cannot starve either. Senior Detail: Map BGP/BFD/OSPF (`CS6`) to strict priority (`PQ`, capped via policer to protect against storms), sync replication (`EF`/`AF41`) to a low-latency guaranteed queue with zero WRED tail-drop sensitivity, transactional VXLAN (`AF31/AF21`) to weighted bandwidth, and bulk `SRDF/A` / backup (`AF11/Default`) to a WRED/ECN-enabled queue with bounded max bandwidth. Follow-up: Why avoid pure strict priority without policing on bulk storage? Uncapped priority starves EVPN BGP Keepalives during catch-up storms, causing cascading control-plane flaps.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Dell PowerMax & VMAX All Flash SRDF/Metro Overview and Best Practices', url: REFS.dellSrdfMetro },
      { label: 'NetApp ONTAP SnapMirror Replication Concepts', url: REFS.netappSnapMirror },
      { label: 'Cisco Nexus 9000 NX-OS VXLAN EVPN Multi-Site Configuration Guide 10.4(x)', url: REFS.nxMultiSite104 }
    ]
  });

  // =========================================================================
  // 3. ms5d2c-dr-app-dns-lb-fw-deps
  // =========================================================================
  addTopic(cisco, CAT, SUB_DR, {
    id: 'ms5d2c-dr-app-dns-lb-fw-deps',
    title: 'Non-Network Dependencies: DNS/GSLB, Load Balancers, Firewall Session State & DB Readiness (Network Healthy != App Recoverable)',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Prove why 100% BGP EVPN reachability never guarantees application recovery, and engineer synchronized DNS/GSLB steering, ADC Route Health Injection (RHI), stateful NGFW symmetry, and DB/IAM readiness across EuroForge.',
    tags: ['GSLB', 'DNS', 'Load Balancer', 'RHI', 'NGFW', 'Session State', 'DB Readiness'],
    overview: 'A foundational truth of senior multi-site architecture is that **network health does not equal application recoverability**. When `DC-ALPHA` fails or isolates, `BETA-BGW-1/2` and `ISN-RS-1/2` can converge EVPN Type-2 MAC/IP and Type-5 IP prefix routes in under two seconds—yet `TENANT-ERP` and `TENANT-OT-WMS` remain completely unusable for EuroForge plants. End-to-end recovery depends on a tight dependency chain outside the Nexus fabric: **GSLB/DNS** must detect backend failure and steer clients away from dead `DC-ALPHA` VIPs without hitting recursive resolver TTL traps; **Load Balancers (ADCs)** in `DC-BETA` must pass Layer 7 health checks and inject VIP `/32` routes via **RHI (Route Health Injection)**; **`FW-BETA-HA`** must hold valid security policies and avoid dropping mid-flow asymmetric TCP sockets; and **databases, Active Directory, PKI, and KMS** must accept read-write transactions.',
    keyConcepts: [
      { term: 'GSLB Health Probes vs Recursive DNS Caching Reality', detail: 'Global Server Load Balancing (GSLB) monitors VIPs in `DC-ALPHA` (`10.100.50.10`) and `DC-BETA` (`10.200.50.10`). Setting a 10-second DNS TTL does not guarantee 10-second cutover: enterprise recursive DNS forwarders, branch routers, and Java JVM `networkaddress.cache.ttl` often enforce minimum TTL floors (60–300s or infinite JVM caching), pinning clients to a dead `DC-ALPHA` IP.' },
      { term: 'ADC Route Health Injection (RHI) & Anycast VIP Risks', detail: 'Instead of relying solely on DNS changes, ADCs can inject an **Anycast VIP** (`198.51.100.50/32` or `10.254.50.50/32`) into Border Leaves via BGP/OSPF only when local pool members pass Layer 7 probes. RHI eliminates DNS caching delays for North-South traffic, but requires strict `L7` health checks so an ADC with a dead database pool does not keep advertising the VIP.' },
      { term: 'Stateful Firewall Session Synchronization & Asymmetric Return Drops', detail: '`FW-ALPHA-HA` and `FW-BETA-HA` are independent HA clusters—NEVER stretch a single firewall state-sync link across 3 ms+ DCI if stateful inspection expects synchronized hardware locks. Instead, pin return traffic symmetrically per site (via Type-5 BGP metrics, NAT pools per site, or active-site VIP steering) so `FW-BETA-HA` never receives mid-connection `ACK` packets for flows initiated through `FW-ALPHA-HA`.' },
      { term: 'Database, IAM & Shared-Service Readiness Chain', detail: '`TENANT-ERP` depends on PostgreSQL/Oracle Primary DB promotion (Read-Write), while both `TENANT-ERP` and `TENANT-OT-WMS` depend on `TENANT-SHARED` (`L3VNI 50300`) for AD Kerberos, LDAPS, OCSP CRL validation, NTP, and KMS decryption keys. If `DC-BETA` lacks a local writable/read-capable DC/KMS replica, logins fail despite zero network packet loss.' }
    ],
    architectureDetails: [
      {
        term: 'Application Recovery Dependency Stack',
        title: 'Application Recovery Dependency Stack',
        detail: 'Recovery Dependency Sequence (Bottom-Up):\n```\n[Layer 5: Business Acceptance] -> ERP order commit + OT-WMS scan succeeds\n[Layer 4: App & DB Tier]       -> DB promoted R/W + JVM pool cleared + Auth/KMS OK\n[Layer 3: Security & ADC]      -> FW-BETA-HA policy/NAT active + L7 probe OK -> RHI /32\n[Layer 2: DNS / GSLB]         -> GSLB withdraws 10.100.50.10, serves 10.200.50.10\n[Layer 1: EVPN Multi-Site]    -> BETA-BGW-1/2 Type-5 & Anycast VIP 10.200.255.200 Up\n*Warning: Layer 1 green + Layer 2/3/4 red = Total Application Outage*\n```'
      },
      {
        term: 'Per-Site SNAT & Route-Metric Alignment on FW-BETA-HA',
        title: 'Per-Site SNAT & Route-Metric Alignment on FW-BETA-HA',
        detail: 'To prevent asymmetric firewall state drops during partial failover or stretched L2VNI migrations, EuroForge applies site-distinct **SNAT pools** on `FW-ALPHA-HA` (`10.100.245.0/24`) and `FW-BETA-HA` (`10.200.245.0/24`) for external/inter-tenant traffic, ensuring return packets deterministically re-enter the exact firewall cluster holding the TCP session entry.'
      },
      {
        term: 'Precondition & Risk Warning',
        title: 'Precondition & Risk Warning',
        detail: 'Never enable ADC Route Health Injection (`RHI`) using ICMP-only (`ping`) health monitors, and never allow an ADC in `DC-BETA` to advertise a service VIP while its backend database is still read-only standby. False-positive L3 RHI attracts production flows into a site that throws HTTP 503/DB read-only errors.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Keep GSLB manual override profiles staged (`Force-DC-ALPHA` / `Force-DC-BETA`), preserve a `checkpoint pre-rhi-cutover` on Border Leaves peering with ADCs and `FW-BETA-HA`, and configure explicit BGP `prefix-list` / `route-map` inbound gates on Border Leaves. If `DC-BETA` VIPs fail Layer 7 validation, shut down the ADC BGP RHI peer (`neighbor ... shutdown`) and revert GSLB weights within 30 seconds.'
      }
    ],
    cliConfigs: [
      {
        title: 'Verify Border Leaf BGP RHI Injection & Type-5 Propagation in TENANT-ERP (Simulated evidence)',
        label: 'Verify Border Leaf BGP RHI Injection & Type-5 Propagation in TENANT-ERP (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Border Leaf / BGW) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Confirm ADC RHI /32 VIP advertisement into VRF TENANT-ERP and EVPN Type-5 export
show bgp ipv4 unicast vrf TENANT-ERP 10.254.50.50/32
show bgp l2vpn evpn route-type 5 10.254.50.50/32
show ip route vrf TENANT-ERP 10.254.50.50/32
show bgp ipv4 unicast vrf TENANT-ERP neighbors`
      },
      {
        title: 'Configure Inbound RHI Route-Map Guard & Per-Site Metric on Border Leaf (Simulated evidence)',
        label: 'Configure Inbound RHI Route-Map Guard & Per-Site Metric on Border Leaf (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Border Leaf) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
configure terminal
  ip prefix-list PL-ERP-RHI-VIPS seq 10 permit 10.254.50.50/32
  ip prefix-list PL-ERP-RHI-VIPS seq 20 permit 10.254.51.50/32
  route-map RM-ADC-RHI-IN permit 10
    match ip address prefix-list PL-ERP-RHI-VIPS
    set local-preference 200
    set community 65200:50100 additive
  router bgp 65200
    vrf TENANT-ERP
      neighbor 10.200.50.250 remote-as 65299
      address-family ipv4 unicast
        route-map RM-ADC-RHI-IN in
        maximum-prefix 64 80`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show bgp ipv4 unicast vrf TENANT-ERP 10.254.50.50/32` shows the VIP learned from ADC `10.200.50.250` with `local-preference 200`, `show bgp l2vpn evpn route-type 5` verifies automatic EVPN Type-5 redistribution across `DC-BETA` and the ISN, and `maximum-prefix 64 80` prevents accidental full-table injection from the ADC.',
    comparisonTable: {
      title: 'Application Cutover Mechanisms & Failure Modes Across EuroForge Sites',
      headers: ['Dependency Layer', 'Primary Mechanism', 'Typical Convergence', 'Silent Failure Trap (Network Green, App Down)'],
      rows: [
        ['DNS / GSLB', 'Dynamic A-record steering (`10.100.50.x` vs `10.200.50.x`)', '10s - 15m (resolver dependent)', 'JVM or branch DNS forwarder ignores 10s TTL and caches old IP'],
        ['ADC RHI VIP', 'BGP `/32` VIP injection on L7 health pass', '1s - 5s (BGP + BFD)', 'L3/TCP health monitor stays green while DB backend is read-only'],
        ['Stateful NGFW', 'Independent `FW-ALPHA-HA` / `FW-BETA-HA` + SNAT', '1s - 3s (local HA failover)', 'Asymmetric return hits standby site FW without TCP SYN state'],
        ['TENANT-SHARED IAM', 'Local AD/LDAPS/KMS/PKI replicas per DC', 'Immediate if local; fails if WAN-only', 'Expired CRL or unreachable KMS blocks TLS/login despite L3 ping OK']
      ]
    },
    troubleshooting: [
      {
        symptom: 'DC-ALPHA is isolated and DC-BETA GSLB returns 10.200.50.10, yet warehouse scanners in TENANT-OT-WMS still fail connections to 10.100.50.10',
        causes: [
          'OT-WMS middleware services or industrial scanner gateways cached the `DC-ALPHA` IP in JVM DNS cache (`networkaddress.cache.ttl=-1` default on older runtimes).',
          'Branch DNS forwarders enforced a minimum TTL override above the GSLB 15-second setting.'
        ],
        resolution: [
          'Flush local DNS caches on OT-WMS gateways and standardize `networkaddress.cache.ttl=15` in JVM security configs.',
          'For critical low-RTO VIPs, migrate from GSLB-only steering to BGP Anycast VIP RHI backed by L7 DB-aware probes.'
        ]
      },
      {
        symptom: 'Clients reach TENANT-ERP VIP in DC-BETA after failover, SYN reaches server, but connections reset at FW-BETA-HA',
        causes: [
          'Return traffic from a stretched `L2VNI 30110` server still uses a default route or static route pointing toward `DC-ALPHA` (`FW-ALPHA-HA`), creating cross-site stateful asymmetry.',
          '`FW-BETA-HA` drops out-of-state TCP packets lacking a matching session table entry.'
        ],
        resolution: [
          'Apply site-specific SNAT (`10.200.245.0/24`) on `FW-BETA-HA` for North-South flows or ensure Border Leaf `local-preference` / `AS-Path` keeps egress symmetric inside `DC-BETA`.',
          'Verify `show ip route vrf TENANT-ERP` on `DC-BETA` leaves confirms `0.0.0.0/0` points to local `FW-BETA-HA`, not `DC-ALPHA`.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Auditing the End-to-End Dependency Chain Beyond EVPN Type-5',
      objectives: [
        'Trace a failed failover where EVPN Type-2/Type-5 routing is 100% healthy yet ERP fails',
        'Design L7 RHI + SNAT + GSLB safeguards to eliminate DNS caching and firewall asymmetry'
      ],
      steps: [
        'Inspect the simulated BGP RHI configuration on `DC-BETA` Border Leaf and trace how `PL-ERP-RHI-VIPS` gates ADC VIP injection.',
        'Trace a TCP 3-way handshake from a campus client into `10.254.50.50` via `FW-BETA-HA` when the server default gateway still prefers `DC-ALPHA` Type-5 `0.0.0.0/0`—identify the exact packet dropped.',
        'Build a 5-point readiness checklist covering GSLB, RHI L7 probe, `FW-BETA-HA` SNAT/policy, `TENANT-SHARED` AD/KMS, and DB Read-Write lock.'
      ]
    },
    interviewQA: [
      { q: 'Why does a 2-second BGP EVPN Multi-Site convergence not guarantee that TENANT-ERP recovers in 2 seconds?', a: 'B1-B2: Applications also depend on DNS/GSLB, load balancers, firewalls, and databases that take much longer or fail independently. Senior Detail: EVPN only restores IP packet transport. Client connections still fail if GSLB/JVM caches point to `DC-ALPHA`, if the ADC advertises a VIP while the DB is read-only, if `FW-BETA-HA` drops asymmetric mid-stream TCP packets, or if `TENANT-SHARED` KMS/AD replicas are stale. Follow-up: Which metric measures total recovery until business use? RTO.', difficulty: 'Foundation' },
      { q: 'What is the operational hazard of using ICMP-only health checks on an ADC injecting Anycast VIPs via BGP RHI?', a: 'B1-B2: The VIP stays advertised as healthy even when the web app or database is broken. Senior Detail: An ICMP ping or TCP port-80 SYN check succeeds as long as the OS network stack responds, so the ADC continues injecting `/32` Type-5 routes across EVPN Multi-Site, blackholing traffic into a site throwing HTTP 503 or DB read-only errors. Follow-up: What should RHI probe instead? A synthetic Layer 7 deep-health endpoint verifying DB read-write status and KMS/auth reachability.', difficulty: 'Intermediate' },
      { q: 'How do you prevent stateful NGFW drops when workloads stretch across DC-ALPHA and DC-BETA on L2VNI 30110?', a: 'B1-B2: Force both directions of each flow through the same firewall cluster using per-site SNAT or symmetric routing metrics. Senior Detail: Never stretch stateful firewall inspection across long-distance DCI links expecting lockstep sync. Instead, apply distinct SNAT pools per firewall cluster (`FW-ALPHA-HA` vs `FW-BETA-HA`) for inbound flows, and pin `0.0.0.0/0` Type-5 routes with higher `local-preference` locally inside each site so egress never trombones across DCI. Follow-up: Where should shared-services (`TENANT-SHARED`) firewalling sit? Locally in each site or via deterministic Border Leaf policy.', difficulty: 'Senior' },
      { q: 'A branch plant in TENANT-OT-WMS still attempts connections to dead DC-ALPHA 20 minutes after GSLB switched DNS to DC-BETA. Walk through your root-cause tree.', a: 'B1-B2: Check client JVM DNS caching, local OS DNS cache, branch DNS forwarder TTL overrides, and long-lived TCP/connection pools. Senior Detail: Audit four layers: (1) Java/runtime `networkaddress.cache.ttl` pinned indefinitely on startup, (2) enterprise branch DNS forwarders enforcing a 300s-1800s minimum TTL floor, (3) persistent HTTP keep-alive or industrial PLC sockets failing to tear down until long keepalive expiry, and (4) client-side hardcoded `/etc/hosts` entries. Follow-up: How do you bypass DNS caching permanently for critical OT gateways? Use BGP Anycast VIP RHI with L7 health gates.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS VXLAN EVPN Multi-Site Configuration Guide 10.4(x)', url: REFS.nxMultiSite104 },
      { label: 'Cisco VXLAN EVPN Multi-Site Design & Deployment White Paper', url: REFS.ciscoMultiSiteWP },
      { label: 'RFC 9014: Interconnect Solution for EVPN Overlay Networks', url: REFS.rfc9014 }
    ]
  });

  // =========================================================================
  // 4. ms5d2c-dr-split-brain-isolation
  // =========================================================================
  addTopic(cisco, CAT, SUB_DR, {
    id: 'ms5d2c-dr-split-brain-isolation',
    title: 'Split-Brain Risks, Partial Site Isolation, Dual-Active ERP/Database Safeguards & Fencing',
    level: 'Principal',
    studyTime: '3.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Eliminate catastrophic dual-active data divergence when DCI-CARRIER-A and DCI-CARRIER-B partition DC-ALPHA and DC-BETA, using third-site quorum witnesses, EVPN Multi-Site tracking, and automated database/storage fencing.',
    tags: ['Split-Brain', 'Fencing', 'Quorum', 'STONITH', 'DCI Partition', 'Dual-Active', 'Witness'],
    overview: 'A clean total site outage is far easier to recover from than a **split-brain partition**. When both `DCI-CARRIER-A` and `DCI-CARRIER-B` are severed while `DC-ALPHA` and `DC-BETA` remain powered and reachable from different WAN branches, both sites appear "healthy" locally. If storage arrays or GSLB/automation blindly promote `DC-BETA` to Read-Write while `DC-ALPHA` continues accepting ERP orders and OT-WMS warehouse picks, the two sites write conflicting transactions to identical primary keys—creating irreversible **silent data divergence** that cannot be merged automatically. Preventing split-brain requires strict **3-fault-domain quorum** (`DR-GAMMA` witness), **fencing (STONITH / LUN masking / VIP withdrawal)** before promotion, and EVPN Multi-Site DCI/fabric tracking.',
    keyConcepts: [
      { term: 'Total DCI Partition vs Partial Gray-Failure Isolation', detail: 'In a **total DCI partition**, `DC-ALPHA` and `DC-BETA` lose all L2/L3 DCI connectivity while keeping local WAN links up. In a **partial gray failure**, EVPN BGP sessions stay up via `ISN-RS-1/2`, yet the data-plane VXLAN UDP 4789 path or storage fiber breaks—tricking naive heartbeat monitors into believing the peer is still synchronized.' },
      { term: 'Why Two Sites Cannot Form Safe Automated Quorum', detail: 'With only two nodes (`DC-ALPHA` and `DC-BETA`), a lost heartbeat between them is mathematically indistinguishable from the peer being dead. If either site auto-promotes on heartbeat loss alone, both promote simultaneously during a DCI cut. Automated failover requires an odd-numbered **3rd Witness** at `DR-GAMMA` reachable over an independent WAN plane.' },
      { term: 'Storage & Database Fencing (Pre-Promotion Gate)', detail: 'Before `ARRAY-BETA-01` or `TENANT-ERP` DB promotes to Read-Write, the orchestrator or operator must confirm **fencing** of `DC-ALPHA`: either positive confirmation from the `DR-GAMMA` quorum witness that `DC-ALPHA` lost the lease and fenced its LUNs, or out-of-band shutdown/isolation of `DC-ALPHA` compute/BGWs.' },
      { term: 'Network-Level Fencing via EVPN Tracking & VIP Withdrawal', detail: 'If `DC-ALPHA` loses all DCI links (`evpn multisite dci-tracking`) OR is fenced by DR automation, its Border Leaves/BGWs must withdraw external WAN Anycast VIPs and RHI routes (`route-map` / `track` conditional BGP), preventing campus/plant clients from writing into the isolated losing site.' }
    ],
    architectureDetails: [
      {
        term: 'Three-Fault-Domain Quorum & Fencing Topology',
        title: 'Three-Fault-Domain Quorum & Fencing Topology',
        detail: 'Quorum & Fencing Decision Tree:\n```\n  [DC-ALPHA (Site 100)] ==== DCI-CARRIER-A/B CUT ==== [DC-BETA (Site 200)]\n          |                                                   |\n   (WAN Lease Lost?)                                  (Wins Witness Lease!)\n          |                                                   |\n          +--------- [DR-GAMMA Quorum Witness (Site 300)] ----+\n                     (Independent OOB / WAN Plane)\n  Result:\n   - DC-BETA holds Witness Lease -> Promotes DB/VIPs, stays Read-Write\n   - DC-ALPHA loses Witness Lease -> Fences local LUNs + withdraws WAN VIPs!\n```'
      },
      {
        term: 'Split-Brain Risk on Stretched L2VNI 30110',
        title: 'Split-Brain Risk on Stretched L2VNI 30110',
        detail: 'When `L2VNI 30110` stretches across `DC-ALPHA` and `DC-BETA` with distributed Anycast Gateways (`fabric forwarding anycast-gateway-mac`), both sites share the same default gateway IP/MAC. During a DCI partition, external WAN routers still seeing `10.100.50.0/24` advertised from both sites split inbound flows randomly—landing half of client packets in `DC-ALPHA` and half in `DC-BETA` unless the fenced site withdraws its external Type-5/WAN advertisements.'
      },
      {
        term: 'Precondition & Risk Warning',
        title: 'Precondition & Risk Warning',
        detail: 'Never place a storage quorum witness or cluster tie-breaker inside `DC-ALPHA` or `DC-BETA`, and never configure automated DR runbooks to promote `TENANT-ERP` in `DC-BETA` solely upon losing ICMP/BGP to `DC-ALPHA` without positive fencing confirmation. Without independent fencing, a dual-carrier DCI cut guarantees split-brain database corruption.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'If a fencing policy misfires during testing or maintenance, keep automated STONITH in `advisory/manual-confirm` mode until witness reachability paths (`DR-GAMMA` OOB/WAN) are verified redundant. Snapshot BGW `track` objects and BGP `route-map` policies (`checkpoint pre-fencing-policy`); recover by restoring the checkpoint (`rollback running-config checkpoint pre-fencing-policy`) and verifying `DC-ALPHA` remains Read-Only until storage resync completes.'
      }
    ],
    cliConfigs: [
      {
        title: 'Configure Conditional External VIP Withdrawal Using DCI Tracking on ALPHA-BGW-1 (Simulated evidence)',
        label: 'Configure Conditional External VIP Withdrawal Using DCI Tracking on ALPHA-BGW-1 (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9336C-FX2 BGW) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Track DCI reachability to ISN-RS-1/2 and suppress external VIP advertisement if fenced
configure terminal
  track 10 ip route 10.250.0.11/32 reachability
  track 20 ip route 10.250.0.12/32 reachability
  track 100 list boolean or
    object 10
    object 20
  ip prefix-list PL-ERP-WAN-VIP seq 10 permit 10.254.50.50/32
  route-map RM-WAN-EXPORT permit 10
    match ip address prefix-list PL-ERP-WAN-VIP
  ! Conditional BGP advertisement via exist-map/non-exist-map or tracked static null route
  ip route vrf TENANT-ERP 10.254.50.250/32 Null0 track 100`
      },
      {
        title: 'Inspect EVPN Multi-Site Tracking, Duplicate MAC/IP & Split-Brain Indicators (Simulated evidence)',
        label: 'Inspect EVPN Multi-Site Tracking, Duplicate MAC/IP & Split-Brain Indicators (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9336C-FX2 BGW) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Verify DCI tracking state, tracked objects, and EVPN duplicate-MAC detection logs
show track 100
show nve multisite dci-links
show bgp l2vpn evpn route-type 2 | include Sticky|Dup
show system internal l2fm event-history errors`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): When both `10.250.0.11/32` (`ISN-RS-1`) and `10.250.0.12/32` (`ISN-RS-2`) become unreachable, `show track 100` transitions to `Down`, dropping the conditional route so external WAN peers cease sending `TENANT-ERP` flows to the partitioned site, while `show bgp l2vpn evpn route-type 2` flags any conflicting dual-active MAC/IP claims upon DCI heal.',
    comparisonTable: {
      title: 'Split-Brain Prevention & Fencing Controls Across EuroForge Layers',
      headers: ['Control Layer', 'Mechanism', 'Failure Mode Addressed', 'Residual Risk if Missing'],
      rows: [
        ['Storage Array', '3rd-site Witness at DR-GAMMA (`SRDF/Metro` / quorum)', 'DCI cut between ARRAY-ALPHA-01 and ARRAY-BETA-01', 'Both arrays stay R/W -> silent block divergence'],
        ['Database Tier', 'Quorum lease + Read-Only fence before promotion', 'Split network partition with live local apps', 'Dual-primary commits corrupt ERP ledger'],
        ['Network BGW/WAN', '`dci-tracking` + conditional WAN VIP withdrawal', 'Isolated site still attracting plant/WAN users', 'Users write into stale/fenced DC-ALPHA instance'],
        ['EVPN L2 Overlay', 'Sequence-number mobility & duplicate-MAC freeze', 'Same VIP/VM booted simultaneously in both sites', 'Continuous ARP/MAC flapping across DCI upon heal']
      ]
    },
    troubleshooting: [
      {
        symptom: 'After DCI-CARRIER-A/B restore from a 12-minute cut, EVPN logs flood with Duplicate MAC alerts on stretched L2VNI 30110',
        causes: [
          'HA cluster or VM failover booted the identical workload MAC/IP inside `DC-BETA` while the original VM kept running in `DC-ALPHA` during the partition.',
          'Upon DCI recovery, both `ALPHA-BGW` and `BETA-BGW` advertise Type-2 MAC/IP with competing EVPN mobility sequence numbers.'
        ],
        resolution: [
          'Immediately freeze or shut down the non-authoritative VM instance after verifying database primary ownership (`TENANT-ERP` DB check).',
          'Clear frozen duplicate MAC state (`clear l2route evpn mac-ip ...`) only after confirming one authoritative source remains.'
        ]
      },
      {
        symptom: 'DC-BETA fails to auto-promote during a DC-ALPHA power outage despite DCI links dropping',
        causes: [
          'The `DR-GAMMA` quorum witness was unreachable from `DC-BETA` due to an expired certificate or firewall block on `TENANT-SHARED`.',
          'Safety interlock correctly blocked unverified promotion (`fail-safe` over `fail-open` split-brain).'
        ],
        resolution: [
          'Out-of-band verify `DC-ALPHA` is truly down (UPS/BMS/IPMI/DC ops confirmation).',
          'Execute documented manual witness override/promotion runbook and repair `DC-BETA <-> DR-GAMMA` witness path immediately afterward.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Simulating a Dual-Carrier DCI Partition & Verifying Fencing Logic',
      objectives: [
        'Trace split-brain mechanics when `DCI-CARRIER-A` and `DCI-CARRIER-B` fail simultaneously',
        'Verify conditional `track` and witness fencing prevent dual-active `TENANT-ERP` writes'
      ],
      steps: [
        'Assume `DC-ALPHA` and `DC-BETA` lose both DCI carriers while retaining WAN access to plant sites; trace what happens if both sites accept writes to `TENANT-ERP`.',
        'Follow the `track 100` boolean OR configuration and confirm what happens to `10.254.50.250/32` when `ISN-RS-1` and `ISN-RS-2` both disappear.',
        'Draft the mandatory human verification step required before manually overriding a failed witness check.'
      ]
    },
    interviewQA: [
      { q: 'What is split-brain in a multi-site data center, and why is it often worse than a complete outage?', a: 'B1-B2: Split-brain happens when two sites lose contact with each other and both keep running as primary, corrupting data. Senior Detail: During a clean outage, transactions halt cleanly at the last committed point (`RPO`). During split-brain—such as `DCI-CARRIER-A/B` breaking while both `DC-ALPHA` and `DC-BETA` accept `TENANT-ERP` writes—two divergent databases accumulate conflicting orders and inventory. Reconciling divergent ledgers often takes days of manual business audit. Follow-up: What architectural rule stops two-site split-brain? Never rely on two sites alone for quorum; place a 3rd witness in `DR-GAMMA`.', difficulty: 'Foundation' },
      { q: 'Why does EVPN Multi-Site `dci-tracking` alone NOT prevent split-brain for North-South WAN clients?', a: 'B1-B2: `dci-tracking` only affects BGW DCI encapsulation; local WAN routers at the isolated site can still attract external clients. Senior Detail: When `ALPHA-BGW-1/2` lose all DCI links, `dci-tracking` shuts down `10.100.255.100` toward the ISN, but `DC-ALPHA` Border Leaves still advertise local Type-5 prefixes (`10.100.50.0/24` or Anycast VIPs) toward the MPLS/SD-WAN edge unless conditional tracking or automation withdraws them. Follow-up: How do you tie WAN VIP withdrawal to DCI/quorum health? Conditional BGP `exist-map`/tracked objects.', difficulty: 'Intermediate' },
      { q: 'Explain how EVPN MAC/IP duplicate detection behaves when the same server VM runs in both DC-ALPHA and DC-BETA during a DCI outage and the links heal.', a: 'B1-B2: Both sites advertise the same MAC/IP, triggering EVPN mobility throttling and freezing the MAC entry to protect the fabric. Senior Detail: Under RFC 7432, when a MAC moves across VTEPs/sites, the new BGW increments the MAC Mobility extended community sequence number. If both `DC-ALPHA` and `DC-BETA` actively send traffic from the same MAC after DCI heals, the sequence bounces rapidly—exceeding NX-OS duplicate-detection threshold (e.g., 5 moves in 180s) and locking the MAC permanently until admin intervention. Follow-up: Should you clear the lock immediately? No—first fence/power off the rogue VM.', difficulty: 'Senior' },
      { q: 'During a partial failure, BGP EVPN to ISN-RS-1 stays up, yet VXLAN UDP 4789 data plane between DC-ALPHA and DC-BETA drops 100% of packets. How could naive DR automation cause split-brain here?', a: 'B1-B2: If automation thinks the network is up because BGP is up, or fails over without fencing, both sites may stay active or fight over resources. Senior Detail: A gray failure (e.g., broken UDP 4789 firewall rule or MTU drop in ISN) decouples BGP TCP/179 control-plane health from VXLAN data-plane health. Storage witness heartbeat over WAN might also diverge from data-plane replication state. True fencing requires verifying actual storage/data-plane lease state and issuing explicit LUN/VIP isolation before promoting `DC-BETA`. Follow-up: How does BFD over VXLAN or underlay + data-plane synthetic probes detect gray failures? By testing the exact UDP encapsulation path rather than BGP TCP alone.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS VXLAN EVPN Multi-Site Configuration Guide 10.4(x)', url: REFS.nxMultiSite104 },
      { label: 'RFC 7432: BGP MPLS-Based Ethernet VPN (MAC Mobility & Duplicate Detection)', url: REFS.rfc7432 },
      { label: 'Dell PowerMax SRDF/Metro Witness & Quorum Best Practices', url: REFS.dellSrdfMetro }
    ]
  });

  // =========================================================================
  // 5. ms5d2c-dr-recovery-failback
  // =========================================================================
  addTopic(cisco, CAT, SUB_DR, {
    id: 'ms5d2c-dr-recovery-failback',
    title: 'Disaster Detection, Cold/Warm/Hot Recovery Sequencing, Failback Traps & Cross-Team Acceptance Evidence',
    level: 'Principal',
    studyTime: '3.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Orchestrate end-to-end EuroForge disaster declaration, Cold/Warm/Hot recovery sequencing to DC-BETA or DR-GAMMA, safe controlled failback without data overwrite, and cross-team acceptance evidence sign-off.',
    tags: ['Recovery Sequencing', 'Failback', 'Cold/Warm/Hot DR', 'NDFC Sync', 'Acceptance Evidence', 'Runbook'],
    overview: 'Executing a Disaster Recovery failover—and especially a **controlled failback** back to `DC-ALPHA`—is a tightly ordered multi-team choreography across Networking, Storage, Compute, Security, and Application/DBA owners. Moving steps out of sequence (for example, restoring `ALPHA-BGW-1/2` BGP routes before `ARRAY-ALPHA-01` reverse-resynchronizes, or letting `ND-CLUSTER-01` push stale templates over emergency DR overrides) causes secondary outages worse than the initial incident. Equally critical is avoiding hair-trigger failover on transient flaps: disaster declaration requires corroborated multi-layer telemetry, followed by strict Cold, Warm, or Hot recovery sequencing and verifiable **cross-team acceptance evidence** before declaring recovery complete.',
    keyConcepts: [
      { term: 'Disaster Detection & Anti-Flap Declaration Gate', detail: 'A 15-second DCI flap or single BGW reboot must NEVER trigger a full site DR failover. EuroForge requires a **corroborated declaration gate** (e.g., 3+ minutes of unreachable power/BMS + failed `ISN`/`DCI` BFD + unreachable `TENANT-ERP` health checks + storage witness confirmation) before executing irreversible async snapshot breaks.' },
      { term: 'Cold vs Warm (Pilot-Light) vs Hot Recovery Sequencing', detail: 'In **Hot** (`DC-ALPHA -> DC-BETA`), storage and VMs/containers are pre-running; recovery focuses on fencing, DB promotion, RHI/GSLB, and FW validation (minutes). In **Warm / Pilot-Light**, core `TENANT-SHARED` AD/DNS/KMS and DB standbys are running while app nodes scale up. In **Cold** (`DR-GAMMA`), operators must power on/provision compute, break async snapshots, inject Type-5 VIPs via NDFC/NX-OS, and verify every service sequentially (30–120+ minutes).' },
      { term: 'Controlled Failback Traps (Reverse Sync & Stale Route Attraction)', detail: 'The most dangerous moment in DR is **failback** when `DC-ALPHA` power returns. If `ALPHA-BGW-1/2` boot and immediately advertise `10.100.50.0/24` and `10.254.50.50/32` before `ARRAY-BETA-01` replicates new DR-period transactions back to `ARRAY-ALPHA-01`, clients hit stale data! Failback MUST keep `DC-ALPHA` in BGP `graceful-shutdown` / isolated maintenance mode until reverse storage sync finishes and an intentional maintenance cutover occurs.' },
      { term: 'Cross-Team Acceptance Evidence Matrix', detail: 'Recovery is NEVER signed off on `show bgp l2vpn evpn summary` alone. Sign-off requires five artifacts: (1) Network: BGW/Type-5/BFD clean + zero MTU drops; (2) Security: `FW-BETA-HA` / `FW-GAMMA-HA` zero asymmetric drops; (3) Storage: target array Read-Write & protection active; (4) App/DB: synthetic `TENANT-ERP` transaction & `TENANT-OT-WMS` scan committed; (5) GSLB/DNS: external probes returning target site VIP.' }
    ],
    architectureDetails: [
      {
        term: 'Six-Stage Disaster Recovery & Controlled Failback Pipeline',
        title: 'Six-Stage Disaster Recovery & Controlled Failback Pipeline',
        detail: 'Ordered Execution Flow:\n```\n[Stage 1: Detect & Declare] -> Corroborate facility + network + storage telemetry\n[Stage 2: Fence Primary]    -> Confirm DC-ALPHA LUNs/VIPs isolated (no split-brain)\n[Stage 3: Storage & DB]     -> Break/promote ARRAY-BETA/GAMMA + DB Read-Write OK\n[Stage 4: Network & FW]     -> Verify TENANT-SHARED, FW policy/SNAT, enable RHI/Type-5\n[Stage 5: GSLB & App Test]  -> Switch GSLB, run synthetic ERP & OT-WMS acceptance tests\n[Stage 6: Controlled Failback] -> Boot DC-ALPHA isolated -> Reverse Storage Resync ->\n                               Scheduled Maintenance Cutover -> Re-verify Acceptance!\n```'
      },
      {
        term: 'NDFC Config-Drift Trap During Failback',
        title: 'NDFC Config-Drift Trap During Failback',
        detail: 'During a chaotic DR event, operators often apply emergency CLI route-maps or static routes on `BETA-BGW-1/2` or `GAMMA-BGW-1/2`. When `ND-CLUSTER-01` reconnects or before failback, running an unreviewed NDFC **Recalculate & Deploy** can silently erase emergency DR route-maps and drop live production traffic. Always run NDFC **Preview / Diff** (`Out-of-Sync` audit) and reconcile intents before any automated push.'
      },
      {
        term: 'Precondition & Risk Warning',
        title: 'Precondition & Risk Warning',
        detail: 'Never power up `DC-ALPHA` Border Gateways or application servers onto live production VLANs/VRFs after an outage without first confirming BGP `graceful-shutdown` / interface isolation and verifying storage replication direction (`DC-BETA -> DC-ALPHA` reverse resync). Uncontrolled auto-booting re-introduces stale VIPs and causes split-brain.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Stage failback inside a scheduled maintenance window using NX-OS `checkpoint pre-alpha-failback` on all BGWs and `bgp graceful-shutdown` / `route-map RM-MAINT-ISOLATE` on `ALPHA-BGW-1/2`. If synthetic `TENANT-ERP` or `FW-ALPHA-HA` acceptance checks fail during cutover, immediately re-assert `route-map RM-MAINT-ISOLATE` (or `shutdown` external DCI/RHI interfaces) and revert GSLB to `DC-BETA` while DB transactions are still fenced.'
      }
    ],
    cliConfigs: [
      {
        title: 'Stage DC-ALPHA BGW in Maintenance Isolation Before Storage Reverse-Resync (Simulated evidence)',
        label: 'Stage DC-ALPHA BGW in Maintenance Isolation Before Storage Reverse-Resync (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (ALPHA-BGW-1) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Prevent DC-ALPHA from attracting production traffic while powered on for storage resync
checkpoint pre-alpha-failback
configure terminal
  route-map RM-EVPN-FAILBACK-HOLD deny 10
    description Block-Type5-VIP-Export-Until-Reverse-Sync-Complete
  router bgp 65100
    neighbor 10.250.0.11
      graceful-shutdown 600
    vrf TENANT-ERP
      address-family ipv4 unicast
        export map RM-EVPN-FAILBACK-HOLD
  ! Keep TENANT-ERP/OT-WMS workload SVIs or RHI peers isolated until cutover gate`
      },
      {
        title: 'Verify Post-Failover Multi-Site & VRF Convergence Evidence in DC-BETA / DR-GAMMA (Simulated evidence)',
        label: 'Verify Post-Failover Multi-Site & VRF Convergence Evidence in DC-BETA / DR-GAMMA (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (BETA-BGW-1 / GAMMA-BGW-1) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Capture network evidence package for Cross-Team Acceptance Sign-Off
show bgp l2vpn evpn summary
show nve multisite dci-links
show bgp l2vpn evpn route-type 5 vrf TENANT-ERP
show ip route vrf TENANT-ERP
show ip route vrf TENANT-OT-WMS
show ip route vrf TENANT-SHARED`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): During pre-failback staging, `ALPHA-BGW-1` advertises BGP `graceful-shutdown` (`GSHUT` community) and blocks `TENANT-ERP` VIP export via `RM-EVPN-FAILBACK-HOLD`, keeping 100% of production flows on `DC-BETA` until reverse storage replication completes and the maintenance cutover removes the hold.',
    comparisonTable: {
      title: 'Cold, Warm (Pilot-Light) & Hot DR Sequencing Comparison at EuroForge',
      headers: ['Recovery Tier', 'EuroForge Site', 'Pre-Staged State', 'Typical RTO Window', 'Primary Sequencing Bottleneck'],
      rows: [
        ['Hot Active/Active', 'DC-BETA (Site 200)', 'Compute live, Sync storage (`SRDF/S`), `FW-BETA-HA` up', '2 - 15 minutes', 'Quorum fencing, DB lock promotion & DNS TTL tail'],
        ['Warm / Pilot-Light', 'DC-BETA / DR-GAMMA', 'Core `TENANT-SHARED` & DB standby up; app scaled down', '15 - 45 minutes', 'App VM/pod scale-out, ADC pool warm-up & L7 RHI'],
        ['Cold Recovery', 'DR-GAMMA (Site 300)', 'Async snapshots (`SRDF/A`), cold hosts, Type-5 gated', '45 - 180+ minutes', 'Array snapshot clone/mount, OS boot, NDFC deploy & QA']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Power returns to DC-ALPHA after a 3-hour outage and TENANT-ERP users suddenly see missing invoices from the last 3 hours',
        causes: [
          '`ALPHA-BGW-1/2` booted with saved startup-config and immediately re-advertised `TENANT-ERP` Type-5/WAN VIPs and GSLB answered health probes.',
          'Users routed back to the stale un-resynced database in `DC-ALPHA` instead of the authoritative `DC-BETA` instance.'
        ],
        resolution: [
          'Immediately isolate `DC-ALPHA` external VIPs (`graceful-shutdown` / shut RHI / disable GSLB `DC-ALPHA` pool).',
          'Reconcile any stray transactions written during the brief accidental cutover, execute full reverse replication `DC-BETA -> DC-ALPHA`, and schedule a clean failback window.'
        ]
      },
      {
        symptom: 'NDFC Config Compliance shows Out-of-Sync on GAMMA-BGW-1 right after emergency DR activation',
        causes: [
          'Network engineers applied manual CLI route-maps on `GAMMA-BGW-1` to inject `TENANT-OT-WMS` DR prefixes during the outage.',
          'Running `ND-CLUSTER-01` deploy without importing/updating the NDFC intent will revert the emergency DR routes.'
        ],
        resolution: [
          'Do NOT click Deploy in NDFC blindly; run **Preview Config** first to inspect exact diff lines.',
          'Update the NDFC policy/freeform intent to reflect the active DR topology before executing any automated sync.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Building a Zero-Data-Loss Failback & Cross-Team Acceptance Runbook',
      objectives: [
        'Sequence a safe failback from `DC-BETA` back to `DC-ALPHA` without stale data exposure',
        'Assemble a 5-team acceptance evidence checklist covering Network, Security, Storage, DB, and App'
      ],
      steps: [
        'Write the exact step order to bring `DC-ALPHA` back online after a 4-hour outage while `DC-BETA` holds the live primary `TENANT-ERP` database.',
        'Insert `checkpoint pre-alpha-failback` and `graceful-shutdown 600` in the network pre-staging step and explain why `RM-EVPN-FAILBACK-HOLD` protects the cutover.',
        'Define the minimum verifiable evidence each of the 5 engineering teams must attach to the incident ticket before closing DR or failback.'
      ]
    },
    interviewQA: [
      { q: 'Why is an uncontrolled failback to DC-ALPHA after power restoration often more dangerous than the original outage?', a: 'B1-B2: `DC-ALPHA` still holds old data until storage resynchronizes, so routing users back there causes data loss or split-brain. Senior Detail: When `DC-ALPHA` boots automatically, its saved startup-config can re-enable Border Leaf BGP advertisements and local app servers, attracting GSLB probes and plant traffic before `ARRAY-BETA-01` has replicated DR-period writes back to `ARRAY-ALPHA-01`. Follow-up: How do you prevent automatic traffic attraction on boot? Isolate workload VIPs/SVIs and stage BGP `graceful-shutdown` until reverse sync completes.', difficulty: 'Foundation' },
      { q: 'What criteria separate a transient DCI/BGW fault from a formal Disaster Recovery declaration?', a: 'B1-B2: DR declaration requires multi-layer confirmation over a defined hold window so brief flaps do not trigger destructive failovers. Senior Detail: Breaking async snapshots or failing over databases introduces operational cost and potential RPO loss. EuroForge requires corroborated evidence—facility/BMS outage or total site reachability loss, failed `DCI`/`ISN` BFD beyond the hold timer, failed L7 app probes, and storage witness consensus—before declaring DR. Follow-up: Why avoid fully automatic Cold DR failover? A false-positive trigger creates unnecessary downtime and snapshot resync delays.', difficulty: 'Intermediate' },
      { q: 'What happens if an engineer runs NDFC "Recalculate & Deploy" on GAMMA-BGW-1 immediately after an emergency CLI DR cutover?', a: 'B1-B2: NDFC will overwrite the manual emergency DR routes with the old pre-disaster config, causing an outage. Senior Detail: `ND-CLUSTER-01` treats its intent database as authoritative. Unless emergency CLI route-maps, VRFs, or Type-5 advertisements applied during the incident are modeled into NDFC policies/freeform configs, a blind Deploy pushes `no ...` commands to remove them. Follow-up: What is the mandatory pre-step before any NDFC deploy post-incident? Inspect the full **Config Preview / Diff** and reconcile intent first.', difficulty: 'Senior' },
      { q: 'As Principal Network Architect, what cross-team acceptance evidence do you require before signing off a DR failover to DR-GAMMA?', a: 'B1-B2: Require verified proof from network, firewall, storage, database, and business application teams—not just BGP up. Senior Detail: Sign-off requires five artifacts: (1) EVPN/DCI proof (`show bgp l2vpn evpn`, Type-5 VIPs, 9216B MTU check, zero BFD flaps), (2) Security proof (`FW-GAMMA-HA` active policy & zero asymmetric TCP drops), (3) Storage proof (`ARRAY-GAMMA-01` Read-Write LUNs & new snapshot protection), (4) DB/Shared proof (`TENANT-ERP` R/W + `TENANT-SHARED` AD/KMS auth), and (5) Business synthetic ERP + OT-WMS transaction receipts. Follow-up: What if BGP is green and ERP still fails? The failover stays marked FAILED until Layer 4-5 evidence passes.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus Dashboard Fabric Controller (NDFC) Configuration Guide 12.x', url: REFS.ndfcGuide12 },
      { label: 'RFC 4724: Graceful Restart Mechanism for BGP', url: REFS.rfc4724 },
      { label: 'NIST SP 800-34 Rev. 1: Contingency Planning & Recovery/Reconstitution Phases', url: REFS.nist80034 }
    ]
  });

  // =========================================================================
  // 6. ms5d2c-dr-non-network-failure-cases
  // =========================================================================
  addTopic(cisco, CAT, SUB_DR, {
    id: 'ms5d2c-dr-non-network-failure-cases',
    title: 'Cases Where Networking Is Healthy Yet Recovery Fails (DNS TTL, Replication Lag, FW State, Auth/PKI)',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Diagnose real-world EuroForge post-failover failures where BGP EVPN, NVE VXLAN, and ICMP/TCP probes pass 100%, yet TENANT-ERP and TENANT-OT-WMS fail due to DNS TTL pinning, async replication lag, firewall session state, or Auth/PKI/KMS faults.',
    tags: ['Non-Network Failures', 'DNS TTL', 'Replication Lag', 'FW State', 'PKI', 'KMS', 'Forensics'],
    overview: 'One of the most contentious escalation patterns during a DR incident is the **"Network is Green, App is Red"** standoff. `BETA-BGW-1/2` report clean EVPN Type-2/Type-5 tables, `ping vrf TENANT-ERP` returns 0% loss, and `DCI-CARRIER-A/B` show zero drops—yet warehouse scanners in `TENANT-OT-WMS` hang and `TENANT-ERP` returns HTTP 500 or authentication timeouts. Without cross-layer forensic fluency, network teams waste hours hunting phantom VXLAN bugs while the true culprit sits in **JVM/resolver DNS TTL caching**, **stalled async storage journals**, **non-synced stateful NGFW resets**, or **unreachable/expired AD/PKI/KMS services in `TENANT-SHARED`**. Network reachability is a necessary prerequisite, never sufficient proof of service recovery.',
    keyConcepts: [
      { term: 'Forensic Case A: Stale DNS/GSLB TTL & JVM Connection Pinning', detail: 'Even when GSLB updates `erp.euroforge.internal` from `10.100.50.10` to `10.200.50.10` with a 15s TTL, legacy middleware pools and branch DNS forwarders ignore short TTLs or retain pooled sockets against half-open/blackholed endpoints. Ping to `10.200.50.10` passes 100%, while production clients silently retry `10.100.50.10`.' },
      { term: 'Forensic Case B: Async Replication Lag & Uncommitted DB Journals', detail: 'When `DC-ALPHA` fails abruptly, `DR-GAMMA` storage (`ARRAY-GAMMA-01`) may lag by 45 minutes if async catch-up stalled earlier. The EVPN fabric in Site 300 boots cleanly, yet PostgreSQL/ERP fails crash-recovery or rejects application schemas due to missing cross-table dependency commits.' },
      { term: 'Forensic Case C: NGFW Stateful Drop & NAT Pool Collision', detail: 'After partial failover, long-lived TCP sockets (`TENANT-OT-WMS` scanner sessions) bypass the new `SYN` handshake and hit `FW-BETA-HA` mid-stream with `PSH/ACK`. Because `FW-BETA-HA` lacks session state from `FW-ALPHA-HA`, stateful inspection silently drops or TCP-RSTs packets despite 100% L3 routing health.' },
      { term: 'Forensic Case D: TENANT-SHARED Auth, PKI/OCSP & KMS Failure', detail: 'If `DC-BETA` or `DR-GAMMA` lacks a writable/healthy AD Domain Controller, LDAPS certificate chain, OCSP CRL responder, or HSM/KMS encryption key replica inside `TENANT-SHARED` (`L3VNI 50300`), TLS handshakes fail and encrypted storage volumes refuse to mount—even when underlay and overlay forwarding show no drops across the fabric.' }
    ],
    architectureDetails: [
      {
        term: 'Four-Layer "Network Green / App Red" Triage Matrix',
        title: 'Four-Layer "Network Green / App Red" Triage Matrix',
        detail: 'Cross-Layer Forensic Flow:\n```\n [Symptom: EVPN & Ping OK, Business App Down]\n   |\n   +--> Check 1 (DNS/Client): dig/nslookup from client -> Still 10.100.50.10? (TTL/JVM pin)\n   +--> Check 2 (FW/Security): FW-BETA-HA session table -> tcp-non-syn drop / NAT overlap?\n   +--> Check 3 (Auth/PKI/KMS): curl OCSP / ldapsearch / KMS port 5696 -> Timeout or cert fail?\n   +--> Check 4 (Storage/DB):   Replication lag / DB status = Standby Read-Only?\n```'
      },
      {
        term: 'Why Route-Leaking in TENANT-SHARED Masks Partial Failures',
        title: 'Why Route-Leaking in TENANT-SHARED Masks Partial Failures',
        detail: '`TENANT-ERP` and `TENANT-OT-WMS` import shared-service Type-5 routes (`10.100.30.0/24` and `10.200.30.0/24`) from `TENANT-SHARED` (`L3VNI 50300`). If `DC-ALPHA` is down yet `10.100.30.0/24` remains statically advertised or stale in an external router, ERP nodes in `DC-BETA` keep sending Kerberos/KMS requests toward dead `DC-ALPHA` replicas instead of local `10.200.30.0/24` replicas.'
      },
      {
        term: 'Precondition & Risk Warning',
        title: 'Precondition & Risk Warning',
        detail: 'Never force-enable firewall `tcp-state-bypass` globally on `FW-BETA-HA` as a permanent workaround for mid-stream failover drops, and never declare DR readiness in `DR-GAMMA` without testing end-to-end Kerberos, OCSP/CRL, and KMS decryption with `DC-ALPHA` and `DC-BETA` completely isolated.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Before adjusting `TENANT-SHARED` route-leak preferences (`route-map RM-SHARED-IMPORT`), DNS/GSLB overrides, or temporary `FW-BETA-HA` session-recovery policies, capture `checkpoint pre-shared-dr-fix` on Border Leaves and export `FW-BETA-HA` XML/config backup. Any unexpected authentication or firewall regression rolls back atomically via `rollback running-config checkpoint pre-shared-dr-fix`.'
      }
    ],
    cliConfigs: [
      {
        title: 'Prove EVPN Fabric & VRF TENANT-SHARED Route-Leaking Health During App Escalation (Simulated evidence)',
        label: 'Prove EVPN Fabric & VRF TENANT-SHARED Route-Leaking Health During App Escalation (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (BETA-BGW-1 / Border Leaf) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Verify VRF TENANT-ERP and TENANT-SHARED Type-5 reachability & VNI health
show nve vni
show bgp l2vpn evpn route-type 5 vrf TENANT-SHARED
show ip route vrf TENANT-ERP 10.200.30.0/24
ping vrf TENANT-ERP 10.200.30.15 source 10.200.50.1 count 10
traceroute vrf TENANT-ERP 10.200.30.15 source 10.200.50.1`
      },
      {
        title: 'Verify Prefer-Local TENANT-SHARED Route-Leak Policy & Remove Stale Dead-Site Leak (Simulated evidence)',
        label: 'Verify Prefer-Local TENANT-SHARED Route-Leak Policy & Remove Stale Dead-Site Leak (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (BETA-LEAF-BL-1) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
configure terminal
  ip prefix-list PL-SHARED-LOCAL-BETA seq 10 permit 10.200.30.0/24
  route-map RM-ERP-IMPORT-SHARED permit 10
    match ip address prefix-list PL-SHARED-LOCAL-BETA
    set local-preference 250
  vrf context TENANT-ERP
    address-family ipv4 unicast
      import map RM-ERP-IMPORT-SHARED`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `ping vrf TENANT-ERP 10.200.30.15` succeeds 10/10 and `show ip route vrf TENANT-ERP 10.200.30.0/24` confirms local `DC-BETA` `TENANT-SHARED` services are preferred (`local-preference 250`), isolating the remaining outage cleanly to non-network DNS TTL, FW session state, DB journal replay, or PKI/KMS dependencies.',
    comparisonTable: {
      title: 'Non-Network DR Failures Where EVPN Network Telemetry Appears 100% Healthy',
      headers: ['Failure Domain', 'Why Network Looks Green', 'Observed Application Symptom', 'Authoritative Diagnostic Proof'],
      rows: [
        ['Stale DNS / JVM TTL', 'EVPN routes & DC-BETA VIPs respond to ping', 'Clients still time out hitting dead DC-ALPHA IP', 'Client `nslookup`/pcap shows queries/SYNs to `10.100.50.10`'],
        ['Async Replication Lag', 'DR-GAMMA fabric & LUN mount succeed', 'ERP crashes on startup or misses recent orders', 'Storage `SRDF/A` lag log + DB redo/commit timestamp audit'],
        ['NGFW Non-Synced State', 'L3 path up; new SYNs succeed', 'Existing OT-WMS TCP sockets drop/reset silently', '`FW-BETA-HA` traffic log shows `tcp-non-syn` / `session-not-found`'],
        ['Auth / PKI / KMS Fault', 'TENANT-SHARED L3VNI & TCP 443/636/5696 open', 'TLS cert untrusted, login fails, DB volume locked', 'CRL/OCSP expiry check + KMS key-unwrap audit log']
      ]
    },
    troubleshooting: [
      {
        symptom: 'ERP app tier in DC-BETA pings AD/KMS in TENANT-SHARED with 0.3 ms RTT, yet fails TLS/Kerberos startup after DC-ALPHA loss',
        causes: [
          'The local PKI OCSP responder or Root CA CRL Distribution Point (CDP) URL hardcoded inside server certificates points only to an unreachable `DC-ALPHA` FQDN/IP.',
          'Strict CRL checking blocks TLS and Kerberos PKINIT even though `DC-BETA` Domain Controllers are online.'
        ],
        resolution: [
          'Verify CDP/OCSP DNS resolution (`ocsp.euroforge.internal`) points to GSLB/Anycast VIP active in `DC-BETA`.',
          'Ensure `DC-BETA` hosts an active OCSP/CRL mirror inside `TENANT-SHARED` (`10.200.30.0/24`) and validate via `openssl s_client` / `certutil`.'
        ]
      },
      {
        symptom: 'New browser sessions to TENANT-ERP succeed in DC-BETA, but persistent warehouse scanner sessions in TENANT-OT-WMS freeze until manually rebooted',
        causes: [
          'Long-lived TCP connections established through `FW-ALPHA-HA` now route to `FW-BETA-HA`, which drops packets lacking an initial `SYN` handshake.',
          'Scanners use very long TCP keepalive timers (2 hours) and do not auto-reconnect promptly.'
        ],
        resolution: [
          'Issue an active TCP RST or application-level reconnect signal to scanner gateways, or tune `OT-WMS` client keepalive (`15s`) and retry logic.',
          'Validate `FW-BETA-HA` session table populates cleanly once scanners initiate fresh `SYN` handshakes.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Forensics of a "Network Green, Application Red" Incident',
      objectives: [
        'Eliminate false VXLAN/EVPN blame using deterministic NX-OS verification commands',
        'Pinpoint DNS TTL, NGFW non-SYN drops, and OCSP/KMS dependencies in `TENANT-SHARED`'
      ],
      steps: [
        'Run the simulated `show nve vni`, `show bgp l2vpn evpn route-type 5`, and `ping vrf TENANT-ERP` checks to establish baseline network proof.',
        'Trace what happens when a scanner TCP socket attempts `PSH/ACK` through `FW-BETA-HA` without a prior `SYN` in its state table.',
        'Design an automated synthetic DR smoke probe that tests DNS resolution, TLS/OCSP, KMS key access, and a read-write DB heartbeat in one run.'
      ]
    },
    interviewQA: [
      { q: 'During a DR test in DC-BETA, ping and traceroute across VRF TENANT-ERP pass 100%, yet the ERP web UI fails login. Where do you look first?', a: 'B1-B2: Check DNS resolution, firewall session/policy logs, and authentication/PKI/database readiness in `TENANT-SHARED`. Senior Detail: Once `show ip route vrf TENANT-ERP`, Type-5 BGP, and `ping`/`traceroute` prove clean packet delivery, stop debugging the Nexus fabric. Verify: (1) client DNS resolves `DC-BETA` VIPs rather than cached `DC-ALPHA`, (2) `FW-BETA-HA` permits LDAPS/Kerberos/OCSP to `10.200.30.x` without non-SYN drops, and (3) `TENANT-ERP` DB is promoted Read-Write. Follow-up: Why can a valid ICMP ping mislead engineers? ICMP proves L3 reachability, not L7 TLS/auth/DB lock status.', difficulty: 'Foundation' },
      { q: 'Why do OCSP/CRL checks frequently break encrypted DR failovers even when local Domain Controllers exist in DC-BETA?', a: 'B1-B2: Certificate revocation URLs often point to a single site, so when DC-ALPHA goes dark, TLS/Kerberos verification fails. Senior Detail: X.509 certificates embed Authority Information Access (AIA/OCSP) and CRL Distribution Point (CDP) URLs. If those URLs resolve to an un-replicated `DC-ALPHA` responder (`10.100.30.x`) or if `DC-BETA` lacks cached CRLs, strict TLS clients and LDAPS fail closed. Follow-up: How do you fix this architecturally? Serve OCSP/CRL behind redundant per-site responders in `TENANT-SHARED` steered by GSLB/Anycast VIP.', difficulty: 'Intermediate' },
      { q: 'How does firewall state asymmetry differ between new connections and long-lived industrial TCP connections during a failover?', a: 'B1-B2: New connections create fresh SYN sessions on FW-BETA-HA and work, while existing mid-stream connections get dropped because FW-BETA-HA never saw their SYN. Senior Detail: Standard stateful NGFWs require seeing the TCP 3-way handshake (`SYN -> SYN-ACK -> ACK`) to allocate a session and apply App-ID/IPS. Long-lived `TENANT-OT-WMS` PLC/scanner sockets routed onto `FW-BETA-HA` send bare `PSH/ACK` packets, which are dropped silently (`tcp-non-syn`), leaving scanners hung until TCP retransmission timeout or manual reset. Follow-up: What fixes this cleanly? Sending an explicit reset or short keepalive reconnect from scanners, never disabling stateful firewalling.', difficulty: 'Senior' },
      { q: 'How would you structure a joint network-plus-application DR smoke test so EuroForge never declares a false-positive DR pass again?', a: 'B1-B2: Combine fabric EVPN checks with automated synthetic user login, DB write, and external DNS/FW validation from real client locations. Senior Detail: Build a tiered acceptance gate: (1) Fabric & DCI: BGW state, zero CRC/MTU drops, `TENANT-SHARED` local-pref; (2) Security: `FW-BETA-HA` clean session creation and zero `non-syn` drops; (3) Shared Services: `dig` TTL expiry check + LDAPS/OCSP + KMS decrypt test; (4) Data & Business: `TENANT-ERP` write commit + `TENANT-OT-WMS` scanner transaction from a remote plant VLAN with `DC-ALPHA` fenced. Follow-up: Why test from a remote plant VLAN rather than locally inside DC-BETA? Local tests bypass GSLB, WAN routing, and `FW-BETA-HA` perimeter NAT.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS VXLAN EVPN Configuration Guide (Route Leaking & VRF) 10.4(x)', url: REFS.nxVxlanEvpn104 },
      { label: 'Cisco VXLAN EVPN Multi-Site Design & Deployment White Paper', url: REFS.ciscoMultiSiteWP },
      { label: 'NIST SP 800-34 Rev. 1: System Testing & Validation Controls', url: REFS.nist80034 }
    ]
  });

  // =========================================================================
  // 7. ms5d2c-dr-matrix-01-to-08
  // =========================================================================
  addTopic(cisco, CAT, SUB_DR, {
    id: 'ms5d2c-dr-matrix-01-to-08',
    title: 'Multi-Site Failure Cases #01–#08 (DCI Carrier Cuts, SRLG Fiber Cut, BGW Failures & Spine-BGW Isolation)',
    level: 'Principal',
    studyTime: '3.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Analyze Multi-Site Failure Cases #01 through #08 across EuroForge DCI-CARRIER-A/B, SRLG conduit faults, single/dual BGW outages, Spine-BGW isolation, brownout CRC flaps, and Anycast VIP delay-restore traps.',
    tags: ['Failure Matrix', 'DCI Cut', 'SRLG', 'BGW Failure', 'Fabric-Tracking', 'Delay-Restore', 'Cases 01-08'],
    overview: 'Physical transport and Border Gateway (**BGW**) faults represent the first line of multi-site resilience testing. In EuroForge, `ALPHA-BGW-1/2` (`Site 100`) and `BETA-BGW-1/2` (`Site 200`) interconnect across `DCI-CARRIER-A` (`SRLG-A`) and `DCI-CARRIER-B` (`SRLG-B`) to `ISN-RS-1/2` (`AS 65000`). While single-link or single-BGW faults should converge within sub-second BFD/ECMP bounds, hidden **Shared Risk Link Groups (SRLGs)**, dual-BGW power failures, Spine-to-BGW fabric isolation, silent optical CRC brownouts, and mistuned `delay-restore` timers produce dramatically different control-plane and application outcomes. Cases `#01` through `#08` provide complete engineering runbooks—remembering that even when EVPN reroutes cleanly, storage RTT budgets and stateful upper-layer dependencies determine ultimate application health.',
    keyConcepts: [
      { term: 'SRLG Diversity vs Logical Carrier Diversity', detail: 'Buying circuits from two telecom carriers (`DCI-CARRIER-A` and `DCI-CARRIER-B`) provides zero physical resilience if both carriers lease dark fiber through the same river bridge or metro manhole (**hidden SRLG**).' },
      { term: 'BGW Asymmetric Failure: DCI Up / Fabric Down', detail: 'An isolated BGW that loses all Spine uplinks (`fabric-tracking`) must immediately revoke its DCI Anycast VIP (`10.100.255.100`) so remote sites steer 100% of VXLAN flows to the surviving peer BGW.' },
      { term: 'Hard Down vs CRC/FCS Brownout Flap', detail: 'A clean fiber cut triggers immediate LOS + BFD timeout (< 1s). A dirty optic or failing transponder causing 2% CRC errors keeps physical `Eth1/1` Up while dropping VXLAN jumbo packets and oscillating BGP Keepalives—often worse than a hard cut.' },
      { term: 'Delay-Restore Window Safety Margin', detail: 'On BGW recovery, `delay-restore time` holds Anycast VIP (`10.100.255.100`) advertisement down until OSPF/IS-IS underlay and intra-site EVPN Type-2/Type-5 routes fully converge, preventing transient blackholing.' }
    ],
    architectureDetails: [
      {
        term: 'Multi-Site Failure Case #01: Single DCI Carrier Cut (DCI-CARRIER-A Down)',
        title: 'Multi-Site Failure Case #01: Single DCI Carrier Cut (DCI-CARRIER-A Down)',
        detail: `**Starting conditions:** \`DC-ALPHA\` (Site 100) and \`DC-BETA\` (Site 200) running Active/Active EVPN Multi-Site; \`DCI-CARRIER-A\` (2.8 ms RTT) and \`DCI-CARRIER-B\` (3.4 ms RTT) both Up; \`SRDF/S\` sync replication active.
**Failed component:** \`DCI-CARRIER-A\` physical DWDM circuit between \`DC-ALPHA\` BGWs and \`ISN-RS-1\`.
**Failure sequence:** Fiber splice break -> Optical LOS on \`ALPHA-BGW-1 Eth1/1\` -> BFD down in ~150 ms -> eBGP session to \`ISN-RS-1\` drops -> ECMP removes \`DCI-CARRIER-A\` next-hops, shifting 100% of traffic onto \`DCI-CARRIER-B\`.
**Scope:** Transport slice (\`SRLG-A\`); both sites and all BGWs remain operational.
**Expected control-plane behavior:** BGWs retain \`evpn multisite dci-tracking\` Up because \`DCI-CARRIER-B\` interfaces remain Up; BGP EVPN converges via \`ISN-RS-2\` within < 1 second.
**Expected forwarding impact:** Minimal sub-200 ms transient drop during BFD/ECMP convergence (not guaranteed hitless); latency between \`DC-ALPHA\` and \`DC-BETA\` rises slightly from 2.8 ms to 3.4 ms RTT; bandwidth drops by 50%.
**Business impact:** Transparent to \`TENANT-ERP\` and \`TENANT-OT-WMS\` unless \`DCI-CARRIER-B\` is oversubscribed by async/backup bursts causing tail latency > 5 ms on \`SRDF/S\`.
**Diagnostic evidence:** \`show nve multisite dci-links\` shows \`DCI-CARRIER-A\` Down / \`DCI-CARRIER-B\` Up; \`show bfd neighbors\` shows \`ISN-RS-1\` down; \`show policy-map interface\` confirms zero priority queue drops on \`Eth1/2\`.
**Recovery procedure:** Engage Carrier A for optical repair; verify clean DOM Rx/Tx power and 24-hour zero-CRC soak before un-shutting \`Eth1/1\`; verify ECMP rebalancing.
**Remaining uncertainty:** If \`DCI-CARRIER-B\` runs near saturation during peak shift, \`SRDF/S\` write latency could rise; verify storage array RTT telemetry directly.
**Acceptance tests:** (1) \`ping 10.200.255.200 df-bit packet-size 9188\` passes 100%; (2) \`show queuing interface\` zero sync-queue drops; (3) Storage array confirms \`SRDF/S\` \`Synchronized\` (< 4 ms RTT); (4) ERP transaction latency nominal.`
      },
      {
        term: 'Multi-Site Failure Case #02: Dual DCI Carrier Cut (DCI-CARRIER-A + DCI-CARRIER-B Down)',
        title: 'Multi-Site Failure Case #02: Dual DCI Carrier Cut (DCI-CARRIER-A + DCI-CARRIER-B Down)',
        detail: `**Starting conditions:** Both sites healthy; \`TENANT-ERP\` stretched on \`L2VNI 30110\`; \`SRDF/S\` active; \`DR-GAMMA\` reachable via independent WAN OOB/witness path.
**Failed component:** Simultaneous loss of \`DCI-CARRIER-A\` and \`DCI-CARRIER-B\` (complete metro DCI partition).
**Failure sequence:** Both \`ALPHA-BGW-1/2\` and \`BETA-BGW-1/2\` lose all \`dci-tracking\` links -> BFD expires -> BGWs tear down \`nve1\` multisite tunnels -> \`track 100\` drops -> Storage witness at \`DR-GAMMA\` arbitrates quorum.
**Scope:** Total \`DC-ALPHA <-> DC-BETA\` DCI plane; intra-site fabrics remain internally operational.
**Expected control-plane behavior:** Both site BGW pairs withdraw remote EVPN routes and disable multisite Anycast VIP DCI encapsulation; conditional WAN route tracking withdraws VIP from losing site (\`DC-ALPHA\` if \`DC-BETA\` wins witness).
**Expected forwarding impact:** 100% cross-site VXLAN forwarding halts; intra-site \`DC-ALPHA\` and \`DC-BETA\` local switching continues.
**Business impact:** High risk of \`TENANT-ERP\` split-brain if WAN clients reach both sites; \`SRDF/S\` suspends on losing array; \`TENANT-OT-WMS\` plants pinned to losing site lose ERP sync until WAN/GSLB reconverges.
**Diagnostic evidence:** \`show nve multisite dci-links\` all Down; \`show track 100\` Down; \`show bgp l2vpn evpn summary\` shows \`Idle/Active\` toward \`ISN-RS-1/2\`; storage logs show \`DR-GAMMA\` witness lease decision.
**Recovery procedure:** Confirm \`DC-BETA\` holds authoritative witness lease and \`DC-ALPHA\` LUNs/WAN VIPs are fenced; repair at least one DCI carrier; keep \`DC-ALPHA\` fenced until storage resynchronizes before restoring stretched L2VNI traffic.
**Remaining uncertainty:** Any transactions committed in \`DC-ALPHA\` milliseconds prior to fence completion require DBA reconciliation before merge.
**Acceptance tests:** (1) Confirm \`DC-ALPHA\` WAN VIPs absent from external WAN; (2) Confirm \`DC-BETA\` \`TENANT-ERP\` DB single-primary R/W; (3) \`FW-BETA-HA\` clean traffic; (4) Verify GSLB serves \`10.200.50.x\` exclusively.`
      },
      {
        term: 'Multi-Site Failure Case #03: Hidden SRLG Conduit Fiber Cut (Both Carriers Share Same Duct)',
        title: 'Multi-Site Failure Case #03: Hidden SRLG Conduit Fiber Cut (Both Carriers Share Same Duct)',
        detail: `**Starting conditions:** Management believes \`DCI-CARRIER-A\` and \`DCI-CARRIER-B\` are physically diverse; \`SRDF/S\` and \`TENANT-ERP\` stretched across Sites 100 and 200.
**Failed component:** Single municipal bridge fiber conduit carrying both Carrier A and Carrier B wavelengths simultaneously.
**Failure sequence:** Construction cut severs conduit -> Both \`DCI-CARRIER-A\` and \`DCI-CARRIER-B\` drop within < 5 ms of each other -> Identical behavior to total DCI partition despite dual-carrier contracts.
**Scope:** Both metro DCI carriers (\`SRLG-A\` + \`SRLG-B\` collapsed into single fault); \`DR-GAMMA\` WAN unaffected if routed via distinct geography.
**Expected control-plane behavior:** All BGW \`dci-tracking\` interfaces transition Down simultaneously; BGP EVPN sessions to \`ISN-RS-1/2\` drop; \`track 100\` triggers site fencing.
**Expected forwarding impact:** Immediate total loss of \`DC-ALPHA <-> DC-BETA\` overlay and \`SRDF/S\` replication path.
**Business impact:** Unexpected simultaneous metro outage defeats active/active assumptions; \`DR-GAMMA\` witness prevents split-brain, forcing failover to \`DC-BETA\` or \`DR-GAMMA\`.
**Diagnostic evidence:** Simultaneous optical LOS timestamps (\`< 10 ms\` delta) on \`Eth1/1\` and \`Eth1/2\` across all BGWs; OTDR distance-to-fault matches identically for both carriers.
**Recovery procedure:** Declare metro DCI partition; ensure \`DC-BETA\` operates as sole active site (or activate \`DR-GAMMA\` if \`DC-BETA\` also loses WAN); demand physical KMZ/OTDR route audit and true SRLG re-homing from carriers post-incident.
**Remaining uncertainty:** Carrier restoration ETA for civil conduit cuts often exceeds 8–24 hours; async RPO to \`DR-GAMMA\` becomes primary safety net.
**Acceptance tests:** (1) Verify sole active primary in \`DC-BETA\`; (2) Confirm async replication \`DC-BETA -> DR-GAMMA\` active; (3) Audit OTDR/KMZ proving zero future shared manhole/bridge.`
      },
      {
        term: 'Multi-Site Failure Case #04: Single BGW Failure (ALPHA-BGW-1 Chassis Loss)',
        title: 'Multi-Site Failure Case #04: Single BGW Failure (ALPHA-BGW-1 Chassis Loss)',
        detail: `**Starting conditions:** \`ALPHA-BGW-1\` and \`ALPHA-BGW-2\` both active with Anycast VIP \`10.100.255.100/32\` and equal OSPF/BGP metrics.
**Failed component:** \`ALPHA-BGW-1\` dual-PSU/supervisor hardware failure.
**Failure sequence:** \`ALPHA-BGW-1\` powers off -> Local Spine OSPF/BGP BFD timers expire (< 150 ms) -> Underlay removes \`ALPHA-BGW-1\` path to \`10.100.255.100/32\` -> \`ISN-RS-1/2\` withdraw \`ALPHA-BGW-1\` next-hops -> \`ALPHA-BGW-2\` absorbs 100% of Site 100 cross-site traffic.
**Scope:** Single BGW node (\`ALPHA-BGW-1\`); 50% Site 100 DCI egress capacity remains on \`ALPHA-BGW-2\`.
**Expected control-plane behavior:** \`ALPHA-BGW-2\` retains all intra-site and \`ISN-RS-1/2\` EVPN sessions; BUM Designated Forwarder (DF) election automatically shifts all stretched L2VNIs to \`ALPHA-BGW-2\`.
**Expected forwarding impact:** Brief sub-second micro-drop during BFD convergence; all flows continue via \`ALPHA-BGW-2\` if capacity <= 50% link headroom.
**Business impact:** None for \`TENANT-ERP\` or \`TENANT-OT-WMS\` unless peak bandwidth saturates \`ALPHA-BGW-2\` DCI uplinks.
**Diagnostic evidence:** \`show ip ospf neighbors\` and \`show bgp l2vpn evpn summary\` on \`ALPHA-SPINE-1\` and \`ISN-RS-1\` show \`ALPHA-BGW-1\` down; \`show nve multisite dci-links\` on \`ALPHA-BGW-2\` shows healthy DF ownership.
**Recovery procedure:** Replace RMA chassis/PSU; restore via \`ND-CLUSTER-01\` or golden backup; verify \`delay-restore time 300\` prevents premature VIP pull before EVPN tables sync.
**Remaining uncertainty:** Site 100 runs with N+0 BGW redundancy during repair; avoid risky maintenance on \`ALPHA-BGW-2\` until RMA completes.
**Acceptance tests:** (1) \`show nve peers\` on \`ALPHA-BGW-2\` clean; (2) Zero drops on \`ALPHA-BGW-2\` DCI queues; (3) Post-RMA \`delay-restore\` countdown completes cleanly.`
      },
      {
        term: 'Multi-Site Failure Case #05: Dual BGW Failure (ALPHA-BGW-1 + ALPHA-BGW-2 Simultaneous Loss)',
        title: 'Multi-Site Failure Case #05: Dual BGW Failure (ALPHA-BGW-1 + ALPHA-BGW-2 Simultaneous Loss)',
        detail: `**Starting conditions:** Both BGWs in \`DC-ALPHA\` share same top-of-rack power PDU or suffer simultaneous buggy ISSU reload.
**Failed component:** Both \`ALPHA-BGW-1\` and \`ALPHA-BGW-2\` offline simultaneously.
**Failure sequence:** \`10.100.255.100/32\` disappears from both \`DC-ALPHA\` underlay and \`ISN-RS-1/2\` -> All cross-site EVPN Type-2/Type-5 routes from Site 100 age out -> Stretched L2/L3VNI connectivity to \`DC-BETA\` severed.
**Scope:** Entire \`DC-ALPHA\` EVPN Multi-Site DCI gateway plane; intra-site Leaf-Spine switching inside \`DC-ALPHA\` remains Up, creating an isolated island.
**Expected control-plane behavior:** \`BETA-BGW-1/2\` purge Site 100 EVPN MAC/IP and Type-5 entries via \`ISN-RS-1/2\` BGP hold/BFD expiry; if \`DC-ALPHA\` Border Leaves are distinct from BGWs, WAN egress may still stay Up (split-brain hazard!).
**Expected forwarding impact:** 100% packet loss between \`DC-ALPHA\` and \`DC-BETA\` VXLAN overlays.
**Business impact:** Stretched \`TENANT-ERP\` app-to-DB cross-site flows fail; potential split-brain if \`DC-ALPHA\` external WAN Border Leaves keep advertising VIPs while disconnected from \`DC-BETA\`.
**Diagnostic evidence:** \`ISN-RS-1/2\` show zero peers from AS \`65100\`; \`show ip route 10.100.255.100\` absent on \`BETA-BGW-1\`.
**Recovery procedure:** Fence \`DC-ALPHA\` WAN/DB if \`DC-BETA\` owns primary; recover BGWs staggered (one at a time) onto separate power feeds; confirm \`delay-restore time 300\`.
**Remaining uncertainty:** Storage replication \`SRDF/S\` shares DCI physical/BGW layer if routed over Ethernet/IP—check array state immediately.
**Acceptance tests:** (1) Confirm \`DC-BETA\` sole active ERP primary; (2) Validate dual power feeds on \`ALPHA-BGW-1/2\`; (3) Post-heal \`show bgp l2vpn evpn\` clean.`
      },
      {
        term: 'Multi-Site Failure Case #06: BGW-to-Fabric Spine Uplink Isolation (ALPHA-BGW-1 Fabric Down / DCI Up)',
        title: 'Multi-Site Failure Case #06: BGW-to-Fabric Spine Uplink Isolation (ALPHA-BGW-1 Fabric Down / DCI Up)',
        detail: `**Starting conditions:** \`ALPHA-BGW-1\` has \`evpn multisite fabric-tracking\` on \`Eth1/49-50\` toward \`ALPHA-SPINE-1/2\` and \`dci-tracking\` on \`Eth1/1-2\`.
**Failed component:** All fabric uplinks (\`Eth1/49-50\`) on \`ALPHA-BGW-1\` fail (e.g., bad Spine optic batch or misconfigured port-channel/OSPF area).
**Failure sequence:** \`Eth1/49-50\` drop -> \`ALPHA-BGW-1\` loses all \`fabric-tracking\` links -> NX-OS automatically shuts down \`nve1\` multisite VIP \`10.100.255.100\` on \`ALPHA-BGW-1\` and stops advertising Site 100 routes toward \`ISN-RS-1/2\`.
**Scope:** \`ALPHA-BGW-1\` internal fabric boundary; \`ALPHA-BGW-2\` remains fully connected to Spines and DCI.
**Expected control-plane behavior:** If \`fabric-tracking\` is configured, \`ALPHA-BGW-1\` cleanly withdraws \`10.100.255.100\` from the ISN. **CRITICAL BUG IF MISSING:** Without \`fabric-tracking\`, \`ALPHA-BGW-1\` keeps advertising \`10.100.255.100\` to \`ISN-RS-1/2\` and silently blackholes 50% of incoming \`DC-BETA -> DC-ALPHA\` ECMP traffic!
**Expected forwarding impact:** With tracking: brief < 1s reconvergence to \`ALPHA-BGW-2\`. Without tracking: severe 50% blackhole across all stretched VNIs.
**Business impact:** Severe ERP/OT-WMS intermittent timeouts if \`fabric-tracking\` was omitted in NDFC/NX-OS template.
**Diagnostic evidence:** \`show nve multisite fabric-links\` on \`ALPHA-BGW-1\` shows all Down; \`show interface loopback100\` administratively/track-down; \`ISN-RS-1\` sees only \`ALPHA-BGW-2\` next-hop.
**Recovery procedure:** Restore Spine uplinks (\`Eth1/49-50\`); verify OSPF/iBGP RR sessions inside Site 100 recover before \`delay-restore\` re-enables \`10.100.255.100\`.
**Remaining uncertainty:** Verify \`fabric-tracking\` is present on every BGW across \`DC-ALPHA\`, \`DC-BETA\`, and \`DR-GAMMA\`.
**Acceptance tests:** (1) \`show running-config | include fabric-tracking\` present on all BGW uplinks; (2) Symmetric ECMP restored across both BGWs.`
      },
      {
        term: 'Multi-Site Failure Case #07: BGW-to-ISN DCI Port Brownout (CRC/FCS Flap Without Link Down)',
        title: 'Multi-Site Failure Case #07: BGW-to-ISN DCI Port Brownout (CRC/FCS Flap Without Link Down)',
        detail: `**Starting conditions:** \`ALPHA-BGW-1 Eth1/1\` (\`DCI-CARRIER-A\`) physically Up at 100G; \`ISN-RS-1\` eBGP session active.
**Failed component:** Dirty LC/MPO fiber connector or degrading DWDM transponder introducing 3–8% CRC/FCS bit errors.
**Failure sequence:** Link remains optically Up (no LOS) -> Large 9216B VXLAN data frames fail FCS at higher probability than small 64B BFD/BGP packets -> Applications suffer massive TCP stalls while control plane intermittently flaps on hold-timer expiry.
**Scope:** Single DCI circuit (\`DCI-CARRIER-A\`); ECMP continues hashing 50% of \`DC-ALPHA <-> DC-BETA\` flows onto the corrupted path!
**Expected control-plane behavior:** BGP/BFD stays deceptively Up or flaps repeatedly every 15–90s, creating route churn without clean permanent failover.
**Expected forwarding impact:** Catastrophic TCP throughput collapse (3–8% loss slashes TCP cwnd to near zero) for all flows hashed onto \`DCI-CARRIER-A\`.
**Business impact:** \`TENANT-ERP\` and \`SRDF/A\` replication experience severe intermittent hangs; harder to spot than a hard cut because dashboards show link "Up".
**Diagnostic evidence:** \`show interface ethernet 1/1 counters errors\` shows rapidly climbing \`FCS-Err\` / \`CRC\` and \`Rx-Errors\`; \`show interface transceiver details\` shows degraded Rx optical power or high pre-FEC BER.
**Recovery procedure:** **Immediately** administratively \`shutdown\` \`Eth1/1\` on \`ALPHA-BGW-1\` (and ISN peer) to force deterministic failover onto clean \`DCI-CARRIER-B\`; dispatch carrier fiber cleaning/transponder replacement.
**Remaining uncertainty:** Auto-recovery without interface dampening risks re-introducing packet loss if the carrier clears alarms prematurely.
**Acceptance tests:** (1) Immediate ping/throughput recovery after shutting \`Eth1/1\`; (2) 24h \`RFC 2544\` / \`Y.1564\` zero-error soak on \`DCI-CARRIER-A\` before re-enabling.`
      },
      {
        term: 'Multi-Site Failure Case #08: Anycast BGW VIP Blackhole Due to Short Delay-Restore Timer',
        title: 'Multi-Site Failure Case #08: Anycast BGW VIP Blackhole Due to Short Delay-Restore Timer',
        detail: `**Starting conditions:** \`ALPHA-BGW-1\` reloads after NX-OS upgrade; \`evpn multisite border-gateway 100\` misconfigured with \`delay-restore time 5\` instead of \`300\`.
**Failed component:** Control-plane timing coordination on recovering \`ALPHA-BGW-1\`.
**Failure sequence:** \`ALPHA-BGW-1\` boots -> \`Eth1/49\` and \`Eth1/1\` come Up -> \`delay-restore\` expires after just 5 seconds -> \`ALPHA-BGW-1\` advertises \`10.100.255.100/32\` to \`ISN-RS-1/2\` BEFORE internal iBGP EVPN RR learns 10,000 local Leaf Type-2 MAC/IP routes -> Remote \`DC-BETA\` hashes 50% of incoming traffic to \`ALPHA-BGW-1\`, which lacks local VTEP destinations and drops packets.
**Scope:** 50% of \`DC-BETA -> DC-ALPHA\` ingress traffic during the 30–90s BGP convergence gap.
**Expected control-plane behavior:** \`10.100.255.100/32\` enters ISN ECMP prematurely; \`ALPHA-BGW-1\` RIB/L2RIB is still empty/populating from \`ALPHA-SPINE-1/2\`.
**Expected forwarding impact:** Transient 30–90 second 50% silent blackhole on reload/recovery.
**Business impact:** \`TENANT-ERP\` and \`TENANT-OT-WMS\` experience sharp post-maintenance outage spike right as the BGW comes back online.
**Diagnostic evidence:** \`show nve multisite dci-links\` Up while \`show bgp l2vpn evpn summary\` shows local Spine RR peer still in \`Connect\` or partial prefix count; \`show running-config\` reveals \`delay-restore time 5\`.
**Recovery procedure:** Standardize \`delay-restore time 300\` (or >= full fabric BGP convergence x 2) across all EuroForge BGWs via ` + '`ND-CLUSTER-01`' + ` policy template.
**Remaining uncertainty:** Very large EVPN tables (> 50k MAC/IP) during cold reboot may need 300–450s—measure actual convergence time in staging.
**Acceptance tests:** (1) Reload \`ALPHA-BGW-1\` in maintenance window; (2) Confirm \`10.100.255.100\` stays suppressed until local RR prefixes reach 100%; (3) Zero packet drops during restore.`
      },
      {
        term: 'Precondition & Risk Warning',
        title: 'Precondition & Risk Warning',
        detail: 'Never leave a BGW deployed without both `evpn multisite fabric-tracking` and `evpn multisite dci-tracking`, and never ignore rising CRC/FCS counters on a "green" DCI port—a 3% brownout causes far worse TCP and `SRDF/S` disruption than shutting the degraded circuit immediately.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Maintain NX-OS `checkpoint pre-bgw-triage` before altering `delay-restore` timers, `dci-tracking`, or shutting down degraded DCI carriers. If traffic shifts unexpectedly after emergency isolation of `Eth1/1`, restore `no shutdown` only after confirming optical SNR/BER stability or roll back via `rollback running-config checkpoint pre-bgw-triage`.'
      }
    ],
    cliConfigs: [
      {
        title: 'Triage DCI Brownout CRC Errors, Tracking Status & Delay-Restore on ALPHA-BGW-1 (Simulated evidence)',
        label: 'Triage DCI Brownout CRC Errors, Tracking Status & Delay-Restore on ALPHA-BGW-1 (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9336C-FX2 BGW) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Run during Cases #01-#08 to detect brownouts, missing tracking, or premature VIP restore
show nve multisite dci-links
show nve multisite fabric-links
show interface ethernet 1/1 counters errors
show interface ethernet 1/1 transceiver details
show running-config | section "evpn multisite"`
      },
      {
        title: 'Emergency Brownout Isolation & Standardize 300s Delay-Restore on BGW (Simulated evidence)',
        label: 'Emergency Brownout Isolation & Standardize 300s Delay-Restore on BGW (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9336C-FX2 BGW) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
checkpoint pre-bgw-triage
configure terminal
  evpn multisite border-gateway 100
    delay-restore time 300
  interface Ethernet1/1
    description DCI-CARRIER-A-SHUT-FOR-CRC-REPAIR
    shutdown`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show interface ethernet 1/1 counters errors` pinpoints CRC/FCS optical brownouts before hard LOS, `show nve multisite fabric-links` verifies automated Anycast VIP withdrawal during Spine isolation, and enforcing `delay-restore time 300` eliminates reload-induced ingress blackholing.',
    comparisonTable: {
      title: 'Failure Cases #01–#08 Summary: Detection Speed vs Blast Radius',
      headers: ['Case #', 'Failure Scenario', 'Detection Speed', 'Auto-Failover Outcome', 'Primary Residual Trap'],
      rows: [
        ['#01', 'Single DCI Carrier Cut', '< 200 ms (BFD)', 'Shifts to DCI-CARRIER-B', '50% bandwidth -> watch SRDF/S latency'],
        ['#02', 'Dual DCI Carrier Cut', '< 200 ms (BFD)', 'DCI partition + Witness', 'Split-brain if WAN VIPs stay up'],
        ['#03', 'Hidden SRLG Conduit Cut', '< 10 ms simultaneous', 'Identical to Dual DCI Cut', 'Long physical civil repair (8-24h+)'],
        ['#04', 'Single BGW Chassis Loss', '< 1s (OSPF/BGP BFD)', 'Peer BGW takes 100% + DF', 'Site runs N+0 BGW until RMA'],
        ['#05', 'Dual BGW Loss', '< 1s', 'Site 100 isolated from DCI', 'External Border Leaves may cause split-brain'],
        ['#06', 'BGW Fabric Uplink Loss', 'Immediate (`fabric-tracking`)', 'VIP withdrawn to peer BGW', '50% blackhole if tracking unconfigured'],
        ['#07', 'DCI Port CRC Brownout', 'Slow (no LOS!)', 'Fails to failover cleanly!', 'Manual `shutdown` required to stop TCP stall'],
        ['#08', 'Short `delay-restore` Timer', 'On BGW reload', '50% ingress blackhole 30-90s', 'Must enforce `delay-restore time 300`']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Cross-site TCP throughput collapses to < 2 Mbps between DC-ALPHA and DC-BETA while all BGW links and BGP EVPN sessions report Up',
        causes: [
          'Optical brownout (CRC/FCS errors) on `DCI-CARRIER-A` drops jumbo VXLAN frames while small BGP keepalives survive.',
          'ECMP keeps hashing 50% of flows onto the corrupted path (Case #07).'
        ],
        resolution: [
          'Check `show interface counters errors` and `show interface transceiver details` on every DCI port across all 4 BGWs.',
          'Administratively `shutdown` the dirty link immediately to shift 100% of flows onto the clean carrier and schedule carrier optical repair.'
        ]
      },
      {
        symptom: 'Packet loss spikes for 45 seconds every time ALPHA-BGW-1 finishes rebooting from scheduled NX-OS patching',
        causes: [
          '`delay-restore time` was left at a short value (< 30s), advertising `10.100.255.100` before iBGP EVPN RR convergence finished (Case #08).'
        ],
        resolution: [
          'Set `delay-restore time 300` under `evpn multisite border-gateway 100` (and 200/300 on `DC-BETA`/`DR-GAMMA`) via `ND-CLUSTER-01`.',
          'Re-test BGW reload in maintenance window and confirm zero blackholing.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Executing Multi-Site Failure Matrix Cases #01–#08 Triage',
      objectives: [
        'Differentiate hard LOS carrier cuts from silent CRC brownouts and hidden SRLG faults',
        'Verify `fabric-tracking`, `dci-tracking`, and `delay-restore time 300` behaviors'
      ],
      steps: [
        'Compare diagnostic signatures of Case #01 (clean cut) vs Case #07 (CRC brownout) and explain why BFD may miss a 3% FCS error rate.',
        'Trace packet forwarding for Case #06 (`ALPHA-BGW-1` Spine uplinks down) with and without `evpn multisite fabric-tracking`.',
        'Audit `delay-restore` timer alignment against full fabric BGP EVPN table convergence time.'
      ]
    },
    interviewQA: [
      { q: 'Why can two separate telecom circuits (DCI-CARRIER-A and DCI-CARRIER-B) still fail simultaneously in a single physical event?', a: 'B1-B2: Both carriers often share the same physical duct, bridge, or manhole without the customer knowing (a hidden SRLG). Senior Detail: Logical carrier diversity does not guarantee physical path diversity. Unless OTDR traces and carrier KMZ fiber maps confirm zero shared conduits, manholes, and central-office entry vaults (**SRLG diversity**), a single excavator or bridge incident severs both `DCI-CARRIER-A` and `DCI-CARRIER-B` simultaneously (Case #03). Follow-up: How does EuroForge protect against metro SRLG collapse? By maintaining `DR-GAMMA` outside the metro corridor.', difficulty: 'Foundation' },
      { q: 'Why is a 3% CRC error brownout on a DCI link often harder to troubleshoot and more destructive than a complete fiber cut?', a: 'B1-B2: A fiber cut fails over immediately, whereas CRC errors keep the link "Up" so traffic stays on the broken path. Senior Detail: On a hard LOS, BFD tears down the path in < 200 ms and ECMP shifts traffic to `DCI-CARRIER-B`. On a brownout (Case #07), physical `Eth1/1` stays Up and small BGP/BFD frames often slip through while 1500B–9216B VXLAN data frames drop at high rates, crippling TCP throughput across 50% of ECMP flows. Follow-up: What is the fastest remediation? Administratively `shutdown` the dirty interface.', difficulty: 'Intermediate' },
      { q: 'Explain what happens on ALPHA-BGW-1 if it loses all internal Spine uplinks while DCI links remain up, both with and without `fabric-tracking`.', a: 'B1-B2: With `fabric-tracking`, the BGW shuts down its site VIP so traffic uses the other BGW; without it, incoming traffic is silently dropped. Senior Detail: In Case #06, `ALPHA-BGW-1` retains `ISN-RS-1/2` BGP sessions over `Eth1/1-2`. Without `fabric-tracking`, `10.100.255.100/32` remains advertised to `DC-BETA`, drawing 50% of cross-site flows into an isolated BGW. Enabling `evpn multisite fabric-tracking` on Spine uplinks forces automatic withdrawal of `10.100.255.100` and NVE multisite shutdown on `ALPHA-BGW-1`. Follow-up: Where must `fabric-tracking` be applied? Every Spine-facing uplink on all BGWs.', difficulty: 'Senior' },
      { q: 'Why does a BGW reload with `delay-restore time 5` cause a temporary 50% blackhole even though all interfaces and OSPF adjacencies are Up?', a: 'B1-B2: The BGW starts attracting remote VXLAN traffic before it finishes learning local EVPN MAC and IP routes from its own Spines. Senior Detail: Underlay OSPF converges in seconds, allowing `10.100.255.100` to enter ISN ECMP if `delay-restore` expires too early (Case #08). Meanwhile, iBGP EVPN sessions with local Spine Route Reflectors still take 30–90+ seconds to sync thousands of Type-2/Type-5 routes into L2RIB/FIB. Remote traffic hitting the recovering BGW drops due to missing VTEP next-hops. Follow-up: What value prevents this? `delay-restore time 300` (scaled above worst-case fabric EVPN convergence).', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS VXLAN EVPN Multi-Site Configuration Guide 10.4(x)', url: REFS.nxMultiSite104 },
      { label: 'RFC 5880: Bidirectional Forwarding Detection (BFD)', url: REFS.rfc5880 },
      { label: 'Cisco VXLAN EVPN Multi-Site Design & Deployment White Paper', url: REFS.ciscoMultiSiteWP }
    ]
  });

  // =========================================================================
  // 8. ms5d2c-dr-matrix-09-to-16
  // =========================================================================
  addTopic(cisco, CAT, SUB_DR, {
    id: 'ms5d2c-dr-matrix-09-to-16',
    title: 'Multi-Site Failure Cases #09–#16 (ISN Route Server Loss, VRF Drift, VIP Loop, MTU Silo & IRB Asymmetry)',
    level: 'Principal',
    studyTime: '3.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Analyze Multi-Site Failure Cases #09 through #16 covering ISN Route Server outages, Route-Target import drift, duplicate Anycast BGW VIP loops, silent 1500B MTU silos, IRB return asymmetry, BUM DF mismatches, and split-site underlay partitions.',
    tags: ['Failure Matrix', 'Route Server', 'RT Drift', 'MTU Silo', 'IRB Asymmetry', 'BUM DF', 'Cases 09-16'],
    overview: 'Once physical DCI circuits and BGWs are up, the next class of multi-site failures lives inside the **ISN control plane and EVPN encapsulation logic**. Cases `#09` through `#16` examine what happens when `ISN-RS-1` or `ISN-RS-2` (`AS 65000`) fail—separating control-plane freeze from steady-state data-plane forwarding—alongside subtle misconfigurations that bypass basic up/down alarms: VRF Route-Target import drift on `TENANT-ERP`, conflicting Anycast BGW VIPs (`10.100.255.100`) causing forwarding loops, a 1500B **MTU silo** silently blackholing 50% of VXLAN jumbo frames on `DCI-CARRIER-B`, inter-site IRB return asymmetry hitting stateful firewalls, BUM Designated Forwarder (`DF`) duplication, and internal site OSPF partitioning.',
    keyConcepts: [
      { term: 'ISN Route Server Loss: Forwarding Freeze vs Immediate Outage', detail: 'Because `ISN-RS-1/2` sit off the data path (pure eBGP EVPN Route Servers with `next-hop unchanged`), losing both Route Servers does NOT drop existing VXLAN flows immediately—instead, it **freezes the overlay control plane** so new VM moves, failovers, and Type-5 withdrawals cannot propagate until restored.' },
      { term: 'Silent Data-Plane Poison: MTU Silos & RT Import Drift', detail: 'If an intermediate carrier switch clamps `DCI-CARRIER-B` to 1500B while `DCI-CARRIER-A` supports 9216B, BGP control plane stays 100% Up while large TCP payloads (`1460B` MSS + 50B VXLAN = `1550B`) drop silently on 50% of ECMP hashes (**MTU Silo**).' },
      { term: 'IRB Return-Path Asymmetry Across Stretched L2/L3VNI', detail: 'When `TENANT-OT-WMS` exits `DC-ALPHA` via `FW-ALPHA-HA` but returns via `DC-BETA` due to asymmetric WAN/Type-5 metrics, `FW-BETA-HA` drops the return packets as unknown TCP sessions.' },
      { term: 'BUM Designated Forwarder (DF) Synchronization', detail: 'Only one BGW per site (`ALPHA-BGW-1` or `ALPHA-BGW-2`) may act as Designated Forwarder for BUM ingress/egress per `L2VNI`; a DF election split causes either duplicated broadcasts or silent ARP loss.' }
    ],
    architectureDetails: [
      {
        term: 'Multi-Site Failure Case #09: Single ISN Route Server Loss (ISN-RS-1 Down)',
        title: 'Multi-Site Failure Case #09: Single ISN Route Server Loss (ISN-RS-1 Down)',
        detail: `**Starting conditions:** All BGWs peer with both \`ISN-RS-1\` (\`10.250.0.11\`) and \`ISN-RS-2\` (\`10.250.0.12\`) in \`AS 65000\`; BGP \`maximum-paths\` / multipath enabled.
**Failed component:** \`ISN-RS-1\` crashes or loses control-plane connectivity.
**Failure sequence:** \`ISN-RS-1\` eBGP EVPN sessions drop across all sites -> BGWs purge paths learned from \`ISN-RS-1\` -> Identical paths learned via \`ISN-RS-2\` remain installed immediately.
**Scope:** Redundant half of ISN EVPN Route Server control plane; zero data-plane impact because VXLAN encapsulates directly between BGW Anycast VIPs.
**Expected control-plane behavior:** Zero route loss if \`ISN-RS-2\` holds complete tables; temporary loss of one RR path until \`ISN-RS-1\` recovers.
**Expected forwarding impact:** Uninterrupted steady-state data forwarding on active \`DC-ALPHA <-> DC-BETA\` flows after alternate RS path retention.
**Business impact:** None; N+0 Route Server resilience until \`ISN-RS-1\` returns.
**Diagnostic evidence:** \`show bgp l2vpn evpn summary\` shows \`10.250.0.11\` \`Idle/Active\` and \`10.250.0.12\` \`Established\` with full prefix count.
**Recovery procedure:** Repair/reboot \`ISN-RS-1\`; verify full EVPN table sync and BGP \`add-path\` / multipath restoration.
**Remaining uncertainty:** If \`ISN-RS-1\` and \`ISN-RS-2\` did not run symmetric route-policies, subtle path differences could emerge; audit both configs identically.
**Acceptance tests:** (1) \`show bgp l2vpn evpn summary\` both RS established with identical prefix counts; (2) Test VM move Type-2 propagation.`
      },
      {
        term: 'Multi-Site Failure Case #10: Dual ISN Route Server Loss (ISN-RS-1 + ISN-RS-2 Simultaneous Loss)',
        title: 'Multi-Site Failure Case #10: Dual ISN Route Server Loss (ISN-RS-1 + ISN-RS-2 Simultaneous Loss)',
        detail: `**Starting conditions:** \`ISN-RS-1\` and \`ISN-RS-2\` running BGP Graceful Restart (\`graceful-restart\`) or standard timers while all BGW data-plane links remain Up.
**Failed component:** Both \`ISN-RS-1\` and \`ISN-RS-2\` offline simultaneously (e.g., shared management/hypervisor cluster outage hosting virtual RRs).
**Failure sequence:** All eBGP EVPN sessions drop -> **With Graceful Restart (stale-path timer 120–300s):** existing Type-2/Type-5 routes remain in FIB temporarily -> **When GR expires (or without GR):** BGWs purge remote Type-2/Type-5 routes -> Cross-site VXLAN collapses even though physical \`DCI-CARRIER-A/B\` fiber is 100% Up!
**Scope:** Entire EuroForge Multi-Site EVPN control plane across Sites 100, 200, and 300.
**Expected control-plane behavior:** Without GR: immediate route purge and total cross-site outage. With GR: data plane survives for the stale-path timer window, but new VM moves, MAC learnings, and failovers cannot converge ("frozen topology").
**Expected forwarding impact:** Survives briefly under GR for static flows; drops 100% once stale-path timer expires or for any moved workload.
**Business impact:** Frozen DR automation and complete cross-site outage after GR expiry; NEVER host both virtual ISN Route Servers on the same hypervisor cluster or site!
**Diagnostic evidence:** \`show bgp l2vpn evpn summary\` shows both \`10.250.0.11\` and \`10.250.0.12\` down (\`Stale\` flag during GR window).
**Recovery procedure:** Restore at least one Route Server before GR stale-path timer expires; separate \`ISN-RS-1\` (` + '`DC-ALPHA`' + `/carrier POP 1) and \`ISN-RS-2\` (` + '`DC-BETA`' + `/carrier POP 2) onto independent hardware.
**Remaining uncertainty:** Any VM vMotion or DR VIP failover during the GR frozen window will blackhole until RS returns.
**Acceptance tests:** (1) Confirm \`ISN-RS-1/2\` reside on separate physical power/hypervisor fault domains; (2) Verify BGP GR configured consistently on BGWs + RS.`
      },
      {
        term: 'Multi-Site Failure Case #11: VRF Route-Target Import/Export Drift on BETA-BGW-1 (TENANT-ERP)',
        title: 'Multi-Site Failure Case #11: VRF Route-Target Import/Export Drift on BETA-BGW-1 (TENANT-ERP)',
        detail: `**Starting conditions:** \`TENANT-ERP\` (\`L3VNI 50100\`) requires matching \`route-target both auto evpn\` (or explicit \`65000:50100\`) across \`ALPHA-BGW-1/2\` and \`BETA-BGW-1/2\`.
**Failed component:** Manual CLI change or partial NDFC push leaves \`BETA-BGW-1\` missing \`route-target import 65000:50100 evpn\` (while \`BETA-BGW-2\` has it).
**Failure sequence:** \`BETA-BGW-1\` stops importing \`DC-ALPHA\` \`TENANT-ERP\` Type-5 routes into VRF \`TENANT-ERP\` RIB -> \`BETA-BGW-1\` still keeps \`10.200.255.200\` and its iBGP RR sessions Up -> Intra-site \`DC-BETA\` leaves hashing outbound \`DC-ALPHA\` flows toward \`BETA-BGW-1\` hit a VRF blackhole!
**Scope:** Single tenant VRF (\`TENANT-ERP\`) outbound flows hashed through \`BETA-BGW-1\` (~50% failure rate); \`TENANT-OT-WMS\` and \`TENANT-SHARED\` unaffected.
**Expected control-plane behavior:** BGP session stays Up; \`show bgp l2vpn evpn\` shows prefixes received in EVPN table, yet absent from \`show bgp ipv4 unicast vrf TENANT-ERP\` due to RT mismatch.
**Expected forwarding impact:** 50% deterministic blackhole for \`TENANT-ERP\` cross-site traffic while \`ping\` to BGW underlay VIP succeeds 100%.
**Business impact:** Intermittent ERP timeouts depending on 5-tuple ECMP hash; extremely confusing to triage.
**Diagnostic evidence:** \`show bgp l2vpn evpn route-type 5 vrf TENANT-ERP\` differs between \`BETA-BGW-1\` and \`BETA-BGW-2\`; \`show running-config vrf TENANT-ERP\` reveals RT mismatch; NDFC reports \`Out-of-Sync\`.
**Recovery procedure:** Restore matching RT import/export on \`BETA-BGW-1\` (via NDFC diff-verified sync or \`checkpoint\` rollback); confirm prefix parity across both BGWs.
**Remaining uncertainty:** Audit whether \`BETA-BGW-1\` also failed to export \`DC-BETA\` prefixes back to \`ISN-RS-1/2\`.
**Acceptance tests:** (1) Identical VRF route counts on \`BETA-BGW-1\` and \`BETA-BGW-2\`; (2) 100% ERP flows succeed across varied source ports.`
      },
      {
        term: 'Multi-Site Failure Case #12: Anycast BGW VIP Conflict / Loop (Duplicate 10.100.255.100 on DR-GAMMA)',
        title: 'Multi-Site Failure Case #12: Anycast BGW VIP Conflict / Loop (Duplicate 10.100.255.100 on DR-GAMMA)',
        detail: `**Starting conditions:** \`DC-ALPHA\` uses Anycast BGW VIP \`10.100.255.100/32\`, \`DC-BETA\` uses \`10.200.255.200/32\`, \`DR-GAMMA\` should use \`10.30.255.30/32\`.
**Failed component:** Config clone error pastes \`loopback100\` IP \`10.100.255.100/32\` onto \`GAMMA-BGW-1\` during \`DR-GAMMA\` provisioning.
**Failure sequence:** \`GAMMA-BGW-1\` advertises \`10.100.255.100/32\` into ISN -> \`DC-BETA\` and \`ISN\` routers either ECMP or prefer \`DR-GAMMA\` for \`DC-ALPHA\` VXLAN outer destination IP -> Packets destined for \`DC-ALPHA\` servers land on \`GAMMA-BGW-1\`, which lacks local \`DC-ALPHA\` MACs or loops back toward \`ISN\` until VXLAN TTL expires.
**Scope:** Global Multi-Site VTEP outer underlay across Sites 100 and 300.
**Expected control-plane behavior:** Both AS \`65100\` and AS \`65300\` originate \`10.100.255.100/32\` in ISN BGP IPv4 unicast; EVPN next-hops collide.
**Expected forwarding impact:** Massive blackholing, extreme 28 ms tromboning, or TTL-exhaustion drops for \`DC-ALPHA\` flows.
**Business impact:** Production outage across \`TENANT-ERP\` and \`TENANT-OT-WMS\` originating from a non-production DR lab change!
**Diagnostic evidence:** \`show bgp ipv4 unicast 10.100.255.100/32\` on \`ISN-RS-1\` shows two distinct originating ASNs (\`65100\` and \`65300\`); \`traceroute 10.100.255.100\` from \`DC-BETA\` lands in \`DR-GAMMA\`.
**Recovery procedure:** Immediately shut down \`loopback100\` / remove duplicate IP on \`GAMMA-BGW-1\`, assign unique \`10.30.255.30/32\`, and add strict per-site prefix-lists on \`ISN-RS-1/2\` allowing each site AS only its allocated BGW VIP block.
**Remaining uncertainty:** Audit NDFC IPAM pool allocations so duplicate Loopback100 IPs are blocked at template validation time.
**Acceptance tests:** (1) \`ISN-RS-1\` shows \`10.100.255.100/32\` originated solely by AS \`65100\`; (2) Inbound prefix-filters enforced per site.`
      },
      {
        term: 'Multi-Site Failure Case #13: Silent DCI MTU Silo (1500B Clamp on DCI-CARRIER-B)',
        title: 'Multi-Site Failure Case #13: Silent DCI MTU Silo (1500B Clamp on DCI-CARRIER-B)',
        detail: `**Starting conditions:** Both \`DCI-CARRIER-A\` and \`DCI-CARRIER-B\` configured as 9216B on EuroForge BGWs; ECMP active.
**Failed component:** Carrier B performs maintenance on a metro PE router and accidentally resets circuit MTU to 1500B without notifying EuroForge.
**Failure sequence:** BGP/BFD (small packets) remain 100% Up -> VXLAN outer-encapsulated frames for standard 1500B server packets reach 1550B (with \`DF\` bit set by NX-OS VTEP) -> 50% of flows hashed onto \`DCI-CARRIER-B\` silently drop inside Carrier B!
**Scope:** 50% ECMP slice across all stretched VNIs (\`TENANT-ERP\`, \`TENANT-OT-WMS\`, \`TENANT-SHARED\`).
**Expected control-plane behavior:** Zero BGP/OSPF/BFD alarms; \`show interface\` on BGWs still shows \`MTU 9216\`.
**Expected forwarding impact:** Small ICMP pings (\`64B\`) succeed 100%; large TLS handshakes, SMB/NFS, database queries, and HTTP payloads fail on 50% of 5-tuple connections.
**Business impact:** Classic "ping works, app hangs" nightmare—\`TENANT-ERP\` web logins succeed while large report queries and \`SRDF/A\` freeze.
**Diagnostic evidence:** \`ping 10.200.255.200 source-interface loopback100 df-bit packet-size 9100\` fails on the \`DCI-CARRIER-B\` path while passing on \`DCI-CARRIER-A\`; \`netstat\`/pcap shows retransmissions on 1460B MSS segments.
**Recovery procedure:** Shut down \`DCI-CARRIER-B\` DCI sub-interface/port immediately to force 100% traffic onto 9216B \`DCI-CARRIER-A\`; escalate to Carrier B to restore >= 9216B L2/L3 MTU; automate periodic DF-bit MTU probes via NDFC/IP-SLA.
**Remaining uncertainty:** Verify whether Path MTU Discovery (PMTUD) ICMP Frag Needed messages were also blocked by firewall ACLs.
**Acceptance tests:** (1) DF-bit 9188B ping passes across every individual DCI link; (2) ERP large-payload queries succeed across all ECMP hashes.`
      },
      {
        term: 'Multi-Site Failure Case #14: Inter-Site IRB Return-Path Asymmetry (FW-ALPHA-HA vs FW-BETA-HA)',
        title: 'Multi-Site Failure Case #14: Inter-Site IRB Return-Path Asymmetry (FW-ALPHA-HA vs FW-BETA-HA)',
        detail: `**Starting conditions:** \`TENANT-OT-WMS\` servers sit in \`DC-ALPHA\` and \`DC-BETA\` with shared Type-5 external prefixes; \`FW-ALPHA-HA\` and \`FW-BETA-HA\` do NOT share session state.
**Failed component:** Asymmetric Type-5 BGP \`local-preference\` / OSPF cost causes outbound traffic from a \`DC-ALPHA\` server to exit via \`FW-ALPHA-HA\`, while return traffic from WAN enters via \`FW-BETA-HA\`.
**Failure sequence:** Server SYN -> \`FW-ALPHA-HA\` (session created) -> WAN -> Server ACK returns via WAN into \`DC-BETA\` Border Leaf -> \`FW-BETA-HA\` sees \`SYN-ACK\` or \`ACK\` with no session entry -> \`FW-BETA-HA\` drops packet!
**Scope:** North-South / inter-tenant flows for \`TENANT-OT-WMS\` or \`TENANT-ERP\`.
**Expected control-plane behavior:** Routing tables look valid and loop-free; EVPN Type-5 routes point to both site Border Leaves.
**Expected forwarding impact:** 100% failure for flows hitting asymmetric firewall clusters; traceroute may look clean if ICMP is statelessly permitted.
**Business impact:** Plant warehouse terminals fail to connect to \`TENANT-OT-WMS\` immediately after a partial WAN or Border Leaf metric change.
**Diagnostic evidence:** \`FW-BETA-HA\` logs show \`drop: tcp-non-syn / no-session\`; \`FW-ALPHA-HA\` shows half-open \`SYN_SENT\` sessions; \`show bgp ipv4 unicast vrf TENANT-OT-WMS\` shows conflicting outbound vs inbound metrics.
**Recovery procedure:** Enforce per-site SNAT on \`FW-ALPHA-HA\` / \`FW-BETA-HA\` OR align inbound WAN AS-Path prepending + outbound local-preference per site so traffic enters and exits the same DC firewall cluster.
**Remaining uncertainty:** Stretched \`L2VNI 30110\` VMs migrated to \`DC-BETA\` without updating host routing/VIP pinning remain vulnerable unless per-site SNAT or \`/32\` host-route injection is used.
**Acceptance tests:** (1) Packet capture / FW session logs confirm SYN and SYN-ACK traverse identical FW cluster; (2) Zero \`non-syn\` drops.`
      },
      {
        term: 'Multi-Site Failure Case #15: Multi-Site BUM Designated Forwarder (DF) Mismatch on L2VNI 30110',
        title: 'Multi-Site Failure Case #15: Multi-Site BUM Designated Forwarder (DF) Mismatch on L2VNI 30110',
        detail: `**Starting conditions:** \`ALPHA-BGW-1\` and \`ALPHA-BGW-2\` share stretched \`L2VNI 30110\`; EVPN Type-4 Ethernet Segment routes coordinate DF election per VLAN/VNI.
**Failed component:** Stale ES/Type-4 state or missing vPC/site-ES configuration causes both \`ALPHA-BGW-1\` and \`ALPHA-BGW-2\` to think they are DF (or neither thinks it is DF).
**Failure sequence:** Dual-DF -> Both BGWs replicate every incoming ARP/broadcast frame into \`DC-ALPHA\`, duplicating BUM packets (or neither forwards BUM across DCI, breaking ARP resolution for silent hosts).
**Scope:** BUM traffic (ARP, DHCP, multicast cluster heartbeats) on stretched \`L2VNI 30110\`.
**Expected control-plane behavior:** \`show nve multisite dci-links\` / ES DF output shows conflicting DF ownership between \`ALPHA-BGW-1\` and \`ALPHA-BGW-2\`.
**Expected forwarding impact:** Unicast between known MACs works, while new ARP/ND, DHCP, or multicast-based clustering fails or receives duplicate packets.
**Business impact:** Newly booted ERP app VMs fail ARP resolution across sites; cluster nodes report duplicate multicast heartbeats.
**Diagnostic evidence:** \`show l2route evpn ethernet-segment\` and \`show bgp l2vpn evpn route-type 4\` show inconsistent ES/DF state between \`ALPHA-BGW-1\` and \`ALPHA-BGW-2\`.
**Recovery procedure:** Verify identical Site-ID (\`border-gateway 100\`), matching \`L2VNI 30110\` VN-segment/ingress-replication config across both BGWs, and bounce/clear stale EVPN Type-4 state if needed during maintenance.
**Remaining uncertainty:** Ensure ARP suppression (\`suppress-arp\`) is enabled consistently on all leaves to minimize cross-site BUM dependency.
**Acceptance tests:** (1) Single DF elected per L2VNI across \`ALPHA-BGW-1/2\`; (2) Cross-site ARP from new VM resolves with 1x reply (zero duplicates).`
      },
      {
        term: 'Multi-Site Failure Case #16: Internal DC-ALPHA Underlay Partition Without DCI Withdrawal',
        title: 'Multi-Site Failure Case #16: Internal DC-ALPHA Underlay Partition Without DCI Withdrawal',
        detail: `**Starting conditions:** \`ALPHA-BGW-1\` connects to \`ALPHA-SPINE-1\` (OSPF area 0); \`ALPHA-BGW-2\` connects to \`ALPHA-SPINE-2\`; Leaf racks connect to both Spines.
**Failed component:** Misconfigured OSPF/BGP filter or Spine-to-Spine/Leaf link failure splits \`DC-ALPHA\` underlay so \`ALPHA-BGW-1\` reaches Leaves 1–4 only, while \`ALPHA-BGW-2\` reaches Leaves 5–8 only.
**Failure sequence:** Both BGWs still retain at least one \`fabric-tracking\` link Up, so NEITHER shuts down \`10.100.255.100/32\` -> \`DC-BETA\` hashes traffic for Leaf 5 arbitrarily to \`ALPHA-BGW-1\` -> \`ALPHA-BGW-1\` has no underlay path to Leaf 5's VTEP!
**Scope:** Intra-site \`DC-ALPHA\` split fabric causing 50% cross-site reachability failure.
**Expected control-plane behavior:** Both BGWs advertise \`10.100.255.100/32\` while holding disjoint subsets of internal VTEP reachability.
**Expected forwarding impact:** 50% silent drops for \`DC-BETA -> DC-ALPHA\` depending on which BGW receives the encapsulated VXLAN packet.
**Business impact:** Severe random reachability failure across \`TENANT-ERP\` and \`TENANT-OT-WMS\` pods inside \`DC-ALPHA\`.
**Diagnostic evidence:** \`show ip route 10.100.254.0/24\` on \`ALPHA-BGW-1\` differs from \`ALPHA-BGW-2\`; \`show bgp l2vpn evpn\` shows missing internal Spine RR peers on one BGW.
**Recovery procedure:** Restore full Leaf-to-Spine Clos symmetry immediately; never deploy BGWs connected to disjoint Spine sets—every BGW MUST connect to ALL Spines in the site Clos.
**Remaining uncertainty:** Audit physical cabling against Folded Clos rules so single Spine loss cannot partition BGW reachability.
**Acceptance tests:** (1) Full VTEP Loopback1 parity on \`ALPHA-BGW-1\` and \`ALPHA-BGW-2\`; (2) 100% Leaf-Spine ECMP verified.`
      },
      {
        term: 'Precondition & Risk Warning',
        title: 'Precondition & Risk Warning',
        detail: 'Never host both virtual `ISN-RS-1` and `ISN-RS-2` on the same physical fault domain, never deploy a BGW change without prefix-list protection for Anycast BGW VIPs (`10.100.255.100` / `10.200.255.200` / `10.30.255.30`), and never assume small-packet ICMP success proves jumbo VXLAN MTU health across DCI carriers.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Capture NX-OS `checkpoint pre-isn-rt-fix` before updating Route-Target import/export policies, Anycast `loopback100` IPs, or `ISN-RS` prefix filters. Isolate any misbehaving DCI MTU silo via `interface Eth1/x; shutdown`, and roll back configuration drifts atomically via `rollback running-config checkpoint pre-isn-rt-fix`.'
      }
    ],
    cliConfigs: [
      {
        title: 'Detect RT Drift, Duplicate VIP ASN, MTU Silo & Type-4 DF Mismatch (Simulated evidence)',
        label: 'Detect RT Drift, Duplicate VIP ASN, MTU Silo & Type-4 DF Mismatch (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (BGW / ISN-RS) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Verify EVPN control-plane parity, DF ownership, and DF-bit jumbo path across ISN
show bgp l2vpn evpn summary
show bgp ipv4 unicast 10.100.255.100/32
show bgp l2vpn evpn route-type 4
show l2route evpn ethernet-segment
ping 10.200.255.200 source-interface loopback100 df-bit packet-size 9100 count 10`
      },
      {
        title: 'Enforce Strict Per-Site Anycast BGW VIP Prefix-Filter on ISN-RS-1 (Simulated evidence)',
        label: 'Enforce Strict Per-Site Anycast BGW VIP Prefix-Filter on ISN-RS-1 (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (ISN-RS-1 AS 65000) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
configure terminal
  ip prefix-list PL-SITE100-BGW-VIP seq 10 permit 10.100.255.100/32
  ip prefix-list PL-SITE300-BGW-VIP seq 10 permit 10.30.255.30/32
  route-map RM-IN-SITE100 permit 10
    match ip address prefix-list PL-SITE100-BGW-VIP
  route-map RM-IN-SITE300 permit 10
    match ip address prefix-list PL-SITE300-BGW-VIP
  router bgp 65000
    neighbor 10.250.3.1 remote-as 65300
      address-family ipv4 unicast
        route-map RM-IN-SITE300 in`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `ISN-RS-1` enforces strict per-site prefix-lists rejecting duplicate `10.100.255.100/32` announcements from AS `65300`, `ping ... df-bit packet-size 9100` exposes 1500B MTU silos immediately, and `show bgp l2vpn evpn route-type 4` confirms single DF ownership per site.',
    comparisonTable: {
      title: 'Failure Cases #09–#16 Summary: Control-Plane vs Data-Plane Signatures',
      headers: ['Case #', 'Failure Scenario', 'BGP EVPN State', 'Small ICMP Ping', 'App/Data-Plane Impact'],
      rows: [
        ['#09', 'Single ISN Route Server Loss', '1 of 2 RS Up', 'Passes 100%', 'Zero impact (multipath intact)'],
        ['#10', 'Dual ISN Route Server Loss', 'Both RS Down', 'Passes until GR expiry', 'Control-plane freeze -> fails after GR timer'],
        ['#11', 'VRF RT Import Drift', 'Both RS Up', '50% fail on affected BGW', '50% VRF blackhole for TENANT-ERP'],
        ['#12', 'Duplicate Anycast VIP Loop', 'Conflicting ASNs', 'Misrouted / TTL drop', 'Global Site 100/300 blackhole'],
        ['#13', 'Silent 1500B MTU Silo', 'All BGP/BFD Up', '64B ping passes 100%!', 'Large TCP payloads drop on 50% ECMP'],
        ['#14', 'IRB Return Asymmetry', 'All BGP Up', 'May pass statelessly', 'FW-BETA-HA drops non-SYN return TCP'],
        ['#15', 'BUM DF Mismatch', 'Type-2/5 Up', 'Unicast passes', 'ARP/DHCP/multicast duplicated or dropped'],
        ['#16', 'Internal Fabric Split', 'Both BGWs Up', '50% VTEP failures', 'Random drops to partitioned Leaves']
      ]
    },
    troubleshooting: [
      {
        symptom: 'All BGP EVPN sessions to ISN-RS-1 and ISN-RS-2 are Established and 64-byte pings succeed, yet half of TENANT-ERP HTTPS/DB queries time out',
        causes: [
          'One DCI carrier path (`DCI-CARRIER-B`) was clamped to 1500B MTU (Case #13), dropping 1550B VXLAN-encapsulated server packets.',
          'Small 64-byte ICMP and BGP packets fit under 1500B and mask the outage.'
        ],
        resolution: [
          'Execute `ping <remote-bgw-vip> df-bit packet-size 9100` per physical DCI link using PBR/source-interface pinning.',
          'Shut down the 1500B clamped link immediately and escalate to the carrier to restore >= 9216B MTU.'
        ]
      },
      {
        symptom: 'After deploying a new VRF tenant change, BETA-BGW-1 lacks 10.100.50.0/24 in VRF TENANT-ERP while BETA-BGW-2 installs it cleanly',
        causes: [
          'Route-Target import policy drifted on `BETA-BGW-1` (Case #11), dropping incoming EVPN Type-5 routes at VRF import.'
        ],
        resolution: [
          'Compare `show running-config vrf TENANT-ERP` and `show bgp l2vpn evpn` between `BETA-BGW-1` and `BETA-BGW-2`.',
          'Re-align `route-target import` via `ND-CLUSTER-01` after previewing diff and confirm equal VRF prefix counts.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Executing Multi-Site Failure Matrix Cases #09–#16 Diagnostics',
      objectives: [
        'Differentiate `MTU Silo` (Case #13), `RT Drift` (Case #11), and `IRB Asymmetry` (Case #14) when BGP is Up',
        'Verify ISN prefix-list safeguards against duplicate Anycast BGW VIP loops (Case #12)'
      ],
      steps: [
        'Trace why `ping 10.200.255.200` (default 56-byte payload) succeeds while `ping ... df-bit packet-size 9100` fails under Case #13.',
        'Inspect `PL-SITE300-BGW-VIP` on `ISN-RS-1` and explain how it blocks Case #12 before `10.100.255.100/32` can poison the ISN.',
        'Trace a `SYN` through `FW-ALPHA-HA` and return `SYN-ACK` through `FW-BETA-HA` (Case #14) and document two deterministic fixes.'
      ]
    },
    interviewQA: [
      { q: 'If both ISN Route Servers (ISN-RS-1 and ISN-RS-2) fail at the same time, why might existing traffic keep working briefly before collapsing completely?', a: 'B1-B2: With BGP Graceful Restart, routers hold existing forwarding routes temporarily while waiting for the Route Server to return, then delete them when the timer expires. Senior Detail: In Case #10, `ISN-RS-1/2` are control-plane only. If BGP Graceful Restart (`graceful-restart`) is enabled, BGWs retain `Stale` Type-2/Type-5 entries in hardware FIB for the stale-path timer (e.g., 120–300s) so static flows survive briefly. Once that timer expires—or immediately without GR—all cross-site routes purge. Follow-up: What still fails during the GR window? Any new VM vMotion or DR failover.', difficulty: 'Foundation' },
      { q: 'How do you prove a silent 1500-byte MTU silo on DCI-CARRIER-B when standard pings and BGP sessions are 100% green?', a: 'B1-B2: Run a large DF-bit ping (`df-bit packet-size 9100`) pinned across each DCI link to expose where jumbo VXLAN packets get dropped. Senior Detail: Standard pings are 64 bytes and BGP Keepalives are tiny, so both traverse a 1500B clamped circuit effortlessly (Case #13). VXLAN adds 50–54 bytes of outer UDP/IP/VXLAN headers onto 1500B payloads, creating ~1550B `DF=1` frames that silently drop. Sending `df-bit packet-size 9100` (or `1520`) per carrier path isolates the exact failing circuit. Follow-up: What is the fastest mitigation? Shut down the 1500B link.', difficulty: 'Intermediate' },
      { q: 'How could a misconfiguration in DR-GAMMA (Site 300) blackhole live production traffic between DC-ALPHA and DC-BETA?', a: 'B1-B2: If DR-GAMMA accidentally advertises DC-ALPHA’s Anycast BGW VIP (`10.100.255.100`), the ISN can route DC-ALPHA traffic to DR-GAMMA instead. Senior Detail: In Case #12, duplicating `loopback100` IP `10.100.255.100/32` on `GAMMA-BGW-1` injects a competing BGP IPv4 unicast route into `AS 65000`. Any ISN router preferring AS `65300` (or ECMP-hashing across both) sends encapsulated VXLAN packets destined for `DC-ALPHA` into `DR-GAMMA`, blackholing production. Follow-up: How do you harden ISN Route Servers against this? Enforce strict per-neighbor `prefix-list` filters allowing each site AS only its allocated BGW VIP.', difficulty: 'Senior' },
      { q: 'In Case #11 (RT import drift on BETA-BGW-1), why does `show bgp l2vpn evpn` show the route present even though `TENANT-ERP` drops 50% of packets?', a: 'B1-B2: The EVPN table receives the route from the Route Server, but without the matching Route-Target import, the switch refuses to copy it into VRF TENANT-ERP. Senior Detail: BGP EVPN receives all permitted updates into the global L2VPN EVPN table (unless `retain route-target all` is off and no VRF imports the RT). When `BETA-BGW-1` loses `route-target import 65000:50100 evpn`, `show bgp l2vpn evpn` may still display the prefix via RR retention or another session, while `show ip route vrf TENANT-ERP` lacks it—causing `BETA-BGW-1` to blackhole 50% of outbound VRF flows hashed from `DC-BETA` leaves. Follow-up: How does NDFC catch this? Config compliance audit (`Out-of-Sync` alert).', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS VXLAN EVPN Multi-Site Configuration Guide 10.4(x)', url: REFS.nxMultiSite104 },
      { label: 'RFC 9014: Interconnect Solution for EVPN Overlay Networks', url: REFS.rfc9014 },
      { label: 'RFC 7911: Advertisement of Multiple Paths in BGP (ADD-PATH)', url: REFS.rfc7911 }
    ]
  });

  // =========================================================================
  // 9. ms5d2c-dr-matrix-17-to-23
  // =========================================================================
  addTopic(cisco, CAT, SUB_DR, {
    id: 'ms5d2c-dr-matrix-17-to-23',
    title: 'Multi-Site Failure Cases #17–#23 (Total DC-ALPHA Loss, DR-GAMMA Cold Failover, Split-Brain VLAN & Sync Storage Stalls)',
    level: 'Principal',
    studyTime: '3.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Analyze Multi-Site Failure Cases #17 through #23 covering catastrophic DC-ALPHA utility loss, regional DR-GAMMA cold activation, stretched L2VNI split-brain collisions, synchronous storage I/O stalls, ND-CLUSTER-01 management outages, OT-WMS PLC timeouts, and TENANT-SHARED auth isolation.',
    tags: ['Failure Matrix', 'Site Loss', 'DR-GAMMA', 'Split-Brain', 'SRDF/S', 'NDFC', 'OT-WMS', 'Cases 17-23'],
    overview: 'Catastrophic site-level and cross-layer failures force EuroForge beyond automated packet rerouting into full **Disaster Recovery orchestration**. Cases `#17` through `#23` dissect seven high-severity scenarios: complete `DC-ALPHA` power/cooling collapse; dual-metro outage forcing cold activation of `DR-GAMMA` (Site 300); active split-brain collision on stretched `L2VNI 30110`; synchronous `SRDF/S` storage stalls freezing `TENANT-ERP` despite green DCI ports; total loss of `ND-CLUSTER-01` during an active failover; industrial `TENANT-OT-WMS` PLC scan-cycle breaches under 28 ms DR reroute; and `TENANT-SHARED` AD/DNS/KMS isolation leaving healthy L3 servers unable to authenticate or decrypt.',
    keyConcepts: [
      { term: 'Site-Loss vs Regional-Loss Escalation Thresholds', detail: 'Losing `DC-ALPHA` shifts live load to hot `DC-BETA` (`SRDF/S` RPO = 0, minutes RTO). Losing both metro facilities forces cold/pilot-light activation of `DR-GAMMA` (`SRDF/A` non-zero RPO, 45–120+ min RTO).' },
      { term: 'Control Plane Survives NDFC Outage (Headless Resilience)', detail: 'If `ND-CLUSTER-01` dies during an incident, Nexus 9000 VXLAN EVPN fabrics continue forwarding and converging normally—but operators must drop safely to disciplined CLI/Git-backup runbooks without causing future NDFC config drift.' },
      { term: 'Industrial OT-WMS Real-Time Timing Sensitivity', detail: 'Unlike web apps that tolerate 30–100 ms RTT, `TENANT-OT-WMS` PLC/AGV loops often enforce 10–20 ms watchdog timeouts; rerouting a warehouse plant across 28 ms `DR-GAMMA` WAN breaks deterministic automation unless local site edge survivability exists.' },
      { term: 'Shared-Services Decoupling (TENANT-SHARED)', detail: 'Every recovery site (`DC-BETA` and `DR-GAMMA`) MUST host local read/write-capable AD/DNS/NTP/KMS/OCSP replicas inside `TENANT-SHARED` (`L3VNI 50300`) so `TENANT-ERP` never depends on a dead site for authentication.' }
    ],
    architectureDetails: [
      {
        term: 'Multi-Site Failure Case #17: Total DC-ALPHA Power & Cooling Loss (Site 100 Down)',
        title: 'Multi-Site Failure Case #17: Total DC-ALPHA Power & Cooling Loss (Site 100 Down)',
        detail: `**Starting conditions:** \`DC-ALPHA\` primary for \`TENANT-ERP\`; \`DC-BETA\` hot standby with \`SRDF/S\` \`Synchronized\`; \`DR-GAMMA\` witness online.
**Failed component:** Catastrophic utility + generator ATS failure at \`DC-ALPHA\` (total site power loss).
**Failure sequence:** All \`DC-ALPHA\` Spines, Leaves, \`ALPHA-BGW-1/2\`, \`FW-ALPHA-HA\`, and \`ARRAY-ALPHA-01\` go dark -> \`ISN-RS-1/2\` BFD drops AS \`65100\` -> \`DC-BETA\` wins \`DR-GAMMA\` quorum witness lease -> Storage breaks/promotes \`ARRAY-BETA-01\` R/W -> DB promotes -> ADC/RHI + GSLB shift to \`10.200.50.x\`.
**Scope:** Complete loss of Site 100 (\`DC-ALPHA\`); \`DC-BETA\` and \`DR-GAMMA\` unaffected.
**Expected control-plane behavior:** \`ISN-RS-1/2\` purge all \`10.100.x.x\` EVPN Type-2/Type-5 routes and \`10.100.255.100/32\` within < 2s; \`DC-BETA\` retains local routes and injects active \`TENANT-ERP\` VIPs.
**Expected forwarding impact:** Transient interruption during BFD + DB promotion + GSLB TTL expiry (5–15 min total business RTO; ~2s network convergence).
**Business impact:** Brief ERP transaction pause; zero committed data loss (\`RPO = 0\`) if \`SRDF/S\` was healthy prior to outage.
**Diagnostic evidence:** Out-of-band BMS/UPS telemetry confirms \`DC-ALPHA\` dark; \`show bgp l2vpn evpn summary\` on \`BETA-BGW-1\` shows zero AS \`65100\` prefixes; \`DR-GAMMA\` witness shows \`DC-BETA\` lease owner.
**Recovery procedure:** Execute Hot DR checklist in \`DC-BETA\`; verify \`FW-BETA-HA\` clean sessions; monitor \`DC-BETA -> DR-GAMMA\` async replication; hold \`DC-ALPHA\` isolated on eventual power return until reverse sync completes.
**Remaining uncertainty:** Uncommitted in-flight HTTP transactions at the exact millisecond of power loss require client retry; check ERP idempotency logs.
**Acceptance tests:** (1) Synthetic \`TENANT-ERP\` write/commit passes in \`DC-BETA\`; (2) \`TENANT-OT-WMS\` plants connected to \`10.200.50.x\`; (3) Zero \`non-syn\` drops on \`FW-BETA-HA\`.`
      },
      {
        term: 'Multi-Site Failure Case #18: Regional Dual-Site Outage Requiring DR-GAMMA Cold/Pilot-Light Failover',
        title: 'Multi-Site Failure Case #18: Regional Dual-Site Outage Requiring DR-GAMMA Cold/Pilot-Light Failover',
        detail: `**Starting conditions:** Regional metro grid outage or fiber corridor disaster takes out BOTH \`DC-ALPHA\` and \`DC-BETA\`; \`DR-GAMMA\` (Site 300, AS \`65300\`) holds async \`SRDF/A\` snapshots (10-minute RPO) and cold/pilot-light compute.
**Failed component:** Simultaneous loss of Sites 100 and 200.
**Failure sequence:** \`ISN-RS-1/2\` lose all AS \`65100\` and \`65200\` peers -> Executive DR declaration gate triggered -> Storage clones/promotes latest consistent \`SRDF/A\` snapshot on \`ARRAY-GAMMA-01\` -> \`TENANT-SHARED\` AD/KMS verified -> Cold ERP/OT-WMS compute powered on -> \`GAMMA-BGW-1/2\` lift Type-5 export filter -> GSLB steers global clients to \`10.30.50.x\`.
**Scope:** Full regional failover to \`DR-GAMMA\` (Site 300).
**Expected control-plane behavior:** \`GAMMA-BGW-1/2\` remove \`RM-DR-SUPPRESS\` outbound filter and advertise \`TENANT-ERP\`, \`TENANT-OT-WMS\`, and \`TENANT-SHARED\` Type-5 prefixes into \`AS 65000\` / WAN.
**Expected forwarding impact:** Network paths converge in seconds once enabled; overall cold DR RTO is 45–120 minutes due to storage mount, OS boot, and DB crash recovery.
**Business impact:** Non-zero data loss equal to last clean \`SRDF/A\` cycle (e.g., 5–15 min RPO) plus 1–2h downtime; requires business order reconciliation.
**Diagnostic evidence:** \`show bgp l2vpn evpn route-type 5\` on \`GAMMA-BGW-1\` confirms Site 300 Type-5 routes exported; \`ARRAY-GAMMA-01\` shows \`Read-Write\` snapshot mounted.
**Recovery procedure:** Follow 6-stage Cold DR runbook strictly in order (\`Storage -> Shared Services -> FW-GAMMA-HA -> App/DB -> Network VIPs -> GSLB\`); engage DBA reconciliation for the RPO delta window.
**Remaining uncertainty:** Bandwidth on \`DR-GAMMA\` WAN/ISN (28 ms RTT) may bottleneck all European plants simultaneously; monitor QoS and TCP windows.
**Acceptance tests:** (1) Full ERP order + warehouse pick committed in \`DR-GAMMA\`; (2) Remote plant IPSec/MPLS tunnels active to Site 300; (3) Backup snapshots initialized in Site 300.`
      },
      {
        term: 'Multi-Site Failure Case #19: Split-Brain on Stretched L2VNI 30110 (Dual-Active ERP App & DB)',
        title: 'Multi-Site Failure Case #19: Split-Brain on Stretched L2VNI 30110 (Dual-Active ERP App & DB)',
        detail: `**Starting conditions:** \`TENANT-ERP\` app tier stretched across \`L2VNI 30110\`; dual-DCI cut isolates \`DC-ALPHA\` and \`DC-BETA\`; automated failover script lacks witness check and wrongly promotes \`DC-BETA\` while \`DC-ALPHA\` stays online.
**Failed component:** Broken fencing interlock during total DCI partition.
**Failure sequence:** \`DC-ALPHA\` and \`DC-BETA\` both accept client ERP writes for 25 minutes -> \`DCI-CARRIER-A\` repairs -> Both sites suddenly re-peer EVPN Type-2 -> Identical Anycast/VIP MACs collide across \`L2VNI 30110\`, triggering NX-OS duplicate-MAC freeze while both DBs hold divergent ledgers!
**Scope:** Severe logical + L2 control-plane corruption across \`TENANT-ERP\` in Sites 100 and 200.
**Expected control-plane behavior:** NX-OS detects excessive MAC mobility across \`10.100.255.100\` and \`10.200.255.200\` and freezes duplicate MACs (\`L2FM\` syslog alert); both site Border Leaves advertise conflicting prefixes.
**Expected forwarding impact:** Intermittent blackholing of colliding VIP/VM MACs; surviving flows hit whichever site DB happens to be closer.
**Business impact:** **Worst-case scenario**—conflicting inventory and financial writes require emergency freeze and manual DBA forensic merge/rollback.
**Diagnostic evidence:** \`show system internal l2fm event-history errors\` and \`show bgp l2vpn evpn route-type 2\` show duplicate MAC freeze; DB transaction IDs/logs show divergent timelines.
**Recovery procedure:** Immediately fence \`DC-ALPHA\` WAN VIPs and shut down duplicate \`DC-ALPHA\` app/DB instances; leave \`DC-BETA\` authoritative; clear frozen MACs (\`clear l2route evpn mac-ip\`); run DBA conflict extraction from \`DC-ALPHA\` offline volume before reverse-resyncing.
**Remaining uncertainty:** Automated DB merge is rarely 100% lossless—business reconciliation of the 25-minute split window is mandatory.
**Acceptance tests:** (1) Zero duplicate MAC alerts in NX-OS; (2) Single authoritative R/W DB verified; (3) Witness fencing script patched and tested.`
      },
      {
        term: 'Multi-Site Failure Case #20: Synchronous Storage Replication Stall (SRDF/S Latency > 8 ms)',
        title: 'Multi-Site Failure Case #20: Synchronous Storage Replication Stall (SRDF/S Latency > 8 ms)',
        detail: `**Starting conditions:** \`ARRAY-ALPHA-01 <-> ARRAY-BETA-01\` running \`SRDF/S\` over \`DCI-CARRIER-A/B\` (normally 2.8–3.4 ms RTT).
**Failed component:** Carrier optical protection switch reroutes \`DCI-CARRIER-B\` over an alternate 1,400 km regional ring (14 ms RTT) while \`DCI-CARRIER-A\` is down for maintenance.
**Failure sequence:** Network interfaces stay 100% Up with 0% packet loss -> RTT rises from 3.4 ms to 14 ms -> Every synchronous SCSI write from \`TENANT-ERP\` takes +14 ms -> Storage write queues fill -> \`ARRAY-ALPHA-01\` stalls or suspends \`SRDF/S\` to protect host I/O!
**Scope:** Storage & \`TENANT-ERP\` write I/O across \`DC-ALPHA\`; network dashboards show green links and zero drops.
**Expected control-plane behavior:** Zero BGP/OSPF/BFD flaps because 14 ms is well within BFD 150 ms timers.
**Expected forwarding impact:** Nominal steady-state packet delivery; only serialization/propagation latency increased by +10.6 ms.
**Business impact:** ERP batch jobs and order commits grind to a halt or crash on storage I/O timeout despite "healthy" DCI links.
**Diagnostic evidence:** \`ping 10.200.255.200\` shows \`avg rtt = 14.2 ms\` (up from 3.4 ms baseline); \`ARRAY-ALPHA-01\` shows \`RDF Response Time > 10ms\` / \`Write Pending > 80%\`.
**Recovery procedure:** Immediately switch \`SRDF/S\` to \`SRDF/A\` (async) temporarily to unblock production ERP write I/O, OR expedite Carrier A restoration; enforce carrier SLA contract banning stealth optical re-routes > 5 ms RTT without notice.
**Remaining uncertainty:** While in temporary \`SRDF/A\`, \`DC-ALPHA <-> DC-BETA\` RPO shifts from 0 to async cycle seconds until 2.8 ms optical path returns.
**Acceptance tests:** (1) ERP write commit latency < 3 ms; (2) Continuous IP-SLA RTT probe monitors DCI path at 1-second granularity with 5 ms alert threshold.`
      },
      {
        term: 'Multi-Site Failure Case #21: ND-CLUSTER-01 Management Plane Loss During Active DCI Failover',
        title: 'Multi-Site Failure Case #21: ND-CLUSTER-01 Management Plane Loss During Active DCI Failover',
        detail: `**Starting conditions:** \`ND-CLUSTER-01\` (3-node Nexus Dashboard / NDFC) resides in \`DC-ALPHA\` management VRF (\`10.100.240.11-13\`); active DR incident hits \`DC-ALPHA\`.
**Failed component:** \`ND-CLUSTER-01\` goes completely offline along with \`DC-ALPHA\`, leaving operators without NDFC GUI during \`DC-BETA\` / \`DR-GAMMA\` failover.
**Failure sequence:** \`DC-ALPHA\` power fails -> \`ND-CLUSTER-01\` unreachable -> Nexus 9000 data plane and BGP EVPN Multi-Site continue operating **autonomously (headless)** -> Operators must execute DR Type-5/RHI adjustments via direct out-of-band SSH/console CLI on \`BETA-BGW-1/2\` and \`GAMMA-BGW-1/2\`.
**Scope:** Management/orchestration plane only; zero direct forwarding impact on live switches.
**Expected control-plane behavior:** NX-OS BGP, OSPF, vPC, and NVE VXLAN run locally in switch control planes completely independent of \`ND-CLUSTER-01\`.
**Expected forwarding impact:** Zero direct packet loss from losing NDFC; risk arises only if operators cannot locate offline runbooks or push conflicting CLI edits.
**Business impact:** Slower DR execution if team relies solely on NDFC GUI; high risk of config-drift overwrite when \`ND-CLUSTER-01\` eventually recovers.
**Diagnostic evidence:** \`ND-CLUSTER-01\` UI unreachable; direct OOB SSH to \`BETA-BGW-1\` works; \`show bgp l2vpn evpn summary\` confirms switch control planes healthy.
**Recovery procedure:** Execute pre-staged offline CLI DR snippets from Git/jump-host mirror; record every CLI diff; when \`ND-CLUSTER-01\` recovers (or restores from standby in \`DC-BETA\`), run **Preview / Out-of-Sync Audit** before any deploy!
**Remaining uncertainty:** Any telemetry/flow-analytics history stored solely on \`ND-CLUSTER-01\` during the outage is lost unless streamed to external syslog/Prometheus.
**Acceptance tests:** (1) Confirm headless NX-OS CLI DR runbooks tested quarterly without NDFC; (2) Deploy 1 node or standby NDFC cluster in \`DC-BETA\`/\`DR-GAMMA\`.`
      },
      {
        term: 'Multi-Site Failure Case #22: TENANT-OT-WMS PLC Watchdog Timeout Under 28 ms DR-GAMMA Reroute',
        title: 'Multi-Site Failure Case #22: TENANT-OT-WMS PLC Watchdog Timeout Under 28 ms DR-GAMMA Reroute',
        detail: `**Starting conditions:** Automated warehouse cranes and barcode sorters in \`TENANT-OT-WMS\` communicate over WAN to \`DC-ALPHA\` (4 ms local plant RTT) with 20 ms PLC keepalive watchdogs.
**Failed component:** Regional failover moves \`TENANT-OT-WMS\` controller server to \`DR-GAMMA\` (28 ms WAN RTT = 32 ms total end-to-end RTT).
**Failure sequence:** Network paths to \`DR-GAMMA\` are 100% Up with clean optical/underlay counters -> Total RTT (32 ms) exceeds PLC 20 ms industrial cycle watchdog -> Automated conveyors halt into safe-stop state every 30 seconds!
**Scope:** \`TENANT-OT-WMS\` real-time industrial plant operations across European warehouses.
**Expected control-plane behavior:** BGP EVPN, \`GAMMA-BGW-1/2\`, and \`FW-GAMMA-HA\` operate cleanly with 0% loss.
**Expected forwarding impact:** Clean packet delivery, yet speed-of-light distance (28 ms RTT) violates real-time OT timing budget.
**Business impact:** Physical warehouse shipping halts even though IT declares "DR network & server 100% green".
**Diagnostic evidence:** \`ping vrf TENANT-OT-WMS\` from plant edge to \`DR-GAMMA\` reads \`32.4 ms\` steady; PLC diagnostics log \`Cyclic Watchdog Timeout (>20ms)\`.
**Recovery procedure:** Keep local edge WMS buffer/PLC supervisory nodes on-premise at plants (store-and-forward edge survivability), OR relax non-safety middleware timers during \`DR-GAMMA\` emergency operation while prioritizing \`DC-ALPHA/BETA\` metro restoration.
**Remaining uncertainty:** Safety-rated industrial E-stop/PLC interlocks must NEVER have timers stretched blindly without OT safety engineering approval.
**Acceptance tests:** (1) Edge local-survivability mode processes pallet scans offline from central ERP; (2) Real-time PLC loop stays < 10 ms locally.`
      },
      {
        term: 'Multi-Site Failure Case #23: TENANT-SHARED AD/DNS/KMS Site Isolation Blocking Healthy L3 Apps',
        title: 'Multi-Site Failure Case #23: TENANT-SHARED AD/DNS/KMS Site Isolation Blocking Healthy L3 Apps',
        detail: `**Starting conditions:** \`TENANT-ERP\` and \`TENANT-OT-WMS\` rely on \`TENANT-SHARED\` (\`L3VNI 50300\`) for Active Directory, Kerberos, OCSP/CRL, and KMIP storage/DB encryption keys.
**Failed component:** \`DC-ALPHA\` goes down; \`DC-BETA\` has healthy ERP app/DB VMs and Type-5 routing, EXCEPT \`DC-BETA\` lacks an active local KMS key-replica and its AD domain controller holds stale FSMO/DNS zones.
**Failure sequence:** \`DC-BETA\` ERP nodes attempt encrypted tablespace unlock via KMIP (\`TCP 5696\`) and user Kerberos auth -> Requests route via \`TENANT-SHARED\` toward dead \`10.100.30.x\` (or hit un-synced local read-only DC) -> DB refuses encrypted volume mount and logins fail 100%.
**Scope:** Shared-services dependency plane across \`TENANT-SHARED\`, blocking \`TENANT-ERP\` and \`TENANT-OT-WMS\` simultaneously.
**Expected control-plane behavior:** \`BETA-BGW-1/2\` show healthy \`L3VNI 50300\` and clean route-leaking into \`TENANT-ERP\`; \`10.200.30.0/24\` is reachable at Layer 3.
**Expected forwarding impact:** Zero packet drops to \`10.200.30.x\`; TCP connections to dead \`10.100.30.x\` fail or local KMS returns \`Key-Not-Synced\`.
**Business impact:** Total inability to boot encrypted databases or authenticate operators during DR despite intact L3 fabric.
**Diagnostic evidence:** \`show ip route vrf TENANT-ERP\` shows \`10.100.30.0/24\` absent (or stale static route pointing nowhere) while \`KMS\`/\`LDAPS\` app logs show \`Connection Refused / Key Unwrap Failed\`.
**Recovery procedure:** Deploy clustered multi-master KMS nodes and writable AD/DNS/OCSP replicas natively in \`DC-ALPHA\`, \`DC-BETA\`, and \`DR-GAMMA\`, use local-preference route-leak steering (\`RM-ERP-IMPORT-SHARED\`) per site, and validate KMS/AD failover with \`DC-ALPHA\` blocked in quarterly drills.
**Remaining uncertainty:** Verify HSM/KMS license & key-replication frequency so newly rotated DB keys reach \`DR-GAMMA\` immediately on rotation.
**Acceptance tests:** (1) With \`DC-ALPHA\` isolated, \`TENANT-ERP\` DB unwraps KMS key and authenticates fresh Kerberos user via \`DC-BETA\`/\`DR-GAMMA\` \`TENANT-SHARED\`.`
      },
      {
        term: 'Precondition & Risk Warning',
        title: 'Precondition & Risk Warning',
        detail: 'Never deploy EuroForge `DR-GAMMA` without locally replicated `TENANT-SHARED` AD/DNS/OCSP/KMS services and offline CLI DR runbooks independent of `ND-CLUSTER-01`, and never allow `SRDF/S` to stay in synchronous mode over rerouted > 8 ms RTT optical paths.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Before activating `DR-GAMMA` Type-5 routes or altering `TENANT-SHARED` route-leaking (`RM-ERP-IMPORT-SHARED`), take `checkpoint pre-site-failover` on target BGWs and confirm storage snapshot consistency. Roll back network advertisements atomically via `route-map RM-DR-SUPPRESS` / `rollback running-config checkpoint pre-site-failover` before any unverified traffic shifts.'
      }
    ],
    cliConfigs: [
      {
        title: 'Verify Headless BGP EVPN & Site Withdrawal During DC-ALPHA Loss on BETA-BGW-1 (Simulated evidence)',
        label: 'Verify Headless BGP EVPN & Site Withdrawal During DC-ALPHA Loss on BETA-BGW-1 (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (BETA-BGW-1) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Confirm Site 100 withdrawal, Site 200 local Type-5/TENANT-SHARED health, and zero MAC freeze
show bgp l2vpn evpn summary
show bgp l2vpn evpn route-type 5 vrf TENANT-ERP
show ip route vrf TENANT-SHARED
show system internal l2fm event-history errors`
      },
      {
        title: 'Lift DR-GAMMA Outbound Type-5 Suppression Gate During Regional Cold Failover (Simulated evidence)',
        label: 'Lift DR-GAMMA Outbound Type-5 Suppression Gate During Regional Cold Failover (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (GAMMA-BGW-1 AS 65300) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Executed ONLY after Storage ARRAY-GAMMA-01 RW promotion + TENANT-SHARED + FW-GAMMA-HA checks pass
checkpoint pre-gamma-cold-activate
configure terminal
  ip prefix-list PL-GAMMA-ERP-VIPS seq 10 permit 10.30.50.0/24
  ip prefix-list PL-GAMMA-OT-VIPS seq 10 permit 10.30.60.0/24
  route-map RM-GAMMA-ISN-EXPORT permit 10
    match ip address prefix-list PL-GAMMA-ERP-VIPS
  route-map RM-GAMMA-ISN-EXPORT permit 20
    match ip address prefix-list PL-GAMMA-OT-VIPS
  router bgp 65300
    neighbor 10.250.0.11
      address-family l2vpn evpn
        route-map RM-GAMMA-ISN-EXPORT out`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): On `DC-ALPHA` loss, `BETA-BGW-1` verifies AS `65100` purge and local `TENANT-SHARED` reachability autonomously even if `ND-CLUSTER-01` is offline; on regional failover, `GAMMA-BGW-1` activates `RM-GAMMA-ISN-EXPORT` only after storage, KMS/AD, and `FW-GAMMA-HA` gates pass.',
    comparisonTable: {
      title: 'Failure Cases #17–#23 Summary: Trigger, RPO/RTO & Primary Non-Network Gate',
      headers: ['Case #', 'Disaster / Fault', 'Expected RPO / RTO', 'Network Behavior', 'Critical Non-Network Gate'],
      rows: [
        ['#17', 'Total DC-ALPHA Loss', 'RPO 0 / RTO 5-15m', 'AS 65100 purged < 2s', 'DR-GAMMA witness + ARRAY-BETA-01 RW'],
        ['#18', 'Dual Metro -> DR-GAMMA', 'RPO 5-15m / RTO 45-120m', 'Site 300 Type-5 lifted', 'SRDF/A snapshot mount + Cold boot'],
        ['#19', 'Stretched L2VNI Split-Brain', 'Divergent write risk!', 'Duplicate MAC freeze', 'Immediate fence + DBA ledger merge'],
        ['#20', 'Sync SRDF/S > 8 ms Stall', 'RPO 0 -> temp Async', '0% loss, 14 ms RTT', 'Array switch to SRDF/A to save ERP IO'],
        ['#21', 'ND-CLUSTER-01 Outage', 'None directly', 'Switches run headless', 'Offline CLI runbooks + Diff before sync'],
        ['#22', 'OT-WMS PLC Timeout (28 ms)', 'N/A (timing breach)', '0% loss, 32 ms RTT', 'Plant edge local-survivability mode'],
        ['#23', 'TENANT-SHARED Auth/KMS', 'None directly', 'L3VNI 50300 Up', 'Local AD/OCSP/KMS replicas in every DC']
      ]
    },
    troubleshooting: [
      {
        symptom: 'ND-CLUSTER-01 is offline during a DC-ALPHA outage and operators are unsure if BETA-BGW-1 can still forward or accept CLI failover edits',
        causes: [
          'Misconception that NDFC acts as an in-band SDN controller required for forwarding.'
        ],
        resolution: [
          'Verify switch control planes directly over OOB SSH (`show bgp l2vpn evpn summary`)—NX-OS switches operate 100% autonomously without NDFC (Case #21).',
          'Apply pre-staged CLI DR templates and log every change so NDFC intent can be reconciled before re-syncing.'
        ]
      },
      {
        symptom: 'TENANT-ERP batch jobs stall in DC-ALPHA while every DCI link shows Up, 0% packet loss, and zero CRC errors',
        causes: [
          'Carrier optical reroute increased DCI RTT from 3.4 ms to 14 ms, breaching `SRDF/S` synchronous write-ack latency budget (Case #20).'
        ],
        resolution: [
          'Measure live DCI RTT (`ping ... count 50`) and check storage array RDF response time.',
          'Temporarily transition `SRDF/S` to `SRDF/A` to restore ERP write latency until the < 5 ms optical path is restored.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Executing Multi-Site Failure Matrix Cases #17–#23 Orchestration',
      objectives: [
        'Sequence regional Cold DR activation on `DR-GAMMA` without causing premature VIP attraction',
        'Design `TENANT-SHARED` KMS/AD local-survivability and `OT-WMS` edge autonomy'
      ],
      steps: [
        'Trace the exact step sequence for Case #18 (`DR-GAMMA` cold failover) and identify why `RM-GAMMA-ISN-EXPORT` stays blocked until Step 5.',
        'Explain why Case #20 (`14 ms` optical reroute) breaks `TENANT-ERP` while BFD and EVPN remain 100% healthy.',
        'Specify what happens to `DC-BETA` switching if `ND-CLUSTER-01` dies mid-incident (Case #21) and how you prevent config overwrite when it returns.'
      ]
    },
    interviewQA: [
      { q: 'If ND-CLUSTER-01 (Nexus Dashboard / NDFC) crashes during a DC-ALPHA outage, does VXLAN EVPN packet forwarding in DC-BETA stop?', a: 'B1-B2: No—switches run BGP EVPN and VXLAN locally, so forwarding continues normally even when NDFC is offline. Senior Detail: In Case #21, NDFC is an out-of-band management/automation plane, not an in-band forwarding controller. `BETA-BGW-1/2` and `DC-BETA` Leaves keep running BGP, OSPF, vPC, and NVE independently. The real operational risk is human: operators must use pre-validated offline CLI runbooks and reconcile `ND-CLUSTER-01` `Preview/Diff` before pushing templates after recovery. Follow-up: Where should `ND-CLUSTER-01` standby/witness live? Across separate fault domains (`DC-BETA`/`DR-GAMMA`).', difficulty: 'Foundation' },
      { q: 'Why does a warehouse PLC/conveyor system in TENANT-OT-WMS fail during a clean DR-GAMMA failover even with 0% packet loss?', a: 'B1-B2: Speed-of-light distance adds ~28-32 ms round-trip delay to DR-GAMMA, breaking strict 20 ms PLC watchdog timers. Senior Detail: In Case #22, `DR-GAMMA` sits ~2,800 km away. Even a flawless network cannot beat fiber propagation physics (~5 us/km one-way). Real-time OT scan loops timed for 4 ms metro RTT hit watchdog faults at 32 ms RTT. Follow-up: How do you solve this architecturally? Deploy local store-and-forward edge WMS survivability servers at each warehouse plant.', difficulty: 'Intermediate' },
      { q: 'How do you remediate Case #20 when an undisclosed carrier optical protection switch pushes DCI RTT from 3.4 ms to 14 ms and freezes TENANT-ERP?', a: 'B1-B2: Temporarily switch synchronous storage replication to asynchronous mode so ERP writes stop waiting on the slow fiber, then fix the optical path. Senior Detail: At 14 ms RTT, `SRDF/S` adds 14 ms to every sequential DB write, exhausting array write-pending caches while network counters stay 100% drop-free. Switching `ARRAY-ALPHA-01` temporarily to `SRDF/A` decouples local write latency from DCI RTT, restoring ERP throughput immediately at the trade-off of temporary non-zero async RPO. Follow-up: How do you detect stealth optical reroutes automatically? Continuous 1-second IP-SLA RTT alerting above 5 ms.', difficulty: 'Senior' },
      { q: 'During Case #23, DC-BETA has clean Type-5 routes and local DB promotion succeeds, yet encrypted ERP tablespaces fail to mount. What happened in TENANT-SHARED?', a: 'B1-B2: The KMS encryption key server or AD/OCSP authentication service in `TENANT-SHARED` was missing locally or still pointed to dead DC-ALPHA. Senior Detail: Databases using Transparent Data Encryption (TDE) via KMIP (`TCP 5696`) and apps requiring Kerberos/LDAPS/OCSP depend on `TENANT-SHARED` (`L3VNI 50300`). If `DC-BETA` lacks a synced KMS node, or if `RM-ERP-IMPORT-SHARED` prefers a stale `DC-ALPHA` prefix over `10.200.30.0/24`, L3 pings to `10.200.30.x` pass while key unwrapping fails. Follow-up: How do you test this quarterly? Run DR drills with `DC-ALPHA` completely blackholed from `DC-BETA` and `DR-GAMMA`.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus Dashboard Fabric Controller (NDFC) Configuration Guide 12.x', url: REFS.ndfcGuide12 },
      { label: 'Dell PowerMax SRDF/Metro & SRDF/A Best Practices', url: REFS.dellSrdfMetro },
      { label: 'Cisco VXLAN EVPN Multi-Site Design & Deployment White Paper', url: REFS.ciscoMultiSiteWP }
    ]
  });

  // =========================================================================
  // 10. ms5d2c-dr-matrix-24-to-30
  // =========================================================================
  addTopic(cisco, CAT, SUB_DR, {
    id: 'ms5d2c-dr-matrix-24-to-30',
    title: 'Multi-Site Failure Cases #24–#30 (GSLB Split Answer, Non-Synced NGFW, Backup Storm & Controlled Failback)',
    level: 'Principal',
    studyTime: '3.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Complete the 30-case EuroForge Failure Matrix (#24–#30) covering GSLB split-answers, non-synced stateful NGFW failovers, async backup window saturation, premature failback overwrites, BGW delay-restore race conditions, NDFC out-of-sync overwrites, and full controlled failback acceptance.',
    tags: ['Failure Matrix', 'GSLB', 'Stateful NGFW', 'Backup Storm', 'Failback', 'NDFC Drift', 'Cases 24-30'],
    overview: 'The final seven cases (`#24` through `#30`) capture the operational edge cases that turn partial incidents into prolonged outages—and define how EuroForge executes **controlled failback** from `DC-BETA` back to `DC-ALPHA`. Even after core fabric and storage teams declare victory, **GSLB split-answers** and long client TTLs pin users to dead VIPs; **non-synced stateful NGFW failovers** silently drop surviving TCP flows; **async catch-up backup storms** saturate `DCI-CARRIER-B` toward `DR-GAMMA`; **premature failback** overwrites hours of DR transactions; **BGW `delay-restore` expiry** triggers transient blackholing during recovery; and **NDFC out-of-sync re-deploys** erase emergency route-maps. Case `#30` synthesizes the complete zero-data-loss failback gate.',
    keyConcepts: [
      { term: 'GSLB Split-Horizon & Resolver TTL Pinning', detail: 'When two GSLB controllers lose sync or poll via different WAN paths, half of EuroForge plants resolve `10.100.50.10` (`DC-ALPHA`) while the other half resolve `10.200.50.10` (`DC-BETA`), driving asymmetric or dead-site failures long after failover.' },
      { term: 'Async Catch-Up Storms & Backup Window Exhaustion', detail: 'When an async replication link to `DR-GAMMA` recovers after a 2-hour outage, accumulated delta-sets saturate unshaped DCI queues, starving BGP EVPN Keepalives and spiking latency unless capped by QoS policing/shaping.' },
      { term: 'Controlled Failback Staging (Maintenance Hold)', detail: 'Recovered `DC-ALPHA` must boot into an isolated maintenance plane (`graceful-shutdown` + `RM-EVPN-FAILBACK-HOLD` + GSLB disabled) until `ARRAY-BETA-01 -> ARRAY-ALPHA-01` reverse sync reaches `Synchronized`.' },
      { term: 'NDFC Intent Reconciliation Before Re-Sync', detail: 'Never let `ND-CLUSTER-01` push configs onto `BETA-BGW-1/2` or `ALPHA-BGW-1/2` post-incident without reviewing `Config Preview` and preserving emergency DR policies.' }
    ],
    architectureDetails: [
      {
        term: 'Multi-Site Failure Case #24: GSLB Split-Answer / Stale Resolver TTL Pinning Clients to Dead DC-ALPHA',
        title: 'Multi-Site Failure Case #24: GSLB Split-Answer / Stale Resolver TTL Pinning Clients to Dead DC-ALPHA',
        detail: `**Starting conditions:** \`DC-ALPHA\` offline; \`DC-BETA\` promoted primary for \`TENANT-ERP\`; GSLB active-active controller pair (\`GSLB-ALPHA\`, \`GSLB-BETA\`) with 15s TTL configured.
**Failed component:** Branch DNS forwarders override TTL to 900s minimum floor, OR surviving external GSLB node caches stale \`DC-ALPHA\` state while Java ERP clients hold \`networkaddress.cache.ttl=-1\`.
**Failure sequence:** \`DC-BETA\` VIP \`10.200.50.10\` is healthy -> 35% of remote plants still receive/cache \`10.100.50.10\` -> Clients send SYNs into blackholed \`DC-ALPHA\` IP and report \`TENANT-ERP\` down!
**Scope:** Client DNS resolution plane across remote branches and middleware tiers.
**Expected control-plane behavior:** EVPN routing and \`BETA-BGW-1/2\` are 100% healthy; GSLB logs show \`DC-BETA\` returned to direct queries while branch forwarders serve stale cached records.
**Expected forwarding impact:** Packets sent to \`10.100.50.10\` drop at WAN edge (ICMP Host/Net Unreachable) because \`DC-ALPHA\` withdrew Type-5 routes.
**Business impact:** Partial regional plant blackout for 15+ minutes (or until JVM restart) despite healthy DR site.
**Diagnostic evidence:** Client \`nslookup erp.euroforge.internal\` returns \`10.100.50.10\` while direct query to \`GSLB-BETA\` returns \`10.200.50.10\`.
**Recovery procedure:** Flush branch DNS forwarder caches, bounce stuck JVM app pools (or apply \`networkaddress.cache.ttl=15\`), and migrate tier-1 VIPs to BGP Anycast RHI where feasible.
**Remaining uncertainty:** Unmanaged partner/remote client OS caches cannot be flushed remotely—communicate DNS TTL standards to partner gateways.
**Acceptance tests:** (1) Plant \`nslookup\` resolves \`10.200.50.10\` across all regions; (2) Zero SYNs hitting \`10.100.50.10\` at WAN routers.`
      },
      {
        term: 'Multi-Site Failure Case #25: Stateful FW-BETA-HA Non-Synced Failover Dropping Mid-Stream Flows',
        title: 'Multi-Site Failure Case #25: Stateful FW-BETA-HA Non-Synced Failover Dropping Mid-Stream Flows',
        detail: `**Starting conditions:** \`TENANT-OT-WMS\` scanners hold persistent TCP sockets through \`FW-ALPHA-HA\`; partial failover shifts site routing to \`DC-BETA\` (\`FW-BETA-HA\`).
**Failed component:** Independent NGFW clusters (\`FW-ALPHA-HA\` and \`FW-BETA-HA\`) lack cross-DC state synchronization.
**Failure sequence:** Routing converges to \`DC-BETA\` in 2 seconds -> Scanners transmit existing TCP \`PSH/ACK\` frames on open sockets -> \`FW-BETA-HA\` checks session table, finds zero matching \`SYN\` state, and silently drops packets -> Scanners hang for 10+ minutes waiting on TCP RTO backoff!
**Scope:** Existing long-lived TCP connections across \`TENANT-OT-WMS\` and \`TENANT-ERP\`; newly opened connections succeed immediately.
**Expected control-plane behavior:** BGP EVPN and \`FW-BETA-HA\` routing tables are clean and loop-free.
**Expected forwarding impact:** New TCP \`SYN\` flows pass 100%; pre-existing mid-stream sockets drop at \`FW-BETA-HA\` ingress.
**Business impact:** Warehouse RF guns freeze mid-pick, forcing floor operators to hard-reboot scanners.
**Diagnostic evidence:** \`FW-BETA-HA\` security logs show \`drop tcp-non-syn\` for scanner source IPs; packet capture shows \`PSH/ACK\` arriving without preceding \`SYN\`.
**Recovery procedure:** Configure \`FW-BETA-HA\` to emit explicit \`TCP RST\` on unknown non-SYN sessions (or trigger automated scanner reconnect wave) so clients immediately open fresh \`SYN\` sessions instead of hanging on silent drops.
**Remaining uncertainty:** Sending TCP RST on unknown flows has minor recon/scan surface considerations—scope strictly to internal \`TENANT-OT-WMS\` / \`TENANT-ERP\` zones.
**Acceptance tests:** (1) Simulate failover with open scanner socket; (2) Confirm client reconnects via fresh \`SYN\` in < 5 seconds.`
      },
      {
        term: 'Multi-Site Failure Case #26: Async Replication Backup Window Exhaustion & Catch-Up Storm to DR-GAMMA',
        title: 'Multi-Site Failure Case #26: Async Replication Backup Window Exhaustion & Catch-Up Storm to DR-GAMMA',
        detail: `**Starting conditions:** Nightly backups + \`SRDF/A\` async replication share 10G ISN WAN link from \`DC-BETA\` to \`DR-GAMMA\` (28 ms RTT); DCI link recovers after a 3-hour carrier outage.
**Failed component:** Unshaped storage catch-up burst + overlapping nightly backup window saturates DCI egress queue.
**Failure sequence:** Accumulated 3-hour delta-set + scheduled backup blast 10 Gbps into \`GAMMA\` ISN link -> Unpoliced egress buffer fills (bufferbloat) -> RTT spikes from 28 ms to 240 ms -> BGP EVPN Keepalives/BFD timers starve and flap -> Async RPO falls even further behind!
**Scope:** \`DC-BETA -> DR-GAMMA\` WAN/ISN link; control-plane stability across Site 300.
**Expected control-plane behavior:** BGP EVPN sessions to \`ISN-RS-1/2\` and \`GAMMA-BGW-1/2\` flap intermittently due to Keepalive starvation.
**Expected forwarding impact:** High tail latency, micro-burst tail drops, and collapsed TCP throughput on catch-up streams.
**Business impact:** \`DR-GAMMA\` RPO stretches from 15 minutes to > 4 hours, threatening compliance SLAs during peak batch jobs.
**Diagnostic evidence:** \`show policy-map interface\` and \`show queuing interface\` show massive tail drops in default class; \`show bgp l2vpn evpn summary\` shows recent peer resets (\`Hold Timer Expired\`).
**Recovery procedure:** Enforce strict DCI QoS hierarchy (\`CS6\` BGP/BFD priority queue; bounded bandwidth + WRED/ECN shaping on \`SRDF/A\`/backup class), stagger backup schedules outside peak ERP batch hours, and tune \`SRDF/A\` pacing throttle.
**Remaining uncertainty:** If raw daily write delta exceeds physical WAN bandwidth, upgrade DCI capacity rather than relying solely on QoS.
**Acceptance tests:** (1) Simulate 100% bulk catch-up load; (2) Zero BGP/BFD flaps and zero priority-queue drops; (3) RPO catches up within SLA.`
      },
      {
        term: 'Multi-Site Failure Case #27: Premature Failback Before Storage Reverse-Resync (Stale Data Overwrite)',
        title: 'Multi-Site Failure Case #27: Premature Failback Before Storage Reverse-Resync (Stale Data Overwrite)',
        detail: `**Starting conditions:** \`DC-BETA\` served live \`TENANT-ERP\` production for 6 hours while \`DC-ALPHA\` was dark; power returns to \`DC-ALPHA\`.
**Failed component:** Automated hypervisor/switch boot + lack of pre-failback BGP isolation allows \`DC-ALPHA\` to re-advertise VIPs BEFORE \`ARRAY-BETA-01 -> ARRAY-ALPHA-01\` reverse-sync completes.
**Failure sequence:** \`ALPHA-BGW-1/2\` boot and advertise \`10.100.50.0/24\` + GSLB probes pass on stale \`DC-ALPHA\` VM -> Users route back to \`DC-ALPHA\` -> 6 hours of new \`DC-BETA\` orders disappear from user view and divergent writes start!
**Scope:** Global \`TENANT-ERP\` data integrity across Sites 100 and 200.
**Expected control-plane behavior:** \`ALPHA-BGW-1/2\` cleanly re-join \`ISN-RS-1/2\` and inject stale local Type-5 routes because startup-config had no maintenance gate.
**Expected forwarding impact:** Network forwards packets cleanly—directly into a stale 6-hour-old database!
**Business impact:** Severe financial/inventory data inconsistency requiring emergency outage to re-sync and merge.
**Diagnostic evidence:** \`TENANT-ERP\` order IDs suddenly revert by 6 hours; \`ARRAY-ALPHA-01\` shows \`Synchronization: Suspended / Invalid\` while \`ALPHA-BGW-1\` is advertising \`10.100.50.0/24\`.
**Recovery procedure:** Immediately re-isolate \`DC-ALPHA\` (\`RM-EVPN-FAILBACK-HOLD\` + GSLB pool disable + shut RHI), preserve any accidental new \`DC-ALPHA\` writes for DBA extraction, complete full \`DC-BETA -> DC-ALPHA\` reverse resync, and cut back cleanly in maintenance window.
**Remaining uncertainty:** Enforce persistent pre-boot maintenance isolation on DR startup scripts so raw power restoration can never auto-attract users.
**Acceptance tests:** (1) Power-cycle test on isolated \`DC-ALPHA\` confirms zero VIP/GSLB exposure until manual operator release; (2) Storage reports \`Synchronized\` prior to cutback.`
      },
      {
        term: 'Multi-Site Failure Case #28: BGW Delay-Restore Expiry Before Underlay/Overlay Convergence on Failback',
        title: 'Multi-Site Failure Case #28: BGW Delay-Restore Expiry Before Underlay/Overlay Convergence on Failback',
        detail: `**Starting conditions:** \`ALPHA-BGW-1\` and \`ALPHA-BGW-2\` recover together after site outage; \`TENANT-ERP\` holds 35,000 MAC/IP entries and internal Spine OSPF takes 90s to stabilize all racks.
**Failed component:** Combined \`delay-restore time\` (\`60s\`) expires before \`DC-ALPHA\` internal leaf/spine fabric finishes booting and populating all Type-2/Type-5 routes.
**Failure sequence:** \`ALPHA-BGW-1\` advertises \`10.100.255.100/32\` at T+60s -> \`DC-BETA\` forwards stretched \`L2VNI 30110\` traffic toward \`DC-ALPHA\` -> Half of \`DC-ALPHA\` racks are still booting or syncing BGP RR tables -> Traffic drops inside \`DC-ALPHA\`!
**Scope:** Cross-site \`DC-BETA -> DC-ALPHA\` traffic during facility warm-up window (T+60s to T+240s).
**Expected control-plane behavior:** \`10.100.255.100/32\` becomes reachable via ISN before internal \`show bgp l2vpn evpn summary\` reaches steady-state leaf prefix counts.
**Expected forwarding impact:** Transient 2–3 minute packet loss across recovering pods.
**Business impact:** Early failback smoke tests fail randomly during facility warm-up, eroding confidence and delaying sign-off.
**Diagnostic evidence:** \`show nve multisite dci-links\` Up while \`show bgp l2vpn evpn\` shows incomplete leaf VTEP route count; \`show ip route\` missing several rack Loopback1 VTEPs.
**Recovery procedure:** Keep \`delay-restore time 300\` (or higher for large cold site boots) AND keep \`RM-EVPN-FAILBACK-HOLD\` active until 100% of \`DC-ALPHA\` Leaves, Spines, and VTEPs confirm steady-state convergence.
**Remaining uncertainty:** Staggered rack PDU power-on in large DCs can stretch leaf boot times to 8–10 minutes—verify physical rack readiness before releasing BGP hold.
**Acceptance tests:** (1) 100% Leaf VTEPs present in \`ALPHA-BGW-1/2\` RIB; (2) Zero drops on synthetic VTEP-to-VTEP probe before lifting hold.`
      },
      {
        term: 'Multi-Site Failure Case #29: NDFC Out-of-Sync Re-Deploy Overwriting Emergency DR Route-Maps',
        title: 'Multi-Site Failure Case #29: NDFC Out-of-Sync Re-Deploy Overwriting Emergency DR Route-Maps',
        detail: `**Starting conditions:** During \`DC-ALPHA\` outage, engineers applied CLI emergency \`route-map\` and \`TENANT-SHARED\` local-pref overrides on \`BETA-BGW-1/2\` and \`GAMMA-BGW-1/2\`.
**Failed component:** Operator clicks **Recalculate & Deploy** in \`ND-CLUSTER-01\` without checking **Preview Config / Diff** during post-incident cleanup.
**Failure sequence:** \`ND-CLUSTER-01\` compares live switch config against pre-incident NDFC intent database -> Flags emergency CLI DR routes as "unwanted drift" -> Pushes \`no route-map ...\` / \`no ip prefix-list ...\` -> Live DR \`TENANT-ERP\` and \`TENANT-SHARED\` routing collapses instantaneously!
**Scope:** Production DR traffic across \`DC-BETA\` or \`DR-GAMMA\`.
**Expected control-plane behavior:** BGP prefixes vanish cleanly via NDFC-pushed CLI deletions (\`0\` syntax errors, 100% valid config execution!).
**Expected forwarding impact:** Instant total outage of emergency-routed DR VIPs and \`TENANT-SHARED\` services.
**Business impact:** Self-inflicted secondary outage right when business services had stabilized in DR.
**Diagnostic evidence:** NDFC Deployment History shows \`no route-map\` / \`no neighbor\` commands pushed seconds before outage; \`show accounting log\` confirms NDFC user executed deletion.
**Recovery procedure:** Immediately apply \`rollback running-config checkpoint pre-ndfc-deploy\` on affected BGWs (or paste saved pre-deploy CLI backup), then model the DR policies properly inside NDFC policy/freeform templates before re-enabling auto-compliance.
**Remaining uncertainty:** Audit NDFC RBAC so automated scheduled compliance deployments are paused during active DR incidents (\`Freeze Window\`).
**Acceptance tests:** (1) Mandatory NDFC **Config Preview** review shows zero unexpected \`no ...\` deletions; (2) NDFC compliance reports \`In-Sync\` with DR policy intact.`
      },
      {
        term: 'Multi-Site Failure Case #30: Full Controlled Failback DC-BETA -> DC-ALPHA With Zero-Data-Loss Gate',
        title: 'Multi-Site Failure Case #30: Full Controlled Failback DC-BETA -> DC-ALPHA With Zero-Data-Loss Gate',
        detail: `**Starting conditions:** \`DC-ALPHA\` facility repaired and burned in for 48 hours; \`DC-BETA\` currently running authoritative live \`TENANT-ERP\` and \`TENANT-OT-WMS\`; \`ALPHA-BGW-1/2\` booted in maintenance hold (\`RM-EVPN-FAILBACK-HOLD\`).
**Failed component:** Planned reverse-cutover risk (controlled failback transition rather than unscheduled hardware fault).
**Failure sequence:** (1) Verify \`DC-ALPHA\` power, cooling, Spines, Leaves, \`FW-ALPHA-HA\`, and \`TENANT-SHARED\` healthy; (2) Execute \`DC-BETA -> DC-ALPHA\` storage reverse-resync to \`Synchronized\` (\`RPO = 0\`); (3) Quiesce ERP write transactions briefly in maintenance window; (4) Flip storage primary role \`ARRAY-BETA-01 -> ARRAY-ALPHA-01\`; (5) Promote \`DC-ALPHA\` DB R/W; (6) Remove \`RM-EVPN-FAILBACK-HOLD\` and enable \`DC-ALPHA\` RHI/GSLB; (7) Re-enable \`DC-ALPHA -> DC-BETA\` forward \`SRDF/S\` and \`DC-ALPHA -> DR-GAMMA\` \`SRDF/A\`.
**Scope:** Planned EuroForge multi-site transition returning primary ownership to Site 100.
**Expected control-plane behavior:** \`ALPHA-BGW-1/2\` cleanly export \`10.100.50.x\` and RHI VIPs while \`BETA-BGW-1/2\` shift gracefully via BGP \`graceful-shutdown\` / lower local-preference without dropping flows.
**Expected forwarding impact:** Brief scheduled maintenance pause (2–10 minutes) during DB role flip and GSLB/RHI switch; zero uncontrolled drops.
**Business impact:** Zero data loss (\`RPO = 0\`) and full restoration of primary EuroForge site redundancy.
**Diagnostic evidence:** \`show bgp l2vpn evpn summary\`, \`show nve multisite dci-links\`, \`ARRAY-ALPHA-01\` \`SRDF/S Synchronized\`, \`FW-ALPHA-HA\` active session table, and NDFC \`In-Sync\` across all 3 sites.
**Recovery procedure:** If any gate fails prior to Step 6, keep \`RM-EVPN-FAILBACK-HOLD\` engaged, revert storage primary back to \`DC-BETA\`, and investigate cleanly without exposing users to broken primary.
**Remaining uncertainty:** Monitor \`FW-ALPHA-HA\` non-SYN session re-establishment and remote plant DNS TTL flush for 30 minutes post-cutover.
**Acceptance tests:** (1) Synthetic \`TENANT-ERP\` write/commit + \`TENANT-OT-WMS\` scan pass from remote plant via \`DC-ALPHA\`; (2) \`SRDF/S\` + \`SRDF/A\` green; (3) Multi-team sign-off logged.`
      },
      {
        term: 'Precondition & Risk Warning',
        title: 'Precondition & Risk Warning',
        detail: 'Never execute a failback from `DC-BETA` to `DC-ALPHA` without an explicit maintenance freeze, verified `ARRAY-BETA-01 -> ARRAY-ALPHA-01` `Synchronized` state, and NDFC deployment freeze/preview verification. Rushing failback or clicking NDFC Deploy blindly causes catastrophic data loss or secondary outages.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Capture `checkpoint pre-controlled-failback` on all BGWs (`ALPHA-BGW-1/2`, `BETA-BGW-1/2`), export `ND-CLUSTER-01` configuration backup, and apply `graceful-shutdown` + `RM-EVPN-FAILBACK-HOLD` before touching production routing. If any acceptance gate fails prior to traffic cutover, abort by keeping `RM-EVPN-FAILBACK-HOLD` active and restoring `rollback running-config checkpoint pre-controlled-failback`.'
      }
    ],
    cliConfigs: [
      {
        title: 'Verify Pre-Failback Fabric Parity, MTU & Checkpoints on DC-ALPHA Before Releasing Hold (Simulated evidence)',
        label: 'Verify Pre-Failback Fabric Parity, MTU & Checkpoints on DC-ALPHA Before Releasing Hold (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (ALPHA-BGW-1) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Confirm 100% Site 100 internal convergence and 9216B DCI readiness prior to Step 6 failback release
checkpoint pre-controlled-failback
show nve multisite dci-links
show nve multisite fabric-links
show bgp l2vpn evpn summary
show ip route 10.100.254.0/24
ping 10.200.255.200 source-interface loopback100 df-bit packet-size 9100 count 10`
      },
      {
        title: 'Release Controlled Failback Hold & Clear BGP Graceful-Shutdown After Storage/DB Flip (Simulated evidence)',
        label: 'Release Controlled Failback Hold & Clear BGP Graceful-Shutdown After Storage/DB Flip (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (ALPHA-BGW-1) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Run ONLY after Storage ARRAY-ALPHA-01 RW flip + TENANT-ERP DB R/W + FW-ALPHA-HA gates pass
configure terminal
  router bgp 65100
    neighbor 10.250.0.11
      no graceful-shutdown
    vrf TENANT-ERP
      address-family ipv4 unicast
        no export map RM-EVPN-FAILBACK-HOLD
  ! Verify remote sites learn 10.100.50.0/24 & RHI VIPs cleanly`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): Pre-failback verification confirms 100% `DC-ALPHA` VTEP reachability and clean 9216B DCI transport while `RM-EVPN-FAILBACK-HOLD` still protects live `DC-BETA` traffic; removing `graceful-shutdown` and the export hold post-DB flip completes controlled zero-data-loss failback.',
    comparisonTable: {
      title: 'Failure Cases #24–#30 Summary: Operational Traps & Failback Controls',
      headers: ['Case #', 'Operational / Failback Trap', 'Root Cause Layer', 'Immediate Mitigation', 'Permanent Architectural Control'],
      rows: [
        ['#24', 'GSLB Split-Answer / TTL Pin', 'DNS Forwarder / JVM', 'Flush branch DNS + bounce JVM pool', '`networkaddress.cache.ttl=15` + Anycast RHI'],
        ['#25', 'Non-Synced NGFW Drops', 'Stateful NGFW (`FW-BETA-HA`)', 'Emit `TCP RST` on unknown non-SYN', 'Per-site SNAT + fast client reconnect timers'],
        ['#26', 'Backup Catch-Up Storm', 'DCI Queue Bufferbloat', 'Shape bulk `SRDF/A` / backup class', 'Strict QoS PQ (`CS6`) + bounded WRED/ECN'],
        ['#27', 'Premature Failback Overwrite', 'Unisolated DR Boot', 'Re-apply `RM-EVPN-FAILBACK-HOLD`', 'Boot-isolated startup + Storage sync gate'],
        ['#28', 'Delay-Restore Race on Boot', 'BGW / Leaf Boot Timing', 'Hold external export until VTEPs up', '`delay-restore time 300` + leaf check'],
        ['#29', 'NDFC Out-of-Sync Overwrite', 'Automation Intent Drift', '`rollback checkpoint` immediately', 'NDFC Freeze Window + mandatory Diff Preview'],
        ['#30', 'Full Controlled Failback', 'Multi-Team Choreography', 'Abort gate prior to BGP hold lift', '7-step Zero-RPO sequence + 5-team sign-off']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Moments after running NDFC Recalculate & Deploy post-incident, TENANT-ERP traffic drops across DR-GAMMA',
        causes: [
          'NDFC overwrote manual emergency DR route-maps (`RM-GAMMA-ISN-EXPORT`) applied while `ND-CLUSTER-01` was offline (Case #29).'
        ],
        resolution: [
          'Roll back via NX-OS `rollback running-config checkpoint` immediately.',
          'Import/model emergency DR policies into NDFC freeform/policy intents and verify **Preview Config** shows zero unintended deletions.'
        ]
      },
      {
        symptom: 'During DC-ALPHA failback, remote plant operators report missing transactions written during the DC-BETA DR window',
        causes: [
          'External BGP/GSLB traffic cut back to `DC-ALPHA` before `ARRAY-BETA-01 -> ARRAY-ALPHA-01` reverse replication completed (Case #27).'
        ],
        resolution: [
          'Immediately re-engage `RM-EVPN-FAILBACK-HOLD` and disable `DC-ALPHA` in GSLB.',
          'Extract any stray post-boot `DC-ALPHA` writes, complete full reverse sync from `DC-BETA`, and re-execute Case #30 gated failback.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Executing Multi-Site Failure Matrix Cases #24–#30 & Controlled Failback',
      objectives: [
        'Eliminate GSLB TTL pinning, NGFW non-SYN hangs, and NDFC out-of-sync overwrites',
        'Walk through all 7 gates of Case #30 (`DC-BETA -> DC-ALPHA` zero-data-loss failback)'
      ],
      steps: [
        'Audit Case #24 and Case #25 together: trace why a remote scanner fails first on stale DNS (`10.100.50.10`), then hangs on `FW-BETA-HA` `tcp-non-syn` drop once DNS updates.',
        'Inspect NDFC **Preview Config** workflow (Case #29) and write a mandatory DR Freeze-Window rule for `ND-CLUSTER-01`.',
        'Execute the Case #30 7-step failback checklist and verify the exact rollback trigger before removing `RM-EVPN-FAILBACK-HOLD`.'
      ]
    },
    interviewQA: [
      { q: 'Why do EuroForge branch offices sometimes stay offline for 15–30 minutes after GSLB switches DNS from DC-ALPHA to DC-BETA?', a: 'B1-B2: Branch DNS servers and Java applications cache the old DC-ALPHA IP address long past the GSLB TTL. Senior Detail: In Case #24, even a 15-second GSLB TTL is defeated by branch DNS forwarders enforcing 300–900s minimum TTL floors or Java runtimes with `networkaddress.cache.ttl=-1` (infinite cache until restart). Follow-up: How do you eliminate DNS TTL latency for critical VIPs? Use BGP Anycast VIP Route Health Injection (RHI) backed by Layer 7 probes.', difficulty: 'Foundation' },
      { q: 'During Case #26, why can an asynchronous storage catch-up transfer to DR-GAMMA cause BGP EVPN sessions to drop?', a: 'B1-B2: The storage catch-up fills the DCI link buffers, delaying BGP Keepalives until the hold timer expires. Senior Detail: When a 10G WAN link recovers after an outage, `SRDF/A` delta-sets and nightly backups attempt to consume 100% of bandwidth, causing severe bufferbloat (e.g., 240 ms RTT spikes) and tail drops. Without QoS prioritizing `CS6` BGP/BFD control frames and policing/ECN-shaping bulk replication, BGP Keepalives starve and reset. Follow-up: What QoS mechanisms prevent this? Strict Priority Queue (bounded) for control plane + WRED/ECN bandwidth cap on bulk async.', difficulty: 'Intermediate' },
      { q: 'Explain the exact hazard of Case #29 when an engineer runs NDFC "Recalculate & Deploy" after an emergency DR failover.', a: 'B1-B2: NDFC deletes the emergency CLI routes applied during the outage because they are not in its saved database, causing a second outage. Senior Detail: When `ND-CLUSTER-01` reconnects or runs compliance sync, any manual CLI `route-map`, `prefix-list`, or `TENANT-SHARED` leak override applied during DR is flagged as out-of-sync drift and removed via `no ...` commands. Operators MUST freeze auto-deploy during DR, inspect **Preview Config / Diff**, and reconcile intents before pushing. Follow-up: What NX-OS safety net recovers instantly if this happens? `rollback running-config checkpoint`.', difficulty: 'Senior' },
      { q: 'Walk through the exact mandatory ordering for a zero-data-loss Controlled Failback from DC-BETA back to recovered DC-ALPHA (Case #30).', a: 'B1-B2: Boot DC-ALPHA isolated, sync storage back from DC-BETA first, freeze writes briefly to flip DB primary, then release DC-ALPHA network/GSLB and verify acceptance. Senior Detail: Execute 7 strict gates: (1) Burn in `DC-ALPHA` facility/fabric with `ALPHA-BGW-1/2` held in `graceful-shutdown` + `RM-EVPN-FAILBACK-HOLD`; (2) Run `ARRAY-BETA-01 -> ARRAY-ALPHA-01` reverse replication to `Synchronized`; (3) Quiesce ERP writes briefly; (4) Flip storage primary to `DC-ALPHA`; (5) Promote `DC-ALPHA` DB R/W and validate `FW-ALPHA-HA`/`TENANT-SHARED`; (6) Remove `RM-EVPN-FAILBACK-HOLD` + enable RHI/GSLB; (7) Re-establish forward `SRDF/S`/`SRDF/A` and collect 5-team sign-off. Follow-up: What happens if you skip Gate 1-2? Case #27 stale data overwrite.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS VXLAN EVPN Multi-Site Configuration Guide 10.4(x)', url: REFS.nxMultiSite104 },
      { label: 'Cisco Nexus Dashboard Fabric Controller (NDFC) Configuration Guide 12.x', url: REFS.ndfcGuide12 },
      { label: 'NIST SP 800-34 Rev. 1: Reconstitution & Controlled Return to Primary Site', url: REFS.nist80034 }
    ]
  });
})();
