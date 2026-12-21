/**
 * Batch 5D.3 Cisco ACI Expert Masterclass — Module I: Multi-Pod and Multi-Site (10 Topics)
 * - Category: aci-expert-masterclass (Cisco ACI Expert Masterclass, icon '🕸️')
 * - Subcategory: aci-multipod-multisite (I. Multi-Pod and Multi-Site)
 * - Topic IDs: aci5d3-ms-*
 *
 * Reference Environment: EuroForge Precision Manufacturing GmbH (ACI_REFERENCE_ENVIRONMENT.md)
 * - DC-ALPHA (Pod 1 / Site 1): APIC-ALPHA-01/02/03 (OOB 10.250.0.11/.12/.13/24), ALPHA-SPINE-101/102,
 *   ALPHA-LEAF-101..104 (Node 111..114), Border Leaves ALPHA-BL-105/106 (Node 115/116), TEP 10.0.0.0/16, Infra VLAN 3967
 * - DC-BETA (Pod 2 in Multi-Pod OR Site 2 in Multi-Site): BETA-SPINE-201/202, BETA-LEAF-201..204 (Node 211..214),
 *   BETA-BL-205/206 (Node 215/216), TEP 10.1.0.0/16, Site 2 APIC-BETA-01/02/03 (10.250.1.11..13)
 * - DR-GAMMA (Site 3 via NDO Multi-Site): GAMMA-SPINE-301/302, GAMMA-LEAF-301/302 (Node 311/312),
 *   GAMMA-BL-305/306 (Node 315/316), TEP 10.2.0.0/16, Site 3 APIC-GAMMA-01/02/03 (10.250.2.11..13)
 * - NDO-CLUSTER-01: 10.250.0.50 | Tenants: TEN-PRODUCTION (VRF-PROD), TEN-DEVELOPMENT, TEN-SHARED
 *
 * Governance notes:
 * - All CLI, moquery, acidiag, and NDO API/CLI excerpts are Simulated evidence (Device tested: 0).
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

  const addTopic = (vendor, catDef, subDef, topic, hours = 2.5) => {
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

  const SUB_MS = {
    id: 'aci-multipod-multisite',
    name: 'I. Multi-Pod and Multi-Site',
    summary: 'Architectural spectrum across Single-Pod, ACI Multi-Pod (IPN, OSPF, PIM BiDir, single APIC cluster), ACI Multi-Site (ISN, independent APICs, NDO 4.2(x) schemas/templates), NX-OS VXLAN EVPN Multi-Site disambiguation, Anycast TEP & Remote Leaf/Spine Proxy forwarding, failure blast-radius isolation, DR failover sequencing, fabric migration, and IPN/ISN troubleshooting.'
  };

  const PLAT = 'Cisco Nexus 9000 ACI Mode (APIC 6.0(x)) — Simulated evidence';
  const PLAT_NDO = 'Cisco Nexus 9000 ACI Mode (APIC 6.0(x)) & NDO 4.2(x) — Simulated evidence';

  const REFS = {
    aciMultiPodWp: 'https://www.cisco.com/c/en/us/solutions/collateral/data-center-virtualization/application-centric-infrastructure/white-paper-c11-737855.html',
    aciMultiSiteWp: 'https://www.cisco.com/c/en/us/solutions/collateral/data-center-virtualization/application-centric-infrastructure/white-paper-c11-739609.html',
    apicMultiPod60: 'https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/6x/multi-pod-configuration/cisco-apic-multipod-configuration-guide-60x.html',
    ndoConfig42: 'https://www.cisco.com/c/en/us/td/docs/dcn/ndo/4x/configuration/cisco-nexus-dashboard-orchestrator-configuration-guide-42x.html',
    nxVxlan104: 'https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/104x/configuration/vxlan/cisco-nexus-9000-series-nx-os-vxlan-configuration-guide-release-104x.html',
    apicFundamentals60: 'https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/6x/fundamentals/cisco-apic-fundamentals-configuration-guide-60x.html',
    apicL3Config60: 'https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/6x/l3-configuration/cisco-apic-layer-3-networking-configuration-guide-60x.html',
    aciTroubleshoot60: 'https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/6x/troubleshooting/cisco-aci-troubleshooting-guide-60x.html',
    aciDesignWp: 'https://www.cisco.com/c/en/us/solutions/collateral/data-center-virtualization/application-centric-infrastructure/white-paper-c11-737909.html',
    aciFaultsAll: 'https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/all/aci-faults-and-error-messages-reference/cisco-aci-faults-and-system-messages-reference.html'
  };

  // =========================================================================
  // 1. aci5d3-ms-singlepod-vs-multipod-vs-multisite
  // =========================================================================
  addTopic(cisco, CAT, SUB_MS, {
    id: 'aci5d3-ms-singlepod-vs-multipod-vs-multisite',
    title: 'Multi-Fabric Architecture Spectrum: Single-Pod vs ACI Multi-Pod vs ACI Multi-Site vs NX-OS EVPN Multi-Site vs Traditional DCI',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Classify EuroForge DC-ALPHA, DC-BETA, and DR-GAMMA interconnect models across Single-Pod, ACI Multi-Pod, ACI Multi-Site, NX-OS VXLAN EVPN Multi-Site, and Traditional DCI without conflating ACI fabrics with NX-OS Border Gateways.',
    tags: ['Single-Pod', 'ACI Multi-Pod', 'ACI Multi-Site', 'NX-OS EVPN Multi-Site', 'DCI', 'Failure Domains'],
    overview: 'Designing multi-datacenter connectivity requires strict separation between **fault domain boundaries**, **control-plane ownership**, and **data-plane encapsulation**. A **Single-Pod ACI** fabric binds all leaves and spines (`DC-ALPHA`) into one IS-IS/COOP/APIC fault domain; **ACI Multi-Pod** extends that *single* APIC cluster and single fabric domain across `Pod 1` (`DC-ALPHA`) and `Pod 2` (`DC-BETA`) over an L3 **Inter-Pod Network (IPN)** with <50ms RTT; **ACI Multi-Site** interconnects *completely independent* ACI fabrics (`DC-ALPHA`, `DC-BETA`, `DR-GAMMA`), each with its own APIC cluster, IS-IS, and COOP database, orchestrated via **Nexus Dashboard Orchestrator (NDO)** over an **Inter-Site Network (ISN)**. Crucially, engineers must never conflate **ACI Multi-Site** (spine-to-spine iVXLAN `MP-BGP EVPN` with NDO policy push) with **NX-OS VXLAN EVPN Multi-Site** (Border Gateways terminating standard VXLAN Type-2/3/5 over NDFC without APIC, COOP, or EPG `pcTag` metadata) or **Traditional DCI** (OTV, VPLS, or Dark Fiber L2 trunks stretching STP/broadcast risk).',
    keyConcepts: [
      { term: 'Control-Plane & Management Ownership Spectrum', detail: 'In **Single-Pod** and **ACI Multi-Pod**, one APIC cluster (`APIC-ALPHA-01/02/03`) pushes a single MIT database, shares one `infra` tenant, and runs inter-pod **MP-BGP EVPN** + **COOP** across Pod spines. In **ACI Multi-Site**, each site owns an autonomous APIC cluster (`APIC-ALPHA`, `APIC-BETA`, `APIC-GAMMA`) with zero shared IS-IS or COOP; **NDO** pushes schemas while spines exchange translated **EVPN Type-2/5** and **vnid/pcTag** mappings.' },
      { term: 'Strict Disambiguation: ACI Multi-Site vs NX-OS VXLAN EVPN Multi-Site', detail: '**NX-OS VXLAN EVPN Multi-Site** uses **Border Gateways (BGW)** on leaf/spine/dedicated Nexus 9000 switches managed by **NDFC** (or CLI), translating standard RFC 8365/7432 VXLAN headers via a **Anycast BGW VIP** and **Site-ID** split-horizon. **ACI Multi-Site** has no BGWs—the **ACI Spines** (`ALPHA-SPINE-101/102` <-> `BETA-SPINE-201/202`) act as Proxy VTEPs carrying ACI **iVXLAN** (`sclass`/`pcTag`, `VNID`, `Source/Dest` flags) across the ISN.' },
      { term: 'Traditional DCI (Dark Fiber L2 / OTV / EVPN-MPLS) Trade-Offs', detail: 'Classic DCI stretches VLANs directly across L2 switches (propagating STP BPDUs, unknown-unicast storms, and FHRP hairpins) or relies on OTV/VPLS overlays lacking native whitelist security tags. Extending `BD-WEB-101` via a raw L2 trunk between `DC-ALPHA` and `DC-BETA` creates cross-site L2 fate-sharing without ACI contract preservation unless mapped into separate site L3Outs.' },
      { term: 'Fabric Independence, Deployment Complexity & Migration Effort', detail: '**Single-Pod** offers lowest complexity but zero site fault isolation. **Multi-Pod** requires OSPF, **PIM BiDir**, and DHCP Relay in the IPN plus strict `<50ms` RTT, operating as one logical fabric. **Multi-Site** removes PIM BiDir from the WAN (head-end replication on spines, standard OSPF/eBGP ISN) and supports global WAN distances (`>50ms`), at the cost of running separate APIC clusters and NDO.' }
    ],
    architectureDetails: [
      {
        term: 'Inter-Fabric Architecture Topology Spectrum (EuroForge DC-ALPHA / DC-BETA / DR-GAMMA)',
        title: 'Inter-Fabric Architecture Topology Spectrum (EuroForge DC-ALPHA / DC-BETA / DR-GAMMA)',
        detail: 'Contrasting ACI Multi-Pod vs ACI Multi-Site vs NX-OS EVPN Multi-Site:\n```\n1) ACI MULTI-POD (One APIC Cluster, <50ms RTT, PIM BiDir IPN)\n   [APIC-ALPHA-01..03] === manages ===> Pod 1 (10.0.0.0/16) & Pod 2 (10.1.0.0/16)\n   [ALPHA-SPINE] <-- OSPF + PIM BiDir + EVPN (IPN) --> [BETA-SPINE] (Shared COOP/MIT)\n\n2) ACI MULTI-SITE (Independent APIC Clusters, NDO, Head-End Repl ISN)\n   [NDO-CLUSTER-01] --> pushes Schema --> [APIC-ALPHA] (Site 1) & [APIC-GAMMA] (Site 3)\n   [ALPHA-SPINE] <-- eBGP EVPN + OSPF (ISN, Anycast TEP) --> [GAMMA-SPINE] (Isolated COOP/IS-IS)\n\n3) NX-OS VXLAN EVPN MULTI-SITE (NDFC, NO APIC, NO pcTag/COOP)\n   [Site A BGW] <-- Standard VXLAN EVPN Multi-Site (BGW VIP) --> [Site B BGW]\n```'
      },
      {
        term: 'Why EuroForge Uses Both Multi-Pod (Metro) and Multi-Site (DR)',
        title: 'Why EuroForge Uses Both Multi-Pod (Metro) and Multi-Site (DR)',
        detail: 'In EuroForge, `DC-ALPHA` and `DC-BETA` sit 12 km apart (`<2ms` RTT) and can operate either as two Pods in a single active-active metro fabric (if unified management and shared `VMM-DOM-VMWARE` cluster mobility are prioritized) or as two independent Multi-Site fabrics (`Site 1` & `Site 2`) if APIC upgrade isolation is mandatory. `DR-GAMMA` (`>150 km`, `18ms` RTT, independent power/WAN) MUST use **ACI Multi-Site** orchestrated by `NDO-CLUSTER-01`—never Multi-Pod—to prevent a single APIC failure or config mistake in `DC-ALPHA` from impacting `DR-GAMMA`.'
      },
      {
        term: 'Precondition & Operational Risk Warning',
        title: 'Precondition & Operational Risk Warning',
        detail: 'Preconditions: Before selecting Multi-Pod vs Multi-Site, measure worst-case optical RTT (`<50ms` for Multi-Pod APIC quorum), validate whether IPN routers support **PIM BiDir** (many WAN/cloud providers do not), and verify non-overlapping TEP pools (`10.0.0.0/16`, `10.1.0.0/16`, `10.2.0.0/16`). Operational Risk: Treating ACI Multi-Pod as a disaster-recovery boundary creates dangerous fate-sharing—an APIC upgrade bug, misconfigured `VRF-PROD` deletion, or `infra` fault propagates across every Pod simultaneously.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: Architecture selection between Multi-Pod and Multi-Site cannot be flipped in-place without re-commissioning Pods/Sites (because TEP routing and APIC clustering differ fundamentally). Mitigation and safe exit require standing up the secondary site initially as an isolated Single-Pod (`Site 2` / `Site 3`) with L3Out-based DCI while staging NDO onboarding, allowing deterministic traffic fallback by withdrawing `L3OUT-WAN-BGP` / ISN BGP prefixes rather than tearing down a live Multi-Pod cluster.'
      }
    ],
    cliConfigs: [
      {
        title: 'Inspect Multi-Pod vs Multi-Site Spine BGP EVPN & Fabric Topology State on APIC/Spine (Simulated evidence)',
        label: 'Inspect Multi-Pod vs Multi-Site Spine BGP EVPN & Fabric Topology State on APIC/Spine (Simulated evidence)',
        platform: PLAT_NDO,
        code: `! # (Simulated evidence) Device tested: 0
! Check Pod topology and APIC cluster membership on APIC-ALPHA-01
moquery -c fabricPod
acidiag avread
!
! Verify Spine iVXLAN / L2VPN EVPN peering on ALPHA-SPINE-101 (ACI Mode)
show bgp l2vpn evpn summary vrf overlay-1
show isis adjacency vrf overlay-1`
      },
      {
        title: 'Contrast NX-OS EVPN Multi-Site BGW Syntax (Non-ACI Fabric) to Avoid Platform Conflation (Simulated evidence)',
        label: 'Contrast NX-OS EVPN Multi-Site BGW Syntax (Non-ACI Fabric) to Avoid Platform Conflation (Simulated evidence)',
        platform: 'Cisco Nexus 9000 NX-OS 10.4(x) (Non-ACI EVPN Multi-Site Comparison) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! NOTE: NX-OS VXLAN EVPN Multi-Site commands ONLY apply to NX-OS mode (NOT Cisco ACI!)
show nve multisite dci-links
show nve multisite fabric-links
show bgp l2vpn evpn summary`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): On `APIC-ALPHA-01`, `moquery -c fabricPod` lists local Pods (`Pod 1`, plus `Pod 2` in Multi-Pod), while `ALPHA-SPINE-101` shows `overlay-1` `L2VPN EVPN` neighbors (other Pod spines in Multi-Pod or remote Site spines in Multi-Site). By contrast, NX-OS EVPN Multi-Site relies on `nve` Border Gateways (`show nve multisite`) with no APIC or `overlay-1` iVXLAN `pcTag` semantics.',
    comparisonTable: {
      title: 'Architectural Matrix: Single-Pod vs ACI Multi-Pod vs ACI Multi-Site vs NX-OS EVPN Multi-Site vs Traditional DCI',
      headers: ['Dimension', 'Single-Pod ACI', 'ACI Multi-Pod', 'ACI Multi-Site (NDO)', 'NX-OS EVPN Multi-Site', 'Traditional DCI (L2/OTV)'],
      rows: [
        ['Control Plane', 'IS-IS + COOP + Spine RR (1 Pod)', '1 COOP/IS-IS domain + Inter-Pod MP-BGP EVPN', 'Isolated IS-IS/COOP per Site + Inter-Site eBGP EVPN', 'Standard BGP EVPN Type-2/3/5 via BGWs (no COOP)', 'STP/MAC learning or OTV IS-IS'],
        ['Management & Policy', 'Single APIC cluster', 'Single APIC cluster (spans Pods)', 'Independent APIC per Site + NDO 4.2(x)', 'NDFC or per-switch CLI (no APIC)', 'Box-by-box CLI / separate NMS'],
        ['Underlay / WAN Req.', 'Local leaf-spine links only', 'IPN: OSPF, PIM BiDir, DHCP Relay, <50ms RTT, 9150B MTU', 'ISN: OSPF/BGP (no multicast/PIM), >50ms OK, +50B MTU', 'Standard IP routed WAN (no PIM), BGW VIPs', 'Dark fiber L2 or OTV/VPLS WAN'],
        ['Security Tagging', 'Native iVXLAN sclass/pcTag', 'Native iVXLAN sclass/pcTag across Pods', 'Translated sclass/pcTag via NDO global IDs', 'No ACI pcTag (SGT or VRF/ACL only)', 'None (VLAN/ACL per site)'],
        ['Failure Blast Radius', 'Entire fabric (1 fault domain)', 'Single APIC/MIT fault hits all Pods', 'Isolated per Site (APIC/IS-IS/BGP separated)', 'Isolated per NX-OS fabric via BGWs', 'High L2 broadcast/STP fate-sharing'],
        ['Migration Effort', 'Baseline greenfield', 'Medium (add IPN + Pod 2 + APIC move)', 'Medium-High (onboard existing fabrics to NDO)', 'Full platform migration (non-ACI)', 'Legacy L2/L3 re-architecture']
      ]
    },
    troubleshooting: [
      {
        symptom: 'An operations team attempts to troubleshoot ACI Multi-Site inter-DC drops using NX-OS commands (`show nve multisite dci-links`) on ALPHA-BL-105 and finds the commands rejected',
        causes: [
          'The engineer conflated **NX-OS VXLAN EVPN Multi-Site** (Border Gateway `nve` CLI on standalone/NDFC Nexus 9000) with **Cisco ACI Multi-Site** (Spine-terminated iVXLAN over `overlay-1`).',
          'In ACI Mode, Border Leaves (`ALPHA-BL-105/106`) handle L3Out north-south routing, whereas **Spines** (`ALPHA-SPINE-101/102`) terminate ISN/IPN tunnels.'
        ],
        resolution: [
          'Log into `ALPHA-SPINE-101/102` (not Border Leaves) to inspect ISN/IPN state using `show bgp l2vpn evpn vrf overlay-1`, `show coop internal info`, and `show isis dteps vrf overlay-1`.',
          'Verify NDO site connectivity and site-to-site EVPN translation tables on `NDO-CLUSTER-01` and via `moquery -c fvnsVxlanInstP` / `l3extInstP` on the site APIC.'
        ]
      },
      {
        symptom: 'Management proposes deploying ACI Multi-Pod between DC-ALPHA and DR-GAMMA over a WAN link with 65ms RTT and no multicast support to save NDO licensing',
        causes: [
          'Multi-Pod requires APIC cluster synchronization latency strictly **<50ms RTT**; higher RTT risks APIC `ifc_policymgr` / `dbgr` cluster split and slow database convergence.',
          'Standard Multi-Pod relies on **PIM BiDir** across the IPN for GIPo BUM traffic (unless Multi-Pod Ingress Replication is explicitly designed and supported on target hardware/release), which many WAN providers block.'
        ],
        resolution: [
          'Reject Multi-Pod for `DR-GAMMA` and mandate **ACI Multi-Site** (`NDO-CLUSTER-01` + independent `APIC-GAMMA-01/02/03`) over a pure unicast IP ISN.',
          'Document the failure-domain separation requirement (upgrade isolation, blast radius, and WAN RTT tolerance) as the architectural justification.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Architecture Selection & Control-Plane Mapping Across EuroForge DC-ALPHA, DC-BETA, and DR-GAMMA',
      objectives: [
        'Classify `DC-ALPHA` <-> `DC-BETA` and `DC-ALPHA` <-> `DR-GAMMA` links across Single-Pod, Multi-Pod, Multi-Site, and NX-OS EVPN Multi-Site.',
        'Identify which switches (`Spine` vs `Border Leaf` vs `BGW`) terminate inter-site tunnels and where APIC/NDO state resides.'
      ],
      steps: [
        'Inspect `fabricPod` and `infraCluster` MOs on `APIC-ALPHA-01` (`Simulated evidence`) to verify Pod IDs and TEP pools (`10.0.0.0/16` vs `10.1.0.0/16`).',
        'Trace where `overlay-1` `MP-BGP EVPN` peers terminate (`ALPHA-SPINE-101/102`) vs where `L3OUT-WAN-BGP` peers (`ALPHA-BL-105/106`).',
        'Map which failure events (APIC upgrade, `VRF-PROD` deletion, WAN multicast outage) are contained in Multi-Site versus shared in Multi-Pod.'
      ]
    },
    interviewQA: [
      {
        q: 'What is the fundamental architectural difference between ACI Multi-Pod and ACI Multi-Site?',
        a: 'B1-B2: ACI Multi-Pod stretches one single ACI fabric and one APIC cluster across multiple Pods, whereas ACI Multi-Site connects completely independent ACI fabrics—each with its own APIC cluster—using Nexus Dashboard Orchestrator (NDO). Senior Detail: In EuroForge, Multi-Pod (`DC-ALPHA` + `DC-BETA`) shares one `MIT`, one `IS-IS` domain (bridged via IPN OSPF), one `COOP` database, and requires `<50ms` RTT plus PIM BiDir (or supported IR) across the IPN. Multi-Site isolates `APIC-ALPHA`, `APIC-BETA`, and `APIC-GAMMA`, keeps IS-IS/COOP strictly local per site, uses head-end replication over a unicast ISN, and relies on `NDO-CLUSTER-01` to push consistent tenant schemas and translate `VNID`/`pcTag` values across sites. Follow-up: Which option is suitable for true Disaster Recovery? Only ACI Multi-Site, because an APIC fault or human misconfiguration in Multi-Pod impacts every Pod simultaneously.',
        difficulty: 'Senior'
      },
      {
        q: 'How does ACI Multi-Site differ from NX-OS VXLAN EVPN Multi-Site so engineers never confuse them during troubleshooting?',
        a: 'B1-B2: NX-OS EVPN Multi-Site runs on standard NX-OS Nexus 9000 switches managed by NDFC using Border Gateways, while ACI Multi-Site runs on ACI-mode fabrics managed by APIC/NDO where Spines terminate inter-site tunnels. Senior Detail: In NX-OS EVPN Multi-Site, dedicated or leaf **Border Gateways (BGWs)** terminate standard RFC 7432/8365 VXLAN EVPN sessions (`show nve multisite dci-links`) and lack APIC, COOP, or ACI `sclass`/`pcTag` metadata. In ACI Multi-Site, **ACI Spines** (`ALPHA-SPINE-101/102`) advertise EVPN Type-2/5 routes and act as Anycast/Remote Proxy VTEPs using **iVXLAN**, preserving `VRF`/`BD` VNIDs and contract `pcTag` enforcement end-to-end across sites. Follow-up: Can an ACI fabric peer EVPN Multi-Site directly with an NX-OS BGW? Not natively as a unified ACI Multi-Site domain; ACI-to-NX-OS interconnection uses L3Out (`eBGP`) or external L2/L3 handoffs.',
        difficulty: 'Senior'
      },
      {
        q: 'Why is Traditional L2 DCI (dark-fiber VLAN trunks or OTV) generally discouraged between two ACI fabrics compared to ACI Multi-Site?',
        a: 'B1-B2: Stretching raw L2 VLANs across data centers spreads broadcast storms, STP issues, and unknown-unicast flooding while losing ACI security tags between fabrics. Senior Detail: If `BD-WEB-101` is bridged via an external L2 trunk between `DC-ALPHA` and `DC-BETA`, endpoints lose ACI `sclass` identity across the wire—meaning `CON-WEB-TO-APP` cannot enforce source `pcTag` reliably without re-classification or external firewalling, and ARP/BUM floods cross the DCI. ACI Multi-Site carries `iVXLAN` metadata (`sclass`, `VNID`) spine-to-spine while letting NDO govern per-BD BUM suppression and L2 stretch boundaries cleanly. Follow-up: When might L2 external DCI still appear? Temporarily during phased legacy Catalyst-to-ACI migrations.',
        difficulty: 'Intermediate'
      },
      {
        q: 'EuroForge operates DC-ALPHA and DC-BETA 12 km apart (<2ms RTT) and DR-GAMMA 180 km away (18ms RTT). Defend whether DC-ALPHA and DC-BETA should be Multi-Pod or Multi-Site.',
        a: 'B1-B2: Even though 2ms RTT easily meets Multi-Pod limits, choosing Multi-Site between DC-ALPHA and DC-BETA gives independent APIC upgrade and failure domains if business continuity requires zero shared controller fate. Senior Detail: Multi-Pod simplifies single-pane operations (`APIC-ALPHA-01/02/03` spanning both halls) and native single-vCenter VMM stretch, which suits tightly coupled metro halls treated as one logical availability zone. However, if `DC-ALPHA` and `DC-BETA` must survive an APIC software upgrade defect, accidental `TEN-PRODUCTION` deletion, or `infra` misconfiguration independently, deploying independent APIC clusters under `NDO-CLUSTER-01` (Multi-Site) across all three sites (`DC-ALPHA`, `DC-BETA`, `DR-GAMMA`) eliminates single-cluster blast radius at the cost of NDO orchestration discipline. Follow-up: What is the key IPN vs ISN cabling difference? Multi-Pod IPN connects to Spines requiring OSPF + PIM BiDir + DHCP Relay; Multi-Site ISN connects to Spines requiring only unicast OSPF/BGP.',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Cisco ACI Multi-Pod White Paper', url: REFS.aciMultiPodWp },
      { label: 'Cisco ACI Multi-Site Architecture White Paper', url: REFS.aciMultiSiteWp },
      { label: 'Cisco Nexus 9000 Series NX-OS VXLAN Configuration Guide, Release 10.4(x)', url: REFS.nxVxlan104 }
    ]
  });

  // =========================================================================
  // 2. aci5d3-ms-multipod-architecture-ipn
  // =========================================================================
  addTopic(cisco, CAT, SUB_MS, {
    id: 'aci5d3-ms-multipod-architecture-ipn',
    title: 'ACI Multi-Pod Architecture, Single APIC Cluster Across Pods (<50ms RTT) & Inter-Pod Network (IPN: OSPF, PIM BiDir, DHCP Relay, 9150B MTU)',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Engineer an ACI Multi-Pod fabric across EuroForge DC-ALPHA (Pod 1, TEP 10.0.0.0/16) and DC-BETA (Pod 2, TEP 10.1.0.0/16) using a single APIC cluster and redundant IPN routers configured for OSPF, PIM BiDir, DHCP Relay, and 9150B MTU.',
    tags: ['ACI Multi-Pod', 'IPN', 'PIM BiDir', 'OSPF', 'DHCP Relay', 'MTU 9150', 'Infra VLAN 3967'],
    overview: '**Cisco ACI Multi-Pod** interconnects multiple discrete leaf-spine Pods (`Pod 1` in `DC-ALPHA` and `Pod 2` in `DC-BETA`) into a **single logical ACI fabric** managed by **one distributed APIC cluster** (`APIC-ALPHA-01/02/03`). Rather than connecting leaves across buildings, Multi-Pod links **Spines (`ALPHA-SPINE-101/102` and `BETA-SPINE-201/202`)** through an external L3 **Inter-Pod Network (IPN)** using subinterfaces tagged with **VLAN `4`** (the ACI reserved IPN/ISN subinterface encapsulation, distinct from `Infra VLAN 3967`). Because Pod 2 leaves obtain TEP addresses (`10.1.0.0/16`) from APIC DHCP servers in Pod 1 and forward iVXLAN BUM traffic between Pods, the IPN must provide **OSPF** unicast routing for unique Pod TEP pools, **PIM Bidirectional (BiDir)** multicast for GIPo (`225.0.0.0/15`), **IP DHCP Relay**, **CoS/DSCP QoS preservation**, at least **9150-byte MTU** (9000B payload + iVXLAN overhead), and **<50ms RTT** for APIC cluster quorum.',
    keyConcepts: [
      { term: 'Unique Pod TEP Pools & Single APIC Cluster Placement (<50ms RTT)', detail: 'Each Pod requires its own non-overlapping **TEP subnet** (`Pod 1`: `10.0.0.0/16`; `Pod 2`: `10.1.0.0/16`) plus dedicated Pod data-plane / multicast proxy VIPs (`L3-Evpn-Tep` / `Pod-Tep`). The 3-node APIC cluster (`APIC-ALPHA-01/02` in Pod 1, `APIC-ALPHA-03` in Pod 2—or 2+1+standby) synchronizes database shards across Pod TEP/OOB paths and requires `<50ms` RTT (`<10ms` recommended) to prevent quorum flaps.' },
      { term: 'Mandatory IPN Services: OSPF, PIM BiDir, DHCP Relay & VLAN 4', detail: 'Every Spine-to-IPN uplink uses routed subinterface **`vlan-4`** (`l3extOut` `infra` `IPN` profile—never confuse this with `Infra VLAN 3967`, which stays local inside each Pod!). The IPN runs **OSPF** (advertising Pod TEP pools and Anycast/Proxy VIPs), **PIM BiDir** (`ip pim bidir-enable` with Phantom RP / Anycast-RP-for-BiDir for GIPo `225.0.0.0/15`), and **`ip dhcp relay address`** pointing to `APIC` TEP IPs so `Node 211..216` discover and join the fabric.' },
      { term: '9150-Byte IPN MTU & QoS Preservation', detail: 'ACI adds a 50-byte iVXLAN/Ethernet/UDP header (or 54B with 802.1Q) onto tenant frames. If `TEN-PRODUCTION` sends 9000B jumbo frames (iSCSI/vMotion), the IPN links must support **at least `9150B` MTU** (or `9216B` end-to-end) with `DF` bit honored—otherwise jumbo iVXLAN packets silently drop on IPN ingress without ICMP fragmentation-needed reachability inside `overlay-1`.' },
      { term: 'Release Note: PIM BiDir vs Multi-Pod Ingress Replication (DOC_RELEASE_DEPENDENT)', detail: 'Classic ACI Multi-Pod mandates **PIM BiDir** on IPN routers (`Nexus 7000/9000`, `ASR 9000`, `Catalyst 9500/9600`). Newer APIC releases (`5.2(x)` / `6.0(x)`) introduced **Multi-Pod Ingress Replication (BUM Unicast)** on supported CloudScale spine platforms (`N9K-C9332C` / `C9508-FM-E2`+) for IPNs lacking multicast; verify exact hardware/release compatibility in Cisco’s Multi-Pod guide before omitting PIM BiDir.' }
    ],
    architectureDetails: [
      {
        term: 'EuroForge Multi-Pod IPN Physical & Logical Architecture (Pod 1 <-> Pod 2)',
        title: 'EuroForge Multi-Pod IPN Physical & Logical Architecture (Pod 1 <-> Pod 2)',
        detail: 'DC-ALPHA (Pod 1) and DC-BETA (Pod 2) Connected Over Dual-Router IPN:\n```\n[Pod 1: DC-ALPHA (TEP 10.0.0.0/16)]          [IPN-RTR-01 / IPN-RTR-02]          [Pod 2: DC-BETA (TEP 10.1.0.0/16)]\n  APIC-01/02 + ALPHA-LEAF (111..116)         * OSPF Area 0 (TEP + VIPs)         BETA-LEAF (211..216) + APIC-03\n             |                               * PIM BiDir (Phantom RP)                    |\n  [ALPHA-SPINE-101 / 102] === vlan-4 ===>    * DHCP Relay -> APIC TEPs     <=== vlan-4 === [BETA-SPINE-201 / 202]\n                                             * MTU >= 9150B, RTT < 50ms\n```'
      },
      {
        term: 'Why Subinterface VLAN 4 Is Used Instead of Infra VLAN 3967',
        title: 'Why Subinterface VLAN 4 Is Used Instead of Infra VLAN 3967',
        detail: 'Inside `Pod 1`, leaves and spines exchange LLDP/DHCP/OpFlex over `Infra VLAN 3967`. However, ACI Spines automatically configure **`vlan-4`** (`encap vlan-4`) on `infra` IPN L3 subinterfaces toward `IPN-RTR-01/02`. Using a fixed routed `dot1q` subinterface (`4`) decouples the IPN router subinterface from each Pod’s internal `Infra VLAN 3967` while allowing QoS CoS bits (`802.1p` + DSCP) to survive across L3 IPN hops.'
      },
      {
        term: 'Precondition & Operational Risk Warning',
        title: 'Precondition & Operational Risk Warning',
        detail: 'Preconditions: Confirm IPN hardware supports **PIM BiDir** (many routers support PIM-SM only—PIM-SM fails for Multi-Pod GIPo!), configure **Phantom RP** loopback pairs for `225.0.0.0/15`, enable `ip dhcp relay` on IPN interfaces facing Spines, and test `ping df-bit` at `9150B` across the IPN before Pod 2 discovery. Operational Risk: Mismatched IPN MTU (`1500B` instead of `9150B`) breaks APIC cluster database sync and iVXLAN jumbo flows silently while `OSPF` stays `FULL`.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: Before connecting `Pod 2` spines to `IPN-RTR-01/02`, capture an APIC `configExportP` snapshot on `APIC-ALPHA-01` and stage IPN interfaces in `shutdown` state. If Pod 2 discovery stalls or IPN multicast loops occur, shut down the `vlan-4` IPN subinterfaces facing `BETA-SPINE-201/202` and remove the Pod 2 `fvPodP`/`fabricSetupP` stanza—leaving `Pod 1` (`DC-ALPHA`) completely operational.'
      }
    ],
    cliConfigs: [
      {
        title: 'IPN Router Reference Configuration: OSPF, PIM BiDir Phantom RP, DHCP Relay & 9150B MTU (Simulated evidence)',
        label: 'IPN Router Reference Configuration: OSPF, PIM BiDir Phantom RP, DHCP Relay & 9150B MTU (Simulated evidence)',
        platform: 'Cisco Nexus 9000 NX-OS 10.4(x) (IPN Router) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! IPN-RTR-01 interface facing ALPHA-SPINE-101 (VLAN 4 routed subinterface)
feature ospf
feature pim
feature dhcp
ip pim bidir-enable
!
interface Ethernet1/1.4
  description TO-ALPHA-SPINE-101-POD1
  mtu 9150
  encapsulation dot1q 4
  vrf member IPN-ACI
  ip address 10.254.1.1/30
  ip ospf network point-to-point
  ip router ospf IPN area 0.0.0.0
  ip pim sparse-mode
  ip dhcp relay address 10.0.0.1
  no shutdown
!
! Phantom RP (/30 primary vs /29 backup on IPN-RTR-02) for GIPo 225.0.0.0/15
interface loopback10
  vrf member IPN-ACI
  ip address 10.254.254.1/30
  ip router ospf IPN area 0.0.0.0
  ip pim sparse-mode
!
vrf context IPN-ACI
  ip pim rp-address 10.254.254.2 group-list 225.0.0.0/15 bidir`
      },
      {
        title: 'Verify Multi-Pod TEP Pools, Spine IPN Subinterfaces & OSPF/PIM State on ALPHA-SPINE-101 (Simulated evidence)',
        label: 'Verify Multi-Pod TEP Pools, Spine IPN Subinterfaces & OSPF/PIM State on ALPHA-SPINE-101 (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
! Verify Pod TEP definitions on APIC-ALPHA-01
moquery -c fabricSetupP
!
! Verify IPN OSPF & PIM adjacencies inside overlay-1 on ALPHA-SPINE-101
show ip ospf neighbors vrf overlay-1
show ip pim neighbor vrf overlay-1
show ip interface brief vrf overlay-1 | include vlan4`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `fabricSetupP` displays `Pod 1` (`10.0.0.0/16`) and `Pod 2` (`10.1.0.0/16`); on `ALPHA-SPINE-101`, `show ip ospf neighbors vrf overlay-1` and `show ip pim neighbor vrf overlay-1` confirm `FULL` OSPF adjacencies and active BiDir PIM neighbors toward `IPN-RTR-01/02` across `vlan4` subinterfaces.',
    comparisonTable: {
      title: 'ACI Multi-Pod IPN Mandatory Requirements vs Common Misconfigurations',
      headers: ['IPN Component', 'Mandatory Design Specification', 'Why Required in Multi-Pod', 'Failure Symptom If Misconfigured'],
      rows: [
        ['IPN Encapsulation', 'Routed `dot1q` subinterface `vlan-4`', 'Spine-to-IPN default `infra` subinterface tag', 'No OSPF/PIM adjacency; Pod 2 unreachable'],
        ['Unicast Routing', 'OSPF (or BGP in newer releases) in `overlay-1`', 'Advertises Pod 1/Pod 2 TEP pools & EVPN VIPs', 'Pod 2 leaves fail APIC discovery or EVPN drop'],
        ['Multicast (GIPo)', 'PIM BiDir + Phantom RP (`225.0.0.0/15`)', 'Allows any spine/leaf to source/receive BUM', 'PIM-SM breaks; ARP/BUM flooded across Pods drops'],
        ['DHCP Relay', '`ip dhcp relay address <APIC-TEP>`', 'Pod 2 switches have no L2 path to APIC DHCP', 'Pod 2 leaves/spines stuck without TEP IP'],
        ['Path MTU & RTT', '`>= 9150B` MTU, `< 50ms` RTT', '50B iVXLAN overhead + APIC quorum sync', 'Silent jumbo drops & APIC cluster quorum split']
      ]
    },
    troubleshooting: [
      {
        symptom: 'BETA-SPINE-201 in Pod 2 receives a 10.1.0.0/16 TEP IP, yet BETA-LEAF-201 fails fabric discovery and stays out of `acidiag fnvread`',
        causes: [
          'The IPN router interface facing `BETA-SPINE-201` lacks `ip dhcp relay address` pointing to Pod 1 APIC TEP/infra DHCP relays, or OSPF is not redistributing/advertising `10.1.0.0/16` back to `Pod 1`.',
          'IPN ACL or CoPP drops UDP `67/68` DHCP packets (`Option 82`) between `Pod 2` and `APIC-ALPHA-01`.'
        ],
        resolution: [
          'Verify `ip dhcp relay address` on `IPN-RTR-01/02` points to all Pod 1 APIC infra IPs (`10.0.0.1`..`10.0.0.3` / configured `apic` TEP addresses) and `ip dhcp snooping` is not stripping Option 82.',
          'Check `show ip route 10.1.0.0/16 vrf overlay-1` on `ALPHA-SPINE-101` and run packet capture on `IPN-RTR` for DHCP Discover/Offer.'
        ]
      },
      {
        symptom: 'Unicast traffic works between Pod 1 and Pod 2, but ARP requests for stretched BD-WEB-101 hosts fail across Pods',
        causes: [
          'IPN routers were configured with **PIM Sparse-Mode (`PIM-SM`)** without `bidir` (`ip pim bidir-enable`), or the **Phantom RP** loopback subnet mask matches on both IPN routers causing RP election instability.',
          'GIPo range `225.0.0.0/15` is missing from the `bidir` RP group-list on one IPN router.'
        ],
        resolution: [
          'Run `show ip pim rp vrf IPN-ACI` on `IPN-RTR-01/02` and verify `225.0.0.0/15` maps to the shared Phantom RP in **`bidir`** mode.',
          'Ensure `IPN-RTR-01` uses `/30` (`10.254.254.1/30`) and `IPN-RTR-02` uses `/29` (`10.254.254.3/29`) so longest-prefix match deterministically selects the primary Phantom RP while keeping `.2` unowned as the virtual RP IP.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Validating Multi-Pod IPN Prerequisites (OSPF, PIM BiDir Phantom RP, DHCP Relay & MTU) Between Pod 1 and Pod 2',
      objectives: [
        'Validate non-overlapping Pod TEP pools (`10.0.0.0/16` vs `10.1.0.0/16`) and `vlan-4` spine L3 subinterfaces.',
        'Verify Phantom RP longest-prefix configuration and `overlay-1` OSPF/PIM BiDir neighbors.'
      ],
      steps: [
        'Inspect `fabricSetupP` and `l3extOut` `infra` Multi-Pod policies on `APIC-ALPHA-01`.',
        'Verify `show ip ospf neighbors vrf overlay-1` and `show ip pim neighbor vrf overlay-1` on `ALPHA-SPINE-101`.',
        'Test IPN path MTU end-to-end (`9150` bytes with DF bit set) between `IPN-RTR-01` and `IPN-RTR-02` before onboarding `Pod 2`.'
      ]
    },
    interviewQA: [
      {
        q: 'Why does ACI Multi-Pod require PIM Bidirectional (BiDir) in the IPN instead of standard PIM Sparse-Mode (PIM-SM)?',
        a: 'B1-B2: Standard PIM-SM creates `(S,G)` state for every source leaf, which would overwhelm IPN routers in large ACI fabrics, whereas PIM BiDir uses shared `(*,G)` trees where any leaf can both send and receive BUM traffic cleanly. Senior Detail: In ACI, every leaf (`Node 111..216`) can source encapsulated BUM traffic for a stretched Bridge Domain GIPo (`225.0.0.0/15`). PIM-SM relies on source-registration and SPT switchover (`(S,G)` states = Leaves x BDs), whereas **PIM BiDir** eliminates source registration and maintains only `(*,G)` state toward a **Phantom RP**—scaling cleanly across pods. Follow-up: What if the WAN carrier cannot run PIM BiDir? Either evaluate Multi-Pod Ingress Replication (release/hardware dependent in APIC `5.2+`/`6.0+`) or deploy **ACI Multi-Site**, which uses head-end replication with zero IP multicast in the ISN.',
        difficulty: 'Senior'
      },
      {
        q: 'How does the Phantom RP mechanism work on redundant Multi-Pod IPN routers IPN-RTR-01 and IPN-RTR-02?',
        a: 'B1-B2: A Phantom RP uses a virtual RP IP address that neither router owns, advertised with different subnet masks so one router wins by longest-prefix match and the other seamlessly takes over on failure. Senior Detail: On `IPN-RTR-01`, loopback10 holds `10.254.254.1/30` (covering `.2`), while `IPN-RTR-02` holds `10.254.254.3/29` (also covering `.2`), and both configure `10.254.254.2` as the `bidir` RP. Because `/30` beats `/29` in OSPF, all PIM joins converge toward `IPN-RTR-01`; if `IPN-RTR-01` dies, traffic immediately reroutes to `IPN-RTR-02` via the `/29` without RP election timers. Follow-up: Why not assign `.2` directly as a loopback IP? Because PIM BiDir drops/rejects packets if the RP IP matches an interface address on the RPF neighbor in Phantom RP designs.',
        difficulty: 'Senior'
      },
      {
        q: 'An engineer notices Infra VLAN 3967 on Pod 1 and VLAN 4 on Spine IPN uplinks. Are these the same VLAN, and must the IPN carry VLAN 3967?',
        a: 'B1-B2: No—Infra VLAN 3967 stays strictly inside each Pod, while VLAN 4 is only the local Layer 3 dot1q subinterface tag between Spines and IPN routers. Senior Detail: `Infra VLAN 3967` carries internal leaf-spine LLDP/DHCP/iVXLAN traffic within `Pod 1` (`DC-ALPHA`) and `Pod 2` (`DC-BETA`) independently and MUST NOT be bridged across the IPN. On spine-to-IPN uplinks, ACI uses `encap vlan-4` purely as a point-to-point L3 subinterface tag so the IPN router can maintain QoS `802.1p` markings alongside DSCP. Follow-up: Does `Pod 2` also use `3967` internally? Yes, both Pods inherit the single fabric `Infra VLAN 3967`, isolated per Pod by the routed IPN.',
        difficulty: 'Intermediate'
      },
      {
        q: 'What happens if the RTT between DC-ALPHA (Pod 1) and DC-BETA (Pod 2) spikes from 4ms to 85ms across the IPN?',
        a: 'B1-B2: Multi-Pod violates Cisco’s supported <50ms RTT boundary, threatening APIC cluster shard synchronization and potentially causing APIC split-brain or slow policy commits. Senior Detail: Because `APIC-ALPHA-01/02/03` distributes database shards across Pod 1 and Pod 2, elevated latency and jitter delay internal Raft/sharding heartbeats and OpFlex policy updates. While existing leaf forwarding continues temporarily, cluster divergence (`APIC-ALPHA-03` isolated in Pod 2) freezes policy writes in the minority partition. Follow-up: How do you protect against high WAN latency? Use **ACI Multi-Site** with local APIC clusters per site instead of Multi-Pod.',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Cisco ACI Multi-Pod Configuration Guide, Release 6.0(x)', url: REFS.apicMultiPod60 },
      { label: 'Cisco ACI Multi-Pod White Paper', url: REFS.aciMultiPodWp }
    ]
  });

  // =========================================================================
  // 3. aci5d3-ms-multipod-control-data-failures
  // =========================================================================
  addTopic(cisco, CAT, SUB_MS, {
    id: 'aci5d3-ms-multipod-control-data-failures',
    title: 'Multi-Pod Control Plane (MP-BGP EVPN Between Spines & COOP), GIPo Multicast BUM & APIC Split-Brain / IPN Failure Behavior',
    level: 'Expert',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Trace inter-pod control-plane route learning (COOP-to-MP-BGP EVPN redistribution on spines), GIPo multicast BUM replication across Pods, and exact APIC quorum split-brain vs IPN partition behavior in EuroForge.',
    tags: ['Multi-Pod Control Plane', 'COOP', 'MP-BGP EVPN', 'GIPo BUM', 'APIC Quorum', 'Split-Brain'],
    overview: 'Inside a single Pod, leaves query spines via **COOP** for unknown endpoint locations; across Pods, **IS-IS** and **COOP** remain scoped *per Pod* while **Spines (`ALPHA-SPINE-101/102` <-> `BETA-SPINE-201/202`) peer via `MP-BGP L2VPN EVPN`** inside `overlay-1` to synchronize endpoint MAC/IP reachability (`Type-2`) and external/BD subnet prefixes (`Type-5`) between `Pod 1` and `Pod 2`. For data-plane forwarding, leaves in `Pod 1` encapsulate unicast directly to the remote Pod leaf TEP (`10.1.x.y`) learned via EVPN, while stretched L2 BUM traffic uses **GIPo multicast (`225.0.0.0/15`)** over the IPN with **Source-TEP Proxy (`Spine Proxy`)** loop prevention. Critically, because a single APIC cluster spans both Pods (e.g., 2 APICs in `DC-ALPHA`, 1 APIC in `DC-BETA`), an IPN outage triggers an asymmetric **APIC quorum split-brain** where the majority side stays read-write and the minority side drops to read-only.',
    keyConcepts: [
      { term: 'COOP-to-EVPN Synchronization Between Pod Spines', detail: 'When `App-01` (`10.102.1.21`) attaches to `BETA-LEAF-201` (`Node 211`, TEP `10.1.0.21`), `Node 211` sends a **COOP** update to `BETA-SPINE-201/202`. `BETA-SPINE` redistributes that endpoint from COOP into **MP-BGP EVPN Type-2** (`MAC/IP` + `Pod 2` Proxy/Leaf TEP) toward `ALPHA-SPINE-101/102`, which import it into Pod 1’s local **COOP** database—so `ALPHA-LEAF-101` (`Node 111`) resolves `10.102.1.21` via Pod 1 spines without Pod 1 and Pod 2 sharing IS-IS!' },
      { term: 'Unicast Direct-to-Leaf vs Spine Proxy & GIPo Multicast BUM', detail: 'Once `Node 111` learns `App-01`’s remote `10.1.0.21` TEP in its local EP table (from data-plane return or EVPN), `Node 111` sends iVXLAN unicast straight to `10.1.0.21` over the IPN. On an unknown-unicast miss (`unk-ucast: proxy`), `Node 111` encapsulates to `ALPHA-SPINE`’s Anycast Proxy TEP, which forwards across the IPN to `BETA-SPINE`’s Proxy TEP (`COOP` lookup) -> `10.1.0.21`. Stretched L2 BUM uses the BD’s **GIPo** multicast group across IPN PIM BiDir.' },
      { term: 'Split-Horizon & Loop Prevention on Spine-to-IPN Links', detail: 'To prevent a BUM frame received from `Pod 1` via `GIPo` from bouncing back into `Pod 1` across `ALPHA-SPINE-102` or reflecting back from `BETA-SPINE-202`, spines rewrite or filter outer Source-TEP via **VTEP-to-IPN** / **External-TEP** split-horizon rules and mark IPN-received multicast packets so `Pod 2` leaves never re-inject them back toward `Pod 1`.' },
      { term: 'IPN Failure & APIC Cluster Quorum Split-Brain Behavior', detail: 'Suppose `APIC-ALPHA-01/02` sit in `Pod 1` (`2/3` quorum) and `APIC-ALPHA-03` sits in `Pod 2` (`1/3`). If the IPN links sever completely: (1) Intra-Pod traffic in `Pod 1` and `Pod 2` continues forwarding normally; (2) Cross-Pod traffic drops; (3) `Pod 1` APICs retain **quorum (2 of 3)** and remain **read-write**; (4) `APIC-ALPHA-03` in `Pod 2` loses quorum, goes **read-only**, and prevents policy changes in Pod 2 until IPN heals (a 4th standby APIC or 3rd site tiebreaker avoids silent minority lockout if Pod 1 itself fails).' }
    ],
    architectureDetails: [
      {
        term: 'Multi-Pod Control Plane (COOP <-> MP-BGP EVPN) & Data Plane Walk',
        title: 'Multi-Pod Control Plane (COOP <-> MP-BGP EVPN) & Data Plane Walk',
        detail: 'Cross-Pod Packet & Control-Plane Flow (`Web-01` in Pod 1 -> `App-01` in Pod 2):\n```\n[BETA-LEAF-201 (10.1.0.21)] --(1) COOP--> [BETA-SPINE-201] --(2) EVPN Type-2 (IPN)--> [ALPHA-SPINE-101]\n       ^                                                                                       |\n       | (4) iVXLAN Unicast (Src 10.0.0.11 -> Dst 10.1.0.21 over IPN)                          v (3) COOP\n[ALPHA-LEAF-101 (10.0.0.11)] <-------------------------------------------------------- (COOP DB updated)\n* BUM / ARP Flood: ALPHA-LEAF-101 -> GIPo 225.x.y.z -> IPN PIM BiDir -> BETA-SPINE -> BETA-LEAFs\n```'
      },
      {
        term: 'Why Multi-Pod APIC Placement (2+1 vs 3+0+Standby) Matters',
        title: 'Why Multi-Pod APIC Placement (2+1 vs 3+0+Standby) Matters',
        detail: 'With 3 APICs split `2` (`Pod 1`) + `1` (`Pod 2`), losing `Pod 1` completely leaves `APIC-ALPHA-03` (`1/3`) **without quorum**, blocking any emergency L3Out or EPG changes in `Pod 2` until an admin manually promotes/re-clusters or restores a controller. Placing a **4th APIC** or deploying **ACI Multi-Site** solves the asymmetric quorum trap cleanly.'
      },
      {
        term: 'Precondition & Operational Risk Warning',
        title: 'Precondition & Operational Risk Warning',
        detail: 'Preconditions: Configure spine `overlay-1` BGP EVPN peering between ALL Pod 1 and Pod 2 spines (or dedicated spine route-reflectors) and verify `POD-TEP` / `Data-Plane TEP` routes exist in OSPF before onboarding stretched BDs. Operational Risk: If an APIC split-brain is followed by conflicting emergency CLI/recovery edits on an isolated controller, reconciling the cluster after IPN restoration can cause database conflict faults; never force-clear quorum on a live partitioned cluster without Cisco TAC recovery procedures.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: If inter-pod `MP-BGP EVPN` route churn or GIPo multicast storming destabilizes `Pod 1` during cutover, isolate `Pod 2` cleanly by disabling the `infra` BGP EVPN peering or shutting `vlan-4` IPN uplinks on `BETA-SPINE-201/202`—preserving intra-Pod COOP/IS-IS stability in `DC-ALPHA` while restoring IPN filters offline.'
      }
    ],
    cliConfigs: [
      {
        title: 'Verify COOP-to-EVPN Redistribution & Remote Pod Endpoints on ALPHA-SPINE-101 (Simulated evidence)',
        label: 'Verify COOP-to-EVPN Redistribution & Remote Pod Endpoints on ALPHA-SPINE-101 (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
! Check MP-BGP EVPN neighbors and learned Type-2/Type-5 routes between Pod 1 & Pod 2 spines
show bgp l2vpn evpn summary vrf overlay-1
show bgp l2vpn evpn 10.102.1.21 vrf overlay-1
!
! Verify COOP database contains Pod 2 endpoint mapped to remote Pod TEP 10.1.0.21
show coop internal info ip-db | grep -A 5 10.102.1.21
show isis dteps vrf overlay-1`
      },
      {
        title: 'Inspect APIC Cluster Quorum & GIPo Multicast Forwarding State Across Pods (Simulated evidence)',
        label: 'Inspect APIC Cluster Quorum & GIPo Multicast Forwarding State Across Pods (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
! Verify APIC quorum health (1/2/3 all Fully Fit) on APIC-ALPHA-01
acidiag avread
!
! Check GIPo multicast group membership for BD-WEB-101 on ALPHA-SPINE-101
show ip mroute 225.0.10.1 vrf overlay-1
show system internal epm endpoint ip 10.102.1.21`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show bgp l2vpn evpn summary vrf overlay-1` shows `Established` EVPN sessions to `BETA-SPINE-201/202`; `show coop internal info ip-db` lists `10.102.1.21` reachable via `10.1.0.21` (`Pod 2`), and `acidiag avread` confirms `3/3` APIC controllers `fully-fit` (`Data` + `Health`).',
    comparisonTable: {
      title: 'Multi-Pod Intra-Pod vs Inter-Pod Control & Data Plane Behavior',
      headers: ['Plane / Mechanism', 'Intra-Pod (Inside DC-ALPHA Pod 1)', 'Inter-Pod (Pod 1 <-> Pod 2 Over IPN)'],
      rows: [
        ['Underlay Routing', 'Internal IS-IS (`overlay-1`)', 'OSPF (or BGP) across IPN `vlan-4`'],
        ['EP Directory Sync', 'Leaf -> Spine `COOP`', 'Spine-to-Spine `MP-BGP L2VPN EVPN` (`Type-2` / `Type-5`)'],
        ['Unknown Unicast', 'Leaf -> Pod 1 Spine Proxy (`COOP`) -> Leaf', 'Leaf -> Pod 1 Spine -> Pod 2 Spine Proxy -> Pod 2 Leaf'],
        ['Known Unicast', 'Direct iVXLAN leaf-to-leaf (`10.0.x.y`)', 'Direct iVXLAN leaf-to-leaf (`10.0.x.y` -> `10.1.x.z`)'],
        ['BUM Flooding', 'Local Pod GIPo multicast tree', 'IPN **PIM BiDir** GIPo tree (`225.0.0.0/15`)'],
        ['IPN Partition Impact', 'Intra-Pod traffic continues normally', 'Cross-Pod drops; minority APIC (1/3) goes Read-Only']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Endpoints in Pod 2 (10.102.1.21) are visible in Pod 2 COOP on BETA-SPINE-201, but Pod 1 leaves drop traffic toward 10.102.1.21 with Spine Proxy misses',
        causes: [
          'The `MP-BGP L2VPN EVPN` session between `ALPHA-SPINE-101/102` and `BETA-SPINE-201/202` is `Idle`/`Active` due to missing `overlay-1` loopback reachability or mismatched Spine BGP RR/Multi-Pod ASN.',
          'IPN router OSPF failed to advertise the Pod 2 Spine EVPN loopback / Pod 2 Proxy TEP (`10.1.x.x`) into Pod 1.'
        ],
        resolution: [
          'Run `show bgp l2vpn evpn summary vrf overlay-1` on `ALPHA-SPINE-101`; confirm `State/PfxRcd` is established.',
          'Check `show ip route vrf overlay-1` on `ALPHA-SPINE-101` for Pod 2 Spine router-ID/TEP loopback reachability over `vlan-4`.'
        ]
      },
      {
        symptom: 'After a fiber cut severs the IPN between DC-ALPHA and DC-BETA, Pod 2 workloads continue running but operators cannot modify contracts on APIC-ALPHA-03 in Pod 2',
        causes: [
          '`APIC-ALPHA-01` and `APIC-ALPHA-02` reside in `Pod 1` (holding 2/3 majority quorum), while `APIC-ALPHA-03` in `Pod 2` holds only 1/3 minority quorum.',
          'By design, ACI puts the minority APIC partition into **Read-Only** mode (`quorum lost`) to prevent split-brain MIT divergence.'
        ],
        resolution: [
          'Verify `acidiag avread` on `APIC-ALPHA-03` (`quorum=0` / `disconnected` from nodes `1,2`) and confirm `Pod 2` dataplane continues forwarding intra-Pod traffic.',
          'Restore IPN fiber connectivity so `APIC-ALPHA-03` re-syncs from the `2/3` majority in `Pod 1` rather than forcing risky manual cluster rewrites.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Tracing COOP-to-EVPN Synchronization & Simulating IPN Quorum Split-Brain Recovery',
      objectives: [
        'Observe how `COOP` on `BETA-SPINE-201` translates into `MP-BGP EVPN Type-2` toward `ALPHA-SPINE-101`.',
        'Assess `acidiag avread` and `show ip mroute` behavior during an IPN link failure.'
      ],
      steps: [
        'Verify `show bgp l2vpn evpn summary vrf overlay-1` and `show coop internal info ip-db` on `ALPHA-SPINE-101`.',
        'Check `show ip mroute` on `IPN-RTR-01` to confirm `(*, 225.x.x.x)` BiDir entries for `BD-WEB-101`.',
        'Review the APIC `2+1` placement matrix and document why `Pod 2` enters Read-Only mode during IPN isolation.'
      ]
    },
    interviewQA: [
      {
        q: 'In ACI Multi-Pod, do IS-IS and COOP run directly between Pod 1 and Pod 2 across the IPN?',
        a: 'B1-B2: No—IS-IS and COOP stay strictly inside each Pod, and Spines use MP-BGP L2VPN EVPN across the IPN to synchronize endpoints between Pods. Senior Detail: Separating `IS-IS` per Pod stops underlay link-state flaps in `DC-BETA` from flooding `DC-ALPHA`, while isolating `COOP` per Pod keeps ZMQ/TCP local. `ALPHA-SPINE-101/102` and `BETA-SPINE-201/202` redistribute learned `COOP` endpoint MAC/IP records into **MP-BGP EVPN Type-2** and BD/L3Out prefixes into **Type-5** over `overlay-1`. Follow-up: Once `ALPHA-LEAF-101` learns the remote Pod leaf TEP (`10.1.0.21`), does unicast traffic still go via the remote Spine? No—known unicast travels leaf-to-leaf (`10.0.0.11` -> `10.1.0.21`) via IPN ECMP.',
        difficulty: 'Senior'
      },
      {
        q: 'What happens to data-plane traffic and APIC management if the IPN fails completely in a 2+1 Multi-Pod cluster?',
        a: 'B1-B2: Intra-Pod traffic inside Pod 1 and Pod 2 keeps forwarding normally, cross-Pod traffic drops, the 2-APIC Pod stays read-write, and the 1-APIC Pod goes read-only to prevent split-brain. Senior Detail: Because leaf-spine hardware tables (`policyelem` / ASIC TCAM / local `COOP`) run autonomously without live APIC control, `Node 111..116` and `Node 211..216` continue forwarding local workloads. However, `APIC-ALPHA-03` (`1/3`) cannot attain Raft/shard quorum (`2/3` needed), locking `DC-BETA` against policy writes until the IPN recovers. Follow-up: What if `DC-ALPHA` (with 2 APICs) suffers a total facility power outage? Then `DC-BETA` (`1/3`) cannot manage itself either—one major reason large enterprises prefer **ACI Multi-Site** for DR.',
        difficulty: 'Senior'
      },
      {
        q: 'How does ACI Multi-Pod handle Unknown Unicast (Hardware Proxy) across Pods?',
        a: 'B1-B2: When a Pod 1 leaf misses a destination in its local table, it forwards the packet to its local Spine Proxy, which looks up the remote Pod in COOP and sends it across the IPN to the remote Pod Spine/Leaf. Senior Detail: If `BD-WEB-101` uses `unk-ucast: proxy` and `Node 111` has not yet learned `Web-02` in `Pod 2` (`10.1.0.22`), `Node 111` encapsulates to `ALPHA-SPINE`’s Anycast Proxy TEP. `ALPHA-SPINE` resolves `Web-02` via its EVPN-synced COOP entry to `Pod 2`’s external Proxy/Leaf TEP and forwards across the IPN to `BETA-SPINE` / `Node 212`, without flooding the IPN multicast tree. Follow-up: What if `unk-ucast` is set to `flood`? Unknown unicast floods across the GIPo multicast tree in both Pods.',
        difficulty: 'Intermediate'
      },
      {
        q: 'What prevents an IPN multicast packet (GIPo BUM) from looping between Pod 1 and Pod 2 across redundant spines?',
        a: 'B1-B2: ACI Spines enforce source-TEP filtering and split-horizon rules on IPN interfaces so BUM traffic arriving from one Pod is never reflected back to the IPN. Senior Detail: When `ALPHA-SPINE-101` sends a `Pod 1` GIPo packet to `IPN-RTR-01`, `IPN-RTR-01` forwards it via PIM BiDir to `ALPHA-SPINE-102` (same Pod) AND `BETA-SPINE-201/202` (`Pod 2`). `ALPHA-SPINE-102` drops the packet because the outer source TEP belongs to `Pod 1`, while `BETA-SPINE-201` (elected designated forwarder/receiver for `Pod 2` GIPo) forwards it down to `Pod 2` leaves only, blocking return injection into the IPN. Follow-up: Why is Spine-to-IPN Designated Forwarder alignment critical? Only one spine per Pod should accept/forward external GIPo streams to prevent duplicate BUM packets.',
        difficulty: 'Expert'
      }
    ],
    references: [
      { label: 'Cisco ACI Multi-Pod White Paper', url: REFS.aciMultiPodWp },
      { label: 'Cisco ACI Multi-Pod Configuration Guide, Release 6.0(x)', url: REFS.apicMultiPod60 }
    ]
  });

  // =========================================================================
  // 4. aci5d3-ms-multisite-architecture-isn-ndo
  // =========================================================================
  addTopic(cisco, CAT, SUB_MS, {
    id: 'aci5d3-ms-multisite-architecture-isn-ndo',
    title: 'ACI Multi-Site Architecture: Independent APIC Clusters (DC-ALPHA, DC-BETA, DR-GAMMA), Inter-Site Network (ISN) & Nexus Dashboard Orchestrator (NDO)',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Architect a 3-site ACI Multi-Site topology across EuroForge DC-ALPHA (Site 1), DC-BETA (Site 2), and DR-GAMMA (Site 3) using independent APIC clusters, a unicast-only Inter-Site Network (ISN), and NDO 4.2(x) orchestration.',
    tags: ['ACI Multi-Site', 'NDO', 'MSO', 'ISN', 'Independent APIC', 'Anycast TEP'],
    overview: '**Cisco ACI Multi-Site** is the enterprise architecture for connecting **completely autonomous ACI fabrics** (`Site 1: DC-ALPHA`, `Site 2: DC-BETA`, `Site 3: DR-GAMMA`) across metro or WAN distances (`>50ms` RTT supported) with strict **fault and change isolation**. Each site operates its own 3-node **APIC cluster** (`APIC-ALPHA`, `APIC-BETA`, `APIC-GAMMA`), local `IS-IS` underlay, local `COOP` database, and independent upgrade lifecycle. **Nexus Dashboard Orchestrator (NDO `4.2(x)`, formerly Multi-Site Orchestrator / MSO)** runs centrally on `NDO-CLUSTER-01` (`10.250.0.50`) via OOB management, configuring site-to-site **ISN** tunnels (`MP-BGP EVPN` between Spines + **OSPF** unicast routing—with **zero PIM multicast required in the ISN**) and orchestrating stretched vs site-local tenant schemas.',
    keyConcepts: [
      { term: 'Three Autonomous APIC Domains + Central NDO Policy Broker', detail: '`NDO-CLUSTER-01` (`10.250.0.50`, running on Cisco Nexus Dashboard) does **not** sit in the data plane and does **not** replace APICs. Instead, NDO acts as the **schema compiler and multi-site orchestrator**: it pushes tenant objects (`fvTenant`, `fvCtx`, `fvBD`, `fvAEPg`, `vzBrCP`) via REST API to `APIC-ALPHA-01`, `APIC-BETA-01`, and `APIC-GAMMA-01`, and allocates globally consistent **VNID** and **pcTag/sclass** translation rules so `EPG-WEB` -> `EPG-APP` contracts work seamlessly across sites.' },
      { term: 'Inter-Site Network (ISN): Pure Unicast IP (Zero PIM BiDir)', detail: 'Unlike Multi-Pod’s IPN, the Multi-Site **ISN** requires **no multicast routing (no PIM BiDir)** and **no DHCP Relay**. Spines (`ALPHA-SPINE`, `BETA-SPINE`, `GAMMA-SPINE`) use `vlan-4` routed subinterfaces running **OSPF** (or eBGP) to exchange Site TEP/Anycast-TEP reachability, establish **eBGP L2VPN EVPN** peering across sites (`AS 65101` <-> `65102` <-> `65103`), and handle cross-site BUM traffic via **Head-End Replication (Ingress Replication)** on Spines.' },
      { term: 'Global TEP Allocation & Site-Specific VIPs (EVPN-Control, Anycast, BUM)', detail: 'Each site retains its own non-overlapping Pod TEP pool (`Site 1`: `10.0.0.0/16`, `Site 2`: `10.1.0.0/16`, `Site 3`: `10.2.0.0/16`), plus NDO provisions **externally routable ISN VIPs** per site: (1) **BGP EVPN Router-ID / Control TEP** per spine; (2) **Anycast Overlay Unicast TEP (O-UTEP)** shared by all spines in a site; (3) **Anycast Overlay Multicast TEP (O-MTEP)** per spine-set for receiving head-end replicated BUM.' },
      { term: 'Legacy MSO -> NDO 4.x Evolution & Day-2 Operations', detail: 'In APIC `3.x/4.x`, Multi-Site was managed by standalone **MSO (Multi-Site Orchestrator)** VMs. Modern ACI `5.2(x)` / `6.0(x)` runs **NDO `4.x`** as an app atop **Nexus Dashboard (ND)**, adding multi-cloud, change-control templates, drift detection (`Site Configuration Drift`), and NDFC/NX-OS coexistence—while preserving identical ACI Spine ISN data-plane mechanics.' }
    ],
    architectureDetails: [
      {
        term: 'EuroForge 3-Site ACI Multi-Site & NDO Architecture',
        title: 'EuroForge 3-Site ACI Multi-Site & NDO Architecture',
        detail: 'Three Independent Fabrics (`DC-ALPHA`, `DC-BETA`, `DR-GAMMA`) Orchestrated by `NDO-CLUSTER-01`:\n```\n                   [NDO-CLUSTER-01 (10.250.0.50)] --- OOB REST API ---+\n                     |                        |                        |\n                     v                        v                        v\n          [APIC-ALPHA-01..03]       [APIC-BETA-01..03]       [APIC-GAMMA-01..03]\n           (Site 1, AS 65101)        (Site 2, AS 65102)       (Site 3, AS 65103)\n           [ALPHA-SPINE-101/2]       [BETA-SPINE-201/2]       [GAMMA-SPINE-301/2]\n                   \\                          |                          /\n                    +=== vlan-4 (OSPF + eBGP EVPN, NO PIM, +50B MTU) ===+\n                              [ISN Core Routers (IP Unicast Only)]\n```'
      },
      {
        term: 'Why Multi-Site Eliminates APIC & Underlay Fate-Sharing',
        title: 'Why Multi-Site Eliminates APIC & Underlay Fate-Sharing',
        detail: 'In Multi-Site, `APIC-ALPHA-01/02/03` can undergo a major `5.2` -> `6.0` software upgrade, suffer a catastrophic database corruption, or lose OOB connectivity to `NDO-CLUSTER-01` with **zero control-plane or management impact** on `DC-BETA` or `DR-GAMMA`. Furthermore, `ISN` MTU needs only `+50B` (`9050B`/`9150B` recommended for jumbo, or `1550B`+ if standard `1500B` workloads), and WAN carriers never need to provision PIM BiDir.'
      },
      {
        term: 'Precondition & Operational Risk Warning',
        title: 'Precondition & Operational Risk Warning',
        detail: 'Preconditions: Assign distinct **Site IDs** (`1`, `2`, `3`), distinct **Pod TEP pools** (`10.0.0.0/16`, `10.1.0.0/16`, `10.2.0.0/16`), distinct **BGP ASNs** per site (`65101`, `65102`, `65103`) or enable `allowas-in`/`ebgp` multi-hop properly, and ensure OOB reachability (`TCP/443`) from `NDO-CLUSTER-01` to all APICs + `vlan-4` ISN reachability between all spine EVPN/Anycast VIPs. Operational Risk: Directly editing an NDO-managed tenant object inside local APIC GUI (`APIC-ALPHA-01`) creates **configuration drift** that NDO can overwrite on the next schema deploy.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: Capture both an **NDO configuration backup** and per-site APIC **`configExportP` snapshots** prior to deploying new NDO infra/tenant schemas. If an ISN peering change or schema push causes site routing issues, roll back the specific NDO **Template Version** (NDO maintains versioned schema history) or isolate the affected site’s `vlan-4` ISN eBGP EVPN peer on `GAMMA-SPINE-301/302` without disturbing `DC-ALPHA` local forwarding.'
      }
    ],
    cliConfigs: [
      {
        title: 'Inspect ACI Multi-Site Spine ISN OSPF, eBGP EVPN & Anycast O-UTEP/O-MTEP State (Simulated evidence)',
        label: 'Inspect ACI Multi-Site Spine ISN OSPF, eBGP EVPN & Anycast O-UTEP/O-MTEP State (Simulated evidence)',
        platform: PLAT_NDO,
        code: `! # (Simulated evidence) Device tested: 0
! On ALPHA-SPINE-101: Verify ISN OSPF adjacency & eBGP EVPN peering to Site 2 & Site 3 spines
show ip ospf neighbors vrf overlay-1
show bgp l2vpn evpn summary vrf overlay-1
!
! Verify Site 1 Anycast O-UTEP (10.253.1.1) & O-MTEP (10.253.1.2) programmed in overlay-1
show ip interface brief vrf overlay-1 | include loopback
show bgp l2vpn evpn neighbors 10.253.3.11 advertised-routes`
      },
      {
        title: 'Verify NDO-Pushed Multi-Site Translation & Policy Object Ownership on APIC-ALPHA-01 (Simulated evidence)',
        label: 'Verify NDO-Pushed Multi-Site Translation & Policy Object Ownership on APIC-ALPHA-01 (Simulated evidence)',
        platform: PLAT_NDO,
        code: `! # (Simulated evidence) Device tested: 0
! Inspect Multi-Site VNID/pcTag translation entries pushed by NDO-CLUSTER-01
moquery -c vzFromEPgTranslator
moquery -c fvBD -f 'fv.BD.dn*"TEN-PRODUCTION"' | egrep "dn|seg|unkMacUcastAct|multiDstPktAct"
moquery -c l3extOut -f 'l3ext.Out.dn*"infra"'`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `ALPHA-SPINE-101` shows `Established` eBGP L2VPN EVPN sessions to `BETA-SPINE-201/202` and `GAMMA-SPINE-301/302` over `overlay-1` without PIM neighbors on ISN interfaces, while `moquery -c vzFromEPgTranslator` confirms NDO-programmed global-to-local `pcTag`/VNID translation entries.',
    comparisonTable: {
      title: 'ACI Multi-Pod (IPN) vs ACI Multi-Site (ISN + NDO)',
      headers: ['Engineering Parameter', 'ACI Multi-Pod', 'ACI Multi-Site (NDO 4.2(x))'],
      rows: [
        ['APIC Architecture', '1 shared APIC cluster across Pods', '1 independent APIC cluster per Site + NDO'],
        ['Controller Latency Limit', 'Strict `<50ms` RTT across Pods', 'No `<50ms` cluster RTT limit (WAN/global OK)'],
        ['ISN/IPN Multicast', 'PIM BiDir + Phantom RP mandatory (default)', 'None (Head-End Replication on Spines; unicast IP only)'],
        ['ISN/IPN DHCP Relay', 'Mandatory toward Pod 1 APIC TEPs', 'Not required (each Site has local APIC DHCP)'],
        ['VNID & pcTag Space', 'Single fabric-wide VNID/pcTag IDs', 'Site-local IDs mapped by NDO EVPN translation'],
        ['NDO Outage Impact', 'N/A (no NDO required)', 'Sites & APICs stay 100% operational for local changes']
      ]
    },
    troubleshooting: [
      {
        symptom: 'NDO-CLUSTER-01 reports Site 3 (DR-GAMMA) "In Sync", yet traffic between Site 1 and Site 3 stretched EPGs drops at the Spine ISN layer',
        causes: [
          'OOB REST push from `NDO-CLUSTER-01` (`10.250.0.50`) succeeded, so schema objects exist, but the **ISN data-plane underlay** (`vlan-4` OSPF or `eBGP EVPN` multi-hop between `ALPHA-SPINE` and `GAMMA-SPINE`) is down or filtering TCP `179`/UDP `4789`.',
          'Site 3 ISN O-UTEP / EVPN Router-ID (`10.253.3.0/24`) is not advertised across the WAN ISN routers.'
        ],
        resolution: [
          'Distinguish **NDO OOB API reachability** from **ISN Spine data-plane reachability**: run `show bgp l2vpn evpn summary vrf overlay-1` and `ping <Site3-EVPN-RID> source <Site1-EVPN-RID> vrf overlay-1` on `ALPHA-SPINE-101`.',
          'Verify ISN ACLs/firewalls allow `OSPF` (`IP proto 89`), `BGP` (`TCP/179`), and `iVXLAN` (`UDP/4789` + `9150B` MTU).'
        ]
      },
      {
        symptom: 'An engineer manually binds an extra static leaf port to EPG-WEB in APIC-ALPHA-01 and later sees NDO Site Drift warnings',
        causes: [
          'In an NDO-managed schema, tenant objects (`EPG-WEB`, `BD-WEB-101`, contracts) are owned by **NDO**, whereas local physical leaf access bindings (`fvRsPathAtt` if managed outside NDO, or direct edits to NDO-owned attributes) can conflict depending on NDO template scope.',
          'Someone modified an NDO-deployed `BD` flag (`arp-flood`, `unicastRoute`) directly on `APIC-ALPHA-01` instead of inside the NDO Template.'
        ],
        resolution: [
          'Run **Import / Drift Detection** in `NDO-CLUSTER-01` to diff NDO Schema state against `APIC-ALPHA-01` MIT.',
          'Always author logical policy (`VRF`, `BD`, `EPG`, `Contract`) changes in NDO (`Infra` -> `Schema` -> `Deploy`), reserving local APIC GUI strictly for Fabric Access Policies (`SWP/IFP/IPG/AEP`) and site-specific hardware troubleshooting.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Designing EuroForge 3-Site Multi-Site IP Addressing, Spine ISN & NDO Onboarding Plan',
      objectives: [
        'Allocate non-overlapping Pod TEPs, EVPN Router-IDs, O-UTEP, and O-MTEP VIPs across `DC-ALPHA`, `DC-BETA`, and `DR-GAMMA`.',
        'Verify separation between NDO OOB management (`10.250.0.50`) and Spine ISN `overlay-1` EVPN transport.'
      ],
      steps: [
        'Document Site IDs (`1/2/3`), ASNs (`65101/65102/65103`), Pod TEPs (`10.0/10.1/10.2.0.0/16`), and O-UTEP/O-MTEP subnets (`10.253.1-3.0/24`).',
        'Inspect `show bgp l2vpn evpn summary vrf overlay-1` and `moquery -c vzFromEPgTranslator` on `Site 1` (`Simulated evidence`).',
        'Verify what happens operationally if `NDO-CLUSTER-01` reboots (`APIC-ALPHA`, `APIC-BETA`, and `APIC-GAMMA` keep operating independently).'
      ]
    },
    interviewQA: [
      {
        q: 'Why does ACI Multi-Site NOT require PIM BiDir or DHCP Relay in the Inter-Site Network (ISN), unlike Multi-Pod?',
        a: 'B1-B2: Each Multi-Site fabric runs its own local APIC cluster for DHCP discovery and uses spine-based Head-End Replication (unicast) instead of multicast across the WAN. Senior Detail: In Multi-Site, `Node 211` in `DC-BETA` gets its `10.1.0.0/16` TEP locally from `APIC-BETA-01/02/03`, eliminating cross-WAN DHCP Relay. For stretched Bridge Domain BUM traffic, ingress spines replicate packets as **unicast iVXLAN** toward each remote site’s **Anycast O-MTEP** (`Overlay Multicast TEP`) over standard unicast OSPF/BGP ISN paths—removing all PIM BiDir complexity from WAN routers. Follow-up: What is the bandwidth trade-off of Head-End Replication? If 5 sites stretch one high-broadcast BD, the ingress spine sends 4 unicast copies across the ISN; keeping L2 stretch selective minimizes BUM replication.',
        difficulty: 'Senior'
      },
      {
        q: 'What is the role of Nexus Dashboard Orchestrator (NDO) during steady-state packet forwarding, and what happens if NDO goes offline?',
        a: 'B1-B2: NDO is strictly an orchestration and schema-deployment tool over OOB management—if NDO goes offline, all data-plane traffic and local APIC control planes continue working normally. Senior Detail: `NDO-CLUSTER-01` (`10.250.0.50`) compiles Multi-Site schemas and pushes REST payloads to `APIC-ALPHA`, `APIC-BETA`, and `APIC-GAMMA`. It never handles packets, BGP EVPN updates, or COOP lookups. Even during an NDO outage, site-to-site Spine `eBGP EVPN` continues learning moved endpoints and each APIC cluster can still perform local troubleshooting or emergency local edits (which are reconciled via drift check once NDO returns). Follow-up: What *is* blocked while NDO is down? Deploying new cross-site stretched schemas or coordinated multi-site contract updates.',
        difficulty: 'Intermediate'
      },
      {
        q: 'How does ACI Multi-Site enforce a contract (`CON-WEB-TO-APP`) when EPG-WEB is in DC-ALPHA and EPG-APP is in DR-GAMMA, given that each APIC allocates different local pcTags/VNIDs?',
        a: 'B1-B2: NDO assigns globally consistent IDs and programs translation tables on the Spines so the source EPG security tag from Site 1 is mapped to Site 3’s local `pcTag` on arrival. Senior Detail: Because `APIC-ALPHA` might allocate `pcTag 16386` / `VRF VNID 2818049` to `EPG-WEB` / `VRF-PROD` while `APIC-GAMMA` independently allocated `pcTag 16401` / `VRF VNID 2900001`, `NDO-CLUSTER-01` reserves a **Multi-Site Global Namespace** (or shadow EPG/VRF mapping) and programs **`vzFromEPgTranslator` / Spine Translation Tables**. When `ALPHA-SPINE` encapsulates toward `GAMMA-SPINE`, or when `GAMMA-SPINE` receives the iVXLAN packet, spines rewrite the outer `VNID` and `sclass` (`pcTag`) to Site 3’s local values so `GAMMA-LEAF-301` enforces `CON-WEB-TO-APP` in hardware TCAM. Follow-up: What happens if someone manually deletes a shadow/translator object on one APIC? Cross-site contract enforcement breaks with policy drops until NDO re-deploys.',
        difficulty: 'Expert'
      },
      {
        q: 'In Multi-Site, why do we deploy dedicated O-UTEP and O-MTEP Anycast VIPs on Spines rather than peering directly using Pod TEPs?',
        a: 'B1-B2: Using dedicated Anycast Spine VIPs hides internal leaf Pod TEPs from the WAN ISN and allows seamless ECMP load balancing and spine failover across sites. Senior Detail: Exposing every leaf TEP (`10.0.0.0/16`) across a WAN ISN would leak internal fabric addressing and break site encapsulation abstraction. Instead, `DC-ALPHA` leaves forward cross-site unicast to `DC-ALPHA`’s **Site 1 Anycast O-UTEP** (`10.253.1.1`) advertised by all spines in Site 1, and `GAMMA-SPINE-301/302` share **Site 3 Anycast O-UTEP** (`10.253.3.1`). If `GAMMA-SPINE-301` fails, ISN OSPF immediately shifts traffic to `GAMMA-SPINE-302` using the identical O-UTEP destination without waiting for EVPN Type-2 withdraw convergence across thousands of endpoints. Follow-up: Does each site have one O-MTEP per site or per spine? One O-MTEP per site (typically owned by a designated spine/DR) for receiving remote BUM frames.',
        difficulty: 'Senior'
      }
    ],
    references: [
      { label: 'Cisco ACI Multi-Site Architecture White Paper', url: REFS.aciMultiSiteWp },
      { label: 'Cisco Nexus Dashboard Orchestrator Configuration Guide, Release 4.2(x)', url: REFS.ndoConfig42 }
    ]
  });

  // =========================================================================
  // 5. aci5d3-ms-ndo-site-local-vs-stretched-policies
  // =========================================================================
  addTopic(cisco, CAT, SUB_MS, {
    id: 'aci5d3-ms-ndo-site-local-vs-stretched-policies',
    title: 'NDO Schema & Template Design: Stretched Templates (L2VNI/Broadcast) vs Site-Local Policies & Avoiding Unintended Fate-Sharing',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Structure NDO 4.2(x) Schemas and Templates for EuroForge TEN-PRODUCTION and TEN-SHARED, isolating stretched VRF/contract definitions from site-local Bridge Domains, L3Outs, and access policies to prevent unintended blast-radius coupling.',
    tags: ['NDO Schema', 'Stretched Template', 'Site-Local Template', 'Fate-Sharing', 'L2 Stretch', 'L2VNI'],
    overview: 'The fastest way to ruin an ACI Multi-Site deployment is placing every Tenant, VRF, Bridge Domain, L3Out, and EPG into a single monolithic **Stretched Schema Template**. In **NDO `4.2(x)`**, a **Schema** contains multiple **Templates**, and each Template maps to one or more **Sites** (`Site 1: DC-ALPHA`, `Site 2: DC-BETA`, `Site 3: DR-GAMMA`). Senior architects strictly separate **Global/Stretched Templates** (shared `TEN-PRODUCTION`, `VRF-PROD`, cross-site `CON-WEB-TO-APP` contracts, and *only* BDs that genuinely require cross-site L2 extension) from **Site-Local Templates** (site-specific `L3OUT-WAN-BGP`, non-stretched local subnets, site-local `VMM-DOM-VMWARE` / `PHYS-DOM` bindings, and site-specific PBR/firewalls). Properly segmenting templates prevents a minor `L3Out` or `BD` change in `DC-ALPHA` from triggering simultaneous deployments or unintended L2 broadcast fate-sharing in `DR-GAMMA`.',
    keyConcepts: [
      { term: 'Four-Template NDO Separation Pattern (Global vs Site-Local)', detail: 'For EuroForge `TEN-PRODUCTION`: (1) **`TMPL-PROD-GLOBAL`** (assigned to Sites 1, 2, 3): owns `VRF-PROD`, `AP-ERP-3TIER`, `EPG-WEB/APP/DB`, and `CON-WEB-TO-APP`/`CON-APP-TO-DB`; (2) **`TMPL-ALPHA-LOCAL`** (Site 1 only): owns `DC-ALPHA` local BDs (`10.104.1.0/24`), `L3OUT-WAN-BGP-ALPHA`, and `PHYS-DOM-PROD`/`VMM-DOM-ALPHA` bindings; (3) **`TMPL-BETA-LOCAL`** (Site 2 only) and (4) **`TMPL-GAMMA-LOCAL`** (Site 3 only). This aligns blast radius with site boundaries.' },
      { term: 'Stretched BD Flags: `Intersite BUM Traffic Allow` & `Optimize WAN Bandwidth`', detail: 'When `BD-WEB-101` (`10.101.1.1/24`) is stretched across `DC-ALPHA` and `DC-BETA` inside a stretched template, engineers explicitly toggle two per-BD Multi-Site controls: **`L2 Stretch`** (`enabled`), **`Intersite BUM Traffic Allow`** (required for cross-site ARP/GARP unless `ARP Flooding` is suppressed and pure IP mobility suffices), and **`Optimize WAN Bandwidth`** (only floods BUM if remote site hosts an active EPG/BD consumer).' },
      { term: 'Site-Local Overrides vs Separate Site-Local Templates', detail: 'NDO allows attaching site-specific properties (such as `L3Out` associations, `VMM` domains, or static ports) at the **Site-level** inside a stretched template, OR placing site-unique BDs/L3Outs in **Site-Local Templates**. Placing `L3OUT-WAN-BGP` and non-stretched BDs in dedicated Site-Local Templates prevents accidental cross-site deployment lockouts when one site is undergoing maintenance.' },
      { term: 'Stretched Contract Translation & Shadow Objects', detail: 'When `TMPL-PROD-GLOBAL` defines `CON-SHARED-DNS-AD` across `TEN-SHARED` (`VRF-SHARED`) and `TEN-PRODUCTION` (`VRF-PROD`), NDO automatically deploys **Shadow EPGs/VRFs** and `vzFromEPgTranslator` objects on each APIC. Never exceed APIC shadow object scale limits by blindly stretching `TEN-DEVELOPMENT` (`VRF-DEV`) to sites that have zero dev workloads.' }
    ],
    architectureDetails: [
      {
        term: 'NDO Schema-to-Template-to-Site Architecture for EuroForge TEN-PRODUCTION',
        title: 'NDO Schema-to-Template-to-Site Architecture for EuroForge TEN-PRODUCTION',
        detail: 'Blast-Radius-Safe NDO Schema Layout (`SCH-EUROFORGE-PROD`):\n```\n[Schema: SCH-EUROFORGE-PROD]\n  |-- TMPL-PROD-GLOBAL (Sites: ALPHA, BETA, GAMMA)\n  |     -> VRF-PROD, AP-ERP-3TIER, EPG-WEB/APP/DB, Contracts\n  |     -> BD-WEB-101 (L2 Stretch=ON, Intersite BUM=ON) [Active-Active Migration/Cluster]\n  |-- TMPL-ALPHA-LOCAL (Site: DC-ALPHA only)\n  |     -> BD-ERP-104-ALPHA (10.104.1.1/24, L2 Stretch=OFF), L3OUT-WAN-BGP-ALPHA, Site 1 VMM/Phys\n  |-- TMPL-GAMMA-LOCAL (Site: DR-GAMMA only)\n        -> BD-ERP-104-GAMMA (10.204.1.1/24, L2 Stretch=OFF), L3OUT-WAN-BGP-GAMMA, Site 3 VMM/Phys\n```'
      },
      {
        term: 'Avoiding Unintended Fate-Sharing Across Sites',
        title: 'Avoiding Unintended Fate-Sharing Across Sites',
        detail: 'Two distinct fate-sharing traps occur in Multi-Site: (1) **Operational Fate-Sharing**—deploying a single stretched template containing all L3Outs means a failed pre-validation on `Site 3` blocks deploying an urgent `L3Out` fix in `Site 1`; (2) **L2 Broadcast Fate-Sharing**—stretching `BD-DB-103` (`L2 Stretch=ON`, `Intersite BUM=ON`) when database replication is pure Layer 3 TCP/5432 exposes `DR-GAMMA` to `DC-ALPHA` broadcast storms or duplicate-IP GARP confusion.'
      },
      {
        term: 'Precondition & Operational Risk Warning',
        title: 'Precondition & Operational Risk Warning',
        detail: 'Preconditions: Before enabling `L2 Stretch` on `BD-WEB-101`, confirm both sites do NOT already hold conflicting local subnets (`10.101.1.1/24`), verify `Intersite BUM Traffic Allow` matches cluster/heartbeat needs (e.g., pacemaker/VIP failover), and verify `L3Out` external prefixes are kept in Site-Local templates. Operational Risk: Turning **OFF** `L2 Stretch` on an active stretched BD deletes cross-site L2VNI/EVPN Type-2 reachability immediately, isolating endpoints sharing that `/24` across sites.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: Use NDO’s **Schema Template Versioning** (`Deploy` -> rollback to previous template version) and pre-change NDO JSON export (`GET /mso/api/v1/schemas/{id}`). If stretching a BD induces BUM saturation across the ISN, disable `Intersite BUM Traffic Allow` first (preserving unicast EVPN Type-2 while stopping cross-site L2 flooding) before reverting the template.'
      }
    ],
    cliConfigs: [
      {
        title: 'NDO 4.2(x) REST API Schema Template Design Payload: Stretched VRF vs Site-Local BD/L3Out (Simulated evidence)',
        label: 'NDO 4.2(x) REST API Schema Template Design Payload: Stretched VRF vs Site-Local BD/L3Out (Simulated evidence)',
        platform: PLAT_NDO,
        code: `! # (Simulated evidence) Device tested: 0
! NDO Schema Template separation model (conceptual JSON structure pushed to 10.250.0.50)
! POST https://10.250.0.50/mso/api/v1/schemas
{
  "displayName": "SCH-EUROFORGE-PROD",
  "templates": [
    {
      "name": "TMPL-PROD-GLOBAL",
      "tenantId": "TEN-PRODUCTION",
      "vrfs": [{ "name": "VRF-PROD", "l3MCast": false }],
      "bds": [{
        "name": "BD-WEB-101",
        "l2Stretch": true,
        "intersiteBumTrafficAllow": true,
        "optimizeWanBandwidth": true,
        "subnets": [{ "ip": "10.101.1.1/24", "scope": "public", "shared": false }]
      }]
    },
    {
      "name": "TMPL-ALPHA-LOCAL",
      "tenantId": "TEN-PRODUCTION",
      "bds": [{ "name": "BD-ERP-104-ALPHA", "l2Stretch": false }],
      "anps": [],
      "l3Outs": [{ "name": "L3OUT-WAN-BGP-ALPHA" }]
    }
  ]
}`
      },
      {
        title: 'Verify Stretched vs Non-Stretched BD Flags & Site Local L3Out State on APIC-ALPHA-01 (Simulated evidence)',
        label: 'Verify Stretched vs Non-Stretched BD Flags & Site Local L3Out State on APIC-ALPHA-01 (Simulated evidence)',
        platform: PLAT_NDO,
        code: `! # (Simulated evidence) Device tested: 0
! Confirm BD-WEB-101 carries inter-site L2VNI/BUM flags while BD-ERP-104-ALPHA stays local
moquery -c fvBD -f 'fv.BD.name=="BD-WEB-101"'
moquery -c fvBD -f 'fv.BD.name=="BD-ERP-104-ALPHA"'
moquery -c bgpExtP -f 'bgp.ExtP.dn*"L3OUT-WAN-BGP-ALPHA"'`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `TMPL-PROD-GLOBAL` deploys `VRF-PROD` and `BD-WEB-101` (`l2Stretch: true`, `intersiteBumTrafficAllow: true`) to `DC-ALPHA`/`DC-BETA`/`DR-GAMMA`, while `TMPL-ALPHA-LOCAL` deploys `BD-ERP-104-ALPHA` (`l2Stretch: false`) and `L3OUT-WAN-BGP-ALPHA` strictly to `Site 1`, confirmed on `APIC-ALPHA-01` via `moquery`.',
    comparisonTable: {
      title: 'NDO Stretched Templates vs Site-Local Templates Design Matrix',
      headers: ['ACI Construct', 'Recommended NDO Template Placement', 'Reason & Blast-Radius Impact'],
      rows: [
        ['`TEN-PRODUCTION` / `VRF-PROD`', 'Stretched Template (Sites 1, 2, 3)', 'Consistent L3 VRF VNID & cross-site EVPN Type-5 routing'],
        ['`CON-WEB-TO-APP` / `vzFilter`', 'Stretched Template (Sites 1, 2, 3)', 'Consistent whitelist contracts & `pcTag` translation'],
        ['`BD-WEB-101` (Active-Active Web)', 'Stretched Template (`l2Stretch: true`)', 'Supports cross-site vMotion/VIP mobility where required'],
        ['`BD-ERP-104` (Pure L3 Tier)', 'Site-Local Template (`l2Stretch: false`)', 'Avoids cross-site L2 BUM/ARP fate-sharing; cleaner DR'],
        ['`L3OUT-WAN-BGP` / `FW-ALPHA-HA`', 'Site-Local Template (1 Site per template)', 'Site-specific ASNs, router IPs, and upgrade isolation'],
        ['`PHYS-DOM` / `VMM-DOM` Bindings', 'Site-level Mapping (or Site-Local)', 'Physical leaf ports & vCenters are strictly site-specific']
      ]
    },
    troubleshooting: [
      {
        symptom: 'A Linux HA cluster stretched between DC-ALPHA and DC-BETA inside BD-WEB-101 cannot elect a peer over multicast/GARP VIP failover despite ICMP unicast working',
        causes: [
          '`BD-WEB-101` in NDO has `l2Stretch: true` (allowing EVPN Type-2 unicast), but **`Intersite BUM Traffic Allow`** is set to **`false`** (default in many NDO templates to protect WAN bandwidth).',
          'Because inter-site BUM is disabled, GARP and multicast cluster heartbeats drop at `ALPHA-SPINE` / `BETA-SPINE`.'
        ],
        resolution: [
          'Open `TMPL-PROD-GLOBAL` -> `BD-WEB-101` in `NDO-CLUSTER-01` and enable **`Intersite BUM Traffic Allow`** (alongside **`Optimize WAN Bandwidth`** if applicable), then re-deploy the template.',
          'Verify `show bgp l2vpn evpn` and `show ip mroute` / O-MTEP counters on `ALPHA-SPINE-101` confirm inter-site BUM head-end replication is active.'
        ]
      },
      {
        symptom: 'Deploying an emergency BGP prefix change for DR-GAMMA L3Out in NDO fails because APIC-BETA-01 is temporarily unreachable during maintenance',
        causes: [
          'All three sites’ `L3Out` and site-local policies were bundled into a single **Stretched Template** mapped to Sites 1, 2, and 3.',
          'When `Site 2` is unreachable or mid-upgrade, NDO blocks deploying the shared template globally or leaves partial deploy errors.'
        ],
        resolution: [
          'Refactor NDO Schemas so each site’s `L3Out` and site-local BDs live in dedicated **Site-Local Templates** (`TMPL-ALPHA-LOCAL`, `TMPL-BETA-LOCAL`, `TMPL-GAMMA-LOCAL`).',
          'Use NDO’s site-scoped deploy workflow (`Deploy to Sites`) only after separating site-local templates so `DR-GAMMA` changes never depend on `DC-BETA` APIC availability.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Refactoring a Monolithic NDO Schema into Global vs Site-Local Templates for EuroForge',
      objectives: [
        'Separate `VRF-PROD` + shared contracts from site-specific `L3OUT-WAN-BGP` and non-stretched BDs in NDO.',
        'Evaluate `l2Stretch`, `intersiteBumTrafficAllow`, and `optimizeWanBandwidth` flags on `BD-WEB-101` vs `BD-ERP-104`.'
      ],
      steps: [
        'Examine the JSON template split separating `TMPL-PROD-GLOBAL` and `TMPL-ALPHA-LOCAL`.',
        'Verify on `APIC-ALPHA-01` (`Simulated evidence`) which BDs carry inter-site BUM replication vs local-only scope.',
        'Simulate a `Site 2` maintenance outage and confirm `TMPL-GAMMA-LOCAL` deploys cleanly without touching `Site 2`.'
      ]
    },
    interviewQA: [
      {
        q: 'Why should an architect avoid placing every ACI object into a single NDO Stretched Template across all sites?',
        a: 'B1-B2: Putting everything into one stretched template couples every site’s change window, L3Outs, and L2 broadcast domains together, defeating Multi-Site fault isolation. Senior Detail: If `L3OUT-WAN-BGP-ALPHA`, `BD-ERP-104`, and `VRF-PROD` share one template across `DC-ALPHA`, `DC-BETA`, and `DR-GAMMA`, an unreachable APIC in `DC-BETA` or a validation typo for `DC-ALPHA` can block an urgent `DR-GAMMA` deployment. Separating **Global/Stretched Templates** (`VRF-PROD`, `AP-ERP-3TIER`, shared contracts) from **Site-Local Templates** (`L3Out`, local-only BDs, site VMM/access links) aligns operational blast radius with site boundaries. Follow-up: What belongs in the Global Template? Only objects that genuinely span sites (`VRF`, shared EPGs/contracts, and intentionally stretched BDs).',
        difficulty: 'Senior'
      },
      {
        q: 'What is the difference between `L2 Stretch` and `Intersite BUM Traffic Allow` on a Bridge Domain in NDO?',
        a: 'B1-B2: `L2 Stretch` allows endpoints in the same subnet to live in two sites and reach each other at Layer 2 unicast, while `Intersite BUM Traffic Allow` controls whether broadcast, unknown-unicast, and multicast traffic crosses the ISN. Senior Detail: With `l2Stretch: true` and `intersiteBumTrafficAllow: false`, `ALPHA-SPINE` and `BETA-SPINE` exchange EVPN Type-2 host MAC/IP routes so known unicast (`10.101.1.11` -> `10.101.1.12`) works across sites, and cross-site **ARP Gleaning/Proxy** can still resolve known IPs—yet L2 broadcast storms, ARP floods, and multicast never cross the WAN. Enabling `Intersite BUM Traffic Allow` activates Spine Head-End Replication toward remote O-MTEPs for clusters needing L2 multicast/GARP. Follow-up: What does `Optimize WAN Bandwidth` add? It suppresses BUM replication to sites that do not currently have that BD/EPG deployed.',
        difficulty: 'Senior'
      },
      {
        q: 'When should a Bridge Domain be stretched at L2 across sites versus kept non-stretched (L3 only) between DC-ALPHA and DR-GAMMA?',
        a: 'B1-B2: Stretch L2 only for workloads with hard technical dependencies like live vMotion, fixed-IP clustering, or active-active migration waves; keep everything else non-stretched L3 to minimize blast radius. Senior Detail: Stretching `BD-WEB-101` (`10.101.1.1/24`) across `DC-ALPHA` and `DR-GAMMA` introduces ingress/egress routing challenges (tromboning if the same `/24` advertises out of both L3Outs without host-route injection) and L2 fate-sharing. By contrast, keeping `BD-ERP-104-ALPHA` (`10.104.1.0/24`) and `BD-ERP-104-GAMMA` (`10.204.1.0/24`) **non-stretched** inside stretched `VRF-PROD` lets `MP-BGP EVPN Type-5` route cleanly at L3, simplifies DNS/GSLB failover, and completely isolates broadcast domains. Follow-up: Does VRF-PROD still need to be stretched if BDs are non-stretched? Yes, if East-West L3 routing (`10.104.x` -> `10.204.x`) and contracts (`CON-APP-TO-DB`) span sites directly over the ISN.',
        difficulty: 'Architecture Defense'
      },
      {
        q: 'How does NDO handle site-specific VMM Domains (`VCENTER-ALPHA-01` vs `VCENTER-GAMMA-01`) for a stretched EPG (`EPG-APP`)?',
        a: 'B1-B2: The logical EPG (`EPG-APP`) is defined once in the stretched template, while each site’s specific VMM Domain (`VMM-DOM-ALPHA` vs `VMM-DOM-GAMMA`) is attached at the Site-level association in NDO. Senior Detail: `APIC-ALPHA` talks only to `VCENTER-ALPHA-01` (`10.250.10.20`) and allocates local dynamic VLANs from `DC-ALPHA`’s `VP-VMM-DYN`, whereas `APIC-GAMMA` talks only to `VCENTER-GAMMA-01`. NDO maps both site-local VMM attachments under the single global `EPG-APP` identity so `CON-WEB-TO-APP` applies identically regardless of which site hosts the VM. Follow-up: Can a single vCenter stretch across Multi-Site? Only if cross-vCenter or stretched vCenter networking is carefully engineered; usually each ACI Site owns its own local vCenter/VMM domain.',
        difficulty: 'Intermediate'
      }
    ],
    references: [
      { label: 'Cisco Nexus Dashboard Orchestrator Configuration Guide, Release 4.2(x)', url: REFS.ndoConfig42 },
      { label: 'Cisco ACI Multi-Site Architecture White Paper', url: REFS.aciMultiSiteWp }
    ]
  });

  // =========================================================================
  // 6. aci5d3-ms-multisite-ep-mobility-l2-extension
  // =========================================================================
  addTopic(cisco, CAT, SUB_MS, {
    id: 'aci5d3-ms-multisite-ep-mobility-l2-extension',
    title: 'Cross-Site Endpoint Mobility & L2 Extension: Anycast TEP, Remote Leaf/Spine Proxy, BGP EVPN Type-2/5 & L2 Stretch vs Non-Stretched L3',
    level: 'Expert',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Trace exact packet forwarding and control-plane updates when EuroForge VM Web-01 (10.101.1.11) migrates from DC-ALPHA to DC-BETA across Multi-Site EVPN Type-2/5, Anycast O-UTEP, and Remote Leaf/Spine Proxy lookups—and weigh L2 stretch vs L3 separation.',
    tags: ['Endpoint Mobility', 'Anycast TEP', 'Remote Spine Proxy', 'EVPN Type-2', 'EVPN Type-5', 'L2 Extension'],
    overview: 'Cross-site communication and VM mobility in **ACI Multi-Site** operate through an elegant two-tier overlay abstraction: internal leaves never learn the individual leaf TEPs of remote sites. When `Web-01` (`10.101.1.11`, `00:50:56:81:01:11`) boots or vMotions from `DC-ALPHA` (`Node 113`) to `DC-BETA` (`Node 213`), `BETA-LEAF-203` updates `BETA-SPINE-201/202` via `COOP`, and `BETA-SPINE` advertises a **BGP EVPN Type-2** route over the ISN with next-hop set to **Site 2’s Anycast Overlay Unicast TEP (`O-UTEP`, `10.253.2.1`)** and an incremented **MAC Mobility Extended Community** sequence number. `ALPHA-SPINE` imports that Type-2 route into Site 1’s **COOP** database mapped to `10.253.2.1`—so `DC-ALPHA` leaves encapsulate packets to `10.253.2.1` (not `10.1.0.23`), and `BETA-SPINE` performs the final COOP lookup to `10.1.0.23` while rewriting the outer iVXLAN `VNID` and `sclass`.',
    keyConcepts: [
      { term: 'EVPN Type-2 (Host MAC/IP Mobility) vs Type-5 (Subnet Prefix)', detail: '**EVPN Type-2** advertises `/32` host IP + `/48` MAC endpoints for stretched BDs (`BD-WEB-101`) and carries **RFC 7432 MAC Mobility Sequence Numbers** so the newest site wins when `Web-01` moves from `DC-ALPHA` to `DC-BETA`. **EVPN Type-5** advertises entire BD or L3Out IP prefixes (`10.104.1.0/24`) for **non-stretched L3** routing inside `VRF-PROD` (`Site 1` <-> `Site 2`) with far lower spine BGP scale.' },
      { term: 'Anycast O-UTEP Abstraction & Two-Stage Spine Proxy Forwarding', detail: 'Inside `DC-ALPHA`, `ALPHA-LEAF-101` (`Node 111`) forwards traffic destined to moved `Web-01` to **Site 2 Anycast O-UTEP (`10.253.2.1`)**. Why? If `Node 111` first hits `ALPHA-SPINE` (`Unknown Unicast` / initial lookup) or learns `10.253.2.1` in its **Remote EP table**, packets traverse the ISN to `BETA-SPINE-201` or `202` (`10.253.2.1`), which inspects `COOP`, translates the `VNID`/`sclass`, and encapsulates to `BETA-LEAF-203` (`10.1.0.23`).' },
      { term: 'Remote Leaf Caching vs Spine Proxy & Asymmetric Return (Ingress/Egress Optimization)', detail: 'In ACI Multi-Site, `ALPHA-LEAF-101` caches remote endpoints against **Site 2’s O-UTEP (`10.253.2.1`)** rather than `10.1.0.23`—preserving spine abstraction and ECMP across ISN links. However, stretching `BD-WEB-101` across two L3Out-connected sites can cause **asymmetric north-south return (hairpinning)** unless **L3Out Host-Route Advertisement** (`Advertise Host Routes` on the BD) injects `/32` routes (`10.101.1.11/32`) to `WAN-RTR-01/02` in the active site.' },
      { term: 'Stretched L2 vs Non-Stretched L3 Architectural Decision Criteria', detail: 'Every stretched L2 BD consumes **Type-2 EVPN routes**, **COOP/TCAM host scale**, **ARP/BUM WAN replication**, and **ingress/egress routing complexity**. Unless an application explicitly mandates identical IP preservation across sites (e.g., cold/warm vMotion without re-IP, legacy clustered DB VIPs), EuroForge defaults to **Non-Stretched L3 (`EVPN Type-5` per-site BDs)**.' }
    ],
    architectureDetails: [
      {
        term: 'Cross-Site Forwarding Walk After Web-01 Moves from DC-ALPHA to DC-BETA',
        title: 'Cross-Site Forwarding Walk After Web-01 Moves from DC-ALPHA to DC-BETA',
        detail: 'Anycast O-UTEP + EVPN Type-2 + Spine Translation Pipeline:\n```\n1) Web-01 (10.101.1.11) moves to BETA-LEAF-203 (10.1.0.23) -> sends GARP/Traffic\n2) BETA-LEAF-203 --COOP--> BETA-SPINE-201 --EVPN Type-2 (Seq+1, NH: 10.253.2.1 O-UTEP)--> ALPHA-SPINE-101\n3) ALPHA-SPINE-101 updates Site 1 COOP (10.101.1.11 -> 10.253.2.1) & withdraws old local EP\n4) App-01 on ALPHA-LEAF-101 sends to 10.101.1.11:\n   [ALPHA-LEAF-101] --(Src: Site1-O-UTEP/Leaf -> Dst: 10.253.2.1 over ISN)--> [BETA-SPINE-201/202]\n   [BETA-SPINE] rewrites VNID/pcTag (vzFromEPgTranslator) --> [BETA-LEAF-203 (10.1.0.23)] --> Web-01\n```'
      },
      {
        term: 'Ingress/Egress Optimization: Avoiding WAN Tromboning on Stretched Subnets',
        title: 'Ingress/Egress Optimization: Avoiding WAN Tromboning on Stretched Subnets',
        detail: 'If both `DC-ALPHA` and `DC-BETA` advertise `10.101.1.0/24` via `L3OUT-WAN-BGP` to `WAN-RTR-01/02`, inbound WAN traffic for `Web-01` (`10.101.1.11`, now in `DC-BETA`) may land at `ALPHA-BL-105` and trombone across the ISN! Enabling **`Host Route Advertisement`** on `BD-WEB-101` (with `Advertise Host Routes` in NDO + matching `l3extSubnet` route-map) causes `BETA-BL-205/206` to advertise `10.101.1.11/32` into `WAN-RTR`, pulling inbound traffic directly to `DC-BETA`. Note: Verify WAN router `/32` BGP table limits and `L3Out` prefix-list allowances before enabling globally.'
      },
      {
        term: 'Precondition & Operational Risk Warning',
        title: 'Precondition & Operational Risk Warning',
        detail: 'Preconditions: Confirm `BD-WEB-101` has `Limit IP Learning to Subnet` enabled, confirm `EP Move Detection` (`GARP`) is active on stretched BDs, and verify WAN `L3OUT-WAN-BGP` route-maps permit `/32` host prefixes if ingress optimization is used. Operational Risk: Dual-active identical IPs (for example, an uncleaned clone VM running `10.101.1.11` in both `DC-ALPHA` and `DC-BETA` simultaneously) trigger rapid **EVPN Type-2 sequence-number ping-pong**, causing `BGP` route-dampening / `Rogue Endpoint` quarantine across both sites.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: If `Host Route Advertisement` floods `WAN-RTR-01/02` with unexpected `/32` entries, uncheck `Advertise Host Routes` on `BD-WEB-101` in NDO and redeploy—`BETA-BL-205/206` immediately withdraw `/32` prefixes while `/24` summary advertisements preserve reachability. For mobility sequence oscillation, shut down the duplicate workload NIC at the hypervisor/port level and verify `show bgp l2vpn evpn` stabilizes.'
      }
    ],
    cliConfigs: [
      {
        title: 'Inspect EVPN Type-2 Mobility Sequence Numbers & Type-5 Subnet Prefixes on Spine (Simulated evidence)',
        label: 'Inspect EVPN Type-2 Mobility Sequence Numbers & Type-5 Subnet Prefixes on Spine (Simulated evidence)',
        platform: PLAT_NDO,
        code: `! # (Simulated evidence) Device tested: 0
! Verify EVPN Type-2 host route for moved Web-01 (10.101.1.11) on ALPHA-SPINE-101
show bgp l2vpn evpn 10.101.1.11 vrf overlay-1
!
! Verify EVPN Type-5 subnet route for non-stretched BD-ERP-104-BETA (10.204.1.0/24)
show bgp l2vpn evpn 10.204.1.0/24 vrf overlay-1
!
! Check Anycast O-UTEP 10.253.2.1 in Site 1 COOP & Leaf Remote EP table
show coop internal info ip-db | grep -A 5 10.101.1.11`
      },
      {
        title: 'Verify Border Leaf /32 Host-Route Advertisement for Ingress Optimization (Simulated evidence)',
        label: 'Verify Border Leaf /32 Host-Route Advertisement for Ingress Optimization (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
! Inspect BGP advertised /32 host routes toward WAN-RTR-01 on BETA-BL-205 (Node 215)
show bgp ipv4 unicast neighbors 172.16.254.2 advertised-routes vrf TEN-PRODUCTION:VRF-PROD
show ip route 10.101.1.11/32 vrf TEN-PRODUCTION:VRF-PROD`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show bgp l2vpn evpn 10.101.1.11` on `ALPHA-SPINE-101` displays an EVPN Type-2 entry with next-hop `10.253.2.1` (Site 2 O-UTEP) and `Seq: 1`; `show bgp l2vpn evpn 10.204.1.0/24` shows an EVPN Type-5 prefix for non-stretched routing, and `BETA-BL-205` advertises `10.101.1.11/32` to `WAN-RTR-01` when Host Route Advertisement is active.',
    comparisonTable: {
      title: 'Cross-Site Extension Comparison: L2 Stretched (EVPN Type-2) vs Non-Stretched L3 (EVPN Type-5)',
      headers: ['Design Dimension', 'L2 Stretched BD (EVPN Type-2)', 'Non-Stretched L3 BD (EVPN Type-5)'],
      rows: [
        ['IP Subnet Addressing', 'Identical `/24` across sites (`10.101.1.0/24`)', 'Distinct `/24` per site (`10.104.x` vs `10.204.x`)'],
        ['EVPN Route Type', 'Type-2 (`/32` IP + `/48` MAC per host)', 'Type-5 (Single `/24` summary prefix per site)'],
        ['VM Live Migration', 'Supported without IP change (`vMotion`)', 'Requires DNS/GSLB or IP update on move'],
        ['WAN Ingress Hairpin Risk', 'High unless `/32` Host-Route Adv. enabled', 'None (each site advertises its own `/24`)'],
        ['BUM / Broadcast Exposure', 'Cross-site if `Intersite BUM` enabled', 'Zero cross-site L2 BUM traffic'],
        ['Control-Plane Scale', 'Higher (grows per active host endpoint)', 'Minimal (grows only per subnet/VRF)']
      ]
    },
    troubleshooting: [
      {
        symptom: 'After Web-01 (10.101.1.11) vMotions from DC-ALPHA to DC-BETA, DC-ALPHA servers cannot reach it for 5+ minutes until ARP times out',
        causes: [
          'The hypervisor/VM did not emit a **GARP** or **RARP** upon vMotion cutover on `BETA-LEAF-203`, or `ALPHA-LEAF-103` still holds a stale local `10.101.1.11` EP entry because the old `vmnic`/port remained link-up without flushing.',
          'Without a new local learn + COOP update on `BETA-SPINE`, no `EVPN Type-2` update with incremented MAC-mobility sequence was sent to `ALPHA-SPINE`.'
        ],
        resolution: [
          'Verify `VMware DVS` **Notify Switches** is enabled on `VCENTER-ALPHA-01` / `VCENTER-BETA-01` so ESXi sends RARP immediately on vMotion.',
          'Check `show system internal epm endpoint ip 10.101.1.11` on both `ALPHA-LEAF-103` and `BETA-LEAF-203`, plus `show bgp l2vpn evpn 10.101.1.11` on `ALPHA-SPINE-101` to confirm sequence increment and stale flush.'
        ]
      },
      {
        symptom: 'Two cloned VMs accidentally share IP 10.101.1.11 across DC-ALPHA and DC-BETA, causing intermittent packet loss and BGP EVPN dampening',
        causes: [
          'Both `ALPHA-LEAF-103` and `BETA-LEAF-203` continuously send `COOP` updates for `10.101.1.11`, driving `EVPN Type-2` MAC-mobility sequence numbers up repeatedly until ACI **Endpoint Move Dampening / Rogue EP Control** triggers.'
        ],
        resolution: [
          'Inspect `show bgp l2vpn evpn 10.101.1.11` for high/incrementing `Seq` counters and check APIC Fault `F2572` / `F3191` (`rogue/duplicate EP`).',
          'Power off or re-IP the duplicate VM at the hypervisor layer, then clear stale dampening/endpoint entries if required (`clear system internal epm endpoint key vrf ...`).'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Tracing EVPN Type-2 Mobility & Host-Route Ingress Optimization Across DC-ALPHA and DC-BETA',
      objectives: [
        'Observe `EVPN Type-2` MAC mobility sequence progression when `10.101.1.11` moves to `Site 2` (`10.253.2.1` O-UTEP).',
        'Contrast `EVPN Type-2` per-host scaling against `EVPN Type-5` per-subnet routing and `/32` Border Leaf advertisement.'
      ],
      steps: [
        'Run `show bgp l2vpn evpn 10.101.1.11 vrf overlay-1` and `show coop internal info ip-db` on `ALPHA-SPINE-101` (`Simulated evidence`).',
        'Compare `BD-WEB-101` (stretched) vs `BD-ERP-104-BETA` (`EVPN Type-5` `10.204.1.0/24`).',
        'Verify `BETA-BL-205` `show bgp ipv4 unicast` advertised routes to confirm `/32` host-route injection preconditions.'
      ]
    },
    interviewQA: [
      {
        q: 'When an endpoint in a stretched BD moves from DC-ALPHA to DC-BETA in ACI Multi-Site, how does DC-ALPHA learn the new location and avoid forwarding to the old leaf?',
        a: 'B1-B2: DC-BETA learns the moved host locally, sends an EVPN Type-2 route with a higher MAC-mobility sequence number pointing to DC-BETA’s Anycast O-UTEP, and DC-ALPHA flushes the old local entry. Senior Detail: On `BETA-LEAF-203`, GARP/RARP or data traffic triggers local EPM learning and a `COOP` notification to `BETA-SPINE`. `BETA-SPINE` advertises **MP-BGP EVPN Type-2** with the **MAC Mobility Extended Community** (`Seq + 1`) and next-hop `10.253.2.1` (Site 2 O-UTEP). `ALPHA-SPINE` updates Site 1’s `COOP` database and signals `ALPHA-LEAF-103` to withdraw the old local endpoint, routing subsequent traffic via `10.253.2.1`. Follow-up: Why doesn’t `ALPHA-LEAF-101` send directly to `10.1.0.23`? Internal leaf TEPs are never exposed across sites in Multi-Site; all inter-site unicast routes via the remote site’s Anycast O-UTEP.',
        difficulty: 'Expert'
      },
      {
        q: 'What is the difference between EVPN Type-2 and EVPN Type-5 in ACI Multi-Site, and how do they affect Spine scale?',
        a: 'B1-B2: EVPN Type-2 advertises individual host MAC/IP addresses for L2-stretched Bridge Domains, whereas EVPN Type-5 advertises whole IP subnets for L3-routed traffic across sites. Senior Detail: In EuroForge, stretching `BD-WEB-101` generates a Type-2 entry per active endpoint (`/32` + MAC) across spine BGP tables. Non-stretched BDs like `BD-ERP-104-ALPHA` (`10.104.1.0/24`) and `BD-ERP-104-GAMMA` (`10.204.1.0/24`) generate only one **EVPN Type-5** prefix per BD inside `VRF-PROD`, keeping Spine BGP tables tiny and eliminating cross-site L2 BUM. Follow-up: Can Type-5 routes advertise external L3Out prefixes across the ISN as well? Yes, via NDO `Shared` / Inter-Site L3Out transit policies when configured.',
        difficulty: 'Senior'
      },
      {
        q: 'How do you solve inbound WAN asymmetric routing (tromboning) when BD-WEB-101 is stretched across DC-ALPHA and DC-BETA and both sites have L3Outs?',
        a: 'B1-B2: Enable Host Route Advertisement on the stretched Bridge Domain so each site’s Border Leaves advertise `/32` routes for endpoints currently active at that site. Senior Detail: Without `/32` injection, `ALPHA-BL-105` and `BETA-BL-205` both advertise `10.101.1.0/24` to `WAN-RTR-01/02`, so WAN ingress for `10.101.1.11` can arrive at `DC-ALPHA` and cross the ISN to `DC-BETA` (and return directly via `BETA-BL-205`, breaking stateful perimeter firewalls!). Enabling **`Advertise Host Routes`** on `BD-WEB-101` injects `10.101.1.11/32` solely from `BETA-BL-205/206` so `WAN-RTR` prefers the `/32` path directly into `DC-BETA`. Follow-up: What is the caveat? External WAN routers and Border Leaf route-maps must safely accommodate `/32` host-route table growth.',
        difficulty: 'Senior'
      },
      {
        q: 'Why does Cisco recommend avoiding L2 stretch across sites unless an application strictly requires it?',
        a: 'B1-B2: L2 stretch increases WAN BUM traffic, exposes both sites to broadcast/ARP failures, complicates ingress routing, and multiplies EVPN host-route scale. Senior Detail: Keeping applications in **non-stretched L3 Bridge Domains** per site (`10.104.1.0/24` in `DC-ALPHA`, `10.204.1.0/24` in `DR-GAMMA`) contains L2 faults strictly inside one fabric, uses lightweight `EVPN Type-5` summaries, eliminates `/32` host-route advertisement complexity on WAN routers, and integrates cleanly with DNS/GSLB active-active or DR load balancing. Follow-up: When is L2 stretch justified? Temporary server migration waves or legacy apps with hardcoded IP cluster dependencies.',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Cisco ACI Multi-Site Architecture White Paper', url: REFS.aciMultiSiteWp },
      { label: 'Cisco Nexus Dashboard Orchestrator Configuration Guide, Release 4.2(x)', url: REFS.ndoConfig42 }
    ]
  });

  // =========================================================================
  // 7. aci5d3-ms-control-management-isolation
  // =========================================================================
  addTopic(cisco, CAT, SUB_MS, {
    id: 'aci5d3-ms-control-management-isolation',
    title: 'Failure Domains Across Multi-Pod vs Multi-Site: Fault Blast Radius, Controller Loss Impact & Inter-Site Control-Plane Isolation',
    level: 'Expert',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Evaluate fault propagation across management, control, policy, and data planes in EuroForge Multi-Pod vs Multi-Site architectures—quantifying APIC failure, Spine/IPN/ISN loss, and human configuration error blast radius.',
    tags: ['Failure Domains', 'Blast Radius', 'Control Plane Isolation', 'APIC Outage', 'Multi-Pod vs Multi-Site'],
    overview: 'High availability is not measured by redundant links alone—it is defined by **failure domain boundaries** across the **Management**, **Control**, **Policy**, and **Data** planes. In **ACI Multi-Pod**, `DC-ALPHA` (`Pod 1`) and `DC-BETA` (`Pod 2`) share a single APIC cluster, single `MIT` policy database, single `infra` tenant, and synchronized `COOP` via Spine EVPN: an APIC firmware defect, accidental `TEN-PRODUCTION` deletion, or `COOP` corruption affects **both Pods**. In **ACI Multi-Site**, `DC-ALPHA`, `DC-BETA`, and `DR-GAMMA` share **zero** APIC cluster state, **zero** `IS-IS`, and **zero** `COOP` databases—leaving only explicit `eBGP EVPN` updates across the ISN and explicit NDO Schema pushes (which can be staged site-by-site) as controlled touchpoints.',
    keyConcepts: [
      { term: 'Management & Policy Blast Radius (Single APIC vs Independent APICs + NDO)', detail: 'In Multi-Pod, deleting `CON-APP-TO-DB` or corrupting an APIC upgrade hits `Pod 1` and `Pod 2` simultaneously in seconds. In Multi-Site, `APIC-ALPHA` upgrades or crashes stay 100% isolated inside `DC-ALPHA`. Even with `NDO-CLUSTER-01`, operators can deploy policy changes **canary-first** to `Site 2` (`DC-BETA`) or `Site 3` (`DR-GAMMA`) before touching `Site 1`, limiting human-error blast radius.' },
      { term: 'Control-Plane Isolation: Local IS-IS/COOP vs Inter-Site eBGP EVPN', detail: 'Multi-Site spines isolate internal fabric routing (`IS-IS`) and endpoint directories (`COOP`) per site. A spine-leaf link flap or `IS-IS` SPF calculation in `DC-ALPHA` never crosses the ISN. Furthermore, **eBGP EVPN Maximum-Prefix** limits and route filtering can be applied between sites on `ALPHA-SPINE`/`GAMMA-SPINE` to guard against an endpoint-learning storm in one fabric overflowing another.' },
      { term: 'Total APIC Cluster Loss Impact (Multi-Pod vs Multi-Site)', detail: 'If all 3 APICs (`APIC-ALPHA-01/02/03`) fail simultaneously (headless fabric): existing `policyelem` TCAM contracts, `SVI`s, and data-plane forwarding **continue running**, and `COOP`/`IS-IS`/`BGP` remain operational—**but** no policy changes, new VMM portgroups, or fabric re-discoveries can occur. In Multi-Pod, losing the APIC cluster blinds *both* data centers; in Multi-Site, losing `APIC-ALPHA` leaves `APIC-BETA` and `APIC-GAMMA` completely healthy and writable.' },
      { term: 'NDO Outage vs Site-Local Control-Plane Continuity', detail: 'Losing `NDO-CLUSTER-01` (`10.250.0.50`) causes **zero** data-plane or site-level control-plane outage. Each site’s APIC continues managing local physical/VMM domains and troubleshooting, while Spines continue exchanging `eBGP EVPN` updates seamlessly.' }
    ],
    architectureDetails: [
      {
        term: 'Plane-by-Plane Failure Containment Matrix (Multi-Pod vs Multi-Site)',
        title: 'Plane-by-Plane Failure Containment Matrix (Multi-Pod vs Multi-Site)',
        detail: 'Blast Radius Comparison Across Management, Policy, Control, and Data Planes:\n```\nFAILURE EVENT                        ACI MULTI-POD (Pod 1 + Pod 2)        ACI MULTI-SITE (Site 1 + 2 + 3)\n----------------------------------------------------------------------------------------------------------\nAPIC Software Upgrade / Bug          ALL Pods impacted simultaneously     1 Site impacted (canary upgrades)\nAccidental Tenant/VRF Delete         ALL Pods drop immediately            Scoped to NDO site deploy order\nIPN / ISN Total Link Sever           Cross-Pod drops; 1/3 APIC Read-Only  Cross-Site drops; ALL APICs Read-Write\nSingle Site Spine-Leaf IS-IS Flap    Isolated inside Pod (IPN OSPF OK)    Isolated inside Site\nNDO Cluster Total Outage             N/A                                  ZERO dataplane/APIC outage\n```'
      },
      {
        term: 'Why "Headless" Data-Plane Survival Does Not Equal Zero Risk',
        title: 'Why "Headless" Data-Plane Survival Does Not Equal Zero Risk',
        detail: 'While leaf-spine hardware continues forwarding during an APIC cluster outage, a **VMM-integrated** environment (`VCENTER-ALPHA-01`) loses dynamic portgroup provisioning for newly spun-up VMs, and **DHCP/node replacement** for failed leaves stalls without APIC. In Multi-Site, `DC-BETA` and `DR-GAMMA` retain full APIC control-plane autonomy if `DC-ALPHA` suffers a complete APIC loss.'
      },
      {
        term: 'Precondition & Operational Risk Warning',
        title: 'Precondition & Operational Risk Warning',
        detail: 'Preconditions: Always deploy at least **3 APICs per Site** in Multi-Site (`APIC-ALPHA-01/02/03`, `APIC-BETA-01/02/03`, `APIC-GAMMA-01/02/03`) and deploy **NDO as a 3-node Nexus Dashboard cluster** (`NDO-CLUSTER-01`), backing up APIC and NDO configurations off-fabric. Operational Risk: Running only 1 APIC in `DR-GAMMA` to cut hardware cost creates a single point of management failure during a disaster recovery declaration when policy edits (`L3Out` changes) are needed most.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: Perform all Multi-Site NDO schema pushes and APIC firmware upgrades **one site at a time** (`DR-GAMMA` or `DC-BETA` canary -> soak -> `DC-ALPHA`), anchored by per-site `configExportP` snapshots. If a schema push causes faults on the canary site, halt propagation to remaining sites and roll back the canary site’s NDO template version or APIC snapshot immediately.'
      }
    ],
    cliConfigs: [
      {
        title: 'Audit APIC Cluster Health, Shard Distribution & Headless Resilience Readiness (Simulated evidence)',
        label: 'Audit APIC Cluster Health, Shard Distribution & Headless Resilience Readiness (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
! Verify APIC cluster quorum, leader status, and shard health per Site
acidiag avread
moquery -c infraWiNode | egrep "dn|health|operSt|role"
!
! Verify BGP EVPN maximum-prefix / route counts on ALPHA-SPINE-101 to prevent inter-site table bloat
show bgp l2vpn evpn summary vrf overlay-1`
      },
      {
        title: 'Verify Site-Level APIC Snapshot Backup Before Canary Firmware or NDO Deployment (Simulated evidence)',
        label: 'Verify Site-Level APIC Snapshot Backup Before Canary Firmware or NDO Deployment (Simulated evidence)',
        platform: PLAT_NDO,
        code: `! # (Simulated evidence) Device tested: 0
! Confirm recent configSnapshot / configExportP exists on APIC-ALPHA-01 before change
moquery -c configSnapshot | egrep "dn|created|fileName"
moquery -c firmwareARunning | egrep "dn|version"`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `acidiag avread` reports all 3 local APIC controllers `fully-fit` per site, `show bgp l2vpn evpn summary` confirms bounded prefix counts across `overlay-1`, and `moquery -c configSnapshot` validates pre-change rollback snapshots exist.',
    comparisonTable: {
      title: 'Blast Radius & Controller Loss Matrix: Multi-Pod vs Multi-Site',
      headers: ['Failure / Change Scenario', 'ACI Multi-Pod Behavior', 'ACI Multi-Site Behavior'],
      rows: [
        ['1 of 3 APICs Fails', 'Remaining 2 APICs hold quorum (2/3)', 'Remaining 2 APICs in that Site hold quorum'],
        ['All APICs Offline (Headless)', 'Forwarding continues; **ALL Pods** frozen from edits', 'Forwarding continues; **only 1 Site** frozen'],
        ['APIC Firmware Upgrade', 'Upgrades controller cluster for **ALL Pods** at once', 'Independent upgrade per Site (canary -> prod)'],
        ['IPN / ISN Partition', 'Minority APIC Pod goes **Read-Only**; cross-Pod drops', '**ALL Sites stay Read-Write**; cross-Site drops'],
        ['NDO Cluster Failure', 'N/A (no NDO)', 'Zero forwarding or local APIC impact'],
        ['Broadcast Storm (Non-Stretched BD)', 'Isolated to that BD', 'Isolated to that Site & BD (zero ISN leak)']
      ]
    },
    troubleshooting: [
      {
        symptom: 'During an NDO schema deployment test, an operator notices DC-ALPHA APIC CPU spiking and faults appearing simultaneously across DC-BETA',
        causes: [
          'The schema change was deployed to **All Sites simultaneously** rather than staged one site at a time, or a stretched BD (`L2 Stretch=ON`, `Intersite BUM=ON`) experienced a loop/endpoint storm across the ISN.'
        ],
        resolution: [
          'Halt further deployments in `NDO-CLUSTER-01`; check `show interface counters` and `show bgp l2vpn evpn` on `ALPHA-SPINE` / `BETA-SPINE` for BUM or EVPN churn.',
          'Adopt NDO **staged site-by-site deployment** and apply storm-control + `EP Move Dampening` policies on access ports in each site.'
        ]
      },
      {
        symptom: 'APIC-GAMMA-01/02/03 are unreachable via OOB after a management switch failure in DR-GAMMA, and operations asks whether DR-GAMMA workloads are down',
        causes: [
          'OOB management (`10.250.2.11..13/24`) lost reachability to `NDO-CLUSTER-01` and operators, triggering false assumptions of a data-plane outage.',
          'In ACI, data-plane forwarding (`GAMMA-LEAF-301/302`, `GAMMA-SPINE-301/302`), `COOP`, `IS-IS`, and `eBGP EVPN` run autonomously on switches independently of OOB APIC access.'
        ],
        resolution: [
          'SSH directly to `GAMMA-SPINE-301` or `GAMMA-BL-305` (via console or In-Band Mgmt if configured) and run `show bgp l2vpn evpn summary vrf overlay-1` and `show endpoint` to confirm active traffic forwarding.',
          'Restore OOB management switching for `APIC-GAMMA-01..03` without rebooting healthy leaves/spines.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Failure-Domain Blast-Radius Audit Across EuroForge Multi-Pod vs Multi-Site',
      objectives: [
        'Trace management, policy, control, and data-plane survival during APIC loss, NDO loss, and IPN/ISN cuts.',
        'Verify pre-change snapshot and canary deployment readiness across `DC-ALPHA`, `DC-BETA`, and `DR-GAMMA`.'
      ],
      steps: [
        'Run `acidiag avread` and `moquery -c configSnapshot` (`Simulated evidence`) to verify cluster quorum and snapshot readiness.',
        'Map the exact impact of losing `NDO-CLUSTER-01` (`10.250.0.50`) vs losing `APIC-ALPHA-01/02/03`.',
        'Document a canary upgrade sequence (`DR-GAMMA` -> `DC-BETA` -> `DC-ALPHA`) proving zero simultaneous controller risk.'
      ]
    },
    interviewQA: [
      {
        q: 'If all three APIC controllers in DC-ALPHA fail simultaneously, does data-plane traffic stop flowing inside DC-ALPHA or across the ISN to DR-GAMMA?',
        a: 'B1-B2: No—data-plane forwarding inside DC-ALPHA and across the ISN continues normally because leaves and spines already hold their programmed hardware tables and run routing protocols directly on the switches. Senior Detail: In ACI, `APIC-ALPHA-01/02/03` reside in the **Management/Policy plane**, whereas `IS-IS`, `COOP`, `eBGP EVPN`, `L3Out BGP`, and `zoning-rule` TCAM enforcement execute natively on `ALPHA-LEAF` and `ALPHA-SPINE` switches. Cross-site `EVPN Type-2/5` learning continues uninterrupted. What stops during a headless state is policy writes, new VMM portgroup creation, and new switch discovery. Follow-up: What happens in Multi-Site to `DC-BETA` and `DR-GAMMA` during `APIC-ALPHA` loss? They remain 100% read-write and unaffected.',
        difficulty: 'Senior'
      },
      {
        q: 'How does ACI Multi-Site isolate an internal fabric IS-IS or COOP failure inside DC-ALPHA from affecting DC-BETA?',
        a: 'B1-B2: Each site runs its own completely separate IS-IS and COOP domain, and only Spine-to-Spine eBGP EVPN crosses the ISN. Senior Detail: In Multi-Pod, `Pod 1` and `Pod 2` share one `COOP` database synchronized across spines and one APIC cluster. In Multi-Site, `IS-IS` link-state updates and `COOP` ZMQ transactions never leave `DC-ALPHA`. Only summary `EVPN Type-2/5` BGP routes cross the ISN toward `BETA-SPINE`, where standard BGP timers, route filtering, and `maximum-prefix` limits shield `DC-BETA` from internal `DC-ALPHA` control-plane churn. Follow-up: Does an ISN fiber cut cause APIC split-brain in Multi-Site? Never—each site’s APIC cluster is local and keeps full 3/3 quorum.',
        difficulty: 'Senior'
      },
      {
        q: 'Why can a single careless NDO deployment still affect multiple sites if Multi-Site isolates APICs, and how do engineers prevent that?',
        a: 'B1-B2: Although APICs are separate, NDO pushes stretched schemas to multiple sites—so deploying a bad contract or deleting a VRF in NDO to all sites at once replicates the mistake everywhere. Senior Detail: True operational isolation requires **NDO discipline**: (1) Split `L3Out` and non-stretched BDs into **Site-Local Templates**; (2) Use NDO’s **Site-by-Site / Canary Deployment** (`Deploy` to `DR-GAMMA` or `DC-BETA` test site first, validate health, then `DC-ALPHA`); and (3) Enforce RBAC approvals + pre-deploy NDO & APIC snapshots. Follow-up: If NDO deletes a stretched EPG by mistake, does APIC catch it? No—APIC treats NDO’s REST call as authorized intent.',
        difficulty: 'Architecture Defense'
      },
      {
        q: 'What is the operational advantage of independent APIC upgrade lifecycles in ACI Multi-Site?',
        a: 'B1-B2: Each site can upgrade its APIC and switches on its own schedule without forcing a simultaneous outage risk across all data centers. Senior Detail: In Multi-Pod, upgrading APIC from `5.2(x)` to `6.0(x)` updates the single cluster governing *all* Pods, and Cisco requires all Pods in a Multi-Pod fabric to run compatible software releases. In Multi-Site, `DR-GAMMA` (`APIC-GAMMA`) can be upgraded to `6.0(x)` first and soaked for two weeks while `DC-ALPHA` (`APIC-ALPHA`) remains untouched on `5.2(x)`, provided NDO supports both APIC versions in its compatibility matrix. Follow-up: What must be checked before staggered APIC upgrades under NDO? The Cisco Nexus Dashboard Orchestrator / APIC compatibility matrix.',
        difficulty: 'Intermediate'
      }
    ],
    references: [
      { label: 'Cisco ACI Multi-Site Architecture White Paper', url: REFS.aciMultiSiteWp },
      { label: 'Cisco APIC Fundamentals Configuration Guide, Release 6.0(x)', url: REFS.apicFundamentals60 }
    ]
  });

  // =========================================================================
  // 8. aci5d3-ms-disaster-recovery-failover-sequencing
  // =========================================================================
  addTopic(cisco, CAT, SUB_MS, {
    id: 'aci5d3-ms-disaster-recovery-failover-sequencing',
    title: 'Enterprise Disaster Recovery Failover Sequencing (DC-ALPHA -> DR-GAMMA): L3Out Route Promotion, Stale Endpoint Withdrawal & Non-Network Dependencies',
    level: 'Expert',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Orchestrate a deterministic disaster recovery failover of EuroForge TEN-PRODUCTION ERP workloads from DC-ALPHA (Site 1) to DR-GAMMA (Site 3), sequencing L3Out route promotion, stale EP withdrawal, storage/VMware SRM recovery, and DNS/GSLB cutover.',
    tags: ['Disaster Recovery', 'DR Failover', 'L3Out Promotion', 'Stale Endpoint', 'GSLB', 'SRM', 'DR-GAMMA'],
    overview: 'Network failover is only one link in an enterprise Disaster Recovery chain. When `DC-ALPHA` (`Site 1`) fails or executes a planned DR drill to `DR-GAMMA` (`Site 3`), simply shutting down `DC-ALPHA` or booting VMs in `DR-GAMMA` without coordinated **failover sequencing** produces blackholes, split-brain writes, and asymmetric WAN routing. A senior EuroForge architect sequences: (1) **Pre-flight Health & Replication Verification** (storage replication RPO, `AD`/`DNS` at `10.90.0.53/88`, `NDO` schema parity); (2) **Source Workload Quiesce / Fence** (preventing dual-active writes and ensuring stale `EVPN Type-2` / `/32` host routes withdraw); (3) **Storage Promotion & Hypervisor Boot (`DR-GAMMA`)**; (4) **Network L3Out Route Promotion** (`GAMMA-BL-305/306` shifting BGP AS-path prepend / MED / `/32` injection above `ALPHA-BL-105/106`); and (5) **DNS/GSLB + External Firewall State Cutover**.',
    keyConcepts: [
      { term: 'L3Out Route Promotion & Asymmetric Return Prevention', detail: 'In steady state, `ALPHA-BL-105/106` advertise `10.101.1.0/24` (and `10.104.1.0/24`) to `WAN-RTR-01/02` with preferred BGP **Local-Pref / shorter AS-Path** (`65100`), while `GAMMA-BL-305/306` advertise backup paths with **AS-Path Prepend (`65100 65100 65100`)** or higher MED. During DR failover, either `ALPHA-BL` withdraws prefixes cleanly (graceful shutdown / `L3Out` disable) or `GAMMA-BL` removes prepends (or injects `/32` host routes for stretched BDs) so `WAN-RTR` shifts ingress deterministically to `DR-GAMMA`.' },
      { term: 'Stale Endpoint & EVPN Type-2 Withdrawal Sequencing', detail: 'If `DC-ALPHA` suffers a hard outage while `DR-GAMMA` boots `10.101.1.11` in stretched `BD-WEB-101`, `GAMMA-LEAF-301` learns `10.101.1.11` via GARP/boot traffic and pushes a higher-sequence `EVPN Type-2` route via `GAMMA-SPINE`. However, during a **planned DR drill** where `DC-ALPHA` remains partially online, `DC-ALPHA` VMs **must be powered down/fenced before** `DR-GAMMA` boots identical IPs—otherwise both sites fight over `EVPN Type-2` MAC mobility and trigger `Rogue EP` dampening.' },
      { term: 'Critical Non-Network DR Dependencies (DNS, AD, Storage, Firewalls, Certificates)', detail: 'Even when `VRF-PROD` and `L3OUT-WAN-BGP-GAMMA` converge in `<3 seconds`, ERP recovery fails if: (a) `EPG-SHARED-DNS-AD` (`10.90.0.53`, `10.90.0.88`) is unreachable locally in `DR-GAMMA` (`TEN-SHARED` DC/DNS replica required); (b) Storage LUNs (`SAN/NVMe` async replication) are not promoted Read-Write before ESXi VMs mount; (c) Perimeter firewalls (`FW-GAMMA-HA` vs `FW-ALPHA-HA`) lack synchronized NAT/stateful rules; or (d) **GSLB/DNS TTLs** (`300s` vs `30s`) still send clients to `DC-ALPHA`.' },
      { term: 'Stretched-Subnet DR vs Non-Stretched Re-IP DR', detail: 'If `BD-ERP-104` uses **non-stretched L3** (`10.104.1.0/24` in `DC-ALPHA`, `10.204.1.0/24` in `DR-GAMMA`), DR failover updates **GSLB/DNS** (`erp.euroforge.internal` -> `10.204.1.x`) cleanly with zero stale MAC/ARP risk or `/32` BGP explosion—requiring only automated IP customization (VMware SRM) and aligned `EXTEPG`/`CON-WAN-TO-WEB` rules.' }
    ],
    architectureDetails: [
      {
        term: 'Deterministic 6-Stage DR Failover Sequence (DC-ALPHA -> DR-GAMMA)',
        title: 'Deterministic 6-Stage DR Failover Sequence (DC-ALPHA -> DR-GAMMA)',
        detail: 'End-to-End Dependency Chain During Planned or Unplanned Failover:\n```\n[Stage 1: Verify]     AD/DNS replicas up in DR-GAMMA (10.90.0.53/88) + NDO Schema In-Sync + Storage RPO\n       |\n[Stage 2: Fence]      Quiesce/Shutdown DC-ALPHA ERP VMs (prevent dual-active DB & EVPN Type-2 ping-pong)\n       |\n[Stage 3: Storage]    Break replication & promote DR-GAMMA LUNs Read-Write -> SRM mounts ESXi VMs\n       |\n[Stage 4: ACI EP]     DR-GAMMA VMs boot -> GARP -> GAMMA-LEAF-301 learns EPs -> EVPN Type-2/5 updates\n       |\n[Stage 5: L3Out]      GAMMA-BL-305/306 drop AS-Path Prepend (or BGP graceful-shut on ALPHA-BL)\n       |\n[Stage 6: Edge/DNS]   GSLB/DNS updates + FW-GAMMA-HA validates TCP/443 & TCP/8443/5432 flows\n```'
      },
      {
        term: 'Why L3Out Promotion Must Match Firewall & NAT State',
        title: 'Why L3Out Promotion Must Match Firewall & NAT State',
        detail: 'At EuroForge, `FW-ALPHA-HA` sits on the north-south boundary (`10.10.250.10`). If `GAMMA-BL-305/306` promote `10.101.1.0/24` to `WAN-RTR-01/02` while `FW-GAMMA-HA` is missing `NAT` or `CON-WAN-TO-WEB` security rules, or if `DC-ALPHA`’s BGP session remains active with equal path cost causing ECMP asymmetric return through `FW-ALPHA-HA`, stateful firewalls silently drop SYN-ACK packets.'
      },
      {
        term: 'Precondition & Operational Risk Warning',
        title: 'Precondition & Operational Risk Warning',
        detail: 'Preconditions: Pre-stage `DR-GAMMA` `TEN-SHARED` (`DNS/AD`), `L3OUT-WAN-BGP-GAMMA` (`AS 65103` peering), `FW-GAMMA-HA` policies, and SRM/Ansible DR runbooks and test them quarterly in an isolated test bubble (`TEN-DEVELOPMENT`/fenced VRF). Operational Risk: Promoting `DR-GAMMA` `L3Out` prefixes *before* workloads boot or while `DC-ALPHA` still advertises higher-preference routes blackholes external clients or splits active database sessions.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: Never perform an ad-hoc failback immediately after an unplanned outage before storage reverse-replication catches up. For a failed planned DR drill: (1) Re-apply AS-Path Prepend (`65103 65103 65103`) on `GAMMA-BL-305/306`; (2) Power down `DR-GAMMA` test/DR VMs cleanly; (3) Restore `DC-ALPHA` BGP route preference and GSLB records; (4) Verify `show bgp ipv4 unicast` on `WAN-RTR-01/02` and `show endpoint` on `ALPHA-LEAF` confirm clean primary path restoration.'
      }
    ],
    cliConfigs: [
      {
        title: 'Verify L3Out BGP AS-Path Prepend vs Promotion on GAMMA-BL-305 & WAN-RTR-01 (Simulated evidence)',
        label: 'Verify L3Out BGP AS-Path Prepend vs Promotion on GAMMA-BL-305 & WAN-RTR-01 (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
! On GAMMA-BL-305 (Node 315): Inspect active BGP advertisements and route-map toward WAN-RTR-02
show bgp ipv4 unicast neighbors 172.16.254.6 advertised-routes vrf TEN-PRODUCTION:VRF-PROD
show route-map
!
! On WAN-RTR-01 (AS 65500): Confirm best-path selection shifted from DC-ALPHA to DR-GAMMA
show bgp ipv4 unicast 10.101.1.0/24`
      },
      {
        title: 'Confirm Stale DC-ALPHA Endpoints Cleared & DR-GAMMA Endpoints Learned in VRF-PROD (Simulated evidence)',
        label: 'Confirm Stale DC-ALPHA Endpoints Cleared & DR-GAMMA Endpoints Learned in VRF-PROD (Simulated evidence)',
        platform: PLAT_NDO,
        code: `! # (Simulated evidence) Device tested: 0
! On GAMMA-LEAF-301 (Node 311): Confirm local ERP VM endpoints learned after SRM boot
show system internal epm endpoint ip 10.101.1.11
show system internal epm endpoint ip 10.103.1.31
!
! On GAMMA-SPINE-301: Verify EVPN Type-2/Type-5 routes & O-UTEP 10.253.3.1 reachability
show bgp l2vpn evpn 10.101.1.11 vrf overlay-1
show zoning-rule scope 2900001 | grep -E "8443|5432"`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): After DR failover sequencing, `WAN-RTR-01` selects `DR-GAMMA` (`GAMMA-BL-305/306`) as best path for `10.101.1.0/24`, `GAMMA-LEAF-301` shows local EPM entries for `10.101.1.11` and `10.103.1.31`, and `show zoning-rule` confirms `TCP/8443` and `TCP/5432` hardware permits are active in `DR-GAMMA`.',
    comparisonTable: {
      title: 'DR Failover Models in EuroForge ACI Multi-Site (Stretched-IP vs Non-Stretched Re-IP)',
      headers: ['DR Dimension', 'Stretched-IP Failover (`BD-WEB-101`)', 'Non-Stretched Re-IP Failover (`10.104` -> `10.204`)'],
      rows: [
        ['IP Re-addressing', 'None (keeps `10.101.1.x`)', 'Required via SRM / DHCP / Ansible (`10.204.1.x`)'],
        ['L3Out Cutover Method', 'BGP route promotion + `/32` host routes', 'Unique site `/24` always advertised + GSLB shift'],
        ['Dual-Active Risk', 'High (EVPN Type-2 ping-pong if not fenced)', 'Low (distinct subnets; DB fencing still vital)'],
        ['DNS / GSLB Dependency', 'Optional if L3Out routes shift cleanly', 'Mandatory (DNS TTL & GSLB health checks)'],
        ['Firewall / NAT Rules', 'Identical inside IP, distinct edge path', 'Requires pre-staged `10.204.1.x` NAT/policies']
      ]
    },
    troubleshooting: [
      {
        symptom: 'During a DR failover test to DR-GAMMA, VMs boot in GAMMA-LEAF-301 and can reach their gateway 10.101.1.1, but external branch users still time out',
        causes: [
          '`DC-ALPHA` (`ALPHA-BL-105/106`) remained online and continued advertising `10.101.1.0/24` with a shorter AS-Path than `GAMMA-BL-305/306` (`65103 65103 65103` prepend still active).',
          'Or `GAMMA-BL-305` promoted `10.101.1.0/24`, but `FW-GAMMA-HA` / `EXTEPG-CORP-WAN` lacked the `CON-WAN-TO-WEB` contract or `L3Out` export route-map (`l3extSubnet`).'
        ],
        resolution: [
          'Run `show bgp ipv4 unicast 10.101.1.0/24` on `WAN-RTR-01` to inspect which Border Leaf is currently preferred.',
          'Remove the DR AS-Path Prepend route-map on `GAMMA-BL-305/306` (or enable BGP graceful-shutdown on `ALPHA-BL`), and verify `show zoning-rule` on `GAMMA-BL-305` for `CON-WAN-TO-WEB`.'
        ]
      },
      {
        symptom: 'ERP application tier boots cleanly in DR-GAMMA, but application logs report Kerberos / Active Directory authentication timeouts',
        causes: [
          'The DR runbook sequenced network/storage for `TEN-PRODUCTION` (`VRF-PROD`), while **`TEN-SHARED` (`EPG-SHARED-DNS-AD`, `10.90.0.53/88`)** either had no local Domain Controller/DNS replica running in `DR-GAMMA` or the `global` scope contract `CON-SHARED-DNS-AD` was not deployed to `Site 3` in NDO.'
        ],
        resolution: [
          'Verify a local AD Domain Controller / DNS replica is active in `DR-GAMMA` (do not rely on cross-ISN AD auth when `DC-ALPHA` is dead!).',
          'Confirm `CON-SHARED-DNS-AD` (`scope: global`) and `VRF-SHARED` <-> `VRF-PROD` route leaking (`fvSubnet` `shared`) are deployed to `Site 3` in `NDO-CLUSTER-01`.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Executing & Validating a 6-Stage EuroForge DR Runbook (DC-ALPHA -> DR-GAMMA)',
      objectives: [
        'Sequence VM fencing, storage promotion, ACI EP learning, and `GAMMA-BL-305/306` L3Out promotion without dual-active split-brain.',
        'Audit non-network dependencies (`TEN-SHARED` DNS/AD, `FW-GAMMA-HA`, GSLB TTLs) before declaring DR readiness.'
      ],
      steps: [
        'Verify `NDO-CLUSTER-01` shows `TEN-PRODUCTION` and `TEN-SHARED` deployed cleanly to `Site 3` (`DR-GAMMA`).',
        'Inspect `show bgp ipv4 unicast` on `GAMMA-BL-305` and `WAN-RTR-01` (`Simulated evidence`) to verify route preference transition.',
        'Verify `show system internal epm endpoint` and `show zoning-rule` on `GAMMA-LEAF-301` confirm full ERP stack reachability.'
      ]
    },
    interviewQA: [
      {
        q: 'Why must DC-ALPHA VMs in a stretched Bridge Domain be fenced or powered down before DR-GAMMA boots the same IPs during a planned DR test?',
        a: 'B1-B2: Booting identical IPs and MACs in two ACI sites at the same time causes EVPN Type-2 route oscillation and triggers ACI rogue-endpoint protection, dropping traffic in both data centers. Senior Detail: When `Web-01` (`10.101.1.11`) stays alive in `DC-ALPHA` while a DR copy boots in `DR-GAMMA`, both `ALPHA-LEAF` and `GAMMA-LEAF` refresh local EPM entries and emit competing `EVPN Type-2` updates with rising MAC-mobility sequence numbers. Even worse, storage/database split-brain writes corrupt data. Proper DR sequencing fences/shuts `DC-ALPHA` first—clearing local EP state—before `DR-GAMMA` storage promotes and VMs boot. Follow-up: What if `DC-ALPHA` dies completely in an unplanned disaster? Then `DC-ALPHA` cannot transmit competing frames, and `DR-GAMMA` wins cleanly.',
        difficulty: 'Senior'
      },
      {
        q: 'What non-network dependencies most frequently break an otherwise "green" ACI DR failover?',
        a: 'B1-B2: Active Directory, DNS, storage replication promotion, firewall state/NAT, and GSLB caching routinely break applications even when ACI routing converges in seconds. Senior Detail: If EuroForge `EPG-APP` boots in `DR-GAMMA` while `EPG-SHARED-DNS-AD` (`10.90.0.53/88`) only existed inside `DC-ALPHA`, authentication and service discovery fail immediately. Likewise, `VMware SRM` needs SAN LUNs promoted read-write, `FW-GAMMA-HA` needs matching NAT/policy rules, and DNS/GSLB records with high TTLs (`>300s`) keep external users pinned to dead `DC-ALPHA` VIPs. Follow-up: How do you validate these before an actual outage? Run periodic non-disruptive DR bubble tests in an isolated VRF.',
        difficulty: 'Senior'
      },
      {
        q: 'How should L3Out BGP route advertisements on ALPHA-BL-105/106 and GAMMA-BL-305/306 be engineered for deterministic DR cutover?',
        a: 'B1-B2: Advertise primary routes normally from DC-ALPHA and advertise DR-GAMMA routes with AS-Path prepending or lower priority during normal operations, then remove the prepends during DR. Senior Detail: Using `AS-Path Prepend` (`65103 65103 65103`) or `MED` / `Community` mapped to `WAN-RTR-01/02` `Local-Pref` keeps `DR-GAMMA` BGP sessions `Established` and verified 24/7 while keeping inbound WAN traffic pinned to `DC-ALPHA`. During failover, an automated NDO/Ansible or BGP route-map toggle drops the prepend on `GAMMA-BL-305/306` (and enables `graceful-shutdown` or withdraws on `ALPHA-BL` if still reachable), forcing deterministic WAN convergence without rebuilding BGP peers from scratch. Follow-up: Why keep `GAMMA-BL` BGP peering up continuously instead of `shut` until DR? Waiting until a crisis to discover an expired BGP MD5 key or mismatched ASN delays recovery.',
        difficulty: 'Intermediate'
      },
      {
        q: 'Compare Stretched-IP DR vs Re-IP DR (Non-Stretched BDs) for an enterprise like EuroForge.',
        a: 'B1-B2: Stretched-IP DR avoids changing server IP addresses during failover, whereas Non-Stretched Re-IP DR gives cleaner fault isolation, zero L2 WAN overhead, and simpler WAN routing. Senior Detail: With Stretched-IP (`BD-WEB-101`), legacy scripts and hardcoded firewall ACLs remain unchanged, at the cost of `/32` host-route advertisement complexity on `L3Outs` and `EVPN Type-2` dual-active risks. With Non-Stretched L3 (`10.104.x` vs `10.204.x` under `VRF-PROD`), `DR-GAMMA` advertises a clean `/24` permanently, uses `GSLB`/DNS for traffic steering, and completely eliminates cross-site L2 broadcast coupling. Follow-up: Which should greenfield cloud-native or modern ERP tiers adopt? Non-Stretched L3 paired with GSLB and automation.',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Cisco ACI Multi-Site Architecture White Paper', url: REFS.aciMultiSiteWp },
      { label: 'Cisco APIC Layer 3 Networking Configuration Guide, Release 6.0(x)', url: REFS.apicL3Config60 }
    ]
  });

  // =========================================================================
  // 9. aci5d3-ms-migrating-singlepod-to-multipod-multisite
  // =========================================================================
  addTopic(cisco, CAT, SUB_MS, {
    id: 'aci5d3-ms-migrating-singlepod-to-multipod-multisite',
    title: 'Migrating Standalone / Single-Pod ACI Fabrics Toward Multi-Pod or NDO-Managed Multi-Site Without Policy Churn',
    level: 'Expert',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Plan zero-re-architecture brownfield migrations from EuroForge Standalone Single-Pod DC-ALPHA to either Multi-Pod (adding Pod 2) or NDO-Managed Multi-Site (importing live TEN-PRODUCTION into NDO without dropping live workloads).',
    tags: ['ACI Migration', 'Brownfield NDO Import', 'Single-Pod to Multi-Pod', 'Policy Churn', 'TEP Planning'],
    overview: 'Most enterprises start with one **Single-Pod ACI** fabric (`DC-ALPHA`) and later expand to a second hall or DR site. Migrating a live brownfield fabric into **ACI Multi-Pod** or **NDO-Managed ACI Multi-Site** without disrupting active `TEN-PRODUCTION` workloads demands careful pre-checks and strict sequence discipline. Upgrading **Single-Pod -> Multi-Pod** requires converting local APIC `infra` links to support an IPN (`vlan-4` OSPF + PIM BiDir + DHCP Relay), verifying `Pod 1`’s TEP (`10.0.0.0/16`) does not collide with `Pod 2` (`10.1.0.0/16`), and relocating an APIC carefully. Migrating **Single-Pod -> NDO Multi-Site** requires verifying non-overlapping Pod TEPs across sites, configuring the Spine ISN (`vlan-4` + OSPF + eBGP EVPN), and **importing existing live APIC tenants (`TEN-PRODUCTION`, `TEN-SHARED`) into NDO (`Import Existing Configuration`)** without triggering destructive MO deletion/recreation (`policy churn`).',
    keyConcepts: [
      { term: 'Pre-Migration Blocker Audit: Overlapping TEP Pools & Infra VLANs', detail: 'Before migrating two independent Single-Pod fabrics (`DC-ALPHA` and `DC-BETA`) into Multi-Site, verify their Pod TEP pools do **NOT overlap** (`10.0.0.0/16` vs `10.1.0.0/16`). If both greenfield fabrics were mistakenly built with default `10.0.0.0/16` TEP pools, Multi-Site ISN routing fails—requiring a full **re-initialization/wipe** of one fabric’s TEP pool! (By contrast, matching `Infra VLAN 3967` across two Multi-Site fabrics is fine because Infra VLAN stays local per site, whereas Multi-Pod *requires* matching `Infra VLAN` across Pods).' },
      { term: 'Brownfield Import Into NDO (`Import From APIC`) Without Policy Churn', detail: 'When onboarding live `APIC-ALPHA-01` into `NDO-CLUSTER-01`, never manually recreate `TEN-PRODUCTION` from scratch in NDO and deploy over existing objects—that risks VNID/pcTag mismatch or contract churn! Instead, use NDO’s **Import Existing Configuration from Site** wizard into a **Site-Local Template** first, audit the diff (`Schema Validation` / `Dry-Run`), and only promote shared `VRF-PROD` / `EPG` / `Contract` constructs to a **Stretched Template** during controlled maintenance windows.' },
      { term: 'Single-Pod -> Multi-Pod Conversion Sequence', detail: 'To convert `DC-ALPHA` (`Pod 1`) to Multi-Pod: (1) Stage `IPN-RTR-01/02` (`OSPF`, `PIM BiDir`, `DHCP Relay`, `9150B MTU`); (2) Configure Multi-Pod `infra` L3Out (`vlan-4`), Pod 1 Data-Plane TEP, and `Pod 2` TEP pool (`10.1.0.0/16`) on `APIC-ALPHA-01` (non-disruptive to Pod 1 leaves); (3) Connect `BETA-SPINE-201/202` and discover `Pod 2`; (4) Decommission and re-discover `APIC-ALPHA-03` cleanly in `Pod 2` if relocating a controller.' },
      { term: 'Release/Compatibility Check & L3Out Transit Migration Hygiene', detail: 'Verify APIC release parity (`6.0(x)` / `5.2(x)`) against the NDO `4.2(x)` compatibility matrix before onboarding. Also note that `common` tenant shared services or overlapping `BD` subnets (`10.101.1.0/24` already active on both independent fabrics) must be resolved (re-IP or intentionally merged) before enabling `L2 Stretch` in NDO.' }
    ],
    architectureDetails: [
      {
        term: 'Brownfield Single-Pod to NDO Multi-Site Onboarding Pipeline',
        title: 'Brownfield Single-Pod to NDO Multi-Site Onboarding Pipeline',
        detail: 'Zero-Churn Onboarding Sequence (`DC-ALPHA` + `DR-GAMMA` -> `NDO-CLUSTER-01`):\n```\n[Step 1: Audit]     Confirm distinct TEPs (10.0.0.0/16 vs 10.2.0.0/16) & distinct BGP ASNs (65101 vs 65103)\n       |\n[Step 2: ISN]       Stand up ISN (vlan-4, OSPF, eBGP EVPN, O-UTEP/O-MTEP) via NDO Infra Config\n       |\n[Step 3: Import]    NDO "Import Existing Tenant" -> TMPL-ALPHA-LOCAL (matches live MOs, 0 traffic drop)\n       |\n[Step 4: Refactor]  Move VRF-PROD + Contracts into TMPL-PROD-GLOBAL (Deploy preview = 0 destructive diff)\n       |\n[Step 5: Stretch]   Deploy to DR-GAMMA (Site 3) -> verify vzFromEPgTranslator & EVPN Type-2/5\n```'
      },
      {
        term: 'Why Importing Directly Into a Stretched Template Is Dangerous',
        title: 'Why Importing Directly Into a Stretched Template Is Dangerous',
        detail: 'If `DC-ALPHA` already runs `BD-ERP-104` (`10.104.1.1/24`) and `L3OUT-WAN-BGP`, importing straight into a stretched template and pushing to `DR-GAMMA` pushes `DC-ALPHA`’s local `10.104.1.1/24` SVI and `L3Out` names across `DR-GAMMA`, potentially colliding with `DR-GAMMA` routing. Importing into `TMPL-ALPHA-LOCAL` first preserves exact site state while allowing controlled extraction of `VRF-PROD` and contracts into `TMPL-PROD-GLOBAL`.'
      },
      {
        term: 'Precondition & Operational Risk Warning',
        title: 'Precondition & Operational Risk Warning',
        detail: 'Preconditions: Capture full APIC `configExportP` snapshots on every participating fabric, verify non-overlapping Pod TEPs (`10.0.0.0/16`, `10.1.0.0/16`, `10.2.0.0/16`), verify distinct Site BGP ASNs (or proper `Site-ID` / `allowas` handling), and confirm `NDO-CLUSTER-01` compatibility with APIC versions. Operational Risk: Moving an existing VRF or BD between NDO templates—or deploying a mismatched `fvCtx` `pcEnfPref` (`unenforced` vs `enforced`)—can momentarily reprogram leaf `zoning-rule` TCAMs or flush active SVI routes if `Deploy` validation shows object recreation.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: Always inspect NDO’s **Deployment Plan / Diff Preview** before clicking `Deploy`. If NDO proposes deleting and recreating `fvCtx` (`VRF-PROD`) or `fvBD` (`BD-WEB-101`), abort immediately—never deploy a destructive diff in production! If a partial NDO push triggers faults, revert using the pre-onboarding APIC `configRollback` snapshot and unmanage the site from NDO until template diffs show clean in-place adoption.'
      }
    ],
    cliConfigs: [
      {
        title: 'Pre-Migration Audit: Check TEP Pools, BGP ASN, Infra VLAN & Tenant Objects on APIC-ALPHA-01 (Simulated evidence)',
        label: 'Pre-Migration Audit: Check TEP Pools, BGP ASN, Infra VLAN & Tenant Objects on APIC-ALPHA-01 (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
! Verify Site 1 TEP pool, Infra VLAN, and Fabric BGP ASN before Multi-Pod/Multi-Site expansion
moquery -c fabricSetupP | egrep "dn|tepPool|podId"
moquery -c bgpAsP | egrep "dn|asn"
moquery -c fvCtx -f 'fv.Ctx.dn*"TEN-PRODUCTION"' | egrep "dn|pcEnfPref|seg"`
      },
      {
        title: 'Post-NDO Import Verification: Confirm Zero Destructive MO Churn & Preserved Local VNIDs (Simulated evidence)',
        label: 'Post-NDO Import Verification: Confirm Zero Destructive MO Churn & Preserved Local VNIDs (Simulated evidence)',
        platform: PLAT_NDO,
        code: `! # (Simulated evidence) Device tested: 0
! Confirm VRF-PROD segment VNID and zoning-rule count remained unchanged after NDO import
moquery -c fvCtx -f 'fv.Ctx.name=="VRF-PROD"'
show zoning-rule scope 2818049 | count
show fault | grep -i -E "F0467|F1426|ndo|multisite"`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): Pre-migration audit confirms `Pod 1` TEP `10.0.0.0/16` (`Infra VLAN 3967`) and `AS 65100`/`65101`; post-NDO import confirms `VRF-PROD` retains its original local `seg` VNID with identical `zoning-rule` counts and zero new `F0467`/`F1426` policy-drop faults.',
    comparisonTable: {
      title: 'Migration Path Comparison: Single-Pod -> Multi-Pod vs Single-Pod -> NDO Multi-Site',
      headers: ['Migration Requirement', 'Single-Pod -> ACI Multi-Pod', 'Single-Pod -> ACI Multi-Site (NDO)'],
      rows: [
        ['TEP Pool Requirement', 'Pod 1 & Pod 2 must have unique TEPs (`10.0` vs `10.1`)', 'All Sites must have unique TEPs (`10.0` vs `10.1` vs `10.2`)'],
        ['Infra VLAN Requirement', 'Must match across Pods (`3967`)', 'Independent per Site (matching OK, kept local)'],
        ['Brownfield Tenant Impact', 'Zero tenant import needed (same APIC)', 'Import live tenants into NDO Site-Local templates first'],
        ['APIC Relocation / Growth', 'May relocate 1 APIC to Pod 2 (wipe/rejoin)', 'Deploy fresh 3-node APIC at new Site; zero Pod 1 move'],
        ['WAN / IPN Pre-Staging', 'OSPF + PIM BiDir + DHCP Relay + 9150B MTU', 'OSPF/BGP unicast only (zero PIM/DHCP) + NDO ISN config'],
        ['Non-Disruptive Feasibility', 'High when Pod 2 is greenfield', 'High when NDO imports into Site-Local first & diffs reviewed']
      ]
    },
    troubleshooting: [
      {
        symptom: 'During brownfield onboarding of DC-ALPHA and DC-BETA into NDO Multi-Site, ISN peering comes up but intra-VRF traffic between sites drops with TEP routing failures',
        causes: [
          'Both `DC-ALPHA` and `DC-BETA` were originally built as independent Single-Pod fabrics using the default **`10.0.0.0/16`** Pod TEP pool.',
          'Overlapping Pod TEP pools across two Multi-Site fabrics break Spine O-UTEP/overlay assumptions or conflict in underlay diagnostics.'
        ],
        resolution: [
          'Verify `moquery -c fabricSetupP` on both APICs *before* starting Multi-Site integration.',
          'If TEP pools overlap (`10.0.0.0/16` on both), migrate workloads temporarily off the smaller fabric (`DC-BETA`), wipe/re-initialize `DC-BETA` with `10.1.0.0/16` TEP, and then onboard into `NDO-CLUSTER-01`.'
        ]
      },
      {
        symptom: 'After importing TEN-PRODUCTION into NDO and clicking Deploy, NDO attempts to replace EPG-WEB or VRF-PROD, causing a brief outage warning',
        causes: [
          'The engineer manually created a *new* `VRF-PROD` or `BD-WEB-101` inside an NDO Stretched Template with slightly different naming/settings instead of using **Import Existing Objects** first.',
          'Or an existing `fvTenant` in APIC contained unsupported/site-local annotations that triggered a mismatch in NDO’s schema compiler.'
        ],
        resolution: [
          'Cancel deployment immediately in NDO if the **Deploy Preview** shows `Delete` + `Create` on live `fvCtx`/`fvBD`/`fvAEPg` objects.',
          'Use NDO **Import Configuration from APIC** into a Site-Local template, verify a **0-delete diff**, and migrate objects between templates cleanly using NDO’s template-move tooling.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Pre-Flight Audit & Non-Disruptive Brownfield Import Into NDO 4.2(x)',
      objectives: [
        'Audit `fabricSetupP`, `bgpAsP`, and `fvCtx` VNIDs on `APIC-ALPHA-01` prior to Multi-Pod or Multi-Site migration.',
        'Verify zero-churn tenant onboarding by importing into `TMPL-ALPHA-LOCAL` and auditing Deploy Diffs.'
      ],
      steps: [
        'Run `moquery -c fabricSetupP` and `moquery -c bgpAsP` (`Simulated evidence`) across `Site 1` and `Site 3` to prove zero TEP overlap.',
        'Record baseline `VRF-PROD` `seg` VNID and `show zoning-rule` rule count on `ALPHA-LEAF-101`.',
        'Trace the 5-step NDO import -> refactor -> site-by-site deploy workflow without deleting live MOs.'
      ]
    },
    interviewQA: [
      {
        q: 'What is the #1 pre-migration discovery that forces a fabric rebuild before connecting two existing Single-Pod ACI fabrics into Multi-Site?',
        a: 'B1-B2: Overlapping Pod TEP pools (`10.0.0.0/16` configured on both fabrics) cannot be changed on a live ACI fabric without wiping and re-initializing one fabric. Senior Detail: Because `Node 111..116` internal `overlay-1` IS-IS, APIC cluster addressing, and hardware VTEPs are bound at fabric initialization from `fabricSetupP`, two standalone fabrics built with default `10.0.0.0/16` TEPs collide conceptually and operationally in Multi-Site diagnostics/routing. Always audit `10.0.0.0/16` vs `10.1.0.0/16` vs `10.2.0.0/16` *before* purchasing ISN links—if they overlap, plan a phased workload drain and fabric re-init of the smaller site. Follow-up: What if both fabrics share `Infra VLAN 3967`? That is completely fine in Multi-Site because Infra VLAN never leaves the local site.',
        difficulty: 'Senior'
      },
      {
        q: 'How do you onboard a live production tenant (`TEN-PRODUCTION`) from APIC-ALPHA-01 into NDO without causing contract or routing drops?',
        a: 'B1-B2: Use NDO’s "Import Existing Configuration" feature into a Site-Local template first, inspect the deployment diff to confirm zero deletions, and only then promote shared objects to stretched templates. Senior Detail: Creating `VRF-PROD` or `BD-WEB-101` manually in NDO can conflict with existing APIC attributes (`pcEnfPref`, `unkMacUcastAct`, `fvRsBd`), causing NDO to delete and recreate MOs on deploy. Importing existing objects binds NDO directly to the live `DC-ALPHA` MIT with zero hardware reprogramming, letting you verify `show zoning-rule` counts remain identical before stretching `VRF-PROD` to `DR-GAMMA`. Follow-up: Should L3Outs also be moved into the stretched template after import? No—keep `L3OUT-WAN-BGP-ALPHA` in `TMPL-ALPHA-LOCAL`.',
        difficulty: 'Senior'
      },
      {
        q: 'If EuroForge converts Single-Pod DC-ALPHA into Multi-Pod by adding DC-BETA as Pod 2, how do you physically relocate one APIC controller into Pod 2 safely?',
        a: 'B1-B2: Decommission one APIC cleanly from the 3-node cluster (leaving 2/3 quorum active in Pod 1), physically move or deploy it in Pod 2, and re-join it to the cluster over the IPN. Senior Detail: You never unplug a live APIC and drop it into a new Pod TEP range (`10.1.0.0/16`) hoping it adapts—APICs learn their Pod ID and Infra IP during initial setup. First validate `IPN` OSPF, PIM BiDir, DHCP Relay, and `<50ms` RTT using `Pod 2` spines/leaves, then **decommission** `APIC-ALPHA-03` from `Pod 1`, wipe/re-initialize it in `Pod 2` (`Pod ID: 2`), and rejoin it to `APIC-ALPHA-01/02` until `acidiag avread` reports `3/3 fully-fit`. Follow-up: What happens if a second APIC fails while `APIC-ALPHA-03` is being moved? The cluster drops to `1/3` and goes read-only until rejoined—schedule the move inside a low-risk window.',
        difficulty: 'Expert'
      },
      {
        q: 'When moving from Single-Pod to Multi-Site, why do you still need unique BGP ASNs or careful Spine BGP planning across sites?',
        a: 'B1-B2: Multi-Site Spines use eBGP L2VPN EVPN across the ISN, so each site needs its own fabric BGP ASN (like 65101, 65102, 65103) to avoid BGP AS-path loop drops. Senior Detail: If both `DC-ALPHA` and `DC-BETA` originally configured the same fabric BGP ASN (`65100` for internal Spine Route Reflection and `L3OUT-WAN-BGP`), `BETA-SPINE` would reject `ALPHA-SPINE`’s `eBGP EVPN` updates due to seeing `65100` in `AS_PATH` unless **Multi-Site BGP ASN translation** or `allowas-in` is explicitly configured—and changing the main fabric BGP ASN on a live fabric bounces all `L3Out` BGP sessions! NDO supports a dedicated **Multi-Site BGP ASN** override or careful ASN planning during pre-checks. Follow-up: Does changing the Spine Multi-Site ASN bounce `L3OUT-WAN-BGP` if separated cleanly? Verify in Cisco’s NDO guide for your exact APIC release before committing.',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Cisco Nexus Dashboard Orchestrator Configuration Guide, Release 4.2(x)', url: REFS.ndoConfig42 },
      { label: 'Cisco ACI Multi-Pod Configuration Guide, Release 6.0(x)', url: REFS.apicMultiPod60 }
    ]
  });

  // =========================================================================
  // 10. aci5d3-ms-verification-troubleshooting-isn-ipn
  // =========================================================================
  addTopic(cisco, CAT, SUB_MS, {
    id: 'aci5d3-ms-verification-troubleshooting-isn-ipn',
    title: 'Multi-Pod / Multi-Site Verification & Incident Triage: acidiag, Spine EVPN Tables, PIM BiDir Checks & NDO Deploy vs Operational State',
    level: 'Expert',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Execute structured fault triage across EuroForge IPN and ISN interconnects using acidiag, Spine MP-BGP EVPN checks, PIM BiDir Phantom RP verification, and NDO deploy-state vs switch operational-state correlation.',
    tags: ['ACI Troubleshooting', 'acidiag', 'show bgp l2vpn evpn', 'PIM BiDir', 'NDO Deploy State', 'ISN/IPN Triage'],
    overview: 'Cross-site incidents in Multi-Pod and Multi-Site fabrics often mislead engineers because **control-plane configuration (`NDO` / `APIC`)** and **data-plane forwarding (`Spine` / `IPN` / `ISN` / `Leaf`)** fail independently. When `DC-ALPHA` cannot reach `DC-BETA` or `DR-GAMMA`, a disciplined senior triage flow separates five layers in order: (1) **APIC / NDO Orchestration & Fault State** (`NDO Template Deploy Status`, `acidiag avread`, `moquery -c faultInst`); (2) **Underlay IPN/ISN Transport** (`vlan-4` `OSPF` adjacency, `9150B` DF-bit ping, `PIM BiDir` `(*,G)` for Multi-Pod); (3) **Spine `MP-BGP L2VPN EVPN` (`overlay-1`)** (`Type-2`/`Type-5` route exchange and `O-UTEP`/`O-MTEP` next-hops); (4) **COOP & Leaf `EPM` Endpoint Tables**; and (5) **Cross-Site Contract / `pcTag` Translation** (`vzFromEPgTranslator`, `show zoning-rule`, `elam`).',
    keyConcepts: [
      { term: 'NDO Template Deploy State vs Switch Operational State', detail: '`NDO-CLUSTER-01` showing **"Deployed / In-Sync"** only proves the REST API transaction succeeded against `APIC-ALPHA` and `APIC-GAMMA` MITs! It does **not** verify that `ALPHA-SPINE-101` has an `Established` `eBGP EVPN` session over `vlan-4`, that `IPN-RTR-01` has `PIM BiDir` active, or that `GAMMA-LEAF-301` learned the endpoint in hardware `eltm`.' },
      { term: 'Spine-Level EVPN & COOP Correlation (`overlay-1`)', detail: 'On `ALPHA-SPINE-101`, `show bgp l2vpn evpn summary vrf overlay-1` proves spine-to-spine EVPN session health, while `show bgp l2vpn evpn <IP> vrf overlay-1` reveals exact `Type-2`/`Type-5` next-hops (`10.253.2.1` O-UTEP in Multi-Site vs `10.1.0.21` Leaf TEP in Multi-Pod), `Route Target` import/export, and `MAC Mobility` sequence numbers.' },
      { term: 'IPN / ISN Underlay Isolation (`ping vrf overlay-1`, MTU & PIM BiDir)', detail: 'Always test **`ping <remote-spine-RID> vrf overlay-1 source <local-RID> df-bit packet-size 9100`** (adjusting for IP+ICMP header up to `9150B` frame) across `vlan-4`. For Multi-Pod, correlate `show ip pim neighbor vrf overlay-1` on Spines with `show ip mroute` and `show ip pim rp` on `IPN-RTR-01/02` to confirm `bidir` mode rather than `sparse`.' },
      { term: 'Cross-Site Contract & `pcTag` Translation Verification (`ELAM` / `zoning-rule`)', detail: 'When EVPN routes exist yet cross-site packets drop silently, inspect `moquery -c vzFromEPgTranslator` on APIC, `show zoning-rule scope <vrf-vnid>` on egress/ingress leaves, and **CloudScale `elam` (`vsh_lc` -> `debug platform internal tah elam`)** on `ALPHA-LEAF-101` / `GAMMA-SPINE-301` to see exact `sclass`/`dclass` and drop reasons (`SECURITY_GROUP_DENY`, `UC_PC_CFG_DROP`).' }
    ],
    architectureDetails: [
      {
        term: 'Five-Layer Multi-Pod / Multi-Site Triage Funnel',
        title: 'Five-Layer Multi-Pod / Multi-Site Triage Funnel',
        detail: 'Structured Fault-Isolation Workflow (`Top-Down Orchestration` <-> `Bottom-Up Forwarding`):\n```\n[Layer 1: NDO & APIC]   NDO Deploy Status + acidiag avread + moquery faultInst (F0467 / F2572)\n       |\n[Layer 2: IPN / ISN]    vlan-4 OSPF FULL + df-bit MTU test + (Multi-Pod: PIM BiDir Phantom RP)\n       |\n[Layer 3: Spine EVPN]   show bgp l2vpn evpn summary / <ip> vrf overlay-1 (O-UTEP / Type-2 / Type-5)\n       |\n[Layer 4: COOP & Leaf]  show coop internal info ip-db + show system internal epm endpoint ip <ip>\n       |\n[Layer 5: TCAM & ELAM]  vzFromEPgTranslator + show zoning-rule + CloudScale ELAM drop reason\n```'
      },
      {
        term: 'Correlating Multi-Site Spine Drops via `elam` & Drops Counters',
        title: 'Correlating Multi-Site Spine Drops via `elam` & Drops Counters',
        detail: 'If `ALPHA-LEAF-101` encapsulates packets toward `10.253.3.1` (`DR-GAMMA` O-UTEP) and `GAMMA-SPINE-301` drops them, common hardware/control causes are: (a) missing Site 1 `O-UTEP` / `VRF VNID` translator on `GAMMA-SPINE-301`; (b) `9150B` MTU mismatch in the ISN dropping jumbo iVXLAN packets before reaching `GAMMA-SPINE`; or (c) missing `CON-WEB-TO-APP` contract deployment on `Site 3`.'
      },
      {
        term: 'Precondition & Operational Risk Warning',
        title: 'Precondition & Operational Risk Warning',
        detail: 'Preconditions: Always run `show` and `elam` diagnostics read-only first, verify which fabric architecture (`Multi-Pod` vs `Multi-Site`) is deployed before running Spine/IPN checks, and capture baseline `show bgp l2vpn evpn` outputs during healthy operations. Operational Risk: Issuing blanket `clear bgp l2vpn evpn * vrf overlay-1` or `clear ip ospf *` on live Spines during an active incident resets ALL inter-site/inter-pod traffic simultaneously—always isolate a single affected neighbor or verify route policy before clearing sessions.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: When remediation requires modifying ISN/IPN `vlan-4` OSPF/BGP/MTU or re-deploying an NDO schema, snapshot `APIC` (`configExportP`), `NDO` schema state, and `IPN-RTR` running-config first. Apply fixes on **one Spine/IPN path** (`ALPHA-SPINE-101` / `IPN-RTR-01`) while keeping the redundant Spine path intact, verifying `EVPN` and `ICMP` convergence before touching the secondary path.'
      }
    ],
    cliConfigs: [
      {
        title: 'Layer 1–3 Triage: APIC Diagnostics, Spine ISN/IPN OSPF, DF-Bit MTU Test & BGP EVPN Check (Simulated evidence)',
        label: 'Layer 1–3 Triage: APIC Diagnostics, Spine ISN/IPN OSPF, DF-Bit MTU Test & BGP EVPN Check (Simulated evidence)',
        platform: PLAT_NDO,
        code: `! # (Simulated evidence) Device tested: 0
! Layer 1: APIC cluster & Multi-Pod/Multi-Site faults on APIC-ALPHA-01
acidiag fnvread
acidiag avread
moquery -c faultInst -f 'fault.Inst.severity=="critical"' | egrep "dn|code|descr"
!
! Layer 2 & 3: Spine ISN/IPN OSPF, MTU 9000+ DF-bit ping, and MP-BGP EVPN on ALPHA-SPINE-101
show ip ospf neighbors vrf overlay-1
ping 10.253.3.11 vrf overlay-1 source 10.253.1.11 df-bit packet-size 9000
show bgp l2vpn evpn summary vrf overlay-1`
      },
      {
        title: 'Layer 4–5 Triage: COOP, PIM BiDir, EPM Endpoint & Leaf TCAM Zoning-Rule Verification (Simulated evidence)',
        label: 'Layer 4–5 Triage: COOP, PIM BiDir, EPM Endpoint & Leaf TCAM Zoning-Rule Verification (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
! Layer 4: Spine COOP & Multi-Pod PIM BiDir check on ALPHA-SPINE-101
show coop internal info ip-db | grep -A 5 10.101.1.11
show ip pim neighbor vrf overlay-1
!
! Layer 5: Leaf EP table & TCAM zoning-rule check on ALPHA-LEAF-101 (Node 111)
show system internal epm endpoint ip 10.101.1.11
show zoning-rule scope 2818049 | grep -E "16386|8443"`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): The 5-layer triage suite confirms healthy `acidiag fnvread`/`avread`, `FULL` `overlay-1` OSPF adjacencies, clean `9000B` `df-bit` ISN/IPN reachability, `Established` `MP-BGP L2VPN EVPN` peers, valid `COOP`/`EPM` endpoint mapping, and active `zoning-rule` TCAM permits.',
    comparisonTable: {
      title: 'Incident Symptom-to-Layer Quick Triage Guide (Multi-Pod & Multi-Site)',
      headers: ['Observed Incident Symptom', 'Primary Suspected Layer', 'Decisive Verification Command'],
      rows: [
        ['Small pings work across sites; large SQL/NFS drops', 'Layer 2 (ISN/IPN MTU < 9150B)', '`ping <remote-RID> vrf overlay-1 df-bit packet-size 9000`'],
        ['NDO says Deployed; zero EVPN routes from Site 3', 'Layer 2/3 (ISN OSPF or `eBGP EVPN` down)', '`show bgp l2vpn evpn summary vrf overlay-1` on Spine'],
        ['Multi-Pod unicast OK; ARP/BUM across Pods fails', 'Layer 2 (IPN missing PIM BiDir / Phantom RP)', '`show ip pim rp` & `show ip mroute` on `IPN-RTR`'],
        ['EVPN Type-2 present on Spine; cross-site TCP blocked', 'Layer 5 (`pcTag` translator / `zoning-rule`)', '`moquery -c vzFromEPgTranslator` & `show zoning-rule`'],
        ['Traffic works to one Site 2 leaf, fails after vMotion', 'Layer 4 (Stale EPM / missing GARP / Seq)', '`show bgp l2vpn evpn <ip>` & `show system internal epm`']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Small ICMP (64B) passes between DC-ALPHA and DR-GAMMA in VRF-PROD, but ERP database queries (MTU 1500/9000) hang immediately after TCP handshake',
        causes: [
          'A transit WAN/ISN link between `ALPHA-SPINE-101` and `GAMMA-SPINE-301` is configured for `1500B` MTU (blocking `1550B`+ iVXLAN frames) or `9000B` MTU (blocking `9050B`+ jumbo iVXLAN frames).',
          'Because `64B` ICMP packets fit well under `1500B`, basic ping succeeds while full-size TCP payload segments silently drop inside `overlay-1`.'
        ],
        resolution: [
          'Run `ping <GAMMA-SPINE-RID> vrf overlay-1 source <ALPHA-SPINE-RID> df-bit packet-size 1550` (and `9000` for jumbo) on `ALPHA-SPINE-101`.',
          'Raise MTU to `>= 9150B` (`9216B` preferred) across every Spine `vlan-4` subinterface and every intermediate ISN router/carrier circuit.'
        ]
      },
      {
        symptom: 'Cross-site traffic between EPG-WEB (DC-ALPHA) and EPG-APP (DR-GAMMA) reaches GAMMA-SPINE-301 via O-UTEP 10.253.3.1, yet drops before reaching EPG-APP',
        causes: [
          'A `pcTag`/VNID translation mismatch (`vzFromEPgTranslator`) exists on `APIC-GAMMA`, or `CON-WEB-TO-APP` was deployed only to `Site 1` (`TMPL-ALPHA-LOCAL`) instead of `TMPL-PROD-GLOBAL` across `Site 1` and `Site 3`.'
        ],
        resolution: [
          'In `NDO-CLUSTER-01`, verify `CON-WEB-TO-APP` and both `EPG-WEB`/`EPG-APP` exist in `TMPL-PROD-GLOBAL` assigned to both `Site 1` and `Site 3`, and re-deploy cleanly.',
          'Run `moquery -c vzFromEPgTranslator` on `APIC-GAMMA-01` and `show zoning-rule` on `GAMMA-LEAF-301` to confirm the translated source `pcTag` permit rule is present.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: End-to-End 5-Layer Triage of an ISN MTU & EVPN Translation Incident',
      objectives: [
        'Isolate an orchestration (`NDO`) fault from an underlay (`vlan-4` OSPF/MTU) or control-plane (`MP-BGP EVPN`) failure.',
        'Correlate Spine `overlay-1` EVPN state, `COOP`, and Leaf `zoning-rule` TCAM enforcement.'
      ],
      steps: [
        'Run `acidiag fnvread`, `acidiag avread`, and `moquery -c faultInst` (`Simulated evidence`) to verify Layer 1 health.',
        'Execute `df-bit` `vrf overlay-1` pings (`1550B` and `9000B`) and `show bgp l2vpn evpn summary` on `ALPHA-SPINE-101`.',
        'Verify `show system internal epm endpoint` and `show zoning-rule` on `ALPHA-LEAF-101` to close Layer 4–5 validation.'
      ]
    },
    interviewQA: [
      {
        q: 'NDO reports "In Sync" for all templates across DC-ALPHA and DR-GAMMA, yet cross-site traffic is completely down. Why, and what do you check first?',
        a: 'B1-B2: NDO "In Sync" only means NDO successfully pushed configuration objects to each APIC over OOB management—it does not verify that the Spine ISN data plane or EVPN BGP sessions are up. Senior Detail: `NDO-CLUSTER-01` (`10.250.0.50`) pushes REST payloads over OOB (`TCP/443`). If an ISN WAN link is down, `vlan-4` OSPF fails, or `eBGP L2VPN EVPN` (`TCP/179`) between `ALPHA-SPINE` and `GAMMA-SPINE` is `Active`/`Idle`, NDO still reports `In Sync`. First SSH to `ALPHA-SPINE-101` and check `show ip ospf neighbors vrf overlay-1` and `show bgp l2vpn evpn summary vrf overlay-1`. Follow-up: What if `eBGP EVPN` is `Established` with prefixes received, yet traffic still drops? Test ISN `df-bit` MTU and inspect `vzFromEPgTranslator` / `zoning-rule`.',
        difficulty: 'Senior'
      },
      {
        q: 'What is the single most common cause of "small pings work, applications hang after TCP handshake" across an ACI Multi-Pod IPN or Multi-Site ISN?',
        a: 'B1-B2: Insufficient MTU across the IPN or ISN routers—ACI adds iVXLAN encapsulation overhead (~50–54 bytes), so standard 1500-byte WAN circuits drop full-size packets silently. Senior Detail: Because iVXLAN encapsulates the original tenant frame inside an outer IP/UDP header (`UDP/4789`) without fragmenting inside `overlay-1`, an ISN link left at `1500B` passes 64B ICMP probes cleanly while blackholing 1500B TCP MSS segments (or 9000B jumbo frames on a 9000B IPN lacking the extra 150B headroom). Verify immediately using `ping <remote-RID> vrf overlay-1 df-bit packet-size 1550` (or `9000`) on the Spine. Follow-up: What minimum MTU should EuroForge standardize on IPN and ISN links? `9150` bytes (or `9216B`) end-to-end.',
        difficulty: 'Intermediate'
      },
      {
        q: 'In an ACI Multi-Pod fabric, how do you distinguish an IPN PIM BiDir failure from an MP-BGP EVPN failure?',
        a: 'B1-B2: An MP-BGP EVPN failure breaks cross-Pod known-unicast and Spine Proxy forwarding, whereas a PIM BiDir failure breaks cross-Pod ARP, broadcast, and multicast while known-IP unicast still works. Senior Detail: Check `show bgp l2vpn evpn summary vrf overlay-1` on `ALPHA-SPINE-101` first: if EVPN is `Established` and `show coop internal info ip-db` lists Pod 2 endpoints, known unicast passes. Next inspect `show ip pim neighbor vrf overlay-1` on the Spine and `show ip pim rp` / `show ip mroute` on `IPN-RTR-01/02`: missing `bidir` group mapping for `225.0.0.0/15` or broken Phantom RP proves why ARP/BUM traffic stalls. Follow-up: Why doesn’t this happen in ACI Multi-Site? Multi-Site replaces IPN PIM BiDir with Spine Head-End Replication.',
        difficulty: 'Senior'
      },
      {
        q: 'During a high-severity Multi-Site outage, why is running `clear bgp l2vpn evpn * vrf overlay-1` on ALPHA-SPINE-101 risky, and what should you check before resetting peers?',
        a: 'B1-B2: Clearing all EVPN sessions on a Spine drops cross-site control-plane routes for every tenant and site at once, turning a localized problem into a global outage. Senior Detail: Before bouncing `overlay-1` BGP, verify whether the fault affects only one site (`GAMMA-SPINE` peer only), one VRF (`show bgp l2vpn evpn` route counts), or an underlay MTU/OSPF issue. If a single peer is stuck, perform a soft refresh (`clear bgp l2vpn evpn <peer-ip> soft in vrf overlay-1`) or check `Route Target` / `translator` state rather than hard-resetting all ISN sessions on both Spines simultaneously. Follow-up: If you must bounce a single Spine’s ISN uplinks for testing, what protects active traffic? The redundant Spine (`ALPHA-SPINE-102`) carries traffic via Anycast O-UTEP ECMP.',
        difficulty: 'Expert'
      }
    ],
    references: [
      { label: 'Cisco ACI Troubleshooting Guide, Release 6.0(x)', url: REFS.aciTroubleshoot60 },
      { label: 'Cisco ACI Faults and System Messages Reference', url: REFS.aciFaultsAll }
    ]
  });
})();
