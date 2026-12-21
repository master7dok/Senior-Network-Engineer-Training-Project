/**
 * Batch 5D.2C EVPN Multi-Site, DCI & NDFC Masterclass — Module C (10 Topics):
 * - Category: evpn-multisite-dci-ndfc-masterclass
 * - Subcategory: ms-intersite-forwarding (10 topics, IDs ms5d2c-fwd-*)
 * - Reference Environment: EuroForge (DC-ALPHA site 100 / DC-BETA site 200 / DR-GAMMA site 300)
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
    name: 'EVPN Multi-Site, DCI & NDFC Masterclass',
    icon: '🌐',
    summary: 'Principal-grade Cisco NX-OS 10.4(x) VXLAN EVPN Multi-Site & DCI engineering across EuroForge DC-ALPHA (site 100), DC-BETA (site 200), and DR-GAMMA (site 300): BGW decap/re-encap pipelines, Type-2/3/5 propagation, stretched L2VNI vs L3VNI boundaries, shared services/NGFW/WAN integration, 24 annotated Multi-Site Packet Walks, and deterministic NDFC operations.'
  };

  const SUB_FWD = {
    id: 'ms-intersite-forwarding',
    name: 'Inter-Site Routing, Forwarding & Packet Walks',
    summary: 'End-to-end EuroForge Multi-Site control-plane and data-plane mechanics: intra-site direct leaf forwarding vs BGW VIP decap/re-encap, Type-2/3/5 cross-domain propagation, stretched L2VNI vs symmetric L3VNI boundaries, shared services/NGFW/WAN return paths, and 24 annotated Multi-Site Packet Walks (#01-#24) covering steady-state, failures, migrations, and security.'
  };

  const REFS = {
    nxVxlanBook104: 'https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/104x/configuration/vxlan/cisco-nexus-9000-series-nx-os-vxlan-configuration-guide-release-104x.html',
    nxVxlanEvpn104: 'https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/104x/configuration/vxlan/cisco-nexus-9000-series-nx-os-vxlan-configuration-guide-release-104x/m_configuring_vxlan_bgp_evpn.html',
    nxVxlanRouteLeak104: 'https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/104x/configuration/vxlan/cisco-nexus-9000-series-nx-os-vxlan-configuration-guide-release-104x/m_configuring_route_leaking_vxlan_evpn.html',
    nxUnicast104: 'https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/104x/unicast/configuration/guide/b-cisco-nexus-9000-series-nx-os-unicast-routing-config-guide-104x.html',
    nxBgp104: 'https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/104x/unicast/configuration/guide/b-cisco-nexus-9000-series-nx-os-unicast-routing-config-guide-104x/l_configuring_advanced_bgp.html',
    rfc7348: 'https://www.rfc-editor.org/rfc/rfc7348',
    rfc7432: 'https://www.rfc-editor.org/rfc/rfc7432',
    rfc8365: 'https://www.rfc-editor.org/rfc/rfc8365',
    rfc9014: 'https://www.rfc-editor.org/rfc/rfc9014',
    rfc9136: 'https://www.rfc-editor.org/rfc/rfc9136',
    rfc4360: 'https://www.rfc-editor.org/rfc/rfc4360',
    rfc4760: 'https://www.rfc-editor.org/rfc/rfc4760'
  };

  // =========================================================================
  // 1. ms5d2c-fwd-intrasite-vs-intersite
  // =========================================================================
  addTopic(cisco, CAT, SUB_FWD, {
    id: 'ms5d2c-fwd-intrasite-vs-intersite',
    title: 'Intra-Site Direct Leaf Forwarding vs Inter-Site BGW Decap/Re-Encap Pipeline',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Distinguish pure intra-site leaf-to-leaf VXLAN forwarding inside EuroForge DC-ALPHA from the two-stage Border Gateway (BGW) decapsulation and re-encapsulation pipeline used across DCI-CARRIER-A/B to DC-BETA.',
    tags: ['EVPN Multi-Site', 'BGW', 'VIP', 'PIP', 'Decap Re-Encap', 'EuroForge'],
    overview: 'A foundational invariant of Cisco VXLAN EVPN Multi-Site is **strict domain isolation**: internal Leaf VTEPs in `DC-ALPHA` (`ALPHA-LEAF-101..104`) have zero underlay IP reachability and zero BGP EVPN sessions to Leaf VTEPs in `DC-BETA` (`BETA-LEAF-201..204`) or `DR-GAMMA`. When two endpoints reside inside the same fabric (e.g., `ALPHA-LEAF-101` to `ALPHA-LEAF-102`), packets encapsulate directly between local leaf VTEPs over the site Spine underlay and **never** touch `ALPHA-BGW-01/02`. Conversely, when traffic crosses site boundaries, the local **Border Gateway (BGW)** terminates the fabric VXLAN tunnel sourced from the ingress leaf, rewrites outer encapsulation using its Multi-Site **Anycast VIP** (`10.100.100.1`) toward the remote site VIP (`10.200.100.1`), and forwards over `DCI-CARRIER-A/B`.',
    keyConcepts: [
      { term: 'Intra-Site Direct Leaf-to-Leaf Tunneling (Zero BGW Hairpin)', detail: 'Within `DC-ALPHA` (Site 100), `ALPHA-SPINE-101/102` reflect EVPN Type-2 and Type-5 routes with original leaf NVE VTEP next-hops (`10.100.2.101` -> `10.100.2.102`). Traffic flows `Ingress Leaf -> Spine -> Egress Leaf` in one VXLAN encapsulation without traversing `ALPHA-BGW-01/02`.' },
      { term: 'Inter-Site BGW Decap / Re-Encap Pipeline', detail: 'When `ALPHA-BGW-01/02` re-originate remote `DC-BETA` EVPN routes into `DC-ALPHA`, they set BGP Next-Hop to their internal fabric VTEP (VIP `10.100.100.1` or Anycast BGW NVE IP) and advertise local `DC-ALPHA` routes to `DC-BETA` with Next-Hop `10.100.100.1`. Every inter-site packet undergoes two VXLAN encapsulations: `Leaf -> Local BGW` (fabric tunnel) and `Local BGW -> Remote BGW` (DCI tunnel), then `Remote BGW -> Egress Leaf` (remote fabric tunnel).' },
      { term: 'Anycast VIP vs Per-VTEP PIP Addressing on BGWs', detail: 'In EuroForge, `ALPHA-BGW-01` (`PIP 10.100.10.11`) and `ALPHA-BGW-02` (`PIP 10.100.10.12`) share Multi-Site Anycast **VIP `10.100.100.1`** (`multisite border-gateway interface loopback100`). Unicast EVPN routes resolve to the shared VIP for active-active DCI ECMP, while BUM/IMET replication uses **PIP** so each BGW maintains an independent split-horizon identity.' },
      { term: 'DCI BUM Split-Horizon & DF Election Protection', detail: 'NX-OS Multi-Site assigns Designated Forwarder (**DF**) status per VLAN/L2VNI across `ALPHA-BGW-01` and `ALPHA-BGW-02` so only one BGW forwards intra-site BUM traffic onto the DCI and only the DF decapsulates remote DCI BUM into the local fabric, preventing duplicate BUM storms.' }
    ],
    architectureDetails: [
      {
        term: 'Intra-Site vs Inter-Site Encapsulation & Hop Pipeline',
        title: 'Intra-Site vs Inter-Site Encapsulation & Hop Pipeline',
        detail: 'Data-plane encapsulation boundaries in EuroForge:\n```\n[Intra-Site DC-ALPHA] (NO BGW Traversal)\n  ALPHA-LEAF-101 (VTEP 10.100.2.101) ===[VXLAN Fabric]===► ALPHA-LEAF-102 (VTEP 10.100.2.102)\n\n[Inter-Site DC-ALPHA -> DC-BETA] (3-Segment VXLAN Stitch)\n  ALPHA-LEAF-101 (10.100.2.101)\n     ===[Fabric VXLAN Dst: 10.100.100.1]===► ALPHA-BGW-01/02 (Decap + Lookup + Re-Encap)\n     ===[DCI VXLAN Src: 10.100.100.1 Dst: 10.200.100.1 via DCI-CARRIER-A/B]===► BETA-BGW-01/02\n     ===[Remote Fabric VXLAN Dst: 10.200.2.201]===► BETA-LEAF-201\n```'
      },
      {
        term: 'Why BGWs Rewrite Outer VXLAN, VNI & Router-MAC',
        title: 'Why BGWs Rewrite Outer VXLAN, VNI & Router-MAC',
        detail: 'Because `DC-ALPHA` and `DC-BETA` run isolated IGPs (`OSPF/IS-IS` site-local) and separate underlay VTEP spaces, `ALPHA-LEAF-101` cannot route directly to `10.200.2.201`. `ALPHA-BGW-01` strips the inner frame from the fabric VXLAN header, performs L2 MAC or L3 VRF lookup (`TENANT-ERP` L3VNI `50100`), rewrites inner DMAC to `BETA-BGW` Virtual RMAC (for L3VNI), and applies a fresh outer IP/UDP/VXLAN header sourced from `10.100.100.1` to `10.200.100.1`.'
      },
      {
        term: 'Preconditions & Risk Warning',
        title: 'Preconditions & Risk Warning',
        detail: 'Never advertise internal Leaf VTEP loopbacks (`10.100.2.0/24`) across DCI BGP sessions or leak DCI VIPs without `evpn multisite fabric-tracking` and `evpn multisite dci-tracking` bound to physical interfaces. If a BGW loses all DCI uplinks yet continues advertising VIP `10.100.100.1` into `DC-ALPHA`, internal leaves will blackhole inter-site traffic into the isolated BGW.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Before modifying BGW `multisite border-gateway` interface tracking or VIP Loopback redistribution, capture `checkpoint pre-ms-bgw-fwd` on `ALPHA-BGW-01/02`. If inter-site paths blackhole or DF elections flap, gracefully drain traffic by shutting the DCI underlay links (`shutdown` on DCI-facing physical ports) or executing `rollback running-config checkpoint pre-ms-bgw-fwd`.'
      }
    ],
    cliConfigs: [
      {
        title: 'Inspecting BGW Multi-Site Interface VIP/PIP, Tracking & DF State on ALPHA-BGW-01 (Simulated evidence)',
        label: 'Inspecting BGW Multi-Site Interface VIP/PIP, Tracking & DF State on ALPHA-BGW-01 (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9336C-FX2 BGW) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show nve multisite dci-links
show nve multisite fabric-links
show nve interface nve1 detail | include Source-IP|MultiSite|VIP|PIP
show bgp l2vpn evpn summary | include 10.200.100|10.100.0
show nve vni 10110 detail`
      },
      {
        title: 'Configuring Anycast BGW VIP/PIP & Fabric/DCI Tracking on ALPHA-BGW-01 (Simulated evidence)',
        label: 'Configuring Anycast BGW VIP/PIP & Fabric/DCI Tracking on ALPHA-BGW-01 (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9336C-FX2 BGW) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
configure terminal
  evpn multisite border-gateway 100
    delay-restore time 180
  interface loopback1
    description Underlay-PIP-VTEP-ALPHA-BGW-01
    ip address 10.100.10.11/32
  interface loopback100
    description MultiSite-Anycast-VIP-DC-ALPHA
    ip address 10.100.100.1/32
  interface nve1
    no shutdown
    host-reachability protocol bgp
    source-interface loopback1
    multisite border-gateway interface loopback100
  interface Ethernet1/49
    description To-ALPHA-SPINE-101-Fabric
    evpn multisite fabric-tracking
  interface Ethernet1/51
    description To-DCI-CARRIER-A
    evpn multisite dci-tracking`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show nve interface nve1 detail` confirms `Source-IP: 10.100.10.11` (PIP) and `MultiSite VIP: 10.100.100.1`, `show nve multisite dci-links` reports `Eth1/51 Up`, and intra-site `show bgp l2vpn evpn` entries on `ALPHA-LEAF-101` point directly to `10.100.2.102` rather than `10.100.100.1`.',
    comparisonTable: {
      title: 'Intra-Site Direct Leaf Forwarding vs Inter-Site BGW Pipeline (EuroForge)',
      headers: ['Forwarding Attribute', 'Intra-Site (ALPHA-LEAF-101 -> ALPHA-LEAF-102)', 'Inter-Site (ALPHA-LEAF-101 -> BETA-LEAF-201)'],
      rows: [
        ['VXLAN Tunnel Count', 'Single fabric VXLAN tunnel (1 encap / 1 decap)', 'Three sequential tunnels (Fabric -> DCI -> Remote Fabric)'],
        ['BGW Involvement', 'None (zero BGW hairpinning)', 'Mandatory decap/re-encap at ALPHA-BGW & BETA-BGW'],
        ['BGP Next-Hop Seen by Ingress Leaf', 'Remote Leaf PIP (`10.100.2.102`)', 'Local Site BGW Anycast VIP (`10.100.100.1`)'],
        ['DCI Outer IP Header', 'Not applicable (never leaves DC-ALPHA)', 'Src `10.100.100.1` -> Dst `10.200.100.1`'],
        ['Failure Isolation', 'Site-local IGP/Spine ECMP only', 'DCI carrier outage triggers BGW VIP withdrawal via dci-tracking']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Intra-site traffic between ALPHA-LEAF-101 and ALPHA-LEAF-102 unexpectedly hairpins through ALPHA-BGW-01',
        causes: [
          'Ingress leaf failed to receive direct intra-site EVPN Type-2/Type-5 route from `ALPHA-SPINE-101/102` RR and matched a broader summary or BGW-reoriginated route.',
          'Misconfigured `set ip next-hop` route-map applied toward internal leaves instead of only toward DCI eBGP neighbors.'
        ],
        resolution: [
          'Inspect `show bgp l2vpn evpn <prefix>` on `ALPHA-LEAF-101` to confirm whether `10.100.2.102` is present alongside `10.100.100.1` and compare BGP best-path attributes.',
          'Restrict BGW next-hop rewrite and Multi-Site re-origination strictly to `ebgp` DCI peers (`evpn multisite border-gateway` handles fabric vs DCI split automatically when `fabric-tracking` vs `dci-tracking` is accurate).'
        ]
      },
      {
        symptom: 'Inter-site flows from DC-ALPHA to DC-BETA drop silently after DCI-CARRIER-A fiber cut on ALPHA-BGW-01',
        causes: [
          '`evpn multisite dci-tracking` is missing on `ALPHA-BGW-01` DCI physical interface `Eth1/51`, or tracking was placed on an SVI rather than physical L3 link.',
          'Without `dci-tracking`, `ALPHA-BGW-01` fails to withdraw VIP `10.100.100.1` from `DC-ALPHA` underlay OSPF/IS-IS, attracting half of ECMP traffic into a dead DCI edge.'
        ],
        resolution: [
          'Configure `evpn multisite dci-tracking` on all physical DCI-facing interfaces (`Eth1/51`, `Eth1/52`) on both `ALPHA-BGW-01` and `ALPHA-BGW-02`.',
          'Verify `show nve multisite dci-links` transitions VIP loopback down when all DCI links drop, shifting traffic deterministically to `ALPHA-BGW-02`.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Tracing Intra-Site Direct Leaf Forwarding vs BGW Anycast VIP Re-Encapsulation',
      objectives: [
        'Verify that intra-site flows in DC-ALPHA resolve directly to leaf VTEP `10.100.2.102` without traversing `ALPHA-BGW-01/02`',
        'Observe BGW VIP `10.100.100.1` -> `10.200.100.1` outer encapsulation transition for inter-site traffic'
      ],
      steps: [
        'On `ALPHA-LEAF-101`, run `show bgp l2vpn evpn` for a local DC-ALPHA host (`10.10.110.21`) and a remote DC-BETA host (`10.10.110.51`) in VLAN 110 / L2VNI 10110.',
        'Confirm `10.10.110.21` shows Next-Hop `10.100.2.102` while `10.10.110.51` shows Next-Hop `10.100.100.1` (ALPHA-BGW Anycast VIP).',
        'Verify `show nve multisite dci-links` and `show nve multisite fabric-links` on `ALPHA-BGW-01` and simulate a DCI port shutdown to observe VIP withdrawal.'
      ]
    },
    interviewQA: [
      { q: 'Why does Cisco VXLAN EVPN Multi-Site forbid internal leaf VTEPs from peering or tunneling directly to remote-site leaf VTEPs?', a: 'B1-B2: Direct leaf-to-leaf tunneling across sites merges all failure domains and floods remote MAC churn everywhere. Senior Detail: Separating sites behind BGWs isolates site-local IGPs, bounds STP/TCN and BUM storms, prevents remote leaf failures from triggering global BGP/IGP recalculation across 3 sites, and eliminates full-mesh NVE tunnel explosion (`N^2` state). Follow-up: How do internal DC-ALPHA leaves reach DC-BETA workloads if they cannot see `10.200.2.0/24`? They resolve remote routes to the local site Anycast BGW VIP (`10.100.100.1`), which performs decap/re-encap onto the DCI tunnel toward `10.200.100.1`.', difficulty: 'Foundation' },
      { q: 'Explain the exact difference between PIP (`10.100.10.11`) and Multi-Site Anycast VIP (`10.100.100.1`) on `ALPHA-BGW-01`.', a: 'B1-B2: VIP is shared by both BGWs for active-active unicast load sharing, while PIP uniquely identifies each individual BGW. Senior Detail: Anycast VIP (`multisite border-gateway interface loopback100`) serves as the BGP Next-Hop for unicast Type-2/Type-5 routes so both `ALPHA-BGW-01` and `ALPHA-BGW-02` attract and forward unicast traffic via ECMP. PIP (`source-interface loopback1`) is unique per box and used for Type-3 IMET BUM replication, IGMP/TRM control, and optionally CloudSec PIP-to-PIP tunnels so split-horizon and DF checks never confuse the two BGWs. Follow-up: What happens if `ALPHA-BGW-01` loses all DCI links while `ALPHA-BGW-02` stays up? `dci-tracking` withdraws `10.100.100.1` from `ALPHA-BGW-01`’s fabric IGP so all site leaves route exclusively to `ALPHA-BGW-02`.', difficulty: 'Intermediate' },
      { q: 'Walk through the three outer IP/VXLAN headers seen by a packet sent from `ALPHA-LEAF-101` to `BETA-LEAF-201` in `TENANT-ERP`.', a: 'B1-B2: The packet uses a fabric tunnel to the local BGW, a DCI tunnel between BGWs, and a remote fabric tunnel to the destination leaf. Senior Detail: Segment 1 (DC-ALPHA): Outer Src `10.100.2.101`, Outer Dst `10.100.100.1`, VNI `50100` (or `10110` if L2). `ALPHA-BGW-01` decapsulates, performs L3/L2 lookup, rewrites inner DMAC if L3, and emits Segment 2 (DCI): Outer Src `10.100.100.1`, Outer Dst `10.200.100.1`, VNI `50100`. `BETA-BGW-01` decapsulates and emits Segment 3 (DC-BETA): Outer Src `10.200.100.1`, Outer Dst `10.200.2.201`, VNI `50100`. Follow-up: Does an intra-site packet from `ALPHA-LEAF-101` to `ALPHA-LEAF-102` ever use `10.100.100.1`? No — it encapsulates directly from `10.100.2.101` to `10.100.2.102`.', difficulty: 'Senior' },
      { q: 'During a partial failure where `ALPHA-BGW-01` loses its fabric uplinks (`Eth1/49-50`) to `DC-ALPHA` spines but retains DCI links to `DC-BETA`, how does traffic avoid blackholing?', a: 'B1-B2: Fabric tracking detects the fabric isolation and stops advertising site routes toward the DCI. Senior Detail: With `evpn multisite fabric-tracking` enabled on `ALPHA-BGW-01`’s spine uplinks, losing all fabric-tracked links immediately shuts down the Multi-Site VIP on the DCI side and triggers BGP withdrawal of `10.100.100.1` reachability and site routes over DCI eBGP. Remote `BETA-BGW-01/02` continue reaching `DC-ALPHA` via `ALPHA-BGW-02` VIP (`10.100.100.1`), which still advertises healthy reachability. Follow-up: What is `delay-restore time 180` protecting against upon recovery? It prevents a recovering BGW from attracting VIP traffic before its internal BGP/IGP convergence and NVE VNI programming complete.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS VXLAN Configuration Guide 10.4(x)', url: REFS.nxVxlanBook104 },
      { label: 'RFC 9014: Interconnect Solution for Ethernet VPN (EVPN) Overlay Networks', url: REFS.rfc9014 }
    ]
  }, 2.5);

  // =========================================================================
  // 2. ms5d2c-fwd-type2-3-5-propagation
  // =========================================================================
  addTopic(cisco, CAT, SUB_FWD, {
    id: 'ms5d2c-fwd-type2-3-5-propagation',
    title: 'Inter-Site Type-2 MAC/IP, Type-3 IMET & Type-5 IP Prefix Propagation Across Domains',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Trace how Border Gateways re-originate EVPN Route Types 2, 3, and 5 across Site-100, Site-200, and Site-300, rewriting Next-Hop, RD, Router-MAC, and Encapsulation Extended Communities while preserving tenant Route Targets.',
    tags: ['EVPN Type-2', 'EVPN Type-3', 'EVPN Type-5', 'Re-Origination', 'RMAC', 'Route-Server'],
    overview: 'In a multi-site fabric, BGWs do **not** act as transparent BGP route reflectors; they act as **EVPN route re-originators** at the AS/domain boundary (`AS 65100` <-> `AS 65001/65002` <-> `AS 65200`). When `ALPHA-LEAF-101` originates an EVPN Type-2 MAC/IP route for VM `10.10.110.21` or Type-5 IP prefix route for local VLAN 111 (`10.10.111.0/24`), `ALPHA-BGW-01/02` import the route locally, generate a fresh EVPN NLRI carrying the BGW RD, rewrite the BGP Next-Hop to `10.100.100.1` (or PIP for Type-3), update the **Router MAC Extended Community** to the BGW Virtual RMAC, and export it over DCI eBGP. Understanding which attributes are rewritten versus preserved is essential when diagnosing missing inter-site reachability or asymmetric forwarding.',
    keyConcepts: [
      { term: 'Type-2 MAC/IP Host Route Re-Origination (Stretched L2VNI 10110)', detail: 'Type-2 routes are propagated across DCI **only** for stretched L2VNIs (`multisite ingress-replication` configured on `member vni 10110`). `ALPHA-BGW-01` imports the leaf Type-2 (`NH 10.100.2.101`, Leaf RMAC) and re-originates a new Type-2 (`NH 10.100.100.1`, BGW Virtual RMAC, ESI=0) to `BETA-BGW-01/02`, preserving MAC Mobility Extended Community sequence numbers so vMotion works across sites.' },
      { term: 'Type-3 IMET Route Isolation (PIP-Addressed Per-Site)', detail: 'EVPN Type-3 Inclusive Multicast Ethernet Tag routes never pass their Originating Router IP transparently across sites. Each BGW originates Type-3 with its **PIP** (`10.100.10.11` and `10.100.10.12`) toward remote BGWs for Ingress Replication over the DCI, while intra-site Type-3 routes remain anchored to local leaf VTEPs or site multicast groups.' },
      { term: 'Type-5 IP Prefix Route Propagation (L3VNI 50100 / 50200)', detail: 'Type-5 routes carry subnet prefixes (`10.10.111.0/24`, `10.20.211.0/24`, or WAN summaries) across sites within the tenant L3VNI (`50100`). Unlike Type-2, Type-5 allows non-stretched subnets (`VLAN 111` in Alpha, `VLAN 211` in Beta) to communicate without stretching L2 broadcast domains or ARP tables.' },
      { term: 'DCI eBGP Route-Server `rewrite-evpn-rt-asn` & Unchanged Next-Hop', detail: 'When `DCI-CARRIER-A/B` act as multi-site eBGP Route Servers (`AS 65001/65002`), they must configure `retain route-target all` and **must NOT** set `next-hop-self` on L2VPN EVPN sessions so `ALPHA-BGW` VIP `10.100.100.1` and RMAC remain intact end-to-end between BGWs.' }
    ],
    architectureDetails: [
      {
        term: 'Attribute Rewrite Matrix Across BGW Re-Origination',
        title: 'Attribute Rewrite Matrix Across BGW Re-Origination',
        detail: 'Route attributes modified vs preserved across `DC-ALPHA` -> `DCI` -> `DC-BETA`:\n```\nAttribute               Leaf Originated         ALPHA-BGW Re-Originated     BETA-BGW Re-Originated\n---------------------   ---------------------   -------------------------   -------------------------\nRoute Distinguisher     10.100.2.101:32877      10.100.10.11:32877          10.200.10.21:32877\nBGP Next-Hop (T2/T5)    10.100.2.101 (Leaf)     10.100.100.1 (Alpha VIP)    10.200.100.1 (Beta VIP)\nBGP Next-Hop (T3 IMET)  10.100.2.101 (Leaf)     10.100.10.11 (Alpha PIP)    10.200.10.21 (Beta PIP)\nRouter MAC (RMAC)       ALPHA-LEAF-101 RMAC     ALPHA-BGW Virtual RMAC      BETA-BGW Virtual RMAC\nMAC Mobility Seq        Seq N (from Leaf)       Preserved (Seq N)           Preserved (Seq N)\nRoute Target (RT)       65100:10110 / 50100     Rewritten if asymmetric ASN Mapped to 65200:* on import\n```'
      },
      {
        term: 'Filtering Non-Stretched L2VNIs at the BGW Boundary',
        title: 'Filtering Non-Stretched L2VNIs at the BGW Boundary',
        detail: 'Local VLAN `111` (L2VNI `10111`) in `DC-ALPHA` and local VLAN `211` (L2VNI `10211`) in `DC-BETA` omit `multisite ingress-replication` on the BGW `member vni` block. Consequently, BGWs suppress Type-2 and Type-3 propagation for those VNIs across the DCI while still exporting their subnets as EVPN Type-5 prefixes inside L3VNI `50100`.'
      },
      {
        term: 'Preconditions & Risk Warning',
        title: 'Preconditions & Risk Warning',
        detail: 'In multi-AS EuroForge deployments (`AS 65100` in Alpha, `AS 65200` in Beta), auto-derived Route Targets (`route-target both auto`) produce `65100:10110` in Alpha and `65200:10110` in Beta, causing silent import drops unless `rewrite-evpn-rt-asn` (with matching AS or explicit manual RTs `65000:10110` / `65000:50100`) is consistently configured across all sites.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Stage RT/ASN policy changes on a canary VRF (`TENANT-OT-WMS` L3VNI `50200`) before touching `TENANT-ERP`, retain a `checkpoint pre-rt-policy` snapshot on all BGWs, and revert any unintended route-map or `rewrite-evpn-rt-asn` edits immediately using `rollback running-config checkpoint pre-rt-policy`.'
      },
        { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Precondition & Risk: confirm `send-community extended` and consistent L2VNI/L3VNI route-targets on ISN Route Servers before advertising inter-site Type-2/3/5 routes; missing communities silently drop routes on remote BGWs.' }
      ],
    cliConfigs: [
      {
        title: 'Verifying Type-2, Type-3 & Type-5 Re-Origination Attributes on ALPHA-BGW-01 (Simulated evidence)',
        label: 'Verifying Type-2, Type-3 & Type-5 Re-Origination Attributes on ALPHA-BGW-01 (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9336C-FX2 BGW) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show bgp l2vpn evpn route-type 2 10.10.110.51
show bgp l2vpn evpn route-type 3
show bgp l2vpn evpn route-type 5 10.20.211.0/24
show l2route evpn mac-ip all vni 10110
show bgp l2vpn evpn neighbors 10.255.1.1 advertised-routes`
      },
      {
        title: 'Explicit Multi-Site RT Alignment & Stretched vs Local L2VNI NVE Config (Simulated evidence)',
        label: 'Explicit Multi-Site RT Alignment & Stretched vs Local L2VNI NVE Config (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 9336C-FX2 BGW) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
configure terminal
  vrf context TENANT-ERP
    vni 50100
    rd auto
    address-family ipv4 unicast
      route-target import 65000:50100 evpn
      route-target export 65000:50100 evpn
  evpn
    vni 10110 l2
      rd auto
      route-target import 65000:10110
      route-target export 65000:10110
  interface nve1
    member vni 10110
      multisite ingress-replication
    member vni 50100 associate-vrf
  router bgp 65100
    neighbor 10.255.1.1
      remote-as 65001
      ebgp-multihop 3
      address-family l2vpn evpn
        send-community extended
        rewrite-evpn-rt-asn`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show bgp l2vpn evpn route-type 2 10.10.110.51` displays `Next Hop: 10.200.100.1` and `RT: 65000:10110` on `ALPHA-BGW-01`, `show bgp l2vpn evpn route-type 3` lists remote PIPs `10.200.10.21/22`, and `10.20.211.0/24` appears strictly as Type-5 in L3VNI `50100` without any Type-2 host leakage.',
    comparisonTable: {
      title: 'EVPN Route Type Propagation Behavior Across Multi-Site BGWs',
      headers: ['EVPN Route Type', 'Scope Across DCI', 'BGW Next-Hop Advertised to DCI', 'Primary EuroForge Use Case'],
      rows: [
        ['Type-2 (MAC / MAC-IP)', 'Stretched L2VNIs only (e.g., `10110`)', 'Site Anycast VIP (`10.100.100.1`)', 'L2 stretch, ARP suppression, VM vMotion across sites'],
        ['Type-3 (IMET)', 'Stretched L2VNIs only (per BGW)', 'BGW Individual PIP (`10.100.10.11/12`)', 'Inter-site BUM Ingress Replication & DF split-horizon'],
        ['Type-5 (IP Prefix)', 'All shared tenant L3VNIs (`50100`, `50200`)', 'Site Anycast VIP (`10.100.100.1`)', 'Routed non-stretched subnets (`10.10.111.0/24` <-> `10.20.211.0/24`) & WAN prefixes'],
        ['Type-1 / Type-4 (ES)', 'Site-local only (never leaked across DCI)', 'Not propagated over DCI', 'Local vPC / EVPN-MH ES split-horizon inside DC-ALPHA or DC-BETA']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Remote Type-2 and Type-5 routes from DC-BETA appear in `show bgp l2vpn evpn` on ALPHA-BGW-01 as `denied due to extended community` or fail to enter VRF RIB',
        causes: [
          '`DC-ALPHA` uses ASN `65100` and `DC-BETA` uses ASN `65200` with `route-target both auto`, generating mismatched RTs (`65100:50100` vs `65200:50100`).',
          '`rewrite-evpn-rt-asn` was configured in one direction or omitted on the DCI eBGP neighbor.'
        ],
        resolution: [
          'Standardize explicit fabric-wide Route Targets (`65000:50100` for `TENANT-ERP`, `65000:10110` for stretched L2VNI `10110`) across `DC-ALPHA`, `DC-BETA`, and `DR-GAMMA`.',
          'Confirm import acceptance via `show bgp l2vpn evpn vrf TENANT-ERP` and `show ip route vrf TENANT-ERP`.'
        ]
      },
      {
        symptom: 'Host MAC `10.10.110.51` is reachable from `DC-ALPHA`, but inter-site broadcast/ARP traffic in VLAN 110 drops between sites',
        causes: [
          '`member vni 10110` on `ALPHA-BGW-01/02` lacks `multisite ingress-replication`, blocking Type-3 IMET tunnel creation over DCI.',
          'DCI underlay blocks UDP 4789 or lacks reachability to remote BGW PIPs `10.200.10.21/22` (only VIP `10.200.100.1` was advertised).'
        ],
        resolution: [
          'Verify `multisite ingress-replication` is configured under `interface nve1 -> member vni 10110` on every BGW.',
          'Check `show nve peers` on `ALPHA-BGW-01` for `10.200.10.21` and `10.200.10.22` and verify DCI underlay routing advertises both VIP `/32` and PIP `/32` loopbacks.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Auditing EVPN Type-2, Type-3 & Type-5 Re-Origination Across ASN Boundaries',
      objectives: [
        'Compare Type-2 Next-Hop and Router-MAC values before and after BGW re-origination',
        'Confirm non-stretched VLAN 111 emits Type-5 prefixes without Type-2/Type-3 leakage over DCI'
      ],
      steps: [
        'On `ALPHA-LEAF-101`, capture `show bgp l2vpn evpn route-type 2` for local VM `10.10.110.21` and `show bgp l2vpn evpn route-type 5 10.10.111.0/24`.',
        'On `DCI-CARRIER-A` route-server (or `ALPHA-BGW-01 advertised-routes`), inspect the re-originated NLRIs to verify Next-Hop `10.100.100.1`, RMAC rewrite, and absence of L2VNI `10111` Type-2/3 routes.',
        'On `BETA-LEAF-201`, verify `10.10.110.21` points to `10.200.100.1` (BETA-BGW VIP) and never directly to `10.100.2.101`.'
      ]
    },
    interviewQA: [
      { q: 'Why do Multi-Site BGWs advertise Type-2 and Type-5 routes with their Anycast VIP (`10.100.100.1`), yet advertise Type-3 IMET routes with their individual PIP (`10.100.10.11`)?', a: 'B1-B2: Unicast uses the shared VIP for load balancing across both BGWs, while BUM multicast needs unique PIPs to avoid loops. Senior Detail: Anycast VIP enables active-active ECMP across `ALPHA-BGW-01` and `ALPHA-BGW-02` for unicast flows. Type-3 IMET builds Ingress Replication head-end lists for BUM frames; if both BGWs shared one IP for IMET, remote BGWs could not maintain distinct split-horizon peers or prevent duplicate BUM delivery into the remote site. Follow-up: What must the DCI underlay advertise so both mechanisms function? Both the shared VIP `/32` and each BGW’s unique PIP `/32`.', difficulty: 'Foundation' },
      { q: 'What happens to the EVPN Router MAC Extended Community when `ALPHA-BGW-01` re-originates a Type-5 route from `ALPHA-LEAF-101`?', a: 'B1-B2: The BGW replaces the leaf Router MAC with its own BGW Router MAC before sending it across the DCI. Senior Detail: On `ALPHA-LEAF-101`, the Type-5 route carries `ALPHA-LEAF-101`’s system RMAC so intra-site leaves rewrite inner DMAC correctly. Because `BETA-BGW-01` decapsulates and forwards packets only to `ALPHA-BGW`, `ALPHA-BGW` overwrites the RMAC Extended Community with `ALPHA-BGW`’s shared Virtual RMAC (`0200.6464.0001`). When `BETA-LEAF-201` sends L3 traffic toward `10.10.111.0/24`, it uses `BETA-BGW` Virtual RMAC on Segment 1, `BETA-BGW` rewrites DMAC to `ALPHA-BGW` Virtual RMAC on Segment 2, and `ALPHA-BGW` rewrites DMAC to `ALPHA-LEAF-101` RMAC on Segment 3. Follow-up: What occurs if both BGWs in a site have mismatched Virtual RMACs? Asymmetric hardware programming can cause inner-DMAC drop on the standby BGW.', difficulty: 'Intermediate' },
      { q: 'Why must a DCI eBGP Route Server (`DCI-CARRIER-A`) preserve `next-hop-unchanged` and `retain route-target all` for L2VPN EVPN?', a: 'B1-B2: The route server is control-plane only and does not carry VXLAN tunnels, so it must not insert itself into the data path. Senior Detail: If `DCI-CARRIER-A` applies `next-hop-self`, `BETA-BGW-01` would attempt to encapsulate VXLAN UDP 4789 packets directly to the route-server’s peering IP instead of `10.100.100.1`, breaking the VXLAN tunnel. Similarly, without `retain route-target all`, a route server with no local VRF/VNI instances drops all incoming EVPN routes before reflecting them to `DC-BETA` and `DR-GAMMA`. Follow-up: What if `DCI-CARRIER-A` runs `ebgp` without `next-hop-unchanged` by default? NX-OS/IOS-XE eBGP alters Next-Hop unless explicitly overridden.', difficulty: 'Senior' },
      { q: 'Suppose EuroForge runs `AS 65100` in DC-ALPHA and `AS 65200` in DC-BETA with `route-target both auto` on VRF `TENANT-ERP`. Why does `rewrite-evpn-rt-asn` fail when `DCI-CARRIER-A` (`AS 65001`) sits in between?', a: 'B1-B2: Auto-RT embeds the originating site ASN, and an intermediate carrier ASN breaks simple adjacent-ASN rewriting if not carefully matched. Senior Detail: `rewrite-evpn-rt-asn` only replaces the neighbor’s remote ASN (`65001` from the carrier) with the local ASN (`65100`), which does not rewrite an RT stamped with `65200` originated by `DC-BETA` two AS hops away unless `DC-BETA` or the route-server already rewrote it or explicit shared RTs (`65000:50100`) are used. Explicit site-independent RTs (`65000:<VNI>`) eliminate AS-path dependency entirely across 3+ sites (`DC-ALPHA`, `DC-BETA`, `DR-GAMMA`). Follow-up: How can NDFC automate this safely? NDFC VXLAN EVPN Multi-Site templates can push consistent manual RTs or auto-rewrite policies uniformly across all sites.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS VXLAN BGP EVPN Configuration Guide 10.4(x)', url: REFS.nxVxlanEvpn104 },
      { label: 'RFC 7432: BGP MPLS-Based Ethernet VPN', url: REFS.rfc7432 },
      { label: 'RFC 9136: IP Prefix Advertisement in Ethernet VPN (EVPN)', url: REFS.rfc9136 }
    ]
  }, 2.5);

  // =========================================================================
  // 3. ms5d2c-fwd-stretched-l2-vs-l3vni
  // =========================================================================
  addTopic(cisco, CAT, SUB_FWD, {
    id: 'ms5d2c-fwd-stretched-l2-vs-l3vni',
    title: 'Stretched L2VNI Bridging vs Symmetric L3VNI Inter-Site Routing & Encapsulation Boundaries',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Contrast Layer 2 stretched VNI bridging (`VLAN 110 / L2VNI 10110`) against Symmetric IRB L3VNI inter-site routing (`L3VNI 50100`) across EuroForge DC-ALPHA and DC-BETA, pinpointing exact VNI swaps, inner-MAC rewrites, and Anycast Gateway interactions.',
    tags: ['L2VNI', 'L3VNI', 'Symmetric IRB', 'Anycast Gateway', 'VNI Swap', 'EVPN Multi-Site'],
    overview: 'Choosing between stretching an L2VNI across sites versus terminating L2 inside each DC and routing across an L3VNI determines failure domain size, BUM exposure, and suboptimal routing risk. In EuroForge, **VLAN 110 (L2VNI 10110)** is stretched across `DC-ALPHA` and `DC-BETA` for active-active application clustering (`10.10.110.0/24`), whereas **VLAN 111 (`10.10.111.0/24`)** and **VLAN 211 (`10.20.211.0/24`)** are site-local subnets interconnected exclusively via **Symmetric IRB** over `TENANT-ERP` **L3VNI 50100**. Even when VLAN 110 is stretched, intra-subnet flows traverse `L2VNI 10110` end-to-end without TTL decrement, while inter-subnet flows (`VLAN 110 -> VLAN 211`) switch from `L2VNI 10110` at the ingress leaf into `L3VNI 50100` for the fabric and DCI transit.',
    keyConcepts: [
      { term: 'Stretched L2VNI Bridging (Same-Subnet Inter-Site)', detail: 'For `10.10.110.21` (`DC-ALPHA`) talking to `10.10.110.51` (`DC-BETA`), the ingress leaf (`ALPHA-LEAF-101`) bridges into `L2VNI 10110` and encapsulates to `ALPHA-BGW` VIP `10.100.100.1` with VNI `10110`. All three VXLAN hops (`Leaf -> ALPHA-BGW -> BETA-BGW -> BETA-LEAF`) carry **L2VNI 10110**, inner IP TTL stays unchanged, and inner SMAC/DMAC belong to the endpoints.' },
      { term: 'Symmetric IRB over L3VNI (Different-Subnet Inter-Site)', detail: 'For `10.10.110.21` (`VLAN 110`) talking to `10.20.211.51` (`VLAN 211` in `DC-BETA`), `ALPHA-LEAF-101` terminates `VLAN 110` at the **Distributed Anycast Gateway (`10.10.110.1`)**, decrements IP TTL by 1, and routes into **L3VNI 50100**. Every VXLAN segment (`Leaf -> ALPHA-BGW -> BETA-BGW -> BETA-LEAF`) carries `L3VNI 50100` with inner DMAC rewritten at each VTEP boundary to the next VTEP’s RMAC, until `BETA-LEAF-201` routes into `VLAN 211` and rewrites DMAC to the destination host.' },
      { term: 'Distributed Anycast Gateway Independence & ARP Isolation', detail: 'Both `ALPHA-LEAF-101..104` and `BETA-LEAF-201..204` share identical SVI `Vlan110` IP `10.10.110.1/24` and `fabric forwarding anycast-gateway-mac 2020.0000.00aa`. Because `fabric forwarding` intercepts ARP for `10.10.110.1` locally and drops/filters local gateway MAC frames from crossing the DCI, hosts in `DC-ALPHA` and `DC-BETA` always use their local leaf as default gateway without tromboning.' },
      { term: 'Ingress Routing vs Suboptimal Hairpinning in Stretched Subnets', detail: 'In a stretched L2VNI (`10.10.110.0/24`), if `10.10.110.21` in `DC-ALPHA` talks to a **different** subnet `10.20.211.51` in `DC-BETA`, `ALPHA-LEAF-101` performs L3 lookup locally (`VLAN 110 -> L3VNI 50100`) and sends routed VXLAN straight to `ALPHA-BGW`, avoiding any L2 stretch trombone.' }
    ],
    architectureDetails: [
      {
        term: 'L2VNI 10110 Bridging vs L3VNI 50100 Symmetric Routing Header Boundaries',
        title: 'L2VNI 10110 Bridging vs L3VNI 50100 Symmetric Routing Header Boundaries',
        detail: 'Inner/Outer encapsulation comparison:\n```\nMode A: Stretched L2VNI Bridging (10.10.110.21 -> 10.10.110.51)\n  VNI across all 3 tunnels : 10110 (L2VNI)\n  Inner SMAC / DMAC        : Host-A MAC / Host-B MAC (unchanged across BGWs)\n  IP TTL Decrement         : 0 (pure L2 bridge across DCI)\n\nMode B: Symmetric IRB L3VNI Routing (10.10.110.21 -> 10.20.211.51)\n  VNI across all 3 tunnels : 50100 (L3VNI)\n  Seg 1 Inner SMAC / DMAC  : ALPHA-LEAF-101 RMAC / ALPHA-BGW Virtual RMAC\n  Seg 2 Inner SMAC / DMAC  : ALPHA-BGW Virtual RMAC / BETA-BGW Virtual RMAC\n  Seg 3 Inner SMAC / DMAC  : BETA-BGW Virtual RMAC / BETA-LEAF-201 RMAC\n  IP TTL Decrement         : -1 at ALPHA-LEAF-101 (and -1 at each L3 hop if routed further)\n```'
      },
      {
        term: 'Local-Only L2VNI Design Advantage (VLAN 111 / 211)',
        title: 'Local-Only L2VNI Design Advantage (VLAN 111 / 211)',
        detail: 'Whenever an application does not require live L2 mobility across sites, keeping `VLAN 111` local to `DC-ALPHA` and `VLAN 211` local to `DC-BETA` shrinks Type-2 MAC/IP tables on all leaves, keeps Type-3 IMET BUM replication strictly site-internal, and routes all inter-site flows cleanly via `L3VNI 50100`.'
      },
      {
        term: 'Preconditions & Risk Warning',
        title: 'Preconditions & Risk Warning',
        detail: 'Never stretch a VLAN (`110`) across sites without configuring identical `fabric forwarding anycast-gateway-mac`, identical SVI IP/mask (`10.10.110.1/24`), and `ip arp suppression` on every participating leaf. Mismatched Anycast Gateway MACs across `DC-ALPHA` and `DC-BETA` cause silent asymmetric ARP/ND failures after VM migration.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'To de-stretch a misbehaving L2VNI (`10110`) back to site-isolated mode without tearing down L3 routing, remove `multisite ingress-replication` from `member vni 10110` on `ALPHA-BGW-01/02` and `BETA-BGW-01/02` (or rollback via `checkpoint pre-l2-stretch`), keeping `L3VNI 50100` active.'
      }
    ],
    cliConfigs: [
      {
        title: 'Stretched L2VNI 10110 & Symmetric L3VNI 50100 Verification on ALPHA-LEAF-101 (Simulated evidence)',
        label: 'Stretched L2VNI 10110 & Symmetric L3VNI 50100 Verification on ALPHA-LEAF-101 (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 93180YC-FX3) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show interface vlan110 | include Internet|Hardware|VRF
show ip route 10.20.211.51 vrf TENANT-ERP
show l2route evpn mac all vni 10110
show system internal l2fwder mac | include 10110
show nve vni 50100 detail`
      },
      {
        title: 'Anycast Gateway & Symmetric IRB Leaf Configuration for TENANT-ERP (Simulated evidence)',
        label: 'Anycast Gateway & Symmetric IRB Leaf Configuration for TENANT-ERP (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 93180YC-FX3) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
configure terminal
  fabric forwarding anycast-gateway-mac 2020.0000.00aa
  vlan 110
    name ERP-STRETCHED-APP
    vn-segment 10110
  vlan 501
    name TENANT-ERP-L3VNI-TRANSIT
    vn-segment 50100
  interface vlan501
    no shutdown
    vrf member TENANT-ERP
    ip forward
  interface vlan110
    no shutdown
    vrf member TENANT-ERP
    ip address 10.10.110.1/24
    fabric forwarding mode anycast-gateway
  interface nve1
    member vni 10110
      suppress-arp
      ingress-replication protocol bgp
    member vni 50100 associate-vrf`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show ip route 10.20.211.51 vrf TENANT-ERP` on `ALPHA-LEAF-101` shows `segid: 50100 tunnelid: 0x0a646401` (`10.100.100.1` BGW VIP) with `RMAC` from `ALPHA-BGW`, while `show l2route evpn mac all vni 10110` resolves remote `10.10.110.51` MAC directly to `10.100.100.1`.',
    comparisonTable: {
      title: 'Stretched L2VNI Bridging vs Symmetric L3VNI Inter-Site Routing',
      headers: ['Engineering Criterion', 'Stretched L2VNI (VLAN 110 / VNI 10110)', 'Symmetric L3VNI (VRF TENANT-ERP / VNI 50100)'],
      rows: [
        ['IP Subnet Topology', 'Same subnet across sites (`10.10.110.0/24`)', 'Separate subnets per site (`10.10.111.0/24` vs `10.20.211.0/24`)'],
        ['VXLAN Header VNI', 'L2VNI (`10110`)', 'L3VNI (`50100`)'],
        ['BGW Lookup Operation', 'MAC bridge table lookup in VNI `10110`', 'L3 VRF FIB lookup in `TENANT-ERP` + RMAC rewrite'],
        ['BUM / Broadcast Exposure', 'Crosses DCI via Type-3 IMET (mitigated by ARP suppression)', 'Zero L2 BUM crosses DCI'],
        ['Recommended Default Design', 'Exception only (legacy L2 clusters / live vMotion)', 'Preferred default for resilient multi-site separation']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Hosts in stretched VLAN 110 (`DC-ALPHA`) can ping local Anycast Gateway `10.10.110.1`, but inter-site traffic to `10.20.211.51` (`DC-BETA`) drops at `ALPHA-BGW-01`',
        causes: [
          'L3VNI `50100` transit SVI (`interface vlan501`) lacks `ip forward` or `member vni 50100 associate-vrf` is missing on `ALPHA-BGW-01`.',
          'Symmetric L3VNI `50100` ID mismatch between `DC-ALPHA` and `DC-BETA` without explicit asymmetric VNI mapping.'
        ],
        resolution: [
          'Verify `show nve vni 50100 detail` shows `State: Up`, `Mode: L3`, and `VRF: TENANT-ERP` on all leaves and BGWs.',
          'Confirm `interface vlan501` has `vrf member TENANT-ERP`, `ip forward`, and `no shutdown` on every leaf and BGW.'
        ]
      },
      {
        symptom: 'Host in `DC-ALPHA` VLAN 110 resolves ARP for `10.10.110.1` to an old gateway MAC and loses connectivity after migrating from `DC-BETA`',
        causes: [
          '`BETA-LEAF` and `ALPHA-LEAF` were provisioned with different `fabric forwarding anycast-gateway-mac` addresses.',
          'Host OS cached the old gateway MAC while local leaf expects `2020.0000.00aa`.'
        ],
        resolution: [
          'Audit `show running-config | include anycast-gateway-mac` across all leaves in `DC-ALPHA`, `DC-BETA`, and `DR-GAMMA` to ensure identical `2020.0000.00aa`.',
          'Flush stale host ARP cache or trigger a gratuitous ARP upon VM migration completion.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Comparing VNI Encapsulation & Inner MAC Headers for L2VNI 10110 vs L3VNI 50100',
      objectives: [
        'Observe L2VNI `10110` preservation across BGWs for intra-subnet inter-site traffic',
        'Observe L3VNI `50100` RMAC chaining across `ALPHA-LEAF-101 -> ALPHA-BGW -> BETA-BGW -> BETA-LEAF-201`'
      ],
      steps: [
        'Trace a ping from `10.10.110.21` (`DC-ALPHA`) to `10.10.110.51` (`DC-BETA`) and inspect `show bgp l2vpn evpn` Type-2 RMAC and VNI fields on both BGWs.',
        'Trace a ping from `10.10.110.21` (`VLAN 110`) to `10.20.211.51` (`VLAN 211`) and record `show ip route vrf TENANT-ERP` tunnel IDs and RMACs at every hop.',
        'Verify `ttl` on received ICMP packets at `10.20.211.51` vs `10.10.110.51` to confirm L3 decrement vs L2 transparency.'
      ]
    },
    interviewQA: [
      { q: 'Why does Cisco EVPN use Symmetric IRB (`L3VNI 50100`) instead of Asymmetric IRB in multi-site fabrics?', a: 'B1-B2: Symmetric IRB lets leaves hold only their locally attached VLANs/L2VNIs while routing everything else over a single shared VRF L3VNI. Senior Detail: In Asymmetric IRB, an ingress leaf must host every destination L2VNI locally to bridge after routing, forcing every leaf in `DC-ALPHA` and `DC-BETA` to carry all VLANs and MACs across all sites. Symmetric IRB routes from source L2VNI into `L3VNI 50100` at the ingress leaf and back into the destination L2VNI at the egress leaf, bounding L2VNI configuration strictly to leaves that actually host that VLAN. Follow-up: What happens on `ALPHA-BGW-01` if a packet arrives in `L3VNI 50100`? `ALPHA-BGW-01` performs a `TENANT-ERP` VRF lookup and keeps the packet in `L3VNI 50100` across the DCI.', difficulty: 'Foundation' },
      { q: 'Does a packet sent from `10.10.110.21` (`DC-ALPHA`) to `10.10.110.51` (`DC-BETA`) decrement its IP TTL at `ALPHA-BGW-01` or `BETA-BGW-01`?', a: 'B1-B2: No, because both hosts are in stretched VLAN 110, so the BGWs bridge it inside L2VNI 10110. Senior Detail: Only the **outer** VXLAN underlay IP header decrements TTL across Spine and DCI carrier routers. The **inner** tenant IP header is untouched because `ALPHA-LEAF-101`, `ALPHA-BGW`, `BETA-BGW`, and `BETA-LEAF-201` forward purely by inner DMAC lookup inside `L2VNI 10110`. Follow-up: When does the inner IP TTL decrement? When `10.10.110.21` sends traffic to a different subnet such as `10.20.211.51`, where `ALPHA-LEAF-101` routes via `Vlan110` Anycast Gateway into `L3VNI 50100`.', difficulty: 'Intermediate' },
      { q: 'How does `ALPHA-LEAF-101` avoid sending traffic from `10.10.110.21` to `10.20.211.51` to `DC-BETA` before routing it?', a: 'B1-B2: Every leaf hosts the Distributed Anycast Gateway for VLAN 110 locally, so routing happens right at the ingress leaf. Senior Detail: `ALPHA-LEAF-101` owns `10.10.110.1/24` with `fabric forwarding mode anycast-gateway`. When `10.10.110.21` ARPs for its default gateway and sends a packet destined for `10.20.211.51`, `ALPHA-LEAF-101` intercepts the frame locally, looks up `10.20.211.51` in `TENANT-ERP` (`L3VNI 50100`), and encapsulates directly to `ALPHA-BGW` VIP `10.100.100.1` — zero L2 tromboning across the DCI. Follow-up: What happens if a leaf accidentally deletes `interface vlan110` while keeping VLAN 110 trunked to a server? The server loses its local gateway and traffic fails unless routed through another leaf.', difficulty: 'Senior' },
      { q: 'In EuroForge, an engineer forgot to enable `suppress-arp` on stretched `L2VNI 10110` across `DC-ALPHA` and `DC-BETA`. What operational impact occurs during normal traffic vs a DCI link brownout?', a: 'B1-B2: ARP requests flood across the DCI between sites instead of being answered locally by each leaf. Senior Detail: Without `suppress-arp`, every broadcast ARP Request in `DC-ALPHA` traverses `ALPHA-BGW -> DCI -> BETA-BGW -> all DC-BETA leaves` via Type-3 IMET Ingress Replication, wasting DCI bandwidth and exposing `DC-BETA` leaves to `DC-ALPHA` ARP bursts. During a DCI brownout, remote hosts fail to resolve ARP even when EVPN Type-2 MAC/IP entries already exist in the local L2RIB, whereas `suppress-arp` answers ARP locally from the leaf’s Type-2 cache (`proxy-arp`) without crossing the DCI. Follow-up: Which two prerequisites does `suppress-arp` require on NX-OS? `hardware access-list tcam region arp-ether` allocation (platform-dependent on EX/FX) and Type-2 MAC+IP routes.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS VXLAN BGP EVPN Configuration Guide 10.4(x)', url: REFS.nxVxlanEvpn104 },
      { label: 'RFC 8365: A Network Virtualization Overlay Solution Using EVPN', url: REFS.rfc8365 }
    ]
  }, 2.5);

  // =========================================================================
  // 4. ms5d2c-fwd-shared-svc-fw-wan
  // =========================================================================
  addTopic(cisco, CAT, SUB_FWD, {
    id: 'ms5d2c-fwd-shared-svc-fw-wan',
    title: 'Shared Services, Stateful Firewall Integration & Corporate WAN Return-Path Dependencies',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Architect cross-VRF shared services (`TENANT-SHARED` L3VNI `50900`), stateful firewall service insertion (`FW-ALPHA-HA` / `FW-BETA-HA`), and corporate WAN ingress/egress across EuroForge sites without asymmetric state drops or cross-site firewall tromboning.',
    tags: ['Shared Services', 'Route Leaking', 'NGFW', 'FW-ALPHA-HA', 'WAN Return Path', 'Asymmetry'],
    overview: 'Real-world enterprise multi-site fabrics rarely forward inside isolated VRFs alone. In EuroForge, `TENANT-ERP` (`L3VNI 50100`) and `TENANT-OT-WMS` (`L3VNI 50200`) must reach centralized DNS/AD/NTP inside `TENANT-SHARED` (`L3VNI 50900`), pass east-west inter-tenant or north-south traffic through active-standby stateful firewalls (`FW-ALPHA-HA` on `ALPHA-LEAF-103/104` and `FW-BETA-HA` on `BETA-LEAF-203/204`), and exchange prefixes with the corporate WAN (`172.16.0.0/16`). Every one of these integrations introduces **return-path symmetry dependencies**: if forward traffic exits via `DC-ALPHA` (`FW-ALPHA-HA` or `WAN-RTR-ALPHA`) while return traffic re-enters via `DC-BETA` (`FW-BETA-HA` or `WAN-RTR-BETA`), stateful TCP sessions drop silently.',
    keyConcepts: [
      { term: 'Cross-VRF Route Leaking vs Fusion/Firewall Hairpinning', detail: 'For trusted shared infrastructure (`TENANT-SHARED` `10.90.0.0/24` hosting DNS `10.90.0.53`), **EVPN VRF Route Leaking** (`route-target import 65000:50900` filtered via `import map`) lets `ALPHA-LEAF-101` route directly from `L3VNI 50100` into `L3VNI 50900` in hardware. For untrusted inter-tenant flows (`TENANT-OT-WMS` <-> `TENANT-ERP`), routes must **not** leak directly; traffic must transit `FW-ALPHA-HA` or `FW-BETA-HA` using VRF-Lite subinterfaces or PBR.' },
      { term: 'Local-Site Firewall Affinity vs Cross-Site Tromboning', detail: 'Both `FW-ALPHA-HA` and `FW-BETA-HA` should advertise tenant/WAN routes with site-local preference (e.g., higher `local-preference` or shorter AS-Path inside each site) so `DC-ALPHA` leaves hit `FW-ALPHA-HA` and `DC-BETA` leaves hit `FW-BETA-HA` rather than tromboning across the DCI for local inspection.' },
      { term: 'Stateful Return-Path Symmetry Over Multi-Site DCI', detail: 'When `10.10.110.21` in `DC-ALPHA` traverses `FW-ALPHA-HA` to reach a corporate WAN server (`172.16.50.10`) or an active app in `DC-BETA`, the return packet **must** re-enter `FW-ALPHA-HA` unless both firewalls share active state sync (rare across WAN/DCI latency). Achieving this requires site-specific NAT/SNAT, `/25` or more-specific host/site prefixes on the WAN edge, or active-standby WAN failover.' },
      { term: 'BGW Re-Origination of External Type-5 WAN & Firewall Routes', detail: 'When `ALPHA-LEAF-103` (Service/Border Leaf) learns `172.16.0.0/16` from `WAN-RTR-ALPHA` over VRF-Lite eBGP and redistributes/originates it as EVPN Type-5 in `TENANT-ERP`, `ALPHA-BGW-01/02` automatically re-originate that Type-5 route across the DCI to `DC-BETA` as a backup WAN path (with lower `local-preference` than `DC-BETA`’s own `WAN-RTR-BETA`).' }
    ],
    architectureDetails: [
      {
        term: 'EuroForge Shared Services, NGFW & WAN Traffic Matrix',
        title: 'EuroForge Shared Services, NGFW & WAN Traffic Matrix',
        detail: 'Cross-VRF & stateful service boundaries:\n```\n1. Direct Hardware Route Leak (Trusted Shared DNS/AD):\n   TENANT-ERP (L3VNI 50100) <---[RT 65000:50900 + prefix-list]---> TENANT-SHARED (L3VNI 50900)\n\n2. Stateful NGFW Inter-VRF Enforcement (Untrusted OT <-> ERP):\n   TENANT-OT-WMS (Leaf 101) --[L3VNI 50200]--> ALPHA-LEAF-103/104 --[VRF-Lite]--> FW-ALPHA-HA\n                                                                         |\n   TENANT-ERP    (BETA-201) <--[DCI L3VNI 50100]-- ALPHA-BGW <--[Leaf 103/104]--+\n\n3. Corporate WAN Return-Path Rule:\n   DC-ALPHA Subnets (10.10.111.0/24) preferred via WAN-RTR-ALPHA (LP 200 / MED 10)\n   DC-BETA  Subnets (10.20.211.0/24) preferred via WAN-RTR-BETA  (LP 200 / MED 10)\n   Stretched 10.10.110.0/24 requires SNAT or Primary-WAN-Active pinning to prevent FW asymmetry!\n```'
      },
      {
        term: 'Dual-Site NGFW Split-Brain & Active-Active Trap',
        title: 'Dual-Site NGFW Split-Brain & Active-Active Trap',
        detail: 'If `FW-ALPHA-HA` and `FW-BETA-HA` operate as independent HA clusters (the safest design across DCI), stretched `VLAN 110` (`10.10.110.0/24`) presents a subtle hazard: a remote WAN router receiving `10.10.110.0/24` identically from both `DC-ALPHA` and `DC-BETA` may ECMP-hash forward traffic via `FW-ALPHA-HA` and return traffic via `FW-BETA-HA`. Mitigate this using host-route `/32` advertisement from the leaf hosting the active VM (Egress Route Optimization) or source NAT per firewall cluster.'
      },
      {
        term: 'Preconditions & Risk Warning',
        title: 'Preconditions & Risk Warning',
        detail: 'Never leak `0.0.0.0/0` blindly between `TENANT-SHARED` and production VRFs (`TENANT-ERP`, `TENANT-OT-WMS`) via unfiltered `route-target import`, or you will silently bypass `FW-ALPHA-HA` / `FW-BETA-HA` inspection and create routing loops between WAN and Shared Services.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Always apply explicit `import map` prefix-lists (`10.90.0.0/24` only) when configuring EVPN route leaking, capture `checkpoint pre-shared-svc-leak` on BGWs and Leaves, and roll back instantly with `rollback running-config checkpoint pre-shared-svc-leak` if unexpected routes leak into tenant VRFs.'
      }
    ],
    cliConfigs: [
      {
        title: 'Filtered EVPN Cross-VRF Route Leaking for TENANT-SHARED DNS/AD (Simulated evidence)',
        label: 'Filtered EVPN Cross-VRF Route Leaking for TENANT-SHARED DNS/AD (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 93180YC-FX3 / BGW) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
configure terminal
  ip prefix-list PL-SHARED-SVC-IN seq 10 permit 10.90.0.0/24 le 32
  ip prefix-list PL-SHARED-SVC-IN seq 20 permit 10.90.1.0/24 le 32
  route-map RM-IMPORT-SHARED permit 10
    match ip address prefix-list PL-SHARED-SVC-IN
  vrf context TENANT-ERP
    vni 50100
    address-family ipv4 unicast
      import vrf default 100 map RM-IMPORT-SHARED
      route-target import 65000:50100 evpn
      route-target import 65000:50900 evpn
      route-target export 65000:50100 evpn
      import map RM-IMPORT-SHARED`
      },
      {
        title: 'Inspecting Leaked Routes, Service-Leaf NGFW Next-Hops & WAN Type-5 Return Paths (Simulated evidence)',
        label: 'Inspecting Leaked Routes, Service-Leaf NGFW Next-Hops & WAN Type-5 Return Paths (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (Nexus 93180YC-FX3) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show ip route 10.90.0.53 vrf TENANT-ERP
show ip route 172.16.50.10 vrf TENANT-ERP
show bgp l2vpn evpn 172.16.0.0/16
show ip bgp vrf TENANT-ERP neighbors 192.168.103.2 received-routes
show nve vni 50900 detail`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show ip route 10.90.0.53 vrf TENANT-ERP` displays the leaked route tagged `segid: 50900` via `TENANT-SHARED` without leaking non-matching subnets, and `show bgp l2vpn evpn 172.16.0.0/16` shows `ALPHA-LEAF-103` preferred inside `DC-ALPHA` over the remote `ALPHA-BGW` backup path.',
    comparisonTable: {
      title: 'Shared Services & Inter-VRF Integration Patterns in Multi-Site EVPN',
      headers: ['Integration Pattern', 'Data-Plane Path', 'Security Inspection', 'Primary Failure / Asymmetry Risk'],
      rows: [
        ['Filtered EVPN Route Leaking (`import map`)', 'Direct Leaf-to-Leaf / BGW hardware forwarding (`L3VNI 50900`)', 'ACL / micro-segmentation only (stateless)', 'Over-broad `import map` accidentally leaks `0.0.0.0/0`'],
        ['VRF-Lite NGFW Service Leaf (`FW-ALPHA-HA`)', 'Leaf -> Service Leaf -> NGFW -> Service Leaf -> Dest', 'Full L7 stateful NGFW inspection', 'Asymmetric forward via `FW-ALPHA-HA` & return via `FW-BETA-HA`'],
        ['Multi-Site WAN Edge (`WAN-RTR-ALPHA/BETA`)', 'Service/Border Leaf eBGP Type-5 across DCI', 'WAN firewall / VRFs at site egress', 'Stretched `/24` (`10.10.110.0/24`) ECMP split on WAN core']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Clients in `TENANT-ERP` (`DC-ALPHA`) reach `10.90.0.53` (`TENANT-SHARED`), but TCP handshakes to `TENANT-OT-WMS` servers fail after SYN-ACK',
        causes: [
          'Forward packet from `DC-ALPHA` traverses `FW-ALPHA-HA`, while `TENANT-OT-WMS` return traffic hits `FW-BETA-HA` because `DC-BETA` advertised a shorter/preferred route back toward `TENANT-ERP`.',
          'Stateful TCP inspection on `FW-BETA-HA` drops the SYN-ACK/ACK with no matching session state.'
        ],
        resolution: [
          'Align BGP `local-preference` and MED on `FW-ALPHA-HA` and `FW-BETA-HA` so each site uses its own firewall symmetrically, or anchor inter-VRF policy to a single active firewall pair per flow.',
          'Verify symmetrical next-hop paths via `show ip route vrf TENANT-ERP` and `show ip route vrf TENANT-OT-WMS` in both sites.'
        ]
      },
      {
        symptom: '`TENANT-ERP` hosts in `DC-BETA` cannot reach `10.90.0.53` (`TENANT-SHARED` in `DC-ALPHA`) even though `DC-ALPHA` hosts can',
        causes: [
          '`TENANT-SHARED` (`L3VNI 50900`) was leaked inside `DC-ALPHA` leaves, but `ALPHA-BGW-01/02` lacked `TENANT-SHARED` VRF/L3VNI `50900` configuration to re-originate `10.90.0.0/24` across the DCI.',
          'Or `BETA-BGW-01/02` lacked `import map` allowing `65000:50900` into `TENANT-ERP`.'
        ],
        resolution: [
          'Ensure `vrf context TENANT-SHARED` (`vni 50900`) and `member vni 50900 associate-vrf` exist on all BGWs (`ALPHA-BGW` and `BETA-BGW`).',
          'Verify `show bgp l2vpn evpn 10.90.0.0/24` appears in `TENANT-ERP` RIB on `BETA-LEAF-201`.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Validating Filtered Shared-Services Leaking & WAN Return-Path Symmetry',
      objectives: [
        'Leak `10.90.0.0/24` (`TENANT-SHARED`) into `TENANT-ERP` using strict `import map` prefix filtering',
        'Verify site-local NGFW and WAN preference avoids cross-site asymmetric drops'
      ],
      steps: [
        'Configure `PL-SHARED-SVC-IN` and `RM-IMPORT-SHARED` on `ALPHA-LEAF-101`, `ALPHA-BGW-01`, and `BETA-LEAF-201`, then confirm `10.90.0.53` enters `TENANT-ERP` while unrelated `TENANT-SHARED` management prefixes do not.',
        'Inspect `show bgp l2vpn evpn 172.16.0.0/16` on `ALPHA-LEAF-101` and `BETA-LEAF-201` to confirm each leaf prefers its local site WAN border leaf (`local-pref 200`) over the remote BGW path (`local-pref 100`).',
        'Simulate failure of `WAN-RTR-ALPHA` uplink and verify `ALPHA-LEAF-101` seamlessly fails over to the `ALPHA-BGW` -> `BETA-BGW` -> `WAN-RTR-BETA` Type-5 path.'
      ]
    },
    interviewQA: [
      { q: 'Why is cross-VRF EVPN route leaking (`L3VNI 50100 <-> L3VNI 50900`) suitable for DNS/AD (`TENANT-SHARED`), yet dangerous between `TENANT-OT-WMS` and `TENANT-ERP`?', a: 'B1-B2: Route leaking bypasses firewalls and routes directly in switch hardware, which is fine for trusted core services but unsafe across security zones. Senior Detail: Hardware VRF leaking exchanges prefixes directly in ASIC FIB tables between `L3VNI 50100` and `L3VNI 50900` at line rate with zero stateful inspection. Industrial `TENANT-OT-WMS` and corporate `TENANT-ERP` require L7 policy enforcement, IDS/IPS, and connection tracking via `FW-ALPHA-HA`/`FW-BETA-HA`, so their routes must only traverse via VRF-Lite firewall peering. Follow-up: What happens if `import map` is omitted on `route-target import 65000:50900`? Every route inside `TENANT-SHARED` — including management or default routes — leaks into `TENANT-ERP`.', difficulty: 'Foundation' },
      { q: 'How does NX-OS prevent a routing loop when `TENANT-ERP` leaks `10.90.0.0/24` from `TENANT-SHARED` across Multi-Site BGWs?', a: 'B1-B2: Leaked routes carry a different Route Target and are tagged so BGWs do not re-export leaked routes back to their originating VRF. Senior Detail: In EVPN route leaking (`import map` on VRF), NX-OS imports Type-5 routes tagged with `65000:50900` into `TENANT-ERP`’s local VRF RIB without re-originating those imported routes under `TENANT-ERP`’s export RT (`65000:50100`). Every site VRF performs the same controlled import from `65000:50900`, preventing mutual redistribution loops. Follow-up: Why must `TENANT-SHARED` (`L3VNI 50900`) still exist on `ALPHA-BGW` and `BETA-BGW`? So `10.90.0.0/24` propagates across the DCI inside `L3VNI 50900` to reach remote sites.', difficulty: 'Intermediate' },
      { q: 'A corporate WAN server (`172.16.50.10`) connects to a stretched VLAN 110 VM (`10.10.110.21`) hosted in `DC-ALPHA`. Both `DC-ALPHA` and `DC-BETA` advertise `10.10.110.0/24` to the WAN through stateful firewalls `FW-ALPHA-HA` and `FW-BETA-HA`. Why do sessions intermittently fail?', a: 'B1-B2: The WAN sees equal-cost paths to `10.10.110.0/24` through both DCs, sending return packets through the wrong firewall. Senior Detail: When `10.10.110.21` initiates outbound traffic via `FW-ALPHA-HA` to `172.16.50.10`, `FW-ALPHA-HA` builds TCP state. If the WAN router ECMP-hashes return traffic for `10.10.110.0/24` toward `WAN-RTR-BETA` -> `FW-BETA-HA`, `FW-BETA-HA` has no session entry and drops the packets (asymmetric firewall drop). Solutions include advertising host `/32` routes from the active site’s firewall/border, applying source NAT on `FW-ALPHA-HA` / `FW-BETA-HA`, or setting `DC-ALPHA` active / `DC-BETA` standby (`AS-Path prepend` / `MED`) for WAN ingress into stretched subnets. Follow-up: Does this same issue affect non-stretched `10.10.111.0/24`? Only if `DC-BETA` also originates `10.10.111.0/24` to the WAN with equal metric.', difficulty: 'Senior' },
      { q: 'How can `DC-ALPHA` retain local WAN exit via `WAN-RTR-ALPHA` while seamlessly failing over across the DCI to `WAN-RTR-BETA` if `WAN-RTR-ALPHA` fails?', a: 'B1-B2: Advertise `172.16.0.0/16` from both WAN routers into their local border leaves, giving the local site higher BGP local-preference. Senior Detail: `ALPHA-LEAF-103` imports `172.16.0.0/16` from `WAN-RTR-ALPHA` with `local-preference 200` and originates it into `DC-ALPHA` EVPN Type-5 (`L3VNI 50100`). `ALPHA-BGW-01/02` also receive `172.16.0.0/16` from `DC-BETA` (`BETA-LEAF-203`) via DCI with `local-preference 100` (or lowered by route-map on DCI import). Normal `DC-ALPHA` traffic exits locally via `WAN-RTR-ALPHA`; if `WAN-RTR-ALPHA` drops, BGP withdraws the `LP 200` route and `ALPHA-LEAF-101` instantly shifts to the `LP 100` path via `ALPHA-BGW -> DCI -> BETA-BGW -> WAN-RTR-BETA`. Follow-up: What risk occurs during failover if `FW-ALPHA-HA` and `FW-BETA-HA` sit inline? Existing TCP flows still require re-establishment unless state is synced.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS VXLAN Route Leaking Guide 10.4(x)', url: REFS.nxVxlanRouteLeak104 },
      { label: 'Cisco Nexus 9000 NX-OS Advanced BGP Guide 10.4(x)', url: REFS.nxBgp104 }
    ]
  }, 2.5);

  // =========================================================================
  // 5. ms5d2c-fwd-walks-01-to-04
  // =========================================================================
  addTopic(cisco, CAT, SUB_FWD, {
    id: 'ms5d2c-fwd-walks-01-to-04',
    title: 'Multi-Site Packet Walks #01–#04: Same-Site L2/IRB vs Remote Stretched L2VNI & L3VNI',
    level: 'Principal',
    studyTime: '3.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Trace baseline steady-state EuroForge packet walks #01 through #04 hop-by-hop: confirming zero BGW traversal for intra-site L2 and IRB flows versus 3-tunnel BGW decap/re-encap for remote stretched L2VNI 10110 and symmetric L3VNI 50100 routing.',
    tags: ['Packet Walk', 'Same-Site L2', 'Symmetric IRB', 'Stretched L2VNI', 'L3VNI 50100', 'EuroForge'],
    overview: 'Before diagnosing multi-site faults, an architect must trace steady-state packet headers byte-by-byte across EuroForge’s three encapsulation domains (`DC-ALPHA`, `DCI-CARRIER-A/B`, `DC-BETA`). Packet Walks **#01** and **#02** establish the golden intra-site rule: traffic between two leaves in `DC-ALPHA` **never** hairpins through `ALPHA-BGW-01/02`. Packet Walks **#03** and **#04** then isolate the two fundamental inter-site forwarding modes: stretched `L2VNI 10110` bridging versus `L3VNI 50100` Symmetric IRB routing.',
    keyConcepts: [
      { term: 'Golden Rule: Intra-Site Flows Never Hairpin BGW', detail: 'In Walks #01 and #02, `ALPHA-LEAF-101` receives direct EVPN Type-2/Type-5 routes from `ALPHA-SPINE-101/102` pointing to `10.100.2.102`, bypassing `ALPHA-BGW-01/02` completely.' },
      { term: 'Single-Encap Fabric vs Three-Segment Multi-Site Stitch', detail: 'Intra-site traffic uses 1 VXLAN tunnel (`10.100.2.101 -> 10.100.2.102`). Inter-site traffic in Walks #03 and #04 uses 3 sequential tunnels (`Leaf -> ALPHA-BGW VIP`, `ALPHA-BGW VIP -> BETA-BGW VIP`, `BETA-BGW VIP -> BETA-LEAF`).' },
      { term: 'VNI Preservation vs RMAC Chaining', detail: 'Walk #03 preserves `L2VNI 10110` and endpoint MACs across all 3 tunnels; Walk #04 switches to `L3VNI 50100` at the ingress leaf and chains inner RMACs at every VTEP hop.' },
      { term: 'Anycast Gateway Local Interception', detail: 'In Walks #02 and #04, `ALPHA-LEAF-101` terminates the host’s default gateway (`10.10.110.1`, MAC `2020.0000.00aa`) locally so L3 routing begins immediately at ingress.' }
    ],
    architectureDetails: [
      {
        term: 'Multi-Site Packet Walk #01: Same-Site L2 Bridging (DC-ALPHA VLAN 110 -> VLAN 110, Zero BGW)',
        title: 'Multi-Site Packet Walk #01: Same-Site L2 Bridging (DC-ALPHA VLAN 110 -> VLAN 110, Zero BGW)',
        detail: [
          '1. **Source / Dest Endpoint**: `10.10.110.21` (`0050.56aa.0101`, `DC-ALPHA`) -> `10.10.110.22` (`0050.56aa.0102`, `DC-ALPHA`).',
          '2. **Tenant VRF**: `TENANT-ERP` (L2 switching only; VRF context owns SVI `Vlan110`).',
          '3. **VLANs & VNIs**: Ingress `VLAN 110` -> `L2VNI 10110` -> Egress `VLAN 110`.',
          '4. **Ingress Leaf**: `ALPHA-LEAF-101` (VTEP `10.100.2.101`, Eth1/10).',
          '5. **Local BGW**: **None** — intra-site traffic MUST NOT hairpin through `ALPHA-BGW-01/02`.',
          '6. **DCI Transport**: **None** (stays strictly inside `DC-ALPHA` Spine-Leaf underlay).',
          '7. **Remote BGW**: **None**.',
          '8. **Egress Leaf**: `ALPHA-LEAF-102` (VTEP `10.100.2.102`, Eth1/10).',
          '9. **Control-Plane Dependencies**: `ALPHA-LEAF-102` advertises EVPN Type-2 (`0050.56aa.0102` + `10.10.110.22`, NH `10.100.2.102`, RT `65000:10110`) via `ALPHA-SPINE-101/102` RR; `suppress-arp` answers initial ARP locally on `ALPHA-LEAF-101`.',
          '10. **Inner/Outer Headers & Encap Termination**: Original L2 frame (`SMAC 0050.56aa.0101`, `DMAC 0050.56aa.0102`, `IP 10.10.110.21 -> 10.10.110.22`) encapsulated once in VXLAN (`Outer Src 10.100.2.101`, `Outer Dst 10.100.2.102`, `UDP 4789`, `VNI 10110`). Spine forwards by outer IP only; `ALPHA-LEAF-102` decapsulates.',
          '11. **Forwarding Lookup**: `ALPHA-LEAF-101` performs L2 MAC lookup in BD `110` -> points to NVE peer `10.100.2.102`; `ALPHA-LEAF-102` decapsulates and performs L2 MAC lookup in BD `110` -> local port `Eth1/10`. Inner TTL unchanged.',
          '12. **Return Path**: Symmetric direct VXLAN `10.100.2.102 -> 10.100.2.101` over `DC-ALPHA` spines, ECMP-hashed across `ALPHA-SPINE-101/102`, zero BGW touch.',
          '13. **Expected Verification Evidence** *(Simulated)*: `show l2route evpn mac all vni 10110` on `ALPHA-LEAF-101` shows `0050.56aa.0102` via `10.100.2.102`; `show bgp l2vpn evpn 0050.56aa.0102` confirms NH `10.100.2.102` (not `10.100.100.1`).'
        ].join('\n')
      },
      {
        term: 'Multi-Site Packet Walk #02: Same-Site Symmetric IRB Routing (DC-ALPHA VLAN 110 -> VLAN 111, Zero BGW)',
        title: 'Multi-Site Packet Walk #02: Same-Site Symmetric IRB Routing (DC-ALPHA VLAN 110 -> VLAN 111, Zero BGW)',
        detail: [
          '1. **Source / Dest Endpoint**: `10.10.110.21` (`0050.56aa.0101`, `DC-ALPHA`) -> `10.10.111.31` (`0050.56aa.0111`, `DC-ALPHA`).',
          '2. **Tenant VRF**: `TENANT-ERP`.',
          '3. **VLANs & VNIs**: Ingress `VLAN 110` (`L2VNI 10110`) -> Transit `L3VNI 50100` (`VLAN 501`) -> Egress `VLAN 111` (`L2VNI 10111`).',
          '4. **Ingress Leaf**: `ALPHA-LEAF-101` (VTEP `10.100.2.101`).',
          '5. **Local BGW**: **None** — intra-site traffic MUST NOT hairpin through `ALPHA-BGW-01/02`.',
          '6. **DCI Transport**: **None**.',
          '7. **Remote BGW**: **None**.',
          '8. **Egress Leaf**: `ALPHA-LEAF-103` (VTEP `10.100.2.103`).',
          '9. **Control-Plane Dependencies**: Both leaves share Anycast GW MAC `2020.0000.00aa` (`10.10.110.1` / `10.10.111.1`). `ALPHA-LEAF-103` advertises `/32` Type-2 (`10.10.111.31`, RMAC `0010.0100.0103`, RT `65000:50100`) and `/24` Type-5 (`10.10.111.0/24`) via `ALPHA-SPINE-101/102`.',
          '10. **Inner/Outer Headers & Encap Termination**: Host sends `DMAC 2020.0000.00aa`. `ALPHA-LEAF-101` decrements TTL (-1), rewrites inner `SMAC = ALPHA-LEAF-101 RMAC (0010.0100.0101)`, `DMAC = ALPHA-LEAF-103 RMAC (0010.0100.0103)`, and encapsulates once (`Outer Src 10.100.2.101`, `Outer Dst 10.100.2.103`, `VNI 50100`). `ALPHA-LEAF-103` terminates VXLAN.',
          '11. **Forwarding Lookup**: `ALPHA-LEAF-101` routes in `TENANT-ERP` FIB (`10.10.111.31/32 -> 10.100.2.103`, `segid 50100`). `ALPHA-LEAF-103` sees inner `DMAC == own RMAC`, routes in `TENANT-ERP` to `Vlan111`, resolves ARP for `10.10.111.31`, rewrites `SMAC = 2020.0000.00aa`, `DMAC = 0050.56aa.0111`.',
          '12. **Return Path**: Symmetric direct `10.100.2.103 -> 10.100.2.101` over `L3VNI 50100`, bypassing BGWs.',
          '13. **Expected Verification Evidence** *(Simulated)*: `show ip route 10.10.111.31 vrf TENANT-ERP` on `ALPHA-LEAF-101` displays `segid: 50100`, `tunnelid: 0x0a640267` (`10.100.2.103`), and `RMAC 0010.0100.0103`.'
        ].join('\n')
      },
      {
        term: 'Multi-Site Packet Walk #03: Remote Stretched L2VNI Bridging (DC-ALPHA VLAN 110 -> DC-BETA VLAN 110)',
        title: 'Multi-Site Packet Walk #03: Remote Stretched L2VNI Bridging (DC-ALPHA VLAN 110 -> DC-BETA VLAN 110)',
        detail: [
          '1. **Source / Dest Endpoint**: `10.10.110.21` (`0050.56aa.0101`, `DC-ALPHA`) -> `10.10.110.51` (`0050.56bb.0201`, `DC-BETA`).',
          '2. **Tenant VRF**: `TENANT-ERP` (L2 bridge mode across stretched `VLAN 110`).',
          '3. **VLANs & VNIs**: Ingress `VLAN 110` -> `L2VNI 10110` (preserved across all 3 tunnels) -> Egress `VLAN 110`.',
          '4. **Ingress Leaf**: `ALPHA-LEAF-101` (`10.100.2.101`).',
          '5. **Local BGW**: `ALPHA-BGW-01` or `ALPHA-BGW-02` (Anycast VIP `10.100.100.1`).',
          '6. **DCI Transport**: `DCI-CARRIER-A` / `DCI-CARRIER-B` (L3 IP underlay carrying UDP 4789 between `10.100.100.1` and `10.200.100.1`).',
          '7. **Remote BGW**: `BETA-BGW-01` or `BETA-BGW-02` (Anycast VIP `10.200.100.1`).',
          '8. **Egress Leaf**: `BETA-LEAF-201` (`10.200.2.201`).',
          '9. **Control-Plane Dependencies**: `BETA-LEAF-201` originates Type-2 (`0050.56bb.0201`, `10.10.110.51`, NH `10.200.2.201`). `BETA-BGW` re-originates over DCI with NH `10.200.100.1` (`RT 65000:10110`); `ALPHA-BGW` re-originates into `DC-ALPHA` with NH `10.100.100.1`. `multisite ingress-replication` active on `member vni 10110` on all BGWs.',
          '10. **Inner/Outer Headers & Encap Termination**: Inner L2 (`0050.56aa.0101 -> 0050.56bb.0201`, TTL unchanged) stays identical across all hops. Seg 1 (`10.100.2.101 -> 10.100.100.1`, VNI `10110`) terminates at `ALPHA-BGW`. Seg 2 (`10.100.100.1 -> 10.200.100.1`, VNI `10110`) terminates at `BETA-BGW`. Seg 3 (`10.200.100.1 -> 10.200.2.201`, VNI `10110`) terminates at `BETA-LEAF-201`.',
          '11. **Forwarding Lookup**: Each transit VTEP (`ALPHA-LEAF-101`, `ALPHA-BGW`, `BETA-BGW`, `BETA-LEAF-201`) performs L2 MAC bridge lookup in BD/VNI `10110` pointing to the next VTEP IP or local host port.',
          '12. **Return Path**: `BETA-LEAF-201` -> `BETA-BGW` VIP (`10.200.100.1`) -> DCI -> `ALPHA-BGW` VIP (`10.100.100.1`) -> `ALPHA-LEAF-101` (`10.100.2.101`) using ECMP across active BGW pairs.',
          '13. **Expected Verification Evidence** *(Simulated)*: `show l2route evpn mac all vni 10110` shows `0050.56bb.0201 -> 10.100.100.1` on `ALPHA-LEAF-101`, `-> 10.200.100.1` on `ALPHA-BGW-01`, and `-> 10.200.2.201` on `BETA-BGW-01`.'
        ].join('\n')
      },
      {
        term: 'Multi-Site Packet Walk #04: Remote Different-Subnet Symmetric IRB Routing (DC-ALPHA VLAN 110 -> DC-BETA VLAN 211)',
        title: 'Multi-Site Packet Walk #04: Remote Different-Subnet Symmetric IRB Routing (DC-ALPHA VLAN 110 -> DC-BETA VLAN 211)',
        detail: [
          '1. **Source / Dest Endpoint**: `10.10.110.21` (`0050.56aa.0101`, `DC-ALPHA`) -> `10.20.211.51` (`0050.56bb.0211`, `DC-BETA`).',
          '2. **Tenant VRF**: `TENANT-ERP`.',
          '3. **VLANs & VNIs**: Ingress `VLAN 110` (`L2VNI 10110`) -> Transit `L3VNI 50100` (all 3 VXLAN tunnels) -> Egress `VLAN 211` (`L2VNI 10211`, non-stretched).',
          '4. **Ingress Leaf**: `ALPHA-LEAF-101` (`10.100.2.101`).',
          '5. **Local BGW**: `ALPHA-BGW-01/02` (VIP `10.100.100.1`, Virtual RMAC `0200.6464.0001`).',
          '6. **DCI Transport**: `DCI-CARRIER-A` / `DCI-CARRIER-B` (UDP 4789 `10.100.100.1 -> 10.200.100.1`).',
          '7. **Remote BGW**: `BETA-BGW-01/02` (VIP `10.200.100.1`, Virtual RMAC `0200.c8c8.0001`).',
          '8. **Egress Leaf**: `BETA-LEAF-201` (`10.200.2.201`, RMAC `0020.0200.0201`).',
          '9. **Control-Plane Dependencies**: `BETA-LEAF-201` exports Type-5 `10.20.211.0/24` and Type-2 `/32` `10.20.211.51` (`RT 65000:50100`). `BETA-BGW` re-originates with NH `10.200.100.1` + RMAC `0200.c8c8.0001`; `ALPHA-BGW` re-originates into `DC-ALPHA` with NH `10.100.100.1` + RMAC `0200.6464.0001`. Note: `VLAN 211` is NOT stretched across DCI.',
          '10. **Inner/Outer Headers & Encap Termination**: `ALPHA-LEAF-101` decrements inner TTL (-1) at local Anycast GW (`2020.0000.00aa`). Seg 1 (`10.100.2.101 -> 10.100.100.1`, `VNI 50100`, inner `DMAC 0200.6464.0001`) terminates at `ALPHA-BGW`. Seg 2 (`10.100.100.1 -> 10.200.100.1`, `VNI 50100`, inner `DMAC 0200.c8c8.0001`) terminates at `BETA-BGW`. Seg 3 (`10.200.100.1 -> 10.200.2.201`, `VNI 50100`, inner `DMAC 0020.0200.0201`) terminates at `BETA-LEAF-201`.',
          '11. **Forwarding Lookup**: Each VTEP terminates VXLAN, matches inner `DMAC == local RMAC`, performs L3 FIB lookup in `TENANT-ERP` (`L3VNI 50100`), rewrites inner SMAC/DMAC to next VTEP RMAC, and `BETA-LEAF-201` routes into local `Vlan211` (`DMAC 0050.56bb.0211`).',
          '12. **Return Path**: `BETA-LEAF-201` routes at local Anycast GW `10.20.211.1` into `L3VNI 50100` -> `BETA-BGW` VIP -> DCI -> `ALPHA-BGW` VIP -> `ALPHA-LEAF-101` (`VLAN 110`).',
          '13. **Expected Verification Evidence** *(Simulated)*: `show ip route 10.20.211.0/24 vrf TENANT-ERP` on `ALPHA-LEAF-101` shows `segid: 50100`, `tunnelid: 0x0a646401` (`10.100.100.1`), `RMAC: 0200.6464.0001`.'
        ].join('\n')
      },
      {
        term: 'Preconditions & Risk Warning',
        title: 'Preconditions & Risk Warning',
        detail: 'Before verifying Packet Walks #01–#04 in production, never inject synthetic traceroute/ICMP probes from VRF `default` into tenant L3VNIs without specifying `vrf TENANT-ERP` and an active tenant source SVI/host, or you will test the underlay instead of the overlay.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'When running diagnostic captures (`ethanalyzer` or SPAN) on `ALPHA-BGW-01` to inspect inner/outer VXLAN headers, bind strict capture filters (`udp port 4789`) and auto-stop counts (`limit-captured-frames 200`); immediately disable diagnostic SPAN/ERSPAN sessions (`no monitor session`) if control-plane CPU exceeds baseline.'
      }
    ],
    cliConfigs: [
      {
        title: 'Verifying Same-Site Direct Leaf Next-Hop vs BGW VIP Next-Hop in TENANT-ERP (Simulated evidence)',
        label: 'Verifying Same-Site Direct Leaf Next-Hop vs BGW VIP Next-Hop in TENANT-ERP (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (ALPHA-LEAF-101) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Walk #01 & #02 (Same-Site): NH must be Leaf VTEP 10.100.2.102 / 10.100.2.103
show l2route evpn mac-ip all vni 10110 | include 10.10.110.22
show ip route 10.10.111.31 vrf TENANT-ERP
! Walk #03 & #04 (Remote-Site): NH must be Local BGW VIP 10.100.100.1
show l2route evpn mac-ip all vni 10110 | include 10.10.110.51
show ip route 10.20.211.51 vrf TENANT-ERP`
      },
      {
        title: 'Inspecting BGW Hardware RMAC & Multi-Site Tunnel Programming on ALPHA-BGW-01 (Simulated evidence)',
        label: 'Inspecting BGW Hardware RMAC & Multi-Site Tunnel Programming on ALPHA-BGW-01 (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (ALPHA-BGW-01) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show nve vrf TENANT-ERP
show forwarding ipv4 route 10.20.211.0/24 vrf TENANT-ERP
show mac address-table vni 10110
show bgp l2vpn evpn 10.20.211.0/24`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): Walks #01/#02 resolve directly to `10.100.2.102`/`10.100.2.103`, whereas Walks #03/#04 resolve to `10.100.100.1` on `ALPHA-LEAF-101` and `10.200.100.1` on `ALPHA-BGW-01`, with `L2VNI 10110` for Walk #03 and `L3VNI 50100` for Walk #04.',
    comparisonTable: {
      title: 'Steady-State Packet Walks #01–#04 Architectural Summary',
      headers: ['Walk ID', 'Path Scope', 'Encap Segments', 'VNI Used', 'BGW Touched?'],
      rows: [
        ['Walk #01', 'DC-ALPHA `10.10.110.21 -> .22`', '1 (`10.100.2.101 -> .102`)', '`10110` (L2VNI)', 'No (Direct Leaf)'],
        ['Walk #02', 'DC-ALPHA `10.10.110.21 -> 10.10.111.31`', '1 (`10.100.2.101 -> .103`)', '`50100` (L3VNI)', 'No (Direct Leaf)'],
        ['Walk #03', 'DC-ALPHA `10.10.110.21` -> DC-BETA `.51`', '3 (`Leaf -> BGW -> BGW -> Leaf`)', '`10110` (L2VNI)', 'Yes (L2 Bridge)'],
        ['Walk #04', 'DC-ALPHA `10.10.110.21` -> DC-BETA `10.20.211.51`', '3 (`Leaf -> BGW -> BGW -> Leaf`)', '`50100` (L3VNI)', 'Yes (L3 Route)']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Walk #02 same-site IRB traffic drops between `ALPHA-LEAF-101` and `ALPHA-LEAF-103` while Walk #01 L2 traffic succeeds',
        causes: [
          '`vlan 501` (`vn-segment 50100`) or `interface vlan501` (`ip forward`) is missing or down on `ALPHA-LEAF-103`.',
          'Missing `member vni 50100 associate-vrf` under `interface nve1`.'
        ],
        resolution: [
          'Check `show nve vni 50100` and `show interface vlan501` on both `ALPHA-LEAF-101` and `ALPHA-LEAF-103`.',
          'Restore missing L3VNI VLAN/SVI/NVE binding and re-verify `show ip route 10.10.111.31 vrf TENANT-ERP`.'
        ]
      },
      {
        symptom: 'Walk #04 inter-site L3VNI traffic leaves `ALPHA-BGW-01` toward `BETA-BGW-01` (`10.200.100.1`) but `BETA-BGW-01` drops the packet on decap',
        causes: [
          'Inner DMAC rewrite on `ALPHA-BGW-01` used an obsolete RMAC instead of `BETA-BGW`’s current Virtual RMAC (`0200.c8c8.0001`).',
          'Or `BETA-BGW-01` lacks `vrf context TENANT-ERP` (`vni 50100`).'
        ],
        resolution: [
          'Inspect `show bgp l2vpn evpn 10.20.211.0/24` on `ALPHA-BGW-01` and verify the `Router MAC` Extended Community matches `show nve vrf TENANT-ERP` RMAC on `BETA-BGW-01`.',
          'Trigger soft BGP refresh (`clear bgp l2vpn evpn * soft in`) after fixing NVE/Virtual-RMAC consistency.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Verifying EuroForge Baseline Packet Walks #01–#04',
      objectives: [
        'Validate direct leaf-to-leaf VTEP resolution for intra-site Walks #01 and #02',
        'Verify BGW VIP chaining, VNI preservation (#03), and RMAC rewriting (#04) across DCI'
      ],
      steps: [
        'Run `show l2route evpn mac-ip all vni 10110` on `ALPHA-LEAF-101` and separate local-site (`10.100.2.*`) vs remote-site (`10.100.100.1`) next-hops.',
        'Capture `show forwarding ipv4 route 10.20.211.51 vrf TENANT-ERP` on `ALPHA-LEAF-101`, `ALPHA-BGW-01`, and `BETA-BGW-01` to verify the three-hop RMAC chain.',
        'Confirm `ALPHA-BGW-01` packet counters stay idle during intra-site `10.10.110.21 <-> 10.10.110.22` transfers.'
      ]
    },
    interviewQA: [
      { q: 'How can you immediately tell from `ALPHA-LEAF-101`’s routing table whether a flow follows Walk #02 (Same-Site) or Walk #04 (Inter-Site)?', a: 'B1-B2: Same-site routes point to another leaf’s VTEP IP (`10.100.2.103`), while inter-site routes point to the local BGW VIP (`10.100.100.1`). Senior Detail: `show ip route <dst> vrf TENANT-ERP` prints the recursive VXLAN `tunnelid` and `segid: 50100`. If `tunnelid` resolves to `10.100.2.102..104`, traffic flows directly leaf-to-leaf via Spine ECMP. If it resolves to `10.100.100.1`, it enters the Multi-Site BGW decap/re-encap pipeline. Follow-up: What RMAC appears on the leaf for Walk #04? `ALPHA-BGW`’s Virtual RMAC (`0200.6464.0001`), never `BETA-LEAF-201`’s RMAC.', difficulty: 'Foundation' },
      { q: 'In Packet Walk #03 (`VLAN 110` stretched across `DC-ALPHA` and `DC-BETA`), why does `ALPHA-BGW-01` still decapsulate and re-encapsulate the packet even though the VNI (`10110`) stays the same?', a: 'B1-B2: The internal fabric VTEP IP and external DCI VIP belong to separate routing domains, so the outer header must be rewritten. Senior Detail: `ALPHA-LEAF-101` cannot reach `10.200.2.201` directly and encapsulates to `10.100.100.1`. `ALPHA-BGW-01` strips the fabric VXLAN header, performs a MAC lookup in `L2VNI 10110` (learning/verifying the remote host points to `10.200.100.1`), and builds a brand-new outer VXLAN packet from `10.100.100.1` to `10.200.100.1` over the DCI. Follow-up: What happens to the inner SMAC/DMAC during Walk #03? They remain untouched (`0050.56aa.0101 -> 0050.56bb.0201`).', difficulty: 'Intermediate' },
      { q: 'In Packet Walk #04 (`10.10.110.21 -> 10.20.211.51`), how does inner IP TTL decrement differ from Walk #03 (`10.10.110.21 -> 10.10.110.51`)?', a: 'B1-B2: Walk #04 routes at Layer 3 across VTEPs and decrements inner IP TTL at each L3 routing hop, whereas Walk #03 bridges at Layer 2 and leaves inner TTL untouched. Senior Detail: In Walk #04 (`L3VNI 50100`), every VTEP that terminates the VXLAN header and performs an L3 VRF IP lookup (`ALPHA-LEAF-101`, `ALPHA-BGW`, `BETA-BGW`, `BETA-LEAF-201`) decrements the inner IP TTL by 1 (`TTL - 4` total across the 4 L3 VTEP routing stages), while Spine and DCI underlay routers decrement only the outer VXLAN IP TTL. In Walk #03 (`L2VNI 10110`), all four VTEPs perform L2 MAC bridge lookups, so inner IP TTL stays unchanged. Follow-up: How can an engineer verify those L3 overlay hops? `traceroute 10.20.211.51 vrf TENANT-ERP` reveals the overlay routing hops rather than the underlay Spines.', difficulty: 'Senior' },
      { q: 'Why does EuroForge keep `VLAN 211` (`10.20.211.0/24`) non-stretched (Walk #04) instead of stretching every application subnet like `VLAN 110` (Walk #03)?', a: 'B1-B2: Keeping subnets local eliminates cross-site broadcast/ARP traffic and reduces MAC table scale on every leaf. Senior Detail: Stretched L2VNIs require Type-2 MAC/IP and Type-3 IMET state across all sites and expose the DCI to BUM storms and L2 loops if a misconfigured access switch attaches to both sites. By isolating `VLAN 111` in `DC-ALPHA` and `VLAN 211` in `DC-BETA` and interconnecting them strictly via `L3VNI 50100` Type-5 prefixes, EuroForge minimizes control-plane churn and confines L2 outages to one DC. Follow-up: When is stretching `VLAN 110` justified? Only for legacy applications requiring identical IP addresses across active-active nodes or live inter-DC vMotion.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS VXLAN BGP EVPN Configuration Guide 10.4(x)', url: REFS.nxVxlanEvpn104 },
      { label: 'RFC 7348: Virtual eXtensible Local Area Network (VXLAN)', url: REFS.rfc7348 },
      { label: 'RFC 9014: Interconnect Solution for EVPN Overlay Networks', url: REFS.rfc9014 }
    ]
  }, 3.0);

  // =========================================================================
  // 6. ms5d2c-fwd-walks-05-to-08
  // =========================================================================
  addTopic(cisco, CAT, SUB_FWD, {
    id: 'ms5d2c-fwd-walks-05-to-08',
    title: 'Multi-Site Packet Walks #05–#08: Shared Services, NGFW, Corporate WAN & Remote Active App',
    level: 'Principal',
    studyTime: '3.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Trace service-inserted Multi-Site Packet Walks #05 through #08: cross-VRF Shared Services (`L3VNI 50900`), stateful NGFW service-leaf insertion (`FW-ALPHA-HA`), corporate WAN ingress/egress (`WAN-RTR-ALPHA`), and active-DC remote application flows.',
    tags: ['Packet Walk', 'TENANT-SHARED', 'FW-ALPHA-HA', 'Corporate WAN', 'L3VNI 50900', 'Service Leaf'],
    overview: 'Production EuroForge traffic routinely crosses VRF, firewall, and WAN boundaries alongside Multi-Site DCI tunnels. Packet Walks **#05–#08** trace four operational service topologies: **#05** (`DC-BETA` client reaching `TENANT-SHARED` DNS `10.90.0.53` in `DC-ALPHA`), **#06** (`TENANT-OT-WMS` in `DC-ALPHA` traversing `FW-ALPHA-HA` to `TENANT-ERP` in `DC-BETA`), **#07** (Corporate WAN `172.16.50.10` reaching `DC-BETA` via `WAN-RTR-ALPHA` or local `WAN-RTR-BETA` dependency), and **#08** (client in `DC-ALPHA` hitting an active application tier hosted in `DC-BETA` with `DR-GAMMA` standby).',
    keyConcepts: [
      { term: 'Cross-VRF Hardware Leak Across DCI (`L3VNI 50900`)', detail: 'In Walk #05, `BETA-LEAF-201` leaks `10.90.0.53/32` from `TENANT-SHARED` (`65000:50900`) into `TENANT-ERP`, so transit over DCI uses `L3VNI 50900` directly to `ALPHA-BGW` and `ALPHA-LEAF-104` without traversing any firewall.' },
      { term: 'Service-Leaf NGFW Hairpinning Before DCI Transit', detail: 'In Walk #06, `ALPHA-LEAF-101` (`TENANT-OT-WMS` `L3VNI 50200`) sends packets to `ALPHA-LEAF-103` (`FW-ALPHA-HA` service leaf), exits VXLAN into VRF-Lite subinterface toward `FW-ALPHA-HA`, re-enters `ALPHA-LEAF-103` in `TENANT-ERP` (`L3VNI 50100`), and then crosses `ALPHA-BGW -> DCI -> BETA-BGW -> BETA-LEAF-201`.' },
      { term: 'Corporate WAN Entry Point & DCI Transit Path', detail: 'In Walk #07, `WAN-RTR-ALPHA` injects `172.16.50.0/24` into `ALPHA-LEAF-103` (`TENANT-ERP`). If a branch client reaches a `DC-BETA` workload via `WAN-RTR-ALPHA` (e.g., during `WAN-RTR-BETA` maintenance), `ALPHA-LEAF-103` encapsulates into `L3VNI 50100` across `ALPHA-BGW -> DCI -> BETA-BGW -> BETA-LEAF-202`.' },
      { term: 'Remote Active App Tier & DR-GAMMA Passive State', detail: 'In Walk #08, active application servers reside in `DC-BETA` (`10.20.211.60`), while `DR-GAMMA` (`site 300`) holds cold/standby VIP or unadvertised routes until failover, keeping normal `DC-ALPHA -> DC-BETA` traffic strictly on `DCI-CARRIER-A/B`.' }
    ],
    architectureDetails: [
      {
        term: 'Multi-Site Packet Walk #05: Remote Shared Services (DC-BETA ERP -> DC-ALPHA TENANT-SHARED DNS)',
        title: 'Multi-Site Packet Walk #05: Remote Shared Services (DC-BETA ERP -> DC-ALPHA TENANT-SHARED DNS)',
        detail: [
          '1. **Source / Dest Endpoint**: `10.20.211.51` (`0050.56bb.0211`, `DC-BETA`, `TENANT-ERP`) -> `10.90.0.53` (`0050.56aa.0953`, `DC-ALPHA`, `TENANT-SHARED` Core DNS).',
          '2. **Tenant VRF**: Ingress VRF `TENANT-ERP` (`BETA-LEAF-201`) -> Leaked VRF `TENANT-SHARED` (`L3VNI 50900`).',
          '3. **VLANs & VNIs**: Ingress `VLAN 211` (`L2VNI 10211`) -> Transit `L3VNI 50900` (all 3 VXLAN segments) -> Egress `VLAN 900` (`L2VNI 50901`).',
          '4. **Ingress Leaf**: `BETA-LEAF-201` (`10.200.2.201`).',
          '5. **Local BGW**: `BETA-BGW-01/02` (VIP `10.200.100.1`, Virtual RMAC `0200.c8c8.0001`).',
          '6. **DCI Transport**: `DCI-CARRIER-A/B` (`10.200.100.1 -> 10.100.100.1`, UDP 4789).',
          '7. **Remote BGW**: `ALPHA-BGW-01/02` (VIP `10.100.100.1`, Virtual RMAC `0200.6464.0001`).',
          '8. **Egress Leaf**: `ALPHA-LEAF-104` (`10.100.2.104`, hosting DNS server `10.90.0.53`).',
          '9. **Control-Plane Dependencies**: `ALPHA-LEAF-104` exports `10.90.0.0/24` and `/32` `10.90.0.53` with RT `65000:50900`. Both `ALPHA-BGW` and `BETA-BGW` host `TENANT-SHARED` (`vni 50900`). `BETA-LEAF-201` imports `65000:50900` into `TENANT-ERP` via `RM-IMPORT-SHARED`, while `ALPHA-LEAF-104` imports `65000:50100` (`10.20.211.0/24` only) into `TENANT-SHARED` for return reachability.',
          '10. **Inner/Outer Headers & Encap Termination**: `BETA-LEAF-201` switches VRF from `TENANT-ERP` to leaked `TENANT-SHARED` FIB entry (`segid 50900`), decrements TTL (-1), rewrites DMAC to `0200.c8c8.0001`. Seg 1 (`10.200.2.201 -> 10.200.100.1`, VNI `50900`) -> `BETA-BGW` decap/re-encap -> Seg 2 (`10.200.100.1 -> 10.100.100.1`, VNI `50900`) -> `ALPHA-BGW` decap/re-encap -> Seg 3 (`10.100.100.1 -> 10.100.2.104`, VNI `50900`) -> `ALPHA-LEAF-104` decap into `VLAN 900`.',
          '11. **Forwarding Lookup**: Direct ASIC hardware L3 lookup at every VTEP in `L3VNI 50900`; zero NGFW hairpinning.',
          '12. **Return Path**: `ALPHA-LEAF-104` looks up `10.20.211.51` in `TENANT-SHARED` (leaked from `65000:50100`, `segid 50100`), routes back via `L3VNI 50100` (`ALPHA-BGW -> DCI -> BETA-BGW -> BETA-LEAF-201`).',
          '13. **Expected Verification Evidence** *(Simulated)*: `show ip route 10.90.0.53 vrf TENANT-ERP` on `BETA-LEAF-201` displays `segid: 50900` and `tunnelid` `10.200.100.1`.'
        ].join('\n')
      },
      {
        term: 'Multi-Site Packet Walk #06: Remote Inter-VRF via External NGFW (DC-ALPHA OT-WMS -> FW-ALPHA-HA -> DC-BETA ERP)',
        title: 'Multi-Site Packet Walk #06: Remote Inter-VRF via External NGFW (DC-ALPHA OT-WMS -> FW-ALPHA-HA -> DC-BETA ERP)',
        detail: [
          '1. **Source / Dest Endpoint**: `10.20.210.40` (`0050.56aa.0210`, `DC-ALPHA`, `TENANT-OT-WMS`) -> `10.20.211.51` (`0050.56bb.0211`, `DC-BETA`, `TENANT-ERP`).',
          '2. **Tenant VRF**: `TENANT-OT-WMS` (`L3VNI 50200`) -> `FW-ALPHA-HA` -> `TENANT-ERP` (`L3VNI 50100`).',
          '3. **VLANs & VNIs**: Ingress `VLAN 210` (`L2VNI 20210`) -> `L3VNI 50200` (`ALPHA-LEAF-101 -> ALPHA-LEAF-103`) -> VRF-Lite subinterfaces (`Eth1/20.502` / `.501` on `FW-ALPHA-HA`) -> `L3VNI 50100` (across DCI) -> Egress `VLAN 211` (`L2VNI 10211`).',
          '4. **Ingress Leaf**: `ALPHA-LEAF-101` (`10.100.2.101`).',
          '5. **Service Leaf & Local BGW**: `ALPHA-LEAF-103` (`10.100.2.103`, VRF-Lite peering to `FW-ALPHA-HA`), then `ALPHA-BGW-01/02` (VIP `10.100.100.1`).',
          '6. **DCI Transport**: `DCI-CARRIER-A/B` (`10.100.100.1 -> 10.200.100.1`, VNI `50100`).',
          '7. **Remote BGW**: `BETA-BGW-01/02` (VIP `10.200.100.1`).',
          '8. **Egress Leaf**: `BETA-LEAF-201` (`10.200.2.201`).',
          '9. **Control-Plane Dependencies**: `FW-ALPHA-HA` injects `10.20.211.0/24` (or `10.0.0.0/8` summary) into `TENANT-OT-WMS` on `ALPHA-LEAF-103` (`LP 200`), and injects `10.20.210.0/24` into `TENANT-ERP` (`LP 200` inside `DC-ALPHA` and re-originated across DCI to `DC-BETA`). Zero route leaking between `50200` and `50100`.',
          '10. **Inner/Outer Headers & Encap Termination**: Seg 1 (`10.100.2.101 -> 10.100.2.103`, `VNI 50200`) decapsulates at `ALPHA-LEAF-103` onto 802.1Q trunk to `FW-ALPHA-HA` (pure Ethernet/IP, no VXLAN). After stateful L7 inspection, `FW-ALPHA-HA` forwards into `TENANT-ERP` subinterface on `ALPHA-LEAF-103`, which re-encapsulates into `L3VNI 50100`: Seg 2 (`10.100.2.103 -> 10.100.100.1`) -> Seg 3 (`10.100.100.1 -> 10.200.100.1`) -> Seg 4 (`10.200.100.1 -> 10.200.2.201`).',
          '11. **Forwarding Lookup**: `ALPHA-LEAF-101` routes in `TENANT-OT-WMS`; `FW-ALPHA-HA` creates TCP session state; `ALPHA-LEAF-103` routes in `TENANT-ERP` toward `ALPHA-BGW` VIP.',
          '12. **Return Path**: **Critical**: `BETA-LEAF-201` (`TENANT-ERP`) must select `FW-ALPHA-HA`’s route for `10.20.210.0/24` (via `BETA-BGW -> DCI -> ALPHA-BGW -> ALPHA-LEAF-103`) rather than `FW-BETA-HA` so return packets hit `FW-ALPHA-HA`’s active TCP session.',
          '13. **Expected Verification Evidence** *(Simulated)*: `show ip route 10.20.210.40 vrf TENANT-ERP` on `BETA-LEAF-201` points via `BETA-BGW` (`10.200.100.1`) back to `DC-ALPHA`, and `FW-ALPHA-HA` shows active bidirectional session bytes.'
        ].join('\n')
      },
      {
        term: 'Multi-Site Packet Walk #07: Corporate WAN to Tenant Workload (WAN-RTR-ALPHA -> DC-BETA ERP)',
        title: 'Multi-Site Packet Walk #07: Corporate WAN to Tenant Workload (WAN-RTR-ALPHA -> DC-BETA ERP)',
        detail: [
          '1. **Source / Dest Endpoint**: `172.16.50.10` (`Branch Corporate Client`, Corporate WAN) -> `10.20.211.51` (`0050.56bb.0211`, `DC-BETA`, `TENANT-ERP`).',
          '2. **Tenant VRF**: `TENANT-ERP` (`L3VNI 50100`).',
          '3. **VLANs & VNIs**: External VRF-Lite `VLAN 3901` (`WAN-RTR-ALPHA -> ALPHA-LEAF-103`) -> `L3VNI 50100` (3 VXLAN segments) -> Egress `VLAN 211` (`L2VNI 10211`).',
          '4. **Ingress Border/Service Leaf**: `ALPHA-LEAF-103` (`10.100.2.103`, VRF-Lite eBGP peer to `WAN-RTR-ALPHA`).',
          '5. **Local BGW**: `ALPHA-BGW-01/02` (VIP `10.100.100.1`).',
          '6. **DCI Transport**: `DCI-CARRIER-A/B` (`10.100.100.1 -> 10.200.100.1`, VNI `50100`).',
          '7. **Remote BGW**: `BETA-BGW-01/02` (VIP `10.200.100.1`).',
          '8. **Egress Leaf**: `BETA-LEAF-201` (`10.200.2.201`).',
          '9. **Control-Plane Dependencies**: `ALPHA-LEAF-103` receives `10.20.211.0/24` as EVPN Type-5 from `ALPHA-BGW`, installs it in `TENANT-ERP`, and exports `10.20.211.0/24` (with higher AS-Path/MED than `WAN-RTR-BETA` in steady state, or primary during `WAN-RTR-BETA` outage) over VRF-Lite eBGP to `WAN-RTR-ALPHA`.',
          '10. **Inner/Outer Headers & Encap Termination**: `WAN-RTR-ALPHA` delivers unencapsulated IP packet to `ALPHA-LEAF-103`. `ALPHA-LEAF-103` encapsulates into `L3VNI 50100` (`10.100.2.103 -> 10.100.100.1`, DMAC `0200.6464.0001`). `ALPHA-BGW` decaps/re-encaps (`10.100.100.1 -> 10.200.100.1`, DMAC `0200.c8c8.0001`). `BETA-BGW` decaps/re-encaps (`10.200.100.1 -> 10.200.2.201`, DMAC `0020.0200.0201`). `BETA-LEAF-201` decaps into `VLAN 211`.',
          '11. **Forwarding Lookup**: Standard `TENANT-ERP` L3VNI `50100` FIB lookup across `ALPHA-LEAF-103 -> ALPHA-BGW -> BETA-BGW -> BETA-LEAF-201`.',
          '12. **Return Path**: `BETA-LEAF-201` prefers local `WAN-RTR-BETA` (`LP 200`) if healthy (routing symmetrically back only if `WAN-RTR-ALPHA`/`BETA` are stateless or via `BETA-LEAF-203`), or returns via `DC-ALPHA` (`LP 100`) if `WAN-RTR-BETA` is down.',
          '13. **Expected Verification Evidence** *(Simulated)*: `show bgp ipv4 unicast 10.20.211.0/24 vrf TENANT-ERP` on `ALPHA-LEAF-103` shows `evpn` origin with `Next Hop 10.100.100.1` advertised toward `WAN-RTR-ALPHA`.'
        ].join('\n')
      },
      {
        term: 'Multi-Site Packet Walk #08: Active App Tier in Remote DC (DC-ALPHA Client -> DC-BETA Active App, DR-GAMMA Standby)',
        title: 'Multi-Site Packet Walk #08: Active App Tier in Remote DC (DC-ALPHA Client -> DC-BETA Active App, DR-GAMMA Standby)',
        detail: [
          '1. **Source / Dest Endpoint**: `10.10.111.31` (`0050.56aa.0111`, `DC-ALPHA` Web Tier) -> `10.20.211.60` (`0050.56bb.0260`, `DC-BETA` Active ERP App VIP/Server; `DR-GAMMA` site `300` standby).',
          '2. **Tenant VRF**: `TENANT-ERP` (`L3VNI 50100`).',
          '3. **VLANs & VNIs**: Ingress `VLAN 111` (`L2VNI 10111`, local to `DC-ALPHA`) -> Transit `L3VNI 50100` -> Egress `VLAN 211` (`L2VNI 10211`, local to `DC-BETA`).',
          '4. **Ingress Leaf**: `ALPHA-LEAF-103` (`10.100.2.103`).',
          '5. **Local BGW**: `ALPHA-BGW-01/02` (VIP `10.100.100.1`).',
          '6. **DCI Transport**: `DCI-CARRIER-A/B` (`10.100.100.1 -> 10.200.100.1`, ECMP across diverse carriers).',
          '7. **Remote BGW**: `BETA-BGW-01/02` (VIP `10.200.100.1`).',
          '8. **Egress Leaf**: `BETA-LEAF-202` (`10.200.2.202`).',
          '9. **Control-Plane Dependencies**: `BETA-LEAF-202` advertises `/32` Type-2 (`10.20.211.60`) and `/24` Type-5 (`10.20.211.0/24`). `DR-GAMMA` (`GAMMA-BGW-01/02`, VIP `10.30.100.1`) either does not originate `10.20.211.60` while standby or advertises a backup path with lower `local-preference` / longer `AS-Path` (`65300 65300`).',
          '10. **Inner/Outer Headers & Encap Termination**: `ALPHA-LEAF-103` decrements TTL (-1), encap to `10.100.100.1` (`VNI 50100`, DMAC `0200.6464.0001`). `ALPHA-BGW` decaps/re-encaps to `10.200.100.1` (`VNI 50100`, DMAC `0200.c8c8.0001`). `BETA-BGW` decaps/re-encaps to `10.200.2.202` (`VNI 50100`, DMAC `0020.0200.0202`). `BETA-LEAF-202` decaps into `VLAN 211`.',
          '11. **Forwarding Lookup**: `ALPHA-BGW` BGP best-path selects `BETA-BGW` (`10.200.100.1`) over `GAMMA-BGW` (`10.30.100.1`), guaranteeing zero traffic leaks to `DR-GAMMA`.',
          '12. **Return Path**: `BETA-LEAF-202` -> `BETA-BGW` (`10.200.100.1`) -> DCI -> `ALPHA-BGW` (`10.100.100.1`) -> `ALPHA-LEAF-103` (`VLAN 111`).',
          '13. **Expected Verification Evidence** *(Simulated)*: `show bgp l2vpn evpn 10.20.211.60` on `ALPHA-BGW-01` displays best-path `>` via `10.200.100.1` (`DC-BETA`) and backup non-best path (if advertised) via `10.30.100.1` (`DR-GAMMA`).'
        ].join('\n')
      },
      {
        term: 'Preconditions & Risk Warning',
        title: 'Preconditions & Risk Warning',
        detail: 'Never advertise an identical `/24` prefix from `FW-ALPHA-HA` and `FW-BETA-HA` toward the same VRF with equal BGP attributes unless firewalls share synchronized session state; otherwise inter-site flows like Walk #06 will suffer deterministic SYN-ACK / ACK drops at the asymmetric firewall.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Maintain route-map `checkpoint pre-svc-policy` snapshots on service leaves (`ALPHA-LEAF-103`, `BETA-LEAF-203`) and BGWs before adjusting firewall `local-preference` or WAN `MED` policies; revert within one command via `rollback running-config checkpoint pre-svc-policy`.'
      }
    ],
    cliConfigs: [
      {
        title: 'Verifying Service-Leaf NGFW & WAN Return-Path Attributes Across Sites (Simulated evidence)',
        label: 'Verifying Service-Leaf NGFW & WAN Return-Path Attributes Across Sites (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (ALPHA-LEAF-103 / BETA-LEAF-201) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show bgp l2vpn evpn 10.90.0.53
show ip route 10.20.210.40 vrf TENANT-ERP
show bgp ipv4 unicast neighbors 192.168.103.2 advertised-routes vrf TENANT-ERP
show bgp l2vpn evpn 10.20.211.60`
      },
      {
        title: 'Enforcing Site-Local Firewall & WAN Preference via BGP Route-Maps (Simulated evidence)',
        label: 'Enforcing Site-Local Firewall & WAN Preference via BGP Route-Maps (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (ALPHA-LEAF-103) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
configure terminal
  ip prefix-list PL-WAN-CORP seq 10 permit 172.16.0.0/16 le 24
  route-map RM-WAN-LOCAL-IN permit 10
    match ip address prefix-list PL-WAN-CORP
    set local-preference 200
  route-map RM-DCI-LOWER-LP permit 10
    match ip address prefix-list PL-WAN-CORP
    set local-preference 100
  router bgp 65100
    vrf TENANT-ERP
      neighbor 192.168.103.2
        remote-as 65099
        address-family ipv4 unicast
          route-map RM-WAN-LOCAL-IN in`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show bgp l2vpn evpn 10.90.0.53` confirms `L3VNI 50900` across `ALPHA-BGW` and `BETA-BGW`, `show ip route 10.20.210.40 vrf TENANT-ERP` on `BETA-LEAF-201` selects the `FW-ALPHA-HA` return path cleanly, and `10.20.211.60` resolves best-path `>` to `DC-BETA` (`10.200.100.1`).',
    comparisonTable: {
      title: 'Walks #05–#08 Service Insertion & Return-Path Control Summary',
      headers: ['Packet Walk', 'Service Boundary', 'Transit L3VNI', 'Primary Return-Path Guardrail'],
      rows: [
        ['Walk #05', 'Trusted Shared Services (`TENANT-SHARED`)', '`50900` (req) / `50100` (rsp)', 'Strict `import map` (`10.90.0.0/24`) + bidirectional leak'],
        ['Walk #06', 'Stateful Inter-VRF NGFW (`FW-ALPHA-HA`)', '`50200` -> FW -> `50100`', 'Symmetric `FW-ALPHA-HA` route preference in `TENANT-ERP`'],
        ['Walk #07', 'Corporate WAN (`WAN-RTR-ALPHA`)', '`50100` across DCI', 'Site-local `LP 200` vs DCI backup `LP 100`'],
        ['Walk #08', 'Active DC App (`DC-BETA`) + `DR-GAMMA`', '`50100` to `10.200.100.1`', 'Higher `LP` / shorter AS-Path on active site `DC-BETA`']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Walk #05 DNS queries from `BETA-LEAF-201` (`10.20.211.51`) reach `10.90.0.53` in `DC-ALPHA`, but DNS replies never arrive back at `10.20.211.51`',
        causes: [
          '`TENANT-ERP` imported `10.90.0.0/24` (`65000:50900`), but `TENANT-SHARED` on `ALPHA-LEAF-104` omitted importing `10.20.211.0/24` (`65000:50100`).',
          'Or `ALPHA-LEAF-104` `import map` on `TENANT-SHARED` only permitted `DC-ALPHA` subnet `10.10.111.0/24` and excluded `10.20.211.0/24`.'
        ],
        resolution: [
          'Update `TENANT-SHARED` `import map` across `ALPHA-LEAF-104` and BGWs to permit `10.20.211.0/24` and `10.10.110.0/24`.',
          'Confirm `show ip route 10.20.211.51 vrf TENANT-SHARED` on `ALPHA-LEAF-104` points to `10.100.100.1` (`segid 50100`).'
        ]
      },
      {
        symptom: 'Walk #08 traffic from `DC-ALPHA` shifts unpredictably between `DC-BETA` (`10.200.100.1`) and standby `DR-GAMMA` (`10.30.100.1`)',
        causes: [
          'Standby app server in `DR-GAMMA` came up with the same anycast/VIP IP `10.20.211.60` and equal BGP attributes (`LP 100`, identical AS-Path length).',
          '`bgp bestpath as-path multipath-relax` or ECMP installed both `DC-BETA` and `DR-GAMMA` simultaneously.'
        ],
        resolution: [
          'Apply outbound `route-map` on `GAMMA-BGW-01/02` prepending AS-Path (`set as-path prepend 65300 65300`) or tagging standby community (`LP 80`) while `DR-GAMMA` is passive.',
          'Verify `show bgp l2vpn evpn 10.20.211.60` installs only `10.200.100.1` as active best-path.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Tracing Shared Services, NGFW Service Leaf & WAN Multi-Site Flows (#05–#08)',
      objectives: [
        'Validate bidirectional cross-VRF route leaking between `TENANT-ERP` and `TENANT-SHARED` across DCI',
        'Verify stateful return symmetry for `FW-ALPHA-HA` and site-local WAN preference'
      ],
      steps: [
        'Verify `show ip route 10.90.0.53 vrf TENANT-ERP` on `BETA-LEAF-201` and `show ip route 10.20.211.51 vrf TENANT-SHARED` on `ALPHA-LEAF-104`.',
        'Inspect `TENANT-ERP` and `TENANT-OT-WMS` routing tables on `ALPHA-LEAF-103` and `BETA-LEAF-201` to verify `FW-ALPHA-HA` symmetry for `10.20.210.40 <-> 10.20.211.51`.',
        'Confirm `DR-GAMMA` backup prefix `10.20.211.60` carries longer AS-Path / lower `local-preference` so Walk #08 stays pinned to `DC-BETA`.'
      ]
    },
    interviewQA: [
      { q: 'In Packet Walk #05, when `10.20.211.51` (`TENANT-ERP` in `DC-BETA`) queries DNS `10.90.0.53` (`TENANT-SHARED` in `DC-ALPHA`), which L3VNI crosses the DCI on the forward packet vs the return packet?', a: 'B1-B2: Forward traffic crosses the DCI in `TENANT-SHARED` (`L3VNI 50900`), while return traffic crosses in `TENANT-ERP` (`L3VNI 50100`). Senior Detail: Because `BETA-LEAF-201` performs the cross-VRF lookup locally using the leaked `10.90.0.53` route tagged `segid 50900`, the packet enters `BETA-BGW` and crosses `DCI-CARRIER-A/B` in `L3VNI 50900`. On return, `ALPHA-LEAF-104` looks up `10.20.211.51` in `TENANT-SHARED` via the leaked `65000:50100` entry (`segid 50100`), so the reply crosses DCI in `L3VNI 50100`. Follow-up: What breaks if `ALPHA-BGW` only hosts `TENANT-ERP` and omits `TENANT-SHARED`? Forward packets in `L3VNI 50900` are dropped at `BETA-BGW` or `ALPHA-BGW` because `50900` is missing.', difficulty: 'Foundation' },
      { q: 'Why does Packet Walk #06 route traffic through `FW-ALPHA-HA` before crossing the DCI instead of leaking `TENANT-OT-WMS` and `TENANT-ERP` directly in hardware?', a: 'B1-B2: `TENANT-OT-WMS` and `TENANT-ERP` are separate security zones that require stateful firewall inspection, which VXLAN hardware leaking bypasses. Senior Detail: Direct EVPN route leaking (`50200 <-> 50100`) provides zero L7 inspection, application control, or session state. Routing through `ALPHA-LEAF-103` VRF-Lite subinterfaces forces packets out of VXLAN into `FW-ALPHA-HA` for policy enforcement before re-entering `TENANT-ERP` (`L3VNI 50100`) toward `DC-BETA`. Follow-up: What is the critical routing requirement on `BETA-LEAF-201` for this flow? `BETA-LEAF-201` must route return traffic for `10.20.210.40` back through `FW-ALPHA-HA` rather than `FW-BETA-HA`.', difficulty: 'Intermediate' },
      { q: 'During Packet Walk #07, `WAN-RTR-BETA` goes down and `DC-BETA` (`10.20.211.51`) starts receiving branch traffic from `172.16.50.10` via `WAN-RTR-ALPHA` across the DCI. What happens if `ALPHA-LEAF-103` has `evpn` routes with `default` next-hop vs VIP `10.100.100.1`?', a: 'B1-B2: `ALPHA-LEAF-103` resolves `10.20.211.51` to `ALPHA-BGW` VIP `10.100.100.1`, forwarding it over DCI cleanly, provided `WAN-RTR-ALPHA` was already learning `10.20.211.0/24` as a backup path. Senior Detail: `ALPHA-LEAF-103` acts as a Border/Service Leaf: it imports `10.20.211.0/24` via EVPN Type-5 (`NH 10.100.100.1`) and exports it into VRF-Lite eBGP toward `WAN-RTR-ALPHA` with a higher MED/AS-Path prepend than `WAN-RTR-BETA`. When `WAN-RTR-BETA` fails, the corporate WAN core shifts traffic to `WAN-RTR-ALPHA -> ALPHA-LEAF-103 -> ALPHA-BGW -> BETA-BGW -> BETA-LEAF-201`. Follow-up: What happens on `ALPHA-LEAF-103` if `redistribute direct` is used instead of BGP EVPN-to-IPv4 VRF export? `ALPHA-LEAF-103` would miss remote `DC-BETA` Type-5 routes because remote routes are BGP EVPN, not direct interfaces.', difficulty: 'Senior' },
      { q: 'In Packet Walk #08, how does EuroForge guarantee `DC-ALPHA` clients never accidentally split flows between active `DC-BETA` and passive `DR-GAMMA` when both sites share `TENANT-ERP` (`L3VNI 50100`)?', a: 'B1-B2: Keep standby services unadvertised until failover or advertise `DR-GAMMA` routes with strictly inferior BGP attributes (`AS-Path prepend` / lower `local-preference`). Senior Detail: Even better than relying solely on BGP tie-breakers, standby VMs/VIPs in `DR-GAMMA` should remain administratively down (no ARP/Type-2 `/32` originated) or advertise a distinct subnet/prefix-length (`10.20.211.0/24` active in `DC-BETA` vs `10.30.211.0/24` in `DR-GAMMA` via DNS/GSLB). Where identical prefixes must exist during active-standby DR readiness, `GAMMA-BGW` tags outbound DCI EVPN routes with a lower `local-preference` community or AS-Path prepend (`65300 65300`) so `ALPHA-BGW` always installs `10.200.100.1` exclusively. Follow-up: Why must `bgp bestpath as-path multipath-relax` be carefully checked here? Even with `multipath-relax`, longer AS-Path length in `DR-GAMMA` prevents ECMP inclusion.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS VXLAN Route Leaking Guide 10.4(x)', url: REFS.nxVxlanRouteLeak104 },
      { label: 'Cisco Nexus 9000 NX-OS VXLAN Configuration Guide 10.4(x)', url: REFS.nxVxlanBook104 }
    ]
  }, 3.0);

  // =========================================================================
  // 7. ms5d2c-fwd-walks-09-to-12
  // =========================================================================
  addTopic(cisco, CAT, SUB_FWD, {
    id: 'ms5d2c-fwd-walks-09-to-12',
    title: 'Multi-Site Packet Walks #09–#12: Partial DCI Loss, Site Isolation, VM Migration & Stale Cache',
    level: 'Principal',
    studyTime: '3.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Trace failure and mobility Multi-Site Packet Walks #09 through #12: partial DCI link loss on `ALPHA-BGW-01`, complete site isolation of `DC-BETA`, live inter-site VM vMotion (`VLAN 110`), and stale remote endpoint cache behavior.',
    tags: ['Packet Walk', 'DCI Link Loss', 'Site Isolation', 'vMotion', 'MAC Mobility', 'Stale Cache'],
    overview: 'Multi-site designs earn their complexity budget during partial link failures and live workload mobility. Packet Walks **#09–#12** trace how EuroForge reacts under dynamic topology transitions: **#09** (`DCI-CARRIER-A` cut on `ALPHA-BGW-01` while `ALPHA-BGW-02` remains healthy), **#10** (total `DC-BETA` DCI isolation while `DC-ALPHA` and `DR-GAMMA` stay up), **#11** (live VM vMotion of `10.10.110.25` from `ALPHA-LEAF-101` to `BETA-LEAF-201` with MAC Mobility sequence increment), and **#12** (stale remote Type-2/ARP cache on `ALPHA-LEAF-102` causing temporary silent drops after an unclean move).',
    keyConcepts: [
      { term: 'Single-BGW DCI Withdrawal via `dci-tracking` (Walk #09)', detail: 'When `ALPHA-BGW-01` loses both DCI uplinks (`DCI-CARRIER-A` and `DCI-CARRIER-B`), `evpn multisite dci-tracking` shuts down VIP `10.100.100.1` on `ALPHA-BGW-01` and withdraws `10.100.100.1/32` from `DC-ALPHA` IGP, shifting 100% of inter-site traffic to `ALPHA-BGW-02`.' },
      { term: 'Total Site Isolation Behavior & Intra-Site Survival (Walk #10)', detail: 'If `DC-BETA` loses both `DCI-CARRIER-A` and `DCI-CARRIER-B` across `BETA-BGW-01` and `BETA-BGW-02`, all remote `DC-BETA` Type-2/Type-5 routes withdraw from `DCI` route-servers, while intra-site `DC-BETA` leaf-to-leaf traffic (`BETA-LEAF-201 <-> BETA-LEAF-202`) continues uninterrupted.' },
      { term: 'MAC Mobility Sequence Increment on Inter-Site vMotion (Walk #11)', detail: 'When VM `10.10.110.25` (`0050.56aa.1125`) moves from `ALPHA-LEAF-101` to `BETA-LEAF-201`, `BETA-LEAF-201` receives GARP/traffic, increments RFC 7432 MAC Mobility Sequence (`Seq 0 -> Seq 1`), and `BETA-BGW` propagates `Seq 1` over DCI so `DC-ALPHA` leaves immediately update their L2RIB to point to `10.100.100.1`.' },
      { term: 'Stale Remote Endpoint Cache & Silent Blackhole Mechanics (Walk #12)', detail: 'If a VM moves or shuts down silently without sending GARP/RARP, or if a DCI BGP session stalls mid-withdrawal, `ALPHA-LEAF-102` retains the stale Type-2 entry (`Seq 0 -> 10.100.100.1`) until MAC aging (1800s default) or new host traffic triggers `Seq N+1`.' }
    ],
    architectureDetails: [
      {
        term: 'Multi-Site Packet Walk #09: Partial DCI Link Loss (ALPHA-BGW-01 Loses DCI, ALPHA-BGW-02 Carries Flow)',
        title: 'Multi-Site Packet Walk #09: Partial DCI Link Loss (ALPHA-BGW-01 Loses DCI, ALPHA-BGW-02 Carries Flow)',
        detail: [
          '1. **Source / Dest Endpoint**: `10.10.110.21` (`DC-ALPHA`) -> `10.20.211.51` (`DC-BETA`).',
          '2. **Tenant VRF**: `TENANT-ERP` (`L3VNI 50100`).',
          '3. **VLANs & VNIs**: Ingress `VLAN 110` (`L2VNI 10110`) -> `L3VNI 50100` -> Egress `VLAN 211` (`L2VNI 10211`).',
          '4. **Ingress Leaf**: `ALPHA-LEAF-101` (`10.100.2.101`).',
          '5. **Local BGW**: `ALPHA-BGW-02` (`10.100.10.12` PIP, VIP `10.100.100.1` active; `ALPHA-BGW-01` VIP down via `dci-tracking`).',
          '6. **DCI Transport**: `DCI-CARRIER-B` via `ALPHA-BGW-02` (`10.100.100.1 -> 10.200.100.1`).',
          '7. **Remote BGW**: `BETA-BGW-01/02` (VIP `10.200.100.1`).',
          '8. **Egress Leaf**: `BETA-LEAF-201` (`10.200.2.201`).',
          '9. **Control-Plane Dependencies**: `ALPHA-BGW-01` detects `Eth1/51` and `Eth1/52` (`evpn multisite dci-tracking`) Down, brings down `loopback100` (`10.100.100.1`) locally, withdraws `10.100.100.1/32` from `DC-ALPHA` OSPF/IS-IS, and ceases DF role for stretched L2VNIs. `ALPHA-SPINE-101/102` update ECMP next-hops to point solely to `ALPHA-BGW-02`.',
          '10. **Inner/Outer Headers & Encap Termination**: Seg 1 (`10.100.2.101 -> 10.100.100.1`, `VNI 50100`) hashes strictly to `ALPHA-BGW-02` (never `ALPHA-BGW-01`). Seg 2 (`10.100.100.1 -> 10.200.100.1`) -> `BETA-BGW-01/02` -> Seg 3 (`10.200.100.1 -> 10.200.2.201`).',
          '11. **Forwarding Lookup**: `ALPHA-LEAF-101` keeps the exact same EVPN route (`NH 10.100.100.1`), while underlay ECMP instantly converges around `ALPHA-BGW-01` in sub-second IGP/BFD time.',
          '12. **Return Path**: `BETA-BGW-01/02` sends `10.200.100.1 -> 10.100.100.1` over `DCI-CARRIER-B` directly to `ALPHA-BGW-02` (because `DCI-CARRIER-A/B` BGP underlay only receives `10.100.100.1/32` from `ALPHA-BGW-02`).',
          '13. **Expected Verification Evidence** *(Simulated)*: `show nve multisite dci-links` on `ALPHA-BGW-01` shows `Down` and `show ip route 10.100.100.1` on `ALPHA-LEAF-101` shows single next-hop via Spines toward `ALPHA-BGW-02` only.'
        ].join('\n')
      },
      {
        term: 'Multi-Site Packet Walk #10: Complete Site Isolation (DC-BETA All DCI Links Lost)',
        title: 'Multi-Site Packet Walk #10: Complete Site Isolation (DC-BETA All DCI Links Lost)',
        detail: [
          '1. **Source / Dest Endpoint**: `10.10.111.31` (`DC-ALPHA`) -> `10.20.211.51` (`DC-BETA`, isolated), while `10.20.211.51 -> 10.20.211.52` (intra-`DC-BETA`) stays live.',
          '2. **Tenant VRF**: `TENANT-ERP` (`L3VNI 50100`).',
          '3. **VLANs & VNIs**: `VLAN 111` (`L2VNI 10111`) -> `L3VNI 50100` (fails at `ALPHA-LEAF-103` or `ALPHA-BGW-01`).',
          '4. **Ingress Leaf**: `ALPHA-LEAF-103` (`10.100.2.103`).',
          '5. **Local BGW**: `ALPHA-BGW-01/02` (receives BGP withdrawal of `10.20.211.0/24` and `10.200.100.1/32` from DCI route-servers).',
          '6. **DCI Transport**: Down toward `DC-BETA`; active between `DC-ALPHA` and `DR-GAMMA`.',
          '7. **Remote BGW**: `BETA-BGW-01/02` (both isolated; `dci-tracking` drops `10.200.100.1` VIP locally inside `DC-BETA`).',
          '8. **Egress Leaf**: Unreachable from `DC-ALPHA`; `BETA-LEAF-201 <-> BETA-LEAF-202` intra-site unaffected.',
          '9. **Control-Plane Dependencies**: DCI eBGP sessions between `BETA-BGW-01/02` and `DCI-CARRIER-A/B` expire (BFD/Hold Timer), withdrawing all `DC-BETA` Type-2/Type-5 routes. `ALPHA-BGW` withdraws `10.20.211.0/24` into `DC-ALPHA` (or fails over to `DR-GAMMA` if `DR-GAMMA` advertises DR copy).',
          '10. **Inner/Outer Headers & Encap Termination**: Once BGP converges, `ALPHA-LEAF-103` removes `10.20.211.51` from `TENANT-ERP` FIB (returns ICMP Destination Net Unreachable locally instead of encapsulating into a blackhole). Inside `DC-BETA`, intra-site VXLAN (`10.200.2.201 -> 10.200.2.202`) continues cleanly.',
          '11. **Forwarding Lookup**: `ALPHA-LEAF-103` FIB lookup returns `drop / no route` (or `DR-GAMMA` VIP `10.30.100.1` if active DR failover exists).',
          '12. **Return Path**: No cross-site path exists until DCI link recovery + `delay-restore time 180` expires on `BETA-BGW`.',
          '13. **Expected Verification Evidence** *(Simulated)*: `show bgp l2vpn evpn 10.20.211.0/24` on `ALPHA-BGW-01` shows `Network not in table` (or `DR-GAMMA` backup only), while `BETA-LEAF-201` `show ip route vrf TENANT-ERP` retains all `DC-BETA` local subnets.'
        ].join('\n')
      },
      {
        term: 'Multi-Site Packet Walk #11: Live Inter-Site VM Migration (VLAN 110 VM Moves ALPHA-LEAF-101 -> BETA-LEAF-201)',
        title: 'Multi-Site Packet Walk #11: Live Inter-Site VM Migration (VLAN 110 VM Moves ALPHA-LEAF-101 -> BETA-LEAF-201)',
        detail: [
          '1. **Source / Dest Endpoint**: `10.10.110.21` (`0050.56aa.0101`, stays on `ALPHA-LEAF-101`) -> `10.10.110.25` (`0050.56aa.1125`, migrated live from `ALPHA-LEAF-102` to `BETA-LEAF-201`).',
          '2. **Tenant VRF**: `TENANT-ERP` (stretched `VLAN 110`).',
          '3. **VLANs & VNIs**: `VLAN 110` -> `L2VNI 10110` (both before and after vMotion).',
          '4. **Ingress Leaf**: `ALPHA-LEAF-101` (`10.100.2.101`).',
          '5. **Local BGW**: `ALPHA-BGW-01/02` (VIP `10.100.100.1`).',
          '6. **DCI Transport**: `DCI-CARRIER-A/B` (`10.100.100.1 -> 10.200.100.1`).',
          '7. **Remote BGW**: `BETA-BGW-01/02` (VIP `10.200.100.1`).',
          '8. **Egress Leaf**: `BETA-LEAF-201` (`10.200.2.201`, newly hosting `0050.56aa.1125`).',
          '9. **Control-Plane Dependencies**: Pre-move, `ALPHA-LEAF-101` reached `10.10.110.25` directly via `10.100.2.102` (`Seq 0`). Upon vMotion cutover, hypervisor on `BETA-LEAF-201` emits RARP/GARP; `BETA-LEAF-201` detects move from remote `10.200.100.1` (`Seq 0`) and originates Type-2 (`0050.56aa.1125`, `10.10.110.25`) with **MAC Mobility `Seq 1`**. `BETA-BGW` preserves `Seq 1` across DCI; `ALPHA-BGW` re-originates `Seq 1` into `DC-ALPHA`; `ALPHA-LEAF-102` ages/withdraws old `Seq 0` route.',
          '10. **Inner/Outer Headers & Encap Termination**: Post-move packets shift immediately from 1-tunnel (`10.100.2.101 -> 10.100.2.102`) to 3-tunnel Multi-Site (`10.100.2.101 -> 10.100.100.1 -> 10.200.100.1 -> 10.200.2.201`, `VNI 10110`).',
          '11. **Forwarding Lookup**: `ALPHA-LEAF-101` L2RIB picks highest `Seq 1` route (`NH 10.100.100.1`) over stale `Seq 0`, preventing sub-second loop or old-leaf blackhole.',
          '12. **Return Path**: `BETA-LEAF-201` -> `BETA-BGW` -> DCI -> `ALPHA-BGW` -> `ALPHA-LEAF-101` (`0050.56aa.0101`).',
          '13. **Expected Verification Evidence** *(Simulated)*: `show bgp l2vpn evpn 0050.56aa.1125` on `ALPHA-LEAF-101` displays `MM:0, seq: 1` and `Next Hop: 10.100.100.1`.'
        ].join('\n')
      },
      {
        term: 'Multi-Site Packet Walk #12: Stale Remote Endpoint Cache (Unclean Shutdown / Silent Move Blackhole)',
        title: 'Multi-Site Packet Walk #12: Stale Remote Endpoint Cache (Unclean Shutdown / Silent Move Blackhole)',
        detail: [
          '1. **Source / Dest Endpoint**: `10.10.110.21` (`DC-ALPHA`) -> `10.10.110.25` (`0050.56aa.1125`, moved silently without GARP to `BETA-LEAF-202`, or stuck behind stalled BGP withdrawal from `BETA-LEAF-201`).',
          '2. **Tenant VRF**: `TENANT-ERP` (`L2VNI 10110`).',
          '3. **VLANs & VNIs**: `VLAN 110` -> `L2VNI 10110`.',
          '4. **Ingress Leaf**: `ALPHA-LEAF-101` (`10.100.2.101`).',
          '5. **Local BGW**: `ALPHA-BGW-01/02` (forwards based on stale Type-2 pointing to `BETA-BGW` VIP `10.200.100.1`).',
          '6. **DCI Transport**: `DCI-CARRIER-A/B` (`10.100.100.1 -> 10.200.100.1`, VNI `10110`).',
          '7. **Remote BGW**: `BETA-BGW-01/02` (holds stale MAC `0050.56aa.1125 -> 10.200.2.201` if `BETA-LEAF-201` port did not flap or `BETA-LEAF-202` did not emit `Seq 1`).',
          '8. **Egress Leaf**: Packet wrongly hits old `BETA-LEAF-201` instead of true host leaf `BETA-LEAF-202`.',
          '9. **Control-Plane Dependencies**: Because `BETA-LEAF-201` interface stayed up (e.g., hypervisor vSwitch portgroup migration without link-down and silent VM NIC), `BETA-LEAF-201` kept `0050.56aa.1125` locally until CAM age-out (`1800s` default) or proactive probe (`arp` / `ping` from `BETA-LEAF-202`).',
          '10. **Inner/Outer Headers & Encap Termination**: `ALPHA-LEAF-101 -> ALPHA-BGW -> BETA-BGW -> BETA-LEAF-201` (`VNI 10110`). `BETA-LEAF-201` decapsulates and sends frame out old vSwitch port where VM no longer resides -> **silent drop**.',
          '11. **Forwarding Lookup**: Every VTEP matches the stale `Seq 0` Type-2 entry until either `BETA-LEAF-201` ages out the MAC or the VM emits any frame on `BETA-LEAF-202` generating `Seq 1`.',
          '12. **Return Path**: Fails until control-plane refresh (`Seq 1` from `BETA-LEAF-202` or local MAC clear).',
          '13. **Expected Verification Evidence** *(Simulated)*: `show mac address-table address 0050.56aa.1125` on `BETA-LEAF-201` still shows `L` (local) on old port while `BETA-LEAF-202` shows nothing until host transmits or `clear mac address-table dynamic` is run.'
        ].join('\n')
      },
      {
        term: 'Preconditions & Risk Warning',
        title: 'Preconditions & Risk Warning',
        detail: 'Never set `mac-move` detection thresholds aggressively low without dampening (`fabric forwarding dup-host-unreach-detection` / `l2route evpn mac-duplication`) on stretched L2VNIs; a hypervisor active-active teaming bug across sites will trigger duplicate-MAC freezing (`Seq` storm) and lock out the VM across all sites.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'If a migrated VM (`10.10.110.25`) is stuck in duplicate-MAC freeze or stale cache across sites, clear the frozen MAC cleanly on the affected leaf (`clear bgp l2vpn evpn` is disruptive — prefer `clear l2route evpn mac` / `clear mac address-table dynamic address <mac> vlan 110`) and trigger a host GARP/arping rather than bouncing BGP sessions.'
      }
    ],
    cliConfigs: [
      {
        title: 'Diagnosing DCI Tracking Failover & Delay-Restore Timers on ALPHA-BGW-01 (Simulated evidence)',
        label: 'Diagnosing DCI Tracking Failover & Delay-Restore Timers on ALPHA-BGW-01 (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (ALPHA-BGW-01) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show nve multisite dci-links
show nve multisite fabric-links
show nve interface nve1 detail | include Delay|Restor|Track|VIP
show ip ospf border-routers | include 10.100.100.1`
      },
      {
        title: 'Tracing Inter-Site MAC Mobility Sequence & Detecting Stale/Frozen MACs (Simulated evidence)',
        label: 'Tracing Inter-Site MAC Mobility Sequence & Detecting Stale/Frozen MACs (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (ALPHA-LEAF-101 / BETA-LEAF-201) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show bgp l2vpn evpn 0050.56aa.1125
show l2route evpn mac-ip all vni 10110 | include 0050.56aa.1125
show l2route evpn mac-mobility
show system internal l2fm l2dbg macdb address 0050.56aa.1125`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): During Walk #09, `show nve multisite dci-links` drops VIP `10.100.100.1` on `ALPHA-BGW-01` while `ALPHA-BGW-02` keeps it up; during Walk #11, `show bgp l2vpn evpn 0050.56aa.1125` advances `seq: 1` with NH `10.100.100.1`; during Walk #12, `l2dbg macdb` exposes stale local `L` flags on the pre-move leaf.',
    comparisonTable: {
      title: 'Walks #09–#12 Failure & Mobility Transition Matrix',
      headers: ['Walk ID', 'Trigger Event', 'Control-Plane Action', 'Residual Data-Plane Effect'],
      rows: [
        ['Walk #09', '`ALPHA-BGW-01` loses all DCI links', '`dci-tracking` drops VIP on BGW-01', '100% inter-site shifts to `ALPHA-BGW-02`'],
        ['Walk #10', '`DC-BETA` loses all DCI links', 'DCI eBGP withdraws `DC-BETA` routes', 'Remote sites drop cleanly; intra-`DC-BETA` intact'],
        ['Walk #11', 'Live vMotion `DC-ALPHA -> DC-BETA`', 'Type-2 `MM Seq 1` propagated via BGWs', 'Sub-second re-point from `10.100.2.102` to `10.100.100.1`'],
        ['Walk #12', 'Silent move without GARP/port flap', 'Old leaf retains `Seq 0` until CAM age', 'Temporary blackhole at pre-move leaf']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Walk #09 triggers packet loss for 180 seconds after `ALPHA-BGW-01` recovers its DCI fiber link (`Eth1/51`)',
        causes: [
          'Actually, `delay-restore time 180` holds `ALPHA-BGW-01` VIP down for 180s while `ALPHA-BGW-02` continues carrying traffic cleanly — *unless* `ALPHA-BGW-02` is simultaneously down, or `dci-tracking` had a stale state.',
          'If traffic drops *during* the 180s restore window, `ALPHA-BGW-01` advertised VIP into `DC-ALPHA` underlay prematurely before `delay-restore` or BGP EVPN tables converged.'
        ],
        resolution: [
          'Confirm `evpn multisite border-gateway 100 -> delay-restore time 180` matches across `ALPHA-BGW-01` and `ALPHA-BGW-02` and check `show nve interface nve1 detail` for restore countdown.',
          'Verify `ALPHA-BGW-01` fabric OSPF/BGP convergence completes within ~30s well before the 180s VIP bring-up.'
        ]
      },
      {
        symptom: 'After live vMotion in Walk #11, VM `10.10.110.25` gets locked as `Duplicate MAC` across `DC-ALPHA` and `DC-BETA`',
        causes: [
          'A misconfigured VMware vSwitch NIC team or L2 loop bridged the same MAC `0050.56aa.1125` simultaneously on both `ALPHA-LEAF-102` and `BETA-LEAF-201`, bouncing `Seq` 5 times within 180 seconds.',
          'NX-OS duplicate-detection froze the MAC entry to protect BGP control plane.'
        ],
        resolution: [
          'Verify `show l2route evpn mac-mobility` and fix the hypervisor portgroup/teaming split so the VM MAC is active in only one site.',
          'Clear the frozen state on the active leaf (`clear mac address-table dynamic address 0050.56aa.1125 vlan 110`) and verify `Seq` stabilizes.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Testing BGW DCI Link Loss, Site Isolation & Live MAC Mobility Across Sites',
      objectives: [
        'Validate `dci-tracking` VIP withdrawal when a single BGW loses DCI connectivity',
        'Verify `MAC Mobility Seq N+1` propagation during live cross-site VM move'
      ],
      steps: [
        'Shut down DCI interfaces on `ALPHA-BGW-01` and record `show nve multisite dci-links` plus `ALPHA-LEAF-101` `show ip route 10.100.100.1` convergence.',
        'Simulate VM `10.10.110.25` moving from `ALPHA-LEAF-102` to `BETA-LEAF-201` (inject MAC/IP on `BETA-LEAF-201` with GARP) and verify `Seq 1` appears on `ALPHA-LEAF-101`.',
        'Restore `ALPHA-BGW-01` DCI links and watch `delay-restore time` protect traffic during BGP table repopulation.'
      ]
    },
    interviewQA: [
      { q: 'In Packet Walk #09, why does `ALPHA-BGW-01` withdraw its local loopback `10.100.100.1` from `DC-ALPHA` IGP when its DCI uplinks fail?', a: 'B1-B2: So internal leaves stop sending inter-site packets to a BGW that has no DCI path out of the site. Senior Detail: Because `ALPHA-BGW-01` and `ALPHA-BGW-02` share Anycast VIP `10.100.100.1`, leaves normally ECMP-load-share across both BGWs. `evpn multisite dci-tracking` monitors physical DCI ports; when all tracked DCI links on `ALPHA-BGW-01` go down, NX-OS brings `loopback100` down locally on `ALPHA-BGW-01`, removing its `/32` from `DC-ALPHA` OSPF/IS-IS so 100% of flows hash to `ALPHA-BGW-02`. Follow-up: What if `ALPHA-BGW-01` has 2 DCI links and loses only 1? `dci-tracking` stays up as long as at least one tracked DCI link remains operational.', difficulty: 'Foundation' },
      { q: 'During Walk #10 (`DC-BETA` complete DCI isolation), why do workloads inside `DC-BETA` (`BETA-LEAF-201 <-> BETA-LEAF-202`) keep running normally?', a: 'B1-B2: Each site runs its own independent IGP underlay, Spine RR, and local EVPN control plane. Senior Detail: `BETA-LEAF-201` and `BETA-LEAF-202` never peer over the DCI and never use `10.200.100.1` for intra-site traffic. Losing `DCI-CARRIER-A/B` only isolates `BETA-BGW`’s external eBGP sessions and withdraws `10.200.100.1`, leaving `BETA-SPINE-201/202` and all intra-`DC-BETA` Type-2/Type-5 routes 100% untouched. Follow-up: How does `BETA-BGW` avoid attracting intra-site traffic toward dead DCI destinations? DCI BGP withdrawal removes remote `DC-ALPHA` prefixes from `BETA-BGW` and `BETA-LEAF` FIBs.', difficulty: 'Intermediate' },
      { q: 'Explain how RFC 7432 MAC Mobility Sequence numbers prevent persistent stale paths during live vMotion across `DC-ALPHA` and `DC-BETA` (Walk #11).', a: 'B1-B2: The new leaf increments the MAC mobility sequence number (`Seq 1`), which beats the old leaf’s `Seq 0` across every BGP speaker and BGW. Senior Detail: When `BETA-LEAF-201` learns `0050.56aa.1125` locally while holding a remote Type-2 (`Seq 0`) from `BETA-BGW`, NX-OS originates a new Type-2 carrying the MAC Mobility Extended Community with `Seq = 1`. `BETA-BGW` preserves `Seq 1` when re-originating over DCI, and `ALPHA-BGW` propagates `Seq 1` into `DC-ALPHA`. `ALPHA-LEAF-101` immediately prefers `Seq 1` (`10.100.100.1`), and `ALPHA-LEAF-102` withdraws its old `Seq 0` advertisement. Follow-up: What happens if `ALPHA-LEAF-102` and `BETA-LEAF-201` both see active traffic for the same MAC? Rapid `Seq` increments trigger NX-OS duplicate-MAC freeze.', difficulty: 'Senior' },
      { q: 'Why is `delay-restore time 180` crucial on `ALPHA-BGW-01` after recovering from Walk #09 or Walk #10?', a: 'B1-B2: It prevents the recovering BGW from advertising Anycast VIP `10.100.100.1` before its BGP EVPN tables and hardware VXLAN routes are fully programmed. Senior Detail: When a BGW boots or reconnects to the fabric/DCI, its physical interfaces and OSPF/IS-IS adjacency come up in seconds, long before full BGP EVPN Type-2/Type-5 exchange (`tens of thousands of routes`) finishes installing into NVE/L2RIB/FIB hardware. Without `delay-restore`, `ALPHA-LEAF-101` would immediately ECMP-hash half of all inter-site traffic into `ALPHA-BGW-01` while its VRF/MAC tables are still empty, causing 10–30 seconds of blackholing. `delay-restore` holds the Multi-Site VIP down for the configured window so `ALPHA-BGW-02` handles traffic cleanly until `ALPHA-BGW-01` is 100% ready. Follow-up: Should `delay-restore` also apply to Type-3 BUM DF election? Yes, it stabilizes DF restoration so BUM isn’t prematurely dropped.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS VXLAN Configuration Guide 10.4(x)', url: REFS.nxVxlanBook104 },
      { label: 'RFC 7432: BGP MPLS-Based Ethernet VPN (Section 15 MAC Mobility)', url: REFS.rfc7432 }
    ]
  }, 3.0);

  // =========================================================================
  // 8. ms5d2c-fwd-walks-13-to-16
  // =========================================================================
  addTopic(cisco, CAT, SUB_FWD, {
    id: 'ms5d2c-fwd-walks-13-to-16',
    title: 'Multi-Site Packet Walks #13–#16: Missing RT Import, Missing Return Route, DCI MTU Drop & BUM IR',
    level: 'Principal',
    studyTime: '3.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Trace control-plane and data-plane fault Packet Walks #13 through #16: missing Route-Target import on BGW, missing return route in remote VRF, DCI carrier MTU 1500 blackholing VXLAN jumbo frames, and Multi-Site Type-3 BUM Ingress Replication vs fabric multicast.',
    tags: ['Packet Walk', 'Route-Target', 'Asymmetric Return', 'DCI MTU', 'Ingress Replication', 'BUM'],
    overview: 'Even when underlay OSPF/eBGP sessions are `Established`, four classic Multi-Site misconfigurations silently break EuroForge forwarding. Packet Walks **#13–#16** pinpoint exact drop locations and symptoms for: **#13** (missing RT import on `ALPHA-BGW` or `BETA-LEAF`), **#14** (forward path succeeds to `10.20.211.51` while return path drops due to missing return prefix in `DC-BETA`), **#15** (DCI carrier enforcing 1500-byte IP MTU drops `DF=1` 1500-byte VXLAN packets requiring 1550+ bytes), and **#16** (BUM frame transitioning from `DC-ALPHA` underlay ASM multicast `239.1.1.110` to DCI Type-3 Ingress Replication across `BETA-BGW` PIPs).',
    keyConcepts: [
      { term: 'Silent RT Mismatch at Multi-AS BGW Boundary (Walk #13)', detail: 'If `BETA-BGW` exports `65200:50100` while `ALPHA-BGW` only imports `65000:50100`, `ALPHA-BGW` receives the NLRI in `Adj-RIB-In` and immediately drops it before `Loc-RIB` without raising a BGP error.' },
      { term: 'One-Way Forwarding Due to Missing Return Export (Walk #14)', detail: 'Because `DC-ALPHA` knows `10.20.211.0/24` yet `DC-BETA` lacks `10.10.111.0/24` (e.g., missing `network` / `redistribute` or outbound prefix-list block on `ALPHA-LEAF-103`), `10.10.111.31 -> 10.20.211.51` packets actually arrive at `10.20.211.51`, which cannot reply.' },
      { term: 'VXLAN 50–54 Byte Overhead vs DCI 1500B MTU Blackhole (Walk #15)', detail: 'A 1500-byte tenant IP packet (`DF=1`) encapsulated in VXLAN (`Outer IP 20B + UDP 8B + VXLAN 8B + Inner Eth 14B = 50B`, or `54B` with 802.1Q) produces a **1550-byte** outer IP packet. If `DCI-CARRIER-A` enforces 1500B MTU on its MPLS/L3 handoff, `ALPHA-BGW` (`DF=1` outer copy or outer non-fragmentation) hits silent ICMP-unreachable drops (PMTUD blackhole) on large TCP payloads while small ICMP pings pass!' },
      { term: 'Site Fabric Multicast vs DCI Ingress Replication Split (Walk #16)', detail: 'Inside `DC-ALPHA`, BUM frames (`L2VNI 10110`) can use PIM ASM multicast (`239.1.1.110`), whereas across `DCI-CARRIER-A/B` (which rarely provides carrier multicast), `ALPHA-BGW` converts BUM into **Type-3 Ingress Replication** unicast copies to `BETA-BGW-01` PIP (`10.200.10.21`) or DF-selected peer.' }
    ],
    architectureDetails: [
      {
        term: 'Multi-Site Packet Walk #13: Missing RT Import Drop (Route Received in Adj-RIB-In, Never Installed)',
        title: 'Multi-Site Packet Walk #13: Missing RT Import Drop (Route Received in Adj-RIB-In, Never Installed)',
        detail: [
          '1. **Source / Dest Endpoint**: `10.10.110.21` (`DC-ALPHA`) -> `10.20.211.51` (`DC-BETA`, unreachable due to RT mismatch).',
          '2. **Tenant VRF**: `TENANT-ERP` (`L3VNI 50100`).',
          '3. **VLANs & VNIs**: Ingress `VLAN 110` (`L2VNI 10110`) -> dropped at `ALPHA-LEAF-101` (`no route` in `TENANT-ERP`).',
          '4. **Ingress Leaf**: `ALPHA-LEAF-101` (`10.100.2.101`, never installs `10.20.211.0/24`).',
          '5. **Local BGW**: `ALPHA-BGW-01/02` (receives `10.20.211.0/24` with `RT 65200:50100` from `DCI-CARRIER-A`, fails RT match against `65000:50100`).',
          '6. **DCI Transport**: Control-plane UPDATE arrives cleanly over `DCI-CARRIER-A/B`, zero data-plane packets ever enter DCI.',
          '7. **Remote BGW**: `BETA-BGW-01/02` (exported `RT 65200:50100` instead of `65000:50100`).',
          '8. **Egress Leaf**: `BETA-LEAF-201` (healthy locally, never receives traffic).',
          '9. **Control-Plane Dependencies**: `ALPHA-BGW` holds `TENANT-ERP` import RT `65000:50100`, while `BETA-BGW` exported auto-RT `65200:50100` without `rewrite-evpn-rt-asn` or manual RT alignment.',
          '10. **Inner/Outer Headers & Encap Termination**: Host sends packet to Anycast GW `2020.0000.00aa`; `ALPHA-LEAF-101` drops packet before VXLAN encapsulation and returns ICMP Net Unreachable to `10.10.110.21`.',
          '11. **Forwarding Lookup**: `TENANT-ERP` RIB/FIB lookup on `ALPHA-LEAF-101` misses `10.20.211.0/24`.',
          '12. **Return Path**: None (packet never crosses `DC-ALPHA`).',
          '13. **Expected Verification Evidence** *(Simulated)*: `show bgp l2vpn evpn 10.20.211.0/24` on `ALPHA-BGW-01` shows route **only** with `received-routes` (soft-reconfig) or `denied due to extended community` in debug, absent from `show bgp l2vpn evpn vrf TENANT-ERP`.'
        ].join('\n')
      },
      {
        term: 'Multi-Site Packet Walk #14: Missing Return Route (One-Way Reachability Failure)',
        title: 'Multi-Site Packet Walk #14: Missing Return Route (One-Way Reachability Failure)',
        detail: [
          '1. **Source / Dest Endpoint**: `10.10.111.31` (`DC-ALPHA`) -> `10.20.211.51` (`DC-BETA`).',
          '2. **Tenant VRF**: `TENANT-ERP` (`L3VNI 50100`).',
          '3. **VLANs & VNIs**: Forward `VLAN 111` (`10111`) -> `L3VNI 50100` -> `VLAN 211` (`10211`); Return fails at `BETA-LEAF-201`.',
          '4. **Ingress Leaf**: `ALPHA-LEAF-103` (`10.100.2.103`).',
          '5. **Local BGW**: `ALPHA-BGW-01/02` (forwards packet normally; omitted advertising `10.10.111.0/24` outbound via faulty DCI route-map).',
          '6. **DCI Transport**: `DCI-CARRIER-A/B` (carries forward packet successfully `10.100.100.1 -> 10.200.100.1`).',
          '7. **Remote BGW**: `BETA-BGW-01/02` (decapsulates forward packet normally into `BETA-LEAF-201`).',
          '8. **Egress Leaf**: `BETA-LEAF-201` (delivers packet to `10.20.211.51`, then drops SYN-ACK / ICMP Echo Reply!).',
          '9. **Control-Plane Dependencies**: `DC-ALPHA` holds `10.20.211.0/24`, but `ALPHA-BGW-01/02` outbound DCI route-map (or `ALPHA-LEAF-103` missing `advertise-pip` / `redistribute` / SVI down on secondary leaf) failed to export `10.10.111.0/24` to `DC-BETA`.',
          '10. **Inner/Outer Headers & Encap Termination**: Forward 3-tunnel VXLAN (`L3VNI 50100`) completes cleanly all the way to `10.20.211.51`’s NIC (`tcpdump` on `10.20.211.51` sees incoming SYN/Echo Request!).',
          '11. **Forwarding Lookup**: `10.20.211.51` replies to `10.20.211.1`; `BETA-LEAF-201` looks up `10.10.111.31` in `TENANT-ERP` -> **no route**, drops reply before VXLAN encap.',
          '12. **Return Path**: Broken at `BETA-LEAF-201` (`no route to 10.10.111.0/24`).',
          '13. **Expected Verification Evidence** *(Simulated)*: Packet capture on `10.20.211.51` shows received Echo Request, while `show ip route 10.10.111.0/24 vrf TENANT-ERP` on `BETA-LEAF-201` returns `% Route not found`.'
        ].join('\n')
      },
      {
        term: 'Multi-Site Packet Walk #15: DCI MTU Mismatch Drop (Small Pings Pass, 1500B Data Stalls)',
        title: 'Multi-Site Packet Walk #15: DCI MTU Mismatch Drop (Small Pings Pass, 1500B Data Stalls)',
        detail: [
          '1. **Source / Dest Endpoint**: `10.10.110.21` (`DC-ALPHA`) -> `10.20.211.51` (`DC-BETA`, TCP bulk transfer / 1500B `DF=1` frames).',
          '2. **Tenant VRF**: `TENANT-ERP` (`L3VNI 50100`).',
          '3. **VLANs & VNIs**: `VLAN 110` -> `L3VNI 50100` -> `VLAN 211`.',
          '4. **Ingress Leaf**: `ALPHA-LEAF-101` (MTU 9216, sends 1550B VXLAN packet cleanly).',
          '5. **Local BGW**: `ALPHA-BGW-01` (DCI interface `Eth1/51` configured MTU 9216, outer VXLAN `DF=1` bit set).',
          '6. **DCI Transport**: `DCI-CARRIER-A` PE router interface configured with **IP MTU 1500** — **DROP POINT**!',
          '7. **Remote BGW**: `BETA-BGW-01/02` (receives TCP SYN and 64B ICMP pings, never receives 1500B data segments).',
          '8. **Egress Leaf**: `BETA-LEAF-201` (TCP handshake completes, TLS/HTTP transfer stalls after SYN-ACK).',
          '9. **Control-Plane Dependencies**: BGP EVPN Type-2/5 and OSPF/BGP control-plane packets (<1500B) pass unimpeded, masking the fault during basic `ping` tests.',
          '10. **Inner/Outer Headers & Encap Termination**: Tenant 1500B IP payload + 14B inner Eth + 8B VXLAN + 8B UDP + 20B Outer IP = **1550B** (`Outer DF=1`). `DCI-CARRIER-A` drops any packet >1500B and sends ICMP Type 3 Code 4 (Frag Needed) back to `10.100.100.1` (underlay VRF), which never reaches tenant host `10.10.110.21` in `TENANT-ERP`!',
          '11. **Forwarding Lookup**: `ALPHA-BGW-01` forwards normally; `DCI-CARRIER-A` drops on egress MTU check.',
          '12. **Return Path**: TCP ACKs/retransmits arrive from `DC-BETA`, while `10.10.110.21` stalls forever in `FIN_WAIT` / retransmission.',
          '13. **Expected Verification Evidence** *(Simulated)*: `ping 10.200.100.1 source 10.100.100.1 packet-size 1500 df-bit` passes, whereas `packet-size 1550 df-bit` (or `ping 10.20.211.51 vrf TENANT-ERP packet-size 1500 df-bit`) 100% fails.'
        ].join('\n')
      },
      {
        term: 'Multi-Site Packet Walk #16: Multi-Site BUM Delivery (Fabric ASM Multicast -> DCI Type-3 Ingress Replication)',
        title: 'Multi-Site Packet Walk #16: Multi-Site BUM Delivery (Fabric ASM Multicast -> DCI Type-3 Ingress Replication)',
        detail: [
          '1. **Source / Dest Endpoint**: `10.10.110.21` (`0050.56aa.0101`, `DC-ALPHA`) -> Broadcast/Multicast `ff:ff:ff:ff:ff:ff` (e.g., non-suppressed UDP broadcast / unknown-unicast in `VLAN 110`).',
          '2. **Tenant VRF**: `TENANT-ERP` (L2 BUM in `L2VNI 10110`).',
          '3. **VLANs & VNIs**: `VLAN 110` -> `L2VNI 10110` (intra-site multicast group `239.1.1.110` in `DC-ALPHA`, DCI IR unicast across carriers, `239.2.2.110` in `DC-BETA`).',
          '4. **Ingress Leaf**: `ALPHA-LEAF-101` (`10.100.2.101`).',
          '5. **Local BGW**: `ALPHA-BGW-01` (elected **DF** for `L2VNI 10110`, PIP `10.100.10.11`; `ALPHA-BGW-02` non-DF drops BUM toward DCI).',
          '6. **DCI Transport**: `DCI-CARRIER-A/B` (unicast Ingress Replication from `10.100.10.11` to `10.200.10.21` and `10.200.10.22` — or DF-filtered peer).',
          '7. **Remote BGW**: `BETA-BGW-01` (PIP `10.200.10.21`, elected **DF** for `L2VNI 10110` in `DC-BETA`; `BETA-BGW-02` blocks DCI-to-fabric BUM reinjection via DF/split-horizon).',
          '8. **Egress Leaf**: `BETA-LEAF-201..204` (and `ALPHA-LEAF-102..104` locally).',
          '9. **Control-Plane Dependencies**: `ALPHA-BGW-01/02` join `DC-ALPHA` PIM ASM `(*, 239.1.1.110)` for local BUM, and exchange EVPN Type-3 IMET (`PIP 10.100.10.11` <-> `10.200.10.21/22`) over DCI. DF election guarantees only one BGW sends onto DCI and only one remote BGW injects into `DC-BETA`.',
          '10. **Inner/Outer Headers & Encap Termination**: Seg 1 (`10.100.2.101 -> 239.1.1.110`, `VNI 10110`). `ALPHA-BGW-01` (DF) decapsulates and sends unicast IR Seg 2 (`Outer Src 10.100.10.11 [PIP]`, `Outer Dst 10.200.10.21 [BETA-BGW-01 PIP]`, `VNI 10110`). `BETA-BGW-01` (DF) decapsulates and sends Seg 3 (`Outer Src 10.200.10.21`, `Outer Dst 239.2.2.110`, `VNI 10110`) to `DC-BETA` leaves.',
          '11. **Forwarding Lookup**: Each BGW checks DF state and **Multi-Site BUM split-horizon** (frames received on DCI PIPs never loop back onto DCI, and non-DF BGW drops fabric-to-DCI BUM).',
          '12. **Return Path**: Reverse unknown-unicast/broadcast from `DC-BETA` follows `BETA-BGW-01 (DF)` PIP -> DCI IR -> `ALPHA-BGW-01 (DF)` PIP -> `239.1.1.110`.',
          '13. **Expected Verification Evidence** *(Simulated)*: `show nve multisite bgw-delay-restore` / `show nve vni 10110 detail` confirms `IR` on DCI, `239.1.1.110` in `DC-ALPHA`, and `show l2route evpn imet` lists remote PIPs `10.200.10.21/22`.'
        ].join('\n')
      },
      {
        term: 'Preconditions & Risk Warning',
        title: 'Preconditions & Risk Warning',
        detail: 'Never assume a DCI carrier circuit supports jumbo frames based on interface `mtu 9216` configured only on your own `ALPHA-BGW-01` port; carrier MPLS pseudowires/L3VPNs commonly enforce 1500B–1526B IP MTU unless jumbo SLA is explicitly validated end-to-end with `df-bit` probes >= 1554 bytes.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'If a DCI carrier unexpectedly enforces 1500B MTU during cutover and cannot immediately raise PE MTU, temporarily clamp TCP MSS (`ip tcp adjust-mss 1380` on tenant/border SVIs or NGFW) as an emergency mitigation while logging a carrier ticket; revert `adjust-mss` once end-to-end 9000+ MTU passes `df-bit` testing.'
      }
    ],
    cliConfigs: [
      {
        title: 'Validating RT Mismatches, Soft-Reconfig Adj-RIB-In & One-Way Routes (Simulated evidence)',
        label: 'Validating RT Mismatches, Soft-Reconfig Adj-RIB-In & One-Way Routes (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (ALPHA-BGW-01 / BETA-LEAF-201) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show bgp l2vpn evpn neighbors 10.255.1.1 received-routes | include 10.20.211
show bgp l2vpn evpn vrf TENANT-ERP 10.20.211.0/24
show bgp l2vpn evpn vrf TENANT-ERP 10.10.111.0/24
show running-config vrf TENANT-ERP`
      },
      {
        title: 'End-to-End DCI Jumbo MTU df-bit Probe & Multi-Site Type-3 IMET Inspection (Simulated evidence)',
        label: 'End-to-End DCI Jumbo MTU df-bit Probe & Multi-Site Type-3 IMET Inspection (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (ALPHA-BGW-01) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Test underlay DCI MTU >= 1554 bytes with DF bit set between VIPs/PIPs
ping 10.200.100.1 source 10.100.100.1 packet-size 1554 df-bit count 5
ping 10.200.10.21 source 10.100.10.11 packet-size 9000 df-bit count 5
show nve peers | include 10.200
show l2route evpn imet all vni 10110
show nve multisite vni 10110`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `ping 10.200.100.1 source 10.100.100.1 packet-size 1554 df-bit` exposes carrier MTU truncation immediately, `received-routes` vs `vrf TENANT-ERP` reveals RT import drops, and `show l2route evpn imet all vni 10110` confirms `10.200.10.21/22` PIP entries.',
    comparisonTable: {
      title: 'Walks #13–#16 Fault Signatures & Isolation Probes',
      headers: ['Walk ID', 'Fault Mechanism', 'What Still Works', 'Decisive Diagnostic Probe'],
      rows: [
        ['Walk #13', 'Missing RT import (`65200` vs `65000`)', 'DCI eBGP session `Established`', '`received-routes` present vs `vrf` table empty'],
        ['Walk #14', 'Missing return route in remote site', 'Forward packet reaches dest NIC', 'Dest NIC `tcpdump` sees SYN; local `show ip route` misses src'],
        ['Walk #15', 'DCI IP MTU 1500 (< 1550B VXLAN)', 'BGP, OSPF & 64B ICMP pings pass', '`ping ... packet-size 1554 df-bit` 100% loss'],
        ['Walk #16', 'BUM multicast-to-IR translation', 'Unicast Type-2 flows normal', '`show l2route evpn imet` & BGW DF status per VNI']
      ]
    },
    troubleshooting: [
      {
        symptom: 'SSH/HTTPS connections between `DC-ALPHA` and `DC-BETA` hang right after authentication banner while ICMP ping succeeds',
        causes: [
          'DCI carrier interface (`DCI-CARRIER-A`) enforces 1500B MTU, dropping 1550B VXLAN-encapsulated full-sized TCP segments (`DF=1`) while small TCP SYN/ICMP packets pass.',
          'Outer ICMP Frag-Needed from carrier PE returns to underlay VIP `10.100.100.1` and never propagates to tenant host `10.10.110.21`.'
        ],
        resolution: [
          'Run `ping 10.200.100.1 source 10.100.100.1 packet-size 1554 df-bit` (and `9000 df-bit`) across both `DCI-CARRIER-A` and `DCI-CARRIER-B`.',
          'Raise DCI carrier/interface MTU to >= 9216 (minimum 1600+ for 1500B inner payload + VXLAN/CloudSec), or clamp tenant TCP MSS temporarily.'
        ]
      },
      {
        symptom: 'Duplicate broadcast/ARP replies appear across `DC-ALPHA` and `DC-BETA` in stretched `VLAN 110`',
        causes: [
          'Both `ALPHA-BGW-01` and `ALPHA-BGW-02` elected themselves DF for `L2VNI 10110` due to mismatched DCI Type-3 IMET / ES peering or missing `multisite` DCI tracking.',
          'Each BGW forwards the same fabric multicast frame as a separate DCI unicast IR copy.'
        ],
        resolution: [
          'Verify both `ALPHA-BGW-01` and `ALPHA-BGW-02` see each other via DCI/fabric PIPs (`show bgp l2vpn evpn route-type 3` and `show nve multisite dci-links`).',
          'Ensure identical `evpn multisite border-gateway 100` ID on both BGWs so DF election splits VNIs cleanly (one active DF per VNI).'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Reproducing RT Drops, One-Way Routes, DCI MTU Blackholes & BUM IR (#13–#16)',
      objectives: [
        'Differentiate an RT import mismatch (#13) from a missing return route (#14)',
        'Detect a 1500B DCI MTU blackhole using `df-bit` underlay probes and verify Type-3 IMET DF election'
      ],
      steps: [
        'Change export RT on `BETA-BGW-01` for a test VRF to mismatch `ALPHA-BGW-01` and confirm `Adj-RIB-In` retains the NLRI while `TENANT` FIB stays empty.',
        'Drop DCI interface MTU on a test router link to `1500` and compare 64B `ping` vs 1500B `df-bit` tenant transfer.',
        'Verify `show l2route evpn imet all vni 10110` lists remote PIPs `10.200.10.21` and `10.200.10.22` and only one local BGW acts as DF.'
      ]
    },
    interviewQA: [
      { q: 'How do you quickly distinguish a Walk #13 (missing RT import) from a Walk #14 (missing return route) during an outage bridge?', a: 'B1-B2: Check `show ip route <dst> vrf TENANT-ERP` on the source leaf first: if absent, it is forward-path (#13); if present and packets reach the destination NIC without replies, it is return-path (#14). Senior Detail: In Walk #13, the ingress leaf drops traffic locally (`no route`), and inspecting `show bgp l2vpn evpn` on `ALPHA-BGW` reveals the route dropped at RT import (`received-routes` vs `vrf`). In Walk #14, the forward 3-tunnel VXLAN path works completely, `tcpdump` at `10.20.211.51` sees incoming SYNs, and checking `show ip route <src> vrf TENANT-ERP` on `BETA-LEAF-201` exposes the missing return prefix. Follow-up: What BGP feature on NX-OS must be enabled if you want `received-routes` without soft-resetting? `soft-reconfiguration inbound` (though EVPN peers with Route Refresh also support `clear bgp l2vpn evpn * soft in`).', difficulty: 'Foundation' },
      { q: 'Why do `ping` tests succeed while TLS/SSH sessions hang in Walk #15 (DCI 1500B MTU mismatch)?', a: 'B1-B2: Small ping and TCP handshake packets fit below 1500 bytes even with VXLAN headers, whereas full 1500-byte TLS data packets grow to 1550+ bytes and get dropped. Senior Detail: Standard ICMP echo (64–100 bytes) and TCP SYN/ACK (40–60 bytes) plus 50 bytes of VXLAN/UDP/Outer-IP overhead total <160 bytes and cross a 1500B DCI link cleanly. Once TLS certificates or bulk payloads send 1500-byte frames with `DF=1`, VXLAN encapsulation expands them to 1550 bytes (or ~1582+ with CloudSec). The DCI carrier drops them, and its underlay ICMP Frag-Needed never reaches the tenant VRF host to trigger PMTUD. Follow-up: What minimum DCI MTU should EuroForge require if CloudSec PIP encryption is enabled? At least 1600+ bytes (standardizing on 9216 jumbo end-to-end).', difficulty: 'Intermediate' },
      { q: 'In Walk #16, why do `DC-ALPHA` and `DC-BETA` use Type-3 Ingress Replication over the DCI even when both fabrics run PIM ASM multicast internally?', a: 'B1-B2: WAN/DCI carriers rarely support customer multicast across diverse L3 circuits, so BGWs translate fabric multicast into unicast IR copies over the DCI. Senior Detail: Inside `DC-ALPHA`, PIM ASM (`239.1.1.110`) replicates BUM efficiently to local leaves. At `ALPHA-BGW-01` (DF for `10110`), NX-OS decapsulates the fabric multicast VXLAN packet and replicates unicast VXLAN packets over `DCI-CARRIER-A/B` toward remote BGW PIPs (`10.200.10.21`) learned via EVPN Type-3 IMET. `BETA-BGW-01` (remote DF) then re-encapsulates into `DC-BETA`’s local multicast group `239.2.2.110`. Follow-up: Why must Type-3 IMET use BGW PIPs instead of Anycast VIP `10.100.100.1`? So each BGW has a unique source IP for split-horizon and DF tracking.', difficulty: 'Senior' },
      { q: 'Suppose `ALPHA-BGW-01` and `ALPHA-BGW-02` lose reachability to each other’s PIPs across the fabric while both keep DCI links up. What happens to Walk #16 BUM forwarding?', a: 'B1-B2: Both BGWs may fail to see each other’s IMET/ES state cleanly, risking split-brain DF election and duplicate BUM frames across the DCI. Senior Detail: Multi-Site BGWs rely on EVPN Type-3 / Type-4 / internal fabric peer visibility to run consistent Designated Forwarder election per VNI. If the BGWs partition from each other, both can assume DF ownership for `L2VNI 10110` simultaneously, duplicating fabric BUM frames onto the DCI and injecting duplicate remote BUM frames back into `DC-ALPHA`. Always monitor `show nve multisite dci-links` and `fabric-links` plus BGP RR peering on both BGWs. Follow-up: Does `suppress-arp` reduce the impact of such a split? Yes, by resolving known ARP locally so far fewer broadcast frames enter Type-3 BUM replication.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS VXLAN Configuration Guide 10.4(x)', url: REFS.nxVxlanBook104 },
      { label: 'RFC 8365: A Network Virtualization Overlay Solution Using EVPN', url: REFS.rfc8365 }
    ]
  }, 3.0);

  // =========================================================================
  // 9. ms5d2c-fwd-walks-17-to-20
  // =========================================================================
  addTopic(cisco, CAT, SUB_FWD, {
    id: 'ms5d2c-fwd-walks-17-to-20',
    title: 'Multi-Site Packet Walks #17–#20: ARP Suppression vs Glean, DNS Stall, FW Asymmetry & Fabric-Tracking',
    level: 'Principal',
    studyTime: '3.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Trace subtle operational Multi-Site Packet Walks #17 through #20: local proxy ARP suppression vs cross-site ARP gleaning, DNS-dependent app stalls when `TENANT-SHARED` is unreachable, asymmetric firewall return drops across `FW-ALPHA-HA`/`FW-BETA-HA`, and BGW `fabric-tracking` failover.',
    tags: ['Packet Walk', 'ARP Suppression', 'DNS Stall', 'FW Asymmetry', 'Fabric-Tracking', 'Anycast'],
    overview: 'Not every multi-site failure is a dead link. Packet Walks **#17–#20** dissect four subtle production outages that routinely fool Tier-2 engineers: **#17** (ARP Suppression answering locally from Type-2 cache vs ARP Glean flooding across DCI when a remote host is silent), **#18** (a cross-site application appearing unreachable by FQDN only because `10.90.0.53` DNS lookup in `TENANT-SHARED` failed, even though direct-IP `L3VNI 50100` works), **#19** (stateful `FW-ALPHA-HA` dropping return SYN-ACKs that re-enter via `FW-BETA-HA`), and **#20** (`ALPHA-BGW-01` losing its Spine fabric uplinks while keeping DCI up, triggering `evpn multisite fabric-tracking` withdrawal).',
    keyConcepts: [
      { term: 'ARP Suppression Proxy vs Silent-Host ARP Glean (Walk #17)', detail: 'With `suppress-arp` on `L2VNI 10110`, `ALPHA-LEAF-101` intercepts ARP Requests for known remote `10.10.110.51` and replies locally with `0050.56bb.0201` without crossing DCI. If `10.10.110.51` is a **silent host** absent from Type-2 L2RIB, `ALPHA-LEAF-101` falls back to flooding the ARP Request via `ALPHA-BGW` Type-3 IMET to `BETA-LEAF-201` (glean).' },
      { term: 'DNS Control Dependency Masking Healthy App Data Plane (Walk #18)', detail: 'In EuroForge, `TENANT-ERP` (`L3VNI 50100`) can pass 100% of direct-IP tests (`ping 10.20.211.51`) while every business app fails because `10.90.0.53` (`TENANT-SHARED` `L3VNI 50900`) route leak or `DC-BETA` DNS forwarder path broke.' },
      { term: 'Asymmetric Firewall State Drop Across Dual-Site HA Pairs (Walk #19)', detail: 'Because `FW-ALPHA-HA` and `FW-BETA-HA` do not synchronize TCP state across DCI WAN latency, any flow traversing `FW-ALPHA-HA` outbound and returning via `FW-BETA-HA` hits a `no-session` stateful drop on `FW-BETA-HA`.' },
      { term: 'BGW `fabric-tracking` Failure Isolation (Walk #20)', detail: 'If `ALPHA-BGW-01` loses all links to `ALPHA-SPINE-101/102` while its DCI ports remain up, `evpn multisite fabric-tracking` shuts down `loopback100` (`10.100.100.1`) on the DCI side and withdraws `DC-ALPHA` routes from `ALPHA-BGW-01`’s DCI eBGP, forcing `BETA-BGW` onto `ALPHA-BGW-02`.' }
    ],
    architectureDetails: [
      {
        term: 'Multi-Site Packet Walk #17: Cross-Site ARP Suppression (Hit) vs Silent-Host ARP Glean (Miss)',
        title: 'Multi-Site Packet Walk #17: Cross-Site ARP Suppression (Hit) vs Silent-Host ARP Glean (Miss)',
        detail: [
          '1. **Source / Dest Endpoint**: `10.10.110.21` (`0050.56aa.0101`, `DC-ALPHA`) ARPs for `10.10.110.51` (`0050.56bb.0201`, `DC-BETA`, `VLAN 110`).',
          '2. **Tenant VRF**: `TENANT-ERP` (`L2VNI 10110`).',
          '3. **VLANs & VNIs**: `VLAN 110` -> `L2VNI 10110` (Local proxy on Hit; Type-3 IMET `239.1.1.110` / DCI IR on Miss).',
          '4. **Ingress Leaf**: `ALPHA-LEAF-101` (`10.100.2.101`, `suppress-arp` active on `member vni 10110`).',
          '5. **Local BGW**: **None** on ARP Suppression Hit; `ALPHA-BGW-01` (DF, PIP `10.100.10.11`) on Silent-Host Miss.',
          '6. **DCI Transport**: **None** on Hit; `DCI-CARRIER-A/B` unicast Type-3 IR on Miss.',
          '7. **Remote BGW**: **None** on Hit; `BETA-BGW-01` (DF, PIP `10.200.10.21`) on Miss.',
          '8. **Egress Leaf**: `BETA-LEAF-201` (already exported Type-2 on Hit; receives flooded ARP Request and delivers to `10.10.110.51` port on Miss).',
          '9. **Control-Plane Dependencies**: On Hit, `BETA-LEAF-201` previously learned `10.10.110.51` and pushed Type-2 (`0050.56bb.0201` + `10.10.110.51`) across BGWs into `ALPHA-LEAF-101`’s ARP suppression cache (`ip arp suppression-cache`). On Miss, `10.10.110.51` was silent (`no Type-2 IP`), so `ALPHA-LEAF-101` floods ARP Request to elicit a response.',
          '10. **Inner/Outer Headers & Encap Termination**: On Hit, `ALPHA-LEAF-101` crafts an ARP Reply (`SMAC 0050.56bb.0201`, `DMAC 0050.56aa.0101`) locally with zero VXLAN encap. On Miss, ARP broadcast traverses `10.100.2.101 -> 239.1.1.110` -> `ALPHA-BGW-01 (10.100.10.11) -> BETA-BGW-01 (10.200.10.21) -> 239.2.2.110 -> BETA-LEAF-201`; `10.10.110.51` replies, triggering Type-2 propagation.',
          '11. **Forwarding Lookup**: `ALPHA-LEAF-101` checks ARP suppression hardware TCAM (`arp-ether`); Hit = local punt/proxy reply, Miss = Type-3 BUM flood.',
          '12. **Return Path**: On Miss, `10.10.110.51` ARP Reply triggers Type-2 advertisement (`Seq 0`) and unicast ARP Reply back across `BETA-BGW -> ALPHA-BGW -> ALPHA-LEAF-101`.',
          '13. **Expected Verification Evidence** *(Simulated)*: `show ip arp suppression-cache vlan 110` on `ALPHA-LEAF-101` shows `10.10.110.51 -> 0050.56bb.0201` flag `R` (Remote) with `10.100.100.1`.'
        ].join('\n')
      },
      {
        term: 'Multi-Site Packet Walk #18: DNS-Dependent App Stall (L3VNI 50100 Healthy, L3VNI 50900 DNS Broken)',
        title: 'Multi-Site Packet Walk #18: DNS-Dependent App Stall (L3VNI 50100 Healthy, L3VNI 50900 DNS Broken)',
        detail: [
          '1. **Source / Dest Endpoint**: `10.20.211.51` (`DC-BETA` App Client) resolving `erp-db.euroforge.internal` via `10.90.0.53` (`DC-ALPHA`, `TENANT-SHARED`) before connecting to `10.10.111.31` (`DC-ALPHA`, `TENANT-ERP`).',
          '2. **Tenant VRF**: `TENANT-ERP` (`50100`) leaking `TENANT-SHARED` (`50900`).',
          '3. **VLANs & VNIs**: UDP/53 DNS packet uses `VLAN 211` -> `L3VNI 50900` (broken!) while TCP/443 app traffic would use `L3VNI 50100` (healthy!).',
          '4. **Ingress Leaf**: `BETA-LEAF-201` (`10.200.2.201`).',
          '5. **Local BGW**: `BETA-BGW-01/02` (missing `vrf context TENANT-SHARED` or missing `member vni 50900 associate-vrf`).',
          '6. **DCI Transport**: `DCI-CARRIER-A/B` (never carries `L3VNI 50900` from `DC-BETA` or drops on `BETA-BGW` decap/encap).',
          '7. **Remote BGW**: `ALPHA-BGW-01/02` (holds `TENANT-SHARED`, never receives UDP/53 from `DC-BETA`).',
          '8. **Egress Leaf**: `ALPHA-LEAF-104` (`10.90.0.53` stays idle).',
          '9. **Control-Plane Dependencies**: `BETA-LEAF-201` leaked `10.90.0.0/24` only if `BETA-BGW` propagated `65000:50900`; if `BETA-BGW` lacks `TENANT-SHARED` VRF/L3VNI `50900`, `10.90.0.53` is missing from `BETA-LEAF-201` (or `BETA-BGW` lacks NVE `50900` SVI `ip forward`), stalling DNS resolution before TCP/443 to `10.10.111.31` even begins.',
          '10. **Inner/Outer Headers & Encap Termination**: UDP/53 packet fails inside `BETA-LEAF-201` or `BETA-BGW` (`L3VNI 50900` drop); meanwhile manual `curl http://10.10.111.31` over `L3VNI 50100` works completely.',
          '11. **Forwarding Lookup**: `BETA-LEAF-201` fails `TENANT-SHARED` FIB lookup (`10.90.0.53` missing), while `10.10.111.31` (`L3VNI 50100`) resolves cleanly.',
          '12. **Return Path**: Fails prior to DNS response (`NXDOMAIN` / timeout after 5s retries).',
          '13. **Expected Verification Evidence** *(Simulated)*: `ping 10.10.111.31 vrf TENANT-ERP` passes from `BETA-LEAF-201`, while `ping 10.90.0.53 vrf TENANT-ERP` fails and `show nve vni 50900` is missing on `BETA-BGW-01`.'
        ].join('\n')
      },
      {
        term: 'Multi-Site Packet Walk #19: Asymmetric Firewall Return Drop (FW-ALPHA-HA Outbound, FW-BETA-HA Return)',
        title: 'Multi-Site Packet Walk #19: Asymmetric Firewall Return Drop (FW-ALPHA-HA Outbound, FW-BETA-HA Return)',
        detail: [
          '1. **Source / Dest Endpoint**: `10.10.110.21` (`DC-ALPHA` `VLAN 110`) -> `172.16.50.10` (Corporate WAN App) across dual-site firewalls `FW-ALPHA-HA` & `FW-BETA-HA`.',
          '2. **Tenant VRF**: `TENANT-ERP` (`L3VNI 50100`) -> External WAN VRF.',
          '3. **VLANs & VNIs**: Outbound `VLAN 110` -> `ALPHA-LEAF-103` -> `FW-ALPHA-HA` -> `WAN-RTR-ALPHA`; Return `WAN-RTR-BETA` -> `FW-BETA-HA` -> `BETA-LEAF-203` -> `L3VNI 50100` -> `BETA-BGW` -> `ALPHA-BGW` -> `ALPHA-LEAF-101`.',
          '4. **Ingress Leaf**: `ALPHA-LEAF-101` (`10.100.2.101`).',
          '5. **Local / Remote FW & BGW**: Outbound via `FW-ALPHA-HA`; Return hits `FW-BETA-HA` (**DROP POINT**!).',
          '6. **DCI Transport**: Return never reaches DCI because `FW-BETA-HA` drops SYN-ACK before `BETA-LEAF-203`.',
          '7. **Remote BGW**: `BETA-BGW` not traversed on broken return.',
          '8. **Egress Leaf**: `ALPHA-LEAF-103` (outbound) / `BETA-LEAF-203` (return).',
          '9. **Control-Plane Dependencies**: Both `FW-ALPHA-HA` and `FW-BETA-HA` advertise stretched `10.10.110.0/24` to `WAN-RTR-ALPHA` / `WAN-RTR-BETA` with equal BGP AS-Path and MED, causing the WAN core to hash return `10.10.110.21` packets to `WAN-RTR-BETA -> FW-BETA-HA`.',
          '10. **Inner/Outer Headers & Encap Termination**: Outbound TCP SYN leaves `FW-ALPHA-HA` cleanly (`TCP state SYN_SENT` created on `FW-ALPHA-HA`). Return TCP SYN-ACK arrives from WAN at `FW-BETA-HA` (unencapsulated Ethernet/802.1Q) and is dropped immediately by stateful engine (`tcp-non-syn` / `no-session`).',
          '11. **Forwarding Lookup**: WAN core ECMP splits `10.10.110.0/24` across `WAN-RTR-ALPHA` and `WAN-RTR-BETA` blindly.',
          '12. **Return Path**: Terminated inside `FW-BETA-HA` stateful drop counter.',
          '13. **Expected Verification Evidence** *(Simulated)*: Packet counters on `FW-ALPHA-HA` show `SYN` sent with `0` return bytes; `FW-BETA-HA` drops log `SYN-ACK without session` for `172.16.50.10 -> 10.10.110.21`.'
        ].join('\n')
      },
      {
        term: 'Multi-Site Packet Walk #20: BGW Fabric-Tracking Failover (ALPHA-BGW-01 Loses Spine Links, Keeps DCI Up)',
        title: 'Multi-Site Packet Walk #20: BGW Fabric-Tracking Failover (ALPHA-BGW-01 Loses Spine Links, Keeps DCI Up)',
        detail: [
          '1. **Source / Dest Endpoint**: `10.20.211.51` (`DC-BETA`) -> `10.10.111.31` (`DC-ALPHA`).',
          '2. **Tenant VRF**: `TENANT-ERP` (`L3VNI 50100`).',
          '3. **VLANs & VNIs**: Ingress `VLAN 211` (`10211`) -> `L3VNI 50100` -> Egress `VLAN 111` (`10111`).',
          '4. **Ingress Leaf**: `BETA-LEAF-201` (`10.200.2.201`).',
          '5. **Local BGW**: `BETA-BGW-01/02` (VIP `10.200.100.1`).',
          '6. **DCI Transport**: `DCI-CARRIER-A/B` routes `10.100.100.1/32` solely to `ALPHA-BGW-02` (not `ALPHA-BGW-01`).',
          '7. **Remote BGW**: `ALPHA-BGW-02` active; `ALPHA-BGW-01` lost all Spine links (`Eth1/49-50`), triggering `evpn multisite fabric-tracking`.',
          '8. **Egress Leaf**: `ALPHA-LEAF-103` (`10.100.2.103`).',
          '9. **Control-Plane Dependencies**: When `ALPHA-BGW-01`’s fabric-tracked ports `Eth1/49-50` go down, NX-OS withdraws `ALPHA-BGW-01`’s DCI VIP advertisement (`10.100.100.1/32`) toward `DCI-CARRIER-A/B` and brings `loopback100` down on DCI side, even though `Eth1/51` (DCI) is still physically Up/Up. `DCI-CARRIER-A/B` immediately steers all `10.100.100.1` traffic to `ALPHA-BGW-02`.',
          '10. **Inner/Outer Headers & Encap Termination**: Seg 1 (`10.200.2.201 -> 10.200.100.1`, `VNI 50100`) -> `BETA-BGW` -> Seg 2 (`10.200.100.1 -> 10.100.100.1`, routed by DCI exclusively to `ALPHA-BGW-02`) -> `ALPHA-BGW-02` decaps/re-encaps -> Seg 3 (`10.100.100.1 -> 10.100.2.103`, `VNI 50100`) -> `ALPHA-LEAF-103`.',
          '11. **Forwarding Lookup**: `DCI-CARRIER-A` RIB removes `ALPHA-BGW-01` next-hop for `10.100.100.1/32`, eliminating blackholing into an isolated BGW.',
          '12. **Return Path**: `ALPHA-LEAF-103` -> `ALPHA-BGW-02` -> DCI -> `BETA-BGW` -> `BETA-LEAF-201`.',
          '13. **Expected Verification Evidence** *(Simulated)*: `show nve multisite fabric-links` on `ALPHA-BGW-01` displays `Eth1/49-50 Down`, `MultiSite VIP: Down`, while `DCI-CARRIER-A` shows `10.100.100.1/32` via `ALPHA-BGW-02` only.'
        ].join('\n')
      },
      {
        term: 'Preconditions & Risk Warning',
        title: 'Preconditions & Risk Warning',
        detail: 'Never deploy `evpn multisite dci-tracking` without simultaneously deploying `evpn multisite fabric-tracking` on every Spine-facing uplink of every BGW; protecting only the DCI side still leaves the fabric exposed to silent blackholes if a BGW loses all internal Spine uplinks.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Before modifying `suppress-arp`, firewall return-path BGP MED/AS-Path, or `fabric-tracking` interfaces, capture `checkpoint pre-fwd-guardrails` on affected BGWs/leaves; during asymmetric firewall emergencies, temporarily pin stretched `/24` WAN advertisements to `DC-ALPHA` primary via AS-Path prepend on `DC-BETA` or restore via `rollback running-config checkpoint pre-fwd-guardrails`.'
      }
    ],
    cliConfigs: [
      {
        title: 'Inspecting ARP Suppression Cache, Glean Counters & Shared DNS Path (Simulated evidence)',
        label: 'Inspecting ARP Suppression Cache, Glean Counters & Shared DNS Path (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (ALPHA-LEAF-101 / BETA-LEAF-201) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show ip arp suppression-cache vlan 110
show ip arp suppression-cache statistics vlan 110
show ip route 10.90.0.53 vrf TENANT-ERP
show nve vni 50900 detail`
      },
      {
        title: 'Verifying Fabric-Tracking Status & Firewall Return-Path Preference (Simulated evidence)',
        label: 'Verifying Fabric-Tracking Status & Firewall Return-Path Preference (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (ALPHA-BGW-01 / BETA-LEAF-203) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show nve multisite fabric-links
show nve interface nve1 detail | include MultiSite|Fabric|DCI
show bgp ipv4 unicast 10.10.110.0/24 vrf TENANT-ERP
show ip bgp summary vrf TENANT-ERP`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show ip arp suppression-cache vlan 110` distinguishes local vs remote `R` entries, `show nve vni 50900` isolates Walk #18 DNS stalls vs healthy `L3VNI 50100`, and `show nve multisite fabric-links` verifies `fabric-tracking` withdrawal on `ALPHA-BGW-01`.',
    comparisonTable: {
      title: 'Walks #17–#20 Subtle Operational Outage Signatures',
      headers: ['Walk ID', 'Deceptive Symptom', 'Root Cause Layer', 'Fast Verification Command'],
      rows: [
        ['Walk #17', 'Silent VM fails first ping then recovers', 'ARP Suppression Miss -> IMET Glean', '`show ip arp suppression-cache vlan 110`'],
        ['Walk #18', 'App fails by hostname, passes by IP', 'Missing `L3VNI 50900` (`TENANT-SHARED`)', '`show nve vni 50900` & `show ip route 10.90.0.53`'],
        ['Walk #19', 'TCP SYN sent; zero return packets reach client', 'WAN ECMP hits stateful `FW-BETA-HA`', 'Compare `FW-ALPHA-HA` vs `FW-BETA-HA` session drop logs'],
        ['Walk #20', 'DCI port Up/Up yet remote traffic blackholes', 'BGW Spine uplinks down w/o `fabric-tracking`', '`show nve multisite fabric-links` on BGW']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Walk #17 ARP suppression fails to answer known remote host `10.10.110.51`, flooding ARP across DCI continuously',
        causes: [
          '`BETA-LEAF-201` learned MAC `0050.56bb.0201` via L2 only without learning IP `10.10.110.51` (passive silent host or missing `ip arp` snooping / SVI `vlan110` on `BETA-LEAF-201`).',
          'Or `hardware access-list tcam region arp-ether` was left at 0 on an EX/FX leaf, preventing `suppress-arp` programming.'
        ],
        resolution: [
          'Confirm `interface vlan110` exists and is `up/up` on `BETA-LEAF-201` (needed to glean MAC+IP into Type-2) and verify `show hardware access-list tcam region | include arp-ether`.',
          'Run `show ip arp suppression-cache vlan 110` to confirm `10.10.110.51` appears with both MAC and IP.'
        ]
      },
      {
        symptom: 'In Walk #20, shutting down Spine uplinks on `ALPHA-BGW-01` leaves `10.100.100.1/32` still advertised to `DCI-CARRIER-A`',
        causes: [
          '`evpn multisite fabric-tracking` was omitted on one Spine uplink (`Eth1/50`) or mistakenly applied to a port-channel subinterface instead of physical ports.',
          'Or `ALPHA-BGW-01` has a backdoor iBGP/IGP path via `ALPHA-BGW-02` keeping an unintended fabric link tracked.'
        ],
        resolution: [
          'Apply `evpn multisite fabric-tracking` on **every** physical Spine-facing interface (`Eth1/49`, `Eth1/50`) on both BGWs.',
          'Verify `show nve multisite fabric-links` lists only true Spine-facing fabric uplinks.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Validating ARP Suppression, Shared-DNS Dependency & BGW Fabric-Tracking (#17–#20)',
      objectives: [
        'Observe `suppress-arp` Hit vs Silent-Host Glean behavior across `DC-ALPHA` and `DC-BETA`',
        'Verify `fabric-tracking` withdraws DCI VIP `10.100.100.1` when all Spine uplinks fail on `ALPHA-BGW-01`'
      ],
      steps: [
        'Inspect `show ip arp suppression-cache vlan 110` on `ALPHA-LEAF-101` before and after clearing host `10.10.110.51` ARP on `BETA-LEAF-201`.',
        'Temporarily remove `member vni 50900` on `BETA-BGW-01` (lab only) to verify direct-IP `L3VNI 50100` succeeds while `10.90.0.53` DNS lookup stalls, then restore `50900`.',
        'Shut down Spine links `Eth1/49-50` on `ALPHA-BGW-01` and confirm `DCI-CARRIER-A` removes `ALPHA-BGW-01` as a next-hop for `10.100.100.1/32`.'
      ]
    },
    interviewQA: [
      { q: 'When `suppress-arp` is enabled on stretched `VLAN 110`, how does `ALPHA-LEAF-101` handle an ARP Request for a silent remote VM in `DC-BETA` (Walk #17)?', a: 'B1-B2: On a cache miss, `ALPHA-LEAF-101` falls back to flooding the ARP Request across the fabric and DCI via Type-3 IMET so the remote VM can reply. Senior Detail: `suppress-arp` intercepts ARP Requests in hardware only when `ALPHA-LEAF-101` holds a matching IP+MAC entry in `ip arp suppression-cache` (populated from EVPN Type-2 MAC+IP routes). If `10.10.110.51` never spoke IP (so only a MAC-only Type-2 or nothing exists), `ALPHA-LEAF-101` forwards the ARP Broadcast into `239.1.1.110` -> `ALPHA-BGW-01 (DF)` -> DCI IR -> `BETA-BGW-01 (DF)` -> `BETA-LEAF-201`, gleaning the reply into Type-2 for all future ARPs. Follow-up: Why must `interface vlan110` exist on `BETA-LEAF-201` for `suppress-arp` to populate? Without the local SVI, `BETA-LEAF-201` does not snoop ARP/IP to populate the IP field of EVPN Type-2.', difficulty: 'Foundation' },
      { q: 'Why did `ping 10.10.111.31 vrf TENANT-ERP` succeed while every business app failed in Walk #18?', a: 'B1-B2: Application connectivity depended on DNS (`10.90.0.53` in `TENANT-SHARED` `L3VNI 50900`), which was broken independently of `TENANT-ERP` (`L3VNI 50100`). Senior Detail: Multi-Site shared services traverse a distinct L3VNI (`50900`) and distinct BGP Route Target (`65000:50900`). If `BETA-BGW-01` missed `member vni 50900 associate-vrf` or `import map` broke for `65000:50900`, `TENANT-ERP` (`50100`) keeps routing IP-to-IP traffic cleanly while every hostname lookup times out. Follow-up: What dual-site DNS practice prevents a `DC-ALPHA` outage from taking down `DC-BETA` DNS? Host a secondary local DNS resolver (`10.90.1.53`) inside `DC-BETA` `TENANT-SHARED`.', difficulty: 'Intermediate' },
      { q: 'In Walk #19, why does `FW-BETA-HA` drop return traffic for `10.10.110.21` even though both `FW-ALPHA-HA` and `FW-BETA-HA` permit the exact same security rule?', a: 'B1-B2: Firewalls are stateful — `FW-ALPHA-HA` owns the TCP connection table for that flow, so `FW-BETA-HA` has no record of the outbound SYN and drops the returning SYN-ACK. Senior Detail: Unless two NGFW clusters across DCs run synchronized active-active state (which breaks under multi-ms DCI RTT or causes split-brain), each cluster tracks only sessions that initiated through it. When stretched `10.10.110.0/24` is advertised equally by both sites to the WAN, ECMP routes return packets through `FW-BETA-HA`, causing immediate stateful drops. Follow-up: Name two deterministic fixes. (1) Apply source-NAT per firewall cluster toward the WAN, or (2) advertise `/24` with asymmetric primary/standby preference (plus host `/32` injection if granular per-VM steering is needed).', difficulty: 'Senior' },
      { q: 'How does `evpn multisite fabric-tracking` prevent blackholing when `ALPHA-BGW-01` loses its Spine links (`Eth1/49-50`) while keeping DCI link `Eth1/51` active (Walk #20)?', a: 'B1-B2: It detects that all fabric-facing interfaces are down and shuts down the BGW’s Multi-Site VIP on the DCI side so remote sites stop sending traffic to it. Senior Detail: Without `fabric-tracking`, `ALPHA-BGW-01`’s DCI eBGP session to `DCI-CARRIER-A` stays `Established` because `Eth1/51` is up, so `DCI-CARRIER-A` keeps hashing 50% of `10.100.100.1` traffic into `ALPHA-BGW-01`, which has zero Spine path to `ALPHA-LEAF-103`. With `fabric-tracking` on `Eth1/49-50`, losing all fabric links tears down `loopback100` (`10.100.100.1`) toward DCI, withdrawing `10.100.100.1/32` and EVPN routes from `ALPHA-BGW-01` so `DCI-CARRIER-A` routes 100% via `ALPHA-BGW-02`. Follow-up: Does `fabric-tracking` also drop PIP `10.100.10.11`? No, PIP stays up for management/BGP if reachable via DCI, while VIP and Type-3/NVE Multi-Site forwarding withdraw.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS VXLAN BGP EVPN Configuration Guide 10.4(x)', url: REFS.nxVxlanEvpn104 },
      { label: 'Cisco Nexus 9000 NX-OS VXLAN Route Leaking Guide 10.4(x)', url: REFS.nxVxlanRouteLeak104 }
    ]
  }, 3.0);

  // =========================================================================
  // 10. ms5d2c-fwd-walks-21-to-24
  // =========================================================================
  addTopic(cisco, CAT, SUB_FWD, {
    id: 'ms5d2c-fwd-walks-21-to-24',
    title: 'Multi-Site Packet Walks #21–#24: DCI PIP Encryption, L3-Only Failover, Route-Server Latency & DR Cutover',
    level: 'Principal',
    studyTime: '3.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Trace advanced Multi-Site Packet Walks #21 through #24: DCI CloudSec PIP-to-PIP encryption (`dci-advertise-pip`), L3-only non-stretched VRF (`TENANT-OT-WMS` `L3VNI 50200`) cross-site failover, DCI Route-Server withdrawal latency, and full Active-Standby DR cutover to `DR-GAMMA` (`site 300`).',
    tags: ['Packet Walk', 'CloudSec', 'dci-advertise-pip', 'L3VNI 50200', 'Route-Server', 'DR-GAMMA'],
    overview: 'Completing the 24 EuroForge Packet Walks, **#21–#24** cover encrypted DCI transport, non-stretched L3-only failover, control-plane convergence timing, and full disaster recovery cutover. Walk **#21** explains how **VXLAN CloudSec** (`dci-advertise-pip`) alters outer DCI headers from `VIP -> VIP` to `PIP -> PIP` so hardware MACsec/CloudSec SAs tie cleanly to individual BGW pairs. Walk **#22** traces `TENANT-OT-WMS` (`L3VNI 50200`) non-stretched failover without Type-2 stretch. Walk **#23** exposes transient blackholing during `DCI-CARRIER-A` Route-Server BGP withdrawal latency. Walk **#24** walks end-to-end DR cutover from `DC-ALPHA` (`site 100`) to `DR-GAMMA` (`site 300`).',
    keyConcepts: [
      { term: 'DCI CloudSec & `dci-advertise-pip` Outer Header Shift (Walk #21)', detail: 'Standard Multi-Site sends unicast DCI packets `VIP 10.100.100.1 -> VIP 10.200.100.1`. Because CloudSec encryption keys (Security Associations) cannot safely share sequence numbers across two independent Anycast BGWs, enabling `dci-advertise-pip` causes BGWs to advertise unicast Type-2/Type-5 over DCI with **PIP** (`10.100.10.11` / `.12` -> `10.200.10.21` / `.22`) and `BGW Individual RMAC`, encrypting VXLAN payloads in hardware between specific PIP pairs.' },
      { term: 'L3-Only Non-Stretched VRF Failover (`TENANT-OT-WMS`, Walk #22)', detail: '`TENANT-OT-WMS` (`L3VNI 50200`) never stretches VLANs across DCI (`VLAN 210` in Alpha, `VLAN 212` / `222` per site). Failover relies solely on Type-5 prefix re-origination and ECMP across `ALPHA-BGW-01/02 <-> BETA-BGW-01/02`, giving fast Type-5 convergence without Type-2/3 state.' },
      { term: 'DCI Route-Server Withdrawal Latency Window (Walk #23)', detail: 'Because `ALPHA-BGW-01` peers via multihop eBGP to `DCI-CARRIER-A/B` Route Servers (`AS 65001/65002`), if `ALPHA-LEAF-101` fails without BFD or if a BGW loses a link without `dci-tracking`, Route-Server BGP propagation + `MinRouteAdvertisementInterval` (MRAI) introduces a 1–5s stale-forwarding window before `BETA-BGW` removes the dead path.' },
      { term: 'Controlled Active-Standby DR Cutover to DR-GAMMA (Walk #24)', detail: 'During EuroForge DR cutover from `DC-ALPHA` (`site 100`) to `DR-GAMMA` (`site 300`, VIP `10.30.100.1`), `GAMMA-BGW-01/02` promote `TENANT-ERP` prefixes (`10.30.110.0/24` / DR VIPs or lifted AS-Path prepend), `DC-BETA` shifts `L3VNI 50100` traffic from `10.100.100.1` to `10.30.100.1`, and `WAN-RTR-BETA` / `WAN-RTR-GAMMA` take over corporate ingress.' }
    ],
    architectureDetails: [
      {
        term: 'Multi-Site Packet Walk #21: DCI CloudSec PIP Encryption Path (`dci-advertise-pip` Active)',
        title: 'Multi-Site Packet Walk #21: DCI CloudSec PIP Encryption Path (`dci-advertise-pip` Active)',
        detail: [
          '1. **Source / Dest Endpoint**: `10.10.110.21` (`DC-ALPHA`) -> `10.20.211.51` (`DC-BETA`).',
          '2. **Tenant VRF**: `TENANT-ERP` (`L3VNI 50100`).',
          '3. **VLANs & VNIs**: Ingress `VLAN 110` (`10110`) -> `L3VNI 50100` (unencrypted inside fabrics, **CloudSec ESP/GCM-AES-256 encrypted** across DCI) -> Egress `VLAN 211` (`10211`).',
          '4. **Ingress Leaf**: `ALPHA-LEAF-101` (`10.100.2.101` -> still sends to `10.100.100.1` local VIP!).',
          '5. **Local BGW**: `ALPHA-BGW-01` (PIP `10.100.10.11`, Individual RMAC `0010.0100.0011`, CloudSec SA active toward `10.200.10.21` & `.22`).',
          '6. **DCI Transport**: `DCI-CARRIER-A/B` (carries CloudSec-encrypted VXLAN `Outer Src 10.100.10.11 -> Outer Dst 10.200.10.21`, requiring extra ~32B CloudSec header overhead -> MTU >= 1600B!).',
          '7. **Remote BGW**: `BETA-BGW-01` (PIP `10.200.10.21`, Individual RMAC `0020.0200.0021`, decrypts CloudSec SA and strips VXLAN).',
          '8. **Egress Leaf**: `BETA-LEAF-201` (`10.200.2.201`).',
          '9. **Control-Plane Dependencies**: `evpn multisite border-gateway 100 -> dci-advertise-pip` makes `ALPHA-BGW-01` advertise `10.100.10.11` (not VIP `10.100.100.1`) over DCI eBGP, while still advertising `10.100.100.1` toward `DC-ALPHA` leaves. CloudSec peers exchange keys via IKE/MKA/NDFC between PIP pairs.',
          '10. **Inner/Outer Headers & Encap Termination**: Seg 1 (`10.100.2.101 -> 10.100.100.1`, plaintext VXLAN `VNI 50100`). `ALPHA-BGW-01` decapsulates, re-encapsulates with **Outer Src `10.100.10.11` -> Outer Dst `10.200.10.21`** + CloudSec header encrypting the VXLAN header & inner frame. `BETA-BGW-01` decrypts, strips DCI VXLAN, and sends Seg 3 (`10.200.100.1 -> 10.200.2.201`, plaintext VXLAN `VNI 50100`).',
          '11. **Forwarding Lookup**: `BETA-BGW-01` and `BETA-BGW-02` both appear as distinct ECMP Next-Hops (`10.200.10.21`, `10.200.10.22`) in `ALPHA-BGW-01`’s DCI EVPN table (`maximum-paths 2`).',
          '12. **Return Path**: `BETA-LEAF-201 -> BETA-BGW VIP -> [PIP 10.200.10.21/22 -> PIP 10.100.10.11/12 CloudSec] -> ALPHA-BGW -> ALPHA-LEAF-101`.',
          '13. **Expected Verification Evidence** *(Simulated)*: `show bgp l2vpn evpn 10.20.211.0/24` on `ALPHA-BGW-01` shows two ECMP Next-Hops `10.200.10.21` and `10.200.10.22` (PIPs, not `10.200.100.1`) and `show cloudsec sa` reports `Active`.'
        ].join('\n')
      },
      {
        term: 'Multi-Site Packet Walk #22: L3-Only Non-Stretched VRF Failover (TENANT-OT-WMS L3VNI 50200)',
        title: 'Multi-Site Packet Walk #22: L3-Only Non-Stretched VRF Failover (TENANT-OT-WMS L3VNI 50200)',
        detail: [
          '1. **Source / Dest Endpoint**: `10.20.210.40` (`DC-ALPHA` PLC/SCADA collector) -> `10.20.212.40` (`DC-BETA` WMS Database, local non-stretched subnet).',
          '2. **Tenant VRF**: `TENANT-OT-WMS` (`L3VNI 50200`, zero stretched L2VNIs).',
          '3. **VLANs & VNIs**: Ingress `VLAN 210` (`L2VNI 20210`) -> `L3VNI 50200` -> Egress `VLAN 212` (`L2VNI 20212`).',
          '4. **Ingress Leaf**: `ALPHA-LEAF-101` (`10.100.2.101`).',
          '5. **Local BGW**: `ALPHA-BGW-01` active -> fails over cleanly to `ALPHA-BGW-02` (`10.100.100.1`).',
          '6. **DCI Transport**: `DCI-CARRIER-A` fails -> `DCI-CARRIER-B` carries `L3VNI 50200`.',
          '7. **Remote BGW**: `BETA-BGW-01/02` (VIP `10.200.100.1`).',
          '8. **Egress Leaf**: `BETA-LEAF-202` (`10.200.2.202`).',
          '9. **Control-Plane Dependencies**: `TENANT-OT-WMS` contains **no** `multisite ingress-replication` L2VNIs — only Type-5 IP prefixes (`10.20.210.0/24`, `10.20.212.0/24`) in `L3VNI 50200` (`RT 65000:50200`). During BGW/DCI failover, zero Type-2 MAC tables or Type-3 IMET DF states need recalculation.',
          '10. **Inner/Outer Headers & Encap Termination**: `ALPHA-LEAF-101` decrements TTL (-1), sends `L3VNI 50200` to `10.100.100.1` (DMAC `ALPHA-BGW` Virtual RMAC). `ALPHA-BGW-02` decaps/re-encaps to `10.200.100.1` (`L3VNI 50200`, DMAC `BETA-BGW` Virtual RMAC) -> `BETA-BGW` -> `BETA-LEAF-202` (`VLAN 212`).',
          '11. **Forwarding Lookup**: Pure Type-5 prefix FIB lookup in `TENANT-OT-WMS` (`50200`); completely immune to L2 BUM or ARP storms.',
          '12. **Return Path**: `BETA-LEAF-202` -> `BETA-BGW` (`10.200.100.1`) -> `DCI-CARRIER-B` -> `ALPHA-BGW-02` -> `ALPHA-LEAF-101`.',
          '13. **Expected Verification Evidence** *(Simulated)*: `show bgp l2vpn evpn vrf TENANT-OT-WMS` lists strictly `route-type 5` prefixes across DCI, and `show nve vni 20210` shows `Multi-Site: Disabled`.'
        ].join('\n')
      },
      {
        term: 'Multi-Site Packet Walk #23: DCI Route-Server Withdraw Latency Window',
        title: 'Multi-Site Packet Walk #23: DCI Route-Server Withdraw Latency Window',
        detail: [
          '1. **Source / Dest Endpoint**: `10.10.111.31` (`DC-ALPHA`) -> `10.20.211.55` (`DC-BETA` server whose access port or `BETA-LEAF-204` suddenly failed, with `DR-GAMMA` holding backup `/24`).',
          '2. **Tenant VRF**: `TENANT-ERP` (`L3VNI 50100`).',
          '3. **VLANs & VNIs**: `VLAN 111` -> `L3VNI 50100` -> `VLAN 211`.',
          '4. **Ingress Leaf**: `ALPHA-LEAF-103` (`10.100.2.103`).',
          '5. **Local BGW**: `ALPHA-BGW-01/02` (still holds `BETA-BGW` path during the 1–5s BGP RS propagation window).',
          '6. **DCI Transport**: `DCI-CARRIER-A/B` eBGP Route Servers (`AS 65001/65002`, lacking BFD or slowed by default eBGP `advertisement-interval 30`!).',
          '7. **Remote BGW**: `BETA-BGW-01/02` (withdrew `10.20.211.55/32`, waiting for RS to reflect `MP_UNREACH_NLRI` to `ALPHA-BGW`).',
          '8. **Egress Leaf**: `BETA-LEAF-204` (down or isolated).',
          '9. **Control-Plane Dependencies**: Default eBGP `advertisement-interval` (30s on some platforms if not tuned to `0`) or slow BGP hold-timers (`180s` without BFD) between `BETA-BGW` and `DCI-CARRIER-A` RS delays `MP_UNREACH_NLRI` delivery to `ALPHA-BGW`. During that window, `ALPHA-BGW` continues encapsulating packets across DCI to `BETA-BGW`, which then drops them locally (or forwards to dead `BETA-LEAF-204` until site IGP converges).',
          '10. **Inner/Outer Headers & Encap Termination**: In-flight packets traverse `10.100.2.103 -> 10.100.100.1 -> 10.200.100.1` (`VNI 50100`) and drop at `BETA-BGW-01` (because `BETA-BGW` already withdrew local `10.20.211.55` from its own FIB!).',
          '11. **Forwarding Lookup**: `ALPHA-BGW` FIB lags `BETA-BGW` FIB by `RS_MRAI + RTT`; once `MP_UNREACH_NLRI` arrives, `ALPHA-BGW` removes `10.200.100.1` (or shifts to `DR-GAMMA` `10.30.100.1`).',
          '12. **Return Path**: Dropped until `MP_UNREACH_NLRI` finishes propagating across RS.',
          '13. **Expected Verification Evidence** *(Simulated)*: `show bgp l2vpn evpn neighbors 10.255.1.1 | include MinRoute|Hold|BFD` reveals un-tuned `30s` MRAI or missing BFD, fixed via `timers bgp 3 9`, BFD, and `advertisement-interval 0` on EVPN RS peers.'
        ].join('\n')
      },
      {
        term: 'Multi-Site Packet Walk #24: Full Active-Standby DR Cutover (DC-ALPHA Site 100 -> DR-GAMMA Site 300)',
        title: 'Multi-Site Packet Walk #24: Full Active-Standby DR Cutover (DC-ALPHA Site 100 -> DR-GAMMA Site 300)',
        detail: [
          '1. **Source / Dest Endpoint**: `10.20.211.51` (`DC-BETA` User/App) -> `10.10.110.50` / `10.30.111.50` (`DR-GAMMA` promoted Primary ERP App after `DC-ALPHA` disaster/maintenance evacuation).',
          '2. **Tenant VRF**: `TENANT-ERP` (`L3VNI 50100`).',
          '3. **VLANs & VNIs**: Ingress `VLAN 211` (`10211`) -> `L3VNI 50100` (or `L2VNI 10110` if `VLAN 110` stretched to `DR-GAMMA`) -> Egress `VLAN 110`/`311` (`GAMMA-LEAF-301`).',
          '4. **Ingress Leaf**: `BETA-LEAF-201` (`10.200.2.201`).',
          '5. **Local BGW**: `BETA-BGW-01/02` (VIP `10.200.100.1`).',
          '6. **DCI Transport**: `DCI-CARRIER-A/B` (`10.200.100.1 -> 10.30.100.1`, shifting path from `DC-ALPHA` to `DR-GAMMA`).',
          '7. **Remote BGW**: `GAMMA-BGW-01/02` (Site `300`, VIP `10.30.100.1`, Virtual RMAC `0200.1e1e.0001`).',
          '8. **Egress Leaf**: `GAMMA-LEAF-301` (`10.30.2.101`).',
          '9. **Control-Plane Dependencies**: During DR cutover, `DC-ALPHA` services gracefully stop (or `ALPHA-BGW` applies graceful shutdown / withdraws active VIPs), while `DR-GAMMA` powers up ERP workloads (`Seq N+1` for stretched `10.10.110.50`, or removes AS-Path prepend `65300 65300` on `10.10.110.0/24` & `10.30.111.0/24` + GSLB updates DNS in `TENANT-SHARED`). `BETA-BGW` updates `TENANT-ERP` best-path to `10.30.100.1`.',
          '10. **Inner/Outer Headers & Encap Termination**: Seg 1 (`10.200.2.201 -> 10.200.100.1`, `VNI 50100` or `10110`). `BETA-BGW` decaps/re-encaps -> Seg 2 (`10.200.100.1 -> 10.30.100.1` over DCI). `GAMMA-BGW` decaps/re-encaps -> Seg 3 (`10.30.100.1 -> 10.30.2.101`) -> `GAMMA-LEAF-301` delivers to recovered ERP stack.',
          '11. **Forwarding Lookup**: `BETA-BGW` FIB updates from `10.100.100.1` (`DC-ALPHA`) to `10.30.100.1` (`DR-GAMMA`); corporate WAN routers shift ingress to `WAN-RTR-GAMMA` / `FW-GAMMA-HA`.',
          '12. **Return Path**: `GAMMA-LEAF-301` -> `GAMMA-BGW` (`10.30.100.1`) -> DCI -> `BETA-BGW` (`10.200.100.1`) -> `BETA-LEAF-201` (symmetric `L3VNI 50100`).',
          '13. **Expected Verification Evidence** *(Simulated)*: `show bgp l2vpn evpn 10.10.110.50` on `BETA-BGW-01` confirms `Next Hop: 10.30.100.1` (`Site 300`) with `MM seq` incremented, and `show ip route vrf TENANT-ERP` on `BETA-LEAF-201` routes via `10.200.100.1` -> `GAMMA-BGW`.'
        ].join('\n')
      },
      {
        term: 'Preconditions & Risk Warning',
        title: 'Preconditions & Risk Warning',
        detail: 'Never enable `dci-advertise-pip` on only one BGW pair or without confirming DCI carrier MTU >= 1600B for CloudSec overhead; half-configured PIP advertising breaks Anycast ECMP symmetry and drops encrypted jumbo frames silently.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Before executing a DR cutover to `DR-GAMMA` or toggling `dci-advertise-pip` / CloudSec, snapshot all BGWs with `checkpoint pre-dr-cutover`, validate `DR-GAMMA` backup routes via a canary test prefix first, and keep `DC-ALPHA` BGP graceful-shutdown (`bgp graceful-shutdown`) reversible so failback executes deterministically without cold re-provisioning.'
      },
        { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Rollback: revert `dci-advertise-pip`, CloudSec policies, or DR test route-maps in reverse cutover sequence and confirm original VIP/L3VNI counters recover on `DC-ALPHA`.' }
      ],
    cliConfigs: [
      {
        title: 'Configuring DCI PIP Advertisement & Fast EVPN Route-Server Convergence (Simulated evidence)',
        label: 'Configuring DCI PIP Advertisement & Fast EVPN Route-Server Convergence (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (ALPHA-BGW-01) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
configure terminal
  evpn multisite border-gateway 100
    dci-advertise-pip
  router bgp 65100
    address-family l2vpn evpn
      maximum-paths 4
    neighbor 10.255.1.1
      remote-as 65001
      bfd
      timers 3 9
      advertisement-interval 0
      address-family l2vpn evpn
        send-community extended`
      },
      {
        title: 'Verifying DR-GAMMA Cutover Next-Hops, CloudSec SAs & L3-Only VRF 50200 (Simulated evidence)',
        label: 'Verifying DR-GAMMA Cutover Next-Hops, CloudSec SAs & L3-Only VRF 50200 (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (BETA-BGW-01 / GAMMA-BGW-01) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show bgp l2vpn evpn 10.10.110.50
show bgp l2vpn evpn vrf TENANT-OT-WMS
show cloudsec sa
show bgp l2vpn evpn neighbors 10.255.1.1 | include BFD|MinRoute|Hold`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `dci-advertise-pip` shifts DCI Next-Hops to `10.200.10.21/22` with `CloudSec SA: Active`, `TENANT-OT-WMS` (`50200`) shows strictly Type-5 prefixes, `advertisement-interval 0` + `bfd` eliminates 30s RS withdraw latency, and `DR-GAMMA` cutover shifts `10.10.110.50` NH to `10.30.100.1`.',
    comparisonTable: {
      title: 'Walks #21–#24 Advanced Transport, Timing & DR Summary',
      headers: ['Walk ID', 'DCI Outer Addressing', 'Control-Plane Focus', 'Key Operational Guardrail'],
      rows: [
        ['Walk #21', '`PIP -> PIP` (`10.100.10.11 -> 10.200.10.21`)', 'CloudSec SA per BGW pair', 'Validate DCI MTU >= 1600B + symmetric `dci-advertise-pip`'],
        ['Walk #22', '`VIP -> VIP` (`10.100.100.1 -> 10.200.100.1`)', 'Type-5 only in `L3VNI 50200`', 'Zero stretched L2VNIs speeds failover & cuts MAC scale'],
        ['Walk #23', '`VIP -> VIP` during RS withdraw', 'BGP `MRAI` & `MP_UNREACH_NLRI`', 'Set `advertisement-interval 0`, `bfd`, and `dci-tracking`'],
        ['Walk #24', '`BETA VIP -> GAMMA VIP` (`10.30.100.1`)', 'Site 100 -> Site 300 promotion', 'Verify `TENANT-SHARED` DNS/GSLB + FW/WAN symmetry in Site 300']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Enabling `dci-advertise-pip` on `ALPHA-BGW-01` and `ALPHA-BGW-02` breaks ECMP toward `DC-BETA` (only `BETA-BGW-01` carries traffic)',
        causes: [
          '`router bgp` `address-family l2vpn evpn` on `ALPHA-BGW-01/02` lacks `maximum-paths 2` (or `maximum-paths eibgp 2`), defaulting to 1 best-path among the two remote PIPs `10.200.10.21` and `10.200.10.22`.',
          'Previously with Anycast VIP, only one VIP `10.200.100.1` existed in EVPN so `maximum-paths` was not needed in EVPN AF.'
        ],
        resolution: [
          'Configure `maximum-paths 4` under `router bgp <ASN> -> address-family l2vpn evpn` on all BGWs whenever `dci-advertise-pip` is enabled.',
          'Verify `show bgp l2vpn evpn <prefix>` displays `multipath` across both `10.200.10.21` and `10.200.10.22`.'
        ]
      },
      {
        symptom: 'During `DR-GAMMA` cutover (Walk #24), `DC-BETA` traffic switches to `GAMMA-BGW`, but corporate branch users (`172.16.50.10`) still drop packets toward `DR-GAMMA`',
        causes: [
          '`WAN-RTR-ALPHA` continued advertising `10.10.110.0/24` with higher preference than `WAN-RTR-GAMMA`, blackholing WAN ingress at `DC-ALPHA` during the partial outage.',
          'Or `FW-GAMMA-HA` lacked updated NAT/security rules for `DR-GAMMA` promoted workloads.'
        ],
        resolution: [
          'Use `bgp graceful-shutdown` or withdraw `10.10.110.0/24` at `WAN-RTR-ALPHA` / `ALPHA-LEAF-103` before or simultaneously with promoting `GAMMA-BGW` and `WAN-RTR-GAMMA`.',
          'Pre-stage and validate `FW-GAMMA-HA` policy parity via NDFC/automation ahead of DR drills.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Validating CloudSec PIP Mode, RS Convergence Tuning & DR-GAMMA Cutover (#21–#24)',
      objectives: [
        'Observe EVPN Next-Hop shift from VIP `10.200.100.1` to PIPs `10.200.10.21/22` with `dci-advertise-pip`',
        'Execute a controlled Site 100 -> Site 300 DR route promotion and verify `DC-BETA` convergence'
      ],
      steps: [
        'Enable `dci-advertise-pip` and `maximum-paths 4` on `ALPHA-BGW-01/02` and `BETA-BGW-01/02`, then confirm `DC-ALPHA` leaves still use `10.100.100.1` while BGWs use PIPs over DCI.',
        'Tune `advertisement-interval 0` and `timers 3 9` on DCI RS peers and measure `MP_UNREACH_NLRI` convergence time when withdrawing a test prefix.',
        'Promote `DR-GAMMA` (`10.30.100.1`) for `10.10.110.50` while draining `DC-ALPHA`, and verify `BETA-BGW-01` switches cleanly to `10.30.100.1`.'
      ]
    },
    interviewQA: [
      { q: 'Why does DCI CloudSec encryption require `dci-advertise-pip` instead of keeping the shared Anycast VIP (`10.100.100.1`) on DCI outer headers (Walk #21)?', a: 'B1-B2: CloudSec encryption keys and replay counters belong to a specific switch hardware pair, so two Anycast BGWs cannot safely share one encrypted tunnel IP. Senior Detail: IPsec/CloudSec GCM-AES-256 uses per-SA packet sequence numbers for anti-replay protection. If `ALPHA-BGW-01` and `ALPHA-BGW-02` both encrypted from VIP `10.100.100.1` toward `10.200.100.1`, independent packet numbering would cause `BETA-BGW` to drop packets as replay attacks or decryption failures. `dci-advertise-pip` advertises unique PIPs (`10.100.10.11` / `.12`) over DCI so CloudSec establishes deterministic point-to-point SAs between each BGW pair, while internal leaves still route to local VIP `10.100.100.1`. Follow-up: What BGP EVPN knob must accompany `dci-advertise-pip` for active-active DCI load sharing? `maximum-paths` under `address-family l2vpn evpn`.', difficulty: 'Foundation' },
      { q: 'Why does `TENANT-OT-WMS` (`L3VNI 50200`, Walk #22) recover faster and with lower operational risk than stretched `TENANT-ERP` (`VLAN 110`) during DCI disruptions?', a: 'B1-B2: Because `TENANT-OT-WMS` only exchanges Type-5 IP prefixes and avoids cross-site L2 MAC/ARP/IMET state. Senior Detail: Non-stretched L3-only VRFs carry zero Type-2 host MACs and zero Type-3 BUM replication across DCI. During a BGW or DCI carrier flap, only compact Type-5 `/24` subnets reconverge in BGP, eliminating MAC-mobility floods, DF re-elections, and stale ARP caches. Follow-up: What capability is sacrificed when choosing L3-only over stretched L2VNI? Live VM IP preservation across `DC-ALPHA` and `DC-BETA` without re-IPing or DNS/GSLB.', difficulty: 'Intermediate' },
      { q: 'In Walk #23, `BETA-BGW-01` already removed a failed destination from its local FIB, yet `ALPHA-BGW-01` keeps sending packets across the DCI for several seconds. Why, and how do you minimize that window?', a: 'B1-B2: The DCI Route Server takes time to process and forward the BGP withdrawal (`MP_UNREACH_NLRI`), especially if MRAI timers delay updates. Senior Detail: Every intermediate eBGP Route Server (`DCI-CARRIER-A/B`) adds serialization, RIB processing, and `MinRouteAdvertisementInterval` (`advertisement-interval` default up to 30s on eBGP!). Until `MP_UNREACH_NLRI` reaches `ALPHA-BGW-01`, `ALPHA-BGW` encapsulates into DCI toward `BETA-BGW`, which drops packets locally. Minimize this by configuring `advertisement-interval 0` on EVPN DCI sessions, enabling BFD on underlay/eBGP, and binding `dci-tracking` + `fabric-tracking` for rapid link-down triggers. Follow-up: Does `next-hop-unchanged` affect withdrawal speed? No, it preserves VIP/PIP data-plane mapping while `advertisement-interval 0` speeds control-plane updates.', difficulty: 'Senior' },
      { q: 'During a planned DR cutover from `DC-ALPHA` (`site 100`) to `DR-GAMMA` (`site 300`, Walk #24), outline the exact control-plane and service order so `DC-BETA` and corporate WAN traffic never split-brain.', a: 'B1-B2: Drain `DC-ALPHA` ingress first (WAN + BGW/app quiesce), activate and advertise `DR-GAMMA` services and routes, update `TENANT-SHARED` DNS/GSLB, and verify `DC-BETA` BGW tables before resuming traffic. Senior Detail: (1) Quiesce/drain `DC-ALPHA` apps and lower `WAN-RTR-ALPHA` / `ALPHA-BGW` route preference (`graceful-shutdown` / AS-Path prepend) so active sessions don’t split across `DC-ALPHA` and `DR-GAMMA`. (2) Bring up workloads in `DR-GAMMA`, verify `GAMMA-BGW-01/02` originate Type-2 (`Seq N+1` if stretched) and Type-5 prefixes (`NH 10.30.100.1`), and remove standby AS-Path prepends on `GAMMA-BGW` and `WAN-RTR-GAMMA`. (3) Update `TENANT-SHARED` DNS/GSLB records to `DR-GAMMA` endpoints. (4) Verify `show bgp l2vpn evpn` on `BETA-BGW-01` points exclusively to `10.30.100.1` and `FW-GAMMA-HA` logs clean bidirectional state. Follow-up: What happens if you power on stretched `10.10.110.50` in `DR-GAMMA` before shutting it down in `DC-ALPHA`? Simultaneous active MACs trigger EVPN duplicate-MAC freeze across all three sites.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS VXLAN Configuration Guide 10.4(x)', url: REFS.nxVxlanBook104 },
      { label: 'Cisco Nexus 9000 NX-OS Advanced BGP Guide 10.4(x)', url: REFS.nxBgp104 },
      { label: 'RFC 9014: Interconnect Solution for Ethernet VPN (EVPN) Overlay Networks', url: REFS.rfc9014 }
    ]
  }, 3.0);
})();
