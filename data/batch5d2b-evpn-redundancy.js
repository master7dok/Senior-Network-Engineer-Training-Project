/**
 * Batch 5D.2B VXLAN & BGP EVPN Expert Masterclass — Module H (10 Topics):
 * - Category: evpn-vxlan-masterclass
 * - Subcategory: evpn-vpc-multihoming (10 topics, IDs evpn5d2b-red-*)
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
    id: 'evpn-vxlan-masterclass',
    name: 'VXLAN & BGP EVPN Expert Masterclass',
    icon: '🕸️',
    summary: 'Deep-dive VXLAN data plane, BGP EVPN control plane internals, Route Types 1-5, Symmetric IRB, Anycast Gateway, vPC VTEP redundancy, external DCI/border routing, and NX-OS 10.4(x) troubleshooting.'
  };

  const SUB_RED = {
    id: 'evpn-vpc-multihoming',
    name: 'Redundancy, vPC Anycast VTEP & EVPN Multihoming',
    summary: 'vPC Anycast VTEP architecture, PIP/VIP/Virtual-RMAC scoping, orphan ports and system nve infra-vlans, vPC Fabric Peering, vPC/VTEP failure convergence, RFC 7432/8365/8584 EVPN ESI-LAG multihoming, DF election/aliasing/mass withdrawal, architectural comparison matrix, and a 25-case EVPN redundancy failure matrix.'
  };

  const REFS = {
    nxVxlanEvpn: 'https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/104x/configuration/vxlan/cisco-nexus-9000-series-nx-os-vxlan-configuration-guide-release-104x/m_configuring_vxlan_bgp_evpn.html',
    nxVxlanVpc: 'https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/104x/configuration/vxlan/cisco-nexus-9000-series-nx-os-vxlan-configuration-guide-release-104x/m_configuring_vxlan_bgp_evpn.html#concept_vxlan_vpc',
    nxVpcGuide: 'https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/104x/interfaces/configuration/guide/b-cisco-nexus-9000-series-nx-os-interfaces-configuration-guide-104x/b_Cisco_Nexus_9000_Series_NX-OS_Interfaces_Configuration_Guide_104x_chapter_01000.html',
    nxVxlanMh: 'https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/104x/configuration/vxlan/cisco-nexus-9000-series-nx-os-vxlan-configuration-guide-release-104x/m_configuring_evpn_vxlan_multihoming.html',
    rfc7432: 'https://www.rfc-editor.org/rfc/rfc7432',
    rfc8365: 'https://www.rfc-editor.org/rfc/rfc8365',
    rfc8584: 'https://www.rfc-editor.org/rfc/rfc8584'
  };

  // =========================================================================
  // 1. evpn5d2b-red-vpc-anycast-vtep
  // =========================================================================
  addTopic(cisco, CAT, SUB_RED, {
    id: 'evpn5d2b-red-vpc-anycast-vtep',
    title: 'vPC Anycast VTEP Architecture: Shared VIP vs Unique PIP & Dual Control Planes',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Understand how Cisco Nexus 9000 vPC pairs form a single logical Anycast VTEP in the VXLAN data plane while preserving two completely independent NX-OS routing, BGP EVPN, and L2RIB control planes.',
    tags: ['vPC', 'Anycast VTEP', 'VIP', 'PIP', 'Control Plane', 'NX-OS 10.4'],
    overview: 'In Cisco NX-OS BGP EVPN fabrics, dual-homed Layer 2 server/switch redundancy is traditionally implemented with **vPC (Virtual Port Channel) Anycast VTEP**. Both vPC peer leaves share an identical secondary `/32` IPv4 address (the **Anycast VIP**) on their NVE source loopback (`interface loopback1`), presenting a single logical VTEP destination IP to remote leaves for vPC-attached hosts. Simultaneously, each leaf maintains its own unique primary `/32` IPv4 address (**PIP — Primary IP**) on the same NVE loopback and operates an **independent NX-OS control plane** (separate IGP, BGP EVPN, L2RIB, and NVE processes). This decoupling avoids single-brain split-brain crashes while letting remote VTEPs ECMP-load-balance VXLAN tunnels across both vPC peers.',
    keyConcepts: [
      { term: 'Unique Primary IP (PIP) vs Shared Anycast VIP', detail: 'On `interface loopback1` (bound to `interface nve1` via `source-interface loopback1`), the **primary IP** is unique per leaf (e.g., `10.255.1.11/32` on Leaf-1A and `10.255.1.12/32` on Leaf-1B), while the `ip address 10.255.1.100/32 secondary` is **identical on both peers** (Anycast VIP). The underlay IGP advertises both `/32` prefixes; remote leaves reach `10.255.1.100/32` via ECMP over Spines.' },
      { term: 'Why vPC Leaves Remain Dual Independent Control Planes', detail: 'Unlike VSS/StackWise Virtual, NX-OS vPC never merges BGP, OSPF/IS-IS, or L2RIB databases. Each leaf runs its own BGP EVPN session to the Spine Route Reflectors, originates its own Type-2/Type-3/Type-5 NLRIs with its own Route Distinguisher (`rd auto`), and programs local ASIC tables independently. Only local L2 state (MAC, ARP/ND, IGMP snooping, and vPC port membership) is synchronized via **CFS over the vPC Peer-Link**.' },
      { term: 'Head-End Replication, Multicast Underlay & NVE Loopback Roles', detail: 'For EVPN Type-3 BUM replication, multicast underlay (PIM ASM/BiDir) or Ingress Replication must avoid duplicate BUM delivery to dual-homed hosts. Under vPC Anycast VTEP, both peers share the VIP, and only the vPC Primary (or Peer-Link split-horizon enforcement) prevents BUM loops onto vPC member ports, while PIP handles peer-specific underlay/Type-3/Type-5 origin when configured.' }
    ],
    architectureDetails: [
      { title: 'How Remote VTEPs Encapsulate Toward a vPC Pair', detail: 'When Host-1 is dual-homed to Leaf-1A and Leaf-1B on `vpc 10`, CFS sync ensures both leaves know Host-1’s MAC/IP and both advertise EVPN Type-2 routes with Next-Hop = `10.255.1.100` (Anycast VIP). Remote Leaf-3 installs `10.255.1.100/32` in its underlay RIB with ECMP paths toward Spine-1 and Spine-2, which naturally load-balance VXLAN UDP packets between Leaf-1A and Leaf-1B.' },
      { title: 'Underlay Routing Rules for VIP and PIP', detail: 'Both the unique PIP and the shared Anycast VIP on `loopback1` must be advertised in the underlay IGP/eBGP with identical cost/metric so Spines maintain symmetric ECMP paths to the VIP. Loopback0 is typically reserved for BGP/IGP Router-ID (`update-source loopback0`), whereas Loopback1 isolates NVE VTEP sourcing.' },
      { title: 'Precondition & Risk Warning', detail: 'Never configure an Anycast VIP (`secondary` IP on the NVE source loopback) without first establishing an operational vPC domain, Peer-Link, and Peer-Keepalive. If two switches advertise the same `/32` Anycast VIP into the underlay without vPC CFS synchronization and peer-link split-horizon, remote VTEPs will hash traffic to a peer that has neither the host MAC nor a peer-link path—causing 50% silent blackholing.' },
      { title: 'Deterministic Rollback Strategy', detail: 'Before converting standalone leaves into a vPC Anycast VTEP pair, keep `interface nve1` shut or without the `secondary` VIP until `show vpc` confirms `peer-adjacency formed` and Type-1 consistency passes. Save `checkpoint pre-vpc-vtep` so `rollback running-config checkpoint pre-vpc-vtep` cleanly reverts loopback secondary IPs and vPC bindings.' }
    ],
    cliConfigs: [
      {
        title: 'vPC Anycast VTEP Loopback & NVE Source Configuration (Simulated evidence)',
        label: 'vPC Anycast VTEP Loopback & NVE Source Configuration (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0 — Leaf-1A (vPC Primary)
interface loopback0
  description Underlay Router-ID & MP-BGP EVPN Source
  ip address 10.255.0.11/32
  ip router ospf UNDERLAY area 0.0.0.0

interface loopback1
  description NVE VTEP PIP + Shared Anycast VIP
  ip address 10.255.1.11/32
  ip address 10.255.1.100/32 secondary
  ip router ospf UNDERLAY area 0.0.0.0
  ip pim sparse-mode

interface nve1
  no shutdown
  host-reachability protocol bgp
  source-interface loopback1
  member vni 10010
    mcast-group 239.1.1.10
  member vni 50001 associate-vrf`
      },
      {
        title: 'Verifying Dual-Control-Plane NVE Peers & Underlay VIP ECMP (Simulated evidence)',
        label: 'Verifying Dual-Control-Plane NVE Peers & Underlay VIP ECMP (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show nve interface nve 1 detail
show vpc brief
show ip route 10.255.1.100/32
show bgp l2vpn evpn route-type 2
show l2route evpn mac-ip all`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show nve interface nve 1 detail` displays `Source-Interface: loopback1 (primary: 10.255.1.11, secondary: 10.255.1.100)` with `VPC Capability: VPC-VIP-Only` or `VPC-VIP-PIP` (`advertise-pip` active), `show vpc brief` reports `peer-status: peer adjacency formed ok`, and remote leaves show two equal-cost underlay paths toward `10.255.1.100/32`.',
    comparisonTable: {
      title: 'Standalone VTEP vs vPC Anycast VTEP Control & Data Plane Behavior',
      headers: ['Attribute', 'Standalone Leaf VTEP', 'vPC Anycast VTEP Pair'],
      rows: [
        ['NVE Loopback Addressing', 'Single unique `/32` PIP per leaf', 'Unique `/32` PIP per leaf + shared `/32` Anycast VIP'],
        ['Control Plane Instances', '1 independent NX-OS instance per leaf', '2 independent NX-OS instances synchronized via CFS over Peer-Link'],
        ['BGP EVPN Route Origin', 'Single leaf originates Type-2/3/5', 'Both leaves run independent BGP sessions and originate NLRIs'],
        ['Host L2 Redundancy', 'Single-homed only (unless ESI-LAG)', 'Dual-homed active-active LACP port-channel (`vpc <id>`)'],
        ['Remote Leaf ECMP Target', 'Single VTEP `/32` over multiple Spines', 'Shared Anycast VIP `/32` load-balanced across both vPC leaves']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Remote VTEP shows only one Spine path to Anycast VIP `10.255.1.100/32` instead of ECMP across Leaf-1A and Leaf-1B',
        causes: [
          'Leaf-1B is missing `ip router ospf UNDERLAY area 0.0.0.0` (or `network` statement) on `loopback1`, or `10.255.1.100/32 secondary` was omitted.',
          'Underlay interface OSPF costs differ on Leaf-1B uplinks, causing asymmetric SPF metric selection.'
        ],
        resolution: [
          'Inspect `show ip ospf database router` (or IS-IS LSPs) from a Spine to confirm both Leaf-1A and Leaf-1B originate `10.255.1.100/32` with identical metric.',
          'Verify `show run interface loopback1` on both vPC peers and align OSPF/BGP advertisement and interface bandwidth/cost.'
        ]
      },
      {
        symptom: '50% packet loss to hosts attached to a vPC pair after initial NVE bring-up',
        causes: [
          'vPC Peer-Link is down or not yet formed while both leaves already advertise the shared Anycast VIP `10.255.1.100/32`.',
          'Orphan host connected only to Leaf-1A without `advertise-pip`, while remote traffic hashes to Leaf-1B and Peer-Link trunk drops the VXLAN VLAN.'
        ],
        resolution: [
          'Run `show vpc brief` and `show interface port-channel <peer-link> trunk` to verify Peer-Link adjacency and all VXLAN-mapped VLANs allowed.',
          'Enable `advertise-pip` + `advertise virtual-rmac` for proper orphan/Type-5 PIP scoping and verify `vpc` bindings on dual-homed hosts.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Auditing VIP vs PIP Allocation on a vPC Anycast VTEP Pair',
      objectives: [
        'Configure distinct Loopback0 (BGP/RID) and Loopback1 (PIP + shared Anycast VIP) on two vPC leaves',
        'Verify independent BGP EVPN tables vs synchronized CFS L2RIB MAC/ARP entries'
      ],
      steps: [
        'Assign `10.255.1.11/32` + `10.255.1.100/32 secondary` on Leaf-1A `loopback1`, and `10.255.1.12/32` + `10.255.1.100/32 secondary` on Leaf-1B `loopback1`.',
        'Verify `show nve interface nve 1 detail` confirms both Primary and Secondary IPs and active vPC pairing.',
        'Trace remote Leaf-3 `show ip route 10.255.1.100/32` and `show bgp l2vpn evpn` to confirm both vPC leaves advertise independent RDs pointing to `10.255.1.100`.'
      ]
    },
    interviewQA: [
      { q: 'Why do Cisco Nexus vPC VTEPs still run two completely separate BGP EVPN and IGP control planes instead of merging into one?', a: 'B1-B2: Keeping two separate control planes means a software bug or routing crash on one switch does not break the other switch. Senior Detail: NX-OS vPC deliberately avoids shared-brain clustering; Leaf-1A and Leaf-1B run autonomous IGP, BGP EVPN, L2RIB, and NVE processes with distinct `rd auto` Route Distinguishers. Only local L2/MAC/ARP/IGMP forwarding state is synchronized via CFS over the Peer-Link, preserving hitless independent upgrades and limiting fault blast radius.', difficulty: 'Foundation' },
      { q: 'What is the operational difference between the Primary IP (PIP) and Secondary IP (Anycast VIP) on `interface loopback1` of a vPC VTEP?', a: 'B1-B2: The Primary IP uniquely identifies each individual switch, while the Secondary Anycast VIP is shared identically by both switches to act as one VTEP. Senior Detail: Remote VTEPs encapsulate traffic for dual-homed vPC endpoints toward the shared Anycast VIP (`10.255.1.100/32`), leveraging underlay ECMP across both leaves. The unique PIP (`10.255.1.11` / `10.255.1.12`) identifies each physical node for peer-specific origin such as Type-5 external routes, orphan ports (with `advertise-pip`), and underlay BFD/multicast RPF.', difficulty: 'Intermediate' },
      { q: 'What happens in the data plane if both vPC leaves advertise the same Anycast VIP before the vPC Peer-Link forms?', a: 'B1-B2: Remote switches send half the traffic to a switch that cannot deliver it to single-homed hosts or lacks synced MACs, causing 50% packet loss. Senior Detail: Without an active Peer-Link, CFS cannot synchronize local MAC/ARP state and NVE cannot use the Peer-Link as a backup transit path. If `delay restore` or NVE hold-down does not suppress the VIP, Spines ECMP-hash half of all VXLAN packets to a peer that drops them.', difficulty: 'Senior' },
      { q: 'Why does Cisco recommend separating Loopback0 (BGP/IGP RID) from Loopback1 (NVE VTEP PIP/VIP) in NX-OS EVPN fabrics?', a: 'B1-B2: Separating Loopback0 and Loopback1 prevents VTEP Anycast VIP failures or NVE changes from resetting BGP sessions. Senior Detail: MP-BGP EVPN sessions peer between unique Loopback0 addresses (`update-source loopback0`) so each leaf keeps its own independent control-plane identity and Route Distinguisher (`RID:VNI`). Loopback1 carries the data-plane VTEP PIP and Anycast VIP, allowing NVE or VIP transitions (such as Peer-Link failure suppressing the VIP on the Secondary) without tearing down BGP EVPN peering.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco NX-OS 10.4(x) Configuring VXLAN BGP EVPN (vPC VTEP)', url: REFS.nxVxlanVpc },
      { label: 'Cisco NX-OS 10.4(x) Interfaces Configuration Guide — vPC', url: REFS.nxVpcGuide }
    ]
  });

  // =========================================================================
  // 2. evpn5d2b-red-pip-vip-rmac
  // =========================================================================
  addTopic(cisco, CAT, SUB_RED, {
    id: 'evpn5d2b-red-pip-vip-rmac',
    title: 'advertise-pip & advertise virtual-rmac: Type-2/Type-5 Scoping & Border Return Risks',
    level: 'Principal',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Master the exact interaction between `advertise-pip` (BGP EVPN AF) and `advertise virtual-rmac` (NVE interface), Type-2 PIP vs VIP scoping, Type-5 Border Leaf requirements, and asymmetric return traffic hazards.',
    tags: ['advertise-pip', 'virtual-rmac', 'Type-5', 'Border Leaf', 'RMAC', 'NX-OS 10.4'],
    overview: 'By default on a vPC VTEP without `advertise-pip`, NX-OS sets the BGP Next-Hop of **all** EVPN routes (Type-2 and Type-5) to the shared **Anycast VIP**. While Anycast VIP works cleanly for dual-homed Layer 2 vPC ports, using Anycast VIP for **EVPN Type-5 external IP prefixes** on Border Leafs or for **single-homed orphan/SVI hosts** creates severe asymmetric routing, Peer-Link hairpinning, and silent blackholing risks whenever one Border Leaf loses an external WAN/firewall peering. Enabling **`advertise-pip`** under `address-family l2vpn evpn` paired with **`advertise virtual-rmac`** under `interface nve1` cleanly separates VIP-scoped vPC MAC/IP routes from PIP-scoped Type-5 and local/orphan routes.',
    keyConcepts: [
      { term: 'Dual RMAC Binding: System RMAC (PIP) vs Virtual RMAC (VIP)', detail: 'In Symmetric IRB, every VTEP stamps its **Router MAC (RMAC)** extended community (`encap=VXLAN`, MAC address) into EVPN routes so remote leaves rewrite the inner Ethernet DMAC before VXLAN encapsulation. When `advertise virtual-rmac` is enabled on `interface nve1`, NX-OS generates a shared **Virtual RMAC** (derived from the vPC system MAC / `nve` virtual MAC) used for **VIP** next-hop routes, while each peer keeps its unique **System RMAC** for **PIP** next-hop routes.' },
      { term: 'Type-2 PIP vs VIP Scoping Rules', detail: 'With `advertise-pip` + `advertise virtual-rmac` configured: hosts learned on **dual-homed vPC ports** are advertised in EVPN Type-2 with **Next-Hop = Anycast VIP** and **RMAC = Virtual RMAC**. Hosts learned on **single-homed orphan ports**, local SVIs, or external Type-5 prefixes are advertised with **Next-Hop = PIP** and **RMAC = System RMAC** (so remote leaves route directly to the exact physical leaf that owns the orphan or WAN path).' },
      { term: 'Type-5 Border Leaf PIP Requirement & Asymmetric Return Risk', detail: 'Consider Border-1 and Border-2 running vPC while peering via eBGP to separate WAN routers or firewalls. If `advertise-pip` is omitted, both Borders advertise Type-5 routes with the **shared Anycast VIP**. If Border-1’s WAN eBGP drops while Border-2’s WAN stays up, remote leaves still ECMP-hash 50% of outbound traffic to Border-1’s VIP—forcing unnecessary Peer-Link L3VNI hairpinning or outright drops if the Peer-Link or backup L3 path is absent.' }
    ],
    architectureDetails: [
      { title: 'Why `advertise-pip` Requires `advertise virtual-rmac`', detail: 'If an engineer configures `advertise-pip` under `router bgp` without `advertise virtual-rmac` under `interface nve1`, Type-2 routes for vPC hosts carry the shared Anycast VIP as Next-Hop alongside Peer A’s physical System RMAC. When a remote leaf hashes VXLAN packets to Peer B (via the shared VIP), Peer B’s ASIC sees Peer A’s System RMAC as the inner DMAC—not its own local RMAC—causing silent inner-frame drops or broken Symmetric IRB decapsulation!' },
      { title: 'Route-Type-by-Route-Type Next-Hop & RMAC Matrix', detail: 'When both commands are active on NX-OS 10.4(x): (1) vPC-learned Type-2 MAC/IP -> VIP + Virtual RMAC; (2) Orphan/non-vPC Type-2 MAC/IP -> PIP + System RMAC; (3) Type-3 IMET -> PIP (or VIP depending on replication/fabric mode); (4) Type-5 IP Prefix -> PIP + System RMAC; (5) BGP EVPN `next-hop` on Border Leafs becomes uniquely trackable per physical Border node.' },
      { title: 'Precondition & Risk Warning', detail: 'Enabling `advertise-pip` or `advertise virtual-rmac` changes the BGP Next-Hop and Router-MAC extended communities advertised to all Spine RRs and remote VTEPs, triggering a fabric-wide EVPN route refresh/re-convergence. Never toggle these commands during peak traffic without a maintenance window, and verify every vPC leaf pair applies both commands symmetrically.' },
      { title: 'Deterministic Rollback Strategy', detail: 'Capture `show bgp l2vpn evpn` RMAC/Next-Hop baselines and a `checkpoint pre-pip-rmac` snapshot before applying changes. If remote VTEPs report L3VNI drops or broken Type-5 reachability, execute `rollback running-config checkpoint pre-pip-rmac` on both vPC peers simultaneously and issue `clear bgp l2vpn evpn * soft`.' }
    ],
    cliConfigs: [
      {
        title: 'Enabling advertise-pip & advertise virtual-rmac on vPC Border/Leaf (Simulated evidence)',
        label: 'Enabling advertise-pip & advertise virtual-rmac on vPC Border/Leaf (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0 — Border-Leaf-1A
interface nve1
  no shutdown
  host-reachability protocol bgp
  source-interface loopback1
  advertise virtual-rmac

router bgp 65001
  address-family l2vpn evpn
    advertise-pip
  neighbor 10.255.0.101
    remote-as 65001
    update-source loopback0
    address-family l2vpn evpn
      send-community extended`
      },
      {
        title: 'Inspecting VIP vs PIP Next-Hops & RMAC Extended Communities (Simulated evidence)',
        label: 'Inspecting VIP vs PIP Next-Hops & RMAC Extended Communities (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show nve interface nve 1 detail
show bgp l2vpn evpn vni 50001
show bgp l2vpn evpn route-type 5
show forwarding ipv4 route 0.0.0.0/0 vrf TENANT-A`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show nve interface nve 1 detail` displays both `Router-Mac` (System RMAC) and `Virtual-Router-Mac` (shared across the vPC pair), Type-2 vPC entries in `show bgp l2vpn evpn` show Next-Hop `10.255.1.100` (VIP) with Virtual RMAC, and Type-5 entries show Next-Hop `10.255.1.11` / `10.255.1.12` (PIP) with each node’s System RMAC.',
    comparisonTable: {
      title: 'vPC VTEP Next-Hop & RMAC Behavior: Default vs advertise-pip + virtual-rmac',
      headers: ['EVPN Route / Traffic Scope', 'Default vPC VTEP (No advertise-pip)', 'With advertise-pip + advertise virtual-rmac'],
      rows: [
        ['vPC Dual-Homed Type-2 MAC/IP', 'Next-Hop = Anycast VIP, RMAC = System RMAC (paired)', 'Next-Hop = Anycast VIP, RMAC = Virtual RMAC'],
        ['Orphan / Local SVI Type-2 MAC/IP', 'Next-Hop = Anycast VIP (50% Peer-Link transit)', 'Next-Hop = Unique PIP, RMAC = System RMAC (direct)'],
        ['Border Leaf Type-5 IP Prefix', 'Next-Hop = Anycast VIP (risks WAN hairpin/drop)', 'Next-Hop = Unique PIP, RMAC = System RMAC (ECMP per Border)'],
        ['External eBGP Failure on Border-1', 'Remote leaves still hash 50% to Border-1 VIP', 'Border-1 withdraws Type-5 PIP; 100% traffic shifts cleanly to Border-2'],
        ['Cisco Recommended Best Practice', 'Legacy / pure L2 vPC leaves without Border role', 'Mandatory on vPC Border Leafs; recommended on all NX-OS 10.x vPC VTEPs']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Remote VTEP drops L3VNI routed traffic toward vPC hosts when `advertise-pip` is configured',
        causes: [
          '`advertise virtual-rmac` is missing under `interface nve1` on one or both vPC peers, causing remote leaves to use Peer-A’s System RMAC while hashing to Peer-B via VIP.',
          '`advertise-pip` was configured on Peer-A only, creating inconsistent RMAC/Next-Hop advertisements across the vPC pair.'
        ],
        resolution: [
          'Verify `show nve interface nve 1 detail` on both vPC peers and ensure `advertise virtual-rmac` is active with an identical `Virtual-Router-Mac`.',
          'Ensure `advertise-pip` is enabled identically under `router bgp <asn> -> address-family l2vpn evpn` on both vPC peers.'
        ]
      },
      {
        symptom: 'Outbound North-South traffic from internal leaves blackholes intermittently when Border-Leaf-1 loses its external WAN peer',
        causes: [
          'Border-Leaf-1 and Border-Leaf-2 are a vPC pair advertising Type-5 external prefixes without `advertise-pip`, so remote leaves still send traffic to the shared Anycast VIP.',
          'Border-Leaf-1 has no backup L3 transit path over the vPC Peer-Link (`system nve infra-vlans` / `layer3 peer-router` missing) to reach Border-Leaf-2.'
        ],
        resolution: [
          'Configure `advertise-pip` and `advertise virtual-rmac` on both vPC Border Leafs so each Border originates Type-5 routes via its unique PIP.',
          'Verify from an internal leaf (`show bgp l2vpn evpn route-type 5`) that two distinct Type-5 paths exist—one pointing to Border-1 PIP and one to Border-2 PIP.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Validating VIP vs PIP Scoping & Border Asymmetric Failover',
      objectives: [
        'Observe Next-Hop and RMAC extended community values before and after enabling `advertise-pip` + `advertise virtual-rmac`',
        'Test Border Leaf Type-5 failover when one external eBGP uplink is shut down'
      ],
      steps: [
        'Inspect `show bgp l2vpn evpn` on a Spine RR for a Type-2 vPC host and a Type-5 external route with default vPC VTEP settings.',
        'Apply `advertise virtual-rmac` on `interface nve1` and `advertise-pip` under `address-family l2vpn evpn` on both vPC Border peers.',
        'Verify Type-2 vPC routes retain the Anycast VIP + Virtual RMAC while Type-5 and orphan Type-2 routes switch to each Border’s PIP + System RMAC, then shut Border-1’s WAN eBGP neighbor and confirm zero blackholing.'
      ]
    },
    interviewQA: [
      { q: 'What problem does `advertise-pip` solve on a Cisco Nexus vPC Border Leaf pair?', a: 'B1-B2: It makes each Border switch advertise external routes using its own unique IP instead of the shared vPC VIP, preventing traffic from hitting a Border switch whose external link is down. Senior Detail: Without `advertise-pip`, both vPC Borders advertise EVPN Type-5 routes with the shared Anycast VIP; if Border-1 loses its WAN eBGP session, internal leaves still hash 50% of traffic to Border-1 via the VIP. With `advertise-pip`, each Border advertises Type-5 routes with its unique PIP so Border-1’s withdrawal immediately shifts all flows to Border-2’s PIP.', difficulty: 'Foundation' },
      { q: 'Why must `advertise virtual-rmac` be paired with `advertise-pip` on `interface nve1`?', a: 'B1-B2: Both switches need one shared Virtual Router MAC for traffic sent to the shared VIP, while keeping their own hardware MAC for traffic sent to their unique PIP. Senior Detail: When `advertise-pip` is enabled, vPC-attached Type-2 routes still use the shared Anycast VIP while Type-5 and orphan routes use each leaf’s PIP. Without `advertise virtual-rmac`, Type-2 VIP routes carry one peer’s physical System RMAC; if a remote leaf hashes VXLAN traffic to the other vPC peer via the VIP, the receiving ASIC drops the inner frame due to RMAC mismatch.', difficulty: 'Intermediate' },
      { q: 'How does `advertise-pip` change Type-2 advertisements for dual-homed vPC hosts versus single-homed orphan hosts?', a: 'B1-B2: Dual-homed vPC hosts continue using the shared VIP, while single-homed orphan hosts switch to the unique PIP of the switch they connect to. Senior Detail: NX-OS classifies local MACs by port type: MACs learned on a `vpc <id>` port-channel are exported in Type-2 with Next-Hop = VIP and Virtual RMAC for active-active ECMP across both leaves, whereas MACs learned on non-vPC orphan ports or local SVIs are exported with Next-Hop = PIP and System RMAC to eliminate unnecessary Peer-Link transit.', difficulty: 'Senior' },
      { q: 'Why do asymmetric return paths occur on vPC Border Leafs if `advertise-pip` is configured on Border-1 but forgotten on Border-2?', a: 'B1-B2: One Border uses its unique IP and System MAC while the other still uses the shared VIP, confusing remote switches and causing drops. Senior Detail: Remote leaves receive a PIP-scoped Type-5 route from Border-1 and a VIP-scoped Type-5 route from Border-2 (whose VIP resolves via ECMP to both Border-1 and Border-2!). Traffic hashed via Border-2’s VIP can land on Border-1 carrying Border-2’s System RMAC, triggering inner DMAC decapsulation drops unless both Borders run identical `advertise-pip` + `advertise virtual-rmac` configuration.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco NX-OS 10.4(x) Configuring VXLAN BGP EVPN — advertise-pip & virtual-rmac', url: REFS.nxVxlanVpc },
      { label: 'RFC 8365: A Network Virtualization Overlay Solution Using EVPN', url: REFS.rfc8365 }
    ]
  });

  // =========================================================================
  // 3. evpn5d2b-red-orphan-peerlink-infra
  // =========================================================================
  addTopic(cisco, CAT, SUB_RED, {
    id: 'evpn5d2b-red-orphan-peerlink-infra',
    title: 'Orphan Ports, Peer-Link Transit & system nve infra-vlans Rules',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Examine dual-homed vPC ports vs single-homed orphan ports, Peer-Link backup encapsulation mechanics, `vpc orphan-port suspend`, and strict `system nve infra-vlans` / non-VXLAN SVI rules on Cloud Scale ASICs.',
    tags: ['Orphan Ports', 'Peer-Link', 'infra-vlans', 'Non-VXLAN SVI', 'vPC', 'NX-OS 10.4'],
    overview: 'Even in highly redundant vPC EVPN fabrics, engineers frequently connect single-homed appliances—such as out-of-band servers, active/standby firewall legs, or legacy routers—to **orphan ports** on individual vPC leaves. Handling orphan ports, **vPC Peer-Link** backup transit, and **non-VXLAN VLANs/SVIs** requires strict adherence to NX-OS hardware rules. Most critically, whenever non-VXLAN VLANs or Layer 3 peering SVIs traverse the vPC Peer-Link alongside VXLAN `vn-segment` VLANs, Cloud Scale ASICs require explicit **`system nve infra-vlans`** declaration to prevent hardware forwarding blackholes and SVI encapsulation conflicts.',
    keyConcepts: [
      { term: 'Dual-Homed vPC Ports vs Single-Homed Orphan Ports', detail: 'A **vPC member port** is bound to `vpc <id>` and terminates on both vPC peers; if the Peer-Link fails on the Secondary, the Secondary suspends its vPC ports while traffic shifts cleanly to the Primary. An **orphan port** connects solely to one leaf (`no vpc <id>`). On a Peer-Link failure, an orphan port on the Secondary stays UP by default—blackholing traffic from hosts whose gateway or remote VXLAN path disappeared—unless **`vpc orphan-port suspend`** is explicitly configured on that interface.' },
      { term: 'Peer-Link Transit & Underlay Backup Routing', detail: 'In a VXLAN EVPN vPC pair, the vPC Peer-Link carries: (1) CFS control frames (MAC/ARP/IGMP sync), (2) Layer 2 non-VXLAN VLANs, and (3) backup transit when one peer loses all Spine uplinks or receives VXLAN-destined traffic for an orphan port on its partner. For **L3 underlay backup** (e.g., OSPF/eBGP peering between Peer-A and Peer-B over an SVI across the Peer-Link when uplinks fail), that transit SVI uses a non-VXLAN VLAN.' },
      { term: 'system nve infra-vlans & Non-VXLAN SVI Rules', detail: 'On Cisco Nexus 9300/9500 Cloud Scale platforms running `feature nv overlay`, NX-OS separates VXLAN-mapped VLANs (`vn-segment`) from classic non-VXLAN VLANs. Any **non-VXLAN VLAN** that has an **SVI (`interface vlan`)** or carries L3 routed/peering traffic across the vPC Peer-Link MUST be declared globally via **`system nve infra-vlans <vlan-id>`**. Conversely, you must **never** add a VXLAN `vn-segment` VLAN into `system nve infra-vlans`.' }
    ],
    architectureDetails: [
      { title: 'Why Cloud Scale ASICs Require system nve infra-vlans', detail: 'When NVE is active on Cloud Scale hardware, the ASIC programs special internal loopback/VXLAN-encap paths on Peer-Link and SVI interfaces. Declaring a non-VXLAN VLAN under `system nve infra-vlans` instructs NX-OS to program standard Layer 2/Layer 3 SVI forwarding over the vPC Peer-Link for that VLAN (supporting `layer3 peer-router` and underlay backup OSPF/BGP SVIs across the Peer-Link) without dropping encapsulated or routed packets.' },
      { title: 'Orphan Port Failure Behavior With & Without advertise-pip', detail: 'With `advertise-pip`, an orphan host’s Type-2 route points directly to the owning leaf’s PIP, avoiding Peer-Link transit during normal operation. However, if that owning leaf’s Peer-Link fails while it holds the **vPC Secondary** role (and Peer-Keepalive is still UP), its NVE Anycast VIP is shut down and its Spine uplinks may still be active—without `vpc orphan-port suspend`, dual-homed active/standby appliances or silent hosts can experience split forwarding. Configuring `vpc orphan-port suspend` forces Secondary orphan ports down so HA appliances fail over cleanly to the Primary leaf.' },
      { title: 'Precondition & Risk Warning', detail: 'Never place a VLAN with `vn-segment <id>` inside `system nve infra-vlans`, and never exceed platform limits on infra-VLAN SVIs. Adding an active production VLAN to `system nve infra-vlans` reprograms ASIC VLAN tables and can momentarily disrupt traffic on that VLAN; always configure `system nve infra-vlans` prior to creating the non-VXLAN SVI.' },
      { title: 'Deterministic Rollback Strategy', detail: 'Before modifying `system nve infra-vlans` or adding `vpc orphan-port suspend` on firewall/storage orphan ports, verify the standby appliance failover readiness, record `checkpoint pre-infra-vlan`, and confirm `show system nve infra-vlans` + `show vpc orphan-ports` immediately after applying. Roll back via `rollback running-config checkpoint pre-infra-vlan` if SVI adjacency drops.' }
    ],
    cliConfigs: [
      {
        title: 'Configuring system nve infra-vlans & Underlay Backup SVI on Peer-Link (Simulated evidence)',
        label: 'Configuring system nve infra-vlans & Underlay Backup SVI on Peer-Link (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0 — Leaf-1A
system nve infra-vlans 3999

vlan 3999
  name UNDERLAY-PEERLINK-BACKUP

interface vlan3999
  description Non-VXLAN Underlay Backup OSPF Transit across vPC Peer-Link
  no shutdown
  ip address 172.16.255.1/30
  ip router ospf UNDERLAY area 0.0.0.0
  ip ospf network point-to-point
  ip ospf cost 1000
  ip pim sparse-mode`
      },
      {
        title: 'Orphan Port Protection & Hardware Verification (Simulated evidence)',
        label: 'Orphan Port Protection & Hardware Verification (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
interface Ethernet1/10
  description Single-Homed Firewall Leg (Orphan Port)
  switchport mode trunk
  switchport trunk allowed vlan 10,20
  vpc orphan-port suspend
  no shutdown

! Verification commands
show vpc orphan-ports
show system nve infra-vlans
show interface port-channel 1 trunk`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show system nve infra-vlans` lists `3999`, `show ip ospf neighbor` confirms `FULL` adjacency across `Vlan3999` with high backup cost `1000`, and `show vpc orphan-ports` accurately lists `Eth1/10` with `Suspend` protection enabled for Peer-Link loss.',
    comparisonTable: {
      title: 'Port & VLAN Classification on vPC EVPN VTEP Leaves',
      headers: ['Element', 'Dual-Homed vPC Port', 'Single-Homed Orphan Port', 'Non-VXLAN Backup / Peering SVI'],
      rows: [
        ['Interface Binding', '`vpc <id>` on port-channel', 'No `vpc` keyword (physical or port-channel)', '`interface vlan <id>` (non-VXLAN)'],
        ['Type-2 EVPN Next-Hop (with `advertise-pip`)', 'Shared Anycast VIP + Virtual RMAC', 'Owning Leaf PIP + System RMAC', 'N/A (Underlay / external L3 peering)'],
        ['Peer-Link Down (Secondary Leaf)', 'Suspended automatically by vPC', 'Remains UP unless `vpc orphan-port suspend` set', 'Routed over Peer-Link if `system nve infra-vlans` set'],
        ['Required Global Config', 'Matching Type-1 vPC parameters', '`advertise-pip` + optional `orphan-port suspend`', '`system nve infra-vlans <vlan>` + `layer3 peer-router`']
      ]
    },
    troubleshooting: [
      {
        symptom: 'OSPF/BGP underlay backup SVI (`Vlan3999`) across vPC Peer-Link stays in `EXSTART` or drops unicast/multicast traffic while `Vlan3999` is UP/UP',
        causes: [
          '`system nve infra-vlans 3999` was not configured on one or both vPC VTEP leaves, causing Cloud Scale ASICs to drop SVI/routed frames on the vPC Peer-Link.',
          'VLAN 3999 was accidentally omitted from `switchport trunk allowed vlan` on the vPC Peer-Link port-channel.'
        ],
        resolution: [
          'Configure `system nve infra-vlans 3999` globally on both vPC peers and verify via `show system nve infra-vlans`.',
          'Confirm VLAN 3999 is active in `show vlan id 3999` and permitted across `show interface port-channel <peer-link> trunk`.'
        ]
      },
      {
        symptom: 'Active/Standby firewall fails to trigger HA failover when its connected vPC Secondary leaf loses the Peer-Link',
        causes: [
          'The firewall interface on Leaf-1B is a single-homed orphan port without `vpc orphan-port suspend`, so Leaf-1B keeps link state UP despite Peer-Link isolation.',
          'Because Leaf-1B’s NVE Anycast VIP was suppressed on Peer-Link loss, traffic blackholes into Leaf-1B instead of failing over to Leaf-1A.'
        ],
        resolution: [
          'Apply `vpc orphan-port suspend` on all critical single-homed HA appliance orphan ports on both vPC peers.',
          'Validate via `show vpc orphan-ports` that every critical orphan port reports `Suspend` behavior.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Non-VXLAN Underlay Backup SVI & Orphan Port Suspension Verification',
      objectives: [
        'Configure `system nve infra-vlans` for a non-VXLAN Peer-Link L3 backup SVI and verify OSPF adjacency',
        'Test `vpc orphan-port suspend` behavior during simulated vPC Peer-Link loss'
      ],
      steps: [
        'Configure `system nve infra-vlans 3999` and `interface vlan3999` with OSPF cost `1000` across the vPC Peer-Link on both peers.',
        'Attach a test orphan port `Eth1/10` with `vpc orphan-port suspend` on the vPC Secondary leaf.',
        'Shut the Peer-Link port-channel while keeping Peer-Keepalive UP; verify `Eth1/10` transitions to `suspended by vpc` while `Vlan3999` behavior matches expected isolation rules.'
      ]
    },
    interviewQA: [
      { q: 'What is an orphan port in a Cisco vPC VXLAN fabric, and why does `vpc orphan-port suspend` matter?', a: 'B1-B2: An orphan port is a device plugged into only one vPC switch, and `vpc orphan-port suspend` shuts it down if the Peer-Link breaks on the Secondary switch. Senior Detail: Unlike dual-homed vPC ports, orphan ports stay UP by default when the vPC Secondary loses the Peer-Link. Because the Secondary disables its Anycast VTEP VIP on Peer-Link failure, keeping orphan ports UP blackholes traffic or prevents HA firewalls from failing over to the Primary leaf.', difficulty: 'Foundation' },
      { q: 'When is `system nve infra-vlans` mandatory on a Cisco Nexus 9000 VXLAN VTEP?', a: 'B1-B2: Whenever you have normal non-VXLAN VLANs with SVIs or Layer 3 peering running over the vPC Peer-Link on a VXLAN-enabled switch. Senior Detail: On Cloud Scale ASICs with `feature nv overlay`, non-VXLAN SVIs traversing the vPC Peer-Link (such as underlay OSPF backup SVIs or `layer3 peer-router` external peering VLANs) require explicit `system nve infra-vlans <vlan>` registration so hardware programs standard L2/L3 Peer-Link forwarding without VXLAN pipeline drops.', difficulty: 'Intermediate' },
      { q: 'Why should you NEVER add a VXLAN-mapped VLAN (`vn-segment`) to `system nve infra-vlans`?', a: 'B1-B2: Adding a VXLAN VLAN to `infra-vlans` breaks its VXLAN overlay forwarding. Senior Detail: `system nve infra-vlans` switches the ASIC’s Peer-Link and SVI programming for that VLAN into non-VXLAN native mode. If a VLAN carrying `vn-segment` is placed in `infra-vlans`, NX-OS either rejects the configuration or breaks VXLAN encapsulation/decapsulation across the NVE tunnel.', difficulty: 'Senior' },
      { q: 'How does an underlay backup SVI across the vPC Peer-Link prevent a total leaf blackhole if one vPC peer loses all its Spine uplinks?', a: 'B1-B2: It gives the isolated leaf a high-cost Layer 3 path through its partner switch to reach the Spines. Senior Detail: If Leaf-1B loses all Spine uplinks while Peer-Link remains UP, Leaf-1B has zero direct Spine paths for VXLAN underlay routing. With a `system nve infra-vlans` SVI (`cost 1000`) over the Peer-Link, OSPF/BGP seamlessly reroutes encapsulated VXLAN packets from Leaf-1B across the Peer-Link to Leaf-1A and up to the Spines—assuming `track` hasn’t suspended Leaf-1B’s vPCs.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco NX-OS 10.4(x) Configuring VXLAN BGP EVPN — infra-vlans & Orphan Ports', url: REFS.nxVxlanVpc },
      { label: 'Cisco NX-OS 10.4(x) Interfaces Configuration Guide — vPC Orphan Ports', url: REFS.nxVpcGuide }
    ]
  });

  // =========================================================================
  // 4. evpn5d2b-red-vpc-fabric-peering
  // =========================================================================
  addTopic(cisco, CAT, SUB_RED, {
    id: 'evpn5d2b-red-vpc-fabric-peering',
    title: 'vPC Fabric Peering (virtual peer-link): Platform Limits, Spine QoS & Keepalive Separation',
    level: 'Principal',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Evaluate Cisco vPC Fabric Peering (`virtual peer-link`) as a physical Peer-Link replacement over Spine-Leaf Clos fabrics, detailing platform/NX-OS release dependencies, DSCP/QoS spine tunnel protection, and strict Peer-Keepalive isolation.',
    tags: ['vPC Fabric Peering', 'virtual peer-link', 'DSCP QoS', 'Platform Limits', 'NX-OS 10.4'],
    overview: 'Traditional vPC pairs require two or more dedicated physical inter-switch links (often 40G/100G QSFP28 ports) exclusively for the **vPC Peer-Link**, consuming scarce leaf ports and inter-rack dark fiber. **Cisco vPC Fabric Peering** replaces the physical Peer-Link by tunneling all vPC control (CFS/CFSoE) and backup data traffic across the **IP Spine-Leaf underlay** via a VXLAN **`virtual peer-link`**. While operationally attractive in dense Clos fabrics, vPC Fabric Peering introduces strict **platform/NX-OS release dependencies**, mandatory **Spine QoS DSCP prioritization** for control-plane survival under congestion, and non-negotiable **out-of-band Peer-Keepalive separation**.',
    keyConcepts: [
      { term: 'How virtual peer-link Works Over the Spine Underlay', detail: 'Under `vpc domain <id>`, replacing `interface port-channel X; vpc peer-link` with **`virtual peer-link`** creates an internal VXLAN-encapsulated tunnel between the two vPC leaves’ NVE Primary IPs (PIP) routed through the Spine layer. A dedicated **`virtual peer-link destination <peer-pip> source <local-pip> dscp <val>`** stanza directs CFS messages and backup transit across Spine ECMP paths without consuming physical leaf-to-leaf ports.' },
      { term: 'Explicit Platform & NX-OS Release Dependencies', detail: 'vPC Fabric Peering is **Cisco implementation-specific**, **Platform-dependent**, and **Release-dependent**. It is supported on **Cloud Scale** Nexus 9300-EX, 9300-FX, 9300-FX2, 9300-FX3, and 9300-GX/GX2 switches running supported NX-OS 9.3(x) / 10.x (including 10.4(x)), and is **not supported** on legacy Nexus 9300-E (first-gen), Nexus 9500 R-series linecards, or mixed non-homogenous hardware pairs. Always verify Cisco’s NX-OS 10.4(x) VXLAN Verified Scalability & Release Notes before design approval.' },
      { term: 'Spine DSCP/QoS Tunnel Protection & Peer-Keepalive Separation', detail: 'Because CFS heartbeats and vPC sync traverse the shared Spine links alongside bulk VXLAN server traffic, Spine switches **must trust DSCP** and map the configured virtual peer-link DSCP (default `CS6` / `56` or `48` depending on NX-OS train—typically configured `dscp 48` or `56`) into a high-priority/strict queue. Crucially, the **vPC Peer-Keepalive** MUST remain on a completely separate path (`mgmt0` out-of-band or dedicated routed management network), **never** sharing the Spine underlay used by `virtual peer-link`!' }
    ],
    architectureDetails: [
      { title: 'Why Peer-Keepalive Must Never Traverse the Spine Underlay', detail: 'If both `virtual peer-link` and `peer-keepalive` traverse the Spine layer and both leaves become isolated from the Spines (or experience Spine maintenance), both CFS AND Peer-Keepalive fail simultaneously—resulting in a **dual-active split-brain** where both leaves think their partner died and both claim vPC Primary with identical Anycast VIP! Out-of-band `mgmt0` (VRF `management`) keeps keepalive detection independent of Spine availability.' },
      { title: 'Underlay Requirements & Limitations vs Physical Peer-Link', detail: 'vPC Fabric Peering requires **BGP EVPN VXLAN** with `peer-gateway`, `ip arp synchronize`, `ipv6 nd synchronize`, and full underlay reachability between the two leaves’ PIPs (`loopback1` primary IPs). Unlike a physical Peer-Link, `virtual peer-link` cannot carry arbitrary non-VXLAN Layer 2 VLANs without VNI mapping (every extended VLAN must have a `vn-segment`), and **vPC+ / FabricPath** or non-VXLAN L2-only topologies are unsupported.' },
      { title: 'Precondition & Risk Warning', detail: 'Never deploy vPC Fabric Peering without configuring end-to-end QoS on every Spine switch to protect the `virtual peer-link` DSCP value against microburst tail-drops. Under heavy East-West congestion (such as storage rebuilds or AI/ML all-to-all bursts), unprioritized CFS packets drop on Spine egress buffers, causing vPC peer-link timeout and sudden Secondary port suspension.' },
      { title: 'Deterministic Rollback Strategy', detail: 'Converting between physical Peer-Link and `virtual peer-link` is **disruptive** and cannot be done hitlessly on live traffic. Maintain pre-migration `checkpoint` snapshots and pre-stage physical DAC/fiber Peer-Link cables in the rack during greenfield burn-in so rollback to physical Peer-Link takes one maintenance window via `rollback running-config checkpoint pre-fabric-peering`.' }
    ],
    cliConfigs: [
      {
        title: 'vPC Fabric Peering (virtual peer-link) Configuration on Leaf-1A (Simulated evidence)',
        label: 'vPC Fabric Peering (virtual peer-link) Configuration on Leaf-1A (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300-FX3/GX2) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0 — Leaf-1A
feature vpc
feature lacp
feature nv overlay
nv overlay evpn

vpc domain 10
  peer-switch
  peer-keepalive destination 192.0.2.12 source 192.0.2.11 vrf management
  virtual peer-link destination 10.255.1.12 source 10.255.1.11 dscp 56
  peer-gateway
  ip arp synchronize
  ipv6 nd synchronize
  auto-recovery

interface nve1
  no shutdown
  host-reachability protocol bgp
  source-interface loopback1
  advertise virtual-rmac`
      },
      {
        title: 'Spine QoS DSCP Prioritization & Virtual Peer-Link Verification (Simulated evidence)',
        label: 'Spine QoS DSCP Prioritization & Virtual Peer-Link Verification (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300 Spine / Leaf) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0 — Spine QoS Trust & Control Protection
class-map type qos match-all CM-VPC-VPL
  match dscp 56
policy-map type qos PM-SPINE-TRUST
  class CM-VPC-VPL
    set qos-group 3
system qos
  service-policy type qos input PM-SPINE-TRUST

! Leaf Verification Commands
show vpc brief
show vpc virtual-peerlink vlan consistency
show nve internal vpc-info`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show vpc brief` reports `vPC Peer-link status: up` via virtual peer-link (`VP` interface) with `Peer-keepalive status: peer is alive` over VRF `management`, `show vpc virtual-peerlink vlan consistency` passes, and Spine QoS counters confirm `CM-VPC-VPL` (`dscp 56`) maps cleanly to priority `qos-group 3`.',
    comparisonTable: {
      title: 'Physical vPC Peer-Link vs vPC Fabric Peering (virtual peer-link)',
      headers: ['Design Dimension', 'Physical vPC Peer-Link', 'vPC Fabric Peering (virtual peer-link)'],
      rows: [
        ['Port / Cabling Consumption', 'Requires 2+ dedicated 40G/100G leaf ports & fiber', 'Zero dedicated inter-leaf ports; uses existing Spine uplinks'],
        ['Platform / Release Scope', 'All Nexus 9000 vPC platforms', 'Platform- & release-dependent (9300-EX/FX/FX2/FX3/GX/GX2, NX-OS 9.3+/10.x)'],
        ['Non-VXLAN L2 VLANs', 'Supported natively across physical L2 trunk', 'Unsupported (all bridged VLANs require VXLAN `vn-segment`)'],
        ['Spine QoS Dependency', 'None (dedicated physical L2 link)', 'Mandatory Spine DSCP trust & priority queuing for `dscp` marked CFS'],
        ['Peer-Keepalive Path', 'Separate out-of-band `mgmt0` (recommended)', 'Strict out-of-band `mgmt0` mandatory (must never share Spine underlay)']
      ]
    },
    troubleshooting: [
      {
        symptom: 'vPC Fabric Peering flaps intermittently during storage backup or high-throughput East-West bursts',
        causes: [
          'Spine switches lack QoS trust or priority queuing for the `virtual peer-link` DSCP value (`dscp 56` / `CS6`), causing Spine egress buffer tail-drops on CFS keepalives.',
          'Underlay MTU on Spine/Leaf interfaces is < 9216 bytes, fragmenting or dropping VXLAN-encapsulated CFS/data frames.'
        ],
        resolution: [
          'Inspect `show policy-map system type qos` and `show queuing interface` on Spines for drops on the control/VPL queue and apply DSCP-to-strict-priority QoS.',
          'Verify `mtu 9216` end-to-end across all Leaf-to-Spine underlay interfaces.'
        ]
      },
      {
        symptom: '`virtual peer-link` fails to form adjacency despite `show ip route 10.255.1.12` showing valid Spine reachability',
        causes: [
          '`source` and `destination` IPs in `virtual peer-link` accidentally used the shared Anycast VIP (`10.255.1.100`) instead of each peer’s unique Primary IP (PIP).',
          'Hardware platform mismatch or unsupported NX-OS release/linecard (e.g., non-Cloud-Scale switch) rejecting VPL programming.'
        ],
        resolution: [
          'Confirm `virtual peer-link destination <peer-PIP> source <local-PIP>` points strictly to the unique primary `/32` IPs on `loopback1`.',
          'Check `show vpc consistency-parameters global` and verify both switches meet NX-OS 10.4(x) vPC Fabric Peering platform compatibility.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Deploying vPC Fabric Peering & Spine DSCP Protection',
      objectives: [
        'Configure `virtual peer-link` between two Nexus 9300-FX3/GX2 leaves using PIP endpoints',
        'Enforce out-of-band `mgmt0` Peer-Keepalive and Spine DSCP prioritization'
      ],
      steps: [
        'Verify underlay IP reachability between Leaf-1A PIP (`10.255.1.11`) and Leaf-1B PIP (`10.255.1.12`) through the Spines.',
        'Configure `vpc domain 10` with `virtual peer-link destination 10.255.1.12 source 10.255.1.11 dscp 56` and `peer-keepalive` over VRF `management`.',
        'Apply the Spine QoS policy matching `dscp 56` and confirm `show vpc brief` reports virtual peer-link UP.'
      ]
    },
    interviewQA: [
      { q: 'What does Cisco vPC Fabric Peering (`virtual peer-link`) eliminate, and what does it use instead?', a: 'B1-B2: It eliminates the physical cables between two vPC switches by sending Peer-Link traffic through the Spine switches over VXLAN. Senior Detail: Instead of dedicating two 40G/100G inter-leaf ports to a physical Peer-Link, `virtual peer-link` builds a VXLAN-encapsulated tunnel between each leaf’s unique NVE Primary IP (PIP) across the Spine underlay, carrying CFS control synchronization and backup data forwarding.', difficulty: 'Foundation' },
      { q: 'Why is Spine QoS prioritization critical when using vPC Fabric Peering?', a: 'B1-B2: Without QoS priority on the Spines, heavy server traffic can drop vPC control messages and break the Peer-Link. Senior Detail: Because `virtual peer-link` CFS packets share physical Spine links with bulk East-West data traffic, burst congestion can tail-drop CFS heartbeats if Spines do not trust and prioritize the configured DSCP (e.g., `dscp 56`). Dropping CFS triggers Peer-Link failure and immediate Secondary vPC port suspension.', difficulty: 'Intermediate' },
      { q: 'Why must `peer-keepalive` NEVER share the Spine underlay path when `virtual peer-link` is configured?', a: 'B1-B2: If both Peer-Link and Keepalive use the Spines, a Spine failure breaks both at once and causes split-brain. Senior Detail: Peer-Keepalive exists specifically to adjudicate whether the partner switch is alive or dead when the Peer-Link fails. Routing Peer-Keepalive over the same Spine fabric as `virtual peer-link` introduces a shared-fate failure domain, causing dual-active VIP collisions during underlay outages; dedicated out-of-band `mgmt0` (VRF `management`) isolation is mandatory.', difficulty: 'Senior' },
      { q: 'Which hardware and VLAN constraints restrict where vPC Fabric Peering can be deployed in NX-OS 10.4(x)?', a: 'B1-B2: It works only on supported Cloud Scale Nexus 9300 models and cannot carry non-VXLAN Layer 2 VLANs. Senior Detail: vPC Fabric Peering is platform- and release-dependent (Cloud Scale 9300-EX/FX/FX2/FX3/GX/GX2 on NX-OS 9.3+/10.x; unsupported on legacy 9300-E or R-series). Every bridged VLAN across the pair must map to a VXLAN `vn-segment`, and converting between physical and virtual Peer-Link is disruptive.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco NX-OS 10.4(x) Configuring VXLAN BGP EVPN — vPC Fabric Peering', url: REFS.nxVxlanVpc },
      { label: 'Cisco NX-OS 10.4(x) Interfaces Configuration Guide — vPC', url: REFS.nxVpcGuide }
    ]
  });

  // =========================================================================
  // 5. evpn5d2b-red-vpc-vtep-failures
  // =========================================================================
  addTopic(cisco, CAT, SUB_RED, {
    id: 'evpn5d2b-red-vpc-vtep-failures',
    title: 'vPC VTEP Failure Mechanics: Peer Loss, Peer-Link, NVE Shutdown & Convergence Order',
    level: 'Principal',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Trace exact failure-order and recovery-order convergence sequences across vPC peer failure, Peer-Link loss, NVE shutdown, and Spine uplink isolation, including `track` objects and `delay restore` timers.',
    tags: ['Failure Convergence', 'delay restore', 'NVE Tracking', 'Uplink Isolation', 'vPC', 'NX-OS 10.4'],
    overview: 'Designing a vPC Anycast VTEP pair requires understanding not only steady-state ECMP forwarding, but the exact **chronological sequence of control-plane and data-plane events** during failure and recovery. In an EVPN VXLAN fabric, two separate protocols—**vPC** (at the access edge) and **OSPF/BGP/NVE** (in the fabric underlay/overlay)—converge on different timelines. If vPC un-suspends host-facing port-channels before IGP, BGP EVPN, and NVE finish restoring routes and VNI programming, traffic drops into a blackhole during every reload or maintenance.',
    keyConcepts: [
      { term: 'Peer-Link Loss (Keepalive Alive) & Anycast VIP Withdrawal', detail: 'When the vPC Peer-Link fails while Peer-Keepalive remains alive, the **vPC Secondary** executes two critical actions: (1) it suspends all its `vpc` member ports (and `vpc orphan-port suspend` ports), forcing all dual-homed host traffic to the Primary; and (2) it **shuts down / withdraws its Anycast VIP** (`secondary` IP on `loopback1` / NVE VIP capability) so remote VTEPs stop ECMP-hashing VXLAN packets to the Secondary.' },
      { term: 'Uplink Isolation & Object Tracking (`track` on NVE / Uplinks)', detail: 'What if Leaf-1A loses **all Spine uplinks** while the Peer-Link and host-facing vPC ports stay UP? Without object tracking, Leaf-1A keeps accepting frames from servers and either drops them or saturates the Peer-Link. Configuring **`track <id> interface nve1 line-protocol`** (or a `boolean or` track list across all Spine uplinks) and binding **`track <id>` under `vpc domain`** forces an uplink-isolated leaf to suspend its vPCs automatically.' },
      { term: 'Recovery-Order Guardrails: delay restore, interface-vlan & orphan-port', detail: 'When a reloaded vPC leaf boots back up, physical ports and the Peer-Link often come UP within seconds—**before** OSPF/BGP EVPN sessions converge and before NVE installs tens of thousands of Type-2/Type-5 entries. NX-OS uses **`delay restore <sec>`** (default 30s; often tuned to 60–120s in large EVPN fabrics), **`delay restore interface-vlan <sec>`**, and **`delay restore orphan-port <sec>`** to hold access ports down until the overlay is ready.' }
    ],
    architectureDetails: [
      { title: 'Failure Sequence: Complete vPC Peer Loss vs NVE Shutdown', detail: 'If Leaf-1B reloads or powers off completely: (1) LACP/physical links on hosts drop within milliseconds to 1–3s (fast LACP), shifting host egress hashing to Leaf-1A; (2) Underlay IGP/BFD drops Leaf-1B’s paths to PIP and VIP, updating Spine ECMP; (3) BGP EVPN sessions drop on hold-timer or BFD/peer-session-reset, withdrawing Leaf-1B’s PIP Type-5/orphan routes while Leaf-1A’s VIP routes remain active. By contrast, an `interface nve1` `shutdown` disables local VTEP decapsulation while host ports stay UP unless `track` suspends vPCs!' },
      { title: 'Recovery Sequence: Why Overlay Must Converge Before Access', detail: 'Proper post-reload recovery order on Leaf-1B is: (1) Management & Peer-Keepalive UP -> (2) Underlay uplinks & OSPF/IS-IS/BGP underlay UP (loopback0/1 reachable) -> (3) Physical/virtual vPC Peer-Link UP & CFS MAC/ARP/IGMP sync completes -> (4) MP-BGP EVPN RR sessions Established & L2RIB/FIB programmed -> (5) `delay restore` expires -> (6) SVIs (`delay restore interface-vlan`) & vPC host ports un-suspend cleanly.' },
      { title: 'Precondition & Risk Warning', detail: 'Never set `delay restore 0` or lower `delay restore` below your BGP EVPN full-table convergence time in production. Prematurely un-suspending vPC ports while BGP EVPN is still downloading routes causes immediate north-south and east-west packet loss for 50% of all flows hashed onto the recovering leaf.' },
      { title: 'Deterministic Rollback Strategy', detail: 'Before modifying `delay restore`, `auto-recovery`, or `vpc domain` `track` objects, verify existing convergence timings in a maintenance window and record `checkpoint pre-vpc-timers`. If `track` objects accidentally trigger false-positive vPC suspension (e.g., tracking a single non-critical interface instead of `boolean or` across all uplinks), remove `track <id>` from `vpc domain` or restore via `rollback running-config checkpoint pre-vpc-timers`.' }
    ],
    cliConfigs: [
      {
        title: 'vPC Convergence Timers & Uplink/NVE Object Tracking (Simulated evidence)',
        label: 'vPC Convergence Timers & Uplink/NVE Object Tracking (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0 — Leaf-1A
track 1 interface Ethernet1/49 line-protocol
track 2 interface Ethernet1/50 line-protocol
track 10 list boolean or
  object 1
  object 2
track 20 interface nve1 line-protocol
track 30 list boolean and
  object 10
  object 20

vpc domain 10
  role priority 100
  peer-keepalive destination 192.0.2.12 source 192.0.2.11 vrf management
  delay restore 90
  delay restore interface-vlan 30
  delay restore orphan-port 90
  auto-recovery reload-delay 240
  track 30`
      },
      {
        title: 'Auditing vPC Tracking State, VIP Suppression & Recovery Timers (Simulated evidence)',
        label: 'Auditing vPC Tracking State, VIP Suppression & Recovery Timers (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show vpc brief
show track brief
show vpc role
show nve interface nve 1 detail
show bgp l2vpn evpn summary`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show track brief` confirms `Track 30` is `UP` (`boolean and` of NVE line-protocol and `boolean or` of both Spine uplinks), `show vpc brief` displays `Delay restore` = `90s` and `Track object` = `30`, and simulated shutdown of both Spine uplinks flips `Track 30` to `DOWN` so the leaf cleanly suspends its vPC ports.',
    troubleshooting: [
      {
        symptom: 'Recovering vPC leaf experiences 15–40 seconds of packet loss right after reload even though `show vpc` says `up`',
        causes: [
          '`delay restore` is too short (e.g., `10` or `0` seconds), allowing vPC member ports to un-suspend before BGP EVPN finishes downloading routes from Spine RRs and programming hardware FIB/L2RIB.',
          '`delay restore interface-vlan` expired before L3VNI and Anycast Gateway SVIs synchronized.'
        ],
        resolution: [
          'Measure full BGP EVPN + NVE convergence time during a controlled reload and set `delay restore 90` (or `120` for high-scale fabrics) plus `delay restore orphan-port 90`.',
          'Confirm `graceful-restart` and `update-delay` timers in BGP do not exceed `delay restore`.'
        ]
      },
      {
        symptom: 'One vPC leaf loses all Spine uplinks (`Eth1/49`, `Eth1/50`) yet keeps all server vPC ports UP, causing blackholing',
        causes: [
          'No `track` object is attached under `vpc domain <id>` to monitor Spine uplinks and `interface nve1`.',
          'Track object used `boolean and` instead of `boolean or` across uplinks, or tracked only one uplink (causing false-positive suspension on single-uplink loss).'
        ],
        resolution: [
          'Build a `boolean or` track list (`track 10`) covering all Spine uplinks combined with `interface nve1` (`boolean and`), then apply `track <id>` under `vpc domain`.',
          'Validate with `show track` that single-uplink failure keeps `Track 10` UP while losing ALL uplinks brings `Track 30` DOWN.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Verifying Failure-Order & Recovery-Order Timers on a vPC VTEP',
      objectives: [
        'Configure composite `boolean or` + `boolean and` object tracking for Spine uplinks and `nve1`',
        'Observe `delay restore` hold-down behavior during simulated peer recovery'
      ],
      steps: [
        'Configure `track 10` (`boolean or` across Spine uplinks), `track 20` (`interface nve1`), and `track 30` (`boolean and`) under `vpc domain 10`.',
        'Shut one Spine uplink and verify vPC remains UP; shut all Spine uplinks and verify `Track 30` triggers vPC suspension.',
        'Restore uplinks or reload the Secondary peer and track timestamps of BGP EVPN convergence vs `delay restore` countdown in `show vpc`.'
      ]
    },
    interviewQA: [
      { q: 'What happens to the shared Anycast VIP on a vPC Secondary switch when the vPC Peer-Link fails while Peer-Keepalive stays UP?', a: 'B1-B2: The Secondary switch shuts down its vPC ports and disables its shared Anycast VIP so remote switches stop sending it VXLAN traffic. Senior Detail: On Peer-Link loss with Keepalive alive, the Secondary suspends all `vpc` member ports (and `orphan-port suspend` ports) and suppresses its NVE Anycast VIP advertisement/forwarding. Remote VTEPs converge via underlay IGP onto the Primary switch’s VIP, preventing blackholing.', difficulty: 'Foundation' },
      { q: 'Why do we use `boolean or` for Spine uplinks inside a vPC domain `track` object?', a: 'B1-B2: Because a switch only needs to suspend its server ports if ALL Spine uplinks fail, not when just one uplink fails. Senior Detail: If you track uplinks individually or with `boolean and`, losing a single Spine link would mistakenly suspend the entire vPC leaf and eliminate half the fabric’s server bandwidth. Combining all Spine uplinks under `track list boolean or` ensures the track object drops to `DOWN` only when the leaf is completely isolated from the Spine layer.', difficulty: 'Intermediate' },
      { q: 'Why is `delay restore` critical during vPC VTEP recovery after a switch reload?', a: 'B1-B2: It holds server ports down long enough for BGP EVPN and VXLAN tables to finish loading before servers start sending traffic. Senior Detail: Access LACP links and the Peer-Link initialize far faster than OSPF/BGP EVPN session establishment and hardware RIB/L2RIB programming. Without an adequate `delay restore` (e.g., 60–120 seconds) and `delay restore orphan-port`, hosts hash 50% of traffic onto the freshly booted leaf while its overlay RIB is still empty.', difficulty: 'Senior' },
      { q: 'In what exact order must control and data planes converge when bringing a repaired vPC VTEP back into service?', a: 'B1-B2: First management keepalive and underlay Spine links, then Peer-Link sync and BGP EVPN routes, and finally server vPC ports. Senior Detail: Deterministic recovery order is: (1) `mgmt0` Peer-Keepalive, (2) Spine underlay links and IGP/Loopback reachability, (3) Peer-Link adjacency and CFS MAC/ARP/IGMP sync, (4) MP-BGP EVPN `Established` and NVE/FIB route installation, and (5) `delay restore` expiration un-suspending SVIs (`delay restore interface-vlan`) and vPC/orphan host ports.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco NX-OS 10.4(x) Configuring VXLAN BGP EVPN — vPC Failure & Recovery', url: REFS.nxVxlanVpc },
      { label: 'Cisco NX-OS 10.4(x) Interfaces Configuration Guide — vPC Delay Restore & Tracking', url: REFS.nxVpcGuide }
    ]
  });

  // =========================================================================
  // 6. evpn5d2b-red-esi-lag-fundamentals
  // =========================================================================
  addTopic(cisco, CAT, SUB_RED, {
    id: 'evpn5d2b-red-esi-lag-fundamentals',
    title: 'Standards-Based EVPN Multihoming (ESI-LAG): RFC 7432/8365 Route Types 1 & 4 & NX-OS Limits',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Master standards-based EVPN Multihoming (RFC 7432 / RFC 8365): 10-byte Ethernet Segment Identifiers (ESI), Route Type-1 (AD-per-ESI & AD-per-EVI), Route Type-4 (ES), Single-Active vs All-Active, and explicit Cisco NX-OS platform/release constraints.',
    tags: ['ESI-LAG', 'EVPN Multihoming', 'RFC 7432', 'RFC 8365', 'Type-1', 'Type-4', 'NX-OS Limits'],
    overview: 'While Cisco vPC Anycast VTEP dominates traditional Nexus 9000 deployments, **RFC 7432 and RFC 8365** define a vendor-neutral, standards-based alternative: **EVPN Multihoming (ESI-LAG)**. Instead of a proprietary vPC Peer-Link or Peer-Keepalive, multihomed leaves share a **10-byte Ethernet Segment Identifier (ESI)** on their downstream LACP port-channel and coordinate solely through **MP-BGP EVPN Route Type-1 and Route Type-4**. This allows 2, 3, or 4+ leaves in an Ethernet Segment and open multi-vendor interoperability—but on Cisco Nexus 9000 NX-OS, EVPN Multihoming carries explicit **platform, release, and feature-interaction limits** that architects must verify before deployment.',
    keyConcepts: [
      { term: '10-Byte Ethernet Segment Identifier (ESI) Structure', detail: 'Every multihomed access bundle receives a globally unique 10-byte **ESI** (`Type [1B] + Value [9B]`). **Type 0** (`00:xx:xx:...`) is manually/statically configured; **Type 1** (`01:...`) is auto-derived from LACP System MAC + Admin Key; **Type 3** (`03:...`) derives from local bridge MAC + local discriminator. A zero ESI (`00:00:00:00:00:00:00:00:00:00`) identifies a single-homed port.' },
      { term: 'EVPN Route Type-1 (AD-per-ESI & AD-per-EVI) & Route Type-4 (ES)', detail: 'EVPN Multihoming introduces two control-plane NLRIs beyond Types 2/3/5: **Type-1 Ethernet Auto-Discovery** has two variants—**AD-per-ESI** (Ethernet Tag = `0xFFFFFFFF`, carries ESI Label Extended Community indicating Single-Active vs All-Active mode and triggers Fast Mass Withdrawal) and **AD-per-EVI** (scoped per EVI/VNI, enabling Aliasing/ECMP). **Type-4 Ethernet Segment Route** carries ESI + Originating Router IP with an **ES-Import Route Target** so all PEs attached to the same ESI discover one another for Designated Forwarder (DF) election.' },
      { term: 'Single-Active vs All-Active & Cisco NX-OS Platform/Release Limits', detail: 'In **All-Active** mode, a host bonds all uplinks into one LACP LAG across all attached leaves; in **Single-Active** mode, only one leaf forwards per VLAN/ES at a time. **Cisco NX-OS Clarification**: Standards-based EVPN Multihoming (`evpn multihoming`) on NX-OS is **Platform-dependent and Release-dependent**—introduced on specific Nexus 9300-EX/FX/FX2/FX3/GX platforms in NX-OS 10.2(x)/10.3(x)/10.4(x), **mutually exclusive with vPC** on the same switch, and constrained by specific L2VNI/L3VNI scale, replication mode (Ingress Replication vs Multicast), and ESI count limits in Cisco 10.4(x) Release Notes.' }
    ],
    architectureDetails: [
      { title: 'How ESI-LAG Eliminates the vPC Peer-Link & Unlocks N-Way Redundancy', detail: 'Because Type-2 MAC/IP routes now include the **10-byte ESI** inside the NLRI/attributes and Type-1 AD routes advertise reachability for that ESI from every attached PE, BGP EVPN itself handles MAC mobility synchronization, backup paths, and ECMP Aliasing across **any N leaves** (e.g., 2-way, 3-way, or 4-way server homing) without a physical or virtual Peer-Link.' },
      { title: 'ES-Import Route Target & Spine RR Filtering Consideration', detail: 'Type-4 routes carry a special auto-derived **ES-Import Route Target** (`06:02:<6-byte-MAC-from-ESI>`). Only leaves configured with the same ESI import that Type-4 route. However, if Spine Route Reflectors run `route-target` filtering or drop unknown extended communities without `retain route-target all`, Type-4 routes fail to reach peer leaves—breaking DF election.' },
      { title: 'Precondition & Risk Warning', detail: 'Never enable both `feature vpc` and `evpn multihoming` on the same Nexus 9000 switch—NX-OS enforces mutual exclusion because their hardware L2RIB, NVE, and split-horizon pipelines conflict. Furthermore, in All-Active ESI-LAG, both leaves MUST present identical **LACP System-ID (`lacp system-mac` / `lacp system-priority`)** to the host; otherwise, the host rejects the bundle as split LACP partners.' },
      { title: 'Deterministic Rollback Strategy', detail: 'Migrating from vPC to EVPN ESI-LAG is a greenfield or full-leaf-pair rebuild (cannot coexist on the same switch). Before activating `evpn multihoming` on a lab or greenfield leaf pair, verify `show system internal` / NX-OS 10.4(x) hardware compatibility, capture `checkpoint pre-evpn-mh`, and preserve `rollback running-config checkpoint pre-evpn-mh`.' }
    ],
    cliConfigs: [
      {
        title: 'NX-OS 10.4(x) EVPN Multihoming (ESI-LAG) Configuration (Simulated evidence)',
        label: 'NX-OS 10.4(x) EVPN Multihoming (ESI-LAG) Configuration (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300-FX3/GX2) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0 — Leaf-1A (ESI-LAG, NO feature vpc)
evpn multihoming
  ethernet-segment-df-election-wait-time 3

interface port-channel10
  switchport mode trunk
  switchport trunk allowed vlan 10,20
  lacp system-mac 0000.5e00.5301
  lacp system-priority 100
  ethernet-segment
    esi 03aa.bbcc.dd00.0100.0010
  no shutdown

interface Ethernet1/1
  channel-group 10 mode active
  no shutdown`
      },
      {
        title: 'Inspecting Type-1 AD, Type-4 ES & ESI Binding in NX-OS (Simulated evidence)',
        label: 'Inspecting Type-1 AD, Type-4 ES & ESI Binding in NX-OS (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300-FX3/GX2) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show bgp l2vpn evpn route-type 1
show bgp l2vpn evpn route-type 4
show evpn multihoming ethernet-segment
show nve ethernet-segment
show lacp neighbor detail`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show nve ethernet-segment` lists ESI `03aa.bbcc.dd00.0100.0010` in `Up` state with `All-Active` mode and identical LACP System-ID across Leaf-1A and Leaf-1B; `show bgp l2vpn evpn route-type 1` shows both AD-per-ESI (`[0xffffffff]`) and AD-per-EVI routes, and `route-type 4` confirms both PEs discovered via ES-Import RT.',
    comparisonTable: {
      title: 'EVPN Route Types 1 & 4 Control-Plane Roles in ESI-LAG',
      headers: ['EVPN Route Type', 'Key NLRI Fields', 'Route Target Scope', 'Primary Redundancy Function'],
      rows: [
        ['Type-1 (AD per-ESI)', '`RD`, `ESI (10B)`, `Eth-Tag = MAX (0xFFFFFFFF)`', 'All EVI/VNI RTs on that ES', 'Fast Mass Withdrawal & Redundancy Mode (All-Active vs Single-Active)'],
        ['Type-1 (AD per-EVI)', '`RD`, `ESI (10B)`, `Eth-Tag (0/VLAN)`, `VNI/Label`', 'Specific EVI / L2VNI RT', 'Aliasing (ECMP load-balancing across PEs) & backup path'],
        ['Type-2 (MAC/IP with ESI)', '`RD`, `ESI (10B)`, `MAC`, `IP`, `VNI`', 'Specific EVI / L2VNI RT', 'Synchronizes learned host MAC/IP tagged with non-zero ESI'],
        ['Type-4 (Ethernet Segment)', '`RD`, `ESI (10B)`, `Originating Router IP`', 'ES-Import RT (derived from ESI)', 'Peer discovery on shared ES for Designated Forwarder (DF) election']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Dual-homed server places one port-channel member into `suspended` or `individual` state on ESI-LAG leaves',
        causes: [
          'Leaf-1A and Leaf-1B advertise different LACP System-IDs (`lacp system-mac` / `lacp system-priority`) to the server.',
          'Type-1/Type-4 routes are blocked, or `ethernet-segment` ESI mismatch exists between the two leaves.'
        ],
        resolution: [
          'Verify `show lacp system-id` or `show run interface port-channel10` and configure identical `lacp system-mac` and `lacp system-priority` on all PEs sharing the ESI.',
          'Confirm identical 10-byte `esi` string on both leaves via `show evpn multihoming ethernet-segment`.'
        ]
      },
      {
        symptom: 'Type-4 routes appear in Spine RR table, but Leaf-1B never sees Leaf-1A as a peer on the Ethernet Segment',
        causes: [
          'Spine RR or inbound/outbound BGP route-map filters Extended Communities or lacks `retain route-target all`, dropping the `ES-Import RT`.',
          'ESI Type-0 vs Type-3 formatting mismatch caused different ES-Import Route Target derivation on the peers.'
        ],
        resolution: [
          'Inspect `show bgp l2vpn evpn route-type 4 detail` on both leaves and Spine RR to verify identical `ES-Import RT` and `send-community extended`.',
          'Ensure Spine RRs configure `retain route-target all` under `address-family l2vpn evpn`.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Inspecting RFC 7432 Type-1 & Type-4 Control Plane on ESI-LAG',
      objectives: [
        'Configure a matching 10-byte ESI and LACP System-MAC across two non-vPC Nexus 9300 leaves',
        'Observe Type-1 AD-per-ESI, Type-1 AD-per-EVI, and Type-4 ES routes in BGP EVPN'
      ],
      steps: [
        'Verify `feature vpc` is disabled and enable `evpn multihoming` on Leaf-1A and Leaf-1B.',
        'Configure `port-channel10` with matching `lacp system-mac 0000.5e00.5301` and `esi 03aa.bbcc.dd00.0100.0010` on both leaves.',
        'Inspect `show bgp l2vpn evpn route-type 1` and `route-type 4` to confirm both PEs exchange ES-Import RT and AD routes.'
      ]
    },
    interviewQA: [
      { q: 'What is the purpose of the 10-byte Ethernet Segment Identifier (ESI) in RFC 7432 EVPN Multihoming?', a: 'B1-B2: The ESI is a unique ID given to a shared link bundle so switches know they connect to the exact same server without needing a Peer-Link. Senior Detail: Every multihomed access bundle shares an identical 10-byte ESI (e.g., Type 0 static, Type 1 LACP-derived, or Type 3 MAC-derived). BGP EVPN embeds this ESI in Type-1, Type-2, and Type-4 routes so all leaves identify shared attachment for DF election, Aliasing ECMP, and Split-Horizon.', difficulty: 'Foundation' },
      { q: 'How do EVPN Type-1 AD-per-ESI and Type-1 AD-per-EVI routes differ in function?', a: 'B1-B2: AD-per-ESI enables fast mass route withdrawal for the whole bundle, while AD-per-EVI enables ECMP load-balancing per VLAN/VNI. Senior Detail: Type-1 AD-per-ESI sets Ethernet Tag = `0xFFFFFFFF`, carries the Redundancy Mode (All-Active/Single-Active) and ESI Label community, and lets remote leaves purge thousands of MACs with one withdrawal. Type-1 AD-per-EVI is scoped to each EVI/VNI so remote leaves can Alias (ECMP) traffic across all attached PEs even if only one PE learned the MAC.', difficulty: 'Intermediate' },
      { q: 'What role does EVPN Route Type-4 play, and how does the ES-Import Route Target optimize control-plane scaling?', a: 'B1-B2: Type-4 lets switches connected to the same server discover each other to elect a Designated Forwarder, and the ES-Import RT makes sure unrelated switches ignore it. Senior Detail: Each PE originates a Type-4 route carrying the ESI and its Originating Router IP tagged with an ES-Import Route Target derived from the ESI’s 6-byte MAC portion. Only PEs configured with that same ESI import the Type-4 route, preventing unnecessary DF-election state across unrelated fabric leaves.', difficulty: 'Senior' },
      { q: 'What are the key Cisco NX-OS 10.4(x) platform and architectural restrictions for EVPN Multihoming (ESI-LAG) compared to vPC?', a: 'B1-B2: On Cisco Nexus 9000, EVPN Multihoming only runs on certain Cloud Scale models and NX-OS versions, and it cannot be combined with vPC on the same switch. Senior Detail: NX-OS EVPN-MH (`evpn multihoming`) is strictly platform- and release-dependent (e.g., 9300-EX/FX/FX2/FX3/GX on NX-OS 10.2+/10.4+), mutually exclusive with `feature vpc` on the same box, requires identical LACP `system-mac` across leaves, and enforces specific replication and VNI scale limits documented in Cisco 10.4(x) Verified Scalability guides.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'RFC 7432: BGP MPLS-Based Ethernet VPN (Type-1 & Type-4)', url: REFS.rfc7432 },
      { label: 'RFC 8365: Network Virtualization Overlay Using EVPN', url: REFS.rfc8365 },
      { label: 'Cisco NX-OS 10.4(x) Configuring EVPN VXLAN Multihoming', url: REFS.nxVxlanMh }
    ]
  });

  // =========================================================================
  // 7. evpn5d2b-red-df-aliasing-withdrawal
  // =========================================================================
  addTopic(cisco, CAT, SUB_RED, {
    id: 'evpn5d2b-red-df-aliasing-withdrawal',
    title: 'DF Election (RFC 7432/8584 HRW), Aliasing, Fast Mass Withdrawal & Split-Horizon',
    level: 'Principal',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Analyze the four pillars of EVPN Multihoming data-plane correctness and convergence: Designated Forwarder (DF) election (Modulo vs HRW), Aliasing ECMP, Type-1 Fast Mass Withdrawal, and MPLS Split-Horizon Label vs VXLAN Local Bias.',
    tags: ['DF Election', 'HRW', 'RFC 8584', 'Aliasing', 'Mass Withdrawal', 'Split-Horizon', 'Local Bias'],
    overview: 'In All-Active EVPN Multihoming, multiple leaf PEs actively forward unicast frames to and from the same dual-homed host simultaneously. Without strict loop-prevention and load-balancing mechanisms, **Broadcast, Unknown Unicast, and Multicast (BUM)** traffic would duplicate or loop back onto the Ethernet Segment, and asymmetric MAC learning would starve ECMP. RFC 7432, RFC 8365, and RFC 8584 solve these challenges through four tightly coupled mechanisms: **Designated Forwarder (DF) Election**, **Aliasing**, **Fast Mass Withdrawal**, and **Split-Horizon Filtering**.',
    keyConcepts: [
      { term: 'Designated Forwarder (DF) Election: Modulo (RFC 7432) vs HRW (RFC 8584)', detail: 'For a given `{ESI, VLAN/EVI}`, only ONE PE—the **Designated Forwarder (DF)**—is permitted to transmit core-to-access **BUM traffic** down the Ethernet Segment; all non-DF PEs block core-to-access BUM for that `{ESI, EVI}`. **RFC 7432 Default (Service Carving / Modulo)** sorts candidate PE IPs from Type-4 and elects `index = (V mod N)`, which causes mass DF re-shuffling when any PE fails. **RFC 8584 Highest Random Weight (HRW)** hashes `(PE_IP, EVI/V)` deterministically so only `1/N` EVIs move when a PE joins or fails, eliminating unnecessary disruption on unaffected VLANs.' },
      { term: 'Aliasing for Unicast ECMP Load-Balancing', detail: 'Because a dual-homed server hashes its outbound frames via LACP, Leaf-1A might learn the server’s MAC (`MAC-S`) while Leaf-1B never sees an inbound packet from `MAC-S`. Consequently, only Leaf-1A advertises EVPN Type-2 for `MAC-S` (carrying `ESI-10`). Remote Leaf-3 checks its BGP EVPN table, sees **Type-1 AD-per-ESI + Type-1 AD-per-EVI** for `ESI-10` advertised by **both** Leaf-1A and Leaf-1B, and performs **Aliasing**—installing ECMP next-hops to BOTH Leaf-1A and Leaf-1B for `MAC-S`!' },
      { term: 'Fast Mass Withdrawal & Split-Horizon (MPLS ESI Label vs VXLAN Local Bias)', detail: '**Fast Mass Withdrawal**: When Leaf-1A’s ES link fails with 5,000 MACs behind it, Leaf-1A withdraws **one Type-1 AD-per-ESI route** instead of 5,000 Type-2 routes; remote PEs instantly remove Leaf-1A from the `ESI-10` forwarding list. **Split-Horizon**: Prevents BUM sent by Host-A -> Leaf-1B -> VXLAN core -> Leaf-1A (DF) from looping back onto `ESI-10`. MPLS-EVPN injects an **ESI MPLS Split-Horizon Label**; VXLAN-EVPN lacks a per-ESI header label, so RFC 8365 defines **Local Bias**—Leaf-1A inspects the outer VXLAN Source IP (`Leaf-1B`), recognizes `Leaf-1B` is also on `ESI-10`, and drops BUM forwarding out `ESI-10`.' }
    ],
    architectureDetails: [
      { title: 'Highest/Lowest Preference vs Modulo vs HRW DF Algorithms', detail: 'In addition to RFC 7432 Modulo (`V mod N`) and RFC 8584 HRW (`Highest Random Weight`), RFC 8584 also defines **Preference-based / AC-Influenced DF election**, where an operator assigns deterministic highest/lowest numerical priority per PE (and drops non-active ACs from candidacy). Note that wait-timers (`df-election-wait-time`, default 3s) prevent premature DF assumption while Type-4 routes propagate.' },
      { title: 'Why Split-Horizon Local Bias Breaks if Type-4 Discovery Fails', detail: 'Under VXLAN EVPN (RFC 8365 Section 8.3.1), Local Bias relies on the DF leaf knowing the exact set of remote VTEP IPs (`Originating Router IP`) attached to the same ESI via **Type-4 routes**. If Leaf-1A fails to import Leaf-1B’s Type-4 route, Leaf-1A does not realize an incoming VXLAN BUM packet from `Leaf-1B` originated on `ESI-10`—causing Leaf-1A to reflect the BUM frame straight back down `ESI-10` to the server (L2 broadcast storm / duplicate MAC flaps)!' },
      { title: 'Precondition & Risk Warning', detail: 'Never mix DF election algorithms (e.g., Modulo on Leaf-1A and HRW on Leaf-1B) on the same Ethernet Segment. Mismatched DF algorithms cause either **dual-DF** (duplicate BUM frames sent to the server) or **zero-DF** (complete BUM/ARP blackout for that VLAN on that ES).' },
      { title: 'Deterministic Rollback Strategy', detail: 'Verify DF algorithm parity (`show evpn multihoming ethernet-segment` / `show nve ethernet-segment`) across all PEs before attaching production hosts. Snapshot `checkpoint pre-df-policy` before changing DF algorithm or preference; revert immediately with `rollback running-config checkpoint pre-df-policy` if ARP/BUM loss occurs.' }
    ],
    cliConfigs: [
      {
        title: 'Configuring HRW / Preference DF Election & Verifying Aliasing/Split-Horizon (Simulated evidence)',
        label: 'Configuring HRW / Preference DF Election & Verifying Aliasing/Split-Horizon (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300-FX3/GX2) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0 — Leaf-1A
evpn multihoming
  ethernet-segment-df-election-wait-time 3

interface port-channel10
  ethernet-segment
    esi 03aa.bbcc.dd00.0100.0010
    df-election method hrw

! Verify DF winner per VLAN/VNI, Type-1 Aliasing, and Local-Bias peer list
show nve ethernet-segment esi 03aa.bbcc.dd00.0100.0010
show bgp l2vpn evpn route-type 1 detail
show l2route evpn mac all`
      },
      {
        title: 'Remote Leaf ECMP Aliasing & Mass Withdrawal Verification (Simulated evidence)',
        label: 'Remote Leaf ECMP Aliasing & Mass Withdrawal Verification (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300-FX3/GX2) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0 — Remote Leaf-3
show forwarding distribution l2vpn evpn
show bgp l2vpn evpn 0050.56aa.1122
show l2route evpn mac evi 10010 detail
show nve peers`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show nve ethernet-segment` confirms `DF Election Method: HRW` with deterministic per-VLAN DF winner (`Leaf-1A` for VLAN 10, `Leaf-1B` for VLAN 20) and `Local-Bias` peer IP populated from Type-4; remote Leaf-3 `show l2route evpn mac` resolves `0050.56aa.1122` via ECMP across both Leaf-1A and Leaf-1B thanks to Type-1 Aliasing.',
    comparisonTable: {
      title: 'DF Election Algorithms & Split-Horizon Mechanisms Comparison',
      headers: ['Mechanism', 'Standard / RFC', 'Behavior on PE Add/Fail', 'Operational Trade-off'],
      rows: [
        ['Modulo DF (`V mod N`)', 'RFC 7432 (Default)', 'Re-hashes up to 100% of VLANs when PE list changes', 'Simple, but causes unnecessary BUM disruption on healthy VLANs'],
        ['HRW DF (`Highest Random Weight`)', 'RFC 8584', 'Only `1/N` VLANs shift to/from the failed/added PE', 'Minimal churn; requires identical HRW config on every ES PE'],
        ['Preference / Highest-Lowest', 'RFC 8584', 'Deterministic active/backup PE priority per ES', 'Operator predictability, but uneven BUM load unless per-VLAN'],
        ['MPLS ESI Split-Horizon Label', 'RFC 7432', 'Inner MPLS ESI label identifies source ES explicitly', 'Works even across multi-hop/BGP-NH rewrite; MPLS data plane only'],
        ['VXLAN Local Bias Split-Horizon', 'RFC 8365', 'Outer VTEP SIP compared against Type-4 peer list on ES', 'Standard for VXLAN EVPN; breaks if Type-4 or outer SIP mismatches']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Remote Leaf-3 sends 100% of unicast traffic to Leaf-1A even though host is All-Active dual-homed to Leaf-1A and Leaf-1B',
        causes: [
          'Type-1 AD-per-EVI route from Leaf-1B is missing or carries a mismatched `ESI` or `L2VNI` Route Target, preventing Aliasing.',
          'BGP `maximum-paths` under `address-family l2vpn evpn` is set to `1` instead of `>= 2` (or `ibgp`/`ebgp` multipath omitted).'
        ],
        resolution: [
          'Verify `show bgp l2vpn evpn route-type 1` on Leaf-3 shows AD-per-ESI and AD-per-EVI from BOTH Leaf-1A and Leaf-1B.',
          'Configure `maximum-paths 4` (or `maximum-paths ibgp 4`) under `router bgp -> address-family l2vpn evpn` on remote leaves.'
        ]
      },
      {
        symptom: 'Broadcast storm or duplicate ARP replies occur on dual-homed server behind ESI-LAG',
        causes: [
          'Leaf-1A and Leaf-1B run mismatched DF election methods (e.g., Modulo vs HRW), electing **both** as DF for the same VLAN.',
          'Type-4 route from Leaf-1B was filtered, breaking VXLAN Local Bias split-horizon on Leaf-1A.'
        ],
        resolution: [
          'Run `show nve ethernet-segment` on both leaves and confirm identical `DF Election Method` and identical DF winner per VLAN.',
          'Verify `show bgp l2vpn evpn route-type 4` lists both peers so Local Bias suppresses core-originated BUM reflection.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Observing HRW DF Carving, Aliasing ECMP & Fast Mass Withdrawal',
      objectives: [
        'Verify deterministic HRW DF assignment across VLANs 10–13 on an ESI-LAG pair',
        'Trigger a port-channel down event on Leaf-1A and observe Type-1 AD-per-ESI mass withdrawal'
      ],
      steps: [
        'Configure `df-election method hrw` on `port-channel10` across Leaf-1A and Leaf-1B.',
        'Generate traffic from a server hashing only to Leaf-1A, then verify on remote Leaf-3 that Type-1 Aliasing installs ECMP paths to both Leaf-1A and Leaf-1B.',
        'Shut `port-channel10` on Leaf-1A and verify via `debug bgp l2vpn evpn updates` / `show bgp` that Leaf-1A withdraws its Type-1 AD-per-ESI route immediately.'
      ]
    },
    interviewQA: [
      { q: 'Why is Designated Forwarder (DF) election required in All-Active EVPN Multihoming?', a: 'B1-B2: It picks only one switch to send broadcast and unknown traffic down to the server so the server does not get duplicate copies or cause loops. Senior Detail: In All-Active mode, both PEs have active LACP links to the host. When a remote leaf floods BUM traffic over VXLAN, both PEs receive it. Only the elected DF for `{ESI, VLAN}` forwards that BUM frame out the Ethernet Segment while non-DF PEs drop it.', difficulty: 'Foundation' },
      { q: 'How does RFC 8584 HRW DF election improve upon RFC 7432 Modulo DF election?', a: 'B1-B2: HRW prevents healthy VLANs from needlessly moving to another switch when a leaf joins or fails. Senior Detail: RFC 7432 Modulo (`V mod N`) changes the modulo divisor `N` whenever a PE fails or recovers, reshuffling DF ownership across nearly all VLANs and causing transient BUM drops. HRW hashes `(PE_IP, V)` independently and picks the highest score, moving only `1/N` of VLANs owned by the changed PE.', difficulty: 'Intermediate' },
      { q: 'Explain how EVPN Aliasing works when only one PE learns a server’s MAC address.', a: 'B1-B2: Even if only one switch learns the server’s MAC, remote switches see Type-1 routes from both switches and load-balance traffic to both. Senior Detail: Because LACP hashing may send all server packets to Leaf-1A, only Leaf-1A advertises the Type-2 MAC route (tagged with `ESI-10`). Remote Leaf-3 correlates that `ESI-10` with Type-1 AD-per-ESI and AD-per-EVI routes from both Leaf-1A and Leaf-1B, installing ECMP paths to both PEs.', difficulty: 'Senior' },
      { q: 'How does VXLAN EVPN (RFC 8365) perform Split-Horizon filtering without an MPLS ESI label, and what breaks it?', a: 'B1-B2: VXLAN checks the outer source VTEP IP of incoming packets against switches sharing the same server bundle, and drops it if it matches. Senior Detail: Lacking an inner MPLS ESI label, VXLAN uses **Local Bias**: the DF compares the outer VXLAN Source IP against the Originating Router IPs learned via Type-4 routes for that ESI, dropping core-to-ES BUM reflection if the sender shares the ES. Filtering Type-4 routes or rewriting the outer VXLAN SIP breaks Local Bias and causes L2 loops.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'RFC 7432: BGP MPLS-Based Ethernet VPN (Aliasing & Mass Withdrawal)', url: REFS.rfc7432 },
      { label: 'RFC 8365: VXLAN Local Bias Split-Horizon', url: REFS.rfc8365 },
      { label: 'RFC 8584: Framework for EVPN Designated Forwarder Election (HRW)', url: REFS.rfc8584 }
    ]
  });

  // =========================================================================
  // 8. evpn5d2b-red-arch-comparison-matrix
  // =========================================================================
  addTopic(cisco, CAT, SUB_RED, {
    id: 'evpn5d2b-red-arch-comparison-matrix',
    title: 'Redundancy Architecture Matrix: Standalone VTEP vs vPC Anycast vs ESI-LAG vs MLAG',
    level: 'Principal',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Synthesize a definitive architectural decision matrix comparing Traditional MLAG, Standalone VTEP, Cisco vPC Anycast VTEP, and RFC 7432/8365 EVPN ESI-LAG Multihoming—explicitly classifying every capability by standardization and platform/release boundary.',
    tags: ['Comparison Matrix', 'Standalone VTEP', 'vPC Anycast', 'ESI-LAG', 'MLAG', 'Architecture'],
    overview: 'Principal data center architects must separate **IETF standard protocol behaviors** from **Cisco NX-OS proprietary implementations**, **hardware ASIC dependencies**, and **software release constraints**. Choosing between Traditional L2 MLAG, Standalone VTEP, Cisco vPC Anycast VTEP, and Standards-based EVPN ESI-LAG Multihoming requires mapping every redundancy capability against its exact engineering classification: `Standard-defined`, `Cisco implementation-specific`, `Release-dependent`, `Platform-dependent`, or `Unsupported`.',
    keyConcepts: [
      { term: 'Classification Taxonomy for Design Reviews', detail: 'Every feature in an architecture review falls into one of five rigorous classifications: **`Standard-defined`** (specified in RFC 7432/8365/8584 for open multi-vendor interop), **`Cisco implementation-specific`** (proprietary NX-OS CFS/vPC/Anycast VIP/vPC Fabric Peering mechanics), **`Platform-dependent`** (requires specific Cloud Scale ASICs such as 9300-EX/FX/FX2/FX3/GX/GX2), **`Release-dependent`** (available only in specific NX-OS 9.3/10.2/10.3/10.4+ trains), or **`Unsupported`** (physically/logically excluded).' },
      { term: 'When Cisco vPC Anycast VTEP Remains the Enterprise Default', detail: 'For homogeneous Cisco Nexus 9000 Clos fabrics requiring mature Border Leaf integration, flexible non-VXLAN `infra-vlans`, FEX/legacy L2 support, and proven TAC operational runbooks, **vPC Anycast VTEP** (with `advertise-pip` + `advertise virtual-rmac`) remains the lowest-risk production standard—even though it is `Cisco implementation-specific` and bounded to 2-node pairs.' },
      { term: 'When Standards-Based EVPN ESI-LAG Wins', detail: 'When multi-vendor leaf interoperability (e.g., Cisco + Arista + Juniper), elimination of dedicated Peer-Links, or **>2-way server/router multihoming** (3-way or 4-way active-active) is mandatory, **EVPN ESI-LAG** (`Standard-defined`) is the target architecture—provided NX-OS platform and release scale constraints are explicitly validated.' }
    ],
    architectureDetails: [
      { title: 'Why Traditional L2 MLAG Fails Modern Multi-Tenant Clos Scaling', detail: 'Traditional MLAG (classic vPC without VXLAN EVPN) relies on Spanning Tree / Layer 2 core trunks across aggregation switches, creating large Layer 2 failure domains, suboptimal FHRP active/standby routing without Anycast Gateway, and zero multi-tenant VRF isolation across an L3 Spine.' },
      { title: 'Why Standalone VTEPs Still Matter in Cloud-Native / Hyperconverged Pods', detail: 'In Kubernetes, Ceph, or BGP-on-the-host (eBGP to ToR) architectures where resilience lives at Layer 3 ECMP or application replication rather than L2 LACP bonding, **Standalone VTEPs** eliminate Peer-Links, ESI-LAG complexity, and CFS state synchronization altogether.' },
      { title: 'Precondition & Risk Warning', detail: 'Never design a multi-vendor EVPN leaf pair expecting Cisco vPC Anycast VTEP to peer with a third-party vendor’s MLAG implementation—vPC CFS and Virtual RMAC synchronization are strictly `Cisco implementation-specific`. Likewise, never mix `vPC` and `ESI-LAG` on the same Nexus 9000 leaf.' },
      { title: 'Deterministic Rollback Strategy', detail: 'Lock the redundancy model (`Standalone`, `vPC Anycast VTEP`, or `EVPN ESI-LAG`) during High-Level Design (HLD) sign-off with a pilot PoC validation on exact target hardware/NX-OS release. Switching between vPC and ESI-LAG post-deployment requires leaf drain and full configuration replacement (`checkpoint` / ZTP re-provisioning).' },
          'Rollback: Return test access interfaces to standalone or original vPC port-channel configuration from baseline backup before modifying production peer pairs.'
        ],
    cliConfigs: [
      {
        title: 'Auditing NX-OS Redundancy Mode Capabilities & Platform Constraints (Simulated evidence)',
        label: 'Auditing NX-OS Redundancy Mode Capabilities & Platform Constraints (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0 — Capability & Scale Audit
show version
show module
show hardware capacity forwarding
show feature | include "vpc|nv|bgp|lacp"
show nve interface nve 1 detail`
      },
      {
        title: 'Cross-Checking vPC vs EVPN-MH Mutual Exclusion & Scale Limits (Simulated evidence)',
        label: 'Cross-Checking vPC vs EVPN-MH Mutual Exclusion & Scale Limits (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show vpc consistency-parameters global
show system nve infra-vlans
show bgp l2vpn evpn summary
show evpn multihoming ethernet-segment`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show feature` confirms clean separation between vPC (`vpc` active, `evpn multihoming` absent) or EVPN-MH (`evpn multihoming` active, `vpc` disabled), `show hardware capacity forwarding` verifies Cloud Scale ASIC table utilization, and `show nve interface nve 1 detail` confirms the exact VTEP redundancy mode.',
    comparisonTable: {
      title: 'Comprehensive Redundancy Matrix: Capability Classification Across Four Architectures',
      headers: ['Capability / Dimension', 'Classification', 'Traditional MLAG (L2 vPC)', 'Standalone VTEP', 'vPC Anycast VTEP (Cisco EVPN)', 'EVPN ESI-LAG (RFC 7432/8365)'],
      rows: [
        ['Dual-Homed LACP Port-Channel', 'Standard-defined / Cisco implementation-specific', 'Yes (2-node MLAG)', 'Unsupported (Single-homed only)', 'Yes (2-node Cisco vPC)', 'Yes (N-node RFC 7432 ESI-LAG)'],
        ['Peer-Link / CFS State Sync', 'Cisco implementation-specific', 'Mandatory physical Peer-Link', 'Unsupported (Not needed)', 'Mandatory (Physical or Virtual Peer-Link)', 'Unsupported (Coordinated via BGP EVPN)'],
        ['Multi-Vendor Leaf Pair Interop', 'Standard-defined', 'Unsupported (Vendor-locked)', 'Standard-defined (N/A dual-homing)', 'Unsupported (Cisco-only pair)', 'Standard-defined (RFC 7432/8365)'],
        ['>2-Way Active-Active Leaf Homing', 'Standard-defined', 'Unsupported (Max 2)', 'Unsupported (Max 1)', 'Unsupported (Max 2)', 'Standard-defined (2, 3, 4+ PEs)'],
        ['Shared Anycast VIP + Virtual RMAC', 'Cisco implementation-specific', 'Unsupported (No VXLAN)', 'Unsupported (Single PIP)', 'Yes (`secondary` VIP + `advertise virtual-rmac`)', 'Unsupported (Uses per-PE PIP + Type-1 Aliasing)'],
        ['Type-1 Fast Mass Withdrawal', 'Standard-defined', 'Unsupported', 'Unsupported', 'Unsupported (Uses VIP withdrawal on Peer-Link down)', 'Standard-defined (Type-1 AD-per-ESI)'],
        ['Type-1 Aliasing (ECMP without MAC)', 'Standard-defined', 'Unsupported', 'Unsupported', 'Cisco implementation-specific (CFS MAC sync + VIP)', 'Standard-defined (Type-1 AD-per-EVI)'],
        ['DF Election (Modulo / HRW)', 'Standard-defined', 'Unsupported (STP / vPC Primary)', 'Unsupported', 'Unsupported (vPC Peer-Link & Primary rules)', 'Standard-defined (RFC 7432 / RFC 8584 HRW)'],
        ['Split-Horizon Prevention', 'Standard-defined / Cisco implementation-specific', 'Cisco vPC Peer-Link bit', 'Unsupported (Not needed)', 'Cisco vPC Peer-Link / Anycast VIP rules', 'Standard-defined (VXLAN Local Bias / MPLS Label)'],
        ['vPC Fabric Peering (virtual peer-link)', 'Platform-dependent / Release-dependent', 'Unsupported', 'Unsupported', 'Supported on 9300-EX/FX/FX2/FX3/GX (NX-OS 9.3+/10.x)', 'Unsupported'],
        ['EVPN-MH on Cisco Nexus 9000', 'Platform-dependent / Release-dependent', 'Unsupported', 'Unsupported', 'Mutually exclusive with `evpn multihoming`', 'Supported on 9300-EX/FX/FX2/FX3/GX (NX-OS 10.2+/10.4+)'],
        ['Non-VXLAN Infra-VLAN SVIs over Peer-Link', 'Cisco implementation-specific', 'Native L2 trunk SVI', 'Unsupported', 'Yes (`system nve infra-vlans`)', 'Unsupported']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Attempt to configure `evpn multihoming` on an existing vPC leaf fails with CLI mutual-exclusion error',
        causes: [
          '`feature vpc` is active on the Nexus 9000 switch, which NX-OS forbids alongside standards-based `evpn multihoming`.',
          'Hardware platform or NX-OS release does not support EVPN Multihoming.'
        ],
        resolution: [
          'Confirm architectural target: stay on `vPC Anycast VTEP` (remove `evpn multihoming`) or migrate cleanly on greenfield/rebuilt leaves with `no feature vpc`.',
          'Verify platform and release compatibility in Cisco NX-OS 10.4(x) VXLAN Release Notes before scheduling migration.'
        ]
      },
      {
        symptom: 'Multi-vendor spine-leaf design attempt pairing one Cisco Nexus leaf with a third-party switch in a vPC pair fails completely',
        causes: [
          'vPC Peer-Link CFS protocol, Anycast VIP state sync, and Virtual RMAC generation are Cisco proprietary (`Cisco implementation-specific`) and will not interoperate with non-Cisco MLAG.',
          'Control-plane expectations confused vPC with RFC 7432 ESI-LAG.'
        ],
        resolution: [
          'Keep vPC pairs strictly homogeneous Cisco Nexus hardware/NX-OS pairs, OR transition the multi-vendor access tier to standards-based **EVPN ESI-LAG (RFC 7432/8365)**.',
          'Validate Type-1, Type-4, and HRW DF interoperability in lab testing across both vendors before production.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Architecture Selection & Classification Audit for Enterprise RFPs',
      objectives: [
        'Classify each redundancy requirement against `Standard-defined`, `Cisco implementation-specific`, `Platform-dependent`, `Release-dependent`, or `Unsupported`',
        'Select the optimal redundancy model for three distinct enterprise data center topologies'
      ],
      steps: [
        'Evaluate Scenario A (homogeneous Nexus 9300-FX3 fabric with legacy non-VXLAN firewall peering VLANs) and justify vPC Anycast VTEP + `advertise-pip` + `system nve infra-vlans`.',
        'Evaluate Scenario B (multi-vendor Clos fabric requiring 3-way server homing without inter-leaf cables) and justify RFC 7432/8365 EVPN ESI-LAG with HRW DF.',
        'Evaluate Scenario C (Kubernetes BGP-on-the-host cluster) and justify Standalone VTEPs with zero L2 redundancy overhead.'
      ]
    },
    interviewQA: [
      { q: 'When should an architect choose Cisco vPC Anycast VTEP over standards-based EVPN ESI-LAG in a Nexus 9000 fabric?', a: 'B1-B2: Choose vPC when running an all-Cisco Nexus fabric that needs mature Border Leaf features, non-VXLAN VLANs, or standard NX-OS operations. Senior Detail: While vPC is Cisco-specific and limited to 2 leaves, it supports `system nve infra-vlans`, FEX/legacy L2 needs, mature NX-OS 10.4(x) scale, and simpler troubleshooting for operations teams—whereas NX-OS EVPN-MH imposes stricter platform, release, and feature exclusions.', difficulty: 'Foundation' },
      { q: 'Which redundancy capabilities are strictly `Standard-defined` in RFC 7432/8365/8584 versus `Cisco implementation-specific`?', a: 'B1-B2: ESI-LAG, Type-1/Type-4 routes, DF election, Aliasing, and Local Bias are open standards, while vPC, CFS, Anycast VIP, and Virtual Peer-Link are Cisco-specific. Senior Detail: Open standards define 10-byte ESI, Type-1 AD-per-ESI/EVI, Type-4 ES routes, Modulo/HRW DF election, and VXLAN Local Bias. vPC Peer-Link CFS, shared Anycast VIP secondary loopbacks, `advertise virtual-rmac`, `system nve infra-vlans`, and `virtual peer-link` are proprietary Cisco NX-OS mechanisms.', difficulty: 'Intermediate' },
      { q: 'Why can Standalone VTEPs be superior to both vPC and ESI-LAG in modern cloud-native or BGP-on-the-host pods?', a: 'B1-B2: If servers run BGP or application clustering themselves, Standalone VTEPs remove all Layer 2 MLAG complexity and failure domains. Senior Detail: L2 multihoming protocols introduce CFS state sync, DF election, Split-Horizon, and LACP failure modes. When workloads use BGP-to-the-ToR or Layer 3 ECMP, Standalone VTEPs isolate each leaf cleanly and simplify upgrades.', difficulty: 'Senior' },
      { q: 'How do `Platform-dependent` and `Release-dependent` constraints affect designing vPC Fabric Peering and EVPN-MH on Nexus 9000?', a: 'B1-B2: Both features only work on newer Cloud Scale Nexus switches and specific NX-OS versions, so older hardware or code breaks the design. Senior Detail: Both `virtual peer-link` and `evpn multihoming` require Cloud Scale ASICs (e.g., 9300-EX/FX/FX2/FX3/GX/GX2) and specific NX-OS releases (9.3+/10.2+/10.4+), cannot mix legacy linecards, and carry strict mutual exclusions (e.g., `vpc` vs `evpn multihoming`) and VNI scale limits that must be verified against official Cisco release notes.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco NX-OS 10.4(x) Configuring VXLAN BGP EVPN', url: REFS.nxVxlanEvpn },
      { label: 'Cisco NX-OS 10.4(x) Configuring EVPN VXLAN Multihoming', url: REFS.nxVxlanMh },
      { label: 'RFC 7432 / RFC 8365 / RFC 8584 EVPN Standards', url: REFS.rfc7432 }
    ]
  });

  // =========================================================================
  // 9. evpn5d2b-red-25case-failure-matrix-p1
  // =========================================================================
  addTopic(cisco, CAT, SUB_RED, {
    id: 'evpn5d2b-red-25case-failure-matrix-p1',
    title: 'EVPN Redundancy Failure Matrix Part 1 (Cases #01–#13): Links, vPC, PIP/RMAC & ESI',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Diagnose and engineer deterministic failure-order and recovery-order responses for the first 13 indexed EVPN redundancy failure scenarios (#01–#13), spanning uplink loss, Peer-Link/Keepalive ordering, orphan isolation, NVE down, PIP/RMAC omissions, ESI DF/mass withdrawal, and Border isolation.',
    tags: ['Failure Matrix', 'Cases 01-13', 'vPC Failure', 'PIP/RMAC', 'ESI-LAG', 'Convergence'],
    overview: 'Production EVPN outages rarely stem from a single cleanly modeled link cut—they occur when **failure order**, **missing guardrails**, or **control/data-plane mismatches** interact under load. This first half of the **25-Case EVPN Redundancy Failure Matrix (Cases #01–#13)** establishes exact symptom signatures, blast-radius analysis, chronological **failure order**, and **deterministic recovery order** for single/dual uplink cuts, Peer-Link vs Peer-Keepalive ordering, orphan isolation, `nve1` shutdown, missing `advertise-pip` / `virtual-rmac`, Type-1/2 vPC mismatches, ESI DF preemption, mass withdrawal, and Border peer isolation.',
    keyConcepts: [
      { term: 'Failure Order Matters: Keepalive-then-PeerLink (#04) vs PeerLink-then-Keepalive (#05)', detail: 'In **Case #04 (`keepalive-then-peerlink`)**, Peer-Keepalive drops first (no traffic impact yet), then Peer-Link drops: the vPC Secondary cannot reach Keepalive, assumes Primary is dead, and **promotes itself to Primary (`Operational Primary`)**—causing **dual-active split-brain** with duplicate Anycast VIPs! In **Case #05 (`peerlink-then-keepalive`)**, Peer-Link fails while Keepalive is UP, so Secondary **already suspended** its vPCs and suppressed VIP; if Keepalive later fails, Secondary stays suspended unless `auto-recovery` triggers incorrectly.' },
      { term: 'Silent Data-Plane Misconfigurations: Missing PIP (#08) & Missing Virtual-RMAC (#09)', detail: 'In **Case #08**, omitting `advertise-pip` on vPC Border Leafs leaves remote VTEPs hashing Type-5 flows to the shared VIP even after one Border loses eBGP WAN. In **Case #09**, enabling `advertise-pip` without `advertise virtual-rmac` causes remote leaves to encapsulate VIP-targeted packets with Peer-A’s physical System RMAC; 50% of traffic hashed to Peer-B drops silently on inner-DMAC check.' },
      { term: 'ESI-LAG Convergence Cases (#11 & #12)', detail: 'In **Case #11 (DF Preemption Storm)**, an unstable PE running RFC 7432 Modulo DF (`V mod N`) bounces repeatedly, reshuffling DF ownership across all VLANs and interrupting BUM/ARP for healthy segments—mitigated by **RFC 8584 HRW** + `df-election-wait-time`. In **Case #12 (ES Link Mass Withdrawal)**, shutting one ES link triggers a single **Type-1 AD-per-ESI withdrawal**, pruning all MACs in milliseconds instead of waiting on thousands of Type-2 withdrawals.' }
    ],
    architectureDetails: [
      { title: 'Cases #01–#06: Underlay Uplinks, Peer-Link Ordering & Orphan Ports', detail: '**#01 Single Uplink Loss**: Underlay ECMP shrinks on affected leaf; zero overlay withdrawal if remaining uplinks carry VIP/PIP. **#02 Dual/All Uplinks Loss**: Leaf isolated from Spine; without `track` on uplinks, server vPC traffic blackholes; with `track`, leaf suspends vPCs cleanly. **#03 Peer-Link Loss (Keepalive UP)**: Secondary suspends vPCs + Anycast VIP; Primary carries 100%. **#04 Keepalive-then-PeerLink**: Dual-active VIP collision. **#05 PeerLink-then-Keepalive**: Secondary remains suspended cleanly. **#06 Orphan Isolation**: Secondary orphan stays UP and blackholes unless `vpc orphan-port suspend` is set.' },
      { title: 'Cases #07–#13: NVE Down, PIP/RMAC, Consistency, ESI & Border Isolation', detail: '**#07 NVE Admin Down**: Local VTEP stops encapsulating/decapsulating; `track interface nve1` must suspend vPCs. **#08 Missing `advertise-pip`**: Type-5/orphan traffic hits VIP on wrong Border/leaf. **#09 Missing `virtual-rmac`**: VIP traffic hits Peer-B carrying Peer-A RMAC -> silent ASIC drop. **#10 Type-1/2 vPC Mismatch**: Type-1 (`vn-segment`, MTU) suspends vPC port-channel; Type-2 logs warning. **#11 ESI DF Preemption**: Modulo churn vs HRW stability. **#12 ES Mass Withdrawal**: Type-1 AD-per-ESI fast prune. **#13 Border Isolation**: Border-1 loses WAN eBGP -> withdraws Type-5 PIP cleanly only if `advertise-pip` is active.' },
      { title: 'Precondition & Risk Warning', detail: 'During **Case #04 (Dual-Active Split-Brain)**, never blindly restore the Peer-Link without first verifying which peer holds authoritative routing/WAN state; restoring Peer-Link between two Operational Primaries triggers an immediate role reconciliation bounce on one node.' },
      { title: 'Deterministic Rollback & Recovery Order Rule', detail: 'Always recover **out-of-band Peer-Keepalive and Spine Underlay first**, **Peer-Link second** (confirming `show vpc` role resolution and CFS sync), **BGP EVPN / NVE third**, and **access vPC / orphan ports last** (via `delay restore` or manual `no shutdown`).' }
    ],
    cliConfigs: [
      {
        title: 'Failure Triage Runbook Commands for Cases #01–#13 (Simulated evidence)',
        label: 'Failure Triage Runbook Commands for Cases #01–#13 (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0 — Rapid Triage Checklist (#01-#13)
show vpc brief
show vpc role
show vpc consistency-parameters global
show vpc orphan-ports
show track brief
show nve interface nve 1 detail
show bgp l2vpn evpn route-type 1
show bgp l2vpn evpn route-type 5`
      },
      {
        title: 'Deterministic Recovery Validation Sequence After Peer-Link / NVE Fault (Simulated evidence)',
        label: 'Deterministic Recovery Validation Sequence After Peer-Link / NVE Fault (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0 — Step-by-Step Recovery Verification
! Step 1: Confirm Keepalive & Spine Underlay IGP/ECMP
show vpc peer-keepalive
show ip ospf neighbor
! Step 2: Confirm Peer-Link & Type-1 Parity
show interface port-channel1 status
show vpc consistency-parameters vpc 10
! Step 3: Confirm NVE VIP/RMAC & BGP EVPN Convergence BEFORE delay restore expires
show bgp l2vpn evpn summary
show nve peers`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show vpc role` identifies exact Primary/Secondary adjudication, `show track brief` confirms uplink/NVE health, `show nve interface nve 1 detail` verifies matching `Virtual-Router-Mac`, and the 3-step recovery check guarantees underlay + EVPN convergence prior to host-port un-suspension.',
    comparisonTable: {
      title: 'EVPN Redundancy Failure Matrix Part 1: Cases #01–#13 (Failure Order & Recovery Order)',
      headers: ['Case ID', 'Failure Scenario', 'Failure Order & Control-Plane Action', 'Forwarding Impact & Blast Radius', 'Deterministic Recovery Order'],
      rows: [
        ['#01', 'Single Leaf-to-Spine uplink loss', 'IGP/BFD removes 1 ECMP path; NVE/vPC stay UP', 'Zero drop (slight capacity reduction on leaf)', 'Restore link -> IGP/BGP ECMP auto-rebalances'],
        ['#02', 'Dual/All Spine uplinks down on 1 vPC peer', 'Leaf isolated from Spine; `track` suspends vPCs & VIP', '100% host traffic shifts to surviving vPC peer', 'Restore uplinks -> IGP/BGP EVPN converge -> `delay restore` opens vPCs'],
        ['#03', 'vPC Peer-Link loss (Keepalive UP)', 'Secondary suspends vPCs + suppresses Anycast VIP', '50% LACP re-hash onto Primary; orphan ports stay UP unless protected', 'Repair Peer-Link -> CFS syncs MAC/ARP -> `delay restore` opens vPCs'],
        ['#04', 'Keepalive loss THEN Peer-Link loss', 'Keepalive drops -> Peer-Link drops -> Secondary promotes to Primary', 'SEVERE: Dual-active split-brain VIP collision (50% blackhole)', 'Restore Keepalive FIRST -> restore Peer-Link -> verify single Primary'],
        ['#05', 'Peer-Link loss THEN Keepalive loss', 'Peer-Link drops first (Secondary suspends vPCs/VIP) -> Keepalive drops', 'Clean failover to Primary; Secondary remains safely suspended', 'Restore Keepalive -> restore Peer-Link -> verify CFS & `delay restore`'],
        ['#06', 'Orphan port isolation on Secondary', 'Peer-Link down; Secondary VIP off; orphan stays UP unless `suspend` set', 'Orphan host on Secondary blackholes (HA firewall fails to switch)', 'Ensure `vpc orphan-port suspend` -> restore Peer-Link -> `delay restore orphan-port`'],
        ['#07', '`interface nve1` admin down / Loopback1 down', 'NVE decapsulation stops; `track interface nve1` suspends vPCs', 'Host flows shift to peer; without `track`, silent VXLAN blackhole', 'Verify Loopback1/IGP -> `no shut nve1` -> BGP EVPN sync -> vPC up'],
        ['#08', 'Missing `advertise-pip` on vPC Borders', 'Border-1 loses WAN eBGP; remote leaves still hash to VIP', '50% North-South blackhole or Peer-Link hairpinning', 'Configure `advertise-pip` + `advertise virtual-rmac` on both Borders'],
        ['#09', 'Missing `advertise virtual-rmac` with `advertise-pip`', 'VIP Type-2 carries Peer-A System RMAC', '50% silent ASIC RMAC drops on Peer-B for routed L3VNI flows', 'Apply `advertise virtual-rmac` on `nve1` on both peers + soft clear BGP'],
        ['#10', 'Type-1 / Type-2 consistency mismatch on vPC VTEP', 'Type-1 (`vn-segment`/MTU) suspends vPC; Type-2 logs mismatch', 'Single-legged port-channel or VLAN blackhole on mismatched peer', 'Align `vn-segment`/VLAN/MTU identically -> vPC auto-recovers'],
        ['#11', 'ESI-LAG DF preemption storm on PE bounce', 'PE flaps -> Type-4 updates trigger Modulo `V mod N` DF re-carving', 'Transient BUM/ARP blackout across healthy VLANs on ES', 'Stabilize PE link -> migrate to RFC 8584 `hrw` + `df-election-wait-time`'],
        ['#12', 'ES link failure mass withdrawal (ESI-LAG)', 'PE-1 withdraws 1 Type-1 AD-per-ESI route for failed bundle', 'Sub-second ECMP shift of all ES MACs to PE-2 without Type-2 flood', 'Repair ES LAG -> LACP up -> Type-1 AD + Type-4 restore DF & Aliasing'],
        ['#13', 'Border VTEP external WAN/eBGP isolation', 'Border-1 withdraws Type-5 PIP routes (when `advertise-pip` set)', '100% outbound traffic shifts cleanly to Border-2 PIP', 'Restore WAN eBGP -> Border-1 learns external prefixes -> advertises Type-5 PIP']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Dual-active split-brain detected (`both leaves report Operational Primary`) after Case #04 (`keepalive-then-peerlink`)',
        causes: [
          'Out-of-band `mgmt0` Peer-Keepalive was down or misrouted prior to a Peer-Link maintenance or optic failure.',
          'Secondary leaf saw Keepalive down when Peer-Link dropped and promoted itself to Primary with duplicate Anycast VIP.'
        ],
        resolution: [
          'Restore Peer-Keepalive reachability (`show vpc peer-keepalive`) immediately BEFORE re-enabling the Peer-Link.',
          'Once Keepalive confirms peer state, restore the Peer-Link and verify via `show vpc role` that one peer cleanly yields to `Secondary` and CFS re-syncs.'
        ]
      },
      {
        symptom: 'Port-channel `vpc 10` remains `suspended` on Leaf-1B after VNI migration (Case #10)',
        causes: [
          'VLAN 10 was mapped to `vn-segment 10010` on Leaf-1A but still classic L2 or mapped to `10011` on Leaf-1B (Type-1 mismatch).',
          'MTU on `interface port-channel10` differs between Leaf-1A and Leaf-1B.'
        ],
        resolution: [
          'Run `show vpc consistency-parameters vpc 10` and `show vpc consistency-parameters global` to isolate the exact mismatched Type-1 item.',
          'Correct the `vn-segment` or trunk/MTU config on Leaf-1B; vPC automatically clears the suspension once parity is restored.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Reproducing & Recovering Cases #03, #04, #08 & #10',
      objectives: [
        'Verify the behavioural difference between `peerlink-then-keepalive` (#05) and `keepalive-then-peerlink` (#04)',
        'Diagnose a Type-1 `vn-segment` mismatch (#10) and missing `advertise virtual-rmac` (#09)'
      ],
      steps: [
        'Test Case #05 (shut Peer-Link first, then Peer-Keepalive) and observe Secondary staying safely suspended.',
        'Recover cleanly in strict order (Keepalive -> Peer-Link -> verify `delay restore`), then test Case #04 and observe dual-active promotion.',
        'Inject a `vn-segment` mismatch on one VLAN between Leaf-1A and Leaf-1B and inspect `show vpc consistency-parameters global`.'
      ]
    },
    interviewQA: [
      { q: 'What is the critical behavioral difference between Case #04 (Keepalive fails first, then Peer-Link) and Case #05 (Peer-Link fails first, then Keepalive)?', a: 'B1-B2: If Keepalive fails first and then the Peer-Link fails, both switches become active and collide; if the Peer-Link fails first, the Secondary safely shuts its ports down. Senior Detail: In Case #04, when the Peer-Link breaks with Keepalive already dead, the Secondary assumes the Primary died and promotes itself—creating dual-active Anycast VIP collision. In Case #05, the live Keepalive causes the Secondary to suspend vPCs and VIP first; subsequent Keepalive loss leaves it safely suspended.', difficulty: 'Foundation' },
      { q: 'Why does a `vn-segment` mismatch between two vPC leaves fall under Case #10 Type-1 consistency failure?', a: 'B1-B2: Different VNI mappings on the same VLAN would bridge traffic into the wrong tenant overlay, so vPC blocks the port immediately. Senior Detail: `vn-segment` mapping is a Type-1 vPC consistency parameter in NX-OS EVPN. If Leaf-1A maps VLAN 10 to VNI 10010 and Leaf-1B maps VLAN 10 to VNI 10099, CFS detects the Type-1 mismatch and suspends affected vPC ports on the Secondary to prevent cross-tenant L2 bridging.', difficulty: 'Intermediate' },
      { q: 'In Case #09, why do packets fail silently when `advertise-pip` is configured without `advertise virtual-rmac`?', a: 'B1-B2: Traffic arriving at the second switch carries the first switch’s hardware MAC inside the VXLAN packet, so the second switch drops it. Senior Detail: Remote leaves receive Type-2 VIP routes carrying Peer-A’s System RMAC. When Spine ECMP hashes VXLAN UDP packets to Peer-B (via shared VIP), Peer-B decapsulates the VXLAN header, sees Peer-A’s RMAC instead of its own RMAC or shared Virtual RMAC, and drops the inner Ethernet frame silently in hardware.', difficulty: 'Senior' },
      { q: 'What is the strict recovery order after a dual-active split-brain (Case #04) in a vPC EVPN fabric?', a: 'B1-B2: Fix the Keepalive link first so the switches can talk out-of-band, then bring up the Peer-Link, and verify EVPN before opening server ports. Senior Detail: Never restore the Peer-Link while Keepalive is still down. Step 1: Restore `mgmt0` Peer-Keepalive and confirm `peer is alive`. Step 2: Restore Spine underlay and Peer-Link so role election resolves and CFS syncs MAC/ARP. Step 3: Verify BGP EVPN and NVE VIP/PIP state before `delay restore` un-suspends server ports.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco NX-OS 10.4(x) Configuring VXLAN BGP EVPN — vPC Failure Modes', url: REFS.nxVxlanVpc },
      { label: 'RFC 7432 / RFC 8584: EVPN Mass Withdrawal & HRW DF', url: REFS.rfc8584 }
    ]
  });

  // =========================================================================
  // 10. evpn5d2b-red-25case-failure-matrix-p2
  // =========================================================================
  addTopic(cisco, CAT, SUB_RED, {
    id: 'evpn5d2b-red-25case-failure-matrix-p2',
    title: 'EVPN Redundancy Failure Matrix Part 2 (Cases #14–#25): Races, Fabric Peering, Brownouts & Post-RMA',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Complete the 25-case EVPN redundancy failure matrix (#14–#25): simultaneous link/keepalive races, dual cold reload auto-recovery, `delay restore 0`, Fabric Peering Spine QoS starvation, missing `infra-vlans`, IRB RMAC mismatch, BFD underlay flap, Border asymmetry, Type-4 RT filters, Split-Horizon loops, Spine ECMP brownouts, and Post-RMA recovery order.',
    tags: ['Failure Matrix', 'Cases 14-25', 'Auto-Recovery', 'Brownout', 'Post-RMA', 'Split-Horizon'],
    overview: 'Complex data center incidents frequently arise during **boot-time race conditions**, **brownouts** (partial packet corruption without link-down), **control-plane policy errors**, and **field hardware replacement (RMA)**. This second half of the **25-Case EVPN Redundancy Failure Matrix (Cases #14–#25)** addresses the hardest Principal-level failure modes—including simultaneous Peer-Link + Keepalive loss, dual-peer reload `auto-recovery`, `delay restore 0` races, vPC Fabric Peering Spine path drops, missing `infra-vlans`, Symmetric IRB RMAC mismatches, partial Spine ECMP CRC brownouts, and the mandatory **Post-RMA vPC VTEP recovery sequence**.',
    keyConcepts: [
      { term: 'Boot & Timer Race Conditions (#14, #15, #16)', detail: 'In **Case #14 (Simultaneous Peer-Link + Keepalive Loss)**, both nodes lose visibility at the exact same instant; if Secondary runs `auto-recovery`, dual-active VIP collision occurs. In **Case #15 (Both Peers Cold Reload / `auto-recovery`)**, if both peers reboot after a power outage and the Peer-Link fails to come up before `auto-recovery reload-delay` (default 240s) expires, the first switch up brings up vPCs—safe ONLY if the Peer-Link stays down on one peer, dangerous if Peer-Keepalive was delayed! In **Case #16 (`delay restore 0`)**, vPC host ports open before BGP EVPN downloads routes, blackholing 50% of traffic.' },
      { term: 'Silent Policy & Hardware Mismatches (#18, #19, #22, #23)', detail: 'In **Case #18**, omitting `system nve infra-vlans` breaks non-VXLAN peering SVIs across the Peer-Link. In **Case #19**, Symmetric IRB **L3VNI Router-MAC** mismatch (e.g., manual/corrupted RMAC or missing `virtual-rmac`) causes inner-DMAC drops at the egress VTEP. In **Case #22**, filtering **EVPN Type-4 ES-Import RT** on Spine RRs prevents ESI-LAG peers from discovering each other -> multiple DFs -> BUM storms. In **Case #23**, **Split-Horizon Local Bias** fails if Type-4 is missing or outer VTEP SIP is rewritten, reflecting BUM back down the ES.' },
      { term: 'Gray Failures & Post-RMA Discipline (#24 & #25)', detail: 'In **Case #24 (Partial Spine ECMP Brownout)**, a degraded optic on Spine-1 causes 5% CRC/FCS drops while OSPF/BGP remain UP; VXLAN outer UDP source-port hashing locks specific server flows onto the broken Spine link until `tx-errors`/CRC thresholds trigger interface shutdown or DOM alarm remediation. In **Case #25 (Post-RMA Recovery)**, inserting a fresh replacement switch and blindly pasting full config with host ports `no shut` causes split-brain or blackholing unless strict **staged bring-up** is enforced.' }
    ],
    architectureDetails: [
      { title: 'Cases #14–#19: Races, Fabric Peering, Infra-VLANs & IRB RMAC', detail: '**#14 Simultaneous Peer-Link + Keepalive Race**: Both peers race to promote; restore Keepalive before Peer-Link. **#15 Dual Reload + Auto-Recovery**: Tune `auto-recovery reload-delay 240`–`360` longer than physical optic/Peer-Link initialization. **#16 `delay restore 0`**: Premature host port un-suspension before BGP EVPN convergence. **#17 Fabric Peering Spine Path Loss / QoS Starvation**: CFS drops under Spine congestion -> protect DSCP 56/48 in strict queue. **#18 Missing `infra-vlans`**: Non-VXLAN SVI across Peer-Link drops packets in Cloud Scale ASIC. **#19 Symmetric IRB RMAC Mismatch**: Egress VTEP drops L3VNI frames whose inner DMAC != local RMAC / Virtual RMAC.' },
      { title: 'Cases #20–#25: Underlay Flap, Border Asymmetry, Type-4, Split-Horizon, Brownout & Post-RMA', detail: '**#20 Underlay BFD Flap on One Leg**: Fast BFD bounce causes VIP ECMP route churn; use IGP/BFD hold-down + `ip event-dampening`. **#21 Asymmetric Border BGP Down**: Inbound WAN hits Border-1, outbound/return hits Border-2; requires `advertise-pip` + backdoor eBGP/iBGP between Borders. **#22 Type-4 RT Filter Mistake**: Spine RR drops `ES-Import RT` -> broken DF & Local Bias. **#23 Split-Horizon Failure**: Local Bias bypassed -> L2 BUM loop. **#24 Partial Spine ECMP Brownout**: Link stays UP with CRC drops -> isolate via `show interface counters errors` & DOM `show interface transceiver details`. **#25 Post-RMA Order**: Rack & cable -> shut host ports -> configure mgmt/Keepalive -> underlay/Peer-Link -> BGP EVPN/NVE -> `no shut` host ports last!' },
      { title: 'Precondition & Risk Warning', detail: 'During **Case #25 (Post-RMA replacement)**, **never** restore a backup config onto a replacement switch with host-facing `vpc` ports and `interface nve1` un-shut prior to verifying Peer-Keepalive, Peer-Link, and identical `role priority` / `system-mac` / `virtual-rmac`. Unstaged RMA cutovers are a leading cause of vPC EVPN fabric outages.' },
      { title: 'Deterministic Post-RMA & Brownout Rollback Strategy', detail: 'For **Case #24 (Spine Brownout)**, immediately drain the suspect Spine link via `shutdown` (or OSPF `max-metric` / interface cost bump) to force 100% ECMP onto clean Spine paths while replacing optics. For **Case #25 (Post-RMA)**, keep host ports `shutdown` until `show vpc consistency-parameters global` = `success`, `show bgp l2vpn evpn summary` = `Established` with full prefix count, and `show nve peers` = `Up`.' },
          'Precondition & Risk: Never test concurrent peer-link + uplink isolation on live vPC VTEPs without verified maintenance window, backup peer path, and delay-restore validation.'
        ],
    cliConfigs: [
      {
        title: 'Spine ECMP Brownout & IRB RMAC Triage Commands (Simulated evidence)',
        label: 'Spine ECMP Brownout & IRB RMAC Triage Commands (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0 — Gray Failure & RMAC Triage (#19, #24)
show interface counters errors | exclude " 0 *0 *0 *0"
show interface Ethernet1/49 transceiver details
show system internal l2fwder mac
show bgp l2vpn evpn route-type 2 detail | include "Router MAC|Extended"
show nve vni 50001 detail`
      },
      {
        title: 'Staged Post-RMA vPC VTEP Recovery Checklist (Case #25) (Simulated evidence)',
        label: 'Staged Post-RMA vPC VTEP Recovery Checklist (Case #25) (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0 — Post-RMA Staged Bring-Up (#25)
! 1. Keep all downstream host vPC/orphan ports SHUTDOWN during initial config load
! 2. Verify NX-OS image, hardware airflow, and mgmt0 Peer-Keepalive
show version
show environment fan
show vpc peer-keepalive
! 3. Bring up Spine uplinks & Peer-Link; confirm CFS & Type-1 parity
show ip ospf neighbor
show vpc brief
show vpc consistency-parameters global
! 4. Confirm BGP EVPN full table & NVE peers BEFORE un-shutting host ports
show bgp l2vpn evpn summary
show nve peers`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show interface counters errors` isolates CRC/input errors on degraded Spine link `Eth1/49` (#24), `show bgp l2vpn evpn route-type 2 detail` validates matching `Router MAC` extended communities (#19), and the staged Post-RMA verification confirms full EVPN prefix download and vPC parity prior to opening host ports (#25).',
    comparisonTable: {
      title: 'EVPN Redundancy Failure Matrix Part 2: Cases #14–#25 (Races, Brownouts & Post-RMA)',
      headers: ['Case ID', 'Failure Scenario', 'Failure Order / Race Trigger', 'Forwarding Impact', 'Recovery Order & Guardrail'],
      rows: [
        ['#14', 'Simultaneous Peer-Link + Keepalive race', 'Both fail within milliseconds; Secondary may race to Primary', 'Dual-active VIP collision / intermittent split-brain', 'Restore Keepalive FIRST -> Peer-Link SECOND -> verify `show vpc role`'],
        ['#15', 'Both vPC peers cold reload / `auto-recovery`', 'One peer boots first; `auto-recovery` expires if Peer-Link slow', 'Single peer brings up vPCs; split-brain if Peer-Link later delayed', 'Keep `auto-recovery reload-delay >= 240` -> verify Peer-Link before cutover'],
        ['#16', '`delay restore 0` premature NVE bring-up', 'vPC ports open before BGP EVPN downloads routes from RRs', '50% blackholing on freshly booted leaf until FIB finishes', 'Set `delay restore 90` & `delay restore orphan-port 90`'],
        ['#17', 'vPC Fabric Peering Spine path loss / QoS starvation', 'Spine congestion tail-drops CFS (`virtual peer-link`)', 'Peer-Link flaps -> Secondary suspends all vPCs', 'Enforce Spine DSCP 56/48 priority queue + `mgmt0` Keepalive'],
        ['#18', 'Missing `system nve infra-vlans` on vPC VTEP', 'Non-VXLAN SVI added without global `infra-vlans` declaration', 'ASIC drops routed/underlay backup traffic across Peer-Link', 'Declare `system nve infra-vlans <id>` BEFORE activating SVI'],
        ['#19', 'Symmetric IRB L3VNI RMAC mismatch', 'Inner DMAC uses wrong/stale System or Virtual RMAC', 'Egress VTEP ASIC drops routed L3VNI packets silently', 'Align `advertise virtual-rmac` + `advertise-pip` on both peers'],
        ['#20', 'Underlay BFD / IGP flap on one vPC leg', 'Unstable optic bounces BFD/IGP repeatedly', 'Continuous VIP ECMP churn & micro-drops across fabric', 'Enable `ip event-dampening` / BFD dampening -> shut/replace optic'],
        ['#21', 'Asymmetric Border external BGP down', 'Inbound WAN hits Border-1 while return/WAN hits Border-2', 'Return traffic asymmetric or dropped without backdoor path', 'Enable `advertise-pip` + iBGP/eBGP cross-link between Borders'],
        ['#22', 'ESI Type-4 ES-Import RT filter mistake', 'Spine RR or route-map strips `ES-Import RT` on Type-4', 'PEs fail to discover ES peers -> dual DF & broken Local Bias', 'Set `retain route-target all` + `send-community extended` on RRs'],
        ['#23', 'VXLAN Split-Horizon (Local Bias) failure', 'Missing Type-4 or outer SIP rewrite hides ES peer identity', 'BUM packets sent by Host loop back down ES -> broadcast storm', 'Preserve outer VTEP SIP + verify Type-4 peer list in `show nve`'],
        ['#24', 'Partial Spine ECMP brownout (CRC drops)', 'Degraded optic drops 5% frames while OSPF/BGP remain UP', 'Subset of VXLAN UDP-hashed flows suffer severe TCP collapse', 'Audit `counters errors` & DOM -> `shutdown` faulty Spine link'],
        ['#25', 'Post-RMA vPC VTEP replacement', 'Unstaged config paste opens host ports before Peer-Link/EVPN', 'Immediate 50% traffic blackhole or vPC suspension', 'Host ports `shut` -> Keepalive -> Underlay/Peer-Link -> EVPN -> `no shut`']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Application servers report severe TCP retransmits on specific flows while all Spine uplinks show `up/up` and zero BGP flaps (Case #24)',
        causes: [
          'Dirty fiber or failing QSFP28 transceiver on one Spine link causes silent FCS/CRC packet loss (gray failure) without triggering link-down.',
          'VXLAN outer UDP source-port entropy pins affected TCP flows consistently onto that degraded Spine path.'
        ],
        resolution: [
          'Run `show interface counters errors` and `show interface transceiver details` on every Leaf and Spine uplink to identify non-zero CRC/Rx-power anomalies.',
          'Immediately `shutdown` the degraded Spine link to shift 100% of VXLAN ECMP flows onto healthy Spine links, then clean/replace the optic.'
        ]
      },
      {
        symptom: 'Replacement Nexus 9300 after RMA causes brief fabric outage as soon as fiber patch cables are inserted (Case #25)',
        causes: [
          'Startup config was applied with host-facing vPC ports `no shutdown` before Peer-Link, `vpc domain`, and BGP EVPN converged.',
          'Software NX-OS version or `system nve infra-vlans` differed from the surviving vPC peer, triggering Type-1 mismatch.'
        ],
        resolution: [
          'Shut down all downstream host-facing interfaces before cabling uplinks/Peer-Link on an RMA switch.',
          'Verify matching NX-OS version, `show vpc consistency-parameters global`, `show bgp l2vpn evpn summary`, and `show nve peers` before executing `no shutdown` on host ports.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Spine Brownout Isolation (#24) & Post-RMA Staged Recovery Drill (#25)',
      objectives: [
        'Practice isolating a gray-failure Spine link via error counters and DOM telemetry',
        'Execute a complete zero-drop Post-RMA staged bring-up checklist'
      ],
      steps: [
        'Simulate CRC/policy drop on one Spine link and write the exact NX-OS commands (`show interface counters errors`, `show interface transceiver details`) to prove which ECMP leg is degraded.',
        'Draft and execute the 5-stage Post-RMA bring-up script keeping host ports `shutdown` until Peer-Keepalive, Peer-Link, Underlay, and BGP EVPN/NVE all pass.',
        'Verify `delay restore 90` and `show vpc consistency-parameters global` before re-enabling server port-channels.'
      ]
    },
    interviewQA: [
      { q: 'Why does a partial Spine ECMP brownout (Case #24) hurt some server flows terribly while leaving other flows untouched?', a: 'B1-B2: VXLAN hashes each flow onto one specific Spine path, so only flows hashed onto the damaged link suffer packet drops while the link still looks UP. Senior Detail: Because NX-OS computes a consistent outer VXLAN UDP source port per inner 5-tuple, a dirty fiber or failing optic dropping 5% of frames without triggering LOS keeps OSPF/BGP up while crippling TCP throughput on every flow hashed to that Spine link until it is drained.', difficulty: 'Foundation' },
      { q: 'What happens in Case #16 if an engineer configures `delay restore 0` on a vPC EVPN leaf?', a: 'B1-B2: Server ports come up immediately after a reboot before BGP EVPN finishes learning routes, dropping server traffic. Senior Detail: With `delay restore 0`, LACP ports un-suspend as soon as the Peer-Link initializes—often 20–60 seconds before BGP EVPN finishes downloading Type-2/Type-5 routes and programming NVE hardware tables. Hosts immediately hash 50% of traffic into an empty RIB/FIB.', difficulty: 'Intermediate' },
      { q: 'How does filtering the ES-Import Route Target on a Spine Route Reflector (Case #22) cause an L2 broadcast storm (Case #23)?', a: 'B1-B2: Stripping that Route Target hides Type-4 routes between switches sharing a server, breaking both DF election and Split-Horizon. Senior Detail: Without Type-4 routes, both PEs may elect themselves DF for the same VLAN and neither PE populates the other’s VTEP IP in its Local Bias table. BUM frames from the host cross the VXLAN core and are reflected straight back down the same Ethernet Segment.', difficulty: 'Senior' },
      { q: 'Walk through the exact safe sequence for bringing a newly RMA-replaced vPC VTEP switch back into a live EVPN fabric (Case #25).', a: 'B1-B2: Keep server ports shut down while bringing up management, Spine uplinks, Peer-Link, and BGP EVPN, and open server ports only after everything is verified. Senior Detail: (1) Match NX-OS release/hardware and keep all host/orphan ports `shutdown`; (2) Verify `mgmt0` Peer-Keepalive; (3) Cable Spine uplinks and Peer-Link, verifying IGP, `show vpc brief`, and `show vpc consistency-parameters global` = `success`; (4) Confirm BGP EVPN `Established` with full prefix count and `show nve peers` = `Up`; (5) Only then `no shutdown` host ports.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco NX-OS 10.4(x) Configuring VXLAN BGP EVPN — Redundancy & Recovery', url: REFS.nxVxlanVpc },
      { label: 'Cisco NX-OS 10.4(x) Configuring EVPN VXLAN Multihoming', url: REFS.nxVxlanMh },
      { label: 'RFC 8365: Network Virtualization Overlay Using EVPN', url: REFS.rfc8365 }
    ]
  });
})();
