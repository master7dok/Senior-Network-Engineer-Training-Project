/**
 * Batch 5D.2C EVPN Multi-Site, DCI & NDFC Expert Masterclass — Module 1 (10 Topics):
 * - Category: evpn-multisite-dci-ndfc-masterclass
 * - Subcategory: ms-dci-foundations (10 topics, IDs ms5d2c-dci-*)
 *
 * Reference Environment: EuroForge Precision Manufacturing GmbH
 * - DC-ALPHA (site-id 100, ASN 65100, 10.100.0.0/16)
 * - DC-BETA  (site-id 200, ASN 65200, 10.200.0.0/16)
 * - DR-GAMMA (site-id 300, ASN 65300, 10.230.0.0/16)
 * - DCI-CARRIER-A (2x100G DWDM wave, SRLG-FIBER-NORTH)
 * - DCI-CARRIER-B (2x100G routed IP/MPLS, SRLG-FIBER-SOUTH)
 * - ISN-RS-01 / ISN-RS-02 (ASN 65099), MTU 9216
 * - TENANT-ERP (L3VNI 50100, stretched VLAN 110 / L2VNI 10110)
 * - TENANT-OT-WMS (L3VNI 50200, non-stretched)
 * - TENANT-SHARED (L3VNI 50900)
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
    icon: '🌍',
    summary: 'Architect-level Data Center Interconnect (DCI), EVPN Multi-Site Border Gateways (BGW), Inter-Site Network (ISN) routing, CloudSec/MACsec transport encryption, and Nexus Dashboard Fabric Controller (NDFC) multi-fabric automation on Cisco Nexus 9000 NX-OS 10.4(x).'
  };

  const SUB_DCI = {
    id: 'ms-dci-foundations',
    name: 'Data Center Interconnect (DCI) Engineering',
    summary: 'L2 extension vs routed L3 DCI trade-offs, dark fiber & DWDM coherent optics, Carrier Ethernet & IP/MPLS transport, physical route diversity & SRLGs, speed-of-light BDP physics, MTU & encryption overhead, active/DR topologies, industrial site-to-DC connectivity, replication capacity math, and cross-site governance.'
  };

  const REFS = {
    nxVxlanBook104: 'https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/104x/configuration/vxlan/cisco-nexus-9000-series-nx-os-vxlan-configuration-guide-release-104x.html',
    nxVxlanEvpn104: 'https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/104x/configuration/vxlan/cisco-nexus-9000-series-nx-os-vxlan-configuration-guide-release-104x/m_configuring_vxlan_bgp_evpn.html',
    nxUnicast104: 'https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/104x/unicast/configuration/guide/b-cisco-nexus-9000-series-nx-os-unicast-routing-config-guide-104x.html',
    nxInterfaces104: 'https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/104x/configuration/interfaces/cisco-nexus-9000-series-nx-os-interfaces-configuration-guide-release-104x.html',
    nxInstallGuides: 'https://www.cisco.com/c/en/us/support/switches/nexus-9000-series-switches/products-installation-and-configuration-guides-list.html',
    qsfp100gDs: 'https://www.cisco.com/c/en/us/products/collateral/interfaces-modules/transceiver-modules/datasheet-c78-736282.html',
    rfc7348: 'https://www.rfc-editor.org/rfc/rfc7348',
    rfc7432: 'https://www.rfc-editor.org/rfc/rfc7432',
    rfc8365: 'https://www.rfc-editor.org/rfc/rfc8365',
    rfc9136: 'https://www.rfc-editor.org/rfc/rfc9136',
    rfc4364: 'https://www.rfc-editor.org/rfc/rfc4364',
    rfc4301: 'https://www.rfc-editor.org/rfc/rfc4301',
    rfc4303: 'https://www.rfc-editor.org/rfc/rfc4303',
    rfc7323: 'https://www.rfc-editor.org/rfc/rfc7323',
    rfc5880: 'https://www.rfc-editor.org/rfc/rfc5880'
  };

  // =========================================================================
  // 1. ms5d2c-dci-purpose-l2-vs-l3
  // =========================================================================
  addTopic(cisco, CAT, SUB_DCI, {
    id: 'ms5d2c-dci-purpose-l2-vs-l3',
    title: 'Purpose of DCI & L2 Extension vs Routed L3 DCI Trade-offs',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Establish architectural boundaries between routed Layer 3 DCI and selective Layer 2 extension in EuroForge Precision Manufacturing GmbH, separating TENANT-ERP stretched VLAN 110 from non-stretched TENANT-OT-WMS workloads.',
    tags: ['DCI', 'L2 Extension', 'L3 DCI', 'EVPN Multi-Site', 'Blast Radius', 'EuroForge'],
    overview: 'A **Data Center Interconnect (DCI)** links two or more geographically separated data center fabrics—such as EuroForge **DC-ALPHA** (`site-id 100`, ASN `65100`, `10.100.0.0/16`), **DC-BETA** (`site-id 200`, ASN `65200`, `10.200.0.0/16`), and **DR-GAMMA** (`site-id 300`, ASN `65300`, `10.230.0.0/16`)—to support workload mobility, synchronous or asynchronous storage replication, shared infrastructure services, and regional disaster recovery. The fundamental architectural fork is **Routed Layer 3 DCI** versus **Layer 2 Extension**: routed L3 DCI preserves clean per-site broadcast isolation and deterministic IP failure boundaries, whereas L2 extension preserves IP/MAC subnet continuity across sites for legacy clusters or live VM migration at the cost of expanded BUM replication and asymmetric ingress/egress routing risk.',
    keyConcepts: [
      { term: 'Routed Layer 3 DCI as the Default Baseline', detail: 'Exchanging only IP prefixes (EVPN Type-5 or VRF-Lite eBGP) between `DC-ALPHA` and `DC-BETA` bounds ARP, unknown unicast, and STP/MAC churn strictly inside each site. `TENANT-OT-WMS` (`L3VNI 50200`, non-stretched) follows this model so an OT warehouse scanner subnet storm in `DC-ALPHA` never propagates across `DCI-CARRIER-A` or `DCI-CARRIER-B`.' },
      { term: 'Bounded Layer 2 Extension with EVPN Multi-Site', detail: 'When legacy clustered applications or live vMotion require shared subnet addressing—such as `TENANT-ERP` (`L3VNI 50100`, stretched VLAN `110` / `L2VNI 10110`)—EVPN Multi-Site terminates site-local VXLAN tunnels on Border Gateways (BGWs) and re-encapsulates inter-site frames rather than bridging raw STP trunks over the WAN.' },
      { term: 'Ingress/Egress Tromboning in Stretched Subnets', detail: 'When `10.100.110.0/24` is active across both `DC-ALPHA` and `DC-BETA`, north-south internet or campus firewalls advertise a single aggregate `/24` unless host-route (`/32`) injection or GSLB/DNS steering is deployed. Traffic arriving at `DC-BETA` for a VM sitting in `DC-ALPHA` crosses the DCI twice unless host-level reachability is advertised.' },
      { term: 'Failure Domain Isolation vs Operational Convenience', detail: 'Extending L2 unconditionally ("stretch every VLAN just in case") couples the fate of `DC-ALPHA` and `DC-BETA` control planes and invites cross-site ARP storms or split-brain clustering. Senior architects demand written application justification—such as hard-coded IP heartbeats—before authorizing any L2VNI stretch.' }
    ],
    architectureDetails: [
      {
        term: 'EuroForge Selective L2 Stretch vs Non-Stretched L3 DCI Architecture',
        title: 'EuroForge Selective L2 Stretch vs Non-Stretched L3 DCI Architecture',
        detail: 'EuroForge Multi-Site Segmentation Blueprint:\n```\n  DC-ALPHA (site-id 100, ASN 65100)          DC-BETA (site-id 200, ASN 65200)\n  +--------------------------------+         +--------------------------------+\n  | TENANT-ERP (L3VNI 50100)       |         | TENANT-ERP (L3VNI 50100)       |\n  |  VLAN 110 / L2VNI 10110 [L2] <-+-DCI-A/B-+-> VLAN 110 / L2VNI 10110 [L2]  |\n  | TENANT-OT-WMS (L3VNI 50200)    |         | TENANT-OT-WMS (L3VNI 50200)    |\n  |  VLAN 210 [Local L2 only] <----+--L3 T5--+-> VLAN 220 [Local L2 only]     |\n  | TENANT-SHARED (L3VNI 50900)    |         | TENANT-SHARED (L3VNI 50900)    |\n  +--------------------------------+         +--------------------------------+\n                 \\                                       /\n                  +--- ISN-RS-01/02 (ASN 65099) ---------+--- DR-GAMMA (site-id 300)\n```\nOnly `L2VNI 10110` in `TENANT-ERP` uses EVPN Multi-Site L2 extension; `TENANT-OT-WMS` communicates strictly via EVPN Type-5 L3 routing.'
      },
      {
        term: 'Control-Plane Separation via Multi-Site BGWs vs Raw VPLS/EoMPLS',
        title: 'Control-Plane Separation via Multi-Site BGWs vs Raw VPLS/EoMPLS',
        detail: 'Legacy DCI designs glued site aggregation switches together with EoMPLS or VPLS pseudowires, forwarding STP BPDUs and flooded Ethernet frames directly between data centers. In contrast, NX-OS 10.4(x) EVPN Multi-Site BGWs enforce `multisite ingress-replication` and per-VNI `multisite` enablement, blocking STP BPDUs at the fabric edge and advertising MAC/IP bindings via BGP EVPN (`AF l2vpn evpn`).'
      },
      {
        term: 'Precondition & Operational Risk Warning',
        title: 'Precondition & Operational Risk Warning',
        detail: 'Preconditions: Confirm unique BGP ASNs (`65100`, `65200`, `65300`), unique `evpn multisite border-gateway` site-IDs (`100`, `200`, `300`), and non-overlapping IP pools in `TENANT-OT-WMS` before enabling DCI peering. Operational Risk: Stretching an L2VNI across sites without storm-control thresholds and ARP suppression (`suppress-arp`) allows a malfunctioning NIC in `DC-ALPHA` to saturate `DCI-CARRIER-A` and impact `DC-BETA` workloads sharing `L2VNI 10110`.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: Capture `checkpoint pre-dci-l2-stretch` on `DC-ALPHA` and `DC-BETA` BGWs prior to enabling `multisite ingress-replication` on `L2VNI 10110`. If cross-site BUM traffic spikes or asymmetric firewall drops occur, remove `multisite ingress-replication` under `member vni 10110` on the BGW NVE interface (keeping `L3VNI 50100` active) or execute `rollback running-config checkpoint pre-dci-l2-stretch` to revert `L2VNI 10110` to site-local isolation within 30 seconds.'
      }
    ],
    cliConfigs: [
      {
        title: 'Selective L2VNI Stretch (TENANT-ERP) vs L3-Only VNI Policy on NX-OS 10.4(x) BGW (Simulated evidence)',
        label: 'Selective L2VNI Stretch (TENANT-ERP) vs L3-Only VNI Policy on NX-OS 10.4(x) BGW (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9336C-FX2 BGW) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! DC-ALPHA BGW (site-id 100, ASN 65100)
configure terminal
  evpn multisite border-gateway 100
    delay-restore time 300
  interface nve1
    multisite border-gateway interface loopback100
    member vni 10110
      suppress-arp
      multisite ingress-replication
    member vni 50100 associate-vrf
    member vni 50200 associate-vrf
    member vni 50900 associate-vrf`
      },
      {
        title: 'Verify Stretched L2VNI vs Non-Stretched L3VNI Multi-Site State (Simulated evidence)',
        label: 'Verify Stretched L2VNI vs Non-Stretched L3VNI Multi-Site State (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9336C-FX2 BGW) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show nve multisite border-gateway
show nve vni 10110
show nve vni 50200
show bgp l2vpn evpn vni-id 10110`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show nve multisite border-gateway` reports `Site-ID: 100` with `BGW-VIP` operational on `loopback100`; `show nve vni 10110` shows `Multi-Site: Ingress-Repl` active for `TENANT-ERP`, while `show nve vni 50200` confirms `TENANT-OT-WMS` operates strictly as an L3VNI (`Type: L3 [50200]`) with no inter-site L2 BUM flooding.',
    comparisonTable: {
      title: 'Routed Layer 3 DCI vs EVPN Multi-Site L2 Extension vs Legacy Bridged DCI',
      headers: ['Architecture Dimension', 'Routed L3 DCI (EVPN Type-5)', 'EVPN Multi-Site L2 Extension (Selective L2VNI)', 'Legacy EoMPLS / VPLS Bridged DCI'],
      rows: [
        ['Broadcast & STP Blast Radius', 'Strictly site-local; no L2 flooding across WAN', 'Bounded per stretched L2VNI; STP BPDUs blocked at BGW', 'Shared L2 domain across DCs; STP/TCN risk'],
        ['Workload IP Mobility', 'Requires DNS/GSLB or re-IP on failover', 'Preserves IP/MAC across DC-ALPHA and DC-BETA', 'Preserves IP/MAC but lacks BGP host-route optimization'],
        ['Ingress Path Optimization', 'Deterministic per-site IP summarization', 'Supports /32 EVPN host routes if L3 edge ingests them', 'Pronounced tromboning through active HSRP/VRRP gateway'],
        ['EuroForge Tenant Mapping', 'TENANT-OT-WMS (L3VNI 50200) & TENANT-SHARED (50900)', 'TENANT-ERP (L3VNI 50100, VLAN 110 / L2VNI 10110)', 'Prohibited in EuroForge production designs']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Hosts in TENANT-OT-WMS (L3VNI 50200) lose inter-site reachability after an engineer accidentally maps VLAN 210 to an identical subnet in DC-BETA',
        causes: [
          'Because `TENANT-OT-WMS` is non-stretched L3-only, overlapping `10.100.210.0/24` prefixes in both `DC-ALPHA` and `DC-BETA` create conflicting EVPN Type-5 routes and blackhole return traffic.',
          'IP address management (IPAM) failed to enforce per-site subnet allocation for non-stretched tenants.'
        ],
        resolution: [
          'Assign distinct site subnets for non-stretched OT/WMS VRFs (`10.100.210.0/24` in `DC-ALPHA` vs `10.200.220.0/24` in `DC-BETA`).',
          'Verify `show bgp l2vpn evpn route-type 5 vrf TENANT-OT-WMS` shows disjoint prefixes originating from `ASN 65100` and `ASN 65200`.'
        ]
      },
      {
        symptom: 'North-south replies from ERP application servers in DC-BETA (VLAN 110) drop intermittently at DC-ALPHA perimeter firewalls',
        causes: [
          'Stretched `L2VNI 10110` advertises the same `/24` out of both `DC-ALPHA` and `DC-BETA`, causing inbound WAN traffic to enter `DC-ALPHA` while return traffic exits `DC-BETA` stateful firewalls.',
          'EVPN `/32` host-route advertisement to the Border Leaf / firewall peering boundary is filtered by a `/24`-only prefix-list.'
        ],
        resolution: [
          'Implement localized ingress steering (GSLB/VIP per site or `/32` host-route advertisement toward stateless/clustered firewalls) or pin active ERP ingress to `DC-ALPHA` during normal operations.',
          'Validate symmetric path flow via `show ip route 10.100.110.x vrf TENANT-ERP` on Border Leafs in both data centers.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Segregating Stretched ERP L2VNI from L3-Only OT-WMS VRF on Multi-Site BGWs',
      objectives: [
        'Verify `multisite ingress-replication` is enabled exclusively on `L2VNI 10110` (`TENANT-ERP`) and omitted from `TENANT-OT-WMS` (`L3VNI 50200`).',
        'Observe EVPN Type-2 MAC/IP mobility for VLAN 110 vs EVPN Type-5 IP prefix exchange for `TENANT-OT-WMS`.'
      ],
      steps: [
        'Inspect `show nve vni` and `show bgp l2vpn evpn` on `DC-ALPHA` and `DC-BETA` BGWs to confirm `site-id 100` and `site-id 200` peering across `ISN-RS-01/02` (`ASN 65099`).',
        'Trigger a test VM MAC move in `VLAN 110` from `DC-ALPHA` to `DC-BETA` and observe BGP EVPN Type-2 sequence increment.',
        'Confirm `TENANT-OT-WMS` (`10.100.210.0/24` and `10.200.220.0/24`) exchanges only EVPN Type-5 IP prefixes with zero cross-site ARP/BUM traffic.'
      ]
    },
    interviewQA: [
      {
        q: 'Why should an architect default to routed Layer 3 DCI instead of stretching Layer 2 VLANs across every tenant?',
        a: 'B1-B2: Routed L3 DCI keeps broadcast storms, ARP floods, and STP faults inside one data center instead of spreading them across sites. Senior Detail: In EuroForge, keeping `TENANT-OT-WMS` (`L3VNI 50200`) strictly L3-routed confines shop-floor OT scanner broadcasts and link-flap storms to `DC-ALPHA` or `DC-BETA`. L2 extension introduces shared fate, consumes DCI bandwidth for BUM traffic, and complicates north-south stateful firewall symmetry. Follow-up: When is L2 extension justified? Only when legacy clustering or live migration in `TENANT-ERP` (`VLAN 110` / `L2VNI 10110`) explicitly requires identical subnet addressing across sites.',
        difficulty: 'Foundation'
      },
      {
        q: 'How does NX-OS EVPN Multi-Site prevent legacy STP BPDUs and broadcast storms from traversing the DCI when stretching VLAN 110?',
        a: 'B1-B2: EVPN Multi-Site BGWs terminate local VXLAN tunnels and forward frames cleanly over BGP EVPN without bridging STP across sites. Senior Detail: Unlike EoMPLS or VPLS pseudowires that transparently tunnel L2 control frames, NX-OS BGWs drop STP BPDUs at the fabric boundary, enforce ARP suppression (`suppress-arp`) via BGP EVPN Type-2 tables, and replicate inter-site BUM traffic selectively only to VNIs configured with `multisite ingress-replication`. Follow-up: What happens if `delay-restore` is left too short after a BGW reload? A premature BGW activation can blackhole traffic before IGP/BGP underlay and overlay convergence finishes.',
        difficulty: 'Intermediate'
      },
      {
        q: 'Explain the asymmetric firewall tromboning problem when TENANT-ERP VLAN 110 is active in both DC-ALPHA and DC-BETA.',
        a: 'B1-B2: External traffic might enter DC-ALPHA while the server in DC-BETA replies out of DC-BETA, breaking stateful firewalls. Senior Detail: Because both sites advertise the stretched `10.100.110.0/24` subnet, inbound campus traffic hits `DC-ALPHA` firewall, crosses `DCI-CARRIER-A` to the server in `DC-BETA`, and exits via `DC-BETA` local default gateway (`anycast gateway`), causing the `DC-BETA` firewall to drop the flow as out-of-state SYN-ACK. Mitigations include advertising `/32` host routes (if perimeter routers support host-scale), deploying active-active firewall state sync, or pinning active workload VIPs via GSLB. Follow-up: How does `TENANT-SHARED` (`L3VNI 50900`) avoid this? By allocating distinct site prefixes for shared services nodes at each DC.',
        difficulty: 'Senior'
      },
      {
        q: 'EuroForge management asks to stretch all 40 manufacturing OT VLANs between DC-ALPHA and DR-GAMMA for "instant DR". Defend your refusal and propose an alternative.',
        a: 'B1-B2: Stretching 40 OT VLANs ties production and DR failure domains together so one plant-floor fault can break both sites. Senior Detail: Defend the boundary on three technical grounds: (1) OT PLCs/WMS scanners rely on chatty L2 discovery/ARP that amplifies BUM load across `DCI-CARRIER-A/B`, (2) stateful security policies between OT zones cannot enforce clean site-specific segmentation if subnets overlap across regions, and (3) a single malware or broadcast loop in `DC-ALPHA` propagates to `DR-GAMMA`. Propose routed L3 DCI via `TENANT-OT-WMS` (`L3VNI 50200`) with automated DNS/GSLB cutover or scripted IP re-binding during DR drills, restricting L2 stretch solely to `TENANT-ERP` `L2VNI 10110`. Follow-up: What metric proves this decision works? Measured DR RTO with automated DNS updates stays within SLA while keeping inter-site OT BUM bandwidth near zero.',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS VXLAN Configuration Guide 10.4(x)', url: REFS.nxVxlanBook104 },
      { label: 'RFC 8365 — A Network Virtualization Overlay Solution Using EVPN', url: REFS.rfc8365 }
    ]
  });

  // =========================================================================
  // 2. ms5d2c-dci-dark-fiber-dwdm
  // =========================================================================
  addTopic(cisco, CAT, SUB_DCI, {
    id: 'ms5d2c-dci-dark-fiber-dwdm',
    title: 'Dark Fiber, Optical Wavelengths (DWDM/OTN) & Coherent Transponder Fundamentals',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Engineer EuroForge DCI-CARRIER-A optical transport over leased dark fiber and DWDM/OTN channels, matching coherent transponders, chromatic/PMD dispersion limits, optical link budgets, and OTN framing to Nexus 9000 100G/400G DCI ports.',
    tags: ['Dark Fiber', 'DWDM', 'OTN', 'Coherent Optics', 'Optical Budget', 'OSNR'],
    overview: 'At the physical foundation of high-capacity DCI sits **dark fiber**—unlit single-mode optical glass (`ITU-T G.652D` / `G.655`) leased from a carrier—illuminated either directly by grey router optics (for short metro spans <= 40–80 km) or multiplexed via **Dense Wavelength Division Multiplexing (DWDM)** and **Optical Transport Network (OTN)** transponders. EuroForge uses **DCI-CARRIER-A** (`2x100G` DWDM waves along `SRLG-FIBER-NORTH`) between `DC-ALPHA` and `DC-BETA`. Understanding channel spacing, **coherent DSP** modulation (`DP-QPSK` / `16-QAM`), **Optical Signal-to-Noise Ratio (OSNR)**, and **Forward Error Correction (FEC)** prevents silent link flaps and costly transceiver mismatches.',
    keyConcepts: [
      { term: 'Dark Fiber Direct-Lit vs DWDM Multiplexing', detail: 'Direct-lit dark fiber uses one wavelength (`1310 nm` LR4 or `1550 nm` ER4/ZR4) per fiber pair, limiting capacity to a single `100G`/`400G` client link. DWDM multiplexes 40 to 96+ C-band wavelengths (`1530–1565 nm` at `50 GHz` or `75/100 GHz` flex-grid spacing) onto a single fiber pair, multiplying EuroForge capacity without pulling new fiber.' },
      { term: 'Coherent DSP Modulation (DP-QPSK vs 16-QAM) & 400G-ZR/ZR+', detail: 'Traditional intensity-modulated direct-detect (IMDD) optics struggle past 40–80 km due to chromatic dispersion (CD). Coherent optics (`100G/200G DP-QPSK`, `400G-ZR/OpenZR+ 16-QAM`) sample amplitude, phase, and dual polarization, allowing digital signal processors (DSPs) to compensate thousands of ps/nm of CD and polarization-mode dispersion (PMD) electronically.' },
      { term: 'OTN Framing (OTU4 / OTUCn) & Client Transparency', detail: 'When `DCI-CARRIER-A` delivers an OTN-wrapped wavelength (`OTU4` for `100GbE`), the transponder encapsulates the `100GBASE-LR4` Ethernet client inside an OTN frame carrying **FEC**, **Tandem Connection Monitoring (TCM)**, and overhead bytes—preserving client MAC/LLDP/MACsec frames transparently while isolating optical line faults from router optics.' },
      { term: 'Optical Link Budget, Span Attenuation & EDFA Amplification', detail: 'Standard `1550 nm` single-mode fiber exhibits ~`0.20–0.25 dB/km` attenuation plus ~`0.3–0.5 dB` per patch/splice. A 60 km metro span incurs ~`15–18 dB` total loss (including DWDM mux/demux insertion loss of `3–5 dB` per side); spans exceeding transceiver budget require **EDFA (Erbium-Doped Fiber Amplifier)** stages and OSNR validation.' }
    ],
    architectureDetails: [
      {
        term: 'DCI-CARRIER-A Coherent DWDM Optical Line Topology',
        title: 'DCI-CARRIER-A Coherent DWDM Optical Line Topology',
        detail: 'EuroForge Optical Path (`SRLG-FIBER-NORTH`, 52 km Metro Span):\n```\n[DC-ALPHA BGW-1/2] --100GBASE-LR4 (1310nm)--> [DWDM Transponder / Mux] ===(CH24 193.4 THz)===\n                                                                              |\n                                               52 km Dark Fiber (~14 dB loss + ROADM/Mux)\n                                                                              |\n[DC-BETA BGW-1/2]  <--100GBASE-LR4 (1310nm)-- [DWDM Transponder / Mux] ===(CH24 193.4 THz)===\n  *Note: Client port sees clean 100GBASE-LR4; optical line alarms & FEC live on transponder.*\n```'
      },
      {
        term: 'Router-Integrated Coherent (400G-ZR+ in QSFP-DD) vs Dedicated Transponder Demarcation',
        title: 'Router-Integrated Coherent (400G-ZR+ in QSFP-DD) vs Dedicated Transponder Demarcation',
        detail: 'Plugging `400G-ZR/ZR+` QSFP-DD coherent optics directly into Nexus 9000 GX2 switches eliminates external transponder shelves ("IP-over-DWDM"), reducing rack space and power. However, dedicated optical transponders maintain a crisp organizational demarcation between NetOps and optical transport teams, provide optical PM/OTDR visibility, and support alien-wavelength protection switching.'
      },
      {
        term: 'Precondition & Operational Risk Warning',
        title: 'Precondition & Operational Risk Warning',
        detail: 'Preconditions: Obtain an Optical Characterization Report (OTDR trace, span attenuation in dB, chromatic dispersion, and PMD) before ordering grey or coherent optics, and confirm **RS-FEC** (`rs-fec` / `cl91`) vs **no-fec** parity between NX-OS switch ports and transponder client interfaces. Operational Risk: Mismatched FEC modes or missing optical attenuators on short-span high-TX-power ER4/DWDM optics (`> +2 dBm` into a receiver rated max `-3 dBm`) causes receiver saturation, silent CRC bursts, or photodiode damage.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: Before migrating `DCI-CARRIER-A` from a legacy 100G transponder handoff to direct coherent `QSFP-DD` optics or shifting DWDM channels, keep one `100G` wave active in the port-channel or BGP ECMP bundle (`DCI-CARRIER-B` carrying live traffic). Drain BGP traffic via `route-map DCI-DRAIN` (`AS-path prepend` / `MED`), verify `show interface transceiver details` Rx optical power within target thresholds (`-8 dBm` to `-1 dBm`), and revert to the pre-staged client patch port and `checkpoint pre-optic-cutover` immediately if pre-FEC BER degrades.'
      }
    ],
    cliConfigs: [
      {
        title: 'Inspect 100G DCI Client Optical DOM Telemetry & FEC Counters on NX-OS 10.4(x) (Simulated evidence)',
        label: 'Inspect 100G DCI Client Optical DOM Telemetry & FEC Counters on NX-OS 10.4(x) (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9336C-GX2) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show interface Ethernet1/1 transceiver details
show interface Ethernet1/1 counters errors
show interface Ethernet1/1 fec`
      },
      {
        title: 'Configure DCI-CARRIER-A Client Interface with Explicit FEC, Carrier-Delay & MTU 9216 (Simulated evidence)',
        label: 'Configure DCI-CARRIER-A Client Interface with Explicit FEC, Carrier-Delay & MTU 9216 (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9336C-GX2) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
configure terminal
  interface Ethernet1/1
    description DCI-CARRIER-A-WAVE1-DC-BETA-SRLG-NORTH
    no switchport
    mtu 9216
    fec rs-fec
    carrier-delay msec 100
    ip address 10.100.254.1/30
    no shutdown`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show interface Ethernet1/1 transceiver details` reports valid `QSFP-100G-LR4` Tx/Rx power (`Tx: -1.4 dBm`, `Rx: -2.8 dBm`, zero `ALRM` flags), `show interface Ethernet1/1 fec` confirms `rs-fec` enabled with zero `Uncorrected` codewords, and `carrier-delay msec 100` damps sub-100 ms transponder protection switching from flapping BGP.',
    comparisonTable: {
      title: 'Optical DCI Transport Options: Direct Dark Fiber vs OTN Transponder vs IP-over-DWDM (400G-ZR+)',
      headers: ['Engineering Criterion', 'Direct-Lit Dark Fiber (LR4/ER4)', 'DWDM + External OTN Transponder', 'Router-Integrated Coherent (400G-ZR+)'],
      rows: [
        ['Fiber Efficiency', '1 link per fiber pair (1310/1550 nm)', '40–96+ wavelengths per fiber pair', '40–96+ wavelengths directly from switch'],
        ['Reach Without Amplification', '10 km (LR4) to 40 km (ER4)', '80–120+ km (amplified to >1000 km)', '80–120 km (amplified ROADM spans)'],
        ['Demarcation & Optical Visibility', 'Switch DOM only; no OTN TCM', 'Full OTN PM, pre-FEC BER & clean NetOps/Optical split', 'Requires NetOps to manage C-band tuning & OSNR'],
        ['Power, Rack Space & CapEx', 'Lowest hardware cost; exhausts fiber fast', 'Higher rack U & power for transponder chassis', 'Lower rack U & power; higher per-optic cost']
      ]
    },
    troubleshooting: [
      {
        symptom: 'DCI-CARRIER-A 100G link stays up at Layer 1 but suffers rising FCS/CRC errors and intermittent BGP hold-timer drops',
        causes: [
          'Optical Rx power at the transponder or switch client port is degraded near sensitivity threshold (`< -12 dBm`) due to a dirty LC/APC connector or high fiber splice attenuation.',
          'RS-FEC mismatch or transponder client `100GBASE-LR4` laser aging pushes pre-FEC BER beyond correction limits.'
        ],
        resolution: [
          'Run `show interface Ethernet1/1 transceiver details` and `show interface Ethernet1/1 fec` to compare Rx dBm and `Uncorrected` FEC blocks.',
          'Inspect and wet/dry clean LC ferrules with an optical scope; coordinate with the optical team to check transponder OSNR and replace suspect patch cords or optics.'
        ]
      },
      {
        symptom: 'New 100G-ER4 grey dark-fiber wave fails to establish link or experiences immediate Rx overload alarms over a 3 km campus interconnect',
        causes: [
          'ER4 optics transmit high power (`up to +4.5 dBm`) designed for 40 km spans, saturating the peer receiver (`damage/overload threshold ~ +4.5 dBm`) without optical attenuators.',
          'Polarization/polarity Tx-to-Rx fiber swap on the patch panel.'
        ],
        resolution: [
          'Compute exact path loss (`3 km * 0.25 dB/km = 0.75 dB`) and insert fixed `5–7 dB` inline optical attenuators on Rx before unshutting ports, or use `100GBASE-LR4` for <= 10 km spans.',
          'Verify Rx optical reading lands cleanly between `-1 dBm` and `-6 dBm` via `show interface transceiver details`.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Optical Link Budget & DWDM Transponder Demarcation Validation',
      objectives: [
        'Calculate end-to-end optical attenuation and margin for a 52 km `DCI-CARRIER-A` dark-fiber span.',
        'Validate `rs-fec`, DOM power thresholds, and `carrier-delay` settings on Nexus 9000 NX-OS 10.4(x).'
      ],
      steps: [
        'Calculate total optical span loss for 52 km (`0.25 dB/km`), 6 fusion splices (`0.1 dB` each), 4 patch panels (`0.5 dB` each), and 2 DWDM mux/demux filters (`3.5 dB` each), then add a `3.0 dB` aging/repair margin.',
        'Compare the total dB loss against a `100G` coherent transponder link budget (`24 dB` unamplified) to determine whether an EDFA is required.',
        'Apply `mtu 9216`, `fec rs-fec`, and `carrier-delay msec 100` to the simulated NX-OS DCI interface and inspect `show interface transceiver details` and `show interface fec`.'
      ]
    },
    interviewQA: [
      {
        q: 'Why cannot standard 100GBASE-LR4 grey optics replace coherent DWDM transponders on an 85 km metro dark-fiber DCI link?',
        a: 'B1-B2: Standard LR4 optics run out of power and suffer severe signal distortion well before 85 km. Senior Detail: `100GBASE-LR4` uses four `25G` CWDM lanes around `1310 nm` (`~0.35 dB/km` fiber loss) rated for `10 km`, so an `85 km` path exceeds both optical power budget (`~30 dB` loss) and chromatic dispersion tolerances. Coherent `1550 nm` DWDM transponders combine `DP-QPSK`/`16-QAM` modulation, DSP dispersion compensation, and strong FEC—plus allow `40–96` wavelengths on the same fiber pair. Follow-up: What is the difference between grey optics and colored DWDM optics? Grey optics use unamplified `1310 nm` or broad wavelengths for short client handoffs, whereas colored DWDM optics emit on exact ITU-T C-band frequencies for multiplexing.',
        difficulty: 'Foundation'
      },
      {
        q: 'When DCI-CARRIER-A connects a Nexus 9000 switch to an external DWDM/OTN transponder via 100GBASE-LR4, why can a fiber cut on the long-haul DWDM line NOT always trigger immediate link-down on the switch port unless configured?',
        a: 'B1-B2: The switch only sees the short patch cable to the transponder, not the 50 km dark fiber beyond it. Senior Detail: Because the transponder regenerates the optical signal (O-E-O conversion), an upstream DWDM line fault does not automatically drop the client `100GBASE-LR4` laser unless **Link Fault Propagation (LFP) / Client Signal Fail (CSF)** is enabled on the transponder. Without LFP, the Nexus port stays `up/up` and blackholes traffic until BGP/BFD timers expire. Follow-up: What complementary mechanism protects the router control plane if LFP takes 50 ms or fails? Sub-second **BFD** on the DCI L3 interface (`bfd interval 100 min_rx 100 multiplier 3`).',
        difficulty: 'Intermediate'
      },
      {
        q: 'Explain the operational trade-off between deploying 400G-ZR+ coherent optics directly inside Nexus 9000 GX2 switches versus using dedicated external DWDM/OTN transponders.',
        a: 'B1-B2: Switch-integrated 400G-ZR+ saves rack space and hardware cost, while external transponders give cleaner team boundaries and richer optical diagnostics. Senior Detail: IP-over-DWDM (`400G-ZR+` QSFP-DD) eliminates transponder chassis CapEx/power, but places optical C-band wavelength tuning, OSNR monitoring, and ROADM alien-wavelength compliance onto NX-OS and NetOps—and ties switch OS upgrades to optical line resets. External OTN transponders preserve hitless optical protection (`1+1 OCH`), OTN TCM monitoring, and independent hardware lifecycles for `DCI-CARRIER-A`. Follow-up: How do you protect `DCI-CARRIER-A` during a switch reload if using 400G-ZR+? Maintain dual BGWs (`BGW-1` and `BGW-2`) with separate waves so draining one switch never drops the entire optical path.',
        difficulty: 'Senior'
      },
      {
        q: 'EuroForge leases dark fiber for DCI-CARRIER-A (52 km) and observes gradual pre-FEC BER degradation from 1e-6 to 1e-3 over three months without a fiber cut. How do you diagnose and defend remediation before an outage occurs?',
        a: 'B1-B2: Rising pre-FEC BER warns that optical signal margin is shrinking due to splice aging, water ingress, or dirty connectors before actual packets drop. Senior Detail: Post-FEC packet loss remains zero until pre-FEC BER crosses the FEC correction threshold (`~1e-2` depending on oFEC/SD-FEC), creating a cliff effect. Correlate transponder pre-FEC BER, OSNR, and Rx power trends with an OTDR sweep against the baseline acceptance trace to pinpoint new micro-bends or degraded splices along `SRLG-FIBER-NORTH`. Proactively drain traffic onto `DCI-CARRIER-B` (`SRLG-FIBER-SOUTH`) during maintenance so the carrier can re-splice without impacting `TENANT-ERP`. Follow-up: Why set `carrier-delay` on client DCI ports alongside optical protection? To prevent brief optical `1+1` protection switchovers (<50 ms) from triggering unnecessary IGP/BGP route churn.',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Cisco 100GBASE QSFP28 Transceiver Modules Data Sheet', url: REFS.qsfp100gDs },
      { label: 'Cisco Nexus 9000 NX-OS Interfaces Configuration Guide 10.4(x)', url: REFS.nxInterfaces104 }
    ]
  });

  // =========================================================================
  // 3. ms5d2c-dci-carrier-eth-ip-managed
  // =========================================================================
  addTopic(cisco, CAT, SUB_DCI, {
    id: 'ms5d2c-dci-carrier-eth-ip-managed',
    title: 'Carrier Ethernet (EVPL/E-Line), Routed IP/MPLS & Managed Provider DCI',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Compare MEF Carrier Ethernet (EPL/EVPL), Layer 3 Routed IP/MPLS WAN services (EuroForge DCI-CARRIER-B), and Managed Wavelength/DCI offerings—analyzing MTU transparency, QoS/CIR policing, and BGP peering models.',
    tags: ['Carrier Ethernet', 'EVPL', 'E-Line', 'IP/MPLS', 'DCI-CARRIER-B', 'ISN'],
    overview: 'When leasing dark fiber is unavailable or uneconomical—especially across long-haul paths to **DR-GAMMA** (`site-id 300`, ASN `65300`) or secondary diverse routes like **DCI-CARRIER-B** (`2x100G` routed IP/MPLS along `SRLG-FIBER-SOUTH`)—enterprises procure telecommunications services across three tiers: **Carrier Ethernet (MEF E-Line / E-LAN)**, **Layer 3 Routed IP/MPLS VPN (`RFC 4364`)**, and **Managed Optical/DCI**. Each service draws a different routing, MTU, QoS, and control-plane boundary between EuroForge BGWs and the service provider core.',
    keyConcepts: [
      { term: 'MEF E-Line: EPL (Port-Based) vs EVPL (VLAN-Multiplexed)', detail: 'An **Ethernet Private Line (EPL)** dedicates a physical UNI port to a single point-to-point pseudowire, offering full L2 control protocol transparency (LACP/MACsec/LLDP) and consistent jumbo framing. An **Ethernet Virtual Private Line (EVPL)** multiplexes multiple EVC VLAN tags onto one UNI, requiring explicit `802.1Q`/`802.1ad` S-VLAN mapping and strict **L2CP (Layer 2 Control Protocol)** transparency checks so the carrier does not eat LACP or MACsec EAPOL frames.' },
      { term: 'Layer 3 Routed IP/MPLS Provider DCI (EuroForge DCI-CARRIER-B)', detail: 'In `DCI-CARRIER-B`, EuroForge BGWs peer via eBGP (`VRF/IPv4 unicast`) with Provider Edge (PE) routers over `2x100G` routed handoffs. The carrier routes only **underlay BGW-VIP loopbacks** (and ISN transit prefixes), while `ISN-RS-01/02` (`ASN 65099`) or PE-assisted eBGP multihop carries the EVPN `AF l2vpn evpn` overlay across `DC-ALPHA`, `DC-BETA`, and `DR-GAMMA`.' },
      { term: 'CIR, EIR & Carrier Policing Tail Drops', detail: 'Carrier Ethernet and MPLS services enforce **Committed Information Rate (CIR)** and **Excess Information Rate (EIR)** via single-rate/two-rate three-color markers (`srTCM`/`trTCM`). Bursts above CIR are marked Drop-Eligible (yellow/red) or hard-policed at the ingress NNI/UNI—causing sudden TCP sawtoothing unless the enterprise BGW shapes outbound queues just below contracted CIR.' },
      { term: 'L2CP Transparency & MACsec Compatibility', detail: 'MACsec (`802.1AE`) uses EtherType `0x88E5` and MKA (`802.1X` EAPOL multicast `01:80:C2:00:00:03`). Carrier EVPL switches frequently drop or consume `01:80:C2:00:00:03` unless explicitly configured for L2CP tunneling, whereas IP/MPLS L3 DCI drops L2 MACsec at the PE hop—forcing **CloudSec / VXLAN IPsec** end-to-end encryption instead.' }
    ],
    architectureDetails: [
      {
        term: 'EuroForge Dual-Carrier Architecture: DWDM (DCI-CARRIER-A) + IP/MPLS (DCI-CARRIER-B)',
        title: 'EuroForge Dual-Carrier Architecture: DWDM (DCI-CARRIER-A) + IP/MPLS (DCI-CARRIER-B)',
        detail: 'Underlay & Overlay Peering Across Heterogeneous Carriers:\n```\n  DC-ALPHA (ASN 65100)                                    DC-BETA (ASN 65200)\n   [BGW-1] === 100G DWDM (DCI-CARRIER-A, L2/L3 transparent) === [BGW-1]\n   [BGW-2] --- 100G eBGP ---> [Carrier-B MPLS Core] <--- eBGP -- [BGW-2]\n                                     |\n                           [DR-GAMMA (ASN 65300)]\n  *Underlay: eBGP advertises BGW-VIP Loopback100 (/32) over both carriers.*\n  *Overlay:  eBGP-multihop EVPN peering to ISN-RS-01/02 (ASN 65099) rides ECMP.*\n```'
      },
      {
        term: 'Why E-LAN (VPLS) Is Inferior to P2P E-Line or L3 Underlay for EVPN Multi-Site',
        title: 'Why E-LAN (VPLS) Is Inferior to P2P E-Line or L3 Underlay for EVPN Multi-Site',
        detail: 'Ordering an E-LAN (multipoint L2) service from a carrier to interconnect three data centers hides unknown provider MAC learning, BUM rate-limiters, and asymmetric provider core paths behind a single shared broadcast domain. Point-to-point L3 routed subinterfaces (over EPL/EVPL) or pure L3 IP/MPLS handoffs keep the Multi-Site ISN deterministic and loop-free.'
      },
      {
        term: 'Precondition & Operational Risk Warning',
        title: 'Precondition & Operational Risk Warning',
        detail: 'Preconditions: Verify contracted Carrier Ethernet / MPLS **E2E payload MTU >= 9216 bytes**, explicit DSCP-to-MPLS-EXP QoS class preservation, and written L2CP transparency (if using EPL/EVPL). Operational Risk: Advertising site-local server subnets directly into `DCI-CARRIER-B` PE eBGP bypasses EVPN Multi-Site VXLAN isolation, leaks tenant routes into the carrier underlay VRF, and strips Multi-Site loop-prevention (`DCI tracking` / `ESI`) visibility.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: Maintain strict underlay-only prefix-lists (`PERMIT-BGW-VIPS-ONLY`) on `DCI-CARRIER-B` eBGP peerings and save `checkpoint pre-carrier-b-peering` before modifying AS-path/MED policy. If `DCI-CARRIER-B` experiences MPLS MTU blackholing or QoS drops, apply `neighbor 10.200.254.2 shutdown` (or `bgp graceful-shutdown`) on the BGW peering to drain all underlay loopback reachability cleanly onto `DCI-CARRIER-A` without resetting local site fabrics.'
      }
    ],
    cliConfigs: [
      {
        title: 'Underlay eBGP Peering & Strict Prefix Filtering on DCI-CARRIER-B (NX-OS 10.4(x)) (Simulated evidence)',
        label: 'Underlay eBGP Peering & Strict Prefix Filtering on DCI-CARRIER-B (NX-OS 10.4(x)) (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9336C-FX2 BGW) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! DC-ALPHA BGW-2 peering with Carrier-B MPLS PE (advertise BGW-VIPs only)
configure terminal
  ip prefix-list PL-BGW-VIPS-OUT seq 10 permit 10.100.255.100/32
  ip prefix-list PL-BGW-VIPS-OUT seq 20 deny 0.0.0.0/0 le 32
  route-map RM-CARRIER-B-OUT permit 10
    match ip address prefix-list PL-BGW-VIPS-OUT
  router bgp 65100
    neighbor 10.100.254.10 remote-as 65050
      description DCI-CARRIER-B-MPLS-PE-SRLG-SOUTH
      bfd
      address-family ipv4 unicast
        route-map RM-CARRIER-B-OUT out
        maximum-prefix 256 80`
      },
      {
        title: 'Verify Underlay Loopback Reachability Across DCI-CARRIER-B & BFD State (Simulated evidence)',
        label: 'Verify Underlay Loopback Reachability Across DCI-CARRIER-B & BFD State (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9336C-FX2 BGW) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show bgp ipv4 unicast summary
show bgp ipv4 unicast neighbors 10.100.254.10 advertised-routes
show bfd neighbors
ping 10.200.255.200 source 10.100.255.100 df-bit packet-size 9188`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show bgp ipv4 unicast neighbors 10.100.254.10 advertised-routes` confirms only `10.100.255.100/32` (BGW-VIP underlay loopback) is leaked to Carrier-B, `show bfd neighbors` shows `Up` state, and `df-bit packet-size 9188` ping succeeds across the MPLS core confirming full 9216-byte path MTU transparency.',
    comparisonTable: {
      title: 'MEF EPL vs EVPL vs Routed IP/MPLS Provider DCI',
      headers: ['Attribute', 'MEF EPL (Port-Based E-Line)', 'MEF EVPL (VLAN-Based E-Line)', 'Routed IP/MPLS VPN (RFC 4364)'],
      rows: [
        ['Control-Plane Demarcation', 'Transparent L2 wire; enterprise owns IGP/eBGP', 'Tagged L2 EVC; L2CP rules governed by carrier', 'L3 eBGP peering directly to Carrier PE'],
        ['MACsec (802.1AE) Support', 'Usually supported if E-Line is transparent', 'Often blocked unless carrier tunnels EAPOL 01:80:C2:00:00:03', 'Not supported across PE; requires CloudSec/IPsec'],
        ['Multi-Site Any-to-Any Scaling', 'Requires N*(N-1)/2 point-to-point ports', 'Multiple EVCs share one physical UNI', 'Natural hub/mesh L3 reachability to DR-GAMMA'],
        ['MTU & Fragmentation Risk', 'Deterministic if carrier configures >=9216', 'Depends on provider Q-in-Q (S-VLAN +4B) headroom', 'Requires explicit provider MPLS label + VXLAN MTU >=9216']
      ]
    },
    troubleshooting: [
      {
        symptom: 'EVPN Multi-Site overlay BGP session to ISN-RS-01 comes up, but VXLAN encapsulated data packets silently drop over DCI-CARRIER-B',
        causes: [
          'Carrier-B PE router accepts standard 1500-byte BGP TCP packets (`MSS 1460`) but drops 9000-byte or 1550-byte VXLAN packets (`DF=1`) due to an unconfigured MPLS core MTU.',
          'Underlay `PL-BGW-VIPS-OUT` advertises the physical `/30` instead of the `Loopback100` BGW-VIP.'
        ],
        resolution: [
          'Execute `ping <remote-bgw-vip> source <local-bgw-vip> df-bit packet-size 1550` and escalate to `9188` to pinpoint exact carrier MTU ceiling.',
          'Coordinate with Carrier-B to raise UNI and MPLS core MTU to `>= 9216`, or temporarily lower fabric host MTU until carrier remediation completes.'
        ]
      },
      {
        symptom: 'Bulk storage replication over a 10 Gbps EVPL circuit stalls at 3.2 Gbps despite low average link utilization',
        causes: [
          'Carrier EVPL ingress policer drops burst traffic above `CIR` due to small Committed Burst Size (`Bc`) when Nexus 9000 transmits unshaped microbursts at 100G line rate.',
          'TCP retransmissions collapse congestion windows after red-marked packets are discarded.'
        ],
        resolution: [
          'Configure hierarchical QoS shaping on the BGW egress toward the EVPL UNI slightly below contracted CIR (e.g., `9.6 Gbps` on a `10 Gbps` CIR) to buffer microbursts cleanly on switch egress buffers.',
          'Validate DSCP-to-carrier QoS queue mapping so replication and ERP control traffic land in separate priority/assured classes.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Underlay Route Filtering & Path MTU Validation Over Carrier IP/MPLS',
      objectives: [
        'Restrict eBGP advertisements toward `DCI-CARRIER-B` to BGW underlay loopbacks (`Loopback0`/`Loopback100`) only.',
        'Validate DF-bit path MTU (`9216` bytes) and `maximum-prefix` safety limits.'
      ],
      steps: [
        'Configure `ip prefix-list PL-BGW-VIPS-OUT` permitting only `/32` BGW underlay loopbacks and attach it outbound to the Carrier-B PE neighbor.',
        'Verify with `show bgp ipv4 unicast neighbors ... advertised-routes` that zero `TENANT-ERP` or `TENANT-OT-WMS` internal prefixes appear in the underlay table.',
        'Run `df-bit` pings across simulated `1500`, `1550`, and `9188` IP payload sizes (`+28B` IP/ICMP = `9216`) to verify end-to-end carrier MPLS MTU compliance.'
      ]
    },
    interviewQA: [
      {
        q: 'Why does EuroForge prohibit advertising internal TENANT-ERP or TENANT-OT-WMS subnets directly into the DCI-CARRIER-B MPLS PE router?',
        a: 'B1-B2: Advertising tenant prefixes directly to the carrier breaks overlay segmentation and leaks internal enterprise routing into the provider WAN. Senior Detail: In EVPN Multi-Site, the WAN carrier (`DCI-CARRIER-B`) must act strictly as an **underlay transport** carrying only BGW underlay `/32` loopbacks (`10.100.255.100/32`, `10.200.255.200/32`). Tenant isolation, `L3VNI` encapsulation, and `CloudSec` encryption happen end-to-end between EuroForge BGWs over `ISN-RS-01/02` (`ASN 65099`). Follow-up: What happens if an engineer leaks tenant prefixes into Carrier-B? Multi-tenancy collapses into a shared carrier VRF and inter-site traffic bypasses BGW policy and encryption.',
        difficulty: 'Foundation'
      },
      {
        q: 'What is the operational difference between MEF EPL and EVPL when deploying MACsec on a 100G DCI link?',
        a: 'B1-B2: EPL gives a dedicated transparent wire that usually passes MACsec, whereas EVPL shares a port and often blocks MACsec control frames. Senior Detail: MACsec key agreement (**MKA**) sends EAPOL frames to `01:80:C2:00:00:03`, an IEEE reserved link-local multicast address that switches normally consume instead of forwarding. A port-based EPL configured for L2CP tunneling passes MKA and encrypted `0x88E5` frames transparently; a VLAN-multiplexed EVPL commonly drops MKA unless the carrier explicitly enables L2CP tunneling per EVC. Follow-up: If Carrier-B provides routed IP/MPLS, how do you encrypt VXLAN DCI traffic? Use VXLAN CloudSec or IPsec between BGWs rather than hop-by-hop MACsec.',
        difficulty: 'Intermediate'
      },
      {
        q: 'Why do high-speed storage or TCP flows over a 10G/100G Carrier Ethernet EVPL circuit often underperform contracted CIR even when average 5-minute SNMP utilization is below 40%?',
        a: 'B1-B2: Switch ports transmit microbursts at full wire speed, hitting the carrier policer ceiling and causing TCP packet drops. Senior Detail: A Nexus 9000 `100G` port feeding a `20G` sub-rate EVPL fires burst trains at `100 Gbps` over microseconds. If the carrier policer uses a tight Committed Burst Size (`Bc`), packets exceeding the token bucket are dropped immediately without queuing, shrinking TCP congestion windows (`cwnd`). Shaping egress on the enterprise side at `~95%` of CIR absorbs microbursts in deep switch/router buffers instead of hitting hard carrier drops. Follow-up: How can you detect carrier policing drops on NX-OS? Correlate zero egress drops on Nexus with high TCP retransmissions and out-of-order segments on hosts.',
        difficulty: 'Senior'
      },
      {
        q: 'EuroForge is adding a third site, DR-GAMMA (site-id 300), and wants to know whether to extend DCI-CARRIER-A DWDM or buy a third-site IP/MPLS handoff on DCI-CARRIER-B. How do you evaluate the architecture?',
        a: 'B1-B2: Compare distance, optical cost, and diverse path availability—IP/MPLS scales easily to distant DR sites while DWDM excels between nearby active DCs. Senior Detail: Evaluate three factors: (1) Distance & latency—if `DR-GAMMA` sits 400 km away for async DR (`RPO 15 min`), leasing dark fiber and optical amplifiers is cost-prohibitive compared to `DCI-CARRIER-B` IP/MPLS; (2) Control-plane scaling—connecting `DR-GAMMA` to `ISN-RS-01/02` (`ASN 65099`) over IP/MPLS preserves uniform EVPN Multi-Site route reflection without full-mesh point-to-point EPLs; (3) Diversity—verify `DR-GAMMA` IP/MPLS tail circuits do not share metro conduits with `DC-ALPHA`/`DC-BETA` primary waves. Follow-up: What must be guaranteed on that IP/MPLS circuit before onboarding `DR-GAMMA`? >=9216 MTU, CloudSec/IPsec support, and strict `BGW-VIP` prefix filtering.',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'RFC 4364 — BGP/MPLS IP Virtual Private Networks (VPNs)', url: REFS.rfc4364 },
      { label: 'Cisco Nexus 9000 NX-OS Unicast Routing Configuration Guide 10.4(x)', url: REFS.nxUnicast104 }
    ]
  });

  // =========================================================================
  // 4. ms5d2c-dci-path-diversity-srlg
  // =========================================================================
  addTopic(cisco, CAT, SUB_DCI, {
    id: 'ms5d2c-dci-path-diversity-srlg',
    title: 'Physical Route Diversity, Conduit Separation & Shared Risk Link Groups (SRLGs)',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Eliminate hidden single points of failure across EuroForge DCI-CARRIER-A (SRLG-FIBER-NORTH) and DCI-CARRIER-B (SRLG-FIBER-SOUTH) by auditing KMZ fiber maps, manhole entry diversity, and carrier wholesale reselling traps.',
    tags: ['SRLG', 'Path Diversity', 'Conduit Separation', 'KMZ Audit', 'Dual-Entry', 'EuroForge'],
    overview: 'Buying two `100G` circuits from two different carriers does **not** automatically yield physical diversity. Carriers frequently lease dark fiber or duct space from the same municipal utility, bridge crossing, or metro ring—creating a **Shared Risk Link Group (SRLG)** where a single backhoe cut severs both "redundant" DCI paths simultaneously. EuroForge enforces strict **SRLG-FIBER-NORTH** (`DCI-CARRIER-A`) and **SRLG-FIBER-SOUTH** (`DCI-CARRIER-B`) separation from dual building entrance vaults (MMR-East and MMR-West) through separate highway/rail corridors.',
    keyConcepts: [
      { term: 'Shared Risk Link Group (SRLG) Definition', detail: 'An **SRLG** is any set of logical or physical circuits sharing a common failure vector: a single fiber sheath, underground duct, bridge conduit, carrier central-office ILA (In-Line Amplifier) hut, or power grid feed. All members of an SRLG fail simultaneously when that shared asset is disrupted.' },
      { term: 'Carrier Wholesale & Type-II Tail-Circuit Traps', detail: 'Carrier-B may own an independent national MPLS backbone yet subcontract the final 2 km "last-mile tail" from Carrier-A into `DC-ALPHA`. Without auditing the **KMZ fiber route map** and Circuit Layout Record (CLR) down to street-level manholes, dual-carrier contracts routinely collapse onto one shared street trench.' },
      { term: 'Dual Building Entrances (MMR-East & MMR-West) & Riser Separation', detail: 'True diversity starts inside `DC-ALPHA` and `DC-BETA`: `DCI-CARRIER-A` (`BGW-1`) must enter via **Meet-Me Room East** on a distinct property boundary (`SRLG-FIBER-NORTH`), while `DCI-CARRIER-B` (`BGW-2`) enters via **Meet-Me Room West** (`SRLG-FIBER-SOUTH`) with separate internal fiber risers and UPS PDUs.' },
      { term: 'Routing & Traffic Engineering Awareness of SRLGs', detail: 'Tagging links with explicit descriptions, BGP communities, or IGP/RSVP/SR-TE SRLG affinity attributes prevents ECMP or backup LSPs from selecting a "backup" path that rides the identical fiber sheath. During maintenance on `SRLG-FIBER-NORTH`, operators drain `DCI-CARRIER-A` cleanly onto `SRLG-FIBER-SOUTH`.' }
    ],
    architectureDetails: [
      {
        term: 'EuroForge SRLG-FIBER-NORTH vs SRLG-FIBER-SOUTH Physical Separation',
        title: 'EuroForge SRLG-FIBER-NORTH vs SRLG-FIBER-SOUTH Physical Separation',
        detail: 'Physical Diversity Blueprint:\n```\n  DC-ALPHA (site-id 100)                                    DC-BETA (site-id 200)\n  +------------------------+                                +------------------------+\n  | [BGW-1] -> MMR-East ===+== SRLG-FIBER-NORTH (North Hwy)=+==> MMR-East -> [BGW-1] |\n  |    | (Power A)         |   (DCI-CARRIER-A 2x100G DWDM)  |         (Power A) |    |\n  |  (Fabric)              |                                |              (Fabric)  |\n  |    | (Power B)         |   (DCI-CARRIER-B 2x100G MPLS)  |         (Power B) |    |\n  | [BGW-2] -> MMR-West ---+--- SRLG-FIBER-SOUTH (Rail Bed)-+--> MMR-West -> [BGW-2] |\n  +------------------------+                                +------------------------+\n  *Zero shared manholes, bridges, carrier ILA huts, or building entrance vaults.*\n```'
      },
      {
        term: 'Annual KMZ Re-Verification & Carrier Grooming Drift',
        title: 'Annual KMZ Re-Verification & Carrier Grooming Drift',
        detail: 'Optical carriers periodically perform "network grooming" or emergency restoration reroutes that silently move a customer wavelength onto an alternate duct overlapping the competitor’s path. Annual KMZ/CLR audits plus periodic optical RTT baseline checks (`+0.5 ms` sudden latency shifts signal silent path re-grooming) detect diversity drift before a cut.'
      },
      {
        term: 'Precondition & Operational Risk Warning',
        title: 'Precondition & Operational Risk Warning',
        detail: 'Preconditions: Require signed KMZ geospatial route overlays, minimum separation distance (`>= 100 m` outside building vaults where feasible), and explicit non-co-routing clauses in both `DCI-CARRIER-A` and `DCI-CARRIER-B` SLAs. Operational Risk: Terminating both `DCI-CARRIER-A` and `DCI-CARRIER-B` onto the same physical BGW chassis (`BGW-1`) or same rack PDU converts physical fiber diversity into a single hardware/power failure domain.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: When migrating a DCI circuit between Meet-Me Rooms or carrier cross-connects to remediate an SRLG overlap, verify `DCI-CARRIER-B` (`SRLG-FIBER-SOUTH`) carries 100% of active BGW-VIP traffic cleanly via `bgp graceful-shutdown` on `DCI-CARRIER-A` first, capture `checkpoint pre-srlg-move`, and keep the legacy cross-connect patched in standby until new-vault DOM and 24-hour soak tests pass.'
      }
    ],
    cliConfigs: [
      {
        title: 'Tag SRLG Groups via BGP Communities & Interface Descriptions on NX-OS 10.4(x) (Simulated evidence)',
        label: 'Tag SRLG Groups via BGP Communities & Interface Descriptions on NX-OS 10.4(x) (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9336C-FX2 BGW) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Apply explicit SRLG metadata and BGP community tagging for operational clarity
configure terminal
  interface Ethernet1/1
    description DCI-CARRIER-A | 2x100G-DWDM | MMR-EAST | SRLG-FIBER-NORTH
    no switchport
    mtu 9216
  route-map RM-DCI-NORTH-IN permit 10
    set community 65100:101 additive
  route-map RM-DCI-SOUTH-IN permit 10
    set community 65100:102 additive`
      },
      {
        title: 'Audit SRLG Community Distribution & Graceful Drain on DCI-CARRIER-A (Simulated evidence)',
        label: 'Audit SRLG Community Distribution & Graceful Drain on DCI-CARRIER-A (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9336C-FX2 BGW) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show interface description | include SRLG
show bgp ipv4 unicast community 65100:101
show bgp ipv4 unicast community 65100:102
! Graceful drain of SRLG-FIBER-NORTH prior to optical maintenance:
! route-map RM-DCI-NORTH-OUT -> set local-preference 50 / as-path prepend 65100 65100`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show interface description | include SRLG` clearly isolates `SRLG-FIBER-NORTH` (`MMR-EAST`) from `SRLG-FIBER-SOUTH` (`MMR-WEST`), while `show bgp ipv4 unicast community` confirms `65100:101` and `65100:102` remain balanced across independent `BGW-1` and `BGW-2` paths.',
    comparisonTable: {
      title: 'DCI Diversity Tiers & Residual Single Points of Failure (SPOFs)',
      headers: ['Diversity Tier', 'Physical Attributes', 'Residual SPOF Risk', 'EuroForge Standard Fit'],
      rows: [
        ['Tier 1: Port/Card Diversity Only', 'Two 100G waves on one carrier fiber pair', 'Single fiber cut severs 100% of DCI', 'Unacceptable for production DC-ALPHA/BETA'],
        ['Tier 2: Dual-Carrier Unaudited', 'Two carriers, unverified last-mile KMZ', 'High risk of shared street trench or bridge duct', 'Must be audited and remediated'],
        ['Tier 3: Dual-Conduit + Dual-MMR (SRLG Verified)', 'SRLG-FIBER-NORTH (MMR-East) + SRLG-FIBER-SOUTH (MMR-West)', 'Catastrophic metro-wide grid/disaster only', 'Required baseline for DC-ALPHA <-> DC-BETA'],
        ['Tier 4: Geo-Regional Tri-Site', 'Adds DR-GAMMA >100 km outside metro fault zone', 'Protected against single-city power/flood events', 'Implemented via DR-GAMMA (site-id 300)']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Both DCI-CARRIER-A and DCI-CARRIER-B drop simultaneously during municipal road construction 4 km from DC-ALPHA',
        causes: [
          'Carrier-B subcontracted a Type-II local access loop from Carrier-A along the identical avenue trench without EuroForge KMZ verification.',
          'Or both carriers entered `DC-ALPHA` through a single common street manhole outside `MMR-East`.'
        ],
        resolution: [
          'Pull full end-to-end KMZ files and manhole coordinates from both carriers to locate the exact overlap segment.',
          'Order a physically re-routed last-mile lateral into `MMR-West` (`SRLG-FIBER-SOUTH`) with contractual diversity guarantees and annual re-verification.'
        ]
      },
      {
        symptom: 'RTT on DCI-CARRIER-A jumps unexpectedly from 0.52 ms to 1.38 ms overnight with no BGP flap reported',
        causes: [
          'Carrier-A automatically or manually switched the DWDM wavelength onto an optical restoration path (`1+1` or ROADM) that traverses a longer geographic ring.',
          'The restoration path may temporarily share conduit with `SRLG-FIBER-SOUTH`, silently erasing diversity.'
        ],
        resolution: [
          'Inspect continuous synthetic latency probes (`IP SLA` / `TWAMP`) to detect sudden RTT step-changes.',
          'Open a carrier ticket requesting restoration path details and timeline to return `DCI-CARRIER-A` to its primary `SRLG-FIBER-NORTH` fiber.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: SRLG Fault-Tree Audit & Graceful Path-Drain Simulation',
      objectives: [
        'Map every logical DCI link in EuroForge to physical MMRs, BGWs, and SRLG groups (`SRLG-FIBER-NORTH` vs `SRLG-FIBER-SOUTH`).',
        'Practice tagging BGP underlay routes with SRLG communities and draining one SRLG cleanly.'
      ],
      steps: [
        'Draw the full L1-to-L3 dependency table from `DC-ALPHA` `BGW-1`/`BGW-2` through MMRs, carriers, and `ISN-RS-01/02` to `DC-BETA`.',
        'Verify `65100:101` (`SRLG-FIBER-NORTH`) and `65100:102` (`SRLG-FIBER-SOUTH`) BGP community tags in `show bgp ipv4 unicast`.',
        'Simulate a planned fiber splice on `SRLG-FIBER-NORTH` by applying `bgp graceful-shutdown` / AS-path prepend on `BGW-1` and verifying `TENANT-ERP` shifts cleanly to `BGW-2` (`SRLG-FIBER-SOUTH`).'
      ]
    },
    interviewQA: [
      {
        q: 'Why does purchasing DCI circuits from two competing telecom providers not automatically prevent a single fiber cut from isolating DC-ALPHA?',
        a: 'B1-B2: Different providers often share the same street ducts, bridges, or last-mile fiber trenches. Senior Detail: Carrier-B frequently leases Type-II last-mile tails from the incumbent local exchange carrier (Carrier-A) or both share a single utility bridge crossing or building entrance vault. Only an end-to-end **KMZ geospatial audit** verifying `SRLG-FIBER-NORTH` (`MMR-East`) and `SRLG-FIBER-SOUTH` (`MMR-West`) proves true physical separation. Follow-up: What inside-the-building mistake ruins diverse external fiber? Routing both carrier cross-connects through the same Meet-Me Room or terminating both on the same BGW chassis.',
        difficulty: 'Foundation'
      },
      {
        q: 'How can continuous RTT monitoring detect silent SRLG diversity loss even when both DCI circuits remain up/up?',
        a: 'B1-B2: If a carrier moves a wavelength onto a backup ring, the fiber length changes and RTT jumps noticeably. Senior Detail: Fiber propagation speed is fixed (`~5 us/km`). A 52 km path (`~0.52 ms` RTT) suddenly jumping to `1.35 ms` indicates the optical carrier switched onto a ~135 km protection ring—which may now co-route along `SRLG-FIBER-SOUTH` during a long maintenance window. Synthetic RTT alarms catch silent optical re-grooming immediately. Follow-up: How do you reflect SRLG awareness in BGP/L3 routing? Tag underlay paths with distinct BGP communities (`65100:101` vs `65100:102`) and enforce interface descriptions + automated validation.',
        difficulty: 'Intermediate'
      },
      {
        q: 'Design an end-to-end SRLG validation checklist for EuroForge before signing acceptance on DCI-CARRIER-B.',
        a: 'B1-B2: Verify separate building vaults, separate street paths, independent power/hardware, and documented carrier routes. Senior Detail: Require five deliverables: (1) geo-coded KMZ overlays for both `SRLG-FIBER-NORTH` and `SRLG-FIBER-SOUTH` checked in GIS for zero shared ducts/bridges, (2) confirmed `MMR-East` vs `MMR-West` building entry and separate vertical risers, (3) `BGW-1` (Power Feed A) vs `BGW-2` (Power Feed B) termination, (4) independent carrier ILA huts/PoPs, and (5) contract clauses barring unnotified grooming onto shared conduits. Follow-up: What happens if a river crossing forces both carriers onto one bridge? Treat that bridge as a critical residual SRLG in DR plans and replicate asynchronously to `DR-GAMMA` outside the metro.',
        difficulty: 'Senior'
      },
      {
        q: 'During an executive audit, procurement suggests dropping DCI-CARRIER-B to save 40% OPEX by buying two "diverse" waves inside Carrier-A DWDM network. How do you defend keeping a second carrier and dual SRLG?',
        a: 'B1-B2: Two waves inside one carrier can still fail together during a shared fiber cut, optical software bug, or carrier billing/control-plane outage. Senior Detail: Defend on both physical and control-plane independence: (1) even if Carrier-A provides north/south fiber ducts, both wavelengths share Carrier-A ROADM software, EMS/NMS orchestration, and optical control plane—a misconfigured ROADM policy or vendor firmware bug can drop both waves simultaneously; (2) `DCI-CARRIER-B` uses an independent MPLS operator, diverse optical vendor, and `MMR-West`, eliminating correlated failure modes for `TENANT-ERP` and `TENANT-OT-WMS`. Follow-up: How do you prove the 40% OPEX is justified? Multiply ERP manufacturing downtime cost per hour against historical single-carrier optical control-plane outage durations.',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS Unicast Routing Configuration Guide 10.4(x)', url: REFS.nxUnicast104 },
      { label: 'RFC 5880 — Bidirectional Forwarding Detection (BFD)', url: REFS.rfc5880 }
    ]
  });

  // =========================================================================
  // 5. ms5d2c-dci-latency-jitter-bdp
  // =========================================================================
  addTopic(cisco, CAT, SUB_DCI, {
    id: 'ms5d2c-dci-latency-jitter-bdp',
    title: 'Optical Speed-of-Light Latency, Jitter, Bandwidth-Delay Product (BDP) & TCP/Storage Effects',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Calculate exact fiber propagation latency, Bandwidth-Delay Product (BDP) TCP window requirements, jitter tolerance, and synchronous storage write amplification across EuroForge DC-ALPHA, DC-BETA, and DR-GAMMA.',
    tags: ['Latency', 'Jitter', 'BDP', 'TCP Window', 'RFC 7323', 'Storage Replication'],
    overview: 'Light inside silica glass fiber (`refractive index n ≈ 1.468`) travels slower than in vacuum (`c ≈ 299,792 km/s`), yielding approximately **204,000 km/s**, or **~4.9–5.0 microseconds per kilometer one-way (~10 us/km round-trip)**. This physical constant bounds synchronous storage clustering, database commit latency, and single-stream TCP throughput across EuroForge sites. Calculating **Bandwidth-Delay Product (BDP)** (`Bandwidth * RTT`) exposes why a `100G` DCI circuit can throttle a single TCP backup stream to under `100 Mbps` if OS TCP window scaling (`RFC 7323`) or socket buffers are undersized.',
    keyConcepts: [
      { term: 'Speed-of-Light Fiber Propagation (~5 us/km One-Way)', detail: 'Between `DC-ALPHA` and `DC-BETA` (`52 km` actual fiber route, not straight-line Euclidean distance—fiber typically carries a `1.2x–1.4x` route-slack multiplier), one-way optical propagation is `52 * 4.9 us ≈ 0.255 ms`, yielding ~`0.51 ms` baseline RTT before adding DWDM/OTN FEC (~`15–40 us`), switch serialization, and `DCI-CARRIER-B` MPLS queuing. Conversely, a `420 km` fiber span to `DR-GAMMA` incurs `~4.1 ms` optical RTT (`> 5–7 ms` routed), making synchronous block-storage writes impractical.' },
      { term: 'Bandwidth-Delay Product (BDP) & Single-Flow TCP Throughput Ceiling', detail: 'Exact formula: `BDP (bytes) = (Bandwidth_bps * RTT_sec) / 8`. On a `10 Gbps` flow across `DR-GAMMA` (`RTT = 8 ms = 0.008 s`), `BDP = (10e9 * 0.008) / 8 = 10,000,000 bytes (~9.54 MiB)`. With a default unscaled `64 KiB` TCP receive window (`65,535 bytes`), throughput caps at `65,535 * 8 / 0.008 = 65.5 Mbps`—under `0.7%` of a `10G` wave!' },
      { term: 'Jitter & Out-of-Order Delivery Across Diverse Carriers', detail: '**Jitter** (packet delay variation) arises from queuing bursts and asymmetric path latencies. Because `DCI-CARRIER-A` (`0.55 ms` RTT DWDM) and `DCI-CARRIER-B` (`1.45 ms` RTT IP/MPLS) have unequal delays, per-packet load balancing across both would severely reorder packets, triggering TCP duplicate-ACK fast-retransmits (`cwnd` collapse). Per-flow 5-tuple ECMP hashing keeps each flow on one carrier.' },
      { term: 'Synchronous Storage vs Asynchronous Replication Latency Thresholds', detail: 'Synchronous storage mirroring (`MetroCluster` / `SRDF/S`) waits for remote write ACK before acknowledging the host OS; each `1 ms` extra RTT adds `1 ms` per sequential I/O (`<= 5 ms` RTT hard ceiling, ideally `<= 2 ms` for transactional ERP). Asynchronous replication decouples host writes via local journal snapshots, tolerating `> 10–50 ms` RTT to `DR-GAMMA`.' }
    ],
    architectureDetails: [
      {
        term: 'EuroForge Optical Distance, RTT & BDP Engineering Budget',
        title: 'EuroForge Optical Distance, RTT & BDP Engineering Budget',
        detail: 'Distance-to-Latency Budget Across EuroForge Sites:\n```\n  DC-ALPHA <== 52 km fiber (DCI-CARRIER-A DWDM) ==> DC-BETA\n    - Optical RTT: ~0.51 ms | Transponder+Switch: ~0.08 ms | Total: ~0.6 ms\n    - 10G BDP @ 0.6 ms = 750 KB | 100G BDP @ 0.6 ms = 7.5 MB\n    - Fit: Synchronous ERP database & MetroCluster (< 2 ms target)\n\n  DC-ALPHA <-- 420 km fiber (DCI-CARRIER-B MPLS) --> DR-GAMMA\n    - Optical RTT: ~4.12 ms | MPLS Queuing/Hops: ~2.88 ms | Total: ~7.0 ms\n    - 10G BDP @ 7.0 ms = 8.75 MB | 100G BDP @ 7.0 ms = 87.5 MB\n    - Fit: Asynchronous replication + RFC 7323 window scaling (rmem/wmem >= 16 MB)\n```'
      },
      {
        term: 'Per-Flow ECMP vs Asymmetric Latency Between Carrier-A and Carrier-B',
        title: 'Per-Flow ECMP vs Asymmetric Latency Between Carrier-A and Carrier-B',
        detail: 'When `DC-ALPHA` BGWs maintain active paths via both `DCI-CARRIER-A` (`0.6 ms`) and `DCI-CARRIER-B` (`1.4 ms`), NX-OS hashes outer VXLAN UDP source ports (`5-tuple`) per flow so a single TCP session sticks to one carrier. However, **two different TCP sessions** between the same ERP app and DB tier could take different carriers, or return traffic could traverse `Carrier-B` while forward traffic uses `Carrier-A`, inflating effective RTT to `(0.6 + 1.4)/2 = 1.0 ms` unless `Carrier-A` is preferred via BGP Local-Pref/MED during normal state.'
      },
      {
        term: 'Precondition & Operational Risk Warning',
        title: 'Precondition & Operational Risk Warning',
        detail: 'Preconditions: Measure actual optical fiber distance (never straight-line GPS distance) and verify `RFC 7323` TCP window scaling (`net.ipv4.tcp_window_scaling = 1`) plus `rmem_max`/`wmem_max >= 2 * BDP` on replication appliances before commissioning `DR-GAMMA`. Operational Risk: Enabling synchronous storage replication over a `> 5 ms` RTT carrier path—or permitting Carrier-B MPLS restoration reroutes without latency alarms—stalls ERP transaction queues and triggers storage cluster quorum timeouts.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: If synchronous replication latency spikes due to an optical re-groom or jitter burst, demote `DCI-CARRIER-B` via BGP `local-preference` / `MED` so active sync flows pin deterministically onto `DCI-CARRIER-A` (`0.6 ms` RTT), and keep an automated runbook trigger to switch storage mirroring from Synchronous to Asynchronous mode (`RPO <= 5 min`) if RTT exceeds `2.5 ms` for 30 seconds.'
      }
    ],
    cliConfigs: [
      {
        title: 'Monitor DCI RTT/Jitter with NX-OS IP SLA & Prefer Low-Latency DWDM via BGP MED/Local-Pref (Simulated evidence)',
        label: 'Monitor DCI RTT/Jitter with NX-OS IP SLA & Prefer Low-Latency DWDM via BGP MED/Local-Pref (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9336C-FX2 BGW) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
configure terminal
  feature sla sender
  ip sla 101
    udp-jitter 10.200.255.200 16384 source-ip 10.100.255.100 num-packets 20 interval 20
      frequency 10
  ip sla schedule 101 life forever start-time now
  route-map RM-CARRIER-A-PREF permit 10
    set local-preference 200
  route-map RM-CARRIER-B-BACKUP permit 10
    set local-preference 150`
      },
      {
        title: 'Inspect IP SLA RTT/Jitter Statistics & ECMP Path Selection on NX-OS 10.4(x) (Simulated evidence)',
        label: 'Inspect IP SLA RTT/Jitter Statistics & ECMP Path Selection on NX-OS 10.4(x) (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9336C-FX2 BGW) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show ip sla statistics 101
show ip route 10.200.255.200/32
show bgp ipv4 unicast 10.200.255.200/32`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show ip sla statistics 101` reports steady `Min/Avg/Max RTT: 0.58/0.61/0.66 ms` and sub-`0.05 ms` jitter across `DCI-CARRIER-A`, while `show bgp ipv4 unicast 10.200.255.200/32` confirms `LocalPref 200` pins synchronous traffic onto `DCI-CARRIER-A` (`SRLG-FIBER-NORTH`) with `DCI-CARRIER-B` (`LocalPref 150`) hot-standby.',
    comparisonTable: {
      title: 'Bandwidth-Delay Product (BDP) & Maximum Single-Flow Unscaled vs Scaled TCP Throughput',
      headers: ['EuroForge Path', 'Measured RTT', '10G BDP (Bytes / MiB)', 'Throughput @ 64 KiB Window', 'Required Host TCP Buffer (>= 2x BDP)'],
      rows: [
        ['DC-ALPHA <-> DC-BETA (DWDM)', '0.6 ms', '750 KB (~0.72 MiB)', '873 Mbps (capped by window)', '>= 2 MiB socket buffer'],
        ['DC-ALPHA <-> DC-BETA (MPLS)', '1.5 ms', '1.875 MB (~1.79 MiB)', '349 Mbps (capped by window)', '>= 4 MiB socket buffer'],
        ['DC-ALPHA <-> DR-GAMMA (MPLS)', '7.0 ms', '8.75 MB (~8.34 MiB)', '74.9 Mbps (capped by window)', '>= 18–24 MiB socket buffer'],
        ['Cross-Continental DR (Example)', '40.0 ms', '50.0 MB (~47.68 MiB)', '13.1 Mbps (capped by window)', '>= 100 MiB or multi-stream transfer']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Nightly PostgreSQL/ERP backup to DR-GAMMA (7 ms RTT) stalls at ~75 Mbps over a 100G DCI link with no physical packet loss and low switch CPU',
        causes: [
          'The backup host OS lacks `RFC 7323` TCP window scaling or enforces a `64 KiB` default `tcp_rmem`/`tcp_wmem` cap, limiting BDP flight size (`65,535 * 8 / 0.007 ≈ 74.9 Mbps`).',
          'Single-stream `scp`/backup client cannot pipeline multiple parallel TCP sockets.'
        ],
        resolution: [
          'Enable `net.ipv4.tcp_window_scaling=1` and raise `tcp_rmem`/`tcp_wmem` max to `33554432` (32 MiB) on source/target hosts (`>= 2x BDP` for `10G`–`40G` bursts).',
          'Use parallel multi-stream replication (`4–8` TCP streams) so each flow hashes across distinct ECMP ports and aggregates full contracted bandwidth.'
        ]
      },
      {
        symptom: 'Synchronous storage cluster between DC-ALPHA and DC-BETA logs intermittent 400 us -> 2.1 ms write-latency spikes during peak ERP batch jobs',
        causes: [
          'BGP ECMP distributes half the storage flows onto `DCI-CARRIER-B` (`1.5 ms` MPLS path) alongside `DCI-CARRIER-A` (`0.6 ms` DWDM path), or low-priority bulk backups share the same egress queue without strict-priority QoS.',
          'Micro-queuing in `Carrier-B` adds jitter during shared backbone congestion.'
        ],
        resolution: [
          'Pin active latency-sensitive storage/ERP underlay preference to `DCI-CARRIER-A` (`LocalPref 200` vs `150`) and place storage/ERP DSCP markings into an isolated low-latency queue.',
          'Retain `DCI-CARRIER-B` as an automated hot-standby/secondary tier or carry bulk async `DR-GAMMA` traffic over it separately.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: BDP Calculation & Latency-Driven Path Pinning Verification',
      objectives: [
        'Compute exact optical RTT and BDP buffers for `DC-ALPHA <-> DC-BETA` and `DC-ALPHA <-> DR-GAMMA`.',
        'Verify IP SLA jitter telemetry and BGP Local-Preference deterministic pinning on NX-OS 10.4(x).'
      ],
      steps: [
        'Calculate optical RTT for `52 km` (`DC-BETA`) and `420 km` (`DR-GAMMA`) at `4.9 us/km` one-way (`9.8 us/km` round-trip) plus `1.5 ms` MPLS hop overhead to `DR-GAMMA`.',
        'Compute the `BDP` for a `20 Gbps` replication burst to `DR-GAMMA` and calculate how many `MiB` of `RFC 7323` socket buffer are required.',
        'Inspect `show ip sla statistics` and `show bgp ipv4 unicast` to confirm `LocalPref 200` pins synchronous flows onto `DCI-CARRIER-A`.'
      ]
    },
    interviewQA: [
      {
        q: 'How do you calculate the physical minimum round-trip time (RTT) over fiber optic cable between two data centers?',
        a: 'B1-B2: Light travels through fiber at roughly 204,000 km/s, which adds about 5 microseconds per kilometer each way, or 10 microseconds per kilometer round-trip. Senior Detail: Silica glass has a refractive index `n ≈ 1.468`, giving `v = c / 1.468 ≈ 204,225 km/s` (`~4.9 us/km` one-way, `~9.8 us/km` RTT). Note that actual duct distance is typically `1.2x–1.4x` greater than straight-line map distance, and DWDM FEC/switch hops add another `50–150 us`. Follow-up: What is the optical RTT of EuroForge 52 km path to DC-BETA? Roughly `52 * 9.8 us ≈ 0.51 ms` before transponder and switch forwarding.',
        difficulty: 'Foundation'
      },
      {
        q: 'Why can a single TCP transfer reach only ~75 Mbps across a clean 100G DCI link to DR-GAMMA (7 ms RTT)?',
        a: 'B1-B2: A small TCP window limits how much unacknowledged data can be in flight at once, starving fast long-distance links. Senior Detail: Maximum single-stream TCP rate is `TCP_Window_Bytes * 8 / RTT`. With a default `64 KiB` (`65,535 B`) window and `0.007 s` RTT, throughput ceilings at `74.9 Mbps` regardless of whether the physical link is `10G` or `100G`. Enabling `RFC 7323` window scaling and tuning host `rmem`/`wmem` buffers above `BDP` (`8.75 MB` at `10G`, `87.5 MB` at `100G`) unlocks full line rate. Follow-up: Does packet loss also slash throughput? Yes—even `0.01%` packet loss sharply shrinks TCP congestion windows at high BDP unless BBR or multi-stream transfers are used.',
        difficulty: 'Intermediate'
      },
      {
        q: 'If DC-ALPHA has 2x100G on DCI-CARRIER-A (0.6 ms RTT) and 2x100G on DCI-CARRIER-B (1.5 ms RTT), should you run equal-cost active/active ECMP across both carriers for synchronous ERP storage?',
        a: 'B1-B2: Mixing a 0.6 ms path and a 1.5 ms path causes asymmetric latency and jitter that hurts synchronous storage and database commits. Senior Detail: While 5-tuple ECMP prevents intra-flow packet reordering, forward and return paths can split across carriers (e.g., `DC-ALPHA -> DC-BETA` via DWDM, `DC-BETA -> DC-ALPHA` via MPLS), raising RTT and introducing MPLS queuing jitter to synchronous storage commits. Instead, use BGP `Local-Preference` + `MED` to prefer `DCI-CARRIER-A` (`0.6 ms`) for latency-sensitive `TENANT-ERP` sync traffic while routing asynchronous `DR-GAMMA` traffic or failover across `DCI-CARRIER-B`. Follow-up: How do you ensure return symmetry? Coordinate outbound `MED` and inbound `LocalPref` symmetrically across both `DC-ALPHA` and `DC-BETA` BGWs.',
        difficulty: 'Senior'
      },
      {
        q: 'A storage vendor proposes running synchronous MetroCluster replication between DC-ALPHA and DR-GAMMA (420 km fiber, ~7 ms RTT) citing "it is only 7 milliseconds". Defend why this violates ERP performance physics.',
        a: 'B1-B2: Even 7 ms per write compounds into massive application stalls when ERP performs thousands of sequential disk I/Os per transaction. Senior Detail: In synchronous replication, every host write blocks until the frame traverses `420 km` there and back (`7 ms` network + storage array processing ≈ `8–9 ms` per I/O). A single-threaded ERP batch commit issuing `1,000` sequential synchronous writes takes `~8–9 seconds` instead of `< 1 second` (`DC-BETA` @ `0.6 ms`). Worse, any carrier jitter spike to `12–15 ms` risks triggering cluster split-brain or storage quorum timeouts. Enforce asynchronous replication (`RPO 5–15 min`) to `DR-GAMMA` and restrict synchronous mirroring strictly to `DC-ALPHA <-> DC-BETA` (`<= 2 ms` RTT). Follow-up: What happens if management insists on zero data loss across 420 km? Explain the CAP/PACELC trade-off: `0 RPO` at `420 km` forces unacceptable application write latency or stalls whenever the WAN degrades.',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'RFC 7323 — TCP Extensions for High Performance (Window Scaling)', url: REFS.rfc7323 },
      { label: 'Cisco Nexus 9000 NX-OS Unicast Routing Configuration Guide 10.4(x)', url: REFS.nxUnicast104 }
    ]
  });

  // =========================================================================
  // 6. ms5d2c-dci-mtu-encryption-overhead
  // =========================================================================
  addTopic(cisco, CAT, SUB_DCI, {
    id: 'ms5d2c-dci-mtu-encryption-overhead',
    title: 'End-to-End DCI MTU Engineering & Encryption Overhead (MACsec, CloudSec, IPsec)',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Calculate byte-exact encapsulation stacks for VXLAN EVPN, MACsec (802.1AE), CloudSec (VXLAN-encapsulated GCM-AES-256), and IPsec ESP across EuroForge MTU 9216 DCI links to eliminate silent jumbo-frame blackholing.',
    tags: ['MTU', 'VXLAN Overhead', 'MACsec', 'CloudSec', 'IPsec', 'Path MTU'],
    overview: 'Inter-site DCI traffic carries stacked encapsulation headers: an inner Ethernet frame, VXLAN/UDP/IP outer headers (**50 bytes** untagged, **54 bytes** with 802.1Q), optional provider Q-in-Q tags (**4 bytes**), and transport encryption (**MACsec**, **CloudSec**, or **IPsec**). Because VXLAN sets the outer IP **Don’t Fragment (DF)** bit by default to avoid costly router fragmentation/reassembly, a single link along `DCI-CARRIER-A`, `DCI-CARRIER-B`, or `ISN-RS-01/02` configured below the stacked byte budget causes **silent packet drops**—control-plane BGP (`MSS 1460`) stays up while large ERP SQL or storage payloads vanish.',
    keyConcepts: [
      { term: 'VXLAN Overhead Byte Budget (50–54 Bytes Baseline)', detail: 'Inner Ethernet frame (`1514 B` for `1500 B` IP payload, or `9014 B` for `9000 B` jumbo payload) + `8 B` VXLAN + `8 B` UDP + `20 B` outer IPv4 + `14 B` outer Ethernet = **50 bytes** overhead (`54 bytes` if outer 802.1Q tagged). Thus a `9000 B` inner IP jumbo frame requires `9050–9054 B` L2 MTU (`9036 B` L3 IP MTU) before adding encryption.' },
      { term: 'MACsec (IEEE 802.1AE) Hop-by-Hop Link Encryption', detail: 'MACsec encrypts Layer 2 frames hop-by-hop using `AES-GCM-128/256`, inserting a **16-byte SecTAG** + **16-byte ICV** = **32 bytes** per link hop (`802.1AE`). Because MACsec terminates at each link end, it requires an L2-transparent path (dark fiber `DCI-CARRIER-A` or L2CP-enabled EPL) and cannot traverse `DCI-CARRIER-B` MPLS PE routers end-to-end.' },
      { term: 'CloudSec (Cisco VXLAN CloudSec / End-to-End DCI Encryption)', detail: '**CloudSec** encrypts VXLAN packets **between BGW-VIPs end-to-end across any Layer 3 WAN/ISN** (`DCI-CARRIER-B` IP/MPLS included) using `AES-GCM-256` with MKA-like/BGP key distribution, adding **40 bytes** (`16 B` CloudSec header + `16 B` ICV + `8 B` outer shim/alignment depending on ASIC encapsulation—totaling `90 bytes` above inner Ethernet). Because outer IP/UDP headers remain cleartext, `ISN-RS-01/02` and Carrier-B route and ECMP-hash normally.' },
      { term: 'IPsec ESP Tunnel Overhead (RFC 4303) & Performance Trade-offs', detail: 'When using software or crypto-engine **IPsec ESP** (`AES-256-GCM` tunnel mode over IPv4), overhead adds outer `20 B` IP + `8 B` ESP header + `8 B` IV + up to `16 B` padding/next-header + `16 B` ICV = **~60–72 bytes** (plus `8 B` NAT-T UDP if applicable), bringing total VXLAN+IPsec overhead to `~110–126 bytes`. Hardware-offloaded MACsec/CloudSec runs at `100G` wire-rate with sub-microsecond latency, whereas unaccelerated IPsec bottlenecks multi-100G DCIs.' }
    ],
    architectureDetails: [
      {
        term: 'Byte-Exact Stacked Header Anatomy Over EuroForge MTU 9216 DCI',
        title: 'Byte-Exact Stacked Header Anatomy Over EuroForge MTU 9216 DCI',
        detail: 'Encapsulation Stack (Inner 9000B Jumbo Payload -> Outer Wire Frame):\n```\n  +-------------+------------+--------------+-----------+---------+--------------+---------+\n  | Outer Eth   | Outer IPv4 | Outer UDP/   | CloudSec/ | VXLAN   | Inner Eth    | ICV/FCS |\n  | (14B/+4B Q) | (20B)      | NAT (8B)     | ESP Hdr   | (8B)    | (14B + 9000B)| (16+4B) |\n  +-------------+------------+--------------+-----------+---------+--------------+---------+\n  * Baseline VXLAN (9000B inner IP): 9000 + 14 + 50 = 9064B L2 (9050B L3 IP MTU)\n  * VXLAN + MACsec (32B):            9064 + 32      = 9096B wire frame\n  * VXLAN + CloudSec (~40B):         9064 + 40      = 9104B wire frame\n  * EuroForge Standard MTU = 9216B => Leaves >110B headroom for Q-in-Q + CloudSec + IPsec!\n```'
      },
      {
        term: 'Why EuroForge Standardizes on MTU 9216 Across Fabric, BGWs & Carriers',
        title: 'Why EuroForge Standardizes on MTU 9216 Across Fabric, BGWs & Carriers',
        detail: 'Configuring `system jumbomtu 9216` on all Nexus 9000 fabric switches, `mtu 9216` on `DCI-CARRIER-A`/`DCI-CARRIER-B` interfaces and `ISN-RS-01/02`, while keeping server NICs at `1500 B` (standard) or `9000 B` (storage/vMotion), preserves `216 bytes` of safety margin above `9000 B` inner payloads—comfortably absorbing VXLAN (`50–54 B`), CloudSec (`40 B`), MACsec (`32 B`), or carrier MPLS/Q-in-Q labels (`12–16 B`).'
      },
      {
        term: 'Precondition & Operational Risk Warning',
        title: 'Precondition & Operational Risk Warning',
        detail: 'Preconditions: Confirm `mtu 9216` on **every** intermediate device (`BGW-1/2`, `ISN-RS-01/02`, `DCI-CARRIER-A` transponder client ports, and `DCI-CARRIER-B` PE UNIs) before enabling `9000 B` host jumbo frames or CloudSec encryption. Operational Risk: Leaving one `ISN` subinterface or carrier UNI at `1500` or `9000` bytes causes Path MTU Blackholing—small SSH/BGP packets pass (`<1500 B`) while encrypted VXLAN jumbo frames (`~9104 B`) silently drop without ICMP `Frag-Needed` reaching the inner tenant host.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: Capture `checkpoint pre-cloudsec-mtu` before enabling CloudSec/MACsec or raising server MTU to `9000`. If jumbo VXLAN frames drop on `DCI-CARRIER-B`, temporarily clamp tenant firewall/host MSS or revert host jumbo MTU to `1500 B` (which fits easily inside a `1650 B` encrypted VXLAN envelope) while retaining `mtu 9216` on underlay links until the offending carrier/ISN hop is corrected.'
      }
    ],
    cliConfigs: [
      {
        title: 'Configure Global Jumbo MTU 9216 & DCI Interface MTU Verification on NX-OS 10.4(x) (Simulated evidence)',
        label: 'Configure Global Jumbo MTU 9216 & DCI Interface MTU Verification on NX-OS 10.4(x) (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9336C-FX2 BGW) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
configure terminal
  system jumbomtu 9216
  interface Ethernet1/1
    description DCI-CARRIER-A-DWDM-SRLG-NORTH
    no switchport
    mtu 9216
    ip address 10.100.254.1/30
  interface Ethernet1/2
    description DCI-CARRIER-B-MPLS-SRLG-SOUTH
    no switchport
    mtu 9216
    ip address 10.100.254.9/30`
      },
      {
        title: 'Audit End-to-End DCI DF-Bit Path MTU Across Stacked Overhead (Simulated evidence)',
        label: 'Audit End-to-End DCI DF-Bit Path MTU Across Stacked Overhead (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9336C-FX2 BGW) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show system jumbomtu
show interface Ethernet1/1 | include MTU
show interface Ethernet1/2 | include MTU
! Test 9216B L3 IP packet (9188B ICMP payload + 28B IP/ICMP = 9216B) with DF=1
ping 10.200.255.200 source 10.100.255.100 df-bit packet-size 9188 count 5`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show system jumbomtu` confirms `9216`, both `Ethernet1/1` (`DCI-CARRIER-A`) and `Ethernet1/2` (`DCI-CARRIER-B`) report `MTU 9216 bytes`, and `ping 10.200.255.200 ... df-bit packet-size 9188` completes `5/5` (`100%`) proving full underlay headroom for 9000B VXLAN + CloudSec/MACsec encapsulation.',
    comparisonTable: {
      title: 'DCI Transport Encryption Options: MACsec vs CloudSec vs IPsec ESP',
      headers: ['Engineering Parameter', 'MACsec (IEEE 802.1AE)', 'Cisco VXLAN CloudSec', 'IPsec ESP (RFC 4303)'],
      rows: [
        ['Encryption Scope', 'Hop-by-hop L2 link (cleartext inside PE/ISN)', 'End-to-end BGW-to-BGW over any L3 WAN', 'End-to-end IP tunnel across untrusted WAN'],
        ['Byte Overhead (Above VXLAN)', '+32 bytes (SecTAG + ICV)', '+40 bytes (CloudSec shim + ICV)', '+60 to +72 bytes (ESP + IV + Pad + ICV)'],
        ['Works Over DCI-CARRIER-B IP/MPLS?', 'No (terminates or drops at MPLS PE)', 'Yes (outer IP/UDP visible to PE/ISN)', 'Yes (routability via outer IP ESP)'],
        ['100G Line-Rate Hardware Offload', 'Native ASIC wire-rate on FX2/GX2', 'Native ASIC wire-rate on supported N9K BGWs', 'Requires dedicated crypto ASIC / IPsec gateways']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Small SSH and ICMP pings work between DC-ALPHA and DC-BETA, but TENANT-ERP jumbo-MTU storage snapshots hang at 0% progress',
        causes: [
          'An intermediate `ISN-RS-01` interface or `DCI-CARRIER-B` PE subinterface is set to `9000` bytes rather than `9216`, dropping `9050–9104 B` VXLAN/CloudSec frames (`DF=1`).',
          'Standard 64-byte pings and TCP handshakes pass undetected under the `9000 B` ceiling.'
        ],
        resolution: [
          'Run stepped `df-bit` pings (`8972`, `9022`, `9076`, `9188`) across `DCI-CARRIER-A` and `DCI-CARRIER-B` underlay VIPs to find the exact byte drop boundary.',
          'Raise the bottleneck ISN or carrier UNI MTU to `9216` (or `>= 9150` minimum) and re-verify `9188`-byte `df-bit` reachability.'
        ]
      },
      {
        symptom: 'MACsec MKA session between DC-ALPHA BGW-1 and DC-BETA BGW-1 fails to establish across a newly ordered Carrier-A EPL circuit',
        causes: [
          'Carrier-A provisioned a VLAN-tagged EVPL instead of port-based EPL and consumes or drops `01:80:C2:00:00:03` EAPOL MKA frames.',
          'Or CAK/CKN pre-shared key mismatch or wrong `cipher-suite` (`GCM-AES-256` vs `GCM-AES-XPN-256`) on BGWs.'
        ],
        resolution: [
          'Verify `show macsec mka session` on both BGWs and confirm identical `CKN`/`CAK` and `XPN-256` cipher support for `100G` ports.',
          'Test MKA frame transparency with Carrier-A or switch encryption architecture to end-to-end **CloudSec** over L3 DCI so L2CP rules no longer matter.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Calculating Stacked VXLAN+Encryption MTU & Running DF-Bit Boundary Tests',
      objectives: [
        'Compute exact wire-frame sizes for `1500 B` and `9000 B` inner IP payloads under VXLAN, MACsec, CloudSec, and IPsec.',
        'Verify `system jumbomtu 9216` and stepped `df-bit` ICMP validation between `DC-ALPHA` and `DC-BETA` BGW loopbacks.'
      ],
      steps: [
        'Complete a byte-addition worksheet for `9000 B` inner IP payload + `14 B` inner Ethernet + `50 B` VXLAN + `40 B` CloudSec + `4 B` Q-in-Q tag, verifying margin beneath `9216 B`.',
        'Configure `system jumbomtu 9216` and `mtu 9216` on simulated `DCI-CARRIER-A`/`B` BGW interfaces.',
        'Execute `ping <remote-bgw-vip> source <local-bgw-vip> df-bit packet-size 9188` and document why `9188 + 20 IP + 8 ICMP = 9216` validates full L3 MTU.'
      ]
    },
    interviewQA: [
      {
        q: 'Why does a 1500-byte MTU setting on a DCI underlay circuit fail to carry standard 1500-byte VXLAN-encapsulated tenant packets?',
        a: 'B1-B2: VXLAN adds 50 to 54 bytes of extra headers around every packet, pushing a 1500-byte payload past 1550 bytes and causing drops when DF is set. Senior Detail: VXLAN prepends `14 B` outer Ethernet, `20 B` outer IPv4, `8 B` UDP, and `8 B` VXLAN (`50 B` total, `54 B` with dot1q). Because VTEPs set `DF=1` on outer IP headers, a `1500 B` underlay link drops full-size `1500 B` inner frames silently. EuroForge mandates `MTU 9216` across all fabric, ISN, and DCI links. Follow-up: What is the minimum L3 IP MTU needed for 1500B inner frames without encryption? `1550` bytes (`1554` with 802.1Q).',
        difficulty: 'Foundation'
      },
      {
        q: 'Compare MACsec (802.1AE) and Cisco CloudSec for securing traffic across EuroForge DCI-CARRIER-A and DCI-CARRIER-B.',
        a: 'B1-B2: MACsec encrypts single L2 links hop-by-hop, whereas CloudSec encrypts VXLAN packets end-to-end across routed L3 carrier networks. Senior Detail: MACsec (`+32 B` overhead) works on `DCI-CARRIER-A` dark-fiber/DWDM waves because the optical path is L2-transparent, but fails across `DCI-CARRIER-B` routed IP/MPLS because Carrier-B PE routers terminate Ethernet at Layer 3. CloudSec (`+40 B` overhead) encrypts VXLAN payloads directly between `DC-ALPHA` and `DC-BETA` BGW-VIPs while leaving outer IP/UDP visible for Carrier-B routing and ECMP. Follow-up: Why use `GCM-AES-XPN-256` on 100G MACsec links? Standard 32-bit packet numbers wrap in under 30 seconds at 100G; Extended Packet Numbering (`64-bit XPN`) prevents constant SAK rekeying.',
        difficulty: 'Intermediate'
      },
      {
        q: 'If a server uses 9000-byte jumbo frames inside TENANT-ERP VLAN 110 and traffic traverses VXLAN + CloudSec + carrier Q-in-Q over DCI, is 9050 bytes of underlay MTU sufficient? Prove it byte by byte.',
        a: 'B1-B2: No—9050 bytes covers VXLAN alone but leaves no room for CloudSec or carrier VLAN tags, causing silent jumbo drops. Senior Detail: Sum the stack: `9000 B` inner IP + `14 B` inner Eth = `9014 B` inner frame; add `50 B` VXLAN = `9064 B`; add `40 B` CloudSec = `9104 B`; add `4 B` carrier S-VLAN Q-in-Q = `9108 B` (`9112 B` with FCS considerations). Thus `9050 B` drops every jumbo frame! Setting `MTU 9216` on all interfaces provides >100 bytes of spare margin. Follow-up: How do you test this from NX-OS CLI? Use `ping <remote-vip> df-bit packet-size 9188` (`9188 + 20 IP + 8 ICMP = 9216`).',
        difficulty: 'Senior'
      },
      {
        q: 'Compliance demands end-to-end encryption across DCI-CARRIER-B (2x100G IP/MPLS) to DR-GAMMA, and someone proposes building software IPsec tunnels on Linux/firewall appliances in front of the BGWs. Critique and defend an alternative.',
        a: 'B1-B2: Software IPsec appliances choke 100G DCI throughput, add latency/jitter, and add ~72 bytes of overhead plus operational complexity. Senior Detail: Hairpinning `2x100G` DCI traffic through external firewall/Linux IPsec boxes introduces multi-appliance bottlenecks, stateful asymmetric-routing risks, and `~110–126 B` combined VXLAN+IPsec overhead. Defend **hardware-offloaded CloudSec** directly on Nexus 9000 BGW ASICs (where supported on NX-OS 10.4(x) FX2/GX2/FX3 models) for wire-rate `AES-GCM-256` across `DCI-CARRIER-B` and `DR-GAMMA`, paired with `MACsec XPN-256` on `DCI-CARRIER-A` dark fiber if optical link-layer encryption is also mandated. Follow-up: What if an older BGW lacks CloudSec ASIC support? Upgrade the BGW slice to CloudSec-capable Nexus 9000 hardware or offload to hardware-accelerated IPsec routers sized for contracted DCI CIR.',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS VXLAN Configuration Guide 10.4(x)', url: REFS.nxVxlanBook104 },
      { label: 'RFC 4303 — IP Encapsulating Security Payload (ESP)', url: REFS.rfc4303 }
    ]
  });

  // =========================================================================
  // 7. ms5d2c-dci-topologies-active-dr
  // =========================================================================
  addTopic(cisco, CAT, SUB_DCI, {
    id: 'ms5d2c-dci-topologies-active-dr',
    title: 'DCI Topology Selection: Active/Standby, Active/Active, Primary-DR & Multi-Regional Colocation',
    level: 'Principal',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Select and defend EuroForge site operational models across Active/Active DC-ALPHA & DC-BETA, Primary-DR DR-GAMMA, and Multi-Regional Colocation hubs based on RPO/RTO targets, application state synchronization, and routing convergence.',
    tags: ['Active/Active', 'Active/Standby', 'Primary-DR', 'Colocation', 'RPO/RTO', 'EuroForge'],
    overview: 'A DCI network only mirrors the operational model of the compute, storage, and database tiers running atop it. Architects choose among four macro topologies: **Active/Standby** (single production DC, cold/warm standby), **Active/Active** (both `DC-ALPHA` and `DC-BETA` actively serving production users simultaneously), **Primary-DR** (`DR-GAMMA` site-id `300` preserving geo-isolated asynchronous recovery), and **Multi-Regional Colocation** (carrier-neutral hubs anchoring WAN/Cloud on-ramps). Misaligning DCI topology with application state guarantees—such as running Active/Active networking in front of a single-writer database—produces split-brain corruption rather than higher availability.',
    keyConcepts: [
      { term: 'Active/Standby vs Primary-DR (DC-ALPHA -> DR-GAMMA)', detail: 'In **Active/Standby** or **Primary-DR**, all production writes execute in one site while `DR-GAMMA` (`site-id 300`, `10.230.0.0/16`) receives asynchronous snapshots (`RPO 5–15 min`). Network routing is deterministic (primary site advertises preferred `/16` or `/24` metrics), avoiding cross-WAN database locking and stateful firewall split-paths.' },
      { term: 'True Active/Active (DC-ALPHA + DC-BETA)', detail: 'In **Active/Active**, both `DC-ALPHA` (`site-id 100`) and `DC-BETA` (`site-id 200`) process live workloads concurrently. True Active/Active requires either **shared-nothing application sharding** (e.g., Plant-North users pinned to `DC-ALPHA`, Plant-South to `DC-BETA`) or **multi-master/synchronous storage clustering** within `< 2 ms` RTT (`0.6 ms` over `DCI-CARRIER-A`).' },
      { term: 'Tri-Site Hybrid Topology (EuroForge Standard)', detail: 'EuroForge combines **Active/Active metro** (`DC-ALPHA` + `DC-BETA` over `52 km` DWDM for high availability against local power/rack failures) with **Geo-Remote Primary-DR** (`DR-GAMMA` `420 km` away over `DCI-CARRIER-B` IP/MPLS to survive regional floods, grid blackouts, or metro fiber cuts).' },
      { term: 'Multi-Regional Colocation Hub (Carrier-Neutral Edge)', detail: 'Colocation hubs place `ISN-RS-01/02` (`ASN 65099`), SD-WAN/MPLS aggregators, and cloud direct connects (ExpressRoute/Direct Connect) in carrier-neutral facilities so losing one enterprise data center never isolates manufacturing plants or cloud workloads from the surviving site.' }
    ],
    architectureDetails: [
      {
        term: 'EuroForge Tri-Site Active/Active + Geo-DR Topology',
        title: 'EuroForge Tri-Site Active/Active + Geo-DR Topology',
        detail: 'Tri-Site Operational Topology:\n```\n  +--------------------------- METRO REGION (0.6 ms RTT) ---------------------------+\n  |  DC-ALPHA (site-id 100, Active) <=== DCI-CARRIER-A/B ===> DC-BETA (site-id 200, Active) |\n  +---------------------------------------+-----------------------------------------+\n                                          |\n                              ISN-RS-01/02 (ASN 65099)\n                             [Carrier-Neutral Colo Edge]\n                                          |\n                                  (7 ms Async WAN)\n                                          v\n                           DR-GAMMA (site-id 300, Geo-DR Standby)\n```'
      },
      {
        term: 'Split-Brain & Witness Placement Rules',
        title: 'Split-Brain & Witness Placement Rules',
        detail: 'Any two-site Active/Active cluster (`DC-ALPHA` + `DC-BETA`) faces a **50/50 quorum tie** if both `DCI-CARRIER-A` and `DCI-CARRIER-B` fail simultaneously. A **third-site tiebreaker / witness** MUST reside in a neutral failure domain (`DR-GAMMA` or Colocation hub `ISN` site) reachable via independent WAN paths—never inside `DC-ALPHA` or `DC-BETA`.'
      },
      {
        term: 'Precondition & Operational Risk Warning',
        title: 'Precondition & Operational Risk Warning',
        detail: 'Preconditions: Validate application clustering architecture (single-writer vs multi-master), witness placement in `DR-GAMMA`/Colo, and exact `RPO`/`RTO` SLAs before declaring a service Active/Active. Operational Risk: Turning on Active/Active GSLB/BGP across `DC-ALPHA` and `DC-BETA` for a stateful ERP database without quorum witness enforcement causes **split-brain writes**, requiring manual database reconciliation that destroys recovery time objectives.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: Maintain an automated BGP + GSLB "Pin-to-Single-Site" operational mode (`DC-ALPHA` primary, `DC-BETA` passive) via pre-staged `route-map` policies (`MED`/`AS-path prepend`) and DNS health checks. If Active/Active cross-site latency or firewall state errors emerge, execute the pin-to-`DC-ALPHA` playbook to restore deterministic Active/Standby routing in under 60 seconds without disrupting established `TENANT-ERP` sessions.'
      }
    ],
    cliConfigs: [
      {
        title: 'ISN-RS-01 Route-Server Multi-Site EVPN Reflection Across Tri-Site EuroForge (NX-OS 10.4(x)) (Simulated evidence)',
        label: 'ISN-RS-01 Route-Server Multi-Site EVPN Reflection Across Tri-Site EuroForge (NX-OS 10.4(x)) (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (ISN-RS-01 ASN 65099) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! ISN-RS-01 acts as pure eBGP EVPN route-server (no VXLAN data-plane termination)
configure terminal
  router bgp 65099
    bgp router-id 10.99.255.1
    address-family l2vpn evpn
      retain route-target all
    neighbor 10.100.255.100 remote-as 65100
      description DC-ALPHA-BGW-1-SITE-100
      ebgp-multihop 5
      update-source loopback0
      address-family l2vpn evpn
        send-community both
        rewrite-evpn-rt-asn
    neighbor 10.200.255.200 remote-as 65200
      description DC-BETA-BGW-1-SITE-200
      ebgp-multihop 5
      update-source loopback0
      address-family l2vpn evpn
        send-community both
        rewrite-evpn-rt-asn
    neighbor 10.230.255.230 remote-as 65300
      description DR-GAMMA-BGW-1-SITE-300
      ebgp-multihop 5
      update-source loopback0
      address-family l2vpn evpn
        send-community both
        rewrite-evpn-rt-asn`
      },
      {
        title: 'Verify Tri-Site EVPN Peering & Site-ID Separation on ISN-RS-01 (Simulated evidence)',
        label: 'Verify Tri-Site EVPN Peering & Site-ID Separation on ISN-RS-01 (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (ISN-RS-01 ASN 65099) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show bgp l2vpn evpn summary
show bgp l2vpn evpn route-type 5 | include 10.100|10.200|10.230`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show bgp l2vpn evpn summary` on `ISN-RS-01` (`ASN 65099`) displays established `eBGP-multihop` sessions to `site-id 100` (`DC-ALPHA`), `site-id 200` (`DC-BETA`), and `site-id 300` (`DR-GAMMA`), with `rewrite-evpn-rt-asn` seamlessly translating per-site Auto-RTs across different ASNs.',
    comparisonTable: {
      title: 'DCI Topology Selection Matrix',
      headers: ['Topology Model', 'RPO / RTO Profile', 'Latency Requirement', 'Operational Complexity & Split-Brain Risk'],
      rows: [
        ['Active/Standby (Single Prod)', 'RPO 5–60 min / RTO 15–60 min', 'Flexible (5–50+ ms)', 'Low complexity; zero Active/Active split-brain risk'],
        ['Metro Active/Active (DC-ALPHA + DC-BETA)', 'RPO ~0 / RTO seconds–minutes', '<= 2 ms RTT strictly enforced', 'High; requires neutral witness (DR-GAMMA) + symmetric firewalls'],
        ['Primary-DR (Async Geo-Site)', 'RPO 1–15 min / RTO 10–30 min', '5–30 ms (BDP tuned)', 'Moderate; deterministic routing, tested DR runbooks'],
        ['Multi-Regional Colo Hub', 'Survives single DC loss for WAN/Cloud', '< 5 ms to metro DCs', 'Moderate; decouples ISN & WAN edge from DC failure']
      ]
    },
    troubleshooting: [
      {
        symptom: 'After enabling Active/Active GSLB across DC-ALPHA and DC-BETA, users report intermittent database lock errors and stale reads',
        causes: [
          'The backend ERP database is single-master (primary in `DC-ALPHA`, read-replica in `DC-BETA`) while GSLB routes write transactions to app servers in `DC-BETA` across the DCI or onto the read-only replica.',
          'App tier in `DC-BETA` opens cross-DCI database connections per query, multiplying transaction latency.'
        ],
        resolution: [
          'Align GSLB and app routing with database topology: pin active write-heavy ERP app instances to `DC-ALPHA` (`Active/Passive` per app tier) or shard tenants cleanly across sites.',
          'Run cross-site latency profiling before shifting any stateful tier to Active/Active.'
        ]
      },
      {
        symptom: 'EVPN routes from DR-GAMMA (ASN 65300) arrive on ISN-RS-01 but fail to import into TENANT-SHARED on DC-ALPHA (ASN 65100)',
        causes: [
          '`retain route-target all` or `rewrite-evpn-rt-asn` is missing on `ISN-RS-01` (`ASN 65099`), causing NX-OS to discard EVPN routes with mismatched Auto-RTs (`65300:50900` vs `65100:50900`).',
          'Or manual `route-target` values differ across `DC-ALPHA` and `DR-GAMMA` VRF definitions.'
        ],
        resolution: [
          'Verify `retain route-target all` globally under `address-family l2vpn evpn` and `rewrite-evpn-rt-asn` per eBGP neighbor on `ISN-RS-01/02`, or standardize explicit multi-site `route-target both 65099:50900` across sites.',
          'Confirm import via `show bgp l2vpn evpn vrf TENANT-SHARED` on `DC-ALPHA` BGW.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Designing Tri-Site EVPN Route Reflection & Quorum Witness Placement',
      objectives: [
        'Configure `ISN-RS-01` (`ASN 65099`) for multi-ASN EVPN route reflection with `retain route-target all` and `rewrite-evpn-rt-asn`.',
        'Verify deterministic split-brain witness placement outside `DC-ALPHA` and `DC-BETA`.'
      ],
      steps: [
        'Inspect `ISN-RS-01` BGP EVPN peering configs for `ASN 65100`, `65200`, and `65300`, noting `ebgp-multihop 5` and `update-source loopback0`.',
        'Simulate an isolated loss of both `DCI-CARRIER-A` and `DCI-CARRIER-B` between `DC-ALPHA` and `DC-BETA` while retaining WAN access to `DR-GAMMA`: verify which site wins quorum witness lock.',
        'Validate via `show bgp l2vpn evpn summary` that `DR-GAMMA` receives `TENANT-ERP` and `TENANT-SHARED` prefixes without `DC-ALPHA`/`DC-BETA` data-plane loops.'
      ]
    },
    interviewQA: [
      {
        q: 'What is the fundamental difference between an Active/Active metro DCI topology and a Primary-DR geo-remote topology?',
        a: 'B1-B2: Active/Active runs live production traffic in both sites at once, whereas Primary-DR keeps the remote site as standby for regional disasters. Senior Detail: EuroForge uses `DC-ALPHA` and `DC-BETA` (`0.6 ms` RTT over `DCI-CARRIER-A`) for Active/Active metro resilience, while `DR-GAMMA` (`420 km`, `7 ms` RTT) operates as Primary-DR with asynchronous replication (`RPO 5–15 min`). Active/Active requires ultra-low latency (`<= 2 ms`), third-site witness quorum, and symmetric egress control, whereas Primary-DR prioritizes clean regional isolation over instant write mirroring. Follow-up: Why not make all three sites Active/Active? A `420 km` (`7 ms`) RTT breaks synchronous storage/ERP transaction performance.',
        difficulty: 'Foundation'
      },
      {
        q: 'Why must a cluster witness or quorum tiebreaker for an Active/Active DC-ALPHA + DC-BETA deployment never be hosted inside DC-ALPHA or DC-BETA?',
        a: 'B1-B2: Putting the witness in one of the two data centers causes split-brain or full outage when the DCI link breaks. Senior Detail: If `DC-ALPHA` and `DC-BETA` lose both `DCI-CARRIER-A` and `DCI-CARRIER-B`, each site sees the other as dead. If the witness lived inside `DC-ALPHA`, `DC-ALPHA` would hold `2/3` votes even if `DC-ALPHA` was the site isolated from manufacturing plants, forcing a bad failover or dual-write split-brain. Hosting the witness in `DR-GAMMA` (`site-id 300`) or a neutral Colo hub ensures whichever DC retains plant/WAN visibility wins quorum cleanly. Follow-up: What happens if `DR-GAMMA` loses contact with both DCs simultaneously? Quorum freezes safely rather than permitting conflicting writes.',
        difficulty: 'Intermediate'
      },
      {
        q: 'Why does EuroForge place ISN-RS-01 and ISN-RS-02 (ASN 65099) inside carrier-neutral colocation facilities rather than inside DC-ALPHA and DC-BETA?',
        a: 'B1-B2: Placing ISN route servers in neutral colocation keeps control-plane reflection and WAN routing alive even if an entire enterprise DC goes dark. Senior Detail: If `ISN-RS-01` lived inside `DC-ALPHA` and `ISN-RS-02` inside `DC-BETA`, a dual failure or maintenance on `DC-ALPHA` would leave `DC-BETA` and `DR-GAMMA` dependent on one route server. Carrier-neutral colocation also hosts dual MPLS/SD-WAN/Cloud on-ramps (`ASN 65099`), acting as a resilient neutral spine between `DC-ALPHA`, `DC-BETA`, and `DR-GAMMA` without hair-pinning plant traffic through a down DC. Follow-up: Does `ISN-RS-01` need VXLAN NVE interfaces? No—an ISN router forwards only IP underlay packets (`BGW-VIP` to `BGW-VIP`) and reflects `l2vpn evpn` BGP routes.',
        difficulty: 'Senior'
      },
      {
        q: 'A business unit demands "Active/Active zero-RPO" for a legacy single-instance Oracle ERP database across DC-ALPHA and DC-BETA. How do you address the gap between business request and technical reality?',
        a: 'B1-B2: Active/Active networking alone cannot make a single-instance database run in two places at once; the database architecture itself must support multi-node clustering or active-standby failover. Senior Detail: Explain that stretching `L2VNI 10110` (`VLAN 110`) across `DC-ALPHA` and `DC-BETA` provides IP mobility and fast VM restart/vMotion, **not** multi-master database concurrency. Without RAC/clustered shared storage (`<= 2 ms` RTT over `DCI-CARRIER-A`) plus a neutral `DR-GAMMA` witness, running instances in both sites causes data corruption. Offer two valid options: (1) Active/Passive ERP app+DB in `DC-ALPHA` with fast storage-replicated VM restart into `DC-BETA` (`RPO ~0` sync over DWDM, `RTO ~2–5 min`), or (2) invest in clustered active/active DB software before enabling Active/Active GSLB. Follow-up: How do you present this cleanly to leadership? Frame it as data-integrity risk vs clustering license cost rather than a network limitation.',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS VXLAN Configuration Guide 10.4(x)', url: REFS.nxVxlanBook104 },
      { label: 'RFC 7432 — BGP MPLS-Based Ethernet VPN', url: REFS.rfc7432 }
    ]
  });

  // =========================================================================
  // 8. ms5d2c-dci-mfg-site-to-dc
  // =========================================================================
  addTopic(cisco, CAT, SUB_DCI, {
    id: 'ms5d2c-dci-mfg-site-to-dc',
    title: 'Industrial Manufacturing Site-to-DC & ERP/WMS Connectivity Architecture',
    level: 'Principal',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Connect EuroForge CNC/PLC production plants and automated warehouses to DC-ALPHA, DC-BETA, and DR-GAMMA using deterministic WAN edge ingress, Purdue-zone VRF separation (TENANT-ERP vs TENANT-OT-WMS), and resilient local survivability.',
    tags: ['Manufacturing', 'OT/WMS', 'Purdue Model', 'ERP', 'WAN-to-DC', 'EuroForge'],
    overview: 'In **EuroForge Precision Manufacturing GmbH**, a DCI outage or suboptimal site-to-DC failover directly halts CNC machining lines, AGV warehouse shuttles, and ERP barcode scanners. Manufacturing plants connect over dual WAN transports (MPLS + SD-WAN/Internet) into **DC-ALPHA** and **DC-BETA** Border Leafs, landing inside strictly segmented tenant VRFs: **TENANT-ERP** (`L3VNI 50100`, corporate SAP/ERP), **TENANT-OT-WMS** (`L3VNI 50200`, non-stretched Warehouse Management & MES execution), and **TENANT-SHARED** (`L3VNI 50900`, Active Directory, DNS, NTP, and jump-hosts). Designing plant-to-DC ingress separately from BGW DCI prevents plant WAN flaps from cascading into inter-DC VXLAN tunnels.',
    keyConcepts: [
      { term: 'Purdue Model Zone Segmentation Across WAN & EVPN VRFs', detail: 'Industrial Control Systems (Purdue Levels 0–3) must never share an L2 broadcast domain or default VRF with corporate ERP/IT workloads. Plant firewalls terminate local OT zones and establish distinct eBGP/VRF-Lite WAN subinterfaces into `TENANT-OT-WMS` (`L3VNI 50200`) and `TENANT-ERP` (`L3VNI 50100`), forcing all cross-tenant IT/OT inspection through `TENANT-SHARED` (`L3VNI 50900`) perimeter firewalls.' },
      { term: 'Border Leaf (Plant WAN Ingress) vs BGW (Inter-DC DCI) Role Separation', detail: 'Plant SD-WAN/MPLS routers peer with **Border Leafs** (`North-South`), **not** directly onto the inter-DC **BGW** links (`East-West DCI`). When a plant link flaps or `DC-ALPHA` Border Leaf drains for maintenance, plant traffic shifts to `DC-BETA` Border Leafs cleanly, using `DCI-CARRIER-A`/`B` only if the active ERP/WMS backend sits in `DC-ALPHA`.' },
      { term: 'Local Plant Edge Survivability (Buffer-and-Forward MES/WMS)', detail: 'No WAN or DCI design eliminates 100% of external fiber cuts. EuroForge plants deploy local **Edge MES/WMS cache nodes** capable of buffering `4–8 hours` of barcode scans, CNC G-code recipes, and pallet labels locally whenever both WAN uplinks drop, resynchronizing cleanly once connectivity to `DC-ALPHA`/`DC-BETA` restores.' },
      { term: 'Deterministic Primary-Site Preference & Fast WAN Failover', detail: 'Each manufacturing plant is homed with asymmetric BGP `Local-Preference` / `MED` toward its nearest primary DC (`DC-ALPHA` for Plants 1–4, `DC-BETA` for Plants 5–8) with **BFD** (`100 ms x 3`) on WAN handoffs so sub-second failover matches WMS scanner session timeouts (`~2–3 s`) without dropping active TCP sockets.' }
    ],
    architectureDetails: [
      {
        term: 'EuroForge Plant-to-DC Border Leaf & DCI Integration',
        title: 'EuroForge Plant-to-DC Border Leaf & DCI Integration',
        detail: 'Plant WAN -> Border Leaf -> VRF -> BGW DCI Flow:\n```\n  [Plant-1 OT/WMS FW] --(VRF OT-WMS)--> [DC-ALPHA Border Leaf] --L3VNI 50200--> [WMS App]\n         |                                                                          |\n         +---(Backup MPLS/SD-WAN)-----> [DC-BETA Border Leaf] ===(DCI-A/B if needed)===\n\n  [Plant-1 ERP Edge]  --(VRF ERP)-----> [DC-ALPHA Border Leaf] --L3VNI 50100--> [ERP VLAN 110]\n  *Zero direct OT-to-ERP route leaking inside fabric; cross-VRF flows transit NGFW.*\n```'
      },
      {
        term: 'Preventing Plant WAN Hairpinning Across DCI-CARRIER-A/B',
        title: 'Preventing Plant WAN Hairpinning Across DCI-CARRIER-A/B',
        detail: 'If Plant-1’s ERP backend lives in `DC-ALPHA` (`VLAN 110` / `L2VNI 10110`), advertising `10.100.110.0/24` at equal metric from both `DC-ALPHA` and `DC-BETA` Border Leafs causes Plant-1 traffic to hit `DC-BETA` over WAN and cross `DCI-CARRIER-A` unnecessarily. By injecting `/32` EVPN host routes (or site-weighted `/24` MEDs aligned with active workload placement), Plant-1 enters directly at `DC-ALPHA`.'
      },
      {
        term: 'Precondition & Operational Risk Warning',
        title: 'Precondition & Operational Risk Warning',
        detail: 'Preconditions: Confirm strict VRF separation between `TENANT-OT-WMS` (`L3VNI 50200`) and `TENANT-ERP` (`L3VNI 50100`) on both plant edge routers and DC Border Leafs, and verify NTP/DNS dependencies in `TENANT-SHARED` (`L3VNI 50900`) are reachable locally at each DC. Operational Risk: Leaking `TENANT-OT-WMS` routes into `TENANT-ERP` on a Border Leaf without passing through stateful OT/IT firewalls exposes factory PLCs to corporate IT ransomware propagation across every connected plant.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: Maintain `checkpoint pre-plant-wan-cutover` on `DC-ALPHA` and `DC-BETA` Border Leafs prior to adjusting plant BGP MED/Local-Pref or VRF-Lite subinterfaces. If a manufacturing plant reports WMS scanner stalls during cutover, withdraw the new `DC-BETA` advertisement or revert `route-map RM-PLANT-WAN-IN` so plant ingress pins back onto `DC-ALPHA` within one BGP/BFD cycle (< 5 seconds).'
      }
    ],
    cliConfigs: [
      {
        title: 'Border Leaf VRF-Lite eBGP Handoff for TENANT-ERP & TENANT-OT-WMS (NX-OS 10.4(x)) (Simulated evidence)',
        label: 'Border Leaf VRF-Lite eBGP Handoff for TENANT-ERP & TENANT-OT-WMS (NX-OS 10.4(x)) (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 93180YC-FX3 Border Leaf) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Dedicated VRF-Lite subinterfaces separating Plant ERP and OT-WMS WAN edge
configure terminal
  interface Ethernet1/45.101
    description PLANT-WAN-HANDOFF-TENANT-ERP
    encapsulation dot1q 101
    vrf member TENANT-ERP
    mtu 9216
    ip address 10.100.250.1/30
  interface Ethernet1/45.202
    description PLANT-WAN-HANDOFF-TENANT-OT-WMS
    encapsulation dot1q 202
    vrf member TENANT-OT-WMS
    mtu 9216
    ip address 10.100.250.5/30
  router bgp 65100
    vrf TENANT-ERP
      neighbor 10.100.250.2 remote-as 65401
        bfd
        address-family ipv4 unicast
    vrf TENANT-OT-WMS
      neighbor 10.100.250.6 remote-as 65401
        bfd
        address-family ipv4 unicast`
      },
      {
        title: 'Verify Per-VRF Plant BGP Peering, BFD & Route Isolation on Border Leaf (Simulated evidence)',
        label: 'Verify Per-VRF Plant BGP Peering, BFD & Route Isolation on Border Leaf (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 93180YC-FX3 Border Leaf) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show bgp ipv4 unicast summary vrf TENANT-ERP
show bgp ipv4 unicast summary vrf TENANT-OT-WMS
show ip route vrf TENANT-OT-WMS 10.100.210.0/24
show bfd neighbors vrf TENANT-OT-WMS`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show bgp ipv4 unicast summary vrf TENANT-ERP` and `vrf TENANT-OT-WMS` display isolated eBGP sessions to `ASN 65401` with active `BFD`, confirming plant OT-WMS and corporate ERP routes never mix inside the fabric routing table.',
    comparisonTable: {
      title: 'EuroForge Manufacturing VRF Isolation & DCI Handling Matrix',
      headers: ['Tenant VRF', 'L3VNI / L2VNI', 'Inter-Site DCI Mode', 'Plant WAN & Security Policy'],
      rows: [
        ['TENANT-ERP', 'L3VNI 50100 / L2VNI 10110 (VLAN 110)', 'EVPN Multi-Site L2 + L3 Type-5', 'Separate VRF-Lite subinterface; stateful firewall between ERP & OT'],
        ['TENANT-OT-WMS', 'L3VNI 50200 / Local L2 only', 'Routed L3 EVPN Type-5 only', 'Strict non-stretched subnets; local plant MES/WMS buffer backup'],
        ['TENANT-SHARED', 'L3VNI 50900 / Local L2 only', 'Routed L3 EVPN Type-5 + Firewall', 'Hosts DNS/AD/NTP & OT jump-hosts with MFA inspection']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Warehouse handheld WMS scanners at Plant-2 freeze for 45 seconds when DC-ALPHA Border Leaf-1 is rebooted for NX-OS patching',
        causes: [
          'Plant-2 WAN BGP peer relies on default `60s/180s` BGP hold timers instead of `BFD` (`100 ms x 3`), delaying failover to `Border Leaf-2` / `DC-BETA`.',
          'TCP keepalives on handheld scanners time out before BGP shifts traffic.'
        ],
        resolution: [
          'Enable `bfd` on both plant WAN eBGP sessions (`100 ms` min-tx/rx, multiplier `3` -> `300 ms` detection) alongside graceful BGP shutdown (`bgp graceful-shutdown`) prior to Border Leaf maintenance.',
          'Validate sub-second convergence in lab before maintenance windows.'
        ]
      },
      {
        symptom: 'Plant-1 OT engineers cannot reach the OT jump-host in TENANT-SHARED (L3VNI 50900) after moving a WMS server to DC-BETA',
        causes: [
          'Firewall policy or route-leaking prefix-list between `TENANT-OT-WMS` (`L3VNI 50200`) and `TENANT-SHARED` (`L3VNI 50900`) permits only `DC-ALPHA` subnet `10.100.210.0/24` and omits `DC-BETA` `10.200.220.0/24`.',
          'Because `TENANT-OT-WMS` is non-stretched, the migrated server received a new IP in `10.200.220.0/24`.'
        ],
        resolution: [
          'Update `TENANT-SHARED` perimeter firewall rules and shared-services route-maps to recognize both `10.100.210.0/24` (`DC-ALPHA`) and `10.200.220.0/24` (`DC-BETA`).',
          'Verify return route visibility in `show ip route vrf TENANT-SHARED` on both `DC-ALPHA` and `DC-BETA` Border Leafs.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Manufacturing Multi-VRF WAN Ingress & Sub-Second BFD Failover Validation',
      objectives: [
        'Configure isolated VRF-Lite subinterfaces (`TENANT-ERP` and `TENANT-OT-WMS`) on a Nexus 9000 Border Leaf.',
        'Verify BFD failover timing and zero route leakage between OT-WMS and ERP.'
      ],
      steps: [
        'Examine `Ethernet1/45.101` (`TENANT-ERP`) and `Ethernet1/45.202` (`TENANT-OT-WMS`) subinterface configs and verify separate BGP `vrf` stanzas.',
        'Verify `show ip route vrf TENANT-OT-WMS` contains no `10.100.110.0/24` (`TENANT-ERP`) routes directly without traversing the firewall.',
        'Simulate an administrative shutdown of the primary Border Leaf WAN port while pinging `TENANT-OT-WMS` from a plant node to confirm BFD shifts traffic to the backup Border Leaf in under 1 second.'
      ]
    },
    interviewQA: [
      {
        q: 'Why does EuroForge separate plant WAN Border Leafs from inter-DC Multi-Site Border Gateways (BGWs)?',
        a: 'B1-B2: Keeping plant WAN ingress on Border Leafs and inter-DC DCI on BGWs stops WAN flaps from destabilizing VXLAN Multi-Site tunnels. Senior Detail: Border Leafs terminate external VRF-Lite/eBGP sessions to plants and firewalls (`North-South`), whereas BGWs terminate `loopback100` VIPs and `DCI-CARRIER-A`/`B` (`East-West DCI`). Separating roles isolates plant SD-WAN/MPLS churn, prevents firewall asymmetric hairpinning on BGWs, and lets NX-OS upgrades occur independently on WAN edges vs DCI edges. Follow-up: Can a small site collapse Border Leaf and BGW onto one switch? Yes, in budget/small pods ("Border-Gateway-Leaf"), but EuroForge production DCs keep them separate.',
        difficulty: 'Foundation'
      },
      {
        q: 'How does Purdue-model segmentation dictate whether TENANT-OT-WMS should stretch VLANs across DC-ALPHA and DC-BETA?',
        a: 'B1-B2: OT and WMS networks must stay isolated per site so a shop-floor fault or worm cannot spread across data centers. Senior Detail: `TENANT-OT-WMS` (`L3VNI 50200`) enforces non-stretched L3 subnets (`10.100.210.0/24` in `DC-ALPHA`, `10.200.220.0/24` in `DC-BETA`). Not stretching L2 prevents chatty industrial broadcast/ARP protocols from crossing `DCI-CARRIER-A/B`, forces inter-zone ERP/OT communication through `TENANT-SHARED` firewalls, and isolates each plant-to-DC failure domain. Follow-up: How do WMS clients fail over if `DC-ALPHA` goes offline? DNS/GSLB or client failover points scanners to the `DC-BETA` `10.200.220.x` VIP.',
        difficulty: 'Intermediate'
      },
      {
        q: 'How do you prevent plant traffic bound for TENANT-ERP VLAN 110 (hosted in DC-ALPHA) from entering DC-BETA WAN routers and tromboning over DCI-CARRIER-A?',
        a: 'B1-B2: Steer plant BGP metrics toward DC-ALPHA where the active ERP server lives, or advertise host-specific routes if supported. Senior Detail: If both `DC-ALPHA` and `DC-BETA` Border Leafs advertise `10.100.110.0/24` equally into the plant WAN, a plant closer to `DC-BETA` enters `DC-BETA` and crosses `DCI-CARRIER-A` to reach the ERP VM in `DC-ALPHA`. By setting stronger BGP `MED`/`Local-Pref` on `DC-ALPHA` for `10.100.110.0/24` (or advertising `/32` EVPN host routes out of the Border Leaf where the VM resides), plant flows enter directly at `DC-ALPHA`. Follow-up: What risk arises when exporting `/32` host routes into a legacy plant MPLS PE? Exhausting carrier VPN `maximum-prefix` limits; always summarize or bound host-route injection.',
        difficulty: 'Senior'
      },
      {
        q: 'Factory operations complain that a 15-minute WAN/DCI outage caused an entire shift of CNC pallet tracking to stop. Defend a joint network + application resilience design.',
        a: 'B1-B2: Networks can reduce outage duration with dual carriers and BFD, but only local plant edge buffering keeps CNC lines running during total WAN cuts. Senior Detail: Even dual-carrier MPLS + SD-WAN + `DCI-CARRIER-A`/`B` cannot guard against a local power/construction event severing both street feeds outside a plant. Defend a layered solution: (1) sub-second `BFD` (`100 ms x 3`) + dual-homed Border Leafs eliminate single-link or switch-maintenance stalls, while (2) deploying a local plant **Edge MES/WMS cache appliance** buffers 4–8 hours of CNC recipes and pallet scans locally, syncing back to `TENANT-OT-WMS` (`L3VNI 50200`) once the WAN heals. Follow-up: What DCI change helps once the plant reconnects? QoS rate-shaping so catch-up batch sync does not starve live ERP interactive transactions.',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS VXLAN BGP EVPN Configuration Guide 10.4(x)', url: REFS.nxVxlanEvpn104 },
      { label: 'RFC 5880 — Bidirectional Forwarding Detection (BFD)', url: REFS.rfc5880 }
    ]
  });

  // =========================================================================
  // 9. ms5d2c-dci-capacity-replication-math
  // =========================================================================
  addTopic(cisco, CAT, SUB_DCI, {
    id: 'ms5d2c-dci-capacity-replication-math',
    title: 'Quantitative DCI Capacity, Replication Bandwidth & Backup Window Engineering (bits/bytes/GB/GiB math)',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Execute exact binary (GiB/TiB) vs decimal (GB/TB) vs network bit-rate (Gbps) engineering math to size EuroForge 2x100G DCI capacity for synchronous ERP writes, incremental snapshots, vMotion bursts, and nightly DR-GAMMA backup windows.',
    tags: ['Capacity Math', 'Replication', 'GiB vs GB', 'Backup Window', 'Overhead', 'EuroForge'],
    overview: 'Under-sizing DCI bandwidth turns a routine nightly snapshot or vMotion evacuation into cross-site packet loss and missed RPO SLAs. Network engineers frequently mix **decimal storage/network units** (`1 Gbps = 10^9 bps`, `1 TB = 10^12 bytes`) with **binary OS/hypervisor units** (`1 GiB = 2^30 = 1,073,741,824 bytes`, `1 TiB = 2^40 = 1,099,511,627,776 bytes`)—an error that compounds by **~10% at terabyte scale**, and ignore **12–18% combined TCP/IP + VXLAN + CloudSec + Ethernet framing overhead**. Rigorous capacity math converts storage change rates (`IOPS * block size`), compression ratios, and `RPO`/`Backup Window` deadlines into exact required link throughput.',
    keyConcepts: [
      { term: 'Decimal (GB/TB/Gbps) vs Binary (GiB/TiB) Conversion Precision', detail: 'Storage arrays and Linux/VMware commonly report snapshots in **TiB/GiB** (`2^40 / 2^30`), while telecom circuits bill in **Gbps** (`10^9` bits/sec). Exact conversion: `1 TiB = 1.0995 TB = 8.796 Terabits (Tb) = 8,796 Gigabits (Gb)`. Forgetting the `1.0995x` factor underestimates a `50 TiB` replication transfer by nearly `5 TiB` (`~44 Terabits`)!' },
      { term: 'Protocol & Encapsulation Efficiency Factor (~85–88% Effective Goodput)', detail: 'Every `1500 B` inner TCP payload carries `20 B` IP + `20 B` TCP (or `32 B` w/ timestamps) + `14 B` inner Eth + `50 B` VXLAN + `40 B` CloudSec + `20 B` IFG/Preamble/FCS on the wire—yielding ~`1448 B` TCP app data inside `~1640 B` wire bytes (`~88.3%` efficiency; ~`96%` with `9000 B` jumbo frames). Always divide raw required goodput by `0.85` (conservative baseline) to size line rate.' },
      { term: 'Daily Change-Rate & Backup Window Formula', detail: 'Required Line Rate (`Gbps`) = `(Changed_TiB * 8,796 Gb/TiB) / (Compression_Ratio * Window_Seconds * Protocol_Efficiency)`. Example: Moving `18 TiB` nightly delta to `DR-GAMMA` (`1.5:1` deduplication/compression) inside a `4-hour` (`14,400 s`) window at `0.85` efficiency requires: `(18 * 8,796) / (1.5 * 14,400 * 0.85) = 158,328 / 18,360 ≈ 8.62 Gbps` sustained average—meaning a `10G` wave leaves almost zero burst margin, whereas `25G/100G` finishes cleanly.' },
      { term: 'N-1 Failure Headroom & Active-Workload Surge Reservation', detail: 'EuroForge provisions `2x100G` on `DCI-CARRIER-A` (`200G` aggregate) and `2x100G` on `DCI-CARRIER-B` (`200G` aggregate), capped at **40% normal utilization per carrier** (`80 Gbps` target ceiling) so complete loss of `SRLG-FIBER-NORTH` still fits 100% of live ERP + replication traffic onto `DCI-CARRIER-B` with zero congestion drops.' }
    ],
    architectureDetails: [
      {
        term: 'EuroForge Worked Capacity Budget: ERP Sync + OT-WMS Async + Nightly DR',
        title: 'EuroForge Worked Capacity Budget: ERP Sync + OT-WMS Async + Nightly DR',
        detail: 'Worked Capacity Summary (`DC-ALPHA -> DC-BETA` & `DR-GAMMA`):\n```\n  1. TENANT-ERP Synchronous Storage Mirror: 12,000 write IOPS * 16 KiB = 192 MiB/s\n     -> 192 * 1,048,576 * 8 = 1.61 Gbps payload -> / 0.88 eff = ~1.83 Gbps (Burst x3 = 5.5 Gbps)\n  2. Live vMotion Evacuation Burst (32 VMs * 64 GiB RAM in 15 min = 900 s):\n     -> 2,048 GiB * 8.59 Gb/GiB / (900 s * 0.88) = ~22.2 Gbps sustained burst\n  3. Nightly DR-GAMMA Snapshot (24 TiB delta, 1.6:1 dedupe, 4-hour = 14,400 s window):\n     -> (24 * 8,796) / (1.6 * 14,400 * 0.85) = ~10.78 Gbps sustained\n  -------------------------------------------------------------------------------------\n  Peak Simultaneous Demand = 5.5 + 22.2 + 10.78 = ~38.5 Gbps (well within 1x100G N-1 limit!)\n```'
      },
      {
        term: 'Why Synchronous Storage Bursting Requires Peak-to-Average Headroom',
        title: 'Why Synchronous Storage Bursting Requires Peak-to-Average Headroom',
        detail: 'Average daily write IOPS never reflect batch end-of-shift ERP postings or SQL index rebuilds, which routinely surge `3x–5x` over 10-minute windows. Sizing DCI links to *average* throughput instead of *99th-percentile burst* saturates buffers, triggers tail drops on synchronous storage frames, and halts ERP commits.'
      },
      {
        term: 'Precondition & Operational Risk Warning',
        title: 'Precondition & Operational Risk Warning',
        detail: 'Preconditions: Measure 30 days of 1-minute (not 5-minute or 1-hour averaged) storage write-throughput histograms and verify real compression/dedupe ratios on representative encrypted ERP tables before locking DCI circuit commits. Operational Risk: Counting both `DCI-CARRIER-A` (`200G`) and `DCI-CARRIER-B` (`200G`) as `400G` usable capacity without reserving `N-1` carrier failure headroom causes catastrophic queuing collapse when an SRLG fiber cut removes half the paths.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: Configure QoS traffic-policing/shaping classes on BGWs so bulk `DR-GAMMA` backup snapshots (`DSCP AF11 / CS1`) are capped at `40 Gbps` during normal hours and throttled dynamically if `TENANT-ERP` (`EF / AF41`) queue depth rises—allowing operators to protect ERP SLAs immediately via a single QoS policy-map adjustment without cancelling ongoing backups.'
      }
    ],
    cliConfigs: [
      {
        title: 'Configure DCI QoS Priority Protection for ERP Sync vs Bulk DR Backups on NX-OS 10.4(x) (Simulated evidence)',
        label: 'Configure DCI QoS Priority Protection for ERP Sync vs Bulk DR Backups on NX-OS 10.4(x) (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9336C-FX2 BGW) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
configure terminal
  class-map type qos match-all CM-ERP-SYNC
    match dscp af41 ef
  class-map type qos match-all CM-BULK-DR
    match dscp cs1 af11
  policy-map type queuing PM-DCI-EGRESS
    class type queuing c-out-8q-q3
      bandwidth remaining percent 60
    class type queuing c-out-8q-q1
      bandwidth remaining percent 25
      shape average percent 40
  interface Ethernet1/1
    service-policy type queuing output PM-DCI-EGRESS`
      },
      {
        title: 'Verify Real-Time DCI Interface Bit-Rates & Per-Queue Drops on NX-OS 10.4(x) (Simulated evidence)',
        label: 'Verify Real-Time DCI Interface Bit-Rates & Per-Queue Drops on NX-OS 10.4(x) (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9336C-FX2 BGW) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show interface Ethernet1/1 | include rate|drop
show queuing interface Ethernet1/1`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show interface Ethernet1/1 | include rate|drop` reports `5 minute output rate 38.4 Gbps` with zero `output drops`, and `show queuing interface Ethernet1/1` confirms `c-out-8q-q3` (`TENANT-ERP` sync) shows zero tail-drops while bulk DR backups shape cleanly within their 40% ceiling.',
    comparisonTable: {
      title: 'Binary (GiB/TiB) vs Decimal (GB/TB) vs Wire Bit-Rate Reference Table',
      headers: ['Storage / Payload Unit', 'Exact Byte Count', 'Decimal Gigabits (Payload)', 'Wire Gigabits (@ 88% Eff.)', 'Time Over 10G vs 100G (Max Rate)'],
      rows: [
        ['1 GiB (Binary)', '1,073,741,824 B', '8.590 Gb', '9.761 Gb', '0.98 s (10G) / 0.10 s (100G)'],
        ['1 GB (Decimal)', '1,000,000,000 B', '8.000 Gb', '9.091 Gb', '0.91 s (10G) / 0.09 s (100G)'],
        ['1 TiB (Binary)', '1,099,511,627,776 B', '8,796.09 Gb', '9,995.56 Gb', '16.7 min (10G) / 1.67 min (100G)'],
        ['24 TiB Nightly Snapshot', '26.388 TB', '211,106 Gb', '239,893 Gb (no dedupe)', '6.66 hrs (10G) / 40.0 min (100G)']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Nightly 24 TiB DR snapshot consistently overruns its 4-hour window over a 20 Gbps MPLS circuit even though napkin math showed 13.3 Gbps needed',
        causes: [
          'Original calculation treated `24 TiB` as `24 * 10^12` bytes (`192 Tb`) instead of `24 * 2^40` bytes (`211.1 Tb`), ignored ~`15%` VXLAN+CloudSec+TCP header overhead, and assumed `1.6:1` compression on already-encrypted database backups (`1.0:1` effective).',
          'At `1.0:1` ratio: `211,106 / (14,400 * 0.85) = 17.25 Gbps` required continuously—exceeding single-stream TCP/MPLS efficiency.'
        ],
        resolution: [
          'Re-compute capacity using exact `TiB` (`8,796 Gb/TiB`), verified `1.0:1` encrypted-data dedupe ratio, and `0.85` protocol efficiency.',
          'Upgrade `DCI-CARRIER-B` CIR or enable parallel multi-stream replication (`6–8` TCP streams) across `100G` waves.'
        ]
      },
      {
        symptom: 'Sudden vMotion evacuation across DCI-CARRIER-A degrades synchronous ERP storage commit latency',
        causes: [
          'Unthrottled `vMotion` consumes `20–40 Gbps` in the same default FIFO queue as synchronous storage mirroring, creating microburst bufferbloat.',
          'Output queuing policy (`PM-DCI-EGRESS`) is missing DSCP-based queue separation.'
        ],
        resolution: [
          'Tag `vMotion` with `DSCP CS1/AF11` and cap bulk evacuation bandwidth via QoS (`shape average percent 40`) while prioritizing `TENANT-ERP` sync (`AF41/EF`).',
          'Monitor `show queuing interface` during planned evacuation drills to verify zero drops in the ERP queue.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: End-to-End EuroForge DCI Capacity & Backup Window Spreadsheet Verification',
      objectives: [
        'Calculate exact `GiB`/`TiB` to `Gbps` conversions including VXLAN + CloudSec + TCP/IP overhead.',
        'Verify QoS queuing separation between `TENANT-ERP` sync and `DR-GAMMA` bulk snapshots.'
      ],
      steps: [
        'Calculate the required line rate (`Gbps`) to transfer `30 TiB` of uncompressible encrypted ERP backup within `3.5 hours` (`12,600 s`) assuming `85%` protocol efficiency and `1.0:1` compression.',
        'Add peak `TENANT-ERP` synchronous storage (`12,000 IOPS * 16 KiB` with `3x` burst factor) and verify whether a single `100G` wave (`N-1` failure mode) accommodates both simultaneously.',
        'Apply `PM-DCI-EGRESS` queuing policy on simulated `Ethernet1/1` and inspect `show queuing interface Ethernet1/1`.'
      ]
    },
    interviewQA: [
      {
        q: 'Why does confusing TiB (binary) with TB (decimal) and ignoring encapsulation overhead cause missed DCI backup windows?',
        a: 'B1-B2: Storage teams report sizes in binary TiB, which is almost 10% larger than decimal TB, and VXLAN plus encryption add another 12–15% overhead on the wire. Senior Detail: `1 TiB` equals `8,796 Gigabits` (`1.0995 TB`), not `8,000 Gigabits`. Adding `VXLAN` (`50 B`), `CloudSec` (`40 B`), and `TCP/IP` headers drops effective wire efficiency to ~`85–88%`. Combined, a `24 TiB` transfer consumes `~240 Terabits` on the wire—`25%` more bandwidth than a naive `24 * 8 = 192 Tb` estimate. Follow-up: Does jumbo MTU improve efficiency? Raising inner payload from `1500 B` to `9000 B` lifts efficiency from `~88%` to `~96%`.',
        difficulty: 'Foundation'
      },
      {
        q: 'How much sustained line-rate bandwidth is required to replicate a 16 TiB binary storage delta to DR-GAMMA in 4 hours if deduplication achieves 1.4:1 and protocol efficiency is 85%?',
        a: 'B1-B2: Convert TiB to gigabits, divide by deduplication, divide by 14,400 seconds, and adjust for 85% efficiency to get ~8.2 Gbps. Senior Detail: Step 1: `16 TiB * 8,796.09 Gb/TiB = 140,737 Gb` raw payload. Step 2: Divide by `1.4` dedupe = `100,527 Gb`. Step 3: Divide by `14,400 s` (`4 * 3600`) = `6.98 Gbps` goodput. Step 4: Divide by `0.85` protocol efficiency = `8.21 Gbps` sustained wire rate. Follow-up: Would a 10 Gbps link be safe here? Tight—an `8.21 Gbps` average leaves little room for TCP retransmissions or concurrent traffic, so `25G/100G` or QoS shaping is recommended.',
        difficulty: 'Intermediate'
      },
      {
        q: 'Why must EuroForge size DCI-CARRIER-A and DCI-CARRIER-B so peak utilization never exceeds 40–45% of combined capacity during normal operation?',
        a: 'B1-B2: If you run above 50% across two carriers, losing one carrier forces over 100% load onto the remaining carrier and drops critical traffic. Senior Detail: EuroForge runs `2x100G` on `DCI-CARRIER-A` (`SRLG-FIBER-NORTH`) and `2x100G` on `DCI-CARRIER-B` (`SRLG-FIBER-SOUTH`). During an `SRLG-FIBER-NORTH` cut, `200G` vanishes instantly; keeping normal aggregate load under `40%` (`<= 160 Gbps`, ideally `< 80 Gbps` per wave pair) guarantees `DCI-CARRIER-B` absorbs 100% of `TENANT-ERP` and `DR-GAMMA` traffic without queuing saturation. Follow-up: What if one individual `100G` link inside `DCI-CARRIER-A` fails? Maintain per-link headroom so `100G` absorbs the single-wave loss cleanly.',
        difficulty: 'Senior'
      },
      {
        q: 'Storage engineering claims they only send 4 Gbps on average to DC-BETA, so upgrading DCI from 10G to 100G is wasteful. How do you refute this quantitatively using burst, vMotion, and N-1 engineering?',
        a: 'B1-B2: Average bandwidth hides microbursts, full host evacuations, and single-carrier outage peaks that overwhelm 10G circuits. Senior Detail: Present three quantitative facts: (1) Storage `4 Gbps` 5-minute average routinely hides `3x–4x` (`12–16 Gbps`) sub-minute ERP batch write spikes that exceed `10G` immediately; (2) A single host maintenance evacuation (`32 VMs * 64 GiB` in `15 min`) demands `~22 Gbps` alone; (3) In `N-1` failure mode with `DR-GAMMA` snapshots (`~11 Gbps`) running concurrently, total surge exceeds `38 Gbps`. `100G` waves eliminate burst bufferbloat and preserve `RPO/RTO` SLAs. Follow-up: What is the cost-effective middle ground if `100G` carrier MPLS CIR is too expensive? Buy `100G` physical ports with burstable `40G` CIR on `DCI-CARRIER-B` alongside `2x100G` fixed DWDM waves on `DCI-CARRIER-A`.',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS Interfaces Configuration Guide 10.4(x)', url: REFS.nxInterfaces104 },
      { label: 'RFC 7323 — TCP Extensions for High Performance (Window Scaling)', url: REFS.rfc7323 }
    ]
  });

  // =========================================================================
  // 10. ms5d2c-dci-failure-ops-governance
  // =========================================================================
  addTopic(cisco, CAT, SUB_DCI, {
    id: 'ms5d2c-dci-failure-ops-governance',
    title: 'DCI Cost vs Availability Trade-Offs, Failure Containment & Cross-Site Ops Governance',
    level: 'Principal',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Balance CAPEX/OPEX against five-nines availability targets, enforce cross-site change freeze and BGW maintenance drains, prevent cascading Multi-Site routing storms, and run quarterly DCI/DR game-day validation across EuroForge.',
    tags: ['Governance', 'Availability', 'Failure Containment', 'CAPEX/OPEX', 'Game-Day', 'EuroForge'],
    overview: 'Even perfectly engineered optics, SRLGs, and EVPN Multi-Site configs fail in production when operational governance breaks down—most major dual-site outages stem from simultaneous changes on both DCs, missing BGP prefix limits, or untested DR runbooks. **Cross-Site Ops Governance** pairs quantitative **Cost vs Availability** modeling (`99.9%` vs `99.99%` vs `99.999%` annualized downtime) with strict blast-radius guardrails: asynchronous **Site-A / Site-B Change Windows** (`never touch DC-ALPHA and DC-BETA BGWs in the same week`), automated `maximum-prefix` and `storm-control` containment, and scheduled quarterly **DR-GAMMA game-day** drills.',
    keyConcepts: [
      { term: 'Availability Math & Diminishing Marginal Cost Curve', detail: '`99.9%` allows `8.76 hours/yr` downtime; `99.99%` allows `52.6 minutes/yr`; `99.999%` allows `5.26 minutes/yr`. Moving from single-carrier `99.9%` to dual-SRLG `99.99%` (`DCI-CARRIER-A` + `DCI-CARRIER-B`) yields high ROI per Euro spent. Pushing to `99.999%` requires geo-diverse tri-site automation (`DR-GAMMA`), local plant edge buffers, and strict human-error elimination—because human config errors dominate above `99.99%`.' },
      { term: 'Simultaneous Change Prohibition & Canary Site Rollout', detail: 'Never upgrade NX-OS, modify `ISN-RS-01/02` route-maps, or alter `TENANT-ERP` VRFs across both `DC-ALPHA` and `DC-BETA` in the same maintenance window. Enforce a **48–72 hour soak period** after upgrading `DC-BETA` BGWs before touching `DC-ALPHA`, preventing a bad NX-OS defect or typos in route-policies from breaking both sites together.' },
      { term: 'Control-Plane & Data-Plane Failure Containment Guardrails', detail: 'Apply **four mandatory guardrails** on every BGW and ISN session: (1) BGP `maximum-prefix` (`warning-only` at 75%, `restart` or `drop` above ceiling) to stop accidental full-table leaks, (2) `evpn multisite border-gateway` `delay-restore time 300` so reloading BGWs stay silent until fabric convergence finishes, (3) `storm-control` (`broadcast`/`multicast`) on stretched `L2VNI 10110` access ports, and (4) `DCI tracking` so isolated BGWs stop advertising site reachability.' },
      { term: 'Quarterly Game-Day Chaos Verification', detail: 'Untested failover is theoretical. Every quarter, EuroForge executes controlled tests: (a) graceful drain of `SRLG-FIBER-NORTH`, (b) simulated hard link drop on `DCI-CARRIER-A` measuring `BFD`/BGP convergence, and (c) partial `DR-GAMMA` recovery of `TENANT-OT-WMS` and `TENANT-ERP` validating actual `RPO`/`RTO` against SLA.' }
    ],
    architectureDetails: [
      {
        term: 'EuroForge Cross-Site Governance & Blast-Radius Containment Matrix',
        title: 'EuroForge Cross-Site Governance & Blast-Radius Containment Matrix',
        detail: 'Blast-Radius Containment Flow:\n```\n  Change Request (DC-ALPHA / DC-BETA / ISN)\n     |-- Gate 1: Single-Site Rule (Never DC-ALPHA + DC-BETA in same 72h window)\n     |-- Gate 2: Pre-Check (show bgp l2vpn evpn summary, SRLG health, N-1 headroom <40%)\n     |-- Gate 3: Graceful Drain (bgp graceful-shutdown -> 0 drops before reload)\n     |-- Gate 4: Post-Reload Guard (delay-restore 300s + DCI-track verification)\n     +-- Gate 5: Rollback Ready (NX-OS checkpoint + OOB console verified)\n```'
      },
      {
        term: 'Annualized Downtime Cost vs DCI OpEx Decision Framework',
        title: 'Annualized Downtime Cost vs DCI OpEx Decision Framework',
        detail: 'Justify DCI spend using **ALE (Annualized Loss Expectancy)**: `ALE = (Hours_of_Outage_Saved_Per_Year) * (Manufacturing_Downtime_Cost_Per_Hour)`. If a EuroForge plant stoppage costs `€85,000/hour` across CNC lines and shipping, avoiding just **two hours** of single-carrier outage saves `€170,000/year`—easily justifying `DCI-CARRIER-B` (`SRLG-FIBER-SOUTH`) and `DR-GAMMA` automation.'
      },
      {
        term: 'Precondition & Operational Risk Warning',
        title: 'Precondition & Operational Risk Warning',
        detail: 'Preconditions: Confirm `OOB (Out-of-Band)` cellular/management console access to `BGW-1`, `BGW-2`, and `ISN-RS-01/02` that does **not** traverse `DCI-CARRIER-A` or `DCI-CARRIER-B` before starting any DCI change. Operational Risk: Running automated Ansible/NDFC templates across both `DC-ALPHA` and `DC-BETA` simultaneously ("push-to-all-sites") turns a single syntax error or bad prefix-list into a global enterprise outage.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: Every DCI change window starts with `checkpoint pre-dci-chg-<id>` on the single target site and a hard **15-minute go/no-go timer**. If `TENANT-ERP` synthetic probes, `show nve multisite dci-links`, or `ISN-RS-01` BGP counts deviate after cutover, abort immediately and execute `rollback running-config checkpoint pre-dci-chg-<id>` over OOB management without attempting live in-flight debugging.'
      }
    ],
    cliConfigs: [
      {
        title: 'Configure BGW Failure Containment: Delay-Restore, Max-Prefix & Graceful-Shutdown (NX-OS 10.4(x)) (Simulated evidence)',
        label: 'Configure BGW Failure Containment: Delay-Restore, Max-Prefix & Graceful-Shutdown (NX-OS 10.4(x)) (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9336C-FX2 BGW) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
configure terminal
  evpn multisite border-gateway 100
    delay-restore time 300
  interface Ethernet1/1
    description DCI-CARRIER-A-SRLG-NORTH
    evpn multisite dci-tracking
  router bgp 65100
    neighbor 10.99.255.1 remote-as 65099
      address-family l2vpn evpn
        maximum-prefix 50000 80 restart 5
  ! During planned maintenance on BGW-1, pre-drain via:
  ! router bgp 65100 -> graceful-shutdown`
      },
      {
        title: 'Pre/Post-Change Health & Containment Audit Checklist on NX-OS 10.4(x) (Simulated evidence)',
        label: 'Pre/Post-Change Health & Containment Audit Checklist on NX-OS 10.4(x) (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9336C-FX2 BGW) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show nve multisite dci-links
show nve multisite fabric-links
show bgp l2vpn evpn summary
show checkpoint summary`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show nve multisite dci-links` reports `DCI-CARRIER-A` and `DCI-CARRIER-B` `Up` with `evpn multisite dci-tracking` armed, `show bgp l2vpn evpn summary` stays well under `50000` `maximum-prefix` guardrails, and `show checkpoint summary` verifies a clean rollback anchor exists prior to any change.',
    comparisonTable: {
      title: 'DCI Availability Tiers vs Annual Downtime Budget & EuroForge Design Alignment',
      headers: ['Availability Target', 'Max Annual Downtime', 'Required Architecture', 'Primary Remaining Risk'],
      rows: [
        ['99.9% (Three Nines)', '8.76 hrs / year', 'Single carrier / single DC + cold backups', 'Fiber cuts, carrier maintenance, hardware failure'],
        ['99.99% (Four Nines)', '52.6 min / year', 'Dual-SRLG (DCI-A + DCI-B) + Dual BGWs + BFD', 'Human misconfiguration, simultaneous site changes'],
        ['99.999% (Five Nines)', '5.26 min / year', 'Tri-site (DC-ALPHA/BETA + DR-GAMMA) + Canary CI/CD + Edge Buffers', 'Untested DR automation or shared software bugs']
      ]
    },
    troubleshooting: [
      {
        symptom: 'After a BGW-1 power supply swap and reload in DC-ALPHA, stretched VLAN 110 drops packets for 40 seconds immediately after BGP comes up',
        causes: [
          '`delay-restore time` was lowered to `10` seconds (or left disabled), allowing `BGW-1` to advertise EVPN Multi-Site routes and attract inter-DC traffic before fabric-side Spine-Leaf BGP/NVE tunnels finished converging.',
          'Fabric-facing links had not yet learned all local `TENANT-ERP` MAC/IP bindings.'
        ],
        resolution: [
          'Set `delay-restore time 300` (or validated convergence window `>= 180–300s`) under `evpn multisite border-gateway 100`.',
          'Keep `BGW-2` carrying active DCI flows during the `delay-restore` hold window until `BGW-1` fabric tables populate completely.'
        ]
      },
      {
        symptom: 'BGW-1 loses both DCI-CARRIER-A and DCI-CARRIER-B links simultaneously, yet continues attracting internal DC-ALPHA traffic destined for DC-BETA, blackholing TENANT-ERP',
        causes: [
          '`evpn multisite dci-tracking` is missing on DCI uplink interfaces, or `fabric-tracking` is missing on Spine uplinks.',
          'Without `dci-tracking`, the isolated BGW leaves its local fabric Anycast BGW-VIP active and draws flows to a dead DCI edge.'
        ],
        resolution: [
          'Configure `evpn multisite dci-tracking` on every DCI uplink and `evpn multisite fabric-tracking` on every Spine-facing fabric link.',
          'Verify `show nve multisite dci-links` transitions `BGW-1` VIP down automatically during DCI isolation so `DC-ALPHA` Leafs hash immediately to `BGW-2`.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: BGW Failure Containment & Game-Day Rollback Execution',
      objectives: [
        'Validate `delay-restore time 300`, `evpn multisite dci-tracking`, and BGP `maximum-prefix` on Nexus 9000 BGWs.',
        'Execute a controlled `bgp graceful-shutdown` drain and `checkpoint` rollback test.'
      ],
      steps: [
        'Verify `evpn multisite dci-tracking` on `Ethernet1/1` (`DCI-CARRIER-A`) and `Ethernet1/2` (`DCI-CARRIER-B`) alongside `delay-restore time 300`.',
        'Create `checkpoint pre-dci-gameday`, enable `graceful-shutdown` on `BGW-1`, and confirm `show nve multisite dci-links` + `TENANT-ERP` flows shift onto `BGW-2` without packet blackholing.',
        'Execute `rollback running-config checkpoint pre-dci-gameday` and confirm `BGW-1` restores cleanly after the hold timer.'
      ]
    },
    interviewQA: [
      {
        q: 'Why is moving from 99.99% to 99.999% DCI availability primarily an operational governance and automation problem rather than just buying a third fiber?',
        a: 'B1-B2: Four nines already solves single fiber cuts; reaching five nines allows only 5 minutes of downtime per year, which human mistakes easily blow through. Senior Detail: `99.99%` allows `52.6 minutes/year`; `99.999%` allows `5.26 minutes/year`. Dual-SRLG circuits (`DCI-CARRIER-A` + `DCI-CARRIER-B`) eliminate most L1 cuts, leaving human configuration errors, simultaneous dual-site upgrades, and untested failover scripts as the dominant outage causes. Reaching `99.999%` requires `72-hour` canary site soak windows, automated pre-checks, `OOB` rollback anchors, and quarterly chaos game-days. Follow-up: What single rule prevents one typo from breaking both sites? Strict prohibition against changing `DC-ALPHA` and `DC-BETA` BGWs or `ISN-RS-01/02` simultaneously.',
        difficulty: 'Foundation'
      },
      {
        q: 'Explain the roles of `evpn multisite dci-tracking` and `delay-restore time 300` during a BGW failure and recovery.',
        a: 'B1-B2: `dci-tracking` pulls down a disconnected BGW so traffic goes to the healthy partner, and `delay-restore` stops a rebooting BGW from taking traffic too early. Senior Detail: If `BGW-1` loses all `DCI` uplinks (`dci-tracking`) while keeping fabric links up, it withdraws its `Loopback100` BGW-VIP so `DC-ALPHA` Leafs shift flows to `BGW-2`. Upon reload, `delay-restore time 300` suppresses `BGW-1` Multi-Site VIP advertisement for 5 minutes until Spine-Leaf IGP/BGP and local EVPN MAC/IP tables finish hydrating, preventing startup blackholes. Follow-up: What complementary feature handles the reverse failure (BGW loses all Spine links)? `evpn multisite fabric-tracking`.',
        difficulty: 'Intermediate'
      },
      {
        q: 'How do you safely upgrade NX-OS 10.4(x) across EuroForge BGW-1, BGW-2, and ISN-RS-01/02 without disrupting TENANT-ERP VLAN 110?',
        a: 'B1-B2: Upgrade one device at a time in one site first, drain traffic gracefully before rebooting, and wait days before touching the second site. Senior Detail: Sequence: (1) Verify `OOB` console and `N-1` headroom (`< 40%`); (2) Capture `checkpoint` on `DC-BETA` `BGW-1`; (3) Apply `bgp graceful-shutdown` so traffic shifts cleanly onto `BGW-2` over `SRLG-FIBER-SOUTH`; (4) Upgrade and reload `DC-BETA` `BGW-1` while `delay-restore 300` protects convergence; (5) Soak `48–72 hours` before touching `DC-BETA` `BGW-2` or `DC-ALPHA`; (6) Upgrade `ISN-RS-01` and `ISN-RS-02` in separate windows because EVPN route reflection survives single-RR loss. Follow-up: Why wait 48–72 hours between sites? To catch latent memory leaks, optic flaps, or subtle BGP state bugs under real production cycles.',
        difficulty: 'Senior'
      },
      {
        q: 'Executive leadership questions the budget for quarterly DR-GAMMA game-day failover drills, arguing "monitoring shows the circuits are green". How do you defend mandatory live drills?',
        a: 'B1-B2: Green link lights only prove cables are plugged in; they never prove DNS, firewall rules, storage replication, or routing policies actually work during a real outage. Senior Detail: Cite three silent failure modes invisible to link monitoring: (1) configuration drift (`TENANT-OT-WMS` firewall rule updated in `DC-ALPHA` but omitted in `DR-GAMMA`), (2) optical re-grooming or carrier QoS throttling untested under full DR burst rates, and (3) expired service credentials or outdated runbooks lengthening `RTO` from `15 minutes` to `6 hours`. Frame the drill cost against EuroForge’s `€85,000/hour` plant downtime exposure: one 2-hour preventive game-day eliminates catastrophic unplanned recovery delays. Follow-up: How do you minimize risk during a game-day? Isolate `DR-GAMMA` tests using `TENANT-SHARED` canary endpoints or scheduled maintenance drains with pre-staged `checkpoint` rollbacks.',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS VXLAN Configuration Guide 10.4(x)', url: REFS.nxVxlanBook104 },
      { label: 'Cisco Nexus 9000 Series Installation and Configuration Guides', url: REFS.nxInstallGuides }
    ]
  });
})();
