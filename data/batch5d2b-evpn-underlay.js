/**
 * Batch 5D.2B Cisco VXLAN & BGP EVPN Fabric Engineering — Module B (12 Topics):
 * - Subcategory: evpn-underlay-engineering (12 topics, IDs evpn5d2b-ul-*)
 *
 * Governance notes:
 * - All CLI outputs, telemetry excerpts, and verification blocks are Simulated evidence (Device tested: 0).
 * - All IP addresses use RFC 1918 / RFC 5737 / RFC 2365 private or documentation ranges only.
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
    name: 'Cisco VXLAN & BGP EVPN Fabric Engineering',
    icon: '🕸️',
    summary: 'Senior/Principal-level Cisco Nexus 9000 VXLAN BGP EVPN fabric architecture, Layer 3 underlay routing, control-plane and data-plane mechanics, multi-homing, security, operations, and troubleshooting.'
  };

  const SUB_UL = {
    id: 'evpn-underlay-engineering',
    name: 'Underlay Engineering for VXLAN EVPN',
    summary: 'Spine-Leaf IP underlay engineering for VXLAN BGP EVPN on Cisco Nexus 9000: RFC 3021 /31 P2P addressing, loopback separation and /32 host-route preservation, OSPFv2/v3, IS-IS Level-2, Two-AS vs Multi-AS eBGP, ECMP hashing and polarization, hardware BFD, end-to-end Jumbo MTU consistency, graceful drain, PIM/Anycast-RP/BiDir multicast, design selection, and partial-failure troubleshooting.'
  };

  const PLATFORM_SIM = 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence';

  const REFS = {
    nxUnicast104: 'https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/104x/unicast/configuration/guide/b-cisco-nexus-9000-series-nx-os-unicast-routing-config-guide-104x.html',
    nxMulticast104: 'https://www.cisco.com/c/en/us/td/docs/switches/datacenter/nexus9000/sw/104x/multicast/configuration/guide/b-cisco-nexus-9000-nx-os-multicast-routing-config-guide-104x.html',
    nxInterfaces104: 'https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/104x/configuration/interfaces/cisco-nexus-9000-series-nx-os-interfaces-configuration-guide-release-104x.html',
    nxVxlan104: 'https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/104x/configuration/vxlan/cisco-nexus-9000-series-nx-os-vxlan-configuration-guide-release-104x/m_configuring_vxlan_bgp_evpn.html',
    rfc2328: 'https://www.rfc-editor.org/rfc/rfc2328',
    rfc3021: 'https://www.rfc-editor.org/rfc/rfc3021',
    rfc4610: 'https://www.rfc-editor.org/rfc/rfc4610',
    rfc5015: 'https://www.rfc-editor.org/rfc/rfc5015',
    rfc5308: 'https://www.rfc-editor.org/rfc/rfc5308',
    rfc5880: 'https://www.rfc-editor.org/rfc/rfc5880',
    rfc5881: 'https://www.rfc-editor.org/rfc/rfc5881',
    rfc7348: 'https://www.rfc-editor.org/rfc/rfc7348',
    rfc7938: 'https://www.rfc-editor.org/rfc/rfc7938',
    rfc8326: 'https://www.rfc-editor.org/rfc/rfc8326'
  };

  // =========================================================================
  // 1. evpn5d2b-ul-p2p-31-addressing
  // =========================================================================
  addTopic(cisco, CAT, SUB_UL, {
    id: 'evpn5d2b-ul-p2p-31-addressing',
    title: 'Routed Spine-Leaf P2P Connectivity: RFC 3021 /31 Addressing vs /30 & Unnumbered Caveats',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Engineer deterministic Layer 3 point-to-point Spine-Leaf fabrics on NX-OS using RFC 3021 /31 subnets to halve underlay IP waste while avoiding IP unnumbered operational traps.',
    tags: ['Underlay', 'RFC 3021', '/31', 'Point-to-Point', 'Unnumbered', 'NX-OS'],
    overview: 'In a Clos Spine-Leaf fabric, every leaf connects to every spine over dedicated routed point-to-point (P2P) interfaces—never switched trunks or SVI transit VLANs—so Spanning Tree is completely eliminated from the fabric core. While legacy campus engineers instinctively carve `/30` subnets (burning four IPv4 addresses per link with two unusable network/broadcast hosts), large EVPN fabrics with hundreds of links adopt **RFC 3021 `/31`** addressing to cut P2P address consumption by 50%, or evaluate **IP unnumbered** (`ip unnumbered loopback0`), which carries strict protocol and operational caveats.',
    keyConcepts: [
      { term: 'RFC 3021 /31 Point-to-Point Allocation', detail: 'RFC 3021 eliminates network and broadcast reservations on 2-bit-host P2P subnets: both `.0` (even) and `.1` (odd) are valid host addresses. A single `/24` yields 128 Spine-Leaf links instead of 64 `/30` links, with zero hardware forwarding penalty on Nexus 9000 Cloud Scale ASICs.' },
      { term: 'Routed Ports (`no switchport`) vs Transit SVIs', detail: 'Spine-Leaf underlay links must run as native L3 routed ports (`no switchport`) rather than trunked VLAN SVIs. Native L3 ports avoid STP/VLAN database dependencies, prevent accidental L2 loops during cabling errors, and isolate link-down events directly to physical carrier loss.' },
      { term: 'IP Unnumbered (`ip unnumbered loopback0`) Trade-offs', detail: 'Unnumbered interfaces borrow an IP from `loopback0` and rely on IGP host-route discovery or BGP unnumbered (RFC 5549/8950) via IPv6 Link-Local. Although zero P2P transit prefixes appear in the RIB, troubleshooting with `traceroute`, targeted `ping`, SNMP interface-IP correlation, and ACL/telemetry filtering becomes significantly harder.' },
      { term: 'Deterministic Algorithmic IP Plan', detail: 'Assign `/31` pairs deterministically by Spine ID and Leaf ID (for example, Spine-1 links in `10.10.1.0/24`, Spine-2 in `10.10.2.0/24`, with even `.0` on Spine and odd `.1` on Leaf) so any engineer immediately identifies both endpoints from a single syslog or traceroute hop.' }
    ],
    architectureDetails: [
      { term: 'Broadcast Behavior & Directed Broadcasts', title: 'Broadcast Behavior & Directed Broadcasts', detail: 'Because `/31` subnets have no broadcast address per RFC 3021, protocols that depend on IPv4 subnet broadcast fail on `/31` links. Underlay IGPs (OSPF, IS-IS) and PIM use link-local multicast (`224.0.0.5`, `224.0.0.13`) or L2 multicast, while BGP uses unicast TCP, making `/31` natively compatible.' },
      { term: 'ICMP Traceroute & Monitoring Clarity', title: 'ICMP Traceroute & Monitoring Clarity', detail: 'With explicit `/31` addressing, every ECMP spine hop returns a unique source IP in ICMP Time Exceeded messages, allowing operators to pinpoint asymmetric packet loss on a specific Spine-Leaf fiber. Unnumbered interfaces all source ICMP from `loopback0`, masking which physical port dropped traffic.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never mix `/31` on one end of a Spine-Leaf link and `/30` on the other: mismatched masks create asymmetrical ARP/proxy-ARP anomalies or broken OSPF neighbor adjacency (`netmask mismatch`). Also avoid IP unnumbered with OSPF on NX-OS if operational teams depend on IP-based link-level NetFlow/sFlow or legacy IPAM validation.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Re-addressing live P2P underlay links from `/30` to `/31` is traffic-disruptive per link. Always drain the link first (`ip ospf cost 65535` or BGP `shutdown`), take an NX-OS `checkpoint pre-p2p-reip`, migrate one Spine plane at a time while remaining Spines carry 100% ECMP load, and revert via `rollback running-config checkpoint pre-p2p-reip` if adjacency fails.' }
    ],
    cliConfigs: [
      {
        title: 'Spine & Leaf RFC 3021 /31 Routed P2P Interface Configuration (Simulated evidence)',
        label: 'Spine & Leaf RFC 3021 /31 Routed P2P Interface Configuration (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
! --- SPINE-1 (RFC 1918 synthetic P2P range 10.10.1.0/24) ---
interface Ethernet1/1
  description TO-LEAF1-E1/49
  no switchport
  mtu 9216
  ip address 10.10.1.0/31
  no shutdown

! --- LEAF-1 ---
interface Ethernet1/49
  description TO-SPINE1-E1/1
  no switchport
  mtu 9216
  ip address 10.10.1.1/31
  no shutdown`
      },
      {
        title: 'P2P /31 Adjacency, ARP & Traceroute Verification (Simulated evidence)',
        label: 'P2P /31 Adjacency, ARP & Traceroute Verification (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
show ip interface brief Ethernet1/49
show ip arp 10.10.1.0
ping 10.10.1.0 count 5 df-bit packet-size 9188
traceroute 10.255.1.2 source 10.255.1.1`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show ip interface brief` displays `10.10.1.1` as `protocol-up/link-up/admin-up`, `show ip arp 10.10.1.0` resolves the Spine MAC cleanly, and `ping 10.10.1.0 df-bit packet-size 9188` succeeds with zero fragmentation, proving RFC 3021 `/31` point-to-point forwarding.',
    comparisonTable: {
      title: 'Spine-Leaf P2P Addressing Models: /30 vs RFC 3021 /31 vs IP Unnumbered',
      headers: ['Attribute', '/30 Subnetting', 'RFC 3021 /31 Addressing', 'IP Unnumbered (loopback0)'],
      rows: [
        ['IPs Consumed per Link', '4 IPv4 addresses (50% waste)', '2 IPv4 addresses (0% waste)', '0 transit P2P IPv4 addresses'],
        ['Links per /24 Block', '64 links', '128 links', 'Unlimited (reuses loopback0)'],
        ['Traceroute Hop Clarity', 'Unique per-link IP', 'Unique per-link IP', 'Ambiguous (reports loopback0 only)'],
        ['OSPF/IS-IS/eBGP Support', 'Universal', 'Universal on modern NOS/NX-OS', 'Requires OSPF/IS-IS or BGP RFC 5549'],
        ['Operational Complexity', 'Low (familiar)', 'Low (standard DC practice)', 'Higher (harder link-level triage)']
      ]
    },
    troubleshooting: [
      {
        symptom: 'OSPF remains stuck in EXSTART or fails to reach FULL on a newly provisioned /31 Spine-Leaf link',
        causes: [
          'One side was configured with `/30` (e.g., `10.10.1.1/30`) while the peer has `/31` (`10.10.1.0/31`), failing OSPF network mask check.',
          'Interface was left in L2 `switchport` mode with an SVI instead of `no switchport` routed mode, or MTU differs across the link.'
        ],
        resolution: [
          'Inspect `show running-config interface Ethernet1/49` on both peers and verify identical `no switchport`, `/31` mask, and `mtu 9216`.',
          'Check `show ip ospf neighbors detail` and `show ip ospf interface Ethernet1/49` for mask or MTU mismatch counters.'
        ]
      },
      {
        symptom: 'Legacy NMS or firewall/TACACS ACL rejects SSH or ping probes sourced from .0 or .1 of a /31 interface',
        causes: [
          'Outdated IPAM script or management ACL treats `.0` as an invalid network address.',
          'Monitoring tool probes P2P transit IPs instead of dedicated `/32` management or `loopback0` endpoints.'
        ],
        resolution: [
          'Configure `ip ospf passive-interface` or `mgmt0`/Loopback source bindings (`ip tacacs source-interface loopback0`, `logging source-interface loopback0`) so management never originates from `/31` links.',
          'Update IPAM subnet templates to mark Spine-Leaf transit blocks explicitly as RFC 3021 `/31` pools.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Algorithmic RFC 3021 /31 Spine-Leaf IP Plan',
      objectives: ['Design a zero-collision `/31` addressing matrix for 4 Spines and 16 Leaves', 'Verify NX-OS routed P2P `/31` reachability and jumbo frame delivery'],
      steps: [
        'Allocate `10.10.<spine_id>.0/24` per Spine and derive the exact `/31` pair for Leaf-1 through Leaf-16 (64 links total).',
        'Configure `no switchport`, `mtu 9216`, and `/31` IP addresses between Spine-1 and Leaf-1.',
        'Run `ping ... df-bit packet-size 9188` across the `/31` link and document why `ip tacacs/syslog/bgp` must source from loopbacks rather than `/31` IPs.'
      ]
    },
    interviewQA: [
      { q: 'Why does RFC 3021 /31 addressing work on Spine-Leaf links without a broadcast IP?', a: 'B1-B2: Point-to-point links only have two routers, so there is no need for a broadcast address to reach multiple hosts. Senior Detail: On a two-endpoint link, every frame sent on the wire is implicitly destined for the sole neighbor. Routing protocols like OSPF and IS-IS use link-local multicast (`224.0.0.5` or L2 frames) and BGP uses unicast TCP, so eliminating network/broadcast reservations per RFC 3021 doubles link density per `/24` without affecting forwarding.', difficulty: 'Foundation' },
      { q: 'What happens if you configure `/31` on the Spine and `/30` on the Leaf on the same link?', a: 'B1-B2: The two switches disagree on the subnet mask, which breaks routing neighbor formation. Senior Detail: OSPF embeds the interface mask in Hello packets and drops adjacencies on mask mismatch; eBGP direct peers may fail ARP or next-hop resolution depending on the `.0` address overlap. Even if ping partially passes, control-plane peering fails deterministically.', difficulty: 'Intermediate' },
      { q: 'Why do many large enterprises still choose RFC 3021 /31 over IP unnumbered for NX-OS VXLAN underlays?', a: 'B1-B2: `/31` links give every cable its own unique IP address, making troubleshooting much clearer. Senior Detail: With `/31` addressing, `traceroute`, telemetry exporters, and ICMP errors identify the exact Spine-Leaf link experiencing drops. IP unnumbered (`ip unnumbered loopback0`) hides link identity behind `loopback0` in traceroute and complicates IPAM/ACL tooling, while only saving private RFC 1918 space.', difficulty: 'Senior' },
      { q: 'Why must Spine-Leaf underlay links use `no switchport` routed interfaces instead of trunked VLAN SVIs?', a: 'B1-B2: Routed ports remove Spanning Tree and L2 loops completely from the fabric core. Senior Detail: A trunked SVI transit link pulls the underlay into STP, VTP/VLAN pruning, and MAC learning domains. A stray VLAN or cabling swap can bridge transit VLANs across leaves, whereas `no switchport` pins each interface to an isolated L3 RIB entry with immediate hardware carrier failover.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'RFC 3021: Using 31-Bit Prefixes on IPv4 Point-to-Point Links', url: REFS.rfc3021 },
      { label: 'Cisco Nexus 9000 NX-OS Interfaces Configuration Guide 10.4(x)', url: REFS.nxInterfaces104 }
    ]
  });

  // =========================================================================
  // 2. evpn5d2b-ul-loopback-vtep-rid
  // =========================================================================
  addTopic(cisco, CAT, SUB_UL, {
    id: 'evpn5d2b-ul-loopback-vtep-rid',
    title: 'Dedicated Loopback0 BGP RID & Loopback1 VTEP NVE Separation vs Summarization Risks',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Separate control-plane identity (loopback0) from VXLAN NVE VTEP encapsulation (loopback1) and prove why summarizing VTEP /32 host routes in the underlay breaks EVPN reachability.',
    tags: ['Loopback', 'VTEP', 'NVE', 'BGP RID', 'Summarization', 'vPC Anycast VTEP'],
    overview: 'In a Cisco NX-OS VXLAN EVPN fabric, loopback interfaces serve two distinct architectural roles: **control-plane identity** (IGP/BGP router-ID and EVPN peering source) and **data-plane VXLAN tunnel termination** (`interface nve1` `source-interface`). Best practice separates these onto **`loopback0`** (control plane) and **`loopback1`** (VTEP NVE source), especially when vPC leaves require a shared **Anycast VTEP** secondary IP. Crucially, every VTEP `/32` address MUST be advertised as an exact host route across the underlay—summarizing VTEP prefixes at spine or area borders destroys VXLAN encapsulation.',
    keyConcepts: [
      { term: 'Control-Plane Separation (`loopback0`)', detail: '`loopback0` provides the immutable `/32` router-ID for OSPF/IS-IS/BGP and the source IP for `l2vpn evpn` BGP sessions. Separating it from the VTEP loopback allows control-plane policies, BFD/TTL security, and vPC peer independence without colliding with shared data-plane VTEP identities.' },
      { term: 'Data-Plane VTEP (`loopback1` & NVE Source)', detail: '`loopback1` binds to `interface nve1` (`source-interface loopback1`). On standalone leaves it holds a single `/32` PIP (Primary IP); on vPC VTEP pairs each peer keeps its unique primary `/32` (for local L3 routed/orphan traffic) plus an identical secondary `/32` **VIP (Anycast VTEP IP)** advertised by both peers.' },
      { term: 'Why Summarizing VTEP /32 Routes Breaks VXLAN', detail: 'VXLAN encapsulates frames to a remote VTEP `/32` learned as the BGP EVPN next-hop. If a Spine summarizes Leaf VTEPs into a `/24` aggregate, remote leaves cannot detect when an individual VTEP goes down (blackholing traffic to the summary), and vPC Anycast VTEP ECMP failovers break when one peer withdraws its `/32` while the summary stays alive.' },
      { term: 'Underlay-to-Overlay Loopback Reachability Rule', detail: 'A VTEP will not bring up `nve1` peers or install EVPN Type-2/Type-5 hardware adjacencies unless the remote VTEP `/32` resolves recursively in the default-VRF underlay RIB over physical Spine-Leaf ECMP paths—never across the vPC peer-link as a primary path.' }
    ],
    architectureDetails: [
      { term: 'vPC Anycast VTEP Primary vs Secondary IP', title: 'vPC Anycast VTEP Primary vs Secondary IP', detail: 'On a vPC VTEP pair, Leaf-1A uses `loopback1` primary `10.255.1.11/32` and Leaf-1B uses `10.255.1.12/32`, while both configure `ip address 10.255.1.110/32 secondary`. Both advertise `.110/32` into the underlay so remote leaves ECMP across all spines toward either peer for dual-homed vPC hosts.' },
      { term: 'Passive Interface & IGP Advertisement', title: 'Passive Interface & IGP Advertisement', detail: 'Always advertise `loopback0` and `loopback1` into the underlay IGP (`passive-interface` or `ip router ospf ... area 0`) or eBGP (`network <ip>/32`), ensuring `/32` host-route preservation (`ip ospf network point-to-point` is unnecessary on loopbacks because loopbacks already advertise `/32` in OSPF unless overridden).' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never configure OSPF `area range`, IS-IS `summary-address`, or BGP `aggregate-address summary-only` covering the VTEP `/32` pool! Doing so hides single-VTEP failures behind an aggregate, breaks vPC Anycast VTEP convergence, and causes silent blackholes when a leaf reloads or loses all spine uplinks.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Before changing `nve1 source-interface` or secondary VIPs on a live leaf, recognize that modifying `source-interface` bounces every VXLAN tunnel on that leaf. Perform changes per leaf during a drained window (`checkpoint pre-vtep-edit`), verify `show nve peers` and `show bgp l2vpn evpn summary`, and roll back via `rollback running-config checkpoint pre-vtep-edit`.' }
    ],
    cliConfigs: [
      {
        title: 'vPC Leaf Dedicated Loopback0 (RID) & Loopback1 (PIP + Anycast VIP) (Simulated evidence)',
        label: 'vPC Leaf Dedicated Loopback0 (RID) & Loopback1 (PIP + Anycast VIP) (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
! --- LEAF-1A (vPC Peer A) ---
interface loopback0
  description BGP_EVPN_RID_CONTROL_PLANE
  ip address 10.255.0.11/32
  ip router ospf UNDERLAY area 0.0.0.0

interface loopback1
  description VXLAN_NVE_VTEP_PIP_AND_VIP
  ip address 10.255.1.11/32
  ip address 10.255.1.110/32 secondary
  ip router ospf UNDERLAY area 0.0.0.0

interface nve1
  no shutdown
  host-reachability protocol bgp
  source-interface loopback1`
      },
      {
        title: 'Verify Exact /32 VTEP Preservation & NVE Binding (Simulated evidence)',
        label: 'Verify Exact /32 VTEP Preservation & NVE Binding (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
show ip route 10.255.1.0/24 longer-prefixes
show nve interface nve1 detail
show nve peers
show bgp l2vpn evpn summary`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show ip route 10.255.1.0/24 longer-prefixes` confirms exact `/32` host routes (`10.255.1.11/32`, `10.255.1.12/32`, `10.255.1.110/32` with ECMP next-hops across Spines), and `show nve interface nve1 detail` shows `Source-Interface: loopback1 (primary: 10.255.1.11, secondary: 10.255.1.110), State: Up`.',
    comparisonTable: {
      title: 'Shared Loopback vs Dedicated Loopback0 (RID) + Loopback1 (VTEP)',
      headers: ['Design Aspect', 'Single Shared Loopback0', 'Dedicated Loopback0 + Loopback1'],
      rows: [
        ['BGP EVPN & IGP RID', 'Shared with NVE source IP', 'Isolated on loopback0 (/32)'],
        ['VXLAN NVE Source', 'Same IP as BGP peering', 'Isolated on loopback1 (/32 PIP + VIP)'],
        ['vPC Anycast VTEP Support', 'Awkward (mixes BGP peer IP with shared VIP)', 'Clean (BGP peers via PIP/lo0; NVE uses secondary VIP)'],
        ['Control vs Data Isolation', 'Coupled fate & ACLs', 'Independent ACLs, telemetry, and NVE bounce isolation'],
        ['Underlay Summarization', 'Prohibited (/32 required)', 'Prohibited (/32 required for VTEP pool)']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Remote VTEP shows up in `show bgp l2vpn evpn` but `show nve peers` is empty or traffic to VM behind vPC pair blackholes',
        causes: [
          'Underlay summarized `10.255.1.0/24` instead of advertising exact `/32` routes, or `loopback1` was forgotten under `ip router ospf` / `network` statement.',
          'Secondary Anycast VIP (`10.255.1.110/32`) was configured on only one vPC peer or omitted from IGP.'
        ],
        resolution: [
          'Run `show ip route 10.255.1.110` on a remote Leaf and verify exact `/32` match with ECMP next-hops to both vPC peers via Spines.',
          'Remove any `area range` or `summary-address` on Spines and ensure `loopback1` belongs to the underlay IGP/BGP advertisement.'
        ]
      },
      {
        symptom: 'vPC Leaf pair experiences BGP EVPN session flaps or duplicate router-ID errors',
        causes: [
          'Engineer placed the shared Anycast secondary IP on `loopback0` instead of `loopback1`, causing BGP/OSPF RID collision.',
          'Both vPC peers were templated with the same primary `loopback0` IP.'
        ],
        resolution: [
          'Verify `show ip ospf` and `show bgp l2vpn evpn summary` to confirm unique `loopback0` RIDs per switch.',
          'Move the shared Anycast secondary `/32` strictly to `loopback1` bound to `interface nve1`.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: VTEP Loopback Separation & Summarization Failure Drill',
      objectives: ['Configure `loopback0` and `loopback1` (PIP + secondary VIP) on a vPC leaf pair', 'Demonstrate why summarizing VTEP `/32` routes causes silent VXLAN blackholing'],
      steps: [
        'Provision unique `loopback0` `/32` RIDs and `loopback1` PIPs plus a shared secondary Anycast VIP on Leaf-1A and Leaf-1B.',
        'Verify `show ip route 10.255.1.0/24 longer-prefixes` on Leaf-2 shows `/32` ECMP paths via all Spines.',
        'Document the exact packet-drop failure mode if an aggregate `10.255.1.0/24` replaced the `/32` routes and Leaf-1A lost all uplinks.'
      ]
    },
    interviewQA: [
      { q: 'Why do Cisco NX-OS EVPN designs separate `loopback0` (BGP RID) from `loopback1` (NVE VTEP)?', a: 'B1-B2: Keeping the routing identity separate from the VXLAN tunnel IP prevents control-plane and data-plane conflicts. Senior Detail: In vPC VTEP designs, both peers must share an identical secondary Anycast VTEP IP on `loopback1` for dual-homed host encapsulation, while each switch must maintain a unique `loopback0` for OSPF/IS-IS RIDs and independent BGP EVPN peering. Separation also lets engineers apply distinct CoPP, ACL, and monitoring policies.', difficulty: 'Foundation' },
      { q: 'Why must VTEP `/32` loopback routes NEVER be summarized in the VXLAN underlay?', a: 'B1-B2: Summarizing hides whether an individual leaf switch is actually reachable or down. Senior Detail: VXLAN EVPN resolves remote MAC/IP routes recursively to the remote VTEP `/32` next-hop. If a Spine summarizes `/32` VTEPs into a `/24`, a failed or isolated leaf still matches the aggregate, causing remote leaves to keep encapsulating frames into a blackhole—and breaking vPC Anycast VIP failover.', difficulty: 'Senior' },
      { q: 'On a vPC VTEP pair, what are the roles of the primary IP (PIP) and secondary IP (VIP) on `loopback1`?', a: 'B1-B2: The primary IP identifies the individual switch, while the shared secondary IP represents the vPC pair to the fabric. Senior Detail: Remote VTEPs encapsulate traffic destined for vPC-attached hosts to the shared secondary VIP so they can ECMP across both peers. Meanwhile, traffic sourced from orphan ports or local L3 SVIs uses each peer’s unique PIP so return traffic lands back on the exact originating switch.', difficulty: 'Senior' },
      { q: 'What happens if `loopback1` is reachable only across the vPC peer-link instead of the Spine uplinks?', a: 'B1-B2: Traffic takes an unintended detour across the peer-link and can trigger vPC loop-prevention drops. Senior Detail: If a leaf loses all Spine uplinks yet still advertises the shared Anycast VIP via the peer-link, remote leaves bounce traffic through the healthy peer and over the peer-link; worse, vPC orphan-port and peer-link forwarding rules can drop encapsulated VXLAN frames unless underlay backup routing and `nve` peer-link isolation are properly engineered.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS VXLAN BGP EVPN Configuration Guide 10.4(x)', url: REFS.nxVxlan104 },
      { label: 'RFC 7348: Virtual eXtensible Local Area Network (VXLAN)', url: REFS.rfc7348 }
    ]
  });

  // =========================================================================
  // 3. evpn5d2b-ul-ospf-underlay
  // =========================================================================
  addTopic(cisco, CAT, SUB_UL, {
    id: 'evpn5d2b-ul-ospf-underlay',
    title: 'OSPFv2/v3 Underlay on NX-OS: Point-to-Point Links, Reference Bandwidth, Area 0 & Graceful Restart',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Deploy a deterministic single-Area-0 OSPFv2/v3 underlay on Nexus 9000 using point-to-point link types, 100G/400G reference bandwidth, passive loopbacks, and non-disruptive graceful restart.',
    tags: ['OSPFv2', 'OSPFv3', 'Underlay', 'Point-to-Point', 'Area 0', 'Graceful Restart'],
    overview: 'For enterprise teams transitioning from Cisco Catalyst campus networks, **OSPFv2/v3** in a flat **single Area 0** is the fastest underlay IGP to adopt and troubleshoot on Nexus 9000. However, default OSPF settings assume 1990s Ethernet broadcast media: DR/BDR elections slow convergence and bloat Type-2 Network LSAs, while the default 40 Gbps (or legacy 100 Mbps) reference bandwidth collapses 10G, 25G, 100G, and 400G costs to `1`. A production EVPN underlay mandates `ip ospf network point-to-point` on every Spine-Leaf link, scaled `auto-cost reference-bandwidth`, explicit Area 0 design, and coordinated **Graceful Restart (NSF)**.',
    keyConcepts: [
      { term: 'Point-to-Point Link Type (`ip ospf network point-to-point`)', detail: 'Every Spine-Leaf `/31` routed port is an Ethernet broadcast interface by default, triggering a 40-second Wait timer DR/BDR election and generating unnecessary Type-2 LSAs. Setting `ip ospf network point-to-point` eliminates DR/BDR elections, shrinks the LSDB, and accelerates adjacency bring-up to sub-second.' },
      { term: 'Reference Bandwidth Scaling (`400 gbps` / `1000 gbps`)', detail: 'NX-OS defaults `auto-cost reference-bandwidth` to `40000` Mbps (40 Gbps), making 40G, 100G, and 400G links all calculate `cost = 1`. Raising reference bandwidth uniformly across every switch (e.g., `auto-cost reference-bandwidth 400 gbps` or `1000 gbps`) restores metric differentiation so 100G/400G spines are never tied with degraded 10G/25G links.' },
      { term: 'Single Area 0 vs Multi-Area Spine-Leaf', detail: 'Clos fabrics are small-diameter, regular topologies (typically 20–500 switches) with only P2P transit links and `/32` loopbacks. Running a single Area 0 avoids ABR complexity, prevents inadvertent VTEP `/32` summarization at area boundaries, and keeps SPF runtimes under a few milliseconds.' },
      { term: 'Graceful Restart (IETF RFC 3623 / Helper Mode)', detail: 'During an NX-OS control-plane restart or ISSU, **Graceful Restart** lets the restarting switch notify neighbors via Grace-LSAs so peers keep forwarding packets using existing hardware FIB entries while OSPF adjacencies rebuild without triggering a fabric-wide reconvergence storm.' }
    ],
    architectureDetails: [
      { term: 'Authentication & Passive Boundary Hygiene', title: 'Authentication & Passive Boundary Hygiene', detail: 'Enable `passive-interface default` (or explicitly set loopbacks passive and avoid enabling OSPF on host/edge SVIs) so OSPF never forms rogue adjacencies toward tenant VMs, firewalls, or server NICs. Use SHA-256 / keychain authentication on inter-rack or border P2P links if required by security policy.' },
      { term: 'OSPFv3 for Dual-Stack / IPv6 Underlays', title: 'OSPFv3 for Dual-Stack / IPv6 Underlays', detail: 'When building an IPv6 underlay (RFC 5308), NX-OS runs `feature ospfv3` with `ipv6 router ospfv3 UNDERLAY area 0.0.0.0` and `ospfv3 network point-to-point` directly over IPv6 Link-Local addresses, keeping the same Area 0 and reference-bandwidth principles.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Changing `auto-cost reference-bandwidth` on only a subset of Spine/Leaf switches creates asymmetric routing metrics and suboptimal ECMP tie-breaking. Never leave one peer as `broadcast` while the other is `point-to-point`—neighbors may reach `FULL` state yet fail to install routes due to mismatched LSA link types!' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'When tuning OSPF reference bandwidth or timers fabric-wide, apply changes first to drained/redundant Spines, validate `show ip ospf database` and `show ip route` ECMP symmetry, and retain an NX-OS `checkpoint pre-ospf-tune` for immediate `rollback running-config checkpoint pre-ospf-tune`.' }
    ],
    cliConfigs: [
      {
        title: 'NX-OS Production OSPFv2 Underlay Process & Interface Template (Simulated evidence)',
        label: 'NX-OS Production OSPFv2 Underlay Process & Interface Template (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
feature ospf
feature bfd

router ospf UNDERLAY
  router-id 10.255.0.11
  auto-cost reference-bandwidth 400 gbps
  maximum-paths 16
  graceful-restart
  log-adjacency-changes detail
  passive-interface default

interface loopback0
  ip router ospf UNDERLAY area 0.0.0.0

interface loopback1
  ip router ospf UNDERLAY area 0.0.0.0

interface Ethernet1/49
  description TO-SPINE1-E1/1
  no switchport
  mtu 9216
  ip address 10.10.1.1/31
  ip router ospf UNDERLAY area 0.0.0.0
  ip ospf network point-to-point
  no ip ospf passive-interface
  ip ospf bfd
  no shutdown`
      },
      {
        title: 'OSPFv2 Point-to-Point, Reference Bandwidth & ECMP Audit (Simulated evidence)',
        label: 'OSPFv2 Point-to-Point, Reference Bandwidth & ECMP Audit (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
show ip ospf UNDERLAY
show ip ospf neighbors detail
show ip ospf interface Ethernet1/49 | include Type|Cost|BFD
show ip ospf database | include Router|Network`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show ip ospf interface Ethernet1/49` reports `Network Type POINT_TO_POINT, Cost: 4` (for 100G against 400G reference), `BFD enabled`, and `show ip ospf database` contains zero Type-2 Network LSAs (`Network` section empty) across the entire fabric.',
    comparisonTable: {
      title: 'Default NX-OS OSPF vs Hardened EVPN Underlay OSPF',
      headers: ['Parameter', 'NX-OS OSPF Default', 'Hardened VXLAN Underlay OSPF'],
      rows: [
        ['Interface Network Type', 'Broadcast (40s Wait, DR/BDR election)', 'Point-to-Point (no DR/BDR, no Type-2 LSA)'],
        ['Reference Bandwidth', '40 Gbps (100G & 400G both cost 1)', '400 Gbps or 1000 Gbps uniformly across fabric'],
        ['Maximum ECMP Paths', '8 paths', '16 or 32 paths (matching Spine count)'],
        ['Passive Interfaces', 'None (Hellos sent everywhere)', 'passive-interface default; explicit active uplinks'],
        ['Failure Detection', '10s Hello / 40s Dead', 'Hardware BFD (e.g., 50ms/100ms x 3) + Graceful Restart']
      ]
    },
    troubleshooting: [
      {
        symptom: 'OSPF neighbors show `FULL/ -` on one side and `FULL/DR` on the other, and VTEP routes are missing from the RIB',
        causes: [
          'One side has `ip ospf network point-to-point` while the peer remained in default `broadcast` mode.',
          'SPF calculation fails because Type-1 Router LSA points to a transit P2P link while the peer expects a Type-2 Network LSA.'
        ],
        resolution: [
          'Check `show ip ospf interface <int>` on both Spine and Leaf to confirm both report `Network Type POINT_TO_POINT`.',
          'Apply `ip ospf network point-to-point` on the mismatched interface and verify Type-2 LSAs disappear from `show ip ospf database`.'
        ]
      },
      {
        symptom: 'Traffic prefers a degraded 10G backup link equally with healthy 100G Spine uplinks',
        causes: [
          'Default `auto-cost reference-bandwidth` (40 Gbps) assigns cost `1` to 40G/100G/400G, or manual costs were left unadjusted.',
          'Reference bandwidth was updated on Leaves but omitted on Spines.'
        ],
        resolution: [
          'Standardize `auto-cost reference-bandwidth 400 gbps` (or `1000 gbps`) across every Spine and Leaf in `router ospf UNDERLAY`.',
          'Confirm symmetric interface costs with `show ip ospf interface brief`.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Hardened Area 0 Point-to-Point OSPF Underlay',
      objectives: ['Configure NX-OS OSPFv2 with `point-to-point`, `passive-interface default`, and `400 gbps` reference bandwidth', 'Verify zero Type-2 Network LSAs and symmetric ECMP next-hops'],
      steps: [
        'Enable `feature ospf` and configure `router ospf UNDERLAY` with `auto-cost reference-bandwidth 400 gbps` and `passive-interface default`.',
        'Bind `loopback0` and `loopback1` into Area 0 and configure `no ip ospf passive-interface` + `ip ospf network point-to-point` on Spine-Leaf links.',
        'Inspect `show ip ospf database` to prove no Type-2 Network LSAs exist and check `show ip route 10.255.1.0/24 longer-prefixes`.'
      ]
    },
    interviewQA: [
      { q: 'Why should every Spine-Leaf OSPF link use `ip ospf network point-to-point`?', a: 'B1-B2: It skips the DR/BDR election so links come up faster and the OSPF database stays smaller. Senior Detail: On an Ethernet P2P link, default broadcast mode triggers a 40-second Wait timer for DR election and generates a Type-2 Network LSA per link. Setting `point-to-point` removes DR/BDR state machines, halves LSDB size, prevents Type-1/Type-2 mismatch blackholes, and yields immediate SPF convergence.', difficulty: 'Foundation' },
      { q: 'What breaks if one side of an OSPF Spine-Leaf link is `point-to-point` and the other is `broadcast`?', a: 'B1-B2: The neighbors still form a `FULL` adjacency, but neither installs routes across that link. Senior Detail: Hello packets do not carry network type, so OSPF reaches `FULL`. However, the `point-to-point` router advertises a Type-1 Router-to-Router link while the `broadcast` router advertises a Transit link to a Type-2 DR LSA. During SPF, the back-link validation fails and routes are silently dropped from the RIB.', difficulty: 'Senior' },
      { q: 'Why is the default NX-OS `auto-cost reference-bandwidth` insufficient for modern 100G/400G VXLAN fabrics?', a: 'B1-B2: The default 40 Gbps reference makes 40G, 100G, and 400G links all look like the same cost of 1. Senior Detail: OSPF calculates interface cost as `reference-bandwidth / interface-bandwidth` (minimum 1). With 40 Gbps default, a 100G or 400G link receives cost 1, masking speed differences in mixed-speed fabrics or during port-channel member degradation. Raising it to `400 gbps` or `1000 gbps` preserves accurate metric granularity.', difficulty: 'Intermediate' },
      { q: 'How does `passive-interface default` protect an OSPF EVPN underlay?', a: 'B1-B2: It stops OSPF from sending Hello packets or forming accidental neighbors on server-facing ports. Senior Detail: In a multi-tenant data center, enabling OSPF broadly via network statements risks forming rogue OSPF adjacencies with hypervisors, virtual appliances, or external routers—potentially injecting malicious `/32` routes or destabilizing the fabric. `passive-interface default` enforces an explicit allow-list on Spine-Leaf links only.', difficulty: 'Senior' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS Unicast Routing Configuration Guide 10.4(x)', url: REFS.nxUnicast104 },
      { label: 'RFC 2328: OSPF Version 2', url: REFS.rfc2328 }
    ]
  });

  // =========================================================================
  // 4. evpn5d2b-ul-isis-underlay
  // =========================================================================
  addTopic(cisco, CAT, SUB_UL, {
    id: 'evpn5d2b-ul-isis-underlay',
    title: 'IS-IS Level-2 Flat Underlay on NX-OS: NET/NSAP Addressing, Wide Metrics & Fast Flooding',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Architect a carrier-grade IS-IS Level-2 flat underlay on Nexus 9000 with deterministic NET/NSAP encoding, wide metrics, point-to-point circuits, and fast LSP flooding.',
    tags: ['IS-IS', 'Level-2', 'NET', 'NSAP', 'Wide Metrics', 'Underlay'],
    overview: 'While OSPF dominates enterprise campus deployments, **IS-IS (Intermediate System to Intermediate System)** is favored by service providers and large-scale data centers as an EVPN underlay. Because IS-IS encapsulates directly over Layer 2 frames (CLNS) without needing IPv4/IPv6 transport for hellos, it is inherently immune to IP spoofing from off-link sources and handles dual-stack IPv4/IPv6 in a single protocol topology. On NX-OS, a **flat Level-2-only** design eliminates L1/L2 area border complexity, uses **wide metrics** (`metric-style wide`) for modern 100G/400G granularity, and leverages **LSP fast-flooding** and PRC (Partial Route Calculation) for rapid convergence.',
    keyConcepts: [
      { term: 'NET / NSAP Addressing Derived from Loopback0', detail: 'Every IS-IS router requires a unique Network Entity Title (NET), formatted `49.<area>.<system-id>.00` (for example, `49.0001.0102.5500.0011.00` directly encoding `10.255.0.11` in BCD/hex). Encoding `loopback0` into the 6-byte System ID makes `show isis adjacency` immediately human-readable.' },
      { term: 'Flat Level-2-Only Topology (`is-type level-2-only`)', detail: 'Forcing both the IS-IS process and every P2P circuit to `level-2-only` avoids running two separate SPF databases (L1 and L2) on every switch, eliminates L1/L2 attachment-bit default-route leaks, and scales cleanly across hundreds of Spine-Leaf nodes.' },
      { term: 'Wide Metrics (`metric-style wide`)', detail: 'Legacy narrow IS-IS metrics cap interface cost at `63` (6 bits) and path cost at `1023`. Enabling `metric-style wide` unlocks 24-bit per-link metrics (up to 16,777,215) and 32-bit path metrics, which is mandatory for meaningful 10G/25G/100G/400G cost differentiation and future Segment Routing extensions.' },
      { term: 'PRC Separation & Fast LSP Flooding', detail: 'Unlike OSPF where adding a `/32` loopback forces a full Router LSA topology recalculation unless iSPF is tuned, IS-IS separates topology (IS reachability TLVs) from IP prefixes (IP reachability TLVs). A leaf loopback change triggers only a fast **Partial Route Calculation (PRC)** rather than a full Dijkstra SPF.' }
    ],
    architectureDetails: [
      { term: 'Point-to-Point Circuits & MTU Padding', title: 'Point-to-Point Circuits & MTU Padding', detail: 'Configure `isis network point-to-point` on every Spine-Leaf interface to remove DIS (Designated Intermediate System) election and CSNP periodic overhead. Note that IS-IS pads IIH (Hello) packets to full interface MTU (`hello-padding`), automatically catching jumbo MTU mismatches before an adjacency ever forms!' },
      { term: 'Dual-Stack IPv4/IPv6 Simplicity', title: 'Dual-Stack IPv4/IPv6 Simplicity', detail: 'Adding an IPv6 underlay to an existing IPv4 IS-IS fabric requires only enabling `address-family ipv6 unicast` under `router isis` and `ipv6 router isis UNDERLAY` on interfaces—using the exact same L2 adjacencies and NET without running a second routing daemon.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never mix `metric-style narrow` and `metric-style wide` (without `transition`) across switches in the same fabric: routers with narrow-only vs wide-only ignore each other’s reachability TLVs, causing silent partial blackholes despite `UP` adjacencies. Also ensure System IDs are globally unique across all Leaves and Spines.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Before modifying IS-IS `metric-style`, `reference-bandwidth`, or `is-type` on a live Spine-Leaf node, drain the node cleanly with `set-overload-bit` under `router isis UNDERLAY`, snapshot `checkpoint pre-isis-change`, apply and verify `show isis database` + `show ip route`, and revert via `rollback running-config checkpoint pre-isis-change` if needed.' }
    ],
    cliConfigs: [
      {
        title: 'NX-OS Flat Level-2 IS-IS Underlay with Wide Metrics (Simulated evidence)',
        label: 'NX-OS Flat Level-2 IS-IS Underlay with Wide Metrics (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
feature isis
feature bfd

router isis UNDERLAY
  net 49.0001.0102.5500.0011.00
  is-type level-2-only
  log-adjacency-changes
  address-family ipv4 unicast
    metric-style wide
    maximum-paths 16
    reference-bandwidth 400 gbps

interface loopback0
  ip router isis UNDERLAY
  isis passive-interface level-2

interface loopback1
  ip router isis UNDERLAY
  isis passive-interface level-2

interface Ethernet1/49
  description TO-SPINE1-E1/1
  no switchport
  mtu 9216
  ip address 10.10.1.1/31
  ip router isis UNDERLAY
  isis circuit-type level-2-only
  isis network point-to-point
  isis bfd
  no shutdown`
      },
      {
        title: 'IS-IS Adjacency, Wide-Metric LSP & Route Audit (Simulated evidence)',
        label: 'IS-IS Adjacency, Wide-Metric LSP & Route Audit (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
show isis adjacency
show isis interface Ethernet1/49
show isis database detail | include TLV|Metric|IPv4
show isis route`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show isis adjacency` reports `UP` `L2` neighbors using `P2P` circuits, `show isis database detail` shows Extended IP Reachability TLV 135 (`wide` metrics) advertising `/32` loopbacks (`10.255.0.11/32`, `10.255.1.11/32`), and `hello-padding` confirms consistent 9216-byte MTU.',
    comparisonTable: {
      title: 'OSPFv2/v3 vs IS-IS Level-2 as a VXLAN EVPN Underlay',
      headers: ['Dimension', 'OSPFv2 / OSPFv3 (Area 0)', 'IS-IS (Flat Level-2)'],
      rows: [
        ['Transport Layer', 'IPv4 Protocol 89 / IPv6 Protocol 89', 'Native Layer 2 (CLNS) — no IP needed for Hellos'],
        ['MTU Mismatch Handling', 'Requires matching DBDs (mtu-ignore trap)', 'Pads IIH Hellos to MTU — blocks broken jumbo links immediately'],
        ['Dual-Stack IPv4 + IPv6', 'Two processes (OSPFv2 + OSPFv3)', 'Single process (`address-family ipv4` + `ipv6`)'],
        ['Prefix Flap Impact', 'Full or iSPF per Type-1 change', 'PRC only (no full SPF for `/32` loopback changes)'],
        ['Enterprise Familiarity', 'Very high (Catalyst heritage)', 'Moderate (SP/hyperscale heritage; NSAP NET learning curve)']
      ]
    },
    troubleshooting: [
      {
        symptom: 'IS-IS adjacency fails to come UP between Spine and Leaf even though `ping` passes across the /31 link',
        causes: [
          'IS-IS Hello (IIH) packets are padded to full interface MTU (`9216`); an underlying transport or mismatched interface MTU drops the padded IIH frames while small 100-byte pings pass.',
          'Duplicate System ID in `net` between two routers, or mismatched `is-type` (`level-1-only` vs `level-2-only`).'
        ],
        resolution: [
          'Inspect `show interface Ethernet1/49 | include MTU` on both sides and confirm `system jumbomtu 9216` matches end-to-end.',
          'Run `show isis interface` and `show isis` to confirm unique System IDs and matching `level-2-only` circuit types.'
        ]
      },
      {
        symptom: 'IS-IS neighbors are UP in `show isis adjacency`, but remote VTEP /32 routes are absent from `show ip route`',
        causes: [
          'One switch uses `metric-style narrow` (TLV 128) while others use `metric-style wide` (TLV 135).',
          'Loopbacks lack `ip router isis UNDERLAY` or `isis passive-interface level-2`.'
        ],
        resolution: [
          'Verify `metric-style wide` under `address-family ipv4 unicast` on every router in the fabric.',
          'Verify `show isis database detail` includes `Extended IP Reachability` TLVs for all `/32` loopbacks.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Flat Level-2 IS-IS Underlay with BCD-Encoded NETs',
      objectives: ['Encode `loopback0` IPv4 addresses into deterministic IS-IS NETs', 'Configure `level-2-only`, `metric-style wide`, and `isis network point-to-point` on NX-OS'],
      steps: [
        'Convert `10.255.0.1` (`0102.5500.0001`) and `10.255.0.11` (`0102.5500.0011`) into `49.0001.<sysid>.00` NET strings.',
        'Configure `router isis UNDERLAY` with `is-type level-2-only` and `metric-style wide` on Spine and Leaf nodes.',
        'Verify padded IIH bring-up, zero DIS elections, and `show isis route` ECMP paths for `loopback1` VTEP `/32` addresses.'
      ]
    },
    interviewQA: [
      { q: 'Why does IS-IS catch Jumbo MTU mismatches faster and more safely than OSPF?', a: 'B1-B2: IS-IS pads its Hello packets up to the full interface MTU, so a link with broken jumbo frames never forms a neighbor relationship. Senior Detail: By default, IS-IS pads IIH Hellos (`hello-padding`) to the interface MTU (9216 bytes). If any port or optical transport silently drops frames above 1500 bytes, the IS-IS adjacency never comes UP—preventing silent VXLAN blackholes. OSPF only checks MTU in DBD headers and can be accidentally bypassed with `mtu-ignore`.', difficulty: 'Senior' },
      { q: 'What is the purpose of `is-type level-2-only` and `metric-style wide` in an NX-OS IS-IS underlay?', a: 'B1-B2: `level-2-only` keeps the fabric in one flat routing area, and `wide` metrics give high-speed links accurate costs. Senior Detail: Setting `level-2-only` prevents running dual L1/L2 SPF engines and eliminates L1/L2 boundary summarization issues. `metric-style wide` expands link metrics from 6-bit (max 63) to 24-bit TLVs (TLV 135), enabling proper differentiation across 10G, 25G, 100G, and 400G links.', difficulty: 'Intermediate' },
      { q: 'Why is IS-IS inherently resistant to IP-based control-plane spoofing on Spine-Leaf links?', a: 'B1-B2: IS-IS runs directly over Layer 2 Ethernet frames rather than over IP packets. Senior Detail: Unlike OSPF (IP protocol 89) or BGP (TCP port 179), IS-IS encapsulates PDUs inside raw 802.3/LLC Layer 2 frames (multicast MAC `0180.c200.0014`/`0015`). Off-link attackers cannot route forged IS-IS packets across L3 hops toward the switch CPU.', difficulty: 'Senior' },
      { q: 'How does IS-IS handle a `/32` VTEP loopback change differently from a link topology change?', a: 'B1-B2: Loopback additions only trigger a lightweight prefix update rather than recalculating the whole graph. Senior Detail: IS-IS decouples link topology (IS Neighbor TLVs) from attached IP prefixes (Extended IP Reachability TLVs). Adding or withdrawing a leaf `loopback1` `/32` runs a Partial Route Calculation (PRC) over the existing SPT rather than a full Dijkstra SPF run, keeping convergence deterministic at scale.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS Unicast Routing Configuration Guide 10.4(x)', url: REFS.nxUnicast104 },
      { label: 'RFC 5308: Routing IPv6 with IS-IS', url: REFS.rfc5308 }
    ]
  });

  // =========================================================================
  // 5. evpn5d2b-ul-ebgp-underlay
  // =========================================================================
  addTopic(cisco, CAT, SUB_UL, {
    id: 'evpn5d2b-ul-ebgp-underlay',
    title: 'Two-AS vs Multi-AS eBGP Underlay: ASN Scheme, maximum-paths & Next-Hop Rewrite Traps',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Evaluate Two-AS vs Multi-AS RFC 7938 eBGP underlay architectures on Nexus 9000, avoiding AS-path loop rejection, path-hunting, and overlay next-hop rewrite bugs.',
    tags: ['eBGP', 'RFC 7938', 'Two-AS', 'Multi-AS', 'Next-Hop', 'Underlay'],
    overview: 'Inspired by hyperscale data centers (**RFC 7938**), **eBGP** can replace OSPF/IS-IS entirely as the VXLAN underlay, running a single routing protocol family across both underlay IPv4 and overlay EVPN—or running eBGP underlay beneath iBGP EVPN route-reflectors. Designing an eBGP underlay requires choosing between the **Two-AS** model (all Spines in one ASN, all Leaves in a second ASN) and the **Multi-AS** model (shared Spine ASN, unique 4-byte private ASN per Leaf/vPC pair), while carefully managing `maximum-paths`, AS-path loop overrides, and **`next-hop` rewrite** coupling with the EVPN overlay.',
    keyConcepts: [
      { term: 'Multi-AS eBGP Model (RFC 7938 Standard)', detail: 'All Spines share a single ASN (e.g., `65000`) while every Leaf—or each vPC Leaf pair—receives a unique ASN (`65101`, `65102`, or 4-byte `4200000101`). Spines never bounce Leaf routes to each other if Spines share `65000`, and Leaves accept peer-Leaf prefixes cleanly without AS-path loop overrides.' },
      { term: 'Two-AS eBGP Model & AS-Path Loop Trap', detail: 'Every Spine shares ASN `65000` and every Leaf shares ASN `65100`. Because BGP rejects prefixes containing its own ASN (`65100`), Leaves silently drop every other Leaf’s `/32` VTEP loopback unless `allowas-in 1` on Leaves (or `as-override` / `disable-peer-as-check` on Spines) is explicitly configured.' },
      { term: 'Underlay IPv4 vs Overlay EVPN Coupling (`next-hop-unchanged`)', detail: 'When EVPN rides over the same eBGP sessions instead of separate loopback iBGP sessions, eBGP by default rewrites `next-hop` to the Spine’s `/31` interface IP on every hop—forcing the Spine into the VXLAN data path (breaking Spine-as-pure-transit!). Spines must apply `next-hop-unchanged` for `l2vpn evpn` while retaining normal next-hop-self on IPv4 underlay routes.' },
      { term: 'ECMP & `bgp bestpath as-path multipath-relax`', detail: 'In a symmetric Clos fabric, `maximum-paths 16` enables eBGP ECMP across Spines. If different Spines or pods ever introduce unequal AS-path lengths or distinct Spine ASNs, `bestpath as-path multipath-relax` is required so BGP hashes across equal-length paths with differing AS numbers.' }
    ],
    architectureDetails: [
      { term: 'Path-Hunting & Dampening Mitigation', title: 'Path-Hunting & Dampening Mitigation', detail: 'In Two-AS or Multi-AS eBGP, if a Leaf reloads or loses uplinks, Spines briefly explore alternate paths through peer Leaves if transit filtering is lax. Always apply strict prefix-lists (`ONLY_LOOPBACKS` `/32` ge 32 le 32) on Spine-Leaf eBGP sessions so Leaves never act as transit routers between Spines.' },
      { term: 'vPC Pair ASN Alignment in Multi-AS', title: 'vPC Pair ASN Alignment in Multi-AS', detail: 'In a Multi-AS fabric, both switches in a vPC VTEP pair can share the same Leaf ASN (with `allowas-in 1` if needed for peer communication over Spines) or take unique ASNs—using the same ASN on a vPC pair ensures identical AS-path lengths for Anycast VTEP `/32` prefixes at remote Leaves.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never deploy eBGP `l2vpn evpn` across Spines without `next-hop-unchanged` on the Spine `l2vpn evpn` address-family AND `retain route-target all` on Spines! Forgetting `next-hop-unchanged` rewrites every EVPN route next-hop to the Spine, causing Spines to attempt VXLAN decapsulation or drop traffic; forgetting `retain route-target all` drops all EVPN routes on Spines that have no local VRFs.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'When modifying eBGP ASNs, `allowas-in`, or `next-hop-unchanged` policies on a live Spine, drain the Spine first using `bgp graceful-shutdown` (RFC 8326), capture `checkpoint pre-ebgp-policy`, apply the route-map/AF update, verify `show bgp ipv4 unicast` + `show bgp l2vpn evpn` next-hops, and revert via `rollback running-config checkpoint pre-ebgp-policy` on anomaly.' }
    ],
    cliConfigs: [
      {
        title: 'Multi-AS eBGP Underlay (Spine AS 65000 & Leaf AS 65101) (Simulated evidence)',
        label: 'Multi-AS eBGP Underlay (Spine AS 65000 & Leaf AS 65101) (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
! --- SPINE-1 (ASN 65000) ---
feature bgp
router bgp 65000
  router-id 10.255.0.1
  address-family ipv4 unicast
    maximum-paths 16
  neighbor 10.10.1.1
    remote-as 65101
    address-family ipv4 unicast
      route-map ALLOW_VTEP_LO_32 in

! --- LEAF-1 (ASN 65101) ---
feature bgp
router bgp 65101
  router-id 10.255.0.11
  address-family ipv4 unicast
    maximum-paths 16
    network 10.255.0.11/32
    network 10.255.1.11/32
  neighbor 10.10.1.0
    remote-as 65000
    address-family ipv4 unicast
      route-map ALLOW_VTEP_LO_32 out`
      },
      {
        title: 'Two-AS Trap Fix & Spine EVPN Next-Hop-Unchanged Verification (Simulated evidence)',
        label: 'Two-AS Trap Fix & Spine EVPN Next-Hop-Unchanged Verification (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
! Two-AS Leaf (all Leaves share AS 65100) requires allowas-in 1:
!   neighbor 10.10.1.0 -> address-family ipv4 unicast -> allowas-in 1
! If EVPN also rides eBGP on Spine, preserve VTEP next-hop & RT:
!   address-family l2vpn evpn -> retain route-target all
!   neighbor 10.10.1.1 -> address-family l2vpn evpn -> next-hop-unchanged

show bgp ipv4 unicast summary
show bgp ipv4 unicast 10.255.1.12/32
show bgp l2vpn evpn 192.0.2.10`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show bgp ipv4 unicast 10.255.1.12/32` displays `16` (or matching Spine-count) ECMP paths via Spine `/31` next-hops, and `show bgp l2vpn evpn` confirms the EVPN Type-2/Type-5 `next-hop` points directly to the remote Leaf VTEP `10.255.1.12` rather than being rewritten to a Spine interface.',
    comparisonTable: {
      title: 'Two-AS vs Multi-AS eBGP Underlay (RFC 7938)',
      headers: ['Criteria', 'Two-AS eBGP (Spine AS + Shared Leaf AS)', 'Multi-AS eBGP (Spine AS + Unique Leaf AS)'],
      rows: [
        ['ASN Planning', 'Trivial (only 2 ASNs total)', 'Requires per-Leaf/pair ASN table (4-byte private)'],
        ['AS-Path Loop Handling', 'Requires `allowas-in 1` or `as-override`', 'Native eBGP loop prevention works untouched'],
        ['Path-Hunting Risk', 'Higher if Leaf transit filtering is missing', 'Lower (unique Leaf ASNs prevent loop ambiguity)'],
        ['Template Uniformity', 'Identical BGP ASN config on every Leaf', 'Parameterized per-Leaf ASN via Ansible/NDFC'],
        ['RFC 7938 Alignment', 'Simplified enterprise variant', 'Strict RFC 7938 hyperscale standard']
      ]
    },
    troubleshooting: [
      {
        symptom: 'In a Two-AS eBGP underlay, Leaves receive zero remote VTEP /32 routes from Spines even though `show bgp ipv4 unicast summary` is Established',
        causes: [
          'All Leaves share ASN `65100`, so receiving a route originated by a peer Leaf with `AS_PATH: 65000 65100` triggers BGP’s built-in AS-path loop check and drops it.',
          'Prefix-list on Spine or Leaf drops `/32` advertisements.'
        ],
        resolution: [
          'Add `allowas-in 1` under the Spine neighbor’s `address-family ipv4 unicast` on Leaves (or `disable-peer-as-check` / `as-override` on Spines) and verify with `show bgp ipv4 unicast neighbors <ip> received-routes`.',
          'Prefer strict prefix-lists (`le 32 ge 32`) on Spine-Leaf links so Leaves cannot become accidental transit routers when `allowas-in` is active.'
        ]
      },
      {
        symptom: 'VXLAN EVPN routes appear in BGP, but Leaf-to-Leaf tenant traffic hits the Spine CPU or fails completely',
        causes: [
          'EVPN runs over the eBGP sessions, and Spine omitted `next-hop-unchanged` under `address-family l2vpn evpn`, rewriting the EVPN next-hop to the Spine `/31` IP.',
          'Spine omitted `retain route-target all` so EVPN routes were discarded at the Spine.'
        ],
        resolution: [
          'Configure `retain route-target all` globally under `address-family l2vpn evpn` and `next-hop-unchanged` per neighbor on Spines, then run `clear bgp l2vpn evpn * soft`.',
          'Confirm EVPN `next-hop` equals the remote Leaf `loopback1` VTEP IP.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Multi-AS eBGP Underlay & Next-Hop Coupling Audit',
      objectives: ['Build a Multi-AS eBGP IPv4 underlay advertising `loopback0` and `loopback1` `/32` prefixes', 'Verify ECMP multipathing and contrast `next-hop-unchanged` behavior for EVPN'],
      steps: [
        'Assign ASN `65000` to Spines and `65101`/`65102` to Leaves with `/31` P2P eBGP sessions.',
        'Advertise only `/32` loopbacks using a strict `prefix-list` (`ge 32 le 32`) and enable `maximum-paths 16`.',
        'Test what happens when `allowas-in 1` is omitted in a Two-AS variant and inspect `show bgp ipv4 unicast <vtep-ip>`.'
      ]
    },
    interviewQA: [
      { q: 'What is the operational difference between Two-AS and Multi-AS eBGP underlays?', a: 'B1-B2: Two-AS uses one ASN for all Spines and one shared ASN for all Leaves, while Multi-AS gives each Leaf its own ASN. Senior Detail: Multi-AS follows RFC 7938 so native BGP AS-path loop prevention works cleanly without `allowas-in` or `as-override` overrides, making path-hunting easier to prevent. Two-AS simplifies manual config templates by giving every Leaf the same ASN, at the cost of requiring `allowas-in 1` and strict transit filtering.', difficulty: 'Senior' },
      { q: 'Why does eBGP EVPN on Spines require `next-hop-unchanged` and `retain route-target all`?', a: 'B1-B2: Spines must pass EVPN routes along without dropping them or putting themselves in the tunnel path. Senior Detail: Spines normally have no tenant VRFs or NVE interfaces, so BGP’s automatic route-target filter drops EVPN routes unless `retain route-target all` is set. Furthermore, standard eBGP rewrites `next-hop` to the Spine’s `/31` IP; `next-hop-unchanged` preserves the originating Leaf’s VTEP `/32` IP so Leaves encapsulate VXLAN directly to Leaves.', difficulty: 'Principal' },
      { q: 'Why must Leaves in a Two-AS eBGP fabric enforce strict outbound/inbound prefix-lists on Spine links?', a: 'B1-B2: Allowing your own ASN back in (`allowas-in`) removes a safety check against routing loops. Senior Detail: Because `allowas-in 1` lets a Leaf accept prefixes containing its own ASN, a misconfigured redistribution or leaked `/31` could loop via a Leaf as transit between Spines. Strict `/32`-only loopback prefix-lists ensure Leaves never advertise Spine-learned routes back to other Spines.', difficulty: 'Senior' },
      { q: 'When should an engineer pair an eBGP IPv4 underlay with an iBGP EVPN overlay instead of pure eBGP for both?', a: 'B1-B2: Separating underlay eBGP from overlay iBGP avoids touching `next-hop-unchanged` rules and isolates control planes. Senior Detail: Running eBGP for underlay `/32` reachability and iBGP (`loopback0` to Spine Route Reflectors) for `l2vpn evpn` guarantees iBGP automatically preserves EVPN `next-hop` without special overrides and decouples physical link flaps from EVPN peer sessions—at the minor cost of managing two BGP sessions or one hybrid ASN scheme.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'RFC 7938: Use of BGP for Routing in Large-Scale Data Centers', url: REFS.rfc7938 },
      { label: 'Cisco Nexus 9000 NX-OS Unicast Routing Configuration Guide 10.4(x)', url: REFS.nxUnicast104 }
    ]
  });

  // =========================================================================
  // 6. evpn5d2b-ul-ecmp-hashing
  // =========================================================================
  addTopic(cisco, CAT, SUB_UL, {
    id: 'evpn5d2b-ul-ecmp-hashing',
    title: 'Underlay ECMP Forwarding, maximum-paths, Asymmetric Failures & Hash Polarization Prevention',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Engineer uniform Equal-Cost Multi-Path (ECMP) forwarding across Nexus 9000 Spine-Leaf fabrics using outer UDP source-port entropy, resilient hashing, and polarization avoidance.',
    tags: ['ECMP', 'Load-Sharing', 'Hash Polarization', 'Resilient Hashing', 'VXLAN Entropy', 'NX-OS'],
    overview: 'A Clos VXLAN fabric delivers full bisection bandwidth only when flows distribute evenly across all Spines via hardware **ECMP (Equal-Cost Multi-Path)**. Because VXLAN wraps tenant frames in an outer IP/UDP header between the same two VTEP `/32` endpoints, naive L3-only hashing would pin an entire Leaf-to-Leaf workload onto a single Spine! Nexus 9000 VTEPs solve this by hashing the inner tenant L2/L3/L4 headers into a randomized **outer UDP source port** (`49152–65535`), while fabric switches must configure proper **`maximum-paths`**, L4-aware `ip load-sharing`, and distinct hash seeds to avoid **ECMP hash polarization** and elephant-flow congestion.',
    keyConcepts: [
      { term: 'VXLAN Outer UDP Source-Port Entropy', detail: 'Per RFC 7348, the encapsulating Leaf VTEP computes a hash over the inner Ethernet/IP/TCP/UDP 5-tuple and writes it into the **outer UDP source port** (`dst port 4789`). Spines do not even need to deep-parse inner VXLAN payloads—standard L3+L4 ECMP hashing (`src-ip, dst-ip, src-port, dst-port`) naturally spreads VXLAN flows across all Spines.' },
      { term: 'ECMP Hash Polarization Across Fabric Tiers', detail: 'If every tier (Leaf L3 ECMP, Spine ECMP, and downstream Port-Channel) uses the exact same hash algorithm, inputs, and seed, flows that land on Bucket 1 at Tier 1 disproportionately hash to Bucket 1 at Tier 2—leaving parallel links underutilized (**polarization**). Nexus 9000 uses `universal-id` / `rotate` offsets and per-ASIC hash seeds to break polarization.' },
      { term: 'Protocol `maximum-paths` vs Hardware ECMP Width', detail: 'Default `maximum-paths` (often 8 in OSPF/BGP) silently truncates ECMP in a 16-Spine or dual-link-per-Spine Clos! Always match protocol `maximum-paths` to the hardware ECMP group capacity (16, 32, or 64) so the RIB installs every equal-cost Spine path into the Cloud Scale ASIC adjacency table.' },
      { term: 'ECMP Resilient Hashing (`ip load-sharing resilient`)', detail: 'Without resilient hashing, a single Spine link flap re-hashes all active ECMP buckets, momentarily reordering packets across unrelated healthy TCP/storage flows. Hardware **resilient hashing** remaps only the flows belonging to the failed member while keeping surviving flows pinned to their original Spines.' }
    ],
    architectureDetails: [
      { term: 'Asymmetric Path Failure & Silent Drops', title: 'Asymmetric Path Failure & Silent Drops', detail: 'If one Spine-to-Leaf link experiences partial FCS/CRC optical errors without hard link-down (or drops jumbo frames), ECMP blasts 1/N of all VXLAN flows into that degraded path—producing mysterious intermittent application timeouts that vanish for some TCP ports and fail for others.' },
      { term: 'L2-Only / Non-IP Inner Traffic Caveat', title: 'L2-Only / Non-IP Inner Traffic Caveat', detail: 'Pure L2 non-IP frames (e.g., FCoE/ARP/custom EtherTypes) inside VXLAN lack inner TCP/UDP ports, so VTEP entropy depends on inner MAC addresses; Nexus Cloud Scale ASICs incorporate inner L2 headers into the outer UDP source port hash so even L2-switched flows still distribute across Spines.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Modifying global `ip load-sharing address` or `rotate` parameters re-programs hardware ECMP/port-channel hash tables in the ASIC and can briefly shift active flows across paths (transient packet reordering). Never change global load-sharing knobs outside a maintenance window.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Before tuning global ECMP hash seeds or enabling resilient hashing, capture baseline `show ip load-sharing` and per-uplink utilization (`show interface counters`), create `checkpoint pre-ecmp-tune`, apply changes on one Leaf/Spine pair, confirm balanced `Tx/Rx` Mbps across uplinks, and roll back via `rollback running-config checkpoint pre-ecmp-tune` if polarization worsens.' }
    ],
    cliConfigs: [
      {
        title: 'NX-OS ECMP L3+L4 Hashing, Polarization Seed & Resilient Hashing (Simulated evidence)',
        label: 'NX-OS ECMP L3+L4 Hashing, Polarization Seed & Resilient Hashing (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
! Global L3/L4 ECMP hashing with unique universal-id seed per tier to prevent polarization
ip load-sharing address source-destination port universal-id 17
! Optional on supported Cloud Scale platforms: minimize flow remapping on link flap
hardware profile ecmp resilient

! Match protocol maximum-paths to total Spine ECMP paths
router ospf UNDERLAY
  maximum-paths 16
router bgp 65101
  address-family ipv4 unicast
    maximum-paths 16`
      },
      {
        title: 'ECMP Path Count, Forwarding-Path Prediction & Skew Audit (Simulated evidence)',
        label: 'ECMP Path Count, Forwarding-Path Prediction & Skew Audit (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
show ip load-sharing
show ip route 10.255.1.12/32
show routing hash 10.255.1.11 10.255.1.12 ip-proto 17 src-port 51234 dst-port 4789
show interface Ethernet1/49-52 counters`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show ip load-sharing` reports `source-destination port` with an explicit `universal-id`, `show ip route 10.255.1.12/32` lists equal-cost next-hops across all Spines (`Eth1/49`–`Eth1/52`), and `show routing hash` demonstrates distinct output interfaces when varying the outer VXLAN UDP source port (`51234` vs `51235`).',
    comparisonTable: {
      title: 'ECMP Hashing Modes on VXLAN Underlay Fabrics',
      headers: ['Hashing Mode', 'Inputs Examined', 'VXLAN Behavior', 'Polarization Risk'],
      rows: [
        ['L3 Only (`source-destination`)', 'Outer Src IP + Dst IP', 'All traffic between Leaf A & Leaf B hits 1 Spine', 'Severe (elephant polarization)'],
        ['L3+L4 (`source-destination port`)', 'Outer IPs + UDP Src/Dst Ports', 'Spreads across all Spines via inner flow entropy', 'Moderate if identical seeds across tiers'],
        ['L3+L4 + Unique `universal-id` / `rotate`', 'Outer 4-tuple + per-node seed/rotation', 'Balanced distribution across multi-stage Clos', 'Low (decorrelated across tiers)'],
        ['Resilient ECMP', 'Consistent-hash bucket ring', 'Prevents unaffected flow disruption on link flap', 'Low']
      ]
    },
    troubleshooting: [
      {
        symptom: 'One Spine carries 80%+ of VXLAN traffic while parallel Spines sit nearly idle',
        causes: [
          '`ip load-sharing` was set to L3-only (`source-destination` without `port`), ignoring the VXLAN outer UDP source port entropy.',
          'Identical hash algorithms and seeds across Leaf-to-Spine ECMP and downstream LACP port-channels caused hash polarization, or `maximum-paths` was left lower than the Spine count.'
        ],
        resolution: [
          'Verify `show ip load-sharing` includes `port` (L4) and configure unique `universal-id` / `rotate` values across fabric tiers.',
          'Check `show ip route <vtep-ip>` to confirm all Spine uplinks are installed in the RIB (`maximum-paths` >= Spine links).'
        ]
      },
      {
        symptom: 'Specific TCP sessions fail or stall between two VTEPs while other sessions between the exact same two hosts work cleanly',
        causes: [
          'A single Spine-Leaf link in the ECMP bundle has silent optical/CRC errors, MTU drop, or missing ACL/QoS entry, affecting only flows whose UDP source-port hash selects that path.',
          'Traditional `ping` between VTEPs hashes onto a healthy Spine, masking the broken ECMP member.'
        ],
        resolution: [
          'Inspect `show interface counters errors` and `show queuing interface` across every Spine and Leaf uplink for FCS/CRC or tail drops.',
          'Use `show routing hash` or UDP-port-swept probes (or `traceroute` varying source ports) to isolate and drain the faulty ECMP member.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: VXLAN ECMP Entropy & Hash Polarization Verification',
      objectives: ['Validate L3+L4 ECMP hashing with VXLAN UDP source-port entropy', 'Test `show routing hash` across multiple Spine uplinks and tune `maximum-paths`'],
      steps: [
        'Configure `ip load-sharing address source-destination port` with distinct `universal-id` values on Spines vs Leaves.',
        'Verify `show ip route 10.255.1.12/32` installs all equal-cost Spine next-hops up to `maximum-paths`.',
        'Run `show routing hash 10.255.1.11 10.255.1.12 ip-proto 17 src-port <50000..50010> dst-port 4789` and confirm flows spread across every Spine uplink.'
      ]
    },
    interviewQA: [
      { q: 'Why does VXLAN not get stuck on a single Spine link if all traffic shares the same Leaf-to-Leaf VTEP IP pair?', a: 'B1-B2: The sending VTEP puts a hash of the inner packet into the outer UDP source port, giving Spines different port numbers to hash on. Senior Detail: Per RFC 7348, the ingress VTEP hashes the inner L2/L3/L4 tuple into the outer UDP source port (`49152–65535`) while keeping UDP destination port `4789`. As long as Spines hash on L3+L4 (`source-destination port`), each inner tenant flow traverses a different ECMP path across the Spines.', difficulty: 'Foundation' },
      { q: 'What is ECMP hash polarization in a Spine-Leaf fabric, and how do you prevent it?', a: 'B1-B2: Polarization happens when multiple switches use the exact same hashing formula, pushing all traffic onto the same subset of links. Senior Detail: If a Leaf ECMP group and a Spine ECMP or LACP bundle run identical hash polynomials and seeds, only flows that hashed to bucket X reach the next switch, which hashes that already-filtered subset identically—starving parallel links. Assigning per-tier `universal-id` seeds or hash rotation decorrelates buckets.', difficulty: 'Senior' },
      { q: 'Why do `ping` tests often pass during an asymmetric ECMP brownout in a VXLAN fabric?', a: 'B1-B2: A standard ICMP ping only tests one path out of many ECMP links. Senior Detail: ICMP probes have fixed source/destination IPs and no changing L4 ports, so they hash deterministically to a single Spine link. If that Spine link happens to be healthy while a sibling Spine link drops jumbo frames or has CRC errors, ping reports 100% success while affected tenant flows hang.', difficulty: 'Senior' },
      { q: 'What operational benefit does hardware resilient ECMP hashing provide during link flaps?', a: 'B1-B2: It keeps healthy flows on their current links instead of shuffling every flow when one link goes down. Senior Detail: Standard modulo-N hashing remaps nearly all flows whenever N changes to N-1, causing transient out-of-order packets for sensitive storage/RoCE or TCP traffic. Consistent/resilient hashing remaps only the `1/N` fraction of buckets owned by the failed member.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS Unicast Routing Configuration Guide 10.4(x)', url: REFS.nxUnicast104 },
      { label: 'RFC 7348: Virtual eXtensible Local Area Network (VXLAN)', url: REFS.rfc7348 }
    ]
  });

  // =========================================================================
  // 7. evpn5d2b-ul-bfd-convergence
  // =========================================================================
  addTopic(cisco, CAT, SUB_UL, {
    id: 'evpn5d2b-ul-bfd-convergence',
    title: 'Hardware BFD on NX-OS Spine-Leaf Links: Timers, CoPP Protection & Damping',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Accelerate Spine-Leaf underlay failure detection with NX-OS hardware-offloaded BFD while protecting supervisor CPUs via CoPP tuning, damping, and safe timer floors.',
    tags: ['BFD', 'CoPP', 'Damping', 'Convergence', 'NX-OS', 'RFC 5880'],
    overview: 'While direct fiber breaks trigger immediate hardware Link-Down signals in milliseconds, **silent forwarding failures**—such as a unidirectional optical RX failure, stalled remote linecard, or intermediate DWDM/patch-panel impairment—leave physical carrier UP while dropping packets. Without **BFD (Bidirectional Forwarding Detection)**, OSPF waits 40 seconds and BGP waits 180 seconds before withdrawing the dead ECMP path! On Nexus 9000 Cloud Scale platforms, BFD packets can be **hardware-offloaded** or CoPP-protected, but overly aggressive timers without damping or CoPP capacity cause catastrophic false-positive fabric flaps during control-plane CPU spikes.',
    keyConcepts: [
      { term: 'Hardware-Offloaded Async BFD vs CPU-Processed BFD', detail: 'Legacy switches process every 50 ms BFD control packet on the supervisor CPU, creating huge storm risk. Nexus 9000 Cloud Scale ASICs support **hardware-offloaded BFD** for single-hop P2P sessions (`eth` links), keeping steady-state keepalives off the main CPU while signaling state transitions via interrupt.' },
      { term: 'Timer Budgeting (`50ms x 3` vs `100ms/300ms x 3`)', detail: 'In a pure direct-fiber DC fabric with hardware BFD, `interval 50 min_rx 50 multiplier 3` yields 150 ms detection—or `100 min_rx 100 multiplier 3` (300 ms) for extra margin across campus-DC metro DWDM links. Multi-hop BFD (CPU-bound) requires relaxed timers (e.g., `300ms x 3` or `500ms x 3`).' },
      { term: 'CoPP (`copp-system-p-class-critical`) Protection', detail: 'If BFD control packets traverse the supervisor slow path (or during session setup/teardown and multi-hop BFD), they compete in the CoPP critical queue (`UDP 3784/3785`). Insufficient CoPP CIR/BC rates drop BFD keepalives during a BGP/ARP burst—falsely tearing down every healthy Spine-Leaf routing adjacency!' },
      { term: 'Carrier Delay & Interface Event Dampening', detail: 'A flapping optic (`up/down/up`) forces repeated IGP SPF and BGP withdrawals. Pairing BFD with **`dampening`** (exponential penalty suppression) or `carrier-delay` ensures a marginal SFP/QSFP28 optic stays held down until replaced rather than thrashing fabric ECMP every second.' }
    ],
    architectureDetails: [
      { term: 'Single-Hop P2P BFD vs Multihop BFD', title: 'Single-Hop P2P BFD vs Multihop BFD', detail: 'Enable single-hop BFD directly on physical Spine-Leaf `/31` links (`ip ospf bfd`, `isis bfd`, or eBGP `bfd`). Avoid running aggressive sub-100ms **multihop BFD** between loopbacks across ECMP Spines: multihop BFD hashes across only one path and hits supervisor CPU rather than single-hop ASIC offload.' },
      { term: 'BFD Echo Mode Caveat (`no bfd echo`)', title: 'BFD Echo Mode Caveat (`no bfd echo`)', detail: 'BFD Echo mode loops packets back through the peer’s forwarding plane without peer CPU processing, which interacts poorly with strict uRPF, certain CoPP policies, and some third-party/DWDM peers. In NX-OS Spine-Leaf designs, disable echo (`no bfd echo`) when standard async mode or hardware offload is preferred.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never copy 15 ms or 50 ms BFD timers onto virtualized switches (NX-OSv / EVE-NG), CPU-bound older linecards, or long-haul DCI circuits with CoPP policing limits! During an unrelated BGP churn or supervisor CPU spike, CPU-starved BFD sessions collapse simultaneously, turning a minor event into a total fabric outage.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Roll out BFD timers incrementally on one Spine plane at a time (`checkpoint pre-bfd-enable`), monitor `show bfd neighbors` + `show policy-map interface control-plane` for zero CoPP drops over 24 hours, and keep `no bfd` / `rollback running-config checkpoint pre-bfd-enable` ready to immediately decouple BFD from the IGP/BGP client.' }
    ],
    cliConfigs: [
      {
        title: 'NX-OS Hardware BFD Global, Interface & OSPF/BGP Integration (Simulated evidence)',
        label: 'NX-OS Hardware BFD Global, Interface & OSPF/BGP Integration (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
feature bfd

bfd interval 100 min_rx 100 multiplier 3
bfd slow-timer 2000

interface Ethernet1/49
  description TO-SPINE1-E1/1
  no switchport
  mtu 9216
  ip address 10.10.1.1/31
  bfd interval 100 min_rx 100 multiplier 3
  no bfd echo
  dampening 5 750 2000 10
  ip router ospf UNDERLAY area 0.0.0.0
  ip ospf network point-to-point
  ip ospf bfd
  no shutdown

! Optional for eBGP underlay peer:
! router bgp 65101 -> neighbor 10.10.1.0 -> bfd`
      },
      {
        title: 'BFD Session State, Hardware Offload & CoPP Drop Verification (Simulated evidence)',
        label: 'BFD Session State, Hardware Offload & CoPP Drop Verification (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
show bfd neighbors details
show bfd status
show policy-map interface control-plane class copp-system-p-class-critical
show interface Ethernet1/49 dampening`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show bfd neighbors details` shows `State: Up`, `Tx/Rx: 100ms/100ms, Multiplier: 3`, `Registered protocols: OSPF` (or `BGP`), `Offload: Yes` on supported Cloud Scale links, and `show policy-map interface control-plane` confirms `0 dropped` packets in `copp-system-p-class-critical`.',
    troubleshooting: [
      {
        symptom: 'BFD sessions flap randomly across multiple Spine-Leaf links during heavy ARP/BGP events or telemetry polls',
        causes: [
          'BFD packets are hitting supervisor CPU (echo/multihop or non-offloaded platform) and being policed by `copp-system-p-class-critical` or competing with CPU bursts.',
          'Aggressive `50ms` timers combined with `bfd echo` across an intermediate optical mux or rate-limited link.'
        ],
        resolution: [
          'Inspect `show policy-map interface control-plane` for drops in critical/normal classes and verify hardware offload status in `show bfd neighbors details`.',
          'Relax timers to `100–300 ms x 3`, disable `bfd echo` (`no bfd echo`), and ensure CoPP strict profile accommodates Fabric BFD counts.'
        ]
      },
      {
        symptom: 'A Spine-Leaf OSPF/BGP session drops when BFD fails even though physical link light stays green',
        causes: [
          'Unidirectional optical fiber break or dirty fiber ferrule blocks one-way BFD frames (BFD doing its exact job!).',
          'Mismatched CoPP/ACL blocking UDP `3784`/`3785` on one peer.'
        ],
        resolution: [
          'Check `show interface Ethernet1/49 transceiver details` for low RX optical power (`dBm`) on either peer.',
          'Drain the degraded link, clean/swap the optic/patch cord, and verify `show bfd neighbors` stabilizes before undraining.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: BFD Sub-Second Detection & CoPP Safety Verification',
      objectives: ['Bind single-hop BFD to OSPFv2/eBGP on Spine-Leaf P2P links', 'Simulate a unidirectional packet drop and measure failover vs CoPP stability'],
      steps: [
        'Enable `feature bfd`, configure `bfd interval 100 min_rx 100 multiplier 3` and `no bfd echo`, and attach `ip ospf bfd` (or `bfd` under BGP).',
        'Verify `show bfd neighbors details` reports `Up` and registered to the underlay protocol.',
        'Apply an inbound ACL blocking UDP `3784` on one side of a redundant link to simulate silent unidirectional loss and verify BFD tears down the adjacency within ~300 ms.'
      ]
    },
    interviewQA: [
      { q: 'Why is BFD necessary on Spine-Leaf fiber links if physical Ethernet already detects Loss of Signal (LOS)?', a: 'B1-B2: Physical link lights stay up during one-way fiber breaks or intermediate transport faults, so BFD catches silent blackholes in milliseconds. Senior Detail: When an optical patch passes through a passive splitter, DWDM mux, or experiences a unidirectional TX/RX failure or remote ASIC hang, carrier remains UP. Without BFD, OSPF waits 40s and BGP waits 180s to drop the broken ECMP path; BFD triggers path withdrawal in ~150–300 ms.', difficulty: 'Foundation' },
      { q: 'What is the danger of aggressive BFD timers without CoPP awareness or hardware offload?', a: 'B1-B2: If the switch CPU gets busy and drops BFD packets, BFD can falsely tear down healthy links and crash the fabric. Senior Detail: Non-offloaded BFD shares supervisor CoPP queues with other control traffic. During a route churn or microburst, CoPP drops or CPU scheduling delays cause BFD timeouts across every link simultaneously—turning a minor event into a cascading fabric meltdown.', difficulty: 'Senior' },
      { q: 'Why should BFD be bound to single-hop physical P2P links rather than multihop loopback sessions in the underlay?', a: 'B1-B2: Single-hop BFD tests the exact physical cable and can be offloaded to switch hardware. Senior Detail: Multihop BFD between `loopback0` endpoints traverses only one ECMP Spine path at a time (failing to detect faults on sibling links) and cannot use single-hop ASIC offload, increasing CPU load.', difficulty: 'Senior' },
      { q: 'How does interface `dampening` complement BFD on marginal optical links?', a: 'B1-B2: Dampening stops a flaky optic from bouncing up and down repeatedly and destabilizing routing. Senior Detail: While BFD reacts quickly to the first failure, a loose patch cord or dying transceiver can flap repeatedly every few seconds. Exponential interface dampening holds the noisy interface down until stability returns, protecting the fabric from continuous SPF/BGP churn.', difficulty: 'Intermediate' }
    ],
    references: [
      { label: 'RFC 5880: Bidirectional Forwarding Detection (BFD)', url: REFS.rfc5880 },
      { label: 'RFC 5881: BFD for IPv4 and IPv6 (Single Hop)', url: REFS.rfc5881 },
      { label: 'Cisco Nexus 9000 NX-OS Interfaces Configuration Guide 10.4(x)', url: REFS.nxInterfaces104 }
    ]
  });

  // =========================================================================
  // 8. evpn5d2b-ul-mtu-consistency
  // =========================================================================
  addTopic(cisco, CAT, SUB_UL, {
    id: 'evpn5d2b-ul-mtu-consistency',
    title: 'End-to-End Jumbo MTU Consistency: system jumbomtu 9216, Interface MTU & OSPF mtu-ignore Trap',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Eliminate silent VXLAN jumbo-frame fragmentation and blackholes by enforcing uniform 9216-byte MTU across NX-OS global system buffers, L3 uplinks, and host ports while avoiding OSPF mtu-ignore.',
    tags: ['MTU', 'Jumbo Frames', '9216', 'system jumbomtu', 'mtu-ignore', 'VXLAN Overhead'],
    overview: 'VXLAN adds **50 bytes** of outer encapsulation overhead (14-byte outer Ethernet + 20-byte outer IPv4 + 8-byte outer UDP + 8-byte VXLAN header—or **54 bytes** with 802.1Q, and **70 bytes** over IPv6). Because VXLAN sets the outer IP **DF (Don’t Fragment)** bit and Nexus ASICs do not fragment encapsulated packets in hardware, any 1500-byte tenant frame becomes a **1550-byte** underlay packet—which is **silently dropped** if Spine-Leaf links remain at default 1500-byte MTU! Enforcing end-to-end **9216-byte** MTU on NX-OS requires understanding the subtle distinction between `system jumbomtu` (L2 switching) and per-interface `mtu` (L3 routing), as well as why `ip ospf mtu-ignore` is a dangerous trap.',
    keyConcepts: [
      { term: 'VXLAN 50–70 Byte Overhead & Hardware DF=1', detail: 'A standard 1500-byte tenant IP packet becomes 1550 bytes (IPv4 underlay) or 1570 bytes (IPv6 underlay) once VXLAN-encapsulated. If a tenant host runs 9000-byte jumbo frames (vMotion, iSCSI/NFS), the underlay packet reaches 9050–9070 bytes; therefore, Cisco recommends **9216 bytes** across the entire underlay.' },
      { term: '`system jumbomtu 9216` vs Per-Interface `mtu 9216`', detail: 'On Cisco NX-OS, `system jumbomtu 9216` (the default on modern Nexus 9000) sets the maximum frame size for **Layer 2 `switchport` interfaces** (`mtu 9216` cannot be typed directly under L2 switchports). Conversely, **Layer 3 routed ports** (`no switchport`) and **SVIs** default to **1500 bytes** and ignore `system jumbomtu`—they MUST have `mtu 9216` configured explicitly!' },
      { term: 'The OSPF `ip ospf mtu-ignore` Anti-Pattern', detail: 'OSPF compares interface MTU inside Database Description (DBD) packets and halts in **`EXSTART`/`EXCHANGE`** if peers disagree—acting as an invaluable built-in safety interlock against partial blackholes. Engineers who silence this alarm with `ip ospf mtu-ignore` force OSPF to `FULL` over a mismatched link, turning an obvious control-plane error into a devastating **partial data-plane blackhole** where pings pass and bulk TCP hangs.' },
      { term: 'Host-to-Leaf vs Underlay-to-Spine MTU Budget', detail: 'Set host-facing L2 ports/VLANs to 9000 (or `system jumbomtu 9216` with host NICs at 1500 or 9000) and ALL underlay L3 routed ports (`no switchport`), NVE links, and SVI gateways to `mtu 9216`, leaving at least 216 bytes of headroom above 9000-byte tenant jumbo frames.' }
    ],
    architectureDetails: [
      { term: 'Path MTU Discovery (PMTUD) Blindness in VXLAN', title: 'Path MTU Discovery (PMTUD) Blindness in VXLAN', detail: 'Even if a Spine drops a 1550-byte VXLAN packet and generates ICMP Type 3 Code 4 (Fragmentation Needed), that ICMP message goes back to the ingress VTEP IP, NOT the tenant VM—so the VM’s OS never lowers its TCP MSS and keeps retransmitting blackholed segments indefinitely.' },
      { term: 'vPC Peer-Link & Transit DCI MTU Alignment', title: 'vPC Peer-Link & Transit DCI MTU Alignment', detail: 'Every vPC peer-link port-channel, L3 SVI, and inter-pod/DCI transport link carrying VXLAN must support at least `mtu 9216` (or `>= tenant_mtu + 100` bytes). Beware dark-fiber/carrier L2circuits capped at 1500 or 9100 bytes.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never apply `ip ospf mtu-ignore` on a VXLAN underlay link to "fix" an `EXSTART` adjacency! Also never raise `mtu 9216` on a live single-homed routed interface carrying OSPF without preparing for a brief OSPF DBD renegotiation or doing it during a drained maintenance window.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Before standardizing `mtu 9216` across an active fabric, drain one Spine at a time (`ip ospf cost 65535` or BGP `graceful-shutdown`), capture `checkpoint pre-mtu-9216`, apply `mtu 9216` symmetrically on both Spine and Leaf ends of each link, validate with `ping <peer> df-bit packet-size 9188`, and keep `rollback running-config checkpoint pre-mtu-9216` ready.' }
    ],
    cliConfigs: [
      {
        title: 'NX-OS Global L2 Jumbo MTU & Explicit L3 Routed Port MTU 9216 (Simulated evidence)',
        label: 'NX-OS Global L2 Jumbo MTU & Explicit L3 Routed Port MTU 9216 (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
! Controls L2 switchport jumbo capability (default 9216 on N9K)
system jumbomtu 9216

! L3 routed ports & SVIs DO NOT inherit system jumbomtu; set explicitly:
interface Ethernet1/49
  description TO-SPINE1-E1/1
  no switchport
  mtu 9216
  ip address 10.10.1.1/31
  ip router ospf UNDERLAY area 0.0.0.0
  ip ospf network point-to-point
  no shutdown

interface Vlan100
  description TENANT_ANYCAST_GW
  mtu 9216`
      },
      {
        title: 'End-to-End Jumbo MTU & DF-Bit Sweep Verification (Simulated evidence)',
        label: 'End-to-End Jumbo MTU & DF-Bit Sweep Verification (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
show running-config all | include jumbomtu
show interface Ethernet1/49 | include MTU
show interface port-channel10 | include MTU
! 9216 - 28 bytes (IP+ICMP) = 9188 payload bytes
ping 10.255.1.12 source 10.255.1.11 df-bit packet-size 9188`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show interface Ethernet1/49 | include MTU` outputs `MTU 9216 bytes` (matching on both Spine and Leaf), OSPF reaches `FULL` without `mtu-ignore`, and `ping 10.255.1.12 source 10.255.1.11 df-bit packet-size 9188` succeeds with 0% loss.',
    troubleshooting: [
      {
        symptom: 'SSH and small ICMP pings succeed between VMs across VXLAN, but large file transfers, TLS handshakes, or iSCSI/vMotion hang',
        causes: [
          'L3 routed Spine-Leaf ports were left at default `mtu 1500` while L2 host ports allow 1500+, dropping 1550-byte VXLAN packets.',
          'Someone added `ip ospf mtu-ignore` (or used eBGP/IS-IS without padded Hellos), masking a `1500` vs `9216` MTU mismatch on one Spine link.'
        ],
        resolution: [
          'Audit `show interface | include Ethernet|MTU` on every Spine and Leaf L3 interface and remove any `ip ospf mtu-ignore` directives.',
          'Configure `mtu 9216` on all L3 underlay ports and SVIs, then prove end-to-end path health with `ping <remote-vtep> df-bit packet-size 9188`.'
        ]
      },
      {
        symptom: 'OSPF neighbor stalls in `EXSTART` / `EXCHANGE` between Leaf and Spine after bringing up a new link',
        causes: [
          'One side has `mtu 9216` while the new interface was left at default `mtu 1500`.',
          'Carrier or intermediate patch panel drops jumbo DBD packets.'
        ],
        resolution: [
          'Compare `show interface <int> | include MTU` on both endpoints and set `mtu 9216` on the mismatched interface.',
          'Verify jumbo transport with `ping <peer-p2p> df-bit packet-size 9188`—never bypass with `ip ospf mtu-ignore`.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: VXLAN Jumbo MTU Audit & DF-Bit Verification',
      objectives: ['Differentiate `system jumbomtu 9216` from per-interface L3 `mtu 9216` on NX-OS', 'Prove why `ip ospf mtu-ignore` creates silent VXLAN blackholes'],
      steps: [
        'Verify default L3 routed port MTU (`1500`) vs `system jumbomtu` (`9216`) using `show interface`.',
        'Set `mtu 9216` on all Spine-Leaf L3 interfaces and SVIs, keeping `ip ospf mtu-ignore` disabled.',
        'Test `ping <remote-vtep> source <local-vtep> df-bit packet-size 9188` and `1472` to validate full-size jumbo capability.'
      ]
    },
    interviewQA: [
      { q: 'Why does `system jumbomtu 9216` alone NOT enable 9216-byte MTU on Nexus Spine-Leaf routed links?', a: 'B1-B2: `system jumbomtu` only applies to Layer 2 switchports, whereas Layer 3 routed ports default to 1500 bytes. Senior Detail: On NX-OS, L2 `switchport` interfaces inherit `system jumbomtu` (9216 by default on Nexus 9000), but `no switchport` L3 interfaces and SVIs default to `mtu 1500`. Engineers who assume `system jumbomtu` covers the underlay leave Spine-Leaf links at 1500 bytes, dropping every 1550-byte VXLAN packet.', difficulty: 'Senior' },
      { q: 'Why is `ip ospf mtu-ignore` considered dangerous in a VXLAN EVPN underlay?', a: 'B1-B2: It hides MTU mismatches instead of fixing them, causing large packets to vanish silently. Senior Detail: OSPF’s MTU check halts mismatched links in `EXSTART`, alerting operators immediately before traffic shifts onto a broken path. Forcing `FULL` with `mtu-ignore` lets OSPF install the link into ECMP while 1550+ byte VXLAN packets drop—breaking TLS/storage transfers while pings still pass.', difficulty: 'Senior' },
      { q: 'Why does VXLAN break standard Path MTU Discovery (PMTUD) for tenant virtual machines?', a: 'B1-B2: Underlay MTU errors go back to the switch VTEP IP rather than the virtual machine. Senior Detail: Because the VTEP sets `DF=1` on the outer IP header, an underlay drop sends ICMP Fragmentation Needed back to the ingress VTEP `loopback1`, not to the inner tenant IP. The VM never sees the signal and cannot reduce TCP MSS.', difficulty: 'Principal' },
      { q: 'What is the exact minimum underlay MTU needed to carry standard 1500-byte and 9000-byte tenant frames over IPv4 VXLAN?', a: 'B1-B2: At least 1550 bytes for standard frames and 9050+ bytes for 9000-byte jumbo frames, so 9216 is the standard target. Senior Detail: IPv4 VXLAN adds 50 bytes (54 with 802.1Q, 70 for IPv6 underlay). Configuring 9216 bytes end-to-end across Spine-Leaf ports, peer-links, and SVIs gives clean margin above 9000-byte storage/vMotion frames.', difficulty: 'Foundation' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS Interfaces Configuration Guide 10.4(x)', url: REFS.nxInterfaces104 },
      { label: 'Cisco Nexus 9000 NX-OS VXLAN BGP EVPN Configuration Guide 10.4(x)', url: REFS.nxVxlan104 }
    ]
  });

  // =========================================================================
  // 9. evpn5d2b-ul-convergence-drain
  // =========================================================================
  addTopic(cisco, CAT, SUB_UL, {
    id: 'evpn5d2b-ul-convergence-drain',
    title: 'Graceful Maintenance Drain on Underlay Links & Nodes: OSPF Max-Metric, BGP Graceful-Shutdown & Sequencing',
    level: 'Principal',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Execute zero-loss Spine and Leaf maintenance windows using OSPF max-metric 65535, IS-IS overload-bit, BGP graceful-shutdown (RFC 8326), and deterministic convergence sequencing.',
    tags: ['Graceful Drain', 'Max-Metric', 'Graceful-Shutdown', 'Maintenance', 'RFC 8326', 'NX-OS'],
    overview: 'Shutting down a Spine switch or a Spine-Leaf link abruptly (`shutdown` or `reload`) drops in-flight packets until BFD/IGP/BGP reconverge across the fabric. In a high-throughput EVPN data center, **make-before-break graceful draining** shifts traffic cleanly to healthy ECMP siblings *before* any interface or switch goes offline. Depending on the underlay protocol, NX-OS provides deterministic drain levers: **OSPF `ip ospf cost 65535`** (per-link) and **`max-metric router-lsa`** (per-Spine), **IS-IS `set-overload-bit`** / max link metric, and **BGP `graceful-shutdown` (RFC 8326)**—each requiring strict ordering relative to overlay EVPN and vPC peer-links.',
    keyConcepts: [
      { term: 'OSPF Per-Link (`cost 65535`) vs Node (`max-metric router-lsa`) Drain', detail: 'Raising `ip ospf cost 65535` on both sides of a link (or on Spine uplinks) removes it from ECMP while keeping it available as a last-resort backup. On a Spine undergoing NX-OS upgrade, `max-metric router-lsa` under `router ospf UNDERLAY` sets all transit links in its Type-1 LSA to `65535` in one command, draining all Leaves off that Spine simultaneously.' },
      { term: 'IS-IS `set-overload-bit` Node Drain', detail: 'Applying `set-overload-bit` under `router isis UNDERLAY` sets the OL bit in the Spine’s LSP so every router in the fabric immediately routes transit VXLAN traffic around that Spine while still reaching any directly connected stub prefixes.' },
      { term: 'BGP `graceful-shutdown` (RFC 8326 `GSHUT`)', detail: 'Configuring `graceful-shutdown` on an eBGP neighbor or global BGP process attaches well-known community `65535:0` (`GRACEFUL_SHUTDOWN`) and lowers `LOCAL_PREF` (e.g., to `0`) so peers shift ECMP traffic onto alternate Spines cleanly before the BGP TCP session closes.' },
      { term: 'Strict Leaf vs Spine Maintenance Sequencing', detail: 'Draining a **Spine** requires only underlay routing drain (it carries no host ports or NVE tunnels). Draining a **Leaf** (especially a vPC VTEP) requires an ordered sequence: drain host/BGP north-south & EVPN or shutdown downstream vPC ports / `vpc orphan-port suspend` -> drain underlay -> upgrade -> undrain underlay before unshutting host ports.' }
    ],
    architectureDetails: [
      { term: 'Symmetric Drain Verification Before Reload', title: 'Symmetric Drain Verification Before Reload', detail: 'Never rely solely on pushing the drain command—verify `show interface counters` (5-second rate) drops to near-zero (`< 1 Mbps` control-plane traffic only) across all drained uplinks before issuing `reload` or `install all`.' },
      { term: 'Single-Ended OSPF Cost Drain Caveat', title: 'Single-Ended OSPF Cost Drain Caveat', detail: 'Raising `ip ospf cost 65535` on *only* the Leaf side drains Leaf->Spine traffic, while Spines still hash Spine->Leaf return traffic across that link! Either configure `cost 65535` on both ends of the link, or use `max-metric router-lsa` on a Spine node (note: `max-metric` on a Spine drains bidirectional *transit* traffic through the Spine cleanly).' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never drain more than one Spine simultaneously if remaining Spines would exceed 100% link capacity (check oversubscription headroom first!). On a Leaf switch, never apply `max-metric` / `overload-bit` *before* draining downstream servers/orphan ports—otherwise remote VTEPs still send encapsulated frames toward the Leaf if it remains the sole path for orphan hosts.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Capture `checkpoint pre-drain` before entering maintenance. If post-drain telemetry shows unexpected drops or capacity saturation on surviving Spines, immediately reverse the drain (`no max-metric router-lsa`, `no set-overload-bit`, or `no graceful-shutdown`) or execute `rollback running-config checkpoint pre-drain`.' }
    ],
    cliConfigs: [
      {
        title: 'Spine Graceful Drain: OSPF Max-Metric, IS-IS Overload & BGP GSHUT (Simulated evidence)',
        label: 'Spine Graceful Drain: OSPF Max-Metric, IS-IS Overload & BGP GSHUT (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
! Option A: OSPF Spine Node Drain (drains all transit VXLAN traffic off Spine)
router ospf UNDERLAY
  max-metric router-lsa
! (Optional for post-reload stabilization: max-metric router-lsa on-startup 120)

! Option B: IS-IS Spine Node Drain
! router isis UNDERLAY
!   set-overload-bit

! Option C: eBGP Underlay Graceful Shutdown (RFC 8326)
! router bgp 65000
!   graceful-shutdown activate`
      },
      {
        title: 'Pre-Reload Zero-Traffic Drain & Post-Upgrade Undrain Verification (Simulated evidence)',
        label: 'Pre-Reload Zero-Traffic Drain & Post-Upgrade Undrain Verification (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
! 1. Confirm Spine no longer appears in remote Leaf ECMP paths
show ip route 10.255.1.12/32
! 2. Confirm 5-sec data-plane rate on Spine ports is near zero (< control plane only)
show interface brief | include Eth1/
show interface Ethernet1/1-32 | include Ethernet|rate
! 3. After reload/upgrade & all adjacencies FULL/Established, undrain:
! router ospf UNDERLAY -> no max-metric router-lsa`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): After applying `max-metric router-lsa` on Spine-1, remote Leaves remove Spine-1 from `show ip route` ECMP lists (`10.255.1.12/32` uses Spine-2..N only), and `show interface` 30-second/5-second counters on Spine-1 drop to negligible control-plane background rates with minimal transient loss while flows drain (non-zero loss remains possible if surviving links saturate or BFD triggers).',
    troubleshooting: [
      {
        symptom: 'After setting `ip ospf cost 65535` on Leaf-1 Eth1/49, outbound Leaf->Spine traffic stopped, yet inbound Spine->Leaf traffic still arrives on Eth1/49',
        causes: [
          'OSPF interface cost is unidirectional (outbound SPF cost from the local router’s perspective); Spine-1 still sees its own Eth1/1 cost as `4`.',
          '`cost 65535` was applied on only one end of the link.'
        ],
        resolution: [
          'Apply `ip ospf cost 65535` symmetrically on both Leaf-1 `Eth1/49` and Spine-1 `Eth1/1` when draining a single link.',
          'For draining an entire Spine node, use `max-metric router-lsa` on the Spine, or `set-overload-bit` in IS-IS.'
        ]
      },
      {
        symptom: 'BGP `graceful-shutdown` was configured on Spine-1, but Leaves continue sending ECMP traffic to Spine-1',
        causes: [
          'Leaves did not enable `graceful-shutdown aware` / route-map matching `GRACEFUL_SHUTDOWN` (`65535:0`) to lower `LOCAL_PREF` to `0`, or `maximum-paths` still ties if `AS_PATH` and `LOCAL_PREF` remain equal.',
          'Policy update was not soft-cleared (`clear bgp ... soft`).'
        ],
        resolution: [
          'Verify `route-map` / `graceful-shutdown` awareness on Leaves matches community `65535:0` (`set local-preference 0`).',
          'Inspect `show bgp ipv4 unicast 10.255.1.12/32` on Leaves to verify Spine-1 path shows `localpref 0` and is excluded from `multipath`.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Zero-Loss Spine Node Drain & Undrain Sequencing',
      objectives: ['Drain a Spine using OSPF `max-metric router-lsa` and verify symmetric removal from Leaf ECMP', 'Practice safe `on-startup` stabilization and undrain checks'],
      steps: [
        'Run continuous bi-directional traffic between Leaf-1 and Leaf-2 across Spine-1 and Spine-2.',
        'Apply `max-metric router-lsa` under `router ospf UNDERLAY` on Spine-1 and verify Leaf-1/Leaf-2 `show ip route` removes Spine-1 while counters drop to ~0.',
        'Simulate reload with `max-metric router-lsa on-startup 60`, verify adjacencies reach `FULL` before traffic returns, and document the rollback path.'
      ]
    },
    interviewQA: [
      { q: 'Why does changing `ip ospf cost 65535` on only one side of a Spine-Leaf link fail to drain traffic cleanly?', a: 'B1-B2: OSPF interface cost only controls traffic leaving that router, so return traffic still uses the other side’s low cost. Senior Detail: In SPF calculations, each router evaluates the cost of links pointing away from itself toward a destination. Setting `65535` only on Leaf-1 stops Leaf-1 from sending packets to Spine-1, but Spine-1 still sees cost 4 toward Leaf-1 and continues sending return VXLAN frames across that link.', difficulty: 'Senior' },
      { q: 'How does `max-metric router-lsa on-startup` prevent blackholes immediately after a Spine reloads?', a: 'B1-B2: It keeps traffic off the newly booted Spine until BGP and hardware tables finish syncing. Senior Detail: After reload, OSPF may reach `FULL` seconds before BGP EVPN or large FIB tables finish programming. Configuring `on-startup 60` (or `wait-for bgp`) holds the Spine in max-metric overload during startup so Leaves don’t shift live traffic onto an unready Spine.', difficulty: 'Principal' },
      { q: 'Why must you verify remaining Spine oversubscription capacity *before* draining a Spine?', a: 'B1-B2: Removing one Spine pushes all its traffic onto the surviving Spines, which can cause congestion drops. Senior Detail: In a 2-Spine fabric, draining Spine-1 cuts bisection bandwidth by 50%; in a 4-Spine fabric, by 25%. Before draining, verify peak fabric utilization fits within `(N-1)` Spines without exceeding 70–80% buffer/link headroom.', difficulty: 'Intermediate' },
      { q: 'How does BGP `graceful-shutdown` (RFC 8326) drain an eBGP Spine without breaking sessions?', a: 'B1-B2: It tags routes with a special `GRACEFUL_SHUTDOWN` community telling neighbors to prefer other paths first. Senior Detail: Activating `graceful-shutdown` attaches well-known community `65535:0` (and optionally lowers local-preference on the peer) so Leaves deterministically shift ECMP paths to alternate Spines while the BGP session stays up, guaranteeing zero packet drops when the Spine reloads.', difficulty: 'Senior' }
    ],
    references: [
      { label: 'RFC 8326: Graceful BGP Session Shutdown', url: REFS.rfc8326 },
      { label: 'Cisco Nexus 9000 NX-OS Unicast Routing Configuration Guide 10.4(x)', url: REFS.nxUnicast104 }
    ]
  });

  // =========================================================================
  // 10. evpn5d2b-ul-multicast-pim-rp
  // =========================================================================
  addTopic(cisco, CAT, SUB_UL, {
    id: 'evpn5d2b-ul-multicast-pim-rp',
    title: 'Multicast Underlay Prerequisites: PIM-SM, NX-OS Anycast-RP (No MSDP), Phantom RP vs BiDir PIM & IGMP',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Engineer scalable VXLAN BUM multicast replication on Nexus 9000 using PIM Sparse Mode, native NX-OS Anycast-RP without MSDP, BiDir Phantom RP trade-offs, and vPC IGMP/PIM rules.',
    tags: ['Multicast', 'PIM-SM', 'Anycast-RP', 'BiDir PIM', 'Phantom RP', 'BUM Traffic'],
    overview: 'To replicate Broadcast, Unknown Unicast, and Multicast (**BUM**) tenant frames across a VXLAN fabric efficiently without Ingress Replication (IR) head-end explosion, Nexus 9000 supports **Multicast Underlay** per VNI (`mcast-group 239.x.x.x`). Unlike traditional campus multicast, NX-OS VXLAN requires **PIM Sparse Mode (ASM)** or **BiDir PIM**—never SSM (`232.0.0.0/8`), because every VTEP is simultaneously both a sender and a receiver for each VNI group! On Cisco Nexus 9000, RP redundancy uses native **RFC 4610 Anycast-RP (no MSDP required)** on Spines, or **BiDir PIM with Phantom RP** for ultra-large VNI scale.',
    keyConcepts: [
      { term: 'PIM Sparse Mode (ASM) on Underlay Links & Loopbacks', detail: 'Enable `feature pim` and configure `ip pim sparse-mode` on ALL Spine-Leaf P2P `/31` interfaces, `loopback0`, `loopback1`, and the RP loopback. If `ip pim sparse-mode` is omitted on `loopback1` (the VTEP NVE source), VXLAN encapsulations fail RPF or PIM Register checks!' },
      { term: 'NX-OS Native Anycast-RP Without MSDP (RFC 4610)', detail: 'In ASM mode, configure the exact same `/32` RP loopback (`loopback254`, e.g., `10.255.254.1/32`) on 2+ Spines, plus `ip pim anycast-rp 10.255.254.1 <spine1-lo0>` and `<spine2-lo0>`. NX-OS relays PIM Register packets natively between RPs over unicast IP—eliminating MSDP configuration and failure modes entirely.' },
      { term: 'BiDir PIM & Phantom RP Architecture', detail: 'ASM creates `(S, G)` state per VTEP per multicast group (`#VTEPs x #mcast_groups`), which can stress hardware MFIB state in massive fabrics. **BiDir PIM** eliminates `(S, G)` source trees—keeping only `(*, G)` shared trees—and uses a **Phantom RP** (a non-existent IP inside `/29` and `/30` overlapping loopback masks on two Spines) so RPF stays loop-free without Register messages.' },
      { term: 'Why VXLAN Multicast Underlay Cannot Use SSM (`232/8`)', detail: 'Source-Specific Multicast (SSM) requires receivers to learn every sender’s IP beforehand (`(S, G)` joins). Because `nve1` joins only `(*, G)` for its mapped VNI multicast group (`239.x.x.x`) without pre-signaling every VTEP sender IP in IGMPv3, SSM will not forward VXLAN BUM frames.' }
    ],
    architectureDetails: [
      { term: 'vPC Leaf Multicast & Underlay PIM Interaction', title: 'vPC Leaf Multicast & Underlay PIM Interaction', detail: 'On vPC VTEP pairs, both peers share the Anycast VIP on `loopback1` and send PIM joins toward the Spines. NX-OS uses `ip pim pre-build-spt` and vPC NVE multicast forwarder election (based on NVE peer/vPC roles) so only one peer forwards decapsulated BUM frames onto dual-homed vPC host ports—preventing duplicate BUM flooding!' },
      { term: 'Mapping Multiple VNIs to Multicast Groups', title: 'Mapping Multiple VNIs to Multicast Groups', detail: 'Assign dedicated `239.1.x.x` groups to high-chatter Layer 2 VNIs, or share a bounded pool of multicast groups across low-traffic VNIs (e.g., 10–20 groups across 500 VNIs) to balance MFIB TCAM consumption against unwanted BUM delivery to VTEPs not hosting a given VNI.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never assign a VXLAN `mcast-group` inside `224.0.0.0/24` (link-local), `232.0.0.0/8` (default SSM range), or overlapping an existing enterprise IPTV/market-data multicast group! Also ensure RPF resolves toward Spines over `/31` links (`ip pim sparse-mode` on every interface); missing PIM on even one ECMP link breaks RPF checks whenever traffic hashes onto that Spine.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Before changing RP addresses, group-lists, or migrating from ASM to BiDir PIM on a live fabric, note that RP changes bounce `(*, G)` / `(S, G)` BUM trees across every VTEP. Snapshot `checkpoint pre-pim-rp`, stage RP additions on Spines first, validate `show ip pim rp` and `show ip mroute` before removing old RP bindings, and maintain `rollback running-config checkpoint pre-pim-rp` (or temporary Ingress Replication fallback on critical VNIs).' }
    ],
    cliConfigs: [
      {
        title: 'NX-OS Spine Native Anycast-RP (No MSDP) & PIM-SM Configuration (Simulated evidence)',
        label: 'NX-OS Spine Native Anycast-RP (No MSDP) & PIM-SM Configuration (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
! --- SPINE-1 (Anycast-RP Peer 1, lo0=10.255.0.1, lo254=10.255.254.1) ---
feature pim

interface loopback0
  ip address 10.255.0.1/32
  ip router ospf UNDERLAY area 0.0.0.0
  ip pim sparse-mode

interface loopback254
  description ANYCAST_RP_VIP
  ip address 10.255.254.1/32
  ip router ospf UNDERLAY area 0.0.0.0
  ip pim sparse-mode

interface Ethernet1/1
  no switchport
  mtu 9216
  ip address 10.10.1.0/31
  ip router ospf UNDERLAY area 0.0.0.0
  ip ospf network point-to-point
  ip pim sparse-mode

ip pim rp-address 10.255.254.1 group-list 239.0.0.0/8
ip pim anycast-rp 10.255.254.1 10.255.0.1
ip pim anycast-rp 10.255.254.1 10.255.0.2`
      },
      {
        title: 'Leaf VTEP PIM Verification, RPF & Mroute Audit (Simulated evidence)',
        label: 'Leaf VTEP PIM Verification, RPF & Mroute Audit (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
! Leaf must enable ip pim sparse-mode on lo1 (VTEP) & all P2P uplinks
show ip pim neighbor
show ip pim rp
show ip pim interface brief
show ip mroute 239.1.1.100
show ip rpf 10.255.254.1`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show ip pim neighbor` lists all Spine `/31` adjacencies as `DR`/`up`, `show ip pim rp` maps `239.0.0.0/8` to `10.255.254.1`, `show ip rpf 10.255.254.1` returns ECMP RPF paths over Spine uplinks, and `show ip mroute 239.1.1.100` confirms active `(*, G)` and `(S, G)` forwarding state for VXLAN BUM traffic.',
    comparisonTable: {
      title: 'VXLAN BUM Underlay Replication Modes on NX-OS',
      headers: ['Method', 'Underlay State Required', 'RP Redundancy Mechanism', 'Scale & Operational Trade-Off'],
      rows: [
        ['PIM-SM (ASM) + Anycast-RP', 'PIM-SM + `(*,G)` + `(S,G)` trees', 'NX-OS native `anycast-rp` (no MSDP)', 'High efficiency; bounded by `(S,G)` hardware scale'],
        ['BiDir PIM + Phantom RP', 'PIM-BiDir + `(*,G)` only (no `(S,G)`)', 'Phantom RP (/29 vs /30 mask priority)', 'Highest multicast scale; zero Register/SPT switchover'],
        ['Ingress Replication (BGP EVPN)', 'Unicast IPv4/IPv6 only (zero PIM)', 'None needed', 'Simplest underlay; higher ingress VTEP replication bandwidth'],
        ['PIM-SSM (`232.0.0.0/8`)', 'Incompatible with VXLAN NVE', 'N/A', 'Unsupported for VXLAN BUM replication']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Unicast VXLAN traffic works, but ARP/broadcast/multicast BUM frames fail between VTEPs configured with `mcast-group 239.1.1.100`',
        causes: [
          '`ip pim sparse-mode` was forgotten on `loopback1` (the `nve1` VTEP source interface) or on one of the Spine-Leaf `/31` uplinks, failing PIM RPF.',
          'RP address `10.255.254.1` is missing on a Leaf or `anycast-rp` peer list on one Spine omits the partner Spine’s `loopback0`.'
        ],
        resolution: [
          'Verify `show ip pim interface brief` includes `loopback1` and ALL Spine-Leaf P2P interfaces.',
          'Run `show ip rpf 10.255.254.1` and `show ip mroute 239.1.1.100` on both Spines and Leaves to ensure `(*, G)` and `(S, G)` trees exist and match.'
        ]
      },
      {
        symptom: 'Intermittent BUM drops occur when one Anycast-RP Spine handles traffic from a Leaf while a receiver sits on the other RP Spine',
        causes: [
          '`ip pim anycast-rp 10.255.254.1 <spine-lo0>` is missing or misconfigured on one Spine, preventing PIM Register sharing between RPs.',
          'Anycast-RP peer IP points to `loopback254` itself instead of each Spine’s unique `loopback0`.'
        ],
        resolution: [
          'Confirm both Spines list the identical RP VIP (`10.255.254.1`) mapped to *both* unique `loopback0` unicast IPs (`10.255.0.1` and `10.255.0.2`).',
          'Check `show ip pim anycast-rp` / `show ip mroute` to verify `(S, G)` state replicates across both Spines.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Native NX-OS Anycast-RP (No MSDP) Underlay Verification',
      objectives: ['Configure PIM-SM and RFC 4610 Anycast-RP across two Spines without MSDP', 'Validate RPF checks, `(*,G)`/`(S,G)` mroutes, and VXLAN ARP resolution across VTEPs'],
      steps: [
        'Enable `feature pim` on Spines and Leaves and add `ip pim sparse-mode` to `loopback0`, `loopback1`, `loopback254`, and all `/31` links.',
        'Configure `ip pim anycast-rp 10.255.254.1 <spine1-lo0>` and `<spine2-lo0>` on both Spines with `group-list 239.0.0.0/8`.',
        'Verify `show ip pim rp`, `show ip rpf 10.255.254.1`, and `show ip mroute 239.1.1.100` while generating ARP broadcasts between Leaf-1 and Leaf-2.'
      ]
    },
    interviewQA: [
      { q: 'Why does NX-OS VXLAN Anycast-RP NOT require MSDP between Spine RPs?', a: 'B1-B2: NX-OS uses native PIM Anycast-RP (RFC 4610) where Spines forward PIM Register messages directly to each other. Senior Detail: Traditional IOS Anycast-RP relied on MSDP TCP sessions to share active source `(S, G)` state between RPs. NX-OS implements RFC 4610 directly inside PIM: when Spine-1 receives a PIM Register from a Leaf, it copies and forwards that Register to Spine-2’s unique `loopback0`, eliminating MSDP state and troubleshooting overhead.', difficulty: 'Senior' },
      { q: 'Why must `ip pim sparse-mode` be configured on `loopback1` (the NVE VTEP loopback) as well as P2P uplinks?', a: 'B1-B2: The VTEP uses `loopback1` as the multicast source IP for BUM packets, so PIM must be active on it to send Registers and pass RPF. Senior Detail: When a Leaf encapsulates a tenant ARP broadcast into multicast group `239.1.1.100`, the outer source IP is `loopback1`. Without `ip pim sparse-mode` on `loopback1`, NX-OS does not register the source properly with the RP, breaking BUM delivery.', difficulty: 'Senior' },
      { q: 'When would a principal architect choose BiDir PIM with Phantom RP over PIM-SM ASM?', a: 'B1-B2: BiDir PIM avoids per-source multicast state, scaling to many more VTEPs and VNIs. Senior Detail: In PIM-SM ASM, 200 VTEPs sharing 50 multicast groups generate up to 10,000 `(S, G)` entries in hardware MFIB tables. BiDir PIM maintains only `(*, G)` shared-tree state (`50` entries total) and uses a Phantom RP (overlapping `/29` and `/30` loopback subnets) for active/standby RP failover without Register traffic.', difficulty: 'Principal' },
      { q: 'Why is PIM-SSM (`232.0.0.0/8`) unsupported for VXLAN BUM multicast replication?', a: 'B1-B2: SSM requires receivers to already know every sender’s IP, whereas VXLAN VTEPs only join the shared multicast group. Senior Detail: VXLAN NVE interfaces issue `(*, G)` IGMP/PIM joins per mapped VNI multicast group (`239.x.x.x`) because new VTEPs come online dynamically via BGP EVPN without pre-signaling `(S, G)` multicast source lists.', difficulty: 'Intermediate' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS Multicast Routing Configuration Guide 10.4(x)', url: REFS.nxMulticast104 },
      { label: 'RFC 4610: Anycast-RP Using Protocol Independent Multicast (PIM)', url: REFS.rfc4610 },
      { label: 'RFC 5015: Bidirectional Protocol Independent Multicast (BIDIR-PIM)', url: REFS.rfc5015 }
    ]
  });

  // =========================================================================
  // 11. evpn5d2b-ul-design-selection
  // =========================================================================
  addTopic(cisco, CAT, SUB_UL, {
    id: 'evpn5d2b-ul-design-selection',
    title: 'Choosing OSPF vs IS-IS vs eBGP Underlay Across Enterprise Scale, Team Skillset & Tooling',
    level: 'Principal',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Build an architectural decision framework for selecting OSPFv2, IS-IS Level-2, or RFC 7938 eBGP underlays across enterprise Catalyst-heritage teams, NDFC automation, and hyperscale fabrics.',
    tags: ['Design Selection', 'OSPF vs IS-IS vs eBGP', 'NDFC', 'Architecture', 'Enterprise Scale'],
    overview: 'Every VXLAN BGP EVPN underlay protocol—**OSPFv2/v3**, **IS-IS Level-2**, or **eBGP (Two-AS / Multi-AS)**—delivers the exact same data-plane goal: reachability to `/32` VTEP loopbacks and Spine-Leaf ECMP paths. Yet choosing the wrong underlay for your organization’s operational reality creates years of troubleshooting friction, fragile upgrades, or automation mismatch. Principal architects weigh **enterprise scale** (number of Leaves/pods), **team Catalyst/SP skillset**, **controller alignment** (Cisco Nexus Dashboard Fabric Controller / NDFC, Ansible, Terraform), and **multicast vs ingress-replication** dependencies before locking the underlay standard.',
    keyConcepts: [
      { term: 'Enterprise Default: OSPFv2 (Area 0) + NDFC / Catalyst Teams', detail: 'For small-to-large enterprise data centers (4–200 Leaves) staffed by Catalyst IOS-XE engineers and automated via **Cisco NDFC** or Ansible, single-Area-0 OSPFv2 (`point-to-point`) offers the lowest cognitive load, instant familiarity (`show ip ospf neighbor`), and full native support for PIM-SM / Anycast-RP BUM multicast.' },
      { term: 'Scale & Dual-Stack Cleanliness: IS-IS Level-2', detail: 'For large multi-pod enterprises, service providers, or dual-stack IPv4/IPv6 underlays (100–500+ switches), flat **IS-IS Level-2** eliminates Area 0 scale ceilings, enforces MTU checks via IIH padding, handles IPv4+IPv6 in one daemon, and minimizes churn via PRC—ideal when teams are comfortable with NSAP/NET notation.' },
      { term: 'Single-Protocol Automation: Multi-AS / Two-AS eBGP', detail: 'For DevOps-driven shops, hyperscale Clos topologies, or teams wanting **one protocol family (BGP)** for both underlay and EVPN overlay—especially paired with **Ingress Replication** instead of PIM—eBGP (RFC 7938) removes IGP state completely and leverages rich BGP policy/community drain tooling (`GRACEFUL_SHUTDOWN`).' },
      { term: 'Multicast Underlay Compatibility Matrix', detail: 'Remember that PIM-SM/BiDir multicast still requires an IGP or eBGP IPv4 unicast RIB for RPF checks. While PIM works cleanly over OSPF, IS-IS, and eBGP underlays, NDFC’s turnkey Easy_Fabric templates historically optimize around **OSPF or IS-IS** for PIM underlay and **BGP** for Ingress Replication or eBGP-only fabrics.' }
    ],
    architectureDetails: [
      { term: 'Cognitive Blast Radius During 3 AM Outages', title: 'Cognitive Blast Radius During 3 AM Outages', detail: 'An architecturally "clever" eBGP Two-AS `allowas-in` or IS-IS wide-metric fabric fails operationally if the on-call NOC only understands Catalyst OSPF. Mean Time to Resolve (MTTR) depends heavily on team fluency under stress.' },
      { term: 'Greenfield Automation vs Brownfield CLI', title: 'Greenfield Automation vs Brownfield CLI', detail: 'Multi-AS eBGP requires unique ASNs per Leaf (`65101..65999`), which is effortless under NDFC/Ansible/NetBox templating (`site_id + leaf_id`) but error-prone if typed manually. Conversely, OSPF Area 0 is clean even in CLI-managed brownfields.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never attempt a live in-place underlay protocol migration (e.g., swapping OSPF to eBGP on production Leaves) without either building a greenfield pod/pair or standing up the second underlay in parallel with carefully staged administrative distance (`AD`) shifts—changing underlay AD blindly triggers routing loops or simultaneous EVPN NVE peer drops!' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'If migrating an underlay protocol on a live fabric using parallel routing with higher AD, keep the legacy IGP active at its default AD (`110` OSPF / `115` IS-IS), validate the new protocol’s complete `/32` table via `show bgp ipv4 unicast` before lowering AD (`distance`), and retain a single-command `checkpoint pre-igp-cutover` rollback.' }
    ],
    cliConfigs: [
      {
        title: 'Underlay Decision Audit: Routing Table AD & Protocol Footprint (Simulated evidence)',
        label: 'Underlay Decision Audit: Routing Table AD & Protocol Footprint (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
! Verify active underlay protocol(s), Administrative Distance, and feature footprint
show feature | include ospf|isis|bgp|pim|bfd
show ip route summary
show ip route 10.255.1.12/32`
      },
      {
        title: 'Parallel Underlay Migration Guardrail (eBGP staged behind OSPF AD 110) (Simulated evidence)',
        label: 'Parallel Underlay Migration Guardrail (eBGP staged behind OSPF AD 110) (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
! Before cutover, confirm eBGP (AD 20) does not prematurely hijack OSPF (AD 110)
! Option: stage eBGP with distance bgp 150 200 200 during validation, then restore 20
router bgp 65101
  address-family ipv4 unicast
    distance 150 200 200
! Verify full remote VTEP table in BGP RIB before restoring standard eBGP AD 20
show bgp ipv4 unicast 10.255.1.0/24 longer-prefixes`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show feature` confirms a single clean underlay protocol (`ospf` or `isis` or `bgp`) matching team tooling, `show ip route summary` reflects tight `/32` + `/31` prefix counts, and during staged migrations `distance 150 200 200` holds eBGP routes in the BGP RIB behind OSPF `AD 110` until verified.',
    comparisonTable: {
      title: 'Enterprise Underlay Selection Matrix: OSPF vs IS-IS vs eBGP',
      headers: ['Selection Criterion', 'OSPFv2 (Area 0)', 'IS-IS (Flat Level-2)', 'eBGP (Multi-AS / Two-AS)'],
      rows: [
        ['Target Fabric Scale', 'Small to Large Enterprise (4–200 Leaves)', 'Large Enterprise & SP (50–500+ Leaves)', 'DevOps / Hyperscale Clos (10–1000+ Leaves)'],
        ['Catalyst Team Ramp-Up', 'Fastest (universal familiarity)', 'Moderate (NET/NSAP & TLVs)', 'Moderate-High (ASNs, next-hop & policy)'],
        ['NDFC / Automation Fit', 'Native turnkey default in NDFC', 'Native turnkey option in NDFC', 'Best with GitOps/Ansible/NetBox ASN gen'],
        ['IPv4 + IPv6 Dual-Stack', 'Requires OSPFv2 + OSPFv3', 'Single protocol (`ipv4` + `ipv6` AF)', 'Single BGP daemon (MP-BGP AFs)'],
        ['Control-Plane Coupling', 'Decoupled from BGP EVPN overlay', 'Decoupled from BGP EVPN overlay', 'Can unify underlay+overlay or keep separate']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Staged migration from OSPF to eBGP underlay causes asymmetric routing or VXLAN drops mid-cutover',
        causes: [
          'Default eBGP Administrative Distance (`20`) immediately overrides OSPF (`110`) on the first migrated Leaf before Spines or peer Leaves finish eBGP peering.',
          'Prefix-list on eBGP omitted `/32` `loopback1` VIPs while OSPF was disabled early.'
        ],
        resolution: [
          'Keep eBGP staged at `distance 150 200 200` across all switches until every `/32` VTEP prefix is confirmed in `show bgp ipv4 unicast`, then lower AD cleanly per pod.',
          'Verify symmetric `show ip route 10.255.1.0/24 longer-prefixes` before removing OSPF.'
        ]
      },
      {
        symptom: 'Operations team struggles with slow MTTR during underlay outages in a Multi-AS eBGP or IS-IS fabric',
        causes: [
          'Lack of standardized runbooks translating IS-IS NETs (`49.0001...`) or per-Leaf ASNs (`42000001xx`) back to switch hostnames and physical racks.',
          'Over-engineered policies (complex route-maps/communities) with zero automated validation checks.'
        ],
        resolution: [
          'Encode `loopback0` IP directly into IS-IS System IDs and Leaf ASNs (`65100 + leaf_id`), and publish one-page `show` runbooks for NOC staff.',
          'Enforce automated post-change checks (`validate` BGP/IGP `/32` count == expected Leaf count) in CI/CD or NDFC.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Underlay Architecture Selection & Safe AD-Staged Cutover Plan',
      objectives: ['Justify OSPF vs IS-IS vs eBGP for three distinct enterprise profiles', 'Design an AD-staged parallel cutover playbook with zero blackholing'],
      steps: [
        'Evaluate a 16-Leaf Catalyst-experienced enterprise using PIM multicast vs a 120-Leaf dual-stack automated pod using Ingress Replication, and select the optimal underlay for each.',
        'Draft the exact `distance 150 200 200` staged eBGP verification checklist proving 100% `/32` VTEP parity against OSPF before cutover.',
        'Define the explicit go/no-go abort criteria and `checkpoint` rollback sequence.'
      ]
    },
    interviewQA: [
      { q: 'When a Catalyst-experienced enterprise deploys its first 12-Leaf Nexus EVPN fabric, why is OSPFv2 Area 0 usually the best underlay choice?', a: 'B1-B2: OSPF gives the team familiar commands and fast troubleshooting while meeting all VXLAN underlay needs. Senior Detail: At 12–100 Leaves, OSPF Area 0 with `point-to-point` links, `400 gbps` reference bandwidth, and BFD delivers identical sub-second convergence to IS-IS or eBGP, integrates natively with PIM-SM Anycast-RP and Cisco NDFC, and avoids steep NOC learning curves during outages.', difficulty: 'Foundation' },
      { q: 'What makes IS-IS Level-2 compelling over OSPFv2 for large dual-stack (IPv4 + IPv6) underlays?', a: 'B1-B2: IS-IS runs both IPv4 and IPv6 in one protocol and catches MTU issues automatically. Senior Detail: Instead of maintaining separate OSPFv2 and OSPFv3 processes, IS-IS carries IPv4 and IPv6 reachability TLVs over a single Layer 2 adjacency, pads Hellos to MTU to block partial jumbo links, and uses PRC for `/32` loopback updates without full SPF recalculation.', difficulty: 'Senior' },
      { q: 'Why do hyperscale and GitOps-automated fabrics often prefer Multi-AS eBGP over an IGP underlay?', a: 'B1-B2: Using BGP everywhere removes an entire second routing protocol and gives granular route control. Senior Detail: RFC 7938 Multi-AS eBGP lets automation generate deterministic Leaf ASNs, applies rich prefix/community policies (`graceful-shutdown`), eliminates IGP flooding domains, and leaves operators troubleshooting one BGP state machine across underlay and EVPN.', difficulty: 'Senior' },
      { q: 'How can you migrate a live fabric from OSPF to eBGP underlay without causing a mid-migration blackhole?', a: 'B1-B2: Stage the new eBGP underlay with a worse Administrative Distance than OSPF until every route is verified. Senior Detail: Default eBGP (`AD 20`) immediately preempts OSPF (`AD 110`) as soon as the first session comes up, breaking paths to unmigrated nodes. Setting `distance 150 200 200` on eBGP lets you build and audit the complete `/32` VTEP BGP table silently before flipping AD to `20`.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'RFC 7938: Use of BGP for Routing in Large-Scale Data Centers', url: REFS.rfc7938 },
      { label: 'Cisco Nexus 9000 NX-OS VXLAN BGP EVPN Configuration Guide 10.4(x)', url: REFS.nxVxlan104 }
    ]
  });

  // =========================================================================
  // 12. evpn5d2b-ul-tshoot-partial
  // =========================================================================
  addTopic(cisco, CAT, SUB_UL, {
    id: 'evpn5d2b-ul-tshoot-partial',
    title: 'Underlay Troubleshooting: Missing /32 VTEPs, Route Filtering, Recursive Next-Hop Failure & Why ping != Healthy Fabric',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Diagnose insidious partial VXLAN underlay failures—missing /32 VTEP routes, accidental summarization or filtering, broken recursive EVPN next-hops, and ECMP/MTU drops missed by basic ping.',
    tags: ['Troubleshooting', 'VXLAN', 'Recursive Next-Hop', 'Route Filtering', 'MTU Drop', 'NX-OS'],
    overview: 'A hard fabric outage is easy to spot; the hardest VXLAN EVPN outages are **partial underlay failures** where `ping` between management or loopback IPs succeeds yet production applications hang, stutter, or blackhole selectively. Why? Because `ping` sends a tiny, single-flow ICMP packet that avoids jumbo MTU thresholds, traverses only **1 of N ECMP Spine paths**, and ignores **EVPN recursive next-hop resolution** to `loopback1`! Mastering underlay triage means systematically auditing `/32` VTEP host routes, underlay-to-overlay recursion, CoPP/BFD drops, and ECMP-aware `df-bit` jumbo sweeps.',
    keyConcepts: [
      { term: 'Why `ping` != Healthy VXLAN Fabric', detail: 'A default `ping 10.255.1.12` sends 100-byte packets over one deterministic hash path without testing `9216`-byte MTU, without exercising sibling ECMP Spines, without checking `loopback1` VTEP-to-VTEP UDP `4789` encap/decap, and without validating multicast BUM `(*, G)` RPF trees.' },
      { term: 'Missing `/32` VTEP & Accidental Route Filtering', detail: 'When an aggressive `prefix-list` or `distribute-list` filters `loopback1` `/32` (or summarizes it into a `/24`), `show bgp l2vpn evpn` may still show active EVPN Type-2/Type-5 routes (because `loopback0` BGP peering works!), yet the hardware FIB marks the EVPN next-hop as **unresolved/inaccessible**.' },
      { term: 'Recursive Next-Hop Resolution Failure', detail: 'BGP EVPN installs tenant MAC/IP routes pointing recursively to a remote VTEP `/32` (usually `loopback1`). If `loopback1` is missing from the default-VRF RIB, points via a default route `0.0.0.0/0` instead of a specific `/32`, or resolves over the vPC peer-link instead of Spines, VXLAN hardware encapsulation fails or loops.' },
      { term: 'Silent Partial ECMP & MTU Drops', detail: 'A single Spine link with `mtu 1500` or CRC/FCS optical errors silently drops `1/N` of VXLAN jumbo flows. Only an **ECMP-aware verification** (`show interface counters errors`, per-Spine `df-bit packet-size 9188` tests, and `show forwarding ipv4 route`) exposes the degraded path.' }
    ],
    architectureDetails: [
      { term: 'Control Plane vs Data Plane Correlation', title: 'Control Plane vs Data Plane Correlation', detail: 'Always follow the NX-OS EVPN dependency stack bottom-up: (1) Physical optics/CRC & `mtu 9216` -> (2) `/31` P2P & BFD -> (3) Underlay RIB `/32` `loopback0` & `loopback1` ECMP -> (4) `show nve peers` & `show forwarding route` hardware adjacency -> (5) `show ip mroute` BUM / EVPN Type-2/5.' },
      { term: 'Default-Route Trap (`0.0.0.0/0`) for VTEP Resolution', title: 'Default-Route Trap (`0.0.0.0/0`) for VTEP Resolution', detail: 'Never rely on a default route `0.0.0.0/0` in the default VRF to resolve remote VTEPs! If a Leaf loses its `/32` VTEP route and falls back to `0.0.0.0/0` toward a border firewall/WAN gateway, VXLAN traffic blasts toward the WAN instead of withdrawing cleanly.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never run `clear ip route *` or `clear bgp *` (hard reset) during live partial-failure triage! Hard clears drop all remaining healthy ECMP paths fabric-wide. Always isolate the bad path with read-only `show` commands and targeted `df-bit` / `traceroute` probes, then drain only the faulty link or Spine.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Before applying emergency filter, MTU, or route-map fixes during an incident, verify the exact diff against `show running-config` and capture `checkpoint pre-tshoot-fix`. If fixing a route-map or MTU causes unexpected churn, revert immediately via `rollback running-config checkpoint pre-tshoot-fix` while traffic runs on drained redundant paths.' }
    ],
    cliConfigs: [
      {
        title: 'Bottom-Up Underlay & Recursive VTEP Triage Commands (Simulated evidence)',
        label: 'Bottom-Up Underlay & Recursive VTEP Triage Commands (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
! Step 1: Check physical errors & MTU consistency across all Spine uplinks
show interface Ethernet1/49-52 counters errors
show interface Ethernet1/49-52 | include Ethernet|MTU

! Step 2: Verify exact /32 VTEP host routes & recursive resolution in RIB/FIB
show ip route 10.255.1.0/24 longer-prefixes
show forwarding ipv4 route 10.255.1.12/32
show bgp l2vpn evpn 192.0.2.10`
      },
      {
        title: 'NVE Peer State, Jumbo DF-Bit Probe & CoPP Drop Check (Simulated evidence)',
        label: 'NVE Peer State, Jumbo DF-Bit Probe & CoPP Drop Check (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
! Step 3: Confirm NVE peers & VXLAN source reachability
show nve peers
show ip route 10.255.1.12/32 detail

! Step 4: Sweep Jumbo MTU from VTEP loopback1 to remote VTEP loopback1
ping 10.255.1.12 source 10.255.1.11 df-bit packet-size 9188

! Step 5: Check supervisor CoPP drops (BFD/OSPF/BGP/ARP)
show policy-map interface control-plane | include class-map|dropped`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show ip route 10.255.1.0/24 longer-prefixes` confirms exact `/32` routes (not `/24` summaries or `0.0.0.0/0` fallback), `show forwarding ipv4 route 10.255.1.12/32` maps all ECMP hardware adjacencies, `show nve peers` lists `State: Up`, and `df-bit packet-size 9188` passes with 0% loss and zero CoPP/CRC errors.',
    troubleshooting: [
      {
        symptom: 'BGP EVPN table contains remote VM MAC/IP routes, `ping` to remote `loopback0` passes, yet `show nve peers` lacks the remote VTEP and tenant traffic drops',
        causes: [
          'Prefix-list or OSPF filter blocked `loopback1` (`10.255.1.12/32`) while permitting `loopback0` (`10.255.0.12/32`) so EVPN BGP peering succeeded while VTEP recursive next-hop resolution failed.',
          'Remote VTEP `/32` was inadvertently summarized into a `/24`, or resolves via an unintended `0.0.0.0/0` default route.'
        ],
        resolution: [
          'Run `show bgp l2vpn evpn <prefix>` to check the `Next Hop` VTEP IP, then run `show ip route <vtep-ip>` to confirm an exact `/32` underlay match over Spine P2P links.',
          'Fix the underlay route-map/IGP advertisement so `loopback1` `/32` is advertised cleanly without summarization.'
        ]
      },
      {
        symptom: 'Random subset of VMs behind Leaf-1 and Leaf-2 experience slow SMB/HTTPS stalls while baseline VTEP pings report 0% loss',
        causes: [
          'One Spine-Leaf link in the ECMP bundle has either `mtu 1500` (bypassed via `mtu-ignore` or eBGP) or rising FCS/CRC physical optic drops.',
          'Default `ping` hashed onto a healthy Spine while affected TCP flows hashed onto the degraded Spine.'
        ],
        resolution: [
          'Inspect `show interface counters errors` and `show interface | include MTU` across every Spine and Leaf uplink.',
          'Isolate and drain the impaired Spine/link (`ip ospf cost 65535` or `max-metric router-lsa`), verify `ping df-bit packet-size 9188` across remaining paths, and replace the faulty optic/patch.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Partial Underlay Failure Isolation Playbook',
      objectives: ['Differentiate broken `loopback1` recursion from `loopback0` BGP reachability', 'Isolate a single degraded ECMP Spine link missed by default `ping`'],
      steps: [
        'Block `10.255.1.12/32` in an inbound Spine route-map while leaving `10.255.0.12/32` permitted; observe `show bgp l2vpn evpn` vs `show nve peers` and `show forwarding ipv4 route`.',
        'Restore `10.255.1.12/32`, then lower MTU to `1500` on one Spine link; verify default 100-byte `ping` still passes while `df-bit packet-size 9188` or ECMP flows fail.',
        'Execute the bottom-up 5-step triage playbook to pinpoint and drain the broken link cleanly.'
      ]
    },
    interviewQA: [
      { q: 'Why does a successful `ping` between two Leaves NOT prove the VXLAN underlay is healthy?', a: 'B1-B2: A basic ping is small and only tests one path, missing MTU drops, broken ECMP links, and VTEP recursion issues. Senior Detail: Default ICMP uses 100-byte packets (passing right over `1500`-byte MTU traps), hashes onto only 1 of N ECMP Spine paths, does not verify `loopback1` NVE encapsulation or `4789` UDP forwarding, and ignores `(*, G)` multicast RPF trees.', difficulty: 'Foundation' },
      { q: 'How can `show bgp l2vpn evpn` show valid remote VM routes while `show nve peers` is empty?', a: 'B1-B2: The control plane (`loopback0`) can reach the remote switch, but the data-plane tunnel IP (`loopback1`) is missing or filtered. Senior Detail: When `loopback0` is reachable, the BGP EVPN session stays Established and receives Type-2/Type-5 routes. However, if `loopback1` `/32` is filtered or missing from the underlay RIB, recursive next-hop resolution fails, so `nve1` cannot establish the remote VTEP peer or program hardware VXLAN adjacencies.', difficulty: 'Senior' },
      { q: 'Why is resolving VTEP `/32` next-hops via a default route `0.0.0.0/0` in the underlay dangerous?', a: 'B1-B2: If a leaf loses its `/32` route, it sends VXLAN packets toward the internet or firewall instead of dropping or failing over cleanly. Senior Detail: BGP considers a next-hop reachable if *any* covering route exists in the RIB—including `0.0.0.0/0` pointing to a border gateway. Instead of invalidating the failed VTEP route and converging onto a healthy peer, the leaf encapsulates tenant traffic toward the default gateway until withdrawn.', difficulty: 'Principal' },
      { q: 'In what order should you troubleshoot a suspected VXLAN underlay issue on NX-OS?', a: 'B1-B2: Work from the bottom up: physical links and MTU first, then routing `/32` reachability, then NVE and EVPN. Senior Detail: Start with `show interface counters errors` and `MTU 9216` checks across all uplinks, confirm `/31` P2P and BFD state, audit exact `/32` `loopback0`/`loopback1` ECMP entries in `show ip route` and `show forwarding ipv4 route`, verify `show nve peers` and `df-bit packet-size 9188` probes, and finally check CoPP drops and `show ip mroute`.', difficulty: 'Intermediate' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS VXLAN BGP EVPN Configuration Guide 10.4(x)', url: REFS.nxVxlan104 },
      { label: 'Cisco Nexus 9000 NX-OS Unicast Routing Configuration Guide 10.4(x)', url: REFS.nxUnicast104 }
    ]
  });
})();
