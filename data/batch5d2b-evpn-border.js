/**
 * Batch 5D.2B VXLAN & BGP EVPN Expert Masterclass — Module I (8 Topics):
 * - Category: evpn-vxlan-masterclass
 * - Subcategory: evpn-border-external (8 topics, IDs evpn5d2b-bl-*)
 *
 * Scope boundary:
 * - Covers single-fabric North-South external connectivity (Border Leaf vs Border Spine,
 *   VRF-Lite eBGP handoff, Type-5/default advertisement & PIP, shared services, stateful NGFW,
 *   WAN/SD-WAN/Campus integration, ECMP/return-path symmetry, and external outage triage).
 * - EVPN Multi-Site Border Gateway (BGW) & VXLAN-to-VXLAN DCI stitching are reserved for Batch 5D.2C.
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
    icon: '🌐',
    summary: 'Principal-grade VXLAN & MP-BGP EVPN fabric engineering on Cisco Nexus 9000 NX-OS 10.4(x): Clos architecture, underlay/overlay separation, control-plane vs data-plane mechanics, multi-tenancy, failure domains, and enterprise migration strategy.'
  };

  const SUB_BORDER = {
    id: 'evpn-border-external',
    name: 'Border Leaf & External Connectivity',
    summary: 'North-South EVPN fabric egress architecture: Border Leaf vs Border Spine, tenant-aware VRF-Lite eBGP handoffs, Type-5 default/prefix advertisement and vPC PIP, shared services route leaking vs fusion routing, stateful NGFW clusters, WAN/SD-WAN/Campus integration, ECMP symmetry, and Border triage.'
  };

  const REFS = {
    nxVxlanBook104: 'https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/104x/configuration/vxlan/cisco-nexus-9000-series-nx-os-vxlan-configuration-guide-release-104x.html',
    nxVxlanEvpn104: 'https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/104x/configuration/vxlan/cisco-nexus-9000-series-nx-os-vxlan-configuration-guide-release-104x/m_configuring_vxlan_bgp_evpn.html',
    nxVxlanRouteLeak104: 'https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/104x/configuration/vxlan/cisco-nexus-9000-series-nx-os-vxlan-configuration-guide-release-104x/m_configuring_route_leaking_vxlan_evpn.html',
    nxUnicast104: 'https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/104x/unicast/configuration/guide/b-cisco-nexus-9000-series-nx-os-unicast-routing-config-guide-104x.html',
    nxVpc104: 'https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/104x/configuration/interfaces/cisco-nexus-9000-series-nx-os-interfaces-configuration-guide-release-104x/m_configuring_vpcs_9x.html',
    rfc7432: 'https://www.rfc-editor.org/rfc/rfc7432',
    rfc8365: 'https://www.rfc-editor.org/rfc/rfc8365',
    rfc9136: 'https://www.rfc-editor.org/rfc/rfc9136',
    rfc1918: 'https://www.rfc-editor.org/rfc/rfc1918',
    rfc5737: 'https://www.rfc-editor.org/rfc/rfc5737'
  };

  // =========================================================================
  // 1. evpn5d2b-bl-border-leaf-vs-spine
  // =========================================================================
  addTopic(cisco, CAT, SUB_BORDER, {
    id: 'evpn5d2b-bl-border-leaf-vs-spine',
    title: 'Border Leaf vs Border Spine Architectures: Dedicated ToR, Collapsed Border & Failure Domains',
    level: 'Principal',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Evaluate Dedicated Border Leaf, Collapsed Border-and-Service Leaf, and Border Spine topologies for EVPN-VXLAN North-South egress, balancing hardware TCAM scale, fault isolation, and clean separation from Multi-Site BGW/DCI (Batch 5D.2C).',
    tags: ['Border Leaf', 'Border Spine', 'EVPN', 'NX-OS 10.4', 'Clos Architecture', 'Failure Domain'],
    overview: 'Every VXLAN BGP EVPN fabric must eventually terminate overlay encapsulation and exchange IP prefixes with external networks—campus cores, enterprise WAN routers, or perimeter firewalls. Architects choose among three primary physical placements: **Dedicated Border Leafs** (regular Clos leaves wired only to external gateways and Spines), **Collapsed Border Leafs** (dual-purpose leaves hosting compute/firewall ports alongside WAN uplinks), and **Border Spines** (Spines carrying VTEP NVE interfaces and VRF-Lite/eBGP peering). Selecting the wrong boundary conflates transit underlay failure domains with tenant routing tables and creates TCAM or upgrade blast-radius bottlenecks.',
    keyConcepts: [
      { term: 'Dedicated Border Leaf (Clos-Consistent Egress)', detail: 'In Cisco reference Clos architectures, **Dedicated Border Leafs** act as standard VTEPs (`interface nve1`) sitting one hop below the Spines. They carry zero server-facing VLANs, hold only the tenant VRFs requiring North-South exit (`L3VNI` + `VRF` contexts), and isolate external BGP/OSPF churn, DDoS ACLs, and firewall maintenance from compute racks.' },
      { term: 'Collapsed Border Leaf vs Dedicated Border Trade-Off', detail: 'Small or mid-sized fabrics often deploy **Collapsed Border Leafs** that simultaneously host compute ToR ports or DMZ appliances and WAN handoffs. While saving two 1U Nexus 9300 switches, collapsed borders share hardware **LPM/Host TCAM**, buffer pools, and ISSU/reload blast radius between server access and external fabric exit.' },
      { term: 'Border Spine Risks & Multi-Site Boundary', detail: 'Placing VTEPs, tenant VRFs, and external routing on **Border Spines** forces Spines to perform VXLAN encap/decap and hold every tenant L3VNI route, collapsing the stateless transit underlay/overlay separation. Note that **Multi-Site Border Gateways (BGW)** for inter-fabric VXLAN-to-VXLAN DCI are a distinct role covered in Batch 5D.2C.' }
    ],
    architectureDetails: [
      { term: 'TCAM & Hardware Scaling Profile', title: 'TCAM & Hardware Scaling Profile', detail: 'Border Leafs store external BGP prefixes (e.g., corporate WAN summaries, Internet defaults, or partner routes) across all egress VRFs alongside fabric Type-2 `/32` and Type-5 prefixes. Dedicated Border Leafs (such as Nexus 93180YC-FX3 or 9336C-FX2) can allocate `system routing template-vxlan-scale` or LPM-heavy hardware profiles without starving compute ToRs of MAC/host table space.' },
      { term: 'Underlay Transit Purity on Spines', title: 'Underlay Transit Purity on Spines', detail: 'Keeping Spines purely in the **default VRF** as underlay IP routers and BGP EVPN Route Reflectors (`retain route-target all`) preserves deterministic hardware forwarding, simple hitless Spine maintenance (`graceful-shutdown`), and clean ECMP fan-out toward redundant Border Leaf pairs.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never convert a production Spine into a Border Spine without verifying platform VXLAN encap/decap line-card support (e.g., Nexus 9500 `-EX`/`-FX`/`-GX` vs non-VTEP fabric modules) and LPM TCAM capacity. Mixing external BGP flapping directly on Spines risks control-plane CPU contention that can destabilize intra-fabric EVPN Route Reflection.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'When introducing Dedicated Border Leafs into an existing fabric or migrating egress off Collapsed Leafs, advertise external prefixes with higher BGP `MED` / worse `AS-Path` on the new Border pair first, capture `checkpoint pre-border-role`, and keep the old egress peering active in `soft-reconfiguration` standby for instant traffic shift back.' }
    ],
    cliConfigs: [
      {
        title: 'Dedicated Border Leaf Base EVPN & Underlay Spine Uplink Profile (Simulated evidence)',
        label: 'Dedicated Border Leaf Base EVPN & Underlay Spine Uplink Profile (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Dedicated Border Leaf-1 (No server access VLANs; L3VNI + External VRFs only)
hostname BL1-N93180FX3
nv overlay evpn
feature ospf
feature bgp
feature interface-vlan
feature vn-segment-vlan-based
feature nv overlay

interface loopback0
  description Underlay Router-ID & BGP EVPN Peer
  ip address 10.255.0.21/32
  ip ospf network point-to-point
  ip router ospf UNDERLAY area 0.0.0.0

interface loopback1
  description NVE VTEP Source (Primary IP / PIP)
  ip address 10.255.1.21/32
  ip ospf network point-to-point
  ip router ospf UNDERLAY area 0.0.0.0

interface nve1
  no shutdown
  host-reachability protocol bgp
  source-interface loopback1
  member vni 50001 associate-vrf
  member vni 50002 associate-vrf`
      },
      {
        title: 'Border Role Verification: Underlay, NVE L3VNI & Spine RR Isolation Audit (Simulated evidence)',
        label: 'Border Role Verification: Underlay, NVE L3VNI & Spine RR Isolation Audit (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show nve interface nve1 detail
show nve vni
show bgp l2vpn evpn summary
show hardware access-list tcam region
show system routing mode
! Confirm Spines have zero tenant VRFs and zero NVE interfaces via: show vrf`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show nve interface nve1 detail` reports `State: Up` with `Source-Interface: loopback1 (10.255.1.21)`, `show nve vni` lists only `L3 [VRF]` VNIs (`50001`, `50002`) as `Up` on the Dedicated Border Leaf, and `show bgp l2vpn evpn summary` shows established iBGP sessions to stateless Spine Route Reflectors.',
    comparisonTable: {
      title: 'Border Leaf vs Collapsed Border vs Border Spine vs Multi-Site BGW Boundary',
      headers: ['Architecture Role', 'VTEP (`nve1`) Placement', 'Blast Radius & TCAM Impact', 'Recommended Use Case'],
      rows: [
        ['Dedicated Border Leaf', 'Dedicated Leaf pair (no compute ports)', 'Isolated external churn; maximum LPM/ACL headroom', 'Medium-to-large enterprise & multi-tenant DC fabrics'],
        ['Collapsed Border Leaf', 'Shared with compute or DMZ access ports', 'External/WAN faults & reloads impact local hosts', 'Compact 4–8 leaf pods with strict rack/budget caps'],
        ['Border Spine', 'On Spine switches alongside underlay routing', 'High risk: Spines carry VRF FIBs & VXLAN encap', 'Legacy/niche small fabrics without spare Leaf ports'],
        ['Multi-Site BGW (Batch 5D.2C)', 'Dedicated gateway pair between fabrics', 'Terminates site VXLAN & re-encapsulates DCI VXLAN', 'Inter-DC active/active stretch & multi-region DCI']
      ]
    },
    troubleshooting: [
      {
        symptom: 'North-South traffic fails to reach Border Leaf after deploying Dedicated Border Leafs, while Spine-Leaf underlay pings succeed',
        causes: [
          'Dedicated Border Leaf omitted `member vni 50001 associate-vrf` under `interface nve1` or missed `nv overlay evpn`.',
          'Spine Route Reflector lacks `retain route-target all` under `address-family l2vpn evpn`, dropping Type-5 routes because Spines host no local VRFs.'
        ],
        resolution: [
          'Verify `show nve vni` on Border Leafs shows `L3 [VRF_CORP]` state `Up` and `vlan 3001` transit SVI is `up/up` with `ip forward`.',
          'Confirm `retain route-target all` is configured under `router bgp 65100 -> address-family l2vpn evpn` on every Spine RR.'
        ]
      },
      {
        symptom: 'Collapsed Border Leaf experiences packet drops or BGP L2VPN route installation failures after importing 40,000 WAN routes',
        causes: [
          'External WAN prefix table exhausted default host/LPM TCAM slices shared with local server MAC/ARP entries.',
          'Default `system routing` profile allocated excessive L2 host space instead of LPM longest-prefix entries.'
        ],
        resolution: [
          'Inspect `show hardware profile status` / `show system internal forwarding table utilization` for LPM table saturation.',
          'Summarize external WAN prefixes at the WAN edge or migrate external peering onto Dedicated Border Leafs with LPM-tuned templates.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Dedicated Border Leaf Onboarding & Spine Statelessness Validation',
      objectives: ['Deploy a Dedicated Border Leaf pair (`BL1`/`BL2`) connected solely to Spines and external routers', 'Verify Spine RRs remain VRF-free while reflecting Type-5 routes between Compute Leafs and Border Leafs'],
      steps: [
        'Configure `loopback0`, `loopback1`, `nv overlay evpn`, and `interface nve1` with `member vni 50001 associate-vrf` on `BL1` and `BL2`.',
        'Verify on Spine-1/Spine-2 that `show vrf` contains only `default` and `management`, while `show bgp l2vpn evpn` holds Type-5 prefixes from `BL1`/`BL2`.',
        'Measure North-South failover convergence when draining `BL1` via `router bgp 65100 -> graceful-shutdown` while Compute Leafs switch to `BL2`.'
      ]
    },
    interviewQA: [
      { q: 'Why do Cisco Nexus 9000 EVPN reference designs prefer Dedicated Border Leafs over Border Spines?', a: 'B1-B2: Keeping external routing off the Spines keeps the Spine layer simple and protects the whole fabric from external churn. Senior Detail: Dedicated Border Leafs sit as standard VTEPs at the Leaf tier, so Spines remain pure default-VRF IP transit routers and EVPN Route Reflectors without holding tenant VRFs, L3VNIs, or external ACL/NAT policies. This isolates external BGP flaps, TCAM pressure, and firewall maintenance from intra-fabric East-West forwarding.', difficulty: 'Foundation' },
      { q: 'When is a Collapsed Border Leaf acceptable, and what operational constraint does it introduce?', a: 'B1-B2: Collapsed Border Leafs save switch hardware in small pods, but host ports and WAN uplinks share the same failure domain. Senior Detail: In a 4-leaf starter Clos, co-locating compute or DMZ servers on the Border Leaf avoids buying two extra switches. However, any NX-OS upgrade, LPM TCAM exhaustion from WAN routes, or external link DDoS directly impacts attached hosts on that pair.', difficulty: 'Intermediate' },
      { q: 'What happens on a Spine Route Reflector if it has zero local tenant VRFs and `retain route-target all` is missing?', a: 'B1-B2: The Spine drops EVPN routes before reflecting them to other Leafs. Senior Detail: By default BGP VPN/EVPN implementations perform Automatic Route Target Filtering (RFC 4684 / NX-OS RT retention) and discard incoming Type-2/Type-5 NLRI whose Route Targets do not match any locally configured VRF. Because stateless Spines do not configure tenant VRFs, `retain route-target all` under `address-family l2vpn evpn` is mandatory.', difficulty: 'Senior' },
      { q: 'How does a single-fabric Border Leaf differ architecturally from a Multi-Site Border Gateway (BGW)?', a: 'B1-B2: A Border Leaf strips VXLAN to send plain IP traffic outside the fabric, whereas a Multi-Site BGW bridges VXLAN between two separate EVPN sites. Senior Detail: A standard Border Leaf terminates the VXLAN header on `nve1` and hands native IP/802.1Q packets off via VRF-Lite eBGP to WAN, campus, or NGFW devices. A Batch 5D.2C Multi-Site BGW uses `anycast-gateway`/`multisite border-gateway` loopbacks to re-encapsulate VXLAN across sites while rewriting VTEP next-hops and preserving tenant VNI/EVPN isolation end-to-end.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS 10.4(x) VXLAN BGP EVPN Guide', url: REFS.nxVxlanEvpn104 },
      { label: 'RFC 9136: IP Prefix Advertisement in EVPN', url: REFS.rfc9136 },
      { label: 'RFC 8365: NVO3 EVPN Framework', url: REFS.rfc8365 }
    ]
  });

  // =========================================================================
  // 2. evpn5d2b-bl-vrf-lite-ebgp-handoff
  // =========================================================================
  addTopic(cisco, CAT, SUB_BORDER, {
    id: 'evpn5d2b-bl-vrf-lite-ebgp-handoff',
    title: 'Tenant-Aware External Connectivity: VRF-Lite eBGP Handoff & L3VNI Integration',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Build end-to-end multi-tenant Layer 3 separation from EVPN L3VNIs out to external routers or firewalls using 802.1Q VRF-Lite subinterfaces, dedicated routed interfaces, and per-VRF eBGP peerings.',
    tags: ['VRF-Lite', 'eBGP', 'L3VNI', 'Subinterfaces', 'Multi-Tenancy', 'NX-OS 10.4'],
    overview: 'Preserving tenant isolation outside the EVPN-VXLAN boundary requires **VRF-Lite**: mapping each fabric IP-VRF (`L3VNI`) onto a dedicated external routed interface or 802.1Q subinterface (`Ethernet1/49.101`, `Port-Channel10.101`) paired with an independent eBGP session inside `router bgp -> vrf <tenant>`. On the Border Leaf, NX-OS seamlessly bridges two worlds: inside the fabric, tenant prefixes travel over VXLAN encapsulated with the VRF L3VNI (`50001`, `50002`); outside the fabric, plain 802.1Q-tagged IP packets traverse individual Layer 3 subinterfaces so overlapping RFC 1918 spaces (`10.10.10.0/24`) never collide.',
    keyConcepts: [
      { term: 'VRF-Lite 802.1Q Subinterfaces (`encapsulation dot1q`)', detail: 'A single physical 25G/100G routed uplink (`no switchport`) or L3 Port-Channel carries multiple tenant VRFs by creating logical subinterfaces (`interface Ethernet1/49.101`, `encapsulation dot1q 101`, `vrf member VRF_CORP`). Each subinterface holds its own `/30` or `/31` IPv4/IPv6 peering subnet and independent ARP/FIB context.' },
      { term: 'Bidirectional EVPN-to-eBGP Translation', detail: 'On the Border Leaf, `router bgp 65100 -> vrf VRF_CORP -> address-family ipv4 unicast` runs `advertise l2vpn evpn`. Routes received via eBGP from the external peer (`10.250.101.2`) enter `VRF_CORP` IPv4 RIB and are automatically exported into `l2vpn evpn` as **Type-5 IP Prefix routes** tagged with `L3VNI 50001` and `RT 65100:50001`. Conversely, fabric Type-2 `/32` and Type-5 subnets imported into `VRF_CORP` are advertised outward to the eBGP peer.' },
      { term: 'L3VNI Transit SVI Requirement on Border Leafs', detail: 'Even though a Dedicated Border Leaf has zero host VLANs, it **must** configure `vlan 3001 -> vn-segment 50001`, `interface Vlan3001 -> vrf member VRF_CORP -> ip forward`, and `interface nve1 -> member vni 50001 associate-vrf`. Without the L3VNI transit SVI, the Cloud Scale ASIC cannot perform Symmetric IRB encap/decap for that tenant.' }
    ],
    architectureDetails: [
      { term: 'Preventing Host `/32` Route Bloat on External eBGP Peers', title: 'Preventing Host `/32` Route Bloat on External eBGP Peers', detail: 'Because Symmetric IRB imports Type-2 `/32` host routes into the Border Leaf `VRF_CORP` RIB, advertising `VRF_CORP` directly to an external WAN router would leak thousands of `/32` host routes. Apply outbound `route-map` or `aggregate-address 10.10.0.0/16 summary-only` on the external eBGP neighbor so only clean subnet aggregates leave the fabric.' },
      { term: 'AS-Path & Next-Hop-Self Hygiene', title: 'AS-Path & Next-Hop-Self Hygiene', detail: 'In an iBGP EVPN fabric (`AS 65100`), Border Leafs receive fabric Type-5 routes with remote Leaf VTEP next-hops and advertise them to external eBGP neighbors (`AS 65200`) with the Border Leaf subinterface IP as next-hop automatically. When external routers run in different ASNs, ensure `send-community extended` is NOT leaked externally unless intended.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never assign the **same** VLAN ID used for `encapsulation dot1q <id>` on a Layer 3 VRF-Lite subinterface to an active Layer 2 `vlan <id>` hosting a `vn-segment` or trunk port on the same switch—NX-OS rejects overlapping VLAN IDs or causes unpredictable internal hardware VLAN allocation conflicts. Reserve a dedicated VLAN range (e.g., `3900–3999`) exclusively for L3 subinterface tags.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Before adding new tenant VRF-Lite subinterfaces or modifying BGP outbound filters, run `checkpoint pre-vrflite-handoff` and stage new eBGP neighbors with `shutdown` (or inbound/outbound `DENY_ALL` route-map) until `show bgp vrf <name> neighbors` parameters are verified; revert instantly with `rollback running-config checkpoint pre-vrflite-handoff`.' }
    ],
    cliConfigs: [
      {
        title: 'Border Leaf VRF-Lite 802.1Q Subinterface & Per-Tenant eBGP Handoff (Simulated evidence)',
        label: 'Border Leaf VRF-Lite 802.1Q Subinterface & Per-Tenant eBGP Handoff (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! L3VNI Transit SVI & VRF Context for VRF_CORP and VRF_PCI
vlan 3001
  name L3VNI_CORP_TRANSIT
  vn-segment 50001
vlan 3002
  name L3VNI_PCI_TRANSIT
  vn-segment 50002

interface Vlan3001
  no shutdown
  vrf member VRF_CORP
  ip forward
interface Vlan3002
  no shutdown
  vrf member VRF_PCI
  ip forward

! Physical L3 trunk uplink to External Core / WAN / NGFW
interface Ethernet1/49
  description VRF-Lite Uplink to EXT-CORE-01
  no switchport
  mtu 9216
  no shutdown

interface Ethernet1/49.3901
  description VRF_CORP External Peering
  encapsulation dot1q 3901
  vrf member VRF_CORP
  ip address 10.250.101.1/30
  no shutdown

interface Ethernet1/49.3902
  description VRF_PCI External Peering
  encapsulation dot1q 3902
  vrf member VRF_PCI
  ip address 10.250.102.1/30
  no shutdown

router bgp 65100
  vrf VRF_CORP
    address-family ipv4 unicast
      advertise l2vpn evpn
      aggregate-address 10.10.0.0/16 summary-only
    neighbor 10.250.101.2
      remote-as 65200
      description EXT-CORE-01 VRF_CORP
      address-family ipv4 unicast
        route-map RM_EXT_IN_CORP in
        route-map RM_EXT_OUT_CORP out
  vrf VRF_PCI
    address-family ipv4 unicast
      advertise l2vpn evpn
      aggregate-address 10.20.0.0/16 summary-only
    neighbor 10.250.102.2
      remote-as 65200
      description EXT-CORE-01 VRF_PCI
      address-family ipv4 unicast`
      },
      {
        title: 'Verifying VRF-Lite eBGP Neighbors, Subinterfaces & EVPN Type-5 Export (Simulated evidence)',
        label: 'Verifying VRF-Lite eBGP Neighbors, Subinterfaces & EVPN Type-5 Export (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show ip interface brief vrf all | include Eth1/49
show bgp vrf VRF_CORP ipv4 unicast summary
show bgp vrf VRF_CORP ipv4 unicast neighbors 10.250.101.2 advertised-routes
show bgp l2vpn evpn route-type 5 vrf VRF_CORP
show ip route 0.0.0.0/0 vrf VRF_CORP`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show bgp vrf VRF_CORP ipv4 unicast summary` shows neighbor `10.250.101.2` `Established`, `advertised-routes` displays aggregated `10.10.0.0/16` (suppressing `/32` host routes), and `show bgp l2vpn evpn route-type 5 vrf VRF_CORP` confirms external prefixes received from `10.250.101.2` are re-originated into EVPN with `L3VNI 50001`.',
    comparisonTable: {
      title: 'VRF-Lite Physical Interface Options on Cisco Nexus 9000 Border Leafs',
      headers: ['Handoff Model', 'Configuration Construct', 'Pros', 'Caveats & Failure Mode'],
      rows: [
        ['802.1Q L3 Subinterfaces', '`no switchport` + `Eth1/49.3901` (`encap dot1q`)', 'Scales dozens of VRFs over one 25G/100G link', 'Single physical port failure impacts all VRFs on link; reserve VLAN IDs'],
        ['L3 Port-Channel Subinterfaces', '`interface port-channel 10.3901` (`LACP`)', 'Physical link redundancy + multi-VRF scale', 'Requires LACP support on peer; hash polarization if few flows'],
        ['Dedicated Physical Ports per VRF', 'Separate `no switchport` link per VRF', 'Strict physical isolation & per-tenant QoS', 'Consumes 2x ports per tenant per Border Leaf; poor port density'],
        ['SVI over vPC Trunk', 'L2 vPC trunk + `interface Vlan3901`', 'Allows active/active L2 dual-homing to external cluster', 'Requires `layer3 peer-router` and careful STP/routing symmetry']
      ]
    },
    troubleshooting: [
      {
        symptom: 'External eBGP session in `VRF_CORP` stays in `Active` or `Idle`, though `Eth1/49` is `up/up`',
        causes: [
          '802.1Q tag mismatch between Border Leaf `encapsulation dot1q 3901` and external peer subinterface.',
          'Subinterface VLAN ID `3901` collides with an existing L2 `vlan 3901` on the Nexus 9000.'
        ],
        resolution: [
          'Verify `show interface Ethernet1/49.3901` shows `up/up` and match the exact `dot1q` tag on both ends.',
          'Check `show vlan id 3901` to ensure it is not active as an L2 switchport VLAN; renumber to an unused reserved range if conflicted.'
        ]
      },
      {
        symptom: 'External prefixes appear in `show ip route vrf VRF_CORP` on Border Leaf, but Compute Leafs never receive them',
        causes: [
          '`advertise l2vpn evpn` is missing under `router bgp 65100 -> vrf VRF_CORP -> address-family ipv4 unicast`.',
          'Border Leaf lacks `route-target export 65100:50001 evpn` or Spine RR drops the RT.'
        ],
        resolution: [
          'Add `advertise l2vpn evpn` inside `router bgp 65100 -> vrf VRF_CORP -> address-family ipv4 unicast`.',
          'Run `show bgp l2vpn evpn route-type 5` on Border Leaf and Compute Leaf to verify Type-5 origination and RT matching.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Dual-Tenant VRF-Lite eBGP Subinterface Handoff with Host-Route Suppression',
      objectives: ['Configure `VRF_CORP` and `VRF_PCI` over `Eth1/49.3901` and `Eth1/49.3902`', 'Suppress `/32` EVPN host routes outbound to external core while exporting external routes as Type-5 into EVPN'],
      steps: [
        'Create transit L3VNI VLANs/SVIs (`Vlan3001`/`Vlan3002`) and bind `Eth1/49.3901` (`VRF_CORP`) and `Eth1/49.3902` (`VRF_PCI`) to an external router.',
        'Enable `advertise l2vpn evpn` and `aggregate-address ... summary-only` in both VRFs under `router bgp 65100`.',
        'Verify that external router sees only `/16` summaries per VRF while Compute Leafs receive external prefixes via `L3VNI 50001`/`50002`.'
      ]
    },
    interviewQA: [
      { q: 'How does VRF-Lite preserve multi-tenant isolation when exiting an EVPN-VXLAN fabric?', a: 'B1-B2: VRF-Lite uses separate subinterfaces and BGP sessions for each tenant VRF so customer IP spaces stay separated outside the fabric. Senior Detail: Inside the fabric, tenants are isolated by L3VNI headers and IP-VRF tables. On the Border Leaf, each tenant VRF binds to its own 802.1Q subinterface (`encapsulation dot1q`) or dedicated routed port and runs an isolated eBGP session inside `router bgp -> vrf <name>`, preventing overlapping RFC 1918 routes from merging.', difficulty: 'Foundation' },
      { q: 'Why does a Dedicated Border Leaf with zero local servers still require an L3VNI VLAN and `interface Vlan<id>` with `ip forward`?', a: 'B1-B2: NX-OS needs the transit VLAN and SVI to bind the VRF to VXLAN hardware forwarding. Senior Detail: Even without host access ports, NX-OS Cloud Scale ASICs map every `L3VNI` (`member vni 50001 associate-vrf`) through an internal transit bridge-domain (`vlan 3001 -> vn-segment 50001`) and an `interface Vlan3001` configured with `vrf member VRF_CORP` and `ip forward`. Without this, VXLAN encap/decap for Symmetric IRB Type-5 traffic fails in hardware.', difficulty: 'Intermediate' },
      { q: 'Why must you suppress EVPN Type-2 `/32` host routes before advertising a tenant VRF to an external WAN router over VRF-Lite?', a: 'B1-B2: Otherwise thousands of individual server IP routes flood the WAN routing table and cause churn every time a VM boots or moves. Senior Detail: Symmetric IRB populates every Border Leaf `VRF` RIB with `/32` host routes learned from Type-2 MAC/IP updates. Without `aggregate-address <subnet> summary-only` or prefix-list filtering outbound on the VRF-Lite eBGP peer, WAN routers absorb massive `/32` churn during vMotion events.', difficulty: 'Senior' },
      { q: 'What happens if an operator reuses an L2 fabric VLAN ID as the `encapsulation dot1q` ID on a Border Leaf L3 subinterface?', a: 'B1-B2: NX-OS will reject the overlap or break forwarding on that VLAN. Senior Detail: On Cisco Nexus 9000, VLAN IDs share a global platform namespace unless explicit `system vlan` separation applies. Reusing an active L2 `vn-segment` VLAN ID on a `no switchport` subinterface creates control-plane reservation errors or hardware BD conflicts. Best practice reserves a dedicated non-overlapping block (such as `3900–3999`) solely for VRF-Lite dot1q tags.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS 10.4(x) VXLAN Configuration Guide', url: REFS.nxVxlanBook104 },
      { label: 'Cisco Nexus 9000 NX-OS 10.4(x) Unicast Routing Guide', url: REFS.nxUnicast104 },
      { label: 'RFC 9136: IP Prefix Advertisement in EVPN', url: REFS.rfc9136 }
    ]
  });

  // =========================================================================
  // 3. evpn5d2b-bl-default-route-type5
  // =========================================================================
  addTopic(cisco, CAT, SUB_BORDER, {
    id: 'evpn5d2b-bl-default-route-type5',
    title: 'Default Route (0.0.0.0/0), External Type-5 Prefix Advertisement & vPC Border PIP',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Control how external IP prefixes and default routes enter EVPN as RFC 9136 Type-5 NLRI, evaluate default-only vs specific prefixes, and configure `advertise-pip` on vPC Border Leafs to prevent return-path blackholes.',
    tags: ['Type-5', 'Default Route', 'RFC 9136', 'advertise-pip', 'vPC Border', 'NX-OS 10.4'],
    overview: 'Advertising external reachability into an EVPN fabric relies on **EVPN Route Type-5 (IP Prefix Route, RFC 9136)**, which carries an IP prefix, mask length, Gateway IP (or zero), Route Target, L3VNI, and the Border Leaf’s Router MAC. While injecting `0.0.0.0/0` looks simple on standalone Border Leafs, deploying **vPC Border Leaf pairs** introduces a classic principal-level trap: because vPC Peers share an **Anycast VTEP VIP** (`secondary-ip`) on `nve1`, advertising Type-5 external routes with the Anycast VIP causes remote Compute Leafs to ECMP-encapsulate traffic toward **both** vPC Border Peers—even if an external firewall or WAN link is attached to only **one** peer (`orphan` or asymmetric link down), forcing sub-optimal peer-link hairpinning or blackholing unless **`advertise-pip`** (Primary IP) is enabled.',
    keyConcepts: [
      { term: 'RFC 9136 EVPN Route Type-5 Origination (`advertise l2vpn evpn`)', detail: 'In NX-OS `router bgp 65100 -> vrf VRF_CORP -> address-family ipv4 unicast`, `advertise l2vpn evpn` converts prefixes inside the VRF RIB (eBGP-learned external prefixes, static routes, or `default-information originate`) into EVPN Type-5 NLRI carrying the VRF `L3VNI` (`50001`) and `Router MAC` extended community.' },
      { term: 'Originating `0.0.0.0/0` Safely (`default-information originate` vs eBGP)', detail: 'Prefer learning `0.0.0.0/0` dynamically from the upstream NGFW or WAN core over eBGP so that if the upstream link or firewall fails, `0.0.0.0/0` is immediately withdrawn from EVPN Type-5! Avoid unconditional static `ip route 0.0.0.0/0 Null0` + `default-information originate` without IP SLA/BFD tracking, which turns a dead Border Leaf into a fabric-wide blackhole magnet.' },
      { term: 'Why vPC Border Leafs Require `advertise-pip`', detail: 'A vPC VTEP pair normally advertises its shared **Anycast VIP** (`secondary-ip` on `loopback1`) as the BGP EVPN next-hop for dual-homed hosts (Type-2). However, for **Type-5 external prefixes** (or orphan hosts attached to only one Border Leaf), configuring `advertise-pip` under both `interface nve1` and `router bgp -> address-family l2vpn evpn` instructs NX-OS to originate Type-5 routes with each Border Leaf’s unique **Primary IP (PIP)** and **System RMAC**, steering traffic strictly to the Border Leaf that owns the active external eBGP path.' }
    ],
    architectureDetails: [
      { term: 'Summary (`0.0.0.0/0`) vs Specific External Prefix Trade-Offs', title: 'Summary (`0.0.0.0/0`) vs Specific External Prefix Trade-Offs', detail: 'Advertising only `0.0.0.0/0` into EVPN minimizes leaf LPM TCAM consumption and insulates Compute Leafs from WAN churn, assuming all external traffic exits through the same Border pair. Advertising specific campus/WAN summaries (`10.50.0.0/16`, `172.16.0.0/12`) alongside `0.0.0.0/0` enables intelligent per-prefix path selection when different Border pairs connect to WAN vs Internet NGFWs.' },
      { term: 'PIP + System-RMAC vs VIP + Virtual-RMAC Split on NX-OS 10.4(x)', title: 'PIP + System-RMAC vs VIP + Virtual-RMAC Split on NX-OS 10.4(x)', detail: 'When `advertise-pip` is configured under `interface nve1` and `address-family l2vpn evpn`, Type-2 routes for vPC-connected hosts continue using the Anycast VIP + Virtual RMAC, while **Type-5 external routes** and **orphan-port Type-2 routes** advertise the individual Border Leaf’s **PIP** (`10.255.1.21` vs `10.255.1.22`) and physical system RMAC. Compute Leafs then honor true BGP path selection (`BL1` vs `BL2`) without forcing traffic across the vPC peer-link.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'On a vPC Border Leaf pair, **never** configure `advertise-pip` without ensuring the **PIP (`loopback1` primary IP)** of both peers is advertised in the underlay IGP (`OSPF`/`IS-IS`/`eBGP`), and verify `advertise-pip` is enabled consistently on both `interface nve1` and `router bgp -> address-family l2vpn evpn` across both vPC peers. Enabling `advertise-pip` triggers a brief BGP Type-5 next-hop re-origination.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Before modifying `advertise-pip` or `0.0.0.0/0` origination policies on active Border Leafs, capture `checkpoint pre-type5-pip` and validate `show bgp l2vpn evpn 0.0.0.0` next-hops from a Compute Leaf canary. Roll back in one command (`rollback running-config checkpoint pre-type5-pip`) if Compute Leafs lose external next-hop reachability.' },
          'Precondition & Risk: Apply strict export route-maps (`default-information originate` + prefix filters) on Border Leafs so missing WAN reachability never leaks bogus 0.0.0.0/0 Type-5 blackholes.'
        ],
    cliConfigs: [
      {
        title: 'vPC Border Leaf `advertise-pip`, Type-5 Default & Conditional Origination (Simulated evidence)',
        label: 'vPC Border Leaf `advertise-pip`, Type-5 Default & Conditional Origination (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Border-Leaf-1 (vPC Peer 1) — Primary IP (PIP) + Anycast VIP on loopback1
interface loopback1
  description NVE VTEP Source (PIP 10.255.1.21 + Anycast VIP 10.255.1.20)
  ip address 10.255.1.21/32
  ip address 10.255.1.20/32 secondary
  ip ospf network point-to-point
  ip router ospf UNDERLAY area 0.0.0.0

interface nve1
  no shutdown
  host-reachability protocol bgp
  advertise-pip
  source-interface loopback1
  member vni 50001 associate-vrf

! Originate 0.0.0.0/0 into EVPN ONLY when learned from upstream eBGP or tracked path
ip prefix-list PL_DEFAULT_ONLY seq 10 permit 0.0.0.0/0

route-map RM_DEFAULT_EXIST permit 10
  match ip address prefix-list PL_DEFAULT_ONLY

router bgp 65100
  address-family l2vpn evpn
    advertise-pip
  vrf VRF_CORP
    address-family ipv4 unicast
      advertise l2vpn evpn
      default-information originate
      network 0.0.0.0/0 route-map RM_DEFAULT_EXIST`
      },
      {
        title: 'Verifying Type-5 Next-Hop (PIP vs VIP) & Default Route Propagation on Compute Leaf (Simulated evidence)',
        label: 'Verifying Type-5 Next-Hop (PIP vs VIP) & Default Route Propagation on Compute Leaf (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Run on Border Leaf-1 and Compute Leaf-1
show nve interface nve1 detail | include Primary|Secondary|Advertise-PIP
show bgp l2vpn evpn 0.0.0.0/0
show ip route 0.0.0.0/0 vrf VRF_CORP
show forwarding ipv4 route 0.0.0.0/0 vrf VRF_CORP
! Confirm Type-5 0.0.0.0/0 Next-Hop is PIP (10.255.1.21 / 10.255.1.22), NOT Anycast VIP (10.255.1.20)`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show nve interface nve1 detail` confirms `Advertise-PIP: Enabled` with `Primary IP: 10.255.1.21` and `Secondary IP: 10.255.1.20`. On Compute Leaf-1, `show bgp l2vpn evpn 0.0.0.0/0` displays two Type-5 paths pointing directly to `10.255.1.21` (BL1 PIP) and `10.255.1.22` (BL2 PIP) rather than the shared VIP `10.255.1.20`.',
    comparisonTable: {
      title: 'External Prefix Advertisement Strategies & vPC Next-Hop Behavior',
      headers: ['Design Choice', 'Control-Plane Mechanism', 'Pros', 'Risks & Traps'],
      rows: [
        ['Dynamic eBGP `0.0.0.0/0` -> Type-5', 'eBGP default imported to VRF + `advertise l2vpn evpn`', 'Auto-withdraws if external NGFW/WAN fails', 'Requires upstream peer to originate default reliably'],
        ['Static `0.0.0.0/0` + `default-information`', 'Static route in VRF exported via BGP EVPN', 'Simple when upstream runs static/no BGP', 'Blackholes fabric if link stays up behind dead peer without BFD/SLA'],
        ['Specific Summaries + `0.0.0.0/0`', 'Campus/WAN `/16`s + Internet default', 'Optimal exit across separate WAN vs Internet Borders', 'Higher Leaf LPM TCAM usage if unfiltered specifics leak'],
        ['vPC Border **with** `advertise-pip`', 'Type-5 carries individual PIP (`10.255.1.21` / `.22`)', 'Traffic hits only the Border Leaf with active external route', 'Underlay must route each peer PIP `/32` individually'],
        ['vPC Border **without** `advertise-pip`', 'Type-5 carries shared Anycast VIP (`10.255.1.20`)', 'Simpler single VIP next-hop if external links are symmetric', 'Blackholes or peer-link hairpins if one peer loses its WAN link']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Border-Leaf-1 loses its external WAN link, yet Compute Leafs keep sending 50% of external traffic to BL1 where it drops',
        causes: [
          'vPC Border pair runs without `advertise-pip`, so BL2’s Type-5 `0.0.0.0/0` carries the shared Anycast VIP (`10.255.1.20`) reachable via ECMP to both BL1 and BL2.',
          'BL1 has no local `0.0.0.0/0` and no L3 route over the vPC peer-link to BL2, dropping encapped packets arriving at the VIP.'
        ],
        resolution: [
          'Enable `advertise-pip` on `interface nve1` (and `router bgp -> address-family l2vpn evpn`) on both vPC Border Leafs so BL2 advertises its unique PIP (`10.255.1.22`).',
          'Also provision an intra-VRF backup iBGP peering across a dedicated L3 link or vPC peer-link SVI (`layer3 peer-router`) for resilience.'
        ]
      },
      {
        symptom: '`0.0.0.0/0` is learned via eBGP on Border Leaf in `VRF_CORP`, but does not appear in `show bgp l2vpn evpn`',
        causes: [
          'In NX-OS BGP, `default-information originate` is missing inside `router bgp -> vrf VRF_CORP -> address-family ipv4 unicast` (required even when redistributing or re-advertising `0.0.0.0/0` in some contexts, or blocked by outbound EVPN policy).',
          'An outbound `route-map` or `table-map` is inadvertently filtering `0.0.0.0/0`.'
        ],
        resolution: [
          'Verify `default-information originate` and `advertise l2vpn evpn` are both present under `vrf VRF_CORP -> address-family ipv4 unicast`.',
          'Inspect `show bgp vrf VRF_CORP ipv4 unicast 0.0.0.0/0` to confirm the route is marked `best` (`*>`) before EVPN export.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: vPC Border Leaf `advertise-pip` Failover vs Anycast VIP Blackhole',
      objectives: ['Observe Type-5 `0.0.0.0/0` next-hop behavior on Compute Leafs with and without `advertise-pip`', 'Prove zero packet loss when one vPC Border Leaf loses its external eBGP uplink'],
      steps: [
        'Configure vPC Border Leafs `BL1` and `BL2` initially WITHOUT `advertise-pip`, shut `BL1`’s external uplink (`Eth1/49`), and observe Compute Leaf ECMP continuing to hash flows to `BL1` via the Anycast VIP.',
        'Enable `advertise-pip` under `interface nve1` and `router bgp 65100 -> address-family l2vpn evpn` on both `BL1` and `BL2`.',
        'Re-test `show bgp l2vpn evpn 0.0.0.0/0` on Compute Leaf-1, confirm next-hop switches exclusively to `BL2` PIP (`10.255.1.22`), and verify uninterrupted external ping.'
      ]
    },
    interviewQA: [
      { q: 'What problem does `advertise-pip` solve on a vPC Border Leaf pair in EVPN-VXLAN?', a: 'B1-B2: It prevents remote Leafs from sending external traffic to a Border Leaf whose external WAN/firewall link is down. Senior Detail: Without `advertise-pip`, a vPC Border pair advertises its shared Anycast VIP for all EVPN routes. If `BL1` loses its single-attached external eBGP uplink while `BL2` keeps `0.0.0.0/0`, `BL2` still advertises the shared VIP, so Compute Leafs ECMP-load-balance half of all egress flows directly to `BL1`, causing blackholes or peer-link hairpinning. `advertise-pip` forces Type-5 routes to carry each peer’s unique Primary IP.', difficulty: 'Senior' },
      { q: 'In RFC 9136 EVPN Route Type-5, what key fields tell a Compute Leaf how to encapsulate a packet toward an external subnet?', a: 'B1-B2: The external IP prefix, the Border Leaf VTEP IP next-hop, the tenant L3VNI, and the Border Leaf Router MAC. Senior Detail: An EVPN Type-5 NLRI carries the IP Prefix/Length, RD, and GW-IP (typically `0.0.0.0`), paired with BGP Next-Hop (Border VTEP IP), Route Target, Encapsulation Extended Community (`VXLAN`), L3VNI label (`50001`), and the Border Leaf `Router MAC` extended community used for Symmetric IRB inner-Ethernet destination rewrite.', difficulty: 'Intermediate' },
      { q: 'Why is advertising `0.0.0.0/0` unconditionally via static Null0 on a Border Leaf dangerous?', a: 'B1-B2: If the Border Leaf loses its external connection, it still tells the fabric to send Internet traffic to it, creating a blackhole. Senior Detail: An untracked static `0.0.0.0/0` remains in the RIB as long as the switch is up, causing `advertise l2vpn evpn` to keep originating a Type-5 default route even when the upstream firewall or WAN router dies. Always originate `0.0.0.0/0` dynamically from upstream eBGP or gate static injection with IP SLA / BFD tracking.', difficulty: 'Foundation' },
      { q: 'When should a fabric advertise specific external prefixes into EVPN alongside `0.0.0.0/0`?', a: 'B1-B2: When different external destinations leave through different Border pairs, such as WAN vs Internet firewalls. Senior Detail: If one Border Leaf pair connects to MPLS/SD-WAN (`10.50.0.0/16`) and another pair connects to Internet NGFWs (`0.0.0.0/0`), advertising only `0.0.0.0/0` causes asymmetric or suboptimal routing. Advertising summarized specific campus/WAN prefixes lets Compute Leafs select the exact Border PIP per destination while capping TCAM growth.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'RFC 9136: IP Prefix Advertisement in BGP EVPN', url: REFS.rfc9136 },
      { label: 'Cisco Nexus 9000 NX-OS 10.4(x) VXLAN BGP EVPN Guide (vPC PIP)', url: REFS.nxVxlanEvpn104 },
      { label: 'RFC 7432: BGP MPLS-Based Ethernet VPN', url: REFS.rfc7432 }
    ]
  });

  // =========================================================================
  // 4. evpn5d2b-bl-shared-services-dns-ad
  // =========================================================================
  addTopic(cisco, CAT, SUB_BORDER, {
    id: 'evpn5d2b-bl-shared-services-dns-ad',
    title: 'Shared Services (DNS, AD, NTP, Monitoring): EVPN Route Leaking vs External VRF Fusion Router',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Connect isolated tenant VRFs to common infrastructure (DNS, Active Directory, NTP, SIEM/SNMP) using selective NX-OS EVPN VRF Route Leaking versus an External VRF Fusion Router or Firewall.',
    tags: ['Shared Services', 'Route Leaking', 'Fusion Router', 'VRF', 'DNS/AD', 'NX-OS 10.4'],
    overview: 'Strict multi-tenancy isolates `VRF_CORP`, `VRF_PCI`, and `VRF_DEV`, yet nearly every workload needs reachability to **shared enterprise infrastructure**—Active Directory domain controllers, internal DNS resolvers, NTP strata, PKI, and monitoring collectors (`VRF_SHARED`, e.g., `10.100.10.0/24`). Engineers choose between **On-Fabric EVPN VRF Route Leaking** (importing/exporting filtered Route Targets directly in NX-OS `vrf context` + `router bgp`) and an **External VRF Fusion Router / Firewall** at the Border Leaf (hairpinning cross-VRF flows out via VRF-Lite to an external router or NGFW). Each choice trades line-rate hardware speed against stateful security inspection and overlapping-IP resilience.',
    keyConcepts: [
      { term: 'On-Fabric EVPN VRF Route Leaking (Line-Rate Hardware)', detail: 'In NX-OS 10.4(x), `VRF_SHARED` exports `10.100.10.10/32` (DNS) with `RT 65100:50009` and `export map` filtering, while `VRF_CORP` and `VRF_PCI` import `RT 65100:50009` with strict `import map` prefix-lists (plus reciprocal return-route import into `VRF_SHARED`). Compute Leafs install leaked `/32` or `/24` entries directly into hardware FIB, forwarding East-West at full line rate via VXLAN without touching Border Leafs or external firewalls.' },
      { term: 'External VRF Fusion Router / NGFW Hairpinning', detail: 'When compliance mandates **stateful L7 inspection** (e.g., `VRF_PCI` reaching `VRF_SHARED` AD/DNS only on TCP/UDP 53, 88, 389, 636) or NAT for overlapping tenant IPs, tenants do **not** leak routes on-fabric. Instead, `VRF_CORP`, `VRF_PCI`, and `VRF_SHARED` each peer via VRF-Lite eBGP to a Border **Fusion Router** or **NGFW**, which enforces policy and routes between VRFs.' },
      { term: 'Symmetric Bidirectional Leaking Requirement', detail: 'Route leaking is **never one-way**. If `VRF_CORP` imports `10.100.10.0/24` from `VRF_SHARED` so clients can send DNS queries, `VRF_SHARED` must also import `10.10.0.0/16` from `VRF_CORP` so replies route back. Crucially, `VRF_CORP` and `VRF_PCI` must **never** import each other’s RTs—enforcing hub-and-spoke isolation.' }
    ],
    architectureDetails: [
      { term: 'Overlapping IP Safety & Stateless vs Stateful Inspection', title: 'Overlapping IP Safety & Stateless vs Stateful Inspection', detail: 'On-fabric EVPN VRF Route Leaking cannot translate overlapping client IPs (`10.10.10.0/24` present in both `VRF_CORP` and `VRF_PCI`)—attempting to import both into `VRF_SHARED` creates a deterministic collision/blackhole! Only non-overlapping subnets can leak on-fabric; overlapping tenants require NAT on an External Fusion NGFW.' },
      { term: 'Hub-and-Spoke RT Tagging (`65100:50009` vs `65100:50999`)', title: 'Hub-and-Spoke RT Tagging (`65100:50009` vs `65100:50999`)', detail: 'Use dedicated leakage Route Targets (e.g., `65100:50900` for Shared-to-Spoke export, `65100:50901` for Spoke-to-Shared export) combined with `route-map` prefix filtering inside `vrf context`. Separating leak RTs from native tenant L3VNI RTs prevents accidentally leaking every tenant internal subnet into every other VRF.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never apply a `route-target import` between `VRF_SHARED` and tenant VRFs without attaching a strict `import map` / `export map` prefix-list. Unfiltered `route-target import` leaks **all** tenant routes—including `0.0.0.0/0`—across VRFs, silently breaking default gateways or bridging isolated PCI/Dev zones.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Take `checkpoint pre-shared-leak` before editing `route-target` or `export map` statements on any Leaf or Border Leaf. If unintended cross-tenant routes appear in `show ip route vrf VRF_SHARED`, execute `rollback running-config checkpoint pre-shared-leak` immediately.' }
    ],
    cliConfigs: [
      {
        title: 'NX-OS 10.4(x) Selective EVPN Route Leaking for Shared DNS/AD/NTP (Simulated evidence)',
        label: 'NX-OS 10.4(x) Selective EVPN Route Leaking for Shared DNS/AD/NTP (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Permit ONLY Shared Services subnet (10.100.10.0/24) and specific tenant subnets (no 0.0.0.0/0)
ip prefix-list PL_SHARED_SERVICES seq 10 permit 10.100.10.0/24 le 32
ip prefix-list PL_CORP_TO_SHARED seq 10 permit 10.10.0.0/16 le 24

route-map RM_EXPORT_SHARED permit 10
  match ip address prefix-list PL_SHARED_SERVICES
  set extcommunity rt 65100:50900 additive

route-map RM_IMPORT_SHARED permit 10
  match ip address prefix-list PL_SHARED_SERVICES

route-map RM_EXPORT_CORP_TO_SHARED permit 10
  match ip address prefix-list PL_CORP_TO_SHARED
  set extcommunity rt 65100:50901 additive

vrf context VRF_SHARED
  vni 50009
  rd auto
  address-family ipv4 unicast
    route-target both 65100:50009
    route-target both 65100:50009 evpn
    export map RM_EXPORT_SHARED
    route-target import 65100:50901 evpn

vrf context VRF_CORP
  vni 50001
  rd auto
  address-family ipv4 unicast
    route-target both 65100:50001
    route-target both 65100:50001 evpn
    export map RM_EXPORT_CORP_TO_SHARED
    import map RM_IMPORT_SHARED
    route-target import 65100:50900 evpn`
      },
      {
        title: 'External VRF Fusion / NGFW Peering Model & Shared Services Audit (Simulated evidence)',
        label: 'External VRF Fusion / NGFW Peering Model & Shared Services Audit (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Verify leaked routes preserve original L3VNI (50009 / 50001) & never leak 0.0.0.0/0
show ip route 10.100.10.0/24 vrf VRF_CORP
show ip route 10.10.0.0/16 vrf VRF_SHARED
show bgp l2vpn evpn 10.100.10.0/24
! Confirm zero cross-leakage between VRF_CORP and VRF_PCI:
show ip route 10.20.10.0/24 vrf VRF_CORP`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show ip route 10.100.10.0/24 vrf VRF_CORP` shows the route imported via BGP EVPN (`encap: VXLAN, L3VNI 50009`), `VRF_SHARED` contains `10.10.0.0/16`, `0.0.0.0/0` is NOT leaked between VRFs, and `VRF_CORP` has zero route to `VRF_PCI` (`10.20.10.0/24`).',
    comparisonTable: {
      title: 'Shared Services Integration Models: On-Fabric Route Leaking vs External Fusion',
      headers: ['Criteria', 'On-Fabric EVPN Route Leaking', 'External VRF Fusion Router', 'External Stateful NGFW Fusion'],
      rows: [
        ['Data-Plane Path', 'Direct Leaf-to-Leaf VXLAN (Line rate)', 'Leaf -> Border Leaf -> Router -> Border Leaf', 'Leaf -> Border Leaf -> NGFW -> Border Leaf'],
        ['Latency & Bandwidth', 'Sub-10 µs East-West; zero Border hairpin', 'Extra Border/WAN port bandwidth consumed', 'Extra hairpin + firewall inspection latency'],
        ['Stateful L4/L7 Inspection', 'None (stateless SVI/VACL only)', 'None (stateless ACLs only)', 'Full stateful firewalling, IPS, App-ID'],
        ['Overlapping Tenant IPs', 'Unsupported (RIB collision)', 'Unsupported without NAT', 'Supported via per-tenant VRF NAT'],
        ['Compliance Scope (PCI/HIPAA)', 'Usually disallowed across CDE boundary', 'Weak separation without firewall', 'Preferred for PCI-CDE to Shared AD/SIEM']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Clients in `VRF_CORP` can send DNS packets to `10.100.10.10`, and tcpdump on DNS server sees them, but clients time out',
        causes: [
          'Asymmetric leaking: `VRF_CORP` imported `10.100.10.0/24`, but `VRF_SHARED` lacks the reciprocal `route-target import 65100:50901 evpn` for `VRF_CORP` subnets.',
          'Return path on `VRF_SHARED` hits `0.0.0.0/0` and exits out the Border firewall instead of returning via EVPN.'
        ],
        resolution: [
          'Verify `show ip route <corp-client-ip> vrf VRF_SHARED` resolves via EVPN (`L3VNI 50001`), not default route.',
          'Add the reciprocal `export map` on `VRF_CORP` and `route-target import` on `VRF_SHARED` (or route return traffic via NGFW).'
        ]
      },
      {
        symptom: 'After enabling shared-services leaking, `VRF_CORP` unexpectedly starts sending Internet traffic through `VRF_SHARED`’s Border firewall',
        causes: [
          '`import map` on `VRF_CORP` was omitted or ended with an implicit/explicit `permit any`, importing `0.0.0.0/0` from `VRF_SHARED`.',
          'Both `VRF_SHARED` and `VRF_CORP` imported the same native `RT` instead of dedicated leak RTs.'
        ],
        resolution: [
          'Enforce a dedicated leak RT (`65100:50900`) and strict `prefix-list` matching only `10.100.10.0/24` (explicitly excluding `0.0.0.0/0`).',
          'Clear/soft-reset BGP EVPN (`clear bgp l2vpn evpn * soft in`) and confirm `show ip route 0.0.0.0/0 vrf VRF_CORP`.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Selective Hub-and-Spoke EVPN Route Leaking Without Default-Route Leakage',
      objectives: ['Leak `10.100.10.0/24` from `VRF_SHARED` to `VRF_CORP` and `VRF_PCI` with zero spoke-to-spoke reachability', 'Verify `0.0.0.0/0` stays strictly isolated per VRF'],
      steps: [
        'Configure `PL_SHARED_SERVICES` and separate hub-and-spoke RTs (`65100:50900`, `65100:50901`) in `VRF_SHARED` and `VRF_CORP`.',
        'Verify `VRF_CORP` reaches `10.100.10.10` (`VRF_SHARED`) via `L3VNI 50009` directly between Compute Leafs without hitting Border Leafs.',
        'Attempt a ping from `VRF_CORP` to `VRF_PCI` and confirm it fails, and verify `0.0.0.0/0` is absent from the leaked RT.'
      ]
    },
    interviewQA: [
      { q: 'When should you choose an External VRF Fusion Firewall over On-Fabric EVPN Route Leaking for shared services?', a: 'B1-B2: Use an External Firewall when you need stateful security rules or NAT between tenants and shared servers. Senior Detail: On-fabric EVPN route leaking delivers line-rate VXLAN forwarding but has zero stateful firewalling and breaks if two tenants use overlapping RFC 1918 ranges. Regulated zones like PCI-CDE reaching shared AD/DNS or tenants with overlapping IP spaces require an external NGFW or Fusion Router at the Border Leaf.', difficulty: 'Foundation' },
      { q: 'Why does EVPN VRF route leaking require separate hub-and-spoke Route Targets plus an `import map` / `export map`?', a: 'B1-B2: Reusing the main tenant Route Target would leak every subnet—including `0.0.0.0/0`—and accidentally bridge tenants together. Senior Detail: Importing a hub VRF’s native RT pulls all its prefixes (including external defaults and transit subnets). Using dedicated leak RTs (`65100:50900` / `65100:50901`) paired with prefix-list `export map` and `import map` guarantees only `10.100.10.0/24` crosses the boundary while tenants remain isolated from each other.', difficulty: 'Intermediate' },
      { q: 'Which L3VNI is placed inside the VXLAN header when `Host-C1` in `VRF_CORP` sends a leaked packet to `DNS-1` in `VRF_SHARED`?', a: 'B1-B2: The destination VRF’s L3VNI (`50009` for `VRF_SHARED`). Senior Detail: Under Symmetric IRB, the ingress Compute Leaf looks up `10.100.10.10` inside `VRF_CORP`’s FIB, finds the leaked EVPN Type-5/Type-2 entry carrying `VRF_SHARED`’s `L3VNI 50009` and the remote Leaf’s RMAC, and encapsulates the packet with `VNI 50009` so the egress Leaf decapsulates directly into `VRF_SHARED`.', difficulty: 'Senior' },
      { q: 'How can `VRF_SHARED` return traffic fail even when `VRF_CORP` successfully imports `10.100.10.0/24`?', a: 'B1-B2: Because route leaking only adds routes in one direction unless you configure the reverse leak too. Senior Detail: IP routing is stateless and bidirectional. If `VRF_SHARED` does not import `VRF_CORP`’s subnets (or if `VRF_SHARED` has a `0.0.0.0/0` pointing to an external firewall), DNS replies follow `0.0.0.0/0` out the firewall where they are dropped as asymmetric/unknown sessions.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS 10.4(x) Route Leaking in VXLAN EVPN', url: REFS.nxVxlanRouteLeak104 },
      { label: 'Cisco Nexus 9000 NX-OS 10.4(x) VXLAN BGP EVPN Guide', url: REFS.nxVxlanEvpn104 },
      { label: 'RFC 9136: IP Prefix Advertisement in EVPN', url: REFS.rfc9136 }
    ]
  });

  // =========================================================================
  // 5. evpn5d2b-bl-stateful-ngfw-integration
  // =========================================================================
  addTopic(cisco, CAT, SUB_BORDER, {
    id: 'evpn5d2b-bl-stateful-ngfw-integration',
    title: 'Stateful NGFW Integration at Border Leafs: Active/Passive vs Active/Active & vPC L3 Caveats',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Connect stateful Next-Generation Firewall clusters (Palo Alto, Cisco Secure Firewall, Fortinet) to vPC Border Leafs without triggering asymmetric TCP state drops, FHRP blackholes, or vPC peer-router routing failures.',
    tags: ['NGFW', 'Stateful Firewall', 'vPC L3', 'layer3 peer-router', 'Asymmetric Drop', 'NX-OS 10.4'],
    overview: 'Attaching a stateful **Next-Generation Firewall (NGFW)** cluster to a pair of dual-homed vPC Border Leafs is one of the highest-risk integration points in data center networking. Unlike stateless routers, an NGFW maintains strict per-flow **TCP state tables** (SYN -> SYN/ACK -> ACK) and Zone/Security bindings. If Border Leaf 1 sends a client’s outbound `SYN` to Firewall Unit A, while Border Leaf 2 routes the returning `SYN/ACK` to an independent Firewall Unit B—or if vPC Border Leafs peer over an SVI without `layer3 peer-router` and `peer-gateway`—the firewall silently discards packets with `TCP non-SYN` or `asymmetric flow` counters.',
    keyConcepts: [
      { term: 'Active/Passive HA NGFW Pair (Deterministic Single-Brain)', detail: 'In **Active/Passive HA**, only the Active firewall owns the cluster virtual/floating IPs and MACs, while the Passive unit stands by with synchronized state tables. Both vPC Border Leafs connect via a single L2/L3 vPC Port-Channel (or VRF-Lite over vPC SVI) to the HA pair; every flow automatically hits the **same active firewall**, eliminating inter-chassis asymmetry.' },
      { term: 'Active/Active NGFW Clustering & Session-Owner Traps', detail: 'In **Active/Active HA** or independent dual-firewall topologies, both NGFW nodes forward simultaneously. If Border Leaf 1 ECMP-hashes forward packets to `NGFW-A` and return traffic hashes to `NGFW-B`, `NGFW-B` drops packets unless hardware **session-owner forwarding** (e.g., Cisco FTD/ASA Spanned EtherChannel Cluster or PAN-OS HA3 forwarding) bridges state—often doubling East-West firewall link load.' },
      { term: 'vPC Border L3 + `layer3 peer-router` & `peer-gateway`', detail: 'When an NGFW peers via BGP/OSPF over an **SVI on a vPC trunk** (`interface Vlan3910`) rather than point-to-point routed ports, NX-OS **drops** packets destined to the partner vPC peer’s SVI MAC or blocks dynamic routing adjacencies across the vPC peer-link unless **`peer-gateway`** and **`layer3 peer-router`** (under `vpc domain`) are explicitly enabled.' }
    ],
    architectureDetails: [
      { term: 'P2P Routed Subinterfaces vs SVI-over-vPC Peering', title: 'P2P Routed Subinterfaces vs SVI-over-vPC Peering', detail: 'Best practice for **Active/Passive NGFW** pairs is either: (1) **vPC L2 trunk** to both firewalls hosting an SVI on `BL1`/`BL2` with `layer3 peer-router` + `peer-gateway` + eBGP peering from **both** `BL1` and `BL2` SVIs to the NGFW floating IP; OR (2) **HSRP** on `BL1`/`BL2` SVIs if the firewall uses static routing. Avoid routing protocols over raw vPC SVIs without `layer3 peer-router`.' },
      { term: 'East-West Firewall Sandwich (VRF-Split Design)', title: 'East-West Firewall Sandwich (VRF-Split Design)', detail: 'To inspect traffic **between** `VRF_CORP` and `VRF_PCI` or between Untrust/DMZ and Inside zones, place the NGFW in a **VRF-Split Sandwich**: Untrust/External subinterface (`Eth1/49.3901` in `VRF_EXT`) and Inside/Trusted subinterface (`Eth1/49.3902` in `VRF_CORP`), forcing every cross-zone packet cleanly through the firewall’s inspection engine.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never peer an NGFW over a vPC SVI with BGP/OSPF while **`layer3 peer-router`** is disabled—under vPC loop-avoidance rules, packets arriving on the vPC peer-link and destined out a vPC port get dropped, and packets routed toward the sibling peer’s SVI MAC are trapped to CPU or blackholed. Also verify `peer-gateway` is enabled on both vPC peers.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Before enabling `layer3 peer-router` or cutting over an NGFW peering onto vPC Border Leafs, validate session state sync on the NGFW (`show high-availability` / `show cluster info`), capture `checkpoint pre-ngfw-vpc`, and keep a bypass static/BGP route-map ready to restore via `rollback running-config checkpoint pre-ngfw-vpc`.' }
    ],
    cliConfigs: [
      {
        title: 'vPC Border Leaf L3 Peering Readiness (`peer-gateway` + `layer3 peer-router`) for Active/Passive NGFW (Simulated evidence)',
        label: 'vPC Border Leaf L3 Peering Readiness (`peer-gateway` + `layer3 peer-router`) for Active/Passive NGFW (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Mandatory vPC domain knobs when NGFW peers via BGP over vPC SVI
vpc domain 20
  peer-switch
  peer-gateway
  layer3 peer-router
  auto-recovery

vlan 3910
  name NGFW_VRF_CORP_PEERING

interface Vlan3910
  no shutdown
  vrf member VRF_CORP
  ip address 10.250.201.2/29
  ! Peer BL2 uses 10.250.201.3/29; Active/Passive NGFW floating IP is 10.250.201.1/29

interface port-channel50
  description vPC Trunk to Active/Passive NGFW Cluster
  switchport
  switchport mode trunk
  switchport trunk allowed vlan 3910
  vpc 50

router bgp 65100
  vrf VRF_CORP
    address-family ipv4 unicast
      advertise l2vpn evpn
    neighbor 10.250.201.1
      remote-as 65250
      description NGFW-HA-FLOATING-IP
      timers 3 9
      address-family ipv4 unicast`
      },
      {
        title: 'Verifying vPC L3 Peer-Router State & NGFW BGP Peering Symmetry (Simulated evidence)',
        label: 'Verifying vPC L3 Peer-Router State & NGFW BGP Peering Symmetry (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show vpc brief | include peer-gateway|peer-router
show vpc role
show ip arp 10.250.201.1 vrf VRF_CORP
show bgp vrf VRF_CORP ipv4 unicast neighbors 10.250.201.1
show mac address-table vlan 3910`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show vpc brief` confirms both `Peer-gateway: Enabled` and `Layer3 Peer-router: Enabled`. Both `BL1` (`10.250.201.2`) and `BL2` (`10.250.201.3`) hold `Established` eBGP sessions to the Active NGFW floating IP (`10.250.201.1`), and ARP resolves to the active unit’s virtual HA MAC over `port-channel50`.',
    comparisonTable: {
      title: 'NGFW Cluster Topologies Connected to vPC Border Leafs',
      headers: ['NGFW Architecture', 'vPC Connectivity Pattern', 'Asymmetry Risk', 'Operational Verdict'],
      rows: [
        ['Active/Passive HA Pair', 'Dual-homed vPC trunk + SVI (`layer3 peer-router`)', 'Zero (single active forwarding engine)', 'Gold standard for deterministic enterprise DC perimeter'],
        ['Active/Active Clustered (Single Logical)', 'Spanned EtherChannel vPC + state sync', 'Low if cluster control-link healthy; high east-west overhead', 'Use only when throughput exceeds one NGFW chassis'],
        ['Two Independent Active/Active Firewalls', 'Separate L3 subinterfaces on BL1 & BL2', 'Severe TCP non-SYN drops unless SNAT or pinned active/standby', 'Avoid for stateful inspection unless SNAT/L4-sticky is used'],
        ['NGFW Behind HSRP Border Gateway', 'Static default to HSRP VIP on `BL1`/`BL2`', 'Low, but failover depends on HSRP + track object', 'Legacy fallback when firewall lacks BGP support']
      ]
    },
    troubleshooting: [
      {
        symptom: 'BGP session between `BL1`/`BL2` and Active/Passive NGFW establishes intermittently or drops return traffic across `port-channel50`',
        causes: [
          '`layer3 peer-router` or `peer-gateway` is missing under `vpc domain 20`, triggering vPC duplicate/peer-link forwarding drops.',
          'Allowed VLAN `3910` is missing on the vPC peer-link trunk (`port-channel1`), breaking SVI reachability during vPC orphan/failover transitions.'
        ],
        resolution: [
          'Configure `peer-gateway` and `layer3 peer-router` identically on both `BL1` and `BL2` under `vpc domain 20`.',
          'Ensure `vlan 3910` is permitted on both the vPC peer-link and `port-channel50`, and confirm `show vpc consistency-parameters vpc 50` shows `success`.'
        ]
      },
      {
        symptom: 'TCP connections (HTTPS/SQL) fail after 1 packet (`SYN` passes, `SYN/ACK` dropped at firewall) in a dual-NGFW Active/Active design',
        causes: [
          'Outbound `SYN` exited via `BL1 -> NGFW-1`, while inbound `SYN/ACK` entered via `BL2 -> NGFW-2` which has no TCP state entry.',
          'NGFWs are not sharing stateful session tables or Border Leafs ECMP-balanced without symmetric pinning.'
        ],
        resolution: [
          'Convert the NGFWs to **Active/Passive HA** or a supported **clustered state-sharing** mode with symmetric hashing.',
          'Alternatively, pin BGP `MED`/`Local-Pref` so one NGFW handles active forwarding and the second acts as warm standby.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Active/Passive NGFW over vPC Border SVI with `layer3 peer-router`',
      objectives: ['Configure `vpc domain` with `peer-gateway` and `layer3 peer-router` for SVI-based eBGP peering', 'Simulate an NGFW HA failover and verify zero TCP session drop across EVPN Compute Leafs'],
      steps: [
        'Enable `peer-gateway` and `layer3 peer-router` on `BL1`/`BL2` and peer both SVIs (`10.250.201.2`, `.3`) via eBGP to `NGFW-HA` (`10.250.201.1`).',
        'Run a continuous TCP/HTTPS flow from a Compute Leaf host through `BL1`/`BL2` to an external server behind the NGFW.',
        'Trigger an Active-to-Passive firewall HA failover and verify ARP/MAC updates on `port-channel50` and uninterrupted BGP `0.0.0.0/0` retention.'
      ]
    },
    interviewQA: [
      { q: 'Why do stateful NGFWs often drop traffic when placed behind two Active/Active Border Leafs?', a: 'B1-B2: Forward and return packets can hit different firewalls, and the second firewall drops packets for unknown connections. Senior Detail: Unless the firewalls run Active/Passive HA or a clustered single-state architecture, independent `NGFW-1` and `NGFW-2` nodes maintain separate TCP state tables. If `BL1` hashes outbound `SYN` to `NGFW-1` and `BL2` receives the `SYN/ACK` via `NGFW-2`, `NGFW-2` drops it as an unsolicited non-SYN packet.', difficulty: 'Foundation' },
      { q: 'What exact problem do `peer-gateway` and `layer3 peer-router` solve on a vPC Border Leaf peering with an NGFW over an SVI?', a: 'B1-B2: They allow both vPC switches to route packets arriving for the partner switch’s MAC and maintain BGP/OSPF adjacencies across vPC. Senior Detail: Without `peer-gateway`, if an NGFW caches `BL1`’s SVI MAC but hashes a packet onto the `BL2` member link of the vPC, `BL2` bridges it over the peer-link where vPC loop-avoidance drops it. `layer3 peer-router` enables dynamic routing protocols (BGP/OSPF) over vPC SVIs safely.', difficulty: 'Senior' },
      { q: 'Why is an Active/Passive NGFW HA pair over a vPC trunk usually safer than two independent Active/Active firewalls at the Border?', a: 'B1-B2: Active/Passive guarantees all traffic goes through one active firewall state table while still keeping dual-switch hardware redundancy. Senior Detail: With Active/Passive HA, both `BL1` and `BL2` remain active/active for VXLAN and vPC port-channels, while every packet converges onto the single Active NGFW chassis. Failover takes sub-seconds via state sync and gratuitous ARP without ECMP asymmetry risks.', difficulty: 'Intermediate' },
      { q: 'How can you enforce stateful NGFW inspection between two EVPN tenant VRFs without breaking EVPN multi-tenancy?', a: 'B1-B2: Connect both tenant VRFs separately to the firewall using VRF-Lite subinterfaces and let the firewall route between them. Senior Detail: Using a VRF-Split Sandwich (`Eth1/49.3901` in `VRF_CORP`, `Eth1/49.3902` in `VRF_PCI`), you omit on-fabric route leaking entirely. `VRF_CORP` learns `VRF_PCI` subnets only via eBGP from the NGFW, guaranteeing every inter-VRF flow traverses the firewall’s L7 inspection engine.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS 10.4(x) vPC Configuration Guide (L3 Peer-Router)', url: REFS.nxVpc104 },
      { label: 'Cisco Nexus 9000 NX-OS 10.4(x) VXLAN BGP EVPN Guide', url: REFS.nxVxlanEvpn104 },
      { label: 'RFC 9136: IP Prefix Advertisement in EVPN', url: REFS.rfc9136 }
    ]
  });

  // =========================================================================
  // 6. evpn5d2b-bl-wan-sdwan-campus-handoff
  // =========================================================================
  addTopic(cisco, CAT, SUB_BORDER, {
    id: 'evpn5d2b-bl-wan-sdwan-campus-handoff',
    title: 'Enterprise WAN, Catalyst SD-WAN & Campus Core Handoff: Route Tagging & Loop Prevention',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Interconnect EVPN-VXLAN data centers with MPLS WANs, Cisco Catalyst SD-WAN Edges (OMP-to-BGP), and Catalyst Campus Cores (OSPF/eBGP) while preventing dual-border routing loops and sub-optimal mutual redistribution.',
    tags: ['SD-WAN', 'Enterprise WAN', 'Campus Core', 'Route Tagging', 'Loop Prevention', 'BGP Community'],
    overview: 'Real enterprise Border Leafs rarely talk to a single generic router; they simultaneously face **Enterprise MPLS/DIA WAN routers**, **Cisco Catalyst SD-WAN Edges (cEdge/vEdge)** translating OMP to BGP, and **Catalyst 9500/9600 Campus Cores** running OSPF or eBGP. Because Border Leafs appear in pairs (`BL1` and `BL2`) and often connect to paired WAN/SD-WAN/Campus gateways, **mutual route redistribution** or improper `AS-Path` manipulation across `BL1 <-> WAN <-> BL2` creates catastrophic routing loops unless every boundary applies deterministic **BGP community / route tagging**, **unique ASN hygiene**, and **loop-prevention filters**.',
    keyConcepts: [
      { term: 'Catalyst SD-WAN Edge (OMP <-> BGP) Dual-Border Loop Risk', detail: 'When `BL1` and `BL2` run eBGP to two **Catalyst SD-WAN cEdges** (`cEdge-1`, `cEdge-2`), OMP redistributes DC prefixes (`10.10.0.0/16`) into the SD-WAN overlay and back into BGP on the sibling cEdge! Without **OMP-to-BGP route-tag / BGP community (`65100:100`)** filtering or distinct Site-ID/ASN policies, `cEdge-2` can re-advertise DC subnets back into `BL2` with a lower metric or altered AS-Path.' },
      { term: 'Campus Core OSPF-to-BGP Mutual Redistribution Hazards', detail: 'Legacy Campus Cores running **OSPF** into Border Leafs introduce **Administrative Distance (AD) inversion**: eBGP (`AD 20`) beats OSPF (`AD 110`), whereas iBGP (`AD 200`) loses to OSPF (`AD 110`). If `BL1` redistributes EVPN-learned prefixes into Campus OSPF and `BL2` learns them back via OSPF (`AD 110 < iBGP 200`), `BL2` prefers the campus hairpin over the VXLAN fabric!' },
      { term: 'Deterministic Tagging & `allowas-in` vs `as-override` Hygiene', detail: 'Tag every prefix originated by the EVPN fabric at the Border Leaf using a dedicated **BGP Community** (`65100:1010`) and/or **OSPF Tag** (`1010`), and explicitly **deny** those tags inbound on all Border Leafs. Never casually enable `allowas-in` on Border Leafs unless pairing with strict prefix/community deny lists.' }
    ],
    architectureDetails: [
      { term: 'Unique ASN vs Shared ASN at the Border', title: 'Unique ASN vs Shared ASN at the Border', detail: 'Because both `BL1` and `BL2` sit in fabric `AS 65100`, native BGP `AS-Path` loop detection automatically blocks prefixes carrying `65100` from re-entering `BL2` from WAN/SD-WAN. Avoid `as-override` toward SD-WAN/WAN peers unless connecting separate sites that share `65100`—in which case **Site-of-Origin (SoO)** (`extended community soo 65100:1`) is mandatory.' },
      { term: 'Route Tagging Blueprint Across WAN, SD-WAN & Campus', title: 'Route Tagging Blueprint Across WAN, SD-WAN & Campus', detail: 'Assign clear boundary tags: `65100:1000` (DC-Originated), `65100:2000` (WAN/MPLS), `65100:3000` (SD-WAN Overlay), `65100:4000` (Campus Core). Inbound `route-map` on `BL1`/`BL2` rejects `65100:1000` from external peers, preventing DC prefixes from hairpinning back through WAN or Campus.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never configure mutual redistribution between **OSPF** and **BGP** on dual Border Leafs without bilateral tag-based deny rules (`deny tag 1010`) **and** explicit prefix-list boundaries. An unguarded iBGP (`AD 200`) vs OSPF (`AD 110`) tie-break causes `BL2` to route intra-DC traffic out through the Campus Core.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Stage new WAN/SD-WAN/Campus route-maps in `soft-reconfiguration inbound` audit mode, verify `received-routes` vs `accepted` counts, and capture `checkpoint pre-wan-handoff` before removing defensive `DENY_ALL` staging rules.' },
          'Rollback: Restore prior BGP VRF-Lite neighbor policy and withdraw newly redistributed Type-5 prefixes on Border Leafs while verifying return-path symmetry.'
        ],
    cliConfigs: [
      {
        title: 'Border Leaf Community Tagging & Loop-Prevention Policy for SD-WAN / WAN Peers (Simulated evidence)',
        label: 'Border Leaf Community Tagging & Loop-Prevention Policy for SD-WAN / WAN Peers (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
ip community-list standard CL_DC_ORIGINATED permit 65100:1000
ip prefix-list PL_DC_AGGREGATES seq 10 permit 10.10.0.0/16
ip prefix-list PL_SDWAN_ALLOWED seq 10 permit 10.60.0.0/16 le 24
ip prefix-list PL_SDWAN_ALLOWED seq 20 permit 172.16.0.0/12 le 24

route-map RM_TO_SDWAN permit 10
  match ip address prefix-list PL_DC_AGGREGATES
  set community 65100:1000 additive

route-map RM_FROM_SDWAN deny 10
  description Block DC-originated prefixes looping back via SD-WAN/OMP
  match community CL_DC_ORIGINATED
route-map RM_FROM_SDWAN permit 20
  match ip address prefix-list PL_SDWAN_ALLOWED
  set community 65100:3000 additive

router bgp 65100
  vrf VRF_CORP
    neighbor 10.250.110.2
      remote-as 65300
      description SDWAN-CEDGE-01
      address-family ipv4 unicast
        send-community both
        route-map RM_FROM_SDWAN in
        route-map RM_TO_SDWAN out`
      },
      {
        title: 'Campus Core OSPF-to-EVPN Tag Hygiene & AD Audit (Simulated evidence)',
        label: 'Campus Core OSPF-to-EVPN Tag Hygiene & AD Audit (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Verify community tags, OSPF tags, and AD priority on Border Leaf
show bgp vrf VRF_CORP ipv4 unicast community 65100:1000
show bgp vrf VRF_CORP ipv4 unicast neighbors 10.250.110.2 received-routes
show ip route vrf VRF_CORP 10.10.0.0/16 detail
show ip ospf vrf VRF_CORP database external
! Confirm DC prefixes are NOT learned via Campus OSPF with AD 110 over EVPN/BGP`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show bgp vrf VRF_CORP ipv4 unicast neighbors 10.250.110.2` confirms outbound DC aggregates carry `65100:1000`, `RM_FROM_SDWAN` drops any reflected DC prefixes carrying `CL_DC_ORIGINATED`, and `show ip route vrf VRF_CORP 10.10.0.0/16 detail` confirms local fabric routes remain `BGP/EVPN` rather than Campus OSPF external.',
    comparisonTable: {
      title: 'External Infrastructure Handoff Comparison at EVPN Border Leafs',
      headers: ['External Domain', 'Preferred Protocol', 'Primary Loop / Sub-Optimal Risk', 'Key Safeguard'],
      rows: [
        ['Enterprise MPLS WAN', 'eBGP over VRF-Lite', 'WAN PE reflects DC prefix back to sibling Border', 'Unique DC ASN (`AS-Path` check) + `SoO` / Community deny'],
        ['Catalyst SD-WAN Edge', 'eBGP over VRF-Lite (`OMP <-> BGP`)', 'OMP strips/re-tags AS-Path on dual cEdges', 'Explicit BGP community (`65100:1000`) + `OMP` tag deny'],
        ['Campus Core (Catalyst 9500/9600)', 'eBGP preferred; OSPF if legacy', 'OSPF `AD 110` beats iBGP `AD 200` on Border', 'Migrate Campus handoff to eBGP or tag-filter OSPF']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Intra-DC traffic to `10.10.20.0/24` starts hairpinning through the Campus Core whenever `BL2` reloads or flaps',
        causes: [
          'Mutual redistribution between EVPN iBGP (`AD 200`) and Campus OSPF (`AD 110`) caused `BL2` to install `10.10.20.0/24` via OSPF instead of EVPN.',
          'Campus Core failed to preserve or filter the DC OSPF external tag (`1010`).'
        ],
        resolution: [
          'Migrate the Campus Core handoff from OSPF to **eBGP** (`AD 20`) or enforce strict `route-map` tag filtering denying `tag 1010` from Campus into EVPN.',
          'Verify `show ip route vrf VRF_CORP` shows EVPN/BGP routes preferred over OSPF across both Border Leafs.'
        ]
      },
      {
        symptom: 'Catalyst SD-WAN branch routes disappear after enabling `RM_FROM_SDWAN` on Border Leaf',
        causes: [
          'Prefix-list `PL_SDWAN_ALLOWED` omitted new branch summary blocks (`10.70.0.0/16`).',
          'cEdge outbound policy stripped or failed to set expected community, or `send-community` was omitted.'
        ],
        resolution: [
          'Check `show bgp vrf VRF_CORP ipv4 unicast neighbors 10.250.110.2 received-routes` (if soft-reconfig enabled) or debug policy match.',
          'Update `PL_SDWAN_ALLOWED` with exact branch summaries and confirm `send-community both` is active on both sides.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Dual-Border SD-WAN & Campus Handoff Loop Prevention',
      objectives: ['Simulate an OMP/OSPF route reflection back into `BL2` and prove `65100:1000` community filtering blocks the loop', 'Verify eBGP (`AD 20`) superiority over OSPF (`AD 110`) for Campus Core integration'],
      steps: [
        'Configure `RM_TO_SDWAN` (`set community 65100:1000`) and `RM_FROM_SDWAN` (`deny CL_DC_ORIGINATED`) on `BL1` and `BL2`.',
        'Inject `10.10.0.0/16` back from the simulated SD-WAN peer with community `65100:1000` and verify `BL2` rejects it cleanly.',
        'Verify `show ip route vrf VRF_CORP` prefers EVPN/eBGP paths over any Campus OSPF fallback.'
      ]
    },
    interviewQA: [
      { q: 'Why is eBGP strongly preferred over OSPF when connecting EVPN Border Leafs to a Catalyst Campus Core?', a: 'B1-B2: eBGP avoids Administrative Distance traps and makes route filtering and loop prevention much simpler. Senior Detail: In an iBGP EVPN fabric, EVPN routes carry `AD 200`, while OSPF routes carry `AD 110`. If `BL1` redistributes DC routes into Campus OSPF and `BL2` learns them via OSPF, `BL2` can prefer the Campus hairpin over the VXLAN fabric. eBGP (`AD 20`) eliminates AD inversion and preserves clean `AS-Path` loop detection.', difficulty: 'Foundation' },
      { q: 'What loop risk arises when dual EVPN Border Leafs peer via eBGP with two Catalyst SD-WAN cEdges?', a: 'B1-B2: DC routes redistributed into SD-WAN OMP can be pushed back into the second Border Leaf if tags or communities are not filtered. Senior Detail: SD-WAN OMP carries routes across the WAN overlay and can alter BGP attributes upon re-origination at the sibling cEdge. Tagging DC-originated routes with a BGP community (`65100:1000`) and denying that community inbound on `BL1`/`BL2` guarantees zero routing loops.', difficulty: 'Intermediate' },
      { q: 'When should `Site-of-Origin (SoO)` be configured on a Border Leaf eBGP peering?', a: 'B1-B2: Whenever two sites or routers share the same BGP ASN and you have to bypass standard AS-Path loop checking. Senior Detail: If `as-override` or `allowas-in` is used across an MPLS WAN where multiple DC sites share `AS 65100`, native `AS-Path` loop protection is disabled for `65100`. Attaching `extcommunity soo 65100:1` per site prevents `BL2` from importing routes originated by `BL1` via the WAN.', difficulty: 'Senior' },
      { q: 'During an OSPF-to-BGP migration at the Campus-DC boundary, how do you guarantee zero forwarding loops while both protocols run?', a: 'B1-B2: Use unique route tags on each side and block any route carrying your own origin tag from coming back in. Senior Detail: Apply bilateral route tagging (`tag 1010` DC->Campus, `tag 4010` Campus->DC), explicitly deny `tag 1010` on Campus-to-DC redistribution, and verify `BL1`/`BL2` BGP `AD` vs OSPF `AD` using `distance bgp` or clean prefix separation until OSPF is retired.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS 10.4(x) Unicast Routing Guide (BGP & Redistribution)', url: REFS.nxUnicast104 },
      { label: 'Cisco Nexus 9000 NX-OS 10.4(x) VXLAN BGP EVPN Guide', url: REFS.nxVxlanEvpn104 },
      { label: 'RFC 9136: IP Prefix Advertisement in EVPN', url: REFS.rfc9136 }
    ]
  });

  // =========================================================================
  // 7. evpn5d2b-bl-return-path-ecmp-symmetry
  // =========================================================================
  addTopic(cisco, CAT, SUB_BORDER, {
    id: 'evpn5d2b-bl-return-path-ecmp-symmetry',
    title: 'Return-Path & ECMP Symmetry Across Dual Border Leafs: MED, AS-Path & Polarization Traps',
    level: 'Principal',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Engineer predictable Active/Active ECMP or deterministic Active/Standby egress/ingress symmetry across dual Border Leafs, avoiding BGP MED/AS-Path/IGP cost mismatches and ECMP hash polarization toward external appliances.',
    tags: ['ECMP Symmetry', 'Return Path', 'BGP MED', 'Multipath', 'Polarization', 'NX-OS 10.4'],
    overview: 'Dual Border Leafs (`BL1` and `BL2`) are deployed for 2N availability, yet asymmetric external routing silently breaks stateful middleboxes, saturates one uplink while leaving its twin idle, or triggers erratic latency spikes. True **ECMP symmetry** requires both planes to align: (1) inside the fabric, Compute Leafs must install equal-cost Type-5 paths to `BL1` and `BL2` (`maximum-paths 2` + identical `AS-Path` length and `MED`); (2) outside the fabric, WAN/Campus/Firewall peers must install equal-cost paths back to `BL1` and `BL2`—or, when stateful inspection mandates a single active border, **both outbound `Local-Pref` and inbound `MED`/`AS-Path` prepend** must pin traffic to the same Border Leaf.',
    keyConcepts: [
      { term: 'Fabric-Side EVPN Multipath (`maximum-paths` & `multipath-relax`)', detail: 'By default NX-OS BGP installs only **1 best path** (`maximum-paths 1`) in `VRF` RIB and EVPN! To achieve Active/Active North-South load sharing across `BL1` and `BL2`, Compute Leafs require `maximum-paths 2` (or `4`) under `router bgp -> vrf <name> -> address-family ipv4 unicast` (and `maximum-paths ibgp 2`), plus `bestpath as-path multipath-relax` if `BL1`/`BL2` receive external routes via differing AS-Paths.' },
      { term: 'The BGP `MED` / IGP Cost Asymmetry Trap', detail: 'Inside an iBGP EVPN fabric, BGP compares **IGP metric to the BGP Next-Hop (Border PIP)** right after `AS-Path`, `Origin`, and `MED`. If `BL1` connects to Spine-1 with a degraded 40G/100G OSPF cost or receives a lower `MED` from `WAN-1` (`MED 10`) while `BL2` receives `MED 20` from `WAN-2`, Compute Leafs unanimously send **100% of egress** to `BL1`, while `WAN-2` may still return 50% of ingress to `BL2`!' },
      { term: 'ECMP Polarization Across Dual Borders & Firewalls', detail: 'When Compute Leafs hash flows toward `BL1`/`BL2` using the **same 5-tuple hash seed** as Spine underlay ECMP or an external NGFW/Port-Channel, **ECMP polarization** sends all elephant flows down identical member links. Varying the **hash offset/seed** (`ip load-sharing address source-destination port` / platform ECMP rotation) between Spine and Border tiers prevents systematic link starvation.' }
    ],
    architectureDetails: [
      { term: 'Deterministic Active/Standby Pinning (Stateful Middlebox Mode)', title: 'Deterministic Active/Standby Pinning (Stateful Middlebox Mode)', detail: 'When external NAT/IPS devices cannot share state between `BL1` and `BL2`, abandon Active/Active ECMP and enforce **aligned Active/Standby**: set `local-preference 200` inbound on `BL1` (vs `100` on `BL2`) for outbound traffic, AND set `MED 50` (or shorter `AS-Path`) outbound on `BL1` (vs `MED 200` + `prepend 65100` on `BL2`) for return traffic.' },
      { term: 'Enabling `bgp graceful-shutdown` for Hitless Maintenance', title: 'Enabling `bgp graceful-shutdown` for Hitless Maintenance', detail: 'Before upgrading NX-OS on `BL1`, activate `router bgp 65100 -> graceful-shutdown activate` (RFC 8326 `GSHUT` community `65535:0` / lowered `local-pref 0`). Both Compute Leafs and external eBGP routers drain flows gracefully to `BL2` before a single interface shuts down.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never enable `maximum-paths eibgp` or `bestpath as-path multipath-relax` blindly without verifying that **both** Border Leafs pass through stateless routers or state-synchronized firewalls. Enabling Active/Active ECMP across un-synchronized stateful firewalls causes immediate random TCP resets.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Take `checkpoint pre-ecmp-policy` before modifying `maximum-paths`, `local-preference`, or `MED` route-maps on Border or Compute Leafs. Validate path symmetry from both ends with `show bgp vrf VRF_CORP` and restore via `rollback running-config checkpoint pre-ecmp-policy` if imbalance appears.' }
    ],
    cliConfigs: [
      {
        title: 'Active/Active EVPN Border ECMP vs Deterministic Active/Standby Pinning (Simulated evidence)',
        label: 'Active/Active EVPN Border ECMP vs Deterministic Active/Standby Pinning (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Option A: Compute Leaf Active/Active ECMP across BL1 and BL2 PIPs
router bgp 65100
  vrf VRF_CORP
    address-family ipv4 unicast
      maximum-paths 4
      maximum-paths ibgp 4
    bestpath as-path multipath-relax

! Option B: BL2 Standby Pinning (when external peer is non-clustered stateful box)
route-map RM_STANDBY_IN permit 10
  set local-preference 80
route-map RM_STANDBY_OUT permit 10
  set metric 200
  set as-path prepend 65100

router bgp 65100
  vrf VRF_CORP
    neighbor 10.250.101.2
      remote-as 65200
      address-family ipv4 unicast
        route-map RM_STANDBY_IN in
        route-map RM_STANDBY_OUT out`
      },
      {
        title: 'Verifying ECMP Multipath Installation, IGP Cost Parity & Hash Distribution (Simulated evidence)',
        label: 'Verifying ECMP Multipath Installation, IGP Cost Parity & Hash Distribution (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show bgp l2vpn evpn 0.0.0.0/0
show ip route 0.0.0.0/0 vrf VRF_CORP
show forwarding ipv4 route 0.0.0.0/0 vrf VRF_CORP
show ip ospf border-routers
show port-channel load-balance`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): Under Active/Active ECMP, `show ip route 0.0.0.0/0 vrf VRF_CORP` on Compute Leaf-1 displays two equal paths (`via 10.255.1.21` and `via 10.255.1.22`, `%default`), and `show forwarding ipv4 route` confirms both VXLAN adjacencies programmed in hardware ECMP. Under Standby Pinning, 100% of forward and return traffic deterministically locks to `BL1` (`10.255.1.21`).',
    comparisonTable: {
      title: 'Border Egress/Ingress Symmetry Models on Dual Nexus 9000 Border Leafs',
      headers: ['Symmetry Model', 'Forward Path (DC -> Ext)', 'Return Path (Ext -> DC)', 'When to Deploy'],
      rows: [
        ['Active/Active EVPN ECMP', '5-tuple ECMP across `BL1` & `BL2` PIPs', 'eBGP ECMP from external core to `BL1` & `BL2`', 'Stateless WAN/Campus cores or clustered/A-P NGFWs'],
        ['Aligned Active/Standby', '`local-pref 200` on `BL1` (`100` on `BL2`)', 'Lower `MED` / no prepend on `BL1`', 'Dual independent stateful firewalls or asymmetric ISP/NAT'],
        ['Symmetric Per-VRF Split', '`VRF_CORP` active on `BL1`; `VRF_PCI` on `BL2`', 'Matched `MED`/prepend per VRF', 'Balances bandwidth across 2 borders without per-flow ECMP']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Compute Leaf-1 sends 100% of external traffic to `BL1` even though `maximum-paths ibgp 4` is configured on all Leafs',
        causes: [
          '`BL1` receives `0.0.0.0/0` with `MED 10` from `WAN-1` while `BL2` receives `MED 20` from `WAN-2`, breaking BGP multipath tie-breaking.',
          'Underlay OSPF cost from Compute Leaf-1 to `BL1` PIP (`10.255.1.21`) is lower than to `BL2` PIP (`10.255.1.22`) due to a down Spine uplink.'
        ],
        resolution: [
          'Normalize inbound `MED` (e.g., `set metric 0` inbound on both `BL1` and `BL2`) or use `bgp bestpath med missing-as-worst` / consistent external metrics.',
          'Verify `show ip route 10.255.1.21` and `10.255.1.22` on Compute Leaf-1 show identical OSPF path metrics across all Spine links.'
        ]
      },
      {
        symptom: 'One 100G uplink on `BL1` runs at 85% utilization while `BL2` uplink sits under 10% during large backup transfers',
        causes: [
          'ECMP hash polarization across Spine underlay and Border Port-Channels hashes long-lived backup flows identically.',
          'Backup servers use single TCP streams or L2/L3-only load-balancing (`src-dst-ip`) instead of L4 (`src-dst-ip-port`).'
        ],
        resolution: [
          'Verify `port-channel load-balance src-dst ip-l4port` and adjust underlay/overlay ECMP hash rotation on Spine vs Leaf tiers.',
          'Confirm multi-stream backup concurrency and verify `show interface` counters across all ECMP members.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Diagnosing MED Asymmetry & Configuring BGP Graceful-Shutdown Drain',
      objectives: ['Reproduce single-Border traffic pinning caused by mismatched external `MED` values and restore true ECMP', 'Execute a hitless `BL1` drain using `bgp graceful-shutdown`'],
      steps: [
        'Configure `maximum-paths 2` and `maximum-paths ibgp 2` on Compute Leaf-1 and verify equal-cost `0.0.0.0/0` routes to `BL1` and `BL2` PIPs.',
        'Inject `MED 50` on `BL2`’s external route and observe Compute Leaf-1 immediately collapse ECMP to `BL1` only; normalize `MED` inbound to restore ECMP.',
        'Enable `graceful-shutdown activate` on `BL1` and verify traffic drains smoothly to `BL2` with zero packet drops.'
      ]
    },
    interviewQA: [
      { q: 'Why does a Compute Leaf default to sending all North-South traffic to only one Border Leaf even when two Border Leafs advertise `0.0.0.0/0`?', a: 'B1-B2: By default BGP installs only one best path unless multipath is explicitly turned on, and any metric mismatch breaks ties. Senior Detail: NX-OS BGP defaults to `maximum-paths 1`. Even after configuring `maximum-paths ibgp 2`, both paths must tie on `Weight`, `Local-Pref`, `AS-Path` length, `Origin`, `MED`, and **IGP metric to the Border PIP**—a single unequal `MED` or Spine link OSPF cost collapses ECMP to one Border.', difficulty: 'Foundation' },
      { q: 'How do you guarantee forward and return traffic use the exact same Border Leaf when external devices are non-clustered stateful firewalls?', a: 'B1-B2: Make one Border Leaf preferred for both outgoing and incoming routes using `Local-Preference` and `AS-Path`/`MED`. Senior Detail: Set higher `local-preference` (e.g., `200` vs `100`) on `BL1` for fabric egress, and advertise `BL1`’s prefixes with lower `MED` and shorter `AS-Path` (prepend `65100` on `BL2`) for external ingress, locking both directions cleanly onto `BL1`.', difficulty: 'Intermediate' },
      { q: 'What is ECMP hash polarization in a Clos + Border Leaf fabric, and how do you mitigate it?', a: 'B1-B2: When consecutive switches use the same hashing formula, flows clump onto the same links instead of spreading evenly. Senior Detail: Because VXLAN encodes flows via outer UDP source port + IP/L4 headers, if Spine switches and Border Port-Channels use identical hash inputs and seeds, subsets of flows remain stuck on one physical member link across hops. Rotating hash seeds/offsets between Spine and Leaf tiers restores uniform utilization.', difficulty: 'Senior' },
      { q: 'Why is `bgp graceful-shutdown` superior to shutting down `Ethernet1/49` during Border Leaf NX-OS upgrades?', a: 'B1-B2: It warns neighboring routers to switch paths before links drop, preventing blackholes during BGP convergence. Senior Detail: Directly shutting an uplink or reloading triggers BGP hold-timer/link-down convergence races while EVPN Type-5 routes are still cached on Compute Leafs. `graceful-shutdown` attaches `GSHUT` (`65535:0`) and lowers `local-pref`, allowing all peers to shift to `BL2` cleanly before interfaces go down.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS 10.4(x) Unicast Routing Guide (BGP Multipath)', url: REFS.nxUnicast104 },
      { label: 'Cisco Nexus 9000 NX-OS 10.4(x) VXLAN BGP EVPN Guide', url: REFS.nxVxlanEvpn104 },
      { label: 'RFC 9136: IP Prefix Advertisement in EVPN', url: REFS.rfc9136 }
    ]
  });

  // =========================================================================
  // 8. evpn5d2b-bl-external-outage-triage
  // =========================================================================
  addTopic(cisco, CAT, SUB_BORDER, {
    id: 'evpn5d2b-bl-external-outage-triage',
    title: 'Border Leaf Outage Triage: When EVPN Overlay & Underlay Are Healthy Yet Apps Fail Externally',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Systematically isolate silent North-South application outages where `show nve peers`, underlay OSPF/BGP, and intra-fabric pings are 100% green—pinpointing VIP vs PIP blackholes, asymmetric NGFW drops, missing return summaries, and vPC L3 drops.',
    tags: ['Triage', 'Troubleshooting', 'PIP vs VIP', 'Asymmetric NGFW', 'vPC L3', 'NX-OS 10.4'],
    overview: 'The most deceptive P1 outages in EVPN-VXLAN data centers occur when **every intra-fabric health check is green**: `show nve peers` is `Up`, Compute Leaf East-West pings pass with sub-millisecond latency, and Spine underlay ECMP is spotless—yet users on Campus or WAN cannot reach DC applications. Because North-South traffic crosses four distinct boundaries (Compute Leaf IRB -> VXLAN L3VNI -> Border Leaf VRF-Lite/vPC -> External NGFW/WAN), Border outages almost always stem from **directional asymmetries** or **encap/peering blind spots** invisible to simple control-plane summaries.',
    keyConcepts: [
      { term: 'Fault Signature 1: Missing `advertise-pip` VIP Blackhole', detail: 'When `BL1` loses a single-attached external link (`Eth1/49` down) while `BL2` stays up, `show nve peers` on Compute Leafs still shows the Anycast VIP `Up`! Because Type-5 `0.0.0.0/0` points to the shared VIP, Compute Leafs drop 50% of outbound flows into `BL1` which lacks an external route.' },
      { term: 'Fault Signature 2: Asymmetric NGFW TCP State Drop', detail: 'ICMP `ping` may succeed (or intermittently fail) while TCP/HTTPS hangs after `SYN` because outbound traffic crosses `BL1 -> NGFW-A` and inbound `SYN/ACK` returns through `BL2 -> NGFW-B` or bypasses the firewall via a leaked route.' },
      { term: 'Fault Signature 3: Missing Return Summary or Suppressed `/24`', detail: 'Compute Leaf shows `0.0.0.0/0` via Border PIP, and packets reach the external server—but `aggregate-address 10.10.0.0/16 summary-only` was omitted or the tenant prefix `/24` is missing from `RM_EXT_OUT_CORP` (or lacks a static/Null0 pull-up route for aggregate generation), leaving external routers with zero return route!' },
      { term: 'Fault Signature 4: vPC SVI Peering Without `layer3 peer-router`', detail: 'eBGP over a vPC trunk (`port-channel50`) establishes intermittently or drops packets arriving on `BL2` destined to `BL1`’s SVI MAC because `peer-gateway` or `layer3 peer-router` is absent under `vpc domain`.' }
    ],
    architectureDetails: [
      { term: 'Top-Down 6-Step Border Isolation Sequence', title: 'Top-Down 6-Step Border Isolation Sequence', detail: 'Isolate North-South failures in 5 minutes: (1) Verify **Compute Leaf** `show ip route <ext> vrf <vrf>` resolves to Border **PIP** (not shared VIP if asymmetric links exist); (2) Check **Border Leaf** `show nve vni` (`L3 [VRF]` Up) + `Vlan3001` (`ip forward`); (3) Check **Border VRF RIB** has both `ext` prefix AND `tenant` subnets (`show bgp vrf <vrf> neighbors ... advertised-routes`); (4) Verify **vPC knobs** (`peer-gateway`, `layer3 peer-router`); (5) Inspect **NGFW session counters** (`non-SYN drop` / `asymmetric`); (6) Run targeted **SPAN / Ethanalyzer** on Border `Eth1/49`.' },
      { term: 'Aggregate Pull-Up Trap (`aggregate-address` Requires Contributing Route)', title: 'Aggregate Pull-Up Trap (`aggregate-address` Requires Contributing Route)', detail: 'In BGP, `aggregate-address 10.10.0.0/16 summary-only` is **only originated** if at least one more-specific route (`10.10.10.0/24`) exists in the Border Leaf’s `VRF_CORP` BGP table! If Compute Leafs only export Type-2 `/32` routes (without SVI `/24` Type-5 origination) and all hosts in `10.10.10.0/24` power off or flush ARP, `10.10.0.0/16` vanishes from the WAN!' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never bounce `interface nve1` or clear all BGP EVPN sessions (`clear bgp *`) during a Border Leaf P1 incident—doing so disrupts **every** healthy East-West VNI simultaneously and wipes ephemeral MAC/ARP/session evidence needed to identify the directional drop.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Before applying emergency remediation (such as adding `advertise-pip`, altering `aggregate-address`, or adding `layer3 peer-router`) on a live Border Leaf, take `checkpoint pre-bl-emergency` so any unintended route shift can be undone instantaneously with `rollback running-config checkpoint pre-bl-emergency`.' }
    ],
    cliConfigs: [
      {
        title: 'All-in-One Border Leaf North-South Outage Diagnostic Command Set (Simulated evidence)',
        label: 'All-in-One Border Leaf North-South Outage Diagnostic Command Set (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! 1. Verify Border PIP vs VIP Type-5 next-hop on Compute Leaf & Border Leaf
show nve interface nve1 detail | include Primary|Secondary|Advertise-PIP
show bgp l2vpn evpn 0.0.0.0/0

! 2. Verify L3VNI & Transit SVI on Border Leaf
show nve vni | include 50001
show interface Vlan3001 | include line|IP

! 3. Verify what Border Leaf ACTUALLY advertises to External Peer
show bgp vrf VRF_CORP ipv4 unicast neighbors 10.250.101.2 advertised-routes
show bgp vrf VRF_CORP ipv4 unicast neighbors 10.250.101.2 received-routes

! 4. Verify vPC L3 Peering Hygiene
show vpc brief | include peer-gateway|peer-router`
      },
      {
        title: 'Border Leaf Data-Plane Packet Capture (`ethanalyzer`) & Hardware Drop Check (Simulated evidence)',
        label: 'Border Leaf Data-Plane Packet Capture (`ethanalyzer`) & Hardware Drop Check (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9300/9500) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Check hardware drops & CPU-trapped packets on Border Leaf
show hardware internal errors
show policy-map interface control-plane | include drop
show ip fib route 10.10.10.0/24 vrf VRF_CORP
! Capture control-plane BGP/ARP/ICMP punted packets on Border Leaf (non-disruptive)
ethanalyzer local interface inband display-filter "bgp or arp or icmp" limit-captured-frames 50`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): Comparing `advertised-routes` against `show bgp l2vpn evpn 0.0.0.0/0` immediately pinpoints whether the failure is a missing outbound aggregate (`10.10.0.0/16`), a missing `advertise-pip` causing VIP blackholing on a degraded peer, or a missing `layer3 peer-router` flag on the vPC Border pair.',
    comparisonTable: {
      title: 'Border Leaf P1 Outage Matrix: Green Overlay Symptom -> Root Cause -> Fix',
      headers: ['Observed Symptom', 'Hidden Root Cause', 'Decisive Check', 'Deterministic Fix'],
      rows: [
        ['50% packet loss externally when one WAN uplink fails', 'Missing `advertise-pip` on vPC Border `nve1`', '`show bgp l2vpn evpn 0.0.0.0/0` shows Anycast VIP', 'Enable `advertise-pip` on `nve1` & `bgp l2vpn evpn`'],
        ['ICMP works or flaps, HTTPS/TCP hangs after SYN', 'Asymmetric path across two active NGFWs', 'NGFW `non-SYN drop` / `session not found`', 'Switch NGFWs to A/P HA or align `Local-Pref` + `MED`'],
        ['Outbound reaches server, zero replies return', 'Missing tenant subnet/aggregate in `advertised-routes`', '`show bgp vrf <vrf> neighbors ... advertised-routes`', 'Fix `RM_EXT_OUT` or add SVI `/24` Type-5 export'],
        ['BGP over vPC SVI flaps / traffic drops over peer-link', 'Missing `peer-gateway` or `layer3 peer-router`', '`show vpc brief` shows flags disabled', 'Enable `peer-gateway` & `layer3 peer-router` on peers'],
        ['Intra-DC traffic detours via Campus Core', 'OSPF `AD 110` beats EVPN iBGP `AD 200` on Border', '`show ip route vrf <vrf>` shows OSPF external', 'Move Campus to eBGP or block DC OSPF tags inbound']
      ]
    },
    troubleshooting: [
      {
        symptom: 'All hosts in `10.10.10.0/24` lose external connectivity simultaneously after maintenance, even though `Vlan10` SVI is up on Leafs',
        causes: [
          'Border Leaf uses `aggregate-address 10.10.0.0/16 summary-only`, but Compute Leafs did not advertise the `/24` SVI subnet (`advertise l2vpn evpn` missing on Compute Leaf) and the last `/32` Type-2 host route aged out.',
          'Without any contributing route in `VRF_CORP` BGP table on the Border Leaf, `10.10.0.0/16` was withdrawn from the WAN.'
        ],
        resolution: [
          'Enable `advertise l2vpn evpn` (or `redistribute direct`) inside `router bgp 65100 -> vrf VRF_CORP` on Compute Leafs so `/24` Type-5 prefixes always remain active while SVIs are up.',
          'Verify `show bgp vrf VRF_CORP ipv4 unicast 10.10.0.0/16` remains valid on both Border Leafs.'
        ]
      },
      {
        symptom: 'Traceroute from Campus to DC stops at the NGFW outside interface despite `BL1` and `BL2` having valid routes to `10.10.10.0/24`',
        causes: [
          'NGFW received the packet over vPC `port-channel50` and routed toward `BL1`’s SVI MAC via `BL2`, where missing `peer-gateway` caused a vPC peer-link loop-avoidance drop.',
          'Or `Vlan3910` is missing from the vPC peer-link allowed VLAN list.'
        ],
        resolution: [
          'Enable `peer-gateway` and `layer3 peer-router` under `vpc domain` on both Border Leafs and verify `show vpc consistency-parameters`.',
          'Confirm `Vlan3910` is allowed on the vPC peer-link and `show mac address-table vlan 3910` resolves the NGFW virtual MAC.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Fault-Injection Triage Across 4 Silent Border Leaf Failure Modes',
      objectives: ['Diagnose live injected faults while `show nve peers` and intra-fabric pings remain 100% green', 'Apply minimal, non-disruptive fixes verified via `advertised-routes` and end-to-end TCP flows'],
      steps: [
        'Inject Fault A (disable `advertise-pip` + shut `BL1` WAN link) and capture the VIP blackhole signature on Compute Leaf-1.',
        'Inject Fault B (strip `RM_EXT_OUT` prefix on `BL1`/`BL2`) and prove forward-only arrival using `advertised-routes` inspection.',
        'Inject Fault C (remove `layer3 peer-router` on `BL2` with SVI eBGP peering) and remediate all faults cleanly using pre-change checkpoints.'
      ]
    },
    interviewQA: [
      { q: 'Why can `show nve peers` and East-West Compute Leaf pings look 100% healthy during a complete North-South application outage?', a: 'B1-B2: East-West traffic never leaves the EVPN fabric, so problems on the Border Leaf’s external links, BGP filters, or firewalls only affect North-South traffic. Senior Detail: Intra-fabric VXLAN relies on Compute Leaf Type-2 `/32` routes, underlay OSPF, and `nve1` peers. North-South failures sit strictly at the Border boundary—missing Type-5 `0.0.0.0/0`, suppressed return aggregates, VIP-without-PIP blackholes, missing `layer3 peer-router`, or NGFW asymmetric TCP drops.', difficulty: 'Foundation' },
      { q: 'How can `aggregate-address 10.10.0.0/16 summary-only` suddenly disappear from the WAN even when the data center is up?', a: 'B1-B2: BGP will not advertise an aggregate summary if zero smaller routes inside that range exist in its table. Senior Detail: If Compute Leafs fail to export the `/24` connected SVI subnet as EVPN Type-5 (exporting only Type-2 `/32` host routes) and hosts in `10.10.10.0/24` go silent or flush ARP, the Border Leaf loses its last contributing route in `VRF_CORP`, causing BGP to withdraw `10.10.0.0/16` from the WAN.', difficulty: 'Intermediate' },
      { q: 'When debugging a North-South failure, what single command on the Border Leaf immediately proves whether a missing return route is the culprit?', a: 'B1-B2: `show bgp vrf <vrf> neighbors <peer-ip> advertised-routes` shows exactly which DC subnets the Border Leaf is sending to the WAN or firewall. Senior Detail: Comparing `show bgp l2vpn evpn` (what the Border knows from the fabric) against `advertised-routes` (what actually leaves toward the external peer) isolates outbound `route-map` drops, missing aggregates, or AS-Path filtering in seconds.', difficulty: 'Senior' },
      { q: 'During a Border Leaf outage, why must an engineer never bounce `interface nve1` as a first troubleshooting step?', a: 'B1-B2: Restarting `nve1` knocks down all VXLAN tunnels on that switch and destroys diagnostic evidence. Senior Detail: Bouncing `interface nve1` flushes all L2VNI/L3VNI hardware mappings and disrupts healthy East-West/shared-service flows across every tenant on that switch, masking ARP, Type-5 next-hop, and NGFW state evidence without fixing external eBGP or vPC policy faults.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS 10.4(x) VXLAN BGP EVPN Guide', url: REFS.nxVxlanEvpn104 },
      { label: 'Cisco Nexus 9000 NX-OS 10.4(x) vPC Configuration Guide', url: REFS.nxVpc104 },
      { label: 'RFC 9136: IP Prefix Advertisement in EVPN', url: REFS.rfc9136 }
    ]
  });
})();
