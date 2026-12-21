/**
 * Batch 5D.3 Cisco ACI Expert Masterclass — Module G: L3Out and External Routing (15 Topics)
 * - Category: aci-expert-masterclass (Cisco ACI Expert Masterclass, icon '🕸️')
 * - Subcategory: aci-l3out-external (G. L3Out and External Connectivity)
 * - Topic IDs: aci5d3-l3out-*
 *
 * Reference Environment: EuroForge Precision Manufacturing GmbH (ACI_REFERENCE_ENVIRONMENT.md)
 * - DC-ALPHA (Pod 1): APIC-ALPHA-01/02/03 (10.250.0.11/.12/.13/24), ALPHA-SPINE-101/102,
 *   ALPHA-LEAF-101..104 (Node 111..114), Border Leaves ALPHA-BL-105/106 (Node 115/116)
 * - Access Policy Chain for L3Out: SWP-BL-115-116 -> IFP-BL-WAN -> IFS-BL-WAN-47-48 (Eth1/47-48) ->
 *   IPG-L3OUT-WAN (MTU 9000, LLDP On) -> AEP-BORDER-WAN -> L3DOM-WAN-BGP -> VP-L3OUT-STATIC (vlan 3901-3910)
 * - External Peers: WAN-RTR-01/02 (AS 65500 peering eBGP to ACI AS 65100), FW-ALPHA-HA (10.10.250.10 VIP)
 * - Tenants: TEN-PRODUCTION (VRF-PROD, BD-WEB-101 10.101.1.1/24, BD-ERP-104 10.104.1.1/24, L3OUT-WAN-BGP,
 *   EXTEPG-CORP-WAN, CON-WAN-TO-WEB), TEN-DEVELOPMENT (VRF-DEV), TEN-SHARED (VRF-SHARED, BD-SHARED-DNS-AD)
 *
 * Governance notes:
 * - All APIC moquery, REST payloads, and Border Leaf CLI outputs are Simulated evidence (Device tested: 0).
 * - Zero real employer data, zero real credentials, 100% offline file:// compatible.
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
    id: 'aci-expert-masterclass',
    name: 'Cisco ACI Expert Masterclass',
    icon: '🕸️',
    summary: 'Production-grade Cisco Application Centric Infrastructure (ACI) architecture, APIC 6.0(x) object model, leaf-spine iVXLAN forwarding, COOP/IS-IS/MP-BGP control plane, tenant microsegmentation, L3Out routing, VMM integration, Multi-Pod/Multi-Site NDO, and Catalyst-to-ACI migration engineering.'
  };

  const SUB_L3OUT = {
    id: 'aci-l3out-external',
    name: 'G. L3Out and External Connectivity',
    summary: 'End-to-end Cisco ACI L3Out engineering: Border Leaf architecture, l3extOut/l3extDomP/l3extLNodeP/l3extLIfP/l3extInstP object chain, Static/BFD/OSPF/BGP routing, Route Control vs Security Classification vs Forwarding separation, transit prevention, Shared L3Out, firewall integration, 10 production L3Out blueprints, and Border Leaf troubleshooting.'
  };

  const PLAT = 'Cisco Nexus 9000 ACI Mode (APIC 6.0(x)) — Simulated evidence';

  const REFS = {
    apicL3Config60: 'https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/6x/l3-configuration/cisco-apic-layer-3-networking-configuration-guide-60x.html',
    apicSecurity60: 'https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/6x/security-configuration/cisco-apic-security-configuration-guide-60x.html',
    aciTroubleshoot60: 'https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/6x/troubleshooting/cisco-aci-troubleshooting-guide-60x.html',
    apicFundamentals60: 'https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/6x/fundamentals/cisco-apic-fundamentals-configuration-guide-60x.html',
    aciForwardingWp: 'https://www.cisco.com/c/en/us/td/docs/dcn/whitepapers/cisco-aci-forwarding-white-paper.html',
    aciDesignWp: 'https://www.cisco.com/c/en/us/solutions/collateral/data-center-virtualization/application-centric-infrastructure/white-paper-c11-737909.html',
    aciFaultsAll: 'https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/all/aci-faults-and-error-messages-reference/cisco-aci-faults-and-system-messages-reference.html',
    ndoConfig42: 'https://www.cisco.com/c/en/us/td/docs/dcn/ndo/4x/configuration/cisco-nexus-dashboard-orchestrator-configuration-guide-42x.html'
  };

  // =========================================================================
  // 1. aci5d3-l3out-architecture-border-leaves
  // =========================================================================
  addTopic(cisco, CAT, SUB_L3OUT, {
    id: 'aci5d3-l3out-architecture-border-leaves',
    title: 'L3Out Architecture (l3extOut), Border Leaf (ALPHA-BL-105/106) Responsibilities & External Routed Domains (l3extDomP)',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Architect north-south external connectivity on ALPHA-BL-105/106 (Node 115/116) by decoupling the Border Leaf L3Out fabric boundary, Spine MP-BGP Route Reflector redistribution, and L3DOM-WAN-BGP access chain.',
    tags: ['L3Out', 'l3extOut', 'Border Leaf', 'l3extDomP', 'MP-BGP', 'ALPHA-BL-105'],
    overview: 'A Cisco ACI **L3Out (`l3extOut`)** is the policy-controlled Layer 3 boundary connecting an internal Tenant VRF (`VRF-PROD`) to external routers (`WAN-RTR-01/02`) or stateful firewalls (`FW-ALPHA-HA`). Unlike traditional NX-OS distribution switches where every VLAN and SVI mixes host access with WAN peering, ACI designates **Border Leaves** (`ALPHA-BL-105/106`, `Node 115/116`) to terminate external OSPF, eBGP, or static adjacencies, convert external IP packets into **iVXLAN** fabric frames with an External EPG `pcTag`/`sclass`, and redistribute learned prefixes across **Spine MP-BGP Route Reflectors (`ALPHA-SPINE-101/102`)** to compute leaves. Crucially, engineers must separate six distinct control and forwarding stages: **Routing Advertisement** != **Route Acceptance** != **Route Installation** != **External EPG Classification** != **Security Policy** != **Forwarding**.',
    keyConcepts: [
      { term: 'Six-Stage North-South Boundary Separation', detail: 'In ACI L3Out engineering, an advertised route from `WAN-RTR-01` does not automatically grant traffic access. **Route Advertisement** and **Acceptance** occur in BGP/OSPF protocol processes; **Route Installation** populates the VRF RIB on Border and Compute leaves via Spine MP-BGP; **External EPG Classification** assigns a `pcTag` via Longest Prefix Match; **Security Policy** checks `zoning-rule` TCAM contracts (`CON-WAN-TO-WEB`); and **Forwarding** executes L3 lookup and iVXLAN encapsulation.' },
      { term: 'Border Leaf Responsibilities vs Compute Leaf Separation', detail: '`ALPHA-BL-105/106` (`Node 115/116`) run external routing protocols inside `VRF-PROD`, hold full external/internal routing state for attached L3Outs, and perform TCAM contract enforcement when compute leaves lack destination `pcTag` or on ingress/egress boundaries. Compute leaves (`Node 111..114`) do not peer directly with `WAN-RTR-01/02`; they learn external prefixes strictly through fabric **MP-BGP VPNv4/VPNv6** reflected by `ALPHA-SPINE-101/102`.' },
      { term: 'External Routed Domain (`l3extDomP`) & Access Policy Binding', detail: 'Just as bare-metal servers require a `physDomP` (`PHYS-DOM-PROD`), every `l3extOut` (`L3OUT-WAN-BGP`) must reference an **External Routed Domain** (`L3DOM-WAN-BGP`) via `l3extRsL3DomAtt`. `L3DOM-WAN-BGP` links down to `VP-L3OUT-STATIC` (`vlan 3901-3910`) and up to `AEP-BORDER-WAN` -> `IPG-L3OUT-WAN` -> `IFS-BL-WAN-47-48` on `Node 115/116`. Missing this access chain prevents port/VLAN programming with fault `F0467` or `F1426`.' },
      { term: 'Mandatory Spine MP-BGP Route Reflector Policy (`bgpRRP`)', detail: 'Even when `L3OUT-WAN-BGP` establishes eBGP (`AS 65100` <-> `AS 65500`) on `Node 115/116`, compute leaves (`Node 111..114`) receive zero external prefixes unless the fabric **BGP Route Reflector Policy** (`uni/fabric/bgpInstP-default/rr`) designates `ALPHA-SPINE-101/102` as MP-BGP Route Reflectors and the BGP AS (`65100`) is configured under Fabric Policies.' }
    ],
    architectureDetails: [
      {
        term: 'EuroForge L3OUT-WAN-BGP Physical, Control & Policy Pipeline',
        title: 'EuroForge L3OUT-WAN-BGP Physical, Control & Policy Pipeline',
        detail: 'End-to-End L3Out Architecture in `DC-ALPHA` (`Pod 1`):\n```\n[WAN-RTR-01/02 (AS 65500)]  <-- eBGP / vlan-3901,3902 -->  [ALPHA-BL-105 / 106 (Node 115/116, AS 65100)]\n  (Advertises 172.16.0.0/12)                                   |  1. eBGP Accept -> VRF-PROD RIB\n                                                               |  2. Redistribute -> MP-BGP VPNv4\n                                                               v\n                                                    [ALPHA-SPINE-101/102 (MP-BGP Route Reflectors)]\n                                                               |  3. Reflect 172.16.0.0/12 -> Compute Leaves\n                                                               v\n[EPG-WEB (10.101.1.0/24)] <=== iVXLAN + TCAM CON-WAN-TO-WEB === [ALPHA-LEAF-101 (Node 111, VRF-PROD)]\n```'
      },
      {
        term: 'Object Hierarchy: l3extOut -> l3extLNodeP / l3extLIfP / l3extInstP',
        title: 'Object Hierarchy: l3extOut -> l3extLNodeP / l3extLIfP / l3extInstP',
        detail: 'Inside `TEN-PRODUCTION`, `L3OUT-WAN-BGP` (`l3extOut`) binds to `VRF-PROD` (`l3extRsEctx`) and `L3DOM-WAN-BGP` (`l3extRsL3DomAtt`). Its three structural branches perform orthogonal tasks: `l3extLNodeP` selects Border Leaf nodes (`Node 115/116`) and static/routing protocol settings; `l3extLIfP` attaches physical/sub-interface/SVI paths (`Eth1/47-48`, `vlan-3901/3902`) and IP addresses; and `l3extInstP` (`EXTEPG-CORP-WAN`) defines external security classification (`import-security`) and contract associations (`CON-WAN-TO-WEB`).'
      },
      {
        term: 'Preconditions & Operational Risk Warning',
        title: 'Preconditions & Operational Risk Warning',
        detail: 'Preconditions: Verify Fabric BGP AS (`65100`) and Spine Route Reflectors (`ALPHA-SPINE-101/102`) are active, confirm `L3DOM-WAN-BGP` does not share overlapping VLAN ranges with `VP-PHYS-STATIC` (`101-120`) or `VP-VMM-DYN` (`1100-1199`), and validate MTU `9000` alignment on `IPG-L3OUT-WAN` if jumbo payloads traverse the WAN. Operational Risk: Attaching an L3Out to `VRF-PROD` while `BD-WEB-101` lacks `fvRsBDToOut` or while `EXTEPG-CORP-WAN` has an overly broad `0.0.0.0/0` `import-security` subnet without restrictive contracts either blackholes return traffic or exposes internal EPGs.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: Capture a pre-change APIC snapshot (`configExportP`) before creating or modifying `L3OUT-WAN-BGP`. To isolate a misbehaving new L3Out without deleting configuration objects, remove the `fvRsBDToOut` association from `BD-WEB-101` (halting internal prefix advertisement) and administratively disable the BGP neighbor or interface (`adminSt: down`) on `Node 115/116`, restoring prior WAN routing over legacy core links within one routing hold-timer.'
      }
    ],
    cliConfigs: [
      {
        title: 'Query L3Out Domain, VRF Binding, and Spine Route Reflector Prerequisites on APIC (Simulated evidence)',
        label: 'Query L3Out Domain, VRF Binding, and Spine Route Reflector Prerequisites on APIC (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
! Verify L3OUT-WAN-BGP object, VRF link, and External Routed Domain on APIC-ALPHA-01
moquery -c l3extOut -f 'l3ext.Out.name=="L3OUT-WAN-BGP"'
moquery -c l3extRsEctx -f 'l3ext.RsEctx.dn*"L3OUT-WAN-BGP"'
moquery -c l3extRsL3DomAtt -f 'l3ext.RsL3DomAtt.dn*"L3OUT-WAN-BGP"'
moquery -c l3extDomP -f 'l3ext.DomP.name=="L3DOM-WAN-BGP"'
! Verify fabric Spine MP-BGP Route Reflectors and AS 65100
moquery -c bgpInstPol
moquery -c bgpRRNodePEp`
      },
      {
        title: 'Verify Border Leaf MP-BGP Fabric Sessions and VRF-PROD Routing Table on ALPHA-BL-105 (Simulated evidence)',
        label: 'Verify Border Leaf MP-BGP Fabric Sessions and VRF-PROD Routing Table on ALPHA-BL-105 (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
! Run on Border Leaf ALPHA-BL-105 (Node 115)
show bgp process
show bgp l2vpn evpn summary
show bgp ipv4 unicast summary vrf TEN-PRODUCTION:VRF-PROD
show ip route vrf TEN-PRODUCTION:VRF-PROD`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `moquery` confirms `L3OUT-WAN-BGP` resolves `fvCtx` (`VRF-PROD`) and `L3DOM-WAN-BGP` without `missing-target` faults, while `bgpRRNodePEp` lists `ALPHA-SPINE-101` (`Node 101`) and `ALPHA-SPINE-102` (`Node 102`) in AS `65100`. On `ALPHA-BL-105` (`Node 115`), `show bgp ipv4 unicast summary vrf TEN-PRODUCTION:VRF-PROD` shows `Established` eBGP to `WAN-RTR-01` and `show ip route` displays `172.16.0.0/12` installed.',
    comparisonTable: {
      title: 'ACI Border Leaf vs Compute Leaf L3Out Responsibilities',
      headers: ['Function / Plane', 'Border Leaf (ALPHA-BL-105/106)', 'Compute Leaf (ALPHA-LEAF-101..104)'],
      rows: [
        ['External Protocol Peering (eBGP/OSPF)', 'Terminates external adjacencies on `Eth1/47-48`', 'None (never peers directly via L3Out)'],
        ['External Routed Domain (`l3extDomP`)', 'Required (`L3DOM-WAN-BGP` via `AEP-BORDER-WAN`)', 'Not deployed (uses `PHYS-DOM-PROD` / `VMM-DOM-VMWARE`)'],
        ['Internal Prefix Distribution', 'Redistributes L3Out routes into Spine MP-BGP VPNv4', 'Receives external prefixes from Spine RR into local VRF RIB'],
        ['Anycast BD SVI (`10.101.1.1/24`)', 'Programmed only if BD/EPG or transit triggers deployment', 'Programmed wherever local EPGs of `BD-WEB-101` reside'],
        ['Contract TCAM Enforcement', 'Enforces ingress/egress `zoning-rule` for external traffic', 'Enforces contract when source/dest `pcTag` is known locally']
      ]
    },
    troubleshooting: [
      {
        symptom: 'BGP peering with WAN-RTR-01 is Established on ALPHA-BL-105 and 172.16.0.0/12 appears in Node 115 VRF-PROD RIB, yet EPG-WEB on Node 111 cannot reach 172.16.50.10',
        causes: [
          'Fabric **Spine MP-BGP Route Reflector** (`bgpRRNodePEp`) or Fabric BGP AS (`65100`) is unconfigured, preventing `ALPHA-BL-105` from reflecting `172.16.0.0/12` to `Node 111`.',
          '`BD-WEB-101` (`10.101.1.1/24`) is missing `fvRsBDToOut` -> `L3OUT-WAN-BGP` or its subnet scope lacks `public` (`Advertised Externally`), so `WAN-RTR-01` has no return route.'
        ],
        resolution: [
          'Check `moquery -c bgpRRNodePEp` on APIC and `show bgp vpnv4 unicast vrf TEN-PRODUCTION:VRF-PROD` on `Node 111` to verify `ALPHA-BL-105` advertises `172.16.0.0/12` across the fabric.',
          'Verify `BD-WEB-101` `L3 Configurations` links `L3OUT-WAN-BGP` and `10.101.1.1/24` has `Advertised Externally` enabled.'
        ]
      },
      {
        symptom: 'APIC raises fault F0467 (unresolved relationship) or encap failure when deploying L3OUT-WAN-BGP on Node 115 Eth1/47',
        causes: [
          'Access policy chain `IPG-L3OUT-WAN` -> `AEP-BORDER-WAN` -> `L3DOM-WAN-BGP` -> `VP-L3OUT-STATIC` is broken at one link.',
          'Encapsulation `vlan-3901` is outside `VP-L3OUT-STATIC` (`3901-3910`) or overlaps with an existing physical/VMM VLAN pool on the same leaf port.'
        ],
        resolution: [
          'Trace `infraRsDomP` on `AEP-BORDER-WAN` and `l3extRsL3DomAtt` on `L3OUT-WAN-BGP` via `moquery` to verify exact DN target match.',
          'Inspect `VP-L3OUT-STATIC` allocation blocks (`static` mode required for L3Out) and confirm `vlan-3901` is within `3901-3910`.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Validating the Border Leaf L3Out Object Chain & Fabric MP-BGP Readiness',
      objectives: [
        'Trace the complete `l3extOut` -> `l3extDomP` -> `AEP-BORDER-WAN` -> `VP-L3OUT-STATIC` dependency graph in `TEN-PRODUCTION`.',
        'Verify Spine MP-BGP Route Reflector propagation between `ALPHA-BL-105` (`Node 115`) and `ALPHA-LEAF-101` (`Node 111`).'
      ],
      steps: [
        'Run `moquery` on `APIC-ALPHA-01` for `l3extOut`, `l3extRsEctx`, and `l3extRsL3DomAtt` under `L3OUT-WAN-BGP`.',
        'Verify `bgpRRNodePEp` lists `ALPHA-SPINE-101/102` and `bgpInstPol` reflects AS `65100`.',
        'Compare `show ip route vrf TEN-PRODUCTION:VRF-PROD` on `Node 115` (Border Leaf) and `Node 111` (Compute Leaf) to confirm `172.16.0.0/12` synchronization.'
      ]
    },
    interviewQA: [
      {
        q: 'Why does Cisco ACI distinguish Route Installation from External EPG Classification and Security Policy on an L3Out?',
        a: 'B1-B2: Having a route in the routing table only tells ACI where to send packets; a separate External EPG rule classifies those external IPs so whitelist contracts can allow or block them. Senior Detail: In `VRF-PROD` (`enforced`), `ALPHA-BL-105` may accept `172.16.0.0/12` via eBGP (`Route Acceptance`) and install it into the RIB on `Node 111..116` (`Route Installation`), yet packets still drop in leaf TCAM unless `EXTEPG-CORP-WAN` classifies `172.16.0.0/12` via `import-security` (`External EPG Classification`) and `CON-WAN-TO-WEB` creates a `zoning-rule` (`Security Policy`). Follow-up: What happens if `VRF-PROD` is switched to `unenforced`? Security policy is bypassed, while RIB installation and forwarding still rely on routing.',
        difficulty: 'Foundation'
      },
      {
        q: 'Why do compute leaves like ALPHA-LEAF-101 never need external OSPF/BGP peers configured directly on them, and what breaks if Spine MP-BGP Route Reflectors are forgotten?',
        a: 'B1-B2: Border leaves run the external routing protocol and use Spine MP-BGP to share learned external routes across the fabric to compute leaves. Senior Detail: Only `ALPHA-BL-105/106` hold external L3Out adjacencies (`L3OUT-WAN-BGP`); they redistribute external routes into fabric **MP-BGP VPNv4/VPNv6** using the infra TEP overlay, and `ALPHA-SPINE-101/102` reflect them to `Node 111..114`. If Spine Route Reflectors (`bgpRRP`) are omitted, eBGP with `WAN-RTR-01` still shows `Established` on `Node 115`, creating a silent blackhole because compute leaves have no route to `172.16.0.0/12`. Follow-up: What happens to return traffic if `Node 115` loses both spine links? `Node 115` withdraws its MP-BGP next-hop and compute leaves steer north-south traffic toward `ALPHA-BL-106` (`Node 116`).',
        difficulty: 'Intermediate'
      },
      {
        q: 'Can you reuse the same VLAN ID (for example vlan-101) in VP-PHYS-STATIC for EPG-WEB and VP-L3OUT-STATIC for L3OUT-WAN-BGP on the same leaf?',
        a: 'B1-B2: No, reusing the same VLAN ID across different domains on the same leaf causes encapsulation overlap and APIC faults unless per-port VLAN scope is explicitly isolated and supported. Senior Detail: By default, VLAN IDs have **global leaf scope** in the leaf ASIC platform-VLAN mapping (`eltm`), so `vlan-101` bound to `BD-WEB-101` (`PHYS-DOM-PROD`) collides with an L3Out `sub-interface` or `ext-svi` using `vlan-101` on that same Border Leaf. EuroForge avoids collisions by reserving `101-120` in `VP-PHYS-STATIC`, `1100-1199` in `VP-VMM-DYN`, and `3901-3910` in `VP-L3OUT-STATIC`. Follow-up: What if a single external link must carry both L2 EPGs and L3Out traffic? Use distinct non-overlapping VLAN encapsulations or `Port Local Scope` only where hardware/release limits allow.',
        difficulty: 'Senior'
      },
      {
        q: 'An architect proposes configuring L3OUT-WAN-BGP on all six leaves (Node 111..116) instead of dedicated Border Leaves ALPHA-BL-105/106. What architectural trade-offs apply?',
        a: 'B1-B2: ACI allows any leaf to act as a Border Leaf, but dedicating Border Leaves keeps WAN cabling, routing table scale, and external fault domains isolated from server-facing leaves. Senior Detail: On `N9K-C93180YC-FX3`, turning compute leaves into border leaves consumes LPM/RIB scale and mixes server access changes (`IFP-ESX-111-112`) with WAN routing changes (`L3OUT-WAN-BGP`). Keeping `ALPHA-BL-105/106` dedicated provides clean blast-radius isolation, predictable ECMP north-south traffic patterns, and simplified hardware replacement—though small edge fabrics can co-locate border and compute roles if RIB/TCAM limits are verified. Follow-up: Does traffic from `Node 111` to `Node 115` count against Border Leaf forwarding? Yes, `Node 111` encapsulates packets in iVXLAN to `Node 115` TEP before `Node 115` decapsulates and forwards out `Eth1/47`.',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Cisco APIC Layer 3 Networking Configuration Guide, Release 6.0(x)', url: REFS.apicL3Config60 },
      { label: 'Cisco ACI Design Guide — Border Leaf & L3Out Architecture', url: REFS.aciDesignWp }
    ]
  });

  // =========================================================================
  // 2. aci5d3-l3out-node-interface-profiles-rids
  // =========================================================================
  addTopic(cisco, CAT, SUB_L3OUT, {
    id: 'aci5d3-l3out-node-interface-profiles-rids',
    title: 'Logical Node Profiles, Router IDs (Loopback Flags), Logical Interface Profiles & Routed/Subint/SVI Selection',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Configure l3extLNodeP, Router IDs with explicit Loopback vs non-Loopback flags, and l3extLIfP interface types (l3-port, sub-interface, ext-svi, and floating SVI) on ALPHA-BL-105/106 without vPC or BFD pitfalls.',
    tags: ['l3extLNodeP', 'l3extLIfP', 'Router ID', 'rtrIdLoopBack', 'SVI', 'Sub-Interface'],
    overview: 'Inside an ACI `l3extOut`, **Logical Node Profiles (`l3extLNodeP`)** select which Border Leaves participate (`Node 115` and `Node 116`) and assign each leaf a **Router ID (`rtrId`)**, while **Logical Interface Profiles (`l3extLIfP`)** bind physical ports, Port-Channels, or vPCs and define IP addressing and Layer 3 encapsulation. Two subtle APIC properties trigger frequent production outages: the **`Use Router ID as Loopback` (`rtrIdLoopBack`)** boolean on `l3extRsNodeL3OutAtt`, and choosing correctly among **Routed Interface (`l3-port`)**, **Routed Sub-Interface (`sub-interface`)**, **SVI (`ext-svi`)**, and **Floating SVI (`l3extVirtualLIfP`)**. Selecting `sub-interface` on a vPC or mismanaging `rtrIdLoopBack` across multiple L3Outs in the same VRF causes duplicate loopback IP conflicts or unsupported protocol drops.',
    keyConcepts: [
      { term: '`rtrId` vs `rtrIdLoopBack` (`yes` vs `no`) & Explicit Loopbacks (`l3extLoopBackIfP`)', detail: 'On `l3extRsNodeL3OutAtt`, setting `rtrId: 10.255.115.1` with `rtrIdLoopBack: yes` both sets the BGP/OSPF Router ID AND instantiates a real `loopback` SVI/interface inside `VRF-PROD`—allowing BGP loopback peering (`eBGP multihop`) or source-ping diagnostics, but failing if a second L3Out in `VRF-PROD` tries to create the same loopback IP! Setting `rtrIdLoopBack: no` uses `10.255.115.1` purely as a 32-bit protocol ID without creating an IP interface (or you configure an explicit `l3extLoopBackIfP` separately).' },
      { term: 'Routed Interface (`l3-port`) vs Routed Sub-Interface (`sub-interface`)', detail: 'A **Routed Interface (`l3-port`)** turns a physical port (`Eth1/47`) or LACP Port-Channel directly into a pure L3 port (`no switchport`) without a VLAN tag—ideal for dedicated WAN links when MTU `9000` and BFD are needed. A **Routed Sub-Interface (`sub-interface`)** adds 802.1Q encapsulation (`vlan-3901`) onto `Eth1/47.3901`, allowing multiple tenant L3Outs to share one physical `100G` uplink cleanly, **provided the link is a physical port or PC—never a vPC**.' },
      { term: 'External SVI (`ext-svi`) & vPC Deployment Constraints', detail: 'An **External SVI (`ext-svi`)** creates a VRF VLAN SVI (`interface vlan 3901`) and associates it with an Access/PC/vPC trunk (`vlan-3901`). `ext-svi` is the **only standard `l3extRsPathL3OutAtt` type permitted over a vPC** (`ALPHA-BL-105` + `ALPHA-BL-106` vPC to a downstream switch or firewall). However, each Border Leaf requires its own unique IP (`Side A` / `Side B`) on the SVI, and dynamic routing/BFD over vPC SVI carries strict APIC release and topology caveats.' },
      { term: 'Floating SVI (`l3extVirtualLIfP`) for Dynamic/Virtual Peers', detail: 'Introduced for hypervisor-hosted virtual routers (NSX/CSR1000v) and dynamic firewall fabrics, a **Floating SVI** omits static `Node/Port` path bindings (`fvRsPathAtt`) and uses an Anchor Node + Floating IP (`10.10.250.254/24`) + Domain binding (`VMM` or `Physical`) so ACI dynamically learns which leaf hosts the external router MAC.' }
    ],
    architectureDetails: [
      {
        term: 'Interface Mode Compatibility & Topology Selection Matrix',
        title: 'Interface Mode Compatibility & Topology Selection Matrix',
        detail: 'Choosing `l3extRsPathL3OutAtt` (`ifInstT`) on `ALPHA-BL-105/106`:\n```\nPHYSICAL TOPOLOGY                         ALLOWED L3OUT TYPE         VLAN TAG?    BFD SUPPORT (6.0(x))\n-----------------------------------------------------------------------------------------------------\nSingle Port / PC -> WAN-RTR-01            l3-port                    Untagged     Yes (Routed)\nSingle Port / PC (Shared Multi-Tenant)    sub-interface              802.1Q       Yes (Sub-Int)\nvPC Pair (BL-105/106) -> L2 Switch/FW     ext-svi                    802.1Q       Caveated / Release-Dependent\nVirtual Router / Dynamic Attachment       Floating SVI (VirtualLIfP) 802.1Q       No (Use BGP/OSPF timers)\n```'
      },
      {
        term: 'Multi-L3Out Loopback & Router-ID Isolation Rule',
        title: 'Multi-L3Out Loopback & Router-ID Isolation Rule',
        detail: 'When `VRF-PROD` hosts both `L3OUT-WAN-BGP` and `L3OUT-FW-INET` on `ALPHA-BL-105` (`Node 115`), assigning `rtrId: 10.255.115.1` with `rtrIdLoopBack: yes` on both L3Outs causes an IP address collision (`F1426` / duplicate IP in `VRF-PROD`). Best practice: enable `rtrIdLoopBack: yes` (or define `l3extLoopBackIfP`) with a **unique `/32` per L3Out** (`10.255.115.1` vs `10.255.115.11`), or set `rtrIdLoopBack: no` on secondary L3Outs that peer via physical link IPs.'
      },
      {
        term: 'Preconditions & Operational Risk Warning',
        title: 'Preconditions & Operational Risk Warning',
        detail: 'Preconditions: Confirm `WAN-RTR-01/02` interface mode (untagged routed vs 802.1Q sub-interface vs L2 trunk to SVI) and MTU (`9000` vs `1500`—OSPF requires matching MTU or `mtu-ignore`) before committing `l3extLIfP`. Release Caveat: On Cisco Nexus 9000 ACI Mode, **Routed Sub-Interfaces (`sub-interface`) are blocked over vPC**, and **BFD over `ext-svi` on vPC** has historical hardware/release limitations (`APIC 4.x/5.x/6.x` release notes must be checked per platform generation before enabling BFD on SVI). Operational Risk: Changing an `l3extRsPathL3OutAtt` `ifInstT` from `l3-port` to `sub-interface` tears down the physical L3 interface and drops active WAN sessions immediately.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: Never convert `ifInstT` in place on a live Border Leaf link. Stage the replacement `l3extLIfP` on the secondary Border Leaf (`ALPHA-BL-106`, `Node 116`) or an unused port (`Eth1/48`) while `ALPHA-BL-105` carries production traffic. If peering fails on `Node 116`, delete or shut down the staged `l3extLIfP` on `Node 116` without affecting `Node 115` forwarding.'
      }
    ],
    cliConfigs: [
      {
        title: 'Inspect Logical Node Profile, Router-ID Loopback Flag, and Interface Profile on APIC (Simulated evidence)',
        label: 'Inspect Logical Node Profile, Router-ID Loopback Flag, and Interface Profile on APIC (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
! Verify l3extLNodeP, Router ID, rtrIdLoopBack, and l3extRsPathL3OutAtt
moquery -c l3extLNodeP -f 'l3ext.LNodeP.dn*"L3OUT-WAN-BGP"'
moquery -c l3extRsNodeL3OutAtt -f 'l3ext.RsNodeL3OutAtt.dn*"L3OUT-WAN-BGP"'
moquery -c l3extLoopBackIfP -f 'l3ext.LoopBackIfP.dn*"L3OUT-WAN-BGP"'
moquery -c l3extRsPathL3OutAtt -f 'l3ext.RsPathL3OutAtt.dn*"L3OUT-WAN-BGP"'`
      },
      {
        title: 'Verify Concrete Border Leaf Interfaces, Loopbacks, and Encapsulation on ALPHA-BL-105 (Simulated evidence)',
        label: 'Verify Concrete Border Leaf Interfaces, Loopbacks, and Encapsulation on ALPHA-BL-105 (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
! Inspect routed sub-interfaces, loopbacks, and encap on Node 115
show ip interface brief vrf TEN-PRODUCTION:VRF-PROD
show interface ethernet 1/47.3901
show vlan extended | grep 3901
show bgp ipv4 unicast summary vrf TEN-PRODUCTION:VRF-PROD`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `l3extRsNodeL3OutAtt` shows `Node 115` (`rtrId: 10.255.115.1`, `rtrIdLoopBack: yes`) and `Node 116` (`rtrId: 10.255.116.1`, `rtrIdLoopBack: yes`); `l3extRsPathL3OutAtt` confirms `ifInstT: sub-interface` on `Eth1/47` (`vlan-3901`) and `Eth1/48` (`vlan-3902`). On `ALPHA-BL-105`, `show ip interface brief` displays `lo1` (`10.255.115.1/32`) and `eth1/47.3901` (`10.254.1.2/30`) up in `VRF-PROD`.',
    comparisonTable: {
      title: 'ACI L3Out Interface Types (`l3extRsPathL3OutAtt` & `l3extVirtualLIfP`) Comparison',
      headers: ['Attribute', 'Routed Interface (`l3-port`)', 'Routed Sub-Int (`sub-interface`)', 'External SVI (`ext-svi`)', 'Floating SVI (`l3extVirtualLIfP`)'],
      rows: [
        ['802.1Q VLAN Tag', 'No (untagged L3 port)', 'Yes (`encap: vlan-3901`)', 'Yes (`encap: vlan-3901`)', 'Yes (dynamic/virtual anchor)'],
        ['Supported Topology', 'Physical port / LACP PC', 'Physical port / LACP PC', 'Port / PC / **vPC**', 'Hypervisor / Dynamic anchor'],
        ['Multiple Tenants on Same Port', 'No (1 VRF per port)', 'Yes (separate sub-int per VRF)', 'Yes (trunk + SVI per VRF)', 'Yes (per-L3Out floating IP)'],
        ['IP Addressing Model', '1 IP per leaf port/PC', '1 IP per sub-interface', 'Side A/B IPs per leaf (+ Secondary)', 'Floating IP + Leaf Anchor'],
        ['BFD Support', 'Full support', 'Full support', 'Non-vPC ok; vPC SVI release-caveated', 'Not supported']
      ]
    },
    troubleshooting: [
      {
        symptom: 'APIC rejects deployment of a sub-interface L3Out with fault citing vPC incompatibility on ALPHA-BL-105/106',
        causes: [
          'The `l3extRsPathL3OutAtt` object selects `ifInstT: sub-interface` while targeting a vPC policy group (`vpc-BL-115-116`) instead of a single port or non-vPC Port-Channel.',
          'External switch is configured for vPC/MLAG L2 trunking while ACI L3Out expects dedicated L3 sub-interfaces.'
        ],
        resolution: [
          'Either split the vPC into independent non-vPC routed `sub-interface` links (`Node 115 Eth1/47` -> `WAN-RTR-01`, `Node 116 Eth1/47` -> `WAN-RTR-02`), OR switch `ifInstT` to `ext-svi` with unique Side A/B IPs.',
          'Validate `VP-L3OUT-STATIC` static allocation and confirm `show port-channel summary` matches the selected topology.'
        ]
      },
      {
        symptom: 'Creating a second L3Out in VRF-PROD triggers an IP conflict fault on Node 115 loopback',
        causes: [
          'Both `L3OUT-WAN-BGP` and the second L3Out share `rtrId: 10.255.115.1` with `rtrIdLoopBack: yes` inside `VRF-PROD`.',
          'Because `rtrIdLoopBack: yes` creates a concrete `loopback` interface in the VRF, two L3Outs cannot instantiate identical loopback IPs in the same VRF.'
        ],
        resolution: [
          'Change `rtrIdLoopBack` to `no` on the second L3Out if it peers over physical/SVI interface IPs, OR assign a unique loopback `/32` (`10.255.115.11`) on `l3extRsNodeL3OutAtt`.',
          'Verify `show ip interface brief vrf TEN-PRODUCTION:VRF-PROD` on `Node 115` shows clean unique `/32` loopbacks.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Comparing `rtrIdLoopBack` Flags and Selecting Sub-Interface vs SVI on ALPHA-BL-105/106',
      objectives: [
        'Observe the concrete `loopback` creation difference between `rtrIdLoopBack: yes` and `rtrIdLoopBack: no` in `VRF-PROD`.',
        'Verify `sub-interface` (`vlan-3901`) programming on `Node 115 Eth1/47` vs `ext-svi` constraints over vPC.'
      ],
      steps: [
        'Inspect `l3extRsNodeL3OutAtt` for `Node 115` via `moquery` and cross-check `show ip interface brief vrf TEN-PRODUCTION:VRF-PROD` for `lo` interface creation.',
        'Inspect `l3extRsPathL3OutAtt` (`ifInstT: sub-interface`, `encap: vlan-3901`) and check `show interface ethernet 1/47.3901` on `ALPHA-BL-105`.',
        'Test adding a second L3Out in `VRF-PROD` with `rtrIdLoopBack: no` vs a unique `rtrId` to verify fault-free coexistence.'
      ]
    },
    interviewQA: [
      {
        q: 'What is the exact operational difference between setting Use Router ID as Loopback (`rtrIdLoopBack`) to `yes` versus `no` on an ACI L3Out Node Profile?',
        a: 'B1-B2: With `yes`, ACI both uses the Router ID for OSPF/BGP and creates an actual reachable loopback interface in the VRF; with `no`, it only uses the number as a protocol ID without creating a loopback IP. Senior Detail: Setting `rtrIdLoopBack: yes` on `Node 115` (`10.255.115.1`) instantiates a concrete `loopback` interface in `VRF-PROD`, which is required for eBGP loopback peering or loopback reachability tests—but if a second L3Out in `VRF-PROD` reuses `10.255.115.1` with `rtrIdLoopBack: yes`, APIC raises a duplicate IP fault. Using `rtrIdLoopBack: no` (or distinct `/32`s) prevents loopback collisions when peering over link IPs. Follow-up: Can you have multiple loopbacks per node in one L3Out? Yes, via explicit `l3extLoopBackIfP` child objects.',
        difficulty: 'Foundation'
      },
      {
        q: 'Why can an External SVI (`ext-svi`) run over a vPC while a Routed Sub-Interface (`sub-interface`) cannot?',
        a: 'B1-B2: vPC is a Layer 2 multi-chassis port-channel construct that carries VLAN trunks to an SVI, whereas a routed sub-interface is a pure Layer 3 point-to-point interface tied to one switch. Senior Detail: In ACI, vPC (`vpc-BL-115-116`) spans two independent chassis (`Node 115` and `Node 116`) to appear as one L2 switch to downstream switches or firewalls; therefore only `ext-svi` (`interface vlan 3901` with distinct Side A and Side B IPs on each Border Leaf) can attach to a vPC bundle. When peering with independent L3 routers like `WAN-RTR-01/02`, non-vPC `sub-interface` or `l3-port` links are strongly preferred because they avoid vPC peer-link transit and BFD/dynamic-routing caveats. Follow-up: What happens if a downstream switch runs OSPF over an `ext-svi` vPC? OSPF adjacency behavior and BFD require strict release-specific verification and can introduce asymmetric L2 transit across the vPC peer-link.',
        difficulty: 'Intermediate'
      },
      {
        q: 'When should you pick a Floating SVI (`l3extVirtualLIfP`) instead of a standard `ext-svi`?',
        a: 'B1-B2: Choose Floating SVI when the external peer is a virtual router or dynamic appliance that can move between ESXi hosts without static leaf port bindings. Senior Detail: Standard `ext-svi` requires explicit `l3extRsPathL3OutAtt` bindings to known physical ports or vPCs (`Node 115/Eth1/47`). A Floating SVI (`l3extVirtualLIfP`) binds to a VMM or Physical domain plus Anchor Nodes (`Node 115/116`), programming a floating gateway IP across leaves where virtual appliances (`NSX` edge or virtual firewall VMs managed by `VCENTER-ALPHA-01`) dynamically attach via VMM port-groups. Follow-up: What happens if you try to run BFD on a Floating SVI? BFD is unsupported on Floating SVIs; rely on tuned BGP/OSPF timers instead.',
        difficulty: 'Senior'
      },
      {
        q: 'A colleague suggests running one shared 100G port on Node 115 as `l3-port` for TEN-PRODUCTION and adding a second tenant later on the same physical port. Why will that require a disruptive redesign?',
        a: 'B1-B2: An `l3-port` has no VLAN tags, so the entire physical interface is locked to a single VRF and cannot multiplex multiple tenants. Senior Detail: Converting `Eth1/47` from `l3-port` to `sub-interface` to support `TEN-PRODUCTION` (`vlan-3901`) and `TEN-DEVELOPMENT` (`vlan-3902`) tears down the active physical L3 interface on `Node 115` during the migration window. Always deploy `sub-interface` (`802.1Q` tagged) from day one whenever future multi-tenancy or multiple VRFs might share the same Border Leaf uplinks (`VP-L3OUT-STATIC`). Follow-up: Does sub-interface encapsulation reduce forwarding performance on CloudScale FX3 leaves? No, 802.1Q sub-interface tagging executes at line rate in hardware.',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Cisco APIC Layer 3 Networking Configuration Guide, Release 6.0(x)', url: REFS.apicL3Config60 },
      { label: 'Cisco APIC Troubleshooting Guide, Release 6.0(x)', url: REFS.aciTroubleshoot60 }
    ]
  });

  // =========================================================================
  // 3. aci5d3-l3out-extepg-classification-scopes
  // =========================================================================
  addTopic(cisco, CAT, SUB_L3OUT, {
    id: 'aci5d3-l3out-extepg-classification-scopes',
    title: 'External EPG (l3extInstP) Classification vs Route Control (External Subnets vs Export/Import/Shared) & LPM Rule',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Eliminate the #1 ACI L3Out misconception by separating l3extSubnet security classification (import-security) from routing scopes (export-rtctrl, import-rtctrl, shared-rtctrl, shared-security) and Longest Prefix Match (LPM) precedence.',
    tags: ['l3extInstP', 'l3extSubnet', 'import-security', 'LPM', 'External EPG', 'Scope Flags'],
    overview: 'The most misunderstood screen in Cisco APIC is the **External EPG (`l3extInstP`) Subnet Scope** checkbox matrix (`l3extSubnet`). Engineers routinely assume adding `172.16.0.0/12` under `EXTEPG-CORP-WAN` automatically accepts or advertises BGP routes—or conversely assume `0.0.0.0/0` in `External Subnets for External EPG` is merely a routing wildcard. In reality, **External EPG classification is strictly a data-plane security tagging (`pcTag`/`sclass`) mechanism, completely separate from RIB route control**. Furthermore, ACI evaluates `import-security` prefixes across **all External EPGs inside a VRF using Longest Prefix Match (LPM)**—meaning a `/24` or `/12` on one External EPG overrides `0.0.0.0/0` on another External EPG regardless of which L3Out received the packet.',
    keyConcepts: [
      { term: '`import-security` (External Subnets for External EPG) != Routing', detail: 'Checking **External Subnets for the External EPG** (`import-security`) programs hardware TCAM prefix-to-`pcTag` entries (`actrlPfxEntry`) so Border and Compute leaves classify external source/destination IPs into `EXTEPG-CORP-WAN` for contract evaluation (`CON-WAN-TO-WEB`). It NEVER causes a prefix to be advertised to `WAN-RTR-01` and NEVER filters inbound BGP/OSPF routes!' },
      { term: '`import-rtctrl` & `export-rtctrl` Route Control Scopes', detail: '**Export Route Control (`export-rtctrl`)** permits internal BD or transit routes to be advertised out of the L3Out (in conjunction with BD `fvRsBDToOut` or transit policy). **Import Route Control (`import-rtctrl`)** filters which received BGP/OSPF prefixes enter the VRF RIB—**only when `Import Route Control Enforcement` is explicitly enabled on `l3extOut`** (disabled by default, meaning BGP/OSPF imports all accepted prefixes without needing `import-rtctrl` entries).' },
      { term: '`shared-rtctrl` & `shared-security` for Cross-VRF Shared L3Out', detail: 'When `L3OUT-SHARED-CORE` in `VRF-SHARED` must serve `VRF-PROD` and `VRF-DEV`, **`shared-rtctrl`** leaks the external route into consumer VRFs, while **`shared-security`** exports the `l3extInstP` prefix-to-`pcTag` mapping into those consumer VRFs so global contracts can permit traffic.' },
      { term: 'VRF-Wide Longest Prefix Match (LPM) Rule & Overlap Trap', detail: 'Inside `VRF-PROD`, if `EXTEPG-INTERNET` has `0.0.0.0/0` (`import-security`) and `EXTEPG-CORP-WAN` has `172.16.0.0/12` (`import-security`), a packet from `172.16.50.10` classifies as `EXTEPG-CORP-WAN` (`/12` > `/0`) even if it entered via the Internet L3Out! Additionally, two External EPGs in the same VRF **cannot** hold identical `import-security` prefixes (e.g., two `0.0.0.0/0` External EPGs in `VRF-PROD`), or APIC raises an overlap conflict fault.' }
    ],
    architectureDetails: [
      {
        term: 'Six-Stage Pipeline: Route Control vs Security Classification',
        title: 'Six-Stage Pipeline: Route Control vs Security Classification',
        detail: 'How `172.16.50.10` -> `EPG-WEB` (`10.101.1.10`) traverses `VRF-PROD`:\n```\n1. Route Advertisement : WAN-RTR-01 sends 172.16.0.0/12 via eBGP\n2. Route Acceptance    : Node 115 BGP inbound route-map / Import Route Control checks prefix\n3. Route Installation  : 172.16.0.0/12 enters VRF-PROD RIB -> Spine RR -> Node 111 RIB\n4. ExtEPG Classification: LPM matches 172.16.0.0/12 (import-security) -> EXTEPG-CORP-WAN pcTag\n5. Security Policy     : TCAM checks zoning-rule (EXTEPG-CORP-WAN pcTag -> EPG-WEB pcTag, TCP/443)\n6. Forwarding          : L3 rewrite + iVXLAN encap to Node 111 TEP -> EPG-WEB endpoint\n```'
      },
      {
        term: 'Scope Flags Reference (`l3extSubnet.scope`)',
        title: 'Scope Flags Reference (`l3extSubnet.scope`)',
        detail: 'In APIC `l3extSubnet`, `scope` is a comma-separated bitmask: `import-security` (always needed for contract classification), `export-rtctrl` (outbound advertisement control), `import-rtctrl` (inbound RIB filter when `rtctrlEnforce: import` is enabled), `shared-rtctrl` (inter-VRF route leak), `shared-security` (inter-VRF `pcTag` propagation), plus `aggregate-export`, `aggregate-import`, and `aggregate-shared` to apply `0.0.0.0/0` as a wildcard route-control aggregate.'
      },
      {
        term: 'Preconditions & Operational Risk Warning',
        title: 'Preconditions & Operational Risk Warning',
        detail: 'Preconditions: Inventory every external CIDR requiring distinct contract permissions in `VRF-PROD` before placing `0.0.0.0/0` (`import-security`) on any External EPG. Operational Risk: Adding `0.0.0.0/0` (`import-security`) to `EXTEPG-CORP-WAN` as a quick troubleshooting shortcut bypasses intended perimeter segmentation by sweeping Internet, partner, and management prefixes into `CON-WAN-TO-WEB`—and blocks creating a second `0.0.0.0/0` `import-security` External EPG anywhere else in `VRF-PROD`.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: Never delete an active `import-security` CIDR (`172.16.0.0/12`) without first confirming whether a `0.0.0.0/0` catch-all External EPG exists and what contracts it holds. To safely narrow an overly broad `0.0.0.0/0` External EPG, create the specific `172.16.0.0/12` `l3extInstP` and bind `CON-WAN-TO-WEB` first; LPM will seamlessly shift `172.16.0.0/12` classification to the new External EPG, after which the `0.0.0.0/0` contracts can be tightened or removed.'
      }
    ],
    cliConfigs: [
      {
        title: 'Inspect External EPG Subnets, Scope Flags, and Enforce-Import Setting on APIC (Simulated evidence)',
        label: 'Inspect External EPG Subnets, Scope Flags, and Enforce-Import Setting on APIC (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
! Check L3Out route-control enforcement mode and External EPG subnet scopes
moquery -c l3extOut -f 'l3ext.Out.name=="L3OUT-WAN-BGP"' | grep -E "dn|enforceRtctrl"
moquery -c l3extInstP -f 'l3ext.InstP.dn*"L3OUT-WAN-BGP"'
moquery -c l3extSubnet -f 'l3ext.Subnet.dn*"EXTEPG-CORP-WAN"'`
      },
      {
        title: 'Verify Hardware Prefix-to-pcTag Programming and Zoning Rules on Border Leaf ALPHA-BL-105 (Simulated evidence)',
        label: 'Verify Hardware Prefix-to-pcTag Programming and Zoning Rules on Border Leaf ALPHA-BL-105 (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
! Verify hardware External EPG classification (pcTag) and TCAM rules on Node 115
show system internal actrl prefix vrf TEN-PRODUCTION:VRF-PROD
show zoning-rule scope 2818049
show bgp ipv4 unicast 172.16.0.0/12 vrf TEN-PRODUCTION:VRF-PROD`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `moquery` shows `EXTEPG-CORP-WAN` holding `172.16.0.0/12` with `scope: import-security` (and `L3OUT-WAN-BGP` `enforceRtctrl: export`). On `ALPHA-BL-105`, `show system internal actrl prefix` maps `172.16.0.0/12` to `EXTEPG-CORP-WAN` `pcTag` (`49154`), and `show zoning-rule` confirms a `permit` entry from `49154` to `EPG-WEB` `pcTag` for `TCP/443`.',
    comparisonTable: {
      title: 'ACI `l3extSubnet` Scope Flags Functional Separation',
      headers: ['Scope Flag', 'APIC UI Label', 'Plane Affected', 'Requires Extra Config?'],
      rows: [
        ['`import-security`', 'External Subnets for the External EPG', 'Security Classification (`pcTag` via LPM)', 'Yes: Contract (`vzBrCP`) on `l3extInstP`'],
        ['`export-rtctrl`', 'Export Route Control Subnet', 'Outbound Route Advertisement', 'BD `public` + `fvRsBDToOut` (or transit export)'],
        ['`import-rtctrl`', 'Import Route Control Subnet', 'Inbound Route Acceptance -> VRF RIB', 'Yes: Enable `Import Route Control Enforcement` on `l3extOut`'],
        ['`shared-rtctrl`', 'Shared Route Control Subnet', 'Inter-VRF RIB Route Leaking', 'Yes: Cross-VRF Contract (`global` / `tenant` scope)'],
        ['`shared-security`', 'Shared Security Import Subnet', 'Inter-VRF `pcTag` TCAM Classification', 'Yes: Cross-VRF Contract + `shared-rtctrl`']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Engineer adds 172.16.0.0/12 with import-rtctrl to EXTEPG-CORP-WAN expecting to block 192.168.0.0/16 from WAN-RTR-01, but 192.168.0.0/16 still enters VRF-PROD RIB',
        causes: [
          '`L3OUT-WAN-BGP` has `enforceRtctrl` set to `export` only (the ACI default), so `import-rtctrl` entries are ignored by BGP inbound route filtering.',
          'Without `Import Route Control Enforcement` (`import`) enabled on the L3Out, all BGP prefixes accepted by the protocol enter `VRF-PROD` RIB.'
        ],
        resolution: [
          'Enable `Import Route Control Enforcement` (`enforceRtctrl: export,import`) on `L3OUT-WAN-BGP` (or attach an explicit Import Route Map), ensuring all required valid WAN prefixes are covered by `import-rtctrl` before committing.',
          'Verify `show ip route vrf TEN-PRODUCTION:VRF-PROD` on `Node 115` drops `192.168.0.0/16` while retaining `172.16.0.0/12`.'
        ]
      },
      {
        symptom: 'Traffic from 172.16.50.10 (arriving over a second Internet L3Out) unexpectedly matches CON-WAN-TO-WEB instead of being dropped by EXTEPG-INTERNET',
        causes: [
          'External EPG `import-security` classification is evaluated **per VRF** using Longest Prefix Match (`LPM`), not strictly per L3Out ingress interface.',
          'Because `172.16.0.0/12` on `EXTEPG-CORP-WAN` is more specific than `0.0.0.0/0` on `EXTEPG-INTERNET`, `Node 115` assigns `EXTEPG-CORP-WAN` `pcTag` regardless of which L3Out link received the packet.'
        ],
        resolution: [
          'Deploy uRPF/ingress ACLs on the perimeter Internet firewall (`FW-ALPHA-HA`) to spoof-drop RFC 1918 (`172.16.0.0/12`) arriving from untrusted WAN/Internet paths.',
          'Review all `l3extSubnet` `import-security` entries across `VRF-PROD` to ensure `LPM` classification aligns with routing ingress boundaries.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Testing Longest Prefix Match (`LPM`) & Scope Separation on `EXTEPG-CORP-WAN`',
      objectives: [
        'Observe `actrlPfxEntry` `pcTag` assignment changes when comparing `0.0.0.0/0` vs `172.16.0.0/12` under `import-security`.',
        'Verify that `import-security` never changes `show ip route vrf` while `import-rtctrl` only filters when `enforceRtctrl` includes `import`.'
      ],
      steps: [
        'Inspect `l3extSubnet` scopes on `EXTEPG-CORP-WAN` via `moquery` and verify `172.16.0.0/12` maps to `EXTEPG-CORP-WAN` `pcTag` using `show system internal actrl prefix`.',
        'Observe `show ip route vrf TEN-PRODUCTION:VRF-PROD` before and after toggling `enforceRtctrl` with `import-rtctrl` scoped to `172.16.0.0/12`.',
        'Confirm `CON-WAN-TO-WEB` (`TCP/443`) still permits `172.16.50.10` -> `EPG-WEB` while non-443 ports hit TCAM implicit drop.'
      ]
    },
    interviewQA: [
      {
        q: 'If you delete 172.16.0.0/12 from EXTEPG-CORP-WAN (import-security), will ALPHA-BL-105 remove 172.16.0.0/12 from its BGP routing table?',
        a: 'B1-B2: No, deleting `import-security` only stops ACI from classifying `172.16.0.0/12` into `EXTEPG-CORP-WAN` for security contracts; the route stays in the VRF routing table. Senior Detail: `import-security` controls TCAM `pcTag` assignment (`actrlPfxEntry`), whereas BGP RIB acceptance is governed by protocol peering and `import-rtctrl` (when `enforceRtctrl: import` is active). Removing `import-security` causes packets to fall back to a `0.0.0.0/0` External EPG if one exists—or drop with unknown/unclassified `pcTag` (`15`/`0`)—while `show ip route vrf TEN-PRODUCTION:VRF-PROD` still displays `172.16.0.0/12`. Follow-up: Where does contract enforcement happen for inbound L3Out traffic? On the Border Leaf ingress pipeline if the destination EPG `pcTag` is known (`policy-cam`), or on the Compute Leaf egress if Border Leaf lacked the endpoint `pcTag`.',
        difficulty: 'Foundation'
      },
      {
        q: 'Why can you not put 0.0.0.0/0 with import-security in two different External EPGs inside VRF-PROD?',
        a: 'B1-B2: Because External EPG classification uses a single VRF-wide prefix-to-tag lookup table, having two `0.0.0.0/0` security entries creates an ambiguous tie that APIC rejects. Senior Detail: Hardware TCAM maps an external IPv4 prefix inside `VRF-PROD` deterministically to one `pcTag`/`sclass` via Longest Prefix Match (`LPM`). If `L3OUT-WAN-BGP` and `L3OUT-INET` inside `VRF-PROD` both claim `0.0.0.0/0` (`import-security`), `policyMgr` raises an overlapping subnet fault (`F1426`) because the leaf ASIC cannot assign two different `pcTag` values to the same `/0` prefix. Follow-up: How do you separate security policy for two external peers that both need default access in one VRF? Either isolate their VRFs, or assign distinct specific CIDRs (`172.16.0.0/12` vs `0.0.0.0/0`) so LPM separates them cleanly.',
        difficulty: 'Intermediate'
      },
      {
        q: 'What is the purpose of checking both `export-rtctrl` and `import-security` on the same prefix inside `l3extSubnet`?',
        a: 'B1-B2: One checkbox (`import-security`) tags traffic for security contracts, while the other (`export-rtctrl`) controls whether that prefix can be advertised out of the L3Out. Senior Detail: Normally internal BD subnets (`10.101.1.0/24`) are advertised via `fvBD` (`public`) + `fvRsBDToOut`, so `export-rtctrl` on `l3extInstP` is used primarily for **transit routing** (advertising routes learned from L3Out-A out L3Out-B) or explicit export route-maps. Checking `import-security` on an internal BD subnet (`10.101.1.0/24`) inside an External EPG is actually dangerous if those packets ever arrive externally (spoofing) or overlap with internal EPG `pcTag` assumptions. Follow-up: What does `aggregate-export` add to `export-rtctrl`? It allows `0.0.0.0/0` to act as a wildcard export permit for all eligible subnets rather than matching only the literal default route.',
        difficulty: 'Senior'
      },
      {
        q: 'An engineer configures `172.16.0.0/12` with `import-security` on `EXTEPG-CORP-WAN` under `L3OUT-WAN-BGP`, but places `0.0.0.0/0` with `import-security` on `EXTEPG-INET` under a second L3Out in `VRF-PROD`. How does ACI behave if WAN-RTR-01 is down and `172.16.50.10` enters via `L3OUT-INET`?',
        a: 'B1-B2: Because ACI applies Longest Prefix Match across the whole VRF regardless of ingress interface, `172.16.50.10` arriving on the Internet L3Out still gets tagged as `EXTEPG-CORP-WAN` and allowed through `CON-WAN-TO-WEB`! Senior Detail: This cross-L3Out LPM behavior is a classic enterprise security oversight in single-VRF dual-L3Out designs. Even though packets physically enter `L3OUT-INET`, the `VRF-PROD` hardware LPM table matches `/12` (`EXTEPG-CORP-WAN`) over `/0` (`EXTEPG-INET`), bypassing intended perimeter isolation unless `FW-ALPHA-HA` enforces anti-spoofing/zone filtering upstream or `L3OUT-INET` sits in a separate DMZ VRF. Follow-up: Does enabling `vzAny` or `Preferred Group` change LPM? No—LPM still picks `EXTEPG-CORP-WAN` `pcTag`, which could even grant unintended Preferred Group access if enabled.',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Cisco APIC Layer 3 Networking Configuration Guide, Release 6.0(x)', url: REFS.apicL3Config60 },
      { label: 'Cisco APIC Security Configuration Guide, Release 6.0(x)', url: REFS.apicSecurity60 }
    ]
  });

  // =========================================================================
  // 4. aci5d3-l3out-static-routes-bfd-failover
  // =========================================================================
  addTopic(cisco, CAT, SUB_L3OUT, {
    id: 'aci5d3-l3out-static-routes-bfd-failover',
    title: 'L3Out Static Routes, IP SLA / BFD Next-Hop Tracking, ECMP & Dual Border Leaf Symmetry',
    level: 'Intermediate',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Engineer deterministic static L3Out failover across ALPHA-BL-105/106 using Bidirectional Forwarding Detection (BFD), IP SLA next-hop tracking, administrative preference tuning, and symmetric ECMP.',
    tags: ['Static Routes', 'BFD', 'IP SLA', 'Next-Hop Tracking', 'ECMP', 'Failover'],
    overview: 'Static L3Out routes are common when peering `ALPHA-BL-105/106` with stateful firewalls (`FW-ALPHA-HA`) or branch appliances that do not speak BGP/OSPF. However, a naive static route on an L3Out remains installed in the VRF RIB as long as the local Border Leaf interface stays link-up—creating a silent blackhole if an intermediate L2 switch fails or the firewall data plane freezes while physical optics remain `up/up`. To achieve sub-second deterministic failover on static L3Outs, ACI engineers combine **Static Route Next-Hop Tracking (`ip sla` / `Track List`)** or **Static Route BFD** (`bfdIfP` + `nexthop` BFD tracking) while balancing **ECMP preference** across `Node 115` and `Node 116` to avoid asymmetric traffic drops.',
    keyConcepts: [
      { term: 'Blackhole Risk of Unmonitored Static Routes (`ipRouteP`)', detail: 'In `l3extLNodeP`, a static route (`ipRouteP` -> `ipNexthopP`) only withdraws when the local Border Leaf interface (`Eth1/47` or SVI) goes down. If `FW-ALPHA-HA` hangs or an upstream media converter fails downstream of an intermediate switch, `ALPHA-BL-105` continues advertising the static route into Spine MP-BGP, blackholing `VRF-PROD` traffic.' },
      { term: 'IP SLA & Object Tracking (`fvTrackList` / `fvTrackMember`)', detail: 'APIC supports **IP SLA Monitoring Policies** (`icmp` or `tcp` probes sourced from the Border Leaf L3Out interface toward `FW-ALPHA-HA` `10.10.250.10`) attached to `ipNexthopP` via a Track List (`all` or `percentage`). If probes fail (`detect-multiplier`), `Node 115` withdraws that next-hop from the RIB and updates Spine MP-BGP.' },
      { term: 'Static BFD Next-Hop Tracking vs Release/Topology Caveats', detail: 'When the peer supports **BFD** (RFC 5880), attaching a BFD Interface Policy (`bfdIfPol`, e.g., `50 ms x 3 = 150 ms` detection) to `l3extLIfP` and enabling BFD on `ipNexthopP` gives sub-second failover—**provided the link is `l3-port` or `sub-interface` (or non-vPC `ext-svi` on supported APIC releases)**; BFD over vPC `ext-svi` is subject to release-dependent restrictions and must use IP SLA instead when unsupported.' },
      { term: 'ECMP Symmetry & Administrative Preference (`pref`)', detail: 'With `ipNexthopP` configured identically (`pref: 1`) on `ALPHA-BL-105` and `ALPHA-BL-106`, compute leaves ECMP-hash outbound flows across both Border Leaves. For active/standby stateful firewalls (`FW-ALPHA-HA`), configure `pref: 1` on the primary path and `pref: 10` on the backup path (or point both Border Leaves to the active VIP `10.10.250.10`) to preserve stateful symmetry.' }
    ],
    architectureDetails: [
      {
        term: 'Static L3Out Failover Architecture: IP SLA vs BFD Tracking',
        title: 'Static L3Out Failover Architecture: IP SLA vs BFD Tracking',
        detail: 'Deterministic Static Next-Hop Tracking on `ALPHA-BL-105/106`:\n```\n[ALPHA-LEAF-101..104] ==(MP-BGP ECMP / Active-Backup)==> [ALPHA-BL-105 (Node 115)] --(BFD 150ms / IP SLA)--> [FW-ALPHA-HA Active VIP: 10.10.250.10]\n                                                        [ALPHA-BL-106 (Node 116)] --(Track Backup pref=10)--> [FW-ALPHA-HA Standby / Peer]\n* If FW-ALPHA-HA probe fails on Node 115 -> ipNexthopP withdraws -> Spine MP-BGP shifts to Node 116.\n```'
      },
      {
        term: 'Route Control Note: Static Routes & Export vs Internal Reachability',
        title: 'Route Control Note: Static Routes & Export vs Internal Reachability',
        detail: 'Static routes defined under `l3extRsNodeL3OutAtt` automatically enter `VRF-PROD` RIB on that Border Leaf and redistribute into Spine MP-BGP (no `import-rtctrl` needed unless Import Route Control Enforcement is enabled). Remember our six-stage rule: installing `0.0.0.0/0` as a static route only satisfies **Route Installation**; an External EPG (`l3extInstP` with `import-security`) and a contract (`vzBrCP`) remain mandatory for **Security Policy**.'
      },
      {
        term: 'Preconditions & Operational Risk Warning',
        title: 'Preconditions & Operational Risk Warning',
        detail: 'Preconditions: Confirm whether `FW-ALPHA-HA` answers ICMP/TCP IP SLA probes from both `Node 115` and `Node 116` source IPs and verify BFD hardware support for the chosen `ifInstT` (`l3-port`/`sub-interface` vs `ext-svi` vPC). Operational Risk: Setting aggressive IP SLA timers (e.g. `1s` frequency with `1` retry) or un-dampened BFD during firewall HA failover causes rapid MP-BGP route oscillation across `ALPHA-SPINE-101/102` and triggers CPU/control-plane churn.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: If IP SLA probes falsely mark a healthy next-hop down due to firewall rate-limiting (`CoPP` ICMP drop), detach the `Track List` (`ipRsNexthopRouteTrack`) from `ipNexthopP` on APIC while preserving the static route itself, immediately restoring RIB installation on `Node 115/116` without deleting static prefixes.'
      }
    ],
    cliConfigs: [
      {
        title: 'Verify Static Route, Next-Hop Track, and BFD Policies on APIC (Simulated evidence)',
        label: 'Verify Static Route, Next-Hop Track, and BFD Policies on APIC (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
! Inspect static routes, next-hops, IP SLA tracking, and BFD policies under L3OUT-FW-STATIC
moquery -c ipRouteP -f 'ip.RouteP.dn*"L3OUT-FW-STATIC"'
moquery -c ipNexthopP -f 'ip.NexthopP.dn*"L3OUT-FW-STATIC"'
moquery -c fvTrackList
moquery -c bfdIfPol`
      },
      {
        title: 'Verify Static Route State, IP SLA Track Status, and BFD Neighbors on ALPHA-BL-105 (Simulated evidence)',
        label: 'Verify Static Route State, IP SLA Track Status, and BFD Neighbors on ALPHA-BL-105 (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
! Inspect static RIB entries, IP SLA track state, and BFD sessions on Node 115
show ip route static vrf TEN-PRODUCTION:VRF-PROD
show track
show ip sla statistics
show bfd neighbors vrf TEN-PRODUCTION:VRF-PROD`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `moquery` confirms static route `0.0.0.0/0` via `10.10.250.10` linked to `fvTrackList` and `bfdIfPol` (`minTx: 50000us`, `minRx: 50000us`, `multiplier: 3`). On `ALPHA-BL-105`, `show track` reports `Reachability is Up`, `show bfd neighbors` shows `Up` for `10.10.250.10`, and `show ip route static` displays `0.0.0.0/0` installed with preference `1`.',
    comparisonTable: {
      title: 'Static L3Out Failure Detection Mechanisms Compared',
      headers: ['Mechanism', 'Detection Speed', 'Detects Downstream Hang?', 'ACI Interface Support', 'Best Use Case'],
      rows: [
        ['Interface Link-State Only', 'Sub-ms (local physical loss)', 'No (fails behind L2 switch/VIP)', 'All (`l3-port`, `sub-int`, `ext-svi`)', 'Direct point-to-point fiber only (not recommended alone)'],
        ['IP SLA + Track List', 'Seconds (`2–10 s` typical)', 'Yes (end-to-end ICMP/TCP probe)', 'All (`l3-port`, `sub-int`, `ext-svi`)', 'Firewalls (`FW-ALPHA-HA`) or vPC SVI without BFD'],
        ['Static Route BFD', 'Sub-second (`150–300 ms`)', 'Yes (peer BFD state)', '`l3-port` / `sub-int` (vPC SVI caveated)', 'Routers/firewalls supporting BFD on routed links']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Static default route 0.0.0.0/0 disappears from Node 115 VRF-PROD RIB even though FW-ALPHA-HA VIP 10.10.250.10 responds to manual ping',
        causes: [
          'The `fvTrackList` / IP SLA monitor uses TCP port probe or wrong source IP/frequency blocked by `FW-ALPHA-HA` management ACL.',
          'Static BFD was enabled on `ipNexthopP` over a vPC `ext-svi` or toward a firewall that has BFD disabled, keeping BFD `Down` and suppressing the route.'
        ],
        resolution: [
          'Run `show track` and `show bfd neighbors vrf TEN-PRODUCTION:VRF-PROD` on `Node 115` to identify which tracker (`SLA` vs `BFD`) forced the next-hop down.',
          'Align `FW-ALPHA-HA` BFD/ICMP responder policy or detach unsupported BFD from vPC `ext-svi` in favor of ICMP IP SLA tracking.'
        ]
      },
      {
        symptom: 'Symmetric return traffic fails intermittently when dual Border Leaves ALPHA-BL-105 and ALPHA-BL-106 both advertise 0.0.0.0/0 with identical preference 1',
        causes: [
          'Compute leaves ECMP-load-balance outbound packets across `Node 115` and `Node 116` toward separate firewall interfaces, causing asymmetric state drops on `FW-ALPHA-HA`.',
          'Neither Border Leaf has an asymmetric preference (`pref: 1` vs `pref: 10`) or shared active VIP forwarding path.'
        ],
        resolution: [
          'Assign primary/backup `pref` (`1` on `Node 115` and `10` on `Node 116`) or point both Border Leaves over `ext-svi` to the active HA cluster VIP `10.10.250.10`.',
          'Verify `show bgp vpnv4 unicast 0.0.0.0/0` on `Node 111` selects a single deterministic Border Leaf path when active/standby is required.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Configuring IP SLA Tracked Static Failover Between ALPHA-BL-105 and ALPHA-BL-106',
      objectives: [
        'Attach an IP SLA ICMP tracker (`fvTrackList`) to `ipNexthopP` (`10.10.250.10`) on `Node 115` (`pref: 1`) with backup `Node 116` (`pref: 10`).',
        'Verify Spine MP-BGP withdraws `Node 115` static `0.0.0.0/0` within seconds when the IP SLA target stops responding.'
      ],
      steps: [
        'Inspect `ipRouteP` and `ipNexthopP` via `moquery` on `APIC-ALPHA-01` and confirm `fvTrackList` association.',
        'Check `show track` and `show ip route static vrf TEN-PRODUCTION:VRF-PROD` on both `Node 115` and `Node 116`.',
        'Simulate probe loss on `10.10.250.10` from `Node 115` and observe `Node 111` RIB shifting `0.0.0.0/0` next-hop TEP to `Node 116`.'
      ]
    },
    interviewQA: [
      {
        q: 'Why is an untracked static route on an ACI L3Out dangerous when connecting to an active/standby firewall cluster behind an L2 switch?',
        a: 'B1-B2: Because the Border Leaf link to the switch stays up even if the firewall fails, ACI keeps advertising the dead static route to all compute leaves. Senior Detail: On `ALPHA-BL-105`, an untracked `ipRouteP` only clears when the local `Eth1/47` or SVI interface drops. If `FW-ALPHA-HA` freezes or loses upstream connectivity behind an aggregation switch, `Node 115` continues originating `0.0.0.0/0` into Spine MP-BGP, blackholing traffic. Attaching IP SLA (`fvTrackList`) or BFD tracking forces `Node 115` to withdraw the static route upon peer health loss. Follow-up: Does `Node 115` keep the static route in the local RIB if `track` goes `Down`? No, it immediately removes it and withdraws the MP-BGP VPNv4 advertisement.',
        difficulty: 'Foundation'
      },
      {
        q: 'How does administrative preference (`pref`) on `ipNexthopP` interact with ECMP on compute leaves in ACI?',
        a: 'B1-B2: Matching preference values across two Border Leaves tell compute leaves to ECMP-balance traffic across both; different preference values select the lower-number Border Leaf as primary. Senior Detail: When `Node 115` and `Node 116` both originate `0.0.0.0/0` with `pref: 1` (which maps into BGP weight/local-pref or MED/origin attributes depending on fabric config, typically equal cost in MP-BGP VPNv4), `Node 111` installs two equal-cost VXLAN paths. Raising `pref` to `10` on `Node 116` makes `Node 115` strictly preferred across the fabric, turning `Node 116` into a hot-standby backup. Follow-up: What happens if you set `pref: 1` on `Node 115` and `pref: 220` when eBGP is also running? eBGP (admin distance `20`) beats static routes with `pref > 20`, creating a floating static backup.',
        difficulty: 'Intermediate'
      },
      {
        q: 'When should an engineer pick IP SLA tracking over Static BFD on an ACI L3Out?',
        a: 'B1-B2: Pick IP SLA when the external device does not support BFD or when running over a vPC SVI where BFD has hardware or release caveats. Senior Detail: BFD provides `150 ms` failure detection on routed `l3-port` and `sub-interface` links, but many firewalls disable BFD in HA active/standby virtual-MAC deployments, and BFD over vPC `ext-svi` carries release-qualified restrictions in NX-OS ACI Mode. IP SLA probes (`icmp`/`tcp` via `fvTrackList`) work across any L3Out interface type and test true reachability to a downstream VIP (`10.10.250.10`), at the cost of slower `2–10 s` convergence. Follow-up: Can IP SLA probes overload a firewall? Yes, if timers are sub-second or blocked by firewall control-plane policing (`CoPP`).',
        difficulty: 'Senior'
      },
      {
        q: 'If a static route `172.16.0.0/12` is installed via `L3OUT-FW-STATIC`, why might `EPG-WEB` still fail to reach `172.16.50.10`?',
        a: 'B1-B2: Installing a static route only satisfies routing; traffic still needs a matching External EPG (`import-security`), a permitting contract, and a return route from the external firewall back to `10.101.1.0/24`. Senior Detail: This illustrates the separation between **Route Installation**, **External EPG Classification**, **Security Policy**, and **Forwarding**. Even with `172.16.0.0/12` in `Node 111` RIB, `VRF-PROD` (`enforced`) drops packets unless `EXTEPG-FW-WAN` covers `172.16.0.0/12` (`import-security`), `CON-WAN-TO-WEB` binds consumer/provider roles, and `BD-WEB-101` (`public` + `fvRsBDToOut`) or a static route on `FW-ALPHA-HA` routes `10.101.1.0/24` back to ACI. Follow-up: Which CLI command on `Node 115` proves whether the drop is routing vs TCAM contract? Compare `show ip route vrf TEN-PRODUCTION:VRF-PROD` against `show zoning-rule` and `show system internal actrl prefix`.',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Cisco APIC Layer 3 Networking Configuration Guide, Release 6.0(x)', url: REFS.apicL3Config60 },
      { label: 'Cisco APIC Troubleshooting Guide, Release 6.0(x)', url: REFS.aciTroubleshoot60 }
    ]
  });

  // =========================================================================
  // 5. aci5d3-l3out-ospf-external-routing
  // =========================================================================
  addTopic(cisco, CAT, SUB_L3OUT, {
    id: 'aci5d3-l3out-ospf-external-routing',
    title: 'L3Out OSPF Area Types (Regular, Stub, NSSA Type-7/5), LSA Redistribution & Area-ID Mismatches',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Engineer OSPF external peering on ALPHA-BL-105/106 across Regular, Stub, and NSSA areas, tracing how ACI Border Leaves translate MP-BGP VPNv4 prefixes into Type-5/Type-7 LSAs and avoid area-ID, MTU, and ABR loop traps.',
    tags: ['OSPF', 'NSSA', 'Type-5 LSA', 'Type-7 LSA', 'Area-ID', 'L3Out'],
    overview: 'When connecting EuroForge ACI `VRF-PROD` to legacy Catalyst 9500 core routers via **OSPF**, Border Leaves `ALPHA-BL-105/106` act as **ASBRs** (redistributing internal BD subnets and MP-BGP routes into OSPF) rather than pure intra-area routers. Choosing between **Regular (`Area 0` or non-backbone)**, **Stub**, and **Not-So-Stubby Area (`NSSA`)** dictates which LSAs (`Type-5` vs `Type-7`) ACI generates and whether external routers can inject default routes or external prefixes back into ACI. Because OSPF requires strict interface parity (`Area ID`, `Area Type`, `MTU`, `Hello/Dead` timers, and `Network Type` `p2p` vs `broadcast`), small mismatches stall adjacencies in `EXSTART` or `INIT`—or worse, cause `Type-7` to `Type-5` translation loops across dual Border Leaves.',
    keyConcepts: [
      { term: 'OSPF Area Types (`Regular`, `Stub`, `NSSA`) in ACI `ospfExtP`', detail: 'In APIC `ospfExtP` (on `l3extOut`), **Regular Area** (`0.0.0.0` or non-zero) allows ACI Border Leaves to advertise internal BD subnets (`BD-WEB-101`) as **Type-5 External LSAs**. **Stub / Totally Stubby** blocks Type-5 LSAs, meaning ACI Border Leaves **cannot advertise internal BD subnets** into a Stub area! **NSSA** solves this by permitting ACI to advertise BD subnets as **Type-7 LSAs**, which the external ABR translates to Type-5 toward Area 0.' },
      { term: 'Two-Way Redistribution & Fabric MP-BGP Interaction', detail: 'Border Leaves `Node 115/116` redistribute OSPF-learned external routes into **MP-BGP VPNv4** for compute leaves (`Node 111..114`), and redistribute internal `BD` subnets (`public` + `fvRsBDToOut`) from fabric BGP/direct into OSPF LSAs. Always verify OSPF **route-tag** or default loop-prevention tags when two Border Leaves share an OSPF broadcast/NSSA segment.' },
      { term: 'Interface Policy Parity: `p2p` vs `broadcast`, `MTU`, & `Area Type`', detail: 'An ACI `ospfIfPol` defaults to `Network Type: broadcast` (requiring DR/BDR election) unless explicitly set to **`Point-to-Point` (`p2p`)** on `l3-port` or `sub-interface` WAN links (`Eth1/47.3901`). Furthermore, if `IPG-L3OUT-WAN` sets `MTU 9000` while the Catalyst 9500 interface uses `MTU 1500` (without `mtu-ignore`), OSPF stalls permanently in `EXSTART/EXCHANGE`.' },
      { term: 'Area-ID Format & NSSA `Type-7/Type-5` Translation Caveats', detail: 'APIC accepts Area IDs in dotted-decimal (`0.0.0.10`) or integer (`10`) form, which must match the external peer area type (`NSSA` flag set on BOTH sides). In NSSA designs with two external ABRs, the higher Router ID translates Type-7 to Type-5; ensure ACI Border Leaves are NOT accidentally acting as competing ABRs across different areas on the same L3Out.' }
    ],
    architectureDetails: [
      {
        term: 'ACI Border Leaf OSPF LSA Flow: Regular vs NSSA Area',
        title: 'ACI Border Leaf OSPF LSA Flow: Regular vs NSSA Area',
        detail: 'OSPF Redistribution Pipeline on `ALPHA-BL-105/106`:\n```\n[BD-WEB-101: 10.101.1.0/24] --(public + fvRsBDToOut)--> [ALPHA-BL-105 (ASBR)]\n   |-- If Area Type = Regular : Advertises 10.101.1.0/24 as Type-5 External LSA\n   |-- If Area Type = NSSA    : Advertises 10.101.1.0/24 as Type-7 NSSA LSA --> [Core ABR] -> Type-5\n   |-- If Area Type = Stub    : Type-5 blocked! Core routers NEVER learn 10.101.1.0/24!\n```'
      },
      {
        term: 'OSPF Graceful Restart, BFD & Cost Tuning (`ospfIfPol`)',
        title: 'OSPF Graceful Restart, BFD & Cost Tuning (`ospfIfPol`)',
        detail: 'Configure `ospfIfPol` with `Point-to-Point` on `sub-interface` links to eliminate DR/BDR wait times, enable `BFD` for sub-second link failure detection (on `l3-port`/`sub-interface`), and leave **Passive** disabled (`passive` unchecked) on active peer interfaces while enabling `passive` on loopback/unused SVIs. Match OSPF `reference-bandwidth` (`ospfCtxPol`) if manipulating costs.'
      },
      {
        term: 'Preconditions & Operational Risk Warning',
        title: 'Preconditions & Operational Risk Warning',
        detail: 'Preconditions: Confirm identical OSPF `Area ID`, `Area Type` (`Regular` vs `Stub` vs `NSSA`), `Authentication` (MD5/SHA key IDs), `Hello/Dead` timers, and `MTU` (`9000` vs `1500`) on `ALPHA-BL-105/106` and peer core routers. Operational Risk: Placing an ACI L3Out into a **Stub** area prevents `Node 115/116` from advertising internal BD subnets (`Type-5` prohibited), breaking inbound return paths from the corporate core.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: Before altering OSPF `Area Type` or `Network Type` (`broadcast` -> `p2p`), stage the new `ospfIfPol` on the standby/secondary Border Leaf (`Node 116`) or raise OSPF interface `cost` (`65535`) on `Node 115` to drain traffic gracefully to `Node 116`. Reverting `ospfExtP` area type restores the prior LSA behavior within one SPF cycle.'
      }
    ],
    cliConfigs: [
      {
        title: 'Inspect OSPF External Policy, Area Configuration, and Interface Policy on APIC (Simulated evidence)',
        label: 'Inspect OSPF External Policy, Area Configuration, and Interface Policy on APIC (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
! Verify ospfExtP (Area ID, Area Type) and ospfIfPol on APIC-ALPHA-01
moquery -c ospfExtP -f 'ospf.ExtP.dn*"L3OUT-CORE-OSPF"'
moquery -c ospfIfP -f 'ospf.IfP.dn*"L3OUT-CORE-OSPF"'
moquery -c ospfIfPol`
      },
      {
        title: 'Verify OSPF Neighbors, Database LSAs (Type-5/Type-7), and VRF RIB on ALPHA-BL-105 (Simulated evidence)',
        label: 'Verify OSPF Neighbors, Database LSAs (Type-5/Type-7), and VRF RIB on ALPHA-BL-105 (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
! Run on ALPHA-BL-105 (Node 115)
show ip ospf neighbors vrf TEN-PRODUCTION:VRF-PROD
show ip ospf interface ethernet 1/47.3903 vrf TEN-PRODUCTION:VRF-PROD
show ip ospf database external vrf TEN-PRODUCTION:VRF-PROD
show ip ospf database nssa-external vrf TEN-PRODUCTION:VRF-PROD`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `moquery` confirms `L3OUT-CORE-OSPF` uses `areaId: 0.0.0.10`, `areaType: nssa`, and `ospfIfPol` `nwT: p2p`. On `ALPHA-BL-105`, `show ip ospf neighbors` displays `FULL` adjacency (`10.254.2.1`), and `show ip ospf database nssa-external` lists `10.101.1.0/24` originated by `10.255.115.1` (`Type-7`).',
    comparisonTable: {
      title: 'OSPF Area Types in Cisco ACI L3Out (`ospfExtP`)',
      headers: ['Area Type', 'ACI BD Subnet Advertisement', 'External Routes Into ACI', 'Typical Core Use Case'],
      rows: [
        ['Regular (`0.0.0.0` / non-zero)', 'Yes (`Type-5` External LSA)', 'Full Type-1/2/3/5 LSAs accepted', 'Standard core peering with full visibility'],
        ['Stub / Totally Stubby', '**No** (Type-5 LSAs prohibited!)', 'Summary/Default Type-3 only', 'Rare; usable ONLY if ACI BD subnets need not advertise via OSPF'],
        ['NSSA (`Not-So-Stubby`)', 'Yes (`Type-7` NSSA LSA)', 'Type-3/Type-7 + Default Type-7', 'Isolated core edge areas needing ACI BD advertisement without external Type-5 flood']
      ]
    },
    troubleshooting: [
      {
        symptom: 'OSPF adjacency on ALPHA-BL-105 Eth1/47.3903 stays stuck in EXSTART/EXCHANGE repeatedly resetting',
        causes: [
          'MTU mismatch: `IPG-L3OUT-WAN` sets `MTU 9000` on ACI while the peer Catalyst 9500 interface defaults to `MTU 1500` without `mtu-ignore`.',
          'OSPF `Network Type` mismatch (`broadcast` vs `p2p`) prevents proper DR/BDR DBD synchronization on some multi-access topologies.'
        ],
        resolution: [
          'Check `show ip ospf interface ethernet 1/47.3903` on `Node 115` and compare MTU (`9000` vs `1500`) with the Catalyst peer.',
          'Align physical/sub-interface MTU end-to-end (or enable `mtu-ignore` on `ospfIfPol` only as a temporary bridge) and match `p2p` on both ends.'
        ]
      },
      {
        symptom: 'OSPF adjacency reaches FULL in Area 0.0.0.10, yet core routers never receive BD-WEB-101 (10.101.1.0/24)',
        causes: [
          '`ospfExtP` is configured as `stub` instead of `regular` or `nssa`, preventing ACI from originating `Type-5` or `Type-7` LSAs for `BD-WEB-101`.',
          '`BD-WEB-101` lacks `public` subnet scope or `fvRsBDToOut` association with `L3OUT-CORE-OSPF`.'
        ],
        resolution: [
          'Verify `moquery -c ospfExtP` shows `areaType: regular` or `nssa`, and confirm `BD-WEB-101` references `L3OUT-CORE-OSPF` with `10.101.1.1/24` set `public`.',
          'Run `show ip ospf database external` / `nssa-external` on `Node 115` to confirm LSA origination.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Comparing Regular vs NSSA Area Behavior on an ACI OSPF L3Out',
      objectives: [
        'Establish a `FULL` `p2p` OSPF adjacency between `ALPHA-BL-105` (`Node 115`) and a core router in `NSSA` Area `0.0.0.10`.',
        'Observe `BD-WEB-101` (`10.101.1.0/24`) appearing in `show ip ospf database nssa-external` as a `Type-7` LSA.'
      ],
      steps: [
        'Inspect `ospfExtP` and `ospfIfPol` via `moquery` on `APIC-ALPHA-01`, verifying `areaId: 0.0.0.10`, `areaType: nssa`, and `nwT: p2p`.',
        'Verify `show ip ospf neighbors vrf TEN-PRODUCTION:VRF-PROD` reports `FULL` state on `Node 115`.',
        'Verify `show ip ospf database nssa-external` contains `10.101.1.0/24` and confirm `ip route` on `Node 111` receives external OSPF prefixes via Spine MP-BGP.'
      ]
    },
    interviewQA: [
      {
        q: 'Why can an ACI L3Out placed in an OSPF Stub area NOT advertise Bridge Domain subnets to external routers?',
        a: 'B1-B2: OSPF Stub areas forbid External Type-5 LSAs by RFC standard, and ACI advertises internal Bridge Domain subnets into OSPF via redistribution as External LSAs. Senior Detail: On `ALPHA-BL-105`, `BD-WEB-101` (`10.101.1.0/24`) is redistributed into OSPF as a `Type-5` External LSA in Regular areas or a `Type-7` NSSA LSA in NSSA areas. Because Stub and Totally Stubby areas drop Type-5 LSAs completely and do not support Type-7 LSAs, ACI suppresses BD origination into Stub areas—requiring either `Regular` or `NSSA` whenever external devices must learn ACI subnets dynamically. Follow-up: What happens to routes ACI learns *from* a Stub area? ACI can still accept the Type-3 default route from the external ABR.',
        difficulty: 'Foundation'
      },
      {
        q: 'What are the most common reasons an ACI OSPF L3Out neighbor never transitions past INIT or EXSTART?',
        a: 'B1-B2: Stuck in `INIT` usually points to one-way multicast/firewall drops or encapsulation mismatches; stuck in `EXSTART` almost always indicates an MTU mismatch. Senior Detail: In ACI, `IPG-L3OUT-WAN` commonly sets `MTU 9000` while legacy Catalyst/firewall ports remain `MTU 1500`; unless `mtu-ignore` is set in `ospfIfPol` (or MTUs match), DBD packets fail in `EXSTART`. Stuck in `INIT` or missing neighbors completely typically points to wrong `vlan-3903` encap, wrong `Area ID` / `Area Type` (`NSSA` bit mismatch in Hello packets), or a mismatched authentication key. Follow-up: Should you prefer `p2p` or `broadcast` on a two-router routed link? Always `p2p` (`Point-to-Point`) to skip DR/BDR election and speed convergence.',
        difficulty: 'Intermediate'
      },
      {
        q: 'How does ACI handle OSPF costs and route preference when dual Border Leaves (ALPHA-BL-105/106) connect to the same OSPF core?',
        a: 'B1-B2: Both Border Leaves run independent OSPF processes in `VRF-PROD`, advertise internal BD subnets with identical default E2/N2 metrics unless tuned via Route Maps, and inject external OSPF routes into Spine MP-BGP. Senior Detail: If `Node 115` and `Node 116` sit on a shared OSPF broadcast VLAN or separate point-to-point links to the core, both receive external OSPF routes (`AD 110`) and redistribute them into Spine MP-BGP VPNv4 (`ECMP` across both Border Leaves if metrics match). Beware of enabling `export-rtctrl` transit without OSPF tags or cost rules, or one Border Leaf could re-advertise external OSPF routes back out the other Border Leaf. Follow-up: How do you prefer `Node 115` over `Node 116` for outbound traffic? Raise the OSPF interface `cost` or adjust BGP/route-map `Local Preference` on `Node 116`.',
        difficulty: 'Senior'
      },
      {
        q: 'An enterprise team wants to connect ACI directly to OSPF Area 0 across an L2 vPC port-channel to two Catalyst 9500s running SVL. What pitfalls exist?',
        a: 'B1-B2: Running OSPF over a vPC `ext-svi` creates non-deterministic routing/DR behavior across the vPC peer-link and carries BFD/release caveats compared to dedicated point-to-point routed links. Senior Detail: On `ALPHA-BL-105/106`, OSPF over a vPC `ext-svi` requires both Border Leaves to participate as separate OSPF peers over the same shared L2 broadcast domain (`Side A` + `Side B` IPs), risking asymmetric forwarding over the vPC peer-link (`ACI` strongly recommends non-vPC `sub-interface` or `l3-port` point-to-point links for dynamic routing!). If Catalyst 9500 uses StackWise Virtual (`SVL`), terminate independent `sub-interface` links (`Eth1/47` from `Node 115` to `SW1`, `Eth1/47` from `Node 116` to `SW2`) in `p2p` mode instead of a vPC bundle. Follow-up: What if `BFD` is mandated by the SLA? Non-vPC `sub-interface` links cleanly support OSPF BFD without vPC SVI caveats.',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Cisco APIC Layer 3 Networking Configuration Guide, Release 6.0(x)', url: REFS.apicL3Config60 },
      { label: 'Cisco ACI Design Guide — OSPF L3Out Recommendations', url: REFS.aciDesignWp }
    ]
  });

  // =========================================================================
  // 6. aci5d3-l3out-bgp-ebgp-ibgp-timers-bfd
  // =========================================================================
  addTopic(cisco, CAT, SUB_L3OUT, {
    id: 'aci5d3-l3out-bgp-ebgp-ibgp-timers-bfd',
    title: 'L3Out BGP (eBGP to WAN-RTR-01/02, iBGP Considerations, allowas-in/as-override, BFD & Soft-Reconfig)',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Architect deterministic BGP external peering on ALPHA-BL-105/106 (AS 65100) toward WAN-RTR-01/02 (AS 65500), managing eBGP vs iBGP loop prevention, allowas-in/as-override, BFD timers, and soft-reconfiguration.',
    tags: ['BGP', 'eBGP', 'iBGP', 'allowas-in', 'as-override', 'BFD', 'WAN-RTR-01'],
    overview: '**eBGP** is Cisco ACI’s preferred external routing protocol for enterprise WAN and multi-DC L3Outs because its explicit **AS-Path** attribute natively prevents routing loops, scales predictably across dual Border Leaves (`ALPHA-BL-105/106`), and aligns cleanly with the fabric’s internal **MP-BGP VPNv4 (`AS 65100`)** core. In EuroForge `DC-ALPHA`, `L3OUT-WAN-BGP` peers eBGP (`AS 65100` <-> `AS 65500`) with `WAN-RTR-01` and `WAN-RTR-02`. Engineers must also understand **iBGP L3Out caveats** (where routes learned via an iBGP external peer require Spine Route Reflector / next-hop handling and do not bump AS-Path), multi-site AS-Path collisions requiring **`allowas-in`** or **`as-override`**, and **`Soft Reconfiguration Inbound`** vs **`Route Refresh`** when tuning Route Maps without resetting live WAN sessions.',
    keyConcepts: [
      { term: 'eBGP vs iBGP on ACI Border Leaves (`bgpPeerP`)', detail: '**eBGP** (`AS 65100` <-> `AS 65500`) sets `next-hop-self` automatically into fabric MP-BGP and uses `AS-Path` loop prevention. Running **iBGP** (`AS 65100` <-> `AS 65100`) on an L3Out introduces split-horizon traps: `ALPHA-BL-105` behaves as a fabric iBGP client/peer toward `ALPHA-SPINE-101/102`, meaning routes learned from an external iBGP peer are NOT re-advertised to other iBGP peers without Spine Route Reflector alignment, and external iBGP preserves the original next-hop unless `next-hop-self` is applied.' },
      { term: '`allowas-in` vs `as-override` in Multi-Site / MPLS WAN Designs', detail: 'When `DC-ALPHA` (`Pod 1`) and `DC-BETA` (`Pod 2` or `Site 2`) share BGP `AS 65100` across an MPLS `AS 65500` WAN (`WAN-RTR-01/02`), `DC-BETA` routes carry `AS 65100` in their AS-Path—causing `ALPHA-BL-105` to drop them silently due to eBGP loop prevention! Enabling **`allowas-in`** (`allowSelfAS: 1` or `2`) on `bgpPeerP` permits receiving our own ASN (use cautiously with route-maps!), whereas **`as-override`** on `WAN-RTR-01` replaces `65100` with `65500` outbound toward `DC-ALPHA`.' },
      { term: 'BGP BFD, Keepalive/Hold Timers & Graceful Restart (`bgpTimersPol`)', detail: 'Default BGP timers (`60s` keepalive / `180s` hold) leave traffic blackholed for up to three minutes during silent next-hop failures. Pairing **BGP BFD (`bfdIfPol` + `bfd` flag on `bgpPeerP`)** on `sub-interface` or `l3-port` links detects link/peer failure in `150 ms` (`50 ms x 3`), while **Graceful Restart (`gr`)** preserves forwarding tables during Border Leaf supervisor/control-plane reloads.' },
      { term: 'Soft Reconfiguration Inbound, Route Refresh & Prefix Limits (`bgpPeerPfxPol`)', detail: 'Enabling **`Soft Reconfiguration Inbound`** (`softReconfig` / `allow-self-as` / `bgpPeerPfxPol`) stores an unmodified `Adj-RIB-In` on `Node 115/116` so inbound Route Map edits apply non-disruptively even if the peer lacks `Route Refresh` (RFC 2918)—at the cost of extra Border Leaf DRAM. Always configure **`Maximum Prefix Limit` (`bgpPeerPfxPol`)** (e.g. `maxPfx: 5000`, `warnPfx: 75%`) to protect Border Leaf TCAM from accidental full-Internet BGP leaks.' }
    ],
    architectureDetails: [
      {
        term: 'EuroForge Dual-Border-Leaf eBGP Full-Mesh Topology (AS 65100 <-> AS 65500)',
        title: 'EuroForge Dual-Border-Leaf eBGP Full-Mesh Topology (AS 65100 <-> AS 65500)',
        detail: 'Resilient 4-Session eBGP Peering in `DC-ALPHA` (`VRF-PROD`):\n```\n[WAN-RTR-01 (AS 65500)] ===== eBGP + BFD (vlan-3901) ===== [ALPHA-BL-105 (Node 115, AS 65100)]\n         \\                                                    /\n          \\--- (Optional cross-peering via SVI/subint) ------/\n          /                                                  \\\n[WAN-RTR-02 (AS 65500)] ===== eBGP + BFD (vlan-3902) ===== [ALPHA-BL-106 (Node 116, AS 65100)]\n* Spine MP-BGP RR (ALPHA-SPINE-101/102) distributes 172.16.0.0/12 to Compute Leaves Node 111..114.\n```'
      },
      {
        term: 'eBGP Multihop, Private-AS Removal & Local-AS (`bgpAsP`)',
        title: 'eBGP Multihop, Private-AS Removal & Local-AS (`bgpAsP`)',
        detail: 'If peering eBGP to `WAN-RTR-01` loopbacks rather than point-to-point sub-interfaces, enable `ebgp-multihop` (`ttl >= 2`) and `disable-connected-check` on `bgpPeerP` and add static `/32` reachability to the peer loopback. When migrating from a legacy ASN without tearing down WAN sessions, `bgpAsP` (`localAsn` + `replace-as`) lets `Node 115` present a legacy ASN on a single L3Out while keeping Fabric MP-BGP on `AS 65100`.'
      },
      {
        term: 'Preconditions & Operational Risk Warning',
        title: 'Preconditions & Operational Risk Warning',
        detail: 'Preconditions: Verify Fabric BGP AS (`65100`) matches `WAN-RTR-01/02` `remote-as`, confirm `bgpPeerPfxPol` prefix ceiling is sized above current + growth WAN routes, and check BFD compatibility on the selected `ifInstT` (`sub-interface` / `l3-port` supported; vPC SVI release-caveated). Operational Risk: Enabling `allowas-in` without an explicit inbound/outbound prefix filter between two L3Outs sharing `AS 65100` breaks BGP’s native AS-Path loop guard and can form routing loops between `DC-ALPHA` and `DC-BETA`.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: Before altering BGP AS-Path policies, timers, or Route Maps on `L3OUT-WAN-BGP`, apply the change on `ALPHA-BL-106` (`Node 116`) first while draining `Node 116` via lower `Local Preference` (`90` vs `100`) or AS-Path prepend. If routes drop or sessions flap, set `adminSt: disabled` on `Node 116` `bgpPeerP` (`graceful-shutdown` community or admin-down) while `Node 115` retains full production traffic.'
      }
    ],
    cliConfigs: [
      {
        title: 'Inspect L3Out BGP Peer, Autonomous System, Timers, and Prefix-Limit Objects on APIC (Simulated evidence)',
        label: 'Inspect L3Out BGP Peer, Autonomous System, Timers, and Prefix-Limit Objects on APIC (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
! Verify bgpPeerP, bgpAsP, bgpPeerPfxPol, and bgpTimersPol under L3OUT-WAN-BGP
moquery -c bgpPeerP -f 'bgp.PeerP.dn*"L3OUT-WAN-BGP"'
moquery -c bgpAsP -f 'bgp.AsP.dn*"L3OUT-WAN-BGP"'
moquery -c bgpPeerPfxPol
moquery -c bgpTimersPol`
      },
      {
        title: 'Verify eBGP Sessions, Received/Advertised Prefixes, and BFD State on ALPHA-BL-105 (Simulated evidence)',
        label: 'Verify eBGP Sessions, Received/Advertised Prefixes, and BFD State on ALPHA-BL-105 (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
! Run on ALPHA-BL-105 (Node 115)
show bgp ipv4 unicast summary vrf TEN-PRODUCTION:VRF-PROD
show bgp ipv4 unicast neighbors 10.254.1.1 vrf TEN-PRODUCTION:VRF-PROD
show bgp ipv4 unicast neighbors 10.254.1.1 advertised-routes vrf TEN-PRODUCTION:VRF-PROD
show bgp ipv4 unicast neighbors 10.254.1.1 received-routes vrf TEN-PRODUCTION:VRF-PROD
show bfd neighbors vrf TEN-PRODUCTION:VRF-PROD`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `moquery` shows `bgpPeerP` (`10.254.1.1`, `ctrl: bfd,send-com,send-ext-com`, `allowedSelfAsCnt: 3` disabled by default) with `bgpAsP` (`asn: 65500`) and `bgpPeerPfxPol` (`maxPfx: 5000`). On `ALPHA-BL-105`, `show bgp ipv4 unicast summary` shows `10.254.1.1` `Established`, receiving `172.16.0.0/12` and advertising `10.101.1.0/24` and `10.104.1.0/24`, with BFD session `Up`.',
    comparisonTable: {
      title: 'ACI L3Out eBGP vs iBGP & Loop-Override Options',
      headers: ['Feature / Behavior', 'eBGP L3Out (Standard)', 'iBGP L3Out (Caveated)', 'eBGP + `allowas-in` / `as-override`'],
      rows: [
        ['Loop Prevention', 'Native `AS-Path` check', 'iBGP split-horizon (no AS-Path bump)', 'Relaxed AS-Path (`requires Route Map guard`)'],
        ['Next-Hop Handling', 'Sets `next-hop-self` into MP-BGP', 'Preserves peer IP unless `next-hop-self`', 'Sets `next-hop-self` into MP-BGP'],
        ['BFD Support', 'Full on `l3-port` / `sub-interface`', 'Supported on `l3-port` / `sub-int`', 'Full on `l3-port` / `sub-interface`'],
        ['Multi-Site Same-ASN WAN', 'Drops sibling site prefixes (`AS 65100`)', 'Complex RR/next-hop dependencies', 'Accepts sibling site prefixes across WAN'],
        ['Recommended Scope', 'Default choice for WAN / DC / Firewall', 'Only when upstream mandates same ASN', 'Multi-Site ACI sharing one ASN across MPLS']
      ]
    },
    troubleshooting: [
      {
        symptom: 'eBGP session to WAN-RTR-01 is Established, but prefixes from DC-BETA (also AS 65100) sent across WAN AS 65500 never appear in ALPHA-BL-105 BGP table',
        causes: [
          'BGP on `ALPHA-BL-105` drops incoming prefixes containing `AS 65100` in the `AS-Path` due to standard eBGP loop prevention.',
          'Neither `allowas-in` on `bgpPeerP` (`DC-ALPHA`) nor `as-override` on `WAN-RTR-01` (`AS 65500`) is configured, and `soft-reconfig` was not active to inspect rejected updates.'
        ],
        resolution: [
          'Enable `Soft Reconfiguration Inbound` temporarily or debug `show bgp ipv4 unicast neighbors 10.254.1.1` to confirm `AS-Path` loop drops.',
          'Configure `as-override` on `WAN-RTR-01/02` (preferred at provider/WAN edge) or `allowas-in` (`1`) paired with an explicit inbound Route Map on `L3OUT-WAN-BGP` accepting only `DC-BETA` prefixes.'
        ]
      },
      {
        symptom: 'eBGP peering flaps repeatedly with "Maximum-Prefix exceeded" or holds down for 180 seconds on fiber disconnect',
        causes: [
          '`bgpPeerPfxPol` `maxPfx` threshold was exceeded by an unintended full-table leak from `WAN-RTR-01`, triggering `Restart` or `Shut` action.',
          'BGP `BFD` is disabled on `bgpPeerP` or missing `bfdIfPol` on `l3extLIfP`, falling back to default `180 s` hold-time.'
        ],
        resolution: [
          'Check `show bgp ipv4 unicast neighbors 10.254.1.1` for prefix-limit shutdown notifications and apply an inbound prefix-list filter on `WAN-RTR-01` / `L3OUT-WAN-BGP` before clearing the peer.',
          'Attach `bfdIfPol` (`50 ms x 3`) to `l3extLIfP` and enable `BFD` on `bgpPeerP` on `sub-interface`/`l3-port` links.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Engineering Dual-Border-Leaf eBGP (`AS 65100` <-> `AS 65500`) with BFD & `allowas-in` Safety',
      objectives: [
        'Verify `Established` eBGP + `Up` BFD state between `ALPHA-BL-105` (`Node 115`) and `WAN-RTR-01` (`10.254.1.1`).',
        'Observe `received-routes` vs `routes` using `Soft Reconfiguration Inbound` when testing `allowas-in` for `DC-BETA` prefixes.'
      ],
      steps: [
        'Inspect `bgpPeerP`, `bgpAsP`, and `bgpPeerPfxPol` via `moquery` on `APIC-ALPHA-01`.',
        'Run `show bgp ipv4 unicast neighbors 10.254.1.1` and `show bfd neighbors` on `Node 115`.',
        'Verify `advertised-routes` contains `10.101.1.0/24` and `10.104.1.0/24` while `received-routes` shows `172.16.0.0/12`.'
      ]
    },
    interviewQA: [
      {
        q: 'Why does Cisco strongly recommend eBGP over iBGP for external ACI L3Out peerings?',
        a: 'B1-B2: eBGP uses AS numbers to block routing loops automatically and sets next-hop-self cleanly, whereas iBGP collides with ACI’s internal MP-BGP Spine Route Reflector design. Senior Detail: Because ACI internally uses **iBGP (MP-BGP VPNv4, `AS 65100`)** between Border Leaves and Spine Route Reflectors, adding an external iBGP L3Out peer puts external routers inside the same AS—meaning external iBGP-learned prefixes are subject to iBGP split-horizon rules and preserve external next-hops unless explicitly rewritten. eBGP cleanly terminates the external AS boundary at `Node 115/116`. Follow-up: When is iBGP L3Out ever used? Primarily in legacy brownfield migrations where an existing core router cannot change its ASN or add `local-as` during initial cutover.',
        difficulty: 'Foundation'
      },
      {
        q: 'When DC-ALPHA and DC-BETA share AS 65100 across an MPLS WAN (AS 65500), what happens to DC-BETA prefixes arriving at ALPHA-BL-105 and how do you fix it safely?',
        a: 'B1-B2: `ALPHA-BL-105` drops `DC-BETA` routes because it sees its own `AS 65100` in the AS-Path; you fix it with `as-override` on the WAN router or `allowas-in` with strict prefix filters on ACI. Senior Detail: In eBGP, seeing `65100` in `AS-Path` triggers loop rejection before RIB installation (`Route Acceptance` fails). While `allowas-in` on `bgpPeerP` overrides this check on `Node 115/116`, it can loop `DC-ALPHA`’s own `10.101.1.0/24` back in if `WAN-RTR-01` reflects it—so always pair `allowas-in` (`1`) with an inbound Route Map denying `DC-ALPHA`’s own BD subnets (or use `as-override` on `WAN-RTR-01/02` plus Site-of-Origin `SoO`). Follow-up: Does `Soft Reconfiguration Inbound` show routes dropped by AS-Path loop checks? Depending on NX-OS BGP processing, `allowas-in` often acts before `Adj-RIB-In` storage—check `debug bgp updates` or `received-routes` after enabling `allowas-in` + deny map.',
        difficulty: 'Intermediate'
      },
      {
        q: 'What is the trade-off between `Soft Reconfiguration Inbound` and BGP `Route Refresh` on ALPHA-BL-105/106?',
        a: 'B1-B2: `Route Refresh` asks the peer to resend routes on demand without wasting Border Leaf memory, while `Soft Reconfiguration` keeps a duplicate raw copy in RAM for instant local policy recalculation and troubleshooting. Senior Detail: With `Route Refresh` (supported by virtually all modern IOS-XE/NX-OS peers like `WAN-RTR-01`), changing an inbound Route Map triggers a lightweight refresh request without storing rejected routes in `Adj-RIB-In`. Enabling `Soft Reconfiguration Inbound` consumes extra Border Leaf memory—dangerous if receiving tens of thousands of WAN routes—yet gives engineers `show bgp ... received-routes` visibility to compare pre-policy vs post-policy prefixes (`Route Acceptance` vs `Route Installation`). Follow-up: What happens if you run `clear bgp ... soft in` without either capability? The BGP session hard-resets!',
        difficulty: 'Senior'
      },
      {
        q: 'If BFD is enabled on `L3OUT-WAN-BGP` over `Eth1/47.3901` (`sub-interface`), what occurs if `WAN-RTR-01` reloads its BGP process while maintaining layer-2 fiber link up, and how do Graceful Restart vs BFD interact?',
        a: 'B1-B2: BFD detects that the peer stopped responding within `150 ms` and immediately tears down BGP; Graceful Restart only helps if BFD either stays up (forwarding-plane survival) or is coordinated with NSF/GR. Senior Detail: Standard single-hop BFD tears down the eBGP session immediately upon control/forwarding loss (`150 ms`), bypassing the `180 s` hold timer so `ALPHA-BL-106` takes over in sub-second time. However, if `WAN-RTR-01` performs a **Non-Stop Forwarding (NSF) / Graceful Restart** supervisor switchover where the data plane survives, BFD **must** support echo/control survival (`C-bit` / Forwarding-Plane-Preserved) or BFD will falsely kill the GR session before the backup supervisor takes over! Always test GR + BFD interaction in staging or disable `GR` when fast active-active failover to `Node 116` is preferred. Follow-up: Does BFD require identical timers on both sides? No, BFD negotiates the slower (larger) interval between local and remote `minTx`/`minRx`.',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Cisco APIC Layer 3 Networking Configuration Guide, Release 6.0(x)', url: REFS.apicL3Config60 },
      { label: 'Cisco APIC Troubleshooting Guide, Release 6.0(x)', url: REFS.aciTroubleshoot60 }
    ]
  });

  // =========================================================================
  // 7. aci5d3-l3out-route-control-import-export-maps
  // =========================================================================
  addTopic(cisco, CAT, SUB_L3OUT, {
    id: 'aci5d3-l3out-route-control-import-export-maps',
    title: 'Route Maps, Route Profiles (Interleak vs route-map), Import/Export Route Control & BD Subnet Association (fvRsBDToOut)',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Master APIC route control architecture: rtctrlProfile (Interleak vs route-map mode), Match/Set rules (Prefix, AS-Path, Community, Local-Pref, MED), Import/Export Route Control Enforcement, and fvRsBDToOut Bridge Domain export.',
    tags: ['Route Map', 'rtctrlProfile', 'Interleak', 'fvRsBDToOut', 'Import Route Control', 'Export Route Control'],
    overview: 'Filtering which prefixes enter `VRF-PROD` from `WAN-RTR-01/02` and which internal Bridge Domain subnets (`10.101.1.0/24`, `10.104.1.0/24`) advertise outward requires mastering APIC’s **Route Control Profiles (`rtctrlProfile`)** and **Bridge Domain L3Out Associations (`fvRsBDToOut`)**. Unlike NX-OS CLI where a single `route-map` attaches directly to a neighbor, ACI splits route control into two operating modes—**`route-map` (global per-L3Out / per-peer policy)** and **`Interleak` (redistribution across protocols/VRFs and BD-to-L3Out)**—and relies on explicit `fvRsBDToOut` links plus `public` subnet flags before internal subnets ever enter the Border Leaf export pipeline.',
    keyConcepts: [
      { term: 'Two Prerequisites for Exporting Internal BD Subnets (`fvBD` -> `l3extOut`)', detail: 'An ACI Border Leaf will **never** advertise an internal Bridge Domain subnet out `L3OUT-WAN-BGP` unless BOTH conditions are met: (1) the `fvSubnet` (`10.101.1.1/24` on `BD-WEB-101`) has scope **`public` (`Advertised Externally`)** (keeping `BD-APP-102` `10.102.1.1/24` and `BD-DB-103` `10.103.1.1/24` `private`), AND (2) `BD-WEB-101` has an explicit **Associated L3Out (`fvRsBDToOut`)** pointing to `L3OUT-WAN-BGP`!' },
      { term: '`rtctrlProfile` Modes: `route-map` vs `Interleak`', detail: 'When creating a **Route Control Profile (`rtctrlProfile`)** under a Tenant or L3Out, **Policy Type `Combinable` / `Global` (`route-map`)** compiles into standard BGP/OSPF inbound/outbound route-maps (supporting `Set Local-Pref`, `AS-Path Prepend`, `MED`, `Community`, and `Match Prefix/Community`), whereas **Legacy/Protocol Redistribution (`Interleak`)** specifically controls MP-BGP-to-OSPF or L3Out-to-L3Out redistribution (`default-export` / `default-import` profiles).' },
      { term: 'Default `default-export` / `default-import` Profiles & `enforceRtctrl`', detail: 'By default on `l3extOut`, `enforceRtctrl` is set to **`export`** only: ACI exports BD subnets linked via `fvRsBDToOut` (unless restricted by an Export Route Profile or `export-rtctrl` rules) and accepts all BGP/OSPF prefixes (`import` unfiltered). Enabling **`Import Route Control Enforcement` (`enforceRtctrl: export,import`)** flips inbound behavior to **default-deny**, dropping all received WAN routes unless permitted by an `import-rtctrl` `l3extSubnet` or an Import `rtctrlProfile` (`default-import`).' },
      { term: 'Match Criteria (`rtctrlMatchRtDest` / `Community` / `AS-Path`) & Set Actions', detail: 'Inside `rtctrlCtxP` (Route Map Contexts, ordered by priority `0, 1, 2...`), engineers combine **`Match Rule`** (`rtctrlMatchRtDest` IP prefix with `fromPfxLen`/`toPfxLen` aggregate ranges, `rtctrlMatchCommTerm`, `rtctrlMatchAsPath`) with **`Set Rule`** (`rtctrlSetPref` Local Preference, `rtctrlSetRtMetric` MED, `rtctrlSetASPath` Prepend, `rtctrlSetComm` Tagging) to steer active/standby paths across `ALPHA-BL-105/106`.' }
    ],
    architectureDetails: [
      {
        term: 'Internal BD Export & External Import Policy Pipeline',
        title: 'Internal BD Export & External Import Policy Pipeline',
        detail: 'Route Control Flow on `ALPHA-BL-105/106` (`L3OUT-WAN-BGP`):\n```\nOUTBOUND (BD -> WAN-RTR-01):\n  [BD-WEB-101 (10.101.1.1/24, public)] --(fvRsBDToOut)--> [L3OUT-WAN-BGP] --(default-export / Set MED/AS-Prepend)--> [WAN-RTR-01]\n  [BD-DB-103  (10.103.1.1/24, private)] --(No export)----X  (Never advertised externally!)\n\nINBOUND (WAN-RTR-01 -> VRF-PROD):\n  [WAN-RTR-01] --> [bgpPeerP Route-Map / default-import] --(if enforceRtctrl=import: check import-rtctrl / rtctrlProfile)--> [VRF-PROD RIB]\n```'
      },
      {
        term: 'Per-L3Out vs Per-Peer Route Profile Attachment',
        title: 'Per-L3Out vs Per-Peer Route Profile Attachment',
        detail: 'Attaching a Route Profile named **`default-export`** or **`default-import`** directly under `l3extOut` applies it fabric-wide to that L3Out. To differentiate `ALPHA-BL-105` (Primary, `Local-Pref 200`, no AS-prepend) from `ALPHA-BL-106` (Secondary, `Local-Pref 100`, `AS-Path Prepend 65100 65100`), attach distinct named `rtctrlProfile` objects directly to each `bgpPeerP` (`bgpRsPeerPfxPol` / `bgpRsPeerToProfile` `direction: import` or `export`).'
      },
      {
        term: 'Preconditions & Operational Risk Warning',
        title: 'Preconditions & Operational Risk Warning',
        detail: 'Preconditions: Verify every legitimate inbound WAN prefix (`172.16.0.0/12`, `0.0.0.0/0` if needed) is explicitly matched in `default-import` or `import-rtctrl` **before** enabling `Import Route Control Enforcement` (`enforceRtctrl: import`) on `L3OUT-WAN-BGP`. Operational Risk: Toggling `enforceRtctrl: import` on a live production L3Out without pre-staged `import-rtctrl` / `default-import` entries immediately purges all learned BGP/OSPF routes from `VRF-PROD` RIB.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: If enabling an inbound `rtctrlProfile` or `enforceRtctrl: import` drops critical WAN routes, immediately uncheck `Import Route Control` on `L3OUT-WAN-BGP` (returning `enforceRtctrl` to `export`) or add an emergency `permit` context in `default-import` matching `0.0.0.0/0` (`le 32`). For outbound export errors, verify `fvRsBDToOut` and `public` scope on `BD-WEB-101` and revert per-peer `rtctrlProfile` bindings.'
      }
    ],
    cliConfigs: [
      {
        title: 'Inspect Bridge Domain L3Out Association, BD Subnets, and Route Control Profiles on APIC (Simulated evidence)',
        label: 'Inspect Bridge Domain L3Out Association, BD Subnets, and Route Control Profiles on APIC (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
! Verify BD-WEB-101 public subnet & fvRsBDToOut link, plus rtctrlProfile definitions
moquery -c fvSubnet -f 'fv.Subnet.dn*"BD-WEB-101"'
moquery -c fvRsBDToOut -f 'fv.RsBDToOut.dn*"BD-WEB-101"'
moquery -c rtctrlProfile -f 'rtctrl.Profile.dn*"TEN-PRODUCTION"'
moquery -c rtctrlCtxP -f 'rtctrl.CtxP.dn*"TEN-PRODUCTION"'`
      },
      {
        title: 'Verify Compiled NX-OS Route-Maps and Prefix-Lists on Border Leaf ALPHA-BL-105 (Simulated evidence)',
        label: 'Verify Compiled NX-OS Route-Maps and Prefix-Lists on Border Leaf ALPHA-BL-105 (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
! Inspect compiled route-map, prefix-list, and BGP policy application on Node 115
show route-map
show ip prefix-list
show bgp ipv4 unicast neighbors 10.254.1.1 vrf TEN-PRODUCTION:VRF-PROD | grep -E "Inbound|Outbound|route-map"`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `moquery` confirms `BD-WEB-101` (`10.101.1.1/24`, `scope: public`) references `L3OUT-WAN-BGP` via `fvRsBDToOut`, while `BD-DB-103` (`10.103.1.1/24`, `scope: private`) has no `fvRsBDToOut`. On `ALPHA-BL-105`, `show route-map` displays compiled `permit` sequences for `10.101.1.0/24` outbound (`export`) and `172.16.0.0/12` inbound (`Local-Pref 200`).',
    comparisonTable: {
      title: 'APIC Route Control Constructs & Scope Responsibilities',
      headers: ['Construct / Object', 'Location in MIT', 'Primary Function', 'Common Misconfiguration'],
      rows: [
        ['`fvSubnet` (`public` vs `private`)', '`fvBD` (`BD-WEB-101`)', 'Marks internal subnet eligible for external advertisement', 'Left `private` -> BD subnet never advertised to WAN'],
        ['`fvRsBDToOut`', '`fvBD` -> `l3extOut`', 'Triggers Border Leaf to export that BD’s `public` subnets via that L3Out', 'Omitted -> `public` subnet still stays internal only'],
        ['`rtctrlProfile` (`route-map`)', 'Tenant / `l3extOut` / `bgpPeerP`', 'Matches prefix/community/AS-Path; sets `LP`, `MED`, `AS-Prepend`', 'Wrong `toPfxLen` (`aggregate` unchecked) drops `/24` subnets'],
        ['`rtctrlProfile` (`Interleak`)', '`l3extOut` (`default-export`/`import`)', 'Controls protocol redistribution / transit export filtering', 'Used when per-peer BGP attribute tuning (`LP`/`MED`) was intended']
      ]
    },
    troubleshooting: [
      {
        symptom: 'BD-WEB-101 subnet 10.101.1.1/24 is marked public (Advertised Externally), yet ALPHA-BL-105 does not advertise 10.101.1.0/24 to WAN-RTR-01',
        causes: [
          '`BD-WEB-101` is missing `fvRsBDToOut` linking the Bridge Domain to `L3OUT-WAN-BGP` under `L3 Configurations`.',
          'An explicit `default-export` Route Control Profile on `L3OUT-WAN-BGP` lacks a `permit` rule matching `10.101.1.0/24` (or `BD-WEB-101` has no active EPG/port deployed on any leaf and `Limit IP Learning` / `On-Demand` prevented SVI instantiation—note: normally `fvRsBDToOut` + `public` exports via Border Leaf SVI/subnet, wait: if `BD` has zero deployed leaves or `Unicast Routing` is disabled, export fails!).'
        ],
        resolution: [
          'Verify `moquery -c fvRsBDToOut -f \'fv.RsBDToOut.dn*"BD-WEB-101"\'` lists `L3OUT-WAN-BGP`, and verify `unicastRoute: yes` on `BD-WEB-101`.',
          'Run `show route-map` and `show bgp ipv4 unicast neighbors 10.254.1.1 advertised-routes vrf TEN-PRODUCTION:VRF-PROD` on `Node 115` to confirm export permission.'
        ]
      },
      {
        symptom: 'A Route Control Profile intended to permit all subnets inside 172.16.0.0/12 drops 172.16.50.0/24 on ALPHA-BL-105',
        causes: [
          '`rtctrlMatchRtDest` matched `172.16.0.0/12` as an exact `/12` mask without enabling `Aggregate` (`fromPfxLen: 12`, `toPfxLen: 24` or `32`).',
          'A lower-priority `deny` context in `rtctrlCtxP` matched first before the intended `permit` rule.'
        ],
        resolution: [
          'Check `moquery -c rtctrlMatchRtDest` and enable `aggregate: yes` (`fromPfxLen: 12`, `toPfxLen: 32`) on `172.16.0.0/12`.',
          'Verify `show ip prefix-list` on `Node 115` now renders `172.16.0.0/12 le 32` instead of an exact `/12` match.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Controlling BD-WEB-101 Export & Per-Peer BGP Attributes with `fvRsBDToOut` and `rtctrlProfile`',
      objectives: [
        'Verify `BD-WEB-101` (`public` + `fvRsBDToOut`) exports `10.101.1.0/24` while `BD-DB-103` (`private`) remains suppressed.',
        'Apply asymmetric `Local Preference` (`200` on `Node 115`, `100` on `Node 116`) via per-peer `rtctrlProfile` (`route-map` mode).'
      ],
      steps: [
        'Inspect `fvSubnet` and `fvRsBDToOut` for `BD-WEB-101` and `BD-DB-103` via `moquery` on `APIC-ALPHA-01`.',
        'Inspect `show route-map` and `show ip prefix-list` on `ALPHA-BL-105` (`Node 115`) and `ALPHA-BL-106` (`Node 116`).',
        'Verify `show bgp ipv4 unicast 172.16.0.0/12 vrf TEN-PRODUCTION:VRF-PROD` prefers `Node 115` (`LP 200`) across compute leaf `Node 111`.'
      ]
    },
    interviewQA: [
      {
        q: 'Why does marking a Bridge Domain subnet `public` (`Advertised Externally`) still fail to advertise it out `L3OUT-WAN-BGP` if `fvRsBDToOut` is omitted?',
        a: 'B1-B2: Marking a subnet `public` only flags it as eligible for external export; linking the Bridge Domain to `L3OUT-WAN-BGP` (`fvRsBDToOut`) tells ACI *which* L3Out should advertise it. Senior Detail: In a multi-L3Out VRF (`VRF-PROD`), `BD-WEB-101` might need to be advertised out `L3OUT-WAN-BGP` (`fvRsBDToOut`) while `BD-MGMT` is advertised only out `L3OUT-OOB-MGMT`. Requiring explicit `fvRsBDToOut` bindings per BD prevents leaking sensitive subnets out unintended L3Outs—and unlike traditional IOS where `redistribute connected` exposes everything, ACI enforces explicit per-BD, per-L3Out opt-in. Follow-up: What else can block a `public` BD subnet from advertising? Disabling `Unicast Routing` on the BD or attaching a `default-export` Route Map that omits the BD prefix.',
        difficulty: 'Foundation'
      },
      {
        q: 'When should an engineer select `route-map` mode versus `Interleak` mode when creating an APIC `rtctrlProfile`?',
        a: 'B1-B2: Use `route-map` mode for standard BGP/OSPF peer policies like setting Local Preference, MED, or AS-Path prepending; use `Interleak` when controlling protocol-to-protocol redistribution or transit route leaking. Senior Detail: In APIC `5.x/6.x`, `route-map` (`Combinable`/`Global`) attaches directly to `bgpPeerP` (`import`/`export`) or `l3extOut` and compiles into full NX-OS BGP `route-map` sequences supporting `Set` actions (`LP`, `MED`, `AS-Prepend`, `Community`). `Interleak` (`default-export`/`default-import` on `l3extOut` or OSPF redistribution) acts at the VRF RIB redistribution boundary (e.g., permitting MP-BGP routes into OSPF or transit routes between two L3Outs). Follow-up: Can `rtctrlMatchRtDest` match a summary range like `/12` through `/24`? Yes, by setting `aggregate: yes` (`fromPfxLen`/`toPfxLen`).',
        difficulty: 'Intermediate'
      },
      {
        q: 'What happens to existing BGP routes on `ALPHA-BL-105` the moment you enable `Import Route Control Enforcement` (`enforceRtctrl: import`) on `L3OUT-WAN-BGP`?',
        a: 'B1-B2: ACI switches inbound route acceptance from permit-all to deny-all, immediately removing any learned BGP route that does not match an `import-rtctrl` subnet or `default-import` Route Profile. Senior Detail: Because `enforceRtctrl` defaults to `export` only, engineers often forget that `import-rtctrl` checkboxes on `l3extSubnet` are dormant until `Import Route Control Enforcement` is enabled on `l3extOut`. Once enabled, any prefix omitted from `import-rtctrl` (or an Import `rtctrlProfile`) is purged from `VRF-PROD` RIB on `Node 115/116` and withdrawn from Spine MP-BGP—making pre-audit of `show bgp ipv4 unicast` mandatory before enabling it. Follow-up: How can you allow all specific subnets under `172.16.0.0/12` with `import-rtctrl`? Add `172.16.0.0/12` with `import-rtctrl` + `aggregate-import` (or use an `rtctrlProfile` with `fromPfxLen`/`toPfxLen`).',
        difficulty: 'Senior'
      },
      {
        q: 'Suppose `BD-WEB-101` (`10.101.1.1/24`) has `public` + `fvRsBDToOut` to `L3OUT-WAN-BGP`, yet `ALPHA-BL-105` advertises `10.101.1.0/24` with wrong attributes when `default-export` and per-peer `rtctrlProfile` are both configured. How do ACI route-map precedence and merge rules behave?',
        a: 'B1-B2: Per-peer BGP `rtctrlProfile` policies override or execute at the BGP neighbor boundary, whereas `default-export` controls L3Out-wide export eligibility; mixing both carelessly can create conflicting `Match`/`Set` behavior. Senior Detail: In APIC, `default-export` (`Interleak` or L3Out-level) governs what enters the L3Out outbound export candidate table, while a `route-map` attached to `bgpPeerP` (`export`) modifies BGP path attributes (`AS-Path Prepend`, `MED`, `Community`) toward that specific peer (`WAN-RTR-01` vs `WAN-RTR-02`). Keep filtering (`what to advertise`) clean via `fvRsBDToOut` / `export-rtctrl` and reserve per-peer `rtctrlProfile` for `Set` path-engineering (`LP`/`MED`/`Prepend`), verifying the final compiled output with `show route-map` on `Node 115`. Follow-up: How do you verify which routes actually leave `Node 115` to `WAN-RTR-01`? `show bgp ipv4 unicast neighbors 10.254.1.1 advertised-routes vrf TEN-PRODUCTION:VRF-PROD`.',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Cisco APIC Layer 3 Networking Configuration Guide, Release 6.0(x)', url: REFS.apicL3Config60 },
      { label: 'Cisco ACI Design Guide — Route Control & Export/Import Policies', url: REFS.aciDesignWp }
    ]
  });

  // =========================================================================
  // 8. aci5d3-l3out-default-route-transit-prevention
  // =========================================================================
  addTopic(cisco, CAT, SUB_L3OUT, {
    id: 'aci5d3-l3out-default-route-transit-prevention',
    title: 'Originating & Importing 0.0.0.0/0 Safely (Aggregate Export/Import), Preventing Two-L3Out Accidental Transit & Loop Prevention',
    level: 'Expert',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Control 0.0.0.0/0 default-route origination and acceptance across dual L3Outs in VRF-PROD while eliminating accidental WAN-to-Internet transit bridging and Border Leaf redistribution loops.',
    tags: ['0.0.0.0/0', 'Default Route', 'Transit Routing', 'Loop Prevention', 'Aggregate Export', 'Aggregate Import'],
    overview: 'One of the highest-impact design hazards in multi-L3Out ACI deployments is **unintended transit routing**—where `VRF-PROD` attaches to both `L3OUT-WAN-BGP` (`WAN-RTR-01/02`) and `L3OUT-FW-INET` (`FW-ALPHA-HA`), and ACI either accidentally advertises Internet `0.0.0.0/0` into the corporate WAN or turns `ALPHA-BL-105/106` into a transit router bridging external WAN traffic to the perimeter firewall. Fortunately, Cisco ACI suppresses external-to-external transit advertisement by default unless explicitly permitted—yet enabling **`Aggregate Export`** (`0.0.0.0/0` with `export-rtctrl` + `aggregate-export`) without strict route-maps immediately leaks *every* external prefix learned on L3Out-A out L3Out-B! Mastering `0.0.0.0/0` default-route origination/import and explicit transit loop guards is essential for production edge stability.',
    keyConcepts: [
      { term: 'Why ACI Blocks L3Out-to-L3Out Transit by Default', detail: 'When `ALPHA-BL-105` learns `172.16.0.0/12` on `L3OUT-WAN-BGP` and `0.0.0.0/0` on `L3OUT-FW-INET` inside `VRF-PROD`, ACI’s default export policy exports only **Bridge Domain `public` subnets** (`fvRsBDToOut`), NOT routes learned from another L3Out. This protects the ACI fabric from accidentally acting as a core transit router between two external networks.' },
      { term: 'The `0.0.0.0/0` `Aggregate Export` Leak Trap', detail: 'Adding `0.0.0.0/0` with **`Export Route Control` (`export-rtctrl`) + `Aggregate Export` (`aggregate-export`)** on an External EPG turns `0.0.0.0/0` into a **wildcard permit-all export filter** (`0.0.0.0/0 le 32`), instructing ACI to re-advertise *all* VRF routes—including external routes learned from every other L3Out—out that interface! Never check `Aggregate Export` on `0.0.0.0/0` unless you intentionally want ACI to act as a transit router and pair it with an explicit `rtctrlProfile` denying undesired prefixes.' },
      { term: 'Importing `0.0.0.0/0` Safely (`import-rtctrl` vs `aggregate-import`)', detail: 'When `Import Route Control Enforcement` (`enforceRtctrl: import`) is enabled, checking `0.0.0.0/0` with `import-rtctrl` *alone* accepts **only** the literal `0.0.0.0/0` default route (safe and precise!). By contrast, checking `0.0.0.0/0` with **`Aggregate Import` (`aggregate-import`)** creates `0.0.0.0/0 le 32`, accepting **every** prefix advertised by that peer and effectively neutralizing `Import Route Control`.' },
      { term: 'Originating `0.0.0.0/0` Outbound (`default-originate`) & Loop Prevention', detail: 'To originate `0.0.0.0/0` toward a downstream router when ACI itself has a default route—or unconditionally (`always`)—use a BGP/OSPF **Default Route Leak / `default-originate`** (`rtctrlProfile` / `ospfIfP` / `bgpPeerP` `default-originate`) rather than checking `Aggregate Export`. Across dual Border Leaves (`ALPHA-BL-105/106`) performing intentional transit, use **BGP AS-Path / Communities** (`SoO` / `no-export`) or **OSPF Route Tags** to stop `Node 115` from re-learning routes originated by `Node 116`.' }
    ],
    architectureDetails: [
      {
        term: 'Two-L3Out Accidental Transit vs Clean North-South Isolation',
        title: 'Two-L3Out Accidental Transit vs Clean North-South Isolation',
        detail: 'Avoiding Unintended Transit Between `L3OUT-WAN-BGP` and `L3OUT-FW-INET` in `VRF-PROD`:\n```\n[WAN-RTR-01] <--(172.16.0.0/12)-- [ALPHA-BL-105: VRF-PROD] --(0.0.0.0/0)--> [FW-ALPHA-HA]\n  * Default ACI (No transit export): WAN learns ONLY BD-WEB-101/ERP-104; FW learns ONLY BD-WEB-101/ERP-104.\n  * TRAP (0.0.0.0/0 + aggregate-export on WAN L3Out): BL-105 leaks Internet 0.0.0.0/0 -> WAN-RTR-01!\n  * SAFE Default-Route Import: L3OUT-FW-INET imports literal 0.0.0.0/0 (import-rtctrl WITHOUT aggregate-import).\n```'
      },
      {
        term: 'Explicit Transit Design When Intentional (DMZ/Core Bridging)',
        title: 'Explicit Transit Design When Intentional (DMZ/Core Bridging)',
        detail: 'If EuroForge deliberately routes `WAN-RTR-01` (`172.16.0.0/12`) through `ALPHA-BL-105/106` to `FW-ALPHA-HA` (`0.0.0.0/0`) inside `VRF-PROD`, never use blind `0.0.0.0/0 aggregate-export`. Instead, list exact permitted transit prefixes (`172.16.0.0/12` `export-rtctrl` on `L3OUT-FW-INET`, `0.0.0.0/0` `export-rtctrl` without `aggregate` on `L3OUT-WAN-BGP` only if desired), verify `l3extInstP` contracts exist between both External EPGs (`EXTEPG-CORP-WAN` <-> `EXTEPG-FW-INET`), and tag routes with BGP community `65100:999` to block loop re-injection.'
      },
      {
        term: 'Preconditions & Operational Risk Warning',
        title: 'Preconditions & Operational Risk Warning',
        detail: 'Preconditions: Audit whether `L3OUT-WAN-BGP` and `L3OUT-FW-INET` should share `VRF-PROD` or use separate VRFs (`VRF-PROD` vs `VRF-DMZ`) so firewall inspection enforces inter-zone traffic directly. Operational Risk: Checking `0.0.0.0/0` + `aggregate-export` on `L3OUT-WAN-BGP` can immediately inject an Internet default route (`0.0.0.0/0`) or external BGP prefixes into EuroForge’s corporate WAN, hijacking global enterprise traffic toward `DC-ALPHA`.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: If an unintended `0.0.0.0/0` or transit prefix leaks to `WAN-RTR-01`, immediately remove `aggregate-export` / `export-rtctrl` from the `0.0.0.0/0` `l3extSubnet` on `L3OUT-WAN-BGP` (or apply an outbound `deny 0.0.0.0/0` `rtctrlProfile` on `bgpPeerP`), and verify withdrawal using `show bgp ipv4 unicast neighbors 10.254.1.1 advertised-routes` on `Node 115`.'
      }
    ],
    cliConfigs: [
      {
        title: 'Audit 0.0.0.0/0 Subnets and Aggregate Export/Import Flags Across All L3Outs on APIC (Simulated evidence)',
        label: 'Audit 0.0.0.0/0 Subnets and Aggregate Export/Import Flags Across All L3Outs on APIC (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
! Detect any dangerous 0.0.0.0/0 aggregate-export or aggregate-import scopes in TEN-PRODUCTION
moquery -c l3extSubnet -f 'l3ext.Subnet.ip=="0.0.0.0/0"'
moquery -c rtctrlSubjP -f 'rtctrl.SubjP.dn*"TEN-PRODUCTION"'`
      },
      {
        title: 'Verify Exact Advertised/Received Default Routes and Transit Suppression on ALPHA-BL-105 (Simulated evidence)',
        label: 'Verify Exact Advertised/Received Default Routes and Transit Suppression on ALPHA-BL-105 (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
! Confirm 0.0.0.0/0 is learned from FW-ALPHA-HA (10.10.250.10) but NOT leaked to WAN-RTR-01 (10.254.1.1)
show ip route 0.0.0.0/0 vrf TEN-PRODUCTION:VRF-PROD
show bgp ipv4 unicast neighbors 10.254.1.1 advertised-routes vrf TEN-PRODUCTION:VRF-PROD
show bgp ipv4 unicast neighbors 10.10.250.10 advertised-routes vrf TEN-PRODUCTION:VRF-PROD`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `moquery` confirms `0.0.0.0/0` on `EXTEPG-FW-INET` uses `import-security,import-rtctrl` (without `aggregate-import` or `aggregate-export`), while `EXTEPG-CORP-WAN` contains only `172.16.0.0/12`. On `ALPHA-BL-105`, `0.0.0.0/0` is installed via `10.10.250.10`, and `advertised-routes` to `WAN-RTR-01` contains only `10.101.1.0/24` and `10.104.1.0/24`—zero transit leak.',
    comparisonTable: {
      title: 'ACI `0.0.0.0/0` Subnet Scope Combinations & Behavioral Impact',
      headers: ['Scope Combination on `0.0.0.0/0`', 'Routing Behavior', 'Security Behavior', 'Risk Level'],
      rows: [
        ['`import-rtctrl` only', 'Imports ONLY exact `0.0.0.0/0` (when `enforceRtctrl: import`)', 'None (does not classify traffic)', 'Low (precise default-route import)'],
        ['`import-rtctrl` + `aggregate-import`', 'Imports ALL prefixes (`0.0.0.0/0 le 32`) from peer', 'None', 'Medium (bypasses import prefix filtering)'],
        ['`export-rtctrl` only', 'Exports ONLY exact `0.0.0.0/0` if present in RIB', 'None', 'Medium (requires check if WAN expects default)'],
        ['`export-rtctrl` + `aggregate-export`', 'Exports ALL VRF routes (BD + external transit!)', 'None', '**Critical** (causes unintended 2-L3Out transit)'],
        ['`import-security`', 'None (never affects RIB/routing)', 'Catch-all External EPG `pcTag` via LPM', 'High if attached to permissive contract']
      ]
    },
    troubleshooting: [
      {
        symptom: 'WAN-RTR-01 begins sending Internet traffic for 0.0.0.0/0 into DC-ALPHA after an engineer configures L3OUT-WAN-BGP',
        causes: [
          '`0.0.0.0/0` on `L3OUT-WAN-BGP` had `export-rtctrl` (or `export-rtctrl` + `aggregate-export`) checked, re-advertising the `0.0.0.0/0` learned from `L3OUT-FW-INET` into `WAN-RTR-01`.',
          'BGP `default-originate` was inadvertently enabled on `bgpPeerP` toward `WAN-RTR-01`.'
        ],
        resolution: [
          'Inspect `moquery -c l3extSubnet -f \'l3ext.Subnet.ip=="0.0.0.0/0"\'` and remove `export-rtctrl` / `aggregate-export` from `L3OUT-WAN-BGP` immediately.',
          'Confirm `show bgp ipv4 unicast neighbors 10.254.1.1 advertised-routes` no longer lists `0.0.0.0/0`.'
        ]
      },
      {
        symptom: 'Intentional transit traffic from EXTEPG-CORP-WAN (172.16.50.10) to EXTEPG-FW-INET (8.8.8.8) has valid routes on both L3Outs, yet drops on ALPHA-BL-105',
        causes: [
          'Even when routing permits L3Out-to-L3Out transit (`export-rtctrl` configured), ACI `VRF-PROD` (`enforced`) requires a **contract (`vzBrCP`) between the two External EPGs** (`EXTEPG-CORP-WAN` <-> `EXTEPG-FW-INET`)!',
          'On older hardware/releases or missing `pcTag` programming, transit between two L3Outs requires verifying `show zoning-rule` between both External EPG `pcTag` values.'
        ],
        resolution: [
          'Bind an explicit contract (`CON-WAN-TO-INET`) between `EXTEPG-CORP-WAN` (consumer) and `EXTEPG-FW-INET` (provider) scoped to `VRF-PROD`.',
          'Verify `show zoning-rule scope 2818049` on `ALPHA-BL-105` shows a `permit` entry between both External EPG `pcTag` IDs.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Verifying Safe `0.0.0.0/0` Import and Two-L3Out Transit Isolation in `VRF-PROD`',
      objectives: [
        'Import `0.0.0.0/0` from `L3OUT-FW-INET` without leaking it out `L3OUT-WAN-BGP` (`WAN-RTR-01`).',
        'Observe the behavioral difference between `import-rtctrl` alone vs `aggregate-import` and `aggregate-export` on `0.0.0.0/0`.'
      ],
      steps: [
        'Query all `0.0.0.0/0` `l3extSubnet` objects on `APIC-ALPHA-01` and confirm `aggregate-export` is disabled.',
        'Check `show ip route 0.0.0.0/0 vrf TEN-PRODUCTION:VRF-PROD` on `Node 115` and `Node 111` to confirm default route installation.',
        'Inspect `advertised-routes` toward `WAN-RTR-01` (`10.254.1.1`) to prove `0.0.0.0/0` is withheld from WAN.'
      ]
    },
    interviewQA: [
      {
        q: 'Why does checking `Aggregate Export` (`aggregate-export`) on `0.0.0.0/0` in an External EPG frequently cause an unexpected WAN outage?',
        a: 'B1-B2: `0.0.0.0/0` with `Aggregate Export` acts as a permit-all outbound wildcard, causing ACI to re-advertise routes learned from *other* L3Outs out this L3Out and turning the fabric into a transit router. Senior Detail: In `VRF-PROD`, if `L3OUT-FW-INET` injects `0.0.0.0/0` and `L3OUT-WAN-BGP` has `0.0.0.0/0` with `export-rtctrl` + `aggregate-export`, `ALPHA-BL-105` re-advertises the firewall’s default route and external prefixes to `WAN-RTR-01`—potentially pulling branch/enterprise traffic through `DC-ALPHA` and causing asymmetric drops or saturation. Keep BD exports controlled via `fvRsBDToOut` + `public` BD subnets and avoid `aggregate-export` unless designing explicit transit with Route Maps. Follow-up: What if you only want to advertise the exact literal `0.0.0.0/0`? Use `export-rtctrl` *without* `aggregate-export` (or `default-originate` in BGP/OSPF).',
        difficulty: 'Foundation'
      },
      {
        q: 'If `L3OUT-WAN-BGP` and `L3OUT-FW-INET` both reside in `VRF-PROD`, how does ACI prevent transit traffic even if routing tables exist?',
        a: 'B1-B2: First, ACI suppresses re-advertising L3Out-A routes out L3Out-B by default; second, even if routes are leaked, `VRF-PROD` in `enforced` mode blocks L3Out-to-L3Out traffic unless a contract connects the two External EPGs. Senior Detail: This highlights two independent safety layers: **Route Advertisement** (`export-rtctrl` default suppression prevents external routers from learning transit paths via ACI) and **Security Policy** (`zoning-rule` TCAM blocks `EXTEPG-CORP-WAN` `pcTag` -> `EXTEPG-FW-INET` `pcTag` unless an explicit `vzBrCP` contract exists). Only if an engineer enables both transit route export AND a contract (or `unenforced` VRF / `vzAny` / `Preferred Group`) does L3Out-to-L3Out transit flow. Follow-up: Does `Preferred Group` allow L3Out-to-L3Out transit if both External EPGs are included? Yes, putting two External EPGs in `Preferred Group` permits traffic between them without an explicit contract!',
        difficulty: 'Intermediate'
      },
      {
        q: 'How do you prevent routing loops when two Border Leaves (`ALPHA-BL-105` and `ALPHA-BL-106`) intentionally perform L3Out-to-L3Out transit in OSPF or BGP?',
        a: 'B1-B2: Tag transitive routes with BGP communities/AS-Path or OSPF Route Tags so the second Border Leaf denies re-importing routes originated by its sibling Border Leaf. Senior Detail: In eBGP (`AS 65100`), if `Node 115` exports `172.16.0.0/12` out `L3OUT-FW-INET` (`AS 65510`), `FW-ALPHA-HA` sees `AS 65100` in the path; if `FW-ALPHA-HA` reflects it back toward `Node 116`, `Node 116`’s eBGP AS-Path loop guard drops it—UNLESS `allowas-in` or OSPF/static redistribution stripped AS-Path! In OSPF-to-OSPF or OSPF-to-BGP transit, always set an explicit **OSPF Route Tag** or **BGP Community** on export and deny that tag/community on import on both Border Leaves. Follow-up: What administrative distance trap exists when mixing OSPF (`110`) and eBGP (`20`) on two L3Outs? eBGP (`20`) always beats OSPF (`110`), which can cause sub-optimal routing unless AD or route-maps are engineered.',
        difficulty: 'Senior'
      },
      {
        q: 'A security architect insists on importing `0.0.0.0/0` via `L3OUT-FW-INET` in `VRF-PROD` while `Import Route Control Enforcement` is enabled. Explain the exact flags you configure vs avoid.',
        a: 'B1-B2: Enable `import-rtctrl` on `0.0.0.0/0` *without* `aggregate-import`, pair it with `import-security` (only if `EXTEPG-FW-INET` is your default security zone), and never enable `aggregate-export` or `export-rtctrl` on `0.0.0.0/0` under `L3OUT-WAN-BGP`. Senior Detail: Checking `import-rtctrl` alone on `0.0.0.0/0` instructs `Node 115/116` to accept strictly the `/0` default route from `FW-ALPHA-HA` while still blocking rogue more-specific prefixes (`10.0.0.0/8` spoofs) if `FW-ALPHA-HA` accidentally leaks them. By contrast, `aggregate-import` opens the gate to `0.0.0.0/0 le 32`, defeating `enforceRtctrl: import`. Finally, confirm `BD-WEB-101` does not export out `L3OUT-FW-INET` unintentionally unless firewall return routing requires it. Follow-up: How do you prove to the auditor that `0.0.0.0/0` is not leaking to `WAN-RTR-01`? Capture `show bgp ipv4 unicast neighbors 10.254.1.1 advertised-routes` on `Node 115/116`.',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Cisco APIC Layer 3 Networking Configuration Guide, Release 6.0(x)', url: REFS.apicL3Config60 },
      { label: 'Cisco ACI Forwarding White Paper', url: REFS.aciForwardingWp }
    ]
  });

  // =========================================================================
  // 9. aci5d3-l3out-shared-l3out-intervrf-routing
  // =========================================================================
  addTopic(cisco, CAT, SUB_L3OUT, {
    id: 'aci5d3-l3out-shared-l3out-intervrf-routing',
    title: 'Shared L3Out Across Multiple VRFs (Shared Route Control + Shared Security Import Subnet + Provider/Consumer Contracts)',
    level: 'Expert',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Design a centralized Shared L3Out in TEN-SHARED (VRF-SHARED) or common serving TEN-PRODUCTION (VRF-PROD) and TEN-DEVELOPMENT (VRF-DEV) using shared-rtctrl, shared-security, BD shared/public flags, and global-scope contracts.',
    tags: ['Shared L3Out', 'Inter-VRF', 'shared-rtctrl', 'shared-security', 'TEN-SHARED', 'Global Contract'],
    overview: 'Instead of building duplicate L3Out sub-interfaces and BGP sessions for every isolated VRF (`VRF-PROD`, `VRF-DEV`), EuroForge can deploy a **Shared L3Out**—hosting a single external peering (for example `L3OUT-SHARED-WAN` in `TEN-SHARED` / `VRF-SHARED`, or in `common`) and leaking routes cleanly across tenant VRFs. Because Cisco ACI isolates VRFs strictly in both the RIB and TCAM, a Shared L3Out requires **four synchronized building blocks**: (1) internal Bridge Domain subnets flagged **`Shared Between VRFs` (`shared`) + `public`** (note: **`fvRsBDToOut` is NOT required on consumer VRFs for Shared L3Out, OR wait—verify contract-driven leaking!**), (2) `l3extSubnet` flagged with **BOTH `shared-rtctrl` AND `shared-security`**, (3) a **Provider/Consumer Contract (`vzBrCP`)** with **`global`** (cross-tenant) or **`tenant`** (same-tenant multi-VRF) scope, and (4) matching **`import-security`** on the External EPG.',
    keyConcepts: [
      { term: 'Dual Scope Requirement on `l3extSubnet`: `shared-rtctrl` + `shared-security`', detail: 'In a Shared L3Out (`L3OUT-SHARED-WAN` in `VRF-SHARED`), checking **`Shared Route Control Subnet` (`shared-rtctrl`)** leaks the external prefix (`172.16.0.0/12`) into `VRF-PROD`’s routing table (`Route Installation`), while checking **`Shared Security Import Subnet` (`shared-security`)** exports the prefix-to-`pcTag` TCAM classification into `VRF-PROD` (`External EPG Classification`). Omitting *either* flag causes silent drops—packets either have no route or fail TCAM policy!' },
      { term: 'Internal BD Subnet Flags (`public` + `shared`) & Contract-Driven Leaking', detail: 'For `BD-WEB-101` (`10.101.1.1/24` in `VRF-PROD`) to reach `L3OUT-SHARED-WAN` in `VRF-SHARED`, `10.101.1.1/24` must be set to **`Advertised Externally` (`public`) AND `Shared Between VRFs` (`shared`)**, and `EPG-WEB` must bind a `global`-scoped contract (`CON-SHARED-WAN`) with `EXTEPG-SHARED-WAN` (in `TEN-SHARED`). Notice: in Shared L3Out, **the contract itself drives the route leak** into `VRF-SHARED` so `ALPHA-BL-105` advertises `10.101.1.0/24` outward!' },
      { term: 'Provider vs Consumer Subnet Placement Rules (EPG vs BD Subnet)', detail: 'In ACI inter-VRF / Shared L3Out contract engineering, **Consumer** Bridge Domain subnets (`shared` + `public` on `BD-WEB-101` if `EPG-WEB` is consumer) work cleanly, whereas **Provider** EPGs traditionally require defining the subnet under the **BD (`fvBD`)** (or under `EPG` `fvSubnet` when policy-based / intra-BD isolation applies)—in modern APIC `5.x/6.x`, BD-level `public` + `shared` works for both when `CON-SHARED-WAN` (`global` scope, exported to `TEN-PRODUCTION`) binds `EPG-WEB` and `EXTEPG-SHARED-WAN`.' },
      { term: 'Prefix Overlap Prohibition & `0.0.0.0/0` `aggregate-shared` Caveats', detail: 'Two VRFs leaking into the same `VRF-SHARED` L3Out **cannot** share overlapping `shared` BD CIDRs (`10.101.1.0/24` cannot exist in both `VRF-PROD` and `VRF-DEV`). When sharing a default route (`0.0.0.0/0`) across VRFs, use `0.0.0.0/0` with `shared-rtctrl` + `shared-security` (WITHOUT `aggregate-shared` if you only want to leak `0.0.0.0/0`; adding `aggregate-shared` leaks *all* external prefixes from `VRF-SHARED` into consumer VRFs).' }
    ],
    architectureDetails: [
      {
        term: 'Cross-VRF Shared L3Out Architecture (TEN-SHARED <-> TEN-PRODUCTION / TEN-DEVELOPMENT)',
        title: 'Cross-VRF Shared L3Out Architecture (TEN-SHARED <-> TEN-PRODUCTION / TEN-DEVELOPMENT)',
        detail: 'EuroForge Shared L3Out Route Leak & Contract Flow:\n```\n[TEN-PRODUCTION / VRF-PROD]                          [TEN-SHARED / VRF-SHARED]\n  BD-WEB-101 (10.101.1.1/24: public + shared)          L3OUT-SHARED-WAN (ALPHA-BL-105/106)\n  EPG-WEB <--- CON-SHARED-WAN (scope: global) -------> EXTEPG-SHARED-WAN\n     |                                                   - 172.16.0.0/12 (import-security,\n     | 1. Contract triggers BD leak -> VRF-SHARED RIB -> WAN              shared-rtctrl, shared-security)\n     | 2. shared-rtctrl leaks 172.16.0.0/12 -> VRF-PROD RIB\n     | 3. shared-security programs EXTEPG pcTag into VRF-PROD TCAM\n```'
      },
      {
        term: 'Exporting Contracts Across Tenants (`vzCPIf` Contract Interface)',
        title: 'Exporting Contracts Across Tenants (`vzCPIf` Contract Interface)',
        detail: 'When `L3OUT-SHARED-WAN` lives in `TEN-SHARED` and `EPG-WEB` lives in `TEN-PRODUCTION`, a `global`-scoped `vzBrCP` (`CON-SHARED-WAN`) defined in `TEN-SHARED` (with `EXTEPG-SHARED-WAN` as Provider or Consumer) must be **Exported** to `TEN-PRODUCTION` (`vzExport`), creating a **Contract Interface (`vzCPIf`)** inside `TEN-PRODUCTION` that `EPG-WEB` consumes/provides.'
      },
      {
        term: 'Preconditions & Operational Risk Warning',
        title: 'Preconditions & Operational Risk Warning',
        detail: 'Preconditions: Confirm zero IP subnet overlap among `TEN-PRODUCTION` (`10.101.1.0/24`), `TEN-DEVELOPMENT` (`10.201.1.0/24`), and `TEN-SHARED` (`10.90.0.0/24`) before enabling `shared` flags; verify `CON-SHARED-WAN` uses `global` scope (`tenant` scope fails across `TEN-SHARED` <-> `TEN-PRODUCTION`). Release Caveat: Verify Shared L3Out scale limits (number of leaked prefixes and consumer VRFs per leaf hardware generation) in Cisco APIC `6.0(x)` Verified Scalability Guide. Operational Risk: Sharing one L3Out across `VRF-PROD` and `VRF-DEV` shares BGP/WAN fate—a route leak or `Aggregate Shared` misconfiguration in `TEN-SHARED` impacts all attached VRFs simultaneously.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: To disconnect `VRF-DEV` (`TEN-DEVELOPMENT`) from `L3OUT-SHARED-WAN` without disturbing `VRF-PROD`, remove the `vzCPIf` contract binding on `EPG-DEV-APP` and uncheck `shared` on `BD-DEV-201` (`10.201.1.1/24`). ACI immediately withdraws `10.201.1.0/24` from `VRF-SHARED` and purges leaked `VRF-SHARED` prefixes from `VRF-DEV` RIB while leaving `VRF-PROD` intact.'
      }
    ],
    cliConfigs: [
      {
        title: 'Inspect Shared L3Out Subnets, Global Contract Export, and Shared BD Flags on APIC (Simulated evidence)',
        label: 'Inspect Shared L3Out Subnets, Global Contract Export, and Shared BD Flags on APIC (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
! Verify shared-rtctrl / shared-security scopes, global contract export, and BD shared+public flags
moquery -c l3extSubnet -f 'l3ext.Subnet.dn*"EXTEPG-SHARED-WAN"'
moquery -c vzBrCP -f 'vz.BrCP.name=="CON-SHARED-WAN"'
moquery -c vzCPIf -f 'vz.CPIf.dn*"TEN-PRODUCTION"'
moquery -c fvSubnet -f 'fv.Subnet.dn*"BD-WEB-101"'`
      },
      {
        title: 'Verify Cross-VRF Leaked Routes & TCAM Classification in VRF-PROD and VRF-SHARED on ALPHA-BL-105 (Simulated evidence)',
        label: 'Verify Cross-VRF Leaked Routes & TCAM Classification in VRF-PROD and VRF-SHARED on ALPHA-BL-105 (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
! Inspect leaked routes in VRF-PROD and VRF-SHARED on Node 115
show ip route 172.16.0.0/12 vrf TEN-PRODUCTION:VRF-PROD
show ip route 10.101.1.0/24 vrf TEN-SHARED:VRF-SHARED
show system internal actrl prefix vrf TEN-PRODUCTION:VRF-PROD
show zoning-rule scope 2818049`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `moquery` confirms `EXTEPG-SHARED-WAN` has `172.16.0.0/12` with `scope: import-security,shared-rtctrl,shared-security` and `CON-SHARED-WAN` (`scope: global`) exported via `vzCPIf` into `TEN-PRODUCTION`. On `ALPHA-BL-105`, `show ip route` shows `172.16.0.0/12` leaked into `VRF-PROD` (next-hop `VRF-SHARED`) and `10.101.1.0/24` leaked into `VRF-SHARED` for WAN advertisement.',
    comparisonTable: {
      title: 'Dedicated Per-VRF L3Out vs Shared L3Out Architecture',
      headers: ['Dimension', 'Dedicated L3Out per VRF', 'Shared L3Out (`TEN-SHARED` / `common`)'],
      rows: [
        ['BGP/OSPF Sessions & Sub-Interfaces', '1 L3Out + peer session per VRF (`vlan-3901`, `3902`)', 'Single L3Out + peering in `VRF-SHARED`'],
        ['Required `l3extSubnet` Scopes', '`import-security` (+ optional `rtctrl`)', '`import-security` + **`shared-rtctrl`** + **`shared-security`**'],
        ['Required BD Subnet Flags', '`public` + `fvRsBDToOut`', '`public` + **`shared`** (driven by contract)'],
        ['Contract Scope Required', '`context` (VRF) scope', '**`global`** (cross-tenant) or `tenant` (same-tenant)'],
        ['Failure Blast Radius', 'Isolated per VRF', 'Shared across all consumer VRFs']
      ]
    },
    troubleshooting: [
      {
        symptom: 'VRF-PROD receives 172.16.0.0/12 in show ip route (leaked from VRF-SHARED), yet traffic between EPG-WEB and 172.16.50.10 drops in TCAM',
        causes: [
          '`EXTEPG-SHARED-WAN` has `shared-rtctrl` checked (leaking the route) but is missing **`shared-security`**, so `VRF-PROD` lacks the `pcTag` classification entry in `actrlPfxEntry`.',
          '`CON-SHARED-WAN` was left at default `context` (VRF) scope instead of `global` scope, preventing `zoning-rule` generation across `VRF-SHARED` and `VRF-PROD`.'
        ],
        resolution: [
          'Verify `EXTEPG-SHARED-WAN` `l3extSubnet` (`172.16.0.0/12`) includes `import-security,shared-rtctrl,shared-security` and `CON-SHARED-WAN` has `scope: global`.',
          'Check `show system internal actrl prefix vrf TEN-PRODUCTION:VRF-PROD` and `show zoning-rule` on `Node 115` and `Node 111`.'
        ]
      },
      {
        symptom: '172.16.0.0/12 is leaked into VRF-PROD, but WAN-RTR-01 never learns 10.101.1.0/24 from L3OUT-SHARED-WAN',
        causes: [
          '`BD-WEB-101` subnet `10.101.1.1/24` has `public` checked but is missing **`shared` (`Shared Between VRFs`)**.',
          '`EPG-WEB` is not bound to `CON-SHARED-WAN` (`vzCPIf`), or `EPG-WEB` has no active deployed endpoint/static binding instantiating the BD on any leaf.'
        ],
        resolution: [
          'Enable both `Advertised Externally` (`public`) and `Shared Between VRFs` (`shared`) on `BD-WEB-101` `10.101.1.1/24`.',
          'Verify `show ip route 10.101.1.0/24 vrf TEN-SHARED:VRF-SHARED` on `ALPHA-BL-105` confirms the leaked BD route before checking BGP `advertised-routes`.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Building a Cross-Tenant Shared L3Out (`TEN-SHARED` -> `TEN-PRODUCTION`)',
      objectives: [
        'Leak `172.16.0.0/12` from `VRF-SHARED` into `VRF-PROD` (`shared-rtctrl` + `shared-security`) and leak `BD-WEB-101` (`10.101.1.1/24`) back into `VRF-SHARED`.',
        'Verify global-scoped contract enforcement (`CON-SHARED-WAN` via `vzCPIf`) across both VRFs.'
      ],
      steps: [
        'Inspect `EXTEPG-SHARED-WAN` `l3extSubnet` flags (`import-security,shared-rtctrl,shared-security`) and `CON-SHARED-WAN` `scope: global` via `moquery`.',
        'Check `BD-WEB-101` `fvSubnet` (`scope: public,shared`) and `TEN-PRODUCTION` `vzCPIf` contract interface.',
        'Verify `show ip route` in both `VRF-PROD` and `VRF-SHARED` on `ALPHA-BL-105` confirms symmetric bidirectional route leaking.'
      ]
    },
    interviewQA: [
      {
        q: 'In an ACI Shared L3Out, why do you need BOTH `shared-rtctrl` AND `shared-security` on the `l3extSubnet`?',
        a: 'B1-B2: `shared-rtctrl` leaks the routing entry into the other VRF’s routing table, while `shared-security` leaks the External EPG `pcTag` classification so contracts work in the consumer VRF. Senior Detail: Remembering the separation between **Route Installation** and **External EPG Classification**, `shared-rtctrl` instructs MP-BGP / RIB leaking to install `172.16.0.0/12` into `VRF-PROD`, whereas `shared-security` populates `VRF-PROD`’s hardware `actrlPfxEntry` table so `Node 111` and `Node 115` know `172.16.0.0/12` belongs to `EXTEPG-SHARED-WAN`’s `pcTag`. Missing `shared-security` creates a classic silent blackhole where routing looks healthy (`show ip route`) yet contracts drop every packet. Follow-up: What happens if you omit `import-security` and only check `shared-security`? Keep `import-security` checked as well so local `VRF-SHARED` classification stays valid.',
        difficulty: 'Foundation'
      },
      {
        q: 'Why does a Shared L3Out NOT require `fvRsBDToOut` on `BD-WEB-101` (`TEN-PRODUCTION`) to export `10.101.1.0/24` out `L3OUT-SHARED-WAN` (`TEN-SHARED`)?',
        a: 'B1-B2: In a Shared L3Out across different VRFs, the cross-VRF contract combined with `public` and `shared` flags on the BD subnet triggers the route leak into `VRF-SHARED`, where the L3Out exports it. Senior Detail: `fvRsBDToOut` only associates a Bridge Domain with an L3Out **inside the same VRF** (`VRF-PROD` -> `L3OUT-WAN-BGP`). Across VRFs (`VRF-PROD` -> `VRF-SHARED`), ACI leaks `10.101.1.0/24` into `VRF-SHARED` RIB when `10.101.1.1/24` is `public,shared` and `EPG-WEB` shares a `global` contract with `EXTEPG-SHARED-WAN`; once in `VRF-SHARED`, `L3OUT-SHARED-WAN` exports it externally. Follow-up: What if `10.101.1.1/24` is `shared` only (missing `public`)? It leaks to `VRF-SHARED` for internal shared services (`BD-SHARED-DNS-AD`) but is suppressed from external BGP advertisement!',
        difficulty: 'Intermediate'
      },
      {
        q: 'What breaks if `TEN-PRODUCTION` (`10.101.1.0/24`) and `TEN-DEVELOPMENT` (`10.101.1.0/24`, cloned sandbox!) both try to consume the same Shared L3Out in `TEN-SHARED`?',
        a: 'B1-B2: Overlapping subnets cannot share a single Shared L3Out VRF because `VRF-SHARED` has only one routing table and cannot hold two identical `10.101.1.0/24` routes pointing to different VRFs. Senior Detail: Leaking `10.101.1.0/24` from both `VRF-PROD` and `VRF-DEV` into `VRF-SHARED` causes immediate RIB conflict/ambiguity (`F1426` or asymmetric return traffic routing production replies into dev!). Overlapping tenants MUST use **dedicated per-VRF L3Outs** (using `sub-interface` tags `vlan-3901` and `vlan-3902` on the same physical Border Leaf port) plus NAT upstream on `FW-ALPHA-HA` rather than a Shared L3Out. Follow-up: Can a Shared L3Out work inside one tenant across two VRFs (`VRF-A` and `VRF-B`)? Yes, using `tenant`-scoped contracts instead of `global` contracts.',
        difficulty: 'Senior'
      },
      {
        q: 'Compare Shared L3Out (`TEN-SHARED`) vs dedicated per-VRF L3Outs over `sub-interface` trunks on `ALPHA-BL-105/106` for a multi-tenant enterprise.',
        a: 'B1-B2: Dedicated per-VRF L3Outs on `sub-interface` VLANs give clean VRF isolation, per-tenant BGP policies, and zero blast-radius sharing, whereas Shared L3Out reduces external BGP/interface count at the cost of coupled routing state and strict non-overlapping IP rules. Senior Detail: On `ALPHA-BL-105/106`, running `sub-interface` (`vlan-3901` for `VRF-PROD`, `vlan-3902` for `VRF-DEV`) over a single `100G` WAN trunk costs zero extra physical ports while preserving independent RIBs, separate `bgpPeerPfxPol` limits, and independent maintenance windows. Reserve Shared L3Out primarily for `TEN-SHARED` (`BD-SHARED-DNS-AD`) or environments where the external WAN router cannot terminate multiple VRF-lite sub-interfaces. Follow-up: What scale caveat applies to Shared L3Out? Leaked prefixes and `shared-security` `actrlPfxEntry` rules consume TCAM/LPM entries across every consumer VRF on every leaf hosting those consumer EPGs.',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Cisco APIC Layer 3 Networking Configuration Guide, Release 6.0(x)', url: REFS.apicL3Config60 },
      { label: 'Cisco ACI Design Guide — Shared L3Out & Multi-VRF Routing', url: REFS.aciDesignWp }
    ]
  });

  // =========================================================================
  // 10. aci5d3-l3out-firewall-integration-routing
  // =========================================================================
  addTopic(cisco, CAT, SUB_L3OUT, {
    id: 'aci5d3-l3out-firewall-integration-routing',
    title: 'L3Out to Perimeter/Internal Firewalls (FW-ALPHA-HA), Asymmetric Routing Hazards & Sub-Interface vPC SVI Restrictions',
    level: 'Expert',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Integrate stateful firewall clusters (FW-ALPHA-HA) cleanly with ALPHA-BL-105/106 using dual-VRF sandwich or routed L3Out designs, eliminating vPC SVI asymmetry, GARP/MAC-move traps, and release-qualified BFD/dynamic-routing caveats.',
    tags: ['Firewall', 'FW-ALPHA-HA', 'Asymmetric Routing', 'vPC SVI', 'Stateful HA', 'L3Out'],
    overview: 'Connecting stateful firewalls (`FW-ALPHA-HA`, `10.10.250.10` active VIP / `00:50:56:fa:01:10`) to Cisco ACI Border Leaves (`ALPHA-BL-105/106`) is where Layer 2 HA clustering collides with Layer 3 ECMP fabric forwarding. Unlike stateless routers, `FW-ALPHA-HA` drops return packets (`SYN-ACK` without `SYN` state) whenever dual Border Leaves (`Node 115` and `Node 116`) or vPC peer-links introduce **asymmetric paths** or **vPC SVI dynamic routing caveats**. Engineers must compare **Non-vPC Routed / Sub-Interface Peering** against **vPC `ext-svi` Peering to an Active/Standby VIP**, verify **Gratuitous ARP (`GARP`)** MAC convergence during HA failover, and respect release-qualified NX-OS ACI restrictions on **Sub-Interface over vPC** and **BFD/OSPF over vPC SVI**.',
    keyConcepts: [
      { term: 'Why `sub-interface` Cannot Run Over vPC & `ext-svi` vPC Rules', detail: 'In Cisco ACI, **routed sub-interfaces (`sub-interface`) are strictly unsupported on vPC bundles**—only **`ext-svi`** runs over a vPC (`vpc-BL-115-116`). When `FW-ALPHA-HA` connects via an L2 vPC port-channel (or downstream L2 HA switches) to `ALPHA-BL-105/106`, `ext-svi` assigns unique Side A (`10.10.250.2/28`) and Side B (`10.10.250.3/28`) SVI IPs on `Node 115` and `Node 116` sharing `vlan-3905` toward the firewall VIP `10.10.250.10`.' },
      { term: 'Stateful Asymmetric Routing Hazards (Two-L3Out & Dual-BL)', detail: 'Asymmetry occurs in two classic ways: (1) `ALPHA-BL-105` and `ALPHA-BL-106` connect independently to separate active/active firewall nodes without state sync, causing outbound packets to hit `Node 115` -> `FW-1` while return packets hit `FW-2` -> `Node 116`; or (2) `VRF-PROD` hosts both `FW-ALPHA-HA` and a bypass path (`L3OUT-WAN-BGP`), allowing asymmetric triangle routing around the firewall. Fix this with **Dual-VRF Sandwich (`VRF-UNTRUST` <-> `FW-ALPHA-HA` <-> `VRF-PROD`)** or **Active/Standby VIP + Preference Bias**.' },
      { term: 'Dynamic Routing & BFD Over vPC `ext-svi` (Release-Qualified Caveats)', detail: 'In ACI (`APIC 4.x/5.x/6.x`), running **static routing with IP SLA** toward a firewall HA VIP (`10.10.250.10`) over a vPC `ext-svi` is rock-solid. By contrast, running **OSPF/eBGP/BFD directly over a vPC `ext-svi`** carries strict release-qualified caveats (e.g., BFD over vPC SVI unsupported or restricted by platform generation; OSPF over vPC SVI requiring peer-link transit avoidance / specific APIC `4.2+`/`5.x`/`6.x` support matrices). Whenever dynamic routing + BFD is required, connect `FW-ALPHA-HA` via **non-vPC `sub-interface` or `l3-port`** links!' },
      { term: 'Firewall HA Failover & GARP / Endpoint Learning on `ext-svi`', detail: 'When `FW-ALPHA-HA` fails over from Primary to Secondary, the newly active firewall unit sends **Gratuitous ARP (`GARP`)** for VIP `10.10.250.10` (`00:50:56:fa:01:10` or updated failover MAC). Ensure the Bridge Domain/L3Out SVI (`vlan-3905`) and `IPG` do not rate-limit GARP via aggressive storm-control, and verify `show ip arp` on both `Node 115` and `Node 116` updates within milliseconds.' }
    ],
    architectureDetails: [
      {
        term: 'Two Firewall Integration Models: Dual-VRF Sandwich vs vPC SVI Active/Standby',
        title: 'Two Firewall Integration Models: Dual-VRF Sandwich vs vPC SVI Active/Standby',
        detail: 'Clean Stateful Firewall Topologies in EuroForge `DC-ALPHA`:\n```\nMODEL A: DUAL-VRF SANDWICH (Zero Bypass Risk)       MODEL B: vPC ext-svi TO HA VIP (Active/Standby)\n[WAN-RTR-01/02] -> [L3OUT-UNTRUST (VRF-UNTRUST)]    [ALPHA-BL-105 (.2)] ===vPC=== [Switch/FW HA]\n                         | (vlan-3905)                      |  vlan-3905         |\n                   [FW-ALPHA-HA]                    [ALPHA-BL-106 (.3)] ===vPC=== [FW-ALPHA-HA VIP .10]\n                         | (vlan-3906)              * Use Static + IP SLA (avoid BFD on vPC SVI!)\n[EPG-WEB/APP] <- [L3OUT-PROD-FW (VRF-PROD)]         * Both BLs route to single Active VIP 10.10.250.10\n```'
      },
      {
        term: 'Comparing L3Out-to-Firewall vs ACI Service Graph PBR',
        title: 'Comparing L3Out-to-Firewall vs ACI Service Graph PBR',
        detail: 'Use **Routed L3Out (`L3OUT-FW-STATIC` / `L3OUT-FW-BGP`)** for **North-South perimeter boundaries** (`VRF-UNTRUST` <-> `VRF-PROD` or `Internet` <-> `DMZ`) where `FW-ALPHA-HA` is the explicit L3 next-hop in the RIB. Reserve **Unmanaged Service Graph with PBR** (`10.10.250.10` / `00:50:56:fa:01:10`) for **East-West micro-inspection** inside `VRF-PROD` (e.g., inspecting `EPG-WEB` -> `EPG-APP` without changing BD gateways).'
      },
      {
        term: 'Preconditions & Operational Risk Warning',
        title: 'Preconditions & Operational Risk Warning',
        detail: 'Preconditions: Confirm `FW-ALPHA-HA` HA mode (Active/Standby shared virtual MAC vs Active/Active independent IPs), check APIC `6.0(x)` release notes before enabling BGP/OSPF/BFD on any vPC `ext-svi`, and verify `BD`/`L3Out` ARP timeout aligns with firewall MAC aging (`300 s`). Operational Risk: Enabling BGP or OSPF across a vPC `ext-svi` without release verification—or allowing `Node 115` and `Node 116` to split traffic across two unsynchronized firewall nodes—causes silent TCP state drops (`SYN-ACK` dropped by peer firewall) that look intermittent to users.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: Before migrating `FW-ALPHA-HA` from static vPC `ext-svi` to dynamic BGP `sub-interface` (or changing VRF sandwich routing), maintain the static route with higher preference (`pref: 200` floating static) alongside BGP (`AD 20`). If dynamic routing flaps or triggers asymmetry, shut down the new BGP peering (`adminSt: disabled`), allowing the floating static route toward VIP `10.10.250.10` to resume forwarding immediately.'
      }
    ],
    cliConfigs: [
      {
        title: 'Inspect Firewall SVI L3Out, Side A/B IPs, and ARP/Next-Hop Tracking on APIC (Simulated evidence)',
        label: 'Inspect Firewall SVI L3Out, Side A/B IPs, and ARP/Next-Hop Tracking on APIC (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
! Verify ext-svi path attachment, Side A/B SVI IPs, and static/IP SLA tracking for FW-ALPHA-HA
moquery -c l3extRsPathL3OutAtt -f 'l3ext.RsPathL3OutAtt.dn*"L3OUT-FW-INET"'
moquery -c l3extMember -f 'l3ext.Member.dn*"L3OUT-FW-INET"'
moquery -c ipNexthopP -f 'ip.NexthopP.dn*"L3OUT-FW-INET"'`
      },
      {
        title: 'Verify Firewall VIP ARP Resolution, vPC Consistency, and Return-Path Symmetry on ALPHA-BL-105 (Simulated evidence)',
        label: 'Verify Firewall VIP ARP Resolution, vPC Consistency, and Return-Path Symmetry on ALPHA-BL-105 (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
! Run on ALPHA-BL-105 (Node 115)
show ip arp 10.10.250.10 vrf TEN-PRODUCTION:VRF-PROD
show vpc brief
show ip route 0.0.0.0/0 vrf TEN-PRODUCTION:VRF-PROD
show ip route 10.101.1.0/24 vrf TEN-PRODUCTION:VRF-PROD`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `l3extRsPathL3OutAtt` confirms `ifInstT: ext-svi` (`vlan-3905`) over `vpc-BL-115-116` with `Side A` (`10.10.250.2/28`) and `Side B` (`10.10.250.3/28`) targeting `10.10.250.10`. On `ALPHA-BL-105`, `show ip arp` resolves `10.10.250.10` to `0050.56fa.0110` (`00:50:56:fa:01:10`), `show vpc brief` reports `up` consistency, and `0.0.0.0/0` points deterministically to `10.10.250.10`.',
    comparisonTable: {
      title: 'ACI L3Out-to-Firewall Connectivity Patterns Compared',
      headers: ['Pattern', 'Interface Type', 'Routing Protocol / Detection', 'Asymmetry Risk', 'Recommended When'],
      rows: [
        ['vPC `ext-svi` to HA VIP', '`ext-svi` (`vlan-3905`)', 'Static + IP SLA (`BFD` caveated)', 'Low (single Active VIP `10.10.250.10`)', 'Active/Standby HA firewall behind vPC'],
        ['Dedicated Routed Links', '`sub-interface` / `l3-port`', 'eBGP + BFD (`150 ms`)', 'Medium unless Active/Backup `LP` set', 'Routed firewall clusters supporting BGP/BFD'],
        ['Dual-VRF Sandwich', '`sub-int` or `ext-svi` x2 VRFs', 'Static/eBGP per VRF', 'Very Low (physically forced through FW)', 'Strict untrusted/DMZ-to-production inspection']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Outbound TCP SYN from EPG-WEB reaches Internet via ALPHA-BL-105 and FW-ALPHA-HA, but return SYN-ACK drops after firewall HA failover',
        causes: [
          '`Node 115` or `Node 116` ARP cache on `vlan-3905` retained the stale standby MAC because GARP packets were filtered or rate-limited on the vPC trunk.',
          'IP SLA tracking on `Node 115` pointed to a physical member IP instead of the active VIP `10.10.250.10`, leaving a dead next-hop in RIB.'
        ],
        resolution: [
          'Check `show ip arp 10.10.250.10 vrf TEN-PRODUCTION:VRF-PROD` on both `Node 115` and `Node 116` against `FW-ALPHA-HA` active virtual MAC (`00:50:56:fa:01:10`).',
          'Verify firewall GARP transmission on failover and ensure storm-control allows broadcast ARP on `IPG-L3OUT-WAN`.'
        ]
      },
      {
        symptom: 'TCP connections drop randomly with asymmetric state errors when FW-ALPHA-HA connects via two separate routed sub-interfaces to Node 115 and Node 116',
        causes: [
          'ECMP load-balances outbound flows across `Node 115` and `Node 116`, while `FW-ALPHA-HA` returns traffic only to `Node 115` (or runs Active/Active without full session sync across nodes).',
          'Both Border Leaves advertise `10.101.1.0/24` with identical `MED`/AS-Path while inbound/outbound preferences diverge.'
        ],
        resolution: [
          'Bias `Local Preference` (`200` vs `100`) and `AS-Path Prepend` / `MED` so both outbound and inbound flows deterministically prefer `Node 115` (with `Node 116` as warm standby).',
          'Alternatively, terminate `FW-ALPHA-HA` via a shared HA VIP (`10.10.250.10`) over `ext-svi` vPC so both Border Leaves reach the same stateful chassis.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Engineering a Stateful Dual-VRF Firewall L3Out Without Asymmetric Drops',
      objectives: [
        'Verify `ext-svi` (`vlan-3905`) vPC attachment and Side A/B addressing toward `FW-ALPHA-HA` (`10.10.250.10`).',
        'Verify `show ip arp` MAC convergence and deterministic symmetric routing across `ALPHA-BL-105/106`.'
      ],
      steps: [
        'Inspect `l3extRsPathL3OutAtt`, `l3extMember`, and `ipNexthopP` for `L3OUT-FW-INET` via `moquery`.',
        'Verify `show ip arp 10.10.250.10` and `show vpc brief` on `Node 115` and `Node 116` match active MAC `0050.56fa.0110`.',
        'Trace outbound `0.0.0.0/0` and return `10.101.1.0/24` paths to confirm zero firewall bypass or split-chassis asymmetry.'
      ]
    },
    interviewQA: [
      {
        q: 'Why can you NOT deploy a routed `sub-interface` over a vPC between `ALPHA-BL-105/106` and `FW-ALPHA-HA`?',
        a: 'B1-B2: vPC is a Layer 2 multi-chassis bundle across two switches, whereas a routed sub-interface is a pure Layer 3 link bound to a single leaf; ACI requires `ext-svi` for vPC L3Outs. Senior Detail: On `ALPHA-BL-105/106`, a vPC appears as one L2 port-channel to the downstream switch or `FW-ALPHA-HA`, so L3 termination must sit on a VLAN SVI (`ext-svi`) with unique Side A (`10.10.250.2`) and Side B (`10.10.250.3`) IPs on each Border Leaf. If you attempt `ifInstT: sub-interface` on a vPC policy group, APIC immediately rejects the binding. Follow-up: What if the firewall connects to separate ports on `Node 115` and `Node 116` without vPC? Then `sub-interface` (`vlan-3905`) works cleanly and supports BFD.',
        difficulty: 'Foundation'
      },
      {
        q: 'How does a Dual-VRF Sandwich (`VRF-UNTRUST` <-> `FW-ALPHA-HA` <-> `VRF-PROD`) eliminate firewall bypass and asymmetric routing?',
        a: 'B1-B2: Putting external WAN/Internet links in `VRF-UNTRUST` and internal servers in `VRF-PROD` makes it physically impossible for packets to route between them inside ACI without passing through the firewall. Senior Detail: In a single-VRF design hosting both `L3OUT-WAN-BGP` and `L3OUT-FW-INET`, a single accidental `export-rtctrl` or contract change can allow ACI to route around `FW-ALPHA-HA`. Splitting `L3OUT-UNTRUST` into `VRF-UNTRUST` and `L3OUT-FW-PROD` into `VRF-PROD` provides hard RIB separation—the only L3 path between untrusted external networks and `BD-WEB-101` crosses `FW-ALPHA-HA`’s untrust and trust interfaces. Follow-up: What is the operational cost of a Dual-VRF Sandwich? Two L3Outs and two sub-interfaces/SVIs on `Node 115/116` instead of one.',
        difficulty: 'Intermediate'
      },
      {
        q: 'What release-qualified caveats must you check before running OSPF, eBGP, or BFD over an `ext-svi` vPC toward `FW-ALPHA-HA`?',
        a: 'B1-B2: Always verify the exact APIC release matrix because BFD over vPC `ext-svi` has platform/release restrictions and dynamic routing over vPC SVIs can trigger peer-link transit hazards. Senior Detail: Historically in ACI, **BFD over vPC `ext-svi`** is unsupported or hardware-restricted on many NX-OS ACI releases (whereas BFD on `l3-port`/`sub-interface` is broadly supported), and **OSPF/BGP over vPC SVI** must avoid L2 transit across the vPC peer-link (`l3extLoopBackIfP` / SVIs must follow Cisco’s supported vPC L3Out topology rules in APIC `5.x/6.x` guides). When dynamic routing + BFD is mandatory, use non-vPC point-to-point `sub-interface` links; when vPC `ext-svi` to a shared HA VIP is used, pair static routes with IP SLA tracking. Follow-up: How does IP SLA behave over vPC `ext-svi`? Each Border Leaf independently probes `10.10.250.10` from its Side A/B SVI IP.',
        difficulty: 'Senior'
      },
      {
        q: 'Compare routing North-South firewall traffic through an L3Out vs steering East-West traffic through `FW-ALPHA-HA` using an ACI Service Graph with PBR.',
        a: 'B1-B2: L3Out places `FW-ALPHA-HA` in the routing table at the fabric perimeter for north-south traffic, whereas PBR Service Graphs keep `Anycast Gateway` routing inside ACI and redirect specific east-west EPG contracts to `FW-ALPHA-HA`. Senior Detail: Using L3Out for north-south perimeter inspection is simpler, avoids PBR hash/health-group complexity, and gives clear RIB visibility (`show ip route`). Conversely, for east-west inspection between `EPG-WEB` and `EPG-APP` inside `VRF-PROD`, forcing traffic out an L3Out would require splitting subnets across VRFs and losing ACI’s distributed Anycast Gateway—so Unmanaged L4-L7 Service Graph with PBR (`10.10.250.10` / `00:50:56:fa:01:10`) keeps Anycast Gateway routing intact while redirecting only contracted flows to `FW-ALPHA-HA`. Follow-up: Can both L3Out and PBR Service Graph coexist on the same `FW-ALPHA-HA` cluster? Yes, on separate sub-interfaces/VLANs (`vlan-3905` for L3Out vs `vlan-3910` for PBR).',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Cisco APIC Layer 3 Networking Configuration Guide, Release 6.0(x)', url: REFS.apicL3Config60 },
      { label: 'Cisco ACI Design Guide — Firewall Integration & vPC L3Out Caveats', url: REFS.aciDesignWp }
    ]
  });

  // =========================================================================
  // 11. aci5d3-l3out-blueprints-01-to-05-wan-edge
  // =========================================================================
  addTopic(cisco, CAT, SUB_L3OUT, {
    id: 'aci5d3-l3out-blueprints-01-to-05-wan-edge',
    title: 'ACI L3Out Blueprints #01–#05: Single External Router, Dual Border Leaves HA, Redundant BGP WAN-RTR-01/02, OSPF Core & Firewall Routed L3Out',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Deploy production-ready ACI L3Out Blueprints #01 through #05 for EuroForge DC-ALPHA edge connectivity, covering single-router lab edges, dual-BL ECMP HA, 4-session eBGP to WAN-RTR-01/02, OSPF NSSA core, and routed FW-ALPHA-HA.',
    tags: ['L3Out Blueprints', 'Blueprint #01-#05', 'WAN Edge', 'HA', 'eBGP', 'OSPF', 'Firewall'],
    overview: 'Standardizing L3Out architectures across enterprise sites eliminates ad-hoc encapsulation conflicts, asymmetric firewall drops, and missing Spine Route Reflector dependencies. **ACI L3Out Blueprint #01 through #05** codify the five core physical and routing edge patterns in EuroForge `DC-ALPHA` (`Pod 1`): **ACI L3Out Blueprint #01** (Single External Router for lab/branch edge), **ACI L3Out Blueprint #02** (Dual Border Leaves HA on `ALPHA-BL-105/106`), **ACI L3Out Blueprint #03** (Redundant BGP to `WAN-RTR-01/02` in `AS 65500`), **ACI L3Out Blueprint #04** (OSPF Core Connectivity via `p2p` NSSA/Regular areas), and **ACI L3Out Blueprint #05** (Firewall Routed L3Out to `FW-ALPHA-HA`). Every blueprint explicitly binds `L3DOM-WAN-BGP`, `VP-L3OUT-STATIC` (`3901-3910`), and contract policy separately from RIB installation.',
    keyConcepts: [
      { term: 'ACI L3Out Blueprint #01: Single External Router (Lab / Edge Baseline)', detail: 'Connects one Border Leaf (`ALPHA-BL-105` `Eth1/47`, `sub-interface` `vlan-3901`) to a single upstream router (`WAN-RTR-01`) via static routes or single-session eBGP (`AS 65100` <-> `AS 65500`). Minimal complexity for staging or non-redundant branch pods—explicitly carries a single-node/single-link SPOF and is unsuitable for production ERP traffic.' },
      { term: 'ACI L3Out Blueprint #02: Dual Border Leaves HA (Active-Active ECMP)', detail: 'Spreads uplinks across `ALPHA-BL-105` (`Node 115`) and `ALPHA-BL-106` (`Node 116`) using independent non-vPC `sub-interface` or `l3-port` interfaces, unique `rtrId` (`10.255.115.1` / `10.255.116.1`), and Spine MP-BGP Route Reflectors (`ALPHA-SPINE-101/102`). Compute leaves (`Node 111..114`) ECMP-hash across both Border Leaf TEPs.' },
      { term: 'ACI L3Out Blueprint #03: Redundant BGP to WAN-RTR-01/02 (Cross-Connected)', detail: 'Pairs `ALPHA-BL-105/106` (`AS 65100`) with `WAN-RTR-01/02` (`AS 65500`) using either pairwise direct links (`BL-105` <-> `RTR-01`, `BL-106` <-> `RTR-02`) or 4-session full-mesh cross-links via `sub-interface` tags (`vlan-3901/3902`), BFD (`50 ms x 3`), `bgpPeerPfxPol` prefix ceiling (`5000`), and `BD-WEB-101`/`BD-ERP-104` `fvRsBDToOut` links.' },
      { term: 'ACI L3Out Blueprint #04 & #05: OSPF Core & Firewall Routed L3Out', detail: '**ACI L3Out Blueprint #04 (OSPF Core Connectivity)** peers `Node 115/116` to Catalyst 9500 core routers over `p2p` `sub-interface` links in `Regular` or `NSSA` Area `0.0.0.10` with matched `MTU 9000`. **ACI L3Out Blueprint #05 (Firewall Routed L3Out)** attaches `FW-ALPHA-HA` (`10.10.250.10` active VIP) either via `ext-svi` vPC (`vlan-3905`) + IP SLA tracking or routed `sub-interface` links with active/standby path preference to avoid stateful asymmetry.' }
    ],
    architectureDetails: [
      {
        term: 'ACI L3Out Blueprints #01–#05 Reference Matrix & Topology',
        title: 'ACI L3Out Blueprints #01–#05 Reference Matrix & Topology',
        detail: 'EuroForge `DC-ALPHA` Blueprints `#01`–`#05` (`Node 115/116`):\n```\n#01 Single Router   : [BL-105 Eth1/47.3901] -------- eBGP/Static --------> [WAN-RTR-01] (SPOF)\n#02 Dual BL HA      : [BL-105] + [BL-106] <-- MP-BGP Spine ECMP --> [Compute Leaf 111..114]\n#03 Redundant BGP   : [BL-105/106 (AS 65100)] <= 2x/4x eBGP + BFD => [WAN-RTR-01/02 (AS 65500)]\n#04 OSPF Core       : [BL-105/106] <== p2p NSSA/Regular Area 0.0.0.10 ==> [Core Cat9500]\n#05 Firewall Routed : [BL-105/106] == vPC ext-svi (.2/.3) + IP SLA ==> [FW-ALPHA-HA VIP .10]\n```'
      },
      {
        term: 'Uniform Contract & BD Association Discipline Across Blueprints #01–#05',
        title: 'Uniform Contract & BD Association Discipline Across Blueprints #01–#05',
        detail: 'Across all five blueprints, `BD-WEB-101` (`10.101.1.1/24`) and `BD-ERP-104` (`10.104.1.1/24`) require `public` scope and `fvRsBDToOut` targeting the active L3Out, while `BD-APP-102` and `BD-DB-103` remain `private`. Security enforcement stays decoupled inside `EXTEPG-CORP-WAN` (`import-security` `172.16.0.0/12`) + `CON-WAN-TO-WEB` (`TCP/443`).'
      },
      {
        term: 'Preconditions & Operational Risk Warning',
        title: 'Preconditions & Operational Risk Warning',
        detail: 'Preconditions: Confirm `VP-L3OUT-STATIC` (`3901-3910`) is dedicated exclusively to `L3DOM-WAN-BGP`, verify `Spine RR` (`ALPHA-SPINE-101/102`) is active, and verify `FW-ALPHA-HA` HA mode before picking Blueprint `#05` (`ext-svi` vs `sub-interface`). Operational Risk: Deploying Blueprint `#01` in production or mixing vPC `sub-interface` in Blueprint `#03`/`#04` creates either single-node outage exposure or immediate APIC deployment faults.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: Build each new blueprint (`#02`–`#05`) under a distinct `l3extOut` name (`L3OUT-WAN-BGP-V2`) on standby sub-interfaces (`vlan-3908/3909`) before removing `fvRsBDToOut` from the legacy L3Out. If validation fails on `Node 115/116`, detach `fvRsBDToOut` from the new L3Out and shut down its `l3extLIfP` interfaces while legacy routing continues uninterrupted.'
      }
    ],
    cliConfigs: [
      {
        title: 'Audit Blueprint #01-#05 L3Out Profiles, Node IDs, and Interface Encapsulations on APIC (Simulated evidence)',
        label: 'Audit Blueprint #01-#05 L3Out Profiles, Node IDs, and Interface Encapsulations on APIC (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
! Verify L3Out blueprints deployed in TEN-PRODUCTION
moquery -c l3extOut -f 'l3ext.Out.dn*"TEN-PRODUCTION"' | grep -E "dn|enforceRtctrl"
moquery -c l3extRsNodeL3OutAtt -f 'l3ext.RsNodeL3OutAtt.dn*"TEN-PRODUCTION"' | grep -E "dn|rtrId|rtrIdLoopBack"
moquery -c l3extRsPathL3OutAtt -f 'l3ext.RsPathL3OutAtt.dn*"TEN-PRODUCTION"' | grep -E "dn|ifInstT|encap|addr"`
      },
      {
        title: 'Verify Blueprint #03 Redundant BGP + BFD and Blueprint #05 Firewall VIP ARP on ALPHA-BL-105/106 (Simulated evidence)',
        label: 'Verify Blueprint #03 Redundant BGP + BFD and Blueprint #05 Firewall VIP ARP on ALPHA-BL-105/106 (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
! Verify Blueprint #03 BGP/BFD and Blueprint #05 Firewall ARP on Node 115
show bgp ipv4 unicast summary vrf TEN-PRODUCTION:VRF-PROD
show bfd neighbors vrf TEN-PRODUCTION:VRF-PROD
show ip ospf neighbors vrf TEN-PRODUCTION:VRF-PROD
show ip arp 10.10.250.10 vrf TEN-PRODUCTION:VRF-PROD`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `moquery` confirms `L3OUT-WAN-BGP` (`Blueprint #03`, `Node 115/116`, `sub-interface` `vlan-3901/3902`), `L3OUT-CORE-OSPF` (`Blueprint #04`, `vlan-3903`), and `L3OUT-FW-INET` (`Blueprint #05`, `ext-svi` `vlan-3905`). On `ALPHA-BL-105`, eBGP sessions to `WAN-RTR-01/02` are `Established` with `BFD Up`, OSPF is `FULL`, and `FW-ALPHA-HA` VIP `10.10.250.10` resolves cleanly.',
    comparisonTable: {
      title: 'ACI L3Out Blueprints #01–#05 Architectural Selection Matrix',
      headers: ['Blueprint', 'Border Leaves', 'Interface Type', 'Protocol / Tracking', 'Primary Design Strength'],
      rows: [
        ['ACI L3Out Blueprint #01: Single External Router', '`ALPHA-BL-105` only', '`sub-interface` / `l3-port`', 'Static or single eBGP', 'Simple branch/lab baseline (non-HA)'],
        ['ACI L3Out Blueprint #02: Dual Border Leaves HA', '`ALPHA-BL-105` + `106`', '`sub-interface` / `l3-port`', 'eBGP/OSPF + Spine MP-BGP', 'Eliminates single Border Leaf SPOF'],
        ['ACI L3Out Blueprint #03: Redundant BGP `WAN-RTR-01/02`', '`ALPHA-BL-105` + `106`', '`sub-interface` (`vlan-3901/3902`)', 'eBGP (`65100`<->`65500`) + BFD', 'Recommended enterprise WAN standard'],
        ['ACI L3Out Blueprint #04: OSPF Core Connectivity', '`ALPHA-BL-105` + `106`', '`sub-interface` (`p2p`)', 'OSPF `Regular`/`NSSA` + BFD', 'Dynamic legacy Catalyst core integration'],
        ['ACI L3Out Blueprint #05: Firewall Routed L3Out', '`ALPHA-BL-105` + `106`', '`ext-svi` vPC (or `sub-int` biased)', 'Static + IP SLA (or biased eBGP)', 'Zero-asymmetry stateful perimeter inspection']
      ]
    },
    troubleshooting: [
      {
        symptom: 'In ACI L3Out Blueprint #03, Node 115 and Node 116 both peer with WAN-RTR-01/02, yet losing Node 115 causes 90+ seconds of partial traffic loss',
        causes: [
          'BFD was left disabled on `bgpPeerP` or `bfdIfPol` was missing from `l3extLIfP`, forcing reliance on 180s BGP hold timers if fiber stays up behind a media path.',
          'Only one of the two Border Leaves had `fvRsBDToOut` / outbound export active, or `WAN-RTR-02` lacked return prefix installation.'
        ],
        resolution: [
          'Attach `bfdIfPol` (`50 ms x 3`) to `l3extLIfP` and verify `show bfd neighbors` shows `Up` across all four/two eBGP sessions.',
          'Confirm `advertised-routes` to both `WAN-RTR-01` and `WAN-RTR-02` includes `10.101.1.0/24` and `10.104.1.0/24` from both `Node 115` and `Node 116`.'
        ]
      },
      {
        symptom: 'In ACI L3Out Blueprint #02, traffic works when servers sit on Node 115-connected racks, but fails from compute leaf Node 111',
        causes: [
          'Fabric **Spine MP-BGP Route Reflector** (`bgpRRNodePEp`) is unconfigured or Spine-to-Node-111 MP-BGP peering is down.',
          'External routes exist in `Node 115` VRF RIB, but `Node 111` never learns them via VPNv4.'
        ],
        resolution: [
          'Run `show bgp l2vpn evpn summary` / `show bgp vpnv4 unicast vrf TEN-PRODUCTION:VRF-PROD` on `Node 111` and verify `ALPHA-SPINE-101/102` RR sessions are `Established`.',
          'Check `moquery -c bgpRRNodePEp` on `APIC-ALPHA-01` and verify Fabric BGP AS `65100`.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Validating ACI L3Out Blueprints #03 (Redundant eBGP) and #05 (Firewall vPC SVI)',
      objectives: [
        'Deploy and audit **ACI L3Out Blueprint #03** across `ALPHA-BL-105/106` and `WAN-RTR-01/02` with `BFD` enabled.',
        'Verify **ACI L3Out Blueprint #05** (`ext-svi` vPC + IP SLA) maintains stateful symmetry toward `FW-ALPHA-HA`.'
      ],
      steps: [
        'Run `moquery` on `APIC-ALPHA-01` to inspect `l3extOut`, `l3extRsNodeL3OutAtt`, and `l3extRsPathL3OutAtt` for Blueprints `#03` and `#05`.',
        'Verify `show bgp ipv4 unicast summary` and `show bfd neighbors` on `Node 115` and `Node 116`.',
        'Test failing `Node 115` `Eth1/47` and confirm `Node 111` converges outbound traffic to `Node 116` in sub-second time.'
      ]
    },
    interviewQA: [
      {
        q: 'In ACI L3Out Blueprint #03 (Redundant BGP to WAN-RTR-01/02), what is the benefit of full-mesh 4-session eBGP vs 2-session pairwise eBGP?',
        a: 'B1-B2: Four-session eBGP (each Border Leaf peering with both WAN routers) survives a simultaneous failure of `ALPHA-BL-105` AND `WAN-RTR-02`, whereas 2-session pairwise peering would lose all connectivity in that cross-failure scenario. Senior Detail: With 2-session pairwise links (`Node 115` <-> `WAN-RTR-01`, `Node 116` <-> `WAN-RTR-02`), losing `Node 115` and `WAN-RTR-02` simultaneously partitions `DC-ALPHA` from the WAN unless `WAN-RTR-01` and `WAN-RTR-02` share an iBGP cross-link (which still fails if each Border Leaf loses its local peer). Adding two diagonal `sub-interface` VLANs (`vlan-3901/3902`) gives a full 4-session mesh across just two physical `100G` ports per Border Leaf—or 4 physical ports if optics diversity is mandated. Follow-up: Does 4-session eBGP increase ECMP complexity? Compute leaves still see two Border Leaf TEPs (`Node 115/116`), while each Border Leaf sees two WAN next-hops.',
        difficulty: 'Foundation'
      },
      {
        q: 'Why does ACI L3Out Blueprint #04 recommend Point-to-Point (`p2p`) `sub-interface` links over Broadcast `ext-svi` vPC for OSPF core connectivity?',
        a: 'B1-B2: `p2p` `sub-interface` links skip OSPF DR/BDR election, support BFD cleanly, and eliminate vPC peer-link asymmetric forwarding hazards. Senior Detail: In Blueprint `#04`, running OSPF over an `ext-svi` vPC places both `ALPHA-BL-105` and `ALPHA-BL-106` onto a shared broadcast VLAN with the core routers—causing DR/BDR wait timers (`40 s`), potential peer-link transit loops if a core switch fails partially, and BFD release caveats on vPC SVIs. Separate non-vPC `sub-interface` links with `ospfIfPol` `nwT: p2p` converge in sub-second time with BFD. Follow-up: What must match on both ends of `p2p` OSPF links? Area ID, Area Type (`Regular` vs `NSSA`), Network Type (`p2p`), MTU, and authentication.',
        difficulty: 'Intermediate'
      },
      {
        q: 'Why does ACI L3Out Blueprint #05 warn against ECMP across two unsynchronized active firewall interfaces when connecting `FW-ALPHA-HA`?',
        a: 'B1-B2: ECMP can send outbound packets to one firewall node and return packets to the other, causing stateful TCP session drops. Senior Detail: Unlike stateless `WAN-RTR-01/02` in Blueprint `#03`, `FW-ALPHA-HA` tracks bidirectional TCP sequence state. If Blueprint `#05` terminates on two separate active/active firewall units without sub-millisecond session-state synchronization, ECMP hashing on `Node 111` splits flows across `Node 115` and `Node 116` asymmetrically. Use an Active/Standby VIP (`10.10.250.10`) over `ext-svi` vPC + IP SLA, or bias routing (`Local-Pref 200` / `100` + `AS-Prepend`) on routed `sub-interface` links so one firewall unit handles active flows deterministically. Follow-up: What happens during failover on `ext-svi` vPC? `FW-ALPHA-HA` sends GARP for `00:50:56:fa:01:10` to update `Node 115/116` ARP tables.',
        difficulty: 'Senior'
      },
      {
        q: 'A manager asks to skip ACI L3Out Blueprint #02 and deploy Blueprint #01 temporarily for six months during ERP launch to save two 25G transceivers. How do you defend Blueprint #02/#03?',
        a: 'B1-B2: Blueprint #01 creates a single point of failure where any Border Leaf reload, optic fault, or APIC firmware upgrade cuts off the entire fabric from the WAN. Senior Detail: In ACI, leaf upgrades (`maintenance groups`) upgrade `Even` and `Odd` nodes sequentially (`Node 115` then `Node 116`) assuming dual-homed redundancy. With Blueprint #01 (`Node 115` only), routine APIC security patching or a single SFP failure isolates `TEN-PRODUCTION` completely, and retrofitting `Node 116` later requires change windows and re-verifying `L3DOM-WAN-BGP` and `WAN-RTR-02` routing. Deploying Blueprint `#02`/`#03` day one aligns with ACI maintenance group upgrade automation. Follow-up: How do you test Blueprint `#03` failover safely before go-live? Drain `Node 115` via `Maintenance Mode` or shut `Eth1/47` during UAT and measure ping/TCP loss toward `BD-WEB-101`.',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Cisco APIC Layer 3 Networking Configuration Guide, Release 6.0(x)', url: REFS.apicL3Config60 },
      { label: 'Cisco ACI Design Guide — Redundant Border Leaf & L3Out Blueprints', url: REFS.aciDesignWp }
    ]
  });

  // =========================================================================
  // 12. aci5d3-l3out-blueprints-06-to-10-enterprise
  // =========================================================================
  addTopic(cisco, CAT, SUB_L3OUT, {
    id: 'aci5d3-l3out-blueprints-06-to-10-enterprise',
    title: 'ACI L3Out Blueprints #06–#10: Internet Default Route + Fallback, Corporate WAN (172.16.0.0/12), Shared Services (TEN-SHARED), Multi-Tenant VRF-Aware & Near-Hitless Migration',
    level: 'Expert',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Implement enterprise ACI L3Out Blueprints #06 through #10: scoped 0.0.0.0/0 Internet + fallback, 172.16.0.0/12 Corporate WAN, TEN-SHARED Shared Services L3Out, Multi-Tenant sub-interface L3Out, and near-hitless DC migration.',
    tags: ['L3Out Blueprints', 'Blueprint #06-#10', 'Corporate WAN', 'TEN-SHARED', 'Multi-Tenant', 'DC Migration'],
    overview: 'Beyond physical peering patterns, enterprise architects must standardize logical routing, multi-tenancy, and brownfield migration workflows. **ACI L3Out Blueprint #06 through #10** cover the five production enterprise overlays in EuroForge: **ACI L3Out Blueprint #06** (Internet Default Route `0.0.0.0/0` + Fallback), **ACI L3Out Blueprint #07** (Corporate WAN `172.16.0.0/12` via `L3OUT-WAN-BGP`), **ACI L3Out Blueprint #08** (Shared Services L3Out in `TEN-SHARED`), **ACI L3Out Blueprint #09** (Multi-Tenant VRF-Aware L3Out multiplexing `sub-interface` VLANs), and **ACI L3Out Blueprint #10** (Zero-Downtime / Near-Hitless DC Migration Into ACI L3Out—achieving sub-second gateway/routing cutover windows, while noting this is not zero downtime and not zero packet loss across ARP/BGP convergence).',
    keyConcepts: [
      { term: 'ACI L3Out Blueprint #06 & #07: Internet Default + Fallback & Corporate WAN (`172.16.0.0/12`)', detail: '**ACI L3Out Blueprint #06 (Internet Default Route + Fallback)** imports `0.0.0.0/0` from `L3OUT-FW-INET` (`import-rtctrl` WITHOUT `aggregate-import`) with primary `LP 200` on `Node 115` and fallback `LP 100` (or tracked floating static `pref 220`) on `Node 116`, never exporting `0.0.0.0/0` to WAN. **ACI L3Out Blueprint #07 (Corporate WAN `172.16.0.0/12`)** connects `L3OUT-WAN-BGP` (`EXTEPG-CORP-WAN` `172.16.0.0/12` `import-security`), binds `CON-WAN-TO-WEB` (`TCP/443`), and exports only `BD-WEB-101` and `BD-ERP-104` (`public` + `fvRsBDToOut`).' },
      { term: 'ACI L3Out Blueprint #08: Shared Services L3Out (`TEN-SHARED`)', detail: '**ACI L3Out Blueprint #08** centralizes external connectivity inside `TEN-SHARED` / `VRF-SHARED` alongside `BD-SHARED-DNS-AD` (`10.90.0.1/24`, `public + shared`). Consumer VRFs (`VRF-PROD`, `VRF-DEV`) receive external prefixes via `shared-rtctrl` + `shared-security` and `global`-scoped contracts exported via `vzCPIf`, eliminating per-tenant L3Out duplication when IP ranges do not overlap.' },
      { term: 'ACI L3Out Blueprint #09: Multi-Tenant VRF-Aware L3Out (Sub-Interface Trunking)', detail: '**ACI L3Out Blueprint #09** multiplexes isolated tenant VRFs across the same physical `100G` Border Leaf ports (`Eth1/47-48`) using separate `l3extOut` objects per tenant—`TEN-PRODUCTION` (`L3OUT-WAN-BGP`, `vlan-3901`) and `TEN-DEVELOPMENT` (`L3OUT-DEV-BGP`, `vlan-3902`)—sharing `VP-L3OUT-STATIC` (`3901-3910`) and `L3DOM-WAN-BGP` while keeping RIBs, BGP AS/timers, and TCAM `pcTag` tables 100% isolated.' },
      { term: 'ACI L3Out Blueprint #10: Zero-Downtime (Near-Hitless) DC Migration Into ACI L3Out', detail: '**ACI L3Out Blueprint #10** migrates live workloads from legacy Catalyst/Nexus into ACI using a phased L2-extension + L3Out swing (achieving sub-second convergence windows, not zero downtime in the absolute physics sense): (1) pre-stage `L3OUT-WAN-BGP` and EPG contracts (`unenforced` or pre-tested `enforced`), (2) stretch VLAN `101` temporarily via L2 trunk (`EPG-WEB`, `unicastRoute: off` / legacy HSRP still gateway), (3) migrate hosts into ACI leaves, (4) enable `BD-WEB-101` Anycast Gateway (`unicastRoute: on`, `public` + `fvRsBDToOut`) while shutting legacy HSRP SVIs simultaneously and letting `L3OUT-WAN-BGP` advertise `/24` with better metric than legacy core.' }
    ],
    architectureDetails: [
      {
        term: 'ACI L3Out Blueprints #06–#10 Enterprise Architecture Map',
        title: 'ACI L3Out Blueprints #06–#10 Enterprise Architecture Map',
        detail: 'Enterprise Overlay Blueprints `#06`–`#10`:\n```\n#06 Internet Default + Fallback : L3OUT-FW-INET imports 0.0.0.0/0 (LP 200 BL-105 / LP 100 BL-106; no WAN leak)\n#07 Corporate WAN (172.16/12)   : L3OUT-WAN-BGP -> EXTEPG-CORP-WAN (172.16.0.0/12) -> CON-WAN-TO-WEB (443)\n#08 Shared Services (TEN-SHARED): VRF-SHARED L3Out + shared-rtctrl/shared-security -> VRF-PROD / VRF-DEV\n#09 Multi-Tenant VRF-Aware      : Eth1/47.3901 (VRF-PROD) + Eth1/47.3902 (VRF-DEV) on shared 100G port\n#10 Migration Swing             : Stage L2 Trunk (unicastRoute=off) -> Move Hosts -> Enable GW + fvRsBDToOut\n```'
      },
      {
        term: 'Blueprint #10 Cutover Sequencing: Preventing Asymmetric Gateway Blackholes',
        title: 'Blueprint #10 Cutover Sequencing: Preventing Asymmetric Gateway Blackholes',
        detail: 'During **ACI L3Out Blueprint #10**, never leave both the legacy Catalyst HSRP gateway (`10.101.1.1`) AND `BD-WEB-101` Anycast Gateway (`10.101.1.1`) active simultaneously across an L2 bridge! Doing so causes duplicate IP ARP storms and asymmetric return paths (`L3OUT-WAN-BGP` advertising `10.101.1.0/24` before legacy hosts finish migrating, or vice versa). Execute the gateway swing atomically via pre-staged Python/REST change script: `shut` legacy SVI -> enable `BD-WEB-101` `unicastRoute: yes` + `fvRsBDToOut` -> remove L2 bridge trunk once hosts reside in ACI.'
      },
      {
        term: 'Preconditions & Operational Risk Warning',
        title: 'Preconditions & Operational Risk Warning',
        detail: 'Preconditions: For Blueprint `#06`, confirm `aggregate-import` and `aggregate-export` are unchecked on `0.0.0.0/0`; for Blueprint `#08`, confirm zero overlapping IP CIDRs across `VRF-PROD` and `VRF-DEV`; for Blueprint `#10`, confirm `MCP` / loop protection on the temporary L2 migration trunk and pre-stage all `CON-WEB-TO-APP` contracts before migration. Operational Risk: Leaving `BD-WEB-101` `unicastRoute: yes` + `fvRsBDToOut` active while the legacy core still owns `10.101.1.1` attracts WAN return traffic into ACI before workloads move or creates ARP flapping across the migration trunk.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: In Blueprint `#10`, keep the legacy Catalyst SVI config saved (merely `shutdown`) and the temporary L2 migration trunk intact during the soak window. If post-cutover validation fails, disable `BD-WEB-101` `unicastRoute: no` / detach `fvRsBDToOut` (withdrawing `10.101.1.0/24` from `L3OUT-WAN-BGP`) and `no shutdown` the legacy Catalyst HSRP SVIs, restoring legacy routing within seconds.'
      }
    ],
    cliConfigs: [
      {
        title: 'Inspect Blueprint #07/#08/#09 Multi-Tenant & Shared L3Out Objects on APIC (Simulated evidence)',
        label: 'Inspect Blueprint #07/#08/#09 Multi-Tenant & Shared L3Out Objects on APIC (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
! Verify Multi-Tenant sub-interface encaps (vlan-3901 vs vlan-3902) and Shared L3Out scopes
moquery -c l3extRsPathL3OutAtt -f 'l3ext.RsPathL3OutAtt.tDn*"eth1/47"' | grep -E "dn|encap|addr"
moquery -c l3extSubnet -f 'l3ext.Subnet.dn*"TEN-SHARED"'
moquery -c fvBD -f 'fv.BD.name=="BD-WEB-101"' | grep -E "dn|unicastRoute|arpFlood"`
      },
      {
        title: 'Verify Blueprint #06 Default Fallback, #07 Corporate WAN, and #10 Migration Subnet Export on ALPHA-BL-105 (Simulated evidence)',
        label: 'Verify Blueprint #06 Default Fallback, #07 Corporate WAN, and #10 Migration Subnet Export on ALPHA-BL-105 (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
! Verify VRF-PROD, VRF-DEV, and VRF-SHARED routing tables on Node 115
show ip route 0.0.0.0/0 vrf TEN-PRODUCTION:VRF-PROD
show ip route 172.16.0.0/12 vrf TEN-PRODUCTION:VRF-PROD
show bgp ipv4 unicast summary vrf TEN-DEVELOPMENT:VRF-DEV
show ip interface brief vrf TEN-SHARED:VRF-SHARED`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `moquery` confirms `Eth1/47` serves `TEN-PRODUCTION` on `vlan-3901` (`10.254.1.2/30`) and `TEN-DEVELOPMENT` on `vlan-3902` (`10.254.10.2/30`), while `TEN-SHARED` holds `shared-rtctrl,shared-security` scopes. On `ALPHA-BL-105`, `VRF-PROD` shows `0.0.0.0/0` (fallback-ready) and `172.16.0.0/12`, `VRF-DEV` runs an isolated eBGP session, and `BD-WEB-101` reflects `unicastRoute: yes` post-cutover.',
    comparisonTable: {
      title: 'ACI L3Out Blueprints #06–#10 Enterprise Design Summary',
      headers: ['Blueprint', 'Target Scope / Tenant', 'Key Mechanism', 'Critical Guardrail'],
      rows: [
        ['ACI L3Out Blueprint #06: Internet Default Route + Fallback', '`VRF-PROD` (`L3OUT-FW-INET`)', '`0.0.0.0/0` `import-rtctrl` + `LP 200/100`', 'Never set `aggregate-export` on WAN L3Out'],
        ['ACI L3Out Blueprint #07: Corporate WAN (`172.16.0.0/12`)', '`TEN-PRODUCTION` (`L3OUT-WAN-BGP`)', '`EXTEPG-CORP-WAN` + `CON-WAN-TO-WEB`', 'Keep `BD-APP-102` / `BD-DB-103` `private`'],
        ['ACI L3Out Blueprint #08: Shared Services L3Out', '`TEN-SHARED` (`VRF-SHARED`)', '`shared-rtctrl` + `shared-security` + `global`', 'Zero overlapping CIDRs across consumer VRFs'],
        ['ACI L3Out Blueprint #09: Multi-Tenant VRF-Aware L3Out', '`VRF-PROD` + `VRF-DEV`', 'Shared `100G` port + `sub-interface` tags', 'Distinct `vlan-3901`/`3902` in `VP-L3OUT-STATIC`'],
        ['ACI L3Out Blueprint #10: Zero-Downtime DC Migration', 'Legacy Core -> `TEN-PRODUCTION`', 'L2 Stretch (`unicastRoute: off`) -> Atomic SW', 'Never run legacy HSRP + ACI SVI active together']
      ]
    },
    troubleshooting: [
      {
        symptom: 'During ACI L3Out Blueprint #10 migration, migrated hosts in BD-WEB-101 lose WAN reachability immediately after shutting legacy HSRP SVI and enabling unicastRoute',
        causes: [
          '`BD-WEB-101` subnet `10.101.1.1/24` was left `private` or `fvRsBDToOut` was not pre-linked to `L3OUT-WAN-BGP`, so ACI never advertised `10.101.1.0/24` to `WAN-RTR-01`.',
          'Legacy core routers held a more specific or lower-metric static/connected summary for `10.101.1.0/24` that did not withdraw when the HSRP SVI shut down.'
        ],
        resolution: [
          'Verify `show bgp ipv4 unicast neighbors 10.254.1.1 advertised-routes vrf TEN-PRODUCTION:VRF-PROD` on `Node 115` includes `10.101.1.0/24`, and confirm `BD-WEB-101` `public` + `fvRsBDToOut`.',
          'Check `WAN-RTR-01` RIB for competing legacy `/24` or `/25` routes and withdraw legacy core advertisements.'
        ]
      },
      {
        symptom: 'In ACI L3Out Blueprint #09, adding VRF-DEV sub-interface vlan-3902 on Eth1/47 breaks or faults alongside VRF-PROD vlan-3901',
        causes: [
          '`vlan-3902` was missing from `VP-L3OUT-STATIC` or was already allocated in `VP-PHYS-STATIC` / `VP-VMM-DYN`.',
          '`TEN-DEVELOPMENT` `L3OUT-DEV-BGP` forgot to reference `L3DOM-WAN-BGP` via `l3extRsL3DomAtt`, or reused `Node 115` `rtrId` only if both were in the same VRF (different VRFs allow separate `rtrId` loopbacks).'
        ],
        resolution: [
          'Verify `VP-L3OUT-STATIC` includes `3901-3910` (`static`), confirm `L3OUT-DEV-BGP` references `L3DOM-WAN-BGP`, and inspect `show interface ethernet 1/47.3902` on `Node 115`.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Executing Blueprint #09 (Multi-Tenant Sub-Interface L3Out) & Blueprint #10 (Migration Cutover Swing)',
      objectives: [
        'Deploy `L3OUT-DEV-BGP` (`vlan-3902`) alongside `L3OUT-WAN-BGP` (`vlan-3901`) on shared `Eth1/47` (`Blueprint #09`).',
        'Simulate the `Blueprint #10` gateway activation (`unicastRoute: no` -> `yes` + `fvRsBDToOut`) and verify BGP advertisement convergence.'
      ],
      steps: [
        'Verify `Eth1/47.3901` (`VRF-PROD`) and `Eth1/47.3902` (`VRF-DEV`) up and isolated via `show ip interface brief` on `Node 115`.',
        'Inspect `BD-WEB-101` (`unicastRoute: no`) during L2 stretch phase, then toggle `unicastRoute: yes` + `fvRsBDToOut` -> `L3OUT-WAN-BGP`.',
        'Confirm `10.101.1.0/24` appears immediately in `show bgp ipv4 unicast neighbors 10.254.1.1 advertised-routes` on `Node 115`.'
      ]
    },
    interviewQA: [
      {
        q: 'In ACI L3Out Blueprint #10, why must `BD-WEB-101` keep `Unicast Routing` (`unicastRoute`) disabled during the initial L2 stretch phase of a live DC migration?',
        a: 'B1-B2: Keeping `Unicast Routing` off stops ACI from activating `10.101.1.1/24` Anycast Gateway while the legacy Catalyst core still owns `10.101.1.1`, preventing duplicate-gateway ARP conflicts and traffic blackholes. Senior Detail: When migrating workloads sequentially over a temporary L2 trunk, servers moved into `EPG-WEB` still ARP for `10.101.1.1` across the trunk to the legacy HSRP core, while `L3OUT-WAN-BGP` has not yet advertised `10.101.1.0/24`. The moment all hosts reside on ACI leaves, shutting the legacy HSRP SVIs and flipping `BD-WEB-101` `unicastRoute: yes` + `fvRsBDToOut` transfers gateway and north-south routing cleanly in a brief sub-second cutover window (not literal zero downtime, as ARP/BGP reconverge briefly). Follow-up: Should `ARP Flooding` be enabled during L2 stretch? Yes, enable `arpFlood: yes` and `unkUcast: flood` temporarily during external L2 bridging.',
        difficulty: 'Foundation'
      },
      {
        q: 'Compare Blueprint #08 (Shared L3Out in `TEN-SHARED`) vs Blueprint #09 (Multi-Tenant VRF-Aware L3Out on shared `100G` port) for `TEN-PRODUCTION` and `TEN-DEVELOPMENT`.',
        a: 'B1-B2: Blueprint #09 keeps `VRF-PROD` and `VRF-DEV` 100% isolated in separate routing tables over tagged `sub-interface` VLANs on the same physical port, whereas Blueprint #08 leaks routes into a single shared VRF. Senior Detail: If `TEN-DEVELOPMENT` ever clones production subnets (`10.101.1.0/24`) for sandbox testing (with NAT upstream) or needs independent BGP prefix limits and maintenance isolation, Blueprint `#08` breaks due to VRF CIDR overlap while Blueprint `#09` (`vlan-3901` vs `vlan-3902`) scales cleanly on existing `100G` optics. Use Blueprint `#08` specifically when `WAN-RTR-01/02` cannot run VRF-lite sub-interfaces or when centralizing shared infrastructure (`BD-SHARED-DNS-AD`). Follow-up: Can both blueprints share `L3DOM-WAN-BGP` and `VP-L3OUT-STATIC`? Yes, each `l3extOut` claims a non-overlapping VLAN from `3901-3910`.',
        difficulty: 'Intermediate'
      },
      {
        q: 'In ACI L3Out Blueprint #06, how do you verify that the fallback default route (`0.0.0.0/0`) only activates when primary `ALPHA-BL-105` loses connectivity, without leaking `0.0.0.0/0` to Corporate WAN (Blueprint #07)?',
        a: 'B1-B2: Set higher `Local Preference` (`200`) on `ALPHA-BL-105` vs `ALPHA-BL-106` (`100`) on `L3OUT-FW-INET`, import `0.0.0.0/0` with `import-rtctrl` only, and leave `0.0.0.0/0` export unchecked on `L3OUT-WAN-BGP`. Senior Detail: `Node 115` injects `0.0.0.0/0` into Spine MP-BGP with `LP 200`, making all compute leaves (`Node 111..114`) select `Node 115` exclusively while keeping `Node 116` (`LP 100`) as hot standby. On `L3OUT-WAN-BGP` (`Blueprint #07`), omitting `0.0.0.0/0` from `export-rtctrl` (and verifying `default-export` only allows `BD` subnets via `fvRsBDToOut`) ensures `0.0.0.0/0` never leaks toward `WAN-RTR-01/02`. Follow-up: What if `L3OUT-FW-INET` uses static routes instead of BGP? Set static `pref: 1` on `Node 115` and `pref: 10` on `Node 116` with IP SLA tracking.',
        difficulty: 'Senior'
      },
      {
        q: 'During Blueprint #10 migration, an executive asks for a "guaranteed zero-downtime, zero-packet-loss" cutover of `BD-ERP-104` (`10.104.1.1/24`) from Catalyst 9500 into ACI. How do you set accurate engineering expectations?',
        a: 'B1-B2: Explain honestly that changing the active L3 gateway and BGP route advertisement across two systems involves a brief sub-second to few-second convergence window—not literal zero downtime or zero packet loss. Senior Detail: Even when pre-staging `L3OUT-WAN-BGP`, pre-learning endpoints, and scripting the legacy SVI `shut` + `BD-ERP-104` `unicastRoute: yes` flip over REST API, `WAN-RTR-01` must withdraw the legacy BGP/OSPF route and install `ALPHA-BL-105/106`’s `10.104.1.0/24`, and hosts/firewalls must refresh ARP for `00:22:BD:F8:19:FF` (`GARP`). By automating the flip and firing `GARP`, disruption typically stays within `1–3 seconds` (well within TCP retransmission tolerance), which is near-hitless without falsely claiming zero packet loss. Follow-up: How do you verify cutover readiness before the window? Dry-run the REST script on a canary `BD-TEST` subnet and verify `CON-WAN-TO-WEB` TCAM rules beforehand.',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Cisco APIC Layer 3 Networking Configuration Guide, Release 6.0(x)', url: REFS.apicL3Config60 },
      { label: 'Cisco ACI Design Guide — Migration & Enterprise L3Out Topologies', url: REFS.aciDesignWp }
    ]
  });

  // =========================================================================
  // 13. aci5d3-l3out-tshoot-bgp-up-no-routes
  // =========================================================================
  addTopic(cisco, CAT, SUB_L3OUT, {
    id: 'aci5d3-l3out-tshoot-bgp-up-no-routes',
    title: 'Troubleshooting: BGP/OSPF Up Without Prefixes, Routes Received Not Installed (import-route-ctrl / BD Associate Missing), Installed But Contract Blocked',
    level: 'Expert',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Diagnose silent L3Out routing failures methodically across the six-stage boundary: protocol up with zero prefixes, received prefixes blocked by Import Route Control or missing Spine RR, missing BD export, and TCAM contract drops.',
    tags: ['Troubleshooting', 'BGP Up No Routes', 'Import Route Control', 'Spine RR', 'fvRsBDToOut', 'Contract Drop'],
    overview: 'When an ACI L3Out outage occurs, engineers often declare victory prematurely because `show bgp ipv4 unicast summary` shows **`Established`** (or OSPF shows **`FULL`**)—yet application traffic between `WAN-RTR-01` and `EPG-WEB` still fails completely. Because ACI isolates **Protocol Adjacency**, **Route Acceptance**, **Route Installation**, **Spine MP-BGP Reflection**, **External EPG Classification**, and **Security Policy (`zoning-rule`)** into discrete mechanisms, a failure at *any* single stage produces a distinct diagnostic signature. This playbook isolates the three classic L3Out "looks up, passes zero traffic" failure buckets systematically.',
    keyConcepts: [
      { term: 'Failure Bucket 1: BGP/OSPF Up, Zero Prefixes Received or Advertised', detail: 'Peer adjacency is `Established` (`WAN-RTR-01`), yet `advertised-routes` is empty because `BD-WEB-101` lacks `public` subnet scope or `fvRsBDToOut` -> `L3OUT-WAN-BGP`, OR `received-routes` shows `0` prefixes because `WAN-RTR-01` failed to advertise `172.16.0.0/12`, OR eBGP dropped `AS 65100` (`allowas-in` missing for `DC-BETA`).' },
      { term: 'Failure Bucket 2: Routes Received on Border Leaf, Not Installed in VRF RIB (or Missing on Compute Leaf)', detail: '`received-routes` on `ALPHA-BL-105` contains `172.16.0.0/12`, yet `show ip route vrf TEN-PRODUCTION:VRF-PROD` omits it because **`Import Route Control Enforcement`** (`enforceRtctrl: import`) is enabled while `172.16.0.0/12` is missing `import-rtctrl` / `default-import` permit! Conversely, if `Node 115` RIB *has* `172.16.0.0/12` but `Node 111` RIB lacks it, **Spine MP-BGP Route Reflector (`bgpRRNodePEp`)** is broken or unconfigured.' },
      { term: 'Failure Bucket 3: Routes Installed Everywhere, Yet Packets Drop in TCAM', detail: 'Both `Node 115` and `Node 111` show `172.16.0.0/12` in `show ip route`, AND `WAN-RTR-01` has `10.101.1.0/24`, yet `TCP/443` fails because (a) `EXTEPG-CORP-WAN` lacks `172.16.0.0/12` with **`import-security`**, (b) `CON-WAN-TO-WEB` (`vzBrCP`) is missing consumer/provider bindings or has mismatched filter ports/stateful flags, or (c) `VRF-PROD` `pcEnfPref` is `enforced` while `actrlPfxEntry` failed to program.' },
      { term: 'Diagnostic Order of Operations (`BL BGP` -> `BL RIB` -> `Compute RIB` -> `actrlPfx` -> `zoning-rule`)', detail: 'Never troubleshoot L3Out blindly from the endpoint backward. Run five deterministic checks in sequence: (1) BGP/OSPF `summary` & `received/advertised-routes` on `Node 115`, (2) `show ip route` on `Node 115`, (3) `show ip route` on `Node 111` (proves Spine MP-BGP), (4) `show system internal actrl prefix` (proves `import-security` `pcTag`), and (5) `show zoning-rule` + `show logging ip access-list internal packet-log deny` / ELAM.' }
    ],
    architectureDetails: [
      {
        term: 'Three-Bucket L3Out Diagnostic Decision Tree',
        title: 'Three-Bucket L3Out Diagnostic Decision Tree',
        detail: 'Step-by-Step Root Cause Isolation on `ALPHA-BL-105` (`Node 115`) & `ALPHA-LEAF-101` (`Node 111`):\n```\n[BGP Established / OSPF FULL]\n   |-- advertised-routes empty? ----------> Check BD subnet "public" + BD fvRsBDToOut + default-export\n   |-- received-routes has prefix, BL RIB empty? -> Check enforceRtctrl=import + import-rtctrl / rtctrlProfile\n   |-- BL RIB has prefix, Leaf 111 RIB empty? ----> Check Spine MP-BGP RR (bgpRRNodePEp) & Fabric AS 65100\n   |-- Both RIBs have prefix, traffic drops? -----> Check EXTEPG import-security (actrl prefix) + zoning-rule\n```'
      },
      {
        term: 'Why `Unicast Routing: Off` or Zero Local EPGs Suppresses BD Advertisement',
        title: 'Why `Unicast Routing: Off` or Zero Local EPGs Suppresses BD Advertisement',
        detail: 'Even with `public` + `fvRsBDToOut` configured on `BD-WEB-101`, `ALPHA-BL-105` will NOT advertise `10.101.1.0/24` out `L3OUT-WAN-BGP` if `BD-WEB-101` has `unicastRoute: no`, OR if `BD-WEB-101` has zero deployed EPGs on any leaf (when `BD` policy deployment is not forced via `Always` / Border Leaf deployment, an un-instantiated BD has no active SVI triggering route origination).'
      },
      {
        term: 'Preconditions & Operational Risk Warning',
        title: 'Preconditions & Operational Risk Warning',
        detail: 'Preconditions: Always inspect `received-routes` (requires `Soft Reconfiguration Inbound` or BGP `Route Refresh` visibility) and `show system internal actrl prefix` before modifying production `l3extSubnet` scopes or contracts. Operational Risk: Blindly adding `0.0.0.0/0` with `import-security` or disabling `VRF-PROD` enforcement (`unenforced`) during troubleshooting masks the real `l3extSubnet` or `fvRsBDToOut` fault while opening unintended security exposure.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: Capture `moquery` output of `l3extOut`, `fvBD`, and `vzBrCP` before applying any diagnostic remediation. If adjusting `enforceRtctrl` or `rtctrlProfile` alters active routes unexpectedly, revert `enforceRtctrl` to its pre-change state (`export` vs `export,import`) and verify `show ip route vrf TEN-PRODUCTION:VRF-PROD` convergence on both `Node 115` and `Node 111`.'
      }
    ],
    cliConfigs: [
      {
        title: 'Run Five-Stage L3Out Verification Sequence on ALPHA-BL-105 and ALPHA-LEAF-101 (Simulated evidence)',
        label: 'Run Five-Stage L3Out Verification Sequence on ALPHA-BL-105 and ALPHA-LEAF-101 (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
! Stage 1-2 on ALPHA-BL-105 (Node 115): BGP adjacency, received/advertised routes, and BL RIB
show bgp ipv4 unicast neighbors 10.254.1.1 received-routes vrf TEN-PRODUCTION:VRF-PROD
show bgp ipv4 unicast neighbors 10.254.1.1 advertised-routes vrf TEN-PRODUCTION:VRF-PROD
show ip route 172.16.0.0/12 vrf TEN-PRODUCTION:VRF-PROD
! Stage 3 on ALPHA-LEAF-101 (Node 111): Verify Spine MP-BGP reflected route to compute leaf
show ip route 172.16.0.0/12 vrf TEN-PRODUCTION:VRF-PROD`
      },
      {
        title: 'Check TCAM External EPG Classification, Zoning Rules, and Contract Drop Counters on ALPHA-BL-105 (Simulated evidence)',
        label: 'Check TCAM External EPG Classification, Zoning Rules, and Contract Drop Counters on ALPHA-BL-105 (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
! Stage 4-5 on ALPHA-BL-105 (Node 115): Verify actrl prefix-to-pcTag and zoning-rule hits
show system internal actrl prefix vrf TEN-PRODUCTION:VRF-PROD
show zoning-rule scope 2818049
show logging ip access-list internal packet-log deny`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): When `import-rtctrl` is missing under `enforceRtctrl: import`, `received-routes` displays `172.16.0.0/12` while `show ip route` omits it; when `EXTEPG-CORP-WAN` lacks `import-security` or `CON-WAN-TO-WEB` is missing, `show ip route` succeeds on both `Node 115` and `Node 111` while `show system internal actrl prefix` omits `172.16.0.0/12` or `packet-log deny` records drops against default `implicit-deny` rule.',
    comparisonTable: {
      title: 'Symptom-to-Root-Cause Matrix for "BGP/OSPF Up But Traffic Fails"',
      headers: ['Observed Diagnostic Signature', 'Failed Stage', 'Most Likely Root Cause', 'Immediate Fix'],
      rows: [
        ['`advertised-routes` missing `10.101.1.0/24`', 'Route Advertisement', 'BD `private` or missing `fvRsBDToOut` / `unicastRoute: no`', 'Set BD subnet `public`, link `L3OUT-WAN-BGP`, deploy EPG'],
        ['`received-routes` has prefix; BL RIB omits it', 'Route Acceptance', '`enforceRtctrl: import` on, missing `import-rtctrl`', 'Add `import-rtctrl` / `default-import` permit rule'],
        ['BL RIB has prefix; Compute Leaf RIB omits it', 'Route Installation', 'Spine MP-BGP RR (`bgpRRNodePEp`) missing/down', 'Configure Spine RR policy + Fabric BGP AS `65100`'],
        ['Both RIBs have prefix; `actrl prefix` omits it', 'ExtEPG Classification', 'Missing `import-security` on `EXTEPG-CORP-WAN`', 'Add `172.16.0.0/12` `import-security` to `l3extInstP`'],
        ['`actrl prefix` valid; `packet-log deny` hits', 'Security Policy', 'Missing/misbound `CON-WAN-TO-WEB` contract', 'Verify `fvRsCons`/`fvRsProv` & TCP/443 filter']
      ]
    },
    troubleshooting: [
      {
        symptom: 'show bgp ipv4 unicast neighbors 10.254.1.1 received-routes shows 172.16.0.0/12, yet show ip route vrf TEN-PRODUCTION:VRF-PROD on Node 115 does not contain 172.16.0.0/12',
        causes: [
          '`L3OUT-WAN-BGP` has `Import Route Control Enforcement` enabled (`enforceRtctrl: export,import`), and `172.16.0.0/12` is not permitted by any `import-rtctrl` subnet or `default-import` Route Profile.',
          'The BGP next-hop (`10.254.1.1`) is unreachable (common in `ebgp-multihop` peering if static route to peer loopback is missing).'
        ],
        resolution: [
          'Inspect `moquery -c l3extOut` `enforceRtctrl` and `l3extSubnet` `scope`; add `import-rtctrl` for `172.16.0.0/12` (or permit in `default-import`).',
          'For multihop BGP, run `show ip route 10.254.1.1 vrf TEN-PRODUCTION:VRF-PROD` to confirm next-hop reachability.'
        ]
      },
      {
        symptom: '172.16.0.0/12 is installed on both Node 115 and Node 111, and WAN-RTR-01 sees 10.101.1.0/24, yet HTTPS TCP/443 from 172.16.50.10 to EPG-WEB times out',
        causes: [
          '`EXTEPG-CORP-WAN` has `172.16.0.0/12` checked for `import-rtctrl` instead of `import-security`, leaving packets unclassified (`pcTag` `0`/`15`).',
          '`CON-WAN-TO-WEB` filter omits `TCP/443` or consumer/provider roles were swapped with unidirectional `Reverse Filter Ports` unchecked.'
        ],
        resolution: [
          'Confirm `import-security` is enabled on `EXTEPG-CORP-WAN` (`show system internal actrl prefix vrf TEN-PRODUCTION:VRF-PROD`).',
          'Verify `show zoning-rule scope 2818049` displays `permit` between `EXTEPG-CORP-WAN` `pcTag` and `EPG-WEB` `pcTag` for destination port `443`.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Isolating Three Silent L3Out Faults on `L3OUT-WAN-BGP`',
      objectives: [
        'Trace and fix a missing `fvRsBDToOut` export fault (`Failure Bucket 1`), an `import-rtctrl` rejection (`Failure Bucket 2`), and a missing `import-security` TCAM drop (`Failure Bucket 3`).'
      ],
      steps: [
        'Run `show bgp ipv4 unicast neighbors 10.254.1.1 advertised-routes` and fix missing `BD-WEB-101` `fvRsBDToOut` link.',
        'Compare `received-routes` vs `show ip route` on `Node 115` and `Node 111` to locate `enforceRtctrl: import` block.',
        'Verify `show system internal actrl prefix` and `show zoning-rule` on `Node 115` to confirm `CON-WAN-TO-WEB` TCAM `permit` hits.'
      ]
    },
    interviewQA: [
      {
        q: 'An engineer sees `172.16.0.0/12` in `show bgp ipv4 unicast neighbors 10.254.1.1 received-routes` on `ALPHA-BL-105`, yet `show ip route` omits it. Name the top two ACI causes.',
        a: 'B1-B2: Either `Import Route Control Enforcement` is enabled without permitting `172.16.0.0/12` (`import-rtctrl` / `default-import`), or the BGP next-hop is unreachable in the VRF RIB. Senior Detail: Because `Soft Reconfiguration Inbound` captures pre-policy `Adj-RIB-In` updates, `received-routes` proves **Route Advertisement** succeeded while **Route Acceptance / Installation** failed. Check `moquery -c l3extOut` `enforceRtctrl` first, then inspect `show route-map` and `show bgp ipv4 unicast 172.16.0.0/12` (which explicitly prints `inaccessible` if a multihop next-hop is missing, or `denied due to policy` if filtered). Follow-up: What if `Node 115` *does* install `172.16.0.0/12` in `show ip route`, yet `Node 111` does not? Check Spine MP-BGP Route Reflector (`bgpRRNodePEp`).',
        difficulty: 'Foundation'
      },
      {
        q: 'Why can `BD-WEB-101` (`10.101.1.1/24`, `public` + `fvRsBDToOut` linked to `L3OUT-WAN-BGP`) still be absent from `ALPHA-BL-105` BGP `advertised-routes`?',
        a: 'B1-B2: Either `BD-WEB-101` has `Unicast Routing` disabled, no EPGs in `BD-WEB-101` are actively deployed on any leaf port, or an outbound `default-export` Route Map blocks it. Senior Detail: In ACI, a Bridge Domain SVI and pervasive route are only instantiated in concrete leaf hardware when at least one EPG in that BD is resolved/deployed onto a leaf (`fvRsPathAtt` / VMM with `Immediate` or active endpoint for `On-Demand`). If `BD-WEB-101` has zero deployed ports or `unicastRoute: no`, `Node 115` never generates the local BD route into MP-BGP, so `advertised-routes` stays empty. Follow-up: How can you verify whether the BD is deployed on leaves? Check `moquery -c fvBD` (`unicastRoute`) and `show ip interface brief` on `Node 111`.',
        difficulty: 'Intermediate'
      },
      {
        q: 'How do you prove definitively in under two minutes whether an `Established` L3Out drop is a routing problem or a contract TCAM problem?',
        a: 'B1-B2: Check `show ip route` on both the Border Leaf and Compute Leaf for bidirectional prefixes; if both RIBs are complete, inspect `show system internal actrl prefix` and `show zoning-rule` / `packet-log deny`. Senior Detail: Bidirectional `show ip route` on `Node 115` (`172.16.0.0/12`), `Node 111` (`172.16.0.0/12`), and `WAN-RTR-01` (`10.101.1.0/24`) eliminates Stages 1–3 (**Advertisement**, **Acceptance**, **Installation**). Next, `show system internal actrl prefix vrf TEN-PRODUCTION:VRF-PROD` verifies Stage 4 (**External EPG Classification** `pcTag`), and `show zoning-rule` + `show logging ip access-list internal packet-log deny` (or `elam`) confirms Stage 5 (**Security Policy**). Follow-up: What `pcTag` shows up in `packet-log deny` when `import-security` is missing? Unclassified external packets typically carry `sclass` `15` (or `0`/unknown) depending on VRF/hardware.',
        difficulty: 'Senior'
      },
      {
        q: 'During an outage call, an engineer toggles `VRF-PROD` from `enforced` to `unenforced` and traffic starts working immediately. Why is leaving it `unenforced` unacceptable, and what exact items do you audit before re-enabling `enforced`?',
        a: 'B1-B2: `unenforced` proves routing was healthy and the outage was caused by External EPG classification or missing contracts, but leaving `VRF-PROD` `unenforced` disables all east-west and north-south microsegmentation across `EPG-WEB`, `EPG-APP`, and `EPG-DB`. Senior Detail: Before switching `VRF-PROD` back to `enforced`, audit four items: (1) `EXTEPG-CORP-WAN` `import-security` CIDRs via `show system internal actrl prefix`, (2) `CON-WAN-TO-WEB`, `CON-WEB-TO-APP`, `CON-APP-TO-DB`, and `CON-SHARED-DNS-AD` provider/consumer bindings, (3) `vzFilter` directional `Apply Both Directions` / `Stateful` / `Reverse Filter Ports` flags, and (4) `show zoning-rule scope 2818049` (which still programs rules cleanly or inspect planned rules via APIC). Follow-up: Can `Preferred Group` serve as a safer temporary bridge than `unenforced`? Yes, if scoped strictly to specific EPGs under audit—though explicit contracts remain the target state.',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Cisco APIC Troubleshooting Guide, Release 6.0(x)', url: REFS.aciTroubleshoot60 },
      { label: 'Cisco ACI Faults and Error Messages Reference', url: REFS.aciFaultsAll }
    ]
  });

  // =========================================================================
  // 14. aci5d3-l3out-tshoot-classification-asymmetry
  // =========================================================================
  addTopic(cisco, CAT, SUB_L3OUT, {
    id: 'aci5d3-l3out-tshoot-classification-asymmetry',
    title: 'Troubleshooting: Overlapping External EPG CIDRs (0.0.0.0/0 vs /24), Wrong VLAN Encap, Missing Return Path & Asymmetric Firewall Drop',
    level: 'Expert',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Resolve subtle north-south data-plane failures caused by LPM External EPG CIDR shadowing, VP-L3OUT-STATIC VLAN mismatches, missing external return routes, and asymmetric dual-Border-Leaf firewall drops.',
    tags: ['Troubleshooting', 'Overlapping CIDR', 'VLAN Encap', 'Return Path', 'Asymmetric Drop', 'ELAM'],
    overview: 'Even after BGP sessions are `Established`, routes are installed, and contracts appear bound, north-south L3Out flows still fail silently from four subtle **classification and forwarding pathologies**: (1) **Overlapping External EPG CIDRs** (`0.0.0.0/0` vs `/24` or duplicate `/24` faults across External EPGs in `VRF-PROD`), (2) **Wrong 802.1Q VLAN Encapsulation** on `sub-interface` or `ext-svi` links (`vlan-3901` vs `vlan-3902`), (3) **Missing Return Path** on `WAN-RTR-01` or `FW-ALPHA-HA` (packets arrive at `EPG-WEB` cleanly via `ALPHA-BL-105`, yet replies die upstream), and (4) **Asymmetric Firewall Drops** across dual Border Leaves. Pinpointing these requires combining `moquery` overlap checks, `show vlan extended`, contract hit counters, and `ELAM` / `tcpdump` boundary captures.',
    keyConcepts: [
      { term: 'Overlapping External EPG CIDRs & Unintended LPM Shadowing', detail: 'Suppose `EXTEPG-CORP-WAN` holds `172.16.0.0/12` (`CON-WAN-TO-WEB`: `TCP/443`) and an engineer creates `EXTEPG-PARTNER` with `172.16.50.0/24` (`import-security`) without attaching `CON-WAN-TO-WEB`—only another contract for `SSH`. Because `/24` shadows `/12` in `VRF-PROD` LPM, `172.16.50.10` loses `TCP/443` access immediately! Worse, adding identical `172.16.50.0/24` `import-security` to two External EPGs in the same VRF triggers APIC fault `F1426` / subnet overlap rejection.' },
      { term: 'Wrong VLAN Encap (`vlan-3901` vs `vlan-3902`) & MTU Mismatches', detail: 'On `sub-interface` (`Eth1/47.3901`) or `ext-svi` links, if `WAN-RTR-01` tags frames with `dot1q 3911` (outside `VP-L3OUT-STATIC` `3901-3910`) or swaps `3901`/`3902` across `Node 115/116`, physical port link state remains `up/up` while ARP, BFD, and BGP never exchange a single frame. Similarly, jumbo `MTU 9000` packets fragment or drop silently if `IPG-L3OUT-WAN` (`9000`) mismatches a peer router (`1500`) with DF bit set.' },
      { term: 'One-Way Routing & Missing Return Path on External Peers', detail: 'Inbound `SYN` from `172.16.50.10` may reach `EPG-WEB` (`10.101.1.10`) cleanly because `ALPHA-BL-105` knows `0.0.0.0/0` or `172.16.0.0/12`, yet `SYN-ACK` fails because `WAN-RTR-02` lacks a return route to `10.101.1.0/24` (or `BD-WEB-101` `fvRsBDToOut` was linked only to `L3OUT-FW-INET` instead of `L3OUT-WAN-BGP`).' },
      { term: 'Asymmetric Firewall Drop Across Dual Border Leaves (`Node 115` vs `Node 116`)', detail: 'When `Node 115` advertises `10.101.1.0/24` to `FW-1` while `Node 116` receives `0.0.0.0/0` with equal `ECMP` preference from `FW-2` (or when `L3OUT-WAN-BGP` and `L3OUT-FW-INET` sit in the same VRF), `SYN` traverses `FW-1` while `SYN-ACK` returns via `FW-2` or bypasses the firewall—resulting in immediate TCP RST/drop.' }
    ],
    architectureDetails: [
      {
        term: 'Classification Shadowing & Asymmetric Triangle Drop Visualization',
        title: 'Classification Shadowing & Asymmetric Triangle Drop Visualization',
        detail: 'Pathology 1 (LPM Shadowing) & Pathology 2 (Asymmetric Firewall Triangle):\n```\nLPM SHADOWING IN VRF-PROD:\n  EXTEPG-CORP-WAN : 172.16.0.0/12  (CON-WAN-TO-WEB: TCP/443)  <-- Shadowed for .50.0/24!\n  EXTEPG-PARTNER  : 172.16.50.0/24 (CON-PARTNER-SSH: TCP/22) <-- LPM picks this; 443 DROPPED!\n\nASYMMETRIC FIREWALL TRIANGLE:\n  [EPG-WEB] -> [Node 111] -> [BL-105] -> [FW-1] -> [External]  (SYN)\n  [EPG-WEB] <- [Node 111] <- [BL-106] <- [FW-2] <- [External]  (SYN-ACK dropped by FW-2!)\n```'
      },
      {
        term: 'Validating Encap, ARP, & Return Path Without Guessing',
        title: 'Validating Encap, ARP, & Return Path Without Guessing',
        detail: 'Check `show vlan extended` and `show interface ethernet 1/47.3901` (`rx/tx packets`) + `show ip arp vrf TEN-PRODUCTION:VRF-PROD` on `ALPHA-BL-105`. If `show ip arp` shows `Incomplete` toward `10.254.1.1`, the defect is L1/L2 VLAN encapsulation or `L3DOM-WAN-BGP` / `VP-L3OUT-STATIC` binding—never BGP timers!'
      },
      {
        term: 'Preconditions & Operational Risk Warning',
        title: 'Preconditions & Operational Risk Warning',
        detail: 'Preconditions: Before adding any specific `/24` `import-security` CIDR to a new External EPG in `VRF-PROD`, query `moquery -c l3extSubnet` for existing `/12`, `/16`, or `/0` CIDRs in the same VRF to check which contracts the `/24` currently relies on. Operational Risk: Adding a specific `/24` External EPG without inheriting required baseline contracts (`CON-WAN-TO-WEB`) immediately cuts off production access for that `/24` via LPM preemption.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: If adding `EXTEPG-PARTNER` (`172.16.50.0/24`) breaks `TCP/443` via LPM shadowing, either attach `CON-WAN-TO-WEB` to `EXTEPG-PARTNER` as well or remove `172.16.50.0/24` from `EXTEPG-PARTNER` so LPM immediately restores `EXTEPG-CORP-WAN` (`172.16.0.0/12`) classification across `VRF-PROD`.'
      }
    ],
    cliConfigs: [
      {
        title: 'Detect Overlapping External EPG CIDRs and Faults on APIC (Simulated evidence)',
        label: 'Detect Overlapping External EPG CIDRs and Faults on APIC (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
! Audit all l3extSubnet import-security CIDRs in TEN-PRODUCTION and check overlap faults
moquery -c l3extSubnet -f 'l3ext.Subnet.dn*"TEN-PRODUCTION"' | grep -E "dn|ip|scope"
moquery -c faultInst -f 'fault.Inst.code=="F1426"'
moquery -c faultInst -f 'fault.Inst.dn*"L3OUT"'`
      },
      {
        title: 'Verify Sub-Interface Encap, ARP Resolution, and Packet Counters on ALPHA-BL-105 (Simulated evidence)',
        label: 'Verify Sub-Interface Encap, ARP Resolution, and Packet Counters on ALPHA-BL-105 (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
! Check L2 encap, ARP resolution, and zoning-rule counters on Node 115
show interface ethernet 1/47.3901
show ip arp vrf TEN-PRODUCTION:VRF-PROD
show zoning-rule scope 2818049 | grep -E "49154|49155"
show system internal actrl prefix vrf TEN-PRODUCTION:VRF-PROD`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `moquery` reveals `172.16.50.0/24` under `EXTEPG-PARTNER` shadowing `172.16.0.0/12` under `EXTEPG-CORP-WAN` (or fault `F1426` on exact duplicate CIDR). On `ALPHA-BL-105`, `show ip arp` verifies whether `10.254.1.1` resolves over `vlan-3901` (`Incomplete` confirms VLAN encap mismatch), and `show zoning-rule` highlights drops against the shadowed `pcTag`.',
    comparisonTable: {
      title: 'Classification, Encapsulation & Asymmetry Fault Signatures',
      headers: ['Fault Type', 'CLI / APIC Indicator', 'Why It Happens', 'Remediation'],
      rows: [
        ['LPM CIDR Shadowing', '`actrl prefix` maps `/24` to wrong `pcTag`', 'More specific `/24` lacks contract held by `/12` or `/0`', 'Bind required contracts to `/24` ExtEPG or consolidate'],
        ['Duplicate `import-security` CIDR', 'APIC Fault `F1426` / deploy error', 'Two ExtEPGs in same VRF claim identical CIDR', 'Remove duplicate prefix or separate into distinct VRFs'],
        ['Wrong VLAN Encap (`3901` vs `3902`)', '`show ip arp` `Incomplete`; BGP `Idle`/`Active`', '802.1Q tag mismatch or VLAN missing in `VP-L3OUT-STATIC`', 'Align `encap` on `l3extRsPathL3OutAtt` & peer sub-int'],
        ['Missing Return Path', 'Peer sees `SYN` / ACI has zero `SYN-ACK`', '`BD` lacks `fvRsBDToOut` or peer lacks return route', 'Link `fvRsBDToOut` + `public` BD + verify peer RIB'],
        ['Asymmetric Firewall Drop', 'TCP `SYN` leaves `BL-105`; `SYN-ACK` hits `FW-2`', 'Dual-BL ECMP across unsynced active/active FWs', 'Use HA VIP `ext-svi` or bias `LP`/`MED` to one BL']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Adding a new External EPG EXTEPG-PARTNER (172.16.50.0/24) for SSH immediately breaks existing TCP/443 ERP web access from 172.16.50.10 to EPG-WEB',
        causes: [
          'Before adding `EXTEPG-PARTNER`, `172.16.50.10` matched `EXTEPG-CORP-WAN` (`172.16.0.0/12`) and used `CON-WAN-TO-WEB` (`TCP/443`).',
          'Adding `172.16.50.0/24` (`import-security`) preempted `/12` via VRF-wide **LPM**, reclassifying `172.16.50.10` into `EXTEPG-PARTNER` which only consumes `SSH`.'
        ],
        resolution: [
          'Bind `CON-WAN-TO-WEB` (`TCP/443`) to `EXTEPG-PARTNER` as well (or use `Contract Inheritance` / `l3extInstP` inheritance in APIC), then verify `show zoning-rule` shows both `TCP/22` and `TCP/443` for `EXTEPG-PARTNER` `pcTag`.'
        ]
      },
      {
        symptom: 'eBGP to WAN-RTR-01 remains in Active/Connect and ARP for 10.254.1.1 is Incomplete even though Eth1/47 shows up/up on ALPHA-BL-105',
        causes: [
          '`l3extRsPathL3OutAtt` uses `encap: vlan-3901` while `WAN-RTR-01` sub-interface uses `dot1q 3910` (or `native`/untagged `l3-port`).',
          '`VP-L3OUT-STATIC` lacks `vlan-3901` or `IFP-BL-WAN` lacks `IPG-L3OUT-WAN` -> `AEP-BORDER-WAN` -> `L3DOM-WAN-BGP` binding.'
        ],
        resolution: [
          'Check `show interface ethernet 1/47.3901` (`encapsulation dot1Q 3901`) and `show ip arp vrf TEN-PRODUCTION:VRF-PROD` on `Node 115`.',
          'Match the 802.1Q VLAN tag identically on `WAN-RTR-01` and `ALPHA-BL-105`, and verify `VP-L3OUT-STATIC` includes the VLAN.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Diagnosing LPM CIDR Shadowing, VLAN Encap Mismatch, and Asymmetric Firewall Drops',
      objectives: [
        'Reproduce and resolve an LPM `pcTag` preemption (`172.16.50.0/24` shadowing `172.16.0.0/12`) in `VRF-PROD`.',
        'Verify ARP `Incomplete` and `show interface` counters when diagnosing `vlan-3901` mismatches.'
      ],
      steps: [
        'Query `l3extSubnet` across `TEN-PRODUCTION` via `moquery` and identify overlapping `/24` vs `/12` `import-security` CIDRs.',
        'Inspect `show system internal actrl prefix vrf TEN-PRODUCTION:VRF-PROD` on `Node 115` to observe `pcTag` change before and after binding `CON-WAN-TO-WEB`.',
        'Verify `show ip arp` and `show interface ethernet 1/47.3901` cleanly resolve `10.254.1.1` across `vlan-3901`.'
      ]
    },
    interviewQA: [
      {
        q: 'Why can creating a brand-new External EPG with `172.16.50.0/24` (`import-security`) cause an immediate outage for an unrelated application port (`TCP/443`) already permitted on `172.16.0.0/12`?',
        a: 'B1-B2: Because External EPG classification uses Longest Prefix Match across the whole VRF, the new `/24` steals matching traffic away from the `/12` External EPG—dropping every port not explicitly attached to the new `/24` External EPG. Senior Detail: In ACI, a packet’s source/destination IP receives **one** External EPG `pcTag` via LPM in `actrlPfxEntry`; contracts from the broader `/12` (`EXTEPG-CORP-WAN`) do NOT merge automatically with the narrower `/24` (`EXTEPG-PARTNER`) unless you bind `CON-WAN-TO-WEB` to `EXTEPG-PARTNER` or configure **External EPG Contract Inheritance** (`l3extInstP` parent/child). Always audit all `/0`, `/12`, and `/16` External EPGs in the VRF before introducing a more specific CIDR. Follow-up: What happens if you put the exact same `/24` in both External EPGs? APIC blocks it with fault `F1426`.',
        difficulty: 'Foundation'
      },
      {
        q: 'If `Eth1/47` is `up/up` on `ALPHA-BL-105`, what is the fastest CLI check to separate a VLAN encapsulation mismatch from a BGP configuration mismatch?',
        a: 'B1-B2: Run `show ip arp vrf TEN-PRODUCTION:VRF-PROD` (and ping `10.254.1.1`); if ARP is `Incomplete`, the problem is L2 encapsulation (`vlan-3901` vs untagged) or access-policy VLAN pool binding, not BGP. Senior Detail: BGP cannot establish TCP/179 until IP/ARP connectivity succeeds across the link. Seeing `Incomplete` in `show ip arp` alongside `0` Rx packets on `show interface ethernet 1/47.3901` proves frames are arriving on the wrong 802.1Q tag (`vlan-3902` or untagged) or dropped by missing `AEP-BORDER-WAN` / `VP-L3OUT-STATIC` domain mapping. Conversely, `COMPLETE` ARP + `BGP Active` points to ASN mismatch, `ebgp-multihop` TTL, MD5 password, or port `179` ACL/CoPP. Follow-up: Does ACI support `untagged` L3Out sub-interfaces? No—use `l3-port` for untagged routed links and `sub-interface` for 802.1Q tagged links.',
        difficulty: 'Intermediate'
      },
      {
        q: 'How do you track down an intermittent drop where `show ip route` and `show zoning-rule` both look clean, yet half of all TCP sessions to `FW-ALPHA-HA` fail?',
        a: 'B1-B2: Suspect asymmetric routing across `ALPHA-BL-105` and `ALPHA-BL-106`, and compare ECMP next-hops on compute leaf `Node 111` against the firewall’s active return path. Senior Detail: Run `show ip route 0.0.0.0/0 vrf TEN-PRODUCTION:VRF-PROD` on `Node 111` to see if compute leaves ECMP-balance across both Border Leaf TEPs (`Node 115` and `Node 116`), then verify on `FW-ALPHA-HA` whether outbound `SYN` arrives on `FW-1` while inbound `SYN-ACK` returns via `FW-2` or `Node 116` without session state sync. Confirm `FW-ALPHA-HA` VIP ARP (`00:50:56:fa:01:10`) on both Border Leaves and bias `LP`/`pref` to eliminate dual-chassis asymmetry. Follow-up: What hardware tool on `Node 115` confirms whether a packet actually arrived and where it was dropped? `ELAM` (`vsh_lc` -> `debug platform internal ns elam`) or `ftriage` from APIC!',
        difficulty: 'Senior'
      },
      {
        q: 'An engineer wants to isolate partner `172.16.50.0/24` to ONLY `TCP/22` using `EXTEPG-PARTNER` while blocking `TCP/443` that `172.16.0.0/12` (`EXTEPG-CORP-WAN`) permits. Does LPM actually help here, and what is the caveat?',
        a: 'B1-B2: Yes—LPM makes `172.16.50.0/24` override `172.16.0.0/12` cleanly in `VRF-PROD`, so `EXTEPG-PARTNER` receives only `TCP/22`—provided `172.16.50.0/24` never overlaps with another External EPG at the exact `/24` length and is verified if `vzAny` is used. Senior Detail: Because LPM assigns `172.16.50.0/24` exclusively to `EXTEPG-PARTNER` `pcTag`, `CON-WAN-TO-WEB` (`TCP/443` on `EXTEPG-CORP-WAN`) no longer applies to `172.16.50.0/24`. The crucial caveat is **`vzAny`** or **`Preferred Group`**: if `vzAny` provides a VRF-wide baseline contract (`CON-SHARED-DNS-AD` or monitoring), `EXTEPG-PARTNER` inherits `vzAny` automatically unless excluded from `Preferred Group` or explicitly audited! Follow-up: How do you verify `172.16.50.0/24` `pcTag` rules in hardware? Inspect `show system internal actrl prefix` and `show zoning-rule` for `EXTEPG-PARTNER` `pcTag`.',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Cisco APIC Troubleshooting Guide, Release 6.0(x)', url: REFS.aciTroubleshoot60 },
      { label: 'Cisco ACI Faults and Error Messages Reference', url: REFS.aciFaultsAll }
    ]
  });

  // =========================================================================
  // 15. aci5d3-l3out-verification-cmd-evidence-matrix
  // =========================================================================
  addTopic(cisco, CAT, SUB_L3OUT, {
    id: 'aci5d3-l3out-verification-cmd-evidence-matrix',
    title: 'Border Leaf CLI & APIC Evidence Playbook (show bgp ipv4 unicast vrf, show ip route vrf, show zoning-rule, Concrete Subnets & MO Queries)',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Consolidate a complete APIC moquery + Border Leaf / Compute Leaf NX-OS ACI CLI evidence playbook covering all six L3Out stages: policy object resolution, BGP/OSPF peering, RIB installation, concrete External EPG prefixes, zoning-rule TCAM, and ftriage.',
    tags: ['Verification Matrix', 'show bgp', 'show ip route', 'show zoning-rule', 'moquery', 'ftriage'],
    overview: 'Production ACI engineering requires proving every L3Out change with repeatable **control-plane, RIB, classification, and hardware TCAM evidence**—not merely clicking "green health score" in the APIC GUI. This capstone playbook maps every stage of the EuroForge L3Out pipeline (`L3OUT-WAN-BGP`, `VRF-PROD`, `ALPHA-BL-105/106`, `ALPHA-LEAF-101`) to exact **APIC `moquery` queries**, **Border Leaf / Compute Leaf CLI commands**, and **expected concrete values** (`pcTag`/`sclass`, `VRF VNID`, `actrlPfxEntry`, `zoning-rule`, and `ftriage` packet traces) so engineers can validate deployments or capture audit-grade outage evidence in minutes.',
    keyConcepts: [
      { term: 'Stage 1–2 Evidence: APIC MIT (`moquery`) & Concrete Policy Deployment', detail: 'Use `moquery` on `APIC-ALPHA-01` to prove logical intent resolves cleanly before checking switches: `l3extOut`, `l3extRsEctx`, `l3extRsL3DomAtt`, `l3extRsNodeL3OutAtt`, `l3extRsPathL3OutAtt`, `l3extSubnet`, `fvRsBDToOut`, `bgpRRNodePEp`, and `faultInst` (`fault.Inst.dn*"L3OUT"`).' },
      { term: 'Stage 3 Evidence: Border Leaf Protocol & Cross-Fabric MP-BGP RIB', detail: 'On `ALPHA-BL-105/106`, verify external peering and redistribution via `show bgp ipv4 unicast summary vrf TEN-PRODUCTION:VRF-PROD`, `advertised-routes`, `received-routes`, `show ip ospf neighbors`, and `show ip route vrf TEN-PRODUCTION:VRF-PROD`. Then confirm Spine MP-BGP reflection on `ALPHA-LEAF-101` (`Node 111`) with `show bgp vpnv4 unicast vrf` and `show ip route`.' },
      { term: 'Stage 4–5 Evidence: Concrete Subnets (`actrlPfxEntry`) & TCAM (`show zoning-rule`)', detail: 'On `Node 115` and `Node 111`, obtain the VRF `scope` (`VNID`) via `show vrf TEN-PRODUCTION:VRF-PROD` (`2818049` example) or `moquery -c fvCtx`, inspect hardware External EPG prefix-to-`pcTag` mappings with `show system internal actrl prefix vrf TEN-PRODUCTION:VRF-PROD` (or `moquery -c actrlPfxEntry` on the leaf), and verify contract TCAM programming with `show zoning-rule scope <vrf-vnid>` and `show zoning-filter`.' },
      { term: 'Stage 6 Evidence: Forwarding, ARP & End-to-End `ftriage` / `ELAM`', detail: 'Confirm L2/L3 next-hop adjacency (`show ip arp vrf`, `show bfd neighbors`, `show interface eth1/47.3901`), check `show logging ip access-list internal packet-log deny` for hardware policy drops, and run APIC **`ftriage route`** (cross-fabric packet trace) or leaf **`ELAM`** (`vsh_lc`) to pinpoint exact ingress/egress ASIC drop reasons.' }
    ],
    architectureDetails: [
      {
        term: 'Six-Stage Verification & Command Evidence Pipeline',
        title: 'Six-Stage Verification & Command Evidence Pipeline',
        detail: 'Complete Audit Sequence for EuroForge `L3OUT-WAN-BGP` (`TEN-PRODUCTION:VRF-PROD`):\n```\nSTAGE                     APIC / LEAF TARGET       PRIMARY VERIFICATION COMMAND\n----------------------------------------------------------------------------------------------------------\n1. Route Advertisement    BL-105 (Node 115)        show bgp ipv4 unicast neighbors 10.254.1.1 advertised-routes\n2. Route Acceptance       BL-105 (Node 115)        show bgp ipv4 unicast neighbors 10.254.1.1 received-routes\n3. Route Installation     BL-105 + Leaf 111        show ip route vrf TEN-PRODUCTION:VRF-PROD\n4. ExtEPG Classification  BL-105 + Leaf 111        show system internal actrl prefix vrf TEN-PRODUCTION:VRF-PROD\n5. Security Policy        BL-105 + Leaf 111        show zoning-rule scope <vrf-vnid> | show zoning-filter\n6. Forwarding / Drop      APIC + BL-105            show ip arp vrf / packet-log deny / ftriage route\n```'
      },
      {
        term: 'Interpreting `sclass` / `pcTag` & `zoning-rule` Scope IDs on Switches',
        title: 'Interpreting `sclass` / `pcTag` & `zoning-rule` Scope IDs on Switches',
        detail: 'On leaf switches, `show zoning-rule scope <vrf-vnid>` uses integer `pcTag` (`sclass`) IDs rather than friendly names (`EXTEPG-CORP-WAN` or `EPG-WEB`). Map names to `pcTag` cleanly on APIC via `moquery -c l3extInstP -f \'l3ext.InstP.name=="EXTEPG-CORP-WAN"\' | grep pcTag` and `moquery -c fvAEPg -f \'fv.AEPg.name=="EPG-WEB"\' | grep pcTag`, or run `show system internal policy-mgr stats` on the leaf.'
      },
      {
        term: 'Preconditions & Operational Risk Warning',
        title: 'Preconditions & Operational Risk Warning',
        detail: 'Preconditions: Always collect read-only `moquery` and `show` evidence across BOTH `ALPHA-BL-105` and `ALPHA-BL-106` plus at least one compute leaf (`ALPHA-LEAF-101`) before concluding a path is symmetric. Operational Risk: Running heavy `debug` commands or un-filtered `ELAM` / `ftriage` captures during high-CPU control-plane storms can add overhead; prefer non-intrusive `show`, `moquery`, and `packet-log deny` first, and remember `ftriage` traces live traffic using ASIC resources.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: Read-only verification commands (`moquery`, `show`, `ftriage`) make zero state changes; if an `ELAM` trigger or temporary `packet-log` filter was enabled on `Node 115` (`vsh_lc`), explicitly reset/clear the `ELAM` state (`reset`) and remove temporary diagnostic policies cleanly at the end of the session.'
      }
    ],
    cliConfigs: [
      {
        title: 'APIC MO Evidence Sweep: L3Out Objects, pcTags, VRF Scope, and Faults (Simulated evidence)',
        label: 'APIC MO Evidence Sweep: L3Out Objects, pcTags, VRF Scope, and Faults (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
! Collect complete logical evidence bundle on APIC-ALPHA-01
moquery -c fvCtx -f 'fv.Ctx.name=="VRF-PROD"' | grep -E "dn|scope|pcTag|pcEnfPref"
moquery -c l3extOut -f 'l3ext.Out.name=="L3OUT-WAN-BGP"' | grep -E "dn|enforceRtctrl"
moquery -c l3extInstP -f 'l3ext.InstP.dn*"L3OUT-WAN-BGP"' | grep -E "dn|pcTag|scope"
moquery -c fvAEPg -f 'fv.AEPg.name=="EPG-WEB"' | grep -E "dn|pcTag"
moquery -c faultInst -f 'fault.Inst.dn*"L3OUT-WAN-BGP"'`
      },
      {
        title: 'Border Leaf & Compute Leaf Concrete Evidence Bundle (Simulated evidence)',
        label: 'Border Leaf & Compute Leaf Concrete Evidence Bundle (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
! Execute on ALPHA-BL-105 (Node 115) and compare RIB on ALPHA-LEAF-101 (Node 111)
show vrf TEN-PRODUCTION:VRF-PROD
show bgp ipv4 unicast summary vrf TEN-PRODUCTION:VRF-PROD
show ip route vrf TEN-PRODUCTION:VRF-PROD
show system internal actrl prefix vrf TEN-PRODUCTION:VRF-PROD
show zoning-rule scope 2818049
show ip arp vrf TEN-PRODUCTION:VRF-PROD`
      },
      {
        title: 'APIC ftriage End-to-End North-South Packet Trace Example (Simulated evidence)',
        label: 'APIC ftriage End-to-End North-South Packet Trace Example (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
! Run ftriage from APIC-ALPHA-01 CLI to trace 172.16.50.10 -> EPG-WEB (10.101.1.10:443)
ftriage route -ii LEAF:115 -srcip 172.16.50.10 -dstip 10.101.1.10 -proto 6 -dport 443`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `moquery` outputs `VRF-PROD` `scope: 2818049`, `pcEnfPref: enforced`, `EXTEPG-CORP-WAN` `pcTag: 49154`, `EPG-WEB` `pcTag: 16386`, and zero active faults. Border Leaf `Node 115` confirms eBGP `Established`, `172.16.0.0/12` in `show ip route` and `actrl prefix` (`pcTag 49154`), `show zoning-rule` `permit` `49154 -> 16386` (`TCP/443`), and `ftriage route` traces ingress `Node 115` -> spine -> egress `Node 111` cleanly.',
    comparisonTable: {
      title: 'Six-Stage ACI L3Out Verification Evidence Matrix',
      headers: ['Stage', 'APIC MO / Query', 'Border/Compute Leaf CLI', 'What Pass Looks Like'],
      rows: [
        ['1. Route Advertisement', '`fvSubnet` (`public`) + `fvRsBDToOut`', '`show bgp ... advertised-routes`', '`10.101.1.0/24` advertised to `WAN-RTR-01`'],
        ['2. Route Acceptance', '`l3extOut` `enforceRtctrl` + `rtctrlProfile`', '`show bgp ... received-routes` + `show route-map`', '`172.16.0.0/12` permitted by inbound policy'],
        ['3. Route Installation', '`bgpRRNodePEp` + `bgpInstPol`', '`show ip route vrf` (`BL-105` & `Leaf-111`)', '`172.16.0.0/12` installed on both BL and Compute'],
        ['4. ExtEPG Classification', '`l3extSubnet` (`import-security`)', '`show system internal actrl prefix vrf`', '`172.16.0.0/12` -> `pcTag 49154` in hardware'],
        ['5. Security Policy', '`vzBrCP` + `fvRsCons`/`fvRsProv`', '`show zoning-rule scope <vnid>`', '`permit` `49154` <-> `16386` (`TCP/443`)'],
        ['6. Forwarding', '`faultInst` clear', '`show ip arp vrf` / `ftriage route`', 'ARP `COMPLETE`, `ftriage` hits egress leaf']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Engineer checks show zoning-rule on ALPHA-BL-105 and sees no rule for EXTEPG-CORP-WAN (pcTag 49154) even though CON-WAN-TO-WEB is bound in APIC',
        causes: [
          'The wrong VRF `scope` (`VNID`) was passed to `show zoning-rule scope <vnid>` (`VRF-DEV` instead of `VRF-PROD`).',
          'Contract enforcement or `EPG-WEB` policy was not downloaded to `Node 115` because `EPG-WEB` is only deployed on `Node 111` (meaning `Node 111` enforces the contract if Border Leaf lacks `EPG-WEB` `pcTag`—or `pcTag` optimization suppresses unused rules on leaves without local endpoints unless `Policy Control Enforcement` requires it).'
        ],
        resolution: [
          'Verify exact `scope` VNID via `show vrf TEN-PRODUCTION:VRF-PROD` or `moquery -c fvCtx`, and run `show zoning-rule scope <vnid>` on BOTH `ALPHA-BL-105` (`Node 115`) and `ALPHA-LEAF-101` (`Node 111`).'
        ]
      },
      {
        symptom: 'ftriage route stops on ALPHA-BL-105 reporting security drop even though CON-WAN-TO-WEB exists',
        causes: [
          'Traffic arriving at `Node 115` matched an overlapping `import-security` CIDR (`EXTEPG-PARTNER` `172.16.50.0/24`) instead of `EXTEPG-CORP-WAN`, OR the contract filter lacked `Reverse Filter Ports` / matching `dPort` `443`.',
          '`ftriage` was invoked with an invalid `-ii` ingress interface or VRF context.'
        ],
        resolution: [
          'Inspect `show system internal actrl prefix vrf TEN-PRODUCTION:VRF-PROD` for the exact source IP (`172.16.50.10`) to confirm which `pcTag` LPM assigned.',
          'Cross-check that `pcTag` in `show zoning-rule scope <vnid>` and `show zoning-filter`.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Generating a Complete 6-Stage L3Out Audit Evidence Package for EuroForge Change Review',
      objectives: [
        'Collect correlated `moquery`, `show bgp`, `show ip route`, `actrl prefix`, and `show zoning-rule` evidence across `APIC-ALPHA-01`, `Node 115`, and `Node 111`.',
        'Map numeric `VRF VNID` and `pcTag` IDs (`49154`, `16386`) cleanly back to logical APIC MOs.'
      ],
      steps: [
        'Run the APIC `moquery` bundle to record `VRF-PROD` `scope`, `EXTEPG-CORP-WAN` `pcTag`, and `EPG-WEB` `pcTag`.',
        'Run the Border Leaf (`Node 115`) and Compute Leaf (`Node 111`) CLI bundle to verify synchronized RIBs and TCAM rules.',
        'Trace `172.16.50.10 -> 10.101.1.10:443` with `ftriage route` to verify end-to-end forwarding.'
      ]
    },
    interviewQA: [
      {
        q: 'Why might `show zoning-rule` on `ALPHA-BL-105` (`Node 115`) NOT show a specific rule between `EXTEPG-CORP-WAN` and `EPG-WEB` even though traffic works?',
        a: 'B1-B2: Because ACI only downloads EPG contracts onto leaves where those EPGs are deployed—if `EPG-WEB` sits strictly on `Node 111`, contract enforcement for outbound or inbound flows can execute on `Node 111` rather than `Node 115`! Senior Detail: ACI optimizes TCAM space via `Policy Download Compression` / `Ingress vs Egress Enforcement`: when `Node 115` hosts `L3OUT-WAN-BGP` (`EXTEPG-CORP-WAN`) and `Node 111` hosts `EPG-WEB`, `Node 111` receives `EXTEPG-CORP-WAN` prefixes/rules (`pcTag 49154`) and enforces the contract on `Node 111` (egress toward `EPG-WEB` or ingress from `EPG-WEB`), whereas `Node 115` may only enforce when it knows the destination `pcTag` or if `Policy Compression` is disabled. Always check `show zoning-rule` on BOTH the Border Leaf AND the Compute Leaf hosting the EPG! Follow-up: What `sclass` is carried in the iVXLAN header from `Node 115` to `Node 111`? `EXTEPG-CORP-WAN`’s `pcTag` (`49154`), with the Policy Applied bit cleared (`0`) if `Node 115` did not enforce yet.',
        difficulty: 'Foundation'
      },
      {
        q: 'How do you convert `VRF-PROD` and `EXTEPG-CORP-WAN` names into the numeric `scope` and `pcTag` values required by `show zoning-rule`?',
        a: 'B1-B2: Run `show vrf TEN-PRODUCTION:VRF-PROD` on the leaf (or `moquery -c fvCtx`) for the `scope` VNID, and `moquery -c l3extInstP` / `fvAEPg` on APIC for each `pcTag`. Senior Detail: `show zoning-rule scope <vnid>` operates strictly on concrete hardware IDs (`2818049` for `VRF-PROD`, `49154` for `EXTEPG-CORP-WAN`, `16386` for `EPG-WEB`). Pulling `pcTag` directly from APIC `moquery` (or `show system internal actrl prefix` / `show system internal policy-mgr stats` on the switch) ensures zero guesswork when reading TCAM hit counters and `packet-log deny` outputs. Follow-up: What special `pcTag` range indicates `global` or `shared` contracts? System/global `pcTag`s are typically lower reserved/global IDs (`< 16384` depending on scope), while local VRF `pcTag`s start higher (`16384+`).',
        difficulty: 'Intermediate'
      },
      {
        q: 'What does `show system internal actrl prefix vrf TEN-PRODUCTION:VRF-PROD` tell you that `show ip route vrf TEN-PRODUCTION:VRF-PROD` cannot?',
        a: 'B1-B2: `show ip route` only shows routing reachability (`next-hop`), whereas `show system internal actrl prefix` shows which External EPG `pcTag` hardware TCAM assigns to each external IP prefix for security contracts. Senior Detail: Separating **Route Installation** from **External EPG Classification**, `show ip route` confirms `172.16.0.0/12` has a valid next-hop, while `actrl prefix` proves `172.16.0.0/12` is programmed in ASIC LPM security tables with `EXTEPG-CORP-WAN` `pcTag` (`49154`). If `import-security` was forgotten or overridden by an overlapping `/24` External EPG, `show ip route` looks 100% green while `actrl prefix` immediately exposes the missing or shadowed `pcTag`. Follow-up: Does `actrl prefix` exist on compute leaves (`Node 111`) too? Yes, when contracts with `EXTEPG-CORP-WAN` are deployed on `Node 111`.',
        difficulty: 'Senior'
      },
      {
        q: 'When preparing an audit packet after a production L3Out cutover, how do you distinguish Simulated evidence from live device verification, and what proves end-to-end forwarding without disrupting production?',
        a: 'B1-B2: Always label lab/design documentation honestly as simulated until executed on the target cluster, and on live switches combine read-only `moquery`, `show bgp`, `show ip route`, `actrl prefix`, `show zoning-rule`, and `ftriage route` to verify every stage non-disruptively. Senior Detail: In EuroForge governance, simulated CLI/MO excerpts carry explicit `Simulated evidence (Device tested: 0)` labels during design sign-off, while post-cutover change closure requires captured live outputs from `APIC-ALPHA-01`, `ALPHA-BL-105/106`, and `ALPHA-LEAF-101` showing `Established` BGP, `Up` BFD, matching RIBs, `actrl prefix` `pcTag` hits, `zoning-rule` `permit` hit increments, and `ftriage` path trace across Spine ECMP. Follow-up: Why is `ftriage` safer than running `debug ip packet` on a border leaf? `ftriage` traces specific 5-tuple flows using hardware telemetry/ELAM hooks without overwhelming the switch supervisor CPU.',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Cisco APIC Troubleshooting Guide, Release 6.0(x)', url: REFS.aciTroubleshoot60 },
      { label: 'Cisco APIC Layer 3 Networking Configuration Guide, Release 6.0(x)', url: REFS.apicL3Config60 }
    ]
  });
})();
