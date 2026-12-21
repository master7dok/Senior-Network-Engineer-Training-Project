/**
 * Batch 5D.2B VXLAN & BGP EVPN Expert Masterclass — Module J (10 Topics):
 * - Category: evpn-vxlan-masterclass
 * - Subcategory: evpn-ops-troubleshooting (10 topics, IDs evpn5d2b-ts-*)
 *
 * Governance notes:
 * - Single-fabric operations & troubleshooting focus (Multi-Site / NDFC / GIR orchestration reserved for Batch 5D.2C).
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
    id: 'evpn-vxlan-masterclass',
    name: 'VXLAN & BGP EVPN Expert Masterclass',
    icon: '🕸️',
    summary: 'Deep-dive VXLAN data plane, BGP EVPN control plane internals, Route Types 1-5, Symmetric IRB, Anycast Gateway, vPC VTEP redundancy, external DCI/border routing, and NX-OS 10.4(x) troubleshooting.'
  };

  const SUB_TS = {
    id: 'evpn-ops-troubleshooting',
    name: 'Advanced EVPN Troubleshooting & Single-Fabric Operations',
    summary: 'Evidence-based 17-layer EVPN fault isolation, NVE/VNI/IMET/Type-2/Type-5 failure triage, silent hosts and suppress-arp anomalies, VXLAN MTU and defective Spine ECMP paths, NGFW/server bonding edge faults, single-fabric brownfield cutovers, and NX-OS 10.4(x) operational baselines.'
  };

  const PLATFORM_SIM = 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence';

  const REFS = {
    nxTshoot104: 'https://www.cisco.com/c/en/us/td/docs/switches/datacenter/nexus9000/sw/10_x/troubleshooting/b-cisco-nexus-9000-series-nx-os-troubleshooting-guide-104x.html',
    nxVxlanBook104: 'https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/104x/configuration/vxlan/cisco-nexus-9000-series-nx-os-vxlan-configuration-guide-release-104x.html',
    nxVxlanEvpn104: 'https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/104x/configuration/vxlan/cisco-nexus-9000-series-nx-os-vxlan-configuration-guide-release-104x/m_configuring_vxlan_bgp_evpn.html',
    nxUnicast104: 'https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/104x/unicast/configuration/guide/b-cisco-nexus-9000-series-nx-os-unicast-routing-config-guide-104x.html',
    nxVpc104: 'https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/104x/configuration/interfaces/cisco-nexus-9000-series-nx-os-interfaces-configuration-guide-release-104x/m_configuring_vpcs_9x.html',
    rfc7348: 'https://www.rfc-editor.org/rfc/rfc7348',
    rfc7432: 'https://www.rfc-editor.org/rfc/rfc7432',
    rfc8365: 'https://www.rfc-editor.org/rfc/rfc8365',
    rfc9135: 'https://www.rfc-editor.org/rfc/rfc9135',
    rfc9136: 'https://www.rfc-editor.org/rfc/rfc9136'
  };

  // =========================================================================
  // 1. evpn5d2b-ts-17layer-decision-tree
  // =========================================================================
  addTopic(cisco, CAT, SUB_TS, {
    id: 'evpn5d2b-ts-17layer-decision-tree',
    title: 'Evidence-Based 17-Layer EVPN Decision Tree: Systematic Fault Isolation Without Blind Restarts',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Apply a disciplined 17-layer EVPN fault-isolation methodology from physical optics up through L2RIB, ARP, FIB, firewall, server bonding, and application layers without blind process restarts or false single-command proofs.',
    tags: ['Troubleshooting', '17-Layer Tree', 'NX-OS', 'L2RIB', 'EVPN', 'Operations'],
    overview: 'Complex VXLAN BGP EVPN outages rarely respond to guesswork. Senior and Principal engineers isolate faults using an **evidence-based 17-layer decision tree** spanning: (1) Physical/Optics/DOM, (2) LACP/vPC bundling, (3) Edge VLAN/STP state, (4) Tenant VRF/SVI/Anycast GW, (5) Underlay P2P & `/32` reachability, (6) VTEP loopback & NVE `source-interface`, (7) NVE peers & VNI instantiation, (8) MP-BGP EVPN `AFI 25 / SAFI 70`, (9) Route-Target Import/Export policy, (10) L2RIB (`l2route`) sync, (11) MAC table state, (12) ARP/`suppress-arp` cache, (13) Hardware FIB/adjacency, (14) Border/external peering, (15) Stateful Firewall/SLB, (16) Server NIC bonding/VLAN/offload, and (17) Application L4/L7 behavior. Two cardinal rules govern every incident: **NEVER restart BGP or `nve1` first** (destroying volatile diagnostic state), and **NEVER treat one green command** (such as `ping` or `BGP Established`) as end-to-end forwarding proof.',
    keyConcepts: [
      { term: 'Layers 1–4: Host Access & Local Edge Foundation', detail: 'Before blaming BGP EVPN, confirm transceiver DOM/CRC counters (`show interface counters errors`), LACP/vPC member bundling (`show port-channel summary`, `show vpc`), edge VLAN operational status (`show vlan id <id>`), and local SVI/Anycast Gateway `UP` state (`show ip interface brief vrf <name>`).' },
      { term: 'Layers 5–13: Underlay, Overlay Control Plane & Hardware FIB', detail: 'Validate `/32` VTEP reachability across Spine ECMP, `interface nve1` and `show nve vni` instantiation, MP-BGP `AFI 25 / SAFI 70` Extended Communities, RT import into tenant VRF/EVI, `show l2route evpn` propagation into `show mac address-table` / `show ip arp`, and Cloud Scale ASIC FIB programming (`show forwarding route`).' },
      { term: 'Layers 14–17: External Border, NGFW, Server & App Boundary', detail: 'More than 35% of "EVPN outages" occur outside the overlay: missing Border Leaf Type-5 export, stateful firewall asymmetric return drops, missing ESXi/Linux trunk VLANs, NIC VXLAN/TSO offload bugs, or host firewall/TLS exhaustion.' }
    ],
    architectureDetails: [
      { term: 'Why Blind Restarts Destroy Root-Cause Evidence', title: 'Why Blind Restarts Destroy Root-Cause Evidence', detail: 'Issuing `restart bgp`, `clear bgp *`, or `shut`/`no shut` on `interface nve1` flushes transient L2RIB sequence counters, BGP Adj-RIB-In state, and NVE peer tables, often turning a deterministic RT/MTU/ASIC bug into an irreproducible outage that recurs 48 hours later.' },
      { term: 'Single-Command False Positive Traps', title: 'Single-Command False Positive Traps', detail: 'Underlay `ping` uses tiny 64-byte packets over one ECMP hash bucket and ignores NVE/BGP/MTU; `BGP Established` proves only TCP port 179 and OPEN capability exchange—not RT import, L2RIB sync, or ASIC adjacency programming.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Capture `show tech-support` or targeted read-only outputs across source Leaf, destination Leaf, and Border Leaf before altering any running config. Never bounce `nve1` or clear all BGP peers on a live production Leaf while investigating a single-tenant or single-VNI symptom.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'When an isolation test requires modifying policy (such as adjusting an import RT or SVI MTU), take a `checkpoint pre-triage` on the target Leaf first and verify blast radius is restricted to the failing VRF/VNI so `rollback running-config checkpoint pre-triage` restores exact pre-incident state.' }
    ],
    cliConfigs: [
      {
        title: 'Layers 1–8 Read-Only Evidence Sweep (Access, Underlay, NVE, BGP) (Simulated evidence)',
        label: 'Layers 1–8 Read-Only Evidence Sweep (Access, Underlay, NVE, BGP) (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
! Layers 1-4: Access port, LACP/vPC, VLAN, SVI
show interface Ethernet1/10 counters errors
show port-channel summary
show vpc brief
show vlan id 1010
show ip interface Vlan1010
! Layers 5-8: Underlay /32 VTEP, NVE, VNI, BGP EVPN session
show ip route 10.10.1.12
show interface nve1
show nve peers
show nve vni 201010
show bgp l2vpn evpn summary`
      },
      {
        title: 'Layers 9–13 Overlay Rib-to-ASIC Evidence Chain (Simulated evidence)',
        label: 'Layers 9–13 Overlay Rib-to-ASIC Evidence Chain (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
! Layers 9-13: EVPN route, L2RIB, MAC, ARP, VRF RIB, Hardware FIB
show bgp l2vpn evpn 10.20.10.50
show l2route evpn mac-ip all | include 10.20.10.50
show mac address-table vlan 1010
show ip arp vrf TENANT-A 10.20.10.50
show ip route 10.20.10.50 vrf TENANT-A
show forwarding ipv4 route 10.20.10.50 vrf TENANT-A`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): Every layer from L1 (`0` CRC/input errors) through L13 (`show forwarding ipv4 route` showing resolved VTEP RMAC adjacency) produces verifiable, non-contradictory output before any remediation is attempted.',
    comparisonTable: {
      title: '17-Layer EVPN Fault Isolation Map (Grouped Checkpoints)',
      headers: ['Layer Range', 'Primary Subsystems', 'Authoritative NX-OS Check', 'Classic False Positive to Reject'],
      rows: [
        ['L1–L4 (Access Edge)', 'Optics, LACP/vPC, VLAN, SVI', '`show interface counters errors`, `show vpc`', 'Link UP assumed error-free despite CRC/LACP suspend'],
        ['L5–L7 (Underlay & NVE)', 'P2P IGP/BGP, Loopback1, NVE peers/VNI', '`show ip route <vtep>`, `show nve vni`', '64B `ping` between Loopbacks proves MTU or NVE'],
        ['L8–L10 (EVPN Control)', 'BGP AFI 25/SAFI 70, RT, L2RIB', '`show bgp l2vpn evpn`, `show l2route evpn`', '`BGP Established` proves RT import or L2RIB sync'],
        ['L11–L13 (Tables & ASIC)', 'MAC, ARP, VRF RIB, Hardware FIB', '`show mac address-table`, `show forwarding`', 'Control-plane RIB entry proves ASIC adjacency exists'],
        ['L14–L17 (External/Host)', 'Border, NGFW, Server NIC, App', '`show ip route vrf`, host `ethtool`/FW logs', 'Clean Leaf-to-Leaf test proves App/NGFW path works']
      ]
    },
    troubleshooting: [
      {
        symptom: 'On-call engineer restarted `bgp` and bounced `nve1` repeatedly during a partial outage without fixing packet loss',
        causes: [
          'Skipping L1–L4 and L5–L7 checks masked a defective Spine uplink optic dropping 1500B VXLAN packets on one ECMP bucket.',
          'Restarting BGP cleared volatile L2RIB and NVE sequence evidence while causing unnecessary fabric-wide MAC/route churn.'
        ],
        resolution: [
          'Halt restarts immediately; execute the L1–L13 read-only sweep on both source and destination Leaves.',
          'Correlate `show interface counters errors` across Spine uplinks and run `ping <remote-vtep> df-bit packet-size 9188` to expose the true data-plane layer.'
        ]
      },
      {
        symptom: 'All EVPN monitoring dashboards report BGP `Established` and `nve1` `UP`, yet Tenant-A VMs cannot reach external subnets',
        causes: [
          'Single-command validation ignored Layer 9 (RT import mismatch) and Layer 14–15 (Border Leaf / stateful NGFW asymmetry).',
          'Type-5 routes exist in global BGP EVPN table (`show bgp l2vpn evpn`) without being imported into `TENANT-A` VRF RIB.'
        ],
        resolution: [
          'Trace layers 9–15 sequentially: verify `show ip route vrf TENANT-A` on both Compute Leaf and Border Leaf, then inspect firewall session logs.',
          'Confirm symmetric `route-target import/export` and firewall return-route symmetry before touching overlay configs.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Executing the 17-Layer EVPN Evidence Capture Playbook',
      objectives: [
        'Run a non-disruptive read-only diagnostic sweep across Layers 1–13 on a Nexus 9000 Leaf',
        'Identify the exact broken layer in a multi-symptom fault without restarting BGP or NVE'
      ],
      steps: [
        'Collect L1–L4 health (`counters errors`, `vpc`, `vlan`, `ip interface`) on source and destination Leaves.',
        'Collect L5–L13 state (`ip route <vtep>`, `nve peers/vni`, `bgp l2vpn evpn`, `l2route`, `mac`, `arp`, `forwarding`).',
        'Map where the evidence chain first diverges (e.g., present in BGP EVPN table, absent in VRF RIB) and verify L14–L17 boundaries.'
      ]
    },
    interviewQA: [
      { q: 'Why should an engineer never restart BGP or bounce interface nve1 as the first troubleshooting step in an EVPN fabric?', a: 'B1-B2: Restarting resets live clues and causes a bigger outage across healthy tenants without fixing the real problem. Senior Detail: Clearing BGP or shutting `nve1` wipes transient L2RIB sequence numbers, duplicate-MAC freeze counters, and BGP Adj-RIB-In state needed for root cause, while triggering fabric-wide Type-2/Type-3/Type-5 withdraw-and-readvertise storms across unaffected VRFs.', difficulty: 'Foundation' },
      { q: 'Why does seeing BGP EVPN in Established state not guarantee VM-to-VM connectivity?', a: 'B1-B2: Established only means two switches can talk BGP, not that routes are imported, installed in hardware, or that packets fit the MTU. Senior Detail: `Established` confirms TCP 179 and AFI 25 / SAFI 70 OPEN capabilities only. Connectivity still fails if Extended Communities are stripped, Route Targets mismatch on import, VTEP `/32` next-hops are unresolved, L3VNI SVI lacks `ip forward`, or a Spine link drops jumbo VXLAN frames.', difficulty: 'Intermediate' },
      { q: 'In the 17-layer EVPN decision tree, how do you distinguish a Layer 10–13 NX-OS internal fault from a Layer 15–16 firewall/server fault?', a: 'B1-B2: You check whether the Nexus hardware forwarding table already has the right MAC, ARP, and next-hop before traffic leaves the switch. Senior Detail: If `show bgp l2vpn evpn`, `show l2route evpn`, `show ip route vrf`, and `show forwarding ipv4 route` all match on both Leaves and Leaf port counters increment cleanly, the fabric is forwarding; inspect Layer 15 NGFW state tables and Layer 16 host bonding/VLANs/NIC offloads next.', difficulty: 'Senior' },
      { q: 'What single evidence artifact proves a Nexus 9000 Cloud Scale Leaf can actually forward encapsulated traffic to a remote VM?', a: 'B1-B2: Only the hardware forwarding entry pointing to a valid remote VTEP and Router MAC proves the data plane is ready. Senior Detail: Control-plane RIB presence (`show ip route vrf`) is insufficient if L3VNI RMAC or underlay ECMP adjacency is missing in ASIC memory; verifying `show forwarding ipv4 route <dst> vrf <tenant>` alongside `show nve peers` (RMAC present) and an MTU-sized `df-bit` underlay probe confirms real forwarding readiness.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 Series NX-OS Troubleshooting Guide, Release 10.4(x)', url: REFS.nxTshoot104 },
      { label: 'Cisco Nexus 9000 NX-OS VXLAN Configuration Guide, Release 10.4(x)', url: REFS.nxVxlanBook104 }
    ]
  });

  // =========================================================================
  // 2. evpn5d2b-ts-underlay-up-nve-down
  // =========================================================================
  addTopic(cisco, CAT, SUB_TS, {
    id: 'evpn5d2b-ts-underlay-up-nve-down',
    title: 'Underlay Reachable Yet NVE Oper-Down: Source-Interface, Loopback, Feature & Multicast/IR Isolation',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Diagnose scenarios where underlay ping succeeds between Leaves yet interface nve1 remains operationally down or VNI states stay Down due to missing source-interface, unadvertised VTEP loopback, disabled features, or BUM transport failures.',
    tags: ['NVE', 'VTEP', 'Loopback1', 'PIM', 'Ingress Replication', 'NX-OS'],
    overview: 'A frequent bring-up and post-maintenance trap occurs when an engineer tests `ping 10.10.0.12 source loopback0` across the underlay and assumes VXLAN transport is healthy, yet `show interface nve1` shows `admin-state: up, oper-state: down` or all member VNIs remain `Down`. In NX-OS, `nve1` is a logical tunnel interface whose operational readiness depends on **explicit feature prerequisites**, a **live `/32` `source-interface` loopback** (`loopback1` in dual-loopback designs), `host-reachability protocol bgp`, and—when using multicast BUM—healthy PIM/RP initialization.',
    keyConcepts: [
      { term: 'NVE Source-Interface Liveness (`loopback1`)', detail: 'If `source-interface loopback1` is omitted under `interface nve1`, administratively shut, lacks an IPv4 `/32` address, or has no `ip ospf`/`router isis`/`bgp` advertisement, `nve1` either stays operationally `down` or forms a one-way blackhole where remote VTEPs cannot reach it.' },
      { term: 'Mandatory NX-OS Feature Chain for NVE', detail: 'NX-OS requires `feature nv overlay`, `feature vn-segment-vlan-based`, `nv overlay evpn`, and `feature bgp` (plus `feature interface-vlan` for IRB). Missing `nv overlay evpn` allows `interface nve1` CLI creation while breaking `host-reachability protocol bgp` control-plane binding.' },
      { term: 'vPC Secondary Loopback (`ip address x.x.x.x/32 secondary`) Readiness', detail: 'On vPC VTEP pairs, `loopback1` carries both a unique primary `/32` and a shared Anycast VTEP secondary `/32`. If the secondary `/32` is missing on one peer or not redistributed into the underlay, `nve1` fails vPC VTEP synchronization or splits traffic.' }
    ],
    architectureDetails: [
      { term: 'Why Underlay Loopback0 Ping Misleads Operators', title: 'Why Underlay Loopback0 Ping Misleads Operators', detail: 'Testing `ping` from `loopback0` (Router-ID) checks only IGP/eBGP reachability of the BGP peering loopback. If `loopback1` (VTEP NVE source) was left out of OSPF `ip router ospf` or BGP `network` statements, `loopback0` succeeds while `nve1` VXLAN traffic drops.' },
      { term: 'Hold-Down & Delay-Restore Timers on NVE', title: 'Hold-Down & Delay-Restore Timers on NVE', detail: 'After a Leaf reload, `source-interface hold-down-time` (commonly 180 seconds) intentionally keeps `nve1` down until underlay IGP/BGP and vPC peer-link converge. Misinterpreting an active hold-down timer as a permanent bug leads to premature config edits.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never change `source-interface loopbackX` on a live production NVE interface with active VNIs without draining the Leaf first: NX-OS forces `nve1` down or rejects changing `source-interface` while `nve1` is `no shut`, dropping every VXLAN tunnel simultaneously.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Save `checkpoint pre-nve-fix` before repairing `loopback1` or `nve1`. If adding an underlay advertisement or `source-interface` creates unexpected peer churn, execute `rollback running-config checkpoint pre-nve-fix` to revert cleanly.' }
    ],
    cliConfigs: [
      {
        title: 'Diagnose NVE Oper-Down, Hold-Down Timer & Source-Interface State (Simulated evidence)',
        label: 'Diagnose NVE Oper-Down, Hold-Down Timer & Source-Interface State (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
show interface nve1
show nve interface nve 1 detail
show ip interface loopback1
show feature | include "nv overlay|vn-segment|bgp|pim"
show running-config interface nve1
show ip route 10.10.1.12`
      },
      {
        title: 'Remediation Pattern: Dual-IP Loopback1 & NVE1 Binding on vPC Leaf (Simulated evidence)',
        label: 'Remediation Pattern: Dual-IP Loopback1 & NVE1 Binding on vPC Leaf (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
checkpoint pre-nve-fix
interface loopback1
  description VTEP NVE Source Interface
  ip address 10.10.1.11/32
  ip address 10.10.1.100/32 secondary
  ip router ospf UNDERLAY area 0.0.0.0
  ip pim sparse-mode
  no shutdown
interface nve1
  no shutdown
  host-reachability protocol bgp
  source-interface loopback1`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show nve interface nve 1 detail` reports `State: Up`, `Source-Interface: loopback1 (primary: 10.10.1.11, secondary: 10.10.1.100, status: Up)`, `Hold-Down Time: 0`, and `Encap: VXLAN` with `Host-Reachability: BGP`.',
    comparisonTable: {
      title: 'Why NVE1 Stays Down Despite Healthy Loopback0 Underlay Ping',
      headers: ['Observed Symptom in `show nve interface`', 'Root Cause', 'Fastest Authoritative Proof', 'Deterministic Fix'],
      rows: [
        ['`Source-Interface: None` or `Down`', '`source-interface loopback1` missing or `loopback1` shut/no IP', '`show running-config interface nve1` & `show ip int lo1`', 'Assign `/32` IP on `loopback1`, `no shut`, bind `source-interface loopback1`'],
        ['`Hold-Down Time` > 0 remaining', 'Post-reload `source-interface hold-down-time` still counting down', '`show nve interface nve 1 detail`', 'Wait for timer expiry or confirm underlay + vPC convergence first'],
        ['`nve1` Up locally, zero peers/VNIs Up', '`loopback1` not advertised into OSPF/IS-IS/BGP underlay', '`show ip route 10.10.1.11` from remote Leaf', 'Enable IGP/BGP advertisement on `loopback1`'],
        ['Multicast VNIs stay `Down` on `nve1`', '`feature pim` / `ip pim sparse-mode` missing on `loopback1` or uplinks', '`show ip pim interface` & `show ip mroute`', 'Enable `ip pim sparse-mode` on `loopback1` and all P2P uplinks']
      ]
    },
    troubleshooting: [
      {
        symptom: '`ping 10.10.0.12 source loopback0` succeeds across Spines, yet `show interface nve1` reports `line protocol is down`',
        causes: [
          '`interface nve1` was created without `source-interface loopback1`, or `loopback1` is administratively `shutdown`.',
          'Missing `feature vn-segment-vlan-based` or `nv overlay evpn` prevents NVE operational bring-up.'
        ],
        resolution: [
          'Inspect `show nve interface nve 1 detail` and `show ip interface loopback1` to verify `source-interface` binding and IP `/32` status.',
          'Configure `loopback1` `/32` + `no shut`, ensure `feature nv overlay` and `nv overlay evpn` are active, and verify `nve1` transitions to `Up`.'
        ]
      },
      {
        symptom: 'Leaf-1 `nve1` is `Up`, `loopback0` is reachable everywhere, yet remote Leaves fail to build NVE peers or drop encapsulated frames',
        causes: [
          '`loopback1` `/32` (primary or vPC secondary Anycast IP) was excluded from OSPF/IS-IS/eBGP underlay advertisement.',
          'PIM sparse-mode was configured on `loopback0` by mistake instead of `loopback1`, breaking multicast-backed VNI trees.'
        ],
        resolution: [
          'Check `show ip route 10.10.1.11` and `10.10.1.100` from Spine and remote Leaf—confirm `/32` routes exist via all Spines.',
          'Add `ip router ospf ...` (or BGP network) and `ip pim sparse-mode` directly under `interface loopback1`.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Isolating NVE Operational Down States Behind a Healthy Loopback0 Ping',
      objectives: [
        'Differentiate `loopback0` (BGP control-plane) reachability from `loopback1` (NVE VTEP) readiness',
        'Verify NVE hold-down timers, PIM enablement, and vPC secondary VTEP `/32` advertisement'
      ],
      steps: [
        'Run `ping 10.10.0.12 source loopback0` to confirm control-plane underlay connectivity.',
        'Inspect `show nve interface nve 1 detail` and `show ip interface loopback1` to spot missing `source-interface` or unadvertised `/32` IPs.',
        'Validate `show ip route 10.10.1.12` from remote Leaves and confirm `nve1` reaches `State: Up`.'
      ]
    },
    interviewQA: [
      { q: 'Why can ping between two Leaves succeed while interface nve1 remains operationally down?', a: 'B1-B2: Pinging between management or BGP loopbacks does not mean the VXLAN tunnel interface itself has a valid source loopback or features enabled. Senior Detail: `ping source loopback0` tests BGP/IGP routing for `loopback0` only. `interface nve1` stays operationally down if `source-interface loopback1` is missing or shut, `loopback1` lacks an IPv4 `/32`, `source-interface hold-down-time` is still active after boot, or required `nv overlay` prerequisites are incomplete.', difficulty: 'Foundation' },
      { q: 'What breaks if you advertise loopback0 into the underlay IGP/BGP but forget to advertise loopback1?', a: 'B1-B2: BGP EVPN sessions come up fine, but all VXLAN tunnel packets between switches get dropped. Senior Detail: MP-BGP EVPN peers establish over `loopback0`, yet every EVPN route sets its BGP Next-Hop to `loopback1` (the NVE VTEP). Remote Leaves cannot resolve that `/32` next-hop in the underlay RIB, leaving EVPN paths invalid and preventing `nve1` peer establishment.', difficulty: 'Intermediate' },
      { q: 'Why does NX-OS use a source-interface hold-down-time on interface nve1 after a Leaf reboot?', a: 'B1-B2: It waits briefly before turning on VXLAN so routing and vPC links finish starting up first. Senior Detail: If `nve1` advertises or attracts VXLAN traffic before the vPC peer-link, underlay ECMP routes, and BGP EVPN RIB finish converging after reload, blackholing occurs. The hold-down timer (typically 180s) suppresses `nve1` bring-up until underlay and vPC states stabilize.', difficulty: 'Senior' },
      { q: 'On a vPC VTEP pair, why must both primary and secondary /32 addresses on loopback1 be verified in remote Leaf routing tables?', a: 'B1-B2: Both switches share the secondary VTEP IP for orphan/vPC traffic, and if one switch stops advertising it or misses it, traffic breaks asymmetrically. Senior Detail: vPC Leaves source orphan-port traffic from the primary `/32` or VIP/PIP depending on `advertise-pip`, and vPC-attached traffic from the shared Anycast secondary `/32`. If Peer-2 omits the secondary `/32` or fails to advertise it into the underlay, remote Leaves send all return flows to Peer-1 or blackhole orphan replies.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS VXLAN BGP EVPN Configuration Guide 10.4(x)', url: REFS.nxVxlanEvpn104 },
      { label: 'Cisco Nexus 9000 Series NX-OS Troubleshooting Guide, Release 10.4(x)', url: REFS.nxTshoot104 }
    ]
  });

  // =========================================================================
  // 3. evpn5d2b-ts-nve-peer-single-vni-down
  // =========================================================================
  addTopic(cisco, CAT, SUB_TS, {
    id: 'evpn5d2b-ts-nve-peer-single-vni-down',
    title: 'NVE Peers UP While Single L2VNI or L3VNI Fails: VLAN Mapping, SVI & Type-3 IMET Triage',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Troubleshoot isolated single-VNI outages where show nve peers is UP globally yet one L2VNI or L3VNI stays Down or lacks remote VTEP replication due to VLAN-to-VNI mapping, SVI ip forward, or EVPN Type-3 IMET failures.',
    tags: ['L2VNI', 'L3VNI', 'Type-3 IMET', 'VLAN-to-VNI', 'NVE', 'NX-OS'],
    overview: 'When 49 VNIs work cleanly and only **VNI 201020** or **L3VNI 50001** fails, the global underlay and BGP sessions are healthy—meaning the defect lies inside that specific VNI’s **local instantiation chain** or **EVPN Route Type-3 (Inclusive Multicast Ethernet Tag / IMET)** signaling. On NX-OS 10.4(x), an L2VNI requires active VLAN database presence, `vn-segment <vni>`, `member vni <vni>` under `nve1`, and either `mcast-group` or `ingress-replication protocol bgp`. An L3VNI additionally requires `vni <l3vni>` inside `vrf context`, `member vni <l3vni> associate-vrf`, and an L3VNI SVI configured with `vrf member`, `no shutdown`, and `ip forward`.',
    keyConcepts: [
      { term: 'L2VNI Instantiation Chain (VLAN -> vn-segment -> NVE -> Type-3 IMET)', detail: 'An L2VNI drops to `Down` on `nve1` if the mapped VLAN does not exist in `show vlan`, is administratively suspended/shut, lacks at least one active UP access/trunk/vPC port (or `no autostate` SVI depending on platform checks), or misses `vn-segment <vni>`.' },
      { term: 'Ingress Replication Type-3 IMET vs Multicast Underlay Groups', detail: 'In Ingress Replication (`ingress-replication protocol bgp`), remote VTEPs learn who participates in L2VNI flooding strictly via **EVPN Type-3 IMET** routes (`PMSI Tunnel Attribute`). If Type-3 is filtered by a route-map or RT mismatch, `show nve peers` stays UP for other VNIs while BUM/ARP fails for that single L2VNI.' },
      { term: 'L3VNI `associate-vrf` & `ip forward` SVI Coupling', detail: 'An L3VNI never carries broadcast/BUM traffic (`Type-3` is not used for L3VNI), so `show nve vni` requires `Type: L3` with `associate-vrf` bound under `nve1` and a matching transit SVI (`interface Vlan<x>`, `vrf member <name>`, `ip forward`, `no ip redirects`). Omitting `ip forward` silently breaks Symmetric IRB.' }
    ],
    architectureDetails: [
      { term: 'Why VLAN State Controls NVE VNI Operational Status', title: 'Why VLAN State Controls NVE VNI Operational Status', detail: 'NX-OS binds each L2VNI directly to its local VLAN Bridge Domain. Creating `member vni 201020` under `nve1` without creating `vlan 1020` and `vn-segment 201020`—or leaving `vlan 1020` in `act/lshut`—forces `show nve vni 201020` to stay `Down`.' },
      { term: 'Single-VNI BUM Failure Under Ingress Replication', title: 'Single-VNI BUM Failure Under Ingress Replication', detail: 'When using BGP Ingress Replication, a missing `evpn` -> `vni 201020 l2` -> `rd auto` / `route-target both auto` stanza prevents Type-3 IMET generation. Consequently `show nve vni 201020` shows `Up`, yet `show nve replication-servers` or `show bgp l2vpn evpn route-type 3` shows zero remote VTEPs for that VNI.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never alter `vn-segment` on an existing live VLAN carrying active hosts: changing a VLAN-to-VNI mapping tears down the L2 bridge domain and flushes every MAC in that VLAN across the Leaf.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Capture `checkpoint pre-vni-repair` and verify the exact VLAN/VNI ID pair across all Leaves via `show nve vni` before adding `member vni` or `vni <l3vni> l3` stanzas, enabling instant `rollback running-config checkpoint pre-vni-repair` if needed.' }
    ],
    cliConfigs: [
      {
        title: 'Single L2VNI & L3VNI Instantiation Audit (Simulated evidence)',
        label: 'Single L2VNI & L3VNI Instantiation Audit (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
show nve peers
show nve vni
show nve vni 201020 detail
show vlan id 1020
show running-config vlan 1020
show bgp l2vpn evpn route-type 3 | include 201020
show ip interface Vlan3001`
      },
      {
        title: 'Clean L2VNI & L3VNI Repair Template on NX-OS 10.4(x) (Simulated evidence)',
        label: 'Clean L2VNI & L3VNI Repair Template on NX-OS 10.4(x) (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
checkpoint pre-vni-repair
vlan 1020
  vn-segment 201020
  no shutdown
interface Vlan3001
  description L3VNI Transit SVI for TENANT-A
  no shutdown
  vrf member TENANT-A
  ip forward
interface nve1
  member vni 201020
    suppress-arp
    ingress-replication protocol bgp
  member vni 50001 associate-vrf
evpn
  vni 201020 l2
    rd auto
    route-target import auto
    route-target export auto`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show nve vni` displays `201020` (`L2`, `Up`, `BGP` / `IR` or `mcast-group`) and `50001` (`L3`, `Up`, `TENANT-A`), while `show bgp l2vpn evpn route-type 3` lists valid Type-3 IMET entries from every participating remote VTEP.',
    comparisonTable: {
      title: 'Single-VNI Failure Signature Matrix (Peers UP, One VNI Broken)',
      headers: ['VNI Type', 'Observed State', 'Most Likely Missing Config', 'Authoritative Verification'],
      rows: [
        ['L2VNI', '`show nve vni` shows `Down`', 'VLAN missing, `shut`, or `vn-segment` omitted', '`show vlan id <vlan>` & `show running-config vlan <vlan>`'],
        ['L2VNI', '`Up` locally, BUM/ARP drops to remote Leaf', 'Type-3 IMET missing (`evpn vni <id> l2` or RT/IR missing)', '`show bgp l2vpn evpn route-type 3`'],
        ['L3VNI', '`show nve vni` missing `associate-vrf`', '`member vni <l3vni> associate-vrf` omitted under `nve1`', '`show nve vni` & `show running-config interface nve1`'],
        ['L3VNI', '`Up` in `nve1`, Symmetric IRB routing fails', 'Transit SVI missing `ip forward` or `vrf member`', '`show ip interface Vlan<l3>` & `show vrf <name>`']
      ]
    },
    troubleshooting: [
      {
        symptom: '`show nve peers` lists all remote VTEPs `UP`, yet `show nve vni` shows `201020` in `Down` state',
        causes: [
          '`vlan 1020` was not created in the VLAN database or lacks `vn-segment 201020`.',
          'Multicast-backed L2VNI has an invalid/unconfigured `mcast-group` or missing PIM on the Leaf.'
        ],
        resolution: [
          'Verify `show vlan id 1020` (`active`) and `show running-config vlan 1020` (`vn-segment 201020`).',
          'Confirm `member vni 201020` under `interface nve1` uses the fabric-standard `mcast-group` or `ingress-replication protocol bgp`.'
        ]
      },
      {
        symptom: 'L2VNI `201020` is `Up` on Leaf-1 and Leaf-2, yet broadcast ARP requests never reach Leaf-2 under Ingress Replication',
        causes: [
          'Leaf-2 omitted `evpn` -> `vni 201020 l2` (`rd`/`route-target`), so it never originated a Type-3 IMET route.',
          'An outbound/inbound BGP `route-map` on Spine RR or Leaf accidentally dropped Type-3 EVPN routes.'
        ],
        resolution: [
          'Check `show bgp l2vpn evpn route-type 3` on both Leaves to confirm each VTEP’s IMET route (`[3]:[0]:[32]:[<vtep>]`) is present and imported.',
          'Add the missing `evpn vni 201020 l2` stanza or permit Type-3 routes in the EVPN route-map.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Diagnosing a Single-VNI Blackout While NVE Peers Are Healthy',
      objectives: [
        'Trace a single L2VNI failure across VLAN DB, `nve1`, and EVPN Type-3 IMET tables',
        'Verify L3VNI `associate-vrf` and transit SVI `ip forward` bindings'
      ],
      steps: [
        'Run `show nve peers` and `show nve vni` to isolate the single `Down` or missing VNI.',
        'Cross-check `show vlan id <id>` and `show bgp l2vpn evpn route-type 3` for missing IMET announcements.',
        'Verify L3VNI SVI (`show ip interface Vlan<l3>`) confirms `ip forward` and matching `vrf member`.'
      ]
    },
    interviewQA: [
      { q: 'What does it mean when show nve peers shows all remote VTEPs UP, yet one L2VNI stays Down?', a: 'B1-B2: The shared VXLAN tunnel infrastructure works, but the local switch configuration for that one VLAN or VNI is incomplete. Senior Detail: `show nve peers` tracks remote VTEP reachability across active VNIs. A single L2VNI stays `Down` if its local VLAN is missing or shut, `vn-segment` is absent, no local edge port/SVI keeps the VLAN active, or its `mcast-group`/IR binding under `nve1` failed.', difficulty: 'Foundation' },
      { q: 'Why does an L2VNI using Ingress Replication fail ARP/broadcast delivery when EVPN Type-3 IMET is missing?', a: 'B1-B2: Without Type-3 routes, a switch has no list of which remote switches need copies of broadcast traffic. Senior Detail: Under `ingress-replication protocol bgp`, NX-OS builds the per-VNI head-end replication list exclusively from imported EVPN Route Type-3 IMET NLRIs (`PMSI Tunnel Attribute`). If `evpn vni <id> l2` is omitted or filtered, unicast MACs might still fail to resolve via ARP.', difficulty: 'Intermediate' },
      { q: 'What happens in Symmetric IRB if the L3VNI SVI exists in the right VRF but omits ip forward?', a: 'B1-B2: Inter-subnet VXLAN routing silently drops packets because the switch will not route decapsulated L3VNI frames. Senior Detail: The L3VNI transit SVI (`interface Vlan<x>`) has no IP address of its own—it relies on `ip forward` to enable IPv4/IPv6 forwarding and trigger System RMAC programming for `member vni <l3vni> associate-vrf`. Without `ip forward`, routed VXLAN packets fail lookup.', difficulty: 'Senior' },
      { q: 'Why can show nve vni show an L2VNI as Up on Leaf-1 even though Leaf-2 never receives BUM frames from Leaf-1?', a: 'B1-B2: Leaf-1 thinks its local VNI is active, but it has not learned Leaf-2 as a valid flood destination for that VNI. Senior Detail: Local `nve1` VNI state turns `Up` as soon as local VLAN, `vn-segment`, and `member vni` prerequisites pass. Actual BUM delivery still fails if Leaf-2’s Type-3 IMET route failed RT import on Leaf-1, or if multicast `mcast-group` IDs differ between Leaf-1 and Leaf-2.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS VXLAN BGP EVPN Configuration Guide 10.4(x)', url: REFS.nxVxlanEvpn104 },
      { label: 'RFC 7432 — BGP MPLS-Based Ethernet VPN (Route Type 3 IMET)', url: REFS.rfc7432 }
    ]
  });

  // =========================================================================
  // 4. evpn5d2b-ts-bgp-up-no-type2-unreachable
  // =========================================================================
  addTopic(cisco, CAT, SUB_TS, {
    id: 'evpn5d2b-ts-bgp-up-no-type2-unreachable',
    title: 'BGP EVPN Established Without Type-2 Routes or Type-2 Present Yet Endpoint Unreachable',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Resolve the two halves of EVPN Type-2 failures: BGP Established with zero Type-2 MAC/IP advertisements, and Type-2 present in BGP EVPN yet failing L2RIB/MAC/ARP/FIB reachability.',
    tags: ['Type-2', 'MAC/IP', 'L2RIB', 'Extended Community', 'BGP EVPN', 'NX-OS'],
    overview: 'Seeing `BGP state = Established` in `show bgp l2vpn evpn summary` often lulls engineers into assuming control-plane learning works. In reality, Type-2 MAC/IP troubleshooting splits into two distinct failure domains: **(A) Missing Type-2 generation/propagation**, where hosts are learned locally yet never appear on remote Leaves; and **(B) Type-2 present yet unreachable**, where `show bgp l2vpn evpn` displays the remote `[2]:...` route while traffic blackholes due to invalid BGP bestpath, missing Extended Communities, unimported Route Targets, or L2RIB-to-hardware drop.',
    keyConcepts: [
      { term: 'Half A: BGP Established, Zero Type-2 Advertisements', detail: 'Type-2 routes require `feature nv overlay`, `nv overlay evpn`, an active local MAC/ARP in a `vn-segment` VLAN, `evpn vni <l2vni> l2` with `rd`/`route-target`, and `send-community extended` on EVERY eBGP/iBGP hop (including Spine Route Reflectors). Missing `send-community extended` strips RTs/RMAC/Encap, causing silent rejection.' },
      { term: 'Half B: Type-2 Present in BGP Table, Endpoint Unreachable', detail: 'Inspect `show bgp l2vpn evpn <prefix>` carefully: check whether the route is marked `*>` (valid and best). If `*>` is missing (`inaccessible next-hop`), the remote VTEP `/32` is absent from the global underlay RIB. If `*>` is present yet absent from `show l2route evpn mac-ip all`, RT import or local L2VNI/L3VNI binding failed.' },
      { term: 'MAC-Only vs MAC+IP Type-2 & RMAC Adjacency', detail: 'L2 bridging needs only the MAC-only Type-2 route (`[2]:[0]:[0]:[48]:[MAC]:[0]:[0.0.0.0]`) imported into the L2VNI. Symmetric IRB L3 routing requires the **MAC+IP Type-2** route imported into the tenant VRF (matching the L3VNI Export RT) and carrying the remote VTEP’s **Router MAC (RMAC)** extended community.' }
    ],
    architectureDetails: [
      { term: 'The Spine Route Reflector `send-community extended` Trap', title: 'The Spine Route Reflector `send-community extended` Trap', detail: 'If Spine-1 RR omits `send-community extended` toward Leaf-2, Leaf-1’s Type-2 updates arrive at Spine-1 and get reflected without Route Targets, Encapsulation Type 8 (VXLAN), or RMAC communities—making Leaf-2 silently drop or refuse to import them.' },
      { term: 'Host Not Learned Locally = No Type-2 Origination', title: 'Host Not Learned Locally = No Type-2 Origination', detail: 'EVPN never invents Type-2 routes from static config alone: the source Leaf must first learn the host MAC in `show mac address-table` (and IP in `show ip arp` on the Anycast SVI for MAC+IP). If the server port is blocked by LACP/STP or the host is silent, zero Type-2 routes originate.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Adding `send-community extended` under an established BGP peer-template or neighbor does not retroactively pull previously stripped communities unless BGP Soft Reconfiguration / Route Refresh (`clear bgp l2vpn evpn * soft in`) runs; avoid hard `clear bgp *` resets.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Take `checkpoint pre-type2-policy` before adjusting `evpn vni`, `send-community extended`, or `route-map` policies. Validate one test host MAC/IP first and retain `rollback running-config checkpoint pre-type2-policy` for instant recovery.' }
    ],
    cliConfigs: [
      {
        title: 'Trace Type-2 Origination & Propagation Pipeline (MAC -> L2RIB -> BGP) (Simulated evidence)',
        label: 'Trace Type-2 Origination & Propagation Pipeline (MAC -> L2RIB -> BGP) (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
! On Source Leaf: confirm local MAC/ARP -> L2RIB -> BGP EVPN export
show mac address-table vlan 1010 | include aabb.cc00.1010
show ip arp vrf TENANT-A 10.20.10.50
show l2route evpn mac all | include aabb.cc00.1010
show l2route evpn mac-ip all | include 10.20.10.50
show bgp l2vpn evpn 10.20.10.50`
      },
      {
        title: 'On Remote Leaf: Verify Bestpath, Communities, RT Import & FIB (Simulated evidence)',
        label: 'On Remote Leaf: Verify Bestpath, Communities, RT Import & FIB (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
show bgp l2vpn evpn 10.20.10.50
! Confirm: "*>" bestpath, ExtCommunity RT, Encap:VXLAN, Router MAC, Next-Hop reachable
show ip route 10.10.1.11
show l2route evpn mac-ip all | include 10.20.10.50
show mac address-table vlan 1010 | include aabb.cc00.1010
show ip route 10.20.10.50/32 vrf TENANT-A
show forwarding ipv4 route 10.20.10.50/32 vrf TENANT-A`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): Source Leaf exports `[2]:[0]:[0]:[48]:[aabb.cc00.1010]:[32]:[10.20.10.50]` with `RT`, `Encap:VXLAN`, and `Router MAC`; Remote Leaf marks it `*>` bestpath, imports it into `l2route` and `TENANT-A` VRF RIB as a `/32` host route, and installs hardware forwarding adjacency.',
    comparisonTable: {
      title: 'Type-2 MAC/IP Failure Breakdown Across Control & Data Planes',
      headers: ['Observed Evidence', 'Exact Fault Location', 'Verification Clues', 'Correct Remediation'],
      rows: [
        ['Absent from Source `show mac address-table`', 'Host/Access Edge (L1–L4)', 'Port down, LACP suspend, silent host, wrong VLAN', 'Fix edge port/trunk or trigger host traffic/ARP'],
        ['In `mac address-table`, absent in `l2route`', 'Local EVPN/L2VNI config', 'Missing `evpn vni <id> l2` or `nv overlay evpn`', 'Configure `nv overlay evpn` & `evpn vni <id> l2`'],
        ['On Source BGP, stripped on Remote BGP', 'BGP Neighbor / Spine RR', 'Missing `send-community extended` on peer/RR', 'Add `send-community extended` + `soft in` refresh'],
        ['In Remote BGP without `*>` (`invalid`)', 'Underlay Next-Hop', 'Remote VTEP `/32` missing from global RIB', 'Advertise VTEP `loopback1 /32` in underlay'],
        ['`*>` in Remote BGP, missing in VRF/L2RIB', 'RT Import / L3VNI', 'RT mismatch or missing L3VNI `associate-vrf`', 'Align `route-target import` and L3VNI binding']
      ]
    },
    troubleshooting: [
      {
        symptom: 'BGP EVPN shows `Established` with 0 received prefixes on Leaf-2 while Leaf-1 has active local VMs',
        causes: [
          'Spine Route Reflector forgot `send-community extended` (or `send-community both`) under `address-family l2vpn evpn`.',
          'Leaf-1 omitted `evpn` -> `vni <l2vni> l2` -> `rd auto` / `route-target both auto`.'
        ],
        resolution: [
          'Run `show bgp l2vpn evpn` on Leaf-1 and Spine-1 to see where the Type-2 route stops or loses its Extended Communities.',
          'Add `send-community extended` on every EVPN neighbor/peer-template and execute `clear bgp l2vpn evpn * soft`.'
        ]
      },
      {
        symptom: '`show bgp l2vpn evpn` on Leaf-2 contains remote VM `10.20.10.50` (`[2]:...`), yet ping from Leaf-2 VM fails',
        causes: [
          'Route lacks `*>` bestpath because next-hop VTEP `10.10.1.11` is unreachable in Leaf-2’s global routing table.',
          'Route has `*>` for L2 bridging, yet lacks the Tenant VRF L3VNI Export RT or `Router MAC` needed for Symmetric IRB L3 routing.'
        ],
        resolution: [
          'Inspect `show bgp l2vpn evpn 10.20.10.50` for `inaccessible` next-hop and verify `show ip route 10.10.1.11`.',
          'Confirm both L2VNI RT (MAC) and L3VNI RT (IP `/32` host route) are imported cleanly into `l2route` and `show ip route vrf TENANT-A`.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: End-to-End Type-2 Pipeline Audit (MAC -> L2RIB -> BGP -> Remote FIB)',
      objectives: [
        'Locate where a Type-2 route stops between source MAC learning and remote VRF FIB installation',
        'Distinguish missing `send-community extended` from unresolvable VTEP next-hop failures'
      ],
      steps: [
        'Verify source host MAC (`show mac address-table`) and ARP (`show ip arp vrf`) on Leaf-1.',
        'Check `show l2route evpn mac-ip all` and `show bgp l2vpn evpn` on Leaf-1 and Spine-1 for `RT`, `Encap:VXLAN`, and `Router MAC`.',
        'On Leaf-2, confirm `*>` bestpath status, `show ip route <host>/32 vrf`, and `show forwarding ipv4 route`.'
      ]
    },
    interviewQA: [
      { q: 'What happens if send-community extended is omitted on a Spine Route Reflector for address-family l2vpn evpn?', a: 'B1-B2: The Spine drops the EVPN labels and tags that tell remote Leaves which VNI or VRF a route belongs to. Senior Detail: EVPN encodes Route Targets, Encapsulation Type 8 (VXLAN), Router MAC, and MAC Mobility sequence numbers inside BGP Extended Communities. Without `send-community extended` (or `both`), the RR strips those communities and remote Leaves cannot import the Type-2/3/5 routes.', difficulty: 'Foundation' },
      { q: 'If show bgp l2vpn evpn shows a remote Type-2 route without the *> bestpath marker, what is the top suspect?', a: 'B1-B2: The switch does not know how to reach the remote VTEP IP listed as the BGP next-hop. Senior Detail: BGP requires recursive reachability to the BGP Next-Hop (typically `loopback1` `/32` of the originating Leaf) in the global underlay RIB. If that `/32` route is missing or filtered, BGP marks the EVPN path invalid (no `>`), blocking L2RIB and FIB installation.', difficulty: 'Intermediate' },
      { q: 'How can a Type-2 MAC+IP route work for same-VLAN Layer 2 traffic yet fail for inter-VLAN Symmetric IRB traffic?', a: 'B1-B2: Bridging only needs the MAC tag, while routing needs the tenant VRF tag and Router MAC. Senior Detail: In NX-OS Symmetric IRB, a Type-2 MAC+IP route carries two Route Targets—the L2VNI RT and the L3VNI VRF Export RT—plus the remote VTEP’s Router MAC (RMAC). If the L3VNI RT mismatches or `ip forward` is missing on the L3VNI SVI, L2 bridging succeeds while inter-subnet L3 routing fails.', difficulty: 'Senior' },
      { q: 'Why might a host appear in show mac address-table on Leaf-1 yet still fail to generate a Type-2 MAC+IP route?', a: 'B1-B2: Layer 2 MAC learning alone does not tell EVPN the host IP address unless the switch also learns its ARP entry. Senior Detail: A MAC-only Type-2 route originates from L2 MAC learning (`l2fm`), whereas a MAC+IP Type-2 route requires an active ARP/ND entry on the local Anycast Gateway SVI (`ip arp` / `hmm`). Silent L2-only switches, missing Anycast SVI, or ARP mismatches suppress the IP `/32` advertisement.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS VXLAN BGP EVPN Configuration Guide 10.4(x)', url: REFS.nxVxlanEvpn104 },
      { label: 'RFC 8365 — A Network Virtualization Overlay Solution Using EVPN', url: REFS.rfc8365 }
    ]
  });

  // =========================================================================
  // 5. evpn5d2b-ts-type5-import-rt-mismatch
  // =========================================================================
  addTopic(cisco, CAT, SUB_TS, {
    id: 'evpn5d2b-ts-type5-import-rt-mismatch',
    title: 'Type-5 IP Prefix Advertised Cleanly Yet Missing from Tenant VRF RIB/FIB: RT Import & L3VNI Failures',
    level: 'Principal',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Diagnose why EVPN Route Type-5 IP prefixes appear cleanly in show bgp l2vpn evpn yet fail to enter the tenant VRF RIB/FIB due to Route-Target import mismatches, Multi-AS auto-RT traps, or missing L3VNI bindings.',
    tags: ['Type-5', 'Route-Target', 'Multi-AS', 'L3VNI', 'VRF RIB', 'NX-OS'],
    overview: 'EVPN **Route Type-5 (IP Prefix Route, RFC 9136)** advertises external subnets, default routes (`0.0.0.0/0`), and summarized tenant prefixes across a VXLAN fabric. A classic operational headache occurs when `show bgp l2vpn evpn route-type 5` on a Compute Leaf clearly shows the Border Leaf’s Type-5 prefix as `*>` bestpath, yet `show ip route vrf TENANT-A` is completely missing that prefix. Because Type-5 routes are imported exclusively into VRF IP routing tables via **L3VNI Route Targets** and resolved via **L3VNI RMAC/overlay nexthops**, any RT mismatch, Multi-AS `auto` RT discrepancy, or missing `advertise l2vpn evpn` / `associate-vrf` breaks VRF RIB installation.',
    keyConcepts: [
      { term: 'The Multi-AS eBGP `route-target both auto evpn` Trap', detail: 'On NX-OS, `route-target both auto evpn` constructs the RT as `<BGP_ASN>:<L3VNI>`. In a **Multi-AS eBGP** overlay where Border Leaf-1 runs `AS 65199` and Compute Leaf-1 runs `AS 65101`, `auto` generates `65199:50001` on Border and `65101:50001` on Compute—guaranteeing Type-5 import failure unless explicit matching RTs (e.g., `65000:50001`) are configured.' },
      { term: 'Mandatory BGP VRF `advertise l2vpn evpn` & `retain route-target all`', detail: 'Border Leafs must configure `advertise l2vpn evpn` inside `router bgp -> vrf <name> -> address-family ipv4 unicast` to convert VRF IPv4 routes into EVPN Type-5. Meanwhile, eBGP Spine switches that do not host tenant VRFs need `retain route-target all` under `address-family l2vpn evpn` or they drop incoming Type-5/Type-2 routes!' },
      { term: 'L3VNI `vni <l3vni>` VRF Binding & Transit SVI Dependency', detail: 'Even with matching RTs, a Compute Leaf cannot install a Type-5 route into its VRF RIB/FIB unless `vrf context TENANT-A` defines `vni 50001`, `nve1` defines `member vni 50001 associate-vrf`, and the L3VNI SVI has `vrf member TENANT-A` + `ip forward`.' }
    ],
    architectureDetails: [
      { term: 'eBGP Spine `retain route-target all` Silent Drop', title: 'eBGP Spine `retain route-target all` Silent Drop', detail: 'Standard BGP discards VPN/EVPN routes whose Route Targets match no local VRF (`Automatic Route Filtering`). Because Spine switches are pure underlay/EVPN transit nodes without tenant VRFs, omitting `retain route-target all` on an eBGP Spine causes it to silently reject every Type-5 route from Border Leafs.' },
      { term: 'Type-5 Gateway IP vs Router MAC Encapsulation', title: 'Type-5 Gateway IP vs Router MAC Encapsulation', detail: 'In Symmetric IRB, NX-OS sets the Type-5 Gateway IP to `0.0.0.0`, the BGP Next-Hop to the Border Leaf VTEP `/32`, the L3VNI label to `50001`, and attaches the Border Leaf’s System **Router MAC** extended community. If a policy strips RMAC or modifies next-hop on Spine (`next-hop-unchanged` missing in eBGP), VRF RIB or FIB installation fails.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never change explicit `route-target` values inside a live production VRF during business hours without checking every Leaf and Border Leaf first; mismatched mid-change RTs drop external `0.0.0.0/0` default routes across half the fabric.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Snapshot `checkpoint pre-rt-fix` on Border and Compute Leaves before replacing `auto` RTs with explicit `AS:L3VNI` RTs or adding `retain route-target all` on Spines. Keep `rollback running-config checkpoint pre-rt-fix` ready to restore prior routing immediately.' }
    ],
    cliConfigs: [
      {
        title: 'Diagnose Type-5 Present in EVPN Table Yet Missing in Tenant VRF RIB (Simulated evidence)',
        label: 'Diagnose Type-5 Present in EVPN Table Yet Missing in Tenant VRF RIB (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
show bgp l2vpn evpn route-type 5
show bgp l2vpn evpn 0.0.0.0/0
! Inspect Extended Community RT (e.g. RT:65199:50001) vs local VRF import RT:
show running-config vrf TENANT-A
show ip route 0.0.0.0/0 vrf TENANT-A
show bgp vrf TENANT-A ipv4 unicast
show nve vni 50001`
      },
      {
        title: 'Explicit Multi-AS Route-Target & eBGP Spine Retention Fix (Simulated evidence)',
        label: 'Explicit Multi-AS Route-Target & eBGP Spine Retention Fix (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
! On Compute Leaf & Border Leaf (consistent explicit RT across different ASNs):
checkpoint pre-rt-fix
vrf context TENANT-A
  vni 50001
  rd auto
  address-family ipv4 unicast
    route-target import 65000:50001 evpn
    route-target export 65000:50001 evpn
! On eBGP Spine (transit EVPN without local VRFs):
router bgp 65000
  address-family l2vpn evpn
    retain route-target all`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show bgp l2vpn evpn 0.0.0.0/0` displays `Extcommunity: RT:65000:50001 ENCAP:8 Router MAC:...`, `show ip route 0.0.0.0/0 vrf TENANT-A` installs the Border VTEP `/32` via `Vlan3001` (`segid: 50001`), and hardware FIB programming succeeds.',
    comparisonTable: {
      title: 'Why Type-5 Exists in BGP EVPN Yet Fails in VRF RIB / FIB',
      headers: ['Symptom', 'Root Cause', 'Key Clue in CLI', 'Remediation'],
      rows: [
        ['Type-5 on Border, absent on eBGP Spine/Leaf', 'Missing `retain route-target all` on eBGP Spine', '0 prefixes in `show bgp l2vpn evpn` on Spine', 'Configure `retain route-target all` on Spine'],
        ['Type-5 in Leaf EVPN table, absent in VRF RIB', 'Multi-AS `auto` RT mismatch (`65199:50001` vs `65101:50001`)', 'Compare `RT:` in `show bgp l2vpn evpn` vs `show run vrf`', 'Use explicit identical `route-target` (`65000:50001 evpn`)'],
        ['VRF RIB has route, ASIC/ping drops', 'Missing `member vni 50001 associate-vrf` or SVI `ip forward`', '`show nve vni` missing L3VNI or SVI down', 'Bind `associate-vrf` and `ip forward` on L3VNI SVI'],
        ['Border Leaf never originates Type-5', 'Missing `advertise l2vpn evpn` under BGP VRF', '`show bgp vrf TENANT-A` has route, `l2vpn evpn` lacks it', 'Add `advertise l2vpn evpn` in BGP VRF AF']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Compute Leaf shows `0.0.0.0/0` in `show bgp l2vpn evpn route-type 5`, yet `show ip route vrf TENANT-A` has no default route',
        causes: [
          'Multi-AS eBGP fabric configured `route-target both auto evpn`, causing Border Leaf (`AS 65199`) and Compute Leaf (`AS 65101`) to derive incompatible RTs.',
          'Inbound `route-map` or missing `vni 50001` inside `vrf context TENANT-A` blocked VRF RIB import.'
        ],
        resolution: [
          'Compare `Extcommunity: RT:...` in `show bgp l2vpn evpn 0.0.0.0/0` against `route-target import` in `show running-config vrf TENANT-A`.',
          'Standardize explicit `route-target import/export 65000:50001 evpn` across all Leaves and Border Leafs.'
        ]
      },
      {
        symptom: 'Border Leaf originates Type-5 external routes locally, yet Compute Leaves never receive them via eBGP Spines',
        causes: [
          'eBGP Spines lack `retain route-target all` under `address-family l2vpn evpn` and drop routes with unknown RTs.',
          'eBGP Spines rewrote BGP Next-Hop to Spine IP instead of preserving Border Leaf VTEP `/32` (`next-hop-unchanged` missing).'
        ],
        resolution: [
          'Verify `show bgp l2vpn evpn` on the Spine; if empty, add `retain route-target all` under `address-family l2vpn evpn`.',
          'Ensure `next-hop-unchanged` is applied toward all EVPN neighbors on eBGP Spines.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Resolving Multi-AS Type-5 RT Import & Spine Retention Failures',
      objectives: [
        'Inspect Type-5 Extended Community RTs against local VRF import policy',
        'Verify eBGP Spine `retain route-target all` and `next-hop-unchanged` operation'
      ],
      steps: [
        'Examine `show bgp l2vpn evpn route-type 5` on Border Leaf, Spine, and Compute Leaf.',
        'Compare the advertised `RT:<asn>:<l3vni>` against `show running-config vrf TENANT-A`.',
        'Replace `auto` RT with explicit `65000:50001 evpn` and confirm `0.0.0.0/0` enters `show ip route vrf TENANT-A` with `segid: 50001`.'
      ]
    },
    interviewQA: [
      { q: 'Why does route-target both auto evpn break Type-5 import in a Multi-AS eBGP EVPN fabric?', a: 'B1-B2: Because `auto` uses each switch’s own BGP AS number, switches in different ASNs generate different tags and refuse to import each other’s routes. Senior Detail: NX-OS derives `auto` RTs as `<Local_ASN>:<VNI>`. In a Multi-AS design where each Leaf/Border uses a unique ASN, Border exports `65199:50001` while Compute imports `65101:50001`. Explicit common RTs (such as `65000:50001`) are mandatory.', difficulty: 'Foundation' },
      { q: 'Why must eBGP Spine switches configure retain route-target all even though they carry zero tenant VRFs?', a: 'B1-B2: Without it, a BGP switch that has no matching local VRFs automatically throws away EVPN routes instead of forwarding them. Senior Detail: BGP Automatic Route Filtering drops VPN/EVPN routes when no local VRF imports their Route Targets. Because Spine switches stay tenant-stateless, `retain route-target all` under `address-family l2vpn evpn` instructs the Spine to keep and reflect/advertise all EVPN NLRIs.', difficulty: 'Intermediate' },
      { q: 'If a Compute Leaf receives a valid *> Type-5 route in show bgp l2vpn evpn, what else can prevent it from entering show ip route vrf?', a: 'B1-B2: The VRF either lacks matching import Route Targets, lacks the L3VNI binding, or its L3VNI transit SVI is broken. Senior Detail: VRF RIB import requires matching `route-target import <x:y> evpn`, `vni <l3vni>` defined inside `vrf context`, `member vni <l3vni> associate-vrf` active on `nve1`, and an operational L3VNI SVI (`vrf member`, `ip forward`). Missing any link blocks VRF installation.', difficulty: 'Senior' },
      { q: 'What happens if an eBGP Spine forgets next-hop-unchanged when reflecting or advertising Type-5 routes to Compute Leaves?', a: 'B1-B2: The Compute Leaf tries to build a VXLAN tunnel to the Spine instead of the Border Leaf, breaking the data plane. Senior Detail: eBGP defaults to `next-hop-self`, overwriting the Border Leaf VTEP `/32` with the Spine’s peering IP and stripping or invalidating the VTEP encapsulation path—whereas Spine switches have no NVE interface and cannot terminate VXLAN.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'RFC 9136 — IP Prefix Advertisement in Ethernet VPN (EVPN Type-5)', url: REFS.rfc9136 },
      { label: 'Cisco Nexus 9000 NX-OS VXLAN BGP EVPN Configuration Guide 10.4(x)', url: REFS.nxVxlanEvpn104 }
    ]
  });

  // =========================================================================
  // 6. evpn5d2b-ts-silent-host-arp-stale
  // =========================================================================
  addTopic(cisco, CAT, SUB_TS, {
    id: 'evpn5d2b-ts-silent-host-arp-stale',
    title: 'Silent Host Reachability, Inconsistent Suppress-ARP Caches, Stale MAC/ARP & Duplicate Freeze',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Diagnose silent host drops, inconsistent distributed ARP suppression caches, stale remote MAC/ARP entries after live VM migrations, and EVPN duplicate-MAC freeze conditions on NX-OS 10.4(x).',
    tags: ['Silent Host', 'Suppress-ARP', 'MAC Mobility', 'Duplicate Freeze', 'ARP', 'NX-OS'],
    overview: 'Even when underlay, NVE, and BGP EVPN are 100% healthy, endpoint reachability breaks around **ARP and MAC lifecycle edge cases**. Three chronic production culprits stand out: **(1) Silent hosts** (IPMI/iLO controllers, passive standby firewall/DB nodes, bare-metal blades) that stay quiet until spoken to; **(2) `suppress-arp` cache skew**, where a remote Leaf answers ARP locally with stale data or fails to glean an entry; and **(3) VM migration / MAC Mobility duplicate freeze**, where rapid back-and-forth MAC moves (active-active NIC teaming misconfiguration or L2 edge loop) exceed NX-OS move thresholds and freeze the MAC across the fabric.',
    keyConcepts: [
      { term: 'Silent Host Discovery & Gleaning Behavior', detail: 'If a silent host never sends GARP or traffic after boot, its local Leaf learns neither its MAC nor its IP—meaning zero Type-2 routes exist in EVPN. When a remote client sends traffic first, the destination Leaf must ARP/glean the silent host locally (and flood ARP across the L2VNI if `suppress-arp` misses).' },
      { term: 'Distributed ARP Suppression (`suppress-arp`) Cache Mechanics', detail: 'With `suppress-arp` enabled under `member vni <l2vni>`, a Leaf intercepts broadcast ARP requests (`arp-ether` ACL in TCAM) and replies locally using its L2RIB/ARP cache without flooding the fabric. If a host changes IP or migrates without GARP, or if `hardware access-list tcam region arp-ether` was not carved before enabling `suppress-arp`, ARP silently breaks.' },
      { term: 'MAC Mobility Sequence Numbers & Duplicate-MAC Freeze', detail: 'RFC 7432 increments the EVPN **MAC Mobility Extended Community sequence number** on each VM move so stale lower-sequence paths yield immediately. If a MAC flips between two VTEPs repeatedly within the detection window (default 5 moves in 180 seconds on NX-OS), NX-OS flags the MAC as `duplicate` / `frozen` and stops updating remote VTEPs until cleared or stabilized.' }
    ],
    architectureDetails: [
      { term: 'TCAM Carving Prerequisite for `suppress-arp`', title: 'TCAM Carving Prerequisite for `suppress-arp`', detail: 'On Nexus 9300-EX/FX/FX2/FX3/GX platforms, ARP suppression requires a non-zero `arp-ether` TCAM region (`hardware access-list tcam region arp-ether 256 double-wide`). Without it, NX-OS either rejects `suppress-arp` or falls back inconsistently across Leaves.' },
      { term: 'Stale MAC/ARP After Non-GARP VM Migration', title: 'Stale MAC/ARP After Non-GARP VM Migration', detail: 'If a VM moves from Leaf-1 to Leaf-2 without emitting RARP/GARP (or if a passive cluster VIP fails over quietly), Leaf-1 continues advertising the old Type-2 until its local MAC aging timer (default 1800s vs ARP 1500s) expires—causing asymmetric blackholing unless active probe/GARP triggers re-learning.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never disable `dup-host-mac-detection` permanently as a workaround for a real Layer 2 edge loop or misconfigured active-active server bond: disabling duplicate detection turns a contained MAC freeze into a fabric-wide control-plane CPU and Type-2 storm.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Before toggling `suppress-arp` or `mac-address-table aging-time` on a live L2VNI, verify TCAM utilization (`show hardware access-list tcam region`) and take `checkpoint pre-arp-fix`. If toggling `no suppress-arp` increases BUM load unexpectedly, `rollback running-config checkpoint pre-arp-fix` restores prior behavior immediately.' }
    ],
    cliConfigs: [
      {
        title: 'Inspect Suppress-ARP Cache, TCAM Region & Silent Host State (Simulated evidence)',
        label: 'Inspect Suppress-ARP Cache, TCAM Region & Silent Host State (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
show hardware access-list tcam region | include arp-ether
show ip arp suppression-cache vlan 1010
show ip arp vrf TENANT-A 10.20.10.99
show l2route evpn mac-ip all | include 10.20.10.99
show system internal l2fm l2dbg macdb address aabb.cc00.1099 vlan 1010`
      },
      {
        title: 'Detect Duplicate-MAC Freeze & Stale Mobility Sequence Numbers (Simulated evidence)',
        label: 'Detect Duplicate-MAC Freeze & Stale Mobility Sequence Numbers (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
show l2route evpn mac all | include duplicate
show l2route topology detail
show bgp l2vpn evpn aabb.cc00.1099
show mac address-table notification mac-move
show logging logfile | include "DUP_MAC|MAC_MOVE|L2FM"`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show ip arp suppression-cache vlan 1010` matches `show l2route evpn mac-ip all` with identical VTEP next-hops, `arp-ether` TCAM is carved (`256`), and `show l2route evpn mac all` shows zero `duplicate` / frozen entries.',
    comparisonTable: {
      title: 'Silent Host, Suppress-ARP & MAC Mobility Anomaly Matrix',
      headers: ['Fault Pattern', 'Root Cause', 'Diagnostic Command', 'Targeted Fix'],
      rows: [
        ['Silent host unreachable on first ping', 'Host never transmitted; no Type-2 exists in EVPN', '`show ip arp` & `show mac address-table` on dest Leaf', 'Send L2/L3 traffic from Leaf SVI (`ping <host> vrf`) or enable host GARP'],
        ['`suppress-arp` replies with old MAC', 'Stale suppression cache after non-GARP failover', '`show ip arp suppression-cache vlan <id>`', 'Clear stale entry or force GARP from new active host'],
        ['ARP breaks when `suppress-arp` turned on', '`arp-ether` TCAM region set to 0', '`show hardware access-list tcam region`', 'Carve `arp-ether 256` (requires reload) or temporarily `no suppress-arp`'],
        ['MAC frozen (`duplicate` flag)', '5+ MAC moves in 180s (server NIC bond or L2 loop)', '`show l2route evpn mac all` & `show logging`', 'Fix server LACP/active-standby teaming, then `clear l2route ...` / unfreeze']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Newly migrated VM or passive failover VIP drops traffic for minutes until manually pinged from its default gateway Leaf',
        causes: [
          'Host failed to emit GARP/RARP on migration, leaving the old Leaf’s Type-2 route and `suppress-arp` cache active.',
          'Silent host never initiated outbound packets after boot, so the fabric had zero MAC/IP Type-2 state.'
        ],
        resolution: [
          'Inspect `show ip arp suppression-cache vlan 1010` and `show l2route evpn mac-ip all` across both Leaves to spot the stale VTEP pointer.',
          'Configure periodic GARP/keepalive on cluster VIPs/silent appliances and ensure `arp-ether` TCAM + host-reachability timers match operational SLAs.'
        ]
      },
      {
        symptom: 'VM traffic stops intermittently across the fabric and `show logging` reports duplicate MAC freeze events',
        causes: [
          'Dual-homed server uses `balance-rr` or misconfigured active-active NIC teaming across two standalone Leaves without vPC.',
          'An accidental downstream L2 loop bounces frames with the same source MAC across two Leaves, tripping NX-OS duplicate detection.'
        ],
        resolution: [
          'Check `show l2route evpn mac all` for `duplicate` flags and inspect `show mac address-table notification mac-move` to identify the two flipping ports.',
          'Enforce LACP (`802.3ad`) on a proper vPC pair or switch the server to active-backup teaming, then clear the duplicate state.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Auditing Suppress-ARP Cache Skew & Duplicate MAC Freeze Events',
      objectives: [
        'Compare `show ip arp suppression-cache` entries against `show l2route evpn mac-ip all`',
        'Identify and resolve a MAC Mobility duplicate-freeze trigger without disabling fabric loop protection'
      ],
      steps: [
        'Check `show hardware access-list tcam region` to verify `arp-ether` allocation before trusting `suppress-arp`.',
        'Compare `show ip arp suppression-cache vlan 1010` on Leaf-1 and Leaf-2 against `show bgp l2vpn evpn` sequence numbers.',
        'Simulate a rapid MAC flip across two ports, observe the `duplicate` flag in `show l2route evpn mac all`, and remediate the port-channel.'
      ]
    },
    interviewQA: [
      { q: 'Why can a silent host on a VXLAN EVPN Leaf be unreachable from remote Leaves until pinged locally from its Leaf SVI?', a: 'B1-B2: Because the silent host never talks first, its local Leaf never learns its MAC or IP to advertise into BGP EVPN. Senior Detail: EVPN Type-2 routes originate only after the local Leaf learns the MAC (`l2fm`) and IP (`arp`/`hmm`). While an ARP request from a remote host should flood via Type-3 IMET when `suppress-arp` misses, asymmetric routing or firewall/non-ARP silent IP flows fail until the local Leaf actively ARPs and learns the host.', difficulty: 'Foundation' },
      { q: 'What prerequisite on Nexus 9300 switches is required before enabling suppress-arp on an L2VNI?', a: 'B1-B2: The switch must reserve hardware TCAM memory for ARP inspection rules first. Senior Detail: Distributed ARP suppression intercepts broadcast ARP frames in hardware using the `arp-ether` TCAM region (`hardware access-list tcam region arp-ether 256 double-wide`). If that region is zero, TCAM programming fails or requires a switch reload after carving.', difficulty: 'Intermediate' },
      { q: 'How does BGP EVPN resolve stale MAC/ARP entries immediately during a normal live vMotion?', a: 'B1-B2: The new switch stamps the route with a higher sequence number so every other switch replaces the old path right away. Senior Detail: Under RFC 7432, the destination Leaf learns the migrated MAC (typically via RARP/GARP emitted by the hypervisor), increments the MAC Mobility Extended Community sequence number (`seq: 1 -> 2`), and advertises the higher-sequence Type-2 route so the old Leaf withdraws its stale entry.', difficulty: 'Senior' },
      { q: 'When NX-OS freezes a MAC address as duplicate in EVPN, why should you fix the server/edge instead of disabling duplicate detection?', a: 'B1-B2: The freeze is protecting the network from a real loop or broken server NIC teaming that would otherwise flood BGP updates everywhere. Senior Detail: Rapidly alternating Type-2 updates across VTEPs consume BGP/L2RIB CPU and destabilize hardware MAC tables fabric-wide. Duplicate-MAC detection (default 5 moves in 180s) quarantines the flapping MAC so you can fix the missing vPC/LACP bond or downstream L2 loop safely.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS VXLAN Configuration Guide 10.4(x) — ARP Suppression & Mobility', url: REFS.nxVxlanBook104 },
      { label: 'RFC 7432 — BGP MPLS-Based Ethernet VPN (MAC Mobility)', url: REFS.rfc7432 }
    ]
  });

  // =========================================================================
  // 7. evpn5d2b-ts-mtu-pmtud-defective-ecmp
  // =========================================================================
  addTopic(cisco, CAT, SUB_TS, {
    id: 'evpn5d2b-ts-mtu-pmtud-defective-ecmp',
    title: 'Small Packets Pass While Large Flows Drop: Asymmetric VXLAN MTU, PMTUD Gaps & Defective ECMP Paths',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Diagnose partial data-plane blackholes where 64-byte pings pass while TLS/SMB/DB transfers hang due to VXLAN 50–54 byte encapsulation MTU gaps, broken PMTUD, or a single defective Spine ECMP uplink.',
    tags: ['MTU', 'PMTUD', 'ECMP', 'Hash Polarization', 'VXLAN Overhead', 'NX-OS'],
    overview: 'One of the most deceptive production faults in VXLAN fabrics is **selective large-packet loss**: SSH prompts, ICMP `ping`, and BGP keepalives succeed 100%, while TLS handshakes, database queries, iSCSI, or NFS transfers stall. Two distinct mechanisms cause this signature: **(1) Asymmetric MTU / PMTUD blind spots**, where the 50-byte (or 54-byte with 802.1Q) VXLAN outer header pushes a standard 1500-byte inner frame to **1550/1554 bytes**, silently dropping on any Spine/Leaf link left at 1500B because VTEPs set `DF=1` and inner hosts never receive outer ICMP `Fragmentation Needed`; and **(2) Single defective Spine ECMP path**, where 1 out of 4 Spine links suffers FCS/CRC errors, optical attenuation, or mismatched MTU, dropping only flows hashing onto that specific 5-tuple / outer UDP source port.',
    keyConcepts: [
      { term: 'Exact VXLAN Encapsulation Overhead & Minimum Underlay MTU', detail: 'RFC 7348 adds 14B Outer Eth + 20B Outer IPv4 + 8B Outer UDP + 8B VXLAN = **50 bytes** (54B with outer dot1q). Supporting standard 1500B inner payloads requires >= 1550B/1554B underlay MTU; supporting 9000B inner jumbo frames requires **9216B** across every Leaf uplink, Spine port, and vPC peer-link.' },
      { term: 'Why PMTUD Fails Across VXLAN Tunnels', detail: 'Nexus 9000 VTEPs encapsulate outer IPv4 packets with `DF=1` (Don’t Fragment) and never fragment VXLAN frames in hardware. If a Spine drops an oversized outer packet, the Spine sends ICMP Type 3 Code 4 back to the **encapsulating Leaf VTEP (`loopback1`)**, NOT to the tenant VM—leaving the VM’s TCP stack oblivious and hung in `TCP Retransmission`.' },
      { term: 'Single Defective Spine ECMP Link & Flow Polarization', detail: 'Because VXLAN hashes the inner 5-tuple into the outer UDP source port (`49152–65535`), every packet of a given TCP flow follows the **same single Spine uplink**. Standard `ping` might hash to healthy Spine-1 while production HTTPS hashes to degraded Spine-3—producing 0% loss in basic tests and 100% hang for certain users.' }
    ],
    architectureDetails: [
      { term: 'Global `system jumbomtu 9216` vs Explicit L3 `mtu 9216`', title: 'Global `system jumbomtu 9216` vs Explicit L3 `mtu 9216`', detail: 'On NX-OS, `system jumbomtu 9216` governs L2 switchports only; L3 routed Spine-Leaf ports (`no switchport`) default to `mtu 1500` unless explicitly configured with `mtu 9216` (and tenant SVIs configured consistently). One Spine port left at default 1500 drops 25% of all large tenant flows in a 4-Spine fabric!' },
      { term: 'Using `show forwarding` / `ethanalyzer` / Per-Source-Port Probes', title: 'Using `show forwarding` / `ethanalyzer` / Per-Source-Port Probes', detail: 'To test every ECMP path deterministically without waiting on random hashes, run `ping <remote-vtep> source loopback1 df-bit packet-size 9188` across individual P2P Spine links first (`ping <spine-p2p> df-bit packet-size 9188`) and inspect `show interface counters errors` plus DOM Rx/Tx power on every Spine uplink.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never adjust `mtu 9216` on a live Spine-Leaf OSPF/IS-IS link without verifying the peer side matches or draining the link first: changing MTU mid-flight triggers OSPF `EXSTART` adjacency resets or IS-IS IIH blackholing.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'When isolating a suspected defective Spine link, drain it gracefully first (`ip ospf cost 65535` or BGP `shutdown` / `graceful-shutdown`) rather than yanking fibers, capture `checkpoint pre-mtu-fix`, and verify remaining Spines absorb load cleanly before repairing MTU or replacing the optic.' }
    ],
    cliConfigs: [
      {
        title: 'Per-Link Jumbo DF-Bit Probe & Spine ECMP Error Audit (Simulated evidence)',
        label: 'Per-Link Jumbo DF-Bit Probe & Spine ECMP Error Audit (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
! Verify explicit MTU on all L3 Spine-Leaf uplinks and SVIs
show interface Ethernet1/49-52 | include "Ethernet|MTU"
show interface Vlan1010 | include "Vlan|MTU"
! Check physical CRC/FCS/RxPower on every ECMP Spine uplink
show interface Ethernet1/49-52 counters errors
show interface Ethernet1/49-52 transceiver details
! Sweep each P2P Spine link individually (9188 + 20 IP + 8 ICMP = 9216B)
ping 10.10.1.0 df-bit packet-size 9188
ping 10.10.2.0 df-bit packet-size 9188`
      },
      {
        title: 'Consistent L3 MTU 9216 & Resilient ECMP Verification (Simulated evidence)',
        label: 'Consistent L3 MTU 9216 & Resilient ECMP Verification (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
show running-config | include "jumbomtu|load-sharing|resilient"
! Expected on Spine-Leaf P2P interfaces:
! interface Ethernet1/49
!   no switchport
!   mtu 9216
! Expected global underlay hashing:
! ip load-sharing address source-destination port-included universal-id 1
! hardware ecmp resilient`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): Every Spine-Leaf P2P uplink reports `MTU 9216 bytes`, `0` CRC/FCS/input errors, healthy optical Rx power (`>-8 dBm`), and `ping <p2p-peer> df-bit packet-size 9188` succeeds with `0% packet loss` across all Spine planes.',
    comparisonTable: {
      title: 'MTU & Defective ECMP Symptom Differentiator',
      headers: ['Symptom Signature', 'Likely Defect', 'Fastest Isolation Test', 'Remediation'],
      rows: [
        ['100% of >1450B tenant flows hang; 64B ping passes', 'All Spine/Leaf L3 ports left at `mtu 1500`', '`ping <vtep> df-bit packet-size 1550` fails', 'Configure `mtu 9216` symmetrically on all Leaf/Spine links'],
        ['~25% of large flows stall (1 of 4 Spines bad)', 'Single Spine uplink at `mtu 1500` or optic CRC', 'Per-Spine P2P `ping df-bit 9188` + `counters errors`', 'Drain defective Spine link, align MTU or swap SFP/QSFP'],
        ['Only specific tenant TCP apps stall at ~1450B', 'Inner VM MTU 1500 vs external FW/WAN 1400B + PMTUD blocked', 'Test `ping -M do -s 1472` vs `1372` from VM', 'Fix ICMP Type 3 Code 4 ACLs or tune TCP MSS clamping'],
        ['Bursty drops on 1 Spine link during Elephant flows', 'ECMP hash polarization / missing L4 port entropy', '`show interface Eth1/49-52 counters brief`', 'Enable `source-destination port-included` + unique Spine/Leaf seed']
      ]
    },
    troubleshooting: [
      {
        symptom: '64-byte ICMP pings pass between all VMs, while HTTPS/TLS and database connections hang intermittently (~25% of sessions)',
        causes: [
          'One of four Spine uplinks (e.g., Spine-3 `Ethernet1/51`) was replaced or defaulted to `mtu 1500` while the other three run `mtu 9216`.',
          'Flows whose inner 5-tuple hashes to Spine-3 pass small TCP SYN/ACK packets and drop 1550-byte TLS ServerHello/data frames.'
        ],
        resolution: [
          'Run `show interface Ethernet1/49-52 | include MTU` and test each P2P Spine link directly with `ping <p2p> df-bit packet-size 9188`.',
          'Drain the mismatched link, set `mtu 9216` on both Leaf and Spine sides, and confirm OSPF/IS-IS adjacency and jumbo sweep pass.'
        ]
      },
      {
        symptom: 'All Spine uplinks show `MTU 9216`, yet ~25% of tenant flows suffer random TCP retransmissions and slow throughput',
        causes: [
          'A dirty fiber or failing QSFP28 transceiver on one ECMP Spine link introduces intermittent FCS/CRC bit errors without bringing the link down.',
          'Because VXLAN preserves per-flow ECMP pinning, affected flows stick to the degraded link.'
        ],
        resolution: [
          'Inspect `show interface counters errors` and `show interface transceiver details` across every Spine-Leaf link to locate rising `CRC` / `in-err` counters or low Rx power.',
          'Gracefully drain traffic off the degraded link (`ip ospf cost 65535` or `shutdown`) and clean/replace the optic and patch cable.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Catching a Single Defective Spine ECMP Link & Asymmetric VXLAN MTU Gap',
      objectives: [
        'Verify end-to-end 9216-byte L3 MTU across every Spine-Leaf path',
        'Isolate a single degraded ECMP path using per-link DF-bit sweeps and interface error counters'
      ],
      steps: [
        'Run `show interface Ethernet1/49-52 | include MTU` and `counters errors` on both Leaves and Spines.',
        'Execute `ping <spine-p2p> df-bit packet-size 9188` individually toward each Spine neighbor.',
        'Contrast a healthy 4-Spine ECMP table against a degraded link and verify graceful OSPF/BGP drain before optical repair.'
      ]
    },
    interviewQA: [
      { q: 'Why do small 64-byte pings pass through a VXLAN fabric while large HTTPS or database transfers hang?', a: 'B1-B2: Small packets fit inside a 1500-byte link even with VXLAN headers added, whereas full-size 1500-byte packets grow too large and get dropped. Senior Detail: RFC 7348 adds 50 bytes (54 with dot1q) to every inner Ethernet frame, turning a 1500B VM packet into 1550B. Because Nexus VTEPs set `DF=1` and do not fragment VXLAN packets, any Spine/Leaf link left at `mtu 1500` silently drops large packets while passing 64B pings.', difficulty: 'Foundation' },
      { q: 'Why does standard Path MTU Discovery (PMTUD) fail to save tenant VMs when an underlay Spine drops oversized VXLAN packets?', a: 'B1-B2: The Spine sends the error message back to the Leaf switch IP, not to the VM that sent the original packet. Senior Detail: When an underlay router drops a 1550B outer VXLAN packet (`DF=1`), it returns ICMP Type 3 Code 4 (Fragmentation Needed) to the outer source IP—the Leaf VTEP `loopback1`. The Leaf does not translate that outer ICMP error into the inner tenant VRF, leaving the VM’s TCP stack stuck retransmitting 1500B segments.', difficulty: 'Intermediate' },
      { q: 'How can a single broken fiber or mismatched MTU on just 1 of 4 Spines cause only some VM flows to fail?', a: 'B1-B2: VXLAN hashes each conversation onto one specific Spine path, so only flows landing on the bad Spine break. Senior Detail: Leaf VTEPs hash the inner 5-tuple into the outer UDP source port (`49152–65535`), pinning each TCP session deterministically to one Spine uplink to avoid out-of-order delivery. If 1 of 4 Spine links has `mtu 1500` or CRC errors, 25% of sessions fail completely while basic ICMP pings on another hash bucket appear clean.', difficulty: 'Senior' },
      { q: 'What is the operational danger of configuring system jumbomtu 9216 on NX-OS and assuming Spine-Leaf links now support Jumbo frames?', a: 'B1-B2: `system jumbomtu` only changes Layer 2 switchports; routed Layer 3 Spine-Leaf links stay at 1500 bytes unless configured individually. Senior Detail: Spine-Leaf underlay links use `no switchport` (routed L3 interfaces), which ignore `system jumbomtu` and default to `mtu 1500`. Operators must explicitly configure `mtu 9216` on every routed uplink and verify OSPF/IS-IS adjacency (`ip ospf mtu-ignore` must NEVER be used to mask mismatches).', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 Series NX-OS Troubleshooting Guide, Release 10.4(x)', url: REFS.nxTshoot104 },
      { label: 'RFC 7348 — Virtual eXtensible Local Area Network (VXLAN)', url: REFS.rfc7348 }
    ]
  });

  // =========================================================================
  // 8. evpn5d2b-ts-firewall-server-trunk-green
  // =========================================================================
  addTopic(cisco, CAT, SUB_TS, {
    id: 'evpn5d2b-ts-firewall-server-trunk-green',
    title: 'Green Monitoring Yet Broken Service: Stateful NGFW Asymmetry, Server Bonding & NIC Offload Faults',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Resolve production outages where all Nexus EVPN fabric telemetry is green while applications fail due to stateful firewall asymmetric return paths, ESXi/Linux NIC bonding and trunk VLAN omissions, or NIC VXLAN/TSO offload defects.',
    tags: ['NGFW', 'Asymmetric Routing', 'LACP Bonding', 'NIC Offload', 'Server Edge', 'NX-OS'],
    overview: 'In mature EVPN fabrics, some of the longest P1 incidents occur when **Layers 1–13 on Nexus 9000 are completely green** (`nve1` Up, Type-2/Type-5 clean, ASIC counters incrementing) while the application still fails. Layers 14–17—the boundary between Border/Compute Leaves, **stateful Next-Generation Firewalls (NGFW)**, **hypervisor/Linux server bonding**, and **NIC hardware offloads**—introduce subtle drops that network-only dashboards never flag.',
    keyConcepts: [
      { term: 'Stateful Firewall Asymmetric Return Path Bypass', detail: 'When two security zones share an Anycast Gateway across Leafs, or when north-south traffic enters via an active/standby NGFW yet returns directly across an EVPN Border Leaf / local Distributed Anycast Gateway without traversing the firewall, the NGFW drops TCP `SYN-ACK` or mid-flow packets as **out-of-state / non-SYN**.' },
      { term: 'Server LACP Bonding & Trunk VLAN Omissions', detail: 'A Leaf vPC port-channel in `mode active` connected to a Linux `active-backup` bond or ESXi `Route based on originating virtual port` vSwitch leaves one leg suspended (`I` flag / individual) or silently blackholes traffic on half the MACs. Similarly, provisioning `vlan 1020` on the Leaf while omitting VLAN 1020 on the ESXi port-group or Linux `8021q` subinterface stalls the app immediately.' },
      { term: 'NIC VXLAN / TSO / GRO Checksum Offload Bugs', detail: 'Certain 25G/100G server NIC drivers mishandle outer/inner checksums when VXLAN or nested overlay encapsulation (Kubernetes/NSX/OVS over Nexus VXLAN) meets **Hardware TSO/GSO/VXLAN offload**, causing remote hosts to drop packets with invalid TCP/UDP checksums despite clean switch counters.' }
    ],
    architectureDetails: [
      { term: 'Ensuring Symmetric Security Transit with Separate VRFs', title: 'Ensuring Symmetric Security Transit with Separate VRFs', detail: 'Never put an external subnet and a protected internal server subnet inside the same VRF without forced firewall transit: Nexus Distributed Anycast Gateway always shortcuts intra-VRF traffic directly Leaf-to-Leaf, bypassing the firewall on the return leg. Isolate untrusted/trusted zones into separate EVPN VRFs (`TENANT-EXT` vs `TENANT-APP`) anchored at the NGFW.' },
      { term: 'vPC `lacp suspend-individual` & Edge Port Diagnostics', title: 'vPC `lacp suspend-individual` & Edge Port Diagnostics', detail: 'Inspect `show port-channel summary` and `show lacp neighbor` on both vPC Leaves: if the server NIC sends zero LACP PDUs (`0` Rx PDUs), `no lacp suspend-individual` (used only for PXE boot) hides a broken bond by falling back to a single individual port while leaving the peer vPC leg dark.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never toggle `lacp suspend-individual` or server bonding modes (`mode=802.3ad` vs `active-backup`) remotely over the same bonded interface without out-of-band console/iLO/IPMI access, as a mismatch immediately isolates the host.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Before modifying Border/NGFW VRF route leaking or Leaf port-channel trunk VLANs, capture `checkpoint pre-edge-fix` on NX-OS and export the NGFW policy snapshot so either VRF routing or trunk changes can be rolled back atomically.' }
    ],
    cliConfigs: [
      {
        title: 'Inspect Leaf-to-Server LACP, Trunk VLANs & VRF Firewall Boundary (Simulated evidence)',
        label: 'Inspect Leaf-to-Server LACP, Trunk VLANs & VRF Firewall Boundary (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
show port-channel summary
show lacp counters interface port-channel 101
show interface port-channel 101 trunk
show vpc 101
! Check whether intra-VRF shortcutting bypasses the NGFW:
show ip route 10.20.20.50 vrf TENANT-APP
show ip route 10.20.10.50 vrf TENANT-EXT`
      },
      {
        title: 'Verify Symmetric Multi-VRF NGFW Transit & Clean vPC LACP Port-Channel (Simulated evidence)',
        label: 'Verify Symmetric Multi-VRF NGFW Transit & Clean vPC LACP Port-Channel (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
! Verify Leaf vPC port-channel carries exact expected VLANs and LACP state (P):
show running-config interface port-channel 101
! interface port-channel101
!   switchport mode trunk
!   switchport trunk allowed vlan 1010,1020
!   spanning-tree port type edge trunk
!   vpc 101
! Verify NGFW peering VRF routes point symmetrically via NGFW VIP/transit:
show bgp vrf TENANT-APP ipv4 unicast 10.20.10.0/24
show bgp vrf TENANT-EXT ipv4 unicast 10.20.20.0/24`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show port-channel summary` reports `(P)` on both vPC Leaves with active bidirectional LACP PDUs, `show interface port-channel 101 trunk` shows `1010,1020` forwarding, and `TENANT-APP` <-> `TENANT-EXT` routes point symmetrically through the NGFW transit VIP.',
    comparisonTable: {
      title: 'Edge Faults When Nexus EVPN Fabric Monitoring Is 100% Green',
      headers: ['Fault Layer', 'Symptom', 'Nexus + Host Clue', 'Resolution'],
      rows: [
        ['L15 Stateful NGFW', 'TCP SYN passes FW; SYN-ACK dropped', 'Both subnets in same EVPN VRF -> direct Leaf IRB shortcut', 'Separate zones into distinct VRFs anchored on NGFW'],
        ['L16 Server LACP', '50% packet loss or 1 link dead', '`show port-channel summary` shows `(I)` or 0 Rx LACP PDUs', 'Align `802.3ad` (`lacp mode active`) on server & both vPC Leaves'],
        ['L16 Hypervisor Trunk', 'Leaf MAC learned on wrong/no port', '`show int po101 trunk` has VLAN, ESXi/Linux lacks VLAN ID', 'Add VLAN ID to vSwitch port-group / Linux `8021q` interface'],
        ['L16 NIC Offload', 'Switch counters clean; app drops TCP', '`tcpdump` shows bad checksum / oversized TSO frames', 'Disable `tx-udp_tnl-segmentation` / update NIC firmware']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Clients reach the web tier only after disabling stateful inspection, while Nexus EVPN VRF routes and NVE look 100% healthy',
        causes: [
          'Web and App subnets were placed inside the same EVPN VRF (`TENANT-PROD`), allowing Distributed Anycast Gateway to route return packets directly Leaf-to-Leaf without hitting the firewall.',
          'Active-Active Border Leafs leaked external routes asymmetrically while traffic exited via a different NGFW chassis.'
        ],
        resolution: [
          'Verify `show ip route <src> vrf TENANT-PROD` on the destination Leaf; if the next-hop is a remote Compute Leaf instead of the NGFW, separate the security zones into distinct EVPN VRFs.',
          'Ensure both forward and return paths traverse the same logical NGFW (HA active/standby VIP or clustered state-sync pair).'
        ]
      },
      {
        symptom: 'Newly provisioned VM on VLAN 1020 fails all network checks while `show nve vni 201020` and BGP EVPN are Up',
        causes: [
          'Server port-channel trunk allowed `1010` only, omitting `1020` on one vPC Leaf or on the ESXi/KVM vSwitch.',
          'Linux `bond0` runs `active-backup` against a Nexus vPC configured for LACP `mode active`.'
        ],
        resolution: [
          'Run `show interface port-channel 101 trunk` and `show vpc consistency-parameters interface port-channel 101` on both vPC peers.',
          'Verify matching VLAN `1020` on both Leaves and hypervisor/OS bond, and confirm bidirectional LACP PDUs in `show lacp counters`.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Isolating Asymmetric NGFW Transit & Server LACP/Trunk Mismatches',
      objectives: [
        'Verify whether EVPN Distributed Anycast Gateway shortcuts around a stateful firewall',
        'Audit vPC LACP counters and trunk allowed VLAN parity against host NIC configuration'
      ],
      steps: [
        'Trace forward (`src -> dst`) and reverse (`dst -> src`) VRF next-hops across `show ip route vrf` on Compute and Border Leaves.',
        'Inspect `show port-channel summary`, `show lacp counters`, and `show interface trunk` on both vPC peers.',
        'Validate that `TENANT-EXT` and `TENANT-APP` force symmetric NGFW inspection without intra-VRF bypass.'
      ]
    },
    interviewQA: [
      { q: 'Why does placing two security zones in the same EVPN VRF break stateful firewall inspection even when static routes point to the firewall?', a: 'B1-B2: Nexus Leaves automatically route directly between subnets in the same VRF, letting return traffic skip the firewall. Senior Detail: Distributed Anycast Gateway lives on every Compute Leaf for every SVI in a VRF. Even if the client sends traffic via a firewall, the destination Leaf knows the client’s local/remote subnet directly in the same VRF RIB and routes the `SYN-ACK` straight back, causing the stateful NGFW to drop the flow.', difficulty: 'Foundation' },
      { q: 'What happens when a Linux server uses active-backup bonding while the Nexus vPC peers expect LACP (mode active)?', a: 'B1-B2: The switch does not receive LACP packets from the server, so it suspends the ports or breaks half the traffic. Senior Detail: With standard `lacp suspend-individual`, both vPC member ports enter suspended `(s)` state until LACP PDUs arrive—isolating the server completely. If `no lacp suspend-individual` is set, only one port activates as `(I)` while return frames hashed onto the peer vPC Leaf drop.', difficulty: 'Intermediate' },
      { q: 'How can a Nexus EVPN fabric show zero drops and perfect BGP/NVE state while server-to-server TCP traffic stalls due to NIC offload?', a: 'B1-B2: Server network cards sometimes corrupt packet checksums or segmentation headers when hardware offload interacts with VXLAN encapsulation. Senior Detail: When nested overlays or VXLAN offload (`tx-udp_tnl-segmentation`, GRO/TSO) bugs occur in Linux/ESXi NIC drivers, the Nexus Leaf simply forwards the malformed frames cleanly without incrementing switch CRC counters, while the receiving OS TCP stack discards the corrupted segments.', difficulty: 'Senior' },
      { q: 'How do you guarantee deterministic symmetric firewalling across an Anycast-Gateway EVPN fabric without losing Leaf-level micro-routing inside each zone?', a: 'B1-B2: Keep subnets that do not need firewalling inside one VRF, and put zones that must be inspected into separate VRFs connected through the firewall. Senior Detail: Use per-zone EVPN VRFs (`VRF-WEB`, `VRF-APP`, `VRF-DB`) so intra-zone routing stays fast via Distributed Anycast Gateway while every inter-zone flow must traverse the NGFW VRF-to-VRF transit interface, preventing asymmetric Leaf bypasses.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS vPC Configuration Guide 10.4(x)', url: REFS.nxVpc104 },
      { label: 'Cisco Nexus 9000 Series NX-OS Troubleshooting Guide, Release 10.4(x)', url: REFS.nxTshoot104 }
    ]
  });

  // =========================================================================
  // 9. evpn5d2b-ts-brownfield-single-fabric-mig
  // =========================================================================
  addTopic(cisco, CAT, SUB_TS, {
    id: 'evpn5d2b-ts-brownfield-single-fabric-mig',
    title: 'Single-Fabric Brownfield Migration: Legacy L2/vPC/Catalyst Access Coexistence & Gateway Cutover',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Execute zero-surprise single-fabric brownfield migrations from legacy STP/Catalyst/vPC cores into Nexus 9000 VXLAN EVPN using temporary L2 boundary coexistence, staged Anycast Gateway cutovers, and deterministic rollback.',
    tags: ['Brownfield Migration', 'Anycast Gateway', 'HSRP Cutover', 'vPC', 'Rollback', 'NX-OS'],
    overview: 'Most enterprises cannot build a greenfield data center and fork-lift every server overnight. Instead, engineers execute a **single-fabric brownfield migration** (distinct from Multi-Site/NDFC orchestration, covered later) bridging a legacy **Catalyst/vPC L2/HSRP core** into a new **Nexus 9000 VXLAN EVPN fabric**. The highest-risk moment is **Layer 2 coexistence and Default Gateway cutover**: if legacy HSRP and EVPN Distributed Anycast Gateway (`fabric forwarding mode anycast-gateway`) run simultaneously on the same VLAN, duplicate gateway IPs and conflicting MACs immediately split-brain the subnet.',
    keyConcepts: [
      { term: 'L2 Boundary Coexistence & Spanning Tree Isolation', detail: 'During phased workload moves, a dedicated **Migration vPC Border/Edge Leaf pair** interconnects to the legacy core via an 802.1Q trunk. Run STP Root Guard on the EVPN edge facing the legacy core (or keep legacy core as STP Root while restricting `bpduguard` strictly to server access ports) and prune VLANs incrementally via `switchport trunk allowed vlan`.' },
      { term: 'Phased Default Gateway Cutover (HSRP -> Anycast Gateway)', detail: 'Keep the L2 VLAN bridged across the migration trunk while leaving the **legacy core HSRP/VRRP as the sole active L3 gateway** initially (zero SVI IP on EVPN Leaves—pure L2VNI only). Only during the scheduled gateway cutover window do you shut the legacy HSRP SVI and unshut the EVPN `fabric forwarding mode anycast-gateway` SVIs with matching gateway IP and GARP.' },
      { term: 'MAC-Move Containment & `peer-gateway` Awareness', detail: 'When legacy vPC cores and EVPN vPC Leaves exchange bridged frames during coexistence, enable `peer-gateway` and `arp synchronize` on vPC domains, verify `ip arp synchronize` and `nd synchronize`, and monitor `show mac address-table notification mac-move` so temporary trunk moves do not trigger false duplicate-MAC freezes.' }
    ],
    architectureDetails: [
      { term: 'Never Dual-Activate Legacy HSRP and EVPN Anycast Gateway', title: 'Never Dual-Activate Legacy HSRP and EVPN Anycast Gateway', detail: 'Having HSRP Active (`10.20.10.1`, MAC `0000.0c9f.f00a`) on the legacy core while EVPN Leaves also have `10.20.10.1` (`fabric forwarding anycast-gateway-mac`) `no shut` creates an ARP war: half the hosts cache HSRP MAC while half cache Anycast MAC, breaking stateful flows and flooding Type-2 updates.' },
      { term: 'Staged Pre-Cutover vs Cutover Sequence', title: 'Staged Pre-Cutover vs Cutover Sequence', detail: 'Stage the EVPN Anycast Gateway SVIs in `shutdown` state during L2 coexistence (`interface Vlan1010`, `ip address 10.20.10.1/24`, `fabric forwarding mode anycast-gateway`, `shutdown`). At cutover: (1) `shutdown` legacy HSRP SVI, (2) clear legacy ARP / verify zero HSRP hello, (3) `no shutdown` EVPN SVIs across Leaves, (4) verify Type-2/Type-5 propagation and external Border routing.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never bridge a legacy VLAN into an EVPN L2VNI before confirming that legacy external routing (`10.20.10.0/24` advertised out of legacy core) and EVPN Border Leaf Type-5 export will not overlap or create asymmetric return paths during the cutover window.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Take `checkpoint pre-gw-cutover` on EVPN Leaves and save the legacy core config prior to `shutdown` of legacy HSRP. If post-cutover validation fails within the soak window, `shut` the EVPN Anycast SVIs (`rollback running-config checkpoint pre-gw-cutover`) and `no shut` legacy HSRP SVIs—restoring legacy L3 routing in under 15 seconds while keeping L2 bridged servers online.' }
    ],
    cliConfigs: [
      {
        title: 'Phase 1 Pre-Cutover: Pure L2VNI Coexistence & Staged Shut SVI (Simulated evidence)',
        label: 'Phase 1 Pre-Cutover: Pure L2VNI Coexistence & Staged Shut SVI (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
! Migration Leaf vPC trunk toward legacy core (VLAN 1010 bridged as L2VNI 201010)
show spanning-tree vlan 1010
show interface port-channel 200 trunk
show mac address-table vlan 1010
! Staged EVPN Anycast SVI kept SHUT until legacy HSRP SVI is shut down:
! interface Vlan1010
!   vrf member TENANT-A
!   ip address 10.20.10.1/24
!   fabric forwarding mode anycast-gateway
!   shutdown`
      },
      {
        title: 'Phase 2 Gateway Cutover & Post-Cutover Verification (Simulated evidence)',
        label: 'Phase 2 Gateway Cutover & Post-Cutover Verification (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
! Step 1 (Legacy Core): interface Vlan1010 -> shutdown
! Step 2 (EVPN Leaves): capture checkpoint then activate Anycast Gateway
checkpoint pre-gw-cutover
configure terminal
  interface Vlan1010
    no shutdown
! Step 3: Verify Anycast SVI, Type-2 MAC+IP, and Border Type-5 export
show ip interface Vlan1010
show hsrp brief
show bgp l2vpn evpn 10.20.10.0/24
show ip route 10.20.10.0/24 vrf TENANT-A`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): During Phase 1, `show ip interface Vlan1010` stays `administratively down` while servers migrated onto EVPN Leaves reach the legacy HSRP gateway over `port-channel 200`. After Phase 2, `Vlan1010` is `protocol-up/link-up`, legacy HSRP is absent, and Border Leaf exports `10.20.10.0/24` into external routing.',
    comparisonTable: {
      title: 'Brownfield Single-Fabric Coexistence vs Gateway Cutover Phases',
      headers: ['Migration Phase', 'EVPN L2VNI State', 'EVPN Anycast SVI State', 'Legacy Core SVI State', 'Primary Risk Guardrail'],
      rows: [
        ['Phase 0: Precheck', 'Provisioned, trunk pruned', '`shutdown`', 'Active HSRP + External Adv', 'Confirm STP Root, zero duplicate VLAN/VNI IDs'],
        ['Phase 1: L2 Coexistence', 'Active across migration trunk', '`shutdown` (staged)', 'Active HSRP + External Adv', 'Migrate hosts L2-only; monitor STP TCN & MAC moves'],
        ['Phase 2: GW Cutover', 'Active across Leaves', '`no shutdown` (all Leaves)', '`shutdown` (decommissioned)', 'Zero overlap between HSRP `shut` and EVPN `no shut`'],
        ['Phase 3: Decommission', 'Migration trunk pruned', '`no shutdown` (steady state)', 'VLAN removed from legacy core', 'Confirm Border Type-5 reachability before removing trunk']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Hosts on VLAN 1010 experience intermittent 50% packet loss and rapid ARP flips immediately after configuring EVPN Anycast SVI',
        causes: [
          'EVPN `interface Vlan1010` with `10.20.10.1/24` was left `no shutdown` while legacy core HSRP `10.20.10.1` was still active across the L2 migration trunk.',
          'Both gateways answer ARP for `10.20.10.1` with different MAC addresses (Anycast GW MAC vs HSRP vMAC).'
        ],
        resolution: [
          'Immediately `shutdown` the EVPN `Vlan1010` SVI (`rollback running-config checkpoint pre-gw-cutover`) to restore single-gateway integrity on the legacy core.',
          'Reschedule the L3 cutover window so legacy HSRP SVI is shut down and cleared before unshutting EVPN `Vlan1010`.'
        ]
      },
      {
        symptom: 'Migrating server rack triggers STP TCN storm or blocks the EVPN migration vPC trunk',
        causes: [
          'Legacy core STP priority was higher (worse) than EVPN Leaf default, causing STP root election to shift across the VXLAN fabric.',
          'Misconfigured `bpduguard` on the inter-core trunk err-disabled `port-channel 200` on first BPDU.'
        ],
        resolution: [
          'Inspect `show spanning-tree vlan 1010` and `show interface port-channel 200 status` on the migration Leaf.',
          'Set explicit STP root priority on the legacy core during Phase 1 (with `root guard` or clean port type `normal`, never `bpduguard`, on the migration trunk).'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Staged L2-to-EVPN Brownfield Coexistence & Gateway Cutover Drill',
      objectives: [
        'Operate a temporary L2 trunk between a legacy HSRP core and an EVPN L2VNI without gateway conflict',
        'Execute an atomic HSRP-to-Anycast-Gateway cutover with verified rollback'
      ],
      steps: [
        'Configure VLAN 1010 -> VNI 201010 on EVPN Leaves with `interface Vlan1010` staged in `shutdown`.',
        'Verify servers moved onto EVPN Leaves still resolve ARP for `10.20.10.1` to the legacy HSRP MAC across the migration trunk.',
        'Capture `checkpoint pre-gw-cutover`, shut legacy HSRP SVI, unshut EVPN Anycast SVIs, and verify Border Leaf route propagation.'
      ]
    },
    interviewQA: [
      { q: 'Why must the EVPN Anycast Gateway SVI stay shut down while the legacy core HSRP SVI is still active on a bridged VLAN?', a: 'B1-B2: Having two active default gateways with the same IP address and different MAC addresses confuses every server on that subnet. Senior Detail: Legacy HSRP uses `0000.0c9f.fxxx` while EVPN Distributed Anycast Gateway uses the configured `anycast-gateway-mac`. If both are `no shut` across an L2 migration trunk, ARP replies race continuously and cause asymmetric drops until one SVI is shut.', difficulty: 'Foundation' },
      { q: 'During Phase 1 L2 coexistence, how do servers already moved onto Nexus EVPN Leaves reach other subnets?', a: 'B1-B2: They send their routed traffic over the temporary L2 trunk back to the legacy core’s HSRP gateway. Senior Detail: In Phase 1, EVPN Leaves run pure L2VNI bridging for the migrating VLAN (`interface Vlan1010` stays `shutdown`). Frames destined off-subnet bridge through VXLAN to the Migration Leaf vPC trunk and route on the legacy HSRP core until Phase 2.', difficulty: 'Intermediate' },
      { q: 'What happens if you move the default gateway to EVPN Anycast Gateway on Compute Leaves without updating Border Leaf external route export?', a: 'B1-B2: Servers can talk inside the new fabric, but external return traffic still tries to go through the old legacy core and fails. Senior Detail: When EVPN becomes the active L3 gateway, Border Leafs must advertise the subnet (via EVPN Type-5 / BGP) toward WAN/firewall peers while the legacy core withdraws its old advertisement; otherwise return traffic blackholes at the decommissioned HSRP SVI.', difficulty: 'Senior' },
      { q: 'How do you design a 15-second deterministic rollback for a brownfield EVPN gateway cutover?', a: 'B1-B2: Keep the temporary L2 bridge working and simply shut down the new EVPN SVI while turning the old HSRP SVI back on. Senior Detail: By leaving the L2 migration trunk and VLAN intact throughout the gateway cutover window—and staging `checkpoint pre-gw-cutover` beforehand—rollback requires no server recabling: just `shut` EVPN SVIs, `no shut` legacy HSRP SVI, and let the legacy core resume routing.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS VXLAN BGP EVPN Configuration Guide 10.4(x)', url: REFS.nxVxlanEvpn104 },
      { label: 'Cisco Nexus 9000 NX-OS vPC Configuration Guide 10.4(x)', url: REFS.nxVpc104 }
    ]
  });

  // =========================================================================
  // 10. evpn5d2b-ts-ops-baselines-prepost
  // =========================================================================
  addTopic(cisco, CAT, SUB_TS, {
    id: 'evpn5d2b-ts-ops-baselines-prepost',
    title: 'Production NX-OS EVPN Operational Baselines: Pre/Post-Change Verification & Change Gates',
    level: 'Principal',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Establish repeatable single-fabric NX-OS 10.4(x) golden operational baselines, structured pre/post-change verification diffs, and strict Go/No-Go change gates before closing any maintenance window.',
    tags: ['Operations', 'Baselines', 'Pre-Post Checks', 'Change Gates', 'Checkpoint', 'NX-OS'],
    overview: 'High-availability VXLAN BGP EVPN fabrics fail less from exotic protocol bugs than from **unverified changes closed too early**. Treating "SSH came back and `ping` works" as change validation hides dropped VNIs, orphaned VTEPs, silent MAC losses, or half-converged ECMP paths until Monday morning peak load. Senior and Principal operators enforce deterministic **Golden Operational Baselines** and **Pre/Post-Change Gates**—capturing `show nve`, `show bgp l2vpn evpn`, `show l2route`, VRF route counts, MAC counts, and interface error deltas before and after every change.',
    keyConcepts: [
      { term: 'Golden Baseline Telemetry Set (Single-Fabric NX-OS 10.4)', detail: 'Every Leaf and Spine baseline captures: system health (`show version`, `show module`, `show environment`, `show cores`), underlay (`show ip ospf neighbors`, `show ip route summary`, `show interface counters errors`), overlay (`show nve peers`, `show nve vni`, `show bgp l2vpn evpn summary`), and forwarding counts (`show mac address-table count`, `show ip route vrf all summary`, `show l2route evpn mac all | count`).' },
      { term: 'Quantitative Pre/Post Diffing vs Subjective Visual Scans', detail: 'Compare exact route, MAC, NVE peer, and VNI counts before and after maintenance (`diff pre.txt post.txt`). Losing 1 of 24 NVE peers or 80 of 1,200 MAC entries in `VRF-PROD` is immediately visible in a count diff—even when `show bgp l2vpn evpn summary` looks healthy.' },
      { term: 'Mandatory Hard Change Gates & Soak Windows', detail: 'Define explicit **Go / No-Go gates**: (Gate 1) Pre-change zero critical faults + `checkpoint` saved; (Gate 2) Post-change 100% NVE peers `UP`, 0 `Down` VNIs, 0 unexpected BGP prefixes lost, 0 new CRC/CoPP drops; (Gate 3) 15–30 minute soak check before declaring maintenance complete.' }
    ],
    architectureDetails: [
      { term: 'Capturing `show cores` & `show system reset-reason` in Baselines', title: 'Capturing `show cores` & `show system reset-reason` in Baselines', detail: 'Silent process restarts (`l2fm`, `nve`, `bgp`) often leave behind core dumps (`show cores`) or bumped process uptimes (`show bgp l2vpn evpn summary` session uptime reset) even though the switch stayed online. Checking `show cores` and `show processes cpu history` catches hidden instability before opening a change window.' },
      { term: 'Why `copy running-config startup-config` + `checkpoint` Matter Together', title: 'Why `copy running-config startup-config` + `checkpoint` Matter Together', detail: 'In NX-OS, `checkpoint` captures a fast rollback target on bootflash, whereas `copy running-config startup-config` ensures changes survive a power loss. A maintenance SOP requires `checkpoint` *before* edits and `copy running-config startup-config` *only after* post-change gates pass.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never proceed with a planned NX-OS upgrade or fabric change if Pre-Change Gate 1 reveals an already degraded vPC peer, missing Spine ECMP adjacency, or unexpected core file—remediate or abort before compounding two faults.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Establish a hard **Abort Trigger Time** inside every change plan (e.g., if Post-Change Gate 2 fails for >10 minutes after cutover, trigger automatic `rollback running-config checkpoint pre-chg-<id>` rather than live-debugging under customer outage pressure).' }
    ],
    cliConfigs: [
      {
        title: 'Pre-Change Golden Baseline Capture Script (Read-Only) (Simulated evidence)',
        label: 'Pre-Change Golden Baseline Capture Script (Read-Only) (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
checkpoint pre-chg-20261221
show cores
show environment fan | include Fail|Alert
show vpc brief
show ip ospf neighbors | count
show interface counters errors | exclude "0\\s+0\\s+0\\s+0"
show nve peers
show nve vni | count
show bgp l2vpn evpn summary
show mac address-table count
show ip route vrf TENANT-A summary`
      },
      {
        title: 'Post-Change Gate Verification & Safe Persistence (Simulated evidence)',
        label: 'Post-Change Gate Verification & Safe Persistence (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
! Run after change + soak timer; diff counts against pre-change baseline
show nve interface nve 1 detail
show nve peers | count
show nve vni | include Down
show bgp l2vpn evpn summary
show l2route evpn mac-ip all | count
show forwarding consistency l2
show policy-map interface control-plane | include violated
! Only after 100% Gate Pass:
copy running-config startup-config`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): Pre-change `checkpoint pre-chg-20261221` succeeds, `show cores` is empty, `show nve vni | include Down` returns zero lines, post-change NVE peer/BGP/L2RIB/MAC counts match pre-change baseline within expected variance, `show policy-map interface control-plane` shows zero new drops, and `copy running-config startup-config` saves clean state.',
    comparisonTable: {
      title: 'NX-OS EVPN Single-Fabric Change Gate Checklist',
      headers: ['Gate Stage', 'Mandatory Check', 'Pass Criteria', 'Action on Failure'],
      rows: [
        ['Gate 1 (Pre-Change)', 'Core/Hardware/vPC/Underlay + `checkpoint`', '0 cores, vPC `success`, all Spines UP', 'NO-GO: Abort change and clear existing fault'],
        ['Gate 2 (Immediate Post)', '`nve peers`, `nve vni`, `bgp evpn summary`', '100% peers/VNIs `Up`, zero `Down` VNIs', 'Investigate <= 10 min or trigger `rollback checkpoint`'],
        ['Gate 3 (Quantitative Diff)', 'MAC count, L2RIB count, VRF RIB summary', 'Counts match baseline; zero missing prefixes', 'Trigger rollback if unexplained tenant loss'],
        ['Gate 4 (Soak & Save)', '15–30 min counters/CoPP + `copy run start`', '0 new CRC/CoPP drops; clean syslog', 'Persist startup-config and close change ticket']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Maintenance window closed "successfully" at 03:00, yet Tenant-B reports missing remote subnets at 09:00',
        causes: [
          'Engineer checked only `show bgp l2vpn evpn summary` (session Established) without diffing `show ip route vrf TENANT-B summary` or `show nve vni` against pre-change counts.',
          'A silent VNI or RT import error dropped Tenant-B routes while Tenant-A remained healthy.'
        ],
        resolution: [
          'Enforce quantitative pre/post count diffs across every VRF and VNI (`show nve vni | include Down`, `show ip route vrf all summary`).',
          'Never mark a change complete without verifying per-VRF route counts and L2RIB MAC-IP counts against the pre-change baseline.'
        ]
      },
      {
        symptom: 'A minor Leaf config change persists fine in RAM, yet breaks the fabric weeks later after an unrelated power maintenance',
        causes: [
          'Operator verified the change and walked away without running `copy running-config startup-config`.',
          'Alternatively, `copy running-config startup-config` was run *before* verifying Gate 2, locking a broken config across reload.'
        ],
        resolution: [
          'Always take `checkpoint` before editing, verify Gates 2–4 cleanly, and run `copy running-config startup-config` as the final step of Gate 4.',
          'Run automated weekly config-drift audits comparing `running-config` vs `startup-config` (`show running-config diff`).'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Building & Executing an Automated Pre/Post EVPN Change Gate Runbook',
      objectives: [
        'Assemble a single-command-block pre/post NX-OS EVPN baseline capture',
        'Practice executing a quantitative count diff and checkpoint rollback under an Abort Trigger Timer'
      ],
      steps: [
        'Capture `checkpoint pre-chg` and record baseline counts (`nve peers`, `nve vni`, `bgp l2vpn evpn`, `l2route`, `mac`, `vrf route summary`).',
        'Apply a controlled change, re-run the baseline capture, and diff every count and `Down` filter.',
        'Verify `show running-config diff` is empty after final `copy running-config startup-config`.'
      ]
    },
    interviewQA: [
      { q: 'Why is checking show bgp l2vpn evpn summary alone insufficient as a post-change validation gate?', a: 'B1-B2: It only proves BGP connections are up, not that every VNI, route, and MAC address survived the change. Senior Detail: Even with BGP `Established`, a change could leave one L2VNI `Down`, lose half the `l2route` entries, drop VRF Type-5 routes due to an RT edit, or silently increment Spine CRC/CoPP drops. Quantitative pre/post diffs across NVE, L2RIB, MAC, and VRF RIB are mandatory.', difficulty: 'Foundation' },
      { q: 'Why should copy running-config startup-config be executed ONLY after post-change gates pass, while checkpoint runs BEFORE editing?', a: 'B1-B2: Saving the backup checkpoint before you start gives you an instant undo button, while waiting to save startup-config prevents locking in a broken change. Senior Detail: Creating `checkpoint pre-chg` before editing protects against typos via `rollback running-config checkpoint pre-chg`. Keeping `startup-config` untouched until Gates 2–4 pass ensures even a crash or power cycle during a failed change reverts cleanly to the last known-good state.', difficulty: 'Intermediate' },
      { q: 'What hidden operational issues does checking show cores and show policy-map interface control-plane catch in an EVPN baseline?', a: 'B1-B2: It catches silent software crashes and CPU rate-limiting drops that do not take down the whole switch. Senior Detail: A crashed `l2fm`, `nve`, or `bgp` process can auto-restart in seconds and leave a core dump (`show cores`), while CoPP drops (`show policy-map interface control-plane`) reveal ARP/BGP/BFD packet starvation before sessions fully collapse.', difficulty: 'Senior' },
      { q: 'Why must every single-fabric EVPN maintenance plan define a strict Abort Trigger Time alongside pre-change Gate 1 checks?', a: 'B1-B2: Checking health beforehand prevents stacking two problems, and a strict time limit stops engineers from troubleshooting during a live outage instead of rolling back. Senior Detail: Gate 1 halts changes when pre-existing faults (missing Spine ECMP, vPC mismatch, core dumps) exist. If Gate 2 fails post-change, an Abort Trigger Time (e.g., 10 minutes) forces deterministic `rollback` to restore service SLAs before deeper root-cause analysis.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 Series NX-OS Troubleshooting Guide, Release 10.4(x)', url: REFS.nxTshoot104 },
      { label: 'Cisco Nexus 9000 NX-OS VXLAN Configuration Guide, Release 10.4(x)', url: REFS.nxVxlanBook104 }
    ]
  });
})();
