/**
 * Batch 5D.2A Cisco Nexus & Data Center NX-OS Masterclass — Module B (10 Topics):
 * - Subcategory: nexus-platforms-hardware (IDs nx5d2a-hw-*)
 *
 * Governance notes:
 * - All CLI outputs and hardware telemetry fixtures are Simulated evidence (Device tested: 0).
 * - All IP addresses use RFC 1918 / RFC 5737 synthetic documentation ranges only.
 * - Platform-specific capabilities (ASIC generation, buffer size, MACsec, PTP, 400G, -R deep buffer)
 *   are explicitly distinguished per SKU/generation; no uniform cross-platform claims.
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
    id: 'nexus-dc-masterclass',
    name: 'Cisco Nexus & Data Center NX-OS Masterclass',
    icon: '🏢',
    summary: 'Senior/Principal-level Cisco Nexus 9000/9500/9800 data center engineering: Cloud Scale ASIC internals, modular vs fixed forwarding, TCAM/buffer engineering, NX-OS architecture, vPC, VXLAN EVPN fabrics, and operational lifecycle.'
  };

  const SUB_HW = {
    id: 'nexus-platforms-hardware',
    name: 'Cisco Nexus Platforms, Cloud Scale ASICs & Hardware Internals',
    summary: 'Nexus 9300/9500/9800 vs Catalyst 9000, fixed vs modular architecture, EX/FX/FX2/FX3/GX/GX2 internals, legacy N2K/N5K/N7K lifecycle, NX-OS vs ACI mode boundaries, SUP/SC/LC/FM roles, Cloud Scale ASIC punts/CoPP, TCAM/table carving, buffering/AFD/DPP, and environmental/licensing design.'
  };

  const REFS = {
    n9kDatasheets: 'https://www.cisco.com/c/en/us/products/switches/nexus-9000-series-switches/datasheet-listing-base.html',
    n9kOverviewDs: 'https://www.cisco.com/c/en/us/products/collateral/switches/nexus-9000-series-switches/datasheet-c78-736677.html',
    n9kGuides: 'https://www.cisco.com/c/en/us/support/switches/nexus-9000-series-switches/products-installation-and-configuration-guides-list.html',
    n9kSysMgmt104: 'https://www.cisco.com/c/en/us/td/docs/switches/datacenter/nexus9000/sw/104x/system_management/configuration/guide/b-cisco-nexus-9000-series-nx-os-system-management-configuration-guide-104x.html'
  };

  const PLATFORM_SIM = 'Cisco NX-OS 10.4(x) (Nexus 93180YC-FX3 / 9508) — Simulated evidence';

  // =========================================================================
  // 1. nx5d2a-hw-nexus-family-orientation
  // =========================================================================
  addTopic(cisco, CAT, SUB_HW, {
    id: 'nx5d2a-hw-nexus-family-orientation',
    title: 'Cisco Nexus Product Family Orientation (Nexus 9300/9500/9800 vs Catalyst 9000, NX-OS vs IOS-XE)',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Differentiate Cisco Nexus 9300, 9500, and 9800 data center platforms from Catalyst 9000 campus switches across ASIC design, cut-through vs store-and-forward pipelines, OS modularity, and domain placement.',
    tags: ['Nexus 9000', 'Nexus 9800', 'Catalyst 9000', 'NX-OS', 'IOS-XE', 'Data Center'],
    overview: 'Although both **Cisco Nexus 9000/9800** and **Catalyst 9000** run modern programmable silicon, they are engineered for fundamentally different failure domains and traffic profiles. Nexus platforms run **NX-OS** on a modular Linux-hosted process model paired with **Cloud Scale** (or **Silicon One** on Nexus 9800 / select 9300-400G/800G models) ASICs optimized for sub-microsecond cut-through East-West data center fabrics, high-density 25G/100G/400G/800G optics, VXLAN EVPN, and front-to-back / back-to-front rack airflow. **Catalyst 9000** runs **IOS-XE** on **UADP** ASICs tailored for campus PoE/UPOE+, StackWise physical stacking, deep campus QoS queues, and SD-Access LISP/CTS.',
    keyConcepts: [
      { term: 'NX-OS vs IOS-XE Process Architecture', detail: 'NX-OS isolates protocols (bgp, ospf, l2fm, ethpm, nve) into independent Linux user-space processes coordinated via MTS (Message and Transaction Service) and PSS (Persistent Storage Service), allowing individual process restarts and ISSU workflows on supported hardware. IOS-XE runs unified `iosd` over Linux kernel with FED/QFP forwarding drivers optimized for campus/WAN modularity.' },
      { term: 'Cloud Scale / Silicon One vs UADP Silicon', detail: 'Nexus Cloud Scale ASICs prioritize ultra-low cut-through latency, massive MAC/host/VXLAN scale, and shared dynamic packet buffers (~40 MB on many 9300 ToR models, larger on GX/R variants). Catalyst UADP ASICs prioritize campus features such as flexible NetFlow, TrustSec SGT inline tagging, deep per-port hierarchical QoS, and 802.3bt PoE.' },
      { term: 'Domain Boundaries & Anti-Pattern Avoidance', detail: 'Deploying Catalyst 9300/9500 in a high-density East-West spine/leaf data center introduces StackWise control-plane coupling and lower 100G/400G radix; conversely, deploying standard Nexus 9300 ToR switches in an end-user wiring closet lacks PoE (outside niche FX3P SKUs) and campus 802.1X/SD-Access fabric integration.' }
    ],
    architectureDetails: [
      { term: 'Nexus 9300 / 9500 / 9800 Portfolio Roles', title: 'Nexus 9300 / 9500 / 9800 Portfolio Roles', detail: '**Nexus 9300** provides fixed 1RU/2RU/4RU leaf, border-leaf, and compact spine roles (1G/10G/25G/100G/400G). **Nexus 9500** (9504/9508/9516) provides modular EoR/aggregation and 100G/400G spine chassis with redundant Supervisors and Fabric Modules. **Nexus 9800** (9804/9808) targets hyperscale AI/ML and 400G/800G spine deployments powered by Cisco Silicon One ASICs rather than Cloud Scale ASICs.' },
      { term: 'Forwarding Mode & Feature Divergence', title: 'Forwarding Mode & Feature Divergence', detail: 'Nexus switches operate in **cut-through** mode by default when ingress and egress speeds match, bypassing full-frame buffering until congestion or speed mismatch triggers store-and-forward. Nexus uses **vPC (Virtual PortChannel)** for dual-homed active-active server/leaf aggregation with independent control planes, whereas Catalyst uses physical StackWise or StackWise Virtual (SVL) unified control planes.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never assume NX-OS and IOS-XE feature parity or hardware table equality across Nexus 9300, 9500, and 9800 models. Features such as MACsec, FCoE, PTP boundary clock, 400G ZR+ optics, or ACI mode vary strictly by SKU and ASIC generation; always verify the Cisco Nexus 9000 Release Notes and Hardware Compatibility Matrix before procuring or cross-connecting Catalyst and Nexus tiers.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'During campus-to-DC boundary migrations or hardware refreshes, preserve existing Catalyst/legacy distribution uplinks on separate routed VRFs or isolated Layer 2 transition VLANs with explicit STP root-guard and BFD timers. Keep pre-cutover `show running-config` checkpoints (`checkpoint pre-migration`) so rollback requires only `rollback running-config checkpoint pre-migration` or restoring prior port-channel membership.' }
    ],
    cliConfigs: [
      {
        title: 'Nexus Hardware, Module & NX-OS Process Orientation Check (Simulated evidence)',
        label: 'Nexus Hardware, Module & NX-OS Process Orientation Check (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
show version | include Software|Hardware|Processor|Device
show module
show hardware capacity forwarding
show system internal mts buffers summary
! Verify Cloud Scale ASIC SKU, NX-OS 10.4(x) release, and healthy MTS process IPC`
      },
      {
        title: 'Cut-Through Mode, vPC Domain & Feature Capability Audit (Simulated evidence)',
        label: 'Cut-Through Mode, vPC Domain & Feature Capability Audit (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
show switching-mode
show feature | include enabled
show vpc brief
show interface status | include connected
! Expected: Cut-Through active on matching-speed links; vPC role verified without STP coupling`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show module` identifies the exact Nexus 9300/9500 chassis/line-card SKU, `show switching-mode` confirms `Cut-Through` forwarding, and `show system internal mts buffers summary` confirms zero hung IPC queues across modular NX-OS processes.',
    comparisonTable: {
      title: 'Cisco Nexus 9300/9500/9800 vs Catalyst 9000 Architectural Matrix',
      headers: ['Dimension', 'Catalyst 9000 (9300/9500/9600)', 'Nexus 9300 / 9500', 'Nexus 9800 (9804/9808)'],
      rows: [
        ['Operating System', 'Cisco IOS-XE (unified iosd + FED)', 'Cisco NX-OS (modular Linux processes)', 'Cisco NX-OS (modular Linux processes)'],
        ['Primary ASIC Family', 'Cisco UADP (2.0 / 3.0)', 'Cloud Scale ASIC (or -R Jericho/Ramon)', 'Cisco Silicon One'],
        ['Target Domain', 'Enterprise Campus Access / Core', 'Data Center Leaf / Border / Spine', 'Hyperscale / AI-ML 400G/800G Spine'],
        ['Dual-Homing Model', 'StackWise / StackWise Virtual (SVL)', 'vPC (split control plane) or EVPN MH', 'EVPN / L3 ECMP Clos Spine'],
        ['Default Switching', 'Store-and-Forward (campus QoS)', 'Cut-Through (port-speed matched)', 'Cut-Through / High-Radix Cell Fabric']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Campus-style StackWise or Catalyst QoS commands fail or behave unexpectedly on newly deployed Nexus 9300 ToR switches',
        causes: [
          'Engineers applied IOS-XE mental models (e.g., expecting StackWise unified control plane instead of vPC split-control-plane or expecting campus auto-QoS macros).',
          'STP Bridge Assurance or mismatched `spanning-tree port type` on Catalyst-to-Nexus boundary links.'
        ],
        resolution: [
          'Audit `show vpc consistency-parameters global` and verify vPC peer-keepalive and peer-link isolation rather than treating vPC peers as a single stacked control plane.',
          'Standardize DC-to-campus handoffs as pure L3 routed ECMP links (`no switchport`) wherever Layer 2 extension is not mandatory.'
        ]
      },
      {
        symptom: 'High latency or unexpected tail-drops on 100G-to-10G mixed-speed Nexus leaf ports compared to 100G-to-100G flows',
        causes: [
          'Speed mismatch between ingress 100G uplinks and egress 10G/25G server ports forces store-and-forward buffering rather than cut-through.',
          'Shared buffer exhaustion during multi-to-one storage or telemetry bursts.'
        ],
        resolution: [
          'Verify speed-mismatch paths via `show switching-mode` and `show queuing interface ethernet 1/1`.',
          'Enable AFD/ECN or upgrade server NICs to 25G/100G to reduce speed step-down ratios and buffer dwell time.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Portfolio & OS Boundary Mapping — Nexus vs Catalyst',
      objectives: [
        'Classify 4 enterprise network tiers (Campus Closet, Campus Core, DC Leaf/Spine, AI 400G Spine) to exact Nexus/Catalyst families',
        'Verify NX-OS process separation, cut-through mode, and hardware capability outputs'
      ],
      steps: [
        'Document the forwarding ASIC, OS family, and multi-chassis redundancy mechanism for Catalyst 9300, Nexus 93180YC-FX3, Nexus 9508, and Nexus 9808.',
        'Inspect `show processes`, `show module`, and `show switching-mode` on an NX-OS lab node and identify 5 independent control-plane daemons.',
        'Design the L3 boundary between a Catalyst 9500 campus core and a Nexus 9300 border-leaf pair using `/31` P2P links and BGP without spanning STP across domains.'
      ]
    },
    interviewQA: [
      { q: 'Why does Cisco maintain separate Nexus (NX-OS) and Catalyst (IOS-XE) hardware lines instead of using one switch family everywhere?', a: 'B1-B2: Data centers and campuses have opposite needs for speed, buffering, PoE, and redundancy. Senior Detail: Nexus Cloud Scale and Silicon One ASICs optimize for cut-through sub-microsecond latency, 25G/100G/400G/800G port density, VXLAN EVPN scale, and dual control-plane vPC, whereas Catalyst UADP ASICs optimize for PoE/UPOE+, StackWise, TrustSec SGT/SD-Access, and deep campus QoS.', difficulty: 'Senior' },
      { q: 'How does NX-OS process isolation differ from IOS-XE during a BGP or L2 daemon fault?', a: 'B1-B2: NX-OS runs each protocol in its own Linux process so one crash does not automatically bring down the whole switch. Senior Detail: In NX-OS, daemons like `bgp`, `l2fm`, and `ethpm` communicate over MTS while hardware forwarding continues on the Cloud Scale ASIC; on Catalyst IOS-XE, control protocols live inside a unified `iosd` process.', difficulty: 'Senior' },
      { q: 'When would you choose Nexus 9800 over Nexus 9500 for a data center spine layer?', a: 'B1-B2: Nexus 9800 is built for ultra-high-density 400G and 800G spines such as AI/ML clusters. Senior Detail: While Nexus 9500 (up to 9516) with `-GX` cards handles 100G/400G enterprise spines, Nexus 9800 leverages Silicon One ASICs for massive 400G/800G radix, higher power/thermal envelopes, and large-scale Clos fabrics.', difficulty: 'Principal' },
      { q: 'Why does connecting a 100G uplink directly to a 10G server port neutralize Nexus cut-through latency benefits?', a: 'B1-B2: A slower egress port forces the switch to receive and buffer the entire packet before sending it out. Senior Detail: Cut-through forwarding only works when ingress and egress link speeds match (or ingress is slower than egress). On a 100G-to-10G downshift, the Cloud Scale ASIC falls back to store-and-forward and absorbs serialization delay inside its shared buffer pool.', difficulty: 'Senior' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 Series Switches Overview Datasheet', url: REFS.n9kOverviewDs },
      { label: 'Cisco Nexus 9000 Series Datasheet Listing', url: REFS.n9kDatasheets }
    ]
  });

  // =========================================================================
  // 2. nx5d2a-hw-n9k-fixed-vs-modular
  // =========================================================================
  addTopic(cisco, CAT, SUB_HW, {
    id: 'nx5d2a-hw-n9k-fixed-vs-modular',
    title: 'Nexus 9000 Fixed (9300) vs Modular (9500) Platform Architecture',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Evaluate Nexus 9300 fixed-configuration single-board switches against Nexus 9500 midplane-free modular chassis across internal datapaths, fault domains, power/cooling, and Clos leaf-spine economics.',
    tags: ['Nexus 9300', 'Nexus 9500', 'Fixed vs Modular', 'Clos Fabric', 'Failure Domain'],
    overview: 'Choosing between **Nexus 9300 fixed** switches and **Nexus 9500 modular** chassis (9504, 9508, 9516) shapes your data center failure domains, cabling topology, and upgrade risk. Fixed Nexus 9300 platforms integrate one or two Cloud Scale ASICs directly onto a planar motherboard with an onboard x86 control CPU in 1RU–4RU enclosures, yielding simple single-stage switching and small blast radii. Modular Nexus 9500 platforms decouple front **Line Cards** from rear **Fabric Modules** across a **midplane-free orthogonal interconnect**, scaling port density per rack unit at the cost of multi-stage cell switching and chassis-wide shared infrastructure.',
    keyConcepts: [
      { term: 'Single-Stage Fixed vs Multi-Stage Modular Datapath', detail: 'Most 1RU Nexus 9300 ToR switches route packets across a single onboard Cloud Scale ASIC in one pass with uniform low latency. Nexus 9500 inter-line-card traffic traverses ingress LC -> orthogonal connector -> rear Fabric Modules -> egress LC, requiring healthy FMs and balanced VoQ scheduling.' },
      { term: 'Midplane-Free Orthogonal Design (Nexus 9500)', detail: 'Unlike legacy chassis with passive copper midplanes that restrict airflow and high-speed SerDes upgrades, Nexus 9500 mates front vertical/horizontal line cards directly to rear orthogonal Fabric Modules, improving front-to-back cooling and allowing fabric-module swaps to 400G (`-FM-G`).' },
      { term: 'Blast Radius & Clos Leaf-Spine Economics', detail: 'Modern Clos fabrics often favor fixed high-radix 100G/400G Nexus 9300 spines (e.g., 9336C-FX2, 9364C-GX) over large modular 9508/9516 chassis because losing one fixed spine impacts only 1/N of ECMP paths and costs less in power, rack space, and spares.' }
    ],
    architectureDetails: [
      { term: 'Supervisor Redundancy & Reload Blast Radius', title: 'Supervisor Redundancy & Reload Blast Radius', detail: 'Nexus 9300 relies on a single x86 supervisor CPU per chassis—OS upgrades or kernel reloads take the entire switch offline (typically mitigated by vPC or ECMP peer redundancy). Nexus 9500 supports dual active/standby Supervisors for stateful switchover (SSO) and ISSU on supported combinations, though chassis-wide EPLD or power failures remain shared risks.' },
      { term: 'Fabric Capacity & Line-Card Slot Scaling', title: 'Fabric Capacity & Line-Card Slot Scaling', detail: 'On Nexus 9500, per-slot bandwidth is directly governed by the number and generation of installed Fabric Modules (up to 6 rear FMs on 9504/9508/9516). Running a 9508 with fewer FMs than required for a line card oversubscribes the fabric or prevents the card from achieving full line rate.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Before deploying a Nexus 9500 chassis in a colocation or enterprise DC, verify floor loading (fully loaded 9508/9516 exceeds standard cabinet weight limits quickly), 208V/240V high-current PDU feeds, and strict matching between Line Card generation (`-EX`/`-FX`/`-GX`) and Fabric Module generation (`-FM-E`/`-FM-E2`/`-FM-G`). Mixing incompatible generations holds cards in `powered-dn` or `failure`.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'When migrating workloads from End-of-Row modular 9500 chassis to distributed fixed 9300 leaf-spine pods, interconnect the two topologies via L3 BGP ECMP trunks or temporary vPC migration links with explicit BGP AS-Path / route-tag policies. Keep server dual-homing split across legacy and new leaves only inside controlled change windows so ports can revert to the 9500 line card immediately.' }
    ],
    cliConfigs: [
      {
        title: 'Nexus 9500 Modular Chassis Slots, Fabric Modules & Power Redundancy (Simulated evidence)',
        label: 'Nexus 9500 Modular Chassis Slots, Fabric Modules & Power Redundancy (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
show module
! Inspect LC slots 1-8, SUP slots 27-28, FM slots 21-26, SC slots 29-30
show environment power
show system redundancy status
show hardware capacity fabric-utilization`
      },
      {
        title: 'Nexus 9300 Fixed Platform ASIC & Redundant Spine ECMP Check (Simulated evidence)',
        label: 'Nexus 9300 Fixed Platform ASIC & Redundant Spine ECMP Check (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
show hardware internal dev-version
show environment fan
show ip route 10.20.0.0/16
show bgp l2vpn evpn summary | include Estab|Up/Down
! Fixed spine resilience relies on N-way ECMP across multiple independent 1RU/2RU nodes`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): on the 9508 modular chassis, `show module` displays `active *` and `ha-standby` Supervisors plus all installed `-FM-` fabric modules `ok`; on the fixed 93180YC-FX3, `show ip route` shows equal-cost ECMP paths distributed across independent spine nodes.',
    comparisonTable: {
      title: 'Nexus 9300 Fixed vs Nexus 9500 Modular Comparison',
      headers: ['Attribute', 'Nexus 9300 Fixed (1RU–4RU)', 'Nexus 9500 Modular (9504/9508/9516)'],
      rows: [
        ['Internal Datapath', 'Single-board ASIC (1–2 ASICs)', 'Front LC <-> Orthogonal Rear FMs'],
        ['Supervisor Redundancy', 'Single CPU (rely on vPC/ECMP)', 'Dual Active/Standby Supervisors (SSO)'],
        ['Cable Topology', 'Top-of-Rack (short DAC/AOC)', 'End-of-Row / Spine aggregation'],
        ['Maintenance Blast Radius', '1 switch (isolated leaf or 1 spine)', 'Shared chassis (power, SC, software/EPLD)'],
        ['Rack / Power Footprint', 'Compact (1RU–4RU, standard PDUs)', 'Heavy (7RU–21RU, high-amp 208V/HVDC)']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Newly inserted Nexus 9500 line card stays in `powered-dn` or `fail` state after chassis boot',
        causes: [
          'Installed Fabric Modules do not match the line card ASIC generation (e.g., inserting a `-GX` card into a chassis with only `-FM-E` modules).',
          'Insufficient PSU power budget or missing `power redundancy-mode` capacity to bring the additional slot online.'
        ],
        resolution: [
          'Run `show module` and `show system internal module <slot> info` to check hardware compatibility mismatch alerts.',
          'Verify `show environment power` available wattage and confirm all required `-FM-E2` or `-FM-G` modules are seated and online.'
        ]
      },
      {
        symptom: 'Asymmetric latency or drops on a single Nexus 9500 chassis across line cards while single-LC traffic is clean',
        causes: [
          'One or more rear Fabric Modules failed or reseated poorly, reducing available inter-slot crossbar bandwidth.',
          'CRC/link errors on internal LC-to-FM SerDes lanes.'
        ],
        resolution: [
          'Check `show module` for offline/degraded FM slots (slots 21–26) and inspect `show hardware internal fabric-errors`.',
          'Reseat or replace the faulted Fabric Module and verify `show hardware capacity fabric-utilization` returns to balanced distribution.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Fixed Spine Pod vs Modular 9508 Core Sizing',
      objectives: [
        'Compare rack space, power, cabling, and failure blast radius between 4x fixed Nexus 9336C-FX2 spines and 2x modular Nexus 9508 spines',
        'Calculate required Fabric Modules for non-blocking 100G/400G line card throughput'
      ],
      steps: [
        'Inventory 48 ToR leaf switches requiring 4x 100G uplinks each (192x 100G spine ports total).',
        'Design Option A (4x Nexus 9336C-FX2 fixed spines) vs Option B (2x Nexus 9508 chassis with 9736C-FX line cards) and compare RU count, PSU feeds, and single-node loss impact (25% vs 50% capacity).',
        'Document the exact FM slot count needed on Option B to avoid fabric oversubscription.'
      ]
    },
    interviewQA: [
      { q: 'Why do modern Clos data center architectures frequently prefer fixed Nexus 9300 spines over large modular Nexus 9500 chassis?', a: 'B1-B2: Multiple fixed spines shrink the failure blast radius and cost less power and space than giant modular chassis. Senior Detail: With 4 or 8 fixed 100G/400G 9300 spines (such as 9336C-FX2 or 9364C-GX), losing or upgrading one spine removes only 12.5%–25% of fabric capacity rather than 50% in a two-chassis 9508 pair, while eliminating multi-stage fabric overhead and heavy EoR cabling.', difficulty: 'Senior' },
      { q: 'What problem did Cisco solve with the midplane-free orthogonal architecture on Nexus 9500?', a: 'B1-B2: Removing the passive midplane lets air flow straight through and lets line cards talk directly to fabric modules. Senior Detail: Traditional passive copper midplanes create thermal blockages and limit future SerDes speed upgrades. Direct orthogonal mating between front LCs and rear FMs improves front-to-back cooling efficiency and enabled Nexus 9500 chassis to upgrade from 40G/100G (`-FM-E`) to 400G (`-FM-G`) without replacing the metal chassis.', difficulty: 'Principal' },
      { q: 'Does having dual Supervisors on a Nexus 9500 prevent packet loss if an active Fabric Module fails?', a: 'B1-B2: No, Supervisors manage control and routing state, while Fabric Modules carry the actual data packets between line cards. Senior Detail: Dual Supervisors provide control-plane SSO redundancy, not data-plane crossbar capacity. If a Fabric Module fails, inter-line-card bandwidth drops proportionally (or traffic suffers micro-disruption until VoQ reschedules across remaining FMs), though intra-line-card switching stays unaffected.', difficulty: 'Senior' },
      { q: 'When is a modular Nexus 9500 still the right architectural choice over fixed 9300 switches?', a: 'B1-B2: When an End-of-Row design needs very high 10G/25G/100G port density in one logical device or deep-buffer `-R` line cards. Senior Detail: Enterprises migrating legacy EoR cabling plants, needing 400+ copper/fiber ports inside one chassis, or requiring deep-buffer `-R`/`-R2` line cards for DCI/WAN routing tables often justify 9504/9508 chassis.', difficulty: 'Senior' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 Series Switches Overview Datasheet', url: REFS.n9kOverviewDs },
      { label: 'Cisco Nexus 9000 Installation & Configuration Guides', url: REFS.n9kGuides }
    ]
  });

  // =========================================================================
  // 3. nx5d2a-hw-n9300-vs-n9500-internals
  // =========================================================================
  addTopic(cisco, CAT, SUB_HW, {
    id: 'nx5d2a-hw-n9300-vs-n9500-internals',
    title: 'Nexus 9300 (EX/FX/FX2/FX3/GX/GX2) & Nexus 9500 Architecture Differences',
    level: 'Principal',
    studyTime: '3.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Distinguish Nexus 9300 Cloud Scale ASIC generations (EX, FX, FX2, FX3, GX, GX2) and Nexus 9500 line-card/fabric families across MACsec, PTP timing, 400G port speed, buffer sizes, and NX-OS release support.',
    tags: ['Cloud Scale ASIC', 'EX', 'FX', 'FX2', 'FX3', 'GX', 'GX2', 'Nexus 9500'],
    overview: 'Not all Nexus 9000 switches share identical silicon, buffers, or protocol capabilities. Across **EX**, **FX**, **FX2**, **FX3**, **GX**, and **GX2** generations on Nexus 9300—and matching `-EX`/`-FX`/`-GX` line cards on Nexus 9500—Cisco evolved Cloud Scale ASICs from 10G/25G/100G first-generation silicon to 400G/800G-class multi-terabit fabrics with native hardware **MACsec**, **IEEE 1588v2 PTP**, **FC/FCoE** (select FX SKUs), and **enhanced flow-table / telemetry engines**. Treating these generations as interchangeable causes unexpected feature failures, optics mismatches, and premature End-of-Software-Maintenance surprises.',
    keyConcepts: [
      { term: 'EX vs FX/FX2/FX3 Evolution (10G/25G/100G)', detail: '**EX** introduced first-generation Cloud Scale (~40 MB buffer) for 10/25G/100G, lacking hardware MACsec on core SKUs like 93180YC-EX and facing older NX-OS release ceilings. **FX/FX2** added native Cloud Scale MACsec on all ports, deeper telemetry, and FCoE support on 93180YC-FX. **FX3** (e.g., 93180YC-FX3, 93108TC-FX3P) added hardware SyncE/PTP timing accuracy and modern NX-OS 10.4(x) longevity.' },
      { term: 'GX & GX2 Generations (100G/400G Spine & High-Density Leaf)', detail: '**GX** (e.g., 9316D-GX, 9364C-GX, 93600CD-GX) introduced native 400G QSFP-DD (12.8 Tbps class, 40–80 MB buffer depending on SKU), while **GX2** (e.g., 9332D-GX2B, 9364D-GX2A) scaled to 25.6 Tbps (32/64x 400G) with Cloud Scale Gen4, hardware MACsec, and higher forwarding table scale.' },
      { term: 'Nexus 9500 Line Cards & Deep-Buffer -R/-R2 Divergence', detail: 'Standard 9500 `-EX`, `-FX`, and `-GX` line cards use Cloud Scale ASICs paired with `-FM-E`/`-FM-E2`/`-FM-G` fabric modules. By contrast, `-R` and `-R2` platforms (e.g., 9636C-R / 96136YC-R with `-FM-R`) use Merchant+ multi-GB deep-buffer VoQ silicon for WAN/DCI routing scale rather than Cloud Scale cut-through switching.' }
    ],
    architectureDetails: [
      { term: 'MACsec, PTP & FCoE Hardware Matrix', title: 'MACsec, PTP & FCoE Hardware Matrix', detail: 'Hardware line-rate **MACsec (802.1AE)** is absent on standard EX ToR switches (such as 93180YC-EX), present on FX/FX2/FX3/GX2, and model-dependent on GX/9500 cards. Native FC/FCoE on SFP28 ports exists on 93180YC-FX/FX3 (within supported NX-OS matrices), while SyncE/Class-C PTP timing was added specifically in FX3/GX-era hardware.' },
      { term: 'NX-OS Release Support & EoL Lifecycle Divergence', title: 'NX-OS Release Support & EoL Lifecycle Divergence', detail: 'First-gen EX switches (e.g., 93180YC-EX) reached End-of-Sale and stop receiving newer major NX-OS 10.4(x)/10.5(x) feature trains well before FX3 and GX2 platforms. Mixing EX leaves with GX2 spines in the same VXLAN EVPN fabric creates asymmetric NX-OS version pinning and inconsistent NVE/telemetry capabilities.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never copy a golden Nexus 93180YC-FX3 configuration directly onto an EX or `-R` platform without validating hardware support. Applying unsupported MACsec keychains, FX3 PTP profiles, or Cloud Scale TCAM carve regions on incompatible silicon causes commit errors, silent hardware-programming failures, or forced reload loops.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Maintain SKU-tagged configuration baselines (`n9k-fx3`, `n9k-gx2`, `n9k-9508`) in versioned source control or NDFC and test hardware-dependent features (MACsec, PTP, TCAM carving, breakout) in an identically matched SKU lab or staged single-leaf canary prior to fabric rollout, retaining `checkpoint pre-asic-feature` for one-command config rollback.' }
    ],
    cliConfigs: [
      {
        title: 'ASIC Generation, Buffer & Hardware Feature Capability Check (Simulated evidence)',
        label: 'ASIC Generation, Buffer & Hardware Feature Capability Check (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
show hardware internal dev-version
show inventory | include Chassis|Slot
show hardware profile buffer
show feature | include macsec|ptp|fcoe|evpn`
      },
      {
        title: 'Verify PTP Hardware Timestamping & MACsec Interface Readiness (Simulated evidence)',
        label: 'Verify PTP Hardware Timestamping & MACsec Interface Readiness (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
show ptp brief
show macsec mka session
show hardware capacity tcam
! Note: MACsec and PTP hardware capabilities differ across EX, FX, FX3, GX, and GX2`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show hardware internal dev-version` identifies the exact Cloud Scale silicon revision on the 93180YC-FX3, `show hardware profile buffer` reports the SKU-specific shared buffer allocation, and `show macsec mka session` / `show ptp brief` confirm hardware-backed feature operation where supported.',
    comparisonTable: {
      title: 'Nexus 9300 Cloud Scale ASIC Generations (Representative Models)',
      headers: ['Generation', 'Representative SKUs', 'Max Port / Fabric Class', 'Shared Buffer (Typical)', 'Key Hardware Differentiator'],
      rows: [
        ['EX (Gen 1)', 'N9K-C93180YC-EX', '10/25G + 40/100G (3.6 Tbps)', '~40 MB shared', 'First Cloud Scale ToR; no native MACsec; older EoS'],
        ['FX / FX2', 'N9K-C93180YC-FX / C9336C-FX2', '25G/100G (3.6–7.2 Tbps)', '~40 MB shared', 'Native MACsec all ports; FCoE on 93180YC-FX'],
        ['FX3', 'N9K-C93180YC-FX3 / C93108TC-FX3P', '10G/25G/100G (3.6 Tbps)', '~40 MB shared', 'Hardware SyncE/PTP timing; UPOE+ on FX3P; NX-OS 10.4+'],
        ['GX', 'N9K-C9316D-GX / C9364C-GX', '100G/400G (12.8 Tbps)', '40–80 MB (SKU-dep.)', 'Native 400G QSFP-DD; higher scale & telemetry'],
        ['GX2', 'N9K-C9332D-GX2B / C9364D-GX2A', '400G (25.6 Tbps class)', 'SKU-specific Gen4', 'High-radix 400G spine/leaf; native MACsec']
      ]
    },
    troubleshooting: [
      {
        symptom: 'MACsec MKA session fails to come up or hardware encryption command is rejected on an existing Nexus 9300 leaf',
        causes: [
          'Switch is a legacy `-EX` model (e.g., 93180YC-EX) whose silicon lacks native MACsec engines.',
          'Optic/DAC or breakout mode incompatibility with MACsec cipher suite (GCM-AES-256/128).'
        ],
        resolution: [
          'Confirm exact chassis PID via `show inventory` and verify MACsec support in the SKU datasheet (FX/FX2/FX3/GX2 vs EX).',
          'For unsupported EX hardware, terminate encrypted overlay IPsec/MACsec on upstream FX3/GX2 border nodes or replace the ToR SKU.'
        ]
      },
      {
        symptom: 'NX-OS ISSU or upgrade to 10.4(x) blocked across a mixed EX and FX3 leaf-spine fabric',
        causes: [
          'Older EX platforms reached software release ceilings and cannot run the same 10.4(x) target image as FX3/GX2.',
          'Incompatible EPLD or Fabric Module revision on 9500 mixed-card chassis.'
        ],
        resolution: [
          'Check Cisco Software Checker / NX-OS Release Notes for per-SKU supported release trains before scheduling fabric upgrades.',
          'Stage EX-to-FX3 hardware refresh ahead of target NX-OS 10.4(x) standardization.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Cloud Scale SKU Capability Matrix & Upgrade Audit',
      objectives: [
        'Audit a mixed Nexus 9300/9500 inventory for MACsec, PTP, 400G, and NX-OS 10.4(x) compatibility',
        'Identify `-FM-E` vs `-FM-G` fabric module upgrade requirements on a 9508'
      ],
      steps: [
        'Compare N9K-C93180YC-EX, N9K-C93180YC-FX3, N9K-C9364C-GX, and N9K-C9332D-GX2B against four requirements: 400G uplinks, MACsec, PTP boundary clock, and NX-OS 10.4(x) support.',
        'Inspect a 9508 BOM moving from 9732C-EX to 9716D-GX line cards and list the mandatory Supervisor (`SUP-A+`/`B+`) and Fabric Module (`-FM-G`) changes.',
        'Draft a compatibility gate checklist preventing heterogeneous EX/FX3 config template pushes.'
      ]
    },
    interviewQA: [
      { q: 'What are the most critical practical differences between Nexus 93180YC-EX and Nexus 93180YC-FX3 in production?', a: 'B1-B2: FX3 adds hardware MACsec, better timing, and newer NX-OS software support that EX lacks. Senior Detail: While both share 48x 10/25G SFP28 + 6x 40/100G QSFP28 form factor and ~40 MB shared buffers, FX3 supports line-rate hardware MACsec, SyncE/IEEE 1588v2 PTP hardware timing, and modern NX-OS 10.4(x)+ trains, whereas EX lacks MACsec and has reached End-of-Sale/software-freeze milestones.', difficulty: 'Senior' },
      { q: 'How do Nexus 9500 `-R` / `-R2` line cards differ architecturally from standard `-EX`/`-FX`/`-GX` Cloud Scale cards?', a: 'B1-B2: `-R` series cards use deep packet buffers and giant routing tables for WAN/DCI edge, not Cloud Scale cut-through switching. Senior Detail: `-R`/`-R2` platforms use Merchant+ VoQ silicon with multi-gigabyte packet buffers and expanded FIB/LPM scale (millions of routes) paired with `-FM-R` fabric modules, whereas Cloud Scale `-EX`/`-FX`/`-GX` cards optimize for sub-microsecond cut-through inside the data center.', difficulty: 'Principal' },
      { q: 'Why cannot you drop a 400G Nexus 9500 `-GX` line card into a 9508 running older `-FM-E` fabric modules?', a: 'B1-B2: The older fabric modules lack the backplane lanes and bandwidth to talk to 400G cards. Senior Detail: Each 9500 line-card generation dictates matching SerDes signaling rates and cell formats on the rear orthogonal fabric modules; `-GX` cards mandate `-FM-G` fabric modules (and compatible SUP-A+/B+ supervisors) to initialize and pass traffic.', difficulty: 'Senior' },
      { q: 'Why must an architect check specific GX SKUs before assuming every 400G Nexus 9300 has identical buffer capacity?', a: 'B1-B2: Different GX models pack different buffer sizes depending on their ASIC count and port layout. Senior Detail: For example, single-chip 93600CD-GX carries ~40 MB shared buffer, whereas 9364C-GX carries 80 MB across dual ASICs; assuming uniform buffer depth across all GX/GX2 SKUs leads to mis-sized microburst headroom on storage/AI leaves.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 Series Datasheet Listing', url: REFS.n9kDatasheets },
      { label: 'Cisco Nexus 9000 Series Switches Overview Datasheet', url: REFS.n9kOverviewDs }
    ]
  });

  // =========================================================================
  // 4. nx5d2a-hw-legacy-n2k-n5k-n7k
  // =========================================================================
  addTopic(cisco, CAT, SUB_HW, {
    id: 'nx5d2a-hw-legacy-n2k-n5k-n7k',
    title: 'Legacy Nexus 2000 (FEX), 5000 & 7000 Environments vs Modern Nexus 9000 Lifecycle',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Analyze architectural constraints of legacy Nexus 2000 Fabric Extenders (FEX), Nexus 5000/5600, and Nexus 7000/7700 VDC/OTV/FabricPath environments and plan deterministic migrations to Nexus 9000 leaf-spine.',
    tags: ['Nexus 2000', 'FEX', 'Nexus 5000', 'Nexus 7000', 'VDC', 'Migration', 'Lifecycle'],
    overview: 'Many enterprise data centers still run **Nexus 2000 Fabric Extenders (FEX)**, **Nexus 5000/5600**, and **Nexus 7000/7700** cores built around **VDCs (Virtual Device Contexts)**, **FabricPath**, and **OTV**. While Nexus 9000 shares NX-OS syntax roots, its Cloud Scale architecture deliberately drops legacy abstractions: **Nexus 9000 does not support VDCs, FabricPath, or OTV**, and **Nexus 2000 FEX** support has narrowed sharply (absent on 400G GX/GX2 models and newer NX-OS releases) in favor of native 1G/10G/25G Nexus 9300 ToR leaf switches.',
    keyConcepts: [
      { term: 'Nexus 2000 FEX Hairpinning & Parent Coupling', detail: 'A Nexus 2000 FEX contains no local switching intelligence; every packet entering a Host Interface (HIF) traverses a Fabric Interface (NIF) to the parent switch (N5K/N7K/supported N9K) using VN-Tag/802.1BR headers and returns down—causing east-west oversubscription, slow FEX reloads tied to parent NX-OS, and zero local SPAN/routing.' },
      { term: 'Nexus 7000 VDCs vs Nexus 9000 VRF/VXLAN Segmentation', detail: 'Nexus 7000 partitioned physical hardware into isolated virtual switches (**VDCs**) across M1/M2/F2/F3/M3 cards. Nexus 9000 replaces physical chassis slicing with **VRF-Lite / VXLAN EVPN multi-tenancy** and dedicated fixed switches, avoiding shared-supervisor failure domains across security zones.' },
      { term: 'FabricPath & OTV Replacement by VXLAN EVPN', detail: 'Nexus 5500/5600/7000 used proprietary **FabricPath** (MAC-in-MAC IS-IS) inside the DC and **OTV** (MAC-in-IP) across DCs. Modern Nexus 9000 standardizes both intra-DC and Data Center Interconnect (DCI) on **MP-BGP VXLAN EVPN** + **EVPN Multi-Site**.' }
    ],
    architectureDetails: [
      { term: 'FEX Hardware & NX-OS Deprecation Reality', title: 'FEX Hardware & NX-OS Deprecation Reality', detail: 'Although select Nexus 9300-EX/FX/FX2/FX3 leaves supported specific N2K FEX models on older/mid NX-OS trains, Cisco has progressively EoS/EoL-ed N2K hardware and excluded FEX from GX/GX2 platforms and newer 10.x trains. Keeping FEX topologies blocks 25G/100G server upgrades and forces straight-through vs dual-homed vPC FEX caveats.' },
      { term: 'Unified Port (FC/FCoE) & SAN Convergence Shifts', title: 'Unified Port (FC/FCoE) & SAN Convergence Shifts', detail: 'Legacy Nexus 5500/5600 deployments heavily used Unified Ports for converged FCoE + Ethernet. On Nexus 9000, native FC/FCoE is restricted to specific SKUs (such as 93180YC-FX/FX3 with dedicated SAN licensing/hardware matrices); most modern greenfield DCs separate MDS Fibre Channel fabrics or migrate to NVMe/TCP and RoCEv2 over Ethernet.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never assume an existing Nexus 2000 FEX cabling plant can plug into a new Nexus 9300-GX/GX2 leaf or run unchanged under NX-OS 10.4(x). Verify the exact FEX-to-Parent Compatibility Matrix and beware of dual-homed (active-active) FEX vPC reloads, where upgrading or misconfiguring STP/LACP on HIFs drops single-homed servers.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Migrate N7K/N5K/FEX environments rack-by-rack using an **L2/L3 bridge** (vPC between legacy N7K/N5K aggregation and new Nexus 9300 EVPN border leaves) with strict VLAN pruning and BPDU Guard. Leave legacy FEX racks untouched until servers are physically re-patched to native 9300 ToRs, allowing instant physical re-patch rollback to the legacy FEX HIF during the maintenance window.' }
    ],
    cliConfigs: [
      {
        title: 'Legacy FEX Parent Discovery & HIF Oversubscription Audit (Simulated evidence)',
        label: 'Legacy FEX Parent Discovery & HIF Oversubscription Audit (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
show fex
show fex detail
show interface fex-fabric
show vpc orphan-ports
! Audit FEX HIF-to-NIF oversubscription ratio and single-homed orphan hosts before replacement`
      },
      {
        title: 'Legacy N7K/N5K Feature Inventory Before N9K Migration (Simulated evidence)',
        label: 'Legacy N7K/N5K Feature Inventory Before N9K Migration (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
show feature | include fabricpath|otv|fex|fcoe|vpc|evpn
show vrf all
show spanning-tree summary | include Root|PVST|MST
! Note: FabricPath, OTV, and VDCs do NOT exist on Nexus 9000; map to VXLAN EVPN / VRF`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show fex detail` exposes every attached FEX PID, HIF port count, and NIF uplink count to quantify oversubscription and orphan risk, while `show feature` flags legacy FabricPath/OTV/FCoE dependencies requiring architectural translation before Nexus 9000 cutover.',
    comparisonTable: {
      title: 'Legacy Nexus (2K/5K/7K) vs Modern Nexus 9000 Architecture',
      headers: ['Capability', 'Legacy N2K/N5K/N7K', 'Modern Nexus 9000 (9300/9500)'],
      rows: [
        ['Access Layer Model', 'N2K FEX (hairpin via parent)', 'Native N9300 10/25G ToR Leaf (local switching)'],
        ['Multi-Tenancy Virtualization', 'N7K Hardware VDCs + VRFs', 'VRFs + VXLAN EVPN (no VDCs)'],
        ['L2/Fabric Overlay', 'FabricPath (IS-IS MAC-in-MAC)', 'Standards-based MP-BGP VXLAN EVPN'],
        ['DCI Overlay', 'OTV (Nexus 7000)', 'EVPN Multi-Site Border Gateways'],
        ['Hardware Support Lifecycle', 'EoS / EoL across most SKUs', 'Active NX-OS 10.4(x)+ Cloud Scale / GX2']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Single-homed servers behind dual-homed N2K FEX lose connectivity during parent switch upgrade or reload',
        causes: [
          'Server NIC is single-homed to one FEX (not LACP across two FEXs), or FEX runs straight-through topology tied to a single parent.',
          'Orphan-port suspend behavior on vPC peer-link failure drops non-vPC hosts.'
        ],
        resolution: [
          'Audit `show vpc orphan-ports` and map every single-homed server before scheduling parent maintenance.',
          'Replace FEX racks with dual-ToR Nexus 9300 vPC/EVPN Multi-Homing leaves and LACP dual-homed NICs.'
        ]
      },
      {
        symptom: 'East-West backup or vMotion traffic between servers in the same rack saturates FEX NIF uplinks despite low host NIC utilization',
        causes: [
          'FEX has no local ASIC forwarding; two servers on the same FEX must hairpin up to the parent N5K/N7K/N9K and back down.',
          'High HIF:NIF oversubscription (e.g., 48x 10G HIFs sharing 4x 10G/40G NIFs).'
        ],
        resolution: [
          'Measure NIF saturation with `show interface fex-fabric` and `show interface counters`.',
          'Migrate high East-West racks directly onto native Nexus 9300 ToR switches with local line-rate ASIC switching.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Legacy N7K/N5K/N2K to Nexus 9000 Migration Blueprint',
      objectives: [
        'Translate a 3-tier N7K (2 VDCs + OTV) + N5K + N2K FEX topology into a Nexus 9300/9500 VXLAN EVPN leaf-spine design',
        'Quantify FEX NIF oversubscription and orphan-port blast radius'
      ],
      steps: [
        'Map N7K Admin/Core/DMZ VDCs into dedicated Nexus 9000 border leaves + isolated VRFs/firewalls.',
        'Replace FabricPath + OTV with MP-BGP VXLAN EVPN + EVPN Multi-Site Anycast Gateways.',
        'Calculate East-West hairpin bandwidth saved when swapping a 48x10G N2K FEX (4x10G NIF) for a native N9K-C93180YC-FX3 leaf.'
      ]
    },
    interviewQA: [
      { q: 'Why does East-West traffic between two servers plugged into the same Nexus 2000 FEX still suffer congestion?', a: 'B1-B2: A FEX cannot switch packets locally, so traffic must travel up to the parent switch and back down. Senior Detail: Nexus 2000 FEX modules are remote line cards using VN-Tag/802.1BR encapsulation over NIF uplinks. Every intra-FEX flow hairpins across the NIF links to the parent switch ASIC, creating oversubscription bottlenecks eliminated by native Nexus 9300 ToRs.', difficulty: 'Senior' },
      { q: 'How do you replace Nexus 7000 VDCs when migrating to a Nexus 9000 architecture?', a: 'B1-B2: Nexus 9000 does not have VDCs, so you isolate tenants with VRFs, VXLAN EVPN, or separate physical switches. Senior Detail: Where N7K used VDCs to isolate management/DMZ/core control planes inside one chassis, N9K achieves logical isolation via L3 VRFs and EVPN VNIs, and achieves hard physical/control-plane isolation by dedicating smaller fixed Nexus 9300 border/DMZ leaves.', difficulty: 'Senior' },
      { q: 'Why are FabricPath and OTV absent on modern Nexus 9000 platforms?', a: 'B1-B2: Cisco consolidated data center overlays onto open, standards-based MP-BGP VXLAN EVPN. Senior Detail: FabricPath and OTV were Cisco-proprietary N5K/N7K technologies; VXLAN EVPN with Multi-Site Border Gateways delivers unified L2/L3 virtualization, anycast gateways, multi-vendor interoperability, and native Cloud Scale ASIC acceleration.', difficulty: 'Senior' },
      { q: 'What is the biggest operational risk when keeping legacy N2K FEX units attached to Nexus 9300 parents during a refresh?', a: 'B1-B2: Hardware and NX-OS support limits force you onto older switches and older software releases. Senior Detail: Newer 400G GX/GX2 platforms and newer NX-OS releases drop FEX support altogether, trapping FEX-dependent racks on aging hardware/code and prolonging single-parent reload coupling.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 Series Switches Overview Datasheet', url: REFS.n9kOverviewDs },
      { label: 'Cisco Nexus 9000 NX-OS 10.4(x) System Management Configuration Guide', url: REFS.n9kSysMgmt104 }
    ]
  });

  // =========================================================================
  // 5. nx5d2a-hw-nxos-standalone-vs-aci
  // =========================================================================
  addTopic(cisco, CAT, SUB_HW, {
    id: 'nx5d2a-hw-nxos-standalone-vs-aci',
    title: 'NX-OS Standalone Mode vs Cisco ACI-Managed Operation (Platform Boundaries)',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Define the hardware, software image, control-plane, and operational boundaries between Nexus 9000 NX-OS Standalone mode and Cisco ACI-managed leaf/spine mode without mixing incompatible workflows.',
    tags: ['NX-OS Standalone', 'Cisco ACI', 'Platform Mode', 'Bootflash', 'APIC', 'NDFC'],
    overview: 'Many Cisco Nexus 9300 and 9500 Cloud Scale platforms can operate in either **NX-OS Standalone mode** (including NDFC-orchestrated VXLAN EVPN) or **Cisco ACI (Application Centric Infrastructure) mode** under APIC controllers—but never both simultaneously. While the physical Cloud Scale ASICs are identical on dual-mode SKUs, the **operating system image, control plane, CLI write authority, and SKU compatibility matrix differ completely**. Understanding these platform-mode boundaries prevents procurement mistakes (such as ordering `-R` or unsupported SKUs expecting ACI) and failed mode conversions.',
    keyConcepts: [
      { term: 'Dual-Image Hardware vs SKU Mode Restrictions', detail: 'Dual-mode Cloud Scale SKUs (e.g., 93180YC-FX3, 9336C-FX2, 9364C-GX, 9500 `-EX`/`-FX`/`-GX` cards) boot either `nxos64-cs...bin` or `aci-n9000dk9...bin`. However, specific models such as Nexus 9500 `-R`/`-R2` deep-buffer cards, Nexus 9800, or certain UPOE+ / niche SKUs support **NX-OS only** and cannot join an ACI fabric.' },
      { term: 'Control Plane & Policy Authority Boundary', detail: 'In **NX-OS Standalone**, each switch runs autonomous local routing protocols (BGP, OSPF, IS-IS, EVPN, vPC) managed via CLI, NX-API, Ansible, or NDFC. In **ACI mode**, local configuration writes are locked out; the APIC cluster pushes declarative intent via `policyelem`, while switches run ACI-internal IS-IS, COOP, and OpFlex.' },
      { term: 'Destructive Mode Conversion Lifecycle', detail: 'Converting a Nexus 9000 switch between NX-OS and ACI is an offline maintenance operation—never a live reloadless toggle. It requires clearing startup configuration (`write erase`), installing the target mode BIOS/image on bootflash, modifying boot variables, and re-onboarding (POAP/NDFC or APIC fabric discovery).' }
    ],
    architectureDetails: [
      { term: 'ACI vs NDFC Management Plane Distinction', title: 'ACI vs NDFC Management Plane Distinction', detail: 'Engineers often confuse **Cisco NDFC (Nexus Dashboard Fabric Controller)** with **ACI**. NDFC automates standard **NX-OS Standalone** switches over SSH/NX-API while leaving standard NX-OS CLI, BGP EVPN, and local troubleshooting intact. ACI replaces NX-OS entirely with an APIC-proprietary fabric OS where switch CLI is strictly diagnostic (`show` / `moquery` / `vsh`).' },
      { term: 'Interface, TCAM & Telemetry Behavioral Shifts', title: 'Interface, TCAM & Telemetry Behavioral Shifts', detail: 'In NX-OS mode, engineers control TCAM carving (`hardware access-list tcam region`), CoPP classes, and vPC domains explicitly. In ACI mode, APIC dynamically allocates policy CAM, pervasive Anycast Gateways, VXLAN-GPO VNIDs/pcTags, and hardware telemetry profiles automatically across leaf/spine nodes.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never attempt an NX-OS-to-ACI (or ACI-to-NX-OS) boot image conversion remotely without verified out-of-band serial console access (`mgmt0` IP and SSH keys are wiped during `write erase` and image transition). Always confirm the target PID, EPLD/BIOS version, and minimum APIC/NX-OS compatibility matrix first.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Before converting a production or staging switch between modes, archive the complete bootflash binary, `show running-config all`, and license files to an external jump host. Keep the original mode binary on bootflash (capacity permitting) or TFTP/SCP staging server so console-driven `loader>` recovery can restore the prior boot image and config within one maintenance window.' }
    ],
    cliConfigs: [
      {
        title: 'NX-OS Standalone Mode Verification & Pre-Conversion Inventory (Simulated evidence)',
        label: 'NX-OS Standalone Mode Verification & Pre-Conversion Inventory (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
show version | include NXOS|image|Chassis|BIOS
show boot
dir bootflash: | include nxos|aci|bin
show license usage
! Confirm bootflash space, current NX-OS image, and BIOS level before any mode conversion`
      },
      {
        title: 'Offline NX-OS to ACI Boot Conversion Pre-Flight Check (Simulated evidence)',
        label: 'Offline NX-OS to ACI Boot Conversion Pre-Flight Check (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
checkpoint pre-mode-change
copy running-config bootflash:pre-mode-backup.cfg
! Out-of-band console MUST be verified prior to:
!   no boot nxos
!   write erase
!   boot aci bootflash:aci-n9000dk9.<version>.bin`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show version` and `show boot` confirm the active NX-OS standalone image, `dir bootflash:` verifies sufficient free flash for staging images, and `checkpoint` + backup configuration files are safely exported before any destructive mode transition.',
    comparisonTable: {
      title: 'NX-OS Standalone vs NDFC-Managed NX-OS vs Cisco ACI Mode',
      headers: ['Dimension', 'NX-OS Standalone (CLI/Ansible)', 'NX-OS + NDFC Fabric', 'Cisco ACI Mode (APIC)'],
      rows: [
        ['Switch OS Binary', '`nxos64-cs.*.bin`', '`nxos64-cs.*.bin`', '`aci-n9000dk9.*.bin`'],
        ['Control Plane', 'BGP / OSPF / IS-IS / EVPN / vPC', 'BGP / OSPF / IS-IS / EVPN / vPC', 'ACI IS-IS / COOP / OpFlex'],
        ['Local Switch Config Authority', 'Full local CLI / NX-API write', 'CLI + NDFC config compliance', 'Read-only CLI; APIC declarative policy'],
        ['Hardware Compatibility', 'All N9K / N9800 SKUs', 'Supported N9K NX-OS SKUs', 'ACI-certified N9K SKUs only (no -R/9800)'],
        ['Mode Switchover', 'N/A', 'Non-disruptive import possible', 'Requires `write erase` + cold reload']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Switch drops into `loader>` prompt after an attempted NX-OS-to-ACI or ACI-to-NX-OS mode conversion',
        causes: [
          'Target boot image path was mistyped in `boot` variable or previous image was deleted before verifying checksum.',
          'BIOS/EPLD version on older chassis is too old for the target ACI or NX-OS 10.4(x) image.'
        ],
        resolution: [
          'Connect via serial console at `loader>` prompt, run `dir` to inspect available binaries on `bootflash:` or USB.',
          'Boot a valid verified image via `boot bootflash:<image.bin>` (or `cmdline recoverymode`) and upgrade BIOS/EPLD cleanly.'
        ]
      },
      {
        symptom: 'Newly racked Nexus 9300 switch rejects APIC fabric discovery or refuses NX-OS CLI commands unexpectedly',
        causes: [
          'Switch shipped from factory or spare stock pre-loaded with the wrong OS personality (ACI image on an NX-OS network or vice versa).',
          'DHCP/LLDP discovery blocked on leaf-to-spine links or incompatible hardware PID (e.g., NX-OS-only SKU ordered for ACI).'
        ],
        resolution: [
          'Console into the switch and inspect `show version` / prompt (`switch#` vs `apic#`/`leaf#`) to confirm booted OS mode.',
          'Verify PID compatibility on the Cisco Nexus 9000 ACI/NX-OS compatibility matrix before staging the target OS binary.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Platform Mode Governance & Pre-Flight Conversion Checklist',
      objectives: [
        'Differentiate NX-OS Standalone, NDFC-managed NX-OS, and ACI mode boundaries on identical Cloud Scale hardware',
        'Build an offline mode-conversion SOP with OOB console validation and checksum gates'
      ],
      steps: [
        'Verify which SKUs in a mixed BOM (93180YC-FX3, 9364C-GX, 9636C-R, 9808) can run ACI vs NX-OS only.',
        'Document the exact sequence of backup, MD5/SHA256 verification, `write erase`, boot-variable update, and OOB serial validation required to flip a 93180YC-FX3 from NX-OS to ACI.',
        'Explain why NDFC migration preserves standard NX-OS CLI troubleshooting whereas ACI replaces the control plane.'
      ]
    },
    interviewQA: [
      { q: 'Can a Nexus 93180YC-FX3 switch run NX-OS Standalone and Cisco ACI at the same time or convert live without downtime?', a: 'B1-B2: No, it boots one OS mode at a time and switching modes requires wiping the config and rebooting. Senior Detail: Although dual-mode Cloud Scale SKUs share physical silicon, NX-OS (`nxos64-cs`) and ACI (`aci-n9000dk9`) have completely separate kernels, control planes, and configuration databases; conversion requires `write erase`, bootflash image replacement, and a cold reload over OOB console.', difficulty: 'Senior' },
      { q: 'What is the fundamental difference between managing Nexus 9000 switches with Cisco NDFC versus running them in Cisco ACI mode?', a: 'B1-B2: NDFC automates standard NX-OS switches, while ACI replaces NX-OS with an APIC-controlled fabric OS. Senior Detail: With NDFC, switches remain in NX-OS Standalone mode running standard BGP EVPN/OSPF/vPC with full CLI visibility; in ACI mode, switches boot the ACI image, lock out local CLI writes, and rely on APIC `policyelem`, IS-IS, and COOP.', difficulty: 'Senior' },
      { q: 'Which Nexus 9000/9800 hardware families cannot run Cisco ACI mode even though they run NX-OS?', a: 'B1-B2: Deep-buffer `-R` series platforms and Nexus 9800 switches are NX-OS-only hardware. Senior Detail: Cisco ACI targets Cloud Scale Nexus 9300/9500 SKUs listed in the ACI compatibility matrix; Merchant+ `-R`/`-R2` line cards, Silicon One Nexus 9800 spines, and certain specialized UPOE+/campus-edge SKUs do not support ACI images.', difficulty: 'Principal' },
      { q: 'Why must out-of-band serial console connectivity be verified before running an NX-OS-to-ACI conversion?', a: 'B1-B2: Wiping the config and changing boot images erases the `mgmt0` IP and SSH access during the reboot. Senior Detail: Because `write erase` clears `mgmt0` addressing, VRFs, and SSH keys before the new image initializes POAP or APIC discovery, any boot-variable typo or missing binary leaves the switch stranded at the `loader>` prompt accessible only via console.', difficulty: 'Senior' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 Series Switches Overview Datasheet', url: REFS.n9kOverviewDs },
      { label: 'Cisco Nexus 9000 Installation & Configuration Guides', url: REFS.n9kGuides }
    ]
  });

  // =========================================================================
  // 6. nx5d2a-hw-sup-lc-fm-roles
  // =========================================================================
  addTopic(cisco, CAT, SUB_HW, {
    id: 'nx5d2a-hw-sup-lc-fm-roles',
    title: 'Supervisor, System Controller, Line Card & Fabric Module Forwarding Responsibilities',
    level: 'Principal',
    studyTime: '3.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Trace exact control-plane, management, environmental, and data-plane packet paths across Nexus 9500 Supervisors, System Controllers, Line Cards, and Fabric Modules.',
    tags: ['Supervisor', 'System Controller', 'Line Card', 'Fabric Module', 'EOBC', 'VoQ'],
    overview: 'Inside a modular **Nexus 9500** chassis (9504, 9508, 9516), forwarding responsibility is strictly partitioned across four hardware module types: **Supervisors (SUP)**, **System Controllers (SC)**, **Line Cards (LC)**, and **Fabric Modules (FM)**. Contrary to common misconceptions, the **Supervisor does not forward transit user packets**, and the **System Controller never touches routing tables**. Instead, ingress and egress Line Card Cloud Scale ASICs execute all hardware lookups and encapsulation, using rear **Fabric Modules** only when packets cross between separate Line Cards.',
    keyConcepts: [
      { term: 'Supervisor (SUP) & EOBC Control Plane', detail: 'Active and Standby Supervisors run the x86 NX-OS control plane (BGP, OSPF, EVPN, LACP, CLI, SNMP) and program RIB/FIB/ACL state down to Line Card local CPUs and ASICs over the internal **EOBC (Ethernet Out-of-Band Channel)**. Only control/exception packets destined to the switch CPU reach the Supervisor.' },
      { term: 'System Controller (SC) Chassis Infrastructure', detail: 'Two redundant **System Controllers** (slots 29–30 on 9504/9508/9516) manage chassis environmental sensors, fan trays, PSU power sequencing, LED states, and Fabric Module health/power control—offloading low-level chassis bus arbitration from the Supervisors.' },
      { term: 'Line Card Local Forwarding vs Fabric Module Crossbar', detail: 'When ingress and egress ports sit on the **same Cloud Scale ASIC or same Line Card**, packets switch locally on the LC without crossing the rear Fabric Modules. When ingress and egress ports reside on **different Line Cards**, the ingress LC segments frames into cells, applies **Virtual Output Queueing (VoQ)** credit checks, sprays cells evenly across all active **Fabric Modules**, and reassembles them at the egress LC.' }
    ],
    architectureDetails: [
      { term: 'Virtual Output Queueing (VoQ) & Head-of-Line Blocking Prevention', title: 'Virtual Output Queueing (VoQ) & Head-of-Line Blocking Prevention', detail: 'Modular Nexus 9500 chassis use VoQ request-grant scheduling across Fabric Modules so congestion on egress Line Card Slot 4 does not backpressure traffic destined to uncongested Line Card Slot 2 sharing the same ingress Line Card. Cells are load-balanced across active FMs (slots 21–26) at hardware speed.' },
      { term: 'EOBC & IPC Failure Isolation', title: 'EOBC & IPC Failure Isolation', detail: 'Because Supervisors program Line Cards over EOBC (internal redundant Ethernet channels managed with System Controllers), EOBC CRC errors, MTS congestion, or dual-SC failure can isolate a Line Card from control-plane updates even while existing FIB entries keep forwarding briefly—creating split-brain state until the LC is reset or EOBC recovers.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never remove both System Controllers simultaneously or pull active Fabric Modules below the minimum count required by installed Line Cards (`-EX`/`-FX`/`-GX`). Dropping below required FM count degrades inter-slot bandwidth or triggers Line Card power-down; removing both SCs disables chassis thermal/fan control and triggers protective shutdown.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'During modular Supervisor, SC, or Fabric Module replacements, maintain active/standby Supervisor synchronization (`show system redundancy status` = `ha-standby`) and drain ECMP/BGP/vPC traffic cleanly (`system mode maintenance` / Graceful Insertion and Removal - GIR) prior to hardware reseating, ensuring rapid rollback and traffic restoration on the peer chassis if a module fails to initialize.' }
    ],
    cliConfigs: [
      {
        title: 'Nexus 9500 SUP, SC, LC & FM Hardware State Audit (Simulated evidence)',
        label: 'Nexus 9500 SUP, SC, LC & FM Hardware State Audit (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
show module
show system redundancy status
show environment fan
show system internal fabric-connectivity
! Verify Active/Standby SUP SSO state, dual SCs online, and all FM-to-LC links Up`
      },
      {
        title: 'EOBC, Line-Card CPU & Inter-Slot Fabric Health Check (Simulated evidence)',
        label: 'EOBC, Line-Card CPU & Inter-Slot Fabric Health Check (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
show hardware internal eobc stats
show hardware capacity fabric-utilization
show system internal pktmgr stats
! Check EOBC error counters and balanced cell distribution across rear Fabric Modules`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show system redundancy status` confirms `Active with HA standby`, `show module` reports `active` + `standby` System Controllers and `ok` across installed LCs and FMs, and `show hardware internal eobc stats` confirms zero EOBC link drops.',
    comparisonTable: {
      title: 'Nexus 9500 Modular Hardware Plane Responsibilities',
      headers: ['Module', 'Slot Role', 'Control / Management', 'Data-Plane Transit Path'],
      rows: [
        ['Supervisor (SUP)', 'Slots 27–28', 'Runs NX-OS daemons, RIB/EVPN, mgmt0, SSO', 'Exception / CPU punts only (no transit)'],
        ['System Controller (SC)', 'Slots 29–30', 'PSU/fan telemetry, FM power, EOBC arbitration', 'Zero user data-plane packets'],
        ['Line Card (LC)', 'Front Slots 1–16', 'Local LC CPU receives FIB/ACL via EOBC', 'All ingress/egress lookups & intra-LC switching'],
        ['Fabric Module (FM)', 'Rear Slots 21–26', 'Managed by SC/SUP (no routing protocols)', 'Inter-LC cell crossbar switching only']
      ]
    },
    troubleshooting: [
      {
        symptom: 'A Nexus 9500 Line Card stops learning new BGP/ARP updates or fails to sync ACL changes while ports stay Link-Up',
        causes: [
          'Internal EOBC communication glitch or hung MTS queue between Active Supervisor and the specific Line Card CPU.',
          'Line Card local processor overload or out-of-sync FIB programming.'
        ],
        resolution: [
          'Inspect `show hardware internal eobc stats` and `show system internal mts buffers summary` for stuck IPC messages.',
          'Drain traffic via GIR (`system mode maintenance`) or BGP soft-shutdown on affected ports and execute `reload module <slot>` if EOBC/IPC remains wedged.'
        ]
      },
      {
        symptom: 'System alarms warn of fan/power management loss or Fabric Module unreachable during chassis maintenance',
        causes: [
          'One System Controller failed or was improperly seated, leaving no redundancy on SC slots 29–30.',
          'Rear Fabric Module unseated without cleanly taking slot offline first.'
        ],
        resolution: [
          'Run `show module` to verify slots 29–30 (`SC`) and `show environment` for sensor polling status.',
          'Execute `poweroff module <fm-slot>` before physical FM extraction and confirm standby SC is healthy before swapping the primary SC.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Packet Walk Across a Nexus 9508 Modular Chassis',
      objectives: [
        'Trace intra-LC vs inter-LC vs CPU-punt packet paths across SUP, SC, LC, and FM',
        'Verify GIR maintenance drain workflow before simulating an FM or LC replacement'
      ],
      steps: [
        'Trace a 100G flow from `Eth1/1` to `Eth1/10` (same LC) vs `Eth1/1` to `Eth3/10` (different LCs) and identify which modules touch the packet.',
        'Trace an OSPF Hello arriving on `Eth1/1` from ingress ASIC -> EOBC -> Active Supervisor -> Standby Supervisor SSO sync.',
        'Write the exact GIR / `poweroff module` pre-check and post-check verification sequence for replacing Fabric Module slot 22.'
      ]
    },
    interviewQA: [
      { q: 'Does transit traffic between two Nexus 9500 line cards pass through the Active Supervisor?', a: 'B1-B2: No, the Supervisor only handles routing control protocols and management, never transit user data packets. Senior Detail: Ingress and egress Line Cards perform all L2/L3/VXLAN lookups on their Cloud Scale ASICs and exchange inter-slot data cells directly across the rear orthogonal Fabric Modules via VoQ scheduling.', difficulty: 'Senior' },
      { q: 'What happens if a packet enters and exits ports on the exact same Nexus 9500 Line Card?', a: 'B1-B2: It is switched locally on the line card without crossing the rear Fabric Modules. Senior Detail: Local switching stays inside the Line Card’s Cloud Scale ASIC (or local on-card fabric), preserving rear Fabric Module bandwidth and avoiding extra inter-slot serialization latency.', difficulty: 'Senior' },
      { q: 'What is the specific role of the two System Controllers (SC) in a Nexus 9500 chassis?', a: 'B1-B2: System Controllers manage power, cooling fans, and the internal chassis control bus, not routing or packets. Senior Detail: SCs (slots 29–30) offload environmental monitoring, fan/PSU sequencing, Fabric Module initialization, and EOBC Ethernet out-of-band channel arbitration from the Supervisors.', difficulty: 'Principal' },
      { q: 'What is the purpose of EOBC inside a modular Nexus 9500 switch, and how does an EOBC fault manifest?', a: 'B1-B2: EOBC is the internal control network connecting the Supervisor to every Line Card to push routes and collect exceptions. Senior Detail: Because EOBC carries FIB updates, MTS IPC messages, and CPU-punted control packets between SUP and LCs, EOBC errors cause RIB-to-FIB programming stalls, control-protocol flaps (BFD/BGP/LACP), or module reloads even while rear Fabric Modules remain healthy.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 Series Switches Overview Datasheet', url: REFS.n9kOverviewDs },
      { label: 'Cisco Nexus 9000 Installation & Configuration Guides', url: REFS.n9kGuides }
    ]
  });

  // =========================================================================
  // 7. nx5d2a-hw-cloudscale-asic-forwarding
  // =========================================================================
  addTopic(cisco, CAT, SUB_HW, {
    id: 'nx5d2a-hw-cloudscale-asic-forwarding',
    title: 'Cloud Scale ASIC Fundamentals & Hardware Forwarding vs Software CPU Punts (CoPP)',
    level: 'Principal',
    studyTime: '3.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Examine the Cloud Scale ASIC packet-forwarding pipeline, distinguish hardware line-rate forwarding from software CPU punt triggers, and engineer CoPP policies using hardware/CPU punt counters.',
    tags: ['Cloud Scale ASIC', 'CoPP', 'CPU Punt', 'Hardware Forwarding', 'Inband', 'Counters'],
    overview: 'At line rate, a **Cloud Scale ASIC** executes ingress parsing, L2/L3/VXLAN lookups, ACL/QoS policing, rewrite/encapsulation, and egress queueing completely in silicon—never involving the switch’s x86 CPU. Only **exception and control-plane packets** (ARP/ND, BGP/OSPF/IS-IS/BFD, LACP, STP, TTL=1/ICMP, glean adjacencies, DHCP relay) are redirected across internal **punt queues** to the CPU over the internal CPU-MAC inband interface. Because the x86 CPU processes tens of thousands of packets per second compared to billions per second in silicon, **Control Plane Policing (CoPP)** is the critical hardware firewall keeping punt floods from collapsing routing adjacencies.',
    keyConcepts: [
      { term: 'Unified Cloud Scale Lookup Pipeline', detail: 'Cloud Scale silicon uses a unified programmable forwarding pipeline where L2 MAC, L3 host (`/32`/`/128`), LPM prefix, VXLAN VTEP encap/decap, and security ACL/QoS lookups complete deterministically in hardware at up to multi-terabit speeds—regardless of whether traffic is pure L2, L3 routed, or VXLAN EVPN encapsulated.' },
      { term: 'Hardware Punt Reasons & Glean Adjacency Traps', detail: 'Common punt triggers include routing protocol hellos, ARP/ND resolution, IP options, `TTL <= 1`, MTU-exceeded fragmentation checks, and **glean adjacencies** (traffic sent to an unresolved IP on a directly connected SVI/subnet). Uncontrolled glean scans (e.g., port sweeps across a `/22` server VLAN) generate massive CPU punt storms.' },
      { term: 'CoPP Hardware Rate-Limiting & Punt Queue Separation', detail: 'NX-OS deploys a default `copp-profile` (`strict`, `moderate`, `lenient`, `dense`) programmed directly into **hardware ingress policers** ahead of the CPU. Separate hardware punt queues prevent low-priority glean or ICMP-TTL-expired floods from starving high-priority BFD, BGP, LACP, and vPC CFS keepalives.' }
    ],
    architectureDetails: [
      { term: 'Hardware vs Software Counter Correlation', title: 'Hardware vs Software Counter Correlation', detail: 'Effective Nexus triage compares three layers: (1) hardware CoPP class drops (`show policy-map interface control-plane`), (2) ASIC-to-CPU inband/punt reason counters (`show hardware internal cpu-mac inband counters` / `show system internal pktmgr stats`), and (3) socket/process statistics (`netstat` / `show bgp`). High CoPP drops in `class-default` or `glean` indicate host scanning, whereas drops in `critical` or `important` indicate BGP/BFD starvation.' },
      { term: 'TTL-1, Traceroute & Hardware ICMP Limits', title: 'TTL-1, Traceroute & Hardware ICMP Limits', detail: 'Because `TTL=1` packets must generate ICMP Time Exceeded messages in software on the CPU (subject to CoPP `ttl1` / `icmp` policers and `ip icmp-errors` limits), heavy traceroute sweeps or Layer 3 forwarding loops rapidly saturate CoPP ICMP/TTL1 classes without affecting normal transit packets.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never disable CoPP (`no service-policy input` on `control-plane`) or loosen `glean`/`ttl1` policers blindly during troubleshooting—doing so exposes the x86 CPU directly to data-rate DoS floods that crash BGP/BFD/LACP. Conversely, tightening `copp-profile strict` on high-scale BGP/EVPN border leaves without auditing peer counts can drop legitimate BGP updates or BFD packets.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Before customizing CoPP classes (`copp copy profile ...`), capture `checkpoint pre-copp` and verify baseline `show policy-map interface control-plane` drop rates over 24 hours. Apply custom CoPP adjustments inside a maintenance window with an automated `scheduler` or console safety rollback (`rollback running-config checkpoint pre-copp`) if routing adjacencies drop.' }
    ],
    cliConfigs: [
      {
        title: 'CoPP Hardware Policer Drops & Profile Inspection (Simulated evidence)',
        label: 'CoPP Hardware Policer Drops & Profile Inspection (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
show copp status
show policy-map interface control-plane | include class-map|violated|dropped
! Inspect violated/dropped counters per protocol class (glean, ttl1, routing, critical)`
      },
      {
        title: 'CPU Punt Reason & Inband Hardware Queue Diagnostics (Simulated evidence)',
        label: 'CPU Punt Reason & Inband Hardware Queue Diagnostics (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
show hardware internal cpu-mac inband stats
show hardware internal cpu-mac inband counters
show system internal pktmgr stats
! Correlate hardware punt queue drops with CoPP class violations before adjusting thresholds`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show policy-map interface control-plane` shows zero drops on `copp-system-p-class-critical` (BGP/OSPF/BFD/LACP) and `important`, while isolated `glean` or `undesirable` drops confirm CoPP is protecting the CPU from subnet scans without harming transit forwarding.',
    comparisonTable: {
      title: 'Cloud Scale Hardware Forwarding vs Software CPU Punt Handling',
      headers: ['Traffic Category', 'Handled By', 'Hardware Mechanism', 'Risk if Misconfigured'],
      rows: [
        ['Normal L2/L3/VXLAN Transit', 'Cloud Scale ASIC', 'Hardware MAC/FIB/NVE pipeline', 'TCAM/table exhaustion -> drops/floods'],
        ['BGP / OSPF / IS-IS / BFD / LACP', 'CPU (Protected Punt)', 'High-priority CoPP `critical`/`important`', 'Too tight CoPP -> neighbor/BFD flaps'],
        ['Unresolved Subnet Hosts (Glean)', 'CPU (Rate-Limited Punt)', 'CoPP `glean` hardware policer', 'Port scan -> ARP/CPU spike if CoPP lax'],
        ['TTL=1 / MTU Exceeded / IP Options', 'CPU (Rate-Limited Punt)', 'CoPP `ttl1` / `exception` policer', 'L3 loop -> CPU punt flood'],
        ['Unknown/Malformed Control Frames', 'ASIC / Low-Pri CoPP', 'CoPP `class-default` / drop policer', 'CPU DoS if CoPP disabled']
      ]
    },
    troubleshooting: [
      {
        symptom: 'BGP and BFD sessions flap intermittently on a leaf switch during heavy east-west traffic or subnet scanning, while ping to local SVI is slow',
        causes: [
          'A host or misconfigured scanner is sweeping unused IPs in a large `/21` SVI, triggering massive **glean** punts to the CPU.',
          'Overly permissive CoPP profile (`lenient`) or shared punt queue contention starves BGP/BFD CPU processing.'
        ],
        resolution: [
          'Check `show policy-map interface control-plane` for surging `violated` counters in `glean`, `arp`, or `class-default` and verify CPU load via `show processes cpu sort`.',
          'Capture punted traffic briefly using `ethanalyzer local interface inband capture-filter ... limit-captured-frames 100` to identify the offending source IP/MAC and block/rate-limit at the ingress port ACL.'
        ]
      },
      {
        symptom: 'Legitimate OSPF/BGP peers or large VXLAN EVPN route bursts drop during scale convergence on a border leaf',
        causes: [
          'Default `copp-profile strict` CIR/PIR thresholds for `critical` or `important` routing classes are too tight for dozens of high-rate BGP/BFD neighbors.',
          'Hardware punt queue backpressure during simultaneous peer rebuilds.'
        ],
        resolution: [
          'Inspect `show policy-map interface control-plane class copp-system-p-class-critical` for non-zero `violated` packets.',
          'Clone the profile (`copp copy profile strict prefix custom-dc`) and raise only the verified routing class PIR/BC carefully rather than disabling CoPP globally.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: CoPP Punt Isolation & Inband `ethanalyzer` Triage',
      objectives: [
        'Distinguish hardware transit forwarding from CPU punt queues using NX-OS counters',
        'Use `ethanalyzer local interface inband` safely to identify a glean/punt storm source'
      ],
      steps: [
        'Run `show copp status` and map which CoPP classes carry BFD, BGP, ARP, glean, and TTL=1 traffic.',
        'Simulate a subnet scan toward unused IPs on an SVI and observe `show policy-map interface control-plane` `glean` drops without affecting steady-state transit flows.',
        'Capture 50 inband frames with `ethanalyzer local interface inband limit-captured-frames 50` and document how to isolate the noisy source without loosening CoPP.'
      ]
    },
    interviewQA: [
      { q: 'Why does a 3.6 Tbps Cloud Scale switch still drop BGP or BFD packets if its x86 CPU gets flooded?', a: 'B1-B2: The ASIC forwards normal data traffic in hardware, but routing protocols like BGP and BFD must be processed by the switch CPU. Senior Detail: While data-plane transit stays completely in silicon, control-plane packets and exception frames (glean, ARP, TTL=1) travel across internal CPU-MAC inband punt queues to the x86 CPU. Without CoPP separation and hardware rate-limiting, exception floods overwhelm CPU threads and cause control-plane flaps.', difficulty: 'Senior' },
      { q: 'What is a glean adjacency punt on a Nexus 9000, and why is it a classic data center DoS vector?', a: 'B1-B2: A glean punt happens when traffic arrives for an IP inside a connected subnet that has no ARP entry yet. Senior Detail: When packets hit a connected SVI prefix without a resolved `/32` adjacency, the Cloud Scale ASIC punts the packet to the CPU so NX-OS can ARP for the destination. Scanning thousands of unused IPs inside a large `/21` VLAN triggers a glean flood unless capped by CoPP `glean` policers.', difficulty: 'Principal' },
      { q: 'How can you inspect packets actually hitting the Nexus control-plane CPU without setting up an external SPAN session?', a: 'B1-B2: Use the built-in `ethanalyzer local interface inband` packet capture tool on NX-OS. Senior Detail: `ethanalyzer` captures only frames traversing the internal CPU-MAC inband path (punted control/exception packets and CPU-generated frames)—never normal ASIC-switched transit traffic—making it safe and targeted for diagnosing CoPP drops when paired with `limit-captured-frames` and display filters.', difficulty: 'Senior' },
      { q: 'Why is disabling CoPP globally (`no service-policy`) almost never an acceptable troubleshooting step?', a: 'B1-B2: Removing CoPP exposes the switch CPU to full wire-speed packet floods that can crash the switch. Senior Detail: Instead of removing CoPP, inspect `show policy-map interface control-plane` to identify the exact class dropping legitimate control traffic, clone the profile via `copp copy profile`, and tune only that specific class while keeping `glean`, `ttl1`, and `class-default` policed.', difficulty: 'Senior' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS 10.4(x) System Management Configuration Guide', url: REFS.n9kSysMgmt104 },
      { label: 'Cisco Nexus 9000 Installation & Configuration Guides', url: REFS.n9kGuides }
    ]
  });

  // =========================================================================
  // 8. nx5d2a-hw-tcam-tables-resource-limits
  // =========================================================================
  addTopic(cisco, CAT, SUB_HW, {
    id: 'nx5d2a-hw-tcam-tables-resource-limits',
    title: 'TCAM, Forwarding Tables (system routing template), Scale Limits & Resource Exhaustion',
    level: 'Principal',
    studyTime: '3.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Engineer Nexus 9000 TCAM region carving and forwarding table templates (UFT/LPM/Host) across EX/FX/FX3/GX platforms to prevent silent ACL installation failures and FIB exhaustion.',
    tags: ['TCAM', 'system routing template', 'LPM', 'Host Table', 'UFT', 'Resource Exhaustion'],
    overview: 'Cloud Scale ASICs split hardware memory into **exact-match/hash SRAM tables** (MAC, `/32` & `/128` host routes, ARP/ND, ECMP adjacency), **LPM (Longest Prefix Match) prefix tables**, and fixed **TCAM (Ternary Content-Addressable Memory)** slices for masked lookups (`ing-racl`, `egr-racl`, `ing-ifacl`, `qos`, `span`, `redirect`, `ing-sup`). Every Nexus 9300/9500 SKU has finite hardware table capacities that shift across ASIC generations and features (such as IPv6 double-wide entries or VXLAN EVPN host scale). Failing to carve TCAM regions or select the right `system routing template` before deployment causes abrupt ACL programming failures, unrouted prefixes, or silent traffic drops.',
    keyConcepts: [
      { term: 'TCAM Region Carving (`hardware access-list tcam region`)', detail: 'TCAM is partitioned into named regions (`ing-racl`, `egr-racl`, `ing-ifacl`, `vacl`, `qos`, `span`, `redirect`, `arp-ether`, `vpc-convergence`). Enabling new masked features (such as PBR `redirect`, ERSPAN, or large IPv6 ACLs using double-wide entries) requires freeing slices from unused regions (e.g., shrinking `ing-ifacl` or `span`) and reloading the switch/module on most platforms.' },
      { term: 'Unified Forwarding Table & `system routing template`', detail: 'Cloud Scale ASICs allow rebalancing shared hash/prefix memory between **host/MAC scale** (large L2/VXLAN EVPN fabrics) and **LPM route scale** (border leaves/DCI carrying large IPv4/IPv6 prefix tables) via `system routing template-lpm-heavy`, `template-dual-stack`, or platform-specific scale profiles—also requiring configuration save and reload.' },
      { term: 'Silent Exhaustion & Fail-Mode Hazards', detail: 'When TCAM fills up, NX-OS logs `ACLMGR-2-NOMEM` / `ACLQOS-SLOT1-2-ACLQOS_OVERFLOW` and leaves new ACLs unprogrammed or ports in error-disabled/unfiltered state depending on fail-open/fail-closed policy. When LPM/Host tables exhaust, RIB contains routes that never enter hardware FIB (`show forwarding consistency`), silently blackholing traffic or triggering CPU punts.' }
    ],
    architectureDetails: [
      { term: 'IPv4 vs IPv6 Double-Wide & L4-Port Expansion', title: 'IPv4 vs IPv6 Double-Wide & L4-Port Expansion', detail: 'A single IPv6 ACL entry consumes **double-wide (2x)** TCAM entries compared to IPv4 on Cloud Scale ASICs, and TCP/UDP port ranges (`range 10000 20000`) or object-groups without LOU (Logical Operation Unit) optimization expand into dozens of individual TCAM masks—burning through `ing-racl` or `ing-ifacl` regions much faster than line counts in `show running-config` suggest.' },
      { term: 'Atomic ACL Update & Double-Capacity Requirement', title: 'Atomic ACL Update & Double-Capacity Requirement', detail: 'To update a live ACL without dropping packets mid-commit, NX-OS performs **atomic ACL updates**: it programs the modified ACL into free TCAM entries first before removing the old entries. Consequently, updating an ACL that already consumes >50% of its TCAM region fails unless free headroom exists (or atomic update is temporarily bypassed during maintenance).' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Precondition & Risk: Changing `hardware access-list tcam region` or `system routing template-*` requires `copy running-config startup-config` and a **cold reload** on nearly all Nexus 9000 hardware; verify exact TCAM slice sizes and SKU limits via `show hardware access-list tcam region` and the Cisco Verified Scalability Guide before pushing template changes across production vPC pairs.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Before re-carving TCAM or changing routing templates on a vPC pair, drain traffic off Leaf A (`system mode maintenance` / GIR), save `checkpoint pre-tcam-carve`, apply the new carve, reload Leaf A alone, and verify `show hardware access-list resource utilization` and FIB programming. If Leaf A fails verification, restore `pre-tcam-carve` startup-config and reload Leaf A before touching Leaf B.' }
    ],
    cliConfigs: [
      {
        title: 'TCAM Region Allocation, Utilization & Atomic Update Audit (Simulated evidence)',
        label: 'TCAM Region Allocation, Utilization & Atomic Update Audit (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
show hardware access-list tcam region
show hardware access-list resource utilization
show system internal access-list globals | include atomic|tcam
! Example re-carve (requires save + reload):
!   hardware access-list tcam region span 0
!   hardware access-list tcam region redirect 256`
      },
      {
        title: 'Forwarding Table Scale, Routing Template & RIB/FIB Consistency Check (Simulated evidence)',
        label: 'Forwarding Table Scale, Routing Template & RIB/FIB Consistency Check (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
show system routing mode
show hardware capacity forwarding
show hardware capacity l3-routes
show forwarding consistency ipv4
! Compare RIB count (show ip route summary) against hardware FIB utilization`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show hardware access-list resource utilization` reports `< 50%` occupancy in active `ing-racl`/`egr-racl` slices (preserving headroom for atomic ACL commits), and `show hardware capacity forwarding` confirms current MAC, `/32` host, and LPM route counts fit well below SKU limits.',
    comparisonTable: {
      title: 'Nexus 9000 Hardware Memory Structures & Exhaustion Symptoms',
      headers: ['Hardware Table', 'Stores', 'Tuning Knob', 'Exhaustion Symptom'],
      rows: [
        ['TCAM (`ing-racl`, `ing-ifacl`, `qos`)', 'Masked ACLs, QoS, PBR `redirect`, SPAN', '`hardware access-list tcam region`', '`ACLQOS_OVERFLOW`, ACL edit fails, unfiltered ports'],
        ['LPM Table (Routing)', 'IPv4/IPv6 summarized prefixes', '`system routing template-lpm-heavy`', 'Routes in RIB missing in FIB; blackholes'],
        ['Host / MAC Hash Table', 'MACs, `/32` & `/128` host routes, ARP/ND', '`system routing template` / UFT mode', 'Hash collisions, ARP failures, unknown-unicast flood'],
        ['LOU (Logical Operation Units)', 'TCP/UDP port `gt`/`lt`/`range` operators', 'Consolidate port ranges / object-groups', 'ACL TCAM explosion from port-range expansion']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Modifying an existing ingress RACL fails with `%ACLQOS-SLOT1-2-ACLQOS_OVERFLOW: Tcam resource exhausted` even though `show hardware access-list resource utilization` shows 55% used',
        causes: [
          'NX-OS atomic ACL update requires temporary free TCAM space equal to the size of the updated ACL (~55% used + 55% new > 100%).',
          'Recent addition of IPv6 entries (double-wide) or TCP/UDP port ranges expanded TCAM footprint unexpectedly.'
        ],
        resolution: [
          'Inspect `show hardware access-list resource utilization` and audit port-range/object-group expansion.',
          'For immediate emergency mitigation, either optimize/summarize the ACL first or schedule a maintenance re-carve shrinking unused TCAM slices (e.g., `vacl`, `span`, `qos`) and doubling `ing-racl`.'
        ]
      },
      {
        symptom: 'Border leaf learns full BGP WAN/DCI prefixes in `show ip bgp` and `show ip route`, yet specific subnets blackhole when transiting the switch',
        causes: [
          'Default host-heavy routing template exhausted hardware LPM prefix capacity on the Cloud Scale ASIC.',
          'High IPv6 LPM route count consuming larger prefix slots than IPv4 `/24` entries.'
        ],
        resolution: [
          'Run `show hardware capacity l3-routes` and `show forwarding consistency ipv4` to detect unprogrammed FIB prefixes.',
          'Summarize prefixes at the DCI/WAN edge or schedule a maintenance reload to apply `system routing template-lpm-heavy` (or migrate border role to `-R` / GX2 higher-scale SKU).'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: TCAM Carving & Routing Template Capacity Engineering',
      objectives: [
        'Calculate TCAM budget impact when enabling PBR (`redirect`) and IPv6 RACLs on a Cloud Scale leaf',
        'Verify RIB-to-FIB hardware capacity headroom before onboarding a border leaf'
      ],
      steps: [
        'Capture baseline `show hardware access-list tcam region` and sum total TCAM slices across all regions.',
        'Design a re-carve plan that frees 512 slices from unused `vacl`/`span` regions to add 256 slices to `redirect` and 256 slices to `ing-racl` (preserving 50% atomic-update headroom).',
        'Compare `show hardware capacity forwarding` limits for default vs `template-lpm-heavy` on your target SKU.'
      ]
    },
    interviewQA: [
      { q: 'Why can an ACL update fail with a TCAM exhaustion error when utilization is only 55%?', a: 'B1-B2: NX-OS needs enough free TCAM to load the new ACL copy alongside the old one before switching over. Senior Detail: Atomic ACL updates prevent packet leakage or mid-edit drops by programming the revised ACL into free TCAM entries before freeing the old entries. Once an ACL exceeds ~50% of its TCAM region, atomic updates fail unless you expand the region, summarize entries, or temporarily remove/reapply during maintenance.', difficulty: 'Principal' },
      { q: 'Why do IPv6 ACLs and TCP/UDP port ranges consume far more Nexus TCAM than expected?', a: 'B1-B2: IPv6 addresses are much wider and port ranges split into multiple hardware rules. Senior Detail: IPv6 entries typically require double-wide (2x) TCAM slices on Cloud Scale ASICs, and TCP/UDP port ranges (`range 1024 65535`) expand into multiple bitmask TCAM entries once hardware LOU (Logical Operation Unit) registers fill up.', difficulty: 'Senior' },
      { q: 'What does `system routing template-lpm-heavy` actually change inside a Nexus 9000 switch?', a: 'B1-B2: It reallocates shared ASIC forwarding memory away from MAC/host tables toward IP prefix routing tables. Senior Detail: Cloud Scale Unified Forwarding Tables share physical SRAM banks between exact-match MAC/host entries and LPM route prefixes. Switching to an LPM-heavy template increases `/24`-style IPv4/IPv6 prefix scale for border leaves at the expense of maximum L2 MAC/host scale, and requires a reload.', difficulty: 'Principal' },
      { q: 'How do you verify whether routes visible in `show ip route` actually programmed into the Cloud Scale ASIC?', a: 'B1-B2: Check hardware forwarding capacity and RIB-to-FIB consistency commands rather than assuming RIB equals ASIC state. Senior Detail: Run `show hardware capacity forwarding`, `show hardware capacity l3-routes`, and `show forwarding consistency ipv4` (plus `show system internal forwarding ...`) to confirm zero unprogrammed prefixes or hardware table-full warnings.', difficulty: 'Senior' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS 10.4(x) System Management Configuration Guide', url: REFS.n9kSysMgmt104 },
      { label: 'Cisco Nexus 9000 Installation & Configuration Guides', url: REFS.n9kGuides }
    ]
  });

  // =========================================================================
  // 9. nx5d2a-hw-buffers-microbursts-afd
  // =========================================================================
  addTopic(cisco, CAT, SUB_HW, {
    id: 'nx5d2a-hw-buffers-microbursts-afd',
    title: 'Packet Buffering, Congestion, Microbursts, AFD/DPP & Hardware Drop Counters',
    level: 'Principal',
    studyTime: '3.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Diagnose sub-millisecond data center microbursts on Cloud Scale shared buffers, tune AFD/DPP and ECN active queue management, and correlate hardware buffer/tail-drop counters.',
    tags: ['Packet Buffers', 'Microbursts', 'AFD', 'DPP', 'ECN', 'Hardware Drops', 'Cloud Scale'],
    overview: 'Standard **Nexus 9300/9500 Cloud Scale ASICs** rely on fast shared packet buffers (typically ~40 MB on EX/FX/FX2/FX3 models, up to ~80 MB on select GX models—unlike multi-GB deep-buffer `-R` line cards) designed for low-latency data center fabrics. While 5-minute SNMP interface utilization graphs may show only 25% link load, **sub-millisecond microbursts** from fan-in storage reads (iSCSI/NVMe-oF), distributed compute shuffles, or speed step-downs (100G-to-10G/25G) can exhaust egress queue thresholds in microseconds. Cloud Scale silicon combats this with **AFD (Approximate Fair Dropping)**, **DPP (Dynamic Packet Prioritization)**, and **ECN** marking alongside granular hardware buffer telemetry.',
    keyConcepts: [
      { term: 'Shared Dynamic Buffer Pool vs Port Reservations', detail: 'Instead of dedicating fixed private memory to idle ports, Cloud Scale ASICs pool packet buffer memory across an ASIC slice/instance. Dynamic threshold algorithms (`q-limit` / alpha scaling) allow a busy port to borrow shared buffer temporarily, then shrink its allowance as more ports contend simultaneously.' },
      { term: 'Microburst Incast & Speed Step-Down Amplification', detail: 'In a **TCP Incast** or **100G-to-10G/25G fan-in** scenario, 8–32 senders transmit simultaneously toward one receiver port. Even 20–40 MB of shared buffer drains in milliseconds at 100G/400G line rates, causing sudden tail-drops (`outDiscard`) and TCP RTO stalls while average 30-second counters look harmless.' },
      { term: 'AFD (Approximate Fair Dropping) & DPP (Dynamic Packet Prioritization)', detail: '**AFD** uses hardware elephant-flow tracking to drop/ECN-mark aggressive high-rate flows proportionally before the buffer fills, while **DPP** elevates short-lived **mice flows** (RPCs, control, interactive queries) ahead of bulk elephants—improving tail latency during microbursts without deep buffers.' }
    ],
    architectureDetails: [
      { term: 'ECN / WRED & RoCEv2 Lossless vs Lossy Design', title: 'ECN / WRED & RoCEv2 Lossless vs Lossy Design', detail: 'For latency-sensitive TCP or RoCEv2 fabrics, pairing WRED + **ECN (Explicit Congestion Notification)** with QoS queue shaping/AFD signals senders to slow down before buffers overflow. Note that **PFC (Priority Flow Control / 802.1Qbb)** pauses upstream links rather than dropping packets, which can trigger head-of-line blocking or PFC pause storms across the fabric if misconfigured without PFC Watchdog.' },
      { term: 'Hardware Drop Counter Taxonomy', title: 'Hardware Drop Counter Taxonomy', detail: 'NX-OS distinguishes **physical layer errors** (`CRC`, `RxError`, `SymbolErr` -> dirty fiber/bad optic) from **buffer congestion drops** (`OutDiscards`, `no-buffer`, `tail-drop`, `WRED/AFD drops` in `show queuing interface`) and **ingress forwarding drops** (`ACL/CoPP/L3-lookup` drops). Never blame buffer depth before checking `show interface counters errors` and `show queuing interface`.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never deploy aggressive PFC (`priority-flow-control mode on`) or custom static buffer carving across production storage/compute leaves without configuring **PFC Watchdog** and end-to-end ECN/DCQCN validation; unmanaged PFC pause frames can freeze entire leaf-spine ports during a single misbehaving NIC event. Also recognize that shallow Cloud Scale buffers cannot replace `-R` deep-buffer WAN/DCI edge routers where RTT exceeds tens of milliseconds.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Apply QoS queuing, AFD, or WRED/ECN policies via versioned `policy-map type queuing` templates on a single test rack first while polling 1-second/sub-second microburst watermarks (`show hardware internal buffer info pkt-stats`). Retain `checkpoint pre-qos-afd` so reverting `system qos` / `service-policy` restores default shared dynamic buffering cleanly without reload.' }
    ],
    cliConfigs: [
      {
        title: 'Buffer Utilization, Microburst Watermarks & Queuing Drop Inspection (Simulated evidence)',
        label: 'Buffer Utilization, Microburst Watermarks & Queuing Drop Inspection (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
show queuing interface ethernet 1/1
show hardware internal buffer info pkt-stats
show interface ethernet 1/1 counters detailed
show interface counters errors | exclude " 0 *0 *0 *0"
! Separate OutDiscards / queuing tail-drops from physical FCS/CRC optic errors`
      },
      {
        title: 'AFD / WRED / ECN Queuing Policy Verification (Simulated evidence)',
        label: 'AFD / WRED / ECN Queuing Policy Verification (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
show policy-map system type queuing
show policy-map interface ethernet 1/1 type queuing
show queuing pfc-queue ethernet 1/1
! Inspect WRED/ECN marked packets, AFD elephant drops, and PFC watchdog state`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show interface counters errors` shows zero FCS/CRC errors, while `show queuing interface ethernet 1/1` and `show hardware internal buffer info pkt-stats` pinpoint exact egress queue `out-drops`, ECN marks, and peak shared-buffer cell watermarks during burst windows.',
    comparisonTable: {
      title: 'Buffer & Congestion Mechanisms Across Nexus Hardware Profiles',
      headers: ['Profile', 'Buffer Class', 'Primary Congestion Tool', 'Best-Fit Workload'],
      rows: [
        ['Cloud Scale 9300 (EX/FX/FX2/FX3)', '~40 MB shared dynamic', 'Dynamic shared pool + AFD/DPP + ECN', 'East-West DC ToR (25G/100G)'],
        ['Cloud Scale 9300-GX / GX2', '40–80 MB+ (SKU-dep.)', 'High-speed shared pool + ECN/AFD/telemetry', '100G/400G Leaf & Clos Spine'],
        ['Nexus 9500 `-R`/`-R2` (Merchant+)', 'Multi-GB deep VoQ buffer', 'Per-port deep VoQ + WRED/ECN', 'WAN/DCI Edge, high-BDP / fan-in'],
        ['Mixed 100G -> 10G Speed Step-Down', 'Store-and-forward dwell', 'ECN + AFD + NIC speed upgrade', 'Temporary legacy server migration']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Storage or microservice hosts experience periodic TCP retransmissions and p99 latency spikes despite <30% 5-minute SNMP port utilization',
        causes: [
          'Sub-millisecond **microburst fan-in** (multiple 25G/100G senders hitting one target port simultaneously) overflows dynamic queue limits between SNMP polling intervals.',
          'Speed mismatch (e.g., 100G spine -> 10G server) forcing store-and-forward buffer dwell.'
        ],
        resolution: [
          'Inspect `show queuing interface` drop counters and `show hardware internal buffer info pkt-stats` peak buffer cell watermarks.',
          'Enable WRED/ECN and AFD/DPP on the queuing policy (or upgrade bottlenecked 10G receivers to 25G/100G / LACP spread) and confirm ECN marks rise while tail drops fall.'
        ]
      },
      {
        symptom: 'All traffic on a leaf port stalls completely or shows massive pauses across unrelated queues in an RDMA/storage VLAN',
        causes: [
          'A malfunctioning NIC or congested receiver is emitting continuous **PFC Pause frames** (`802.1Qbb`), propagating pause backpressure up the leaf-spine fabric.',
          'PFC Watchdog is disabled, allowing indefinite queue freeze rather than dropping stalled flows.'
        ],
        resolution: [
          'Check `show queuing pfc-queue` and `show interface priority-flow-control` for surging `RxPPP` / `TxPPP` pause frames.',
          'Enable `priority-flow-control watch-dog-interval` to automatically recover/drop wedged PFC queues and isolate the faulty host port.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Microburst Watermark & Drop-Counter Triage',
      objectives: [
        'Differentiate physical CRC/optic drops from egress queuing `OutDiscards` and ingress ACL/CoPP drops',
        'Design an AFD + ECN queuing profile for mixed elephant/mice East-West traffic'
      ],
      steps: [
        'Compare `show interface counters errors`, `show queuing interface`, and `show hardware internal buffer info pkt-stats` outputs to classify 3 distinct drop signatures.',
        'Calculate how long a 40 MB shared buffer can absorb a 4:1 25G-to-25G (100 Gbps -> 25 Gbps = 75 Gbps excess) incast burst before filling (~4.2 ms theoretical max if unshared).',
        'Document why ECN marking + AFD/DPP outperforms blind tail-drop for mixed RPC + backup traffic.'
      ]
    },
    interviewQA: [
      { q: 'Why do 5-minute SNMP utilization graphs look completely normal while applications suffer packet loss from microbursts?', a: 'B1-B2: Microbursts last only milliseconds, so 5-minute averages hide brief spikes that overflow switch buffers. Senior Detail: A 25G port transmitting 100% for 50 milliseconds inside a 300-second polling interval averages less than 1% utilization on SNMP, yet if multiple 100G/25G flows converge simultaneously on a 40 MB shared Cloud Scale buffer, egress queue thresholds saturate in single-digit milliseconds.', difficulty: 'Senior' },
      { q: 'How do AFD (Approximate Fair Dropping) and DPP (Dynamic Packet Prioritization) help shallow-buffer Cloud Scale switches handle mixed workloads?', a: 'B1-B2: They stop big bulk transfers from crowding out small latency-sensitive packets during bursts. Senior Detail: AFD tracks heavy-hitter elephant flows in hardware and selectively drops or ECN-marks them earlier as queues grow, while DPP prioritizes short-lived mice flows—protecting interactive RPCs and control traffic without requiring multi-gigabyte buffers.', difficulty: 'Principal' },
      { q: 'When is a Cloud Scale 40–80 MB buffer fundamentally insufficient, requiring `-R`/`-R2` deep-buffer hardware instead?', a: 'B1-B2: Across high-latency WAN/DCI links or extreme speed step-downs where TCP needs tens of milliseconds of buffering. Senior Detail: By the Bandwidth-Delay Product rule, a 10G/100G flow traversing a 50–100 ms WAN/DCI path requires hundreds of megabytes to gigabytes of VoQ buffer during congestion or 100G-to-1G/10G fan-in—exactly what Merchant+ `-R`/`-R2` deep-buffer line cards provide.', difficulty: 'Principal' },
      { q: 'Which NX-OS commands prove whether packet drops on a Nexus port are caused by bad fiber versus egress buffer congestion?', a: 'B1-B2: Compare physical error counters against queuing discard counters on the interface. Senior Detail: `show interface counters errors` reveals physical layer issues (`FCS/CRC`, `RxError`, `SymbolErr`), whereas `show queuing interface` and `show hardware internal buffer info pkt-stats` reveal buffer-pool `out-drops`, WRED/ECN marks, and peak queue occupancy.', difficulty: 'Senior' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 Series Switches Overview Datasheet', url: REFS.n9kOverviewDs },
      { label: 'Cisco Nexus 9000 NX-OS 10.4(x) System Management Configuration Guide', url: REFS.n9kSysMgmt104 }
    ]
  });

  // =========================================================================
  // 10. nx5d2a-hw-selection-env-lifecycle
  // =========================================================================
  addTopic(cisco, CAT, SUB_HW, {
    id: 'nx5d2a-hw-selection-env-lifecycle',
    title: 'Platform Selection, Environmental Constraints (Airflow, PSUs, Breakout, Licensing & Lifecycle)',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Build an end-to-end Nexus 9000 hardware selection and physical-layer validation framework covering airflow direction, PSU redundancy modes, port breakout SerDes limits, Smart Licensing tiers, and EoS lifecycle.',
    tags: ['Platform Selection', 'Airflow', 'Port-Side Intake', 'PSU Redundancy', 'Breakout', 'Licensing', 'Lifecycle'],
    overview: 'Even a sound logical EVPN design fails on day one if physical, electrical, or licensing constraints are overlooked. Deploying Cisco Nexus 9000/9500/9800 hardware requires matching **chassis airflow direction** (**Port-Side Intake** vs **Port-Side Exhaust**) to rack containment, engineering **PSU redundancy** (`ps-redundant` / `src-redundant`) for high-draw optics, respecting ASIC **port-group breakout SerDes limits**, aligning **NX-OS Essentials / Advantage / Premier Smart Licensing** with features like BGP EVPN/MACsec, and screening **EoS/EoL milestones** before standardization.',
    keyConcepts: [
      { term: 'Airflow Polarity (Port-Side Intake vs Port-Side Exhaust)', detail: 'Nexus switches enforce strict unidirectional airflow: **Port-Side Intake (F2B / Blue)** pulls cool air into the optic/port face when mounted ports-facing-cold-aisle, while **Port-Side Exhaust (B2F / Red)** pulls cool air from the PSU/fan side when ports face the hot aisle behind servers. Mixing Blue PSUs and Red fan trays triggers alarms and protective thermal shutdown.' },
      { term: 'Power Budget & PSU Redundancy Modes', detail: 'NX-OS supports `combined` (no PSU loss survival), `ps-redundant` (N+1 PSU loss survival), and `insuf` / `src-redundant` (N+N dual-grid PDU feed survival). High-density 400G QSFP-DD optics (especially ZR/ZR+ coherent or active optical cables) and UPOE+ SKUs (e.g., 93108TC-FX3P) dramatically raise wattage budgets compared to passive DACs.' },
      { term: 'Port Breakout & SerDes Port-Group Limits', detail: 'Breaking out a 100G QSFP28 (`interface breakout module 1 port 49 map 25g-4x`) or 400G QSFP-DD (`100g-4x`) consumes 4x logical lanes and SerDes resources. On many Nexus SKUs, breakout is supported only on specific port blocks, disables neighboring ports when exceeding max logical port count, or requires **RS-FEC / FC-FEC** alignment and a port/module flap.' }
    ],
    architectureDetails: [
      { term: 'NX-OS Smart Licensing Tiers (Essentials vs Advantage vs Premier)', title: 'NX-OS Smart Licensing Tiers (Essentials vs Advantage vs Premier)', detail: 'Base L2/L3 switching (OSPF/basic BGP/vPC) sits in **NX-OS Essentials**, whereas VXLAN EVPN fabrics, full BGP/MPLS/Segment Routing, and NDFC advanced orchestration typically require **NX-OS Advantage** or **Premier** (plus separate hardware MACsec or FC/SAN add-ons where applicable). Always verify Smart Licensing CSSM/SLR air-gapped registration requirements.' },
      { term: 'Optics, FEC & Hardware Lifecycle Governance', title: 'Optics, FEC & Hardware Lifecycle Governance', detail: '25G (`25GBASE-SR/LR`), 100G (`100GBASE-SR4/LR4/CWDM4`), and 400G (`400G-DR4/FR4/LR4`) optics enforce strict **Forward Error Correction (FEC)** expectations (`rs-fec` / `fc-fec` / `off`)—mismatched FEC leaves links `up/down` or `LinkFailure`. Meanwhile, standardize greenfield purchases on active **FX3 / GX2 / 9800** hardware rather than EoS-approaching **EX/FX** stock.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never install mismatched airflow PSUs/fans in a chassis or oversubscribe a single PDU branch assuming dual PSUs draw zero failover surge—in `src-redundant` mode, losing A-side facility power instantaneously shifts 100% chassis load onto the B-side breaker. Likewise, never apply `interface breakout` blindly on live production spine/leaf ports because neighbors in the same quad/port-group may bounce or go `inactive`.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Before cabling a rack or applying breakout/licensing changes, validate BOM airflow color codes (`PI`/`PE`), test PSU failover (`poweroff` single feed test in staging), and snapshot `checkpoint pre-breakout` so running `no interface breakout ...` + `rollback running-config checkpoint pre-breakout` cleanly restores native 100G/400G port numbering.' }
    ],
    cliConfigs: [
      {
        title: 'Airflow, PSU Redundancy & Thermal Sensor Verification (Simulated evidence)',
        label: 'Airflow, PSU Redundancy & Thermal Sensor Verification (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
show environment power
show environment fan
show environment temperature
show sprom backplane 1 | include Model|Airflow
! Confirm matching Port-Side Intake or Port-Side Exhaust across all PSUs and fan trays`
      },
      {
        title: 'Port Breakout, Optics DOM, FEC & Smart Licensing Audit (Simulated evidence)',
        label: 'Port Breakout, Optics DOM, FEC & Smart Licensing Audit (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
show interface ethernet 1/49 capabilities | include Breakout|Speed|FEC
show interface ethernet 1/49 transceiver details
show interface ethernet 1/49/1-4 status
show license usage
! Verify breakout lane state, transceiver DOM Rx/Tx power, FEC alignment, and Smart License tier`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show environment fan` and `show environment power` confirm uniform airflow polarity (`Port-Side Intake` or `Port-Side Exhaust`) with `Ok` PSU redundancy (`ps-redundant` or `src-redundant`), while `show interface transceiver details` and `show license usage` confirm clean DOM optical levels and compliant Advantage/Essentials licensing.',
    comparisonTable: {
      title: 'Environmental, Power, Breakout & Licensing Checklist',
      headers: ['Constraint Area', 'Common Failure Mode', 'Verification Command', 'Design Rule'],
      rows: [
        ['Airflow Polarity', 'Mixing Blue (Intake) & Red (Exhaust) trays', '`show environment fan`', 'Match ToR mounting orientation (hot vs cold aisle)'],
        ['Power Redundancy', 'Breaker trip on A/B PDU failover', '`show environment power`', 'Size each feed for 100% load in `src-redundant`'],
        ['Port Breakout', 'Neighboring ports disabled / FEC mismatch', '`show interface ... capabilities`', 'Validate port-group rules & RS-FEC before cabling'],
        ['Smart Licensing', 'Unlicensed EVPN/MACsec compliance alert', '`show license usage`', 'Select Advantage/Premier + SLR for air-gapped DCs']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Switch logs `%PLATFORM-2-FAN_AIRFLOW_MISMATCH` or `%PLATFORM-2-PS_DETECT` and shuts down or throttles fans to 100%',
        causes: [
          'Spare PSU or fan tray ordered with opposite airflow direction (Port-Side Intake vs Port-Side Exhaust) was inserted during replacement.',
          'Mixed AC and DC PSUs or failed PSU fan sensor.'
        ],
        resolution: [
          'Run `show environment fan` and `show environment power` immediately to identify the mismatched FRU slot.',
          'Replace the mismatched PSU/fan tray with the exact matching PID (`-PI` vs `-PE`) matching rack airflow containment.'
        ]
      },
      {
        symptom: '25G or 100G breakout sub-interfaces (`Eth1/49/1-4`) remain `notconnect` or `xcvrAbsen` / `linkFlap` after configuring `interface breakout`',
        causes: [
          'FEC mismatch between Nexus breakout lane (`rs-fec` vs `fc-fec` vs `off`) and peer NIC/leaf transceiver.',
          'Port belongs to an ASIC port-group that requires adjacent ports to be shut down or restricts breakout speed on that slot.'
        ],
        resolution: [
          'Verify `show interface ethernet 1/49 capabilities` and `show interface ethernet 1/49/1 transceiver details` for DOM power and FEC capability.',
          'Set explicit matching `fec rs-fec` or `fec cl91-rs-fec` / `off` per optic specification and confirm peer NIC driver/firmware breakout settings.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Data Center BOM & Day-0 Hardware Acceptance Checklist',
      objectives: [
        'Validate a complete rack BOM for airflow polarity, N+N PSU branch wattage, optic breakout rules, and Smart Licensing',
        'Verify transceiver DOM and FEC alignment on a 100G-to-4x25G breakout link'
      ],
      steps: [
        'Given a hot-aisle rear-facing ToR rack (ports facing rear hot aisle), select exact Port-Side Exhaust (`-PE`) PSU and fan PIDs and verify why Port-Side Intake (`-PI`) fails thermal audit.',
        'Calculate peak + failover PDU branch current for a pair of Nexus 9364C-GX switches populated with 400G/100G optics under `src-redundant` mode.',
        'Document a 6-point Day-0 acceptance script checking `show environment`, `show module`, `show interface transceiver`, `show license status`, and EoS date.'
      ]
    },
    interviewQA: [
      { q: 'How do you choose between Port-Side Intake (Blue) and Port-Side Exhaust (Red) airflow when ordering a Nexus 9300 ToR switch?', a: 'B1-B2: Match the intake side of the switch to the cold aisle based on whether ports face the front or rear of the rack. Senior Detail: When ToR ports face the hot aisle at the back of the rack next to server exhausts, order **Port-Side Exhaust (Red / B2F)** so cool air enters the PSU/fan side in the cold aisle and exits out the port side; when ports face the cold aisle, order **Port-Side Intake (Blue / F2B)**.', difficulty: 'Senior' },
      { q: 'What is the operational difference between `ps-redundant` and `src-redundant` (grid-redundant) PSU modes on Nexus 9000?', a: 'B1-B2: `ps-redundant` survives losing one power supply, while `src-redundant` survives losing an entire A or B facility power feed. Senior Detail: In `ps-redundant` (N+1), a chassis with 2+1 PSUs stays online if one PSU fails; in `src-redundant` (N+N), half the PSUs on Feed A must carry 100% of chassis load instantaneously if Feed B trips at the breaker.', difficulty: 'Senior' },
      { q: 'What common pitfalls occur when breaking out 100G QSFP28 or 400G QSFP-DD ports on Nexus 9000 switches?', a: 'B1-B2: Breakout can disable neighboring ports or fail to link up if FEC settings do not match the server NIC. Senior Detail: Some Nexus platforms enforce ASIC SerDes or logical-port limits that force adjacent ports `inactive` when breakouts are enabled, and 25G/100G breakout lanes frequently fail link negotiation unless `fec` (`rs-fec` / `fc-fec` / `off`) matches the connected transceiver and NIC.', difficulty: 'Principal' },
      { q: 'Why must NX-OS licensing and hardware End-of-Sale dates be checked alongside ASIC specs during platform selection?', a: 'B1-B2: Features like VXLAN EVPN or MACsec require higher license tiers, and older SKUs lose software updates early. Senior Detail: Selecting an Essentials-only license blocks EVPN/VXLAN features, air-gapped sites need Specific License Reservation (SLR) rather than cloud CSSM polling, and buying aging EX/FX inventory shortens NX-OS 10.4(x)+ maintenance runway compared to FX3/GX2.', difficulty: 'Senior' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 Series Datasheet Listing', url: REFS.n9kDatasheets },
      { label: 'Cisco Nexus 9000 NX-OS 10.4(x) System Management Configuration Guide', url: REFS.n9kSysMgmt104 }
    ]
  });
})();
