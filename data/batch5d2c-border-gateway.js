/**
 * Batch 5D.2C VXLAN EVPN Multi-Site, DCI & NDFC Masterclass — Module A (12 Topics):
 * - Category: evpn-multisite-dci-ndfc-masterclass
 * - Subcategory: ms-border-gateway (12 topics, IDs ms5d2c-bgw-*)
 *
 * Reference Environment: EuroForge Multi-Site Fabric (Cisco NX-OS 10.4(x) / Nexus 9000)
 * - DC-ALPHA (site-id 100, ASN 65100):
 *     ALPHA-BGW-01: Lo0 10.100.0.201/32, PIP Lo1 10.100.1.201/32, VIP Lo100 10.100.100.1/32
 *     ALPHA-BGW-02: Lo0 10.100.0.202/32, PIP Lo1 10.100.1.202/32, VIP Lo100 10.100.100.1/32
 * - DC-BETA  (site-id 200, ASN 65200):
 *     BETA-BGW-01:  Lo0 10.200.0.201/32, PIP Lo1 10.200.1.201/32, VIP Lo100 10.200.100.1/32
 *     BETA-BGW-02:  Lo0 10.200.0.202/32, PIP Lo1 10.200.1.202/32, VIP Lo100 10.200.100.1/32
 * - ISN Route Servers (ASN 65099):
 *     ISN-RS-01:    Lo0 10.99.0.11/32
 *     ISN-RS-02:    Lo0 10.99.0.12/32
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
    name: 'VXLAN EVPN Multi-Site, DCI & NDFC Masterclass',
    icon: '🌉',
    summary: 'Principal-level multi-fabric Cisco Nexus 9000 NX-OS 10.4(x) architecture: EVPN Multi-Site Border Gateways (BGWs), Anycast VIP vs PIP, DCI/Fabric link tracking, ISN Route Servers, CloudSec encryption, failure isolation, and NDFC Multi-Site orchestration.'
  };

  const SUB_BGW = {
    id: 'ms-border-gateway',
    name: 'Border Gateway (BGW) Engineering',
    summary: 'Deep-dive Border Gateway engineering across EuroForge DC-ALPHA and DC-BETA: dual-plane BGW roles, Lo0/PIP/Anycast VIP addressing, Anycast vs vPC BGW designs, dci-advertise-pip, dci-tracking and fabric-tracking state machines, EVPN re-origination and DF election, single/dual DCI and fabric outages, unidirectional asymmetry, misconfiguration diagnostics, and conditional production validation.'
  };

  const REFS = {
    nxVxlanBook104: 'https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/104x/configuration/vxlan/b-cisco-nexus-9000-series-nx-os-vxlan-configuration-guide-104x.html',
    nxVxlanEvpn104: 'https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/104x/configuration/vxlan/cisco-nexus-9000-series-nx-os-vxlan-configuration-guide-release-104x/m_configuring_vxlan_bgp_evpn.html',
    nxVxlanVerify104: 'https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/104x/configuration/vxlan/cisco-nexus-9000-series-nx-os-vxlan-configuration-guide-release-104x/m_verifying_vxlan_bgp_evpn.html',
    nxVxlanExternal104: 'https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/104x/configuration/vxlan/cisco-nexus-9000-series-nx-os-vxlan-configuration-guide-release-104x/m_configuring_external_routing_connections_vxlan.html',
    nxVxlanTrm104: 'https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/104x/configuration/vxlan/cisco-nexus-9000-series-nx-os-vxlan-configuration-guide-release-104x/m_configuring_tenant_routed_multicast.html',
    nxVpc104: 'https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/104x/configuration/interfaces/cisco-nexus-9000-series-nx-os-interfaces-configuration-guide-release-104x/m_configuring_vpcs_9x.html',
    nxAdvBgp104: 'https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/104x/unicast/configuration/guide/b-cisco-nexus-9000-series-nx-os-unicast-routing-config-guide-104x/l_configuring_advanced_bgp.html',
    nxTshoot104: 'https://www.cisco.com/c/en/us/td/docs/switches/datacenter/nexus9000/sw/10_x/troubleshooting/b-cisco-nexus-9000-series-nx-os-troubleshooting-guide-104x.html',
    rfc7432: 'https://www.rfc-editor.org/rfc/rfc7432',
    rfc8365: 'https://www.rfc-editor.org/rfc/rfc8365',
    rfc9136: 'https://www.rfc-editor.org/rfc/rfc9136'
  };

  // =========================================================================
  // 1. ms5d2c-bgw-architecture-roles
  // =========================================================================
  addTopic(cisco, CAT, SUB_BGW, {
    id: 'ms5d2c-bgw-architecture-roles',
    title: 'Border Gateway Architecture, Dual-Plane Positioning (Fabric + DCI) & Standalone Spine vs Leaf BGW Roles',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Architect EVPN Multi-Site Border Gateways as strict fault-isolation and encapsulation boundaries between EuroForge DC-ALPHA (site-id 100) and DC-BETA (site-id 200), contrasting Leaf-tier BGWs against Spine-tier BGW placements.',
    tags: ['EVPN Multi-Site', 'BGW', 'DCI', 'Fault Isolation', 'NX-OS 10.4', 'Clos'],
    overview: 'A **Border Gateway (BGW)** terminates both the intra-fabric VXLAN EVPN control/data plane and the inter-site Data Center Interconnect (DCI) plane without merging the two failure domains. Inside EuroForge DC-ALPHA (`site-id 100`), `ALPHA-BGW-01` and `ALPHA-BGW-02` peer inward with local Spines (`ALPHA-SPINE-01/02`) over iBGP EVPN and outward with `ISN-RS-01/02` (ASN `65099`) over eBGP EVPN. Rather than stretching one IGP, one multicast RP, or one ARP/BUM domain across dark fiber, each BGW terminates intra-site VXLAN tunnels and re-originates EVPN routes with a site-level encapsulation boundary, isolating IGP churn, broadcast storms, and route-reflector faults to a single site.',
    keyConcepts: [
      {
        term: 'Purpose & Fault-Domain Isolation Boundary',
        detail: 'The BGW prevents a stretched-fabric blast radius. Underlay IGPs (OSPF/IS-IS), intra-site multicast groups, and fabric Route Reflectors remain strictly local to `DC-ALPHA` (ASN `65100`) and `DC-BETA` (ASN `65200`); only inter-site EVPN NLRIs and re-encapsulated VXLAN flows cross the Inter-Site Network (ISN).'
      },
      {
        term: 'Dual-Plane Positioning: Fabric-Side vs DCI-Side Roles',
        detail: 'Every BGW maintains two logically separate planes: **fabric-facing** interfaces (`evpn multisite fabric-tracking`) participating in the local Clos underlay and iBGP EVPN peering, and **DCI-facing** interfaces (`evpn multisite dci-tracking`) carrying pure L3 IP/eBGP sessions toward `ISN-RS-01/02` and remote VIP/PIP reachability.'
      },
      {
        term: 'Dedicated Leaf BGW vs Collapsed Spine BGW Placement',
        detail: 'Cisco reference architectures strongly favor **Dedicated Border Gateway Leafs** sitting below the local Spines (preserving pure L3 transit Spines). Placing BGW functions directly on Spines (**Border Spine BGW**) saves rack units in tiny pods, but forces Spines to perform VXLAN encap/decap, hold full tenant ARP/MAC/LPM tables, and couple ISSU upgrades to DCI outages.'
      },
      {
        term: 'Prerequisites, Hardware Scale & NX-OS 10.4 Caveats',
        detail: 'Requires `feature nv overlay`, `feature vn-segment-vlan-based`, `feature bgp`, `nv overlay evpn`, consistent `evpn multisite border-gateway <site-id>` across site peers, and Multi-Site-capable ASICs (Nexus 9300-EX/FX/FX2/FX3/GX/H1/H2R or Nexus 9800 X9836DM-A/X98900CD-A in NX-OS 10.4(3)F+). Note that TCAM carving, dual-RD defaults, and delay-restore defaults depend on platform and NX-OS release.'
      }
    ],
    architectureDetails: [
      {
        term: 'EuroForge Dual-Plane BGW Topology',
        title: 'EuroForge Dual-Plane BGW Topology (Purpose, Control & Data Plane)',
        detail: 'ASCII Reference Blueprint:\n```\n  [DC-ALPHA Fabric: site-id 100, ASN 65100]         [ISN Core: ASN 65099]        [DC-BETA Fabric: site-id 200, ASN 65200]\n  Compute Leafs <--> ALPHA-SPINE-01/02                                           BETA-SPINE-01/02 <--> Compute Leafs\n                         | (Fabric-Tracking)                                           | (Fabric-Tracking)\n               ALPHA-BGW-01 / ALPHA-BGW-02  ====== DCI-Tracking ======> ISN-RS-01/02 <====== BETA-BGW-01 / BETA-BGW-02\n               VIP Lo100: 10.100.100.1/32                                                    VIP Lo100: 10.200.100.1/32\n  * Control Plane: iBGP EVPN inward + eBGP EVPN outward (re-originated routes)\n  * Data Plane: Local VTEP <-> BGW PIP <-> BGW VIP (or PIP) <-> Remote BGW VIP <-> Remote VTEP\n```'
      },
      {
        term: 'Data-Plane Termination, Recovery & Limitations',
        title: 'Data-Plane Behavior, Failure Recovery & Limitations',
        detail: 'On inter-site unicast traffic, `ALPHA-BGW-01` decapsulates the VXLAN packet arriving from a local Compute Leaf (outer SIP = local Leaf VTEP, outer DIP = `ALPHA-BGW-01` PIP `10.100.1.201`), performs an inner MAC/IP lookup, and re-encapsulates with outer SIP = `10.100.100.1` (Anycast VIP, or PIP if `dci-advertise-pip` is enabled) and outer DIP = `10.200.100.1`. Failure of fabric uplinks or DCI uplinks triggers Multi-Site link-tracking shutdown of the NVE Multi-Site VIP/tracking state; recovery waits for `delay-restore` (default 300s, release/config dependent) so IGP/BGP converge before traffic attracts back. Limitation: Spine-tier BGWs cannot cleanly isolate transit underlay faults from tenant VRF forwarding.'
      },
      {
        term: 'Precondition & Risk Warning',
        title: 'Precondition & Risk Warning',
        detail: 'Before activating `evpn multisite border-gateway 100` on production Leaf or Spine switches, confirm hardware ASIC support for VXLAN Multi-Site re-encapsulation, verify L3 underlay MTU >= 9216 across both fabric and DCI links, and ensure no overlapping `site-id` exists between DC-ALPHA (`100`) and DC-BETA (`200`). Enabling Multi-Site on a Spine carrying live transit without separate LPM/Host TCAM carving risks table exhaustion or silent drops.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Capture `checkpoint pre-bgw-deployment` on `ALPHA-BGW-01/02` before enabling `evpn multisite border-gateway 100`. Keep DCI eBGP neighbors in `shutdown` and `interface nve1` `multisite border-gateway interface` unapplied until local iBGP EVPN validation succeeds. To roll back immediately, shut down DCI eBGP sessions, remove `multisite border-gateway interface loopback100` under `nve1`, or run `rollback running-config checkpoint pre-bgw-deployment`.'
      }
    ],
    cliConfigs: [
      {
        title: 'ALPHA-BGW-01 Baseline Dual-Plane Border Gateway Skeleton (Simulated evidence)',
        label: 'ALPHA-BGW-01 Baseline Dual-Plane Border Gateway Skeleton (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 93180YC-FX3 / 9336C-FX2) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! EuroForge DC-ALPHA Border Gateway 01 (Dedicated Leaf BGW Role)
nv overlay evpn
feature bgp
feature nv overlay
feature vn-segment-vlan-based
!
evpn multisite border-gateway 100
  delay-restore time 180
!
interface loopback0
  description BGP-Router-ID-and-Underlay-RID
  ip address 10.100.0.201/32
!
interface loopback1
  description NVE-VTEP-PIP-Source
  ip address 10.100.1.201/32
!
interface loopback100
  description MultiSite-Anycast-VIP
  ip address 10.100.100.1/32
!
interface nve1
  no shutdown
  host-reachability protocol bgp
  source-interface loopback1
  multisite border-gateway interface loopback100`
      },
      {
        title: 'Verify BGW Global Role, NVE State & Dual-Plane Peering (Simulated evidence)',
        label: 'Verify BGW Global Role, NVE State & Dual-Plane Peering (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 93180YC-FX3) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show evpn multisite border-gateway
! Expected excerpt:
!   Multi-Site Border Gateway Site ID: 100
!   Multi-Site Gateway Delay Restore Time: 180 seconds
!   Multi-Site DCI Advertise PIP: Disabled
show nve interface nve1 detail
! Expected excerpt:
!   Interface: nve1, State: Up, encapsulation: VXLAN
!   Source-Interface: loopback1 (primary: 10.100.1.201, secondary: 0.0.0.0)
!   Multi-Site Border-Gateway Interface: loopback100 (IP: 10.100.100.1)
show bgp l2vpn evpn summary`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show evpn multisite border-gateway` confirms `Site ID: 100` and configured `Delay Restore Time`, while `show nve interface nve1 detail` displays both the local VTEP PIP (`loopback1`, `10.100.1.201`) and Multi-Site VIP (`loopback100`, `10.100.100.1`) in `Up` state.',
    comparisonTable: {
      title: 'Dedicated Leaf BGW vs Spine BGW Placement in EVPN Multi-Site',
      headers: ['Engineering Dimension', 'Dedicated Leaf BGW (Recommended)', 'Spine-Tier BGW (Collapsed)'],
      rows: [
        ['Clos Underlay Isolation', 'Spines remain pure stateless L3 transit + RR', 'Spines carry VTEP encap/decap and tenant VRFs'],
        ['TCAM & Hardware Scale', 'LPM/Host tables dedicated to border/DCI scale', 'Shared with fabric-wide transit and RR state'],
        ['Upgrade / ISSU Blast Radius', 'Reloading one BGW shifts flows to peer BGW', 'Reloading a Spine impacts local Clos ECMP + DCI'],
        ['Platform Compatibility (10.4)', 'Supported broadly on N9300-EX/FX/FX2/FX3/GX/H1/H2R', 'Requires VTEP-capable Spine line cards (e.g., N9800 X9836DM-A in 10.4(3)F+)'],
        ['DCI + Fabric Tracking Clarity', 'Clean northbound fabric links vs DCI links', 'Fabric downlinks and DCI uplinks share chassis fate']
      ]
    },
    troubleshooting: [
      {
        symptom: 'BGW establishes eBGP EVPN sessions with ISN-RS-01/02 but local Compute Leafs never learn remote DC-BETA MAC/IP routes',
        causes: [
          'BGW is configured with `evpn multisite border-gateway 100` without `multisite border-gateway interface loopback100` under `interface nve1`, preventing route re-origination.',
          'Local iBGP EVPN peering toward `ALPHA-SPINE-01/02` lacks `send-community extended` or has mismatched L2VNI/L3VNI route-targets.'
        ],
        resolution: [
          'Configure `multisite border-gateway interface loopback100` under `interface nve1` and verify `show nve interface nve1 detail` shows Multi-Site state `Up`.',
          'Verify `address-family l2vpn evpn` neighbor templates include `send-community` and `send-community extended` on both iBGP and eBGP peers.'
        ]
      },
      {
        symptom: 'High CPU and intermittent L2VNI drops on Spine switches deployed as Collapsed BGWs during external BGP churn',
        causes: [
          'Spine BGWs hold both intra-fabric RR state and full tenant MAC/IP/LPM tables alongside DCI re-encapsulation.',
          'Underlay link flaps on compute Leafs trigger simultaneous IGP convergence and BGW NVE updates on the same control plane.'
        ],
        resolution: [
          'Migrate BGW role to Dedicated Border Gateway Leafs (`ALPHA-BGW-01/02`) so Spines operate purely in the default VRF.',
          'Keep Spine Route Reflectors stateless (`retain route-target all`) without `interface nve1`.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Dual-Plane EuroForge BGW Role Verification & Boundary Audit',
      objectives: [
        'Verify separation of local fabric underlay (`ASN 65100`) from ISN DCI (`ASN 65099`) on `ALPHA-BGW-01`',
        'Confirm `nve1` binds distinct local PIP (`Lo1`) and Multi-Site VIP (`Lo100`) interfaces'
      ],
      steps: [
        'Inspect `show evpn multisite border-gateway` and `show nve interface nve1 detail` to confirm Site ID `100` and NVE bindings.',
        'Trace control-plane boundaries with `show bgp l2vpn evpn summary` to verify separate iBGP (fabric RR) and eBGP (ISN RS) neighbor groups.',
        'Document which tenant VRFs (`EF_PROD`) and L2VNIs (`30100`, `30101`) are extended vs kept local-only.'
      ]
    },
    interviewQA: [
      { q: 'What problem does an EVPN Multi-Site Border Gateway solve compared to stretching a single VXLAN fabric across two data centers?', a: 'B1-B2: A BGW isolates each data center so local routing flaps and broadcast storms stay inside one site instead of crashing both. Senior Detail: Stretching one fabric exposes DC-ALPHA and DC-BETA to a shared IGP underlay, shared multicast RP/BUM tree, and single Route Reflector domain. BGWs terminate intra-site VXLAN tunnels, re-originate EVPN routes across the ISN, and enforce per-site fault isolation. Follow-up: Does a BGW bridge native VLANs or re-encapsulate VXLAN? It terminates VXLAN and re-encapsulates VXLAN-to-VXLAN.', difficulty: 'Foundation' },
      { q: 'Why do Cisco reference architectures prefer Dedicated Leaf BGWs over placing BGW functionality on Spine switches?', a: 'B1-B2: Keeping BGW functions on Dedicated Leafs keeps Spines simple, fast, and purely for transit routing. Senior Detail: Dedicated Leaf BGWs preserve pure L3 transit Spines in the default VRF, isolate tenant LPM/Host TCAM scale from Spine Route Reflectors, and decouple DCI maintenance from Clos fabric bisection bandwidth. Follow-up: When might a Border Spine BGW be justified? Only in small single-rack or compact pods where chassis/platform support (e.g., N9800 in NX-OS 10.4(3)F+) and TCAM budgets are explicitly validated.', difficulty: 'Intermediate' },
      { q: 'How do the fabric-facing and DCI-facing planes interact inside a Border Gateway during normal forwarding?', a: 'B1-B2: The fabric plane handles local Spine/Leaf VXLAN traffic, while the DCI plane sends re-encapsulated VXLAN over the WAN/ISN to remote sites. Senior Detail: Fabric-facing links carry local underlay IGP and iBGP EVPN sessions with local VTEPs via PIP (`Lo1`), whereas DCI-facing links carry eBGP EVPN toward `ISN-RS-01/02` and underlay reachability for Anycast VIPs (`Lo100`). The ASIC decapsulates incoming VXLAN, performs inner L2/L3 lookup, and re-encapsulates toward the remote site. Follow-up: What happens if all fabric-facing links drop? `fabric-tracking` triggers withdrawal/shutdown of the Multi-Site boundary to avoid blackholing.', difficulty: 'Senior' },
      { q: 'When scaling EuroForge from 2 sites to 4 sites using NX-OS 10.4(x), what platform and timer variables prevent deterministic assumptions across hardware generations?', a: 'B1-B2: Different Nexus 9000 models and NX-OS releases vary in TCAM size, CloudSec support, and Multi-Site restore timers. Senior Detail: Encapsulation capabilities (e.g., N9300-EX vs FX3/GX vs N9800 X9836DM-A), Dual-RD defaults, CloudSec line-rate eligibility, and `delay-restore` timers (default 300s unless tuned) directly govern convergence and scale. Never assume identical behavior across mixed hardware generations without checking the NX-OS 10.4(x) Verified Scalability and Release Notes. Follow-up: Why is `delay-restore` critical during BGW boot? It allows IGP and BGP EVPN tables to populate before attracting inter-site traffic.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS VXLAN Configuration Guide 10.4(x)', url: REFS.nxVxlanBook104 },
      { label: 'Cisco Nexus 9000 NX-OS VXLAN BGP EVPN Configuration Guide 10.4(x)', url: REFS.nxVxlanEvpn104 }
    ]
  });

  // =========================================================================
  // 2. ms5d2c-bgw-interfaces-loopbacks
  // =========================================================================
  addTopic(cisco, CAT, SUB_BGW, {
    id: 'ms5d2c-bgw-interfaces-loopbacks',
    title: 'DCI-Facing vs Fabric-Facing Interfaces, Loopback0, PIP (Lo1), Anycast VIP (Lo100) & Multi-Site Source Interfaces',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Engineer unambiguous loopback separation and interface tracking classification across ALPHA-BGW-01/02 so control-plane BGP RIDs, local VTEP PIPs, and Multi-Site Anycast VIPs never collide.',
    tags: ['Loopback', 'PIP', 'Anycast VIP', 'NVE', 'Underlay', 'Interface Role'],
    overview: 'Clean loopback and interface separation is the structural backbone of EVPN Multi-Site. On `ALPHA-BGW-01` and `ALPHA-BGW-02`, three distinct `/32` loopbacks serve non-overlapping roles: **Loopback0** (`10.100.0.201/202`) acts as the BGP Router-ID and IGP/eBGP peering identity; **Loopback1** (`10.100.1.201/202`) acts as the unique **Primary IP (PIP)** (`source-interface loopback1`) for intra-site VXLAN tunnels; and **Loopback100** (`10.100.100.1/32`) acts as the shared **Anycast Virtual IP (VIP)** (`multisite border-gateway interface loopback100`) advertised across the DCI. Conflating these loopbacks—or failing to classify physical interfaces into `fabric-tracking` vs `dci-tracking`—breaks ECMP symmetry, corrupts BUM split-horizon, or blackholes inter-site tunnels.',
    keyConcepts: [
      {
        term: 'Loopback0 (Routing / BGP Peering Identity)',
        detail: 'Uniquely identifies each BGW in OSPF/IS-IS and serves as `update-source loopback0` for both iBGP EVPN peering to `ALPHA-SPINE-01/02` and eBGP EVPN peering (`ebgp-multihop`) to `ISN-RS-01/02`. Never share `Loopback0` as an anycast address.'
      },
      {
        term: 'Loopback1 (PIP — Local Fabric VTEP Source-Interface)',
        detail: 'Configured via `source-interface loopback1` under `interface nve1`. `10.100.1.201` (`ALPHA-BGW-01`) and `10.100.1.202` (`ALPHA-BGW-02`) must be unique per BGW and reachable only inside DC-ALPHA (or across DCI only if `dci-advertise-pip` is intentionally enabled for CloudSec/TRM).'
      },
      {
        term: 'Loopback100 (Anycast VIP — Multi-Site Source Interface)',
        detail: 'Configured identically (`10.100.100.1/32`) on both `ALPHA-BGW-01` and `ALPHA-BGW-02` via `multisite border-gateway interface loopback100`. Advertised into the ISN underlay (and **not** suppressed on DCI links while active) so DC-BETA (`BETA-BGW-01/02`) ECMP load-balances inter-site VXLAN traffic across all healthy DC-ALPHA BGWs.'
      },
      {
        term: 'Interface Role Classification & Advertise Rules',
        detail: 'Fabric-facing routed interfaces carry `evpn multisite fabric-tracking` and participate in DC-ALPHA IGP. DCI-facing routed interfaces carry `evpn multisite dci-tracking` and advertise `Lo100` (`10.100.100.1/32`) + `Lo0` (`10.100.0.201/202`) via ISN eBGP IPv4 unicast or dedicated DCI IGP while filtering local compute VTEP loopbacks unless `dci-advertise-pip` is required.'
      }
    ],
    architectureDetails: [
      {
        term: 'EuroForge Addressing & Interface Plane Matrix',
        title: 'EuroForge Addressing & Interface Plane Matrix',
        detail: 'Loopback & Interface Mapping:\n```\nDevice        Lo0 (BGP RID)     Lo1 (NVE PIP)     Lo100 (Anycast VIP)  Fabric Links (Track)   DCI Links (Track)\nALPHA-BGW-01  10.100.0.201/32   10.100.1.201/32   10.100.100.1/32      Eth1/49-50 (fabric)    Eth1/51-52 (dci)\nALPHA-BGW-02  10.100.0.202/32   10.100.1.202/32   10.100.100.1/32      Eth1/49-50 (fabric)    Eth1/51-52 (dci)\nBETA-BGW-01   10.200.0.201/32   10.200.1.201/32   10.200.100.1/32      Eth1/49-50 (fabric)    Eth1/51-52 (dci)\nBETA-BGW-02   10.200.0.202/32   10.200.1.202/32   10.200.100.1/32      Eth1/49-50 (fabric)    Eth1/51-52 (dci)\n```'
      },
      {
        term: 'Control-Plane, Data-Plane, Failure & Limitations',
        title: 'Control-Plane, Data-Plane, Failure & Limitations',
        detail: 'In control plane, `nve1` monitors `Loopback1` and `Loopback100` operational state along with tracked fabric/DCI interfaces. In data plane, packets from a DC-ALPHA Leaf arrive at `10.100.1.201` (PIP), are decapsulated, and exit toward DC-BETA sourced from `10.100.100.1` (VIP). If `Loopback100` is accidentally advertised back into the local fabric toward Compute Leafs with a better metric than `Lo1`—or if `Lo100` is omitted from DCI advertisements—inter-site traffic either trombones or blackholes. Limitation: IPv6-only Multi-Site underlays (NX-OS 10.4(3)F+) require `/128` IPv6 loopbacks without dual-stack on the NVE/Multi-Site source interfaces.'
      },
      {
        term: 'Precondition & Risk Warning',
        title: 'Precondition & Risk Warning',
        detail: 'Never reuse `Loopback0` as both the eBGP peering IP and the Anycast Multi-Site VIP (`Loopback100`); sharing an anycast IP for BGP peering causes TCP session collisions between `ALPHA-BGW-01` and `ALPHA-BGW-02` against `ISN-RS-01`. Also never configure `Lo100` without `ip ospf` / `ip router isis` or BGP network advertisement on the DCI plane, or remote BGWs will drop all re-originated EVPN routes as unreachable next-hops.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Before modifying `source-interface` or `multisite border-gateway interface` on a live BGW, take a `checkpoint pre-loopback-refactor` snapshot and verify `Lo0`/`Lo1`/`Lo100` reachability from `ISN-RS-01` and `ALPHA-SPINE-01` using `ping <ip> source <lo0>`. If a loopback change disrupts NVE tunnels, restore `nve1` bindings immediately via `rollback running-config checkpoint pre-loopback-refactor`.'
      }
    ],
    cliConfigs: [
      {
        title: 'Configure Lo0/Lo1/Lo100 & Fabric vs DCI Interface Tracking on ALPHA-BGW-01 (Simulated evidence)',
        label: 'Configure Lo0/Lo1/Lo100 & Fabric vs DCI Interface Tracking on ALPHA-BGW-01 (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 93180YC-FX3) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
interface loopback0
  ip address 10.100.0.201/32
  ip router ospf UNDERLAY area 0.0.0.0
!
interface loopback1
  ip address 10.100.1.201/32
  ip router ospf UNDERLAY area 0.0.0.0
!
interface loopback100
  ip address 10.100.100.1/32
  ip router ospf UNDERLAY area 0.0.0.0
!
interface Ethernet1/49
  description To-ALPHA-SPINE-01
  no switchport
  mtu 9216
  ip address 10.100.254.1/30
  ip router ospf UNDERLAY area 0.0.0.0
  evpn multisite fabric-tracking
  no shutdown
!
interface Ethernet1/51
  description To-ISN-RTR-01
  no switchport
  mtu 9216
  ip address 10.99.1.1/30
  evpn multisite dci-tracking
  no shutdown`
      },
      {
        title: 'Verify Loopback Reachability, Tracking Classification & NVE Bindings (Simulated evidence)',
        label: 'Verify Loopback Reachability, Tracking Classification & NVE Bindings (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 93180YC-FX3) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show nve interface nve1 detail
show nve multisite fabric-links
! Expected excerpt:
!   Interface    State
!   Eth1/49      Up
!   Eth1/50      Up
show nve multisite dci-links
! Expected excerpt:
!   Interface    State
!   Eth1/51      Up
!   Eth1/52      Up
show ip route 10.200.100.1/32`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show nve multisite fabric-links` lists fabric uplinks (`Eth1/49-50`) as `Up`, `show nve multisite dci-links` lists DCI uplinks (`Eth1/51-52`) as `Up`, and `show ip route 10.200.100.1/32` confirms ECMP underlay reachability to DC-BETA Anycast VIP via DCI interfaces only.',
    comparisonTable: {
      title: 'BGW Loopback Functional Separation on EuroForge ALPHA-BGW-01/02',
      headers: ['Interface', 'EuroForge IP (/32)', 'Uniqueness Scope', 'Primary Function', 'Where Advertised'],
      rows: [
        ['Loopback0', '10.100.0.201 / .202', 'Unique per BGW', 'OSPF RID, iBGP & eBGP EVPN `update-source`', 'Local IGP + ISN Underlay BGP'],
        ['Loopback1 (PIP)', '10.100.1.201 / .202', 'Unique per BGW', 'NVE `source-interface` for intra-site VTEP tunnels', 'Local Fabric IGP (DCI only if `dci-advertise-pip`)'],
        ['Loopback100 (VIP)', '10.100.100.1', 'Shared Anycast across site BGWs', 'NVE `multisite border-gateway interface`', 'ISN/DCI Underlay (+ local IGP with tracking)']
      ]
    },
    troubleshooting: [
      {
        symptom: 'eBGP EVPN session from ALPHA-BGW-01 to ISN-RS-01 flaps repeatedly with TCP resets every few seconds',
        causes: [
          'eBGP peering was accidentally configured with `update-source loopback100` (the shared Anycast VIP `10.100.100.1`) instead of unique `loopback0`.',
          'Both `ALPHA-BGW-01` and `ALPHA-BGW-02` share `10.100.100.1`, causing `ISN-RS-01` packets to hash to alternating BGWs.'
        ],
        resolution: [
          'Change `update-source loopback100` to `update-source loopback0` (`10.100.0.201` / `10.100.0.202`) on both BGWs and update neighbor IPs on `ISN-RS-01/02`.',
          'Verify `show bgp l2vpn evpn summary` stabilizes with zero reset counters.'
        ]
      },
      {
        symptom: 'DC-BETA receives EVPN Type-2/Type-5 routes with next-hop 10.100.100.1, yet all inter-site traffic drops silently',
        causes: [
          'The DCI underlay BGP/IGP policy on `ALPHA-BGW-01/02` advertises `Lo0` (`10.100.0.201/32`) but omits `Lo100` (`10.100.100.1/32`).',
          'BGP on `BETA-BGW-01` marks the re-originated EVPN routes invalid/inaccessible due to missing underlay route to `10.100.100.1/32`.'
        ],
        resolution: [
          'Add `network 10.100.100.1/32` (or redistribute/advertise `Lo100`) into the DCI underlay routing plane with an explicit route-map.',
          'Confirm `show ip route 10.100.100.1/32` and `show bgp l2vpn evpn` show valid `bestpath` on `BETA-BGW-01/02`.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Auditing Loopback Isolation & Multi-Site Tracking Roles',
      objectives: [
        'Validate that `Lo0`, `Lo1`, and `Lo100` fulfill strictly separate control-plane and data-plane functions',
        'Test how removing `evpn multisite dci-tracking` affects NVE Multi-Site visibility'
      ],
      steps: [
        'Run `show ip interface brief` and `show nve interface nve1 detail` on `ALPHA-BGW-01` and record all three loopback IPs.',
        'Verify `show nve multisite fabric-links` and `show nve multisite dci-links` match physical Spine vs ISN ports.',
        'Confirm `show ip route 10.200.100.1/32` resolves solely over DCI-tracked links and never via intra-fabric Spines.'
      ]
    },
    interviewQA: [
      { q: 'Why does an Anycast Border Gateway require three separate loopbacks (Lo0, PIP Lo1, and VIP Lo100)?', a: 'B1-B2: Each loopback has one job—routing identity, local site VTEP IP, and shared inter-site VIP—so none interferes with the others. Senior Detail: `Lo0` provides a unique BGP RID/peering endpoint, `Lo1` (`PIP`) gives local Compute Leafs a deterministic per-BGW VTEP destination, and `Lo100` (`VIP`) enables Anycast ECMP across redundant BGWs over the DCI without causing BGP TCP collisions. Follow-up: What breaks if `Lo1` and `Lo100` share the same IP? Intra-fabric Leafs would see an Anycast VTEP inside the fabric, breaking per-BGW DF/split-horizon assumptions and `dci-advertise-pip` separation.', difficulty: 'Foundation' },
      { q: 'What happens in the data plane if Loopback100 (VIP) is accidentally filtered out of the DCI underlay advertisement while eBGP EVPN remains Up?', a: 'B1-B2: Control-plane routes arrive at the remote site, but data traffic cannot reach the VIP and drops. Senior Detail: Because `ISN-RS-01/02` exchange EVPN routes with next-hop `10.100.100.1`, `BETA-BGW-01` receives the NLRIs over eBGP (`Lo0` peering is Up), yet BGP next-hop resolution fails without `10.100.100.1/32` in the RIB, leaving routes un-installed in RIB/FIB. Follow-up: Which command confirms next-hop unreachability? `show bgp l2vpn evpn <prefix>` showing `(inaccessible)` next-hop `10.100.100.1`.', difficulty: 'Intermediate' },
      { q: 'How does NX-OS differentiate fabric-facing interfaces from DCI-facing interfaces, and what breaks if a DCI link is tagged as fabric-tracking?', a: 'B1-B2: `fabric-tracking` watches Spine links and `dci-tracking` watches ISN links; swapping them causes the BGW to shut down the wrong plane during an outage. Senior Detail: NX-OS uses `evpn multisite fabric-tracking` to detect complete fabric isolation and `evpn multisite dci-tracking` to detect complete DCI isolation. If a DCI link is misclassified as `fabric-tracking`, losing all real Spine links may leave `fabric-tracking` artificially `Up` via the DCI link, causing the BGW to keep attracting remote traffic it cannot deliver to DC-ALPHA Leafs. Follow-up: Can a single physical interface hold both tracking commands? No; fabric and DCI planes must remain separate.', difficulty: 'Senior' },
      { q: 'When migrating EuroForge toward IPv6-only Multi-Site underlays on NX-OS 10.4(3)F+, what loopback constraint applies to NVE and Multi-Site source interfaces?', a: 'B1-B2: You must use `/128` IPv6 addresses on the loopbacks and cannot run IPv4 and IPv6 dual-stack on the NVE source interfaces. Senior Detail: NX-OS 10.4(3)F+ supports IPv6 Multi-Site underlays (IR and PIMv6 ASM on Anycast BGWs), but explicitly prohibits dual-stack configurations on `source-interface` and `multisite border-gateway interface` loopbacks, and vPC BGWs do not support IPv6 multicast underlays. Plan separate IPv4 vs IPv6 migration phases rather than dual-stacking `nve1` loopbacks. Follow-up: What prefix length must the IPv6 NVE loopbacks use? `/128`.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS VXLAN Configuration Guide 10.4(x)', url: REFS.nxVxlanBook104 },
      { label: 'Cisco Nexus 9000 NX-OS VXLAN BGP EVPN Configuration Guide 10.4(x)', url: REFS.nxVxlanEvpn104 }
    ]
  });

  // =========================================================================
  // 3. ms5d2c-bgw-anycast-vs-vpc
  // =========================================================================
  addTopic(cisco, CAT, SUB_BGW, {
    id: 'ms5d2c-bgw-anycast-vs-vpc',
    title: 'Anycast Border Gateway vs vPC-Based Border Gateway Designs (Release, CloudSec & Platform Caveats)',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Compare Anycast BGW (2 to 4+ independent BGWs with VIP Lo100) against vPC BGW pairs across NX-OS 10.4(x) capabilities, CloudSec compatibility, local host attachment, and failure behavior.',
    tags: ['Anycast BGW', 'vPC BGW', 'CloudSec', 'NX-OS 10.4', 'Redundancy', 'Scale'],
    overview: 'Cisco NX-OS supports two fundamentally different Multi-Site Border Gateway architectures: **Anycast BGW** (independent Layer 3 BGWs sharing a Multi-Site Anycast VIP `Lo100`, scaling horizontally from 2 to 4 or 6 nodes per site) and **vPC BGW** (a strict pair of vPC peers using a shared Anycast VTEP IP locally and Multi-Site VIP across the DCI). While vPC BGW can simultaneously terminate dual-homed local hosts or firewalls via vPC port-channels, **Anycast BGW** is the modern Cisco standard for large fabrics because it avoids vPC peer-link dependency, supports N-way scale, enables CloudSec DCI encryption on supported platforms, and cleanly separates fabric vs DCI failure domains.',
    keyConcepts: [
      {
        term: 'Anycast BGW Architecture (Independent N-Way Scale)',
        detail: 'Each Anycast BGW (`ALPHA-BGW-01`, `ALPHA-BGW-02`, up to platform-supported BGW counts—typically 4–6 per site) runs independently with its own `Lo0`, unique `Lo1` PIP, and shared `Lo100` Anycast VIP. No vPC domain, peer-link, or peer-keepalive exists between BGWs.'
      },
      {
        term: 'vPC BGW Architecture (2-Node Coupled Pair)',
        detail: 'Two BGWs form a vPC domain with a vPC peer-link (`fabric-tracking` excluded from peer-link, or dedicated DCI/fabric links) and share a secondary vPC VTEP IP on `Lo1` as well as a Multi-Site VIP on `Lo100`. Limited strictly to **two** BGWs per site.'
      },
      {
        term: 'CloudSec, Asymmetric VNIs & IPv6 Multi-Site Caveats (NX-OS 10.4)',
        detail: 'Feature parity depends heavily on mode and release: **CloudSec** (`tunnel-encryption` over DCI) requires `dci-advertise-pip` and is supported on **Anycast BGWs** on specific platforms (e.g., N9300-FX/FX2/FX3/GX), whereas **vPC BGWs** carry stricter constraints (e.g., no IPv6 multicast underlay in 10.4(3)F, tighter vPC peer-link DCI path interactions, and limited CloudSec/N9800 parity).'
      },
      {
        term: 'DCI Multicast Underlay & BUM Handling Differences',
        detail: 'Under Anycast BGW with DCI multicast underlay, `split-horizon per-site` (under `evpn multisite border-gateway`) prevents inter-BGW loops inside the same site; with Ingress Replication (IR), only the **Designated Forwarder (DF)** BGW forwards inter-site BUM. Under vPC BGW, vPC peer-link rules and DCI-to-fabric backup paths require careful `peer-gateway` and tracking alignment.'
      }
    ],
    architectureDetails: [
      {
        term: 'Anycast BGW vs vPC BGW Packet & Control Topology',
        title: 'Anycast BGW vs vPC BGW Packet & Control Topology',
        detail: 'Structural Comparison:\n```\nAnycast BGW (Recommended N-Way)              vPC BGW (2-Node Pair Only)\n  [ALPHA-BGW-01]     [ALPHA-BGW-02]            [BGW-vPC-1] ===peer-link=== [BGW-vPC-2]\n   Lo1: .1.201        Lo1: .1.202               Lo1: .1.201 + sec VIP       Lo1: .1.202 + sec VIP\n   Lo100: .100.1      Lo100: .100.1             Lo100: .100.1                 Lo100: .100.1\n  (No peer-link; 2..6 BGWs; CloudSec OK)       (Allows vPC hosts/FWs; max 2 BGWs; peer-link fate)\n```'
      },
      {
        term: 'Control-Plane, Failure & Conditional Boundaries',
        title: 'Control-Plane, Failure, Recovery & Platform Boundaries',
        detail: 'In Anycast BGW, losing `ALPHA-BGW-01` leaves `ALPHA-BGW-02` completely unaffected—DCI ECMP removes `ALPHA-BGW-01` paths and DF re-election shifts BUM to `ALPHA-BGW-02`. In vPC BGW, a peer-link failure combined with keepalive loss triggers vPC split-brain suspension (`dual-active`), shutting down secondary ports/SVIs. Always verify exact NX-OS 10.4(x) Release Notes before enabling CloudSec, Asymmetric VNIs, or TRM Multi-Site on vPC BGWs vs Anycast BGWs, as feature-combination support varies by minor release (e.g., 10.4(1)F vs 10.4(3)F) and ASIC family.'
      },
      {
        term: 'Precondition & Risk Warning',
        title: 'Precondition & Risk Warning',
        detail: 'Never mix Anycast BGW and vPC BGW models within the same site (`site-id 100`), and never convert an active vPC BGW pair to Anycast BGW in-place without draining traffic first. Removing a vPC domain while `nve1` carries a secondary Anycast VTEP IP interrupts all local vPC-attached VTEPs and resets DF state.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'If deploying a vPC BGW pair for collapsed local firewall attachment fails CloudSec or TRM interoperability checks, keep a dedicated Anycast BGW pair (`ALPHA-BGW-01/02`) pre-cabled to Spines and ISN, shift DCI eBGP preference via `AS-Path` prepend / `MED`, and migrate border-only VNIs away from the vPC pair. Roll back any trial via `checkpoint pre-bgw-mode-change`.'
      }
    ],
    cliConfigs: [
      {
        title: 'Anycast BGW Config Pattern on ALPHA-BGW-01 (No vPC Domain) (Simulated evidence)',
        label: 'Anycast BGW Config Pattern on ALPHA-BGW-01 (No vPC Domain) (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9336C-FX2) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Pure L3 Anycast BGW (supports horizontal >2 BGWs and CloudSec with PIP)
evpn multisite border-gateway 100
  split-horizon per-site
  delay-restore time 180
!
interface loopback1
  ip address 10.100.1.201/32
!
interface loopback100
  ip address 10.100.100.1/32
!
interface nve1
  no shutdown
  host-reachability protocol bgp
  source-interface loopback1
  multisite border-gateway interface loopback100`
      },
      {
        title: 'vPC BGW Config Pattern (Secondary VTEP IP + vPC Peer-Link) (Simulated evidence)',
        label: 'vPC BGW Config Pattern (Secondary VTEP IP + vPC Peer-Link) (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 93180YC-FX3) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! vPC BGW (2-node max; allows dual-homed L2/vPC servers or FWs on BGW)
vpc domain 100
  peer-switch
  peer-gateway
  ip arp synchronize
  ipv6 nd synchronize
!
interface loopback1
  ip address 10.100.1.201/32
  ip address 10.100.1.200/32 secondary
!
interface loopback100
  ip address 10.100.100.1/32
!
interface nve1
  no shutdown
  host-reachability protocol bgp
  source-interface loopback1
  multisite border-gateway interface loopback100`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): On Anycast BGW, `show nve interface nve1 detail` shows `secondary: 0.0.0.0` with no `vpc` dependency, whereas vPC BGW displays the shared secondary VTEP IP (`10.100.1.200`) on `loopback1` alongside `vpc domain 100` peer-gateway state.',
    comparisonTable: {
      title: 'Anycast BGW vs vPC BGW Engineering Comparison (NX-OS 10.4)',
      headers: ['Criteria', 'Anycast Border Gateway', 'vPC Border Gateway'],
      rows: [
        ['Max BGWs per Site', 'N-way (typically 4–6+ depending on NX-OS/scale)', 'Strictly 2 nodes (single vPC pair)'],
        ['Inter-BGW Dependency', 'None (pure L3 independent nodes)', 'Requires vPC peer-link + peer-keepalive'],
        ['Direct vPC Host / NGFW Ports', 'Not supported on Anycast BGW itself', 'Supported (collapsed border + vPC access)'],
        ['CloudSec DCI Encryption', 'Supported on eligible -FX/-FX2/-FX3/-GX with PIP', 'Restricted / unsupported in several 10.4 topologies'],
        ['IPv6 Multicast Underlay (10.4(3)F+)', 'Supported (with /128 IPv6 loopbacks)', 'IPv6 multicast underlay not supported on vPC BGW'],
        ['Upgrade Isolation', 'Clean single-node drain without peer coupling', 'vPC ISSU / reload sequencing couples peer state']
      ]
    },
    troubleshooting: [
      {
        symptom: 'CloudSec `tunnel-encryption` refuses to activate or passes cleartext on a vPC-paired BGW',
        causes: [
          'vPC BGW mode does not meet CloudSec hardware/software prerequisites in the deployed NX-OS 10.4(x) release.',
          'BGWs lack `dci-advertise-pip` or attempt to negotiate CloudSec SAs using a shared VIP instead of unique PIPs.'
        ],
        resolution: [
          'Verify exact platform and CloudSec release matrix in Cisco NX-OS 10.4(x) VXLAN Configuration Guide.',
          'Deploy Dedicated Anycast BGWs with `dci-advertise-pip` and unique PIP loopbacks (`Lo1`) for CloudSec DCI tunnels.'
        ]
      },
      {
        symptom: 'BUM traffic duplicates between two Anycast BGWs using a multicast DCI underlay',
        causes: [
          '`split-horizon per-site` is missing under `evpn multisite border-gateway 100` (or platform requires explicit DCI core group separation).',
          'Both `ALPHA-BGW-01` and `ALPHA-BGW-02` share identical DF election state due to BGP EVPN Route-Type 4 or Multi-Site ESM synchronization issues.'
        ],
        resolution: [
          'Configure `split-horizon per-site` under `evpn multisite border-gateway 100` on all site BGWs.',
          'Inspect `show nve multisite dci-links` and `show bgp l2vpn evpn route-type 4` (if applicable) / `show nve vni` DF state.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Evaluating Anycast BGW vs vPC BGW Design Trade-Offs',
      objectives: [
        'Contrast `nve1` loopback and vPC configuration requirements between Anycast and vPC BGW modes',
        'Verify `split-horizon per-site` and DF selection implications'
      ],
      steps: [
        'Compare `show nve interface nve1 detail` outputs between an Anycast BGW (`secondary: 0.0.0.0`) and a vPC BGW (`secondary: 10.100.1.200`).',
        'Check NX-OS 10.4(x) feature constraints for CloudSec, TRM Multi-Site, and Asymmetric VNIs against both modes.',
        'Draft an architecture decision record (ADR) justifying why EuroForge selects Anycast BGW (`ALPHA-BGW-01/02`, `BETA-BGW-01/02`).'
      ]
    },
    interviewQA: [
      { q: 'What is the fundamental architectural difference between an Anycast BGW and a vPC BGW?', a: 'B1-B2: Anycast BGWs are independent L3 switches sharing a VIP, while vPC BGWs are two switches tied together with a vPC peer-link. Senior Detail: Anycast BGWs eliminate vPC peer-links, scale beyond two nodes per site, and isolate chassis failures cleanly. vPC BGWs couple two switches into a vPC domain with a secondary VTEP IP on `Lo1`, allowing local vPC attachments at the cost of a 2-node limit and tighter failure coupling. Follow-up: Which mode does Cisco recommend for dedicated Multi-Site DCI layers? Anycast BGW.', difficulty: 'Foundation' },
      { q: 'Why does vPC BGW limit horizontal DCI bandwidth scaling compared to Anycast BGW?', a: 'B1-B2: A vPC domain only ever has two switches, whereas Anycast BGW lets you add a 3rd or 4th BGW easily. Senior Detail: vPC is strictly a dual-chassis construct; scaling DCI ports beyond two BGW chassis requires either bigger chassis or switching to Anycast BGW, where 4 or 6 independent Nexus 9300 switches share `Lo100` (`10.100.100.1/32`) via ECMP. Follow-up: What changes in BGP when you add a 3rd Anycast BGW? It joins iBGP/eBGP with the same `site-id` and `Lo100` VIP, automatically participating in DF election and ECMP.', difficulty: 'Intermediate' },
      { q: 'When evaluating CloudSec and IPv6 Multi-Site underlays on NX-OS 10.4(x), how does BGW mode choice constrain your design?', a: 'B1-B2: vPC BGW lacks full support for features like CloudSec and IPv6 multicast underlays that work on Anycast BGWs. Senior Detail: CloudSec requires per-BGW Security Associations anchored to unique PIPs (`dci-advertise-pip`) on Anycast BGWs of supported platforms (-FX/-FX2/-FX3/-GX), and NX-OS 10.4(3)F+ explicitly documents that vPC BGWs do not support IPv6 multicast underlays. Choosing vPC BGW prematurely blocks encryption and IPv6 DCI roadmaps. Follow-up: Can you attach firewalls directly to Anycast BGWs? No—attach firewalls to Compute/Service Leafs using vPC, keeping Anycast BGWs pure.', difficulty: 'Senior' },
      { q: 'How does `split-horizon per-site` protect an Anycast BGW pair when using a multicast underlay across the DCI?', a: 'B1-B2: It stops a BGW from forwarding multicast VXLAN packets received from the DCI out to its partner BGW in the same site. Senior Detail: When `ALPHA-BGW-01` sends BUM traffic onto a shared DCI multicast group, `ALPHA-BGW-02` also receives that multicast stream if subscribed. `split-horizon per-site` ensures `ALPHA-BGW-02` drops/ignores DCI-encapsulated BUM packets sourced from its own site VIP/peers rather than looping them back into DC-ALPHA. Follow-up: Is `split-horizon per-site` needed if the DCI uses Ingress Replication instead of multicast? IR relies on DF election per L2VNI so only one BGW sends/receives per-site BUM, though `split-horizon per-site` remains best-practice hygiene when multicast DCI is possible.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS VXLAN Configuration Guide 10.4(x)', url: REFS.nxVxlanBook104 },
      { label: 'Cisco Nexus 9000 NX-OS vPC Configuration Guide 10.4(x)', url: REFS.nxVpc104 }
    ]
  });

  // =========================================================================
  // 4. ms5d2c-bgw-dci-advertise-pip
  // =========================================================================
  addTopic(cisco, CAT, SUB_BGW, {
    id: 'ms5d2c-bgw-dci-advertise-pip',
    title: 'dci-advertise-pip Mechanics: VIP vs PIP Next-Hop Selection, Type-2/Type-5 Rewrite & Encryption Compatibility',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Master the exact control-plane and data-plane shift triggered by `dci-advertise-pip` on EVPN Type-2 and Type-5 routes, and understand why CloudSec and specific TRM topologies mandate PIP advertisement.',
    tags: ['dci-advertise-pip', 'VIP', 'PIP', 'CloudSec', 'Type-2', 'Type-5', 'Next-Hop'],
    overview: 'By default, an EVPN Multi-Site Border Gateway re-originates EVPN Type-2 (MAC/IP) and Type-5 (IP Prefix) routes toward remote sites with its shared **Anycast VIP (`Lo100`, `10.100.100.1`)** as the BGP Next-Hop, abstracting individual BGW hardware nodes behind a single virtual endpoint. Enabling **`dci-advertise-pip`** under `evpn multisite border-gateway 100` alters that behavior: unicast Type-2 and Type-5 routes advertised over DCI use the BGW\'s unique **Primary IP (`PIP`, `Lo1`, `10.100.1.201/202`)** as the BGP Next-Hop while **BUM (Type-3 IMET)** continues to use the Anycast VIP (`Lo100`). This distinction is mandatory for **CloudSec** tunnel encryption, deterministic per-BGW path visibility, and certain Multi-Site TRM designs.',
    keyConcepts: [
      {
        term: 'Purpose: Why VIP Is Default vs When PIP Is Required',
        detail: 'VIP-only mode minimizes BGP path duplication and hides local BGW count behind `10.100.100.1`. `dci-advertise-pip` exposes individual BGW PIPs (`10.100.1.201`, `10.100.1.202`) across the DCI so point-to-point **CloudSec** cryptographic sessions (MKA/MACsec-over-UDP) bind to unique physical endpoints instead of ambiguous anycast nodes.'
      },
      {
        term: 'Control-Plane Behavior: Type-2 / Type-5 vs Type-3 Next-Hop',
        detail: 'With `dci-advertise-pip` configured, `ALPHA-BGW-01` rewrites the BGP Next-Hop on re-originated EVPN **Type-2** and **Type-5** routes to `10.100.1.201` (PIP), and `ALPHA-BGW-02` rewrites them to `10.100.1.202` (PIP). Remote `BETA-BGW-01` sees two distinct BGP paths (ECMP if `maximum-paths` is enabled). Meanwhile, **Type-3 IMET** BUM routes still anchor to `10.100.100.1` (VIP).'
      },
      {
        term: 'Data-Plane Behavior & Encapsulation Source IP',
        detail: 'When `BETA-BGW-01` forwards unicast traffic to a DC-ALPHA host learned via PIP, the outer VXLAN DIP is `10.100.1.201` (or `.202`), and `ALPHA-BGW-01` sources return unicast VXLAN frames from `10.100.1.201`—matching the exact bidirectional IP pair required for CloudSec SA lookups.'
      },
      {
        term: 'Prerequisites, CloudSec Compatibility & Scale Impact',
        detail: 'Requires advertising every BGW\'s `Lo1` PIP (`/32`) into the DCI underlay routing plane (unlike VIP-only mode where PIPs stay local!). Also increases EVPN BGP table size on remote BGWs/ISN-RS because each prefix now arrives with `N` distinct PIP next-hops (and interacts with Dual-RD allocation) rather than one collapsed VIP.'
      }
    ],
    architectureDetails: [
      {
        term: 'VIP-Only vs dci-advertise-pip Control/Data Flow',
        title: 'VIP-Only vs dci-advertise-pip Control/Data Flow',
        detail: 'Route & Packet Comparison:\n```\nMode A: Default VIP-Only                          Mode B: dci-advertise-pip (CloudSec-Ready)\n  ALPHA-BGW-01 (Lo1 .1.201) --+                     ALPHA-BGW-01 -- NH 10.100.1.201 (T2/T5) --+\n                              +--> NH 10.100.100.1                                           +--> ISN-RS\n  ALPHA-BGW-02 (Lo1 .1.202) --+                     ALPHA-BGW-02 -- NH 10.100.1.202 (T2/T5) --+\n  * T2/T5/T3 NH = VIP 10.100.100.1                  * T2/T5 NH = PIP; T3 (BUM) NH = VIP 10.100.100.1\n  * CloudSec: INCOMPATIBLE (Anycast SA break)       * CloudSec: COMPATIBLE (Unique PIP-to-PIP SAs)\n```'
      },
      {
        term: 'Failure, Recovery & Conditional Limitations',
        title: 'Failure, Recovery & Conditional Limitations',
        detail: 'If `dci-advertise-pip` is enabled on `ALPHA-BGW-01` without advertising `10.100.1.201/32` into the ISN underlay, remote `BETA-BGW-01` rejects all unicast EVPN routes as `inaccessible` even while Type-3 VIP routes stay valid. Conversely, if `dci-advertise-pip` is enabled on `DC-ALPHA` but omitted on `DC-BETA`, asymmetric outer encapsulation occurs and CloudSec policy enforcement drops unencrypted/mismatched sessions. Note: In NX-OS 10.4(x), Dual-RD, CloudSec, and asymmetric VNI interactions must be validated per platform; BGP `maximum-paths` >= number of remote BGWs is required to preserve ECMP across PIP paths.'
      },
      {
        term: 'Precondition & Risk Warning',
        title: 'Precondition & Risk Warning',
        detail: 'Never toggle `dci-advertise-pip` during peak traffic without first confirming two preconditions: (1) all BGW PIPs (`10.100.1.201/32`, `.202/32`, `10.200.1.201/32`, `.202/32`) are actively advertised and reachable across the ISN underlay, and (2) `ISN-RS-01/02` and remote BGWs have BGP `maximum-paths` and EVPN table capacity for `N x` route copies. Toggling `dci-advertise-pip` flushes and re-originates all inter-site EVPN routes, causing a brief data-plane reconvergence.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Save `checkpoint pre-pip-enable` prior to configuring `dci-advertise-pip` under `evpn multisite border-gateway 100`. If remote BGWs show `(inaccessible)` next-hops or CloudSec fails SA establishment, remove the CLI (`no evpn multisite border-gateway 100` -> re-apply without `dci-advertise-pip`, or `no dci-advertise-pip` under `evpn multisite border-gateway 100` depending on NX-OS submode) or restore cleanly via `rollback running-config checkpoint pre-pip-enable`.'
      }
    ],
    cliConfigs: [
      {
        title: 'Enable dci-advertise-pip & Advertise Lo1 PIPs into DCI Underlay (Simulated evidence)',
        label: 'Enable dci-advertise-pip & Advertise Lo1 PIPs into DCI Underlay (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 93180YC-FX3) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
evpn multisite border-gateway 100
  dci-advertise-pip
!
router bgp 65100
  address-family l2vpn evpn
    maximum-paths 4
    maximum-paths ibgp 4
  ! Underlay IPv4 unicast to ISN must advertise BOTH VIP Lo100 and PIP Lo1
  address-family ipv4 unicast
    network 10.100.0.201/32
    network 10.100.1.201/32
    network 10.100.100.1/32`
      },
      {
        title: 'Verify PIP Next-Hop on Type-2/Type-5 vs VIP Next-Hop on Type-3 IMET (Simulated evidence)',
        label: 'Verify PIP Next-Hop on Type-2/Type-5 vs VIP Next-Hop on Type-3 IMET (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 93180YC-FX3) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show evpn multisite border-gateway | include PIP|Site
! Expected excerpt:
!   Multi-Site Border Gateway Site ID: 100
!   Multi-Site DCI Advertise PIP: Enabled
show bgp l2vpn evpn vni 30100 route-type 2
! Expected excerpt on BETA-BGW-01:
!   * >e[2]:[0]:[0]:[48]:[0050.5699.1001]:[32]:[10.10.100.51]/272
!         10.100.1.201  (from ISN-RS-01) -> PIP Next-Hop
!   *  e[2]:[0]:[0]:[48]:[0050.5699.1001]:[32]:[10.10.100.51]/272
!         10.100.1.202  (from ISN-RS-02) -> Second PIP Next-Hop
show bgp l2vpn evpn vni 30100 route-type 3
! Expected excerpt: Next-Hop remains 10.100.100.1 (VIP)`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show evpn multisite border-gateway` reports `Multi-Site DCI Advertise PIP: Enabled`, remote Type-2/Type-5 routes on `BETA-BGW-01` resolve via `10.100.1.201` and `10.100.1.202` (PIPs), while Type-3 IMET routes retain `10.100.100.1` (VIP).',
    comparisonTable: {
      title: 'Default VIP Mode vs dci-advertise-pip Mode',
      headers: ['Attribute', 'Default Anycast VIP Mode', 'dci-advertise-pip Enabled'],
      rows: [
        ['EVPN Type-2 / Type-5 Next-Hop (DCI)', 'Shared VIP (`10.100.100.1`)', 'Unique BGW PIP (`10.100.1.201`, `.202`)'],
        ['EVPN Type-3 (BUM) Next-Hop (DCI)', 'Shared VIP (`10.100.100.1`)', 'Shared VIP (`10.100.100.1`)'],
        ['DCI Underlay Requirement', 'Advertise `Lo0` + `Lo100` (VIP)', 'Advertise `Lo0` + `Lo100` (VIP) + all `Lo1` (PIPs)'],
        ['CloudSec DCI Encryption', 'Not supported (Anycast IP breaks MKA/SA)', 'Supported (unique PIP-to-PIP SAs)'],
        ['ISN / Remote BGW EVPN Scale', '1 path per VIP per site', '`N` paths per site (1 per BGW PIP)'],
        ['ECMP Control Across DCI', 'Underlay ECMP toward Anycast VIP', 'Requires BGP `maximum-paths` + underlay ECMP']
      ]
    },
    troubleshooting: [
      {
        symptom: 'After enabling `dci-advertise-pip` on DC-ALPHA, inter-site unicast traffic drops while BUM/ARP still crosses DCI',
        causes: [
          'Type-3 IMET still uses `Lo100` (`10.100.100.1`) which is in the DCI underlay, so BUM works, while Type-2/Type-5 switched to `Lo1` PIPs (`10.100.1.201/202`).',
          'The DCI underlay BGP export policy still filters `10.100.1.0/24` (PIP range), leaving `BETA-BGW-01/02` unable to resolve PIP next-hops.'
        ],
        resolution: [
          'Update the ISN IPv4 unicast route-map on `ALPHA-BGW-01/02` and `ISN-RS-01/02` to permit `10.100.1.201/32` and `10.100.1.202/32`.',
          'Confirm `show bgp l2vpn evpn` on `BETA-BGW-01` transitions routes from `inaccessible` to `bestpath`.'
        ]
      },
      {
        symptom: 'With `dci-advertise-pip` active, all DC-BETA unicast traffic enters DC-ALPHA through ALPHA-BGW-01 only, leaving ALPHA-BGW-02 idle',
        causes: [
          'Remote `BETA-BGW-01/02` lack `maximum-paths 4` under `address-family l2vpn evpn`, so BGP selects a single bestpath (`10.100.1.201`) based on lowest RID/IP.',
          'Or `ISN-RS-01/02` have `next-hop-self` or single-path reflection hiding the second PIP path.'
        ],
        resolution: [
          'Configure `maximum-paths 4` (and `maximum-paths ibgp 4` if applicable) under `address-family l2vpn evpn` on all BGWs.',
          'Ensure `ISN-RS-01/02` use `ebgp` without `next-hop-self` and pass diverse paths (or distinct route-server sessions / Dual-RD).'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Transitioning EuroForge from VIP-Only to dci-advertise-pip',
      objectives: [
        'Observe EVPN Type-2/Type-5 next-hop rewrite from `10.100.100.1` to `10.100.1.201/202`',
        'Verify Type-3 IMET remains anchored to `10.100.100.1` and validate multi-path ECMP'
      ],
      steps: [
        'Record baseline `show bgp l2vpn evpn vni 30100` on `BETA-BGW-01` showing `10.100.100.1` for all route types.',
        'Advertise `10.100.1.201/32` and `.202/32` into the ISN underlay and confirm `BETA-BGW-01` RIB reachability first.',
        'Enable `dci-advertise-pip` on `ALPHA-BGW-01/02` and verify Type-2/Type-5 switch to PIP while Type-3 remains VIP.'
      ]
    },
    interviewQA: [
      { q: 'What does `dci-advertise-pip` change on EVPN routes advertised across the DCI?', a: 'B1-B2: It makes each BGW advertise its own unique PIP instead of the shared Anycast VIP for unicast routes. Senior Detail: When `dci-advertise-pip` is configured, re-originated Type-2 (MAC/IP) and Type-5 (IP Prefix) routes carry the BGW\'s unique `Lo1` PIP (`10.100.1.201`) as BGP Next-Hop, while Type-3 (IMET) routes continue to use the shared `Lo100` VIP (`10.100.100.1`). Follow-up: Why do Type-3 routes stay on VIP? To keep Anycast Multi-Site BUM DF election and split-horizon semantics anchored to the site VIP.', difficulty: 'Foundation' },
      { q: 'Why is `dci-advertise-pip` mandatory when deploying CloudSec over EVPN Multi-Site DCI links?', a: 'B1-B2: Encryption keys cannot be shared safely across an Anycast VIP owned by two different switches. Senior Detail: CloudSec builds point-to-point MACsec-over-UDP Security Associations (SAs) between specific tunnel endpoints via MKA/BGP key exchange. If both `ALPHA-BGW-01` and `ALPHA-BGW-02` shared an Anycast VIP (`10.100.100.1`) as the tunnel endpoint, incoming encrypted packets could hash to the wrong BGW lacking that SA replay window/key. Unique PIPs (`10.100.1.201` vs `.202`) guarantee deterministic 1:1 SA mapping. Follow-up: Must PIPs be advertised in the DCI underlay? Yes, both sites must route each other\'s `/32` PIPs.', difficulty: 'Intermediate' },
      { q: 'You enable `dci-advertise-pip` and suddenly `BETA-BGW-01` installs only `ALPHA-BGW-01` (`10.100.1.201`) in hardware, starving `ALPHA-BGW-02`. Why?', a: 'B1-B2: BGP EVPN multipath (`maximum-paths`) is probably not enabled on `BETA-BGW-01`, so BGP picks just one best PIP. Senior Detail: In VIP-only mode, `10.100.100.1` is a single EVPN next-hop and ECMP happens transparently in the underlay IGP/BGP. Under `dci-advertise-pip`, `10.100.1.201` and `10.100.1.202` are distinct BGP EVPN next-hops; without `maximum-paths` under `address-family l2vpn evpn` (and distinct path advertisement from `ISN-RS-01/02`), BGP installs only one PIP. Follow-up: What if both PIPs arrive from the same `ISN-RS-01` with identical RD? Different BGWs using Dual-RD or distinct RDs prevent `ISN-RS-01` from suppressing the second BGW\'s path.', difficulty: 'Senior' },
      { q: 'How does Dual-RD interaction affect `dci-advertise-pip` and Route Server path hiding across Multi-Site?', a: 'B1-B2: Dual-RD gives each BGW a unique Route Distinguisher so the Route Server passes paths from both BGWs instead of hiding one. Senior Detail: If `ALPHA-BGW-01` and `ALPHA-BGW-02` re-originate the same MAC/IP with an identical RD (`site-id:VNI` or matching VRF RD), an `ISN-RS` without BGP Additional-Paths selects one bestpath and hides the second BGW\'s PIP. NX-OS Dual-RD (`rd dual` default in modern 10.x releases) or unique per-BGW RDs ensures `ISN-RS-01/02` reflect both PIP paths cleanly to `DC-BETA`. Follow-up: What is the trade-off of unique RDs per BGW? Doubled EVPN NLRI memory/TCAM consumption on remote BGWs and route servers.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS VXLAN Configuration Guide 10.4(x)', url: REFS.nxVxlanBook104 },
      { label: 'Cisco Nexus 9000 NX-OS Advanced BGP Configuration Guide 10.4(x)', url: REFS.nxAdvBgp104 }
    ]
  });

  // =========================================================================
  // 5. ms5d2c-bgw-dci-tracking
  // =========================================================================
  addTopic(cisco, CAT, SUB_BGW, {
    id: 'ms5d2c-bgw-dci-tracking',
    title: 'evpn multisite dci-tracking Internals, Verification (show nve multisite dci-links) & Route Withdrawal Mechanics',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Examine how `evpn multisite dci-tracking` monitors northbound DCI physical/port-channel interfaces, shuts down the Multi-Site VIP upon complete DCI isolation, and withdraws/stops attracting inter-site traffic.',
    tags: ['dci-tracking', 'NVE', 'Route Withdrawal', 'VIP', 'Blackhole Prevention', 'NX-OS 10.4'],
    overview: 'When a Border Gateway loses **all** of its DCI-facing uplinks toward the ISN, it can no longer forward traffic to remote sites—yet if its fabric-facing interfaces remain healthy, local Compute Leafs might still hash inter-site traffic toward that orphaned BGW unless told otherwise. Configuring **`evpn multisite dci-tracking`** on every physical or port-channel DCI uplink instructs NX-OS to track DCI link liveness continuously. The moment the **last** `dci-tracking` interface goes down, the BGW immediately brings down its Multi-Site border-gateway NVE state (and stops attracting/re-originating inter-site flows), cleanly shifting all DC-ALPHA egress to surviving `ALPHA-BGW-02`.',
    keyConcepts: [
      {
        term: 'Purpose: Preventing Intra-Fabric Blackholing on DCI Loss',
        detail: 'Without `dci-tracking`, if `ALPHA-BGW-01` loses both DCI uplinks (`Eth1/51-52`) while `Eth1/49-50` to `ALPHA-SPINE-01/02` stay Up, it may retain stale or delayed EVPN state and silently drop inter-site packets from Compute Leafs. `dci-tracking` couples DCI physical health directly to Multi-Site operational status.'
      },
      {
        term: 'Configuration Prerequisites & Correct Port Placement',
        detail: 'Apply `evpn multisite dci-tracking` strictly on L3 routed interfaces, subinterfaces (parent or configured L3 port-channel), or DCI-facing L3 port-channels connecting toward the ISN/remote site. Never configure `dci-tracking` on Spine-facing links, vPC peer-links, or Loopback interfaces.'
      },
      {
        term: 'Control-Plane & Data-Plane State Transition (All DCI Down)',
        detail: 'Loss of a **single** DCI link (`Eth1/51` down, `Eth1/52` up) keeps `dci-tracking` state `Up`—traffic simply ECMP-rehashes onto `Eth1/52`. Only when **all** `dci-tracking` links go `Down` does NVE bring down Multi-Site state, bring down/isolate `Loopback100` (VIP) or stop Multi-Site re-origination, and withdraw inter-site routes from local Spines/Compute Leafs.'
      },
      {
        term: 'Recovery & Delay-Restore Mechanics',
        detail: 'When a DCI interface comes back `Up`, `ALPHA-BGW-01` does **not** immediately attract remote/local inter-site traffic. The Multi-Site `delay-restore` timer (default 300 seconds in NX-OS unless tuned, e.g., `delay-restore time 180`) holds off VIP/Multi-Site activation until eBGP EVPN and underlay routing fully converge.'
      }
    ],
    architectureDetails: [
      {
        term: 'dci-tracking State Machine: Partial vs Total DCI Loss',
        title: 'dci-tracking State Machine: Partial vs Total DCI Loss',
        detail: 'State Transitions on ALPHA-BGW-01:\n```\n  [Eth1/51 Up, Eth1/52 Up]  --> DCI-Tracking: UP   | VIP Lo100 Active | Re-origination Active\n  [Eth1/51 Down, Eth1/52 Up] --> DCI-Tracking: UP   | VIP Lo100 Active | Rehash to Eth1/52\n  [Eth1/51 Down, Eth1/52 Down]-> DCI-Tracking: DOWN | Multi-Site Inactive | Withdraw from Fabric\n  [Eth1/51 Recovers]         --> Delay-Restore Hold (e.g., 180s-300s) -> Multi-Site UP after BGP sync\n```'
      },
      {
        term: 'Verification, Limitations & Indirect DCI Failure Blind Spot',
        title: 'Verification, Limitations & Indirect DCI Failure Blind Spot',
        detail: 'Verify with `show nve multisite dci-links` and `show nve interface nve1 detail` (`Multi-Site Delay Restore` / `BGW State`). Critical limitation: `dci-tracking` is **link-state driven** (Layer 1/Layer 2 physical or LACP port-channel status). If `Eth1/51` and `Eth1/52` remain physically `Up` (e.g., connected via an intermediate L2/optical switch or ISN PE router whose upstream WAN port died), `dci-tracking` stays `Up` and relies on BGP/BFD timeouts rather than instant link-tracking withdrawal.'
      },
      {
        term: 'Precondition & Risk Warning',
        title: 'Precondition & Risk Warning',
        detail: 'Never deploy an Anycast BGW into production with zero `dci-tracking` interfaces configured, and never tag a local management or out-of-band link with `dci-tracking`. Missing `dci-tracking` leaves NVE Multi-Site falsely operational during DCI fiber cuts, while an accidental extra `dci-tracking` port prevents complete-DCI-loss detection.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'If `dci-tracking` was misapplied to a non-DCI port or causes unexpected VIP withdrawal during maintenance, remove `evpn multisite dci-tracking` only from the misclassified interface while keeping true DCI uplinks tracked, or restore via `checkpoint pre-tracking-edit`. Confirm recovery with `show nve multisite dci-links`.'
      }
    ],
    cliConfigs: [
      {
        title: 'Configure DCI-Tracking on L3 DCI Uplink & Port-Channel (Simulated evidence)',
        label: 'Configure DCI-Tracking on L3 DCI Uplink & Port-Channel (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 93180YC-FX3) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
interface Ethernet1/51
  description DCI-Uplink-to-ISN-RTR-01
  no switchport
  mtu 9216
  ip address 10.99.1.1/30
  evpn multisite dci-tracking
  no shutdown
!
interface port-channel52
  description DCI-L3-PortChannel-to-ISN-RTR-02
  no switchport
  mtu 9216
  ip address 10.99.1.5/30
  evpn multisite dci-tracking
  no shutdown`
      },
      {
        title: 'Verify DCI-Tracking State & Multi-Site Withdrawal Counters (Simulated evidence)',
        label: 'Verify DCI-Tracking State & Multi-Site Withdrawal Counters (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 93180YC-FX3) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show nve multisite dci-links
! Expected excerpt (healthy):
!   Interface       State
!   Ethernet1/51    Up
!   port-channel52  Up
show nve interface nve1 detail | include Multi-Site|VIP|Delay
! Expected excerpt (healthy):
!   Multi-Site Border-Gateway Interface: loopback100 (IP: 10.100.100.1)
!   Multi-Site State: Up (Delay-restore timer inactive)
show logging log | include NVE|MULTISITE|DCI`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show nve multisite dci-links` displays every ISN-facing uplink in `Up` state, and `show nve interface nve1 detail` confirms `Multi-Site State: Up`; losing all listed DCI links transitions Multi-Site to `Down` and triggers `delay-restore` upon recovery.',
    comparisonTable: {
      title: 'DCI Link Loss Scenarios under evpn multisite dci-tracking',
      headers: ['Failure Condition', 'dci-links State', 'Lo100 VIP & Re-origination', 'Traffic Impact on DC-ALPHA'],
      rows: [
        ['1 of 2 DCI links down (Eth1/51 down)', 'Up (Eth1/52 remains Up)', 'Active', 'Local ECMP rehashes to Eth1/52; zero BGW failover'],
        ['All DCI links down (Eth1/51 & Po52 down)', 'All Down', 'Multi-Site Down / Withdrawn', 'Fabric Leafs withdraw ALPHA-BGW-01 remote routes -> shift to ALPHA-BGW-02'],
        ['Physical DCI links Up, upstream ISN broken', 'Up (blind to remote hop)', 'Active until BFD/BGP Hold expires', 'Temporary blackhole until BGP withdraws remote EVPN routes'],
        ['DCI link recovers after total loss', 'Up (Delay-restore active)', 'Held down until timer expires', 'Zero premature traffic attraction before BGP sync']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Shutting down Ethernet1/51 and Ethernet1/52 does not withdraw ALPHA-BGW-01 remote EVPN routes from local Leafs',
        causes: [
          '`evpn multisite dci-tracking` was never configured under `Ethernet1/51` or `Ethernet1/52`, or was placed only on one subinterface while parent/other DCI ports lack tracking.',
          'Another unrelated loopback or unused port was erroneously tagged with `dci-tracking` and remains `Up`.'
        ],
        resolution: [
          'Run `show nve multisite dci-links` to audit the exact list of tracked interfaces.',
          'Add `evpn multisite dci-tracking` to all true DCI uplinks and remove it from any unintended interfaces.'
        ]
      },
      {
        symptom: 'After restoring a DCI link on ALPHA-BGW-01, inter-site traffic stays exclusively on ALPHA-BGW-02 for 5 minutes',
        causes: [
          'Expected `delay-restore` protection (`evpn multisite border-gateway 100` -> default 300s timer) is holding Multi-Site down until BGP/IGP stabilize.',
          'Verify `show nve interface nve1 detail` for active delay-restore countdown.'
        ],
        resolution: [
          'Allow the `delay-restore` timer to expire naturally while verifying `show bgp l2vpn evpn summary` is `Established`.',
          'If business SLAs require faster re-entry after validated BGP convergence, tune `delay-restore time <seconds>` (e.g., 120–180s) cautiously.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Triggering & Timing dci-tracking Withdrawal and Delay-Restore',
      objectives: [
        'Observe `show nve multisite dci-links` behavior across partial vs total DCI link shutdown',
        'Verify route withdrawal to local Spines and `delay-restore` countdown behavior'
      ],
      steps: [
        'Verify baseline `show nve multisite dci-links` and `show bgp l2vpn evpn` on a DC-ALPHA Compute Leaf showing two BGW paths.',
        'Shut down one DCI link (`Eth1/51`) on `ALPHA-BGW-01` and confirm `dci-tracking` stays `Up`.',
        'Shut down the second DCI link (`Eth1/52`), verify `Multi-Site State: Down` and route shift to `ALPHA-BGW-02`, then `no shut` and observe `delay-restore`.'
      ]
    },
    interviewQA: [
      { q: 'What is the purpose of `evpn multisite dci-tracking`, and when does it actually deactivate the Multi-Site VIP?', a: 'B1-B2: It monitors DCI uplinks so that if all DCI paths fail, the BGW stops attracting inter-site traffic from local Leafs. Senior Detail: `dci-tracking` maintains `Multi-Site State: Up` as long as at least one tracked DCI interface is `Up`. Only when **all** `dci-tracking` interfaces go `Down` does the BGW bring down its Multi-Site NVE state and withdraw remote routes from local fabric peers. Follow-up: What happens if 1 of 2 DCI links fails? Only local L3 ECMP updates; Multi-Site remains `Up`.', difficulty: 'Foundation' },
      { q: 'Which command verifies which interfaces participate in DCI tracking, and what subtle error often hides there?', a: 'B1-B2: `show nve multisite dci-links` lists every DCI-tracked interface and its Up/Down status. Senior Detail: Engineers frequently forget to add `evpn multisite dci-tracking` to a newly added DCI port-channel or accidentally leave a test/management port in the list. If even one unintended `Up` interface appears in `show nve multisite dci-links`, total DCI isolation will never trigger Multi-Site shutdown. Follow-up: Can you put `dci-tracking` on a Loopback? No, tracking belongs on physical/port-channel DCI links.', difficulty: 'Intermediate' },
      { q: 'Why does `dci-tracking` fail to trigger immediately if a DCI optical transport ring fails two hops away inside the carrier cloud?', a: 'B1-B2: Because `dci-tracking` only watches local link up/down state, not end-to-end carrier path reachability. Senior Detail: When the BGW connects to an ISN PE or carrier demarcation switch, a remote core failure keeps the local fiber interface physically `Up`, so `dci-tracking` stays `Up`. Recovery then depends on BFD (for underlay/eBGP) and BGP EVPN Hold/graceful-restart timers rather than instantaneous NVE link-tracking. Follow-up: How do you speed up detection of indirect DCI failures? Pair `dci-tracking` with aggressive BFD on eBGP underlay/overlay peers.', difficulty: 'Senior' },
      { q: 'During a DCI recovery test, why does NX-OS wait for `delay-restore` even after `show nve multisite dci-links` shows interfaces Up?', a: 'B1-B2: `delay-restore` gives IGP and BGP time to sync routes before the BGW accepts VXLAN traffic again. Senior Detail: When a DCI link comes up physically, underlay OSPF/BGP and eBGP EVPN need seconds to re-establish and receive full remote Type-2/Type-3/Type-5 tables. If `Lo100` VIP advertised and accepted traffic immediately, `ALPHA-BGW-01` would blackhole packets for unlearned remote MAC/IPs; `delay-restore` (300s default, configurable) prevents premature attraction. Follow-up: What risk arises if you tune `delay-restore` too low (e.g., 5 seconds)? Premature traffic attraction before eBGP EVPN convergence causes transient drops.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS VXLAN Configuration Guide 10.4(x)', url: REFS.nxVxlanBook104 },
      { label: 'Cisco Nexus 9000 NX-OS VXLAN Verification Guide 10.4(x)', url: REFS.nxVxlanVerify104 }
    ]
  });

  // =========================================================================
  // 6. ms5d2c-bgw-fabric-tracking
  // =========================================================================
  addTopic(cisco, CAT, SUB_BGW, {
    id: 'ms5d2c-bgw-fabric-tracking',
    title: 'evpn multisite fabric-tracking Internals, Verification (show nve multisite fabric-links) & Split-Brain Prevention',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Understand how `evpn multisite fabric-tracking` protects DC-ALPHA from attracting remote DC-BETA traffic onto a fabric-isolated BGW, preventing site split-brain and silent DCI blackholing.',
    tags: ['fabric-tracking', 'Split-Brain', 'NVE', 'VIP', 'Blackholing', 'NX-OS 10.4'],
    overview: 'While `dci-tracking` protects local Leafs from a DCI-isolated BGW, **`evpn multisite fabric-tracking`** solves the inverse failure: protecting **remote** sites (`DC-BETA`) from a BGW (`ALPHA-BGW-01`) that still has healthy DCI links to `ISN-RS-01/02` but has lost **all** fabric-facing uplinks to `ALPHA-SPINE-01/02`. Without `fabric-tracking`, `ALPHA-BGW-01` would continue advertising Anycast VIP `10.100.100.1/32` into the ISN, attracting 50% of DC-BETA-to-DC-ALPHA flows only to drop every packet because it cannot reach DC-ALPHA Compute Leafs. `fabric-tracking` suppresses the Anycast VIP and tears down Multi-Site state the instant all fabric uplinks fail.',
    keyConcepts: [
      {
        term: 'Purpose: Preventing Remote-to-Local Blackholing & Split-Brain',
        detail: 'When `ALPHA-BGW-01` loses every link to `ALPHA-SPINE-01/02`, it becomes an island attached only to the ISN. `fabric-tracking` brings down the Multi-Site border-gateway NVE state and triggers withdrawal/suppression of `10.100.100.1/32` (VIP) and re-originated EVPN routes from `ALPHA-BGW-01`, so `DC-BETA` routes exclusively through `ALPHA-BGW-02`.'
      },
      {
        term: 'Configuration Prerequisites & Scope',
        detail: 'Apply `evpn multisite fabric-tracking` on **all** routed L3 interfaces (or L3 port-channels) connecting the BGW to local fabric Spines (`ALPHA-SPINE-01/02`). Never apply `fabric-tracking` to DCI uplinks, management ports, or vPC peer-links.'
      },
      {
        term: 'Control-Plane & Data-Plane Mechanics',
        detail: 'As long as at least one `fabric-tracking` interface is `Up`, `ALPHA-BGW-01` keeps Multi-Site `Up` and forwards via surviving Spine links. When the **last** `fabric-tracking` interface goes `Down`, NX-OS suspends Multi-Site NVE forwarding, withdraws `Lo100` (VIP) from the DCI routing plane (via tracked VIP interface/route behavior), and withdraws remote-facing EVPN advertisements.'
      },
      {
        term: 'Symmetric Protection with dci-advertise-pip & Delay-Restore',
        detail: 'If `dci-advertise-pip` is enabled, `fabric-tracking` shutdown also stops re-origination via `Lo1` (`10.100.1.201`) so `BETA-BGW-01/02` shift cleanly to `10.100.1.202` (`ALPHA-BGW-02`). Upon fabric link recovery, `delay-restore` holds Multi-Site down until local IGP and iBGP EVPN re-sync with `ALPHA-SPINE-01/02`.'
      }
    ],
    architectureDetails: [
      {
        term: 'Fabric Isolation Scenario & Split-Brain Prevention',
        title: 'Fabric Isolation Scenario & Split-Brain Prevention',
        detail: 'Failure & Isolation Flow:\n```\n  [ALPHA-SPINE-01]   [ALPHA-SPINE-02]\n         X  (cut)         X  (cut)         <-- All fabric-tracking links DOWN on ALPHA-BGW-01\n      [ALPHA-BGW-01]    [ALPHA-BGW-02]\n         | (DCI Up)        | (DCI Up)\n         +-----[ISN-RS-01/02]-----+\n                    |\n             [BETA-BGW-01/02]\n  * With fabric-tracking: ALPHA-BGW-01 withdraws Lo100 VIP & EVPN routes -> 100% traffic uses ALPHA-BGW-02\n  * Without fabric-tracking: ISN ECMP sends 50% of DC-BETA flows to isolated ALPHA-BGW-01 -> 50% BLACKHOLE\n```'
      },
      {
        term: 'Verification, Limitations & Partial Spine Reachability',
        title: 'Verification, Limitations & Partial Spine Reachability',
        detail: 'Verify with `show nve multisite fabric-links`, `show nve interface nve1 detail`, and `show ip route 10.100.100.1/32` on `ISN-RS-01`. Limitation: Like `dci-tracking`, `fabric-tracking` only fires when **all** tracked fabric uplinks go physically `Down`. If `ALPHA-BGW-01` loses iBGP EVPN to Spine RRs (or faces a broken Spine-to-Leaf link) while `Eth1/49` stays physically `Up`, `fabric-tracking` stays `Up` and BGP EVPN withdrawal/RIB state must handle partial reachability.'
      },
      {
        term: 'Precondition & Risk Warning',
        title: 'Precondition & Risk Warning',
        detail: 'Verify that `Loopback100` (VIP) is tracked/withdrawn properly by the DCI underlay routing configuration when `fabric-tracking` trips (note: never advertise `10.100.100.1/32` via a static `network` statement on a loopback that remains unconditionally `Up` if your NX-OS release relies on interface state vs BGP withdrawal—check `show ip bgp` on `ISN-RS-01` during lab testing!). Also never omit `fabric-tracking` on a new Spine uplink added during capacity expansion.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Capture `checkpoint pre-fabric-tracking` before adding or editing `evpn multisite fabric-tracking` across Spine uplinks. If a Spine interface is misconfigured and prematurely drops Multi-Site state, revert the interface config or execute `rollback running-config checkpoint pre-fabric-tracking`, then confirm `show nve multisite fabric-links` shows all Spine uplinks `Up`.'
      }
    ],
    cliConfigs: [
      {
        title: 'Configure Fabric-Tracking on Spine Uplinks of ALPHA-BGW-01 (Simulated evidence)',
        label: 'Configure Fabric-Tracking on Spine Uplinks of ALPHA-BGW-01 (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 93180YC-FX3) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
interface Ethernet1/49
  description Fabric-Uplink-to-ALPHA-SPINE-01
  no switchport
  mtu 9216
  ip address 10.100.254.1/30
  ip router ospf UNDERLAY area 0.0.0.0
  ip ospf network point-to-point
  evpn multisite fabric-tracking
  no shutdown
!
interface Ethernet1/50
  description Fabric-Uplink-to-ALPHA-SPINE-02
  no switchport
  mtu 9216
  ip address 10.100.254.5/30
  ip router ospf UNDERLAY area 0.0.0.0
  ip ospf network point-to-point
  evpn multisite fabric-tracking
  no shutdown`
      },
      {
        title: 'Verify Fabric-Tracking Links, NVE Multi-Site State & VIP Withdrawal (Simulated evidence)',
        label: 'Verify Fabric-Tracking Links, NVE Multi-Site State & VIP Withdrawal (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 93180YC-FX3) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show nve multisite fabric-links
! Expected excerpt (healthy):
!   Interface       State
!   Ethernet1/49    Up
!   Ethernet1/50    Up
show nve interface nve1 detail | include Multi-Site|Source|State
show ip interface loopback100 | include protocol|state
! On ISN-RS-01 during total fabric loss on ALPHA-BGW-01:
! show bgp ipv4 unicast 10.100.100.1/32 -> path via ALPHA-BGW-01 withdrawn`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show nve multisite fabric-links` lists both Spine uplinks (`Eth1/49`, `Eth1/50`) as `Up`; shutting down both links brings Multi-Site down on `ALPHA-BGW-01`, suppresses `Lo100` VIP attraction from the ISN, and shifts 100% of inter-site traffic to `ALPHA-BGW-02`.',
    comparisonTable: {
      title: 'dci-tracking vs fabric-tracking Operational Roles',
      headers: ['Dimension', 'evpn multisite dci-tracking', 'evpn multisite fabric-tracking'],
      rows: [
        ['Monitored Interfaces', 'Northbound DCI links toward ISN', 'Southbound fabric links toward local Spines'],
        ['Failure Trigger', 'ALL DCI-tracked links Down', 'ALL fabric-tracked links Down'],
        ['Problem Prevented', 'Local Leafs blackholing traffic on DCI-orphaned BGW', 'Remote sites blackholing traffic on fabric-orphaned BGW'],
        ['Verification Command', '`show nve multisite dci-links`', '`show nve multisite fabric-links`'],
        ['Recovery Gate', 'Multi-Site `delay-restore` timer', 'Multi-Site `delay-restore` timer']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Cutting both Spine uplinks on ALPHA-BGW-01 causes 50% packet loss from DC-BETA to DC-ALPHA',
        causes: [
          'Spine uplinks (`Eth1/49-50`) lack `evpn multisite fabric-tracking`, so `ALPHA-BGW-01` keeps `Lo100` (`10.100.100.1/32`) advertised to `ISN-RS-01/02`.',
          'ISN ECMP continues sending half of DC-BETA-to-DC-ALPHA VXLAN packets to isolated `ALPHA-BGW-01`.'
        ],
        resolution: [
          'Configure `evpn multisite fabric-tracking` on all Spine-facing uplinks (`Eth1/49`, `Eth1/50`) on both `ALPHA-BGW-01` and `ALPHA-BGW-02`.',
          'Test by confirming `show nve multisite fabric-links` accurately reflects Spine link status.'
        ]
      },
      {
        symptom: 'ALPHA-BGW-01 drops Multi-Site state during maintenance of Eth1/49 even though Eth1/50 to ALPHA-SPINE-02 is Up',
        causes: [
          '`Eth1/50` was omitted from `evpn multisite fabric-tracking` configuration, so NX-OS tracks only `Eth1/49`.',
          'When `Eth1/49` goes `Down`, NX-OS sees zero remaining `fabric-tracking` interfaces `Up` and triggers full Multi-Site withdrawal.'
        ],
        resolution: [
          'Run `show nve multisite fabric-links` and add `evpn multisite fabric-tracking` to `Eth1/50` immediately.',
          'Wait for `delay-restore` (or verify convergence) and confirm both uplinks appear as `Up`.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Fabric-Tracking Split-Brain Prevention Test',
      objectives: [
        'Validate `show nve multisite fabric-links` accurately tracks all Spine uplinks',
        'Verify VIP `10.100.100.1/32` withdrawal from `ISN-RS-01` when all fabric links fail'
      ],
      steps: [
        'Inspect `show nve multisite fabric-links` on `ALPHA-BGW-01` and confirm both `Eth1/49` and `Eth1/50` are `Up`.',
        'Admin-shut `Eth1/49` only; verify `ALPHA-BGW-01` keeps Multi-Site `Up` and reroutes locally over `Eth1/50`.',
        'Admin-shut `Eth1/50` as well; verify Multi-Site goes `Down`, `ISN-RS-01` removes `ALPHA-BGW-01` next-hop for `10.100.100.1/32`, and traffic flows cleanly via `ALPHA-BGW-02`.'
      ]
    },
    interviewQA: [
      { q: 'What failure scenario does `evpn multisite fabric-tracking` protect against?', a: 'B1-B2: It stops a BGW that lost all connections to its own local fabric from still receiving traffic from remote data centers. Senior Detail: If `ALPHA-BGW-01` loses every uplink to `ALPHA-SPINE-01/02` while its DCI links remain `Up`, `fabric-tracking` brings down Multi-Site NVE state and withdraws `Lo100` (`10.100.100.1/32`) and EVPN routes toward the ISN, forcing DC-BETA to send 100% of traffic via `ALPHA-BGW-02`. Follow-up: What happens if you forget `fabric-tracking`? DC-BETA traffic hashes 50% into a blackhole on the fabric-isolated BGW.', difficulty: 'Foundation' },
      { q: 'What happens if you configure `evpn multisite fabric-tracking` on only ONE of two Spine uplinks on ALPHA-BGW-01?', a: 'B1-B2: Taking down that single tracked uplink makes NX-OS think the whole fabric is disconnected, even though the second uplink is fine. Senior Detail: NX-OS calculates Multi-Site fabric liveness strictly across interfaces listed in `show nve multisite fabric-links`. Omitting `Eth1/50` causes maintenance on `Eth1/49` to falsely trigger total fabric-isolation withdrawal, unnecessarily dropping half of DCI capacity and starting a 300-second `delay-restore` wait. Follow-up: Which command catches that mistake in seconds? `show nve multisite fabric-links`.', difficulty: 'Intermediate' },
      { q: 'Why do we say `fabric-tracking` is necessary for split-brain prevention in Multi-Site designs?', a: 'B1-B2: Without it, two halves of a broken site—one reachable only via DCI, one reachable internally—can cause routing loops or silent packet drops. Senior Detail: If a site splits internally or a BGW loses local Spine reachability while maintaining DCI eBGP, that orphaned BGW still looks healthy to `ISN-RS-01/02`. It keeps claiming ownership of `site-id 100` routes and DF elections, splitting inter-site reachability and dropping packets destined for local Compute Leafs. `fabric-tracking` forces deterministic withdrawal of the orphaned node. Follow-up: Does `fabric-tracking` detect if the Spine loses links to Compute Leafs? No, it detects only local BGW-to-Spine link state.', difficulty: 'Senior' },
      { q: 'If `ALPHA-BGW-01` loses both Spine links and then `Eth1/49` recovers 10 seconds later, why should traffic NOT return to `ALPHA-BGW-01` immediately?', a: 'B1-B2: The local OSPF/IS-IS and iBGP EVPN sessions to the Spines need time to rebuild before `ALPHA-BGW-01` can forward packets. Senior Detail: Physical link up precedes IGP adjacency, local VTEP route installation, and iBGP EVPN MAC/IP table download from `ALPHA-SPINE-01/02`. Without `delay-restore`, `ALPHA-BGW-01` would re-advertise `Lo100` to the ISN while its local RIB/EVPN table is still empty, creating a transient recovery blackhole. Follow-up: How can you verify `delay-restore` is active? Check `show nve interface nve1 detail`.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS VXLAN Configuration Guide 10.4(x)', url: REFS.nxVxlanBook104 },
      { label: 'Cisco Nexus 9000 NX-OS Troubleshooting Guide 10.4(x)', url: REFS.nxTshoot104 }
    ]
  });

  // =========================================================================
  // 7. ms5d2c-bgw-reorigination-nexthop
  // =========================================================================
  addTopic(cisco, CAT, SUB_BGW, {
    id: 'ms5d2c-bgw-reorigination-nexthop',
    title: 'EVPN Route Re-Origination, Designated Forwarder for Multi-Site BUM & Next-Hop Treatment Across Sites',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Trace EVPN Route-Type 2, 3, and 5 re-origination across BGWs, Dual-RD behavior, Route-Target preservation, Next-Hop rewriting, and Multi-Site Designated Forwarder (DF) election for BUM replication.',
    tags: ['Re-Origination', 'Designated Forwarder', 'BUM', 'Dual-RD', 'Route-Type 2/3/5', 'Next-Hop'],
    overview: 'A Multi-Site Border Gateway is not a passive BGP Route Reflector—it **terminates and re-originates** EVPN routes at the site boundary. When a Compute Leaf in `DC-ALPHA` originates an EVPN Type-2 MAC/IP route for VM `10.10.100.51` with Next-Hop = local Leaf VTEP, `ALPHA-BGW-01` and `ALPHA-BGW-02` import that route, allocate a Multi-Site Route Distinguisher (Dual-RD), **rewrite the BGP Next-Hop** to Anycast VIP `10.100.100.1` (or PIP if `dci-advertise-pip`), regenerate the Router-MAC extended community to the BGW\'s own RMAC, and advertise the re-originated NLRI to `ISN-RS-01/02`. Simultaneously, BGWs run **Designated Forwarder (DF)** election per L2VNI so exactly **one** BGW per site forwards inter-site BUM traffic, eliminating duplicate flooding.',
    keyConcepts: [
      {
        term: 'Route Re-Origination & Next-Hop / Router-MAC Rewrite',
        detail: 'Compute Leaf VTEPs in `DC-BETA` never need underlay routes to Compute Leaf VTEPs in `DC-ALPHA`. `ALPHA-BGW-01` rewrites Next-Hop to `10.100.100.1` (VIP) and RMAC to `ALPHA-BGW` system MAC; `BETA-BGW-01` then imports that route over DCI and re-originates it inward toward `DC-BETA` Leafs with Next-Hop `10.200.1.201` (or `10.200.100.1` / PIP depending on ingress BGW model).'
      },
      {
        term: 'Dual-RD Support & Asymmetric VNI / Route-Target Handling',
        detail: 'In NX-OS 10.4(x), **Dual-RD** is enabled automatically for Multi-Site on supported platforms so a BGW maintains a local RD and a Multi-Site RD (`site-id:VNI` or unique per-BGW RD), preventing path-hiding at `ISN-RS-01/02` and avoiding RD collisions. Route-Targets (`route-target both auto` or explicit `ASN:VNI`) must match across sites (or use `import`/`export` mapping for asymmetric VNIs).'
      },
      {
        term: 'Multi-Site Designated Forwarder (DF) Election for BUM',
        detail: 'For every stretched L2VNI (e.g., `30100`, `30101`), BGWs within `site-id 100` elect a single **Multi-Site DF** (via BGP/EVPN Multi-Site ESM or DF state exchange). Only the elected DF encapsulates local fabric BUM (ARP, unknown unicast, broadcast) onto the DCI toward remote sites and accepts/forwards DCI BUM into the local fabric, preventing duplicate BUM loops.'
      },
      {
        term: 'Control-Plane State, Failure & Conditional Limitations',
        detail: 'If the DF BGW (`ALPHA-BGW-01`) loses DCI or fabric connectivity, `ALPHA-BGW-02` takes over DF ownership for the affected L2VNIs once Multi-Site peer state updates. Limitation: When `route-target both auto` is used with **different** BGP ASNs (`65100` in DC-ALPHA vs `65200` in DC-BETA), auto-generated RTs (`65100:30100` vs `65200:30100`) do **not** match! Different-ASN Multi-Site requires `route-target both auto evpn`? No—wait: auto RT in EVPN uses `ASN:VNI`, so across different ASNs you must configure matching explicit RTs (e.g., `65099:30100` or `1000:30100`) on both sites!'
      }
    ],
    architectureDetails: [
      {
        term: 'End-to-End EVPN Re-Origination & Next-Hop Chain',
        title: 'End-to-End EVPN Re-Origination & Next-Hop Chain',
        detail: 'Multi-Hop Next-Hop & Encapsulation Rewrite:\n```\n  [ALPHA-LEAF-01] ---(iBGP: NH=10.100.1.11, RMAC=Leaf1)---> [ALPHA-BGW-01/02]\n                                                                   | (Re-originate: NH=10.100.100.1, RMAC=BGW-A)\n                                                                   v\n                                                            [ISN-RS-01/02]\n                                                                   | (eBGP reflect: NH=10.100.100.1 unchanged)\n                                                                   v\n  [BETA-LEAF-01]  <--(iBGP: NH=10.200.1.201, RMAC=BGW-B)-- [BETA-BGW-01/02]\n  * Data Plane: Leaf-A -> BGW-A PIP -> BGW-B VIP -> BGW-B PIP -> Leaf-B\n```'
      },
      {
        term: 'DF Election, ARP Suppression & Limitations',
        title: 'DF Election, ARP Suppression & Conditional Boundaries',
        detail: 'When `arp-suppression` is enabled on local Leafs, known MAC/IPs are answered locally without crossing DCI; only initial unknown-unicast/broadcast or non-suppressed ARP enters the DF BGW (`ALPHA-BGW-01`). Under NX-OS 10.4(x), DF election per L2VNI balances across `ALPHA-BGW-01` and `ALPHA-BGW-02` (e.g., odd vs even VNIs or hash), though exact modulo/HRW DF assignment and `dual-rd` memory behavior depend on NX-OS release and `no rd dual` overrides.'
      },
      {
        term: 'Precondition & Risk Warning',
        title: 'Precondition & Risk Warning',
        detail: 'Never deploy `route-target both auto` without checking whether `DC-ALPHA` (`65100`) and `DC-BETA` (`65200`) use different BGP ASNs. Using `auto` RTs with distinct ASNs silently drops all inter-site EVPN routes at import because `65100:30100 != 65200:30100`. Also confirm `ISN-RS-01/02` keep `next-hop-unchanged` on eBGP EVPN so `ISN-RS` never inserts itself into the VXLAN data path.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Before altering Route-Targets, Dual-RD settings, or `rewrite-evpn-rt-asn` policies across BGWs, save `checkpoint pre-reorigination-policy` and test with one non-production VRF/L2VNI (`30199`). Roll back any unexpected route churn or BUM duplication via `rollback running-config checkpoint pre-reorigination-policy`.'
      }
    ],
    cliConfigs: [
      {
        title: 'Explicit Cross-ASN Route-Targets & ISN-RS Next-Hop-Unchanged Config (Simulated evidence)',
        label: 'Explicit Cross-ASN Route-Targets & ISN-RS Next-Hop-Unchanged Config (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (ALPHA-BGW-01 & ISN-RS-01) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! On ALPHA-BGW-01 (ASN 65100) and BETA-BGW-01 (ASN 65200): shared explicit RT
evpn
  vni 30100 l2
    rd auto
    route-target import 65099:30100
    route-target export 65099:30100
!
vrf context EF_PROD
  vni 50100
  rd auto
  address-family ipv4 unicast
    route-target both 65099:50100
    route-target both 65099:50100 evpn
!
! On ISN-RS-01 (ASN 65099): preserve BGW Next-Hop across eBGP EVPN
router bgp 65099
  address-family l2vpn evpn
    retain route-target all
  neighbor 10.100.0.201
    remote-as 65100
    ebgp-multihop 5
    update-source loopback0
    address-family l2vpn evpn
      send-community
      send-community extended
      next-hop-unchanged`
      },
      {
        title: 'Verify Route Re-Origination, Dual-RD & Multi-Site DF Ownership (Simulated evidence)',
        label: 'Verify Route Re-Origination, Dual-RD & Multi-Site DF Ownership (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 93180YC-FX3) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show bgp l2vpn evpn vni 30100 | include Route|10.100.100.1|10.200.100.1|RT
show nve vni 30100 detail
! Expected excerpt:
!   VNI: 30100, State: Up, Mode: CP, Type: L2 [100]
!   Multi-Site DF: Yes (on elected BGW) / No (on non-DF BGW)
show evpn multisite dci-links
show nve multisite border-gateway detail`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show bgp l2vpn evpn vni 30100` confirms re-originated DC-BETA routes carry Next-Hop `10.200.100.1` (preserved by `ISN-RS-01` `next-hop-unchanged`) and matching `RT:65099:30100`, while `show nve vni 30100 detail` shows exactly one DC-ALPHA BGW elected as `Multi-Site DF: Yes`.',
    comparisonTable: {
      title: 'BGW Re-Origination Attribute Transformation (DC-ALPHA -> ISN -> DC-BETA)',
      headers: ['EVPN Attribute', 'ALPHA-LEAF -> ALPHA-BGW (iBGP)', 'ALPHA-BGW -> ISN-RS (eBGP)', 'BETA-BGW -> BETA-LEAF (iBGP)'],
      rows: [
        ['BGP Next-Hop', 'Local Leaf VTEP (`10.100.1.11`)', 'ALPHA VIP (`10.100.100.1`) or PIP', 'BETA BGW PIP (`10.200.1.201`)'],
        ['Router-MAC (Type-2/5)', 'ALPHA-LEAF-01 RMAC', 'ALPHA-BGW RMAC', 'BETA-BGW RMAC'],
        ['Route Distinguisher', 'Local Leaf RD', 'Dual-RD / BGW Multi-Site RD', 'BETA-BGW Local RD'],
        ['VXLAN Encap Path', 'Leaf-01 -> BGW-01/02 PIP', 'ALPHA VIP -> BETA VIP', 'BETA-BGW PIP -> Leaf-02'],
        ['Route-Target', 'Site-matching RT (`65099:30100`)', 'Preserved (`retain route-target all` on RS)', 'Matched & imported into VNI/VRF']
      ]
    },
    troubleshooting: [
      {
        symptom: 'ISN-RS-01 receives EVPN Type-2/5 routes from ALPHA-BGW-01, but BETA-BGW-01 tries to encapsulate VXLAN to ISN-RS-01 IP (10.99.0.11)',
        causes: [
          '`ISN-RS-01` lacks `next-hop-unchanged` under `address-family l2vpn evpn` for its eBGP neighbors, so standard eBGP overwrites Next-Hop to `10.99.0.11`.',
          '`ISN-RS-01` has no `interface nve1` and silently drops all incoming VXLAN UDP/4789 packets.'
        ],
        resolution: [
          'Add `next-hop-unchanged` under `address-family l2vpn evpn` for every BGW neighbor on `ISN-RS-01` and `ISN-RS-02`.',
          'Run `clear bgp l2vpn evpn * soft in` and confirm Next-Hop returns to `10.100.100.1`.'
        ]
      },
      {
        symptom: 'BUM traffic for VLAN 100 (L2VNI 30100) never crosses from DC-ALPHA to DC-BETA, or duplicates continuously',
        causes: [
          'All BGWs in `DC-ALPHA` think `Multi-Site DF: No` (due to missing Type-3/BUM peering or mismatched site-id) or both think `Yes` (due to different `site-id` values, e.g., `100` vs `101`).',
          'Missing `split-horizon per-site` when using multicast DCI underlay.'
        ],
        resolution: [
          'Verify identical `evpn multisite border-gateway 100` across `ALPHA-BGW-01` and `ALPHA-BGW-02`.',
          'Check `show nve vni 30100 detail` on both BGWs to verify single DF ownership and confirm `split-horizon per-site`.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Tracing EVPN Next-Hop Rewrites & DF Election Across Sites',
      objectives: [
        'Track the exact BGP Next-Hop and Router-MAC transformation from `ALPHA-LEAF-01` to `BETA-LEAF-01`',
        'Verify single Multi-Site DF ownership per L2VNI across `ALPHA-BGW-01/02`'
      ],
      steps: [
        'Inspect `show bgp l2vpn evpn` for a test host `10.10.100.51/32` at four hops: `ALPHA-LEAF-01`, `ALPHA-BGW-01`, `ISN-RS-01`, and `BETA-BGW-01`.',
        'Confirm `ISN-RS-01` preserves Next-Hop `10.100.100.1` without rewriting to `10.99.0.11`.',
        'Check `show nve vni 30100 detail` and `show nve vni 30101 detail` on both DC-ALPHA BGWs to confirm DF distribution.'
      ]
    },
    interviewQA: [
      { q: 'Why must a Multi-Site Border Gateway rewrite the BGP Next-Hop and Router-MAC when re-originating EVPN routes?', a: 'B1-B2: So remote data centers only need to reach the BGW VIP instead of knowing every single compute switch IP inside the other data center. Senior Detail: Rewriting Next-Hop to `10.100.100.1` (VIP) and RMAC to the BGW\'s own MAC decouples `DC-ALPHA` and `DC-BETA` underlay topologies completely. `BETA-LEAF-01` encapsulates traffic only to `BETA-BGW`, which re-encapsulates to `ALPHA-BGW` VIP, which then re-encapsulates to `ALPHA-LEAF-01`. Follow-up: What breaks if `ISN-RS-01` forgets `next-hop-unchanged`? `BETA-BGW` tries to send VXLAN traffic to the Route Server IP (`10.99.0.11`), dropping all traffic.', difficulty: 'Foundation' },
      { q: 'What is the role of the Multi-Site Designated Forwarder (DF) across Anycast BGWs?', a: 'B1-B2: It picks only one BGW per site to send and receive broadcast/unknown-unicast traffic across the DCI so packets are not duplicated. Senior Detail: For each L2VNI (`30100`, `30101`), BGWs sharing the same `site-id` run DF election. Only the DF BGW forwards intra-site BUM frames out over the DCI and imports DCI BUM frames into the local fabric, while non-DF BGWs drop cross-boundary BUM for that L2VNI. Follow-up: Does DF election affect known unicast traffic? No—known unicast uses ECMP across all healthy BGWs.', difficulty: 'Intermediate' },
      { q: 'Why does `route-target both auto` break EVPN Multi-Site when DC-ALPHA uses ASN 65100 and DC-BETA uses ASN 65200?', a: 'B1-B2: Auto Route-Targets embed the local BGP ASN, so two sites with different ASNs generate mismatched Route-Targets and drop each other\'s routes. Senior Detail: NX-OS `route-target both auto` computes `ASN:VNI` (`65100:30100` in ALPHA vs `65200:30100` in BETA). When `BETA-BGW-01` receives `65100:30100`, it discards the route because it imports `65200:30100`. You must configure matching explicit RTs (e.g., `65099:30100`) on both sites or use `rewrite-evpn-rt-asn` (if supported/desired) with matching policies. Follow-up: Does `retain route-target all` on `ISN-RS-01` fix mismatched site RTs? No, it only stops the RS from discarding routes before reflecting them.', difficulty: 'Senior' },
      { q: 'How does Dual-RD in NX-OS 10.4(x) prevent route reflection path-hiding and RD collisions on Multi-Site BGWs?', a: 'B1-B2: Dual-RD maintains separate local and Multi-Site RDs so routes from two BGWs do not overwrite each other at the Route Server. Senior Detail: A BGW receives a local route with Leaf RD and re-originates it toward DCI with a Multi-Site RD. If both `ALPHA-BGW-01` and `ALPHA-BGW-02` used identical RDs, `ISN-RS-01` would treat them as competing paths for the same NLRI and reflect only one bestpath (breaking `dci-advertise-pip` ECMP). Dual-RD/per-BGW RD ensures unique NLRIs across BGWs while local RD keeps internal fabric state clean. Follow-up: When might an architect disable `rd dual`? Only under verified TCAM/memory constraints on specific hardware/designs after testing path diversity impact.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS VXLAN BGP EVPN Configuration Guide 10.4(x)', url: REFS.nxVxlanEvpn104 },
      { label: 'RFC 8365: A Network Virtualization Overlay Solution Using EVPN', url: REFS.rfc8365 }
    ]
  });

  // =========================================================================
  // 8. ms5d2c-bgw-dci-link-failures
  // =========================================================================
  addTopic(cisco, CAT, SUB_BGW, {
    id: 'ms5d2c-bgw-dci-link-failures',
    title: 'Single DCI Link Degradation vs Complete DCI Path Loss on Anycast BGWs',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Differentiate single DCI uplink brownouts/failures from complete DCI isolation on ALPHA-BGW-01, tracing ECMP rehashing, BFD convergence, dci-tracking withdrawal, and DF failover.',
    tags: ['DCI Failure', 'Link Degradation', 'ECMP', 'BFD', 'Failover', 'DF Re-election'],
    overview: 'Not all DCI failures behave identically on an Anycast BGW. A **single DCI link loss** (`Eth1/51` down while `Eth1/52` remains `Up`) is strictly a local Layer 3 underlay ECMP event: `dci-tracking` stays `Up`, VIP `10.100.100.1/32` remains active, and no EVPN Multi-Site withdrawal occurs. By contrast, a **complete DCI path loss** (`Eth1/51` and `Eth1/52` both down) trips `dci-tracking`, shuts down Multi-Site on `ALPHA-BGW-01`, forces DF re-election to `ALPHA-BGW-02`, and triggers eBGP route withdrawal. **Gray degradation** (CRC errors, optical Rx power drops, or MTU blackholes on one DCI link while link-state stays `Up`) is the most dangerous because neither `dci-tracking` nor ECMP drops the degraded link automatically.',
    keyConcepts: [
      {
        term: 'Single DCI Link Loss (Local ECMP Rehash Only)',
        detail: 'When `Eth1/51` drops on `ALPHA-BGW-01` while `Eth1/52` stays healthy, `show nve multisite dci-links` remains operationally `Up`. Underlay OSPF/BGP/BFD removes `Eth1/51` next-hop in sub-second time (hardware ECMP update) without disrupting `ALPHA-BGW-01` EVPN sessions (provided `Lo0` peering routes over `Eth1/52`).'
      },
      {
        term: 'Complete DCI Path Loss on ALPHA-BGW-01 (Full Failover)',
        detail: 'When both `Eth1/51` and `Eth1/52` fail, `dci-tracking` brings down Multi-Site state on `ALPHA-BGW-01`. Local Leafs immediately withdraw `ALPHA-BGW-01` remote EVPN paths and hash 100% of inter-site unicast onto `ALPHA-BGW-02`; simultaneously `ALPHA-BGW-02` assumes DF ownership for all L2VNIs (`30100`, `30101`).'
      },
      {
        term: 'Silent DCI Degradation (CRC, Optical Flaps, Unidirectional Drops)',
        detail: 'A failing QSFP28 transceiver emitting FCS/CRC errors or suffering 10% packet loss keeps `Eth1/51` physically `Up`. Underlay ECMP keeps hashing 50% of `ALPHA-BGW-01` DCI flows across the dirty link, and `dci-tracking` takes zero action—causing application tail-latency spikes and TCP stalls.'
      },
      {
        term: 'Timer & Platform Dependencies (BFD, Debounce, Hold Timers)',
        detail: 'Exact convergence depends on NX-OS link `debounce` timers (default vs tuned), `bfd interval` aggressiveness on DCI L3 links, eBGP Hold/Keepalive timers toward `ISN-RS-01/02`, and `delay-restore` duration upon link return. Avoid assuming fixed millisecond numbers without validating your specific platform/timer profile.'
      }
    ],
    architectureDetails: [
      {
        term: 'Failure Impact Matrix: Single vs Complete vs Degraded DCI',
        title: 'Failure Impact Matrix: Single vs Complete vs Degraded DCI',
        detail: 'Behavior Across Failure Classes:\n```\n  1) Single DCI Link Down (Eth1/51 X, Eth1/52 OK):  ECMP rehash on BGW-01 | Lo100 UP | DF unchanged\n  2) Total DCI Path Loss (Eth1/51 X, Eth1/52 X):   dci-tracking DOWN     | Lo100 withdrawn | DF -> BGW-02\n  3) Gray CRC / Microburst Loss (Eth1/51 dirty):   ECMP STILL hashes 50% | dci-tracking UP | TCP stalls!\n```'
      },
      {
        term: 'Recovery Sequencing & Operational Risk',
        title: 'Recovery Sequencing, Verification & Limitations',
        detail: 'Recovery from complete DCI path loss is gated by `delay-restore` (default 300s) so `ALPHA-BGW-01` re-establishes eBGP EVPN to `ISN-RS-01/02` and re-populates remote Type-2/Type-3/Type-5 entries before re-entering service. For gray degradation, operators must rely on `show interface ethernet1/51 counters errors`, DOM optical thresholds (`show interface transceiver details`), `link-flap` / EEM / NDFC anomaly detection, and `bfd echo` or aggressive BFD timeouts—or administratively `shutdown` the degraded link so ECMP cleanly evacuates it.'
      },
      {
        term: 'Precondition & Risk Warning',
        title: 'Precondition & Risk Warning',
        detail: 'Before administratively shutting down a suspected dirty DCI link (`Eth1/51`) on `ALPHA-BGW-01`, verify `show nve multisite dci-links` confirms at least one healthy alternate DCI interface (`Eth1/52`) is `Up` with established underlay routing (`ping 10.99.0.11 source loopback0`). Shutting down the sole active DCI link triggers full Multi-Site withdrawal and a `delay-restore` timer penalty upon re-enable.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'When isolating a degraded DCI link, apply `graceful-shutdown` (BGP) or `shutdown` on `Eth1/51` only after checking alternate capacity headroom. To restore after optic/patch replacement, clean counters (`clear counters interface Eth1/51`), bring `no shutdown`, inspect DOM Rx/Tx and CRC counters for 5 minutes with traffic drained, and re-admit to ECMP. Roll back any routing policy edits via `checkpoint pre-dci-remediation`.'
      },
        { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Precondition & Risk: verify dual `dci-tracking` paths and >=50% post-failure DCI bandwidth headroom before draining one DCI circuit; a second cut during single-DCI maintenance isolates the entire site.' }
      ],
    cliConfigs: [
      {
        title: 'Harden DCI Underlay with BFD & Optical/Error Monitoring Thresholds (Simulated evidence)',
        label: 'Harden DCI Underlay with BFD & Optical/Error Monitoring Thresholds (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 93180YC-FX3) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
feature bfd
!
interface Ethernet1/51
  description DCI-Uplink-to-ISN-RTR-01
  no switchport
  mtu 9216
  ip address 10.99.1.1/30
  bfd interval 250 min_rx 250 multiplier 3
  evpn multisite dci-tracking
  no shutdown
!
router bgp 65100
  neighbor 10.99.1.2
    remote-as 65099
    bfd
    address-family ipv4 unicast`
      },
      {
        title: 'Diagnose Gray DCI Degradation vs Complete DCI Outage (Simulated evidence)',
        label: 'Diagnose Gray DCI Degradation vs Complete DCI Outage (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 93180YC-FX3) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show interface ethernet1/51 counters errors
show interface ethernet1/51 transceiver details
show bfd neighbors
show nve multisite dci-links
show nve interface nve1 detail | include Multi-Site|Delay
show bgp l2vpn evpn summary`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show interface ethernet1/51 counters errors` exposes rising `FCS-Err` / `Rcv-Err` on a degraded optic even while `show nve multisite dci-links` still reports `Up`; shutting down `Eth1/51` preserves `dci-tracking: Up` via `Eth1/52` while `show bfd neighbors` confirms sub-second path protection.',
    comparisonTable: {
      title: 'DCI Failure Modes & Convergence Mechanisms',
      headers: ['Failure Type', 'dci-tracking Action', 'BFD / BGP Action', 'DF Re-election', 'Mitigation'],
      rows: [
        ['Single DCI Link Hard Down', 'None (`dci-links` stays `Up`)', 'Local ECMP & underlay BFD drop path', 'None (BGW remains active)', 'Ensure >= 2 diverse DCI uplinks per BGW'],
        ['All DCI Links Down on 1 BGW', 'Triggers Multi-Site `Down`', 'Withdraws VIP & EVPN paths to Leafs', 'Shifts to surviving `ALPHA-BGW-02`', 'Wait for `delay-restore` on recovery'],
        ['Gray CRC / Optical Brownout', 'None (link stays physically `Up`)', 'May miss threshold unless BFD drops', 'None (packets drop mid-flight)', 'Monitor DOM/CRC; admin-shut dirty port'],
        ['MTU Mismatch on 1 DCI Link', 'None (link stays `Up`)', 'BGP stays `Up`; jumbo VXLAN drops', 'None', 'Confirm `mtu 9216` end-to-end across ISN']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Inter-site TCP database replication stalls on 50% of flows, while `show nve multisite dci-links` and `show bgp l2vpn evpn summary` are green',
        causes: [
          'One DCI link (`Eth1/51`) has an MTU mismatch (e.g., 1500 on carrier handoff) or dirty optic causing CRC drops on 1500+ byte VXLAN frames.',
          'Small BGP keepalives pass, so `dci-tracking` and BGP stay `Up`, while 50% of ECMP hashes drop jumbo VXLAN packets.'
        ],
        resolution: [
          'Run `ping 10.200.100.1 source loopback100 df-bit packet-size 1600` across each path and inspect `show interface Eth1/51 counters errors` + `transceiver details`.',
          'Administratively `shutdown` the degraded link so ECMP evacuates to healthy `Eth1/52` / `ALPHA-BGW-02` while replacing optics or fixing carrier MTU.'
        ]
      },
      {
        symptom: 'Complete DCI loss on ALPHA-BGW-01 triggers brief BUM blackhole in VLAN 100 before ALPHA-BGW-02 forwards',
        causes: [
          'Multi-Site DF re-election for L2VNI `30100` depends on control-plane detection (`dci-tracking` + BGP/peer sync) across `ALPHA-BGW-01/02`.',
          'Non-aggressive BGP/hold timers or missing fast route withdrawal delayed DF handover.'
        ],
        resolution: [
          'Ensure `evpn multisite dci-tracking` is active on all DCI links and validate `bfd` on underlay/ISN peering.',
          'Verify `show nve vni 30100 detail` shows `ALPHA-BGW-02` cleanly transitioned to `Multi-Site DF: Yes`.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Isolating Gray DCI Link Degradation vs Hard Failure',
      objectives: [
        'Test jumbo DF-bit pings (`1600`+ bytes) across DCI paths to expose MTU/CRC gray failures',
        'Verify single-link vs dual-link shutdown impact on `dci-tracking` and DF ownership'
      ],
      steps: [
        'Run `show interface counters errors` and `ping 10.200.100.1 source loopback100 df-bit packet-size 1600` on `ALPHA-BGW-01`.',
        'Simulate single DCI link loss (`shutdown` on `Eth1/51`); verify `dci-links` remains `Up` and zero DF transition occurs.',
        'Simulate complete DCI loss (`shutdown` on `Eth1/52` too); verify `ALPHA-BGW-02` assumes DF ownership for VNI `30100` and `30101`.'
      ]
    },
    interviewQA: [
      { q: 'Why does losing one of two DCI links on `ALPHA-BGW-01` NOT trigger `dci-tracking` Multi-Site withdrawal?', a: 'B1-B2: Because the second DCI link is still healthy, so `ALPHA-BGW-01` can still reach DC-BETA and just updates local routing. Senior Detail: `evpn multisite dci-tracking` triggers Multi-Site shutdown only when **all** tracked DCI interfaces on that BGW go down. Single-link loss merely removes one underlay next-hop from the local L3 ECMP bundle, keeping `Lo100` VIP and DF roles intact. Follow-up: What must still be verified when one DCI link fails? Remaining DCI bandwidth headroom so traffic does not congest.', difficulty: 'Foundation' },
      { q: 'What makes a gray DCI failure (CRC errors or 1500-byte MTU cap) worse than a hard fiber cut on an Anycast BGW?', a: 'B1-B2: A hard cut removes the bad path immediately, while a gray failure leaves the link Up so ECMP keeps sending packets into it. Senior Detail: Small BGP keepalives and OSPF Hellos pass easily across an MTU-capped or 5%-drop link, keeping `dci-tracking` and BGP `Up`. ECMP continues hashing ~50% of VXLAN-encapsulated flows onto the broken path, causing severe application TCP retransmissions until an engineer manually shuts down the port. Follow-up: Which CLI test catches an MTU gray failure fastest? `ping <remote-VIP> source loopback100 df-bit packet-size 1600` (or `9000`).', difficulty: 'Intermediate' },
      { q: 'When `ALPHA-BGW-01` loses all DCI links simultaneously, what sequence shifts both unicast and BUM traffic to `ALPHA-BGW-02`?', a: 'B1-B2: `dci-tracking` shuts down Multi-Site on `ALPHA-BGW-01`, local Leafs move unicast to `ALPHA-BGW-02`, and `ALPHA-BGW-02` takes over BUM DF. Senior Detail: Total `dci-tracking` failure tears down Multi-Site NVE state on `ALPHA-BGW-01`, withdrawing remote EVPN routes from local Spines/Leafs (moving unicast to `ALPHA-BGW-02`) and withdrawing `Lo100` / Multi-Site peer presence toward `ALPHA-BGW-02` and `ISN-RS-01/02`, prompting `ALPHA-BGW-02` to take DF ownership for all stretched L2VNIs. Follow-up: Which timer delays return of traffic when `ALPHA-BGW-01` links recover? Multi-Site `delay-restore`.', difficulty: 'Senior' },
      { q: 'Can you state a fixed millisecond failover guarantee across all NX-OS 10.4(x) Anycast BGW deployments for indirect DCI outages?', a: 'B1-B2: No—exact failover times depend on hardware platform, BFD/BGP timers, and whether the failure is direct link-down or indirect. Senior Detail: Direct local link cuts rely on physical `debounce` + hardware ECMP reprogramming or `dci-tracking`, whereas indirect upstream ISN failures wait on BFD timers (`bfd interval * multiplier`) and BGP EVPN route withdrawal/convergence across `ISN-RS-01/02` and local Spines. State conditional bounds tied to validated timers rather than inventing universal millisecond SLAs. Follow-up: What single tool most improves indirect DCI detection? BFD on DCI underlay and eBGP sessions.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS Troubleshooting Guide 10.4(x)', url: REFS.nxTshoot104 },
      { label: 'Cisco Nexus 9000 NX-OS VXLAN Verification Guide 10.4(x)', url: REFS.nxVxlanVerify104 }
    ]
  });

  // =========================================================================
  // 9. ms5d2c-bgw-fabric-isolation-bgw-loss
  // =========================================================================
  addTopic(cisco, CAT, SUB_BGW, {
    id: 'ms5d2c-bgw-fabric-isolation-bgw-loss',
    title: 'Fabric-Facing Isolation, Single BGW Outage & Dual BGW Site-Isolation Recovery Sequencing',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Analyze single BGW chassis loss, total fabric-link isolation on one BGW, and catastrophic dual-BGW isolation of DC-ALPHA, defining strict recovery sequencing to prevent premature traffic blackholing.',
    tags: ['BGW Outage', 'Site Isolation', 'Recovery Sequencing', 'Delay-Restore', 'Failover', 'NX-OS 10.4'],
    overview: 'Resilient Multi-Site operations require understanding three escalated outage tiers: (1) **Fabric-facing isolation** of `ALPHA-BGW-01` (all Spine uplinks down, DCI still up), (2) **Complete node loss** of `ALPHA-BGW-01` (power/supervisor crash), and (3) **Dual-BGW site isolation** (both `ALPHA-BGW-01` and `ALPHA-BGW-02` lose DCI or fabric connectivity, severing `DC-ALPHA` from `DC-BETA`). While single-BGW loss leaves `ALPHA-BGW-02` carrying 100% of inter-site unicast and DF BUM traffic, **dual-BGW isolation** creates an active-active split between sites—meaning strict **recovery sequencing** (IGP -> iBGP EVPN -> eBGP EVPN -> `delay-restore` expiry -> DF stabilization) is critical when links return.',
    keyConcepts: [
      {
        term: 'Single BGW Node Outage vs Fabric-Only Isolation',
        detail: 'On a full power/supervisor loss of `ALPHA-BGW-01`, both fabric and DCI links drop immediately; `ALPHA-SPINE-01/02` and `ISN-RS-01/02` remove `ALPHA-BGW-01` via IGP/BFD/interface down, and `ALPHA-BGW-02` handles 100% of `Lo100` (`10.100.100.1`) traffic and DF BUM. On fabric-only isolation, `evpn multisite fabric-tracking` enforces the exact same withdrawal toward the ISN.'
      },
      {
        term: 'Dual-BGW Site Isolation Behavior (DC-ALPHA Severed)',
        detail: 'If both `ALPHA-BGW-01` and `ALPHA-BGW-02` lose DCI (or both lose all fabric links), `DC-ALPHA` continues operating normally **internally** (`10.10.100.0/24` stays up inside DC-ALPHA), while `DC-BETA` continues operating internally. Any stretched cluster spanning ALPHA and BETA loses cross-site heartbeat, risking application-layer split-brain if no witness exists in a 3rd site.'
      },
      {
        term: 'Deterministic Recovery Sequencing Upon Dual-BGW Restoration',
        detail: 'When `DC-ALPHA` reconnects, underlay IGP/BGP (`Lo0`, `Lo1`, `Lo100`) converges first, followed by iBGP EVPN sync with `ALPHA-SPINE-01/02` and eBGP EVPN sync with `ISN-RS-01/02`. Multi-Site `delay-restore` (e.g., 180–300s) intentionally delays NVE Multi-Site re-activation on `ALPHA-BGW-01/02` until both planes settle, avoiding asymmetric half-learned blackholes.'
      },
      {
        term: 'Graceful Maintenance Drain vs Unplanned Crash Limitations',
        detail: 'During planned NX-OS upgrades, draining a BGW via BGP `graceful-shutdown` (or graceful insertion/removal `gir` maintenance mode, release/platform dependent) shifts flows cleanly before physical reload. During unplanned crashes, transient BUM loss lasts until DF re-election completes; ARP caches on hosts may still trigger brief MAC-move / silent-host ARP refreshes.'
      }
    ],
    architectureDetails: [
      {
        term: 'Dual-BGW Site Isolation & Ordered Recovery Timeline',
        title: 'Dual-BGW Site Isolation & Ordered Recovery Timeline',
        detail: 'Recovery Gate Order:\n```\n  Phase 0 (Isolated):   DC-ALPHA internal OK | DC-BETA internal OK | Inter-Site unreachable\n  Phase 1 (Physical):   DCI / Fabric links UP -> IGP & Underlay BGP restore Lo0/Lo1/Lo100 routes\n  Phase 2 (BGP EVPN):   iBGP (Spines) + eBGP (ISN-RS) Established -> Type-2/3/5 tables populate\n  Phase 3 (Hold Gate):  Multi-Site delay-restore counts down -> prevents premature VIP attraction\n  Phase 4 (Cut-In):     delay-restore expires -> Lo100 active -> DF elected -> ECMP balanced\n```'
      },
      {
        term: 'Stale MAC/IP & Stretched Cluster Risk After Recovery',
        title: 'Stale MAC/IP & Stretched Cluster Risk After Recovery',
        detail: 'During prolonged dual-BGW isolation, if workloads were restarted or failed over inside `DC-BETA` while unreachable from `DC-ALPHA`, duplicate IP/MAC conflicts (or stale ARP entries) can surface at Phase 4 reconnection. Verify `show l2route evpn mac-ip all` and `show bgp l2vpn evpn` sequence numbers (`mobility sequence`) to ensure the newest active VM location wins cleanly.'
      },
      {
        term: 'Precondition & Risk Warning',
        title: 'Precondition & Risk Warning',
        detail: 'Never reload both `ALPHA-BGW-01` and `ALPHA-BGW-02` simultaneously, and never bypass `delay-restore` (e.g., setting `delay-restore time 0` or `10`) on large-scale EVPN fabrics with tens of thousands of Type-2/Type-5 routes. Setting `delay-restore` below BGP EVPN table download time causes immediate blackholing on BGW boot.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'For planned BGW maintenance, enable `system mode maintenance` (GIR) or apply outbound/inbound BGP `route-map` (`AS-Path` prepend + `MED` + `graceful-shutdown`) on `ALPHA-BGW-01` first, verify zero traffic on DCI counters (`show interface Eth1/51-52 | include rate`), then reload. If post-upgrade checks fail, keep `ALPHA-BGW-01` isolated via `shutdown` on DCI/fabric or restore prior NX-OS image / `checkpoint pre-bgw-maint`.'
      }
    ],
    cliConfigs: [
      {
        title: 'Graceful BGW Drain Before Planned Maintenance on ALPHA-BGW-01 (Simulated evidence)',
        label: 'Graceful BGW Drain Before Planned Maintenance on ALPHA-BGW-01 (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 93180YC-FX3) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Step 1: Drain BGP EVPN & IPv4 underlay cleanly before reload
router bgp 65100
  neighbor 10.99.0.11
    shutdown
  neighbor 10.99.0.12
    shutdown
  neighbor 10.100.0.11
    shutdown
  neighbor 10.100.0.12
    shutdown
! Step 2: Confirm ALPHA-BGW-02 carries 100% of DC-ALPHA <-> DC-BETA flows
! Step 3 (Alternative GIR): configure maintenance profile normal-mode / maintenance-mode`
      },
      {
        title: 'Post-Outage Ordered Recovery Audit on ALPHA-BGW-01/02 (Simulated evidence)',
        label: 'Post-Outage Ordered Recovery Audit on ALPHA-BGW-01/02 (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 93180YC-FX3) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Phase 1: Underlay & tracking check
show ip ospf neighbors
show nve multisite fabric-links
show nve multisite dci-links
! Phase 2: Control-plane convergence
show bgp l2vpn evpn summary
! Phase 3/4: Multi-Site delay-restore & DF verification
show nve interface nve1 detail | include Multi-Site|Delay|State
show nve vni | include 30100|30101|50100`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): After `ALPHA-BGW-01` reloads or recovers from site isolation, `show ip ospf neighbors`, `show nve multisite fabric-links`, `show nve multisite dci-links`, and `show bgp l2vpn evpn summary` all report `Up`/`Established` *before* `show nve interface nve1 detail` clears its `Delay-restore` timer and re-enters active Multi-Site forwarding.',
    troubleshooting: [
      {
        symptom: 'After dual-BGW recovery, traffic drops for 30–60 seconds right after `delay-restore` expires',
        causes: [
          '`delay-restore time` was lowered too aggressively (e.g., `30` seconds) while `ISN-RS-01/02` took longer to transmit 50,000+ EVPN routes.',
          'VIP `Lo100` became active before `ALPHA-BGW-01` finished programming remote Type-2/Type-5 entries into hardware ASIC.'
        ],
        resolution: [
          'Restore `delay-restore time 180` (or default `300`) under `evpn multisite border-gateway 100`.',
          'Measure actual BGP EVPN full-table convergence time during a lab recovery before lowering `delay-restore`.'
        ]
      },
      {
        symptom: 'Duplicate IP/MAC alerts appear in DC-ALPHA and DC-BETA after a prolonged dual-BGW split-brain',
        causes: [
          'During isolation, HA automation spun up the same VM IP/MAC in `DC-BETA` while the original VM stayed live in `DC-ALPHA`.',
          'Reconnection triggers BGP EVPN MAC mobility sequence increments and NX-OS duplicate-detection freeze.'
        ],
        resolution: [
          'Inspect `show l2route evpn mac-ip all` and `show bgp l2vpn evpn` for `duplicate` flags or rapid sequence bumps.',
          'Power down or isolate the stale duplicate workload first, then clear duplicate state if frozen (`clear l2route ...` / bounce host port).'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Dual-BGW Site Isolation & Ordered Recovery Verification',
      objectives: [
        'Verify local DC-ALPHA intra-site traffic remains 100% healthy when both BGWs are isolated from DC-BETA',
        'Trace the 4-phase recovery checklist upon reconnecting DCI links'
      ],
      steps: [
        'Confirm `ALPHA-LEAF-01` to `ALPHA-LEAF-02` ping succeeds while both `ALPHA-BGW-01` and `ALPHA-BGW-02` DCI links are shut down.',
        'Restore DCI links on `ALPHA-BGW-02` first, verify Phase 1–4 progression (`OSPF -> BGP EVPN -> delay-restore -> VIP active`), and confirm inter-site ping.',
        'Restore `ALPHA-BGW-01` second and confirm non-disruptive ECMP load balancing returns.'
      ]
    },
    interviewQA: [
      { q: 'If both ALPHA-BGW-01 and ALPHA-BGW-02 lose all DCI connectivity simultaneously, what happens to servers communicating inside DC-ALPHA?', a: 'B1-B2: Intra-site communication inside DC-ALPHA continues working normally without interruption. Senior Detail: Because Multi-Site isolates intra-fabric IGP, Route Reflectors, and local VTEP tunnels from the DCI plane, `ALPHA-LEAF-01` to `ALPHA-LEAF-02` East-West traffic never touches a BGW. Only inter-site flows toward `DC-BETA` fail during dual-BGW isolation. Follow-up: What risk still exists for stretched applications during isolation? Application-level split-brain if clusters lack a 3rd-site witness.', difficulty: 'Foundation' },
      { q: 'During a planned upgrade of ALPHA-BGW-01, why should you verify `ALPHA-BGW-02` DF and BGP state BEFORE draining ALPHA-BGW-01?', a: 'B1-B2: If `ALPHA-BGW-02` already had a hidden fault, taking down `ALPHA-BGW-01` causes a total site DCI outage. Senior Detail: Always run a pre-flight audit (`show nve multisite fabric-links`, `dci-links`, `show bgp l2vpn evpn summary`, and `show nve vni`) on the surviving peer `ALPHA-BGW-02` first. Confirming it has healthy Spine/ISN links and full EVPN tables guarantees hitless failover when `ALPHA-BGW-01` drains. Follow-up: Should you reload `ALPHA-BGW-02` immediately after `ALPHA-BGW-01` boots? No—wait until `ALPHA-BGW-01` passes `delay-restore` and carries live flows.', difficulty: 'Intermediate' },
      { q: 'In what exact order must protocols and timers converge during recovery from a dual-BGW outage, and what enforces the final gate?', a: 'B1-B2: Physical links and underlay routing come up first, then iBGP/eBGP EVPN routes sync, and finally `delay-restore` lets traffic resume. Senior Detail: Recovery proceeds strictly in four layers: (1) physical/LACP links + `fabric-tracking`/`dci-tracking` `Up`, (2) underlay OSPF/BGP reachability for `Lo0`/`Lo1`/`Lo100`, (3) iBGP (`ALPHA-SPINE`) + eBGP (`ISN-RS`) EVPN full-table convergence, and (4) `delay-restore` expiry activating Multi-Site forwarding. Follow-up: What happens if Step 4 fires before Step 3 finishes? The recovering BGW attracts inter-site VXLAN frames and drops them for missing routes.', difficulty: 'Senior' },
      { q: 'After a 2-hour DCI partition between DC-ALPHA and DC-BETA, active-active database servers report MAC flapping/freeze upon reconnection. Why?', a: 'B1-B2: Both data centers activated the same VIP/MAC independently while disconnected, so reconnecting looks like a rapid MAC move loop. Senior Detail: Automated failover in `DC-BETA` spawned an active node with the same MAC/IP that remained online in `DC-ALPHA`. When BGWs re-establish EVPN, both sites advertise conflicting Type-2 routes, triggering NX-OS duplicate-MAC suppression (`duplicate-detection`). Follow-up: How do you prove which site holds the newer sequence? Inspect the EVPN MAC Mobility extended community (`sequence` number) in `show bgp l2vpn evpn`.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS VXLAN Configuration Guide 10.4(x)', url: REFS.nxVxlanBook104 },
      { label: 'Cisco Nexus 9000 NX-OS Troubleshooting Guide 10.4(x)', url: REFS.nxTshoot104 }
    ]
  });

  // =========================================================================
  // 10. ms5d2c-bgw-partial-reachability-asymmetry
  // =========================================================================
  addTopic(cisco, CAT, SUB_BGW, {
    id: 'ms5d2c-bgw-partial-reachability-asymmetry',
    title: 'Partial Reachability, Unidirectional DCI Failures & Asymmetric Forwarding Across BGWs',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Diagnose partial reachability—where BGWs stay Up on both tracking planes yet specific prefixes, VNIs, or unidirectional DCI paths fail—and understand why normal vs pathological asymmetry behaves differently.',
    tags: ['Asymmetry', 'Partial Reachability', 'Unidirectional', 'BFD', 'Tromboning', 'NX-OS 10.4'],
    overview: 'In a multi-BGW Anycast fabric, **normal ECMP asymmetry** (outbound traffic leaving `ALPHA-BGW-01` and return traffic entering `ALPHA-BGW-02`) is completely benign and expected for stateless VXLAN forwarding. By contrast, **pathological partial reachability**—such as a unidirectional fiber cut on DCI `Eth1/51`, an asymmetric ISN firewall/ACL dropping UDP/4789 in one direction, or `ALPHA-BGW-01` missing a single L2VNI/L3VNI while tracking links remain `Up`—breaks applications silently. Because `dci-tracking` and `fabric-tracking` monitor only aggregate interface status, partial or unidirectional faults require deeper BGP, BFD, UDLD, and VNI-consistency diagnostics.',
    keyConcepts: [
      {
        term: 'Benign Anycast Asymmetry vs Pathological Asymmetry',
        detail: 'In healthy EuroForge operations, `ALPHA-LEAF-01` may hash a packet to `ALPHA-BGW-01` while `BETA-BGW-02` hashes the reply to `ALPHA-BGW-02`. Because BGWs are stateless VXLAN encapsulators (not stateful firewalls), **Anycast asymmetry works natively**. Problems occur only when **one** BGW lacks a VNI, lacks a specific return route, or has a unidirectional DCI link.'
      },
      {
        term: 'Unidirectional DCI Link Failures (Rx OK / Tx Dead)',
        detail: 'If single-strand fiber breaks in one direction between `ALPHA-BGW-01` and an ISN switch/DWDM transponder without link-fault signaling (or on static trunks), one side may still see link `Up` briefly or pass traffic asymmetrically. **BFD** (`bfd interval 250 min_rx 250 multiplier 3`) and **UDLD** (if fiber-direct) detect bidirectional loss rapidly rather than letting half-dead links blackhole flows.'
      },
      {
        term: 'Per-VNI Partial Reachability (Missing L2VNI/L3VNI on One BGW)',
        detail: 'If `ALPHA-BGW-01` has `vni 30101` configured but `ALPHA-BGW-02` missed `vn-segment 30101` (or `vrf context EF_PROD`), **Type-5 IP routes** or `Lo100` VIP still attract packets to `ALPHA-BGW-02`, which drops packets for VNI `30101` while VNI `30100` works 100% normally!'
      },
      {
        term: 'Control-Plane vs Data-Plane Divergence & Limitations',
        detail: 'eBGP EVPN peers over `ISN-RS-01/02` (multihop TCP/179) while VXLAN data-plane packets flow directly `10.100.100.1 <-> 10.200.100.1` over UDP/4789. If a carrier/ISN router filters UDP/4789 along one ECMP path while permitting TCP/179, BGP EVPN looks 100% healthy while 50% of data flows fail.'
      }
    ],
    architectureDetails: [
      {
        term: 'Control-Plane (ISN-RS) vs Data-Plane (UDP/4789) Divergence',
        title: 'Control-Plane (ISN-RS) vs Data-Plane (UDP/4789) Divergence',
        detail: 'Asymmetric Divergence Diagram:\n```\n  Control Plane: ALPHA-BGW-01 <---(TCP/179 via ISN-RS-01/02)---> BETA-BGW-01  [ESTABLISHED]\n  Data Plane:    ALPHA-BGW-01 ===(UDP/4789 Path 1: OK)=========> BETA-BGW-01  [FORWARD OK]\n                 ALPHA-BGW-01 <==(UDP/4789 Path 2: ACL/UDLD X)== BETA-BGW-01  [RETURN BLACKHOLE]\n  * Symptom: Ping/TCP SYN leaves via BGW-01/Path-1; SYN-ACK hashes onto broken Path-2 -> Silent timeout\n```'
      },
      {
        term: 'Detection, Recovery & Why NDFC/Templates Matter',
        title: 'Detection, Recovery & Configuration Symmetry',
        detail: 'Detect per-VNI asymmetry with `show nve vni` diffed across `ALPHA-BGW-01` vs `ALPHA-BGW-02` and `show bgp l2vpn evpn` path comparison. Detect data-plane vs control-plane divergence using `ping <remote-VIP> source loopback100` and NVE/BFD counters (plus `traceroute` across DCI ECMP paths). Note: Unidirectional optical links without BFD or UDLD behave unpredictably across transceivers/DWDM muxes, making BFD mandatory on DCI L3 adjacencies.'
      },
      {
        term: 'Precondition & Risk Warning',
        title: 'Precondition & Risk Warning',
        detail: 'Never deploy a new L2VNI or L3VNI on `ALPHA-BGW-01` without deploying the identical `vn-segment`, `member vni`, `vrf context`, and Route-Target on `ALPHA-BGW-02` (and `BETA-BGW-01/02`) **before** attaching hosts. Because both BGWs share Anycast VIP `10.100.100.1`, configuring a VNI on only one BGW causes instant 50% hash drops from remote sites.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'If a partial VNI mismatch or unidirectional DCI path causes 50% drops during a rollout, either (a) drain the non-conforming BGW (`ALPHA-BGW-02`) temporarily by shutting its DCI/fabric links cleanly or shutting down the broken unidirectional port (`Eth1/51`), or (b) roll back the partial VNI addition via `checkpoint pre-vni-stretch` until both BGWs are provisioned identically.'
      }
    ],
    cliConfigs: [
      {
        title: 'Audit Symmetric VNI & VRF Provisioning Across BGW Pair (Simulated evidence)',
        label: 'Audit Symmetric VNI & VRF Provisioning Across BGW Pair (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (ALPHA-BGW-01 vs ALPHA-BGW-02) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Run on BOTH ALPHA-BGW-01 and ALPHA-BGW-02 and diff outputs:
show nve vni
! Must show identical VNI IDs, L2/L3 types, and Up state on BOTH BGWs:
!   nve1  30100  CP  L2  Up  100  SA
!   nve1  30101  CP  L2  Up  101  SA
!   nve1  50100  CP  L3  Up  EF_PROD
show vrf EF_PROD detail
show bgp l2vpn evpn vni 30101 summary`
      },
      {
        title: 'Detect Unidirectional DCI Failures & UDP/4789 Path Divergence (Simulated evidence)',
        label: 'Detect Unidirectional DCI Failures & UDP/4789 Path Divergence (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 93180YC-FX3) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show bfd neighbors
show udld ethernet 1/51
! Test bidirectional underlay VIP reachability & jumbo encapsulation:
ping 10.200.100.1 source loopback100 df-bit packet-size 1600 count 20
traceroute 10.200.100.1 source 10.100.100.1
! Check VXLAN/NVE drops on BGW:
show nve vni 30101 counters`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): Comparing `show nve vni` across `ALPHA-BGW-01` and `ALPHA-BGW-02` catches missing `30101` or `50100` entries immediately, while `show bfd neighbors` and `ping 10.200.100.1 source loopback100 df-bit packet-size 1600` confirm bidirectional data-plane forwarding rather than relying solely on BGP `Established`.',
    comparisonTable: {
      title: 'Benign Anycast Asymmetry vs Pathological Partial Reachability',
      headers: ['Pattern', 'Control-Plane Appearance', 'Data-Plane Outcome', 'Root Cause & Fix'],
      rows: [
        ['Out via BGW-01, Return via BGW-02', 'Both BGWs Up & synced', '100% healthy (stateless VXLAN)', 'Normal Anycast ECMP; no fix needed'],
        ['VNI 30101 missing on BGW-02 only', 'BGP Estab; VNI 30100 OK', '50% random drops on VNI 30101', 'Provision missing VNI/VRF symmetrically on BGW-02'],
        ['Unidirectional DCI fiber on Eth1/51', 'BGP may stay Up via Eth1/52', '50% unidirectional packet loss', 'Enable BFD + UDLD; shut broken fiber port'],
        ['ISN ACL drops UDP/4789 on Path-2', 'eBGP TCP/179 100% Established', 'TCP SYN passes, VXLAN data drops', 'Permit UDP/4789 + ICMP frag-needed across all ISN paths']
      ]
    },
    troubleshooting: [
      {
        symptom: 'VLAN 100 works across sites, but VLAN 101 fails intermittently for ~50% of remote hosts',
        causes: [
          '`ALPHA-BGW-02` lacks `member vni 30101` under `interface nve1` (or lacks `vn-segment 30101` on `vlan 101`).',
          'Because `10.100.100.1` is Anycast across both BGWs, `BETA-BGW-01` hashes half of VNI `30101` flows to `ALPHA-BGW-02`, which drops the unknown VNI.'
        ],
        resolution: [
          'Diff `show nve vni` between `ALPHA-BGW-01` and `ALPHA-BGW-02`.',
          'Configure `vlan 101 vn-segment 30101`, `evpn vni 30101 l2`, and `member vni 30101` under `nve1` on `ALPHA-BGW-02` (and verify `multisite ingress-replication`).'
        ]
      },
      {
        symptom: 'Traceroute from DC-ALPHA to DC-BETA succeeds on one ISN path, while inter-site VXLAN applications time out intermittently',
        causes: [
          'An intermediate ISN firewall/router along one ECMP path allows ICMP/TCP/179 but drops UDP/4789 (VXLAN) or oversized packets.',
          'BGP EVPN via `ISN-RS-01/02` remains `Established`, hiding the partial data-plane blackhole.'
        ],
        resolution: [
          'Test with `ping 10.200.100.1 source loopback100 df-bit packet-size 1600` and vary source ports/addresses or run `ethanalyzer` on `BETA-BGW-01` for UDP/4789 arrival.',
          'Audit ISN transit ACLs/CoPP across every ECMP path to permit UDP port 4789 and full 9216 MTU.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Exposing VNI Asymmetry & Unidirectional Path Blackholes',
      objectives: [
        'Prove that missing a single L2VNI on `ALPHA-BGW-02` breaks ~50% of VNI traffic under Anycast VIP',
        'Verify `BFD` and `show nve vni` parity checks expose hidden partial failures'
      ],
      steps: [
        'Run `show nve vni` on both `ALPHA-BGW-01` and `ALPHA-BGW-02` and verify 100% VNI parity.',
        'Remove `member vni 30101` temporarily on `ALPHA-BGW-02` in a lab, test reachability from `DC-BETA`, and observe partial loss while VNI `30100` stays clean.',
        'Restore `member vni 30101` and verify `show bfd neighbors` + `ping 10.200.100.1 source loopback100 df-bit packet-size 1600` pass cleanly.'
      ]
    },
    interviewQA: [
      { q: 'Is asymmetric forwarding—outbound via ALPHA-BGW-01 and return via ALPHA-BGW-02—a problem in Anycast EVPN Multi-Site?', a: 'B1-B2: No, normal Anycast asymmetry is expected and works cleanly because BGWs do not keep stateful TCP session tables. Senior Detail: Anycast BGWs share `Lo100` (`10.100.100.1`) across independent nodes; local Leafs hash outbound packets via fabric ECMP while remote BGWs hash return packets via ISN ECMP. As long as both BGWs have identical VNIs, VRFs, and healthy DCI/fabric links, asymmetry is completely harmless. Follow-up: When *does* asymmetry fail? When stateful firewalls sit inline asymmetrically or when one BGW is missing a VNI/route.', difficulty: 'Foundation' },
      { q: 'How can `ALPHA-BGW-02` break 50% of traffic for VNI 30101 while VNI 30100 and all BGP sessions look 100% healthy?', a: 'B1-B2: If VNI 30101 was configured on `ALPHA-BGW-01` but forgotten on `ALPHA-BGW-02`, half the packets arriving on the shared VIP get dropped. Senior Detail: `BETA-BGW-01` learns VNI `30101` from `ALPHA-BGW-01` with Anycast VIP `10.100.100.1` as Next-Hop. Because `ALPHA-BGW-02` also advertises `10.100.100.1/32` into the ISN, `BETA-BGW` hashes 50% of VNI `30101` frames to `ALPHA-BGW-02`, which drops them for unknown VNI. Follow-up: What command catches this immediately? Comparing `show nve vni` across all BGWs in the site.', difficulty: 'Intermediate' },
      { q: 'Why can BGP EVPN remain `Established` with ISN-RS-01/02 even when a unidirectional DCI link breaks VXLAN data forwarding?', a: 'B1-B2: Because BGP runs over TCP/179 via the Route Servers, which can take a different path than the direct VXLAN packets between BGWs. Senior Detail: eBGP EVPN sessions use multihop peering between `Lo0` and `ISN-RS-01/02`, whereas VXLAN UDP/4789 tunnels flow directly between `10.100.100.1` and `10.200.100.1` across ISN ECMP paths. A unidirectional fiber failure or UDP/4789 filter on one ISN path leaves TCP/179 `Established` while blackholing VXLAN traffic. Follow-up: How do you detect unidirectional DCI link faults quickly? Enable single-hop BFD on DCI L3 adjacencies (and UDLD on fiber trunks).', difficulty: 'Senior' },
      { q: 'What architectural control prevents VNI provisioning drift across Anycast BGWs in production EuroForge fabrics?', a: 'B1-B2: Automated templating (such as NDFC or CI/CD validation) ensures every BGW in a site gets identical VNIs and VRFs simultaneously. Senior Detail: In manual CLI environments, adding an L2VNI to one BGW creates silent Anycast VIP blackholes. Enforcing declarative intent via NDFC Multi-Site fabrics or pre-commit validation (`show nve vni` parity checks + automated `ping df-bit` synthetic probes) eliminates asymmetric BGW drift. Follow-up: If NDFC is unavailable, what CLI check goes into every change SOP? Side-by-side `show nve vni` and `show vrf` parity verification across all BGWs.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS VXLAN Verification Guide 10.4(x)', url: REFS.nxVxlanVerify104 },
      { label: 'Cisco Nexus 9000 NX-OS Troubleshooting Guide 10.4(x)', url: REFS.nxTshoot104 }
    ]
  });

  // =========================================================================
  // 11. ms5d2c-bgw-misconfig-siteid-rt-nh
  // =========================================================================
  addTopic(cisco, CAT, SUB_BGW, {
    id: 'ms5d2c-bgw-misconfig-siteid-rt-nh',
    title: 'Site-ID, Route-Target, Underlay VIP & Missing-PIP Misconfigurations (BGP Estab Without Usable Routes)',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Diagnose the classic "BGP Established but zero usable EVPN forwarding" failure modes: site-id collisions or splits, cross-ASN Route-Target mismatches, missing VIP/PIP underlay routes, and ISN next-hop overwrites.',
    tags: ['Misconfiguration', 'Site-ID', 'Route-Target', 'Next-Hop', 'Inaccessible', 'Troubleshooting'],
    overview: 'The most deceptive EVPN Multi-Site failures occur when `show bgp l2vpn evpn summary` shows every session `Established` for hours, yet zero inter-site traffic passes. Four distinct misconfigurations cause "Established without usable routes": (1) **Site-ID mismatch or collision** (`site-id` mismatch within a site breaks DF/split-horizon, while duplicate `site-id 100` in both `DC-ALPHA` and `DC-BETA` causes BGWs to drop each other\'s routes/BUM), (2) **Route-Target mismatch** (different ASNs using `route-target both auto` or missing `evpn` RT keyword on VRFs), (3) **Missing VIP/PIP underlay reachability** (leaving EVPN routes `inaccessible` in BGP), and (4) **ISN Route Server missing `next-hop-unchanged`**. Systematic BGP NLRI inspection pinpoints each root cause in under two minutes.',
    keyConcepts: [
      {
        term: 'Site-ID Collision (Both Sites = 100) vs Intra-Site Mismatch (100 vs 101)',
        detail: 'If `DC-ALPHA` and `DC-BETA` accidentally configure the **same** `evpn multisite border-gateway 100`, Multi-Site loop-prevention/site-filtering drops or rejects peer site routes/BUM. Conversely, if `ALPHA-BGW-01` has `100` and `ALPHA-BGW-02` has `101`, they treat each other as remote sites, duplicating BUM and failing intra-site DF coordination.'
      },
      {
        term: 'Route-Target Mismatch & Missing `evpn` Keyword on L3VNI VRFs',
        detail: 'If `DC-ALPHA` (`65100`) and `DC-BETA` (`65200`) rely on `route-target both auto`, exported RTs differ (`65100:VNI` vs `65200:VNI`) and routes are silently discarded on import (`retain route-target all` on `ISN-RS` does not fix BGW import!). Similarly, omitting `route-target both <RT> evpn` under `vrf context EF_PROD` breaks Type-5 IP prefix exchange while local VRF import looks fine.'
      },
      {
        term: 'Missing VIP (Lo100) or Missing PIP (Lo1) in Underlay RIB',
        detail: 'eBGP EVPN sessions run over `Loopback0`, so `show bgp l2vpn evpn summary` displays `Established` even if `10.100.100.1/32` (VIP) or `10.100.1.201/32` (PIP under `dci-advertise-pip`) is missing from the DCI IPv4 unicast RIB. Remote BGWs store the EVPN NLRIs as non-bestpath `(inaccessible)` and never install them into `l2route` or FIB.'
      },
      {
        term: 'ISN-RS Next-Hop Overwrite & Missing `send-community extended`',
        detail: 'Forgetting `next-hop-unchanged` on `ISN-RS-01/02` rewrites EVPN Next-Hop to `10.99.0.11`, sending VXLAN packets into a non-VTEP Route Server. Forgetting `send-community extended` strips Route-Targets and EVPN encapsulation extended communities (`encap:VXLAN`), causing receiving BGWs to drop every NLRI.'
      }
    ],
    architectureDetails: [
      {
        term: 'Diagnostic Decision Tree: BGP Established -> Zero Inter-Site Traffic',
        title: 'Diagnostic Decision Tree: BGP Established -> Zero Inter-Site Traffic',
        detail: '4-Step Root-Cause Isolation:\n```\n  [BGP L2VPN EVPN Established, Zero Remote Routes Usable]\n     |-- 1. Route absent from `show bgp l2vpn evpn`? --> Check Route-Targets (auto across ASNs? missing `evpn`?)\n     |                                                  Check `send-community extended` on ISN-RS & BGWs\n     |-- 2. Route present, marked NOT best (`inaccessible`)? --> Check `show ip route <NH>` (missing VIP Lo100 or PIP Lo1!)\n     |-- 3. Route best, Next-Hop = 10.99.0.11 (ISN-RS)? --> Missing `next-hop-unchanged` on ISN-RS-01/02\n     |-- 4. Route/BUM dropped between sites? --> Check `show evpn multisite border-gateway` Site-ID uniqueness!\n```'
      },
      {
        term: 'Control-Plane, Data-Plane & Operational Risk',
        title: 'Control-Plane, Data-Plane, Recovery & Limitations',
        detail: 'In all four misconfigurations, control plane sessions remain green in high-level monitoring (`BGP Established`), delaying NOC triage unless NLRI-level checks (`bestpath`, `next-hop`, `RT`, `Site-ID`) are automated. Note: Changing `evpn multisite border-gateway <site-id>` on a live BGW disrupts Multi-Site NVE state and triggers full EVPN re-origination—schedule inside a maintenance window.'
      },
      {
        term: 'Precondition & Risk Warning',
        title: 'Precondition & Risk Warning',
        detail: 'Never change `evpn multisite border-gateway <site-id>` or `vrf context` Route-Targets across live BGWs without first draining traffic to a peer site/BGW or working inside an approved change window. Changing `site-id` tears down active Multi-Site tunnels and resets DF elections across every stretched L2VNI.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Create `checkpoint pre-bgw-policy-fix` before editing RTs, `next-hop-unchanged`, or underlay `Lo100`/`Lo1` advertisements. Test Route-Target or `next-hop-unchanged` changes using `clear bgp l2vpn evpn <peer> soft in/out` (non-disruptive soft refresh) rather than hard `clear bgp *`; roll back immediately via `rollback running-config checkpoint pre-bgw-policy-fix` if unexpected routes withdraw.'
      }
    ],
    cliConfigs: [
      {
        title: 'Inspect Inaccessible Next-Hops, Missing Extended Communities & RTs (Simulated evidence)',
        label: 'Inspect Inaccessible Next-Hops, Missing Extended Communities & RTs (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (BETA-BGW-01) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! 1. Check if routes exist & whether Next-Hop is accessible or overwritten to ISN-RS:
show bgp l2vpn evpn 10.10.100.51/32
! Fault signature A (missing VIP/PIP in underlay):
!   10.100.100.1 (inaccessible) from 10.99.0.11 (10.99.0.11)
! Fault signature B (missing next-hop-unchanged on ISN-RS):
!   10.99.0.11 from 10.99.0.11 (10.99.0.11)
!
! 2. Check routes discarded on import due to Route-Target mismatch:
show bgp l2vpn evpn neighbors 10.99.0.11 received-routes | include Route|RT|10.10.100
! (Requires soft-reconfiguration inbound or inspect on ISN-RS-01)`
      },
      {
        title: 'Correct Cross-ASN RT, Extended Community & Underlay VIP/PIP Export (Simulated evidence)',
        label: 'Correct Cross-ASN RT, Extended Community & Underlay VIP/PIP Export (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (ALPHA-BGW-01 & ISN-RS-01) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! On ALPHA-BGW-01 (ASN 65100) — fix missing L3VNI EVPN RT & advertise VIP + PIP:
vrf context EF_PROD
  vni 50100
  address-family ipv4 unicast
    route-target both 65099:50100
    route-target both 65099:50100 evpn
!
ip prefix-list PL-DCI-LOOPBACKS seq 10 permit 10.100.0.201/32
ip prefix-list PL-DCI-LOOPBACKS seq 20 permit 10.100.1.201/32
ip prefix-list PL-DCI-LOOPBACKS seq 30 permit 10.100.100.1/32
!
! On ISN-RS-01 (ASN 65099):
router bgp 65099
  neighbor 10.100.0.201
    address-family l2vpn evpn
      send-community
      send-community extended
      next-hop-unchanged`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show bgp l2vpn evpn 10.10.100.51/32` transitions from `(inaccessible)` or `10.99.0.11` to valid `bestpath` via `10.100.100.1` (or PIP `10.100.1.201`), and `show ip route vrf EF_PROD 10.10.100.51/32` installs the route in `BETA-BGW-01` FIB.',
    troubleshooting: [
      {
        symptom: 'show bgp l2vpn evpn summary is Established on BETA-BGW-01, yet show bgp l2vpn evpn is empty for DC-ALPHA routes',
        causes: [
          'Route-Targets do not match across sites (`65100:30100` vs `65200:30100` from `route-target both auto`), or `send-community extended` was omitted on `ISN-RS-01`.',
          'Missing `retain route-target all` on `ISN-RS-01` (since `ISN-RS` has no local VRFs/VNIs configured, it drops EVPN routes without `retain route-target all`!).'
        ],
        resolution: [
          'Configure `retain route-target all` under `address-family l2vpn evpn` on `ISN-RS-01/02` and `send-community extended` on all EVPN peers.',
          'Configure matching explicit RTs (e.g., `65099:30100`, `65099:50100`) on `DC-ALPHA` and `DC-BETA` BGWs.'
        ]
      },
      {
        symptom: 'EVPN routes appear in `show bgp l2vpn evpn` on BETA-BGW-01 with Next-Hop 10.100.1.201, yet `show ip route vrf EF_PROD` lacks them',
        causes: [
          '`ALPHA-BGW-01` has `dci-advertise-pip` enabled, rewriting Next-Hop to `10.100.1.201`, but `10.100.1.201/32` is absent from `BETA-BGW-01` global RIB.',
          'BGP marks the EVPN path `(inaccessible)` and refuses to install it into `EF_PROD`.'
        ],
        resolution: [
          'Permit `10.100.1.201/32` (and `.202/32`) in the DCI IPv4 unicast prefix-list/IGP toward `ISN-RS-01/02` and `DC-BETA`.',
          'Confirm `show ip route 10.100.1.201/32` resolves on `BETA-BGW-01` and EVPN routes immediately become valid.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Fault-Injection Triage of "BGP Established, Zero Traffic"',
      objectives: [
        'Recognize `(inaccessible)`, `ISN-RS` Next-Hop overwrite, and RT-discard signatures in `show bgp l2vpn evpn`',
        'Verify `retain route-target all` and `send-community extended` on `ISN-RS-01`'
      ],
      steps: [
        'Simulate removing `10.100.100.1/32` from DCI IPv4 unicast advertisement and observe `(inaccessible)` on `BETA-BGW-01` while `show bgp l2vpn evpn summary` stays `Established`.',
        'Simulate removing `next-hop-unchanged` on `ISN-RS-01` and observe Next-Hop changing to `10.99.0.11`.',
        'Simulate removing `retain route-target all` on `ISN-RS-01` and confirm `ISN-RS-01` drops EVPN NLRIs before reflecting them.'
      ]
    },
    interviewQA: [
      { q: 'Why does `show bgp l2vpn evpn summary` stay `Established` even when an EVPN route has an unreachable VIP or PIP next-hop?', a: 'B1-B2: Because the BGP TCP session runs over `Loopback0`, which can be reachable even when the VXLAN `Lo100` VIP or `Lo1` PIP is missing from routing. Senior Detail: eBGP EVPN peering uses `update-source loopback0`, while EVPN NLRIs carry `Lo100` (`10.100.100.1`) or `Lo1` (`10.100.1.201`) as BGP Next-Hop. If the DCI underlay forgets to advertise `Lo100` or `Lo1`, BGP stays `Established` while marking every EVPN route `(inaccessible)`. Follow-up: What command exposes this? `show bgp l2vpn evpn <prefix>` showing `(inaccessible)`.', difficulty: 'Foundation' },
      { q: 'Why is `retain route-target all` mandatory on `ISN-RS-01/02` in an EVPN Multi-Site design?', a: 'B1-B2: Because Route Servers do not have tenant VRFs or VNIs configured locally, so BGP drops all EVPN routes unless told to keep them. Senior Detail: By default, a BGP speaker configured with `address-family l2vpn evpn` runs Automatic Route Filtering—discarding any incoming EVPN route whose Route-Target does not match a locally configured VRF or L2VNI. Since `ISN-RS-01/02` have zero tenant VRFs, omitting `retain route-target all` causes them to silently drop every BGW route. Follow-up: Which other BGP knob must `ISN-RS-01/02` have for Multi-Site? `next-hop-unchanged` and `send-community extended`.', difficulty: 'Intermediate' },
      { q: 'What breaks if DC-ALPHA accidentally uses `site-id 100` and DC-BETA ALSO configures `evpn multisite border-gateway 100`?', a: 'B1-B2: Both data centers think they belong to the same site, causing route rejection and broken BUM forwarding between them. Senior Detail: EVPN Multi-Site relies on unique `site-id` values per fabric (`100` vs `200`) for loop prevention, ESI/site origin tagging, and DF/split-horizon separation. Duplicate `site-id 100` across two separate fabrics breaks remote route acceptance and inter-site BUM isolation. Conversely, mismatched `site-id` within `DC-ALPHA` (`100` vs `101`) breaks intra-site DF coordination. Follow-up: Can you change `site-id` hitlessly? No—changing `site-id` resets Multi-Site state.', difficulty: 'Senior' },
      { q: 'You configure `vrf context EF_PROD` with `route-target both 65099:50100` on both sites, yet Type-5 IP prefixes still fail to exchange across Multi-Site. What single keyword is missing?', a: 'B1-B2: The `evpn` keyword (`route-target both 65099:50100 evpn`) is missing under the VRF IPv4 address-family. Senior Detail: In NX-OS, `route-target both 65099:50100` applies only to the standard VPNv4 (`ipv4 mvpn/vpnv4`) address family, not EVPN Type-5. Without appending `evpn`, BGP never attaches `65099:50100` to re-originated L3VNI Type-5 routes—meaning intra-site VRF routing might still look fine if local auto RTs happen to work, while cross-site Type-5 import fails silently. Follow-up: How do you verify attached RTs on an EVPN Type-5 route? `show bgp l2vpn evpn <prefix>` checking `Extended Community: RT:...`.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS VXLAN BGP EVPN Configuration Guide 10.4(x)', url: REFS.nxVxlanEvpn104 },
      { label: 'Cisco Nexus 9000 NX-OS Troubleshooting Guide 10.4(x)', url: REFS.nxTshoot104 }
    ]
  });

  // =========================================================================
  // 12. ms5d2c-bgw-validation-recovery-playbook
  // =========================================================================
  addTopic(cisco, CAT, SUB_BGW, {
    id: 'ms5d2c-bgw-validation-recovery-playbook',
    title: 'Comprehensive BGW Production Verification (show nve interface nve1 detail, show nve multisite *) & Conditional Outcome Boundaries',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Synthesize a production-grade BGW verification and recovery playbook integrating NVE Multi-Site, link-tracking, EVPN NLRI, DF, and data-plane checks while explicitly documenting platform/release/timer conditional boundaries.',
    tags: ['Verification Playbook', 'show nve multisite', 'show nve interface', 'Conditional Boundaries', 'NX-OS 10.4', 'Runbook'],
    overview: 'Production readiness for EVPN Multi-Site Border Gateways requires proving **four layers simultaneously**: (1) **Physical & Underlay Reachability** (`fabric-links`, `dci-links`, BFD, MTU 9216, `Lo0`/`Lo1`/`Lo100` RIB), (2) **NVE & Multi-Site State** (`show nve interface nve1 detail`, `show evpn multisite border-gateway`, `show nve vni` DF symmetry), (3) **EVPN Control Plane** (`show bgp l2vpn evpn summary`, accessible Next-Hops, Type-2/3/5 + `l2route` installation), and (4) **Data-Plane Proof** (`ping df-bit` jumbo tests, UDP/4789/CloudSec counters). Crucially, principal engineers refuse to quote universal convergence timers or feature-matrix claims without binding them to exact **NX-OS 10.4(x) minor release, hardware ASIC, and configured timer profiles**.',
    keyConcepts: [
      {
        term: 'Layer 1–2: NVE & Multi-Site Tracking Verification',
        detail: '`show evpn multisite border-gateway`, `show nve interface nve1 detail`, `show nve multisite dci-links`, and `show nve multisite fabric-links` must be verified on **every** BGW (`ALPHA-BGW-01/02`, `BETA-BGW-01/02`). Verify `Site ID`, `dci-advertise-pip` parity, `Multi-Site State: Up`, and zero expired/stuck `delay-restore` discrepancies.'
      },
      {
        term: 'Layer 3: Cross-BGW VNI, DF & EVPN NLRI Verification',
        detail: 'Verify `show nve vni` parity across site peers, `show nve vni <vni> detail` for single active `Multi-Site DF` per L2VNI, `show bgp l2vpn evpn` for `bestpath` + valid VIP/PIP next-hops (zero `(inaccessible)`), and `show l2route evpn mac-ip all` + `show ip route vrf EF_PROD` for hardware-programmed forwarding entries.'
      },
      {
        term: 'Layer 4: Data-Plane & Encryption Verification',
        detail: 'Control-plane `Established` never guarantees data-plane forwarding. Validate with `ping <remote-VIP/PIP> source <local-VIP/PIP> df-bit packet-size 1600`, end-to-end tenant VM probes (`ping vrf EF_PROD`), and `show tunnel-encryption info global` / `policy` if CloudSec is enabled.'
      },
      {
        term: 'Explicit Conditional Outcome Boundaries (Platform / Release / Timers)',
        detail: 'Document conditional dependencies explicitly in every MOP: (a) **Platform/ASIC** (N9300-EX/FX/FX2/FX3/GX/H1/H2R vs N9800 X9836DM-A in 10.4(3)F+) governs CloudSec, Dual-RD, and scale limits; (b) **NX-OS 10.4 minor release** governs IPv6 Multi-Site underlay (10.4(3)F+) and Asymmetric VNI features; (c) **Configured timers** (`delay-restore`, BFD `interval*multiplier`, BGP Hold, link `debounce`) govern exact outage duration.'
      }
    ],
    architectureDetails: [
      {
        term: '4-Layer BGW Production Sign-Off Sequence',
        title: '4-Layer BGW Production Sign-Off Sequence',
        detail: 'Runbook Verification Gate:\n```\n  [Gate 1: Underlay & Tracking]  --> fabric-links UP | dci-links UP | BFD UP | Lo0/Lo1/Lo100 in RIB | MTU 9216\n  [Gate 2: NVE & Multi-Site]     --> site-id match | PIP/VIP match | Delay-restore inactive | VNI parity 100%\n  [Gate 3: BGP EVPN & L2Route]   --> iBGP + eBGP Estab | Next-Hops accessible | 1 DF/VNI | L2Route + VRF RIB\n  [Gate 4: Data-Plane & Failover]--> DF-bit jumbo ping PASS | Single-BGW drain PASS | Recovery sequence PASS\n```'
      },
      {
        term: 'Conditional Boundary Matrix & Recovery Playbook',
        title: 'Conditional Boundary Matrix & Recovery Playbook',
        detail: 'Never certify a Multi-Site deployment on static checks alone. Execute one controlled **single-BGW drain test** (`ALPHA-BGW-01`) and one **single-DCI-link test** during commissioning, recording observed failover duration alongside exact `delay-restore`, `bfd`, and `bgp` timer values. If an outage occurs in production, triage in strict order: (1) isolate suspect BGW if partial blackhole (`dci-tracking`/`fabric-tracking` anomaly), (2) stabilize surviving BGW (`ALPHA-BGW-02`), (3) repair root cause (underlay RIB, RT, VNI, or optic), and (4) verify full 4-gate sign-off before re-admitting.'
      },
      {
        term: 'Precondition & Risk Warning',
        title: 'Precondition & Risk Warning',
        detail: 'Never run disruptive failover drills (`shutdown` on all DCI links or BGP resets) outside an approved maintenance window, and never declare a Multi-Site change complete based solely on `show bgp l2vpn evpn summary` without running `show nve multisite *`, `show nve vni` cross-BGW diff, and `df-bit` jumbo data-plane pings.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Anchor every Multi-Site change MOP to a pre-change `checkpoint pre-ms-validation` on all four BGWs (`ALPHA-BGW-01/02`, `BETA-BGW-01/02`) and both `ISN-RS-01/02`. If any Gate 1–4 validation fails beyond the change rollback threshold, isolate the modified BGW first (preserving surviving peer), execute `rollback running-config checkpoint pre-ms-validation`, and re-run Gate 1–4 verification.'
      }
    ],
    cliConfigs: [
      {
        title: 'Complete BGW Production Verification Command Bundle (Simulated evidence)',
        label: 'Complete BGW Production Verification Command Bundle (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (ALPHA-BGW-01/02) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Gate 1 & 2: Multi-Site, NVE & Tracking
show evpn multisite border-gateway
show nve interface nve1 detail
show nve multisite fabric-links
show nve multisite dci-links
show nve vni
! Gate 3: Control Plane & Forwarding Tables
show bgp l2vpn evpn summary
show bgp l2vpn evpn vni 30100 | include Route|10.100|10.200|inaccessible
show l2route evpn mac-ip all | include 30100|30101
show ip route vrf EF_PROD`
      },
      {
        title: 'Data-Plane Jumbo, BFD & Multi-Site DF Audit (Simulated evidence)',
        label: 'Data-Plane Jumbo, BFD & Multi-Site DF Audit (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (ALPHA-BGW-01) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Gate 4: Bidirectional MTU, BFD, DF & Peer State
show bfd neighbors
show nve peers
show nve vni 30100 detail
ping 10.200.100.1 source loopback100 df-bit packet-size 1600 count 10
ping vrf EF_PROD 10.10.100.151 source 10.10.100.51 count 10
! (If CloudSec enabled): show tunnel-encryption info global`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): All four verification gates pass cleanly—`show nve multisite fabric-links` and `dci-links` report `Up`, `show nve interface nve1 detail` shows `Multi-Site State: Up`, `show nve vni` matches 100% across `ALPHA-BGW-01/02`, `show bgp l2vpn evpn` reports zero `(inaccessible)` routes, and `df-bit` jumbo pings succeed.',
    comparisonTable: {
      title: 'Conditional Outcome Boundaries Across NX-OS 10.4(x) Variables',
      headers: ['Design / Operational Outcome', 'Controlling Variable', 'Example Conditional Boundary'],
      rows: [
        ['CloudSec DCI Encryption', 'Platform ASIC + BGW mode + PIP', 'Requires Anycast BGW + `dci-advertise-pip` + eligible -FX/-FX2/-FX3/-GX hardware'],
        ['IPv6 Multi-Site Underlay', 'NX-OS 10.4 minor release + BGW mode', 'Supported 10.4(3)F+ on Anycast BGW with `/128` IPv6 only; unsupported on vPC BGW multicast'],
        ['BGW Recovery Cut-In Time', '`delay-restore` + BGP scale', 'Default 300s (or tuned); cutting below BGP EVPN convergence causes transient drops'],
        ['Indirect DCI Detection Speed', 'BFD + BGP Hold timers', '`dci-tracking` sees local link only; remote hops rely on BFD (`interval * multiplier`)'],
        ['EVPN Multi-Path ECMP (PIP)', 'BGP `maximum-paths` + Dual-RD', 'Requires `maximum-paths` >= BGW count + Dual-RD/distinct RDs on `ISN-RS`']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Change sign-off passes `show bgp l2vpn evpn summary`, yet production cutover drops inter-site application flows',
        causes: [
          'Sign-off checked only BGP peer state (`Gate 3 summary`) and skipped `show nve multisite *`, `show nve vni` parity across BGWs, and `df-bit` jumbo data-plane tests (`Gate 4`).',
          'A missing VNI on `ALPHA-BGW-02` or carrier 1500-byte MTU cap stayed invisible to TCP/179 BGP keepalives.'
        ],
        resolution: [
          'Mandate all four validation gates (`Gate 1`–`Gate 4`) including cross-BGW `show nve vni` diff and `df-bit` jumbo pings before production sign-off.',
          'Add synthetic end-to-end tenant VRF probe (`ping vrf EF_PROD`) across both sites.'
        ]
      },
      {
        symptom: 'Post-incident recovery restores `Eth1/51-52` yet BGW remains excluded from DCI forwarding longer than expected',
        causes: [
          'Operators expected instant recovery and forgot `evpn multisite border-gateway` `delay-restore` (default 300s) is active.',
          'Or one `fabric-tracking` / `dci-tracking` link remains down while being the sole tracked link.'
        ],
        resolution: [
          'Inspect `show nve interface nve1 detail`, `show nve multisite fabric-links`, and `show nve multisite dci-links` to distinguish healthy `delay-restore` countdown from an active tracking fault.',
          'Do not force-bounce interfaces mid-countdown; let `delay-restore` complete after confirming BGP EVPN convergence.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Executing the 4-Gate EuroForge BGW Production Validation SOP',
      objectives: [
        'Execute and interpret all commands in Gates 1–4 across `ALPHA-BGW-01` and `ALPHA-BGW-02`',
        'Document conditional platform, release, and timer boundaries for EuroForge sign-off'
      ],
      steps: [
        'Run Gate 1 & 2 commands (`show evpn multisite border-gateway`, `show nve interface nve1 detail`, `show nve multisite *`, `show nve vni`) on both DC-ALPHA BGWs and diff results.',
        'Run Gate 3 commands (`show bgp l2vpn evpn`, `show l2route evpn mac-ip all`, `show ip route vrf EF_PROD`) confirming zero `(inaccessible)` paths.',
        'Run Gate 4 (`df-bit` jumbo ping + tenant VRF ping) and record configured `delay-restore` and BFD timers in the EuroForge runbook.'
      ]
    },
    interviewQA: [
      { q: 'Why is `show bgp l2vpn evpn summary` never sufficient by itself to declare a Border Gateway healthy?', a: 'B1-B2: BGP can show `Established` even when VXLAN data packets drop due to missing VNIs, unreachable VIPs, or MTU limits. Senior Detail: `Established` only confirms TCP/179 control-plane adjacency on `Lo0`. It does not verify `Lo100`/`Lo1` reachability (`(inaccessible)` routes), `nve1` Multi-Site `Up` state, cross-BGW `show nve vni` parity, DF election, or jumbo UDP/4789 forwarding (`df-bit` ping). Follow-up: Which four command families form the minimum BGW health baseline? `show nve interface nve1 detail`, `show nve multisite *`, `show bgp l2vpn evpn`, and `ping df-bit`.', difficulty: 'Foundation' },
      { q: 'What specific insight does `show nve interface nve1 detail` reveal on a Multi-Site BGW that `show nve vni` does not?', a: 'B1-B2: It shows the local PIP (`Lo1`), the Multi-Site VIP (`Lo100`), Multi-Site operational status, and whether `delay-restore` is counting down. Senior Detail: While `show nve vni` tracks per-VNI operational state and DF/IR peers, `show nve interface nve1 detail` exposes the global NVE binding health (`Source-Interface` vs `Multi-Site Border-Gateway Interface`), exact primary/secondary IPs, Multi-Site active/down status, and active `delay-restore` state after a tracking recovery. Follow-up: Which commands tell you *why* Multi-Site is down? `show nve multisite dci-links` and `show nve multisite fabric-links`.', difficulty: 'Intermediate' },
      { q: 'How should a senior engineer handle platform, release, and timer dependencies in a Multi-Site verification runbook?', a: 'B1-B2: State exact hardware, NX-OS release, and timer dependencies explicitly rather than promising universal behavior. Senior Detail: CloudSec eligibility, IPv6 Multi-Site underlays (NX-OS 10.4(3)F+), N9800 Anycast support, Dual-RD defaults, and exact convergence times (`delay-restore`, BFD, BGP Hold) vary significantly across Nexus 9000 ASICs and 10.4(x) releases. Document conditional outcomes tied to the validated hardware/software BOM and measured failover lab tests. Follow-up: What happens if you copy a 9336C-FX2 CloudSec MOP onto a vPC BGW pair blindly? CloudSec fails validation.', difficulty: 'Senior' },
      { q: 'During an active P1 outage where DC-ALPHA to DC-BETA fails intermittently, walk through your 3-minute BGW isolation and recovery triage.', a: 'B1-B2: Check tracking links and NVE state first, check BGP next-hops and VNI parity second, and test jumbo data-plane paths third to isolate which BGW is broken. Senior Detail: (1) Run `show nve multisite fabric-links/dci-links` and `show nve interface nve1 detail` on both `ALPHA-BGW-01/02` to confirm no stuck tracking or `delay-restore`; (2) diff `show nve vni` across the pair and inspect `show bgp l2vpn evpn` for `(inaccessible)` or `ISN-RS` next-hop overwrites; (3) run `show bfd neighbors`, `counters errors`, and `ping <remote-VIP> source loopback100 df-bit packet-size 1600` to catch gray/unidirectional DCI faults, draining the faulty BGW cleanly onto its healthy peer before repair. Follow-up: How do you safely bring the repaired BGW back? Confirm Gate 1–3 convergence and let `delay-restore` gate re-entry.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS VXLAN Verification Guide 10.4(x)', url: REFS.nxVxlanVerify104 },
      { label: 'Cisco Nexus 9000 NX-OS Troubleshooting Guide 10.4(x)', url: REFS.nxTshoot104 }
    ]
  });
})();
