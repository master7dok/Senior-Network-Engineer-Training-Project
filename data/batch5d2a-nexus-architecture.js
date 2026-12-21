/**
 * Batch 5D.2A Cisco Nexus, NX-OS & Data Center Expert Masterclass — Module A (10 Topics):
 * - Subcategory: nexus-dc-architecture (10 topics, IDs nx5d2a-arch-*)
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
    id: 'nexus-dc-masterclass',
    name: 'Cisco Nexus, NX-OS & Data Center Expert Masterclass',
    icon: '🏢',
    summary: 'Senior/Principal-level Data Center networking, Cisco Nexus 9000 Cloud Scale platforms, NX-OS administration, Layer 2 switching, vPC Expert Masterclass, Layer 3 underlay routing, physical optics, and lifecycle operations.'
  };

  const SUB_ARCH = {
    id: 'nexus-dc-architecture',
    name: 'Data Center Architecture & Capacity Engineering',
    summary: 'Campus vs Data Center design shifts, 3-tier vs Spine-Leaf Clos, East-West vs North-South traffic engineering, worked oversubscription math, failure domains, ToR/EoR/MoR placement, L2/L3 boundaries, virtualization/storage dependencies, and enterprise DC sizing.'
  };

  const REFS = {
    nxInstallGuides: 'https://www.cisco.com/c/en/us/support/switches/nexus-9000-series-switches/products-installation-and-configuration-guides-list.html',
    nxDatasheetList: 'https://www.cisco.com/c/en/us/products/switches/nexus-9000-series-switches/datasheet-listing-base.html',
    nx9300Ds: 'https://www.cisco.com/c/en/us/products/collateral/switches/nexus-9000-series-switches/datasheet-c78-736677.html',
    nxUnicastGuide: 'https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/104x/unicast/configuration/guide/b-cisco-nexus-9000-series-nx-os-unicast-routing-config-guide-104x.html',
    nxVxlanEvpn: 'https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/104x/configuration/vxlan/cisco-nexus-9000-series-nx-os-vxlan-configuration-guide-release-104x/m_configuring_vxlan_bgp_evpn.html',
    rfc1918: 'https://www.rfc-editor.org/rfc/rfc1918',
    rfc5737: 'https://www.rfc-editor.org/rfc/rfc5737'
  };

  // =========================================================================
  // 1. nx5d2a-arch-campus-vs-dc
  // =========================================================================
  addTopic(cisco, CAT, SUB_ARCH, {
    id: 'nx5d2a-arch-campus-vs-dc',
    title: 'Campus vs Data Center Networking: Catalyst 9000 & SVL to Nexus 9000 & vPC/Clos',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Bridge Catalyst 9000 / StackWise Virtual campus engineering mental models to Cisco Nexus 9000, NX-OS, vPC dual-control-plane domains, Cloud Scale buffer architecture, and Spine-Leaf data center realities.',
    tags: ['Nexus 9000', 'NX-OS', 'Catalyst 9000', 'StackWise Virtual', 'vPC', 'Architecture'],
    overview: 'Engineers transitioning from **Cisco Catalyst 9000** campus fabrics (IOS-XE, StackWise, and StackWise Virtual) to **Cisco Nexus 9000** data centers encounter fundamentally different failure domains, hardware forwarding pipelines, and operational primitives. While campus architectures optimize for user access, PoE, identity-based NAC, and North-South egress over a unified SVL control plane, data center networks prioritize deterministic low-latency East-West throughput, shared-buffer microburst absorption, independent control planes via **vPC** or **BGP EVPN**, and strict front-to-back or port-side exhaust thermal engineering.',
    keyConcepts: [
      { term: 'Unified SVL Control Plane vs Independent vPC Control Planes', detail: 'Catalyst **StackWise Virtual (SVL)** merges two chassis into one IOS-XE logical switch with a single active control plane and shared configuration state. Nexus **vPC (Virtual Port Channel)** intentionally keeps two separate NX-OS control planes (routing, STP, MAC learning) synchronized over a peer-link and peer-keepalive so a control-plane crash or software upgrade on Peer A does not take down Peer B.' },
      { term: 'Buffer Architecture & Microburst Absorption', detail: 'Campus UADP ASICs handle bursty user web/video traffic with deep per-port buffers optimized for speed step-downs (1G access to 10G/25G uplinks). Data center **Cloud Scale ASICs** (Nexus 9300-FX3/GX2) use shared, dynamically allocated packet buffers and cut-through switching tuned for sub-microsecond latency and 25G/100G/400G East-West storage and VM traffic.' },
      { term: 'Physical Operations: Airflow, Optics & Power Diversity', detail: 'Campus switches run front-to-back airflow in wiring closets and support PoE+. Nexus 9000 switches have zero PoE, require explicit **port-side exhaust (PSE)** or **port-side intake (PSI)** fan/PSU matching for hot/cold aisles, and use dual grid-diverse PSUs plus high-density SFP28/QSFP28/QSFP-DD optics.' }
    ],
    architectureDetails: [
      { term: 'CLI & Control-Plane Behavior Differences', title: 'CLI & Control-Plane Behavior Differences', detail: 'NX-OS splits features behind explicit `feature <name>` toggles (`feature vpc`, `feature lacp`, `feature bgp`) to isolate memory and process fault domains. Unlike IOS-XE where SVL shares one `show running-config`, vPC requires identical Type-1 consistency parameters on both independent switches, verified via `show vpc consistency-parameters global`.' },
      { term: 'Traffic Symmetry & Forwarding Plane', title: 'Traffic Symmetry & Forwarding Plane', detail: 'Campus networks carry predominantly North-South user-to-DC/Internet flows with high oversubscription (often 10:1 to 20:1). Data center fabrics carry dense East-West VM, hyperconverged storage, and database replication flows requiring low oversubscription (typically 3:1 or lower) and predictable ECMP path symmetry.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never apply Catalyst StackWise operational habits—such as expecting a single `write memory` or `reload` to synchronize both peers, or running non-symmetric port-channel hashing—to a Nexus vPC pair. Mismatched airflow SKUs (`-F` vs `-B`) installed in a hot/cold aisle rack cause thermal throttling and unexpected thermal shutdowns under load.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Before migrating workloads off a legacy Catalyst core onto Nexus 9000 leaves, keep dual-homed hosts split with active L2/L3 gateway continuity on the existing core, capture baseline `checkpoint pre-cutover` snapshots in NX-OS, and preserve a single-command `rollback running-config checkpoint pre-cutover` path during the maintenance window.' }
    ],
    cliConfigs: [
      {
        title: 'NX-OS Feature Activation & Hardware Airflow Audit (Simulated evidence)',
        label: 'NX-OS Feature Activation & Hardware Airflow Audit (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Verify enabled NX-OS control-plane features and thermal airflow alignment
show feature | include enabled
show environment fan
show environment power
show module
! Ensure PSUs and fan trays match rack aisle direction (Port-side Exhaust vs Intake)`
      },
      {
        title: 'vPC Dual-Control-Plane Sanity vs SVL Mental Model (Simulated evidence)',
        label: 'vPC Dual-Control-Plane Sanity vs SVL Mental Model (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show vpc brief
show vpc consistency-parameters global
show system internal platform info
! Verify Peer-Link status, Keepalive reachability, and Type-1 parameter parity`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show feature | include enabled` lists only explicitly activated processes (`vpc`, `lacp`, `bgp`, `interface-vlan`), `show environment fan` confirms uniform airflow direction across all fan modules and PSUs, and `show vpc consistency-parameters global` reports `success` with zero Type-1 mismatches across both independent NX-OS switches.',
    comparisonTable: {
      title: 'Catalyst 9000 (SVL Campus) vs Cisco Nexus 9000 (vPC / Clos Data Center)',
      headers: ['Dimension', 'Catalyst 9000 (IOS-XE / SVL)', 'Nexus 9000 (NX-OS / vPC or Clos)'],
      rows: [
        ['Control Plane Model', 'Single unified control plane across SVL pair', 'Two independent NX-OS control planes (vPC) or BGP EVPN'],
        ['Primary Traffic Pattern', 'North-South user access to DC/SaaS', 'East-West VM, storage, database, backup flows'],
        ['Typical Oversubscription', '8:1 to 20:1 (access-to-distribution)', '1:1 to 3:1 (leaf-to-spine)'],
        ['Hardware Feature Scope', 'PoE+, TrustSec/SD-Access, deep UADP buffers', 'Zero PoE, Cloud Scale shared buffers, cut-through latency'],
        ['Upgrade Isolation', 'ISSU / SVL reload coordination', 'Independent peer-by-peer upgrade or graceful BGP drain']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Port-channel to dual-homed server suspends on one Nexus leaf after migrating from Catalyst SVL',
        causes: [
          'Engineer configured identical `port-channel` IDs on both Nexus leaves without linking them under a matching `vpc <id>` configuration.',
          'Type-1 mismatch (native VLAN, allowed VLAN list, or MTU) exists between the two independent NX-OS switches.'
        ],
        resolution: [
          'Verify `show vpc <id>` and confirm both peers bind the downstream port-channel to the exact same `vpc` ID.',
          'Run `show vpc consistency-parameters interface port-channel <id>` and align VLANs, speed, duplex, and MTU identically across both leaves.'
        ]
      },
      {
        symptom: 'Nexus 9300 logs high temperature alarms in a standard hot-aisle/cold-aisle DC cabinet despite normal room CRAC cooling',
        causes: [
          'Switch ordered or fitted with Port-Side Intake (PSI) fan trays inside a rack wired for Port-Side Exhaust (PSE), causing hot exhaust air recirculation.',
          'Mixed fan tray and power supply airflow SKUs installed during field spares replacement.'
        ],
        resolution: [
          'Inspect `show environment fan` and `show environment power` to confirm identical airflow direction on all trays and PSUs.',
          'Schedule hardware replacement of mismatched fan/PSU FRUs during a maintenance window after draining traffic off the affected peer.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Campus SVL to Nexus NX-OS Operational Readiness Audit',
      objectives: ['Contrast IOS-XE SVL single-config behavior against NX-OS dual-peer vPC state verification', 'Validate hardware airflow, PSU redundancy, and NX-OS checkpoint rollback mechanics'],
      steps: [
        'List every NX-OS `feature` flag needed for a Layer 2/Layer 3 vPC leaf pair (`lacp`, `vpc`, `interface-vlan`, `hsrp` or `bgp`) and document why unused features stay disabled.',
        'Compare a Catalyst SVL port-channel config against two independent Nexus leaf configs and identify 5 Type-1 vPC parameters that cause link suspension if mismatched.',
        'Create a pre-change `checkpoint` workflow and verify the exact `rollback running-config checkpoint <name>` sequence.'
      ]
    },
    interviewQA: [
      { q: 'What is the fundamental control-plane difference between Catalyst StackWise Virtual (SVL) and Nexus vPC?', a: 'B1-B2: SVL combines two switches into one brain, while vPC keeps two separate switches working together. Senior Detail: SVL unifies two Catalyst 9500/9600 chassis into a single IOS-XE control plane and single configuration file; a severe control-plane bug can affect both chassis simultaneously. Nexus vPC preserves two independent NX-OS control planes, routing tables, and configs that synchronize only MAC/ARP/IGMP forwarding state over the vPC peer-link—dramatically shrinking the software blast radius.', difficulty: 'Foundation' },
      { q: 'Why do Catalyst 9000 campus switches and Nexus 9000 data center switches use different buffering and ASIC designs?', a: 'B1-B2: Campus switches buffer large speed drops from user ports to uplinks, while Nexus switches focus on fast East-West server traffic. Senior Detail: Campus UADP ASICs absorb asymmetric 1G-to-10G/25G bursts and enforce TrustSec/QoS policies for thousands of endpoints. Nexus Cloud Scale ASICs use dynamic shared packet buffers and cut-through forwarding to handle 25G/100G/400G microbursts from virtualized hosts and storage arrays with deterministic sub-microsecond latency.', difficulty: 'Intermediate' },
      { q: 'Why must a data center engineer check airflow direction (`PSE` vs `PSI`) before racking a Nexus 9300 switch?', a: 'B1-B2: Putting fans in the wrong direction blows hot air into the cold aisle and overheats the switch. Senior Detail: Data center racks enforce strict cold-aisle intake and hot-aisle exhaust containment. Because Nexus 9000 switches are deployed with ports facing either the cold aisle or the hot aisle (rear server cabling), Cisco ships distinct Port-Side Exhaust and Port-Side Intake fan/PSU SKUs; mixing them creates thermal recirculation or PSU shutdown.', difficulty: 'Senior' },
      { q: 'When migrating an enterprise from a Catalyst 9500 SVL core to Nexus 9000 Spine-Leaf, what operational habit causes the most outages?', a: 'B1-B2: Assuming configuration changes on one Nexus switch automatically apply to its partner switch. Senior Detail: Engineers accustomed to SVL modify an SVI, VLAN list, or ACL on one CLI and expect cluster-wide sync. On NX-OS vPC or eBGP Leaf-Spine, each leaf is an autonomous OS instance; uncoordinated edits create Type-1 vPC suspensions, asymmetric FHRP/routing state, or silent blackholing unless enforced via automation or strict dual-peer templates.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 Series Configuration Guides', url: REFS.nxInstallGuides },
      { label: 'Cisco Nexus 9300-FX Series Switches Data Sheet', url: REFS.nx9300Ds }
    ]
  });

  // =========================================================================
  // 2. nx5d2a-arch-legacy-3tier-vs-clos
  // =========================================================================
  addTopic(cisco, CAT, SUB_ARCH, {
    id: 'nx5d2a-arch-legacy-3tier-vs-clos',
    title: 'Traditional 3-Tier Access/Aggregation/Core vs Spine-Leaf Clos Architecture',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Evaluate legacy 3-tier access/aggregation/core data center networks against 2-stage folded Spine-Leaf Clos fabrics across STP blocking, hop latency variance, East-West bottlenecks, and deterministic scale-out economics.',
    tags: ['3-Tier', 'Clos', 'Spine-Leaf', 'STP', 'Data Center', 'ECMP'],
    overview: 'Legacy **3-tier data center topologies** (Access -> Aggregation -> Core) evolved when server traffic moved primarily North-South between clients and physical monolithic servers. As virtualization, hyperconverged storage, and microservice tiers shifted 70–85% of traffic **East-West** inside the data center, 3-tier trees suffered from Spanning Tree Protocol (STP) blocked links, multi-hop aggregation oversubscription, and variable path latency. **Spine-Leaf Clos** replaces the hierarchical tree with a flat, Layer 3 ECMP bipartite fabric where every server sits an identical number of hops from every other server.',
    keyConcepts: [
      { term: 'STP Blocked Links vs Active-Active ECMP', detail: 'Without MLAG/vPC, classic 3-tier access switches running STP block half of all redundant uplinks to avoid L2 loops, wasting 50% of purchased fiber and optics. Even with vPC at the aggregation layer, inter-pod traffic must hairpin through a bulky chassis core. Spine-Leaf uses Layer 3 ECMP across every uplink simultaneously.' },
      { term: 'Variable Hop Count vs Deterministic Latency', detail: 'In a 3-tier design, traffic between two servers in the same pod takes 2–3 hops, whereas traffic between pods traverses Access -> Agg -> Core -> Agg -> Access (5+ hops) with cumulative queuing delay. A 2-stage Spine-Leaf fabric locks worst-case inter-rack paths to a constant **Leaf -> Spine -> Leaf (3 switch hops)**.' },
      { term: 'Scale-Up Chassis Core vs Scale-Out Clos', detail: 'Scaling a 3-tier core requires forklift upgrades to larger modular chassis (e.g., Nexus 9508/9516) with high fixed CapEx and huge blast radii. Clos scales horizontally by adding standardized fixed-form-factor Leaf and Spine switches incrementally as racks grow.' }
    ],
    architectureDetails: [
      { term: 'North-South Bias vs East-West Reality', title: 'North-South Bias vs East-West Reality', detail: 'Aggregation pairs in 3-tier designs concentrate East-West traffic from dozens of access racks into a single pair of oversubscribed chassis backplanes. When VMware vMotion, vSAN, or backup replication runs across pods, the Aggregation-to-Core uplinks saturate and starve North-South ERP transactions.' },
      { term: 'Blast Radius & Upgrade Risk', title: 'Blast Radius & Upgrade Risk', detail: 'A Core chassis supervisor reload or misconfigured STP root bridge in a 3-tier pod impacts an entire row or data center hall. In a Clos fabric with 4+ spines, taking one spine offline for maintenance reduces aggregate inter-leaf capacity by only 25% without disrupting control-plane adjacencies on remaining spines.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Migrating from a 3-tier STP/vPC core to Spine-Leaf cannot be done by cabling a Spine directly into legacy L2 trunks. Mixing L2 STP domains into a Layer 3 Spine-Leaf underlay causes routing/bridging loops or blackholed anycast gateways unless isolated through dedicated Border Leaf L2 handoffs.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Build the new Spine-Leaf pod alongside the legacy 3-tier core as an independent L3 pod connected via routed transit links on Border Leaves. Migrate subnets one VLAN/rack wave at a time after validating symmetric return routing; rollback is reverting the SVI/BGP route advertisement back to the legacy Aggregation pair.' }
    ],
    cliConfigs: [
      {
        title: 'Legacy 3-Tier Aggregation STP & Port-Channel Inspection (Simulated evidence)',
        label: 'Legacy 3-Tier Aggregation STP & Port-Channel Inspection (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Audit legacy L2 STP blocking and root placement before Clos migration
show spanning-tree summary
show spanning-tree blockedports
show port-channel summary
! Identify any BLK links and unexpected STP root bridges across pods`
      },
      {
        title: 'Spine-Leaf L3 ECMP Verification (Simulated evidence)',
        label: 'Spine-Leaf L3 ECMP Verification (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Verify active ECMP paths across all 4 Spines on a Leaf switch
show ip route 10.20.40.0/24
show bgp ipv4 unicast summary
show system internal forwarding ipv4 route 10.20.40.0/24
! Expected: 4 equal-cost next-hops (Spine-1..4) installed in hardware FIB`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): on the legacy 3-tier switch, `show spanning-tree blockedports` exposes blocked redundant links across L2 pods; on the Spine-Leaf switch, `show ip route 10.20.40.0/24` displays 4 active equal-cost BGP next-hops via Spine-1 through Spine-4 with zero STP involvement on uplinks.',
    comparisonTable: {
      title: 'Traditional 3-Tier Data Center vs 2-Stage Spine-Leaf Clos',
      headers: ['Metric', 'Traditional 3-Tier (Access/Agg/Core)', '2-Stage Spine-Leaf Clos'],
      rows: [
        ['Loop Prevention (Uplinks)', 'STP / vPC domain boundaries', 'Layer 3 routing + ECMP (no STP on uplinks)'],
        ['Inter-Rack Hop Count', '2 to 5+ variable hops', 'Fixed 3 hops (Leaf -> Spine -> Leaf)'],
        ['Link Utilization', '50% blocked without vPC; core choke points', '100% active ECMP across all spine uplinks'],
        ['Capacity Expansion', 'Scale-up modular Core chassis', 'Scale-out incremental fixed Leaf/Spine'],
        ['Failure Blast Radius', 'Whole pod/row on Agg or Core failure', '1/N spine capacity loss; single rack on leaf loss']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Cross-pod server latency spikes sharply during nightly backup windows in a 3-tier DC',
        causes: [
          'Backup traffic between Pod A and Pod B traverses oversubscribed Aggregation-to-Core uplinks.',
          'STP topology change notifications (TCN) from flapping host ports flush MAC tables across the entire L2 pod, triggering unknown-unicast flooding.'
        ],
        resolution: [
          'Enable `spanning-tree portfast` and `bpduguard` on all server-facing L2 ports immediately to stop TCN propagation.',
          'Plan migration of high-throughput backup and storage pods to dedicated Spine-Leaf pairs or isolate backup subnets on routed L3 uplinks.'
        ]
      },
      {
        symptom: 'Uneven traffic distribution across 4 uplinks after migrating a rack from 3-tier to Spine-Leaf',
        causes: [
          'Missing `maximum-paths 4` (or `8`) under `router bgp` / `router ospf` on the Leaf switch, leaving only 1 best path installed in the RIB/FIB.',
          'Single large elephant flow (e.g., iSCSI/backup TCP stream) hashing onto one ECMP link.'
        ],
        resolution: [
          'Check `show ip route <prefix>` to confirm all 4 spine next-hops are installed; configure `maximum-paths 8` in the routing process.',
          'Verify hardware load-sharing mode (`show port-channel load-balance`) includes L4 ports (`src-dst ip-l4port`) to maximize 5-tuple entropy.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: 3-Tier vs Spine-Leaf Path & Failure-Domain Mapping',
      objectives: ['Trace packet hop counts and oversubscription chokepoints in 3-tier vs Clos topologies', 'Verify NX-OS ECMP `maximum-paths` behavior in hardware FIB'],
      steps: [
        'Draw a 12-rack data center in 3-tier (2 Core, 4 Agg, 12 Access) vs Spine-Leaf (4 Spine, 12 Leaf) and count inter-rack hops for intra-pod and cross-pod flows.',
        'Mark which links sit blocked by STP (without vPC) vs active ECMP in Spine-Leaf.',
        'Write the NX-OS `router bgp` configuration snippet enabling 4-way ECMP on a Nexus 9300 leaf.'
      ]
    },
    interviewQA: [
      { q: 'Why does a 3-tier data center design struggle with modern virtualized East-West workloads?', a: 'B1-B2: Most traffic now moves server-to-server inside the data center rather than out to users, overloading the middle aggregation and core layers. Senior Detail: 3-tier trees are engineered around North-South fan-out ratios. East-West VM migration, distributed storage, and microservice calls must climb to the Aggregation or Core tier to cross pods, exhausting oversubscribed uplinks and introducing variable multi-hop queuing latency.', difficulty: 'Foundation' },
      { q: 'How does Spine-Leaf eliminate Spanning Tree Protocol on inter-switch uplinks?', a: 'B1-B2: All connections between leaf and spine switches are routed Layer 3 IP links instead of Layer 2 switched trunks. Senior Detail: Because each Leaf-to-Spine link is a `/30` or `/31` routed P2P interface running eBGP or OSPF, Layer 2 broadcast domains and BPDUs terminate at the Leaf switch. ECMP handles multipath forwarding and loop prevention via IP TTL and routing convergence rather than STP port blocking.', difficulty: 'Intermediate' },
      { q: 'When migrating from 3-tier to Spine-Leaf, why must you explicitly configure `maximum-paths` in BGP or OSPF?', a: 'B1-B2: By default, BGP only installs one best route even when four equal links to spines exist. Senior Detail: Without `maximum-paths <N>` (and `ecmp` / `multipath-relax` when using multi-AS eBGP across spines), NX-OS installs only a single Spine next-hop in the RIB/FIB, leaving 75% of a 4-spine fabric idle for that prefix and defeating Clos bandwidth scaling.', difficulty: 'Senior' },
      { q: 'Is a 3-tier chassis core ever still justified over a Spine-Leaf fabric in an enterprise?', a: 'B1-B2: Yes, in small legacy data centers with very few racks or heavy reliance on old monolithic L2 appliances. Senior Detail: If an enterprise runs <4 racks, minimal East-West storage traffic, and existing Catalyst/Nexus modular chassis with healthy lifecycle support, deploying separate Spine switches adds rack units, optics, and BGP/EVPN operational complexity without meaningful CapEx or latency gains over a collapsed vPC core pair.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 Unicast Routing Configuration Guide (10.4x)', url: REFS.nxUnicastGuide },
      { label: 'Cisco Nexus 9000 Series Switches Data Sheet Listing', url: REFS.nxDatasheetList }
    ]
  });

  // =========================================================================
  // 3. nx5d2a-arch-spine-leaf-clos
  // =========================================================================
  addTopic(cisco, CAT, SUB_ARCH, {
    id: 'nx5d2a-arch-spine-leaf-clos',
    title: 'Spine-Leaf & Clos Fundamentals: ECMP, Hop Count & Scaling Mathematics',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Master folded 3-stage Clos network theory, full-bipartite Leaf-Spine interconnection rules, non-blocking vs oversubscribed math, 5-tuple ECMP hashing, and physical radix limits when scaling Nexus 9000 fabrics.',
    tags: ['Clos', 'Spine-Leaf', 'ECMP', 'Radix', 'Non-Blocking', 'Nexus 9000'],
    overview: 'A modern data center **Spine-Leaf fabric** is a **folded 3-stage Clos network** originally formulated by Charles Clos in 1953 for non-blocking telephone switching. In a folded 2-tier Nexus 9000 deployment, every **Leaf** switch connects to every **Spine** switch (forming a complete bipartite graph), leaves never connect directly to other leaves (except dedicated vPC peer-links within a rack pair), and spines never connect directly to other spines. This geometry delivers deterministic latency, linear east-west throughput scaling by adding spines, and predictable rack scaling bounded strictly by **spine port radix**.',
    keyConcepts: [
      { term: 'Strict Bipartite Connectivity Rules', detail: 'Every Leaf has `S` uplinks—one to each of the `S` Spines. Leaves do not link to neighboring rack leaves, and Spines never link directly to each other. Violating this rule creates asymmetric hop counts, suboptimal routing loops, or accidental transit through Leaf ASICs (which lack spine-grade bisection bandwidth).' },
      { term: 'Non-Blocking (1:1) vs Controlled Oversubscription', detail: 'A Clos stage is strictly non-blocking when aggregate Leaf-to-Spine uplink bandwidth equals or exceeds Leaf downlink bandwidth (e.g., 32 × 25G server ports = 800G downlinks paired with 8 × 100G uplinks = 800G). Enterprise data centers deliberately tune oversubscription (e.g., 2:1 or 3:1) to balance optics cost against real application burst profiles.' },
      { term: 'Spine Radix Bounds Maximum Leaf Count', detail: 'The maximum number of Leaf switches in a single 2-tier pod equals the port count (**radix**) of a single Spine switch. For example, a 32-port 100G/400G Spine (e.g., Nexus 9332D-GX2B or 9364C) supports at most 32 or 64 leaf uplinks—meaning 16 or 32 dual-leaf vPC rack pairs before requiring a 5-stage (Super-Spine) Clos or multi-pod design.' }
    ],
    architectureDetails: [
      { term: 'ECMP Hashing & Flow Polarization Avoidance', title: 'ECMP Hashing & Flow Polarization Avoidance', detail: 'NX-OS distributes packets across equal-cost Spine links using a **5-tuple hash** (Source IP, Destination IP, IP Protocol, Source L4 Port, Destination L4 Port) combined with a per-switch hardware hash seed/offset. Assigning distinct hash seeds per tier prevents **ECMP polarization**—where Leaf and Spine hash identically and collapse multiple paths onto the same congested downlink.' },
      { term: 'Scaling Bandwidth vs Scaling Port Density', title: 'Scaling Bandwidth vs Scaling Port Density', detail: 'Need more East-West bandwidth per rack? Add another Spine switch (up to the Leaf’s available uplink ports, typically 4 to 8 × 100G/400G). Need more server racks? Add another Leaf pair (up to the Spine’s downlink port count). Every Spine switch carries identical routing state and identical forwarding capacity.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never deploy mismatched Spine port speeds or unequal uplink counts across Leaves (for example, 4 × 100G uplinks on Leaf-1..4 and 2 × 100G on Leaf-5) without explicit capacity modeling. Asymmetric leaf uplinks create uneven ECMP utilization, and cabling a server directly to a Spine port breaks the Clos abstraction and consumes precious fabric radix.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'When inserting a new Spine into an active fabric, bring up physical links and BGP/OSPF sessions in `shutdown` or `route-map` passive state first, confirm all Leaf neighbors reach `Established` with matching MTU, and enable ECMP route advertising incrementally; rollback requires only removing the route-map or shutting the new Spine links to drain traffic cleanly in seconds.' }
    ],
    cliConfigs: [
      {
        title: 'Spine-Leaf ECMP Hash & Hardware Load-Sharing Audit (Simulated evidence)',
        label: 'Spine-Leaf ECMP Hash & Hardware Load-Sharing Audit (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Configure resilient L3/L4 ECMP hashing with per-node polarization offset
ip load-sharing address source-destination port source-destination
hardware profile ecmp resilient-hashing
show ip load-sharing
show hardware profile ecmp
! Verify unique hash-offset / rotate across Leaf and Spine tiers`
      },
      {
        title: 'BGP ECMP & Spine Link Symmetry Verification (Simulated evidence)',
        label: 'BGP ECMP & Spine Link Symmetry Verification (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
router bgp 65101
  address-family ipv4 unicast
    maximum-paths 8
! Verification commands:
show bgp ipv4 unicast 10.30.10.0/24
show interface Ethernet1/49-52 counters brief
! Confirm balanced TX/RX utilization across all 4 Spine uplinks`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show ip load-sharing` confirms 5-tuple (`source-destination` IP + L4 port) hashing is active, `show bgp ipv4 unicast 10.30.10.0/24` displays multipath ECMP across all 4 spines, and `show interface Ethernet1/49-52 counters brief` shows balanced packet distribution across uplinks.',
    comparisonTable: {
      title: 'Spine Radix & Fabric Scale Examples (Nexus 9000)',
      headers: ['Spine Platform Class', 'Spine Radix', 'Max Leaves (1 link/Spine)', 'Max vPC Leaf Pairs', 'Typical Pod Use Case'],
      rows: [
        ['32-port 100G/400G (e.g., 9332C/9332D)', '32 ports', '32 leaves', '16 rack pairs', 'Small-Medium Enterprise DC'],
        ['64-port 100G (e.g., 9364C)', '64 ports', '64 leaves', '32 rack pairs', 'Medium-Large Enterprise DC'],
        ['Nexus 9504/9508 Modular Spine', '144–288+ ports', '144+ leaves', '72+ rack pairs', 'Large / Multi-Row Campus DC'],
        ['2-Tier + Super-Spine (3-Stage Folded)', 'Multi-Pod', '256–1000+ leaves', '128+ rack pairs', 'Cloud / Multi-Hall Enterprise']
      ]
    },
    troubleshooting: [
      {
        symptom: 'One Spine link runs at 85% TX while the other 3 Spine links carry <10% traffic despite hundreds of active VMs',
        causes: [
          'Only L3 IP hashing (`source-destination` without L4 port) is enabled, collapsing all flows between two storage/app endpoints onto one Spine.',
          'ECMP polarization between Spine and Leaf tiers due to identical hash algorithms without per-tier rotation.'
        ],
        resolution: [
          'Verify `show ip load-sharing` and enable `ip load-sharing address source-destination port source-destination`.',
          'Enable resilient hashing or distinct hash-polynomial / rotate offsets on Spines vs Leaves, and confirm encapsulated VXLAN/GRE traffic retains outer UDP source-port entropy.'
        ]
      },
      {
        symptom: 'Adding a 17th rack pair fails because existing 32-port Spines have zero free downlink ports',
        causes: [
          'Architect sized 32-port Spines without reserving ports for Border Leaves, Services Leaves, or future rack growth.',
          'Dual-link leaf-to-spine cabling (2 × 100G per Leaf per Spine) halved the effective Leaf radix from 32 to 16.'
        ],
        resolution: [
          'Evaluate breaking out 400G Spine ports into 4 × 100G (QSFP-DD to 4×QSFP28) if optics/platform allow.',
          'For permanent expansion beyond Spine radix, plan a staged upgrade to 64-port Spines or introduce a Super-Spine / Multi-Pod L3 interconnection.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Clos Radix & Non-Blocking Bandwidth Sizing Exercise',
      objectives: ['Calculate maximum Leaf count from Spine port radix and oversubscription target', 'Inspect NX-OS ECMP load-sharing and multi-path RIB installation'],
      steps: [
        'Given a Nexus 93180YC-FX3 Leaf (48 × 25G server ports + 6 × 100G uplinks) and 4 × 32-port 100G Spines, compute maximum Leaf switches, maximum total 25G server ports, and uplink oversubscription ratio.',
        'Repeat the calculation if 4 ports per Spine are reserved for 2 Border Leaves.',
        'Document the exact NX-OS commands to verify 5-tuple ECMP hashing and per-uplink packet counters.'
      ]
    },
    interviewQA: [
      { q: 'Why do Leaf switches never connect directly to other Leaf switches (across different racks) in a standard Spine-Leaf Clos?', a: 'B1-B2: Keeping leaves connected only through spines ensures every path is predictable and loop-free. Senior Detail: Direct inter-rack Leaf-to-Leaf links break Clos hop-count determinism, introduce suboptimal transit paths across access switches whose buffers and backplanes are sized for edge attachment, and reintroduce STP or complex multi-hop routing loops.', difficulty: 'Foundation' },
      { q: 'What determines the maximum number of server racks a 2-tier Spine-Leaf pod can support?', a: 'B1-B2: The number of ports on each Spine switch sets the hard ceiling on how many Leaf switches you can attach. Senior Detail: Because every Leaf must connect to every Spine, a 32-port Spine supports up to 32 single-uplink Leaves (16 vPC rack pairs)—minus any ports consumed by Border Leaves or service appliances. Exceeding that radix requires higher-radix Spines, 400G-to-4×100G breakouts, or a Multi-Pod / Super-Spine topology.', difficulty: 'Intermediate' },
      { q: 'What is ECMP polarization and how does NX-OS prevent it in a Leaf-Spine fabric?', a: 'B1-B2: ECMP polarization happens when two layers of switches make the exact same hash choice, funneling traffic onto one link instead of spreading it out. Senior Detail: If a Leaf and Spine use identical hash inputs and identical polynomial/seed values, flows that hashed to Spine-1 all land on the same subset of hash buckets when Spine-1 selects a downlink. NX-OS mitigates this using unique per-switch hash seeds/rotate values and resilient 5-tuple hashing.', difficulty: 'Senior' },
      { q: 'How do you scale a Spine-Leaf fabric if East-West traffic doubles without adding new server racks?', a: 'B1-B2: Add additional Spine switches and cable one link from every existing Leaf to each new Spine. Senior Detail: Provided Leaves have unpopulated uplink ports (e.g., expanding from 2 Spines to 4 or 6 Spines on a 6-uplink Nexus 9300), adding Spines increases aggregate bisection bandwidth linearly without re-cabling servers or changing rack topology—only adding P2P L3 interfaces and BGP ECMP paths.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 Unicast Routing Configuration Guide (10.4x)', url: REFS.nxUnicastGuide },
      { label: 'Cisco Nexus 9300-FX Series Switches Data Sheet', url: REFS.nx9300Ds }
    ]
  });

  // =========================================================================
  // 4. nx5d2a-arch-ew-vs-ns-traffic
  // =========================================================================
  addTopic(cisco, CAT, SUB_ARCH, {
    id: 'nx5d2a-arch-ew-vs-ns-traffic',
    title: 'East-West vs North-South Traffic Engineering & Border Leaf Placement',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Engineer East-West VM/storage/ERP/backup paths separately from North-South WAN/firewall/Internet egress using dedicated Border Leaves, avoiding spine tromboning and stateful firewall hairpins.',
    tags: ['East-West', 'North-South', 'Border Leaf', 'Firewall', 'Storage', 'Traffic Engineering'],
    overview: 'Enterprise data centers carry two structurally opposite traffic patterns: high-volume **East-West** flows inside the DC (VM vMotion, distributed iSCSI/NFS storage, ERP app-to-DB queries, and backup streams) and policy-inspected **North-South** flows exiting toward campus users, WAN/SD-WAN sites, or Internet/DMZ firewalls. Treating both identically or attaching WAN/firewall gear directly to Spines causes **buffer starvation, asymmetric firewall drops, and Spine port exhaustion**. Dedicated **Border Leaves** decouple external peering and security inspection from pure Spine packet forwarding.',
    keyConcepts: [
      { term: 'East-West Workload Characteristics', detail: 'East-West flows dominate aggregate DC Gbps: hyperconverged storage replication, live VM migrations, multi-tier ERP database synchronization, and nightly backup streams generate sustained high-throughput bursts with sub-millisecond latency sensitivity between Compute Leaves.' },
      { term: 'North-South & Border Leaf Separation', detail: 'North-South traffic enters and exits the fabric via WAN routers, SD-WAN edges, or perimeter firewalls. Connecting external devices to dedicated **Border Leaves** (rather than Spine switches) keeps Spines as ultra-clean, high-speed L3 transit switches without complex VRFs, NAT, or firewall PBR state.' },
      { term: 'Preventing Firewall Hairpinning & Backup Contention', detail: 'Routing East-West storage or backup traffic through a North-South perimeter firewall saturates firewall inspection engines and creates trombone paths. Similarly, isolating high-bandwidth backup streams onto dedicated VLANs/VRFs or scheduled QoS queues protects low-latency ERP and storage I/O.' }
    ],
    architectureDetails: [
      { term: 'Dedicated Border Leaf vs Collapsed Border-Spine', title: 'Dedicated Border Leaf vs Collapsed Border-Spine', detail: 'Small fabrics (<6 racks) sometimes attach firewalls directly to Spine switches ("Border-Spine") to save two 1RU switches, sacrificing Spine radix and mixing L3 underlay forwarding with external BGP/OSPF/firewall state. Medium/large DCs deploy a dedicated **vPC Border Leaf pair** connected identically to all Spines like any other Leaf.' },
      { term: 'Stateful Firewall Symmetry Across Border Leaves', title: 'Stateful Firewall Symmetry Across Border Leaves', detail: 'When attaching an Active/Standby or Active/Active HA firewall cluster to two Border Leaves, use vPC port-channels for L2 transit VLANs or distinct BGP/OSPF routed links with aligned Local-Preference/MED so outbound and return packets never hit different firewall nodes asynchronously.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never land high-throughput iSCSI/NFS storage or backup replication traffic on the same external firewall links used for North-South Internet/WAN access, and never advertise default routes (`0.0.0.0/0`) from an unready Border Leaf into the fabric before firewall security policies and return routes are verified.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'During Border Leaf cutover, establish BGP/OSPF peerings to WAN routers with inbound/outbound `route-map` filters in soft-reconfiguration state, validate symmetric traceroutes across a canary `/24` test prefix first, and keep legacy core WAN uplinks active at higher AS-Path/OSPF cost for immediate one-metric rollback.' }
    ],
    cliConfigs: [
      {
        title: 'Border Leaf VRF & North-South BGP External Peering (Simulated evidence)',
        label: 'Border Leaf VRF & North-South BGP External Peering (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
vrf context PROD_ERP
  ip route 0.0.0.0/0 172.16.254.1
router bgp 65101
  vrf PROD_ERP
    neighbor 172.16.254.2 remote-as 65200
    address-family ipv4 unicast
      redistribute direct route-map RM_DC_SUBNETS
show bgp vrf PROD_ERP ipv4 unicast summary
show ip route vrf PROD_ERP 0.0.0.0/0`
      },
      {
        title: 'East-West Storage/Backup QoS & Traffic Isolation Check (Simulated evidence)',
        label: 'East-West Storage/Backup QoS & Traffic Isolation Check (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show queuing interface Ethernet1/49
show policy-map interface Ethernet1/49
show interface Ethernet1/1-48 counters errors
! Monitor buffer tail-drops / pause frames during backup vs ERP peak windows`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show bgp vrf PROD_ERP ipv4 unicast summary` shows `Established` peering to the WAN/Firewall edge (`172.16.254.2`), `show ip route vrf PROD_ERP 0.0.0.0/0` confirms deterministic North-South egress, and `show queuing interface Ethernet1/49` verifies zero tail drops in the high-priority ERP/storage queue during backup bursts.',
    comparisonTable: {
      title: 'East-West vs North-South Data Center Traffic Engineering',
      headers: ['Characteristic', 'East-West Traffic', 'North-South Traffic'],
      rows: [
        ['Typical Endpoints', 'VM-to-VM, ERP App-to-DB, Storage, Backup', 'Campus/WAN Users, Internet, DMZ, Cloud Edge'],
        ['Share of DC Bandwidth', '70%–85% of total fabric Gbps', '15%–30% of total fabric Gbps'],
        ['Fabric Attachment', 'Compute Leaves + Storage Leaves via Spine', 'Dedicated Border Leaves -> Firewall / WAN CE'],
        ['Inspection / Policy', 'Micro-segmentation / ACLs; avoid firewall hairpin', 'Stateful NGFW, IPS, NAT, WAN QoS shaping'],
        ['Primary Bottleneck Risk', 'Leaf uplink oversubscription & microbursts', 'Firewall throughput & asymmetric routing drops']
      ]
    },
    troubleshooting: [
      {
        symptom: 'ERP application sessions time out intermittently after migrating North-South gateway to dual Border Leaves',
        causes: [
          'Asymmetric routing: outbound packet leaves via Border-Leaf-1 -> FW-Active, while return packet enters Border-Leaf-2 via unequal ECMP/BGP preference.',
          'Missing vPC peer-gateway or HSRP/VRRP transit mismatch on firewall inside interface.'
        ],
        resolution: [
          'Run `show bgp vrf PROD_ERP ipv4 unicast` on both Border Leaves and align Local-Preference/MED so active firewall path is deterministic.',
          'Verify firewall session table (`drop asymmetric` / `TCP state bypass`) and confirm vPC `peer-gateway` is enabled on Border Leaves.'
        ]
      },
      {
        symptom: 'ERP database latency spikes every night at 23:00 while North-South WAN utilization is under 20%',
        causes: [
          'Nightly East-West backup agents saturate shared 25G host NICs and 100G leaf uplinks, filling shared switch buffers.',
          'Backup traffic lacks QoS queuing separation or bandwidth throttling from ERP/storage VLANs.'
        ],
        resolution: [
          'Inspect `show queuing interface` and `show interface counters brief` at 23:00 to pinpoint congested uplinks.',
          'Separate backup traffic into a dedicated VLAN/VRF with lower QoS priority or per-job rate limits, and schedule heavy replication outside ERP batch windows.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Border Leaf Placement & East-West Flow Separation Design',
      objectives: ['Design a dedicated Border Leaf attachment for an HA NGFW and dual SD-WAN routers', 'Separate East-West backup replication from ERP/storage paths without Spine hairpinning'],
      steps: [
        'Sketch a 6-leaf, 2-spine fabric with 4 Compute/Storage Leaves and 2 Border Leaves; trace an intra-DC ERP-to-DB flow vs a branch-user-to-ERP flow.',
        'Explain why connecting the NGFW directly to Spine-1 and Spine-2 wastes high-speed Spine radix and complicates VRF peering.',
        'Define QoS/VLAN boundaries so a 40 Gbps nightly backup burst cannot drop priority ERP or iSCSI packets.'
      ]
    },
    interviewQA: [
      { q: 'What is the difference between East-West and North-South traffic in a data center?', a: 'B1-B2: East-West traffic stays inside the data center between servers and storage, while North-South traffic enters or leaves the data center to users or the Internet. Senior Detail: In modern virtualized enterprises, 70–85% of total bits flow East-West (vMotion, database sync, iSCSI/NFS, backups). Clos fabrics optimize East-West capacity across Spines while confining North-South security inspection and WAN handoffs to Border Leaves.', difficulty: 'Foundation' },
      { q: 'Why do architects attach WAN routers and firewalls to dedicated Border Leaves instead of Spine switches?', a: 'B1-B2: Keeping Spines purely for fast switching between leaves makes the core simple, scalable, and uniform. Senior Detail: Spine switches typically run minimal features—no NAT, external BGP peerings, complex VRF route-leaking, or stateful firewall interfaces—so their high-radix 100G/400G ports remain standardized. Border Leaves isolate external routing protocols, security policy handoffs, and troubleshooting away from the core Spine transit plane.', difficulty: 'Intermediate' },
      { q: 'How can East-West backup traffic degrade ERP database performance even when overall CPU and WAN links look healthy?', a: 'B1-B2: Heavy backup streams can fill leaf uplink queues and cause microburst packet drops for smaller ERP packets sharing the same link. Senior Detail: Even if 5-minute SNMP averages show 40% link utilization, multi-gigabit backup TCP bursts consume shared ASIC packet buffers on 100G uplinks, elevating tail latency and triggering TCP retransmissions for sensitive ERP transactions unless isolated via QoS/DSCP scheduling or dedicated links.', difficulty: 'Senior' },
      { q: 'What causes asymmetric firewall drops across dual Border Leaves and how do you architect against them?', a: 'B1-B2: Outbound traffic takes one leaf/firewall while return traffic comes back through the second leaf, which has no session state. Senior Detail: When two independent Border Leaves advertise identical DC prefixes to an external router or active/standby firewall cluster, ECMP can split request and response packets across paths. Prevent this via vPC port-channels into active/standby firewalls, deterministic BGP MED/Local-Pref per active path, or dedicated L3 transit links bound to the active firewall.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 Unicast Routing Configuration Guide (10.4x)', url: REFS.nxUnicastGuide },
      { label: 'Cisco Nexus 9000 Series Configuration Guides', url: REFS.nxInstallGuides }
    ]
  });

  // =========================================================================
  // 5. nx5d2a-arch-oversubscription-math
  // =========================================================================
  addTopic(cisco, CAT, SUB_ARCH, {
    id: 'nx5d2a-arch-oversubscription-math',
    title: 'Oversubscription & Bandwidth Engineering: Worked Math, N+1 & Single-Flow Limits',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Perform exact Leaf-to-Spine oversubscription calculations across normal, N-1 uplink failure, and maintenance-drained states, accounting for framing/encapsulation overhead, microbursts, and single-flow ECMP/LACP hashing caps.',
    tags: ['Oversubscription', 'Capacity Planning', 'N+1', 'ECMP Hashing', 'Throughput', 'Nexus 9000'],
    overview: 'Capacity engineering in a Nexus 9000 Clos fabric requires exact arithmetic rather than marketing port speeds. Consider a classic ToR Leaf carrying **48 servers at 25 Gbps** (**1,200 Gbps** aggregate server-facing access capacity) connected to 4 Spines via **4 × 100 Gbps** uplinks (**400 Gbps** aggregate uplink capacity): normal-state oversubscription is **3:1**. The moment one uplink or one Spine fails—or is drained for an NX-OS upgrade—available uplink bandwidth drops to **300 Gbps**, pushing oversubscription to **4:1**. Principal engineers also separate theoretical line rate from usable TCP goodput and account for **5-tuple single-flow hashing** limits.',
    keyConcepts: [
      { term: 'Worked Leaf Oversubscription Math (Normal vs N-1)', detail: 'Access demand = `48 × 25 Gbps = 1,200 Gbps`. Normal uplinks = `4 × 100 Gbps = 400 Gbps`, giving `1,200 / 400 = 3:1` oversubscription. If 1 Spine or 1 uplink fails (`3 × 100 Gbps = 300 Gbps` left), ratio shifts to `1,200 / 300 = 4:1`. With only 2 Spines (`2 × 100G = 200G`, `6:1` normal), losing 1 Spine leaves `100G` (`12:1` degraded!).' },
      { term: 'N+1 & Maintenance-State Capacity Planning', detail: 'A resilient fabric must meet application SLAs under **N+1 maintenance**, not only steady state. If you drain 1 of 4 Spines via `system mode maintenance` during business hours, you temporarily operate at `N-1` (`300 Gbps`, 4:1). A subsequent unexpected optic failure on a second Spine drops capacity to `200 Gbps` (6:1).' },
      { term: 'Theoretical Line Rate vs Usable Throughput & Single-Flow Cap', detail: 'A 100 Gbps Ethernet link never delivers 100 Gbps of application payload: Ethernet L1/L2 overhead (preamble, SFD, IFG, FCS, VLAN) leaves ~94–97% raw L2/L3 throughput, and VXLAN encapsulation (50–54 bytes) reduces small/medium-packet goodput further. Crucially, ECMP and LACP hash per **5-tuple flow**, meaning a single TCP backup or vMotion stream cannot exceed **100 Gbps** (or **25 Gbps** at the server NIC), regardless of aggregate `400 Gbps` uplink pools.' }
    ],
    architectureDetails: [
      { term: 'Real Host Demand vs Peak Port Speed', title: 'Real Host Demand vs Peak Port Speed', detail: 'Dual-homed 25G servers in `active/standby` or LACP `active/active` rarely drive all 48 × 25G ports at 100% simultaneously—except during all-host storage rebuilds, cluster evacuations, or coordinated backups. Engineering targets typically keep normal oversubscription at **2:1 to 3:1** for compute racks and **1:1 to 1.5:1** for dedicated storage/AI racks.' },
      { term: 'Microbursts vs 5-Minute SNMP Averages', title: 'Microbursts vs 5-Minute SNMP Averages', detail: 'SNMP polling every 300 seconds hides sub-second congestion: an uplink showing "35% average utilization" can experience 100% microburst saturation for 10 milliseconds during VM storage snapshots, overflowing Cloud Scale shared buffers and generating egress tail drops.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never size a 2-Spine fabric (e.g., 2 × 100G uplinks per Leaf = 6:1 normal) for latency-sensitive storage or ERP without validating whether a single-Spine failure (`12:1` surviving ratio) triggers queue drops during peak daytime load. Always enforce at least **4 uplinks (or 4 Spines)** where N-1 maintenance must preserve <= 4:1 oversubscription.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Before placing a Spine into maintenance (`system mode maintenance`), verify peak 1-minute interface TX/RX utilization across all remaining Spines is below 60% (`300 Gbps` headroom check). If tail drops or latency alerts appear after draining, execute `no system mode maintenance` to restore full 4-way ECMP bandwidth immediately.' }
    ],
    cliConfigs: [
      {
        title: 'Leaf Uplink Utilization & Buffer Drop Audit (Simulated evidence)',
        label: 'Leaf Uplink Utilization & Buffer Drop Audit (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Inspect 4x100G Leaf-to-Spine uplinks for load balance and microburst drops
show interface Ethernet1/49-52 | include Ethernet|rate|output|discards
show queuing interface Ethernet1/49-52
show hardware internal buffer info pkt-stats
! Look for non-zero Egress Drops / Tail Drops despite <50% 5-min average rate`
      },
      {
        title: 'N+1 Graceful Spine Maintenance Drain Check (Simulated evidence)',
        label: 'N+1 Graceful Spine Maintenance Drain Check (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Check N-1 capacity headroom before enabling maintenance mode on Spine-4
show interface Ethernet1/1-32 counters brief
configure terminal
  system mode maintenance
! Rollback immediately if remaining 3 Spines exceed 70% sustained TX/RX:
! no system mode maintenance`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show interface Ethernet1/49-52` confirms 4 active `100G` uplinks carrying balanced traffic (~30 Gbps each, 120 Gbps total), `show queuing interface` reports zero tail drops, and graceful `system mode maintenance` shifts all flows cleanly onto the surviving 3 Spines (raising oversubscription from 3:1 to 4:1 within capacity thresholds).',
    comparisonTable: {
      title: 'Worked Capacity Matrix: 48 × 25G Servers (1,200 Gbps Access) per Leaf',
      headers: ['Fabric State', 'Active Uplinks', 'Uplink Capacity', 'Oversubscription Ratio', 'Operational Risk Assessment'],
      rows: [
        ['Normal (4 Spines)', '4 × 100G', '400 Gbps', '3:1', 'Healthy Enterprise Compute Target'],
        ['N-1 Failure / Maintenance (4 Spines)', '3 × 100G', '300 Gbps', '4:1', 'Safe maintenance window with headroom'],
        ['N-2 Double Fault (4 Spines)', '2 × 100G', '200 Gbps', '6:1', 'Congestion risk during peak backup/vMotion'],
        ['Normal (2 Spines only)', '2 × 100G', '200 Gbps', '6:1', 'Tight for heavy storage; risky N-1'],
        ['N-1 Failure (2 Spines only)', '1 × 100G', '100 Gbps', '12:1', 'High tail-drop & buffer exhaustion risk']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Single 100G uplink hits 95%+ saturation during storage replication while the remaining 3 × 100G uplinks sit at 15%',
        causes: [
          'Replication relies on a single long-lived TCP session (1 × 5-tuple), which ECMP pins to one physical 100G link.',
          'Storage array or host uses single-IP/single-port iSCSI session instead of multipath MPIO.'
        ],
        resolution: [
          'Verify flow distribution using `show system internal forwarding` or NetFlow/Tetration telemetry to confirm single-flow elephant pinning.',
          'Enable multi-stream replication, iSCSI MPIO across multiple target/initiator IPs, or L4 multi-connection SMB/NFS v4.1 trunking so ECMP spreads flows across all 4 Spines.'
        ]
      },
      {
        symptom: 'Application owners report packet loss on a 3:1 oversubscribed rack even though SNMP graphs show only 45% uplink utilization',
        causes: [
          '5-minute SNMP polling averages mask sub-second 100G microbursts caused by synchronized VM snapshots or multicast/broadcast bursts.',
          'Dynamic buffer threshold exhausted on a single congested egress port.'
        ],
        resolution: [
          'Check `show queuing interface` and `show interface counters errors` for real-time egress discards/tail drops.',
          'Enable NX-OS microburst monitoring / buffer telemetry (`hardware profile buffer-monitor`), tune QoS queue weights, or upgrade uplinks from 4 × 100G to 6 × 100G (2:1) or 400G.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Leaf Oversubscription & Maintenance Headroom Modeling',
      objectives: ['Compute normal, N-1, and N-2 oversubscription ratios for 25G/100G Nexus leaves', 'Quantify single-flow hashing constraints and VXLAN framing overhead'],
      steps: [
        'Calculate normal and single-uplink-failure oversubscription for a rack of 48 × 25G servers with 4 × 100G uplinks (3:1 normal -> 4:1 degraded), then repeat for 6 × 100G uplinks (2:1 normal -> 2.4:1 degraded).',
        'Compute maximum theoretical TCP goodput over a 25G link vs a 100G link before and after adding a 50-byte VXLAN header on 1500-byte vs 9000-byte jumbo frames.',
        'Explain why a single 40 Gbps vMotion TCP stream cannot load-balance across 4 × 100G uplinks and how multi-NIC vMotion resolves it.'
      ]
    },
    interviewQA: [
      { q: 'What is the oversubscription ratio for a leaf switch with 48 × 25G server ports and 4 × 100G uplinks?', a: 'B1-B2: It is 3:1 in normal operation because 1,200 Gbps of server ports share 400 Gbps of uplinks. Senior Detail: Multiplying 48 × 25 Gbps yields 1,200 Gbps aggregate access capacity against 4 × 100 Gbps = 400 Gbps uplink capacity (`1200 / 400 = 3:1`). If one uplink or Spine fails, surviving capacity drops to 300 Gbps, shifting the ratio to 4:1 (`1200 / 300`).', difficulty: 'Foundation' },
      { q: 'Why can a single application transfer not achieve 400 Gbps across a 4 × 100G ECMP bundle?', a: 'B1-B2: Because switches keep all packets of one conversation on the same physical link to avoid out-of-order delivery. Senior Detail: Both LACP and L3 ECMP compute a deterministic 5-tuple hash (Src IP, Dst IP, Protocol, Src Port, Dst Port). A single TCP flow therefore hashes to exactly one 100G member link (capped at 100G, or 25G at the server NIC). Achieving aggregate multi-link throughput requires multiple concurrent flows with varying IPs or L4 ports.', difficulty: 'Intermediate' },
      { q: 'How does N+1 maintenance-state modeling differ from steady-state oversubscription planning?', a: 'B1-B2: You must calculate capacity with one spine deliberately offline for patching, not just when everything is healthy. Senior Detail: In a 2-Spine design, draining Spine-1 for an NX-OS upgrade cuts fabric bisection bandwidth in half (50% loss, e.g., 3:1 jumps to 6:1 or 6:1 jumps to 12:1). A 4-Spine design loses only 25% during maintenance (3:1 becomes 4:1), leaving safe margin against microbursts and secondary faults.', difficulty: 'Senior' },
      { q: 'Why do 5-minute SNMP utilization graphs at 40% not disprove uplink congestion on a Nexus 9300?', a: 'B1-B2: Short millisecond spikes can completely overflow switch buffers even when the 5-minute average looks low. Senior Detail: Virtualized storage and fan-in workloads (many 25G senders converging onto one 100G uplink or 25G receiver) create sub-millisecond microbursts that exhaust Cloud Scale ASIC shared buffers and drop packets while 300-second SNMP interface counters average out the spike. Always correlate `show queuing interface` tail drops and hardware buffer watermarks.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus 9300-FX Series Switches Data Sheet', url: REFS.nx9300Ds },
      { label: 'Cisco Nexus 9000 Unicast Routing Configuration Guide (10.4x)', url: REFS.nxUnicastGuide }
    ]
  });

  // =========================================================================
  // 6. nx5d2a-arch-redundancy-failure-domains
  // =========================================================================
  addTopic(cisco, CAT, SUB_ARCH, {
    id: 'nx5d2a-arch-redundancy-failure-domains',
    title: 'Redundancy, Availability & Failure Domains: Blast Radius, Dual-DC & Maintenance Windows',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Contain blast radius across hardware, power feeds, racks, dual-DC boundaries, and constrained maintenance windows using independent Nexus failure domains and deterministic drain procedures.',
    tags: ['Availability', 'Failure Domains', 'Blast Radius', 'Power Diversity', 'Dual-DC', 'Maintenance'],
    overview: 'High availability in an enterprise data center is not measured by counting redundant ports—it is engineered by **isolating failure domains** so no single power bus, switch OS crash, misconfiguration, or maintenance window cascades across racks or data centers. In 24/7 manufacturing and ERP environments with tight change windows, true resilience requires physical **A+B power and PSU diversity**, dual-homed server attachment across independent Leaf switches, strict **control-plane isolation between DC1 and DC2**, and repeatable **graceful maintenance-mode drain** workflows.',
    keyConcepts: [
      { term: 'Blast Radius Containment Across Tiers', detail: 'A single ToR Leaf failure should affect only single-homed hosts in that single rack; dual-homed servers remain online via the partner Leaf. A Spine failure removes only `1/S` of fabric bandwidth. A control-plane bug must never jump across independent Nexus OS instances or across Data Centers.' },
      { term: 'Power, PSU & Rack Diversity', detail: 'Every Nexus 9000 chassis/ToR carries dual hot-swappable PSUs wired to separate **Feed A and Feed B UPS/PDU buses** in `grid-redundant` (`1+1`) power mode. Spine switches and WAN Border Leaves should sit in physically separated racks (e.g., Spine-1/3 in Row-A, Spine-2/4 in Row-B) so a localized cooling or PDU fault never takes down all Spines.' },
      { term: 'Dual-DC Control-Plane Separation vs Stretched L2', detail: 'Stretching a single vPC or STP L2 domain across DC1 and DC2 fuses two data centers into one shared failure domain—a broadcast storm, STP loop, or peer-link split-brain in DC1 breaks DC2 simultaneously. Enterprise dual-DC designs enforce **L3 routed boundaries** (or decoupled multi-site EVPN) between DCs.' }
    ],
    architectureDetails: [
      { term: 'Dual-Homing vs Single-Homing Reality', title: 'Dual-Homing vs Single-Homing Reality', detail: 'Single-homed servers connected to only Leaf-A drop completely during Leaf-A NX-OS upgrades. Production hypervisors, storage nodes, and ERP hosts must be dual-homed to Leaf-A and Leaf-B via LACP/vPC, active-backup teaming, or storage MPIO so one Leaf can reload cleanly inside a maintenance window.' },
      { term: 'Constrained Maintenance Windows in 24/7 Plants', title: 'Constrained Maintenance Windows in 24/7 Plants', detail: 'Manufacturing and ERP plants often grant only 2–4 hour weekend windows. Staggered wave upgrades—upgrading odd switches (`Spine-1`, `Spine-3`, `Leaf-A` across racks) in Wave 1 after `system mode maintenance` drain, validating all host multipaths, and upgrading even switches in Wave 2—avoid simultaneous loss of redundant peers.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never upgrade or reload `Leaf-B` immediately after `Leaf-A` without verifying that all dual-homed ESXi/Linux servers have actually restored both NIC links (`up/up` in `show port-channel summary` and `show vpc`). Reloading Peer B while Peer A is still rebuilding vPC/LACP causes a total rack outage.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Maintain validated golden NX-OS images on bootflash (`install all` pre-checks via `show install all impact`), capture `show vpc` + `show bgp summary` + `checkpoint` before every maintenance wave, and keep serial out-of-band (OOB) console access live on a separate management network so an isolated switch can be recovered or rolled back without in-band reachability.' }
    ],
    cliConfigs: [
      {
        title: 'PSU Grid Redundancy & OOB Health Check (Simulated evidence)',
        label: 'PSU Grid Redundancy & OOB Health Check (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Verify 1+1 grid power redundancy and management OOB reachability
show environment power
show environment temperature
show interface mgmt0
show vrf management
! Expected: Power Supply 1 & 2 both Ok, Redundancy Mode = Redundant`
      },
      {
        title: 'Pre-Maintenance Leaf Drain & Upgrade Impact Check (Simulated evidence)',
        label: 'Pre-Maintenance Leaf Drain & Upgrade Impact Check (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
checkpoint pre-nxos-upgrade
show install all impact nxos bootflash:nxos64-cs.10.4.3.F.bin
configure terminal
  system mode maintenance
show system mode
! After partner check, verify peer links restored before starting Wave 2`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show environment power` reports both PSUs `Ok` under `Redundant` mode, `show install all impact` confirms hitless/non-disruptive BIOS/FPGA compatibility status, and `system mode maintenance` isolates BGP/OSPF transit paths cleanly prior to reload.',
    comparisonTable: {
      title: 'Data Center Failure Domain & Blast Radius Matrix',
      headers: ['Fault Event', 'Well-Isolated Design Impact', 'Poorly Isolated Design Impact'],
      rows: [
        ['Power Bus A Outage', '0% host loss (Feed B PSU carries switch)', '50%–100% rack loss on single-PSU switches'],
        ['Leaf-A Reload / Crash', '0% loss on dual-homed hosts (Leaf-B carries)', 'Full rack outage if single-homed or vPC broken'],
        ['Spine-1 Hardware Failure', '1/S capacity reduction; seamless ECMP shift', '50%–100% outage if single Spine or broken routing'],
        ['DC1 Broadcast / STP Storm', 'Contained to DC1 VLAN/Leaf pair', 'Spreads to DC2 if L2 stretched over DCI'],
        ['NX-OS Upgrade Bug', 'Limited to 1 odd-wave peer; halted before Wave 2', 'Simultaneous dual-peer crash if upgraded together']
      ]
    },
    troubleshooting: [
      {
        symptom: 'A single-PDU breaker trip in Row 2 takes down half the top-of-rack switches completely',
        causes: [
          'Both power supplies of affected Nexus 9300 switches were accidentally plugged into PDU-A instead of Feed A + Feed B.',
          'Switch PSU mode set to `combined` instead of `ps-redundant` under heavy chassis power draw.'
        ],
        resolution: [
          'Run `show environment power` on all switches to confirm `Redundant` mode and active input on both PSU 1 and PSU 2.',
          'Trace physical power cords per rack and enforce color-coded Feed-A (black) and Feed-B (blue/red) audit in DCIM.'
        ]
      },
      {
        symptom: 'Server loses network connectivity during Wave 2 (`Leaf-B`) maintenance despite surviving Wave 1 (`Leaf-A`)',
        causes: [
          'Host NIC connected to `Leaf-A` never recovered LACP negotiation after Wave 1 reload, leaving host single-homed on `Leaf-B`.',
          'vPC `auto-recovery` or `peer-keepalive` prevented port-channel up-state on `Leaf-A` without triggering an alert before Wave 2 began.'
        ],
        resolution: [
          'Abort Wave 2 immediately until `show vpc` and `show port-channel summary` on `Leaf-A` confirm every host port-channel is `P` (up in port-channel).',
          'Enforce a mandatory post-Wave-1 verification gate comparing `show port-channel summary` line-by-line against pre-change baseline.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Dual-Wave Maintenance & Power/Failure-Domain Audit',
      objectives: ['Design an odd/even maintenance wave sequence for a 4-Spine, 8-Leaf pod', 'Build a mandatory pre-Wave-2 verification gate to prevent single-path cascading outages'],
      steps: [
        'Group 4 Spines and 8 Leaves (4 vPC pairs) into Wave 1 (Odd) and Wave 2 (Even) maintenance batches.',
        'List 5 exact NX-OS `show` commands that must pass on Wave 1 devices before Wave 2 is permitted to begin.',
        'Diagram Feed A / Feed B power connections across both Leaf-A/B and Spine-1/2/3/4 racks.'
      ]
    },
    interviewQA: [
      { q: 'Why must PSU 1 and PSU 2 on a Nexus 9300 always connect to separate A and B power feeds?', a: 'B1-B2: So a single UPS, breaker, or PDU failure never turns off the switch. Senior Detail: In `grid-redundant` (`1+1`) mode, either PSU can power 100% of the switch load. Connecting both PSUs to the same PDU creates a hidden single point of failure that defeats dual-PSU hardware redundancy.', difficulty: 'Foundation' },
      { q: 'Why is stretching a vPC or Layer 2 VLAN across two data centers dangerous for availability?', a: 'B1-B2: A loop, broadcast storm, or switch mistake in one building can immediately break the second building too. Senior Detail: Stretching L2 across DCI merges two independent data centers into one fate-sharing broadcast and control-plane domain, increases BUM flooding across expensive WAN links, and introduces split-brain risks on DCI loss. Keep DC1 and DC2 separated by Layer 3 routing.', difficulty: 'Intermediate' },
      { q: 'What critical check must pass between Wave 1 (`Leaf-A`) and Wave 2 (`Leaf-B`) during an NX-OS upgrade window?', a: 'B1-B2: You must confirm every server link on Leaf-A came back online before touching Leaf-B. Senior Detail: Even if Leaf-A boots cleanly, a stuck LACP actor/partner state, SFP link flap, or vPC consistency block can leave hosts running solely on Leaf-B. Reloading Leaf-B without verifying `show vpc` and `show port-channel summary` on Leaf-A turns a routine patch into a full rack outage.', difficulty: 'Senior' },
      { q: 'How do you manage failure domains inside a Spine tier placed across multiple cabinets?', a: 'B1-B2: Put Spine switches in different racks with different power and cooling paths instead of stacking all spines in one cabinet. Senior Detail: Placing Spine-1/3 in Row-A (Power Bus A/B zone 1) and Spine-2/4 in Row-B (Power Bus A/B zone 2) ensures a single rack fire, water leak, PDU fault, or technician fiber pull only removes half the spines at worst, preserving fabric reachability.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 Series Configuration Guides', url: REFS.nxInstallGuides },
      { label: 'Cisco Nexus 9300-FX Series Switches Data Sheet', url: REFS.nx9300Ds }
    ]
  });

  // =========================================================================
  // 7. nx5d2a-arch-tor-eor-mor
  // =========================================================================
  addTopic(cisco, CAT, SUB_ARCH, {
    id: 'nx5d2a-arch-tor-eor-mor',
    title: 'Top-of-Rack (ToR) vs End-of-Row (EoR) vs Middle-of-Row (MoR) Cabling & Optics',
    level: 'Intermediate',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Compare Top-of-Rack, Middle-of-Row, and End-of-Row physical switch placement across structured cabling density, DAC/AOC vs optical transceiver CapEx, rack airflow, and fault blast radius.',
    tags: ['ToR', 'EoR', 'MoR', 'Cabling', 'Optics', 'DAC', 'Airflow'],
    overview: 'Physical switch placement inside the data hall—**Top-of-Rack (ToR)**, **Middle-of-Row (MoR)**, or **End-of-Row (EoR)**—directly dictates transceiver budgets, overhead tray congestion, cooling airflow, and switch failure blast radius. Modern Nexus 9000 Spine-Leaf fabrics overwhelmingly favor **ToR** (two 1RU Nexus 9300 leaves per cabinet using inexpensive 1–3m DAC/AOC cables to servers and fiber uplinks to Spines), whereas **EoR/MoR** consolidate access ports into central cabinets using long horizontal structured fiber or Cat6A trunk bundles.',
    keyConcepts: [
      { term: 'Top-of-Rack (ToR) Mechanics', detail: 'Each server cabinet houses its own redundant Leaf pair (`Leaf-A` and `Leaf-B`) at the top (or middle) U-positions. Servers connect vertically over 1–3m **Twinax DAC** or **AOC** cables, and only `4–8` fiber uplinks exit the rack overhead toward Spines—cutting structured horizontal cabling by 80%+ and containing rack switch faults to one cabinet.' },
      { term: 'End-of-Row (EoR) & Middle-of-Row (MoR) Tradeoffs', detail: 'EoR places high-port-density modular switches (or stacked 1RU clusters) in one cabinet at the end of a row of 10–16 racks, requiring hundreds of 15–30m horizontal copper/fiber patch runs through overhead raceways. MoR places the network cabinet in the middle of the row, cutting worst-case horizontal run length in half (~10–15m max) while keeping centralized patching.' },
      { term: 'Optics Cost & 25G/100G Reach Constraints', detail: 'At **25 Gbps** server access speeds, passive copper **SFP28 DAC** reaches only **3m–5m**—ideal for ToR, unusable for EoR! Moving 48 servers per rack across 12 racks over EoR at 25G forces expensive active optical cables (AOC) or **SFP28-25G-SR** optical transceivers + OM4 trunk cassettes on every single server port.' }
    ],
    architectureDetails: [
      { term: 'Blast Radius & Port Utilization Efficiency', title: 'Blast Radius & Port Utilization Efficiency', detail: 'EoR/MoR achieves higher port utilization when racks have sparse server counts (e.g., 8 servers per rack), because one 48-port switch serves 4–6 racks without wasting 40 unused ports per rack. However, a single EoR chassis or power failure affects an entire row of servers simultaneously.' },
      { term: 'Airflow & Hot/Cold Aisle Alignment', title: 'Airflow & Hot/Cold Aisle Alignment', detail: 'ToR Nexus 9300 switches mounted at the rear of a server cabinet (facing the hot aisle where server NICs sit) must use **Port-Side Exhaust (PSE)** airflow so intake draws from the front cold aisle and exhausts into the hot aisle. Front-mounted switches require **Port-Side Intake (PSI)**.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never design a 25G EoR row assuming cheap passive DAC cables will reach from Rack 1 to Rack 12: passive 25GBASE-CR DACs fail link-training or drop CRCs beyond 3–5 meters. Verify cable bend-radius and overhead ladder-rack weight limits before pulling dense OM4/Cat6A EoR bundles.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'When migrating an aging Cat6A EoR row to ToR Nexus 9300 Spine-Leaf, keep the EoR aggregation ports active during cabinet-by-cabinet cutover: rack the ToR pair, pre-stage Spine fiber uplinks, move one dual-homed server NIC at a time to the ToR pair after LACP/routing verification, leaving the second NIC temporarily on EoR for rapid rollback if phased validation fails.' }
    ],
    cliConfigs: [
      {
        title: 'ToR DAC/Optics Transceiver & FEC Verification (Simulated evidence)',
        label: 'ToR DAC/Optics Transceiver & FEC Verification (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Verify 25G DAC/AOC transceiver detection, FEC mode, and zero CRC errors
show interface Ethernet1/1 transceiver details
show interface Ethernet1/1 capabilities | include Speed|FEC
show interface Ethernet1/1 counters errors
! Check DOM optical power on 100G-SR4 / LR4 Spine uplinks:
show interface Ethernet1/49 transceiver details`
      },
      {
        title: 'Thermal Airflow & Rack Fan Validation (Simulated evidence)',
        label: 'Thermal Airflow & Rack Fan Validation (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show environment fan
show environment temperature
! Confirm Port-side Exhaust vs Port-side Intake matches cabinet mounting orientation`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show interface Ethernet1/1 transceiver details` identifies SFP-H25G-CU2M (2m passive 25G DAC) with clean link status and zero `FCS-Err`/`Rcv-Err`, while `show interface Ethernet1/49 transceiver details` reports healthy DOM RX/TX optical power on the 100G Spine uplinks.',
    comparisonTable: {
      title: 'Top-of-Rack (ToR) vs Middle-of-Row (MoR) vs End-of-Row (EoR)',
      headers: ['Dimension', 'Top-of-Rack (ToR)', 'Middle-of-Row (MoR)', 'End-of-Row (EoR)'],
      rows: [
        ['Server Cable Media (25G)', '1–3m passive DAC / short AOC', '10–15m OM4 fiber / AOC', '15–30m+ OM4 fiber / AOC'],
        ['Optics CapEx per Port', 'Lowest (DAC included/cheap)', 'Medium-High (SFP28 SR + trunks)', 'Highest (long trunks + optics)'],
        ['Overhead Tray Congestion', 'Very Low (4–8 uplinks/rack)', 'Moderate (half-row trunks)', 'Very High (full-row bundles)'],
        ['Switch Blast Radius', '1 rack (when dual-homed)', 'Half-row if central rack fails', 'Entire row on chassis failure'],
        ['Best Fit Use Case', 'Dense 25G/100G Clos fabrics', 'Sparse racks needing shared ports', 'Legacy 1G/10G copper chassis rows']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Newly patched 25G server links in an EoR layout drop packets or fail to link up over 7-meter copper DACs',
        causes: [
          'Passive 25GBASE-CR DAC cables exceed the 3m–5m attenuation limit (especially without matching RS-FEC settings on NIC and Nexus port).',
          'Server NIC and Nexus 9300 port disagree on Forward Error Correction (`cl91-rs-fec` vs `fc-fec` vs `off`).'
        ],
        resolution: [
          'Replace long >3m–5m 25G passive DAC runs with AOCs or 25GBASE-SR optical transceivers over OM4 multimode fiber.',
          'Check `show interface Ethernet1/x capabilities` and align `fec cl91-rs-fec` (or `auto`) consistently between the server NIC driver and NX-OS.'
        ]
      },
      {
        symptom: 'ToR switches overheat when installed with ports facing the front cold aisle',
        causes: [
          'Port-Side Exhaust (PSE) switches mounted at the front of the rack blow hot exhaust air directly into the cold aisle, violating containment.',
          'Blanking panels missing in unused rack U-spaces allowing hot aisle recirculation.'
        ],
        resolution: [
          'Verify `show environment fan` and move switches to rear hot-aisle mounting (for PSE) or swap to Port-Side Intake (PSI) fan/PSU SKUs for front mounting.',
          'Install 1U/2U rack blanking panels across all empty U-positions.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: ToR vs EoR Optics & Cabling Bill-of-Materials Comparison',
      objectives: ['Compare cabling/transceiver BOM for a 10-rack, 240-server 25G deployment under ToR vs EoR', 'Match Nexus 9300 airflow SKUs to rear vs front cabinet mounting'],
      steps: [
        'Calculate total transceiver and cable requirements for 240 dual-homed 25G servers (480 server ports) in ToR (2m DAC) vs EoR (SFP28-25G-SR + OM4 structured trunks).',
        'Calculate overhead fiber uplinks from 20 ToR leaves to 4 Spines (`4 × 100G` per leaf = 80 uplinks total).',
        'Specify exact airflow direction (`PSE` vs `PSI`) when mounting Nexus 93180YC-FX3 at the rear of a cold-aisle/hot-aisle cabinet.'
      ]
    },
    interviewQA: [
      { q: 'Why has Top-of-Rack (ToR) largely replaced End-of-Row (EoR) in modern 25G/100G data centers?', a: 'B1-B2: ToR keeps server cables short inside each cabinet and avoids pulling hundreds of long cables down the row. Senior Detail: At 25 Gbps and 100 Gbps, passive copper DACs only reach 3–5 meters. ToR allows inexpensive 1–3m DACs to every server and aggregates traffic onto a handful of 100G/400G fiber uplinks to Spines, drastically lowering transceiver CapEx, tray congestion, and fault blast radius.', difficulty: 'Foundation' },
      { q: 'When does Middle-of-Row (MoR) or EoR still make sense over ToR?', a: 'B1-B2: When racks contain very few servers, such as storage appliances or specialized telecom gear that would waste most ports on a ToR switch. Senior Detail: If each cabinet hosts only 2–4 devices (e.g., dense power-limited racks or legacy 1G/10G management gear), dedicating two 48-port ToR switches per rack wastes ports, rack units, and NX-OS licenses; MoR/EoR shares switch ports across adjacent cabinets while halving run length under MoR.', difficulty: 'Intermediate' },
      { q: 'What happens if you install a Port-Side Exhaust Nexus switch with its ports facing the cold aisle?', a: 'B1-B2: The switch sucks hot air from the rear of servers and blows hot exhaust into the cold aisle, causing overheating. Senior Detail: Port-Side Exhaust (PSE) pulls cool air from the PSU/fan side and pushes hot air out the port side. If mounted facing the front cold aisle, it fights aisle containment and recycles server exhaust heat—potentially triggering NX-OS thermal shutdowns.', difficulty: 'Senior' },
      { q: 'Why do 25G passive copper DAC links fail more often in EoR layouts than legacy 10G links did?', a: 'B1-B2: Higher 25G signal frequencies attenuate much faster over copper, cutting maximum cable reach down to just a few meters. Senior Detail: While 10G SFP+ twinax routinely ran 7–10 meters, 25G NRZ signaling doubles symbol rate and relies on Forward Error Correction (RS-FEC / FC-FEC) to stay within BER limits. Beyond 3–5 meters, passive copper attenuation breaks link margin, forcing AOC or OM4 optical transceivers.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus 9300-FX Series Switches Data Sheet', url: REFS.nx9300Ds },
      { label: 'Cisco Nexus 9000 Series Switches Data Sheet Listing', url: REFS.nxDatasheetList }
    ]
  });

  // =========================================================================
  // 8. nx5d2a-arch-l2-vs-l3-boundaries
  // =========================================================================
  addTopic(cisco, CAT, SUB_ARCH, {
    id: 'nx5d2a-arch-l2-vs-l3-boundaries',
    title: 'Layer 2 vs Layer 3 Data Center Boundaries: STP Termination, SVI vs Routed & EVPN Preview',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Define exact Layer 2 vs Layer 3 demarcation lines in Nexus 9000 data centers: confining STP to host edges, contrasting vPC SVI aggregation against pure L3 Leaf-Spine, and previewing VXLAN BGP EVPN mobility.',
    tags: ['Layer 2', 'Layer 3', 'STP', 'SVI', 'vPC', 'VXLAN EVPN', 'Boundary'],
    overview: 'Choosing where **Layer 2 ends and Layer 3 begins** is the single most consequential architectural decision in a data center fabric. In legacy designs, Spanning Tree Protocol (STP) and SVIs stretched across rows or entire data halls to accommodate VM mobility. In modern Cisco Nexus 9000 designs, **STP terminates at the Leaf access edge** as a loop-safety guard (`bpduguard`), uplinks run strictly **Layer 3 ECMP**, and cross-rack Layer 2 mobility—when genuinely needed—is delivered over an isolated **VXLAN BGP EVPN** overlay rather than fragile physical VLAN trunking.',
    keyConcepts: [
      { term: 'Where STP Ends in a Modern Data Center', detail: 'In a Spine-Leaf fabric, STP **never** runs between Leaves and Spines because uplinks are pure routed `no switchport` L3 interfaces. STP operates exclusively on ToR Leaf server-facing ports (`port type edge` + `bpduguard`) and across vPC peer-links (`bridge assurance`) purely as a safety guardrail against accidental patch loops or rogue hypervisor bridges.' },
      { term: 'vPC SVI Aggregation vs Pure L3 Leaf-Spine', detail: 'In a **vPC Aggregation SVI** model (common in small/collapsed DCs), VLANs span racks via L2 trunks and default gateways live as **SVI + HSRP/vPC peer-gateway** on the core/agg pair. In a **Pure L3 Leaf-Spine** model, each ToR Leaf pair hosts unique rack-local subnets (`VLAN 110` in Rack 1, `VLAN 210` in Rack 2) with zero stretched L2 between racks.' },
      { term: 'VXLAN BGP EVPN Boundary Preview', detail: 'What if business requirements (clustering, live vMotion, legacy apps) still demand the same IP subnet in Rack 1 and Rack 12 without stretching STP? **VXLAN BGP EVPN** preserves a clean, loop-free **L3 ECMP underlay** between Leaves and Spines while encapsulating L2/L3 tenant traffic inside UDP VXLAN tunnels and serving a **Distributed Anycast Gateway** on every Leaf.' }
    ],
    architectureDetails: [
      { term: 'BUM Flooding & Fault Isolation', title: 'BUM Flooding & Fault Isolation', detail: 'Every stretched physical L2 VLAN expands the blast radius of Broadcast, Unknown Unicast, and Multicast (BUM) storms and ARP floods. Confining L2 strictly to a single ToR Leaf pair (Pure L3) drops cross-rack broadcast leakage to zero; VXLAN EVPN curbs ARP flooding further via BGP Type-2 MAC/IP ARP suppression.' },
      { term: 'Migration Path: vPC Core to Routed Leaf-Spine to EVPN', title: 'Migration Path: vPC Core to Routed Leaf-Spine to EVPN', detail: 'Enterprises do not have to jump straight to EVPN on day one. A pragmatic progression starts with **vPC ToR Leaf pairs + L3 routed uplinks to Spines** (if rack-local subnets work for VMs), or adds **VXLAN BGP EVPN** later on the exact same Nexus 9300-FX3/GX2 hardware and L3 Spine underlay when cross-rack subnet mobility becomes mandatory.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never mix stretched L2 vPC trunks directly onto Spine switches to "temporarily bridge a VLAN across racks." Running L2 trunks over Spine links breaks L3 ECMP symmetry, exposes Spines to STP TCNs, and creates hidden dual-active gateway conflicts.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'When migrating a subnet from a stretched vPC SVI core to a rack-local L3 Leaf SVI (or EVPN Anycast Gateway), perform the cutover one `/24` VLAN at a time: pre-stage the new SVI in `shutdown`, lower ARP timers before cutover, shut down the legacy core SVI, bring up the Leaf SVI + BGP prefix advertisement, and revert those two state toggles in reverse if reachability tests fail.' }
    ],
    cliConfigs: [
      {
        title: 'STP Edge Guardrails & Pure L3 Uplink Verification (Simulated evidence)',
        label: 'STP Edge Guardrails & Pure L3 Uplink Verification (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Verify STP is confined to access edge / vPC peer-link and absent on Spine uplinks
interface Ethernet1/10
  description ESXi-Host-01-NIC1
  switchport mode trunk
  spanning-tree port type edge trunk
  spanning-tree bpduguard enable
interface Ethernet1/49
  description P2P-TO-SPINE-01
  no switchport
  mtu 9216
  ip address 10.255.1.1/31
show spanning-tree interface Ethernet1/49`
      },
      {
        title: 'Rack-Local L3 SVI vs VXLAN Anycast Gateway Preview Check (Simulated evidence)',
        label: 'Rack-Local L3 SVI vs VXLAN Anycast Gateway Preview Check (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Rack-local L3 SVI with vPC HSRP/peer-gateway on ToR Leaf pair
interface Vlan110
  description RACK1-APP-SUBNET
  ip address 10.10.110.2/24
  hsrp 110
    ip 10.10.110.1
show hsrp brief
show ip route 10.10.110.0/24`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show spanning-tree interface Ethernet1/49` confirms `no spanning-tree` / routed L3 interface status on Spine uplinks, server ports enforce `edge trunk` + `bpduguard`, and `show hsrp brief` confirms active local SVI gateway ownership on the ToR Leaf pair.',
    comparisonTable: {
      title: 'Data Center L2/L3 Boundary Models on Cisco Nexus 9000',
      headers: ['Architecture Model', 'L2 Broadcast Scope', 'Uplink Routing', 'Cross-Rack VM IP Mobility', 'Operational Complexity'],
      rows: [
        ['Stretched vPC / L2 Agg Core', 'Multi-rack or whole DC hall', 'STP / vPC to Agg Core', 'Yes (via physical VLAN trunks)', 'Low initially, high blast radius'],
        ['Pure L3 Leaf-Spine (Rack-Local L2)', 'Single rack / ToR vPC pair', 'Pure L3 ECMP (eBGP / OSPF)', 'No (IP changes on cross-rack move)', 'Low-Medium; very clean triage'],
        ['L3 Underlay + VXLAN BGP EVPN', 'Logical per-VNI overlay (ARP suppressed)', 'Pure L3 ECMP Underlay', 'Yes (Anycast GW + EVPN Type-2)', 'Higher (underlay + BGP EVPN overlay)']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Host port goes into `err-disabled` immediately after connecting a blade chassis or virtual switch to a Nexus Leaf port',
        causes: [
          'Connected downstream blade switch or misconfigured hypervisor vSwitch transmitted an STP BPDU into a port configured with `spanning-tree bpduguard enable`.',
          'Downstream device has a physical loop or mismatched trunk/bridge behavior.'
        ],
        resolution: [
          'Inspect `show interface status err-disabled` and `show logging logfile | include BPDUGUARD` to confirm BPDU receipt.',
          'Validate whether the downstream device is a pure server NIC (fix rogue loop/virtual bridge) or a genuine switch requiring STP `port type normal` instead of `edge`.'
        ]
      },
      {
        symptom: 'Cross-rack VM live migration succeeds at vCenter compute layer, then VM loses network reachability permanently',
        causes: [
          'Fabric uses Pure L3 Leaf-Spine with rack-local subnets (`10.10.110.0/24` only in Rack 1), so moving the VM to Rack 2 drops it onto a rack without that VLAN/gateway.',
          'No VXLAN EVPN overlay or stretched L2 domain exists between Rack 1 and Rack 2.'
        ],
        resolution: [
          'Verify whether the VLAN exists on the target rack via `show vlan id <id>` and `show interface vlan <id>`.',
          'Move the VM back to Rack 1, re-IP the VM for Rack 2’s subnet, or deploy VXLAN BGP EVPN if cross-rack IP mobility is a hard business requirement.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Defining the L2/L3 Demarcation Line in a 4-Rack Clos Pod',
      objectives: ['Confine STP strictly to host access ports and vPC peer-links', 'Evaluate when Pure L3 Leaf-Spine suffices vs when VXLAN EVPN is required'],
      steps: [
        'Configure interface templates separating `no switchport` L3 Spine uplinks (`mtu 9216`) from `port type edge trunk` + `bpduguard` server ports.',
        'Map subnet allocation for 4 racks under Pure L3 Leaf-Spine (unique `/24` per rack) vs VXLAN EVPN (shared Anycast `/24` across racks).',
        'Document 3 concrete workload scenarios (e.g., clustered Windows Failover / legacy ERP / stateless Kubernetes nodes) and justify which boundary model each requires.'
      ]
    },
    interviewQA: [
      { q: 'Where should Spanning Tree Protocol (STP) operate inside a modern Nexus Spine-Leaf data center?', a: 'B1-B2: Only on server-facing ports at the edge as a safety check, never on the links between Leaves and Spines. Senior Detail: Because all Leaf-to-Spine links are Layer 3 routed (`no switchport`), STP does not run across the fabric core. On Leaf access ports, `spanning-tree port type edge trunk` plus `bpduguard` protects against accidental patch loops or rogue downstream switches, while `bridge assurance` guards the vPC peer-link.', difficulty: 'Foundation' },
      { q: 'What is the main operational difference between a vPC SVI Aggregation design and a Pure L3 Leaf-Spine design?', a: 'B1-B2: vPC Aggregation stretches VLANs across multiple racks, whereas Pure L3 Leaf-Spine keeps each VLAN inside a single rack pair. Senior Detail: In vPC Aggregation, L2 trunks extend from access to core, letting servers in different racks share one `/24` subnet at the cost of a wider broadcast/STP blast radius. Pure L3 Leaf-Spine puts the SVI directly on each ToR Leaf pair, eliminating cross-rack L2 flooding while requiring apps/clusters to tolerate rack-local IP subnets.', difficulty: 'Intermediate' },
      { q: 'How does VXLAN BGP EVPN solve cross-rack VM mobility without reintroducing stretched STP domains?', a: 'B1-B2: It sends Layer 2 frames inside Layer 3 IP tunnels across the Spine while giving every Leaf the exact same default gateway IP and MAC. Senior Detail: VXLAN EVPN retains a pure Layer 3 ECMP underlay between Leaves and Spines—zero stretched physical VLANs or STP—while BGP EVPN Type-2/Type-5 routes advertise host `/32` and MAC bindings across VTEPs and Distributed Anycast Gateway routes every Leaf locally.', difficulty: 'Senior' },
      { q: 'What architectural mistakes happen if an engineer stretches a legacy VLAN across a Spine-Leaf fabric without VXLAN?', a: 'B1-B2: Turning Spine uplinks into Layer 2 trunks forces STP blocking, ruins ECMP load balancing, and spreads broadcast storms everywhere. Senior Detail: Stretching L2 physically over Spine links turns Spines into STP bridges, destroys routed ECMP symmetry, exposes the entire fabric to TCN MAC flushes, and risks dual-active FHRP/gateway split-brain—defeating the core availability benefits of a Clos architecture.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 VXLAN BGP EVPN Configuration Guide (10.4x)', url: REFS.nxVxlanEvpn },
      { label: 'Cisco Nexus 9000 Unicast Routing Configuration Guide (10.4x)', url: REFS.nxUnicastGuide }
    ]
  });

  // =========================================================================
  // 9. nx5d2a-arch-server-virt-storage
  // =========================================================================
  addTopic(cisco, CAT, SUB_ARCH, {
    id: 'nx5d2a-arch-server-virt-storage',
    title: 'Server Connectivity, Virtualization & Storage Dependencies: ESXi, Linux Bonding & iSCSI/NFS',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Align Nexus 9000 Leaf port-channels, LACP, and VLAN/QoS isolation with VMware ESXi vSwitch/VDS teaming modes, Linux bonding (`mode=4` vs `mode=1`), and iSCSI MPIO/NFS/backup storage dependencies.',
    tags: ['VMware ESXi', 'VDS', 'Linux Bonding', 'LACP', 'iSCSI MPIO', 'NFS', 'Storage'],
    overview: 'Even a flawlessly engineered Nexus 9000 fabric fails if server NIC teaming and storage multipathing disagree with switch port-channel configuration. Network architects must coordinate **VMware ESXi Standard vSwitch / VDS** load-balancing policies, **Linux bonding** (`802.3ad` LACP `mode=4` vs `active-backup` `mode=1`), and storage transport rules—most critically keeping **iSCSI MPIO** on independent non-LACP VLANs/paths and isolating **NFS** and **backup streams** from latency-sensitive production workloads.',
    keyConcepts: [
      { term: 'VMware ESXi vSwitch / VDS vs Nexus vPC', detail: 'With ESXi **Route based on originating virtual port** or **MAC hash** (and VDS **Route based on physical NIC load** / LBT), ESXi uses individual independent trunk ports on `Leaf-A` and `Leaf-B` with **NO port-channel and NO vPC** needed on the server ports! By contrast, **Route based on IP hash** or **LACP** on VDS strictly requires a matching static EtherChannel or LACP **vPC** across both Nexus leaves.' },
      { term: 'Linux Bonding: Mode 4 (802.3ad LACP) vs Mode 1 (Active-Backup)', detail: '**`mode=4` (LACP)** aggregates both 25G NICs across a Nexus vPC (`lacp rate fast` = 1-second PDU intervals, `xmit_hash_policy=layer3+4`) for active/active bandwidth and fast failover, but depends on clean LACP negotiation. **`mode=1` (active-backup)** needs **zero switch-side port-channel/vPC**—just matching switch trunk ports—providing ultra-simple failover at 50% active NIC capacity.' },
      { term: 'Storage Isolation: iSCSI MPIO vs NFS vs Backup', detail: '**iSCSI Multipath I/O (MPIO)** must **never** run over LACP/port-channels: iSCSI relies on two distinct VMkernel/host IP interfaces on separate subnets/VLANs mapped 1:1 to `Leaf-A` and `Leaf-B` so the storage initiator sees deterministic independent TCP paths. **NFS** can ride LACP/vPC or LBT, while **backup traffic** belongs on isolated VLANs/QoS queues so bulk restores never starve storage I/O.' }
    ],
    architectureDetails: [
      { term: 'ESXi Load-Based Teaming (LBT) Advantage', title: 'ESXi Load-Based Teaming (LBT) Advantage', detail: 'On VMware VDS, **Route based on physical NIC load (LBT)** dynamically moves VMs off saturated 25G uplinks (>75% over 30s) without needing LACP or vPC on server access ports. This decouples ESXi host provisioning from vPC port-channel maintenance and keeps server ports simple independent trunks (`switchport mode trunk` + `port type edge trunk`).' },
      { term: 'PXE Boot & LACP Fallback (`lacp suspend-individual`)', title: 'PXE Boot & LACP Fallback (`lacp suspend-individual`)', detail: 'During bare-metal OS installation or PXE boot, a server NIC sends DHCP/TFTP packets **before** the OS bonding driver starts LACP. On NX-OS, default `lacp suspend-individual` places non-LACP port-channel ports into `(s)` suspended state, breaking PXE! Configure `no lacp suspend-individual` on PXE-booted LACP vPC ports—only when the host OS will immediately bring up LACP post-boot.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never combine ESXi `Route based on IP hash` with independent non-vPC switch ports, and never enable `Route based on originating virtual port` against an active LACP vPC on Nexus—both mismatches cause MAC flapping, silent blackholing of 50% of VMs, or port-channel suspension. Equally, never bond two iSCSI initiator uplinks into a single LACP port-channel.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'When converting ESXi/Linux hosts between independent trunks (`active-backup`/LBT) and LACP vPC (`mode=4`), drain all VMs off one host via vMotion into maintenance mode first, migrate one host end-to-end as a canary, verify zero MAC flaps or vPC consistency errors, and keep the old port-profile/switch config saved for immediate per-host revert.' }
    ],
    cliConfigs: [
      {
        title: 'Nexus vPC LACP Host Port vs Independent Trunk Port (Simulated evidence)',
        label: 'Nexus vPC LACP Host Port vs Independent Trunk Port (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Pattern A: Linux mode=4 (802.3ad) or ESXi VDS LACP over vPC
interface port-channel101
  description LINUX-KVM-01-LACP
  switchport mode trunk
  switchport trunk allowed vlan 110,120
  spanning-tree port type edge trunk
  no lacp suspend-individual
  vpc 101
interface Ethernet1/11
  channel-group 101 mode active
  lacp rate fast

! Pattern B: ESXi LBT / Originating Port / iSCSI MPIO (NO port-channel, isolated iSCSI VLAN 301)
interface Ethernet1/12
  description ESXI-02-ISCSI-A-NO-LACP
  switchport mode trunk
  switchport trunk native vlan 301
  switchport trunk allowed vlan 301
  mtu 9216
  spanning-tree port type edge trunk`
      },
      {
        title: 'LACP PDU, MAC Flap & Storage Jumbo MTU Verification (Simulated evidence)',
        label: 'LACP PDU, MAC Flap & Storage Jumbo MTU Verification (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show lacp neighbor interface port-channel101
show port-channel summary | include Po101
show mac address-table notification mac-move
show interface Ethernet1/12 | include MTU|errors
! Confirm LACP partner state, zero MAC-move flaps, and 9216 MTU on iSCSI ports`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show lacp neighbor interface port-channel101` shows active partner sync (`F` fast rate) across both Nexus leaves, `show mac address-table notification mac-move` shows zero flapping MACs, and `show interface Ethernet1/12` confirms `MTU 9216` on the standalone iSCSI path.',
    comparisonTable: {
      title: 'Server NIC Teaming & Storage Modes vs Nexus Switch Requirement',
      headers: ['Host / Storage Mode', 'Nexus Switch Configuration', 'Active Bandwidth', 'Primary Advantage / Caveat'],
      rows: [
        ['ESXi Originating Port / LBT (VDS)', 'Independent trunk ports (NO vPC/Po)', 'All NICs active per-VM', 'Simplest switch config; no LACP dependency'],
        ['ESXi IP Hash / VDS LACP', 'LACP vPC across Leaf-A & Leaf-B', 'Multi-flow aggregate', 'Requires exact LACP/vPC parity & hash alignment'],
        ['Linux Bonding `mode=4` (802.3ad)', 'LACP vPC (`lacp rate fast`)', 'All NICs active (5-tuple)', 'Needs `no lacp suspend-individual` for PXE'],
        ['Linux Bonding `mode=1` (Active-Backup)', 'Independent trunks (NO vPC/Po)', '1 active NIC (standby 2nd)', 'Zero switch teaming complexity; fast failover'],
        ['iSCSI MPIO (VMware / Linux)', 'Separate L2/L3 paths (NO LACP)', 'All paths active via MPIO', 'Deterministic storage failover; jumbo MTU 9000']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Bare-metal Linux server fails PXE/DHCP boot when plugged into a newly provisioned LACP vPC port-channel',
        causes: [
          'Default NX-OS `lacp suspend-individual` puts `Ethernet1/11` into `(s)` suspended state because PXE ROM does not send LACP PDUs.',
          'Spanning-tree PortFast (`port type edge trunk`) missing, delaying DHCP beyond PXE timeout.'
        ],
        resolution: [
          'Configure `no lacp suspend-individual` on `interface port-channel101` (both vPC peers) and verify `spanning-tree port type edge trunk` is present.',
          'Confirm DHCP/PXE completes on the single individual port, then verify `show lacp neighbor` moves to `(P)` bundled once Linux `bonding mode=4` loads.'
        ]
      },
      {
        symptom: '50% of VMs on an ESXi host lose connectivity randomly and NX-OS logs constant `MAC_MOVE` alerts',
        causes: [
          'ESXi vSwitch is set to `Route based on IP hash` while switch ports are standalone non-vPC ports, OR ESXi is set to `Route based on originating virtual port` against an active static/LACP port-channel.',
          'One NIC in an LACP bundle dropped out of sync without ESXi noticing.'
        ],
        resolution: [
          'Run `show mac address-table notification mac-move` and `show port-channel summary` on both Leaf-A and Leaf-B.',
          'Align the host teaming policy and switch configuration strictly 1:1 (either VDS LBT + independent trunks, or VDS LACP + Nexus vPC LACP).'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Server Teaming & iSCSI MPIO Alignment Matrix',
      objectives: ['Match ESXi VDS/Linux bonding policies accurately to Nexus 9000 vPC vs standalone ports', 'Configure PXE-safe LACP and jumbo-MTU iSCSI MPIO ports on NX-OS'],
      steps: [
        'Provision a Nexus vPC LACP `port-channel` (`lacp rate fast`, `no lacp suspend-individual`) for a KVM/Linux `mode=4` host.',
        'Provision two dedicated non-LACP iSCSI access ports on `Leaf-A` (`VLAN 301`) and `Leaf-B` (`VLAN 302`) with `mtu 9216` for iSCSI MPIO.',
        'Document the verification commands proving zero MAC moves, active LACP partner sync, and end-to-end 9000-byte jumbo frame ping (`df-bit`) across the storage VLAN.'
      ]
    },
    interviewQA: [
      { q: 'Why should iSCSI Multipath I/O (MPIO) never be placed inside an LACP port-channel?', a: 'B1-B2: iSCSI needs two completely separate network paths it can monitor and balance directly, whereas LACP hides both links behind one virtual interface. Senior Detail: iSCSI MPIO opens distinct initiator-to-target TCP sessions across separate subnets/VLANs (e.g., Path A via Leaf-A, Path B via Leaf-B) so the storage stack balances I/O per SCSI command and fails over deterministically. Putting iSCSI on LACP pins a single TCP session to one hash bucket and masks single-link degradation from MPIO.', difficulty: 'Foundation' },
      { q: 'When configuring VMware ESXi `Route based on physical NIC load (LBT)`, what port-channel configuration is required on the Nexus switches?', a: 'B1-B2: None—you configure simple independent switch trunk ports without LACP or vPC port-channels. Senior Detail: LBT monitors actual NIC load inside ESXi and dynamically re-pins virtual port uplinks across standalone `vmnic` trunks. Creating an EtherChannel or vPC on those Nexus ports breaks LBT because the switch expects single MACs on a single logical channel rather than independent physical links.', difficulty: 'Intermediate' },
      { q: 'Why does a server with Linux `bonding mode=4` (LACP) fail to PXE boot against a default Nexus NX-OS LACP port-channel, and how do you fix it?', a: 'B1-B2: The BIOS PXE loader does not speak LACP, so NX-OS suspends the port before the OS can even boot. Senior Detail: By default NX-OS enables `lacp suspend-individual`, blocking forwarding on member ports that receive zero LACPDUs. Adding `no lacp suspend-individual` lets one member port fall back to standalone forwarding during PXE/DHCP until the Linux kernel bonding driver initializes LACP.', difficulty: 'Senior' },
      { q: 'Compare Linux `mode=1` (`active-backup`) vs `mode=4` (`802.3ad` LACP) for mission-critical enterprise servers.', a: 'B1-B2: `mode=1` is simpler and has zero switch teaming dependencies, while `mode=4` uses both links simultaneously for double aggregate capacity. Senior Detail: Choose `mode=1` when operational simplicity and zero LACP/vPC state coupling outweigh 25G->50G aggregate bandwidth (e.g., low-throughput management/domain controllers). Choose `mode=4` with `lacp rate fast` and `xmit_hash_policy=layer3+4` for high-throughput hypervisors, NFS clients, or multi-stream application servers.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 Series Configuration Guides', url: REFS.nxInstallGuides },
      { label: 'RFC 1918 — Address Allocation for Private Internets', url: REFS.rfc1918 }
    ]
  });

  // =========================================================================
  // 10. nx5d2a-arch-enterprise-sizing
  // =========================================================================
  addTopic(cisco, CAT, SUB_ARCH, {
    id: 'nx5d2a-arch-enterprise-sizing',
    title: 'Architecture Selection for Small, Medium & Large Enterprise Data Centers',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Synthesize platform selection, topology tiers, oversubscription, and dual-DC failure-domain rules across Small, Medium, and Large enterprise DCs—including a complete 2-DC Manufacturing + ERP + Backup + DR blueprint.',
    tags: ['Enterprise Sizing', 'Dual-DC', 'Manufacturing', 'ERP', 'DR', 'Nexus 9000', 'Reference Design'],
    overview: 'Principal network architects resist over-engineering small footprints and under-building multi-site cores. Selecting the right **Cisco Nexus 9000** topology depends on rack count, East-West storage density, maintenance-window tolerance, and disaster recovery RPO/RTO targets. Across **Small (<6 racks)**, **Medium (6–24 racks)**, and **Large (>24 racks)** tiers—and specifically for a **2-DC Manufacturing + ERP + Backup + DR** enterprise—every design decision must balance CapEx, failure-domain isolation, and operational simplicity.',
    keyConcepts: [
      { term: 'Small DC (<6 Racks / Collapsed vPC Core)', detail: 'For 1–5 server racks (e.g., regional plant or edge DC), a collapsed pair of high-density Nexus 93180YC-FX3 or 93360YC-FX2 switches in **vPC** serves both Top-of-Rack/MoR server access and L3 WAN/firewall handoff—eliminating separate Spine switches, reducing CapEx, and keeping operations simple.' },
      { term: 'Medium DC (6–24 Racks / 2-Tier Spine-Leaf)', detail: 'Above ~6 racks, deploy a clean **2-Tier Spine-Leaf Clos**: **2 or 4 Spines** (32/64-port 100G Nexus 9332C/9364C), vPC ToR **Leaf pairs** per cabinet (3:1 or 2:1 oversubscription), and dedicated **Border Leaves** for WAN/SD-WAN/NGFW egress. Add VXLAN BGP EVPN only if cross-rack subnet mobility is mandatory.' },
      { term: 'Large DC (>24 Racks / Multi-Pod & Specialized Leaves)', detail: 'At 24–100+ racks, use **4–8 Spines** (100G/400G) with **VXLAN BGP EVPN**, separate **Compute Leaves**, **Storage Leaves** (1:1 or 1.5:1 oversubscription), and **Border/Service Leaves**, plus multi-pod or Super-Spine scaling when exceeding single-Spine radix.' }
    ],
    architectureDetails: [
      { term: '2-DC Manufacturing + ERP + Backup + DR Justification', title: '2-DC Manufacturing + ERP + Backup + DR Justification', detail: 'In a 2-DC manufacturing enterprise (DC1 Primary ERP/MES Production + DC2 Warm/Active DR + Offsite Backup), **DC1** runs a 4-Spine Medium Clos (`N+1` maintenance during weekend plant windows, `<=4:1` degraded oversubscription) while **DC2** runs a right-sized 2-Spine Clos or collapsed vPC pair sized for DR failover + backup ingest. **Crucially: zero stretched L2/vPC between DC1 and DC2**—DCI uses routed **eBGP over redundant WAN/dark fiber** with automated DNS/GSLB or IP-rebind DR runbooks.' },
      { term: 'Backup & Replication Bandwidth Budgeting', title: 'Backup & Replication Bandwidth Budgeting', detail: 'ERP database replication (`RPO < 15 min`) and nightly VM backup replication across the DCI compete directly with live plant MES traffic. Isolate backup/replication inside dedicated VRFs or DSCP QoS classes on the Border Leaves and enforce WAN traffic shaping so backup windows never starve synchronous/asynchronous ERP DB log shipping.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never deploy a complex VXLAN EVPN multi-site fabric in a 4-rack plant or under-staffed IT team simply because it looks "modern," and never stretch a single vPC domain across DC1 and DC2 to avoid updating DR DNS records—the resulting split-brain and cross-DC broadcast blast radius creates existential ERP outage risk.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Validate every DR and DC architecture with quarterly non-disruptive tabletop + isolated-VRF failover drills: pre-stage BGP Local-Pref/AS-Path pre-pend switches on DC1/DC2 Border Leaves, test ERP reachability from a canary plant VLAN, and keep deterministic BGP weight/route-map rollback scripts ready to restore DC1 primary routing in under 60 seconds.' }
    ],
    cliConfigs: [
      {
        title: 'DC1 vs DC2 Border Leaf Routed DCI & ERP Preference (Simulated evidence)',
        label: 'DC1 vs DC2 Border Leaf Routed DCI & ERP Preference (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! DC1 Border Leaf: Advertise Primary ERP /24 with preferred DCI metric; isolate Backup VRF
router bgp 65101
  vrf PROD_ERP
    neighbor 192.0.2.2 remote-as 65201
    address-family ipv4 unicast
      network 10.100.10.0/24
      route-map RM_DC1_PRIMARY out
  vrf BACKUP_REPL
    neighbor 198.51.100.2 remote-as 65201
    address-family ipv4 unicast
      network 10.199.10.0/24
show bgp vrf PROD_ERP ipv4 unicast summary`
      },
      {
        title: 'Enterprise Sizing & Readiness Health Summary (Simulated evidence)',
        label: 'Enterprise Sizing & Readiness Health Summary (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show vpc brief
show bgp all summary
show environment power
show system mode
! Confirm independent DC1/DC2 control planes, healthy N+1 uplinks, and active DR DCI routes`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show bgp vrf PROD_ERP ipv4 unicast summary` confirms clean L3 DCI peering (`192.0.2.2`) separated from `BACKUP_REPL` (`198.51.100.2`), while DC1 and DC2 operate fully independent vPC and BGP control planes with zero stretched Layer 2.',
    comparisonTable: {
      title: 'Enterprise Data Center Architecture Sizing Matrix',
      headers: ['Tier / Scale', 'Recommended Topology', 'Spine / Leaf Platforms', 'L2/L3 Boundary', '2-DC / DR Pattern'],
      rows: [
        ['Small (<6 racks)', 'Collapsed vPC Core/ToR Pair', '2 × Nexus 93180YC-FX3 / 93360YC-FX2', 'vPC SVIs + HSRP locally', 'Routed L3 WAN/DCI to DR site'],
        ['Medium (6–24 racks)', '2-Tier Spine-Leaf + Border Leaves', '2–4 Spines (9332C/9364C) + 93180YC-FX3 Leaves', 'Rack-local L3 or VXLAN EVPN', 'Independent DC1/DC2 BGP + GSLB/DR'],
        ['Large (>24 racks)', '4–8 Spine Clos / Multi-Pod EVPN', '9364C/9332D/9508 Spines + Compute/Storage Leaves', 'VXLAN BGP EVPN Anycast GW', 'EVPN Multi-Site (BGW) or L3 DCI'],
        ['2-DC Mfg + ERP + DR', 'DC1: 4-Spine Clos; DC2: 2-Spine/Collapsed', '9332C Spines + 93180YC-FX3 Compute/Border', 'No stretched vPC across DCI', 'VRF-separated ERP vs Backup DCI + QoS']
      ]
    },
    troubleshooting: [
      {
        symptom: 'DR test failover leaves factory MES terminals stuck trying to reach old DC1 ARP/MAC addresses',
        causes: [
          'Legacy design attempted partial L2 extension across DCI or cached long-lived ARP/DNS TTLs.',
          'DC1 and DC2 advertised overlapping `/24` prefixes simultaneously without clean BGP AS-Path/route withdrawal.'
        ],
        resolution: [
          'Replace L2 extension with distinct DC1 (`10.100.10.0/24`) and DC2 (`10.200.10.0/24`) L3 subnets fronted by low-TTL DNS/GSLB (`TTL <= 60s`), or use controlled anycast BGP host/subnet failover.',
          'Verify old DC1 route withdrawal via `show bgp vrf PROD_ERP ipv4 unicast` on WAN/Border Leaves during DR drills.'
        ]
      },
      {
        symptom: 'A 5-rack regional manufacturing plant suffers severe complexity and delayed troubleshooting after deploying full VXLAN BGP EVPN',
        causes: [
          'Over-engineered architecture applied Large-DC EVPN/Multi-Site complexity to a Small-DC (<6 racks) footprint without dedicated NOC automation.',
          'Tier-1 engineers lack EVPN Type-2/Type-5 and NVE VTEP triage skills.'
        ],
        resolution: [
          'Standardize small regional plants (<6 racks) on a collapsed Nexus 9300 vPC pair with simple SVIs and L3 BGP WAN handoff.',
          'Reserve Spine-Leaf Clos and VXLAN EVPN for primary/regional hubs where rack scale, East-West density, and team maturity justify the control plane.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: 2-DC Manufacturing + ERP + Backup + DR Architecture Defense',
      objectives: ['Justify Small/Medium/Large Nexus 9000 architecture selection with exact rack, bandwidth, and operational criteria', 'Design a fault-isolated 2-DC Manufacturing + ERP + DR topology'],
      steps: [
        'Size DC1 (12 compute/storage racks, 24/7 manufacturing ERP) and DC2 (4 DR/backup racks) with exact Spine count, Leaf SKU, Border Leaf pair, and oversubscription ratio.',
        'Specify VRF and QoS separation across DCI links (`PROD_ERP`, `BACKUP_REPL`, `OOB_MGMT`) and explain why stretched vPC between DC1 and DC2 is rejected.',
        'Write a 5-step deterministic DR failover and rollback checklist.'
      ]
    },
    interviewQA: [
      { q: 'When is a collapsed 2-switch Nexus vPC pair better than a full Spine-Leaf fabric?', a: 'B1-B2: For small data centers under roughly 5–6 racks where buying separate Spine switches wastes budget, rack space, and management overhead. Senior Detail: A collapsed pair of high-density Nexus 93180YC-FX3 or 93360YC-FX2 switches in vPC handles dual-homed access, SVIs, and L3 WAN/firewall handoff cleanly with minimal CapEx, fewer optics, and straightforward Tier-1 operations.', difficulty: 'Foundation' },
      { q: 'Why would you choose 4 Spines instead of 2 Spines for a 10-rack 24/7 manufacturing ERP data center?', a: 'B1-B2: With 4 Spines, taking one Spine offline for upgrades only loses 25% of capacity instead of 50%. Senior Detail: In a 24/7 plant with tight maintenance windows, a 2-Spine fabric loses half its bisection bandwidth (`3:1` jumps to `6:1`, or `6:1` jumps to `12:1`) during daytime or weekend patching, leaving zero buffer against a second fault. A 4-Spine design degrades gracefully (`3:1` -> `4:1`) under N+1 maintenance.', difficulty: 'Intermediate' },
      { q: 'How should you interconnect DC1 (Primary ERP) and DC2 (DR + Backup) in a 2-DC manufacturing enterprise?', a: 'B1-B2: Connect them with Layer 3 routing and separate VRFs/QoS for ERP replication and backups, rather than stretching Layer 2 VLANs between sites. Senior Detail: Keep DC1 and DC2 as completely autonomous control-plane and L2 domains (never stretch vPC across DCI). Route between sites via Border Leaf eBGP over redundant WAN/DCI circuits, separate `PROD_ERP` and `BACKUP_REPL` traffic via VRFs and QoS shaping, and execute DR failover via DNS/GSLB or deterministic L3 route cutover.', difficulty: 'Senior' },
      { q: 'What criteria determine whether a Medium DC (10–20 racks) should stay on Pure L3/vPC Leaf-Spine vs adopting VXLAN BGP EVPN?', a: 'B1-B2: Only adopt VXLAN EVPN if applications genuinely require keeping the same IP address across different racks or strict multi-tenant VRF scale. Senior Detail: VXLAN BGP EVPN introduces NVE VTEPs, route-targets, Type-2/Type-5 route debugging, and MTU 9216 enforcement everywhere. If servers can use rack-local subnets or live inside a single vPC rack pair for legacy clustering, Pure L3 Leaf-Spine cuts operational MTTR significantly while leaving the exact same Nexus 9300/9500 hardware ready to enable EVPN later.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 Series Configuration Guides', url: REFS.nxInstallGuides },
      { label: 'RFC 5737 — IPv4 Address Blocks Reserved for Documentation', url: REFS.rfc5737 }
    ]
  });
})();
