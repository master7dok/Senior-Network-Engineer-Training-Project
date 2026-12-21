/**
 * Batch 5D.2B VXLAN & BGP EVPN Expert Masterclass — Module F (15 Topics):
 * - Category: evpn-vxlan-masterclass
 * - Subcategory: evpn-tenant-irb (15 topics, IDs evpn5d2b-irb-*)
 *
 * Includes 20 explicitly numbered annotated packet walks (Packet Walk #01..#20)
 * across topics 7-11 covering intra-subnet, inter-subnet same-leaf, inter-subnet
 * cross-leaf Symmetric/Asymmetric IRB, multi-tenant isolation, vPC Anycast VTEP,
 * Spine ECMP underlay, Border VRF-Lite/Type-5, shared-services route leaking,
 * silent-host ARP gleaning, and NGFW hairpinning.
 *
 * Governance notes:
 * - All CLI outputs and verification snippets are Simulated evidence (Device tested: 0).
 * - All IP addresses use RFC 1918 / RFC 5737 / RFC 3849 synthetic documentation ranges only.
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
    icon: '🌐',
    summary: 'Principal-grade VXLAN & MP-BGP EVPN fabric engineering on Cisco Nexus 9000 NX-OS 10.4(x): Clos architecture, underlay/overlay separation, control-plane vs data-plane mechanics, multi-tenancy, failure domains, and enterprise migration strategy.'
  };

  const SUB_IRB = {
    id: 'evpn-tenant-irb',
    name: 'Tenant Segmentation, L2VNI/L3VNI & IRB',
    summary: 'Multi-tenant VRF segmentation, per-switch VLAN-to-L2VNI mapping, L3VNI associate-vrf transit architecture, Distributed Anycast Gateway, Asymmetric vs Symmetric IRB mechanics, 20 end-to-end annotated packet walks, shared-services route leaking, NGFW service insertion, IPv6 dual-stack IRB, and IRB failure triage.'
  };

  const REFS = {
    nxVxlanBook104: 'https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/104x/configuration/vxlan/cisco-nexus-9000-series-nx-os-vxlan-configuration-guide-release-104x.html',
    nxVxlanEvpn104: 'https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/104x/configuration/vxlan/cisco-nexus-9000-series-nx-os-vxlan-configuration-guide-release-104x/m_configuring_vxlan_bgp_evpn.html',
    nxVxlanRouteLeak104: 'https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/104x/configuration/vxlan/cisco-nexus-9000-series-nx-os-vxlan-configuration-guide-release-104x/m_configuring_route_leaking_vxlan_evpn.html',
    nxVxlanTenantRouted104: 'https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/104x/configuration/vxlan/cisco-nexus-9000-series-nx-os-vxlan-configuration-guide-release-104x/m_configuring_tenant_routed_multicast.html',
    rfc7348: 'https://www.rfc-editor.org/rfc/rfc7348',
    rfc7432: 'https://www.rfc-editor.org/rfc/rfc7432',
    rfc8365: 'https://www.rfc-editor.org/rfc/rfc8365',
    rfc9135: 'https://www.rfc-editor.org/rfc/rfc9135',
    rfc9136: 'https://www.rfc-editor.org/rfc/rfc9136',
    rfc4364: 'https://www.rfc-editor.org/rfc/rfc4364'
  };

  // =========================================================================
  // 1. evpn5d2b-irb-tenant-vrf-architecture
  // =========================================================================
  addTopic(cisco, CAT, SUB_IRB, {
    id: 'evpn5d2b-irb-tenant-vrf-architecture',
    title: 'Tenant VRF Architecture in BGP EVPN: Per-VRF RD/RT, FIB Separation & Control-Plane Isolation',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Architect strict multi-tenant Layer 3 isolation in a Nexus 9000 EVPN-VXLAN fabric using per-tenant VRFs, unique Route Distinguishers, directional Route Targets, and hardware VRF table partitioning.',
    tags: ['Tenant VRF', 'Multi-Tenancy', 'RD', 'RT', 'FIB Isolation', 'NX-OS'],
    overview: 'In a multi-tenant EVPN-VXLAN fabric, **Virtual Routing and Forwarding (VRF)** instances decouple overlapping RFC 1918 address spaces and enforce strict forwarding isolation across a shared Leaf-Spine underlay. Each tenant VRF (`vrf context VRF_CORP`, `vrf context VRF_PCI`) maintains an independent IPv4/IPv6 RIB, adjacency table, and Cloud Scale ASIC hardware FIB index, allowing `10.10.10.0/24` in **VRF-A** (`VRF_CORP`) and `10.10.10.0/24` in **VRF-B** (`VRF_PCI`) to coexist on the exact same Leaf switch without collision. In BGP EVPN control plane, **Route Distinguishers (RD)** guarantee uniqueness of overlapping NLRI inside the global BGP table, while **Route Targets (RT)** act as policy tags controlling which VRFs import or export IPv4/IPv6 EVPN routes.',
    keyConcepts: [
      { term: 'Control-Plane Separation: RD vs RT in Tenant VRFs', detail: 'A **Route Distinguisher (RD)** (`rd auto` generates `<BGP-Router-ID>:<VRF-ID>` or `<VNI>`) prepends an 8-byte discriminator to make identical prefixes (`10.10.10.0/24` in `VRF-A` vs `VRF-B`) distinct inside BGP Type-2 and Type-5 NLRI. A **Route Target (RT)** (`65100:50001` vs `65100:50002`) is a BGP Extended Community that determines which VRF RIB imports a received prefix.' },
      { term: 'Hardware FIB & Adjacency Partitioning', detail: 'On Cisco Nexus 9000 Cloud Scale ASICs, every VRF is assigned an internal hardware **VRF ID (table index)**. Every L3 lookup hashes `{VRF_ID, Dest_IP}`, ensuring a packet arriving on an SVI bound to `VRF_CORP` can never match a host route or prefix installed in `VRF_PCI` unless explicit RT route-leaking is configured.' },
      { term: 'Overlay VRF vs Underlay Default VRF', detail: 'The **default VRF** (and optional `management` VRF) carries underlay loopbacks (`10.255.0.0/24`, `10.255.1.0/24`), OSPF/IS-IS/eBGP underlay links, and NVE outer VXLAN tunnel endpoints. Tenant workloads must never reside in the default VRF when multi-tenancy is required; separating underlay from overlay eliminates route-table contamination.' }
    ],
    architectureDetails: [
      { term: 'Per-VRF vs Per-MAC-VRF RD/RT Hierarchy', title: 'Per-VRF vs Per-MAC-VRF RD/RT Hierarchy', detail: 'EVPN separates **MAC-VRF** (Layer 2 EVI per L2VNI, configured under `evpn -> vni <l2vni> l2`) from **IP-VRF** (Layer 3 tenant `vrf context`, bound to an L3VNI). Type-2 host MAC/IP routes carry **both** the L2VNI RT (to populate remote MAC tables) and the IP-VRF RT (when Symmetric IRB exports `/32` host routes into the tenant IP-VRF).' },
      { term: 'BGP Address-Family IPv4/IPv6 MVPN & EVPN Export', title: 'BGP Address-Family IPv4/IPv6 MVPN & EVPN Export', detail: 'Within `router bgp 65100 -> vrf VRF_CORP -> address-family ipv4 unicast`, the command `advertise l2vpn evpn` tells NX-OS to export local connected/static/dynamic prefixes from the tenant IPv4 table into `address-family l2vpn evpn` as **EVPN Route Type-5 (IP Prefix)** routes tagged with the VRF export RT and L3VNI.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Configuring `route-target both auto` works cleanly only when all leaves belong to the same BGP ASN (iBGP) or use identical `auto` derivation tied to the VNI. In eBGP Spine-Leaf fabrics where each Leaf uses a distinct ASN, `route-target both auto` derives mismatched `ASN:VNI` targets unless replaced with explicit `route-target both 65100:50001` or `auto` with consistent ASN policy.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Take `checkpoint pre-vrf-tenant` before deploying a new tenant VRF or altering RT import/export policies. If accidental cross-tenant prefix leakage occurs, immediately remove the offending `route-target import` line or execute `rollback running-config checkpoint pre-vrf-tenant` to flush leaked routes from BGP and hardware FIB.' },
          'Precondition & Risk: Confirm unique tenant RD/RT allocations and matching L3VNI associate-vrf bindings before provisioning tenant VRFs to avoid cross-tenant leaks or traffic drops.'
        ],
    cliConfigs: [
      {
        title: 'Multi-Tenant VRF Contexts with Distinct RD/RT and BGP EVPN Export (Simulated evidence)',
        label: 'Multi-Tenant VRF Contexts with Distinct RD/RT and BGP EVPN Export (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
vrf context VRF_CORP
  vni 50001
  rd auto
  address-family ipv4 unicast
    route-target both 65100:50001
    route-target both 65100:50001 evpn
!
vrf context VRF_PCI
  vni 50002
  rd auto
  address-family ipv4 unicast
    route-target both 65100:50002
    route-target both 65100:50002 evpn
!
router bgp 65100
  vrf VRF_CORP
    address-family ipv4 unicast
      advertise l2vpn evpn
  vrf VRF_PCI
    address-family ipv4 unicast
      advertise l2vpn evpn`
      },
      {
        title: 'Verifying Tenant VRF Separation, RDs, RTs & Per-VRF FIB Tables (Simulated evidence)',
        label: 'Verifying Tenant VRF Separation, RDs, RTs & Per-VRF FIB Tables (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show vrf VRF_CORP detail
show vrf VRF_PCI detail
show ip route vrf VRF_CORP
show ip route vrf VRF_PCI
show bgp l2vpn evpn vrf VRF_CORP
show forwarding ipv4 route vrf VRF_CORP`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show vrf VRF_CORP detail` displays `VNI: 50001`, unique `RD` (`10.255.0.11:3`), and `Import/Export VPN Route-Targets` (`65100:50001`). `show ip route vrf VRF_CORP` and `show ip route vrf VRF_PCI` independently hold `10.10.10.0/24` without cross-contamination, and `show bgp l2vpn evpn` differentiates both via distinct RDs.',
    comparisonTable: {
      title: 'Tenant VRF Control-Plane & Hardware Identifiers on NX-OS',
      headers: ['Identifier', 'Scope', 'Purpose in EVPN-VXLAN', 'Overlap Allowed Across Tenants?'],
      rows: [
        ['VRF Name & Hardware VRF ID', 'Local per Leaf', 'Partitions local RIB, ARP/ND, and ASIC FIB lookup', 'No (each VRF gets unique local ID)'],
        ['Route Distinguisher (RD)', 'Global BGP NLRI', 'Makes overlapping IP/MAC prefixes unique in BGP table', 'No (must differ per VRF or per VTEP+VRF)'],
        ['Route Target (RT)', 'BGP Extended Community', 'Controls import/export of Type-2 and Type-5 routes into VRFs', 'No (unless intentional route-leaking)'],
        ['L3VNI (`vni 50001`)', 'Fabric-wide VXLAN header', 'Identifies target tenant IP-VRF on remote VTEP decap', 'No (1:1 per tenant VRF)'],
        ['Tenant IP Prefix (`10.10.10.0/24`)', 'Inside VRF', 'Workload subnet inside tenant routing domain', 'Yes (fully isolated across VRFs)']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Remote tenant subnet exists in `show bgp l2vpn evpn` on Leaf-1, but does not appear in `show ip route vrf VRF_CORP`',
        causes: [
          'Missing `route-target import <ASN>:<L3VNI> evpn` under `vrf context VRF_CORP -> address-family ipv4 unicast` on Leaf-1.',
          'Spine Route Reflector dropped the Type-5/Type-2 route because `retain route-target all` was not configured on the RR (which has no local tenant VRFs).'
        ],
        resolution: [
          'Verify matching `route-target both 65100:50001` and `route-target both 65100:50001 evpn` on all leaves hosting `VRF_CORP`.',
          'Configure `retain route-target all` under `address-family l2vpn evpn` on Spine Route Reflectors and run `show bgp l2vpn evpn` to confirm receipt.'
        ]
      },
      {
        symptom: 'Overlapping `10.10.10.0/24` prefixes from `VRF_CORP` and `VRF_PCI` overwrite each other or fail BGP advertisement',
        causes: [
          'Administrator manually configured identical static `rd` values across both VRF contexts.',
          'Export route-map accidentally stamped the same RT onto both VRFs.'
        ],
        resolution: [
          'Configure `rd auto` (or unique `<Router-ID>:<VRF-Index>`) under every `vrf context` so NLRI keys never collide.',
          'Inspect `show bgp l2vpn evpn route-type 5` and verify each VRF uses a distinct RD and distinct RT.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Multi-Tenant VRF Isolation with Overlapping RFC 1918 Subnets',
      objectives: [
        'Deploy `VRF_CORP` (L3VNI 50001) and `VRF_PCI` (L3VNI 50002) on Leaf-1 and Leaf-2 with overlapping `10.10.10.0/24` subnets',
        'Verify RD uniqueness in BGP EVPN and complete FIB isolation in NX-OS hardware tables'
      ],
      steps: [
        'Configure `vrf context VRF_CORP` (`vni 50001`, `rd auto`, RT `65100:50001`) and `vrf context VRF_PCI` (`vni 50002`, `rd auto`, RT `65100:50002`) on Leaf-1 and Leaf-2.',
        'Enable `advertise l2vpn evpn` under `router bgp 65100` for both VRFs and verify `show bgp l2vpn evpn` shows two distinct RD entries for `10.10.10.0/24`.',
        'Confirm `ping 10.10.10.11 vrf VRF_CORP` reaches `Host-A1` while `VRF_PCI` resolves only `Host-B1` (`0050.5600.1011`).'
      ]
    },
    interviewQA: [
      { q: 'Why do multi-tenant EVPN fabrics require both a Route Distinguisher (RD) and a Route Target (RT) per VRF?', a: 'B1-B2: The RD makes overlapping customer IP addresses unique in BGP, while the RT decides which VRF receives which routes. Senior Detail: Per RFC 4364 and RFC 7432, the 8-byte RD is part of the BGP NLRI key so `10.10.10.0/24` in `VRF_CORP` and `VRF_PCI` do not overwrite each other in the BGP Loc-RIB. The RT is a BGP Extended Community that controls import/export filtering into local IP-VRFs and MAC-VRFs.', difficulty: 'Foundation' },
      { q: 'Why does `route-target both auto` break in eBGP Spine-Leaf EVPN designs where every Leaf has its own private ASN?', a: 'B1-B2: Auto-generated Route Targets embed the switch BGP ASN, so leaves with different ASNs generate mismatched targets. Senior Detail: On NX-OS, `auto` constructs RTs as `<local-BGP-ASN>:<VNI>` (for 2-byte ASNs). When Leaf-1 uses AS 65101 and Leaf-2 uses AS 65102, Leaf-1 exports `65101:50001` while Leaf-2 expects `65102:50001`, silently failing VRF import unless explicit uniform RTs (e.g., `65100:50001`) or `route-target` rewrite policies are used.', difficulty: 'Senior' },
      { q: 'What is the operational difference between `route-target both 65100:50001` and `route-target both 65100:50001 evpn` under an NX-OS `vrf context`?', a: 'B1-B2: Without the `evpn` keyword, the Route Target applies only to traditional VPNv4/VPNv6, not BGP EVPN routes. Senior Detail: In NX-OS, `route-target import/export <ASN>:<id>` governs AFI 1 / SAFI 128 (MPLS VPNv4), whereas appending `evpn` binds the RT to AFI 25 / SAFI 70 (L2VPN EVPN). Omitting the `evpn` variant causes remote EVPN Type-2 `/32` and Type-5 IP prefix routes to remain unimported in the tenant IP-VRF.', difficulty: 'Intermediate' },
      { q: 'How does `advertise l2vpn evpn` under `router bgp -> vrf <name>` interact with EVPN Route Type-2 vs Type-5?', a: 'B1-B2: `advertise l2vpn evpn` pushes the tenant VRF IP routing table into BGP EVPN as Type-5 IP Prefix routes. Senior Detail: Host `/32` MAC/IP routes (Type-2) are sourced by L2RIB from local ARP/ND snooping on SVIs and carry both L2VNI and L3VNI RTs automatically. By contrast, subnet prefixes (`/24`), static routes, and external eBGP routes in the tenant VRF RIB require `advertise l2vpn evpn` to be exported as Type-5 NLRI per RFC 9136.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco NX-OS 10.4(x) Configuring VXLAN BGP EVPN', url: REFS.nxVxlanEvpn104 },
      { label: 'RFC 4364: BGP/MPLS IP Virtual Private Networks (VRFs)', url: REFS.rfc4364 },
      { label: 'RFC 9135: Integrated Routing and Bridging (IRB) in EVPN', url: REFS.rfc9135 }
    ]
  });

  // =========================================================================
  // 2. evpn5d2b-irb-vlan-to-l2vni-mapping
  // =========================================================================
  addTopic(cisco, CAT, SUB_IRB, {
    id: 'evpn5d2b-irb-vlan-to-l2vni-mapping',
    title: 'VLAN-to-L2VNI Mapping: Per-Switch Local VLAN Significance vs Fabric-Wide 24-Bit VNID',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Master how NX-OS decouples local 12-bit 802.1Q VLAN IDs from fabric-wide 24-bit L2VNIs, enabling per-leaf VLAN reuse, clean NVE member binding, and deterministic MAC-VRF EVI control-plane synchronization.',
    tags: ['L2VNI', 'vn-segment', 'VLAN Significance', 'MAC-VRF', 'NVE', 'NX-OS'],
    overview: 'A foundational scalability breakthrough of VXLAN BGP EVPN is breaking the 4,094 global VLAN ceiling of legacy Layer 2 fabrics. On Cisco Nexus 9000 with `feature vn-segment-vlan-based`, an **802.1Q VLAN ID** (`1..4094`) is merely a **switch-local bridge-domain handle** (`vlan 10 -> vn-segment 10010`), whereas the **24-bit L2VNI** (`10010`) is the **fabric-wide broadcast-domain identifier** carried inside the VXLAN header and BGP EVPN Type-2/Type-3 NLRI. Consequently, Leaf-1 can map `vlan 10` to `vn-segment 10010` while Leaf-2 maps `vlan 210` to the exact same `vn-segment 10010`—provided both leaves bind that L2VNI under `interface nve1` and `evpn -> vni 10010 l2` with consistent EVI Route Targets.',
    keyConcepts: [
      { term: 'Local VLAN Scope vs Global L2VNI Namespace', detail: 'When an access frame tagged with `802.1Q VLAN 10` enters Leaf-1 `Eth1/1`, NX-OS strips the 802.1Q tag prior to VXLAN encapsulation and stamps **VNI 10010** into bytes 4–7 of the VXLAN header. The remote VTEP never sees `VLAN 10` on the wire; it decapsulates `VNI 10010` and maps it to whichever local VLAN holds `vn-segment 10010`.' },
      { term: 'Three-Point L2VNI Binding Chain in NX-OS', detail: 'Activating a Layer 2 segment requires three coordinated stanzas: (1) `vlan 10 -> vn-segment 10010` (data-plane BD mapping), (2) `interface nve1 -> member vni 10010` with `ingress-replication protocol bgp` or `mcast-group` (tunnel encap/decap), and (3) `evpn -> vni 10010 l2 -> rd auto -> route-target import/export auto` (BGP EVPN MAC-VRF).' },
      { term: 'Operational Caveat: VLAN Consistency on vPC Peers', detail: 'While independent leaves can technically use different local VLAN IDs for the same L2VNI, a **vPC Leaf Pair** MUST use the **exact same local VLAN ID** for `vn-segment 10010` on both Peer-1 and Peer-2 because the vPC Peer-Link carries standard 802.1Q tagged frames for orphan ports and Type-1 vPC consistency checks verify VLAN-to-VNI parity.' }
    ],
    architectureDetails: [
      { term: 'MAC-VRF RD & RT Auto-Derivation (`evpn -> vni <id> l2`)', title: 'MAC-VRF RD & RT Auto-Derivation (`evpn -> vni <id> l2`)', detail: 'Under `evpn -> vni 10010 l2`, NX-OS derives `rd auto` as `<Router-ID>:<32767 + VLAN>` (or `<Router-ID>:<VNI>` in newer releases) and `route-target auto` as `<ASN>:<L2VNI>`. Note that if local VLAN IDs differ between Leaf-1 and Leaf-2 for `vn-segment 10010`, `route-target both auto` still matches because RT `auto` hashes the **L2VNI (`10010`)**, not the local VLAN.' },
      { term: 'VLAN-Based vs Port-Based vs VLAN-Aware Bundle', title: 'VLAN-Based vs Port-Based vs VLAN-Aware Bundle', detail: 'RFC 7432 defines VLAN-Based, VLAN-Bundle, and VLAN-Aware Bundle EVPN service interfaces. Cisco NX-OS `vn-segment-vlan-based` implements the **1:1 VLAN-Based** model (`1 VLAN : 1 Bridge Domain : 1 L2VNI`) with Ethernet Tag ID `0` inside EVPN Type-2 and Type-3 NLRI.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'If `vlan 10` is mapped to `vn-segment 10010` on Leaf-1, and an operator accidentally maps `vlan 10` to `vn-segment 10020` on Leaf-2 (or uses `vlan 10` as a normal unmapped VLAN), Leaf-1 and Leaf-2 will either merge unrelated Layer 2 broadcast domains or silently drop decapsulated frames.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Before remapping `vn-segment` on an active VLAN, verify zero active MACs via `show mac address-table vlan <id>` or drain host ports. Removing/changing `vn-segment` clears the bridge-domain MAC table; capture `checkpoint pre-l2vni-map` so `rollback running-config checkpoint pre-l2vni-map` restores exact VLAN, NVE, and EVPN stanzas cleanly.' },
          'Precondition & Risk: Ensure uniform VLAN-to-vn-segment IDs across all participating leaves before attaching workloads; mismatched VNIs silently partition L2 segments.'
        ],
    cliConfigs: [
      {
        title: 'NX-OS 10.4(x) Complete 3-Point VLAN-to-L2VNI Configuration (Simulated evidence)',
        label: 'NX-OS 10.4(x) Complete 3-Point VLAN-to-L2VNI Configuration (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
feature vn-segment-vlan-based
feature nv overlay
nv overlay evpn
!
vlan 10
  name CORP_APP_V10
  vn-segment 10010
!
interface nve1
  no shutdown
  host-reachability protocol bgp
  source-interface loopback1
  member vni 10010
    ingress-replication protocol bgp
!
evpn
  vni 10010 l2
    rd auto
    route-target import auto
    route-target export auto`
      },
      {
        title: 'Validating VLAN-to-VNI Mapping, NVE Peer State & EVPN MAC-VRF (Simulated evidence)',
        label: 'Validating VLAN-to-VNI Mapping, NVE Peer State & EVPN MAC-VRF (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show vlan id 10
show vxlan
show nve vni 10010
show nve peers
show l2route evpn mac evi 10010 all
show bgp l2vpn evpn vni-id 10010`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show vxlan` maps `VLAN 10 <-> VN-Segment 10010`, `show nve vni 10010` shows `State: Up`, `Type: L2 [10010]`, `Mode: Control-Plane`, `BGP`, and `show l2route evpn mac evi 10010 all` lists local and remote host MACs learned via EVPN Type-2.',
    comparisonTable: {
      title: 'Local 802.1Q VLAN vs Fabric-Wide L2VNI Attributes',
      headers: ['Attribute', '802.1Q VLAN (Access Edge)', 'VXLAN L2VNI (Overlay Fabric)'],
      rows: [
        ['Bit Width & Scale', '12-bit (4,094 usable IDs per switch)', '24-bit (16,777,215 segments fabric-wide)'],
        ['Significance Scope', 'Switch-local (or vPC peer-pair)', 'Fabric-wide across all participating VTEPs'],
        ['Wire Presence in Underlay', 'Stripped before VXLAN encap (unless dot1q-tunnel)', 'Encoded in bytes 4–7 of RFC 7348 VXLAN header'],
        ['Control-Plane Key', 'Maps to local L2RIB BD/EVI', 'Indexed as EVI (`vni 10010 l2`) in EVPN Type-2 & Type-3'],
        ['vPC Parity Requirement', 'Must match identically on both vPC peers', 'Must match identically on both vPC peers']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Hosts in VLAN 10 on Leaf-1 cannot ping hosts in VLAN 10 on Leaf-2; `show nve vni` shows L2VNI `10010` missing or `Down`',
        causes: [
          '`member vni 10010` was omitted under `interface nve1`, or `ingress-replication` / `mcast-group` was not defined.',
          '`vlan 10` lacks `vn-segment 10010`, or `vlan 10` is `shutdown` / not active in the VLAN database.'
        ],
        resolution: [
          'Verify `show vlan id 10` shows `active` and `show vxlan` displays `10 -> 10010`.',
          'Add `member vni 10010` with `ingress-replication protocol bgp` (or multicast group) under `interface nve1` and verify `show nve vni 10010` transitions to `Up`.'
        ]
      },
      {
        symptom: '`show bgp l2vpn evpn` receives Type-2 MAC routes for VNI `10010` from Leaf-2, but `show mac address-table vlan 10` on Leaf-1 never installs them',
        causes: [
          '`evpn -> vni 10010 l2` stanza is missing on Leaf-1, so no local MAC-VRF EVI exists to import the Type-2 route.',
          'Type-2 Route Target exported by Leaf-2 (`65102:10010` via eBGP `auto`) does not match Leaf-1 import RT.'
        ],
        resolution: [
          'Configure `evpn -> vni 10010 l2` with `rd auto` and matching `route-target import/export` values on Leaf-1.',
          'Run `show bgp l2vpn evpn route-type 2` to inspect the received Extended Community RT and align import targets.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Per-Switch VLAN Decoupling with Shared L2VNI 10010',
      objectives: [
        'Map `vlan 10` on Leaf-1 and `vlan 210` on Leaf-2 to the same fabric-wide L2VNI `10010`',
        'Observe 802.1Q stripping on VXLAN encapsulation and verify EVPN Type-2/Type-3 learning'
      ],
      steps: [
        'On Leaf-1 map `vlan 10 -> vn-segment 10010`; on Leaf-2 map `vlan 210 -> vn-segment 10010`.',
        'Bind `member vni 10010` under `interface nve1` and configure `evpn -> vni 10010 l2` on both leaves.',
        'Verify with `show nve vni 10010`, `show nve peers`, and `show l2route evpn mac evi 10010 all` that hosts in VLAN 10 and VLAN 210 bridge seamlessly across L2VNI `10010`.'
      ]
    },
    interviewQA: [
      { q: 'Can Leaf-1 use VLAN 10 and Leaf-2 use VLAN 210 for the exact same L2VNI `10010` in a BGP EVPN fabric?', a: 'B1-B2: Yes, because VLAN IDs are local to each switch while the 24-bit L2VNI identifies the segment across the fabric. Senior Detail: NX-OS strips the local 802.1Q VLAN tag before VXLAN encapsulation and stamps `VNI 10010` into the header. As long as both leaves map their local VLAN to `vn-segment 10010`, bind `member vni 10010` on `nve1`, and share matching `evpn -> vni 10010 l2` RTs, L2 bridging works transparently—though uniform VLAN IDs are still strongly recommended operationally and are mandatory between vPC peers.', difficulty: 'Foundation' },
      { q: 'Why does NX-OS require both `member vni 10010` under `interface nve1` AND `vni 10010 l2` under `evpn`?', a: 'B1-B2: One setting enables the VXLAN tunnel data plane for that VNI, and the other enables the BGP EVPN control plane. Senior Detail: `interface nve1 -> member vni 10010` programs the Cloud Scale ASIC VXLAN encap/decap table and BUM replication list (Type-3 IMET / multicast). The `evpn -> vni 10010 l2` block instantiates the MAC-VRF EVI, allocates its RD, and defines the Route Targets used to import/export Type-2 MAC routes.', difficulty: 'Intermediate' },
      { q: 'What happens to an incoming 802.1Q tag on an access trunk port when Leaf-1 encapsulates Ethernet into VXLAN L2VNI `10010`?', a: 'B1-B2: The switch removes the 802.1Q VLAN tag before wrapping the frame inside VXLAN. Senior Detail: Standard RFC 7348 VXLAN encap strips the outer 4-byte 802.1Q tag (`0x8100`) mapped to the bridge domain so the inner Ethernet header carries only DMAC, SMAC, EtherType, and payload. Leaving an inner 802.1Q tag requires explicit `dot1q` tunnel/native-tag overrides; otherwise double-tagging wastes 4 bytes of MTU and breaks normal SVI decap.', difficulty: 'Senior' },
      { q: 'Why must a vPC Leaf pair never map different local VLAN numbers to the same L2VNI `10010`?', a: 'B1-B2: vPC switches share a Layer 2 Peer-Link that carries standard VLAN tags, so mismatched VLAN IDs break dual-homed traffic and fail vPC checks. Senior Detail: Traffic between a vPC orphan port and a peer, as well as vPC Peer-Link recovery flows, traverses standard 802.1Q trunks rather than VXLAN. Moreover, vPC Type-1 consistency verifies VLAN-to-vn-segment parity across both peers; any mismatch suspends the vPC port-channels.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco NX-OS 10.4(x) Configuring VXLAN BGP EVPN', url: REFS.nxVxlanEvpn104 },
      { label: 'RFC 7348: Virtual eXtensible Local Area Network (VXLAN)', url: REFS.rfc7348 },
      { label: 'RFC 8365: A Network Virtualization Overlay Solution Using EVPN', url: REFS.rfc8365 }
    ]
  });

  // =========================================================================
  // 3. evpn5d2b-irb-l3vni-associate-vrf
  // =========================================================================
  addTopic(cisco, CAT, SUB_IRB, {
    id: 'evpn5d2b-irb-l3vni-associate-vrf',
    title: 'L3VNI Transit Architecture: Transit VLAN, ip forward SVI, vni <id> & associate-vrf',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Build the Symmetric IRB routing backbone in NX-OS by binding a dedicated transit VLAN, L3 SVI with ip forward, tenant vrf context vni, and nve1 member vni associate-vrf.',
    tags: ['L3VNI', 'associate-vrf', 'ip forward', 'Transit SVI', 'Symmetric IRB', 'NX-OS'],
    overview: 'In Symmetric EVPN IRB, inter-subnet traffic crossing between VTEPs inside a tenant VRF does **not** travel inside source or destination L2VNIs; instead, it travels inside a dedicated per-tenant **Layer 3 VNI (L3VNI)** such as `50001` for `VRF_CORP`. Because Cisco Cloud Scale ASICs bind VXLAN VNIs through internal bridge-domain/VLAN structures, NX-OS requires a **transit L3 VLAN** (e.g., `vlan 3001 -> vn-segment 50001`) paired with an **L3 transit SVI** (`interface Vlan3001`) configured with `vrf member VRF_CORP` and `ip forward` (never an IP address!). That L3VNI is then linked to the tenant control plane via `vrf context VRF_CORP -> vni 50001` and to the NVE tunnel interface via `interface nve1 -> member vni 50001 associate-vrf`.',
    keyConcepts: [
      { term: 'Four-Part L3VNI Linkage in NX-OS', detail: 'Every Symmetric IRB tenant requires four tightly coupled declarations: (1) `vlan 3001 -> vn-segment 50001`, (2) `interface Vlan3001` with `vrf member VRF_CORP`, `ip forward` (and `ipv6 forward` for dual-stack), `no ip redirects`, (3) `vrf context VRF_CORP -> vni 50001`, and (4) `interface nve1 -> member vni 50001 associate-vrf`.' },
      { term: 'Why `interface Vlan3001` Has `ip forward` Without an IP Address', detail: 'The transit SVI (`Vlan3001`) never attaches to end hosts and never serves as a host gateway. Setting `ip forward` (and `ipv6 forward`) enables hardware Layer 3 routing on the SVI bridge domain without consuming an IP subnet—allowing the ASIC to bind `L3VNI 50001 <-> VRF_CORP` and rewrite Router MACs.' },
      { term: 'Zero-Host-Port Rule on Transit VLAN 3001', detail: 'The L3VNI transit VLAN (`3001`) is strictly internal to the VTEP routing pipeline. Never assign `switchport access vlan 3001` or `trunk allowed vlan 3001` to server-facing ports, and never add `evpn -> vni 50001 l2` or `ingress-replication` under `member vni 50001 associate-vrf`.' }
    ],
    architectureDetails: [
      { term: 'Ingress vs Egress ASIC Use of L3VNI', title: 'Ingress vs Egress ASIC Use of L3VNI', detail: 'On the **ingress Leaf**, after routing `Host-A1` (`VLAN 10`) in `VRF_CORP`, the adjacency points to the remote VTEP via `L3VNI 50001`; the ASIC stamps `VNI = 50001`, sets inner DMAC to the remote VTEP **Router MAC (RMAC)**, and inner SMAC to the local VTEP RMAC. On the **egress Leaf**, `nve1` decapsulates `VNI 50001`, recognizes `associate-vrf -> Vlan3001 -> VRF_CORP`, validates the inner DMAC matches its own RMAC, and performs a Layer 3 lookup inside `VRF_CORP`.' },
      { term: 'Why `associate-vrf` Suppresses BUM Replication', title: 'Why `associate-vrf` Suppresses BUM Replication', detail: 'An L2VNI requires `ingress-replication` or `mcast-group` because Layer 2 broadcasts/unknown unicast must be flooded. An L3VNI (`member vni 50001 associate-vrf`) handles **only unicast IP routing** (Type-2 `/32` and Type-5 prefixes)—no Layer 2 BUM flooding ever crosses `L3VNI 50001` (unless Tenant Routed Multicast is explicitly configured separately).' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Forgetting `ip forward` on `interface Vlan3001` (or leaving `Vlan3001` in `shutdown` state) is one of the top Symmetric IRB silent failures: BGP EVPN shows routes installed in the RIB, yet decapsulated L3VNI packets arriving at `Vlan3001` are dropped because IPv4 routing is disabled on that SVI.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Before modifying an active L3VNI or transit VLAN ID, capture `checkpoint pre-l3vni-change`. Changing `vni 50001` under `vrf context` tears down all EVPN Type-5 and Symmetric Type-2 adjacencies for that tenant; restore instantly via `rollback running-config checkpoint pre-l3vni-change`.' },
          'Precondition & Risk: Validate matching VRF context, transit VLAN SVI (`ip forward`), and `member vni ... associate-vrf` across every leaf before migrating hosts.'
        ],
    cliConfigs: [
      {
        title: 'NX-OS 10.4(x) Complete L3VNI Transit Pipeline for VRF_CORP (Simulated evidence)',
        label: 'NX-OS 10.4(x) Complete L3VNI Transit Pipeline for VRF_CORP (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
feature interface-vlan
feature vn-segment-vlan-based
feature nv overlay
nv overlay evpn
!
vlan 3001
  name L3VNI_TRANSIT_VRF_CORP
  vn-segment 50001
!
vrf context VRF_CORP
  vni 50001
  rd auto
  address-family ipv4 unicast
    route-target both 65100:50001
    route-target both 65100:50001 evpn
!
interface Vlan3001
  description Transit SVI for VRF_CORP L3VNI 50001
  no shutdown
  vrf member VRF_CORP
  ip forward
  no ip redirects
!
interface nve1
  member vni 50001 associate-vrf`
      },
      {
        title: 'Verifying L3VNI VRF Association, Transit SVI State & RMAC Adjacency (Simulated evidence)',
        label: 'Verifying L3VNI VRF Association, Transit SVI State & RMAC Adjacency (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show nve vni 50001
show interface Vlan3001
show vrf VRF_CORP detail
show ip route vrf VRF_CORP detail
show l2route evpn mac-ip all
show nve interface nve1 detail`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show nve vni 50001` reports `Type: L3 [VRF_CORP]`, `State: Up`, `Vlan: 3001`, `Router-MAC: <peer-rmac>`, and `show interface Vlan3001` shows `Vlan3001 is up, line protocol is up` with `IP Forward feature is enabled` and zero configured IPv4 subnet.',
    comparisonTable: {
      title: 'L2VNI vs L3VNI Configuration & Data-Plane Comparison',
      headers: ['Dimension', 'L2VNI (e.g., 10010)', 'L3VNI (e.g., 50001)'],
      rows: [
        ['NX-OS NVE Syntax', 'member vni 10010 -> ingress-replication / mcast-group', 'member vni 50001 associate-vrf'],
        ['EVPN Section', 'evpn -> vni 10010 l2 (RD/RT required)', 'No entry under evpn (RT/RD live under vrf context)'],
        ['Associated SVI', 'Tenant Anycast GW SVI (e.g., Vlan10, 10.10.10.1/24)', 'Unnumbered Transit SVI (e.g., Vlan3001, ip forward)'],
        ['Inner DMAC on Wire', 'Destination Host MAC (L2 bridged or Asym IRB)', 'Egress VTEP Router MAC (RMAC)'],
        ['BUM Flooding Support', 'Yes (Type-3 IMET or underlay multicast)', 'No (unicast IP routing only)']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Cross-leaf inter-subnet ping in `VRF_CORP` fails even though `show ip route vrf VRF_CORP` shows the remote `/32` or `/24` via NVE',
        causes: [
          'Missing `ip forward` (or `ipv6 forward`) on transit `interface Vlan3001`, or `Vlan3001` is administratively `shutdown`.',
          'Transit `vlan 3001` exists on Leaf-1 without `vn-segment 50001`, breaking the NVE-to-VRF hardware mapping.'
        ],
        resolution: [
          'Check `show interface Vlan3001` and ensure line protocol is `up/up` (enable `system vlan nve-overlay` or check `no autostate` / `no shutdown`) and `ip forward` is active.',
          'Verify `show nve vni 50001` shows `Type: L3 [VRF_CORP]` and `State: Up` on every leaf hosting `VRF_CORP`.'
        ]
      },
      {
        symptom: 'CLI rejects `member vni 50001 associate-vrf` under `interface nve1` or reports VNI conflict',
        causes: [
          'VNI `50001` was not declared under `vrf context VRF_CORP`, or `50001` is already bound as an L2VNI.',
          'Transit VLAN `3001` lacks `vn-segment 50001` or `interface Vlan3001` is not a member of `VRF_CORP`.'
        ],
        resolution: [
          'Confirm `vrf context VRF_CORP -> vni 50001`, `vlan 3001 -> vn-segment 50001`, and `interface Vlan3001 -> vrf member VRF_CORP` are all configured cleanly.',
          'Ensure no `evpn -> vni 50001 l2` stanza exists for the L3VNI.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Building and Breaking the L3VNI 50001 Transit SVI Pipeline',
      objectives: [
        'Provision the 4-part L3VNI 50001 binding across Leaf-1 and Leaf-2 for `VRF_CORP`',
        'Observe exact failure behavior when `ip forward` is removed from `Vlan3001` and verify recovery'
      ],
      steps: [
        'Configure `vlan 3001` (`vn-segment 50001`), `interface Vlan3001` (`vrf member VRF_CORP`, `ip forward`), `vrf context VRF_CORP` (`vni 50001`), and `interface nve1 -> member vni 50001 associate-vrf`.',
        'Verify `show nve vni 50001` is `Up` and ping from `Host-A1` (`10.10.10.11`, Leaf-1) to `Host-A5` (`10.10.20.22`, Leaf-2).',
        'Temporarily remove `ip forward` on Leaf-2 `Vlan3001`, observe traffic blackholing despite valid BGP routes, then restore `ip forward`.'
      ]
    },
    interviewQA: [
      { q: 'Why does Symmetric IRB on Cisco Nexus 9000 need a transit VLAN (`vlan 3001`) and an SVI (`Vlan3001`) with `ip forward`?', a: 'B1-B2: Nexus switches internally link every VXLAN VNI to a VLAN and an SVI so the hardware can route decapsulated tenant packets into the right VRF. Senior Detail: Cloud Scale ASICs bind NVE VNIs through bridge-domain/VLAN objects. Because L3VNI `50001` carries routed IP traffic between VTEPs, NX-OS maps `vn-segment 50001` to `vlan 3001` and uses `interface Vlan3001` (`vrf member VRF_CORP` + `ip forward`) as the unnumbered Layer 3 routing interface where RMAC decap and VRF lookup occur.', difficulty: 'Foundation' },
      { q: 'What breaks if you configure an IP address on `interface Vlan3001` or omit `ip forward`?', a: 'B1-B2: Omitting `ip forward` disables IP routing on the transit SVI and drops remote tenant traffic; adding an IP wastes a subnet and violates the transit design. Senior Detail: Without `ip forward`, NX-OS does not enable IPv4 unicast forwarding in hardware for `Vlan3001` unless an IP address is present, causing decapsulated VNI `50001` packets to drop silently on egress VTEP lookup. Configuring a dummy IP creates an unwanted connected route in `VRF_CORP` across all leaves.', difficulty: 'Intermediate' },
      { q: 'Why should an L3VNI (`50001`) NEVER be configured under `evpn -> vni 50001 l2` or given `ingress-replication`?', a: 'B1-B2: An L3VNI is only for routed unicast traffic between VTEPs, not Layer 2 bridging or broadcast flooding. Senior Detail: Putting `50001` under `evpn -> vni ... l2` or adding `ingress-replication` treats it as an L2VNI, causing Type-3 IMET route generation and L2 bridge-domain conflicts. The `associate-vrf` keyword under `nve1` explicitly instructs NX-OS to program L3VNI unicast RMAC decap and bind the VNI to the IP-VRF.', difficulty: 'Senior' },
      { q: 'Does the L3VNI transit VLAN number (`3001`) have to match across Leaf-1 and Leaf-2, or only the L3VNI (`50001`)?', a: 'B1-B2: Only the L3VNI (`50001`) must match across the fabric; the transit VLAN ID (`3001`) is switch-local, though keeping it uniform is best practice. Senior Detail: Just like L2VNI VLANs, the transit VLAN ID (`3001`) never appears inside the VXLAN header on the wire—only `VNI 50001` does. However, on a vPC pair both peers should use the exact same transit VLAN ID for operational consistency, and standardizing `3001 -> 50001` fabric-wide prevents human configuration errors.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco NX-OS 10.4(x) Configuring VXLAN BGP EVPN', url: REFS.nxVxlanEvpn104 },
      { label: 'RFC 9135: Integrated Routing and Bridging (IRB) in EVPN', url: REFS.rfc9135 }
    ]
  });

  // =========================================================================
  // 4. evpn5d2b-irb-distributed-anycast-gw
  // =========================================================================
  addTopic(cisco, CAT, SUB_IRB, {
    id: 'evpn5d2b-irb-distributed-anycast-gw',
    title: 'Distributed Anycast Gateway: anycast-gateway-mac, SVI Parity & ARP/ND Suppression Impact',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Eliminate HSRP/VRRP trombone routing by deploying identical virtual gateway IP and MAC addresses across every Leaf switch using Distributed Anycast Gateway.',
    tags: ['Anycast Gateway', 'DAG', 'fabric forwarding', 'SVI', 'EVPN', 'NX-OS'],
    overview: 'In traditional Layer 2 fabrics, FHRPs like HSRP or VRRP elect one active router pair, forcing traffic from distant racks to hair-pin across the core for Layer 3 routing. EVPN-VXLAN solves this with **Distributed Anycast Gateway (DAG)**: every Leaf switch hosting `VLAN 10` (`L2VNI 10010`) configures the **exact same SVI IP** (`10.10.10.1/24`, `2001:db8:10:10::1/64`) and shares a **fabric-wide virtual gateway MAC** (`fabric forwarding anycast-gateway-mac 0000.2222.3333`). Because every Leaf is simultaneously the active default gateway for its locally attached hosts, intra-leaf and cross-leaf routing always begins at the first-hop Leaf with zero FHRP election, zero gratuitous ARP churn during vMotion, and optimal shortest-path forwarding.',
    keyConcepts: [
      { term: 'Global Virtual MAC (`fabric forwarding anycast-gateway-mac`)', detail: 'Configured identically on every Leaf (`0000.2222.3333`), this single MAC is programmed on every SVI marked with `fabric forwarding mode anycast-gateway`. Whether `Host-A1` moves from Leaf-1 to Leaf-2 or Leaf-3, its ARP cache for `10.10.10.1` remains valid (`0000.2222.3333`) with zero timeout.' },
      { term: 'Why `anycast-gateway-mac` Is Never Exported as a Type-2 Host Route', detail: 'Every Leaf owns `0000.2222.3333` locally for `10.10.10.1`. NX-OS explicitly suppresses advertising the Anycast Gateway MAC/IP into BGP EVPN Type-2 NLRI; otherwise, remote leaves would fight over `0000.2222.3333` mobility sequences and flood gateway traffic across the fabric.' },
      { term: 'Mandatory `no ip redirects` & vPC Anycast Parity', detail: 'Always configure `no ip redirects` (and `no ipv6 redirects`) on Anycast Gateway SVIs so a Leaf never issues ICMP Redirects when routing between two subnets or forwarding toward another VTEP. On vPC pairs, both Peer-1 and Peer-2 share the identical `anycast-gateway-mac` and SVI IP.' }
    ],
    architectureDetails: [
      { term: 'ARP Request Handling for `10.10.10.1`', title: 'ARP Request Handling for `10.10.10.1`', detail: 'When `Host-A1` broadcasts an ARP Who-Has for `10.10.10.1`, Leaf-1 intercepts the request locally on `Vlan10` and replies immediately with `0000.2222.3333`. Because the local Leaf handles gateway ARP directly, `10.10.10.1` ARP frames are not flooded across VXLAN to remote VTEPs.' },
      { term: 'Interaction with Distributed ARP Suppression', title: 'Interaction with Distributed ARP Suppression', detail: 'When `suppress-arp` is enabled under `interface nve1 -> member vni 10010`, the Leaf maintains a local ARP-ND suppression cache populated by remote EVPN Type-2 `/32` routes—allowing the local Leaf to proxy-answer ARP for remote hosts (`10.10.10.13`) as well as local gateway `10.10.10.1` without flooding.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Configuring a different `fabric forwarding anycast-gateway-mac` on even a single Leaf (or omitting `fabric forwarding mode anycast-gateway` on one SVI, causing it to use its hardware burn-in BIA MAC) causes silent blackholing or ARP oscillation whenever a VM vMotions onto that Leaf.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Changing `fabric forwarding anycast-gateway-mac` globally disrupts every active Anycast SVI on the switch. Always standardize the virtual MAC in day-0 fabric automation, verify via `show fabric forwarding` before attaching hosts, and keep `checkpoint pre-dag-edit` ready for immediate rollback.' }
    ],
    cliConfigs: [
      {
        title: 'NX-OS 10.4(x) Distributed Anycast Gateway Global & SVI Configuration (Simulated evidence)',
        label: 'NX-OS 10.4(x) Distributed Anycast Gateway Global & SVI Configuration (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
feature interface-vlan
feature fabric forwarding
!
fabric forwarding anycast-gateway-mac 0000.2222.3333
!
interface Vlan10
  description VRF_CORP Subnet 10.10.10.0/24 Anycast GW
  no shutdown
  vrf member VRF_CORP
  ip address 10.10.10.1/24
  no ip redirects
  fabric forwarding mode anycast-gateway
!
interface Vlan20
  description VRF_CORP Subnet 10.10.20.0/24 Anycast GW
  no shutdown
  vrf member VRF_CORP
  ip address 10.10.20.1/24
  no ip redirects
  fabric forwarding mode anycast-gateway`
      },
      {
        title: 'Auditing Anycast Gateway MAC Parity, SVI State & Hardware Flags (Simulated evidence)',
        label: 'Auditing Anycast Gateway MAC Parity, SVI State & Hardware Flags (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show fabric forwarding
show interface Vlan10 | include "Hardware|Internet|Vlan10"
show ip interface Vlan10
show mac address-table static | include 0000.2222.3333
show system internal l2fm l2dbg macdb address 0000.2222.3333`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show fabric forwarding` outputs `Anycast Gateway MAC: 0000.2222.3333` and lists `Vlan10`, `Vlan20` with `Mode: Anycast-Gateway`, `Status: Up`. `show interface Vlan10` confirms `address is 0000.2222.3333`, and `10.10.10.1` never appears in `show bgp l2vpn evpn`.',
    comparisonTable: {
      title: 'Legacy HSRP/VRRP Gateway vs EVPN Distributed Anycast Gateway',
      headers: ['Dimension', 'Legacy HSRP / VRRP Pair', 'EVPN Distributed Anycast Gateway'],
      rows: [
        ['Active Gateway Count', '1 Active + 1 Standby per VLAN', 'Every Leaf hosting that VLAN is Active simultaneously'],
        ['First-Hop Forwarding Path', 'Trombones across Spine/Core to Active HSRP switch', 'Routed directly on the ingress Leaf (zero trombone)'],
        ['FHRP Control Traffic', 'Periodic Hello multicast every 1–3 sec per VLAN', 'Zero FHRP hellos (purely local SVI state)'],
        ['Live VM vMotion Impact', 'Traffic must still route back via distant Active HSRP', 'Seamless; local Leaf immediately serves 0000.2222.3333'],
        ['Gateway MAC Synchronization', 'Virtual MAC derived per HSRP group ID', 'Single global `anycast-gateway-mac` across all Leaves']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Hosts attached to Leaf-2 lose default gateway connectivity immediately after migrating from Leaf-1',
        causes: [
          'Leaf-2 has a mismatched `fabric forwarding anycast-gateway-mac` or omitted `fabric forwarding mode anycast-gateway` on `interface Vlan10`.',
          'Missing `vrf member VRF_CORP` or wrong subnet mask configured on Leaf-2 `interface Vlan10`.'
        ],
        resolution: [
          'Run `show fabric forwarding` on all leaves and verify identical `0000.2222.3333` MAC and `Anycast-Gateway` status on `Vlan10`.',
          'Check `show ip interface Vlan10` to confirm exact IP/mask parity (`10.10.10.1/24`) and `VRF_CORP` membership.'
        ]
      },
      {
        symptom: 'Duplicate IP or MAC flap alarms appear for `10.10.10.1` across the EVPN fabric',
        causes: [
          'One switch (often a newly inserted Border or legacy switch) configured SVI `Vlan10` with `10.10.10.1/24` WITHOUT `fabric forwarding mode anycast-gateway`.',
          'A rogue/misconfigured server or virtual appliance answered ARP for `10.10.10.1`.'
        ],
        resolution: [
          'Inspect `show bgp l2vpn evpn | include 10.10.10.1` to identify which VTEP erroneously advertised the gateway IP as a host route.',
          'Enable `fabric forwarding mode anycast-gateway` (or remove the conflicting gateway SVI) on the offending switch.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Distributed Anycast Gateway Deployment & Mismatch Fault Injection',
      objectives: [
        'Configure global `anycast-gateway-mac 0000.2222.3333` and Anycast SVIs `Vlan10`/`Vlan20` on Leaf-1 and Leaf-2',
        'Verify local ARP response for `10.10.10.1` and observe impact of omitting `fabric forwarding mode anycast-gateway`'
      ],
      steps: [
        'Configure `fabric forwarding anycast-gateway-mac 0000.2222.3333` and `interface Vlan10` (`10.10.10.1/24`, `fabric forwarding mode anycast-gateway`) on Leaf-1 and Leaf-2.',
        'Verify `show fabric forwarding` and confirm `Host-A1` on Leaf-1 and `Host-A3` on Leaf-2 both resolve `10.10.10.1` to `0000.2222.3333` locally.',
        'Remove `fabric forwarding mode anycast-gateway` on Leaf-2 `Vlan10`, observe BIA MAC leakage / vMotion disruption, then restore it.'
      ]
    },
    interviewQA: [
      { q: 'Why does Distributed Anycast Gateway eliminate trombone routing compared to HSRP/VRRP?', a: 'B1-B2: Every Leaf switch acts as the active default gateway for its own ports, so packets route immediately on the first switch. Senior Detail: With HSRP, a host on Leaf-1 must bridge L2 traffic across the fabric to whichever switch currently holds the Active HSRP role before L3 routing occurs. With EVPN DAG, every Leaf shares the identical gateway IP (`10.10.10.1/24`) and virtual MAC (`0000.2222.3333`), ensuring all Layer 3 routing begins at the ingress Leaf.', difficulty: 'Foundation' },
      { q: 'Why must `10.10.10.1` / `0000.2222.3333` NEVER be advertised as a BGP EVPN Type-2 route across the fabric?', a: 'B1-B2: Because every Leaf owns that same gateway IP and MAC locally, advertising it over BGP would cause MAC flaps across all switches. Senior Detail: NX-OS marks the `anycast-gateway-mac` as a local router-gateway identity and blocks L2RIB/BGP from exporting it as an EVPN Type-2 host route. If a switch lacks `fabric forwarding mode anycast-gateway` on an SVI sharing `10.10.10.1`, it advertises its BIA MAC/IP and breaks Anycast suppression.', difficulty: 'Intermediate' },
      { q: 'What happens if `no ip redirects` is forgotten on an Anycast Gateway SVI?', a: 'B1-B2: The switch may send unnecessary ICMP Redirect packets to hosts when routing traffic, adding CPU load and confusing host routing tables. Senior Detail: When two hosts in different subnets share the same physical Leaf or when traffic routes across an SVI, without `no ip redirects` the switch attempts ICMP Redirect punting to CPU (`copp`), which slows hardware forwarding and can leak next-hop anomalies in virtualized environments.', difficulty: 'Senior' },
      { q: 'Wait—if every Leaf shares the same SVI MAC (`0000.2222.3333`), how does an ingress Leaf rewrite the inner MAC on Symmetric IRB without confusing the egress Leaf?', a: 'B1-B2: The inner VXLAN packet between leaves uses each switch’s unique Router MAC (RMAC), not the Anycast Gateway MAC. Senior Detail: `0000.2222.3333` is strictly the host-facing Anycast SVI MAC. Once Leaf-1 routes the packet into `L3VNI 50001`, it rewrites inner SMAC to Leaf-1’s unique RMAC (`0000.1111.0011`) and inner DMAC to Leaf-2’s unique RMAC (`0000.1111.0012`). Leaf-2 only uses `0000.2222.3333` as the source MAC on the final hop onto `Host-A5`’s access port.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco NX-OS 10.4(x) Configuring VXLAN BGP EVPN', url: REFS.nxVxlanEvpn104 },
      { label: 'RFC 9135: Integrated Routing and Bridging (IRB) in EVPN', url: REFS.rfc9135 }
    ]
  });

  // =========================================================================
  // 5. evpn5d2b-irb-asymmetric-irb-mechanics
  // =========================================================================
  addTopic(cisco, CAT, SUB_IRB, {
    id: 'evpn5d2b-irb-asymmetric-irb-mechanics',
    title: 'Asymmetric IRB Mechanics: Ingress-Only Routing, Egress L2 Bridging & Full-VLAN Scaling Limits',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Analyze RFC 9135 Asymmetric IRB forwarding where routing occurs solely on the ingress Leaf and the VXLAN tunnel carries the destination L2VNI, forcing every Leaf to host every tenant VLAN.',
    tags: ['Asymmetric IRB', 'RFC 9135', 'L2VNI', 'IRB', 'Scaling', 'EVPN'],
    overview: 'Under **Asymmetric IRB** (RFC 9135), Layer 3 routing is performed **only once**—on the **ingress Leaf**. When `Host-A1` (`VLAN 10`, `10.10.10.11` on Leaf-1) sends traffic to `Host-A5` (`VLAN 20`, `10.10.20.22` on Leaf-2), Leaf-1 routes the packet from `Vlan10` to `Vlan20` locally, resolves `10.10.20.22` via an EVPN Type-2 route carrying **destination L2VNI `10020`** and `Host-A5`’s MAC, rewrites the inner MACs to `{SMAC = 0000.2222.3333, DMAC = Host-A5 MAC}`, and encapsulates the packet inside **L2VNI `10020`**. Leaf-2 receives `VNI 10020` and merely **Layer 2 bridges** it out `Eth1/2`—requiring zero L3 lookup on egress. Because return traffic from `Host-A5` travels back inside `L2VNI 10010` (different VNI in each direction, hence *asymmetric*), **every Leaf must instantiate every tenant VLAN and L2VNI (`10` AND `20`)**, even if Leaf-1 has zero local hosts in VLAN 20.',
    keyConcepts: [
      { term: 'Asymmetric VNI Flow (`L2VNI 10020` Forward / `L2VNI 10010` Return)', detail: 'Forward traffic from `VLAN 10 -> VLAN 20` is encapsulated on Leaf-1 directly into the **egress L2VNI `10020`**. Return traffic from `VLAN 20 -> VLAN 10` is routed on Leaf-2 and encapsulated into **L2VNI `10010`**. No L3VNI (`50001`) is used on the wire.' },
      { term: 'Why Every Leaf Must Configure All Tenant VLANs & L2VNIs', detail: 'To route `Host-A1 -> Host-A5` on ingress, Leaf-1 MUST own `interface Vlan20`, `vlan 20 -> vn-segment 10020`, `member vni 10020`, and `evpn -> vni 10020 l2`—even if zero servers in VLAN 20 sit on Leaf-1. Without VLAN 20 configured locally, Leaf-1 cannot import `Host-A5`’s Type-2 route into `L2VNI 10020`.' },
      { term: 'ARP/MAC Table Explosion on Large Multi-Tenant Fabrics', detail: 'Because every Leaf must stretch every tenant VLAN/L2VNI and import every remote Type-2 MAC/IP across all subnets, hardware MAC tables, ARP tables, and Type-3 IMET replication lists scale linearly with total fabric endpoints rather than locally attached subnets.' }
    ],
    architectureDetails: [
      { term: 'Ingress Lookup & Inner MAC Rewrite on Asymmetric IRB', title: 'Ingress Lookup & Inner MAC Rewrite on Asymmetric IRB', detail: 'On Leaf-1, `Host-A1` sends `{SMAC: Host-A1, DMAC: 0000.2222.3333, SIP: 10.10.10.11, DIP: 10.10.20.22}`. Leaf-1 routes from `Vlan10` to `Vlan20` (`VRF_CORP`), looks up `10.10.20.22` in `Vlan20` adjacency (`Host-A5 MAC = 0050.5600.0022` learned via Type-2 `L2VNI 10020`), rewrites inner Ethernet to `{SMAC: 0000.2222.3333, DMAC: 0050.5600.0022}`, and encapsulates into `VNI 10020` toward `10.255.1.12`.' },
      { term: 'Egress Bridging & Silent-Host Limitation', title: 'Egress Bridging & Silent-Host Limitation', detail: 'Leaf-2 decapsulates `VNI 10020`, checks its L2 MAC table for `VLAN 20`, and bridges out `Eth1/2`. However, if `Host-A5` is a **silent host** whose `/32` Type-2 is absent, Leaf-1 only sees the `/24` subnet `10.10.20.0/24` as directly connected on `Vlan20` and must flood an ARP request over `L2VNI 10020` across all VTEPs—requiring Type-3 BUM replication across every Leaf.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Cisco Nexus 9000 BGP EVPN defaults to and strongly standardizes on **Symmetric IRB** (`L3VNI`). Attempting to mix Asymmetric IRB assumptions (omitting L3VNI while leaving VLAN 20 off Leaf-1) causes immediate ingress routing failure (`no route` or local ARP drop) because Leaf-1 lacks the destination L2VNI.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Never deploy Asymmetric IRB in a multi-tenant Nexus 9000 fabric unless hardware/legacy constraints mandate pure L2VNI stretch everywhere; migrating Asymmetric to Symmetric requires provisioning `L3VNI` (`vrf context vni`, transit SVI `ip forward`, `associate-vrf`) across all leaves first, backed by `checkpoint pre-irb-mode`.' }
    ],
    cliConfigs: [
      {
        title: 'Asymmetric IRB Footprint Requirement: Both VLAN 10 & VLAN 20 Must Exist on Leaf-1 (Simulated evidence)',
        label: 'Asymmetric IRB Footprint Requirement: Both VLAN 10 & VLAN 20 Must Exist on Leaf-1 (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Under Asymmetric IRB, Leaf-1 MUST define VLAN 20 + L2VNI 10020 even with zero local VLAN 20 ports!
vlan 10
  vn-segment 10010
vlan 20
  vn-segment 10020
!
interface Vlan10
  no shutdown
  vrf member VRF_CORP
  ip address 10.10.10.1/24
  fabric forwarding mode anycast-gateway
interface Vlan20
  no shutdown
  vrf member VRF_CORP
  ip address 10.10.20.1/24
  fabric forwarding mode anycast-gateway
!
interface nve1
  member vni 10010
    ingress-replication protocol bgp
  member vni 10020
    ingress-replication protocol bgp`
      },
      {
        title: 'Inspecting Asymmetric IRB L2VNI Adjacency & MAC/ARP Table Scale Impact (Simulated evidence)',
        label: 'Inspecting Asymmetric IRB L2VNI Adjacency & MAC/ARP Table Scale Impact (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show bgp l2vpn evpn route-type 2
show ip arp vrf VRF_CORP
show mac address-table vlan 20
show l2route evpn mac evi 10020 all
show hardware capacity forwarding`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show mac address-table vlan 20` on Leaf-1 contains remote `Host-A5` (`0050.5600.0022`) pointing to `nve1(10.255.1.12)` via `L2VNI 10020` despite zero physical ports in VLAN 20, and `show hardware capacity forwarding` reflects every tenant MAC across every Leaf.',
    comparisonTable: {
      title: 'Asymmetric IRB Forwarding Mechanics & Scaling Trade-Offs',
      headers: ['Forwarding Stage', 'Asymmetric IRB Behavior', 'Operational Consequence'],
      rows: [
        ['Ingress Leaf Lookup', 'L2VNI -> Route in VRF -> Egress L2VNI (`10020`)', 'Ingress Leaf must hold destination VLAN & L2VNI'],
        ['VNI Carried on Wire', 'Destination L2VNI (`10020` fwd / `10010` rev)', 'Different VNI in each direction; no L3VNI required'],
        ['Inner MAC on Wire', 'SMAC = Anycast GW MAC, DMAC = Remote Host MAC', 'Egress Leaf sees normal L2 bridged frame'],
        ['Egress Leaf Lookup', 'L2 MAC lookup only in `VNI 10020` (no L3 lookup)', 'Simpler egress pipeline, zero egress VRF lookup'],
        ['Per-Leaf VLAN Scale', 'All tenant VLANs/VNIs stretched to every Leaf', 'High MAC/ARP/IMET table consumption fabric-wide']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Leaf-1 drops traffic from `Host-A1` (`VLAN 10`) destined to `Host-A5` (`10.10.20.22`) in an Asymmetric IRB design',
        causes: [
          'Engineer omitted `vlan 20`, `interface Vlan20`, or `evpn -> vni 10020 l2` on Leaf-1 because no VLAN 20 servers live on Leaf-1.',
          'Leaf-1 has `Vlan20` defined but forgot `member vni 10020` on `interface nve1`, preventing VXLAN encap.'
        ],
        resolution: [
          'Provision `vlan 20 -> vn-segment 10020`, `interface Vlan20`, `nve1 member vni 10020`, and `evpn -> vni 10020 l2` on Leaf-1 (or switch the fabric to Symmetric IRB with L3VNI `50001`).',
          'Verify `show ip arp vrf VRF_CORP` resolves `10.10.20.22` via `Vlan20` and `show l2route evpn mac evi 10020 all` shows `10.255.1.12`.'
        ]
      },
      {
        symptom: 'Hardware MAC table utilization alerts trigger on small access leaves despite few locally attached servers',
        causes: [
          'Asymmetric IRB forces every Leaf to instantiate every tenant VLAN and import every remote host MAC across all subnets.',
          'Unnecessary `evpn -> vni <id> l2` configurations stretch unused subnets to every leaf.'
        ],
        resolution: [
          'Audit `show hardware capacity forwarding` and `show mac address-table count` across leaves.',
          'Migrate to **Symmetric IRB** with per-tenant `L3VNI` so leaves only instantiate L2VNIs for locally attached VLANs.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Tracing Asymmetric IRB L2VNI Stretch & Egress Bridging',
      objectives: [
        'Observe why Asymmetric IRB requires `VLAN 20` and `L2VNI 10020` on Leaf-1 even when `Host-A5` lives solely on Leaf-2',
        'Verify the asymmetric VNI pair (`10020` forward, `10010` reverse) and Anycast GW inner SMAC rewrite'
      ],
      steps: [
        'Provision `VLAN 10` (`10010`) and `VLAN 20` (`10020`) with Anycast SVIs on both Leaf-1 and Leaf-2 without an L3VNI.',
        'Send traffic from `Host-A1` (`10.10.10.11`, Leaf-1) to `Host-A5` (`10.10.20.22`, Leaf-2) and inspect `show l2route evpn mac-ip all` on Leaf-1.',
        'Verify forward encapsulation uses `VNI 10020` with inner `{SMAC: 0000.2222.3333, DMAC: Host-A5}` while return traffic uses `VNI 10010`.'
      ]
    },
    interviewQA: [
      { q: 'Why is Asymmetric IRB called "asymmetric"?', a: 'B1-B2: Because forward and return packets between two subnets travel inside different VXLAN VNIs and undergo routing on only one switch. Senior Detail: Per RFC 9135, Leaf-1 routes `VLAN 10 -> VLAN 20` on ingress and encapsulates into destination `L2VNI 10020`; Leaf-2 merely L2-bridges `10020` to `Host-A5`. Return traffic is routed on Leaf-2 and sent back inside `L2VNI 10010`—making both the VNI and lookup pipeline asymmetric.', difficulty: 'Foundation' },
      { q: 'What is the single biggest scaling penalty of Asymmetric IRB in a large enterprise data center?', a: 'B1-B2: Every Leaf switch must configure every tenant VLAN and learn every remote host MAC across the whole fabric. Senior Detail: Because ingress routing must reach the egress L2VNI directly, Leaf-1 cannot route to `VLAN 20` unless `VLAN 20`, its SVI, its `nve1` member VNI, and its EVPN MAC-VRF exist on Leaf-1. That forces every Leaf to consume hardware MAC/ARP/IMET scale for subnets with zero local ports.', difficulty: 'Intermediate' },
      { q: 'In Asymmetric IRB, what are the inner Ethernet SMAC and DMAC inside the VXLAN packet crossing the Spine?', a: 'B1-B2: The inner source MAC is the Anycast Gateway MAC and the inner destination MAC is the target host MAC. Senior Detail: Because Leaf-1 already completed the Layer 3 hop from `Vlan10` to `Vlan20`, it performs standard SVI ARP adjacency rewrite (`SMAC = 0000.2222.3333`, `DMAC = 0050.5600.0022`) before encapsulating into `L2VNI 10020`. Leaf-2 needs no Router MAC (RMAC) lookup at all.', difficulty: 'Senior' },
      { q: 'How does Asymmetric IRB behave when `Host-A5` (`10.10.20.22`) is a silent host with no Type-2 route in BGP EVPN?', a: 'B1-B2: Leaf-1 must flood an ARP request over `L2VNI 10020` to all leaves that participate in VLAN 20. Senior Detail: Because `10.10.20.0/24` is a directly connected SVI on Leaf-1, an unresolved host IP triggers ARP gleaning out of `Vlan20`, which floods via Type-3 IMET (or multicast) across `L2VNI 10020` to every Leaf—a major reason Symmetric IRB with Type-5 `/24` routing is preferred at scale.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'RFC 9135: Integrated Routing and Bridging (IRB) in EVPN', url: REFS.rfc9135 },
      { label: 'Cisco NX-OS 10.4(x) Configuring VXLAN BGP EVPN', url: REFS.nxVxlanEvpn104 }
    ]
  });

  // =========================================================================
  // 6. evpn5d2b-irb-symmetric-irb-mechanics
  // =========================================================================
  addTopic(cisco, CAT, SUB_IRB, {
    id: 'evpn5d2b-irb-symmetric-irb-mechanics',
    title: 'Symmetric IRB Mechanics: Dual L3 Lookup (L2VNI -> L3VNI -> L2VNI), RMAC Rewrite & Localized VLANs',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Master the production Cisco Nexus 9000 EVPN standard: Symmetric IRB dual Layer 3 lookup, Router MAC Extended Community binding, and localized per-leaf VLAN provisioning.',
    tags: ['Symmetric IRB', 'L3VNI', 'RMAC', 'RFC 9135', 'Type-2', 'Type-5'],
    overview: '**Symmetric IRB** (RFC 9135) is the production standard for Cisco Nexus 9000 EVPN-VXLAN fabrics. Both forward and return inter-subnet flows use the **exact same per-tenant L3VNI** (`50001` for `VRF_CORP`) on the wire and undergo **two Layer 3 lookups**: first on the **ingress Leaf** (routing from ingress `L2VNI 10010` into `L3VNI 50001`), and second on the **egress Leaf** (routing from `L3VNI 50001` into egress `L2VNI 10020`). Because Leaf-1 only needs to know the remote `/32` (Type-2) or `/24` (Type-5) prefix, Leaf-2’s **VTEP IP**, Leaf-2’s **Router MAC (RMAC)**, and the shared **L3VNI `50001`**, Leaf-1 does **not** need `VLAN 20` or `L2VNI 10020` configured locally at all—shrinking hardware MAC/ARP/IMET tables dramatically.',
    keyConcepts: [
      { term: 'Dual L3 Pipeline: L2VNI -> L3VNI -> L2VNI', detail: 'Ingress Leaf-1 receives `VLAN 10` (`L2VNI 10010`), decrements TTL, rewrites inner MACs to `{SMAC: Leaf-1 RMAC, DMAC: Leaf-2 RMAC}`, and encapsulates into `L3VNI 50001`. Egress Leaf-2 decapsulates `L3VNI 50001`, verifies inner DMAC equals its own RMAC, performs a second L3 lookup in `VRF_CORP`, decrements TTL again, rewrites inner MACs to `{SMAC: 0000.2222.3333, DMAC: Host-A5 MAC}`, and bridges out `VLAN 20` (`L2VNI 10020`).' },
      { term: 'Router MAC (RMAC) Extended Community (Type 0x0603)', detail: 'Every Type-2 host route (with an IP and L3VNI RT) and every Type-5 IP Prefix route carries the advertising VTEP’s system MAC inside the **EVPN Router’s MAC Extended Community** (`0000.1111.0012` for Leaf-2). Leaf-1 installs that RMAC into its hardware adjacency table for `L3VNI 50001`.' },
      { term: 'Why Type-2 Host Routes Carry Two RTs & Two Labels', detail: 'When Leaf-2 learns `Host-A5` (`10.10.20.22` / `0050.5600.0022`) on `Vlan20`, NX-OS exports a **Type-2 MAC/IP** route containing **Label 1 = L2VNI `10020`**, **Label 2 = L3VNI `50001`**, **RT `65100:10020`** (MAC-VRF), and **RT `65100:50001`** (IP-VRF) plus the **RMAC** community. Leaf-1 rejects `10020` if VLAN 20 is absent locally, yet imports the `/32` into `VRF_CORP` via `65100:50001`.' }
    ],
    architectureDetails: [
      { term: 'Localized VLAN Footprint & Selective VNI Instantiation', title: 'Localized VLAN Footprint & Selective VNI Instantiation', detail: 'Under Symmetric IRB, `VLAN 10` (`10010`) exists only on leaves with VLAN 10 servers (e.g., Leaf-1), and `VLAN 20` (`10020`) exists only on leaves with VLAN 20 servers (e.g., Leaf-2). Only the tenant `VRF_CORP` and `L3VNI 50001` are shared across participating leaves—cutting MAC, ARP, and BUM flooding blast radius by an order of magnitude.' },
      { term: 'TTL Behavior in Symmetric vs Asymmetric IRB', title: 'TTL Behavior in Symmetric vs Asymmetric IRB', detail: 'Because Symmetric IRB executes **two** Layer 3 routing hops (ingress Leaf + egress Leaf), the inner IP packet’s **TTL is decremented by 2** (unlike Asymmetric IRB, which decrements inner TTL by 1). The outer VXLAN IP header TTL is independent (typically 255 -> 254 across each Spine hop).' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'On eBGP fabrics or multi-hop topologies, if a Spine Route Reflector or border speaker rewrites BGP `next-hop` to itself without `next-hop-unchanged` (or strips the RMAC Extended Community), Leaf-1 encapsulates `L3VNI 50001` toward the wrong VTEP IP or wrong RMAC, causing egress RMAC mismatch drops.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Verify `show nve interface nve1 detail` RMAC and `show bgp l2vpn evpn` Label-2 / RMAC attributes before cutting over any tenant VRF. Always capture `checkpoint pre-sym-irb` before editing `vrf context` or `nve1` `associate-vrf` bindings so a single `rollback running-config checkpoint pre-sym-irb` restores forwarding.' },
          'Precondition & Risk: Both ingress and egress VTEPs must have the tenant L3VNI, matching RT import/export, and valid Router-MACs; otherwise Symmetric IRB drops return or forward traffic.'
        ],
    cliConfigs: [
      {
        title: 'Symmetric IRB Leaf-1 vs Leaf-2 Localized VLAN Config (Shared VRF_CORP / L3VNI 50001) (Simulated evidence)',
        label: 'Symmetric IRB Leaf-1 vs Leaf-2 Localized VLAN Config (Shared VRF_CORP / L3VNI 50001) (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! === Leaf-1 ONLY hosts VLAN 10 (L2VNI 10010) + Shared VRF_CORP (L3VNI 50001) ===
vlan 10
  vn-segment 10010
vlan 3001
  vn-segment 50001
interface Vlan10
  vrf member VRF_CORP
  ip address 10.10.10.1/24
  fabric forwarding mode anycast-gateway
interface Vlan3001
  vrf member VRF_CORP
  ip forward
interface nve1
  member vni 10010
    ingress-replication protocol bgp
  member vni 50001 associate-vrf
! === Leaf-2 ONLY hosts VLAN 20 (L2VNI 10020) + Shared VRF_CORP (L3VNI 50001) ===
! Leaf-2 does NOT configure VLAN 10 or L2VNI 10010!`
      },
      {
        title: 'Inspecting Dual Labels, RMAC Extended Community & L3VNI Adjacency (Simulated evidence)',
        label: 'Inspecting Dual Labels, RMAC Extended Community & L3VNI Adjacency (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show bgp l2vpn evpn 10.10.20.22
show ip route 10.10.20.22 vrf VRF_CORP detail
show forwarding ipv4 adjacency vrf VRF_CORP
show nve peers
show nve vni 50001`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show bgp l2vpn evpn 10.10.20.22` on Leaf-1 shows `Label: 10020, 50001`, `Router MAC: 0000.1111.0012`, `RT: 65100:10020 65100:50001`, and `show ip route 10.10.20.22 vrf VRF_CORP detail` installs the `/32` via `10.255.1.12%default, segid: 50001, tunnelid: 0xaff010c, encap: VXLAN` despite `VLAN 20` not existing on Leaf-1.',
    comparisonTable: {
      title: 'Symmetric IRB Step-by-Step Pipeline: Ingress Leaf-1 vs Egress Leaf-2',
      headers: ['Pipeline Stage', 'Ingress Leaf-1 (`10.255.1.11`)', 'Egress Leaf-2 (`10.255.1.12`)'],
      rows: [
        ['Input Encapsulation', '802.1Q VLAN 10 on `Eth1/1`', 'VXLAN UDP/4789, `VNI = 50001` on `nve1`'],
        ['L3 Lookup VRF', '`VRF_CORP` (`L3VNI 50001`)', '`VRF_CORP` (`Vlan3001 -> ip forward`)'],
        ['Inner DMAC Check', 'Matches Anycast GW `0000.2222.3333`', 'Matches Leaf-2 RMAC `0000.1111.0012`'],
        ['Inner MAC Rewrite', 'SMAC=`0000.1111.0011`, DMAC=`0000.1111.0012`', 'SMAC=`0000.2222.3333`, DMAC=`0050.5600.0022`'],
        ['Output Action', 'Encap `L3VNI 50001` to `10.255.1.12`', 'Forward out `Eth1/2` in `VLAN 20` (`L2VNI 10020`)']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Leaf-1 receives EVPN Type-2 for `10.10.20.22` with `Label: 10020, 50001` in BGP, but `show ip route vrf VRF_CORP` shows no `/32` route',
        causes: [
          'Leaf-1 lacks `route-target import 65100:50001 evpn` under `vrf context VRF_CORP`, or `vni 50001` is mismatched.',
          'Spine RR or eBGP policy stripped Extended Communities (`send-community extended` missing), dropping `65100:50001` and `RMAC`.'
        ],
        resolution: [
          'Verify `show bgp l2vpn evpn 10.10.20.22` includes `Extended Community: RT:65100:50001 ENCAP:8 Router MAC:0000.1111.0012`.',
          'Ensure matching `route-target both 65100:50001 evpn` on all leaves and `send-community extended` on all BGP EVPN peers.'
        ]
      },
      {
        symptom: 'Leaf-1 encapsulates `L3VNI 50001` packets toward Leaf-2, but Leaf-2 drops them on decapsulation',
        causes: [
          'Leaf-2 transit SVI `Vlan3001` is missing `ip forward` or is `shutdown`.',
          'RMAC mismatch caused by stale BGP update after Leaf-2 vPC/system MAC change or missing `member vni 50001 associate-vrf`.'
        ],
        resolution: [
          'Confirm `show nve vni 50001` on Leaf-2 shows `State: Up` and `Type: L3 [VRF_CORP]`, and `show interface Vlan3001` shows `up/up` with `ip forward`.',
          'Compare `show nve peers` RMAC on Leaf-1 against `show nve interface nve1 detail` Router MAC on Leaf-2.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Symmetric IRB with Disjoint Leaf VLAN Footprints',
      objectives: [
        'Deploy `VLAN 10` (`10010`) strictly on Leaf-1 and `VLAN 20` (`10020`) strictly on Leaf-2 while sharing `VRF_CORP` (`L3VNI 50001`)',
        'Trace the dual L3 lookup, RMAC inner rewrite, and TTL=TTL-2 behavior across Leaf-1 and Leaf-2'
      ],
      steps: [
        'Remove `VLAN 20` from Leaf-1 and `VLAN 10` from Leaf-2, keeping `VRF_CORP` and `L3VNI 50001` active on both.',
        'Verify on Leaf-1 that `show vlan` has no VLAN 20, yet `show ip route vrf VRF_CORP` learns `10.10.20.22/32` (Type-2) and `10.10.20.0/24` (Type-5) via `segid: 50001`.',
        'Ping from `Host-A1` to `Host-A5` and verify `ttl` decrements by 2 (`64 -> 62` on Linux hosts) and `show nve peers` records Leaf-2 RMAC.'
      ]
    },
    interviewQA: [
      { q: 'Why does Symmetric IRB scale dramatically better than Asymmetric IRB across multi-leaf fabrics?', a: 'B1-B2: Leaves only need the VLANs and L2VNIs for hosts directly attached to them, rather than stretching every tenant VLAN everywhere. Senior Detail: In Symmetric IRB, Leaf-1 routes `Host-A1` into `L3VNI 50001` toward Leaf-2’s RMAC using only `VRF_CORP` and `L3VNI 50001`. Leaf-1 never instantiates `VLAN 20` or imports `L2VNI 10020` MACs, keeping hardware MAC tables and Type-3 IMET replication strictly scoped to local leaf attachments.', difficulty: 'Foundation' },
      { q: 'What are the two labels inside a Symmetric IRB EVPN Type-2 MAC/IP advertisement, and which VTEP uses each?', a: 'B1-B2: Label 1 is the L2VNI (`10020`) for bridging, and Label 2 is the L3VNI (`50001`) for routing. Senior Detail: Leaves that locally host `VLAN 20` import the route via the L2VNI RT (`65100:10020`) and program `Label 1 = 10020` in their L2 MAC table (`nve1`). Leaves that only host `VRF_CORP` (not `VLAN 20`) import the `/32` IP via the L3VNI RT (`65100:50001`) and program `Label 2 = 50001` plus the egress RMAC in their IP-VRF FIB.', difficulty: 'Intermediate' },
      { q: 'Why does inner IP TTL decrement by 2 in cross-leaf Symmetric IRB traffic?', a: 'B1-B2: Because the packet is routed twice—once by the ingress Leaf and once by the egress Leaf. Senior Detail: On ingress Leaf-1, routing from `Vlan10` into `L3VNI 50001` decrements inner TTL by 1 (`64 -> 63`). On egress Leaf-2, decapsulating `L3VNI 50001` and routing from `Vlan3001` out `Vlan20` performs a second L3 hop, decrementing inner TTL again (`63 -> 62`).', difficulty: 'Senior' },
      { q: 'What happens in Symmetric IRB if Leaf-1 receives a Type-2 `/32` route from Leaf-2 that is missing the Router MAC (RMAC) Extended Community?', a: 'B1-B2: Leaf-1 cannot build a valid L3VNI encapsulation adjacency to Leaf-2, so cross-leaf routing to that host fails. Senior Detail: Under RFC 9135 Symmetric IRB, L3VNI packets carry inner Ethernet frames addressed to the egress VTEP’s RMAC so the egress ASIC recognizes the frame as destined for L3 decapsulation. Without the RMAC Extended Community (Type `0x0603`) or static peer RMAC resolution, the L3VNI next-hop stays unresolved in FIB.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'RFC 9135: Integrated Routing and Bridging (IRB) in EVPN', url: REFS.rfc9135 },
      { label: 'Cisco NX-OS 10.4(x) Configuring VXLAN BGP EVPN', url: REFS.nxVxlanEvpn104 }
    ]
  });

  // =========================================================================
  // 7. evpn5d2b-irb-sym-vs-asym-head-to-head
  // =========================================================================
  addTopic(cisco, CAT, SUB_IRB, {
    id: 'evpn5d2b-irb-sym-vs-asym-head-to-head',
    title: 'Symmetric vs Asymmetric IRB Head-to-Head: Identical Flow, VLAN/VNI Footprint & ASIC Lookups',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Compare Symmetric and Asymmetric IRB side-by-side on the exact same Leaf-1 -> Spine -> Leaf-2 topology (`Host-A1` in VLAN 10 to `Host-A5` in VLAN 20) to verify per-leaf VLAN footprint, VNI selection, and failure modes.',
    tags: ['Symmetric IRB', 'Asymmetric IRB', 'Head-to-Head', 'L2VNI', 'L3VNI', 'RFC 9135'],
    overview: 'To lock in the architectural contrast between **Asymmetric IRB** and **Symmetric IRB**, analyze the exact same packet flow: `Host-A1` (`10.10.10.11`, `VLAN 10`, attached to **Leaf-1**) sending TCP traffic to `Host-A5` (`10.10.20.22`, `VLAN 20`, attached to **Leaf-2**) inside `VRF_CORP`, with **Leaf-3** hosting only `VLAN 30` (`10.10.30.0/24`) in `VRF_CORP`. Under **Asymmetric IRB**, Leaf-1, Leaf-2, **and Leaf-3** must all configure `VLAN 10`, `VLAN 20`, and `VLAN 30` plus all three L2VNIs (`10010`, `10020`, `10030`) and import every MAC fabric-wide; the wire carries `VNI 10020` forward and `VNI 10010` reverse. Under **Symmetric IRB**, Leaf-1 holds **only** `VLAN 10` (`10010`), Leaf-2 holds **only** `VLAN 20` (`10020`), Leaf-3 holds **only** `VLAN 30` (`10030`), all three share `L3VNI 50001`, and both forward and reverse directions traverse the wire inside `VNI 50001`.',
    keyConcepts: [
      { term: 'Per-Leaf Provisioning Footprint Matrix', detail: 'In a 64-leaf fabric with 500 tenant subnets, **Asymmetric IRB** forces `64 x 500 = 32,000` SVI/VLAN/L2VNI instances even if each leaf only hosts 10 subnets. **Symmetric IRB** needs `64 x 10 = 640` L2VNI instances plus `64` L3VNI instances—a **45x reduction** in control-plane and hardware bridge-domain state.' },
      { term: 'Head-to-Head Wire & Inner Header Comparison (`Host-A1 -> Host-A5`)', detail: 'Under **Asymmetric IRB**: Outer VNI = `10020`, Inner SMAC = `0000.2222.3333` (Anycast GW), Inner DMAC = `0050.5600.0022` (`Host-A5`), Inner TTL = `63`. Under **Symmetric IRB**: Outer VNI = `50001`, Inner SMAC = `0000.1111.0011` (Leaf-1 RMAC), Inner DMAC = `0000.1111.0012` (Leaf-2 RMAC), Inner TTL = `63` on wire -> `62` on egress.' },
      { term: 'Silent-Host Reachability & Type-5 Subnet Routing', detail: 'Asymmetric IRB relies on every SVI being directly connected everywhere, forcing L2VNI ARP flooding for silent hosts. Symmetric IRB advertises `/24` subnets via **EVPN Type-5** routes over `L3VNI 50001`, allowing Leaf-1 to route toward Leaf-2 even before `Host-A5` has ever sent a packet, letting Leaf-2 glean ARP locally (detailed in `Packet Walk #19`).' }
    ],
    architectureDetails: [
      { term: 'Symmetric Trace Preview (Cross-Ref Packet Walk #10)', title: 'Symmetric Trace Preview (Cross-Ref Packet Walk #10)', detail: 'In `Packet Walk #10`, Leaf-1 routes `VLAN 10 -> L3VNI 50001` using Leaf-2’s RMAC (`0000.1111.0012`), Spine-1/Spine-2 ECMP-switch the outer IP (`10.255.1.11 -> 10.255.1.12`) untouched, and Leaf-2 performs a second L3 lookup in `VRF_CORP` (`Vlan3001 -> Vlan20`) to reach `Host-A5`. Return traffic (`Host-A5 -> Host-A1`) mirrors the exact same `L3VNI 50001` path.' },
      { term: 'Asymmetric Trace Preview (Cross-Ref Packet Walk #11)', title: 'Asymmetric Trace Preview (Cross-Ref Packet Walk #11)', detail: 'In `Packet Walk #11`, Leaf-1 routes `Vlan10 -> Vlan20` locally, rewrites inner SMAC to `0000.2222.3333` and DMAC to `0050.5600.0022`, and encapsulates into `L2VNI 10020`. Leaf-2 skips L3 routing completely and L2-bridges `VNI 10020` out `Eth1/2`. Return traffic uses `L2VNI 10010` instead of `10020`.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never mix Asymmetric and Symmetric IRB for the same tenant VRF across leaves (e.g., Leaf-1 without `L3VNI 50001` trying Asymmetric `L2VNI 10020` while Leaf-2 expects Symmetric `L3VNI 50001`). Inconsistent IRB modes cause one-way routing or dropped Type-2 imports.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Standardize 100% of Nexus 9000 deployments on **Symmetric IRB** (`L3VNI` + `associate-vrf`) from Day 0; if auditing a legacy Asymmetric migration, maintain `checkpoint pre-irb-audit` and cut over leaf pairs per VRF during a controlled window.' },
          'Rollback: If migrating a test tenant between Asymmetric and Symmetric IRB causes forwarding loss, restore the pre-change NVE/VRF checkpoint immediately and re-verify L2VNI presence.'
        ],
    cliConfigs: [
      {
        title: 'Head-to-Head Audit: Checking Active L2VNIs vs L3VNIs Per Leaf (Simulated evidence)',
        label: 'Head-to-Head Audit: Checking Active L2VNIs vs L3VNIs Per Leaf (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Verify which VLANs/VNIs are actually instantiated on Leaf-1 vs Leaf-2
show nve vni
show vxlan
show fabric forwarding
show mac address-table count
show ip arp summary vrf VRF_CORP`
      },
      {
        title: 'Comparing Type-2 / Type-5 Route Selection Under Symmetric IRB on Leaf-1 (Simulated evidence)',
        label: 'Comparing Type-2 / Type-5 Route Selection Under Symmetric IRB on Leaf-1 (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show bgp l2vpn evpn vrf VRF_CORP
show ip route vrf VRF_CORP
show forwarding ipv4 route 10.10.20.22 vrf VRF_CORP
show forwarding ipv4 route 10.10.20.0/24 vrf VRF_CORP`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): Under Symmetric IRB, Leaf-1 `show nve vni` lists only `10010` (`L2`) and `50001` (`L3 [VRF_CORP]`)—zero `10020`—yet `show ip route vrf VRF_CORP` holds both `10.10.20.22/32` (Type-2 via `50001`) and `10.10.20.0/24` (Type-5 via `50001`).',
    comparisonTable: {
      title: 'Symmetric IRB vs Asymmetric IRB Head-to-Head (`Host-A1` VLAN 10 -> `Host-A5` VLAN 20)',
      headers: ['Attribute', 'Asymmetric IRB', 'Symmetric IRB (NX-OS Standard)'],
      rows: [
        ['VLANs Required on Leaf-1', 'VLAN 10 AND VLAN 20 (plus all other tenant VLANs)', 'ONLY VLAN 10 + Transit VLAN 3001'],
        ['VLANs Required on Leaf-2', 'VLAN 10 AND VLAN 20 (plus all other tenant VLANs)', 'ONLY VLAN 20 + Transit VLAN 3001'],
        ['VNI on Wire (Forward)', 'L2VNI 10020 (egress L2VNI)', 'L3VNI 50001 (shared tenant L3VNI)'],
        ['VNI on Wire (Return)', 'L2VNI 10010 (different VNI)', 'L3VNI 50001 (same VNI)'],
        ['Lookups (Ingress / Egress)', 'Ingress: L2->L3 | Egress: L2 only', 'Ingress: L2->L3 | Egress: L3->L2'],
        ['Inner MACs on Wire', 'SMAC: `0000.2222.3333`, DMAC: `Host-A5`', 'SMAC: `Leaf-1 RMAC`, DMAC: `Leaf-2 RMAC`'],
        ['Inner IP TTL Decrement', '1 hop (`64 -> 63`)', '2 hops (`64 -> 62`)'],
        ['External / Type-5 Routing', 'Not supported cleanly without L3VNI', 'Native via EVPN Type-5 over L3VNI']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Leaf-1 `show mac address-table count` grows near hardware threshold after onboarding new tenant subnets',
        causes: [
          'Fabric is accidentally provisioning every VLAN and `evpn -> vni <id> l2` on every leaf (Asymmetric footprint) despite using Symmetric IRB.',
          'Automation template pushes full VLAN DB to all leaves instead of only leaves with active host ports.'
        ],
        resolution: [
          'Verify Symmetric IRB (`L3VNI 50001`) is active on all leaves and prune unused `vlan`, `interface Vlan`, `nve1 member vni`, and `evpn vni l2` definitions from leaves with no local hosts.',
          'Confirm Type-5 `/24` routes (`advertise l2vpn evpn`) preserve reachability to silent hosts across pruned leaves.'
        ]
      },
      {
        symptom: 'Border Leaf external routes (Type-5) work to Leaf-2 (`VLAN 20`), but fail from Leaf-1 after an operator removed `L3VNI 50001` on Leaf-1',
        causes: [
          'Leaf-1 cannot import Type-5 routes without an active `L3VNI 50001` `associate-vrf` and transit SVI `ip forward`.',
          'Asymmetric IRB cannot represent external/non-local L3 subnets that lack a local L2VNI.'
        ],
        resolution: [
          'Restore `vlan 3001 -> vn-segment 50001`, `interface Vlan3001 -> ip forward`, and `nve1 -> member vni 50001 associate-vrf` on Leaf-1.',
          'Verify `show bgp l2vpn evpn route-type 5` imports cleanly into `show ip route vrf VRF_CORP`.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Head-to-Head Footprint Audit on a 3-Leaf, 3-Subnet Topology',
      objectives: [
        'Compare total VLAN/SVI/MAC/VNI objects required across Leaf-1, Leaf-2, and Leaf-3 under Asymmetric vs Symmetric IRB',
        'Capture and compare the inner Ethernet and VXLAN headers for `Host-A1 -> Host-A5` under both models'
      ],
      steps: [
        'Map out `VLAN 10` (Leaf-1), `VLAN 20` (Leaf-2), and `VLAN 30` (Leaf-3) in `VRF_CORP`.',
        'Count total `vlan`, `SVI`, and `nve1 member vni` entries needed across all 3 leaves for Asymmetric IRB vs Symmetric IRB (`L3VNI 50001`).',
        'Verify with `show bgp l2vpn evpn` and `show forwarding ipv4 route` that Symmetric IRB delivers full any-to-any reachability with localized VLANs.'
      ]
    },
    interviewQA: [
      { q: 'Which IRB mode does Cisco Nexus 9000 BGP EVPN use by default in production, and why?', a: 'B1-B2: Cisco Nexus 9000 fabrics use Symmetric IRB because it keeps VLANs local to each leaf and supports external Type-5 routing cleanly. Senior Detail: Symmetric IRB decouples L2VNI attachment from L3 reachability via `L3VNI` (`associate-vrf`). Leaves only instantiate L2VNIs for locally attached servers, avoiding MAC/ARP table exhaustion and enabling clean EVPN Type-5 external/Border Leaf integration.', difficulty: 'Foundation' },
      { q: 'On a 3-leaf fabric where Leaf-1 hosts VLAN 10, Leaf-2 hosts VLAN 20, and Leaf-3 hosts VLAN 30, which VNIs exist on Leaf-3 under Symmetric vs Asymmetric IRB?', a: 'B1-B2: Under Symmetric IRB, Leaf-3 only needs L2VNI 10030 and L3VNI 50001; under Asymmetric IRB, Leaf-3 needs all three L2VNIs (10010, 10020, 10030). Senior Detail: Symmetric IRB requires `VRF_CORP` + `L3VNI 50001` everywhere the tenant routes, plus only locally attached L2VNIs (`10030` on Leaf-3). Asymmetric IRB demands every L2VNI (`10010`, `10020`, `10030`) on Leaf-3 so Leaf-3 can perform ingress-only routing to any remote subnet.', difficulty: 'Intermediate' },
      { q: 'How can you tell from a single Wireshark/Ethanalyzer VXLAN packet capture whether a flow uses Symmetric or Asymmetric IRB?', a: 'B1-B2: Look at the VXLAN VNI and the inner MAC addresses: Symmetric IRB carries the tenant L3VNI and switch Router MACs, while Asymmetric IRB carries the destination L2VNI and host/Anycast MACs. Senior Detail: In Symmetric IRB, the VXLAN header holds `L3VNI 50001`, inner SMAC is ingress Leaf RMAC, and inner DMAC is egress Leaf RMAC. In Asymmetric IRB, the VXLAN header holds destination `L2VNI 10020`, inner SMAC is `anycast-gateway-mac`, and inner DMAC is the destination host MAC.', difficulty: 'Senior' },
      { q: 'Why does Asymmetric IRB struggle to integrate with Border Leaf EVPN Type-5 external routes?', a: 'B1-B2: Asymmetric IRB expects every destination subnet to live in an L2VNI on the ingress Leaf, whereas external routes have no L2VNI. Senior Detail: EVPN Type-5 IP Prefix routes (RFC 9136) natively advertise external/summarized prefixes using the **L3VNI** (`50001`) and Border RMAC, without any host MAC or L2VNI. Because pure Asymmetric IRB has no L3VNI transit construct, external prefixes cannot be encapsulated symmetrically across VTEPs.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'RFC 9135: Integrated Routing and Bridging (IRB) in EVPN', url: REFS.rfc9135 },
      { label: 'RFC 9136: IP Prefix Advertisement in EVPN', url: REFS.rfc9136 },
      { label: 'Cisco NX-OS 10.4(x) Configuring VXLAN BGP EVPN', url: REFS.nxVxlanEvpn104 }
    ]
  });

  // =========================================================================
  // 8. evpn5d2b-irb-walks-intra-subnet (Packet Walks #01 - #04)
  // =========================================================================
  addTopic(cisco, CAT, SUB_IRB, {
    id: 'evpn5d2b-irb-walks-intra-subnet',
    title: 'Annotated Packet Walks (#01–#04): Intra-Subnet Local L2, Remote VXLAN L2, vPC-to-Orphan & Local GW Ping',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Trace Packet Walks #01 through #04 bit-by-bit across Layer 2 same-leaf switching, remote-leaf L2VNI VXLAN bridging, vPC-to-orphan forwarding, and local Anycast Gateway ICMP echo.',
    tags: ['Packet Walk', 'Intra-Subnet', 'L2VNI', 'vPC', 'Anycast GW', 'NVE'],
    overview: 'Before mastering cross-leaf Layer 3 IRB, an engineer must trace Layer 2 and local-control-plane flows cleanly without guessing which headers change at each hop. **Packet Walks #01–#04** dissect four intra-subnet scenarios on our reference fabric (`Leaf-1 VTEP 10.255.1.11`, `Leaf-2 VTEP 10.255.1.12`, `Leaf-3/Leaf-4 vPC VIP 10.255.1.134`, `VRF_CORP`, `VLAN 10 -> L2VNI 10010`, Anycast GW `10.10.10.1` / `0000.2222.3333`). Notice that pure intra-subnet bridging never touches `L3VNI 50001`, never decrements IP TTL, and leaves inner Ethernet MACs intact from source host to destination host.',
    keyConcepts: [
      { term: 'Zero Inner MAC Rewrite on Intra-Subnet Bridging', detail: 'In `Packet Walk #01`, `#02`, and `#03`, both endpoints share `10.10.10.0/24` (`VLAN 10` / `L2VNI 10010`). Inner SMAC remains the source host MAC and inner DMAC remains the destination host MAC end-to-end; only the local 802.1Q tag is stripped into VXLAN and re-applied (if trunked) at egress.' },
      { term: 'vPC Anycast VTEP VIP (`10.255.1.134`) for Dual-Homed Hosts', detail: 'In `Packet Walk #03`, `Host-VPC1` (`10.10.10.31`) connects via `Po11` (`vPC 11`) to Leaf-3 and Leaf-4. Both peers advertise `Host-VPC1` in EVPN Type-2 with BGP Next-Hop `10.255.1.134` (the shared secondary loopback VIP), enabling ECMP load-sharing from orphan Leaf-2 across both vPC peers.' },
      { term: 'Control-Plane Termination on Local Anycast GW Echo (`Packet Walk #04`)', detail: 'When `Host-A1` pings `10.10.10.1`, the frame targets `0000.2222.3333` on Leaf-1’s local `Vlan10` SVI. Leaf-1 traps the ICMP Echo Request to the local Netstack/CPU (`copp`), generates the Echo Reply from `10.10.10.1` / `0000.2222.3333`, and never sends a packet across `nve1`.' }
    ],
    architectureDetails: [
      {
        term: 'Packet Walk #01: Same-VLAN Same-Leaf L2 (`Host-A1` -> `Host-A2` on Leaf-1)',
        title: 'Packet Walk #01: Same-VLAN Same-Leaf L2 (`Host-A1` -> `Host-A2` on Leaf-1)',
        detail: '**Ingress Interface:** Leaf-1 `Eth1/1` (access VLAN 10) | **Ingress VLAN:** `VLAN 10` | **Src/Dst Endpoint:** `Host-A1` (`10.10.10.11`, `0050.5600.0011`) -> `Host-A2` (`10.10.10.12`, `0050.5600.0012`) | **Src/Dst VTEP:** `N/A — Local Leaf-1 only (10.255.1.11)` | **Tenant VRF:** `N/A — Pure L2 bridge domain (VRF_CORP subnet)` | **L2VNI:** `10010` (local BD for VLAN 10) | **L3VNI:** `N/A — Pure L2` | **First Routing Lookup:** `N/A — L2 MAC lookup in BD VLAN 10 matches 0050.5600.0012 -> Eth1/2` | **Second Routing Lookup:** `N/A` | **Inner MAC transforms:** None (`SMAC=0050.5600.0011`, `DMAC=0050.5600.0012` preserved; IP TTL unchanged) | **Outer VXLAN headers:** `N/A — Zero VXLAN encapsulation` | **Egress Interface:** Leaf-1 `Eth1/2` (access VLAN 10) | **Return-Path dependencies:** Bidirectional L2 MAC learning (`0050.5600.0011` on `Eth1/1`) and local ARP entries on both hosts; no NVE or BGP state required.'
      },
      {
        term: 'Packet Walk #02: Remote-Leaf VXLAN L2 (`Host-A1` on Leaf-1 -> `Host-A3` on Leaf-2)',
        title: 'Packet Walk #02: Remote-Leaf VXLAN L2 (`Host-A1` on Leaf-1 -> `Host-A3` on Leaf-2)',
        detail: '**Ingress Interface:** Leaf-1 `Eth1/1` | **Ingress VLAN:** `VLAN 10` | **Src/Dst Endpoint:** `Host-A1` (`10.10.10.11`, `0050.5600.0011`) -> `Host-A3` (`10.10.10.13`, `0050.5600.0013`) | **Src/Dst VTEP:** `10.255.1.11` (Leaf-1 `nve1`) -> `10.255.1.12` (Leaf-2 `nve1`) | **Tenant VRF:** `N/A — Pure L2 bridge across L2VNI 10010` | **L2VNI:** `10010` | **L3VNI:** `N/A — Pure L2` | **First Routing Lookup:** `N/A — Leaf-1 L2 MAC lookup in VLAN 10 matches 0050.5600.0013 -> nve1 peer 10.255.1.12 (learned via EVPN Type-2)` | **Second Routing Lookup:** `N/A — Leaf-2 decapsulates VNI 10010 and performs L2 MAC lookup in VLAN 10 -> Eth1/1` | **Inner MAC transforms:** None (`SMAC=0050.5600.0011`, `DMAC=0050.5600.0013` unchanged; 802.1Q tag stripped on encap) | **Outer VXLAN headers:** `Outer Eth (Leaf-1->Spine->Leaf-2)`, `Outer IP (10.255.1.11 -> 10.255.1.12, Proto 17)`, `UDP (Src=5-tuple hash, Dst=4789)`, `VXLAN (I=1, VNI=10010)` | **Egress Interface:** Leaf-1 `Eth1/49` -> Spine -> Leaf-2 `Eth1/49` -> `Eth1/1` | **Return-Path dependencies:** Leaf-2 must hold Leaf-1’s Type-2 MAC `0050.5600.0011 -> 10.255.1.11` in `L2VNI 10010`, both must have `member vni 10010` up on `nve1`, and underlay IP reachability between `10.255.1.11` and `10.255.1.12`.'
      },
      {
        term: 'Packet Walk #03: vPC-Leaf-to-Orphan L2 (`Host-VPC1` on Leaf-3/4 -> `Host-A3` on Leaf-2)',
        title: 'Packet Walk #03: vPC-Leaf-to-Orphan L2 (`Host-VPC1` on Leaf-3/4 -> `Host-A3` on Leaf-2)',
        detail: '**Ingress Interface:** Leaf-3 `Po11` (`vPC 11`, hashed by `Host-VPC1` LACP) | **Ingress VLAN:** `VLAN 10` | **Src/Dst Endpoint:** `Host-VPC1` (`10.10.10.31`, `0050.5600.0031`) -> `Host-A3` (`10.10.10.13`, `0050.5600.0013`) | **Src/Dst VTEP:** `10.255.1.134` (Leaf-3/4 shared vPC Anycast VTEP VIP) -> `10.255.1.12` (Leaf-2) | **Tenant VRF:** `N/A — Pure L2 vPC bridge` | **L2VNI:** `10010` | **L3VNI:** `N/A — Pure L2` | **First Routing Lookup:** `N/A — Leaf-3 L2 MAC lookup in VLAN 10 matches 0050.5600.0013 -> nve1 peer 10.255.1.12` | **Second Routing Lookup:** `N/A — Leaf-2 decapsulates VNI 10010 and L2-bridges out Eth1/1` | **Inner MAC transforms:** None (`SMAC=0050.5600.0031`, `DMAC=0050.5600.0013`) | **Outer VXLAN headers:** `Outer IP (Src=10.255.1.134 [vPC Anycast VIP], Dst=10.255.1.12)`, `UDP Dst=4789`, `VXLAN (I=1, VNI=10010)` | **Egress Interface:** Leaf-3 uplink `Eth1/51` -> Spine -> Leaf-2 `Eth1/1` | **Return-Path dependencies:** Leaf-3 and Leaf-4 must both advertise `10.255.1.134/32` into the underlay (via Loopback1 secondary IP) and synchronize `0050.5600.0031` across the vPC Peer-Link via CFS so return traffic from Leaf-2 to `10.255.1.134` can land on either Leaf-3 or Leaf-4 and exit `Po11` (and never cross Peer-Link to a healthy vPC member due to vPC loop avoidance).'
      },
      {
        term: 'Packet Walk #04: Local Anycast GW ICMP Echo (`Host-A1` -> `10.10.10.1` on Leaf-1)',
        title: 'Packet Walk #04: Local Anycast GW ICMP Echo (`Host-A1` -> `10.10.10.1` on Leaf-1)',
        detail: '**Ingress Interface:** Leaf-1 `Eth1/1` | **Ingress VLAN:** `VLAN 10` | **Src/Dst Endpoint:** `Host-A1` (`10.10.10.11`, `0050.5600.0011`) -> Leaf-1 `Vlan10` Anycast GW (`10.10.10.1`, `0000.2222.3333`) | **Src/Dst VTEP:** `N/A — Terminates locally on Leaf-1 control plane` | **Tenant VRF:** `VRF_CORP` | **L2VNI:** `10010` (ingress BD) | **L3VNI:** `N/A — Local SVI punt` | **First Routing Lookup:** `Leaf-1 checks local VRF_CORP glean/receive adjacency for 10.10.10.1 -> punt to Leaf-1 CPU (CoPP ICMP class)` | **Second Routing Lookup:** `N/A — Reply generated locally in VRF_CORP on Vlan10` | **Inner MAC transforms:** Request `{SMAC: 0050.5600.0011, DMAC: 0000.2222.3333}` -> Reply `{SMAC: 0000.2222.3333, DMAC: 0050.5600.0011}` | **Outer VXLAN headers:** `N/A — Never enters nve1` | **Egress Interface:** Leaf-1 `Eth1/1` | **Return-Path dependencies:** Local `Vlan10` SVI `up/up` in `VRF_CORP`, `fabric forwarding anycast-gateway-mac 0000.2222.3333`, and CoPP permitting ICMP Echo to Leaf-1 CPU; zero remote VTEP or BGP EVPN dependency.'
      }
    ],
    cliConfigs: [
      {
        title: 'Verifying Intra-Subnet L2VNI Bridging & vPC Anycast VTEP State (Simulated evidence)',
        label: 'Verifying Intra-Subnet L2VNI Bridging & vPC Anycast VTEP State (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show mac address-table vlan 10
show nve peers
show l2route evpn mac evi 10010 all
show bgp l2vpn evpn route-type 2 vni-id 10010
show interface loopback1`
      },
      {
        title: 'Verifying vPC Type-2 Anycast VIP & Local Anycast SVI Receive Adjacency (Simulated evidence)',
        label: 'Verifying vPC Type-2 Anycast VIP & Local Anycast SVI Receive Adjacency (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show vpc brief
show fabric forwarding
show ip adjacency 10.10.10.11 vrf VRF_CORP
show policy-map interface control-plane | section copp-system-p-class-icmp`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show mac address-table vlan 10` on Leaf-1 shows `0050.5600.0012` on `Eth1/2`, `0050.5600.0013` on `nve1(10.255.1.12)`, and `0050.5600.0031` on `nve1(10.255.1.134)`—all inside `L2VNI 10010` with zero `L3VNI 50001` involvement.',
    comparisonTable: {
      title: 'Packet Walks #01–#04 Summary Matrix',
      headers: ['Walk ID', 'Flow Scenario', 'VNI Used', 'Inner MAC Rewrite?', 'Crosses Spine?'],
      rows: [
        ['Packet Walk #01', 'Same-VLAN Same-Leaf L2 (`Host-A1 -> Host-A2`)', 'Local VLAN 10 (`10010`)', 'No', 'No'],
        ['Packet Walk #02', 'Remote-Leaf VXLAN L2 (`Host-A1 -> Host-A3`)', 'L2VNI `10010`', 'No', 'Yes (`10.255.1.11 -> 10.255.1.12`)'],
        ['Packet Walk #03', 'vPC-to-Orphan L2 (`Host-VPC1 -> Host-A3`)', 'L2VNI `10010`', 'No', 'Yes (`10.255.1.134 -> 10.255.1.12`)'],
        ['Packet Walk #04', 'Local Anycast GW Ping (`Host-A1 -> 10.10.10.1`)', 'Local SVI `Vlan10`', 'Yes (Reply SMAC `0000.2222.3333`)', 'No (CPU punt)']
      ]
    },
    troubleshooting: [
      {
        symptom: 'In `Packet Walk #03`, return traffic from Leaf-2 to `Host-VPC1` fails when one vPC peer (`Leaf-3`) loses its local `Po11` member link',
        causes: [
          'vPC Peer-Link (`Po10`) does not allow `VLAN 10`, blocking Leaf-3 from forwarding VXLAN-decapsulated frames across the Peer-Link to Leaf-4 (`Po11`).',
          'Both vPC peers lack the same `nve1` `source-interface loopback1` secondary VIP `10.255.1.134/32`.'
        ],
        resolution: [
          'Ensure `VLAN 10` is included in `switchport trunk allowed vlan` on the vPC Peer-Link (`Po10`) and verify `show vpc consistency-parameters vpc 11`.',
          'Verify `show interface loopback1` on both Leaf-3 and Leaf-4 shows identical secondary `10.255.1.134/32` advertised into the underlay.'
        ]
      },
      {
        symptom: 'In `Packet Walk #04`, `Host-A1` can bridge L2 to `Host-A3`, but cannot ping its own Anycast Gateway `10.10.10.1`',
        causes: [
          '`interface Vlan10` is `shutdown` or `autostate` kept it down when no physical trunk/access port in VLAN 10 was up.',
          'CoPP (`copp-system-p-class-icmp`) is heavily rate-limiting or dropping ICMP echo requests under burst load.'
        ],
        resolution: [
          'Check `show interface Vlan10` (`no shutdown`) and ensure `Eth1/1` is `connected` in VLAN 10.',
          'Inspect `show policy-map interface control-plane` for `violate` drops on ICMP traffic.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Capturing & Verifying Packet Walks #01–#04 with Ethanalyzer',
      objectives: [
        'Validate zero VXLAN encap on #01 and #04 vs L2VNI `10010` encap on #02 and #03',
        'Verify vPC Anycast VTEP VIP `10.255.1.134` as outer source IP in #03'
      ],
      steps: [
        'Run `ping 10.10.10.12` (#01), `ping 10.10.10.13` (#02), and `ping 10.10.10.1` (#04) from `Host-A1` while checking `show mac address-table vlan 10` and `show nve peers`.',
        'Initiate traffic from `Host-VPC1` on `Po11` to `Host-A3` (#03) and confirm Leaf-2 learns `0050.5600.0031` behind `10.255.1.134` via `show l2route evpn mac evi 10010 all`.',
        'Verify that `show nve vni 50001` counters remain completely untouched by any of the four intra-subnet walks.'
      ]
    },
    interviewQA: [
      { q: 'In Packet Walk #02 (remote-leaf L2 bridging over `L2VNI 10010`), why do the inner source and destination MAC addresses stay unchanged?', a: 'B1-B2: Because both hosts are in the same IP subnet (`10.10.10.0/24`), so VXLAN only extends Layer 2 Ethernet without performing routing. Senior Detail: Leaf-1 strips the local 802.1Q tag, encapsulates the original Ethernet frame (`SMAC=Host-A1, DMAC=Host-A3`) inside VXLAN `VNI 10010`, and sends it to `10.255.1.12`. Only the outer underlay Ethernet MACs change at each Spine hop; inner Ethernet and IP TTL remain untouched.', difficulty: 'Foundation' },
      { q: 'Why do Leaf-3 and Leaf-4 advertise `10.255.1.134/32` (secondary loopback VIP) instead of their individual primary VTEP IPs (`10.255.1.13` / `.14`) for `Host-VPC1`?', a: 'B1-B2: Using one shared VIP allows remote leaves to load-balance traffic to either vPC switch without causing MAC flaps. Senior Detail: If Leaf-3 advertised `.13` and Leaf-4 advertised `.14` for `Host-VPC1`’s Type-2 route as packets hashed across `Po11`, Leaf-2 would observe constant next-hop/MAC mobility churn. Advertising the shared vPC Anycast VTEP `10.255.1.134` presents a single logical VTEP endpoint with equal-cost underlay paths to both peers.', difficulty: 'Intermediate' },
      { q: 'When `Host-A1` pings its Anycast Gateway `10.10.10.1` (Packet Walk #04), does the ICMP Echo leave Leaf-1?', a: 'B1-B2: No, Leaf-1 owns `10.10.10.1` locally on `Vlan10` and answers directly from its own CPU. Senior Detail: Because every Leaf instantiates `10.10.10.1/24` with `0000.2222.3333`, the frame matches Leaf-1’s local `receive` adjacency in `VRF_CORP`, gets punted via CoPP to NX-OS Netstack, and returns directly out `Eth1/1` without touching `nve1` or any Spine.', difficulty: 'Senior' },
      { q: 'In Packet Walk #03, if Leaf-2 sends VXLAN traffic to `10.255.1.134` and it lands on Leaf-3 while `Host-VPC1`’s `Po11` link to Leaf-3 is healthy, does Leaf-3 ever forward it over the vPC Peer-Link to Leaf-4?', a: 'B1-B2: No, Leaf-3 forwards directly down its own local `Po11` link to `Host-VPC1`. Senior Detail: Standard vPC forwarding always prefers local port-channel members; the vPC Peer-Link is used for unicast VXLAN-decapsulated traffic only when Leaf-3’s local `Po11` member is down (orphan/failed-leg recovery) or for `Host-VPC1` being an orphan attached solely to Leaf-4.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco NX-OS 10.4(x) Configuring VXLAN BGP EVPN', url: REFS.nxVxlanEvpn104 },
      { label: 'RFC 7348: Virtual eXtensible Local Area Network (VXLAN)', url: REFS.rfc7348 }
    ]
  });

  // =========================================================================
  // 9. evpn5d2b-irb-walks-inter-subnet-same (Packet Walks #05 - #09)
  // =========================================================================
  addTopic(cisco, CAT, SUB_IRB, {
    id: 'evpn5d2b-irb-walks-inter-subnet-same',
    title: 'Annotated Packet Walks (#05–#09): Same-Leaf Inter-VLAN, Dual-Stack IPv6, vPC Local Routing & ARP Glean',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Trace Packet Walks #05 through #09 inside a single Leaf or vPC peer pair: Symmetric/Asymmetric local SVI routing, dual-stack IPv4/IPv6 IRB, vPC peer local routing, and local silent-host ARP gleaning.',
    tags: ['Packet Walk', 'Inter-Subnet', 'Same-Leaf', 'IPv6 IRB', 'vPC Peer-Gateway', 'ARP Glean'],
    overview: 'When source and destination hosts sit on the **same Leaf** (or same vPC pair) in **different subnets** (`VLAN 10` `10.10.10.0/24` -> `VLAN 20` `10.10.20.0/24` in `VRF_CORP`), traffic never encapsulates into VXLAN `nve1`—yet understanding the exact hardware SVI routing, IPv6 neighbor discovery, vPC `peer-gateway` interception, and local ARP gleaning is critical for diagnosing asymmetric vPC drops and silent-host latency. **Packet Walks #05–#09** examine all five single-leaf / vPC-pair inter-subnet flows.',
    keyConcepts: [
      { term: 'Same-Leaf SVI Routing Under Symmetric vs Asymmetric Config (`#05` vs `#06`)', detail: 'When both `Host-A1` (`VLAN 10`) and `Host-A4` (`VLAN 20`) attach to Leaf-1, neither `L3VNI 50001` nor `L2VNI 10020` is encapsulated onto `nve1`. Both Symmetric and Asymmetric IRB perform an identical single-chip L3 route from `Vlan10` to `Vlan20` in `VRF_CORP`—except Symmetric IRB also maintains `L3VNI 50001` readiness for remote peers while Asymmetric stretches `10020`.' },
      { term: 'vPC Local Routing & Peer-Gateway Interception (`#08`)', detail: 'If `Host-VPC1` (`VLAN 10`) hashes onto Leaf-3 `Po11`, Leaf-3 routes `Vlan10 -> Vlan20` locally in `VRF_CORP` and sends the packet directly out Leaf-3 `Po12` (`VLAN 20`) to `Host-VPC2`—never traversing the Peer-Link or `nve1`. With `vpc peer-gateway`, even if a server replies to Leaf-4’s physical MAC instead of `0000.2222.3333`, Leaf-3 intercepts and routes it locally.' },
      { term: 'Local Silent-Host ARP Gleaning (`#09`)', detail: 'If `Host-A1` sends IP traffic to an unknown local host in `VLAN 20` on Leaf-1 whose IP has no ARP entry yet, Leaf-1 matches the connected `/24` `Vlan20` glean adjacency, punts the first packet to CPU, and broadcasts an ARP Request on `VLAN 20` (and across `L2VNI 10020` if stretched) to resolve the silent host.' }
    ],
    architectureDetails: [
      {
        term: 'Packet Walk #05: Inter-VLAN Same-Leaf Symmetric Local SVI (`Host-A1` -> `Host-A4` on Leaf-1)',
        title: 'Packet Walk #05: Inter-VLAN Same-Leaf Symmetric Local SVI (`Host-A1` -> `Host-A4` on Leaf-1)',
        detail: '**Ingress Interface:** Leaf-1 `Eth1/1` | **Ingress VLAN:** `VLAN 10` | **Src/Dst Endpoint:** `Host-A1` (`10.10.10.11`, `0050.5600.0011`) -> `Host-A4` (`10.10.20.21`, `0050.5600.0021`) | **Src/Dst VTEP:** `N/A — Local Leaf-1 routing (10.255.1.11)` | **Tenant VRF:** `VRF_CORP` | **L2VNI:** `10010` (ingress) -> `10020` (egress) | **L3VNI:** `50001` provisioned on `VRF_CORP`, bypassed on wire (`N/A` local) | **First Routing Lookup:** `Leaf-1 VRF_CORP FIB matches connected/host 10.10.20.21/32 -> adjacency on Vlan20 (Eth1/3)` | **Second Routing Lookup:** `N/A — Single-ASIC local SVI-to-SVI route (TTL decremented by 1)` | **Inner MAC transforms:** `{SMAC: 0050.5600.0011, DMAC: 0000.2222.3333}` -> `{SMAC: 0000.2222.3333, DMAC: 0050.5600.0021}` | **Outer VXLAN headers:** `N/A — Never enters nve1` | **Egress Interface:** Leaf-1 `Eth1/3` (access VLAN 20) | **Return-Path dependencies:** Leaf-1 holds local `Vlan10` and `Vlan20` SVIs `up/up` in `VRF_CORP` with valid ARP entries for `10.10.10.11` and `10.10.20.21`.'
      },
      {
        term: 'Packet Walk #06: Inter-VLAN Same-Leaf Asymmetric Local SVI (`Host-A1` -> `Host-A4`, No L3VNI)',
        title: 'Packet Walk #06: Inter-VLAN Same-Leaf Asymmetric Local SVI (`Host-A1` -> `Host-A4`, No L3VNI)',
        detail: '**Ingress Interface:** Leaf-1 `Eth1/1` | **Ingress VLAN:** `VLAN 10` | **Src/Dst Endpoint:** `Host-A1` (`10.10.10.11`, `0050.5600.0011`) -> `Host-A4` (`10.10.20.21`, `0050.5600.0021`) | **Src/Dst VTEP:** `N/A — Local Leaf-1` | **Tenant VRF:** `VRF_CORP` | **L2VNI:** `10010` (ingress) -> `10020` (egress) | **L3VNI:** `N/A — Asymmetric IRB has no L3VNI` | **First Routing Lookup:** `Leaf-1 VRF_CORP FIB matches connected 10.10.20.0/24 via Vlan20 -> local ARP 0050.5600.0021 on Eth1/3` | **Second Routing Lookup:** `N/A — Single SVI-to-SVI hop (TTL - 1)` | **Inner MAC transforms:** `{SMAC: 0050.5600.0011, DMAC: 0000.2222.3333}` -> `{SMAC: 0000.2222.3333, DMAC: 0050.5600.0021}` | **Outer VXLAN headers:** `N/A — Local switching/routing` | **Egress Interface:** Leaf-1 `Eth1/3` (access VLAN 20) | **Return-Path dependencies:** Identical to #05 locally, but Asymmetric mode additionally requires `VLAN 10` and `VLAN 20` to be stretched on all remote leaves in case `Host-A4` vMotions.'
      },
      {
        term: 'Packet Walk #07: Dual-Stack IPv4/IPv6 Same-Leaf Local IRB (`Host-A1` IPv6 -> `Host-A4` IPv6)',
        title: 'Packet Walk #07: Dual-Stack IPv4/IPv6 Same-Leaf Local IRB (`Host-A1` IPv6 -> `Host-A4` IPv6)',
        detail: '**Ingress Interface:** Leaf-1 `Eth1/1` | **Ingress VLAN:** `VLAN 10` | **Src/Dst Endpoint:** `Host-A1` (`2001:db8:10:10::11`, `0050.5600.0011`) -> `Host-A4` (`2001:db8:10:20::21`, `0050.5600.0021`) | **Src/Dst VTEP:** `N/A — Local Leaf-1` | **Tenant VRF:** `VRF_CORP` (`address-family ipv6 unicast`) | **L2VNI:** `10010` -> `10020` | **L3VNI:** `50001` (`ipv6 forward` on `Vlan3001`, bypassed locally) | **First Routing Lookup:** `Leaf-1 VRF_CORP IPv6 FIB matches 2001:db8:10:20::21/128 -> Neighbor Discovery adjacency on Vlan20 (Eth1/3)` | **Second Routing Lookup:** `N/A — Single hop (Hop Limit - 1)` | **Inner MAC transforms:** `{SMAC: 0050.5600.0011, DMAC: 0000.2222.3333}` (resolved via link-local `fe80::1` RA/NA) -> `{SMAC: 0000.2222.3333, DMAC: 0050.5600.0021}` | **Outer VXLAN headers:** `N/A — Local Leaf-1` | **Egress Interface:** Leaf-1 `Eth1/3` | **Return-Path dependencies:** Both `Vlan10` and `Vlan20` must configure identical `ipv6 address fe80::1 link-local` (or uniform EUI-64/Anycast link-local) alongside `fabric forwarding mode anycast-gateway` so IPv6 Router Advertisements and Neighbor Cache stay valid on Leaf-1.'
      },
      {
        term: 'Packet Walk #08: vPC Peer Local Routing (`Host-VPC1` VLAN 10 -> `Host-VPC2` VLAN 20 on Leaf-3/4)',
        title: 'Packet Walk #08: vPC Peer Local Routing (`Host-VPC1` VLAN 10 -> `Host-VPC2` VLAN 20 on Leaf-3/4)',
        detail: '**Ingress Interface:** Leaf-3 `Po11` (`vPC 11`) | **Ingress VLAN:** `VLAN 10` | **Src/Dst Endpoint:** `Host-VPC1` (`10.10.10.31`, `0050.5600.0031`) -> `Host-VPC2` (`10.10.20.32`, `0050.5600.0032`) | **Src/Dst VTEP:** `N/A — Local vPC Leaf-3` (`10.255.1.134` bypassed) | **Tenant VRF:** `VRF_CORP` | **L2VNI:** `10010` -> `10020` | **L3VNI:** `50001` provisioned, bypassed locally | **First Routing Lookup:** `Leaf-3 VRF_CORP FIB matches 10.10.20.32 -> local Vlan20 ARP adjacency pointing to Po12 (vPC 12)` | **Second Routing Lookup:** `N/A — Local SVI route on Leaf-3 (TTL - 1)` | **Inner MAC transforms:** `{SMAC: 0050.5600.0031, DMAC: 0000.2222.3333}` -> `{SMAC: 0000.2222.3333, DMAC: 0050.5600.0032}` | **Outer VXLAN headers:** `N/A — Direct local ASIC forwarding` | **Egress Interface:** Leaf-3 `Po12` (`vPC 12`, never crosses Peer-Link) | **Return-Path dependencies:** `vpc peer-gateway` enabled on both Leaf-3 and Leaf-4 plus CFS ARP synchronization (`ip arp synchronize`) so even if return traffic from `Host-VPC2` hashes onto Leaf-4 `Po12`, Leaf-4 owns `10.10.10.31` ARP and routes directly down Leaf-4 `Po11`.'
      },
      {
        term: 'Packet Walk #09: Local Silent-Host ARP Glean (`Host-A1` -> Silent `10.10.20.88` on Leaf-1)',
        title: 'Packet Walk #09: Local Silent-Host ARP Glean (`Host-A1` -> Silent `10.10.20.88` on Leaf-1)',
        detail: '**Ingress Interface:** Leaf-1 `Eth1/1` | **Ingress VLAN:** `VLAN 10` | **Src/Dst Endpoint:** `Host-A1` (`10.10.10.11`, `0050.5600.0011`) -> Silent Local Host (`10.10.20.88`, MAC unknown) | **Src/Dst VTEP:** `N/A` (ARP broadcast floods locally on `VLAN 20`, and over `L2VNI 10020` if `VLAN 20` is stretched) | **Tenant VRF:** `VRF_CORP` | **L2VNI:** `10010` -> `10020` | **L3VNI:** `N/A` (local SVI glean) | **First Routing Lookup:** `Leaf-1 VRF_CORP FIB matches connected 10.10.20.0/24 -> Glean adjacency on Vlan20` | **Second Routing Lookup:** `N/A — Triggers CPU ARP resolution` | **Inner MAC transforms:** Initial packet punted to CPU; Leaf-1 emits ARP Request `{SMAC: 0000.2222.3333, DMAC: ffff.ffff.ffff, Sender: 10.10.20.1, Target: 10.10.20.88}`; once replied, subsequent packets rewrite `{SMAC: 0000.2222.3333, DMAC: 0050.5600.0088}` | **Outer VXLAN headers:** `Data packet: N/A; ARP broadcast floods local VLAN 20 (plus L2VNI 10020 Type-3 IMET if remote leaves host VLAN 20)` | **Egress Interface:** Leaf-1 `Vlan20` member ports (`Eth1/4` etc.) | **Return-Path dependencies:** Host `10.10.20.88` must respond to ARP targeting `10.10.20.1`, creating local ARP + Type-2 `/32` state and hardware adjacency so subsequent packets switch in hardware.'
      }
    ],
    cliConfigs: [
      {
        title: 'vPC Peer-Gateway, Dual-Stack Anycast SVI & ARP Sync Configuration (Simulated evidence)',
        label: 'vPC Peer-Gateway, Dual-Stack Anycast SVI & ARP Sync Configuration (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
vpc domain 10
  peer-gateway
  ip arp synchronize
  ipv6 nd synchronize
!
interface Vlan10
  vrf member VRF_CORP
  ip address 10.10.10.1/24
  ipv6 address 2001:db8:10:10::1/64
  ipv6 address fe80::1 link-local
  no ip redirects
  no ipv6 redirects
  fabric forwarding mode anycast-gateway`
      },
      {
        title: 'Inspecting Local Adjacency, IPv6 ND, vPC Peer-Gateway & Glean Rate Counters (Simulated evidence)',
        label: 'Inspecting Local Adjacency, IPv6 ND, vPC Peer-Gateway & Glean Rate Counters (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show ip adjacency vrf VRF_CORP
show ipv6 neighbors vrf VRF_CORP
show vpc | include "peer-gateway|synchronize"
show hardware rate-limiter layer-3 glean`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show ip adjacency vrf VRF_CORP` resolves local endpoints directly to `Eth1/3` or `Po12` (`vPC 12`), `show vpc` confirms `peer-gateway` and `ip arp synchronize` enabled, and `show hardware rate-limiter layer-3 glean` verifies ARP gleaning protects CPU during silent-host discovery.',
    comparisonTable: {
      title: 'Packet Walks #05–#09 Single-Leaf / vPC-Pair Behavior Matrix',
      headers: ['Walk ID', 'Scenario', 'VXLAN Encap?', 'TTL / Hop Limit Delta', 'Critical Dependency'],
      rows: [
        ['Packet Walk #05', 'Same-Leaf Symmetric SVI', 'No', '-1', 'Local `Vlan10` & `Vlan20` SVIs up'],
        ['Packet Walk #06', 'Same-Leaf Asymmetric SVI', 'No', '-1', 'All tenant VLANs stretched everywhere'],
        ['Packet Walk #07', 'Same-Leaf Dual-Stack IPv6 IRB', 'No', '-1', 'Uniform `fe80::1` link-local + `ipv6 nd`'],
        ['Packet Walk #08', 'vPC Peer Local Routing', 'No', '-1', '`peer-gateway` + `ip arp synchronize`'],
        ['Packet Walk #09', 'Local Silent-Host ARP Glean', 'Data: No (ARP if stretched)', '-1 (after ARP)', 'Glean rate-limiter & host ARP reply']
      ]
    },
    troubleshooting: [
      {
        symptom: 'In `Packet Walk #08`, traffic between `Host-VPC1` and `Host-VPC2` drops intermittently when one host replies to a peer physical SVI MAC',
        causes: [
          '`peer-gateway` is missing under `vpc domain 10`, causing Leaf-3 to bridge frames destined for Leaf-4’s burn-in MAC across the Peer-Link where vPC loop avoidance drops them.',
          '`ip arp synchronize` is disabled, leaving one vPC peer with stale or missing ARP adjacency after a link flap.'
        ],
        resolution: [
          'Configure `peer-gateway`, `ip arp synchronize`, and `ipv6 nd synchronize` identically under `vpc domain 10` on both Leaf-3 and Leaf-4.',
          'Run `show ip arp vrf VRF_CORP` on both peers to verify mirrored ARP entries for `10.10.10.31` and `10.10.20.32`.'
        ]
      },
      {
        symptom: 'In `Packet Walk #09`, the first 2–3 pings to a silent host time out or glean storms spike NX-OS CPU',
        causes: [
          'Hardware `rate-limiter layer-3 glean` throttles high-rate unknown-host flows (e.g. port scans) protecting CPU CoPP.',
          'Host `10.10.20.88` has a local OS firewall blocking ARP or is physically disconnected.'
        ],
        resolution: [
          'Check `show hardware rate-limiter layer-3 glean` for dropped glean packets and verify expected behavior during initial ARP discovery.',
          'Validate physical link state and host ARP reply via `ethanalyzer local interface inband capture-filter "arp"`.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Tracing vPC Local Routing & Silent-Host Glean Behavior',
      objectives: [
        'Verify zero Peer-Link and zero NVE transit during vPC local inter-VLAN routing (`#08`)',
        'Observe glean adjacency punt and Type-2 host route installation during silent-host discovery (`#09`)'
      ],
      steps: [
        'Enable `peer-gateway` and `ip arp synchronize` on Leaf-3 and Leaf-4, then send traffic from `Host-VPC1` (`VLAN 10`) to `Host-VPC2` (`VLAN 20`).',
        'Verify with `show interface Po10` (Peer-Link counters) and `show nve vni` that traffic switches locally on whichever vPC peer receives ingress.',
        'Clear ARP for a test IP on `VLAN 20`, ping it from `Host-A1`, and inspect `show hardware rate-limiter layer-3 glean` and `show ip arp vrf VRF_CORP`.'
      ]
    },
    interviewQA: [
      { q: 'On a single Leaf switch hosting both VLAN 10 and VLAN 20, does Symmetric IRB encapsulate inter-VLAN packets into `L3VNI 50001`?', a: 'B1-B2: No, local inter-VLAN traffic routes directly between `Vlan10` and `Vlan20` inside the switch without VXLAN encapsulation. Senior Detail: Because both `10.10.10.11` and `10.10.20.21` resolve to local physical/port-channel interfaces on Leaf-1, the `VRF_CORP` FIB points directly to `Vlan20` adjacency (`Eth1/3`). `L3VNI 50001` is used only when the target adjacency points to a remote VTEP across `nve1`.', difficulty: 'Foundation' },
      { q: 'Why is `vpc peer-gateway` mandatory on a vPC EVPN leaf pair even when Distributed Anycast Gateway is configured?', a: 'B1-B2: Some servers or storage arrays ignore the virtual Anycast MAC and send packets to a switch’s real physical MAC, which `peer-gateway` allows the partner switch to route locally. Senior Detail: Without `peer-gateway`, if a NAS replies to Leaf-4’s BIA MAC and LACP hashes that frame onto Leaf-3, Leaf-3 sees a non-local DMAC, bridges it across the Peer-Link, and vPC loop-avoidance drops it on egress—breaking NAS/appliance flows.', difficulty: 'Intermediate' },
      { q: 'In Packet Walk #07 (IPv6 Dual-Stack Local IRB), why should all leaves configure an explicit identical `ipv6 address fe80::1 link-local` on `Vlan10`?', a: 'B1-B2: If each switch generates a different automatic link-local IPv6 address, hosts moving between leaves lose their default IPv6 gateway. Senior Detail: IPv6 hosts learn their default router via Router Advertisements (RA) using the router’s **link-local** address (`fe80::...`), not its global `2001:db8:...` address. Without an explicit matching `fe80::1 link-local` on every Leaf’s Anycast SVI, EUI-64 link-locals differ per switch and break seamless IPv6 mobility.', difficulty: 'Senior' },
      { q: 'What protects a Nexus 9000 Leaf CPU from collapsing if an attacker scans an entire `/24` subnet of silent hosts (Packet Walk #09)?', a: 'B1-B2: Hardware glean rate-limiters and CoPP cap how many unknown-IP packets reach the CPU to trigger ARP. Senior Detail: Unknown IPs inside a connected `/24` match the hardware glean adjacency and punt to Netstack for ARP generation. NX-OS enforces `hardware rate-limiter layer-3 glean` in ASIC plus CoPP glean classes so scanning unused IPs drops excess punts in hardware before starving BGP/BFD.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco NX-OS 10.4(x) Configuring VXLAN BGP EVPN', url: REFS.nxVxlanEvpn104 },
      { label: 'RFC 9135: Integrated Routing and Bridging (IRB) in EVPN', url: REFS.rfc9135 }
    ]
  });

  // =========================================================================
  // 10. evpn5d2b-irb-walks-inter-subnet-cross (Packet Walks #10 - #15)
  // =========================================================================
  addTopic(cisco, CAT, SUB_IRB, {
    id: 'evpn5d2b-irb-walks-inter-subnet-cross',
    title: 'Annotated Packet Walks (#10–#15): Cross-Leaf Sym/Asym IRB, VRF-B Isolation, Type-5 Return, vPC RMAC & Spine ECMP',
    level: 'Principal',
    studyTime: '3.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Trace Packet Walks #10 through #15 across the Spine-Leaf overlay and underlay: Symmetric IRB L3VNI 50001, Asymmetric IRB VNI-20 bridge, VRF-B overlapping tenant isolation, Border Type-5 return, vPC Anycast VTEP RMAC matching, and Spine hop-by-hop ECMP rewrite.',
    tags: ['Packet Walk', 'Symmetric IRB', 'Asymmetric IRB', 'Multi-Tenant', 'vPC RMAC', 'Spine ECMP'],
    overview: 'Cross-leaf inter-subnet packet walks are the core diagnostic benchmark for any Principal Data Center engineer. **Packet Walks #10–#15** cover every critical fabric traversal: full **Symmetric IRB** (`L3VNI 50001` with dual L3 lookup and RMAC rewrite, `#10`), **Asymmetric IRB** (`L2VNI 10020` egress bridging, `#11`), **Multi-Tenant VRF-B** (`VRF_PCI`, `L3VNI 50002` with overlapping `10.10.10.0/24`, `#12`), **Border Leaf Type-5 return** (`#13`), **vPC Anycast VTEP RMAC match** (`#14`), and **Spine ECMP underlay outer rewrite** (`#15`). Compare `#10` and `#11` directly to see exactly how wire headers and egress ASIC actions diverge.',
    keyConcepts: [
      { term: 'Outer Underlay Rewrites vs Invariant Inner VXLAN Payload (`#15`)', detail: 'As a VXLAN packet traverses Spine-1 or Spine-2, the Spine looks up **only** the outer destination IP (`10.255.1.12`), rewrites **only** the outer Ethernet DMAC/SMAC at each L3 hop, and decrements **outer** IP TTL. The UDP/4789 port, VXLAN `VNI 50001`, inner RMACs (`0000.1111.0011 -> 0000.1111.0012`), and inner IP packet remain 100% untouched.' },
      { term: 'vPC Shared Virtual RMAC on Anycast VTEP `10.255.1.134` (`#14`)', detail: 'In Symmetric IRB toward a vPC pair (`Leaf-3`/`Leaf-4`), remote Leaf-1 encapsulates `L3VNI 50001` to outer DIP `10.255.1.134`. If Leaf-3 and Leaf-4 used different inner RMACs, ECMP delivery to either peer would fail RMAC validation; NX-OS assigns a **shared vPC Virtual RMAC** (`0200.0aff.0134`) accepted by both peers.' },
      { term: 'Overlapping Subnet Isolation via VRF-ID + L3VNI (`#12`)', detail: 'Even when `Host-B1` (`10.10.10.11` in `VRF_PCI`) shares the exact same IP as `Host-A1` (`10.10.10.11` in `VRF_CORP`), Leaf-1 routes `Host-B1` strictly inside `VRF_PCI` using `L3VNI 50002` (`VLAN 3002`), guaranteeing zero cross-tenant leak.' }
    ],
    architectureDetails: [
      {
        term: 'Packet Walk #10: Cross-Leaf Symmetric IRB (`Host-A1` VLAN 10 Leaf-1 -> `Host-A5` VLAN 20 Leaf-2, L3VNI 50001)',
        title: 'Packet Walk #10: Cross-Leaf Symmetric IRB (`Host-A1` VLAN 10 Leaf-1 -> `Host-A5` VLAN 20 Leaf-2, L3VNI 50001)',
        detail: '**Ingress Interface:** Leaf-1 `Eth1/1` | **Ingress VLAN:** `VLAN 10` | **Src/Dst Endpoint:** `Host-A1` (`10.10.10.11`, `0050.5600.0011`) -> `Host-A5` (`10.10.20.22`, `0050.5600.0022`) | **Src/Dst VTEP:** `10.255.1.11` (Leaf-1) -> `10.255.1.12` (Leaf-2) | **Tenant VRF:** `VRF_CORP` | **L2VNI:** Ingress `10010` / Egress `10020` (neither carried on wire) | **L3VNI:** `50001` (carried on wire) | **First Routing Lookup:** `Leaf-1 VRF_CORP FIB matches Type-2 10.10.20.22/32 -> Next-Hop 10.255.1.12, L3VNI 50001, RMAC 0000.1111.0012 (TTL - 1)` | **Second Routing Lookup:** `Leaf-2 decapsulates VNI 50001 -> validates inner DMAC == 0000.1111.0012 -> Vlan3001 VRF_CORP FIB matches 10.10.20.22/32 -> Vlan20 ARP 0050.5600.0022 on Eth1/2 (TTL - 1)` | **Inner MAC transforms:** `{0050.5600.0011 -> 0000.2222.3333}` -> wire `{Leaf-1 RMAC 0000.1111.0011 -> Leaf-2 RMAC 0000.1111.0012}` -> egress `{0000.2222.3333 -> 0050.5600.0022}` | **Outer VXLAN headers:** `Outer IP (10.255.1.11 -> 10.255.1.12)`, `UDP (Src=hash, Dst=4789)`, `VXLAN (I=1, VNI=50001)` | **Egress Interface:** Leaf-1 `Eth1/49` -> Spine -> Leaf-2 `Eth1/49` -> Leaf-2 `Eth1/2` (access VLAN 20) | **Return-Path dependencies:** Leaf-2 must hold `10.10.10.11/32` (or `/24` Type-5) in `VRF_CORP` pointing to `10.255.1.11`, `L3VNI 50001`, and Leaf-1 RMAC `0000.1111.0011`, plus `ip forward` on both `Vlan3001` transit SVIs.'
      },
      {
        term: 'Packet Walk #11: Cross-Leaf Asymmetric IRB (`Host-A1` VLAN 10 Leaf-1 -> `Host-A5` VLAN 20 Leaf-2, L2VNI 10020)',
        title: 'Packet Walk #11: Cross-Leaf Asymmetric IRB (`Host-A1` VLAN 10 Leaf-1 -> `Host-A5` VLAN 20 Leaf-2, L2VNI 10020)',
        detail: '**Ingress Interface:** Leaf-1 `Eth1/1` | **Ingress VLAN:** `VLAN 10` | **Src/Dst Endpoint:** `Host-A1` (`10.10.10.11`, `0050.5600.0011`) -> `Host-A5` (`10.10.20.22`, `0050.5600.0022`) | **Src/Dst VTEP:** `10.255.1.11` (Leaf-1) -> `10.255.1.12` (Leaf-2) | **Tenant VRF:** `VRF_CORP` (lookup on Leaf-1 only) | **L2VNI:** `10020` (egress L2VNI carried on wire; return uses `10010`) | **L3VNI:** `N/A — Asymmetric IRB uses destination L2VNI` | **First Routing Lookup:** `Leaf-1 VRF_CORP FIB routes Vlan10 -> local Vlan20 SVI -> resolves Type-2 10.10.20.22 MAC 0050.5600.0022 via L2VNI 10020 on 10.255.1.12 (TTL - 1)` | **Second Routing Lookup:** `N/A — Leaf-2 decapsulates VNI 10020 and performs L2 MAC lookup in VLAN 20 -> Eth1/2 (zero egress L3 lookup)` | **Inner MAC transforms:** `{0050.5600.0011 -> 0000.2222.3333}` -> wire & egress `{0000.2222.3333 -> 0050.5600.0022}` | **Outer VXLAN headers:** `Outer IP (10.255.1.11 -> 10.255.1.12)`, `UDP (Src=hash, Dst=4789)`, `VXLAN (I=1, VNI=10020)` | **Egress Interface:** Leaf-1 `Eth1/49` -> Spine -> Leaf-2 `Eth1/49` -> Leaf-2 `Eth1/2` | **Return-Path dependencies:** Leaf-2 must ALSO hold `VLAN 10` (`L2VNI 10010`), `Vlan10` Anycast SVI, and `Host-A1`’s Type-2 MAC/IP in `10010` so return traffic can route on Leaf-2 and bridge back via `L2VNI 10010`.'
      },
      {
        term: 'Packet Walk #12: Multi-Tenant VRF-B Isolation (`Host-B1` `10.10.10.11` -> `Host-B2` `10.10.20.22`, L3VNI 50002)',
        title: 'Packet Walk #12: Multi-Tenant VRF-B Isolation (`Host-B1` `10.10.10.11` -> `Host-B2` `10.10.20.22`, L3VNI 50002)',
        detail: '**Ingress Interface:** Leaf-1 `Eth1/5` | **Ingress VLAN:** `VLAN 110` | **Src/Dst Endpoint:** `Host-B1` (`10.10.10.11`, `0050.5600.1011`) -> `Host-B2` (`10.10.20.22`, `0050.5600.1022`) | **Src/Dst VTEP:** `10.255.1.11` -> `10.255.1.12` | **Tenant VRF:** `VRF_PCI` (completely isolated from overlapping `VRF_CORP`) | **L2VNI:** Ingress `20110` / Egress `20120` | **L3VNI:** `50002` (Transit `VLAN 3002`) | **First Routing Lookup:** `Leaf-1 VRF_PCI FIB (distinct VRF_ID & RD) matches 10.10.20.22/32 -> Next-Hop 10.255.1.12, L3VNI 50002, RMAC 0000.1111.0012` | **Second Routing Lookup:** `Leaf-2 decapsulates VNI 50002 -> maps to Vlan3002 (VRF_PCI) -> VRF_PCI FIB matches 10.10.20.22 -> Vlan120 ARP 0050.5600.1022` | **Inner MAC transforms:** `{0050.5600.1011 -> 0000.2222.3333}` -> wire `{0000.1111.0011 -> 0000.1111.0012}` -> egress `{0000.2222.3333 -> 0050.5600.1022}` | **Outer VXLAN headers:** `Outer IP (10.255.1.11 -> 10.255.1.12)`, `UDP Dst=4789`, `VXLAN (I=1, VNI=50002)` | **Egress Interface:** Leaf-1 `Eth1/50` -> Spine -> Leaf-2 `Eth1/5` (access VLAN 120) | **Return-Path dependencies:** Distinct RDs under `VRF_PCI` and isolated RT `65100:50002` across Leaf-1/Leaf-2; `VRF_CORP` (`50001`) has zero visibility of `Host-B1`/`Host-B2`.'
      },
      {
        term: 'Packet Walk #13: Border Leaf Type-5 Return (`203.0.113.50` External -> `Host-A1` `10.10.10.11` via Border-1)',
        title: 'Packet Walk #13: Border Leaf Type-5 Return (`203.0.113.50` External -> `Host-A1` `10.10.10.11` via Border-1)',
        detail: '**Ingress Interface:** Border-1 `Eth1/10.100` (VRF-Lite subinterface in `VRF_CORP`) | **Ingress VLAN:** `802.1Q 100` (VRF-Lite link) | **Src/Dst Endpoint:** External Host (`203.0.113.50`) -> `Host-A1` (`10.10.10.11`, `0050.5600.0011`) | **Src/Dst VTEP:** `10.255.1.21` (Border-1) -> `10.255.1.11` (Leaf-1) | **Tenant VRF:** `VRF_CORP` | **L2VNI:** `N/A on ingress` / `10010` on Leaf-1 egress | **L3VNI:** `50001` | **First Routing Lookup:** `Border-1 VRF_CORP FIB matches Leaf-1’s Type-2 10.10.10.11/32 (or Leaf-1 Type-5 10.10.10.0/24) -> Next-Hop 10.255.1.11, L3VNI 50001, RMAC 0000.1111.0011` | **Second Routing Lookup:** `Leaf-1 decapsulates VNI 50001 -> validates RMAC 0000.1111.0011 -> VRF_CORP FIB resolves 10.10.10.11 -> Vlan10 Eth1/1` | **Inner MAC transforms:** `{External_RTR -> Border-1_SubIF}` -> wire `{Border-1 RMAC 0000.1111.0021 -> Leaf-1 RMAC 0000.1111.0011}` -> egress `{0000.2222.3333 -> 0050.5600.0011}` | **Outer VXLAN headers:** `Outer IP (10.255.1.21 -> 10.255.1.11)`, `UDP Dst=4789`, `VXLAN (I=1, VNI=50001)` | **Egress Interface:** Border-1 uplink -> Spine -> Leaf-1 `Eth1/1` | **Return-Path dependencies:** Border-1 must export `0.0.0.0/0` or `203.0.113.0/24` into `VRF_CORP` as EVPN Type-5 (`advertise l2vpn evpn`) with `L3VNI 50001` and `RMAC 0000.1111.0021` so Leaf-1 sends forward traffic symmetrically back to Border-1.'
      },
      {
        term: 'Packet Walk #14: vPC Anycast VTEP RMAC Match (`Host-A1` Leaf-1 -> `Host-VPC2` VLAN 20 on Leaf-3/4)',
        title: 'Packet Walk #14: vPC Anycast VTEP RMAC Match (`Host-A1` Leaf-1 -> `Host-VPC2` VLAN 20 on Leaf-3/4)',
        detail: '**Ingress Interface:** Leaf-1 `Eth1/1` | **Ingress VLAN:** `VLAN 10` | **Src/Dst Endpoint:** `Host-A1` (`10.10.10.11`, `0050.5600.0011`) -> `Host-VPC2` (`10.10.20.32`, `0050.5600.0032`) | **Src/Dst VTEP:** `10.255.1.11` (Leaf-1) -> `10.255.1.134` (Leaf-3/4 shared vPC Anycast VTEP VIP) | **Tenant VRF:** `VRF_CORP` | **L2VNI:** Ingress `10010` / Egress `10020` | **L3VNI:** `50001` | **First Routing Lookup:** `Leaf-1 VRF_CORP FIB matches Type-2 10.10.20.32/32 -> Next-Hop 10.255.1.134, L3VNI 50001, shared vPC Virtual RMAC 0200.0aff.0134` | **Second Routing Lookup:** `Whichever peer (Leaf-3 or Leaf-4) receives the ECMP outer flow decapsulates VNI 50001, matches inner DMAC 0200.0aff.0134 against its shared vPC RMAC table, and routes in VRF_CORP -> Vlan20 Po12` | **Inner MAC transforms:** `{0050.5600.0011 -> 0000.2222.3333}` -> wire `{0000.1111.0011 -> vPC Virtual RMAC 0200.0aff.0134}` -> egress `{0000.2222.3333 -> 0050.5600.0032}` | **Outer VXLAN headers:** `Outer IP (10.255.1.11 -> 10.255.1.134)`, `UDP Dst=4789`, `VXLAN (I=1, VNI=50001)` | **Egress Interface:** Leaf-1 `Eth1/49` -> Spine -> Leaf-3 (or Leaf-4) `Po12` (`vPC 12`) | **Return-Path dependencies:** Both Leaf-3 and Leaf-4 must program the identical shared virtual RMAC (`0200.0aff.0134`, auto-derived from the vPC Anycast VIP on NX-OS) and advertise `10.255.1.134` with identical RMAC community so ECMP flows across either peer pass RMAC validation when RMAC configuration matches.'
      },
      {
        term: 'Packet Walk #15: Spine ECMP Underlay Rewrite (`Leaf-1` -> `Spine-2` -> `Leaf-2` Hop-by-Hop Outer Mechanics)',
        title: 'Packet Walk #15: Spine ECMP Underlay Rewrite (`Leaf-1` -> `Spine-2` -> `Leaf-2` Hop-by-Hop Outer Mechanics)',
        detail: '**Ingress Interface:** Leaf-1 `Eth1/1` (payload) -> Spine-2 `Eth1/1` (underlay hop) | **Ingress VLAN:** `VLAN 10` (Leaf-1) / Unicast Routed `Eth1/1` (Spine-2) | **Src/Dst Endpoint:** `Host-A1` (`10.10.10.11`) -> `Host-A5` (`10.10.20.22`) | **Src/Dst VTEP:** `10.255.1.11` -> `10.255.1.12` (Spine-2 is NOT a VTEP) | **Tenant VRF:** `VRF_CORP` on Leaves / Underlay `default` VRF on Spine-2 | **L2VNI:** Ingress `10010` / Egress `10020` | **L3VNI:** `50001` (opaque payload to Spine-2) | **First Routing Lookup:** `Leaf-1 VRF_CORP routes to 10.255.1.12 (L3VNI 50001), then underlay ECMP hashes inner 5-tuple to select Spine-2 via Eth1/50` | **Second Routing Lookup:** `Spine-2 performs standard IPv4 lookup in default VRF for 10.255.1.12/32 -> rewrites ONLY outer Eth MACs (SMAC=Spine-2_Eth1/2, DMAC=Leaf-2_Eth1/50, Outer TTL 64->63); Leaf-2 performs egress VRF_CORP lookup` | **Inner MAC transforms:** `Inner {Leaf-1 RMAC -> Leaf-2 RMAC}` stays **100% invariant** across Spine-2; only outer P2P link MACs change on each hop | **Outer VXLAN headers:** `Hop 1: Outer Eth (Leaf-1 -> Spine-2), Outer IP (10.255.1.11 -> 10.255.1.12, TTL 64)` -> `Hop 2: Outer Eth (Spine-2 -> Leaf-2), Outer IP (10.255.1.11 -> 10.255.1.12, TTL 63)`, `UDP Src=flow-entropy, Dst=4789`, `VXLAN (VNI=50001)` | **Egress Interface:** Leaf-1 `Eth1/50` -> Spine-2 `Eth1/2` -> Leaf-2 `Eth1/50` -> `Eth1/2` | **Return-Path dependencies:** Underlay MTU >= 1550 (9216 recommended) on all Leaf-Spine links, underlay IGP/eBGP ECMP paths to both `10.255.1.11/32` and `10.255.1.12/32`, and symmetric ECMP hashing.'
      },
          'Precondition, Risk & Rollback: Verify L3VNI RT import/export and reachable VTEP /32 paths before shifting tenant flows; if forwarding breaks, rollback the VRF/NVE change to the prior checkpoint.'
        ],
    cliConfigs: [
      {
        title: 'Inspecting vPC Virtual RMAC, Multi-Tenant L3VNIs (50001/50002) & Border Type-5 Routes (Simulated evidence)',
        label: 'Inspecting vPC Virtual RMAC, Multi-Tenant L3VNIs (50001/50002) & Border Type-5 Routes (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show nve interface nve1 detail
show nve peers
show bgp l2vpn evpn route-type 5 vrf VRF_CORP
show ip route 10.10.10.11 vrf VRF_CORP
show ip route 10.10.10.11 vrf VRF_PCI`
      },
      {
        title: 'Tracing Spine Underlay ECMP Path & Outer VXLAN Header Path Selection (Simulated evidence)',
        label: 'Tracing Spine Underlay ECMP Path & Outer VXLAN Header Path Selection (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show ip route 10.255.1.12
show routing hash 10.255.1.11 10.255.1.12 ip-proto 17 49152 4789
show system internal nve vni 50001
show forwarding ipv4 adjacency | include 0200.0aff.0134`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show nve interface nve1 detail` on Leaf-3/4 reports both local RMAC and shared vPC virtual RMAC (`0200.0aff.0134`), `show ip route 10.10.10.11 vrf VRF_CORP` and `vrf VRF_PCI` resolve to distinct VNIs (`50001` vs `50002`), and `show ip route 10.255.1.12` shows two ECMP Spine next-hops.',
    comparisonTable: {
      title: 'Packet Walks #10–#15 Cross-Leaf & Underlay Comparison Matrix',
      headers: ['Walk ID', 'Scenario', 'Wire VNI', 'Inner DMAC on Wire', 'Outer Src -> Dst VTEP'],
      rows: [
        ['Packet Walk #10', 'Cross-Leaf Symmetric IRB', '`50001` (L3VNI)', 'Leaf-2 RMAC (`0000.1111.0012`)', '`10.255.1.11 -> 10.255.1.12`'],
        ['Packet Walk #11', 'Cross-Leaf Asymmetric IRB', '`10020` (L2VNI)', '`Host-A5` (`0050.5600.0022`)', '`10.255.1.11 -> 10.255.1.12`'],
        ['Packet Walk #12', 'Multi-Tenant `VRF_PCI`', '`50002` (L3VNI)', 'Leaf-2 RMAC (`0000.1111.0012`)', '`10.255.1.11 -> 10.255.1.12`'],
        ['Packet Walk #13', 'Border Type-5 Return', '`50001` (L3VNI)', 'Leaf-1 RMAC (`0000.1111.0011`)', '`10.255.1.21 -> 10.255.1.11`'],
        ['Packet Walk #14', 'vPC Anycast VTEP RMAC', '`50001` (L3VNI)', 'vPC Virtual RMAC (`0200.0aff.0134`)', '`10.255.1.11 -> 10.255.1.134`'],
        ['Packet Walk #15', 'Spine ECMP Rewrite', '`50001` (opaque)', 'Leaf-2 RMAC (untouched)', 'Outer MACs rewritten per Spine hop']
      ]
    },
    troubleshooting: [
      {
        symptom: 'In `Packet Walk #14`, Symmetric IRB traffic from Leaf-1 to `Host-VPC2` succeeds 50% of the time and drops 50% of the time',
        causes: [
          'Leaf-3 and Leaf-4 failed to derive the identical vPC Virtual RMAC (or one peer lost `vpc` peer-link/keepalive sync) while still advertising `10.255.1.134/32` into the underlay.',
          'One vPC peer is missing `member vni 50001 associate-vrf` or `ip forward` on `Vlan3001`, dropping half of the ECMP flows.'
        ],
        resolution: [
          'Check `show nve peers` on Leaf-1 and `show nve interface nve1 detail` on both Leaf-3 and Leaf-4 to confirm matching shared vPC RMAC (`0200.0aff.0134`).',
          'Audit `show nve vni 50001` and `show interface Vlan3001` on both vPC peers for identical `Up` and `ip forward` state.'
        ]
      },
      {
        symptom: 'In `Packet Walk #15`, large TCP packets drop across Spine-2 while small ICMP pings succeed',
        causes: [
          'Underlay routed interface between Spine-2 and Leaf-2 was left at default `mtu 1500` instead of jumbo (`9216`), dropping 1550+ byte VXLAN packets with DF=1.',
          'Only one ECMP Spine path has a mismatched MTU, causing hash-dependent 50% packet drops.'
        ],
        resolution: [
          'Verify `show interface Eth1/50 | include MTU` across ALL Leaf-Spine links (both Spine-1 and Spine-2) and set `mtu 9216`.',
          'Test underlay jumbo path end-to-end using `ping 10.255.1.12 source 10.255.1.11 packet-size 1600 df-bit`.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Verifying Cross-Leaf Walks #10–#15 on Multi-Tenant & vPC Topologies',
      objectives: [
        'Compare wire VNI and RMAC headers for `#10` (Symmetric) vs `#11` (Asymmetric) and `#12` (`VRF_PCI`)',
        'Verify vPC shared RMAC (`#14`) and Spine ECMP path hashing (`#15`)'
      ],
      steps: [
        'Run simultaneous traffic inside `VRF_CORP` (`#10`) and `VRF_PCI` (`#12`) for overlapping `10.10.10.11 -> 10.10.20.22` and verify `show nve vni` increments `50001` and `50002` independently.',
        'Trace `Host-A1 -> Host-VPC2` (`#14`) and inspect `show nve peers` on Leaf-1 for `10.255.1.134` and its shared vPC Virtual RMAC.',
        'Verify Spine ECMP distribution across Spine-1 and Spine-2 using `show routing hash` and `ping ... df-bit packet-size 1600`.'
      ]
    },
    interviewQA: [
      { q: 'Why does a Spine switch in Packet Walk #15 never need to know anything about tenant VRFs, L3VNI `50001`, or Host MACs?', a: 'B1-B2: Spines only route the outer VTEP IP addresses (`10.255.1.11 -> 10.255.1.12`) in the default underlay VRF. Senior Detail: To Spine-1 and Spine-2, a VXLAN packet is just an ordinary IPv4/UDP packet between two loopback `/32` endpoints. Spines rewrite only the outer Ethernet link MACs and decrement outer IP TTL, keeping all tenant VRFs, L2VNIs, L3VNIs, and inner RMACs completely invisible to the Spine ASIC.', difficulty: 'Foundation' },
      { q: 'How does NX-OS prevent RMAC mismatch drops when ECMP sends Symmetric IRB traffic to a vPC Anycast VTEP (`10.255.1.134`) in Packet Walk #14?', a: 'B1-B2: Both vPC peer switches share an identical virtual Router MAC tied to their shared Anycast VTEP IP. Senior Detail: When `10.255.1.134` is configured as the secondary loopback IP on both Leaf-3 and Leaf-4, NX-OS deterministically derives and programs the exact same vPC Virtual RMAC (`0200.0aff.0134`) into hardware on both peers. Regardless of which Spine ECMP link delivers the packet, the receiving peer accepts that DMAC and routes inside `VRF_CORP`.', difficulty: 'Intermediate' },
      { q: 'What breaks if an eBGP Spine without `retain route-target all` or with `next-hop-self` sits between Leaf-1 and Border-1 in Packet Walk #13?', a: 'B1-B2: If the Spine changes the EVPN Next-Hop to itself, Leaf-1 tries to send VXLAN traffic to the Spine instead of Border-1. Senior Detail: In eBGP EVPN fabrics, Spines must explicitly preserve the advertising VTEP’s Next-Hop (`next-hop-unchanged`) and keep the RMAC Extended Community intact. Otherwise Leaf-1 encapsulates `L3VNI 50001` toward the Spine loopback (which has no `nve1` interface), dropping all external Border traffic.', difficulty: 'Senior' },
      { q: 'In Packet Walk #12, why can `VRF_CORP` and `VRF_PCI` both use `10.10.10.11 -> 10.10.20.22` between the exact same Leaf-1 and Leaf-2 VTEPs (`10.255.1.11 -> 10.255.1.12`) without packet mix-ups?', a: 'B1-B2: Each tenant VRF uses its own unique L3VNI (`50001` vs `50002`) in the VXLAN header, so the receiving Leaf puts each packet into a separate hardware VRF table. Senior Detail: Although the outer VTEP IPs (`10.255.1.11 -> 10.255.1.12`) and inner RMACs (`0000.1111.0011 -> 0000.1111.0012`) are identical, `VRF_CORP` stamps `VNI 50001` while `VRF_PCI` stamps `VNI 50002`. Leaf-2 decapsulates the VNI into its respective transit SVI (`Vlan3001` vs `Vlan3002`), switching into completely partitioned hardware `VRF_ID` FIBs.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'RFC 9135: Integrated Routing and Bridging (IRB) in EVPN', url: REFS.rfc9135 },
      { label: 'RFC 9136: IP Prefix Advertisement in EVPN', url: REFS.rfc9136 },
      { label: 'Cisco NX-OS 10.4(x) Configuring VXLAN BGP EVPN', url: REFS.nxVxlanEvpn104 }
    ]
  });

  // =========================================================================
  // 11. evpn5d2b-irb-walks-external-shared (Packet Walks #16 - #20)
  // =========================================================================
  addTopic(cisco, CAT, SUB_IRB, {
    id: 'evpn5d2b-irb-walks-external-shared',
    title: 'Annotated Packet Walks (#16–#20): Border VRF-Lite FW, Type-5 Return, Shared DNS Leak, Remote Glean & NGFW Hairpin',
    level: 'Principal',
    studyTime: '3.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Trace Packet Walks #16 through #20 across fabric perimeters and shared services: VRF-A to Border VRF-Lite eBGP FW, FW return via Type-5, inter-tenant shared-services DNS leak, silent-host ARP gleaning across Symmetric IRB, and NGFW security hairpinning.',
    tags: ['Packet Walk', 'Border Leaf', 'VRF-Lite', 'Route Leaking', 'Silent Host', 'NGFW Hairpin'],
    overview: 'Real-world enterprise EVPN fabrics rarely stay purely east-west inside a single tenant. Packets must exit via **Border Leaves** over **VRF-Lite eBGP** to perimeter firewalls (`#16`, `#17`), cross tenant boundaries to **Shared Services** like DNS/AD via RT route-leaking (`#18`), wake up **silent hosts** whose `/32` Type-2 routes do not yet exist (`#19`), and **hairpin** between security zones through an external **NGFW** (`#20`). **Packet Walks #16–#20** map every header rewrite, VRF transition, and return-path dependency across all five advanced flows.',
    keyConcepts: [
      { term: 'Why Border Leaves Bridge VXLAN EVPN to VRF-Lite eBGP (`#16`, `#17`)', detail: 'Most perimeter NGFWs do not speak VXLAN EVPN natively. **Border-1** terminates `L3VNI 50001` (`VRF_CORP`) on its fabric side and peers over **802.1Q VRF-Lite subinterfaces** (`Eth1/10.100`, `vrf member VRF_CORP`) with `NGFW-1` via eBGP, redistributing/advertising `0.0.0.0/0` or `203.0.113.0/24` into EVPN as **Type-5 IP Prefix routes**.' },
      { term: 'Inter-Tenant Shared Services via L3VNI Cross-Import (`#18`)', detail: 'When `VRF_CORP` imports `RT 65100:50099` (from `VRF_SHARED`), Leaf-1 installs `10.99.99.53/32` (`Shared-DNS` on Leaf-2) into `VRF_CORP`’s FIB—**crucially keeping the egress encapsulation pointing to `L3VNI 50099` (`VRF_SHARED`)**, so Leaf-2 decapsulates straight into `VRF_SHARED` without leaking the packet back into `VRF_CORP`.' },
      { term: 'Remote Silent-Host Gleaning Across Symmetric IRB (`#19`)', detail: 'If `Silent-A6` (`10.10.20.99`) on Leaf-2 has never transmitted a packet, no Type-2 `/32` exists. Leaf-1 matches Leaf-2’s **Type-5 `/24`** route (`10.10.20.0/24` via `L3VNI 50001`), encapsulates the packet to Leaf-2, and **Leaf-2**’s second L3 lookup hits the local `Vlan20` glean adjacency—triggering ARP on Leaf-2 (`VLAN 20`) and publishing `Silent-A6`’s Type-2 `/32` to the fabric!' }
    ],
    architectureDetails: [
      {
        term: 'Packet Walk #16: VRF-A -> Border VRF-Lite eBGP FW (`Host-A1` `10.10.10.11` -> `203.0.113.50` via `NGFW-1`)',
        title: 'Packet Walk #16: VRF-A -> Border VRF-Lite eBGP FW (`Host-A1` `10.10.10.11` -> `203.0.113.50` via `NGFW-1`)',
        detail: '**Ingress Interface:** Leaf-1 `Eth1/1` | **Ingress VLAN:** `VLAN 10` | **Src/Dst Endpoint:** `Host-A1` (`10.10.10.11`, `0050.5600.0011`) -> External Server (`203.0.113.50`, routed via `NGFW-1` `198.51.100.2`) | **Src/Dst VTEP:** `10.255.1.11` (Leaf-1) -> `10.255.1.21` (Border-1) | **Tenant VRF:** `VRF_CORP` | **L2VNI:** Ingress `10010` (`N/A` on Border egress) | **L3VNI:** `50001` | **First Routing Lookup:** `Leaf-1 VRF_CORP FIB matches Type-5 0.0.0.0/0 (or 203.0.113.0/24) -> Next-Hop 10.255.1.21, L3VNI 50001, RMAC 0000.1111.0021 (TTL - 1)` | **Second Routing Lookup:** `Border-1 decapsulates VNI 50001 -> validates RMAC 0000.1111.0021 -> VRF_CORP FIB matches eBGP next-hop 198.51.100.2 on Eth1/10.100 (TTL - 1)` | **Inner MAC transforms:** `{0050.5600.0011 -> 0000.2222.3333}` -> wire `{0000.1111.0011 -> 0000.1111.0021}` -> VRF-Lite egress `{Border-1_Eth1/10.100_MAC -> NGFW-1_MAC}` (802.1Q tag `100` applied) | **Outer VXLAN headers:** `Outer IP (10.255.1.11 -> 10.255.1.21)`, `UDP Dst=4789`, `VXLAN (I=1, VNI=50001)` | **Egress Interface:** Leaf-1 `Eth1/49` -> Spine -> Border-1 `Eth1/10.100` (dot1q `100`) -> `NGFW-1` | **Return-Path dependencies:** Border-1 must advertise `10.10.10.0/24` (via `VRF_CORP` eBGP) to `NGFW-1` so `NGFW-1` routes `203.0.113.50 -> 10.10.10.11` back into `Eth1/10.100`.'
      },
      {
        term: 'Packet Walk #17: Return from FW via Border Type-5 (`203.0.113.50` -> `NGFW-1` -> Border-1 -> `Host-A1`)',
        title: 'Packet Walk #17: Return from FW via Border Type-5 (`203.0.113.50` -> `NGFW-1` -> Border-1 -> `Host-A1`)',
        detail: '**Ingress Interface:** Border-1 `Eth1/10.100` (`VRF_CORP` VRF-Lite) | **Ingress VLAN:** `802.1Q 100` | **Src/Dst Endpoint:** External (`203.0.113.50`) via `NGFW-1` (`198.51.100.2`) -> `Host-A1` (`10.10.10.11`, `0050.5600.0011`) | **Src/Dst VTEP:** `10.255.1.21` (Border-1) -> `10.255.1.11` (Leaf-1) | **Tenant VRF:** `VRF_CORP` | **L2VNI:** `N/A` on Border / `10010` on Leaf-1 egress | **L3VNI:** `50001` | **First Routing Lookup:** `Border-1 VRF_CORP FIB matches Leaf-1’s Type-2 10.10.10.11/32 (or Type-5 10.10.10.0/24 advertised by Leaf-1) -> Next-Hop 10.255.1.11, L3VNI 50001, RMAC 0000.1111.0011 (TTL - 1)` | **Second Routing Lookup:** `Leaf-1 decapsulates VNI 50001 -> validates RMAC 0000.1111.0011 -> VRF_CORP FIB matches 10.10.10.11 -> Vlan10 ARP 0050.5600.0011 on Eth1/1 (TTL - 1)` | **Inner MAC transforms:** `{NGFW-1_MAC -> Border-1_Eth1/10.100_MAC}` -> wire `{0000.1111.0021 -> 0000.1111.0011}` -> egress `{0000.2222.3333 -> 0050.5600.0011}` | **Outer VXLAN headers:** `Outer IP (10.255.1.21 -> 10.255.1.11)`, `UDP Dst=4789`, `VXLAN (I=1, VNI=50001)` | **Egress Interface:** Border-1 uplink -> Spine -> Leaf-1 `Eth1/1` (access VLAN 10) | **Return-Path dependencies:** Leaf-1 must export `10.10.10.0/24` (`advertise l2vpn evpn` + `redistribute direct`) as Type-5 (or `/32` Type-2) to Border-1, and dual Border Leaves (`Border-1`/`Border-2`) must maintain stateful `NGFW-1` session symmetry.'
      },
      {
        term: 'Packet Walk #18: Inter-Tenant Shared-Services DNS Leak (`Host-A1` `VRF_CORP` -> `Shared-DNS` `10.99.99.53` in `VRF_SHARED`)',
        title: 'Packet Walk #18: Inter-Tenant Shared-Services DNS Leak (`Host-A1` `VRF_CORP` -> `Shared-DNS` `10.99.99.53` in `VRF_SHARED`)',
        detail: '**Ingress Interface:** Leaf-1 `Eth1/1` | **Ingress VLAN:** `VLAN 10` (`VRF_CORP`) | **Src/Dst Endpoint:** `Host-A1` (`10.10.10.11`, `0050.5600.0011`) -> `Shared-DNS` (`10.99.99.53`, `0050.5600.9953` on Leaf-2) | **Src/Dst VTEP:** `10.255.1.11` (Leaf-1) -> `10.255.1.12` (Leaf-2) | **Tenant VRF:** Ingress `VRF_CORP` -> Egress `VRF_SHARED` (route-leaked) | **L2VNI:** Ingress `10010` / Egress `10099` | **L3VNI:** `50099` (Target VRF’s L3VNI carried forward!) | **First Routing Lookup:** `Leaf-1 VRF_CORP FIB matches leaked EVPN route 10.99.99.53/32 (imported via RT 65100:50099) -> Next-Hop 10.255.1.12, L3VNI 50099 (from VRF_SHARED export!), RMAC 0000.1111.0012 (TTL - 1)` | **Second Routing Lookup:** `Leaf-2 decapsulates VNI 50099 -> maps to Vlan3099 (VRF_SHARED) -> VRF_SHARED FIB matches 10.99.99.53 -> Vlan99 Eth1/8 (TTL - 1)` | **Inner MAC transforms:** `{0050.5600.0011 -> 0000.2222.3333}` -> wire `{0000.1111.0011 -> 0000.1111.0012}` -> egress `{0000.2222.3333 -> 0050.5600.9953}` | **Outer VXLAN headers:** `Outer IP (10.255.1.11 -> 10.255.1.12)`, `UDP Dst=4789`, `VXLAN (I=1, VNI=50099)` | **Egress Interface:** Leaf-1 `Eth1/49` -> Spine -> Leaf-2 `Eth1/8` (`VLAN 99`) | **Return-Path dependencies:** `VRF_SHARED` on Leaf-2 MUST import `10.10.10.0/24` (via `RT 65100:50001` filtered by import `route-map` to prevent full-mesh tenant leak) so DNS reply returns inside **`L3VNI 50001`** (`VRF_CORP`’s L3VNI) back to Leaf-1!'
      },
      {
        term: 'Packet Walk #19: Silent Host Gleaning Across Symmetric IRB (`Host-A1` Leaf-1 -> `Silent-A6` `10.10.20.99` on Leaf-2)',
        title: 'Packet Walk #19: Silent Host Gleaning Across Symmetric IRB (`Host-A1` Leaf-1 -> `Silent-A6` `10.10.20.99` on Leaf-2)',
        detail: '**Ingress Interface:** Leaf-1 `Eth1/1` | **Ingress VLAN:** `VLAN 10` | **Src/Dst Endpoint:** `Host-A1` (`10.10.10.11`) -> `Silent-A6` (`10.10.20.99`, zero ARP/MAC/Type-2 yet) | **Src/Dst VTEP:** `10.255.1.11` (Leaf-1) -> `10.255.1.12` (Leaf-2) | **Tenant VRF:** `VRF_CORP` | **L2VNI:** Ingress `10010` / Egress `10020` | **L3VNI:** `50001` | **First Routing Lookup:** `Leaf-1 VRF_CORP FIB has no /32 Type-2 for 10.10.20.99, so LPM matches Leaf-2’s Type-5 10.10.20.0/24 -> Next-Hop 10.255.1.12, L3VNI 50001, RMAC 0000.1111.0012 (TTL - 1)` | **Second Routing Lookup:** `Leaf-2 decapsulates VNI 50001 -> VRF_CORP FIB hits local connected 10.10.20.0/24 Glean adjacency on Vlan20 -> punts packet to Leaf-2 CPU -> Leaf-2 broadcasts ARP Request for 10.10.20.99 on Vlan20` | **Inner MAC transforms:** Wire `{0000.1111.0011 -> 0000.1111.0012}`; Leaf-2 ARP Request `{0000.2222.3333 -> ffff.ffff.ffff}`; once `Silent-A6` answers ARP, Leaf-2 installs ARP + exports Type-2 `/32` (`0050.5600.0099`), and subsequent packets deliver `{0000.2222.3333 -> 0050.5600.0099}` | **Outer VXLAN headers:** `Outer IP (10.255.1.11 -> 10.255.1.12)`, `UDP Dst=4789`, `VXLAN (I=1, VNI=50001)` | **Egress Interface:** Leaf-2 `Eth1/4` (access VLAN 20) | **Return-Path dependencies:** Leaf-2 MUST advertise `10.10.20.0/24` as an **EVPN Type-5 route** (`redistribute direct` + `advertise l2vpn evpn` under `VRF_CORP`); without Type-5 `/24` advertisement, Leaf-1 drops packets to silent hosts immediately.'
      },
      {
        term: 'Packet Walk #20: Hairpin Through NGFW (`Host-A1` VLAN 10 `VRF_WEB` -> `NGFW-1` -> `Host-A5` VLAN 20 `VRF_APP`)',
        title: 'Packet Walk #20: Hairpin Through NGFW (`Host-A1` VLAN 10 `VRF_WEB` -> `NGFW-1` -> `Host-A5` VLAN 20 `VRF_APP`)',
        detail: '**Ingress Interface:** Leaf-1 `Eth1/1` (`VRF_WEB`) -> Border-1 `Eth1/10.100` -> `NGFW-1` -> Border-1 `Eth1/10.200` (`VRF_APP`) -> Leaf-2 `Eth1/2` | **Ingress VLAN:** `VLAN 10` (`VRF_WEB`) -> VRF-Lite `100`/`200` -> `VLAN 20` (`VRF_APP`) | **Src/Dst Endpoint:** `Host-A1` (`10.10.10.11`) -> `Host-A5` (`10.10.20.22`) | **Src/Dst VTEP:** Leg 1: `10.255.1.11 -> 10.255.1.21` (`L3VNI 50001`); Leg 2: `10.255.1.21 -> 10.255.1.12` (`L3VNI 50003`) | **Tenant VRF:** `VRF_WEB` (`50001`) -> `NGFW-1` Zone Inspection -> `VRF_APP` (`50003`) | **L2VNI:** `10010` (ingress) / `10020` (egress) | **L3VNI:** Leg 1: `50001` (`VRF_WEB`) | Leg 2: `50003` (`VRF_APP`) | **First Routing Lookup:** `Leg 1: Leaf-1 VRF_WEB matches Border-1 Type-5 summary/default -> L3VNI 50001 to Border-1 -> Border-1 routes out Eth1/10.100 to NGFW-1` | **Second Routing Lookup:** `Leg 2: NGFW-1 inspects policy, routes out Eth1/10.200 into Border-1 VRF_APP -> Border-1 matches 10.10.20.22/32 -> L3VNI 50003 to Leaf-2 -> Leaf-2 routes VRF_APP out Vlan20` | **Inner MAC transforms:** `Leg 1: {Host-A1 -> DAG} -> {Leaf-1 RMAC -> Border-1 RMAC} -> {Border-1 -> NGFW-1}`; `Leg 2: {NGFW-1 -> Border-1} -> {Border-1 RMAC -> Leaf-2 RMAC} -> {DAG -> Host-A5}` | **Outer VXLAN headers:** `Leg 1: (10.255.1.11 -> 10.255.1.21, VNI=50001)`; `Leg 2: (10.255.1.21 -> 10.255.1.12, VNI=50003)` | **Egress Interface:** Leaf-2 `Eth1/2` (`VLAN 20`) | **Return-Path dependencies:** Zero direct RT leaking between `VRF_WEB` and `VRF_APP`; both VRFs learn only `NGFW-1`’s Border Type-5 summary routes, forcing return traffic (`Host-A5 -> Host-A1`) to hairpin back through `NGFW-1` symmetrically (`50003 -> NGFW-1 -> 50001`).'
      },
          'Precondition & Risk: Confirm explicit Border Leaf Type-5 return routes and firewall statefulness before routing external/shared-service flows across the fabric.'
        ],
    cliConfigs: [
      {
        title: 'Border-1 VRF-Lite eBGP + Type-5 Export & Leaf-2 Connected Subnet Type-5 Advertisement (Simulated evidence)',
        label: 'Border-1 VRF-Lite eBGP + Type-5 Export & Leaf-2 Connected Subnet Type-5 Advertisement (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Border-1 VRF-Lite interface to NGFW-1
interface Ethernet1/10.100
  encapsulation dot1q 100
  vrf member VRF_CORP
  ip address 198.51.100.1/30
  no shutdown
!
route-map RM_DIRECT_TO_EVPN permit 10
!
router bgp 65100
  vrf VRF_CORP
    address-family ipv4 unicast
      redistribute direct route-map RM_DIRECT_TO_EVPN
      advertise l2vpn evpn
    neighbor 198.51.100.2
      remote-as 65200
      address-family ipv4 unicast`
      },
      {
        title: 'Verifying Type-5 Default/Subnet Export, Route-Leaked L3VNI & Silent-Host ARP Glean (Simulated evidence)',
        label: 'Verifying Type-5 Default/Subnet Export, Route-Leaked L3VNI & Silent-Host ARP Glean (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show bgp l2vpn evpn route-type 5 vrf VRF_CORP
show ip route 10.99.99.53 vrf VRF_CORP detail
show ip route 10.10.20.0/24 vrf VRF_CORP detail
show ip arp 10.10.20.99 vrf VRF_CORP
show bgp vrf VRF_CORP ipv4 unicast neighbors 198.51.100.2`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show ip route 10.99.99.53 vrf VRF_CORP detail` displays `segid: 50099` (target `VRF_SHARED` L3VNI), `show bgp l2vpn evpn route-type 5` displays both Border-1’s `0.0.0.0/0` (`50001`) and Leaf-2’s `10.10.20.0/24` (`50001`), and pinging silent `10.10.20.99` triggers ARP glean on Leaf-2 followed by Type-2 `/32` learning.',
    comparisonTable: {
      title: 'Packet Walks #16–#20 Perimeter, Shared-Service & Glean Summary',
      headers: ['Walk ID', 'Flow Scenario', 'Wire L3VNI(s)', 'Key EVPN Route Type', 'Critical Return Dependency'],
      rows: [
        ['Packet Walk #16', 'VRF-A -> Border VRF-Lite FW', '`50001`', 'Border Type-5 (`0.0.0.0/0`)', 'Border advertises `10.10.10.0/24` to `NGFW-1`'],
        ['Packet Walk #17', 'FW Return via Border Type-5', '`50001`', 'Leaf Type-2 `/32` or Type-5 `/24`', 'Leaf `redistribute direct` + `advertise l2vpn evpn`'],
        ['Packet Walk #18', 'Shared-Services DNS Leak', 'Fwd `50099` / Rev `50001`', 'Cross-RT Imported Type-2/Type-5', 'Bidirectional filtered RT import on `VRF_SHARED`'],
        ['Packet Walk #19', 'Silent Host Remote Glean', '`50001`', 'Leaf-2 Type-5 `/24` -> Type-2 `/32`', 'Connected `/24` must be exported as Type-5'],
        ['Packet Walk #20', 'NGFW Multi-VRF Hairpin', 'Leg1 `50001` / Leg2 `50003`', 'Per-VRF Border Type-5 Routes', 'Zero direct leak between `VRF_WEB` & `VRF_APP`']
      ]
    },
    troubleshooting: [
      {
        symptom: 'In `Packet Walk #19`, silent host `10.10.20.99` on Leaf-2 is completely unreachable from Leaf-1 until someone pings it from Leaf-2 directly',
        causes: [
          'Leaf-2 did not configure `redistribute direct` + `advertise l2vpn evpn` under `router bgp -> vrf VRF_CORP`, so only `/32` Type-2 host routes exist—not the `/24` Type-5 route `10.10.20.0/24`.',
          'An outbound `route-map` blocked `/24` connected subnets from exporting into EVPN Type-5.'
        ],
        resolution: [
          'Configure `redistribute direct route-map RM_DIRECT_TO_EVPN` and `advertise l2vpn evpn` under `router bgp -> vrf VRF_CORP` on every Leaf.',
          'Verify `show bgp l2vpn evpn route-type 5` on Leaf-1 contains `10.10.20.0/24` with Next-Hop `10.255.1.12` and `L3VNI 50001`.'
        ]
      },
      {
        symptom: 'In `Packet Walk #18`, DNS queries from `Host-A1` reach `Shared-DNS` (`10.99.99.53`), but `Shared-DNS` responses never return to `Host-A1`',
        causes: [
          'Engineer imported `RT 65100:50099` into `VRF_CORP`, but forgot the reverse import (`RT 65100:50001` with prefix filter) into `VRF_SHARED`.',
          'Both `VRF_CORP` and `VRF_PCI` overlap on `10.10.10.0/24` and both leaked into `VRF_SHARED`, causing ambiguous return routing.'
        ],
        resolution: [
          'Verify `show ip route 10.10.10.11 vrf VRF_SHARED` shows `segid: 50001` pointing to Leaf-1 `10.255.1.11`.',
          'Never leak overlapping RFC 1918 tenant subnets directly into `VRF_SHARED`; NAT or use non-overlapping shared transit ranges.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Executing Walks #16–#20 (Border Type-5, Shared DNS, Silent Glean & NGFW Hairpin)',
      objectives: [
        'Prove why Type-5 `/24` connected-subnet export (`redistribute direct`) is mandatory for silent-host reachability (`#19`)',
        'Trace asymmetric L3VNI usage (`50099` forward / `50001` reverse) on route-leaked shared services (`#18`)'
      ],
      steps: [
        'Disable `redistribute direct` on Leaf-2 `VRF_CORP`, clear ARP for `10.10.20.99`, and confirm `Host-A1` cannot reach `10.10.20.99`; re-enable `redistribute direct` and watch Type-5 `/24` trigger remote glean on Leaf-2.',
        'Configure `VRF_SHARED` (`L3VNI 50099`) with filtered RT import/export to `VRF_CORP` (`L3VNI 50001`) and verify `show ip route vrf VRF_CORP detail` uses `segid: 50099` outbound.',
        'Trace Border-1 VRF-Lite eBGP peering (`#16`/`#17`) and verify `show bgp l2vpn evpn route-type 5` propagates `0.0.0.0/0` across the fabric.'
      ]
    },
    interviewQA: [
      { q: 'Why does Symmetric IRB still need EVPN Type-5 `/24` connected-subnet routes (`redistribute direct`) when Type-2 `/32` host routes already exist?', a: 'B1-B2: Without `/24` Type-5 routes, traffic to a silent host that has never sent an ARP packet fails on the ingress Leaf before reaching the egress Leaf. Senior Detail: In Packet Walk #19, `Silent-A6` (`10.10.20.99`) has no Type-2 `/32` in BGP. Advertising `10.10.20.0/24` as Type-5 allows Leaf-1 to encapsulate the packet via `L3VNI 50001` to Leaf-2, where Leaf-2’s local `Vlan20` glean adjacency triggers ARP and resolves the silent host.', difficulty: 'Foundation' },
      { q: 'In Packet Walk #18 (inter-tenant shared services from `VRF_CORP` to `VRF_SHARED`), which L3VNI is stamped in the VXLAN header on the forward packet vs return packet?', a: 'B1-B2: Forward packets carry the destination `VRF_SHARED` L3VNI (`50099`), and return packets carry `VRF_CORP`’s L3VNI (`50001`). Senior Detail: Under BGP EVPN route-leaking, an exported route always carries the **originating VRF’s L3VNI** (`50099` for `10.99.99.53`). Leaf-1 imports that route into `VRF_CORP` and encapsulates into `L3VNI 50099` so Leaf-2 decapsulates directly into `VRF_SHARED`; Leaf-2 reverses the process using `L3VNI 50001` back to `VRF_CORP`.', difficulty: 'Intermediate' },
      { q: 'Why do security teams deploy two separate VRFs (`VRF_WEB` `50001` and `VRF_APP` `50003`) for NGFW hairpinning (Packet Walk #20) instead of putting both VLANs in one VRF?', a: 'B1-B2: If both VLANs sit in the same VRF, every Leaf routes between them directly in hardware and bypasses the firewall completely. Senior Detail: Distributed Anycast Gateway routes intra-VRF subnets directly on the ingress Leaf (`Packet Walk #05`/`#10`). Separating zones into `VRF_WEB` and `VRF_APP` with zero direct RT leaking forces both subnets to send inter-zone traffic toward Border-1’s Type-5 summaries, compelling inspection through `NGFW-1`.', difficulty: 'Senior' },
      { q: 'What happens in Packet Walk #16/#17 if two Border Leaves (`Border-1` and `Border-2`) advertise equal-cost Type-5 `0.0.0.0/0` routes to an active/standby stateful NGFW pair without path preference?', a: 'B1-B2: Return traffic might enter a different Border Leaf or firewall node than the outbound flow, causing stateful firewall drops. Senior Detail: Leaves will ECMP outbound flows across `Border-1` and `Border-2`. If `NGFW-1` runs Active/Standby or independent stateful tables across two VRF-Lite links, asymmetric Border traversal breaks TCP state unless Active-Active clustering, BGP Local-Pref/AS-Path pinning, or an inline Service Leaf cluster is used.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco NX-OS 10.4(x) Configuring Route Leaking in VXLAN BGP EVPN', url: REFS.nxVxlanRouteLeak104 },
      { label: 'RFC 9136: IP Prefix Advertisement in EVPN', url: REFS.rfc9136 },
      { label: 'RFC 9135: Integrated Routing and Bridging (IRB) in EVPN', url: REFS.rfc9135 }
    ]
  });

  // =========================================================================
  // 12. evpn5d2b-irb-shared-services-leaking
  // =========================================================================
  addTopic(cisco, CAT, SUB_IRB, {
    id: 'evpn5d2b-irb-shared-services-leaking',
    title: 'Inter-Tenant Shared Services & Route Leaking: RT Import/Export Policies vs VRF-Lite Hairpin',
    level: 'Principal',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Compare EVPN control-plane Route-Target leaking (import/export route-maps) against external VRF-Lite firewall/router leaking, including overlapping IP constraints and asymmetric L3VNI encapsulation.',
    tags: ['Route Leaking', 'Shared Services', 'Route Target', 'import map', 'VRF-Lite', 'EVPN'],
    overview: 'Multi-tenant fabrics routinely require controlled reachability from isolated tenant VRFs (`VRF_CORP`, `VRF_DEV`) into a common **Shared Services VRF** (`VRF_SHARED` hosting DNS, NTP, Active Directory, backup, or monitoring). Engineers choose between **two architectural patterns**: (1) **BGP EVPN RT Route-Leaking** directly inside the Leaf hardware FIB via `route-target import/export` and `import route-map` filters (zero extra hops, wire-speed ASIC forwarding via target L3VNI), or (2) **External VRF-Lite Leaking** through a Border router or NGFW (adds stateful policy inspection and solves overlapping RFC 1918 NAT, at the cost of hairpinning bandwidth).',
    keyConcepts: [
      { term: 'Granular Prefix Filtering with `import map` / `export map`', detail: 'Never configure blind `route-target both 65100:50099` across multiple tenants; doing so leaks every subnet in `VRF_SHARED` and risks transitive tenant-to-tenant bridging if `VRF_SHARED` re-exports learned routes. Use `export map` on `VRF_SHARED` (or `import map` under `vrf context VRF_CORP -> address-family ipv4 unicast`) matching explicit prefix-lists (`10.99.99.53/32`).' },
      { term: 'NX-OS Local vs Remote VRF Route Leaking Rule', detail: 'When `VRF_CORP` and `VRF_SHARED` reside on **different leaves** (e.g., `Host-A1` on Leaf-1 -> `Shared-DNS` on Leaf-2), EVPN RT leaking uses **L3VNI `50099`** across `nve1`. When **both** VRFs exist on the **same Leaf** (`Leaf-2`), NX-OS leaks locally between `VRF_CORP` and `VRF_SHARED` RIB/FIB tables using `import vrf` / BGP VPNv4/EVPN local import without VXLAN encap.' },
      { term: 'Why Overlapping Tenant Subnets Break Direct RT Leaking', detail: 'If both `VRF_CORP` and `VRF_PCI` use `10.10.10.0/24` and both import into `VRF_SHARED`, `VRF_SHARED` installs competing routes for `10.10.10.0/24` (selecting only one bestpath or breaking return symmetry). Overlapping tenants **must** transit a NAT/NGFW boundary rather than direct EVPN RT leaking.' }
    ],
    architectureDetails: [
      { term: 'Preventing Transitive Tenant-to-Tenant Leakage', title: 'Preventing Transitive Tenant-to-Tenant Leakage', detail: 'By BGP VPN/EVPN split-horizon rules, a route imported from `VRF_CORP` into `VRF_SHARED` is **not** automatically re-exported to `VRF_DEV`—**unless** `VRF_SHARED` explicitly redistributes or re-originates prefixes. Still, enforce strict `export map` prefix-lists on every VRF so only local `VRF_SHARED` prefixes carry `RT 65100:50099`.' },
      { term: 'Type-2 `/32` vs Type-5 `/24` During Route Leaking', title: 'Type-2 `/32` vs Type-5 `/24` During Route Leaking', detail: 'In `Packet Walk #18`, `VRF_CORP`’s `import map` permitting `10.99.99.0/24 le 32` imports both the Type-5 `/24` (`10.99.99.0/24`) and the specific Type-2 `/32` (`10.99.99.53/32`)—all stamped with `L3VNI 50099` and Leaf-2’s RMAC. Remember to match `le 32` in the `ip prefix-list` if you want `/32` host routes imported!' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Enabling `import map` without `le 32` on a `/24` prefix-list drops all `/32` Type-2 routes, leaving only `/24` Type-5 routes; conversely, forgetting `no-advertise` / strict prefix filters when leaking default routes (`0.0.0.0/0`) can accidentally blackhole a tenant’s Internet exit through `VRF_SHARED`.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Before applying RT import/export route-maps on a production tenant VRF, validate exact prefix-list matches with `show bgp l2vpn evpn` and capture `checkpoint pre-route-leak`. If unintended subnets appear in `show ip route vrf VRF_CORP`, immediately run `rollback running-config checkpoint pre-route-leak`.' },
          'Precondition & Risk: Enforce strict prefix-list/route-map filtering on shared-services import/export RTs; overly broad RT imports create unintended inter-tenant lateral reachability.'
        ],
    cliConfigs: [
      {
        title: 'NX-OS 10.4(x) Filtered EVPN Route Leaking Between VRF_CORP and VRF_SHARED (Simulated evidence)',
        label: 'NX-OS 10.4(x) Filtered EVPN Route Leaking Between VRF_CORP and VRF_SHARED (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
ip prefix-list PL_SHARED_SVCS seq 10 permit 10.99.99.53/32
ip prefix-list PL_CORP_TO_SHARED seq 10 permit 10.10.10.0/24 le 32
!
route-map RM_IMP_SHARED permit 10
  match ip address prefix-list PL_SHARED_SVCS
!
route-map RM_IMP_CORP permit 10
  match ip address prefix-list PL_CORP_TO_SHARED
!
vrf context VRF_CORP
  vni 50001
  rd auto
  address-family ipv4 unicast
    route-target both 65100:50001 evpn
    route-target import 65100:50099 evpn
    import map RM_IMP_SHARED
!
vrf context VRF_SHARED
  vni 50099
  rd auto
  address-family ipv4 unicast
    route-target both 65100:50099 evpn
    route-target import 65100:50001 evpn
    import map RM_IMP_CORP`
      },
      {
        title: 'Auditing Leaked EVPN Prefixes, Target L3VNIs & Prefix-List Hit Counts (Simulated evidence)',
        label: 'Auditing Leaked EVPN Prefixes, Target L3VNIs & Prefix-List Hit Counts (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show ip route vrf VRF_CORP 10.99.99.53 detail
show ip route vrf VRF_SHARED 10.10.10.0/24 detail
show bgp l2vpn evpn vrf VRF_CORP
show route-map RM_IMP_SHARED
show ip prefix-list PL_SHARED_SVCS`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show ip route vrf VRF_CORP 10.99.99.53 detail` shows ONLY `10.99.99.53/32` imported from `VRF_SHARED` (using `segid: 50099`), unrelated subnets in `VRF_SHARED` are blocked by `RM_IMP_SHARED`, and `VRF_SHARED` sees `10.10.10.0/24` via `segid: 50001`.',
    comparisonTable: {
      title: 'Shared Services Design: EVPN RT Route-Leaking vs Border VRF-Lite NGFW',
      headers: ['Criteria', 'EVPN Control-Plane RT Leaking', 'Border VRF-Lite / NGFW Leaking'],
      rows: [
        ['Data-Plane Path', 'Direct Leaf-to-Leaf shortest path (`L3VNI`)', 'Hairpins through Border Leaf + external NGFW'],
        ['Throughput & Latency', 'Line-rate Cloud Scale ASIC (zero bottleneck)', 'Bounded by NGFW throughput + extra hops'],
        ['Stateful L4–L7 Policy', 'Stateless L3/L4 ACLs only', 'Full NGFW App-ID, IPS, TLS inspection, NAT'],
        ['Overlapping Tenant IPs', 'Unsupported (RIB collision in `VRF_SHARED`)', 'Supported via Source/Destination NAT on NGFW'],
        ['Operational Complexity', 'Careful `import map` / RT hygiene per VRF', 'Physical/VRF-Lite transit VLANs & eBGP peering']
      ]
    },
    troubleshooting: [
      {
        symptom: 'After adding `import map RM_IMP_SHARED` on `VRF_CORP`, NO routes—not even `VRF_CORP`’s own remote subnets—import anymore',
        causes: [
          'Administrator used `import map` matching ONLY `10.99.99.53/32`, forgetting that on NX-OS `import map` filters ALL imported EVPN routes (both same-VRF `65100:50001` and leaked `65100:50099`) unless own-VRF routes are also permitted!',
          'Implicit `deny` at the end of `RM_IMP_SHARED` dropped all remote `VRF_CORP` routes.'
        ],
        resolution: [
          'Always include a `route-map` sequence matching either `extcommunity` (`RT:65100:50001` for own VRF) or `VRF_CORP`’s own prefixes alongside the leaked shared-services sequence.',
          'Verify `show ip route vrf VRF_CORP` immediately after applying `import map` to ensure intra-VRF routes remain present.'
        ]
      },
      {
        symptom: 'Leaked `10.99.99.0/24` Type-5 route appears in `VRF_CORP`, but `/32` Type-2 host routes for `Shared-DNS` do not import',
        causes: [
          '`ip prefix-list` matched `10.99.99.0/24` exactly without `le 32` or an explicit `/32` entry.',
          'Remote Leaf hosting `Shared-DNS` suppressed Type-2 `/32` export or lacked `L3VNI 50099` RT.'
        ],
        resolution: [
          'Update prefix-list to `permit 10.99.99.53/32` or `permit 10.99.99.0/24 le 32` and verify `show bgp l2vpn evpn route-type 2` carries `RT:65100:50099`.',
          'Confirm `show ip route vrf VRF_CORP` installs `10.99.99.53/32` via `segid: 50099`.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Safe Filtered Route-Leaking Without Breaking Same-VRF Imports',
      objectives: [
        'Leak `10.99.99.53/32` (`VRF_SHARED`) into `VRF_CORP` via `import map` while preserving all intra-`VRF_CORP` routes',
        'Verify the `import map` own-RT permit pitfall and validate bidirectional ping over `50099`/`50001`'
      ],
      steps: [
        'Configure `extcommunity-list` matching `65100:50001` (own VRF) and `prefix-list` matching `10.99.99.53/32` (with `extcommunity` `65100:50099`) inside `RM_IMP_SHARED`.',
        'Apply `import map RM_IMP_SHARED` under `vrf context VRF_CORP` and verify both `10.10.20.22/32` (intra-VRF) and `10.99.99.53/32` (leaked) remain installed.',
        'Confirm `VRF_PCI` cannot reach `10.99.99.53` until explicitly authorized.'
      ]
    },
    interviewQA: [
      { q: 'What dangerous outage happens if you apply an NX-OS `import map` on `VRF_CORP` that permits only the leaked shared-services IP `10.99.99.53/32`?', a: 'B1-B2: It accidentally blocks `VRF_CORP`’s own remote subnets from importing, breaking normal intra-tenant routing! Senior Detail: On Cisco NX-OS, `import map` under `vrf context` filters **every** route imported via EVPN/VPNv4—not just cross-tenant leaked routes. Unless the route-map explicitly permits `VRF_CORP`’s own RT (`extcommunity-list` `65100:50001`) in a separate sequence, all remote `VRF_CORP` Type-2 and Type-5 routes hit the implicit deny.', difficulty: 'Senior' },
      { q: 'Why can’t two tenants with overlapping `10.10.10.0/24` subnets both use direct EVPN RT route-leaking into `VRF_SHARED`?', a: 'B1-B2: `VRF_SHARED` would see two identical `10.10.10.0/24` networks from different tenants and wouldn’t know which tenant should receive return traffic. Senior Detail: Inside `VRF_SHARED`’s single RIB/FIB, `10.10.10.0/24` can only resolve to one tenant’s L3VNI (`50001` or `50002`, or invalid ECMP across VRFs). Overlapping tenants require NAT at a Border NGFW or separate shared-service instances.', difficulty: 'Foundation' },
      { q: 'How does direct EVPN RT route-leaking avoid transitive routing (`Tenant A -> Shared -> Tenant B`)?', a: 'B1-B2: A VRF only exports its own local routes into EVPN, not routes it imported from another tenant VRF. Senior Detail: By BGP VPN/EVPN export rules, routes imported via RT into `VRF_SHARED` are not re-advertised with `VRF_SHARED`’s export RT (`65100:50099`). Therefore `VRF_DEV` importing `65100:50099` only receives `VRF_SHARED`’s native subnets, never `VRF_CORP`’s routes.', difficulty: 'Intermediate' },
      { q: 'When should a Principal architect reject EVPN RT route-leaking in favor of Border VRF-Lite NGFW leaking?', a: 'B1-B2: Whenever stateful firewall inspection, deep packet inspection, NAT, or overlapping IP translation is required between tenants. Senior Detail: EVPN RT leaking enforces only stateless hardware ACLs on SVIs; it cannot track TCP connection state, inspect L7 payloads, or NAT overlapping addresses. Regulated zones (`VRF_PCI` <-> `VRF_CORP`) or external vendor extranets require VRF-Lite hairpinning through an NGFW.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco NX-OS 10.4(x) Configuring Route Leaking in VXLAN BGP EVPN', url: REFS.nxVxlanRouteLeak104 },
      { label: 'RFC 4364: BGP/MPLS IP Virtual Private Networks (VRFs)', url: REFS.rfc4364 }
    ]
  });

  // =========================================================================
  // 13. evpn5d2b-irb-service-insertion-fw
  // =========================================================================
  addTopic(cisco, CAT, SUB_IRB, {
    id: 'evpn5d2b-irb-service-insertion-fw',
    title: 'Service Insertion & NGFW Integration: North-South vs East-West Micro-Perimeters & Stateful Symmetry',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Design deterministic North-South and East-West firewall service insertion on EVPN-VXLAN fabrics without breaking Distributed Anycast Gateway or causing stateful asymmetric drops.',
    tags: ['Service Insertion', 'NGFW', 'Border Leaf', 'Stateful Symmetry', 'East-West', 'VRF-Lite'],
    overview: 'Integrating Next-Generation Firewalls (**NGFWs**) into an EVPN-VXLAN fabric creates a fundamental architectural tension: EVPN Distributed Anycast Gateway is engineered to **shortcut** routing locally on every Leaf (`Packet Walk #05`/`#10`), whereas firewalls require **chokepoint traversal** and **strict bidirectional state symmetry**. Solving this cleanly requires separating **North-South** perimeter insertion (Border VRF-Lite eBGP advertising Type-5 summaries) from **East-West micro-perimeter** insertion (multi-VRF zone segmentation with NGFW hairpinning as in `Packet Walk #20`, or L2 transparent/PBR service chains) while preventing dual-Border asymmetric state splits.',
    keyConcepts: [
      { term: 'North-South vs East-West VRF Boundary Pattern', detail: 'For **North-South**, a single tenant `VRF_CORP` routes freely intra-VRF on Leaves and exits through `Border-1`/`Border-2` via Type-5 `0.0.0.0/0` to `NGFW-1`. For **East-West** inspection between Web and DB tiers, Web sits in `VRF_WEB` (`L3VNI 50001`) and DB sits in `VRF_DB` (`L3VNI 50004`), compelling traffic to hairpin through `NGFW-1` (`Packet Walk #20`).' },
      { term: 'Dual-Border Stateful Firewall Asymmetry Trap', detail: 'If `Border-1` connects to `NGFW-1` and `Border-2` connects to independent `NGFW-2` (not clustered), Leaves ECMP outbound traffic 50/50 across both Border Leaves while return traffic may enter the opposite NGFW—resulting in immediate **TCP SYN-ACK / state-table drops**.' },
      { term: 'Why PBR / Local SVI Redirection Often Breaks at EVPN Scale', detail: 'Attempting to keep Web and DB inside the **same VRF** and steering traffic via Policy-Based Routing (`route-map pbr`) on every Leaf SVI introduces complex per-Leaf policy drift, breaks hardware ECMP symmetry, and struggles with silent hosts. Multi-VRF separation (`VRF_WEB` / `VRF_DB`) uses standard deterministic BGP EVPN routing.' }
    ],
    architectureDetails: [
      { term: 'Fixing Dual-Border Asymmetry (3 Validated Patterns)', title: 'Fixing Dual-Border Asymmetry (3 Validated Patterns)', detail: '(1) **Active/Standby HA NGFW** linked via vPC port-channel to a vPC Border Leaf pair (`Border-1`/`Border-2` sharing Anycast VIP `10.255.1.210`), (2) **Clustered Active/Active NGFW** sharing session state across cluster control links, or (3) **Primary/Backup Type-5 Pinning** (`Local-Pref 200` on `Border-1`, `100` on `Border-2`) so all flows deterministically enter/exit the same stateful NGFW.' },
      { term: 'Avoiding `NGFW` Transit Loops Across Border Leaves', title: 'Avoiding `NGFW` Transit Loops Across Border Leaves', detail: 'When `Border-1` peers eBGP (`AS 65200`) with `NGFW-1` in both `VRF_WEB` and `VRF_DB`, ensure `Border-1` filters `VRF_WEB` prefixes from re-entering via `VRF_WEB` and uses distinct BGP `AS` / `allowas-in` or `as-override` policies carefully so Type-5 routes do not loop back across `NGFW-1`.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never connect a stateful Active/Active non-clustered firewall pair across two non-vPC Border Leaves announcing identical MED/Local-Pref Type-5 routes. Even a 50% ECMP split triggers intermittent TCP timeouts that look like random packet loss rather than an obvious routing outage.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Test stateful failover by shutting `Border-1`’s VRF-Lite subinterface (`Eth1/10.100`) and verifying `NGFW-1` HA / `Border-2` backup convergence within sub-second BFD timers. Capture `checkpoint pre-fw-insert` before modifying Border Type-5 export policies.' },
          'Rollback: Remove the service-insertion VRF route policy or static override from Border/Service Leafs and restore direct Symmetric IRB forwarding via saved checkpoint.'
        ],
    cliConfigs: [
      {
        title: 'Deterministic Border-1 (Primary) vs Border-2 (Backup) Type-5 Pinning with BFD (Simulated evidence)',
        label: 'Deterministic Border-1 (Primary) vs Border-2 (Backup) Type-5 Pinning with BFD (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! On Border-1 (Primary active FW path): set Local-Pref 200 toward EVPN
route-map RM_FW_PRIMARY_IN permit 10
  set local-preference 200
!
! On Border-2 (Standby FW path): set Local-Pref 100 toward EVPN
! route-map RM_FW_BACKUP_IN permit 10 -> set local-preference 100
!
router bgp 65100
  vrf VRF_WEB
    address-family ipv4 unicast
      advertise l2vpn evpn
    neighbor 198.51.100.2
      remote-as 65200
      bfd
      address-family ipv4 unicast
        route-map RM_FW_PRIMARY_IN in`
      },
      {
        title: 'Verifying Single Active Border Type-5 Bestpath & BFD Session Health (Simulated evidence)',
        label: 'Verifying Single Active Border Type-5 Bestpath & BFD Session Health (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show bgp l2vpn evpn 0.0.0.0/0 vrf VRF_WEB
show ip route 0.0.0.0/0 vrf VRF_WEB
show bfd neighbors vrf VRF_WEB
show bgp vrf VRF_WEB ipv4 unicast summary`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show bgp l2vpn evpn 0.0.0.0/0 vrf VRF_WEB` on Leaf-1 displays two paths (`10.255.1.21` with `LP 200` and `10.255.1.22` with `LP 100`) and selects **only** `10.255.1.21` (`Border-1`) as `best`, guaranteeing strict stateful firewall symmetry.',
    comparisonTable: {
      title: 'Firewall Service Insertion Patterns in EVPN-VXLAN',
      headers: ['Insertion Pattern', 'Traffic Steered', 'Scalability & Simplicity', 'Stateful Symmetry Risk'],
      rows: [
        ['North-South Border VRF-Lite', 'Tenant <-> Internet / Campus / WAN', 'High (standard Type-5 `0.0.0.0/0`)', 'Medium (solvable via vPC Border or LP pinning)'],
        ['East-West Multi-VRF Hairpin (`#20`)', 'Inter-zone (`VRF_WEB` <-> `VRF_DB`)', 'High (pure BGP EVPN routing, zero PBR)', 'Medium (must pair with HA/clustered NGFW)'],
        ['Transparent L2 Bump-in-the-Wire', 'Intra-subnet VLAN-to-VLAN pair', 'Low (VLAN pair stretching per FW)', 'Low on single active FW, complex in HA'],
        ['Per-Leaf SVI PBR Steering', 'Selective intra-VRF flows', 'Poor (policy drift & ASIC TCAM load)', 'High (return path often bypasses PBR)']
      ]
    },
    troubleshooting: [
      {
        symptom: 'HTTPS/SSH sessions from `VRF_WEB` to `VRF_DB` (`Packet Walk #20`) connect intermittently or stall right after TCP SYN/SYN-ACK',
        causes: [
          '`Border-1` and `Border-2` advertise identical `Local-Pref` Type-5 routes for `VRF_DB` toward two unclustered firewalls (`NGFW-1`, `NGFW-2`), splitting forward and return legs.',
          'NGFW sees return `SYN-ACK` without having seen the initial `SYN` and drops it as out-of-state.'
        ],
        resolution: [
          'Verify `show bgp l2vpn evpn vrf VRF_WEB` and ensure `Border-1` carries `LP 200` (active) while `Border-2` carries `LP 100` (standby), or terminate an HA/clustered NGFW via vPC to both Border Leaves.',
          'Confirm symmetric `AS_PATH` / `MED` / `LP` in both `VRF_WEB` and `VRF_DB` so forward and return legs hit the identical firewall.'
        ]
      },
      {
        symptom: 'Traffic from `Host-A1` (`VRF_WEB`) reaches `Host-A5` (`VRF_DB`) directly without passing through `NGFW-1`',
        causes: [
          'Someone added `route-target import` between `VRF_WEB` and `VRF_DB`, bypassing `NGFW-1` via direct EVPN route-leaking.',
          '`Host-A1` and `Host-A5` were accidentally placed in the same VRF (`VRF_CORP`).'
        ],
        resolution: [
          'Inspect `show vrf VRF_WEB detail` and `show vrf VRF_DB detail` to confirm zero overlapping Import/Export RTs between the two security VRFs.',
          'Verify `traceroute 10.10.20.22 vrf VRF_WEB` traverses `Border-1 -> NGFW-1 (198.51.100.2) -> Border-1 -> Leaf-2`.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Dual-Border Stateful Symmetry & Multi-VRF NGFW Hairpin Validation',
      objectives: [
        'Eliminate ECMP asymmetric NGFW drops using `Local-Pref 200/100` pinning across `Border-1` and `Border-2`',
        'Validate `VRF_WEB -> NGFW-1 -> VRF_DB` hairpinning and BFD failover timing'
      ],
      steps: [
        'Configure `Border-1` (`LP 200`) and `Border-2` (`LP 100`) peering via VRF-Lite eBGP + BFD to `NGFW-1` in `VRF_WEB` and `VRF_DB`.',
        'Verify on Leaf-1 with `show ip route vrf VRF_WEB` that `10.10.20.0/24` resolves exclusively via `Border-1` (`10.255.1.21`), never ECMP.',
        'Shut down `Border-1` `Eth1/10.100` and verify BFD triggers immediate failover to `Border-2` (`10.255.1.22`).'
      ]
    },
    interviewQA: [
      { q: 'Why does Distributed Anycast Gateway complicate East-West firewalling inside a single VRF?', a: 'B1-B2: Because every Leaf switch automatically routes traffic directly between subnets in the same VRF without sending it to a central firewall. Senior Detail: In EVPN, intra-VRF inter-subnet routing (`VLAN 10 -> VLAN 20`) occurs at hardware speed on the ingress Leaf (`Packet Walk #05`/`#10`). To force East-West traffic through an NGFW cleanly, architects isolate zones into separate VRFs (`VRF_WEB`, `VRF_DB`) so only Border-1 Type-5 routes bridge them via the firewall.', difficulty: 'Foundation' },
      { q: 'What causes 50% TCP connection failures when deploying two independent Border Leaves with non-clustered firewalls?', a: 'B1-B2: Leaves load-balance outbound packets to one Border Leaf/firewall, while return packets come back through the other firewall that has no session state. Senior Detail: With equal-cost EVPN Type-5 paths from `Border-1` and `Border-2`, Leaf ECMP hashing sends `SYN` through `NGFW-1` while `SYN-ACK` from `VRF_DB` may hash onto `Border-2 -> NGFW-2`. Stateful firewalls drop asymmetric half-open flows unless clustered, Active/Standby vPC-attached, or pinned via BGP `Local-Pref`.', difficulty: 'Intermediate' },
      { q: 'How do you connect an Active/Standby NGFW HA pair to two Border Leaves (`Border-1` & `Border-2`) for maximum resiliency without asymmetric routing?', a: 'B1-B2: Configure the two Border Leaves as a vPC pair and attach the Active/Standby firewall over a vPC port-channel. Senior Detail: When `Border-1` and `Border-2` form a vPC pair with shared Anycast VTEP VIP `10.255.1.210`, the Active firewall unit peers over one logical `Po` trunk. Whichever Border Leaf receives a fabric packet can deliver it to the single Active firewall engine, preserving 100% session state symmetry.', difficulty: 'Senior' },
      { q: 'In a multi-VRF NGFW hairpin (`VRF_WEB -> NGFW-1 -> VRF_DB`), what BGP loop-prevention hazard occurs on `Border-1`?', a: 'B1-B2: Border-1 might receive a route from `NGFW-1` that originated from Border-1 itself and reject it due to its own AS number in `AS_PATH`. Senior Detail: When `Border-1` (`AS 65100`) advertises `10.10.10.0/24` from `VRF_WEB` to `NGFW-1` (`AS 65200`), and `NGFW-1` re-advertises it into `VRF_DB` back to `Border-1` (`AS 65100`), `Border-1` sees `65100` in the `AS_PATH` and drops the route unless `allowas-in` or `as-override` (with strict per-VRF prefix filters to prevent loops!) is configured.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco NX-OS 10.4(x) Configuring VXLAN BGP EVPN', url: REFS.nxVxlanEvpn104 },
      { label: 'RFC 9136: IP Prefix Advertisement in EVPN', url: REFS.rfc9136 }
    ]
  });

  // =========================================================================
  // 14. evpn5d2b-irb-ipv6-dual-stack-tenant
  // =========================================================================
  addTopic(cisco, CAT, SUB_IRB, {
    id: 'evpn5d2b-irb-ipv6-dual-stack-tenant',
    title: 'IPv6 & Dual-Stack Tenant IRB: Link-Local Anycast GW, /128 ND Suppression Type-2 & /64 Type-5',
    level: 'Principal',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Engineer dual-stack IPv4/IPv6 EVPN Symmetric IRB on Nexus 9000: consistent fe80::1 link-local Anycast Gateways, ipv6 forward transit SVIs, /128 ND-suppression Type-2 routes, and /64 Type-5 IPv6 prefixes.',
    tags: ['IPv6 IRB', 'Dual-Stack', 'ND Suppression', 'Link-Local', 'Type-2', 'Type-5'],
    overview: 'Deploying IPv6 alongside IPv4 in a multi-tenant EVPN-VXLAN fabric is **not** simply adding `ipv6 address` to an SVI. Because IPv6 replaces ARP with **Neighbor Discovery (ICMPv6 NS/NA)** and hosts default-route via the router’s **link-local (`fe80::`) address** learned in Router Advertisements (RA), dual-stack EVPN requires: (1) explicit **identical `ipv6 address fe80::1 link-local`** on every Leaf hosting that Anycast SVI, (2) **`ipv6 forward`** enabled on the `L3VNI` transit SVI (`Vlan3001`), (3) `address-family ipv6 unicast` inside `vrf context` and `router bgp -> vrf` (`advertise l2vpn evpn`), and (4) **`suppress-arp`** (which suppresses both IPv4 ARP and IPv6 Neighbor Solicitation on NX-OS) driven by `/128` Type-2 MAC/IP routes and `/64` Type-5 IPv6 Prefix routes.',
    keyConcepts: [
      { term: 'Explicit Identical Link-Local Anycast Gateway (`fe80::1`)', detail: 'Without an explicit `ipv6 address fe80::1 link-local` on `interface Vlan10`, each Nexus switch auto-generates a different EUI-64 link-local from its chassis BIA MAC (`fe80::...`). When a dual-stack VM vMotions from Leaf-1 to Leaf-2, its default gateway `fe80::` entry points to a non-existent link-local until RA timers expire—dropping IPv6 traffic.' },
      { term: 'EVPN Type-2 `/128` Host Routes & ND Suppression (`suppress-arp`)', detail: 'When `Host-A1` (`2001:db8:10:10::11`) sends Neighbor Solicitation/Advertisement on `VLAN 10`, Leaf-1 snoops the binding into L2RIB and exports an EVPN **Type-2 MAC/IP** route with `IPLen = 128`, `Label 1 = 10010`, `Label 2 = 50001`, and RMAC. On NX-OS, `suppress-arp` under `nve1 -> member vni 10010` also handles **IPv6 ND suppression**, answering remote NS queries locally without multicast NS flooding.' },
      { term: 'Dual-Stack L3VNI Transit SVI (`ipv6 forward`) & `/64` Type-5 Export', detail: 'Just as missing `ip forward` on `Vlan3001` breaks IPv4 Symmetric IRB, omitting **`ipv6 forward`** on `Vlan3001` breaks cross-leaf IPv6 Symmetric IRB even when IPv4 works! Additionally, `vrf context VRF_CORP` and `router bgp -> vrf VRF_CORP` both need `address-family ipv6 unicast` with `route-target both ... evpn` and `advertise l2vpn evpn` to export `/64` Type-5 routes for silent IPv6 hosts.' }
    ],
    architectureDetails: [
      { term: 'Solicited-Node Multicast (`ff02::1:ff00:0/104`) Behavior in VXLAN', title: 'Solicited-Node Multicast (`ff02::1:ff00:0/104`) Behavior in VXLAN', detail: 'IPv6 Neighbor Solicitation uses destination MAC `3333.ffxx.xxxx` (`ff02::1:ffxx:xxxx`). When `suppress-arp` is enabled and the target `/128` exists in the Leaf’s ND cache (learned from Type-2), the local Leaf proxy-replies with a Neighbor Advertisement (`NA`)—eliminating L2VNI Type-3 BUM replication for ND lookups.' },
      { term: 'Router Advertisement (RA) Suppression & Mobility Hygiene', title: 'Router Advertisement (RA) Suppression & Mobility Hygiene', detail: 'Every Leaf hosting `Vlan10` periodically emits Router Advertisements (`no ipv6 nd suppress-ra` by default on SVIs) with `Source Link-Local = fe80::1` and `Source MAC = 0000.2222.3333`. Because both `fe80::1` and `0000.2222.3333` are identical on all leaves, hosts never see conflicting RA routers.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Watch out for **Duplicate Address Detection (DAD)** false positives on `2001:db8:10:10::1/64` or `fe80::1` if `fabric forwarding mode anycast-gateway` is omitted on one Leaf’s SVI: that Leaf performs DAD NS across `L2VNI 10010`, colliding with sibling leaves and marking the SVI IPv6 address `DUPLICATE`.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Before adding IPv6 Anycast Gateway to an existing IPv4 EVPN tenant, validate `ipv6 forward` on `Vlan3001` and `address-family ipv6 unicast` RTs under `vrf context` in a canary VLAN first; capture `checkpoint pre-ipv6-irb` for instant single-command rollback.' }
    ],
    cliConfigs: [
      {
        title: 'NX-OS 10.4(x) Dual-Stack Tenant VRF, Transit SVI & IPv6 Anycast Gateway Config (Simulated evidence)',
        label: 'NX-OS 10.4(x) Dual-Stack Tenant VRF, Transit SVI & IPv6 Anycast Gateway Config (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
vrf context VRF_CORP
  vni 50001
  rd auto
  address-family ipv4 unicast
    route-target both 65100:50001 evpn
  address-family ipv6 unicast
    route-target both 65100:50001 evpn
!
interface Vlan3001
  no shutdown
  vrf member VRF_CORP
  ip forward
  ipv6 forward
!
interface Vlan10
  no shutdown
  vrf member VRF_CORP
  ip address 10.10.10.1/24
  ipv6 address 2001:db8:10:10::1/64
  ipv6 address fe80::1 link-local
  no ip redirects
  no ipv6 redirects
  fabric forwarding mode anycast-gateway
!
router bgp 65100
  vrf VRF_CORP
    address-family ipv6 unicast
      redistribute direct route-map RM_DIRECT_TO_EVPN
      advertise l2vpn evpn`
      },
      {
        title: 'Verifying IPv6 EVPN Type-2 (/128), Type-5 (/64), ND Cache & Link-Local Anycast (Simulated evidence)',
        label: 'Verifying IPv6 EVPN Type-2 (/128), Type-5 (/64), ND Cache & Link-Local Anycast (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show ipv6 interface Vlan10
show ipv6 route vrf VRF_CORP
show ipv6 neighbors vrf VRF_CORP
show bgp l2vpn evpn | include 2001:db8
show ip arp suppression-cache detail`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show ipv6 interface Vlan10` displays `IPv6 is enabled, link-local address is fe80::1` (status `VALID`, zero `DUPLICATE`), `show bgp l2vpn evpn` lists `/128` Type-2 host routes and `/64` Type-5 prefixes with `L3VNI 50001`, and `show ipv6 route vrf VRF_CORP` resolves cross-leaf IPv6 over `nve1`.',
    comparisonTable: {
      title: 'IPv4 vs IPv6 Symmetric IRB Primitives in NX-OS EVPN',
      headers: ['Mechanism', 'IPv4 EVPN IRB', 'IPv6 EVPN IRB'],
      rows: [
        ['Host Resolution Protocol', 'ARP (Broadcast `ffff.ffff.ffff`)', 'ICMPv6 NS/NA (Solicited-Node `3333.ffxx.xxxx`)'],
        ['Anycast GW Identity', 'Global `10.10.10.1/24` + `0000.2222.3333`', 'Global `/64` + **Explicit `fe80::1 link-local`** + `0000.2222.3333`'],
        ['Transit SVI Knob (`Vlan3001`)', '`ip forward`', '`ipv6 forward` (must be explicitly added!)'],
        ['Type-2 Host Route Length', '`/32` (32-bit IP in EVPN Type-2)', '`/128` (128-bit IP in EVPN Type-2)'],
        ['Type-5 Subnet Prefix', '`/24` via `address-family ipv4 unicast`', '`/64` via `address-family ipv6 unicast`']
      ]
    },
    troubleshooting: [
      {
        symptom: 'IPv4 Symmetric IRB works across Leaf-1 and Leaf-2 in `VRF_CORP`, but cross-leaf IPv6 traffic (`2001:db8:10:10::11 -> 2001:db8:10:20::22`) drops silently',
        causes: [
          'Transit SVI `interface Vlan3001` has `ip forward` configured, but administrator forgot `ipv6 forward`.',
          '`vrf context VRF_CORP` or `router bgp -> vrf VRF_CORP` is missing `address-family ipv6 unicast` with `route-target both ... evpn` and `advertise l2vpn evpn`.'
        ],
        resolution: [
          'Add `ipv6 forward` to `interface Vlan3001` and verify `show ipv6 interface Vlan3001` shows IPv6 forwarding enabled.',
          'Configure `address-family ipv6 unicast` under both `vrf context VRF_CORP` and `router bgp -> vrf VRF_CORP`, then confirm `show ipv6 route vrf VRF_CORP` installs remote `/128` and `/64` routes.'
        ]
      },
      {
        symptom: 'SVI `Vlan10` reports IPv6 `fe80::1` or `2001:db8:10:10::1` in `DUPLICATE` state, disabling IPv6 on the Anycast Gateway',
        causes: [
          '`fabric forwarding mode anycast-gateway` was omitted on one Leaf’s `interface Vlan10`, causing it to transmit DAD Neighbor Solicitations across `L2VNI 10010`.',
          'Another device or misconfigured host on `VLAN 10` actually owns `fe80::1`.'
        ],
        resolution: [
          'Ensure `fabric forwarding mode anycast-gateway` and identical `anycast-gateway-mac` are active on every Leaf before bringing up `interface Vlan10` IPv6.',
          'Bounce `shutdown` / `no shutdown` on `interface Vlan10` after fixing `fabric forwarding mode anycast-gateway` to clear the `DUPLICATE` flag.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Dual-Stack IPv4/IPv6 Symmetric IRB & Link-Local Anycast Migration',
      objectives: [
        'Enable IPv6 Symmetric IRB on `VRF_CORP` (`L3VNI 50001`) with `ipv6 forward` and uniform `fe80::1 link-local`',
        'Observe `/128` Type-2 and `/64` Type-5 routes in BGP EVPN alongside IPv4 `/32` and `/24` entries'
      ],
      steps: [
        'Configure `ipv6 forward` on `Vlan3001`, `address-family ipv6 unicast` in `vrf context VRF_CORP` and `router bgp`, plus `ipv6 address ...` and `fe80::1 link-local` on `Vlan10` (Leaf-1) and `Vlan20` (Leaf-2).',
        'Verify `show ipv6 interface Vlan10` shows `fe80::1` `VALID` (not `DUPLICATE`) and confirm `show bgp l2vpn evpn` carries both `/128` Type-2 and `/64` Type-5 NLRI.',
        'Remove `ipv6 forward` on Leaf-2 `Vlan3001` briefly to observe IPv4 staying up while IPv6 breaks, then restore it.'
      ]
    },
    interviewQA: [
      { q: 'Why must you configure an explicit identical `ipv6 address fe80::1 link-local` on every Leaf’s Anycast SVI?', a: 'B1-B2: IPv6 hosts use the router’s link-local address as their default gateway, so every Leaf must share the exact same link-local address for seamless mobility. Senior Detail: Without an explicit `fe80::1 link-local`, each switch derives a unique EUI-64 link-local from its chassis MAC. When a VM moves between leaves, its cached IPv6 default router becomes unreachable until RA aging expires.', difficulty: 'Foundation' },
      { q: 'If IPv4 Symmetric IRB is already working in `VRF_CORP`, what two IPv6-specific configs are most commonly missed when enabling IPv6?', a: 'B1-B2: Missing `ipv6 forward` on the L3VNI transit SVI (`Vlan3001`) and missing `address-family ipv6 unicast` RTs under `vrf context`. Senior Detail: `ip forward` only activates IPv4 hardware forwarding on `Vlan3001`; `ipv6 forward` must be added separately to decapsulate IPv6 packets arriving on `L3VNI 50001`. Likewise, `vrf context` requires `address-family ipv6 unicast` with `route-target both ... evpn`.', difficulty: 'Intermediate' },
      { q: 'How does NX-OS handle IPv6 Neighbor Discovery suppression inside VXLAN EVPN?', a: 'B1-B2: NX-OS uses the same `suppress-arp` setting under `nve1` to cache remote `/128` Type-2 routes and reply locally to IPv6 Neighbor Solicitations. Senior Detail: Remote hosts’ `/128` IPv6 + MAC bindings arrive via EVPN Type-2 routes and populate the Leaf’s local ARP/ND suppression table. When a local host sends a solicited-node multicast NS (`3333.ffxx.xxxx`), the Leaf answers locally with NA instead of flooding across `L2VNI`.', difficulty: 'Senior' },
      { q: 'Why does omitting `fabric forwarding mode anycast-gateway` on one Leaf’s IPv6 SVI cause `DUPLICATE` address lockouts across the entire VLAN?', a: 'B1-B2: Without Anycast Gateway mode enabled, the switch runs normal IPv6 Duplicate Address Detection over VXLAN, collides with the other leaves, and disables the gateway IP. Senior Detail: Standard IPv6 SVI bring-up transmits DAD Neighbor Solicitations (`:: -> ff02::1:ff00:1`). `fabric forwarding mode anycast-gateway` suppresses DAD conflicts for the shared gateway IP across VXLAN; omitting it triggers a DAD failure from sibling leaves.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco NX-OS 10.4(x) Configuring VXLAN BGP EVPN', url: REFS.nxVxlanEvpn104 },
      { label: 'RFC 9135: Integrated Routing and Bridging (IRB) in EVPN', url: REFS.rfc9135 }
    ]
  });

  // =========================================================================
  // 15. evpn5d2b-irb-misconfig-failure-modes
  // =========================================================================
  addTopic(cisco, CAT, SUB_IRB, {
    id: 'evpn5d2b-irb-misconfig-failure-modes',
    title: 'IRB Misconfiguration Failure Modes: Missing L3VNI, Wrong RT, Missing ip forward, MAC & Mapping Triage',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Diagnose and remediate the six deadliest EVPN IRB production outages using deterministic control-plane vs data-plane CLI signatures on Cisco NX-OS 10.4(x).',
    tags: ['Troubleshooting', 'IRB Failures', 'L3VNI', 'ip forward', 'anycast-gateway-mac', 'NX-OS'],
    overview: 'BGP EVPN Symmetric IRB stitches together six distinct configuration layers (`vlan -> vn-segment`, `interface Vlan`, `vrf context`, `nve1`, `evpn`, and `router bgp`). A single missing line in any layer rarely throws a CLI error—instead, it produces **silent blackholing** where BGP may look `Established` or even hold the route while data packets drop in hardware. This capstone diagnostic module maps each of the six classic misconfigurations—**missing L3VNI**, **wrong RT**, **missing `ip forward` on transit SVI**, **mismatched `anycast-gateway-mac`**, **wrong VLAN-to-VNI mapping**, and **missing return path**—to its exact symptom, root-cause CLI signature, and deterministic fix.',
    keyConcepts: [
      { term: 'Signature 1–2: Missing L3VNI (`associate-vrf`) vs Missing `ip forward` on Transit SVI', detail: 'If `member vni 50001 associate-vrf` is missing on `nve1`, `show nve vni 50001` omits `50001` entirely and BGP drops/refuses L3VNI adjacencies. If `associate-vrf` exists on `nve1` but `ip forward` is omitted on `Vlan3001`, `show ip route vrf VRF_CORP` **looks healthy** (`nve1` next-hop present), yet incoming `L3VNI 50001` packets drop on egress decap (`show interface Vlan3001` lacks `IP Forward`).' },
      { term: 'Signature 3–4: Wrong RT (`evpn` keyword omitted) vs Mismatched `anycast-gateway-mac`', detail: 'Omitting `evpn` on `route-target both 65100:50001 evpn` leaves routes visible in `show bgp l2vpn evpn` (`PfxRcd > 0`) while `show ip route vrf VRF_CORP` stays **empty**. Mismatching `fabric forwarding anycast-gateway-mac` breaks **post-vMotion** or cross-leaf ARP resolution, verifiable immediately via `show fabric forwarding`.' },
      { term: 'Signature 5–6: Wrong VLAN-to-VNI Mapping vs Missing Return Path', detail: 'Mapping `vlan 10 -> vn-segment 10020` on Leaf-2 cross-wires or drops L2 traffic (`show vxlan` mismatches `show nve vni`). A **missing return path** (missing `redistribute direct` on Leaf-1, or unidirectional `import map`, or firewall asymmetry) lets forward packets reach `Host-A5` cleanly (`ping` counters increment on `Host-A5` via `tcpdump`) while replies vanish on the reverse VTEP or Border Leaf.' }
    ],
    architectureDetails: [
      { term: '5-Minute Control-to-Data-Plane Triage Checklist', title: '5-Minute Control-to-Data-Plane Triage Checklist', detail: 'Always isolate systematically top-down: (1) **Underlay & NVE Peers:** `show nve peers` (`Up` + RMAC present), (2) **VNI Bindings:** `show vxlan` & `show nve vni` (`L2` & `L3 [VRF]` both `Up`), (3) **Transit & Anycast SVIs:** `show interface Vlan3001` (`up/up`, `ip forward`) & `show fabric forwarding`, (4) **EVPN RIB -> VRF RIB:** `show bgp l2vpn evpn` -> `show ip route vrf <name>`, (5) **Hardware FIB:** `show forwarding ipv4 route vrf <name>`.' },
      { term: 'Detecting Silent One-Way Blackholes (Missing Return Path)', title: 'Detecting Silent One-Way Blackholes (Missing Return Path)', detail: 'When `Host-A1` pings `Host-A5` and fails, check `Host-A5` ARP table and interface counters (`tcpdump`): if `ICMP Echo Request` arrives at `Host-A5` with `SMAC = 0000.2222.3333` and `Host-A5` emits `Echo Reply`, the **forward path is 100% healthy** and the fault lies exclusively on Leaf-2’s reverse lookup (`VRF_CORP` missing `10.10.10.0/24` Type-5, missing `L3VNI 50001` on Leaf-2, or mismatched Leaf-1 RMAC).' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never randomly bounce `interface nve1` (`shutdown` / `no shutdown`) in production before inspecting `show nve vni` and `show bgp l2vpn evpn`; bouncing `nve1` drops **all** tenant VNIs on that Leaf simultaneously and masks transient L2RIB/ARP evidence.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Before applying emergency fixes to `vrf context`, `nve1`, or `route-map` policies during a P1 incident, take `checkpoint pre-triage-fix` so an unsuccessful hypothesis can be reverted cleanly in seconds via `rollback running-config checkpoint pre-triage-fix`.' }
    ],
    cliConfigs: [
      {
        title: 'All-in-One EVPN IRB Triage Audit Script (6 Failure Modes Verification) (Simulated evidence)',
        label: 'All-in-One EVPN IRB Triage Audit Script (6 Failure Modes Verification) (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show vxlan
show nve vni
show nve peers
show fabric forwarding
show interface Vlan3001 | include "line protocol|IP Forward|IPv6"
show bgp l2vpn evpn summary`
      },
      {
        title: 'Deep Route-to-Hardware-Adjacency Correlation for Silent Blackhole Isolation (Simulated evidence)',
        label: 'Deep Route-to-Hardware-Adjacency Correlation for Silent Blackhole Isolation (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show bgp l2vpn evpn 10.10.20.22
show ip route 10.10.20.22 vrf VRF_CORP detail
show forwarding ipv4 route 10.10.20.22 vrf VRF_CORP
show forwarding ipv4 adjacency vrf VRF_CORP
show l2route evpn mac-ip all`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): Running the triage sequence immediately exposes whether a drop sits in `show vxlan` (VLAN-to-VNI mismatch), `show nve vni` (missing L3VNI `associate-vrf`), `show interface Vlan3001` (missing `ip forward`), `show fabric forwarding` (Anycast MAC mismatch), or `show ip route vrf` vs `show bgp l2vpn evpn` (wrong RT or missing return Type-5).',
    comparisonTable: {
      title: 'Six Classic EVPN IRB Failure Modes: Signature -> Root Cause -> Fix',
      headers: ['Failure Mode', 'Exact Symptom / CLI Signature', 'Root Cause', 'Remediation'],
      rows: [
        ['1. Missing L3VNI (`associate-vrf`)', '`show nve vni 50001` empty; cross-leaf L3 drops', '`member vni 50001 associate-vrf` missing on `nve1`', 'Add `vni 50001` in VRF + `associate-vrf` on `nve1`'],
        ['2. Wrong / Missing `evpn` RT', 'Route in `show bgp l2vpn evpn`, missing in `show ip route vrf`', 'Omitted `evpn` keyword or mismatched `RT` value', 'Align `route-target both 65100:50001 evpn` + Spine RR `retain`'],
        ['3. Missing `ip forward` on Transit SVI', 'RIB route exists via NVE, yet egress decap drops silently', '`interface Vlan3001` lacks `ip forward` (or is `shutdown`)', 'Set `no shutdown` + `ip forward` (+ `ipv6 forward`) on `Vlan3001`'],
        ['4. Mismatched `anycast-gateway-mac`', 'Local hosts work until vMotion; ARP flaps or blackholes', '`show fabric forwarding` MAC differs across Leaves', 'Standardize `fabric forwarding anycast-gateway-mac` globally'],
        ['5. Wrong VLAN-to-VNI Mapping', 'VLAN 10 hosts talk to VLAN 20 or fail L2 bridging', '`vlan 10` mapped to wrong `vn-segment` on one Leaf', 'Align `vlan <id> -> vn-segment <vni>` in `show vxlan`'],
        ['6. Missing Return Path', 'Echo reaches target (`tcpdump`), zero reply returns', 'Missing `redistribute direct` Type-5 or asymmetric `import map`', 'Export reverse `/24` Type-5 + verify bidirectional VRF RIB']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Cross-leaf ping fails in `VRF_CORP`; `show bgp l2vpn evpn` on Leaf-1 shows `10.10.20.22` AND `show ip route vrf VRF_CORP` shows `10.10.20.22` via `10.255.1.12 segid: 50001`',
        causes: [
          'Leaf-2’s transit SVI `interface Vlan3001` is `shutdown` or missing `ip forward` (dropping packets after decapsulating `L3VNI 50001`).',
          'Reverse path from Leaf-2 to Leaf-1 is broken because Leaf-1 omitted `redistribute direct` / `route-target export` or `Vlan3001` on Leaf-1 lacks `ip forward`.'
        ],
        resolution: [
          'Run `show interface Vlan3001` on BOTH Leaf-1 and Leaf-2 to confirm `up/up` and `IP Forward feature is enabled`.',
          'Check `show ip route 10.10.10.11 vrf VRF_CORP` on Leaf-2 to verify the return path resolves cleanly to `10.255.1.11` via `segid: 50001`.'
        ]
      },
      {
        symptom: 'Host `10.10.10.11` can ping `10.10.10.1` on Leaf-1, loses all connectivity right after vMotion to Leaf-2, and recovers 4 minutes later',
        causes: [
          'Leaf-2’s `Vlan10` SVI either lacks `fabric forwarding mode anycast-gateway` (using Leaf-2 BIA MAC) or uses a different `fabric forwarding anycast-gateway-mac`.',
          'Host ARP cache held Leaf-1’s `0000.2222.3333` MAC until the 240-second OS ARP timeout refreshed.'
        ],
        resolution: [
          'Execute `show fabric forwarding` on Leaf-1 and Leaf-2 and enforce identical `0000.2222.3333` MAC + `Anycast-Gateway` mode on `Vlan10`.',
          'Check `show bgp l2vpn evpn | include 10.10.10.1` to confirm zero leaves are leaking a BIA-MAC gateway route.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Fault-Injection Capstone Across All 6 EVPN IRB Failure Modes',
      objectives: [
        'Inject and diagnose each of the 6 misconfigurations (`missing L3VNI`, `wrong RT`, `missing ip forward`, `mismatched DAG MAC`, `wrong vn-segment`, `missing return Type-5`)',
        'Build an automated 6-command NX-OS verification checklist that isolates the failing layer in under 60 seconds'
      ],
      steps: [
        'Break one configuration item at a time on Leaf-2 (`Vlan3001 no ip forward`, mismatched `RT`, mismatched `anycast-gateway-mac`, wrong `vn-segment`, missing `redistribute direct`, missing `associate-vrf`).',
        'Capture the exact delta in `show nve vni`, `show bgp l2vpn evpn`, `show ip route vrf VRF_CORP`, `show fabric forwarding`, and `show interface Vlan3001`.',
        'Remediate each fault and confirm full bidirectional cross-leaf Symmetric IRB recovery.'
      ]
    },
    interviewQA: [
      { q: 'If `show bgp l2vpn evpn` receives a remote Type-2 `/32` route from Leaf-2, why might `show ip route vrf VRF_CORP` on Leaf-1 still be completely empty?', a: 'B1-B2: Either the VRF Route Target doesn’t match (or is missing the `evpn` keyword), or `import map` rejected it. Senior Detail: BGP receives EVPN NLRI into the global L2VPN EVPN table whenever the Spine RR passes it, regardless of local VRF config. Only when `vrf context VRF_CORP` holds a matching `route-target import 65100:50001 evpn` (and `import map` permits it) does BGP import that route into the tenant VRF RIB.', difficulty: 'Foundation' },
      { q: 'You see `10.10.20.22/32` in BOTH `show bgp l2vpn evpn` and `show ip route vrf VRF_CORP` on Leaf-1 (`segid: 50001`), yet pings to `Host-A5` fail. What is your top suspect on Leaf-2?', a: 'B1-B2: Leaf-2’s L3VNI transit SVI (`Vlan3001`) is missing `ip forward` or is shut down, or the return path from Leaf-2 to Leaf-1 is broken. Senior Detail: A healthy control-plane RIB on Leaf-1 confirms Leaf-2 exported the route properly, shifting suspicion to the data plane (`Vlan3001` missing `ip forward`, `autostate` keeping `Vlan3001` down, or RMAC mismatch) or to Leaf-2’s reverse `VRF_CORP` RIB.', difficulty: 'Intermediate' },
      { q: 'What happens if an engineer accidentally maps `vlan 10 -> vn-segment 10020` on Leaf-2 while Leaf-1 maps `vlan 10 -> vn-segment 10010`?', a: 'B1-B2: Layer 2 hosts on VLAN 10 on Leaf-2 get bridged into VLAN 20 (`10020`) on Leaf-1, mixing two different subnets and breaking ARP/IP routing. Senior Detail: Because VXLAN carries the 24-bit VNI (`10020`) rather than the local VLAN ID (`10`), Leaf-2 tags local VLAN 10 frames with `VNI 10020`, delivering them into Leaf-1’s VLAN 20 bridge domain while `Vlan10` SVI IPs (`10.10.10.1/24` vs `10.10.20.1/24`) fail to match.', difficulty: 'Senior' },
      { q: 'Why does a `Host-A1 -> Host-A5` outage right after live VM vMotion point directly to `fabric forwarding anycast-gateway-mac` or `fabric forwarding mode anycast-gateway`?', a: 'B1-B2: The VM still has the old Anycast Gateway MAC in its ARP cache, so if the new Leaf has a different gateway MAC or mode disabled, packets to the gateway are dropped. Senior Detail: Live vMotion preserves the guest OS ARP table (`10.10.10.1 -> 0000.2222.3333`). If the destination Leaf lacks `0000.2222.3333` on `Vlan10` (because of a global MAC typo or missing `fabric forwarding mode anycast-gateway`), the new Leaf does not recognize the frame’s DMAC as its local SVI MAC and drops or floods it until ARP expires.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco NX-OS 10.4(x) Configuring VXLAN BGP EVPN', url: REFS.nxVxlanEvpn104 },
      { label: 'Cisco NX-OS 10.4(x) VXLAN Configuration Guide', url: REFS.nxVxlanBook104 },
      { label: 'RFC 9135: Integrated Routing and Bridging (IRB) in EVPN', url: REFS.rfc9135 }
    ]
  });
})();
