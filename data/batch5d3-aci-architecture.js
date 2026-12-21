/**
 * Batch 5D.3 Cisco ACI Expert Masterclass — Module A: ACI Architecture & Fabric (12 Topics)
 * - Category: aci-expert-masterclass (Cisco ACI Expert Masterclass, icon '🕸️')
 * - Subcategory: aci-architecture-fabric (A. ACI Architecture and Fabric)
 * - Topic IDs: aci5d3-arch-*
 *
 * Reference Environment: EuroForge Precision Manufacturing GmbH (ACI_REFERENCE_ENVIRONMENT.md)
 * - DC-ALPHA (Pod 1): APIC-ALPHA-01/02/03 (OOB 10.250.0.11/.12/.13/24), ALPHA-SPINE-101/102 (N9K-C9508/9332C),
 *   ALPHA-LEAF-101..104 (Node 111..114, N9K-C93180YC-FX3), Border Leaves ALPHA-BL-105/106 (Node 115/116)
 * - TEP Pool: 10.0.0.0/16, Infra VLAN: 3967, GIPo: 225.0.0.0/15
 * - DC-BETA (Pod 2 / Site 2): 10.1.0.0/16; DR-GAMMA (Site 3): 10.2.0.0/16; NDO-CLUSTER-01: 10.250.0.50
 * - Tenants: TEN-PRODUCTION (VRF-PROD, BD-WEB-101..BD-ERP-104, EPG-WEB/APP/DB/ERP-MFG),
 *   TEN-DEVELOPMENT (VRF-DEV), TEN-SHARED (VRF-SHARED)
 *
 * Governance notes:
 * - All CLI, moquery, acidiag, and REST API excerpts are Simulated evidence (Device tested: 0).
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

  const SUB_ARCH = {
    id: 'aci-architecture-fabric',
    name: 'A. ACI Architecture and Fabric',
    summary: 'Foundational ACI principles, declarative policy vs imperative CLI, Clos hardware platforms, LLDP/DHCP fabric discovery, TEP/GIPo addressing, IS-IS/COOP/MP-BGP control plane, iVXLAN data plane, plane separation, APIC outage resilience, sclass/pcTag classification, ACI vs NX-OS EVPN/SD-Access, and Catalyst migration readiness.'
  };

  const PLAT = 'Cisco Nexus 9000 ACI Mode (APIC 6.0(x)) — Simulated evidence';

  const REFS = {
    apicFundamentals60: 'https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/6x/fundamentals/cisco-apic-fundamentals-configuration-guide-60x.html',
    apicGettingStarted60: 'https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/6x/getting-started/cisco-apic-getting-started-guide-60x.html',
    apicL2Config60: 'https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/6x/l2-configuration/cisco-apic-layer-2-networking-configuration-guide-60x.html',
    apicL3Config60: 'https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/6x/l3-configuration/cisco-apic-layer-3-networking-configuration-guide-60x.html',
    apicSecurity60: 'https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/6x/security-configuration/cisco-apic-security-configuration-guide-60x.html',
    apicBasicConfig60: 'https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/6x/basic-configuration/cisco-apic-basic-configuration-guide-60x.html',
    apicSysMgmt60: 'https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/6x/system-management/cisco-apic-system-management-configuration-guide-60x.html',
    aciTroubleshoot60: 'https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/6x/troubleshooting/cisco-aci-troubleshooting-guide-60x.html',
    aciForwardingWp: 'https://www.cisco.com/c/en/us/td/docs/dcn/whitepapers/cisco-aci-forwarding-white-paper.html',
    aciDesignWp: 'https://www.cisco.com/c/en/us/solutions/collateral/data-center-virtualization/application-centric-infrastructure/white-paper-c11-737909.html',
    n9kFx3Ds: 'https://www.cisco.com/c/en/us/products/collateral/switches/nexus-9000-series-switches/datasheet-c78-742284.html',
    ndoConfig42: 'https://www.cisco.com/c/en/us/td/docs/dcn/ndo/4x/configuration/cisco-nexus-dashboard-orchestrator-configuration-guide-42x.html',
    nxVxlan104: 'https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/104x/configuration/vxlan/cisco-nexus-9000-series-nx-os-vxlan-configuration-guide-release-104x.html',
    ndfcFabric121: 'https://www.cisco.com/c/en/us/td/docs/dcn/ndfc/1213/configuration/fabric/cisco-ndfc-fabric-controller-configuration-guide-1213.html',
    catCenterUg235: 'https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/dna-center/2-3-5/user_guide/b_cisco_dna_center_ug_2_3_5.html'
  };

  // =========================================================================
  // 1. aci5d3-arch-principles-traditional-vs-aci
  // =========================================================================
  addTopic(cisco, CAT, SUB_ARCH, {
    id: 'aci5d3-arch-principles-traditional-vs-aci',
    title: 'Application-Centric Infrastructure Principles & Traditional Networking vs ACI',
    level: 'Foundation',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Contrast traditional VLAN/subnet-coupled data center switching against Cisco ACI application-centric decoupling in EuroForge DC-ALPHA, mapping ERP 3-tier workloads from box-by-box CLI to logical policy.',
    tags: ['ACI Fundamentals', 'Traditional vs ACI', 'Whitelist Model', 'Anycast Gateway', 'TEN-PRODUCTION'],
    overview: 'Traditional three-tier data center networks bind **forwarding**, **IP addressing**, and **security enforcement** tightly to physical VLAN trunks and Spanning Tree Protocol (STP) topologies—forcing EuroForge engineers to reconfigure switch-by-switch ACLs and HSRP gateways whenever a server moves racks. **Cisco Application Centric Infrastructure (ACI)** breaks that coupling by separating **physical connectivity** (Access Policies and Leaf-Spine Clos fabric) from **logical application policy** (`fvTenant`, `fvCtx`, `fvBD`, `fvAp`, `fvAEPg`, and `vzBrCP` contracts). In EuroForge `DC-ALPHA` (`Pod 1`), `EPG-WEB`, `EPG-APP`, and `EPG-DB` communicate via an explicit **whitelist contract model** enforced directly in leaf hardware TCAM rather than relying on east-west VLAN hairpins through perimeter firewalls.',
    keyConcepts: [
      { term: 'Decoupling Location (IP/VLAN) from Security Identity (EPG)', detail: 'In traditional Catalyst or Nexus STP designs, moving a database host to a new rack forces VLAN extension or re-IPing to retain firewall rules. In ACI, a host attached to `ALPHA-LEAF-101` (`Node 111`) or `ALPHA-LEAF-104` (`Node 114`) receives a consistent `pcTag`/`sclass` inside `EPG-DB` regardless of physical leaf port, keeping `CON-APP-TO-DB` intact.' },
      { term: 'Whitelist Enforcement vs Default-Permit Routing', detail: 'Classic VRF/SVI routing permits all intra-VRF IP reachability unless an engineer authors and maintains stateless interface ACLs on every distribution switch. Under `VRF-PROD` (`pcEnfPref: enforced`), ACI denies inter-EPG traffic by default unless a bidirectional or unidirectional `vzBrCP` contract explicitly permits the TCP/UDP ports.' },
      { term: 'Distributed Anycast Gateway vs Active/Standby FHRP', detail: 'Instead of pinning HSRP/VRRP gateways to two aggregation switches, ACI programs every Bridge Domain SVI (`BD-WEB-101` `10.101.1.1/24`, `BD-APP-102` `10.102.1.1/24`) identically across all leaves where the EPG is deployed—eliminating suboptimal FHRP hairpins.' },
      { term: 'Zero-STP Clos Underlay vs Spanning-Tree Blocking', detail: 'Traditional Core/Aggregation/Access topologies disable redundant links with STP (`BLK` state) to prevent L2 loops. ACI connects every leaf to every spine (`ALPHA-SPINE-101/102`) in an active-active ECMP routed Clos underlay—retaining STP solely as an edge BPDU guard/flush mechanism (`MCP`) toward external switches.' }
    ],
    architectureDetails: [
      {
        term: 'Traditional 3-Tier Switch-Centric vs ACI Application-Centric Model',
        title: 'Traditional 3-Tier Switch-Centric vs ACI Application-Centric Model',
        detail: 'EuroForge `DC-ALPHA` Architectural Shift (`TEN-PRODUCTION` / `AP-ERP-3TIER`):\n```\nTRADITIONAL BOX-BY-BOX CLI                      CISCO ACI POLICY-DRIVEN FABRIC\n[Core / Agg Pair (HSRP + STP Root)]             [APIC-ALPHA-01/02/03] (Central Intent)\n   |  STP Blocked Link!  |                              | Policy Push (OpFlex/REST)\n[Tor-1]               [Tor-2]                   [ALPHA-SPINE-101 / 102] (ECMP Clos)\n  | VLAN 101-103 ACLs   | VLAN 101-103 ACLs        |      |      |      |\n[Web] [App]           [DB]                      [Leaf 111..114] (Anycast GW + TCAM Contracts)\n* Move DB -> re-trunk VLAN + edit ACLs          * Move DB -> same EPG-DB sclass + CON-APP-TO-DB\n```'
      },
      {
        term: 'Logical Construct Mapping: VLAN/VRF to Tenant/BD/EPG',
        title: 'Logical Construct Mapping: VLAN/VRF to Tenant/BD/EPG',
        detail: 'ACI does not eliminate VLANs or VRFs; it scopes them cleanly. In `TEN-PRODUCTION`, `VRF-PROD` (`fvCtx`) provides L3 routing isolation, `BD-WEB-101` (`fvBD`) defines the L2 broadcast boundary and pervasive subnet (`10.101.1.1/24`), and `EPG-WEB` (`fvAEPg`) groups endpoints by policy rather than by port. External `vlan-101` on `Node 113` `Eth1/5` is strictly a local encapsulation identifier mapped by the leaf to `BD-WEB-101` and `EPG-WEB`.'
      },
      {
        term: 'Precondition & Operational Risk Warning',
        title: 'Precondition & Operational Risk Warning',
        detail: 'Preconditions: Before adopting ACI `enforced` VRF mode for a migrated traditional subnet, inventory all east-west flows (`TCP/8443`, `TCP/5432`, DNS/AD, backup agents) and validate `VRF-PROD` `pcEnfPref` state. Operational Risk: Switching an active production VRF from `unenforced` to `enforced` without pre-staged `CON-WEB-TO-APP`, `CON-APP-TO-DB`, and `CON-SHARED-DNS-AD` contracts immediately drops all inter-EPG traffic in hardware TCAM.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: Capture an APIC configuration snapshot (`configExportP`) prior to enforcing policy on `VRF-PROD`. If critical ERP flows drop during initial ACI cutover, toggle `VRF-PROD` policy control enforcement from `enforced` back to `unenforced` (or temporarily place affected EPGs in `Preferred Group`) via APIC GUI/REST to restore intra-VRF reachability within seconds without touching physical cabling.'
      }
    ],
    cliConfigs: [
      {
        title: 'Inspect Tenant, VRF Enforcement, and EPG Policy Object State on APIC (Simulated evidence)',
        label: 'Inspect Tenant, VRF Enforcement, and EPG Policy Object State on APIC (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
! Verify logical policy hierarchy on APIC-ALPHA-01
moquery -c fvTenant -f 'fv.Tenant.name=="TEN-PRODUCTION"'
moquery -c fvCtx -f 'fv.Ctx.dn*"TEN-PRODUCTION"'
moquery -c fvBD -f 'fv.BD.dn*"TEN-PRODUCTION"'
moquery -c fvAEPg -f 'fv.AEPg.dn*"AP-ERP-3TIER"'`
      },
      {
        title: 'Verify Hardware Leaf Anycast Gateway & Zoning-Rule Enforcement on ALPHA-LEAF-101 (Simulated evidence)',
        label: 'Verify Hardware Leaf Anycast Gateway & Zoning-Rule Enforcement on ALPHA-LEAF-101 (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
! Inspect VRF, pervasive SVI, and hardware contract rules on Node 111
show vrf TEN-PRODUCTION:VRF-PROD
show ip interface brief vrf TEN-PRODUCTION:VRF-PROD
show zoning-rule scope 2818049`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `moquery` confirms `TEN-PRODUCTION`, `VRF-PROD` (`pcEnfPref: enforced`), four Bridge Domains (`BD-WEB-101` through `BD-ERP-104`), and `AP-ERP-3TIER` EPGs; on `Node 111`, `show zoning-rule` displays hardware permit entries for `CON-WEB-TO-APP` (`TCP/8443`) and `CON-APP-TO-DB` (`TCP/5432`) alongside implicit drop entries.',
    comparisonTable: {
      title: 'Traditional Switch-Centric Data Center vs Cisco ACI Architecture',
      headers: ['Architecture Dimension', 'Traditional Catalyst / NX-OS STP/FHRP', 'Cisco ACI Fabric (APIC 6.0(x))'],
      rows: [
        ['Configuration Paradigm', 'Box-by-box imperative CLI (VLANs, SVIs, ACLs per switch)', 'Fabric-wide declarative object model pushed by APIC'],
        ['Default Security Posture', 'Permit-all within VRF unless manual ACLs are applied', 'Whitelist (Deny-all inter-EPG when VRF is Enforced)'],
        ['L2 Loop Prevention & Links', 'STP blocks redundant uplinks; vPC limited to pairs', 'Routed ECMP leaf-spine Clos; all uplinks actively forward'],
        ['Default Gateway Placement', 'Centralized HSRP/VRRP on aggregation pair', 'Distributed Anycast Gateway on every deployed leaf'],
        ['VLAN Scope', 'Fabric-wide VLAN ID significance across trunks', 'Port-local VLAN significance mapped to Bridge Domain VNID']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Servers placed in EPG-WEB (10.101.1.0/24) can ping their Anycast Gateway 10.101.1.1 but cannot reach EPG-APP (10.102.1.0/24) on TCP/8443',
        causes: [
          '`VRF-PROD` is configured in `enforced` mode, and `CON-WEB-TO-APP` is missing either the consumer relationship on `EPG-WEB` or the provider relationship on `EPG-APP`.',
          'The contract filter `TCP/8443` has `applyToFrag` or stateful flags misconfigured, or `EPG-APP` static path binding is missing on the leaf port.'
        ],
        resolution: [
          'Verify contract bindings via `moquery -c fvRsCons` and `moquery -c fvRsProv` under `AP-ERP-3TIER` and confirm `CON-WEB-TO-APP` links `EPG-WEB` -> `EPG-APP`.',
          'Run `show zoning-rule scope <vrf-vnid>` on `ALPHA-LEAF-101` (`Node 111`) to confirm a hardware `permit` rule exists between `EPG-WEB` `pcTag` and `EPG-APP` `pcTag` for destination port `8443`.'
        ]
      },
      {
        symptom: 'An engineer migrates a legacy server using VLAN 101 from Node 113 to Node 114 and sees L2 connectivity fail despite identical Bridge Domain assignment',
        causes: [
          'In ACI, `vlan-101` is only locally significant if `IFP-LEAF-114` / `AEP-PROD-SERVERS` / `VP-PHYS-STATIC` is not mapped to `Node 114` interface policy groups.',
          'The static path binding (`fvRsPathAtt`) for `EPG-WEB` was bound only to `Node 113/Eth1/5` and omitted on `Node 114`.'
        ],
        resolution: [
          'Verify the Fabric Access Policy chain (`SWP` -> `IFP` -> `IPG` -> `AEP-PROD-SERVERS` -> `PHYS-DOM-PROD` -> `VP-PHYS-STATIC`) covers `Node 114`.',
          'Add the static port binding (`vlan-101`) for `Node 114` under `EPG-WEB` and verify `show vlan extended` on `Node 114` shows `BD-WEB-101` programmed.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Mapping EuroForge 3-Tier ERP Connectivity from Traditional VLAN/ACL Logic to ACI EPGs & Contracts',
      objectives: [
        'Compare `fvCtx` (`VRF-PROD`), `fvBD` (`BD-WEB-101`..`BD-DB-103`), and `fvAEPg` (`EPG-WEB`/`APP`/`DB`) hierarchy in `TEN-PRODUCTION`.',
        'Observe how whitelist contracts translate into leaf hardware `zoning-rule` TCAM entries.'
      ],
      steps: [
        'Query `TEN-PRODUCTION` MOs via `moquery` on `APIC-ALPHA-01` to trace `EPG-WEB` -> `BD-WEB-101` -> `VRF-PROD`.',
        'Inspect `show ip interface brief vrf TEN-PRODUCTION:VRF-PROD` on `Node 111` and `Node 113` to confirm identical `10.101.1.1/24` Anycast Gateway presence.',
        'Verify `show zoning-rule` on `Node 111` before and after binding `CON-WEB-TO-APP` (`TCP/8443`) to observe TCAM rule programming.'
      ]
    },
    interviewQA: [
      {
        q: 'How does Cisco ACI decouple physical network topology from application security policy compared to traditional VLAN-based designs?',
        a: 'B1-B2: Traditional networks tie security ACLs to VLANs and physical switch ports, whereas ACI ties security to logical Endpoint Groups (EPGs) that work anywhere in the fabric. Senior Detail: In EuroForge `DC-ALPHA`, VLAN `101` on `Node 113` `Eth1/5` is merely an ingress classification tag mapping packets into `EPG-WEB` (`sclass`) and `BD-WEB-101`. Whether `EPG-APP` runs on `Node 111` bare-metal or via `VCENTER-ALPHA-01` VMM, `CON-WEB-TO-APP` (`TCP/8443`) enforces the policy consistently in leaf TCAM without stretching STP trunks or rewriting switch-by-switch ACLs. Follow-up: What still requires L2 continuity? Endpoints inside the same Bridge Domain (`BD-WEB-101`) share a broadcast domain and pervasive Anycast Gateway.',
        difficulty: 'Foundation'
      },
      {
        q: 'Why does ACI deploy the Bridge Domain SVI as a Distributed Anycast Gateway on leaves rather than using HSRP on the spines?',
        a: 'B1-B2: Putting the default gateway on every leaf means routed traffic enters the fabric and gets routed immediately at the first switch without taking a detour to core spines. Senior Detail: In `TEN-PRODUCTION`, `BD-WEB-101` (`10.101.1.1/24`) and `BD-APP-102` (`10.102.1.1/24`) share a fabric-wide Anycast MAC (`00:22:BD:F8:19:FF` by default) programmed on all leaves hosting those EPGs. Inter-EPG routing between `EPG-WEB` and `EPG-APP` on the same leaf happens locally at wire speed, while cross-leaf traffic routes directly from ingress leaf to egress leaf via spine ECMP. Follow-up: When is an SVI omitted from a leaf? When `unk-ucast` or policy deployment is scoped `On Demand` and no EPG from that BD is deployed on that leaf.',
        difficulty: 'Intermediate'
      },
      {
        q: 'If ACI uses a whitelist contract model, how can a Bridge Domain still forward intra-EPG traffic without a contract, and when might that break assumptions?',
        a: 'B1-B2: Endpoints inside the same EPG can talk freely by default without a contract, so microsegmentation requires either separate EPGs or intra-EPG isolation. Senior Detail: Under `VRF-PROD` (`enforced`), contracts govern inter-EPG traffic (`EPG-WEB` <-> `EPG-APP`), whereas members of `EPG-WEB` permit east-west communication with each other by default. If EuroForge web servers must not talk peer-to-peer to limit lateral ransomware movement, architects enable `Intra-EPG Isolation` (`pcEnfDir` / isolated EPG) or adopt Endpoint Security Groups (ESGs) in APIC `5.x/6.x`. Follow-up: What happens if a legacy BD subnet is shared by two EPGs without `arp-flood` or proper contract filters? Both EPGs share the same L2 broadcast domain for ARP, yet L2/L3 unicast between them is blocked unless a contract exists.',
        difficulty: 'Senior'
      },
      {
        q: 'A EuroForge application team asks why they cannot SSH directly to ALPHA-LEAF-101 and configure `interface vlan 101` with an IP ACL like on Catalyst 9500. How do you explain the operational trade-off?',
        a: 'B1-B2: In ACI, switches are policy executors controlled by the APIC cluster; manual local CLI edits would create configuration drift and break fabric-wide intent. Senior Detail: Allowing imperative per-leaf writes would reintroduce the exact HSRP/ACL/VLAN drift that causes outages in multi-rack fabrics. Instead, `APIC-ALPHA-01/02/03` serves as the single source of truth via GUI, REST API, Ansible, or Terraform, compiling `fvBD` and `vzBrCP` into deterministic `policyelem` state across `Node 111..116`, while switch SSH remains available for read-only diagnostics (`show`, `moquery`, `elam`). Follow-up: What if an engineer needs NX-OS CLI write access? Then NX-OS Standalone or NDFC-managed EVPN—not ACI Mode—is the right platform choice.',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Cisco APIC Fundamentals Configuration Guide, Release 6.0(x)', url: REFS.apicFundamentals60 },
      { label: 'Cisco ACI Forwarding White Paper', url: REFS.aciForwardingWp }
    ]
  });

  // =========================================================================
  // 2. aci5d3-arch-policy-based-networking
  // =========================================================================
  addTopic(cisco, CAT, SUB_ARCH, {
    id: 'aci5d3-arch-policy-based-networking',
    title: 'Policy-Based Networking, Declarative Intent vs CLI Imperative & Catalyst/NX-OS Bridge',
    level: 'Foundation',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Master the Cisco ACI Management Information Tree (MIT), declarative Managed Objects (MOs), and policy resolution lifecycle, bridging Catalyst/NX-OS imperative CLI mental models to APIC intent.',
    tags: ['MIT', 'Managed Objects', 'Declarative Intent', 'OpFlex', 'REST API', 'policyelem'],
    overview: 'Conventional Catalyst IOS-XE and Nexus NX-OS configurations are **imperative**: engineers issue step-by-step commands (`vlan 101`, `interface Vlan101`, `ip access-group`) in a specific order, and the switch stores text lines in `running-config`. Cisco ACI is **declarative and object-oriented**: every logical and physical construct lives in the APIC **Management Information Tree (MIT)** as a **Managed Object (MO)** identified by a **Distinguished Name (DN)**—such as `uni/tn-TEN-PRODUCTION/ap-AP-ERP-3TIER/epg-EPG-WEB`. Engineers declare *what* the desired end state is (`fvRsBd`, `fvRsCons`, `infraRsAccPortP`), and the APIC `policyMgr` resolves relationships and pushes concrete policies via **OpFlex** to `policyelem` on `Node 111..116`.',
    keyConcepts: [
      { term: 'Management Information Tree (MIT) & Distinguished Names (DN)', detail: 'Every ACI object—from `topSystem` down to `fvAEPg`—resides in a hierarchical tree rooted at `uni` (policy universe) or `topology` (physical fabric). Knowing a DN (`uni/tn-TEN-PRODUCTION/BD-BD-WEB-101`) lets engineers query, audit, and automate any policy atomically via REST JSON/XML or `moquery`.' },
      { term: 'Desired State Reconciliation vs Sequential CLI Order', detail: 'In imperative CLI, deleting a referenced ACL or VLAN can leave stale bindings or ordering errors. In ACI, if `EPG-WEB` references `CON-WEB-TO-APP` before the contract exists, the MIT stores an unresolved relation (`fvRsCons` fault `F0467` / `missing-target`) and automatically converges in hardware the instant `CON-WEB-TO-APP` is created.' },
      { term: 'Logical Policy (`uni`) vs Concrete Model (`sys`) on Switches', detail: 'APIC `policyMgr` compiles abstract tenant and access objects into concrete switch objects (`l2BD`, `actrlRule`, `ethpmPhysIf`) delivered over OpFlex to the `policyelem` process on each leaf, which then programs Broadcom/CloudScale ASIC tables via `eltm`/`aclqos`.' },
      { term: 'Policy Deployment Immediacy (Immediate vs On-Demand vs Pre-Provision)', detail: 'Controlling when a leaf ASIC allocates TCAM and VLAN resources is governed by **Deployment Immediacy** (`Immediate` pushes policy upon static binding; `On-Demand` waits until CDP/LLDP/VMware detects an active endpoint) and **Resolution Immediacy** (when VLANs/policies download to the leaf).' }
    ],
    architectureDetails: [
      {
        term: 'ACI MIT Compilation Pipeline: APIC Intent to Leaf ASIC Concrete State',
        title: 'ACI MIT Compilation Pipeline: APIC Intent to Leaf ASIC Concrete State',
        detail: 'Declarative Resolution Chain in EuroForge `DC-ALPHA`:\n```\n[Engineer / Ansible / Terraform] --REST JSON POST--> [APIC Policy Engine (policyMgr)]\n                                                               |\n  MIT (uni/tn-TEN-PRODUCTION/...)                              | OpFlex Policy Push\n  - fvAEPg: EPG-WEB                                            v\n  - fvRsBd -> BD-WEB-101                             [Node 111: policyelem]\n  - fvRsCons -> CON-WEB-TO-APP                                 |\n                                                               v\n                                                     [Concrete MIT (sys/ctx-...)]\n                                                     [CloudScale ASIC: eltm / aclqos]\n```'
      },
      {
        term: 'Relationship Objects (`fvRs*`) and Fault-Driven Verification',
        title: 'Relationship Objects (`fvRs*`) and Fault-Driven Verification',
        detail: 'Because ACI separates reusable profiles from consumers, relationships use explicit `Rs` (Resolve) child MOs—such as `fvRsDomAtt` (EPG to Domain), `fvRsPathAtt` (EPG to static interface), and `infraRsFuncP` (Interface Selector to IPG). Broken links surface immediately as raised APIC Faults (`faultInst`) rather than silent traffic blackholes.'
      },
      {
        term: 'Precondition & Operational Risk Warning',
        title: 'Precondition & Operational Risk Warning',
        detail: 'Preconditions: Always validate `dn` spelling, `status="created,modified"` vs `"deleted"`, and existing fault counts (`moquery -c faultInst`) before bulk REST API pushes against `APIC-ALPHA-01`. Operational Risk: Posting a JSON payload at `fvTenant` scope with an unintended `"status": "deleted"` or omitting child MOs in a full-subtree overwrite can remove `TEN-PRODUCTION` VRFs, Bridge Domains, and hardware TCAM entries fabric-wide within seconds.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: Export a targeted JSON backup of `uni/tn-TEN-PRODUCTION` and trigger an APIC `configSnapshot` before any REST/Terraform policy change. If a declarative push introduces faults or drops `EPG-WEB` reachability, invoke APIC Config Rollback (`configRollbackP`) against the pre-change snapshot or re-POST the saved `fvTenant` JSON subtree to restore exact concrete ASIC state.'
      }
    ],
    cliConfigs: [
      {
        title: 'Query Logical Policy vs Resolved Concrete Objects & Faults on APIC/Leaf (Simulated evidence)',
        label: 'Query Logical Policy vs Resolved Concrete Objects & Faults on APIC/Leaf (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
! On APIC-ALPHA-01: inspect EPG-WEB logical relations and active faults
moquery -d uni/tn-TEN-PRODUCTION/ap-AP-ERP-3TIER/epg-EPG-WEB -x query-target=children
moquery -c faultInst -f 'fault.Inst.dn*"TEN-PRODUCTION"'

! On ALPHA-LEAF-101 (Node 111): verify concrete policyelem deployment
moquery -c actrlRule -f 'actrl.Rule.dn*"TEN-PRODUCTION:VRF-PROD"'`
      },
      {
        title: 'Declarative REST API JSON Payload for EPG-WEB Binding (Simulated evidence)',
        label: 'Declarative REST API JSON Payload for EPG-WEB Binding (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
! POST https://10.250.0.11/api/node/mo/uni/tn-TEN-PRODUCTION/ap-AP-ERP-3TIER/epg-EPG-WEB.json
{
  "fvAEPg": {
    "attributes": {
      "dn": "uni/tn-TEN-PRODUCTION/ap-AP-ERP-3TIER/epg-EPG-WEB",
      "name": "EPG-WEB",
      "status": "modified"
    },
    "children": [
      {
        "fvRsBd": {
          "attributes": { "tnFvBDName": "BD-WEB-101" }
        }
      },
      {
        "fvRsPathAtt": {
          "attributes": {
            "tDn": "topology/pod-1/paths-113/pathep-[eth1/5]",
            "encap": "vlan-101",
            "instrImedcy": "immediate"
          }
        }
      }
    ]
  }
}`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `moquery` on `APIC-ALPHA-01` lists child `fvRsBd` (`BD-WEB-101`), `fvRsCons` (`CON-WEB-TO-APP`), and `fvRsPathAtt` (`paths-113/pathep-[eth1/5]`) with zero `faultInst` objects; `Node 111` `actrlRule` confirms concrete TCAM filter rules pushed by `policyelem`.',
    comparisonTable: {
      title: 'Imperative CLI (Catalyst/NX-OS) vs Declarative Policy (Cisco ACI MIT)',
      headers: ['Operational Attribute', 'Imperative CLI (IOS-XE / NX-OS)', 'Declarative Object Model (ACI APIC)'],
      rows: [
        ['Configuration Representation', 'Ordered text stanzas per switch', 'Hierarchical MIT with unique Distinguished Names (DNs)'],
        ['Dependency Handling', 'Order-sensitive; missing objects fail at parse time', 'Order-independent; raises `faultInst` until target resolves'],
        ['Automation Idempotency', 'Requires config diffing or Jinja templating checks', 'Native idempotent JSON/XML state reconciliation'],
        ['Hardware Programming', 'Local switch CLI commits directly to ASIC', 'APIC `policyMgr` -> OpFlex -> Leaf `policyelem` -> ASIC'],
        ['Audit & Rollback', 'Per-device `archive`/`checkpoint`', 'Fabric-wide APIC `configSnapshot` and `configRollbackP`']
      ]
    },
    troubleshooting: [
      {
        symptom: 'EPG-APP static path binding on Node 111 Eth1/10 shows fault F0467 (deploy-error / missing-target) and traffic drops on ingress',
        causes: [
          'The `EPG-APP` `fvRsDomAtt` links to `PHYS-DOM-PROD`, but the Access Policy chain on `Node 111` `Eth1/10` uses `AEP-VMWARE-ESX` (`VMM-DOM-VMWARE`), leaving `vlan-102` outside the port Domain/VLAN Pool.',
          'The VLAN pool `VP-PHYS-STATIC` (`101-120`) was accidentally edited to exclude `vlan-102`.'
        ],
        resolution: [
          'Inspect `moquery -c faultInst -f \'fault.Inst.code=="F0467"\'` to identify the exact missing domain or VLAN pool overlap.',
          'Bind the matching Domain (`VMM-DOM-VMWARE` or `PHYS-DOM-PROD`) to `EPG-APP` and verify `vlan-102` exists in the associated VLAN pool.'
        ]
      },
      {
        symptom: 'A leaf switch fails to program VMM VLANs onto Eth1/20 despite AEP-VMWARE-ESX and VMM-DOM-VMWARE being associated to EPG-APP',
        causes: [
          'Resolution Immediacy on `fvRsDomAtt` is set to `On-Demand`, and LLDP/CDP discovery between `VCENTER-ALPHA-01` ESXi vmnics and `Node 111/112` `Eth1/20` is disabled.',
          'Dynamic VLAN pool `VP-VMM-DYN` (`1100-1199`) is exhausted or not linked to `VMM-DOM-VMWARE`.'
        ],
        resolution: [
          'Enable LLDP/CDP on `IPG-VPC-ESX-LACP` so the leaf detects the ESXi host, or switch Resolution Immediacy to `Immediate` / `Pre-Provision` during staging.',
          'Check `show vlan extended` on `Node 111` to verify the dynamic VMM VLAN is allocated and active on the vPC.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Tracing an APIC MIT Policy Change from JSON Intent to Leaf Concrete actrlRule',
      objectives: [
        'Explore the APIC MIT hierarchy using `moquery` for `fvTenant`, `fvAEPg`, and `fvRsPathAtt`.',
        'Verify how Deployment/Resolution Immediacy controls concrete VLAN and TCAM programming on `ALPHA-LEAF-101`.'
      ],
      steps: [
        'Run `moquery -d uni/tn-TEN-PRODUCTION/ap-AP-ERP-3TIER/epg-EPG-WEB -x query-target=children` to inspect relationship MOs.',
        'Temporarily remove `fvRsDomAtt` on a test EPG and observe the immediate APIC fault (`F0467` / `invalid-path`) raised in `faultInst`.',
        'Re-associate the Domain and confirm the fault clears automatically and concrete state appears on `Node 111`.'
      ]
    },
    interviewQA: [
      {
        q: 'What is the difference between the logical model (`uni`) and concrete model (`sys`) in Cisco ACI?',
        a: 'B1-B2: The logical model holds your high-level intent on the APIC, while the concrete model is the switch-level translation running on each leaf. Senior Detail: In `APIC-ALPHA-01`, `uni/tn-TEN-PRODUCTION` stores abstract `fvBD`, `fvAEPg`, and `vzBrCP` objects. When `EPG-WEB` is deployed to `Node 113`, APIC resolves those abstractions and pushes concrete objects (`l2BD`, `actrlRule`, `fvEpP`) via OpFlex to `policyelem` on `Node 113`, which populates hardware tables. Follow-up: Where should an engineer look when APIC says a policy is configured, yet traffic still drops? Compare the APIC logical MO with the leaf concrete state (`show zoning-rule`, `show vlan extended`, `moquery` on the leaf).',
        difficulty: 'Foundation'
      },
      {
        q: 'Explain Deployment Immediacy vs Resolution Immediacy in an EPG Domain Association (`fvRsDomAtt`).',
        a: 'B1-B2: Resolution Immediacy controls when policies download to the leaf switch, while Deployment Immediacy controls when they are programmed into the leaf hardware TCAM/ASIC. Senior Detail: With `Resolution = On-Demand` and `Deployment = On-Demand`, a leaf waits for LLDP/CDP neighbor adjacency (for VMM) and an active endpoint before allocating TCAM—saving hardware scale on dense `N9K-C93180YC-FX3` leaves. For bare-metal servers or L3Outs where silent hosts or ARP-less links exist, setting `Pre-Provision` / `Immediate` guarantees the VLAN and contract rules are programmed before the first packet arrives. Follow-up: What risk arises if every EPG uses `Pre-Provision` across a 40-leaf fabric? Unnecessary TCAM and VLAN exhaustion on leaves that never host those workloads.',
        difficulty: 'Intermediate'
      },
      {
        q: 'How does an engineer coming from Catalyst/NX-OS troubleshoot a "command" that seems applied in APIC GUI but produces no forwarding?',
        a: 'B1-B2: Unlike Catalyst CLI where syntax either applies or errors immediately, APIC accepts declarative objects even if a link to another profile is broken, flagging a fault instead. Senior Detail: Always inspect `faultInst` (`moquery -c faultInst`) first—most "silent failures" are unresolved `fvRs*` or `infraRs*` pointers (such as an EPG missing `fvRsDomAtt` or a VLAN ID outside `VP-PHYS-STATIC`). Next, verify the concrete model on the target leaf (`Node 111`) using `show vlan extended` and `show zoning-rule` to confirm `policyelem` actually materialized the rule in ASIC memory. Follow-up: What APIC CLI tool mirrors IOS `show running-config`? `show running-config` exists in APIC NX-OS-style CLI (`apic1#`), but `moquery` and REST JSON represent the authoritative MIT state.',
        difficulty: 'Senior'
      },
      {
        q: 'Why does ACI prohibit mixing imperative local switch writes with APIC declarative policy, and how do teams govern change control?',
        a: 'B1-B2: Local switch writes would desynchronize the switch ASIC from the APIC database, causing unpredictable overwrites during policy refreshes. Senior Detail: In ACI, `APIC-ALPHA-01/02/03` maintains an eventually consistent sharded database across the cluster; allowing direct CLI config on `Node 111` would break idempotent reconciliation and rollback (`configRollbackP`). Governance relies on APIC RBAC Security Domains, Change/Config Rollback snapshots, and GitOps pipelines (Terraform/Ansible pushing declarative JSON to `/api`). Follow-up: What is the one emergency exception? `acidiag` and `vsh_lc` read-only diagnostic commands during P1 troubleshooting—never persistent forwarding edits.',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Cisco APIC Basic Configuration Guide, Release 6.0(x)', url: REFS.apicBasicConfig60 },
      { label: 'Cisco APIC Fundamentals — ACI Policy Model', url: REFS.apicFundamentals60 }
    ]
  });

  // =========================================================================
  // 3. aci5d3-arch-leaf-spine-clos
  // =========================================================================
  addTopic(cisco, CAT, SUB_ARCH, {
    id: 'aci5d3-arch-leaf-spine-clos',
    title: 'ACI Leaf-Spine Clos Topology, Hardware Platform Roles & Non-Blocking Forwarding',
    level: 'Intermediate',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Architect EuroForge DC-ALPHA two-tier Clos fabric topology using N9K-C93180YC-FX3 access/border leaves and N9K-C9508/9332C spines, enforcing strict leaf-to-spine wiring rules and predictable oversubscription math.',
    tags: ['Clos Topology', 'Leaf-Spine', 'N9K-C93180YC-FX3', 'N9K-C9508', 'ECMP', 'Oversubscription'],
    overview: 'Every Cisco ACI fabric enforces a strict **two-stage Leaf-Spine Clos topology**: every leaf switch connects exclusively to every spine switch, and **leaves never connect directly to other leaves** (nor spines directly to other spines, or endpoints directly to spine ports). In EuroForge `DC-ALPHA` (`Pod 1`), `ALPHA-LEAF-101..104` (`Node 111..114`) and Border Leaves `ALPHA-BL-105/106` (`Node 115/116`) use `N9K-C93180YC-FX3` (`48x 1/10/25G` host ports + `6x 40/100G QSFP28` uplinks) wired to `ALPHA-SPINE-101/102` (`N9K-C9508` modular chassis or `N9K-C9332C` fixed spines). Every leaf-to-leaf flow crosses at most two hops (Ingress Leaf -> Spine -> Egress Leaf), delivering uniform microsecond latency and deterministic oversubscription.',
    keyConcepts: [
      { term: 'Strict Bipartite Clos Wiring Rules', detail: 'In ACI, servers, hypervisors (`VCENTER-ALPHA-01`), storage, firewalls (`FW-ALPHA-HA`), and WAN routers (`WAN-RTR-01/02`) attach strictly to **Leaf** switches (including specialized Border Leaves). Connecting a host to a spine or cabling two leaves directly together violates ACI discovery and causes link-protocol / loop errors (vPC uses the spine fabric instead of a physical inter-leaf peer-link!).' },
      { term: 'No Physical vPC Peer-Link Between ACI Leaves', detail: 'Unlike NX-OS Standalone vPC—which mandates a dedicated `2x100G` peer-link between leaf switches—ACI vPC pairs (`Node 111/112`) exchange control state over the fabric and route orphan/failover traffic over the spine layer via **Anycast VTEP** (`vPC TEP`), preserving pure Clos symmetry.' },
      { term: 'Leaf Hardware Role: N9K-C93180YC-FX3 CloudScale ASIC', detail: 'The `N9K-C93180YC-FX3` provides `3.6 Tbps` full-duplex switching, native `MACsec` capability on host/uplink ports, `1/10/25G` downlink flexibility, and `6x 100G` uplinks (`600 Gbps` total uplink bandwidth per leaf). With `48x 25G` host ports (`1200 Gbps`), full utilization yields a `2:1` oversubscription ratio; at `10G` server links (`480 Gbps`), it operates **line-rate non-blocking** (`0.8:1`).' },
      { term: 'Spine Hardware Role: N9K-C9508 vs Fixed N9K-C9332C / 9364C', detail: '`ALPHA-SPINE-101/102` acts as the high-speed VXLAN Transit & COOP Directory engine. Modular `N9K-C9508` chassis (`-EX`/`-FX`/`-GX` line cards + fabric modules) scale to hundreds of `100G/400G` ports and higher COOP endpoint table limits, whereas fixed `N9K-C9332C` (`32x 100G`) delivers compact, lower-power Clos transit for mid-sized pods like `DC-ALPHA`.' }
    ],
    architectureDetails: [
      {
        term: 'EuroForge DC-ALPHA Bipartite Leaf-Spine Clos Topology & Oversubscription',
        title: 'EuroForge DC-ALPHA Bipartite Leaf-Spine Clos Topology & Oversubscription',
        detail: 'DC-ALPHA Pod 1 Physical Clos Matrix (`2x 100G` per Leaf-to-Spine = `400G` active per Leaf):\n```\n      [ALPHA-SPINE-101 (N9K-C9508 / 9332C)]        [ALPHA-SPINE-102 (N9K-C9508 / 9332C)]\n         |      |      |      |      |    \\          /    |      |      |      |      |\n     +---+------+------+------+------+-----+--------+-----+------+------+------+------+---+\n     | 2x100G per spine to each leaf (ECMP active-active, NO inter-leaf cables!)         |\n[Leaf 111]  [Leaf 112]  [Leaf 113]  [Leaf 114]       [BL 115]            [BL 116]\n (FX3 vPC)   (FX3 vPC)   (FX3)       (FX3)            (Border Leaf)       (Border Leaf)\n     |           |           |           |                |                   |\n[ESXi / ERP DB]         [App / Web]               [FW-ALPHA-HA]       [WAN-RTR-01/02]\n```\n*Note: Even `APIC-ALPHA-01/02/03` dual-home to Leaf 111/112/113 downlinks (`10G/25G`)—never to Spine ports.*'
      },
      {
        term: 'Hardware Generation Compatibility & ASIC Scale Boundaries',
        title: 'Hardware Generation Compatibility & ASIC Scale Boundaries',
        detail: 'First-generation Nexus 9000 (`-E` / Alpine) leaves lacked CloudScale `iVXLAN` telemetry and hardware `ESG`/PBR capabilities and reached EoS. EuroForge standardizes on **CloudScale EX/FX/FX2/FX3/GX** hardware (`N9K-C93180YC-FX3` leaves, `-GX`/`-FX` spine line cards) to guarantee hardware proxy forwarding, `MACsec` line-rate encryption, and APIC `6.0(x)` support.'
      },
      {
        term: 'Precondition & Operational Risk Warning',
        title: 'Precondition & Operational Risk Warning',
        detail: 'Preconditions: Verify the Cisco ACI Hardware Compatibility Matrix for APIC `6.0(x)`, ensure optical QSFP28 transceivers/AOCs match spine/leaf port FEC settings, and reserve dedicated `40G/100G` fabric uplink ports (`Eth1/49-54` on `N9K-C93180YC-FX3`). Operational Risk: Connecting two ACI leaves back-to-back or plugging a server into a spine uplink port breaks fabric LLDP topology validation and can trigger fabric-wide interface error-disabling or asymmetric blackholes.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: Before adding a new spine (`ALPHA-SPINE-103`) or replacing a fabric uplink optic on `Node 111`, place the affected leaf or spine into **Maintenance Mode** (`Graceful Insertion and Removal / GIR`) or drain uplink links via APIC Fabric Policies. If ECMP CRC errors or optical drops appear on a newly added spine link, decommission the node in APIC Fabric Membership or administratively shut the new spine port group to restore clean single/dual-spine forwarding immediately.'
      }
    ],
    cliConfigs: [
      {
        title: 'Verify Leaf-Spine Clos Adjacency, Hardware Models, and Uplink ECMP Health (Simulated evidence)',
        label: 'Verify Leaf-Spine Clos Adjacency, Hardware Models, and Uplink ECMP Health (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
! On APIC-ALPHA-01: inspect discovered nodes, roles, and hardware models
acidiag fnvread
moquery -c fabricNode -f 'fabric.Node.podId=="1"' | egrep "id|name|model|role"

! On ALPHA-LEAF-101 (Node 111): verify active 100G uplinks to SPINE-101 and SPINE-102
show lldp neighbors
show interface brief | grep Eth1/49-54`
      },
      {
        title: 'Inspect Spine Linecard & Fabric Module Health on N9K-C9508 (Simulated evidence)',
        label: 'Inspect Spine Linecard & Fabric Module Health on N9K-C9508 (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
! On ALPHA-SPINE-101 (N9K-C9508): check modules, fabric links, and COOP proxy readiness
show module
show environment power
show isis adjacency vrf overlay-1`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `acidiag fnvread` lists `Node 111..116` (`role: leaf`, `N9K-C93180YC-FX3`) and `Node 101/102` (`role: spine`, `N9K-C9508`/`N9K-C9332C`) all `active`; `Node 111` `show lldp neighbors` shows `Eth1/49-50` connected to `ALPHA-SPINE-101` and `Eth1/51-52` to `ALPHA-SPINE-102` with `IS-IS` `UP` across every uplink.',
    comparisonTable: {
      title: 'ACI Hardware Platform Comparison in EuroForge DC-ALPHA',
      headers: ['Hardware Role', 'Model Example', 'Primary Function in Clos', 'Key Architectural Boundary'],
      rows: [
        ['Access Leaf (Top-of-Rack)', 'N9K-C93180YC-FX3', '48x 1/10/25G server/APIC/ESXi attachment + 6x 100G spine uplinks', 'Hosts EPG TCAM enforcement, Anycast GW, local/remote VTEP'],
        ['Border Leaf', 'N9K-C93180YC-FX3 (BL Role)', 'L3Out WAN BGP (`WAN-RTR-01/02`) and Firewall (`FW-ALPHA-HA`) edge', 'Translates external VRFs/prefixes to ACI `sclass`/VNID'],
        ['Modular Spine', 'N9K-C9508 (EX/FX/GX LCs)', 'High-density 100G/400G VXLAN transit + high-scale COOP directory', 'Zero endpoint/host ports; connects only to leaves or IPN'],
        ['Fixed Spine', 'N9K-C9332C / N9K-C9364C', 'Compact 32x/64x 100G non-modular Clos transit + COOP proxy', 'Lower rack/power footprint; fixed port density per pod']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Newly cabled ALPHA-LEAF-104 (Node 114) uplink Eth1/49 remains down/suspended after connecting to another leaf port by mistake',
        causes: [
          'A patch technician cabled `Node 114` `Eth1/49` directly to `Node 113` `Eth1/49` instead of `ALPHA-SPINE-101`.',
          'ACI fabric discovery rejects leaf-to-leaf uplink cabling because fabric ports only form IS-IS/LLDP infra adjacencies with spine nodes.'
        ],
        resolution: [
          'Inspect `show lldp neighbors` on `Node 114` to verify the remote System Name (`ALPHA-LEAF-103` instead of `ALPHA-SPINE-101`).',
          'Re-patch `Node 114` `Eth1/49-52` strictly to `ALPHA-SPINE-101` and `ALPHA-SPINE-102` fabric ports and confirm `show isis adjacency vrf overlay-1` transitions to `UP`.'
        ]
      },
      {
        symptom: 'East-west storage replication between Node 111 and Node 114 experiences asymmetric micro-drops during 100G link maintenance on SPINE-101',
        causes: [
          'Only one `100G` uplink was cabled from `Node 111` to `ALPHA-SPINE-101` and one to `ALPHA-SPINE-102` (instead of `2x100G` per spine), leaving `100G` total uplink during spine maintenance.',
          'Bursting `25G` host ports (`48x25G` aggregate) exceeded the degraded `100G` spine path and triggered tail drops on `fabric` egress queues.'
        ],
        resolution: [
          'Check `show interface Eth1/49-54 counters errors` and queue drop counters on `Node 111` during traffic spikes.',
          'Provision symmetric `2x100G` uplinks per leaf to each spine (minimum `400G` active per leaf across 2 spines) to keep oversubscription bounded during single-link or single-spine maintenance.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Auditing EuroForge DC-ALPHA Clos Topology, Spine Symmetry & Oversubscription Ratios',
      objectives: [
        'Verify every leaf in `Pod 1` (`Node 111..116`) maintains symmetric uplinks to `ALPHA-SPINE-101` and `ALPHA-SPINE-102`.',
        'Calculate host-to-fabric oversubscription ratios for `N9K-C93180YC-FX3` under `10G` vs `25G` server builds.'
      ],
      steps: [
        'Run `acidiag fnvread` on `APIC-ALPHA-01` and confirm all leaf and spine serial numbers, models, and `active` states.',
        'Execute `show lldp neighbors` on `Node 111` and `Node 115` to validate zero leaf-to-leaf links and symmetric spine cabling.',
        'Verify ECMP path count in `show ip route vrf overlay-1` on `Node 111` toward `Node 114` TEP.'
      ]
    },
    interviewQA: [
      {
        q: 'Why does Cisco ACI forbid leaf-to-leaf cabling and endpoint attachment on spine switches?',
        a: 'B1-B2: ACI relies on a clean two-tier Clos architecture where leaves handle all endpoints and policies while spines act purely as high-speed transit and directory nodes. Senior Detail: Spine ASICs in ACI do not store EPG security `zoning-rule` TCAM entries or terminate Bridge Domain Anycast Gateways (`fvBD`), and fabric discovery enforces strict leaf-to-spine LLDP/IS-IS roles. Allowing leaf-to-leaf links would break ECMP symmetry and reintroduce STP-like pathing complexity, whereas ACI vPC operates without any physical inter-leaf peer-link. Follow-up: What connects to spines besides leaves? In Multi-Pod or Multi-Site, spines connect upward to the Inter-Pod Network (IPN) or Inter-Site Network (ISN) routers.',
        difficulty: 'Foundation'
      },
      {
        q: 'How does ACI implement vPC across ALPHA-LEAF-101 and ALPHA-LEAF-102 without a dedicated physical peer-link?',
        a: 'B1-B2: ACI vPC leaves synchronize state across the spine fabric using fabric-internal control channels instead of needing dedicated peer-link ports between adjacent leaves. Senior Detail: On `Node 111/112`, APIC configures an Explicit Protection Group (`vpcExplicitProtectionGr`) that creates a shared Anycast **vPC TEP** in `10.0.0.0/16` advertised via IS-IS through `ALPHA-SPINE-101/102`. Remote leaves encapsulate vPC-destined packets to that Anycast vPC TEP; if a member link fails on `Node 111`, traffic bounces via the spine to `Node 112` without sacrificing two `100G` front-panel ports for a peer-link. Follow-up: What if both uplinks from `Node 111` to all spines fail? `Node 111` becomes isolated and brings down its local vPC legs to prevent split-brain.',
        difficulty: 'Intermediate'
      },
      {
        q: 'Calculate the oversubscription ratio of an N9K-C93180YC-FX3 leaf in DC-ALPHA with 36 active 25G server ports and 4x100G spine uplinks, and explain when you would upgrade to 6x100G.',
        a: 'B1-B2: With 36 ports at 25G (900 Gbps) sharing 4x100G uplinks (400 Gbps), the oversubscription ratio is 2.25:1, which drops to 1.5:1 if all 6x100G uplinks are used. Senior Detail: For standard enterprise `EPG-WEB`/`EPG-APP` VMs where peak east-west bursts remain well below 25G sustained per host, `2.25:1` (`2x100G` to `SPINE-101` + `2x100G` to `SPINE-102`) is resilient because losing one spine leaves `200G` active. However, for `EPG-DB` NVMe/vSAN storage nodes or heavy AI/replication racks, architects wire all `6x100G` (`3x100G` per spine) or deploy `N9K-C9336C-FX2` / `GX` leaves with `100G/400G` uplinks to maintain `<= 1.5:1` under N+1 spine survival. Follow-up: Does intra-leaf traffic between two ports on `Node 111` consume spine uplink bandwidth? No, local switching and local routing occur inside `Node 111` ASIC without traversing the spines.',
        difficulty: 'Senior'
      },
      {
        q: 'Compare choosing N9K-C9508 modular spines vs N9K-C9332C fixed spines for EuroForge DC-ALPHA Pod 1 growth over 5 years.',
        a: 'B1-B2: Fixed `N9K-C9332C` spines cost less and use less rack/power today, while modular `N9K-C9508` chassis protect long-term port growth and higher fabric scale. Senior Detail: With `32x 100G` ports on `N9K-C9332C` (and `2x100G` per leaf), a fixed spine tops out at roughly 14–16 leaves before reserving IPN/Multi-Pod uplinks. If EuroForge `DC-ALPHA` expands beyond 16 racks or adds `400G` GX leaves and large COOP endpoint tables, `N9K-C9508` modular spines allow mixing `-FX`/`-GX` line cards without re-architecting the spine layer. Conversely, in pods capped under 12 leaves, two `N9K-C9332C` spines deliver identical non-blocking transit at a fraction of the power and CapEx. Follow-up: Can you mix a modular and fixed spine in the same pod? Technically possible if hardware generations match, but operationally discouraged due to uneven line-card/scale behavior.',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Cisco Nexus 9300-FX3 Series Switches Datasheet', url: REFS.n9kFx3Ds },
      { label: 'Cisco ACI Design & Hardware Architecture White Paper', url: REFS.aciDesignWp }
    ]
  });

  // =========================================================================
  // 4. aci5d3-arch-fabric-discovery-llp
  // =========================================================================
  addTopic(cisco, CAT, SUB_ARCH, {
    id: 'aci5d3-arch-fabric-discovery-llp',
    title: 'Automatic ACI Fabric Discovery (LLDP, DHCPv4 Infra VLAN 3967, TEP Assignment & Registration)',
    level: 'Intermediate',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Walk through the exact step-by-step ACI fabric bring-up sequence in DC-ALPHA: APIC cluster bootstrap, LLDP link discovery, DHCPv4 TEP lease over Infra VLAN 3967, and manual vs automated Node ID registration.',
    tags: ['Fabric Discovery', 'LLDP', 'DHCP', 'Infra VLAN 3967', 'TEP Assignment', 'acidiag fnvread'],
    overview: 'Unlike standalone Nexus switches configured individually over console ports, an ACI fabric auto-discovers and bootstraps itself in a deterministic outward wave starting from `APIC-ALPHA-01/02/03`. During initial APIC setup, the engineer defines the **Fabric Name**, **Infra VLAN (`3967`)**, **TEP Pool (`10.0.0.0/16`)**, and **GIPo (`225.0.0.0/15`)**. Once `APIC-ALPHA-01` boots, it sends **LLDP** with ACI fabric TLVs over its dual-homed `25G/10G` interfaces to `ALPHA-LEAF-101/102`. Each switch learns its topology role, issues **DHCPv4** requests inside **Infra VLAN `3967`** to obtain a `/32` TEP address from `APIC-ALPHA-01`, and awaits explicit Node ID registration in Fabric Membership.',
    keyConcepts: [
      { term: 'Step 1 — APIC Bootstrap & Infra VLAN 3967 Selection', detail: 'During APIC setup (`setup.sh`), the Infra VLAN (`3967` in EuroForge `DC-ALPHA`) must be non-overlapping with any production/VMM/L3Out VLAN (`101-120`, `1100-1199`, `3901-3910`). Infra VLAN `3967` carries internal APIC-to-leaf DHCP, OpFlex, and VMM control-plane communication and cannot be changed non-disruptively after cluster formation.' },
      { term: 'Step 2 — LLDP Fabric TLV Propagation Wave', detail: 'Direct-connected leaves (`Node 111/112`) detect `APIC-ALPHA-01` via ACI-specific LLDP Organizationally Specific TLVs (`fabric-id`, `infra-vlan`). Once registered, `Node 111/112` begin sending ACI LLDP TLVs up their `100G` fabric ports to `ALPHA-SPINE-101/102`, which then propagate LLDP downward to `Node 113..116`.' },
      { term: 'Step 3 — DHCPv4 TEP Allocation & Certificate Identity', detail: 'Each unconfigured switch sends a DHCPv4 Discover inside `Infra VLAN 3967` (`relay` assisted across registered leaves/spines using `dhcp_relay`). `APIC-ALPHA-01` acts as the authoritative DHCP server for `10.0.0.0/16`, assigning a persistent `/32` TEP IP mapped to the switch chassis **Serial Number** and hardware-burned **Cisco Trust Anchor (SUDI/TPM) certificate**.' },
      { term: 'Step 4 — Fabric Membership Registration & Policy Sync', detail: 'Discovery pauses safely in `discovering` state until an administrator registers the discovered Serial Number with a **Pod ID** (`Pod 1`), **Node ID** (`111..116`, `101/102`), and **Node Name** (`ALPHA-LEAF-101`). Once registered, APIC switches the node to `active`, assigns its final Pod/Node TEP, downloads bootflash/policy image state if matched, and starts IS-IS/COOP.' }
    ],
    architectureDetails: [
      {
        term: 'ACI Fabric Discovery Sequence (Wave Propagation from APIC-ALPHA-01)',
        title: 'ACI Fabric Discovery Sequence (Wave Propagation from APIC-ALPHA-01)',
        detail: 'Step-by-Step Discovery Wave in EuroForge `DC-ALPHA`:\n```\n1. [APIC-ALPHA-01] ---(LLDP TLV: Infra VLAN 3967)---> [ALPHA-LEAF-101 (Serial FDO...)]\n2. [ALPHA-LEAF-101] --(DHCP Discover in VLAN 3967)--> [APIC-ALPHA-01 DHCP Server]\n3. Admin registers Serial -> Pod 1, Node 111, Name ALPHA-LEAF-101 (Assigned TEP 10.0.x.x)\n4. [ALPHA-LEAF-101] --(LLDP + DHCP Relay)-----------> [ALPHA-SPINE-101/102] (Register Node 101/102)\n5. [ALPHA-SPINE-101] --(LLDP + DHCP Relay)----------> [Node 113..116] -> Register -> Active Clos\n6. [APIC-ALPHA-02/03] join Cluster Quorum (3/3) via Infra VLAN 3967 over Leaf 112/113\n```'
      },
      {
        term: 'Switch Boot Mode Verification & Clean Wipe Requirement',
        title: 'Switch Boot Mode Verification & Clean Wipe Requirement',
        detail: 'Switches arriving from factory or converted from NX-OS Standalone only participate in ACI discovery if running an **ACI-mode image** (`aci-n9000-dk9...`) with clean configuration (`setup-clean-config.sh` on switch). A switch retaining a stale NX-OS `startup-config` or old fabric `infra-vlan` will silently ignore `APIC-ALPHA-01` LLDP TLVs.'
      },
      {
        term: 'Precondition & Operational Risk Warning',
        title: 'Precondition & Operational Risk Warning',
        detail: 'Preconditions: Confirm `Infra VLAN 3967` is absent from all legacy Catalyst/Nexus trunks, verify `APIC-ALPHA-01` CIMC/OOB (`10.250.0.11/24`), and ensure `APIC-ALPHA-01/02/03` run identical APIC software versions before cluster formation. Operational Risk: Registering an incorrect TEP pool (`10.0.0.0/16` overlapping corporate routing) or colliding `Infra VLAN 3967` on an external trunk requires a complete fabric wipe (`acidiag touch clean` / APIC re-bootstrap) to change!'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: If a newly cabled leaf (`Node 114`) is accidentally registered with the wrong `Node ID` or wrong `Pod ID` during commissioning, decommission and **Remove From Controller** under Fabric -> Inventory -> Fabric Membership (with `Decommission` first to wipe local switch state cleanly), wait for `acidiag fnvread` to clear the serial entry, and re-register with the verified `Pod 1` / `Node 114` assignment.'
      }
    ],
    cliConfigs: [
      {
        title: 'Verify Fabric Discovery, DHCP Leases, and Cluster Quorum on APIC-ALPHA-01 (Simulated evidence)',
        label: 'Verify Fabric Discovery, DHCP Leases, and Cluster Quorum on APIC-ALPHA-01 (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
! Check APIC cluster quorum (must be 3/3 fully-fit) and discovered switch nodes
acidiag avread
acidiag fnvread

! Inspect Fabric Node Registration objects in MIT
moquery -c fabricNodeIdentP
moquery -c dhcpLease -f 'dhcp.Lease.ip*"10.0."' `
      },
      {
        title: 'Inspect LLDP Infra Discovery & Switch Clean-State Diagnostics on Leaf (Simulated evidence)',
        label: 'Inspect LLDP Infra Discovery & Switch Clean-State Diagnostics on Leaf (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
! On Leaf console during discovery troubleshooting
show lldp neighbors interface eth1/1
cat /mit/sys/ctx-[vrf-overlay-1]/summary
acidiag verifyapic`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `acidiag avread` reports all 3 APICs (`1`, `2`, `3`) in `active` / `fully-fit` quorum; `acidiag fnvread` shows `Node 101/102` and `Node 111..116` with assigned `10.0.x.x/32` TEPs and `active` status; `dhcpLease` confirms valid leases inside `10.0.0.0/16` on Infra VLAN `3967`.',
    comparisonTable: {
      title: 'Fabric Discovery Sequence & Ownership Across ACI Components',
      headers: ['Discovery Phase', 'Protocol / Mechanism', 'Responsible Component', 'Failure Indicator'],
      rows: [
        ['1. APIC Init', 'Bootstrap script (`Infra VLAN 3967`, `10.0.0.0/16`)', 'APIC-ALPHA-01', 'Cluster mismatch / `avread` not `fully-fit`'],
        ['2. Neighbor Sense', 'LLDP Organizationally Specific Fabric TLVs', 'Leaf -> Spine -> Leaf', 'Missing LLDP adjacency or wrong OS mode (NX-OS vs ACI)'],
        ['3. TEP Lease', 'DHCPv4 Discover/Offer inside VLAN 3967', 'APIC DHCP + Spine/Leaf Relay', 'Node stuck in `unknown` / no `dhcpLease`'],
        ['4. Registration', 'Serial -> Pod/Node ID binding (`fabricNodeIdentP`)', 'Admin / Auto-Node-ID policy', 'Node stays `discovered` instead of `active`'],
        ['5. Cluster Quorum', 'Infra VLAN 3967 AV/Appliance discovery', 'APIC-ALPHA-02 & 03', 'Appliance fails to join cluster (`data-layer` divergence)']
      ]
    },
    troubleshooting: [
      {
        symptom: 'ALPHA-LEAF-103 (Node 113) appears in APIC Fabric Membership as "undiscovered" or never appears after cabling Eth1/49-50 to ALPHA-SPINE-101',
        causes: [
          '`ALPHA-SPINE-101` has not yet been registered (`active`) in Fabric Membership, preventing LLDP fabric TLVs and DHCP relay from reaching `Node 113`.',
          '`Node 113` booted an NX-OS Standalone image instead of an ACI-mode image, or retains stale `infra-vlan` config from a previous lab.'
        ],
        resolution: [
          'Confirm `ALPHA-SPINE-101` is `active` in `acidiag fnvread` before expecting downstream leaves to register.',
          'Console into `Node 113`, verify `show version` shows ACI mode (`aci-n9000-dk9`), and run `setup-clean-config.sh` + `reload` if stale fabric state exists.'
        ]
      },
      {
        symptom: 'APIC-ALPHA-02 fails to join APIC-ALPHA-01 cluster quorum (`acidiag avread` shows 1/3 fit)',
        causes: [
          '`APIC-ALPHA-02` was bootstrapped with a mismatched `Fabric Name`, `Infra VLAN` (e.g., `3966` instead of `3967`), or `Cluster Size` (`1` vs `3`).',
          'The leaf ports connecting `APIC-ALPHA-02` are not yet active/registered, or only one physical link is up without LACP/active-backup.'
        ],
        resolution: [
          'Verify `APIC-ALPHA-02` sits on an already `active` leaf (`Node 112`) and run `acidiag verifyapic` on `APIC-ALPHA-02`.',
          'If bootstrap parameters (`Fabric Name`, `Infra VLAN 3967`, `TEP Pool 10.0.0.0/16`) differ, wipe `APIC-ALPHA-02` (`acidiag touch clean` + `reboot`) and re-enter identical cluster parameters.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Tracing LLDP & DHCPv4 Infra VLAN 3967 Discovery During Leaf Registration',
      objectives: [
        'Inspect `acidiag avread` and `acidiag fnvread` outputs to map Serial Numbers to Node IDs and TEP `/32` addresses.',
        'Trace the dependency order: `APIC-ALPHA-01` -> Leaf `111` -> Spine `101` -> Leaf `113` -> `APIC-ALPHA-02/03`.'
      ],
      steps: [
        'Run `acidiag avread` on `APIC-ALPHA-01` and verify `APIC ID 1, 2, 3` health states.',
        'Query `moquery -c fabricNodeIdentP` and `moquery -c dhcpLease` to match each EuroForge Node ID (`101..116`) to its `10.0.0.0/16` TEP.',
        'Simulate a stale-node replacement by examining the decommission -> wipe -> re-register workflow.'
      ]
    },
    interviewQA: [
      {
        q: 'Why can you not change the ACI Infra VLAN (3967) or TEP Pool (10.0.0.0/16) on a live production fabric without an outage?',
        a: 'B1-B2: The Infra VLAN and TEP pool are baked into the foundational APIC cluster bootstrap and every switch overlay interface, so changing them requires rebuilding the fabric. Senior Detail: In EuroForge `DC-ALPHA`, Infra VLAN `3967` binds APIC cluster communication (`AV`), DHCP TEP assignment, OpFlex channels, and VMM control links, while `10.0.0.0/16` addresses `overlay-1` IS-IS loopbacks and VTEPs across `Node 101..116`. Because these parameters live in bootstrap config rather than dynamic policy, colliding with a campus `10.0.0.0/16` or external `VLAN 3967` demands a full fabric wipe (`acidiag touch clean`). Follow-up: How do you avoid TEP collisions in Multi-Pod or Multi-Site? Assign unique non-overlapping TEP pools per Pod (`10.0.0.0/16` in `Pod 1`, `10.1.0.0/16` in `Pod 2`, `10.2.0.0/16` in `DR-GAMMA`).',
        difficulty: 'Foundation'
      },
      {
        q: 'In what exact physical order does ACI discover switches if APIC-ALPHA-01 connects only to ALPHA-LEAF-101?',
        a: 'B1-B2: Discovery spreads outward hop-by-hop: APIC discovers Leaf 101 first, then Leaf 101 discovers the Spines, and the Spines discover the remaining Leaves. Senior Detail: Until `ALPHA-LEAF-101` (`Node 111`) receives its `10.0.0.0/16` DHCP lease and is manually registered in Fabric Membership, it will not relay DHCP or advertise ACI LLDP fabric TLVs toward `ALPHA-SPINE-101/102`. Only after `Node 101/102` become `active` do `Node 112..116` appear for registration. Follow-up: Why must `APIC-ALPHA-02` and `03` connect to different leaves (`Node 112` and `Node 113`)? To prevent a single leaf failure or reload from isolating two APIC nodes and breaking 2-of-3 cluster quorum.',
        difficulty: 'Intermediate'
      },
      {
        q: 'What role do hardware TPM/SUDI certificates play during ACI switch registration, and what fails if system time or certificates mismatch?',
        a: 'B1-B2: Switches authenticate to the APIC using factory-burned hardware certificates so rogue devices cannot join the fabric. Senior Detail: Every Cisco Nexus 9000 switch presents its chassis serial and SUDI X.509 certificate during DHCP/SSL onboarding. If `APIC-ALPHA-01` runs an outdated firmware lacking newer Cisco root CA certificates, or if NTP/clock skew exceeds certificate validity windows on newly manufactured `FX3` hardware, registration stalls with certificate verification faults. Follow-up: What APIC command checks cluster/node identity health? `acidiag avread` for APICs and `acidiag fnvread` / `moquery -c fabricNodeIdentP` for switches.',
        difficulty: 'Senior'
      },
      {
        q: 'An enterprise network engineer proposes reusing VLAN 3967 on an external Catalyst 9500 trunk connected to ALPHA-BL-105 for an L3Out SVI. Reject this and explain the consequence.',
        a: 'B1-B2: Reusing the ACI Infra VLAN on external ports creates severe risk of internal control-plane leakage and fabric instability, so it must be rejected. Senior Detail: `VLAN 3967` is reserved internally across the entire `DC-ALPHA` fabric (`overlay-1`, APIC-to-leaf OpFlex, and VMM infra); APIC blocks user EPG/L3Out static bindings using the Infra VLAN (`fault` / validation failure), except in specialized `Infra L3Out` (Golf/Multi-Pod) contexts where APIC explicitly controls it. On `ALPHA-BL-105/106`, L3Out WAN links must use EuroForge designated `VP-L3OUT-STATIC` (`vlan 3901-3910`). Follow-up: What if an existing production switch network already uses VLAN `3967` before ACI deployment? Pick an unused reserved VLAN (e.g., `3999` or `4093` per platform rules) during Day-0 APIC setup.',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Cisco APIC Getting Started Guide — Fabric Discovery & Setup, Release 6.0(x)', url: REFS.apicGettingStarted60 },
      { label: 'Cisco ACI Troubleshooting Guide — Fabric Discovery & Initialization, Release 6.0(x)', url: REFS.aciTroubleshoot60 }
    ]
  });

  // =========================================================================
  // 5. aci5d3-arch-infra-addressing-teps
  // =========================================================================
  addTopic(cisco, CAT, SUB_ARCH, {
    id: 'aci5d3-arch-infra-addressing-teps',
    title: 'Fabric Infrastructure Addressing, TEP Pools (10.0.0.0/16), Anycast VTEPs & GIPo Multicast Overlay',
    level: 'Intermediate',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Analyze ACI overlay-1 infrastructure addressing in EuroForge DC-ALPHA/DC-BETA/DR-GAMMA, covering PTEP vs vPC Anycast VTEP vs Spine Proxy Anycast VTEP and GIPo multicast trees for BUM forwarding.',
    tags: ['TEP Pool', 'Anycast VTEP', 'GIPo', 'overlay-1', 'BUM Traffic', 'vPC TEP'],
    overview: 'Every packet traversing the internal Cisco ACI leaf-spine fabric travels inside an **iVXLAN tunnel** over the internal underlay VRF **`overlay-1`**. To route those tunnels without touching tenant IP spaces, APIC carves addresses out of the Pod **TEP Pool** (`10.0.0.0/16` in `DC-ALPHA` Pod 1, `10.1.0.0/16` in `DC-BETA` Pod 2, `10.2.0.0/16` in `DR-GAMMA`). Rather than using a single IP per switch, ACI relies on **multiple specialized VTEPs**—Physical TEP (**PTEP**), **vPC Anycast VTEP**, and **Spine Proxy Anycast VTEP**—paired with **Group IP Outer (GIPo)** multicast trees (`225.0.0.0/15`) inside `overlay-1` to replicate Bridge Domain Broadcast, Unknown Unicast, and Multicast (BUM) frames efficiently.',
    keyConcepts: [
      { term: 'Physical TEP (PTEP) vs Pod TEP Pool Sizing', detail: 'Each leaf and spine receives a unique `/32` **Physical TEP (PTEP)** from `10.0.0.0/16` (e.g., `10.0.x.x/32`) inside `overlay-1` for IS-IS routing, single-homed endpoint encapsulation, and APIC cluster reachability. Cisco requires at least a `/22` (recommended `/16`) TEP pool per pod so APICs, leaves, vPC pairs, and future Multi-Pod/service TEPs never exhaust addresses.' },
      { term: 'vPC Anycast VTEP for Dual-Homed Servers', detail: 'When `ALPHA-LEAF-101` (`Node 111`) and `ALPHA-LEAF-102` (`Node 112`) form a vPC domain for `ERP DB` or `VCENTER-ALPHA-01` ESXi hosts, APIC allocates a **shared Anycast vPC VTEP** programmed identically on both leaves. Remote leaves learn dual-homed MAC/IPs behind that single vPC VTEP, allowing spine ECMP load-balancing across both leaves without stale MAC flapping.' },
      { term: 'Spine Proxy Anycast VTEP (Unknown Unicast Hardware Proxy)', detail: 'All spines (`ALPHA-SPINE-101/102`) share a common **Spine Proxy Anycast VTEP** (one for IPv4, one for IPv6, and one for MAC—e.g., `10.0.0.32/32` style fabric proxy address). When `BD-WEB-101` sets `unk-ucast = proxy` (EuroForge default), an ingress leaf lacking a destination host sends the frame to the Spine Proxy Anycast VTEP; the spine looks up the true egress leaf in COOP and re-encapsulates directly to it.' },
      { term: 'GIPo Multicast Trees (225.0.0.0/15) for BUM Forwarding', detail: 'Each Bridge Domain (`BD-WEB-101`, `BD-APP-102`) is assigned a **Group IP Outer (GIPo)** multicast group from `225.0.0.0/15` inside `overlay-1` (independent of tenant IP multicast!). Using **FTag** (Forwarding Tag) multi-destination trees rooted on the spines, ACI replicates ARP/BUM frames only to leaves participating in that BD—or forwards via unicast when `arp-flood=off` and Hardware Proxy are enabled.' }
    ],
    architectureDetails: [
      {
        term: 'EuroForge overlay-1 TEP & GIPo Address Architecture',
        title: 'EuroForge overlay-1 TEP & GIPo Address Architecture',
        detail: 'VTEP & Multicast Encapsulation Model in `DC-ALPHA` (`Pod 1`, `10.0.0.0/16`):\n```\n  PTEP (Node 111): 10.0.16.64/32  <-- Single-homed hosts & management\n  PTEP (Node 112): 10.0.16.65/32\n  vPC VTEP (111+112): 10.0.16.66/32 <-- Dual-homed ESXi / ERP DB (Active-Active ECMP)\n  Spine Proxy Anycast VTEP: 10.0.0.32/32 <-- Unknown Unicast Hardware Proxy (COOP lookup)\n  BD-WEB-101 GIPo: 225.0.x.x <-- FTag Multi-destination BUM Tree in overlay-1\n```\n*All TEP and GIPo addresses live strictly inside VRF `overlay-1` and never appear in `VRF-PROD` or `VRF-DEV`.*'
      },
      {
        term: 'Why Non-Overlapping TEP Pools Are Mandatory Across Pods & Sites',
        title: 'Why Non-Overlapping TEP Pools Are Mandatory Across Pods & Sites',
        detail: 'In EuroForge Multi-Pod (`DC-ALPHA` Pod 1 `10.0.0.0/16`, `DC-BETA` Pod 2 `10.1.0.0/16`) and Multi-Site (`DR-GAMMA` Site 3 `10.2.0.0/16`), leaves in Pod 1 encapsulate directly to Pod 2 TEPs across the IPN (or BGW TEPs across ISN). If `DC-ALPHA` and `DC-BETA` reused `10.0.0.0/16`, inter-pod VXLAN routing would fail immediately. Furthermore, TEP pools must never overlap any external WAN subnet advertised into `overlay-1` or OOB (`10.250.0.0/24`).'
      },
      {
        term: 'Precondition & Operational Risk Warning',
        title: 'Precondition & Operational Risk Warning',
        detail: 'Preconditions: Reserve `10.0.0.0/16` (`DC-ALPHA`), `10.1.0.0/16` (`DC-BETA`), and `10.2.0.0/16` (`DR-GAMMA`) cleanly in enterprise IPAM, and verify `225.0.0.0/15` GIPo multicast routing/PIM BiDir is permitted across IPN routers if Multi-Pod is used. Operational Risk: Exhausting a small `/23` TEP pool during leaf/Multi-Pod expansion blocks onboarding of new switches and vPC pairs, while accidentally leaking `10.0.0.0/16` into `L3OUT-WAN-BGP` (`WAN-RTR-01/02`) risks colliding with corporate RFC 1918 addressing.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: Never attempt in-place TEP pool modification on an active pod. Before enabling Multi-Pod (`Pod 2` `10.1.0.0/16`) or changing `BD-WEB-101` BUM mode (`arp-flood` / `unk-ucast`), record `show ip route vrf overlay-1` and `moquery -c fvBD` state. If GIPo BUM replication issues surface after switching a BD from `proxy` to `flood`, revert `unkMacUcastAct` back to `proxy` and `arpFlood` to `no` on `BD-WEB-101` via APIC to stop FTag multicast flooding immediately.'
      }
    ],
    cliConfigs: [
      {
        title: 'Inspect Physical TEP, vPC Anycast VTEP, and Spine Proxy VTEP in overlay-1 (Simulated evidence)',
        label: 'Inspect Physical TEP, vPC Anycast VTEP, and Spine Proxy VTEP in overlay-1 (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
! On ALPHA-LEAF-101 (Node 111): verify overlay-1 interfaces and VTEP roles
show ip interface brief vrf overlay-1
show vpc brief
show ip route vrf overlay-1`
      },
      {
        title: 'Inspect Bridge Domain GIPo Multicast Group & FTag Tree State (Simulated evidence)',
        label: 'Inspect Bridge Domain GIPo Multicast Group & FTag Tree State (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
! On ALPHA-LEAF-101 (Node 111): inspect BD-WEB-101 GIPo address and FTag state
show system internal epm vlan all
moquery -c l2BD -f 'l2.BD.name*"BD-WEB-101"' | egrep "bcastP|fabEncap|unkMacUcastAct"
show isis dteps vrf overlay-1`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show ip interface brief vrf overlay-1` on `Node 111` displays its `10.0.x.x/32` PTEP and shared vPC Anycast VTEP; `show isis dteps vrf overlay-1` lists all reachable `Pod 1` leaf PTEPs, vPC TEPs, and the Spine Proxy Anycast VTEP; `l2BD` confirms a `225.0.x.x` `bcastP` GIPo multicast address for `BD-WEB-101`.',
    comparisonTable: {
      title: 'Cisco ACI VTEP Types & Addressing Scopes in overlay-1',
      headers: ['VTEP / Address Type', 'Assigned Scope', 'Shared Across Nodes?', 'Primary Forwarding Purpose'],
      rows: [
        ['Physical TEP (PTEP)', 'Per Leaf / Spine (`10.0.0.0/16`)', 'No (Unique `/32` per switch)', 'Single-homed endpoint encap, IS-IS underlay, APIC control'],
        ['vPC Anycast VTEP', 'Per vPC Explicit Protection Group', 'Yes (Shared by 2 paired leaves)', 'Active-active dual-homed server encap without MAC moves'],
        ['Spine Proxy Anycast VTEP', 'Fabric/Pod Spine Proxy (`v4/v6/MAC`)', 'Yes (Shared by all Pod spines)', 'Targets COOP lookup for Unknown Unicast (`unk-ucast=proxy`)'],
        ['GIPo Multicast (`225.0.0.0/15`)', 'Per Bridge Domain (`l2BD.bcastP`)', 'Pod-wide FTag multicast tree', 'Replicates ARP/Broadcast/Multicast across interested leaves']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Dual-homed ESXi host on Node 111/112 vPC experiences intermittent packet loss and remote leaves log constant endpoint moves between PTEPs',
        causes: [
          'The vPC Explicit Protection Group (`Node 111 + 112`) is missing or misconfigured, causing `Node 111` and `Node 112` to advertise the ESXi MAC/IP behind their individual PTEPs instead of the shared vPC Anycast VTEP.',
          'LACP on `IPG-VPC-ESX-LACP` failed to negotiate with the ESXi distributed switch, leaving two active unbundled links.'
        ],
        resolution: [
          'Verify `show vpc brief` on `Node 111` and `Node 112` shows peer status `ok` and a common vPC Anycast VTEP in `show isis dteps vrf overlay-1`.',
          'Confirm `IPG-VPC-ESX-LACP` matches the ESXi port-group teaming mode (`LACP Active` vs `mac-pinning`) and check `show endpoint mac <esxi-mac>` shows the vPC TEP.'
        ]
      },
      {
        symptom: 'Silent hosts in BD-WEB-101 fail ARP resolution when arp-flood=off and Hardware Proxy is enabled',
        causes: [
          'ARP suppression + `unk-ucast=proxy` relies on Spine COOP knowing the silent host IP; if a passive/silent standby appliance has never sent a gratuitous ARP or packet, COOP has no entry to reply or forward to.',
          'The Spine Proxy Anycast VTEP is unreachable from the ingress leaf due to an IS-IS adjacency drop on spine uplinks.'
        ],
        resolution: [
          'Verify `show isis dteps vrf overlay-1` on `Node 111` includes the Spine Proxy Anycast VTEP (`type: SPINE-PROXY`).',
          'For truly silent/unidirectional appliances that fail to register via ARP/GARP, enable `arp-flood` selectively on that dedicated BD or configure static endpoint bindings (`fvStCEp`).'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Mapping PTEPs, vPC Anycast VTEPs, Spine Proxy VTEPs & BD GIPo Groups in DC-ALPHA',
      objectives: [
        'Distinguish PTEP, vPC Anycast VTEP, and Spine Proxy VTEP entries in `show isis dteps vrf overlay-1`.',
        'Verify how `BD-WEB-101` (`unk-ucast=proxy`, `arp-flood=off`) behaves differently from a flooded BD (`225.0.0.0/15` GIPo).'
      ],
      steps: [
        'Run `show ip interface brief vrf overlay-1` on `Node 111` and `Node 112` to identify matching vPC Anycast VTEP vs unique PTEPs.',
        'Inspect `show isis dteps vrf overlay-1` to locate every active TEP and the Spine Proxy VTEP in `Pod 1`.',
        'Check `moquery -c l2BD` on `Node 111` to record the `225.0.x.x` GIPo group assigned to `BD-WEB-101`.'
      ]
    },
    interviewQA: [
      {
        q: 'What are the three main VTEP types inside ACI overlay-1, and why does ACI need all three?',
        a: 'B1-B2: ACI uses a Physical TEP for each switch, a shared vPC Anycast VTEP for dual-homed pairs, and a Spine Proxy Anycast VTEP for unknown traffic lookups. Senior Detail: On `ALPHA-LEAF-101` (`Node 111`), single-homed endpoints use `Node 111` PTEP; dual-homed ESXi servers across `Node 111/112` use the shared vPC Anycast VTEP so spines ECMP across both leaves without MAC churn; and when `Node 113` lacks a destination MAC/IP in `BD-WEB-101`, it sends the frame to the Spine Proxy Anycast VTEP so `ALPHA-SPINE-101/102` perform a COOP lookup. Follow-up: Do tenant applications ever see these `10.0.0.0/16` addresses? No, they exist strictly in the outer iVXLAN header inside `overlay-1`.',
        difficulty: 'Foundation'
      },
      {
        q: 'How does GIPo multicast in ACI differ from tenant IP multicast (e.g., PIM/IGMP inside VRF-PROD)?',
        a: 'B1-B2: GIPo is an internal fabric transport multicast address (`225.0.0.0/15`) used inside `overlay-1` to replicate Bridge Domain broadcast/BUM traffic, completely separate from user multicast streams. Senior Detail: Even if `TEN-PRODUCTION` never runs PIM or multicast applications, every Bridge Domain (`BD-WEB-101`..`BD-ERP-104`) receives a GIPo address from `225.0.0.0/15` mapped onto spine-rooted FTag trees. If a tenant actually deploys multicast apps inside `VRF-PROD`, ACI uses separate tenant PIM/IGMP snooping policies that ride over the fabric. Follow-up: What changes in Multi-Pod for GIPo? The IPN routers connecting `Pod 1` and `Pod 2` must run PIM BiDir for `225.0.0.0/15` (or Ingress Replication in newer APIC releases).',
        difficulty: 'Intermediate'
      },
      {
        q: 'Why does Cisco recommend sizing the Pod TEP pool as a /16 (e.g., 10.0.0.0/16) rather than a /24 even for a 6-leaf pod like DC-ALPHA?',
        a: 'B1-B2: A `/24` can run out of addresses quickly because ACI consumes TEPs not only for switches, but also for APICs, vPC pairs, dynamic services, and Multi-Pod expansion. Senior Detail: Each APIC, leaf, spine, vPC domain, and spine proxy reserves `/32` addresses plus aligned allocation blocks inside `10.0.0.0/16`; Cisco documents `/22` as minimum and `/16` as standard because TEP pools cannot be expanded or renumbered non-disruptively once deployed. In EuroForge, assigning `10.0.0.0/16` (`Pod 1`), `10.1.0.0/16` (`Pod 2`), and `10.2.0.0/16` (`DR-GAMMA`) cleanly isolates all future growth. Follow-up: What if an enterprise already uses `10.0.0.0/8` everywhere on campus? Pick an unallocated RFC 1918 `/16` (such as `10.240.0.0/16` or `172.31.0.0/16`) before Day-0 APIC setup.',
        difficulty: 'Senior'
      },
      {
        q: 'Explain what happens in hardware if a Bridge Domain sets Unknown Unicast = Flood while keeping ARP Flooding = Off.',
        a: 'B1-B2: Unknown unicast frames will be replicated across the Bridge Domain GIPo multicast tree to every leaf hosting that BD, while ARP requests are still intercepted and resolved via COOP when possible. Senior Detail: In `BD-WEB-101`, EuroForge sets `unk-ucast = proxy` and `arp-flood = off` to suppress unnecessary BUM traffic across `DC-ALPHA`. Switching `unk-ucast` to `flood` bypasses the Spine Proxy Anycast VTEP (`10.0.0.32/32`) and sends unknown destination MACs over the `225.0.x.x` GIPo tree—useful temporarily for asymmetric L2 appliances or NLB clusters, at the cost of increased cross-fabric BUM replication. Follow-up: Why can `arp-flood = off` fail for silent virtual IPs? Because if the VIP never announces itself via GARP, COOP lacks its IP-to-VTEP mapping and drops the suppressed ARP unless `arp-flood` is enabled.',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Cisco APIC Layer 2 Networking Configuration Guide, Release 6.0(x)', url: REFS.apicL2Config60 },
      { label: 'Cisco ACI Forwarding White Paper — TEP & GIPo Mechanics', url: REFS.aciForwardingWp }
    ]
  });

  // =========================================================================
  // 6. aci5d3-arch-control-plane-isis-coop-bgp
  // =========================================================================
  addTopic(cisco, CAT, SUB_ARCH, {
    id: 'aci5d3-arch-control-plane-isis-coop-bgp',
    title: 'Fabric Control Plane: IS-IS Internal Underlay vs COOP Database vs MP-BGP Route Distribution',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Distinguish the three complementary ACI control-plane protocols in DC-ALPHA: IS-IS for overlay-1 TEP reachability, COOP for spine-hosted endpoint tracking, and MP-BGP for external L3Out prefix propagation.',
    tags: ['IS-IS', 'COOP', 'MP-BGP', 'EPM', 'overlay-1', 'Control Plane'],
    overview: 'Engineers migrating from NX-OS BGP EVPN fabrics often assume ACI uses BGP EVPN inside the pod—it does not (single-pod ACI uses **MP-BGP VPNv4/VPNv6** for external L3Out routes, reserving **EVPN** strictly for Multi-Pod/Multi-Site spine-to-spine or external BGW peering). Inside `DC-ALPHA` (`Pod 1`), ACI splits the fabric control plane into **three distinct protocols**: **IS-IS** (running exclusively in `overlay-1` to compute ECMP paths between leaf/spine TEPs and build GIPo FTag trees), **COOP (Council of Oracle Protocol)** (synchronizing every learned endpoint MAC/IP-to-VTEP mapping from leaves up to spine oracle databases), and **MP-BGP** (distributing external `L3OUT-WAN-BGP` prefixes from `ALPHA-BL-105/106` via Spine Route Reflectors to compute leaves).',
    keyConcepts: [
      { term: 'IS-IS Underlay (TEP Reachability & FTag Trees Only)', detail: 'ACI automatically enables **IS-IS** inside `overlay-1` on all leaf-spine fabric ports—zero manual IS-IS configuration is required or permitted. IS-IS *never* carries tenant subnets (`10.101.1.0/24`) or endpoint MACs; it exchanges only `10.0.0.0/16` VTEP `/32` reachability and computes **FTag** multicast trees for `225.0.0.0/15` GIPo groups.' },
      { term: 'EPM (Leaf) -> COOP (Spine) Endpoint Directory', detail: 'When `Node 113` learns a web server MAC/IP via ARP or data-plane traffic, its local **Endpoint Manager (EPM)** publishes a **COOP** message over TCP/SSL to `ALPHA-SPINE-101` and `ALPHA-SPINE-102`. The spines maintain the authoritative Pod-wide **COOP Database** mapping `(VRF/BD, MAC/IP) -> Leaf TEP` so leaves never need to learn every endpoint in the pod proactively.' },
      { term: 'Conversational Learning vs Full Fabric Table Scale', detail: 'Because spines hold the complete COOP directory, `ALPHA-LEAF-101` only caches remote endpoint entries (`xr` entries in `show endpoint`) for active conversations or hardware-cached flows, conserving leaf ASIC table capacity (`N9K-C93180YC-FX3`) while letting spines proxy unknown lookups.' },
      { term: 'MP-BGP (VPNv4/VPNv6) Route Reflectors on Spines for L3Outs', detail: 'When `ALPHA-BL-105/106` (`Node 115/116`) learn corporate WAN prefixes (`172.16.0.0/12`) from `WAN-RTR-01/02` (`AS 65500`) over `L3OUT-WAN-BGP`, Border Leaves redistribute them into ACI **MP-BGP** (`AS 65100`) and advertise them to **Spine Route Reflectors** (`ALPHA-SPINE-101/102`), which reflect them to compute leaves (`Node 111..114`) hosting `VRF-PROD`.' }
    ],
    architectureDetails: [
      {
        term: 'Three-Protocol Control-Plane Separation in EuroForge DC-ALPHA',
        title: 'Three-Protocol Control-Plane Separation in EuroForge DC-ALPHA',
        detail: 'ACI Control-Plane Responsibility Matrix:\n```\n+-------------------------------------------------------------------------------+\n| APIC-ALPHA-01/02/03 (Policy Intent Only — NOT in IS-IS / COOP / MP-BGP path!)   |\n+-------------------------------------------------------------------------------+\n         | (OpFlex policy push; BGP RR policy config only)\n         v\n[ALPHA-SPINE-101 / 102]\n  1. IS-IS (overlay-1): Advertises TEPs 10.0.0.0/16 & FTag trees\n  2. COOP Oracle DB:    Stores ALL Pod 1 Endpoint (MAC/IP -> Leaf TEP) mappings\n  3. MP-BGP RR (AS65100): Reflects external L3OUT-WAN-BGP prefixes to Leaves\n         ^                    ^                       ^\n         | IS-IS/COOP/BGP     |                       | eBGP AS 65500\n[ALPHA-LEAF-101..104]    [ALPHA-BL-105/106] <---> [WAN-RTR-01/02]\n  - EPM learns local EP    - Redistributes WAN routes into MP-BGP VPNv4\n```'
      },
      {
        term: 'Why APIC Is Not a BGP Route Reflector or COOP Oracle',
        title: 'Why APIC Is Not a BGP Route Reflector or COOP Oracle',
        detail: 'A common misconception among newcomers is that APIC runs BGP or acts as the COOP directory. In reality, APIC merely pushes the *policy* designating `ALPHA-SPINE-101/102` as MP-BGP Route Reflectors and setting the fabric BGP ASN (`65100`). All runtime IS-IS, COOP, and MP-BGP state lives strictly on the Nexus 9000 switches.'
      },
      {
        term: 'Precondition & Operational Risk Warning',
        title: 'Precondition & Operational Risk Warning',
        detail: 'Preconditions: Configure the fabric-wide **BGP Route Reflector Policy** (`AS 65100`, selecting `ALPHA-SPINE-101` and `ALPHA-SPINE-102`) under System -> System Settings -> BGP Route Reflector *before* deploying `L3OUT-WAN-BGP` on `Node 115/116`. Operational Risk: Omitting Spine Route Reflectors causes Border Leaves to learn `172.16.0.0/12` from `WAN-RTR-01/02` without ever reflecting those external routes to `Node 111..114`, silently blackholing `TEN-PRODUCTION` outbound WAN traffic.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: Before altering the fabric BGP ASN or Route Reflector node list (`bgpRRP`), capture `show bgp process` and `show bgp vpnv4 unicast summary` on `ALPHA-BL-105` and `ALPHA-SPINE-101`, plus an APIC `configSnapshot`. Never change the active fabric BGP ASN during production hours (it resets all MP-BGP sessions); if an external route-leak or RR misconfiguration occurs, apply an outbound/inbound `L3Out` route-map filter or restore the pre-change APIC snapshot.'
      }
    ],
    cliConfigs: [
      {
        title: 'Inspect IS-IS Underlay, COOP Endpoint Database & MP-BGP RR Sessions on Spine (Simulated evidence)',
        label: 'Inspect IS-IS Underlay, COOP Endpoint Database & MP-BGP RR Sessions on Spine (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
! On ALPHA-SPINE-101 (Node 101): verify all three control planes
show isis adjacency vrf overlay-1
show coop internal info global
show coop internal info repo ep | head -n 30
show bgp vpnv4 unicast summary vrf overlay-1`
      },
      {
        title: 'Verify Border Leaf MP-BGP Route Propagation & Leaf Endpoint Table (Simulated evidence)',
        label: 'Verify Border Leaf MP-BGP Route Propagation & Leaf Endpoint Table (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
! On ALPHA-BL-105 (Node 115): confirm WAN routes reflected via AS 65100 Spines
show bgp ipv4 unicast vrf TEN-PRODUCTION:VRF-PROD
show ip route 172.16.0.0/12 vrf TEN-PRODUCTION:VRF-PROD

! On ALPHA-LEAF-101 (Node 111): verify local vs remote (xr) EPM entries
show endpoint vrf TEN-PRODUCTION:VRF-PROD`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): On `ALPHA-SPINE-101`, `show isis adjacency` confirms `UP` state to `Node 111..116`; `show coop internal info` shows synchronized endpoint records across spines; `show bgp vpnv4 unicast summary` shows established iBGP RR sessions (`AS 65100`) to every leaf, and `Node 111` installs `172.16.0.0/12` via `ALPHA-BL-105/106` TEPs.',
    comparisonTable: {
      title: 'ACI Three-Protocol Control-Plane Matrix vs NX-OS EVPN',
      headers: ['Protocol / Engine', 'Runs On', 'Carries / Tracks', 'NX-OS EVPN Equivalent'],
      rows: [
        ['IS-IS (`overlay-1`)', 'Leaves + Spines', 'VTEP `/32` (`10.0.0.0/16`) + GIPo FTag trees', 'OSPF / IS-IS / eBGP Underlay + PIM BiDir'],
        ['EPM + COOP', 'Leaf EPM -> Spine Oracle', 'Endpoint MAC/IP -> Leaf TEP bindings', 'BGP EVPN Type-2 MAC/IP Advertisement'],
        ['MP-BGP VPNv4/v6 (`AS 65100`)', 'Spines (RR) <-> Leaves (BL)', 'External L3Out prefixes (`172.16.0.0/12`)', 'BGP EVPN Type-5 IP Prefix Advertisement'],
        ['OpFlex (`policyelem`)', 'APIC <-> Leaves/Spines', 'Tenant/BD/EPG/Contract policy state', 'CLI / NDFC NX-API SSH pushes']
      ]
    },
    troubleshooting: [
      {
        symptom: 'ALPHA-BL-105 receives 172.16.0.0/12 via eBGP from WAN-RTR-01, but ALPHA-LEAF-101 (Node 111) lacks the route in VRF-PROD',
        causes: [
          'The APIC Fabric BGP Route Reflector policy (`bgpRRP`) has not been configured or omits `ALPHA-SPINE-101/102`, preventing iBGP VPNv4 reflection inside `AS 65100`.',
          'Route-control import/export or `External Subnets` in `L3OUT-WAN-BGP` (`EXTEPG-CORP-WAN`) lacks the `import` flag or `VRF-PROD` contract to `EPG-WEB`.'
        ],
        resolution: [
          'Check `show bgp vpnv4 unicast summary vrf overlay-1` on `ALPHA-BL-105` to verify established iBGP sessions to `ALPHA-SPINE-101/102`.',
          'Configure `BGP Route Reflector` (`AS 65100`) on `Node 101/102` in APIC System Settings and verify `show ip route 172.16.0.0/12 vrf TEN-PRODUCTION:VRF-PROD` populates on `Node 111`.'
        ]
      },
      {
        symptom: 'Traffic from EPG-WEB (Node 113) to a newly booted VM in EPG-APP (Node 111) drops intermittently after spine reboot',
        causes: [
          'A COOP synchronization delay or stale COOP record after `ALPHA-SPINE-101` reload leaves one spine temporarily missing the endpoint until EPM periodic/gratuitous sync completes.',
          'IS-IS underlay adjacency between `Node 111` and `ALPHA-SPINE-101` is flapping due to optical errors.'
        ],
        resolution: [
          'Compare `show endpoint ip 10.102.1.x` on `Node 111` against `show coop internal info repo ep` on `ALPHA-SPINE-101` and `ALPHA-SPINE-102`.',
          'Check `show isis event-history` and `show interface counters errors` on the spine-leaf `100G` links.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Tracing IS-IS Underlay, Spine COOP Database & MP-BGP VPNv4 Reflection in Pod 1',
      objectives: [
        'Observe that IS-IS `overlay-1` contains only `10.0.0.0/16` TEPs, never `10.101.1.0/24` tenant subnets.',
        'Verify how `EPM` on `Node 111` updates `COOP` on `ALPHA-SPINE-101` and how `L3OUT-WAN-BGP` propagates via `MP-BGP`.'
      ],
      steps: [
        'Inspect `show ip route vrf overlay-1` on `Node 111` and confirm IS-IS learns only `Pod 1` VTEP `/32` addresses.',
        'Query `show endpoint` on `Node 111` and match a local endpoint MAC/IP against `show coop internal info repo ep` on `ALPHA-SPINE-101`.',
        'Check `show bgp vpnv4 unicast summary vrf overlay-1` on `ALPHA-BL-105` and confirm `172.16.0.0/12` from `WAN-RTR-01` reaches `Node 111`.'
      ]
    },
    interviewQA: [
      {
        q: 'Why does Cisco ACI use IS-IS, COOP, and MP-BGP inside a single pod instead of running standard BGP EVPN across all leaves?',
        a: 'B1-B2: ACI splits duties so IS-IS handles simple physical fabric paths, COOP centralizes endpoint lookup on spines without flooding every leaf, and MP-BGP handles external L3 routes. Senior Detail: In `DC-ALPHA`, running IS-IS strictly in `overlay-1` keeps the underlay tiny (`10.0.0.0/16` TEPs only) with fast ECMP convergence and zero manual config. Placing the complete endpoint directory in Spine **COOP** allows conversational learning on `N9K-C93180YC-FX3` leaves so leaves don’t waste hardware tables on inactive endpoints across the whole pod, while **MP-BGP VPNv4** (`AS 65100`) distributes external `L3OUT-WAN-BGP` prefixes cleanly. Follow-up: Where *does* ACI use BGP EVPN? Between Pods/Sites (`Multi-Pod` / `Multi-Site` spine-to-spine or `Golf` L3Out integration).',
        difficulty: 'Foundation'
      },
      {
        q: 'What happens if an engineer deploys L3OUT-WAN-BGP on ALPHA-BL-105/106 without configuring the APIC BGP Route Reflector Policy?',
        a: 'B1-B2: The Border Leaves will learn external WAN routes from the WAN routers, but none of the compute leaves will receive those routes. Senior Detail: `ALPHA-BL-105/106` (`Node 115/116`) peer eBGP (`AS 65500`) with `WAN-RTR-01/02` and import `172.16.0.0/12` into `VRF-PROD`. However, ACI leaves do not run a full iBGP mesh with each other; they rely on `ALPHA-SPINE-101/102` configured as MP-BGP Route Reflectors (`AS 65100`). Without RR selection in APIC System Settings, `Node 111..114` remain blind to `172.16.0.0/12` and drop outbound traffic. Follow-up: Should you configure multiple spines as Route Reflectors? Yes, always configure at least two spines (`ALPHA-SPINE-101` and `102`) for RR redundancy.',
        difficulty: 'Intermediate'
      },
      {
        q: 'How do leaves stay synchronized if COOP on ALPHA-SPINE-101 differs from COOP on ALPHA-SPINE-102?',
        a: 'B1-B2: Leaves send endpoint updates to all spines, and spines use ZeroMQ/COOP synchronization and versioning so both spines maintain consistent endpoint tables. Senior Detail: When `Node 111` EPM learns an endpoint, it publishes a COOP Citizen message to all active spine Oracles (`ALPHA-SPINE-101/102`) simultaneously. Spines run an Oracle-to-Oracle sync channel using sequence numbers/timestamps (`ZMQ`) to reconcile missed notifications after a spine reload—ensuring whichever spine receives an `unk-ucast=proxy` packet holds the authoritative egress VTEP. Follow-up: What does `COOP Strict` vs `Compatible` mode govern? Authentication/encryption checks on COOP protocol sessions (MD5/ZMQ security).',
        difficulty: 'Senior'
      },
      {
        q: 'Contrast how a VM live-motion (vMotion) updates forwarding tables in ACI (EPM/COOP) versus an NX-OS BGP EVPN fabric.',
        a: 'B1-B2: In NX-OS EVPN, the new leaf immediately floods a BGP EVPN Type-2 route with an incremented MAC-mobility sequence to every VTEP; in ACI, the new leaf notifies the Spine COOP database and updates remote caching leaves via bounce/COOP. Senior Detail: When a VM in `EPG-APP` moves from `Node 111` to `Node 113` via `VCENTER-ALPHA-01`, `Node 113` EPM detects the new local MAC/IP (via GARP/RARP/data) and updates `ALPHA-SPINE-101/102` via COOP; simultaneously, `Node 111` detects the port/TEP move (or receives a COOP/dataplane bounce notification) and installs a **bounce entry** pointing back to `Node 113` TEP during transition so in-flight packets from caching leaves reach the VM with minimal loss. Follow-up: Which ACI feature accelerates VM mobility cleanup? VMM integration (`VMM-DOM-VMWARE`) plus `IP Data-plane Learning` / GARP triggers.',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Cisco ACI Forwarding White Paper — Control Plane (IS-IS, COOP, MP-BGP)', url: REFS.aciForwardingWp },
      { label: 'Cisco APIC Layer 3 Networking Configuration Guide — BGP Route Reflectors, Release 6.0(x)', url: REFS.apicL3Config60 }
    ]
  });

  // =========================================================================
  // 7. aci5d3-arch-ivxlan-forwarding
  // =========================================================================
  addTopic(cisco, CAT, SUB_ARCH, {
    id: 'aci5d3-arch-ivxlan-forwarding',
    title: 'iVXLAN Encapsulation (Source Class/VNID/Policy Flags) & Hardware Leaf/Spine Forwarding Split',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Dissect the proprietary Cisco ACI iVXLAN header bits (Source Class sclass, VNID, Policy Applied, Don’t Learn, Bounce flags) and trace exact leaf-vs-spine hardware forwarding paths in DC-ALPHA.',
    tags: ['iVXLAN', 'sclass', 'VNID', 'Policy Flags', 'Bounce Entry', 'Hardware Proxy'],
    overview: 'Standard RFC 7348 VXLAN carries only a 24-bit VNI (`VNID`) and basic flags, forcing NX-OS EVPN fabrics to enforce security using traditional IP ACLs or external firewalls. Cisco ACI extends standard VXLAN into **iVXLAN (Infrastructure/Internal VXLAN)**—repurposing reserved VXLAN header fields to carry the **16-bit Source Class (`sclass` / `pcTag`)**, **Policy Applied (`P`)**, **Don’t Learn (`DL`)**, and **Bounce (`B`)** bits alongside the 24-bit **VNID** (Bridge Domain for L2 or VRF for L3). Because `sclass` travels inside every data-plane packet across `ALPHA-SPINE-101/102`, any egress leaf in `DC-ALPHA` enforces `CON-WEB-TO-APP` directly in hardware TCAM without tracking source-IP subnets across racks.',
    keyConcepts: [
      { term: 'iVXLAN Header Anatomy: Source Group (sclass), VNID & Flags', detail: 'Inside the outer `UDP/4789` VXLAN header (`0x08000000` in standard VXLAN), ACI sets the **Instance (`I`)**, **Don’t Learn (`DL`)**, **Policy Applied (`P`)**, **Bounce (`B`)**, and **Source Policy Applied (`SP`)** flags, encodes the source EPG **16-bit `sclass`** in the reserved Group Policy ID field, and sets the **24-bit VNID** to either the **Bridge Domain VNID** (bridged frame) or **VRF VNID** (routed frame).' },
      { term: 'Ingress vs Egress Policy Enforcement Split', detail: 'When `EPG-WEB` (`Node 113`) sends `TCP/8443` to `EPG-APP` (`Node 111`), **if `Node 113` already knows both source and destination `pcTag`**, it can enforce `CON-WEB-TO-APP` at ingress and set the **`P` (Policy Applied) bit** so `Node 111` skips redundant TCAM lookup. If `Node 113` lacks the destination `sclass` (e.g., Spine Proxy lookup), `P=0` and **egress `Node 111`** enforces the contract using the packet’s `sclass`.' },
      { term: 'Bounce (`B`) & Don’t Learn (`DL`) Bits During Mobility', detail: 'When a VM moves from `Node 111` to `Node 113`, cached packets arriving at `Node 111` hit a temporary **bounce entry**; `Node 111` sets the **`B` (Bounce) and `DL` (Don’t Learn) bits** and re-encapsulates to `Node 113`, ensuring `Node 113` delivers the packet without mistakenly re-learning the remote source TEP from a bounced tunnel.' },
      { term: 'Outer MTU Budget (+50 Bytes iVXLAN Overhead)', detail: 'An iVXLAN-encapsulated frame adds Outer Ethernet (`14B`) + Outer IPv4 (`20B`) + UDP (`8B`) + iVXLAN (`8B`) = **50 bytes** (54 bytes with 802.1Q) on top of the inner tenant frame. EuroForge `DC-ALPHA` fabric ports operate at `9216`-byte jumbo MTU (`infra` MTU `9150`/`9216`) so `1500B` and `9000B` storage/ESXi tenant payloads never fragment inside `overlay-1`.' }
    ],
    architectureDetails: [
      {
        term: 'ACI iVXLAN Packet Structure & Leaf-Spine Forwarding Decision Flow',
        title: 'ACI iVXLAN Packet Structure & Leaf-Spine Forwarding Decision Flow',
        detail: 'iVXLAN Encapsulation (`Node 113` `EPG-WEB` -> `Node 111` `EPG-APP`):\n```\n+-------------+---------------+---------+----------------------------+-----------------+\n| Outer MAC   | Outer IP      | UDP     | iVXLAN Header (8 Bytes)    | Inner L2 Frame  |\n| Leaf113 ->  | Src: 10.0.x.x | DstPort | Flags: I, DL, P, B, SP     | DMAC: AnycastGW |\n| Spine101    | Dst: 10.0.y.y | 4789    | sclass (16-bit EPG pcTag)  | SMAC: Web-VM    |\n|             | (or ProxyTEP) |         | VNID (24-bit VRF or BD ID) | IP: 10.101->102 |\n+-------------+---------------+---------+----------------------------+-----------------+\nForwarding Split:\n- Same-BD L2 Frame: Inner DMAC=Server, VNID = BD-WEB-101 VNID, Outer Dst = Dest Leaf TEP\n- Routed L3 Frame:  Inner DMAC=AnycastMAC, VNID = VRF-PROD VNID, Outer Dst = Dest Leaf TEP\n- Spine Switch:     Forwards purely on Outer IP (overlay-1) OR COOP lookup if Outer Dst = Proxy\n```'
      },
      {
        term: 'Hardware Spine Proxy Re-Encapsulation Mechanics',
        title: 'Hardware Spine Proxy Re-Encapsulation Mechanics',
        detail: 'When `Node 113` receives a packet destined to an uncached IP in `VRF-PROD` (`BD-APP-102` has `unk-ucast=proxy`), `Node 113` sets `Outer Dst IP = Spine Proxy Anycast VTEP`, preserves `sclass = EPG-WEB` and `VNID = VRF-PROD`, and forwards to `ALPHA-SPINE-101`. The Spine ASIC performs a single-cycle COOP hardware lookup (`VRF-PROD + 10.102.1.20 -> Node 111 TEP`), rewrites Outer Dst IP to `Node 111 TEP`, and forwards downstream—without decrypting or inspecting TCP ports.'
      },
      {
        term: 'Precondition & Operational Risk Warning',
        title: 'Precondition & Operational Risk Warning',
        detail: 'Preconditions: Verify end-to-end fabric MTU (`>= 9150B` on all leaf-spine uplinks and `MTU 9000` on `IPG-L3OUT-WAN` / `IPG-VPC-ESX-LACP` where ESXi VMs run jumbo frames) and confirm `VRF-PROD` contract zoning-rules are programmed before enabling `P`-bit ingress enforcement. Operational Risk: Mismatched MTU on an intermediate Multi-Pod IPN link (`1500B` instead of `9150B`+) silently drops iVXLAN packets with the DF bit set, breaking `BD-WEB-101` large transfers while small ICMP pings succeed.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: If jumbo-frame MTU changes on `IPG-VPC-ESX-LACP` or `policy` changes on `BD-WEB-101` trigger packet drops, run `elam` capture (`vsh_lc`) on `Node 113`/`Node 111` to inspect `iVXLAN` `VNID`/`sclass`/`P` flags and drop reason codes (`SECURITY_GROUP_DENY`, `MTU_CHECK_FAIL`). Revert the offending `fabricL2MTU` policy or `BD` forwarding setting via APIC `configRollbackP` to restore known-good MTU and forwarding behavior.'
      }
    ],
    cliConfigs: [
      {
        title: 'Inspect VRF/BD Hardware VNID, EPG sclass/pcTag & ELAM Packet Trace Setup (Simulated evidence)',
        label: 'Inspect VRF/BD Hardware VNID, EPG sclass/pcTag & ELAM Packet Trace Setup (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
! On ALPHA-LEAF-101 (Node 111): correlate EPG pcTag (sclass), BD/VRF VNID, and TCAM hits
show vlan extended
show system internal epm endpoint ip 10.102.1.20
show zoning-rule scope 2818049 | grep 8443
show platform internal counters port 1/49`
      },
      {
        title: 'Hardware ELAM Capture on CloudScale FX3 Leaf for iVXLAN Verification (Simulated evidence)',
        label: 'Hardware ELAM Capture on CloudScale FX3 Leaf for iVXLAN Verification (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
! Diagnostic read-only ELAM inside vsh_lc on Node 111 (FX3 CloudScale ASIC)
vsh_lc
  debug platform internal tah elam asic 0
  trigger init in-select 7 out-select 0
  set outer ipv4 dst_ip 10.0.16.64
  start
  stat
  report`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show vlan extended` and `show system internal epm endpoint` reveal the exact 16-bit `sclass` (`pcTag`) for `EPG-APP` and 24-bit `VNID` for `BD-APP-102`/`VRF-PROD`; `elam` `report` confirms outer `iVXLAN` `UDP/4789` encapsulation with `sclass` populated, `P` flag set when policy applied at ingress, and zero `SECURITY_GROUP_DENY` drops.',
    comparisonTable: {
      title: 'Standard RFC 7348 VXLAN vs Cisco ACI iVXLAN Encapsulation',
      headers: ['Header / Data-Plane Feature', 'Standard VXLAN (RFC 7348 / NX-OS EVPN)', 'Cisco ACI iVXLAN'],
      rows: [
        ['UDP Destination Port', '4789', '4789 (Non-interoperable reserved bit usage)'],
        ['24-bit VNI / VNID Meaning', 'L2VNI (Bridge) or L3VNI (Route)', 'BD VNID (L2) or VRF VNID (L3)'],
        ['Source Security Tag in Header', 'None (Unless Cisco/EVPN extensions)', '16-bit `sclass` (`pcTag`) carried per packet'],
        ['Policy & Mobility Flags', 'Only `I` (VNI valid) flag', '`I`, `DL` (Don’t Learn), `P` (Policy Applied), `B` (Bounce), `SP`'],
        ['Leaf-to-Leaf Security Enforcement', 'IP ACL / external firewall', 'Distributed TCAM (`sclass` + `dclass` + filter) at ingress/egress']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Small SSH/ICMP traffic succeeds between EPG-WEB (Node 113) and EPG-APP (Node 111), but 1500B HTTPS/TLS payloads stall over Multi-Pod IPN',
        causes: [
          'An intermediate IPN router between `DC-ALPHA` and `DC-BETA` is capped at `1500B` MTU and drops `1550B` iVXLAN frames (`DF=1`).',
          'OSPF/BGP MTU mismatch or missing `system jumbomtu 9216` on the IPN link.'
        ],
        resolution: [
          'Verify end-to-end DF-bit jumbo ping across `overlay-1` IPN paths (`ping -M do -s 9000` / APIC `ipath` / `traceroute` with MTU).',
          'Raise physical and subinterface MTU to `9150`–`9216` across all IPN interfaces and verify `show interface` MTU on Border/Spine uplinks.'
        ]
      },
      {
        symptom: 'ELAM report on ALPHA-LEAF-101 shows packet dropped with SECURITY_GROUP_DENY even though CON-WEB-TO-APP is configured',
        causes: [
          'The source packet arrived with an unexpected `sclass` (`0` or wrong `pcTag`, e.g., `EPG-WEB` endpoint misclassified into a different EPG or L3Out `0.0.0.0/0` `ExtEPG`).',
          'Contract `CON-WEB-TO-APP` was applied in the wrong direction (`EPG-APP` as consumer instead of provider for `TCP/8443` destination).'
        ],
        resolution: [
          'Inspect `sclass` and `dclass` in the `elam report` and cross-reference `moquery -c fvAEPg -f \'fv.AEPg.pcTag=="<tag>"\'`.',
          'Verify `CON-WEB-TO-APP` filter direction (`Reverse Filter Ports` enabled for stateful TCP return traffic) and re-check `show zoning-rule`.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Decoding iVXLAN sclass, VNID & Hardware Policy Flags Across Leaf and Spine ASICs',
      objectives: [
        'Map `BD-WEB-101` (`VNID`), `VRF-PROD` (`VNID`), and `EPG-WEB`/`EPG-APP` (`pcTag`/`sclass`) in leaf tables.',
        'Trace when `P` (Policy Applied) is set at ingress vs deferred to egress leaf.'
      ],
      steps: [
        'Run `show vlan extended` and `show vrf TEN-PRODUCTION:VRF-PROD` on `Node 111` to record hardware `VNID` and `pcTag` values.',
        'Trace a known-destination flow vs an unknown-destination (Spine Proxy) flow to observe ingress vs egress `zoning-rule` hit counters.',
        'Verify `show zoning-rule` hit counts increment when `EPG-WEB` connects to `EPG-APP` on `TCP/8443`.'
      ]
    },
    interviewQA: [
      {
        q: 'Why can Cisco ACI enforce EPG security policies across racks without maintaining massive IP-based ACLs on every leaf switch?',
        a: 'B1-B2: Because ACI embeds the source group ID (`sclass`) directly inside the iVXLAN packet header, so switches match compact group-to-group TCAM rules instead of per-IP ACLs. Senior Detail: On `ALPHA-LEAF-101`, `show zoning-rule` uses `(src_pcTag, dst_pcTag, filter)` triples in CloudScale TCAM. Even if `EPG-WEB` grows from 5 VMs to 500 VMs across `Node 111..114`, the TCAM footprint remains one rule per contract filter because every web packet carries `EPG-WEB` `sclass` inside iVXLAN. Follow-up: What happens when traffic arrives from an external `L3OUT-WAN-BGP` router? `ALPHA-BL-105` classifies the source IP prefix against `EXTEPG-CORP-WAN` (`actrlPfxEntry`) to stamp the packet’s `sclass` before entering the fabric.',
        difficulty: 'Foundation'
      },
      {
        q: 'What is the difference between the VNID value in an iVXLAN header for bridged (same-BD) vs routed (cross-BD) traffic?',
        a: 'B1-B2: Same-Bridge-Domain L2 traffic uses the Bridge Domain VNID so the egress leaf performs a MAC lookup, while routed L3 traffic uses the VRF VNID so the egress leaf performs an IP lookup. Senior Detail: Inside `BD-WEB-101`, host `10.101.1.10` talking to `10.101.1.20` carries `BD-WEB-101` VNID and the destination host MAC. When `10.101.1.10` (`EPG-WEB`) talks to `10.102.1.20` (`EPG-APP` in `BD-APP-102`), the ingress leaf routes the packet to the Anycast Gateway MAC, rewrites the outer iVXLAN VNID to `VRF-PROD` VNID, and sends it to `Node 111` for egress L3/host rewrite. Follow-up: How does the egress leaf know which Bridge Domain MAC/VLAN to send the routed packet out on? From its local EPM table matching `(VRF-PROD, 10.102.1.20)`.',
        difficulty: 'Intermediate'
      },
      {
        q: 'Explain the purpose of the iVXLAN Policy Applied (`P`) bit and when egress enforcement takes over from ingress enforcement.',
        a: 'B1-B2: The `P` bit tells the egress leaf whether the ingress leaf already checked the contract, preventing double checking—or forcing the egress leaf to check when the ingress leaf lacked the destination group. Senior Detail: If `Node 113` (`EPG-WEB`) already caches `10.102.1.20` (`EPG-APP` `pcTag`) in its local EPM `xr` table, `Node 113` evaluates `CON-WEB-TO-APP` at ingress and sets `P=1`, so `Node 111` skips policy lookup. However, if `10.102.1.20` is uncached on `Node 113` (sent via Spine Proxy) or arrives from an L3Out/Shared Service where ingress lacks full destination `pcTag` context, `Node 113` leaves `P=0` and `Node 111` evaluates `(sclass -> EPG-APP)` on egress. Follow-up: What can break if `P=1` is set incorrectly in rare asymmetric cases? Contracts must be symmetric or properly directional (`vzSubj` `revFltPorts`) so neither direction bypasses TCAM.',
        difficulty: 'Senior'
      },
      {
        q: 'Can third-party hypervisor VTEPs or standard NX-OS EVPN switches directly terminate Cisco ACI iVXLAN tunnels across DC-ALPHA?',
        a: 'B1-B2: No, ACI iVXLAN uses proprietary header fields (`sclass`, `P`, `B`, `DL` bits) that standard RFC 7348 VTEPs do not understand, so external integration must bridge via standard VLANs, L3Out, or Multi-Site EVPN. Senior Detail: Standard NX-OS EVPN switches (`NDFC`) or standard NSX/VXLAN VTEPs expect RFC 7348 zeroed reserved bits (`0x08000000`) and lack COOP/`sclass` semantics; sending raw iVXLAN to a non-ACI VTEP causes header parsing drops. Interconnecting ACI `DC-ALPHA` to NX-OS EVPN `DC-BETA` requires either an L3Out boundary (`ALPHA-BL-105/106` over VLAN/routed links) or Cisco **ACI Multi-Site** / **EVPN** translation at the spine/BGW layer where `sclass` is mapped cleanly. Follow-up: What about Cisco AVS / AVE virtual switches? Cisco AVE (`ACI Virtual Edge`) explicitly supports OpFlex/VXLAN integration managed by APIC, unlike generic third-party VTEPs.',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Cisco ACI Forwarding White Paper — iVXLAN Encapsulation & Policy Enforcement', url: REFS.aciForwardingWp },
      { label: 'Cisco ACI Troubleshooting Guide — Hardware ELAM & Packet Drops, Release 6.0(x)', url: REFS.aciTroubleshoot60 }
    ]
  });

  // =========================================================================
  // 8. aci5d3-arch-apic-leaf-spine-roles
  // =========================================================================
  addTopic(cisco, CAT, SUB_ARCH, {
    id: 'aci5d3-arch-apic-leaf-spine-roles',
    title: 'Management (APIC) vs Control (IS-IS/COOP/BGP) vs Data Plane (Leaf/Spine ASICs) Separation',
    level: 'Intermediate',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Establish crisp plane separation across EuroForge DC-ALPHA: APIC cluster sharded management plane, switch-resident IS-IS/COOP/MP-BGP control plane, and ASIC-driven leaf/spine data plane.',
    tags: ['Plane Separation', 'APIC Sharding', 'Management Plane', 'Control Plane', 'Data Plane', 'OOB'],
    overview: 'A foundational design strength of Cisco ACI is the **strict physical and logical isolation** of its three operational planes: **Management Plane** (`APIC-ALPHA-01/02/03` handling GUI, REST API, MIT sharding, fault aggregation, and telemetry), **Control Plane** (distributed across `ALPHA-LEAF-101..106` and `ALPHA-SPINE-101/102` running IS-IS, COOP, EPM, LACP, and MP-BGP), and **Data Plane** (CloudScale ASIC hardware forwarding packets at wire speed across `N9K-C93180YC-FX3` and `N9K-C9508`). Critically, **zero tenant production packets ever traverse an APIC**—even during an APIC cluster reload or software upgrade.',
    keyConcepts: [
      { term: 'Management Plane: 3-Node Sharded APIC Cluster Quorum', detail: 'EuroForge runs 3 APIC appliances (`APIC-ALPHA-01/02/03`, OOB `10.250.0.11/.12/.13/24`) storing the MIT across **32 database shards** with **3-way replication** (`1 leader + 2 followers` per shard). Maintaining an odd number of appliances (`>=3`) prevents split-brain writes when one APIC fails or reboots during upgrades.' },
      { term: 'Control Plane Lives Strictly on Switches, Not APIC', detail: 'Once APIC pushes policy intent (`fvBD`, `fvCtx`, `bgpRRP`) via OpFlex, the switches independently run **IS-IS** (`overlay-1`), **COOP** (endpoint directory), **EPM** (MAC/IP learning), **LACP/MCP/LLDP**, and **MP-BGP** (`AS 65100` to `WAN-RTR-01/02`). APIC only reads operational health/counters asynchronously.' },
      { term: 'Data Plane: Hardware ASIC Forwarding & Distributed Enforcement', detail: 'Every packet entering `ALPHA-LEAF-101` hits the CloudScale ASIC pipeline: Ingress Port/VLAN -> `sclass` classification -> L2 MAC or L3 Longest-Prefix Match (`VRF-PROD`) -> Contract `zoning-rule` TCAM -> iVXLAN encapsulation across `ALPHA-SPINE-101/102`. CPU and APIC are completely bypassed for transit flows.' },
      { term: 'OOB (`mgmt:oob`) vs In-Band (`mgmt:inb`) Management Isolation', detail: 'APIC cluster-to-switch OpFlex and DHCP ALWAYS ride **Infra VLAN `3967`** inside `overlay-1` (never over OOB!). Meanwhile, admin SSH/HTTPS, NTP, SNMP, Syslog, and `NDO-CLUSTER-01` (`10.250.0.50`) reach `APIC-ALPHA-01/02/03` and switch management interfaces over dedicated OOB (`10.250.0.0/24`, GW `10.250.0.1`) or an explicitly contracted `mgmt:inb` EPG.' }
    ],
    architectureDetails: [
      {
        term: 'Three-Plane Isolation Blueprint in EuroForge DC-ALPHA',
        title: 'Three-Plane Isolation Blueprint in EuroForge DC-ALPHA',
        detail: 'ACI Plane Separation Diagram:\n```\n  [MANAGEMENT PLANE]  APIC-ALPHA-01 / 02 / 03 (OOB 10.250.0.11..13, 32 MIT Shards)\n                             |  (Infra VLAN 3967: OpFlex Policy Push & Telemetry ONLY)\n                             v\n  [CONTROL PLANE]     Leafs (EPM/LACP/BGP) <===COOP / IS-IS / MP-BGP===> Spines (RR / COOP)\n                             |  (Zero APIC dependency for runtime routing/learning)\n                             v\n  [DATA PLANE]        Leaf ASIC (sclass/TCAM/iVXLAN) ==100G==> Spine ASIC ==100G==> Egress Leaf\n                             ^  (Wire-speed hardware forwarding; APIC never in packet path)\n```\n*Note: OOB `10.250.0.0/24` connects admin workstations & `NDO-CLUSTER-01` to APIC/Switch mgmt0—isolated from `overlay-1`.*'
      },
      {
        term: 'Why APIC Shard Leaders & Quorum Matter for Write Authority',
        title: 'Why APIC Shard Leaders & Quorum Matter for Write Authority',
        detail: 'Every MIT subtree hashes deterministically to one of 32 shards; each shard has one **Data Layer Leader** across `APIC-ALPHA-01/02/03`. When an engineer posts a change to `APIC-ALPHA-01`, its `nginx`/policy layer forwards the write to the shard leader, replicates it to at least one follower (`quorum >= 2 of 3`), and commits. If two APICs fail simultaneously, the lone survivor loses write quorum and drops into **read-only mode** to avoid split-brain corruption.'
      },
      {
        term: 'Precondition & Operational Risk Warning',
        title: 'Precondition & Operational Risk Warning',
        detail: 'Preconditions: Connect `APIC-ALPHA-01`, `02`, and `03` to three *separate* leaf switches (`Node 111`, `112`, `113` via dual-NIC active/standby or LACP bond) and verify `acidiag avread` reports `fully-fit` on all 3 nodes before making production policy changes. Operational Risk: Connecting all 3 APIC appliances to a single leaf switch or running a 2-node APIC cluster (`no quorum tie-breaker`) creates a single-point failure where one switch reload places the entire management plane into read-only or split-brain state.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: Before upgrading APIC firmware (`6.0(x)` maintenance) or modifying `mgmt:oob` / `mgmt:inb` contracts (`oob-mgmt`), verify `acidiag avread` is `3/3 fully-fit`, export an encrypted `configExportP` backup off-box to `10.250.0.50`, and confirm serial/CIMC console access on `APIC-ALPHA-01/02/03`. If an OOB management policy change locks out HTTPS/SSH access, log in via CIMC KVM console or `inband` backup path and roll back `uni/tn-mgmt` to the saved snapshot.'
      }
    ],
    cliConfigs: [
      {
        title: 'Verify APIC Cluster Shard Quorum & Management Plane Health (Simulated evidence)',
        label: 'Verify APIC Cluster Shard Quorum & Management Plane Health (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
! On APIC-ALPHA-01: inspect cluster health, shard convergence, and OOB mgmt
acidiag avread
acidiag rvread
moquery -c mgmtOoB -f 'mgmt.OoB.dn*"tn-mgmt"'
moquery -c mgmtRsOoBStNode`
      },
      {
        title: 'Verify Control-Plane vs Data-Plane ASIC Forwarding Health on ALPHA-LEAF-101 (Simulated evidence)',
        label: 'Verify Control-Plane vs Data-Plane ASIC Forwarding Health on ALPHA-LEAF-101 (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
! On ALPHA-LEAF-101 (Node 111): verify OpFlex APIC connection vs autonomous switch planes
show system internal epm summary
show bgp process vrf TEN-PRODUCTION:VRF-PROD
show platform internal tah l2pt counters
show interface mgmt0`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `acidiag avread` confirms `3` active APICs (`fully-fit`); `acidiag rvread` shows all `32` shards replicated across `APIC-ALPHA-01/02/03` with zero `diverged` shards; `Node 111` `show interface mgmt0` reports `10.250.0.x/24` up for OOB management while `EPM`, `BGP`, and ASIC counters operate locally on the leaf.',
    comparisonTable: {
      title: 'ACI Three-Plane Architecture Comparison Across Components',
      headers: ['Operational Plane', 'Primary Hardware / Process', 'Protocols Used', 'Impact if Plane Degrades'],
      rows: [
        ['Management Plane', 'APIC-ALPHA-01/02/03 (`policyMgr`, `nginx`, DB shards)', 'HTTPS REST, OpFlex (Infra VLAN 3967), OOB SSH', 'Policy edits/telemetry freeze if <2 APICs; live traffic unaffected'],
        ['Control Plane', 'Leaf/Spine CPUs (`isis`, `coop`, `epm`, `bgp`, `lacp`)', 'IS-IS, COOP, MP-BGP VPNv4, LACP, ARP/ND', 'Route/endpoint learning impacted; existing ASIC flows continue briefly'],
        ['Data Plane', 'CloudScale ASICs (`N9K-C93180YC-FX3` & `N9K-C9508`)', 'iVXLAN (`UDP/4789`), Ethernet, IPv4/IPv6', 'Immediate packet drops/latency for affected leaf/spine links']
      ]
    },
    troubleshooting: [
      {
        symptom: 'APIC GUI becomes read-only ("Cluster is in minority / quorum lost") while production servers in TEN-PRODUCTION continue communicating normally',
        causes: [
          '`APIC-ALPHA-02` and `APIC-ALPHA-03` lost Infra VLAN `3967` connectivity (e.g., dual-leaf maintenance or failed APIC uplinks), leaving `APIC-ALPHA-01` with `1 of 3` quorum.',
          'An APIC appliance database service (`ifc_dbgd` / `data-layer`) crashed on two nodes simultaneously.'
        ],
        resolution: [
          'Verify `acidiag avread` and `acidiag rvread` via CIMC/SSH on each APIC to identify which node(s) fell out of `fully-fit` state.',
          'Restore Infra VLAN `3967` leaf links to `APIC-ALPHA-02/03` (`Node 112/113`) so `2-of-3` shard quorum recovers automatically—do NOT reboot switches, as data plane is healthy.'
        ]
      },
      {
        symptom: 'Engineers can reach APIC-ALPHA-01 GUI on 10.250.0.11, but cannot SSH directly to ALPHA-LEAF-101 mgmt0 (10.250.0.x)',
        causes: [
          'Tenant `mgmt` `oob` policy (`uni/tn-mgmt/mgmtp-default/oob-default`) is missing the `mgmtOoB` contract (`CON-OOB-MGMT`) or static OOB IP assignments (`mgmtRsOoBStNode`) for `Node 111`.',
          'The physical `mgmt0` cable on `Node 111` is unplugged or mismatched on the OOB management switch (`10.250.0.1`).'
        ],
        resolution: [
          'Check `show interface mgmt0` on `Node 111` (accessed via APIC `ssh leaf111` over Infra VLAN `3967`!) to confirm physical link and OOB IP.',
          'Verify `uni/tn-mgmt` OOB static node IP bindings and OOB management contract allow SSH (`TCP/22`) from the admin jump host.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Auditing APIC 32-Shard Quorum, OOB Management Contracts & Switch Control-Plane Autonomy',
      objectives: [
        'Inspect `acidiag avread` and `acidiag rvread` to map shard leaders across `APIC-ALPHA-01/02/03`.',
        'Verify that switch OOB (`mgmt0`) and Infra VLAN `3967` paths remain strictly separated.'
      ],
      steps: [
        'Run `acidiag avread` and `acidiag rvread` on `APIC-ALPHA-01` and confirm 32 shards have healthy leader/follower replication.',
        'SSH from `APIC-ALPHA-01` to `Node 111` over `overlay-1` and inspect `show interface mgmt0` vs `overlay-1` interfaces.',
        'Query `moquery -c mgmtRsOoBStNode` to verify `Node 111..116` OOB IP assignments in `10.250.0.0/24`.'
      ]
    },
    interviewQA: [
      {
        q: 'If all three APIC controllers sit completely outside the data path, how does an engineer access a leaf CLI if the leaf OOB mgmt0 port fails?',
        a: 'B1-B2: You can SSH to any leaf directly from an APIC over the internal Infra VLAN `3967` (`overlay-1`) using its fabric TEP address. Senior Detail: Because `APIC-ALPHA-01/02/03` connect directly to `ALPHA-LEAF-101..103` over Infra VLAN `3967`, `overlay-1` provides an always-on internal management path to every switch `10.0.x.x` TEP even if the external `10.250.0.0/24` OOB switch fails. Conversely, if the APIC cluster is unreachable over OOB, you can connect via CIMC KVM or an In-Band (`mgmt:inb`) management EPG if preconfigured. Follow-up: What must be configured in `uni/tn-mgmt` for `mgmt0` to work at all? An OOB external subnet (`mgmtExtMgmtEntity`) and contract permitting SSH/HTTPS/SNMP.',
        difficulty: 'Foundation'
      },
      {
        q: 'Why does Cisco require a minimum of 3 APICs in production (`APIC-ALPHA-01/02/03`) and discourage a 2-node APIC cluster?',
        a: 'B1-B2: Three APICs allow a majority quorum (2 out of 3) so the cluster stays writable when one APIC fails, whereas a 2-node cluster cannot safely break a tie during a split. Senior Detail: APIC uses a majority-consensus sharded database (`32 shards x 3 replicas`). With 3 nodes, losing `APIC-ALPHA-02` leaves `01 + 03` (`2/3` quorum), retaining full read/write capability. With only 2 nodes, losing one node drops quorum to `1/2` (50%), forcing read-only protection because the surviving node cannot distinguish between a dead peer and a partitioned peer. Follow-up: Why not 4 APICs? Even-numbered clusters tolerate the same `1`-node failure as `3` (`quorum 3/4` vs `2/3`), so Cisco recommends odd sizes (`3`, `5`, or `7` for very large fabrics).',
        difficulty: 'Intermediate'
      },
      {
        q: 'Clarify what lives on the APIC vs what lives on the Spines vs what lives on the Leaves when a new L3Out BGP peer comes up on ALPHA-BL-105.',
        a: 'B1-B2: APIC holds the declarative BGP configuration policy, `ALPHA-BL-105` runs the actual eBGP session with the WAN router, and `ALPHA-SPINE-101/102` reflect those learned routes internally via MP-BGP. Senior Detail: APIC never opens TCP/179 to `WAN-RTR-01` (`AS 65500`); APIC `policyMgr` pushes `l3extOut` / `bgpPeerP` via OpFlex to `Node 115`. `Node 115` establishes eBGP (`VRF-PROD`), injects `172.16.0.0/12` into `MP-BGP VPNv4` (`AS 65100`), sends updates to Spine Route Reflectors (`Node 101/102`), and receives `WAN` traffic directly in `Node 115` CloudScale ASICs. Follow-up: How does APIC display BGP neighbor state in the GUI? By subscribing to operational MOs (`bgpPeerEntry`) streamed from `Node 115` over `overlay-1`.',
        difficulty: 'Senior'
      },
      {
        q: 'A colleague suggests running a 1-node APIC cluster for cost savings in DR-GAMMA, or placing all 3 DC-ALPHA APICs as VMs on one ESXi host. Critique both proposals.',
        a: 'B1-B2: A 1-node APIC has zero redundancy for policy changes/upgrades, and putting 3 virtual APICs on one ESXi host creates a fatal chicken-and-egg single point of failure. Senior Detail: First, APIC appliances cannot run as VMs inside the same ACI fabric they manage in standard production (only physical Cisco UCS C-Series M5/M6 APICs or supported NDO/remote cluster designs); a single ESXi host failure would wipe out all 3 APICs simultaneously, and rebooting the fabric could prevent the ESXi host from booting APICs needed for VMM/DHCP discovery! Second, a 1-node APIC violates production quorum resilience—any hardware fault or upgrade halts policy management and fault visibility across `DR-GAMMA`. Always deploy 3 physical APICs distributed across 3 distinct leaves (`Node 111`, `112`, `113`). Follow-up: When *are* virtual APICs (`vAPIC`) supported? Only in specific Cisco-validated Mini-ACI / Cloud / out-of-fabric management cluster topologies with strict hardware/resource separation.',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Cisco APIC System Management Configuration Guide — APIC Cluster Architecture, Release 6.0(x)', url: REFS.apicSysMgmt60 },
      { label: 'Cisco ACI Design White Paper — Plane Separation & APIC Clustering', url: REFS.aciDesignWp }
    ]
  });

  // =========================================================================
  // 9. aci5d3-arch-apic-outage-resilience
  // =========================================================================
  addTopic(cisco, CAT, SUB_ARCH, {
    id: 'aci5d3-arch-apic-outage-resilience',
    title: 'Headless Fabric Survival During APIC Loss vs Operations That Fail Without Quorum',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Define exact operational boundaries during partial (quorum lost) or total (all 3 APICs offline) headless ACI operation in DC-ALPHA, distinguishing resilient forwarding/learning from APIC-dependent dynamic changes.',
    tags: ['Headless Operation', 'APIC Outage', 'Cluster Quorum', 'VMM Failure Mode', 'Resilience'],
    overview: 'One of the most frequently misunderstood topics in ACI interviews and P1 incident calls is **headless fabric behavior**: what continues working if `APIC-ALPHA-01/02/03` all go offline simultaneously, and what breaks? Because the **control plane** (`IS-IS`, `COOP`, `EPM`, `MP-BGP`, `LACP`) and **data plane** (`iVXLAN`, `zoning-rule` TCAM, Anycast Gateways) run autonomously on the Nexus 9000 switches, a total APIC cluster outage **does not stop transit traffic, BGP routing, or bare-metal MAC/IP endpoint learning**. However, anything requiring APIC orchestration—policy edits, **new VMM dynamic port-group provisioning**, **new switch DHCP onboarding**, and **fault/telemetry collection**—halts until at least 2-of-3 APIC quorum returns.',
    keyConcepts: [
      { term: 'What Survives 100% APIC Loss (Headless Data & Switch Control)', detail: 'Existing `TEN-PRODUCTION` flows (`EPG-WEB` -> `EPG-APP` -> `EPG-DB`), `L3OUT-WAN-BGP` eBGP/MP-BGP convergence with `WAN-RTR-01/02`, vPC failover between `Node 111/112`, bare-metal static-port endpoint learning (`EPM` -> Spine `COOP`), and hardware `CON-APP-TO-DB` TCAM enforcement continue functioning autonomously on `Node 101..116`.' },
      { term: 'Read-Only Quorum Loss (1 of 3 APICs Alive) vs Total APIC Blackout (0 of 3)', detail: 'When 2 APICs fail (`1/3` alive), the surviving APIC stays readable (`GUI/API GET` works for troubleshooting!) and continues streaming live switch faults, while blocking all `POST/DELETE` configuration writes (`read-only`). When all 3 APICs fail (`0/3`), management UI/API, centralized Syslog/SNMP proxy from APIC, and dynamic orchestration stop completely.' },
      { term: 'Critical Failure Boundary: New VMM / Dynamic EPG Resolution', detail: 'Existing VMs in `EPG-APP` keep forwarding even if all 3 APICs die, and live **vMotion between already-programmed ESXi hosts** (`Node 111/112` already holding the dynamic VLAN) still works via EPM/COOP. However, **creating a brand-new EPG/Port-Group in `VCENTER-ALPHA-01`** or vMotioning a VM onto a **newly cabled leaf port** lacking `Pre-Provision` VLAN state fails because APIC is needed to push dynamic VMM VLAN allocations.' },
      { term: 'Switch Reload During Total APIC Outage (Boot/Policy Risk)', detail: 'Existing running switches retain their concrete `policyelem` state in memory/local DB during an APIC outage. However, if a switch suffers a power cycle *while all 3 APICs are dead*, it cannot obtain a fresh DHCPv4 TEP lease (`APIC-ALPHA-01` DHCP server is offline) or pull missing policies if its local persistent state cleared—making APIC recovery urgent before switch maintenance.' }
    ],
    architectureDetails: [
      {
        term: 'Headless Survival Matrix: Switch Autonomy vs APIC-Dependent Operations',
        title: 'Headless Survival Matrix: Switch Autonomy vs APIC-Dependent Operations',
        detail: 'EuroForge `DC-ALPHA` Behavior Under Total 3-APIC Loss (`0/3` Online):\n```\n[SURVIVES ON SWITCHES]                        [FAILS / FREEZES WITHOUT APIC]\n+------------------------------------------+  +------------------------------------------+\n| - All existing EPG/BD/L3Out forwarding   |  | - Any GUI/REST/Terraform policy writes   |\n| - Hardware zoning-rule TCAM enforcement  |  | - New VMM DVS port-group creation        |\n| - Bare-metal EPM learning & COOP sync    |  | - On-Demand policy push to new leaves    |\n| - MP-BGP & L3OUT-WAN-BGP failover        |  | - New switch LLDP/DHCP onboarding        |\n| - vPC failover & vMotion on pre-staged   |  | - APIC TechSupport, Faults & Health Score|\n|   ESXi leaf ports                        |  | - DHCP TEP renewal for cold-booted leaf  |\n+------------------------------------------+  +------------------------------------------+\n```'
      },
      {
        term: 'Why Pre-Provisioning / Immediate Resolution Protects VMM During Outages',
        title: 'Why Pre-Provisioning / Immediate Resolution Protects VMM During Outages',
        detail: 'If `EPG-APP` (`VMM-DOM-VMWARE`) uses `On-Demand` resolution and `Node 113` has never hosted an `EPG-APP` VM, `Node 113` lacks that dynamic VLAN in hardware. If `VCENTER-ALPHA-01` vMotions an `EPG-APP` VM onto a host on `Node 113` while all APICs are offline, APIC cannot push the dynamic VLAN (`fvRsDomAtt`), causing a silent drop. Using `Pre-Provision` / `Immediate` on critical `AP-ERP-3TIER` ESXi ports pre-stages the VLAN so vMotion survives even a 3-APIC outage.'
      },
      {
        term: 'Precondition & Operational Risk Warning',
        title: 'Precondition & Operational Risk Warning',
        detail: 'Preconditions: Maintain automated scheduled off-box `configExportP` backups (e.g., to `10.250.0.50`) and monitor `acidiag avread` quorum alerts continuously via OOB SNMP/Syslog directly from switches as well as APIC. Operational Risk: Never power-cycle or upgrade Nexus 9000 leaves while the APIC cluster is offline or split (`<2/3` quorum), and never wipe/re-seed an APIC cluster with an empty database while switches are running without following Cisco APIC recovery procedures (an empty APIC can push a blank policy and wipe switch configs!).'
      },
      {
        term: 'Deterministic Rollback & Cluster Recovery Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback / Recovery: If 2 of 3 APICs fail due to hardware faults, restore the failed appliances one at a time via RMA/re-image (`decommission` / `replace` healthy quorum) so the surviving APIC database replicates cleanly to the replacement nodes. Only if all 3 APICs suffer unrecoverable storage loss do you bootstrap a fresh APIC and immediately **import the latest `configExportP` backup** in `Import Mode` before reconnecting Infra VLAN `3967` to the fabric.'
      }
    ],
    cliConfigs: [
      {
        title: 'Audit Headless-Readiness: Policy Immediacy & Switch Local Concrete Policy Persistence (Simulated evidence)',
        label: 'Audit Headless-Readiness: Policy Immediacy & Switch Local Concrete Policy Persistence (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
! On APIC-ALPHA-01 (when healthy): audit VMM Domain deployment/resolution immediacy
moquery -c fvRsDomAtt -f 'fv.RsDomAtt.dn*"TEN-PRODUCTION"' | egrep "dn|instrImedcy|resImedcy"

! Check off-box automated configExportP backup policy & recent snapshots
moquery -c configExportP
moquery -c configSnapshot`
      },
      {
        title: 'Verify Switch Autonomous Control-Plane Operation Directly via Leaf OOB Console (Simulated evidence)',
        label: 'Verify Switch Autonomous Control-Plane Operation Directly via Leaf OOB Console (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
! On ALPHA-LEAF-101 (Node 111) via mgmt0 during simulated APIC outage
show system internal epm summary
show isis adjacency vrf overlay-1
show bgp ipv4 unicast summary vrf TEN-PRODUCTION:VRF-PROD
show endpoint mac 0050.56fa.0110`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `moquery -c fvRsDomAtt` shows `resImedcy: pre-provision` / `immediate` on critical `TEN-PRODUCTION` VMM bindings; `configExportP` confirms scheduled off-box backups; on `Node 111`, `EPM`, `IS-IS`, `BGP`, and `show endpoint` operate cleanly over `mgmt0` even if APIC connectivity is isolated.',
    comparisonTable: {
      title: 'ACI Fabric Behavior Across APIC Quorum States',
      headers: ['Operational Capability', '3/3 APICs Healthy', '1/3 APICs (Quorum Lost / Read-Only)', '0/3 APICs (Total Headless Mode)'],
      rows: [
        ['Existing L2/L3 Transit & Contracts', 'Normal hardware forwarding', 'Normal hardware forwarding', 'Normal hardware forwarding'],
        ['Bare-Metal Endpoint Learning (EPM/COOP)', 'Normal', 'Normal', 'Normal on running switches'],
        ['L3Out BGP / OSPF Routing Convergence', 'Normal', 'Normal', 'Normal (`ALPHA-BL-105/106` autonomous)'],
        ['New Policy / Contract / Tenant Writes', 'Allowed', 'Blocked (Read-only protection)', 'Unavailable'],
        ['New VMM Port-Group / Dynamic VLAN Push', 'Normal', 'Blocked (Writes/dynamic pushes stall)', 'Fails on unprovisioned ports'],
        ['GUI / REST Read & Fault Telemetry', 'Full cluster visibility', 'Read-only on surviving APIC', 'Unavailable (use direct switch `mgmt0`)']
      ]
    },
    troubleshooting: [
      {
        symptom: 'All 3 APICs are temporarily offline during a UCS management rack PDU failure; vMotion of an EPG-APP VM from Node 111 to Node 114 drops all VM traffic',
        causes: [
          '`EPG-APP` was configured with `VMM-DOM-VMWARE` `Resolution Immediacy = On-Demand`, and `Node 114` had no prior `EPG-APP` VMs, so `Node 114` never downloaded the dynamic VLAN (`VP-VMM-DYN`) before APIC went offline.',
          'Because `APIC-ALPHA-01/02/03` are down, `VCENTER-ALPHA-01` cannot notify APIC to push the dynamic port-group VLAN to `Node 114`.'
        ],
        resolution: [
          'Recover at least `2 of 3` APICs (`APIC-ALPHA-01/02`) to restore cluster quorum and OpFlex push to `Node 114`, or vMotion the VM back to `Node 111/112` where the VLAN is already programmed.',
          'Prevent recurrence by setting `Resolution Immediacy = Pre-Provision` (or `Immediate`) for mission-critical `AP-ERP-3TIER` VMM associations.'
        ]
      },
      {
        symptom: 'After recovering from a 3-APIC storage loss by rebuilding APIC-ALPHA-01 from scratch, reconnecting Infra VLAN 3967 threatens to wipe running leaves',
        causes: [
          'A freshly initialized APIC has an empty MIT database (`version 1`) and higher/authoritative bootstrap intent if nodes re-register against a clean controller without restoring configuration.',
          'The engineer skipped importing the off-box `configExportP` backup onto the standalone recovered APIC prior to connecting fabric uplinks.'
        ],
        resolution: [
          'Keep Infra VLAN uplinks disconnected on the rebuilt APIC until the latest encrypted `configExportP` backup is imported and verified offline.',
          'Follow Cisco APIC Full Cluster Recovery workflow (`Erase/Restore` or `Import` with exact Fabric Name, Infra VLAN `3967`, and `10.0.0.0/16` TEP pool) before re-attaching `Node 111`.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Validating Headless Switch Autonomy vs VMM Pre-Provisioning Resilience',
      objectives: [
        'Audit `fvRsDomAtt` immediacy settings in `TEN-PRODUCTION` to eliminate hidden headless vMotion traps.',
        'Verify direct leaf troubleshooting commands (`show endpoint`, `show zoning-rule`, `show bgp`) independent of APIC.'
      ],
      steps: [
        'Query `moquery -c fvRsDomAtt` on `APIC-ALPHA-01` and list any `on-demand` VMM/Physical bindings.',
        'Inspect `configExportP` to confirm off-box scheduled backups exist on `10.250.0.50`.',
        'Verify direct SSH access to `ALPHA-LEAF-101` via `mgmt0` (`10.250.0.x`) and confirm local `EPM`/`COOP`/`BGP` state matches APIC view.'
      ]
    },
    interviewQA: [
      {
        q: 'If all three EuroForge APICs (APIC-ALPHA-01/02/03) lose power at the exact same moment, does production traffic in TEN-PRODUCTION stop?',
        a: 'B1-B2: No, existing production traffic keeps flowing normally because the data plane and routing protocols run on the Nexus 9000 switches, not on the APICs. Senior Detail: `Node 111..116` and `ALPHA-SPINE-101/102` keep running IS-IS, COOP, EPM, MP-BGP (`L3OUT-WAN-BGP`), Anycast Gateways, and hardware `zoning-rule` TCAMs without APIC involvement. Bare-metal servers can even reboot or move within statically bound ports and re-learn via EPM/COOP. Only APIC-driven actions—policy edits, new switch registration, telemetry/fault dashboards, and *new* dynamic VMM VLAN allocations—pause until quorum returns. Follow-up: What happens if a leaf switch reboots while all 3 APICs are down? It loses DHCPv4 TEP renewal from APIC, risking incomplete re-onboarding until an APIC returns.',
        difficulty: 'Foundation'
      },
      {
        q: 'What is the operational difference between losing 2 out of 3 APICs vs losing 1 out of 3 APICs?',
        a: 'B1-B2: Losing 1 APIC leaves full read/write management working (2/3 quorum), whereas losing 2 APICs puts the single surviving APIC into read-only mode so it cannot corrupt the database. Senior Detail: In a 3-node cluster, `2/3` satisfies majority shard quorum, so `APIC-ALPHA-01` and `03` continue accepting REST/GUI writes and VMM updates seamlessly. If both `02` and `03` fail, the lone surviving `APIC-ALPHA-01` drops into read-only minority mode—preserving monitoring and `moquery` troubleshooting without allowing split-brain MIT edits. Follow-up: Can a switch still learn MACs and route BGP when the cluster is read-only? Yes, switch control planes are completely unaffected by APIC read-only mode.',
        difficulty: 'Intermediate'
      },
      {
        q: 'Why can a VMware vMotion succeed on some leaves and fail on others during a total APIC outage?',
        a: 'B1-B2: vMotion succeeds if the destination leaf already has the EPG VLAN programmed, and fails if the destination leaf was waiting on APIC (`On-Demand`) to push that VLAN dynamically. Senior Detail: When `EPG-APP` uses `VMM-DOM-VMWARE` with `Resolution Immediacy = On-Demand`, only leaves currently detecting LLDP/CDP from ESXi hosts *with active EPG-APP VMs* download `VP-VMM-DYN` VLANs. During an APIC outage, moving a VM to an ESXi host on `Node 114` that lacks the programmed VLAN leaves the port unconfigured. Setting `Resolution Immediacy = Pre-Provision` (and `Deployment = Immediate`) pre-programs the dynamic VLAN across all ESXi vPC leaves in `AEP-VMWARE-ESX` so vMotion remains resilient headless. Follow-up: What is the trade-off of `Pre-Provision`? Higher VLAN/TCAM consumption on every leaf attached to `AEP-VMWARE-ESX`.',
        difficulty: 'Senior'
      },
      {
        q: 'An operations manager asks: "Since the fabric runs headless without APIC, why shouldn’t we shut down the APIC cluster during non-change windows to save power and attack surface?" Defend why APIC must stay online 24/7.',
        a: 'B1-B2: Shutting down the APIC cluster blinds operations to hardware faults, breaks automated VMware/Kubernetes networking, blocks DHCP TEP renewals if a switch reloads, and violates supported recovery hygiene. Senior Detail: While headless mode is an emergency *survival* capability, running permanently without APIC eliminates real-time `faultInst` alerting (optic DOM failures, CRC bursts, PSU loss), stalls `VCENTER-ALPHA-01` dynamic port-group provisioning/auto-scaling, prevents leaf cold-boot DHCP/OpFlex sync after unexpected power glitches, and stops automated `configExportP` snapshots. Proper security hardening uses RBAC, OOB firewalling (`10.250.0.0/24`), and TLS/certificate management—not turning off the management cluster. Follow-up: How do you safely patch APICs without losing quorum? Upgrade the APIC cluster first using APIC’s rolling cluster upgrade, or ensure 2/3 nodes stay up when replacing hardware.',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Cisco APIC System Management Guide — APIC Cluster Quorum & Recovery, Release 6.0(x)', url: REFS.apicSysMgmt60 },
      { label: 'Cisco ACI Design White Paper — High Availability & Headless Fabric Behavior', url: REFS.aciDesignWp }
    ]
  });

  // =========================================================================
  // 10. aci5d3-arch-classification-local-vs-dist
  // =========================================================================
  addTopic(cisco, CAT, SUB_ARCH, {
    id: 'aci5d3-arch-classification-local-vs-dist',
    title: 'Where Endpoint Classification Occurs (sclass/pcTag), What Stays Local vs What Distributes Across Fabric',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Pinpoint exactly how and where Cisco ACI classifies packets into 16-bit sclass/pcTag values (port+VLAN, IP/MAC/uSeg, L3Out prefix, vzAny) and separate leaf-local tables from fabric-distributed state.',
    tags: ['sclass', 'pcTag', 'Classification', 'Local vs Distributed', 'L3Out Prefix', 'uSeg'],
    overview: 'To troubleshoot ACI packet drops and design scalable policies, senior engineers must know **where endpoint classification (`sclass` / `pcTag` assignment) happens** and **which state stays local to a leaf versus distributed across `DC-ALPHA`**. Every packet entering `ALPHA-LEAF-101..104` or Border Leaf `ALPHA-BL-105/106` is classified *on the ingress leaf* into a 16-bit **`sclass` (`pcTag`)** based on ingress `(Port + Encap VLAN)`, microsegmentation (`uSeg` IP/MAC/VM attribute), or L3Out prefix (`actrlPfxEntry`). While **EPG-to-VLAN/port bindings stay local** to the leaves where those ports live, **global `pcTag` definitions, contract `zoning-rules` (where needed), and `COOP` endpoint reachability distribute** across the fabric.',
    keyConcepts: [
      { term: '1. Port + Encap VLAN Classification (Standard EPGs)', detail: 'When an ERP server connected to `Node 111/112` `Eth1/10` sends a frame tagged `vlan-103`, the ingress leaf maps `(Interface Eth1/10 + VLAN 103)` directly to `EPG-DB` `pcTag` (`sclass`). Note that `vlan-103` has purely **local leaf significance**—`Node 114` could theoretically map `vlan-103` on another tenant port to a completely different EPG if using separate VLAN pools/domains.' },
      { term: '2. Attribute-Based Classification (uSeg EPGs & ESGs)', detail: 'In microsegmented Bridge Domains (`uSeg` EPGs) or **Endpoint Security Groups (ESGs)** (`APIC 5.0+` / `6.0(x)`), classification overrides `(Port + VLAN)` using inner IP subnet, MAC, or VMware tag (`VMM-DOM-VMWARE`), assigning distinct `sclass` values to VMs sharing the exact same VLAN/BD.' },
      { term: '3. L3Out Prefix Classification (External EPGs / actrlPfxEntry)', detail: 'External routers (`WAN-RTR-01/02`) attach to `L3OUT-WAN-BGP` (`Node 115/116`), where hundreds of prefixes share one SVI/routed subinterface (`vlan-3901`). `ALPHA-BL-105` cannot classify by port+VLAN alone; instead, it performs an **LPM prefix lookup** against `EXTEPG-CORP-WAN` (`172.16.0.0/12`) to stamp the external `sclass` onto packets entering `overlay-1`.' },
      { term: 'What Stays Local vs What Distributes Across Fabric', detail: '**Local to Leaf**: Physical Access Policies (`SWP/IFP/IPG`), `vlan-101..104` -> `FD_VLAN` bindings, local EPM entries, and `zoning-rules` for EPGs deployed on that leaf. **Distributed**: Unique `pcTag`/`sclass` allocation (global per VRF/tenant for `global` contracts, or VRF-scoped for `context` contracts), Spine **COOP** endpoint directory (`MAC/IP -> TEP`), `MP-BGP` external prefixes, and `vzBrCP` contract definitions.' }
    ],
    architectureDetails: [
      {
        term: 'Ingress Classification Pipeline & Local-vs-Fabric Distribution Map',
        title: 'Ingress Classification Pipeline & Local-vs-Fabric Distribution Map',
        detail: 'Where `sclass` Is Assigned & What Crosses the Fabric:\n```\n[Compute Leaf Node 113]                           [Border Leaf Node 115]\nPort Eth1/5 + vlan-101 ---> EPG-WEB (sclass 16386) L3OUT vlan-3901 + Src 172.16.5.10\n  (Local Port/Encap Map)                             ---> LPM EXTEPG-CORP-WAN (sclass 49154)\n        |                                                  |\n        +-------------------> iVXLAN Header <--------------+\n                    (Carries 16-bit sclass + VRF/BD VNID)\n        |\n        v\nDISTRIBUTED ACROSS POD 1:                          KEPT LOCAL TO TARGET LEAF:\n- COOP DB (IP/MAC -> Leaf TEP)                     - Access policies (IPG, AEP, local VLAN ID)\n- Global/VRF pcTag allocations & MP-BGP prefixes   - Hardware zoning-rules (only on leaves\n- Anycast GW MAC/IP for deployed BDs                 hosting that VRF/EPG unless Pre-Provision)\n```'
      },
      {
        term: 'pcTag Scope: Unique per VRF vs Global System-Reserved Tags',
        title: 'pcTag Scope: Unique per VRF vs Global System-Reserved Tags',
        detail: 'ACI reserves low `pcTag` numbers (`1`–`15`, `16385` etc. — e.g., `15` for `any`/`vzAny`, `14` for `BD`/infra) and assigns **unique 16-bit `pcTag` values**: `context`-scoped EPGs get unique `pcTag`s per VRF (`VRF-PROD` vs `VRF-DEV`), whereas EPGs providing/consuming **`global`-scoped contracts** (`EPG-SHARED-DNS-AD` via `CON-SHARED-DNS-AD`) receive globally unique `pcTag`s (`<= 16384` range) so `TEN-PRODUCTION` and `TEN-DEVELOPMENT` leaves never collide on `sclass` during Shared Services route-leaking.'
      },
      {
        term: 'Precondition & Operational Risk Warning',
        title: 'Precondition & Operational Risk Warning',
        detail: 'Preconditions: Confirm non-overlapping external prefixes across competing `ExtEPG`s inside `L3OUT-WAN-BGP` (avoid assigning `0.0.0.0/0` External Subnet to two different ExtEPGs in the same VRF!) and validate `Shared Services` `global` contract scope before leaking `TEN-SHARED` (`10.90.0.1/24`) into `VRF-PROD`. Operational Risk: If an L3Out `ExtEPG` lacks `External Subnets for External EPG` classification (`0.0.0.0/0` or `172.16.0.0/12`), inbound packets from `WAN-RTR-01` receive default/unclassified `sclass` and drop silently against `CON-WAN-TO-WEB` even though BGP routing is healthy.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: Before altering `EXTEPG-CORP-WAN` prefix classification or moving an EPG to a `uSeg` / `ESG` model, export `uni/tn-TEN-PRODUCTION` JSON and check `show actrlPfxEntry` on `ALPHA-BL-105`. If classification breaks external reachability (`CON-WAN-TO-WEB`), restore the prior `l3extSubnet` (`External Subnets`) entries or re-import the saved tenant snapshot to restore deterministic `sclass` stamping immediately.'
      }
    ],
    cliConfigs: [
      {
        title: 'Verify EPG pcTag Allocation & Local Port/VLAN Classification on ALPHA-LEAF-101 (Simulated evidence)',
        label: 'Verify EPG pcTag Allocation & Local Port/VLAN Classification on ALPHA-LEAF-101 (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
! On APIC-ALPHA-01: inspect pcTag values for EPGs & Shared Services
moquery -c fvAEPg -f 'fv.AEPg.dn*"TEN-PRODUCTION"' | egrep "dn|pcTag|scope"
moquery -c fvAEPg -f 'fv.AEPg.dn*"EPG-SHARED-DNS-AD"' | egrep "dn|pcTag|scope"

! On ALPHA-LEAF-101 (Node 111): verify local VLAN-to-EPG mapping
show vlan extended | grep EPG`
      },
      {
        title: 'Inspect L3Out Prefix-to-sclass Classification Table on Border Leaf ALPHA-BL-105 (Simulated evidence)',
        label: 'Inspect L3Out Prefix-to-sclass Classification Table on Border Leaf ALPHA-BL-105 (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
! On ALPHA-BL-105 (Node 115): verify EXTEPG-CORP-WAN prefix-to-pcTag mapping
moquery -c actrlPfxEntry -f 'actrl.PfxEntry.dn*"TEN-PRODUCTION:VRF-PROD"'
show zoning-rule scope 2818049 | grep 49154`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `moquery` confirms distinct `pcTag` IDs for `EPG-WEB`, `EPG-APP`, `EPG-DB`, and a globally unique `pcTag` for `EPG-SHARED-DNS-AD`; `show vlan extended` maps local `vlan-103` on `Node 111` to `EPG-DB`, while `actrlPfxEntry` on `Node 115` maps `172.16.0.0/12` to `EXTEPG-CORP-WAN` `sclass` (`49154`).',
    comparisonTable: {
      title: 'Classification Mechanisms & Fabric Distribution Scope',
      headers: ['State / Mapping Object', 'Where Classification / Lookup Occurs', 'Stays Local or Distributes?', 'EuroForge Example'],
      rows: [
        ['Port + Encap VLAN -> EPG (`fvRsPathAtt`)', 'Ingress Access Leaf (`Node 111..114`)', 'Local to leaves where bound', '`Node 113 Eth1/5 + vlan-101` -> `EPG-WEB`'],
        ['L3Out Prefix -> ExtEPG (`actrlPfxEntry`)', 'Border Leaf (`Node 115/116`) LPM lookup', 'Programmed on Border Leaves (prefix -> sclass)', '`172.16.0.0/12` -> `EXTEPG-CORP-WAN`'],
        ['Endpoint IP/MAC -> Leaf TEP (`EPM`/`COOP`)', 'Leaf EPM learns local; Spine COOP stores Pod', 'Distributed via COOP & Spine Proxy', '`10.102.1.20` -> `Node 111/112 vPC TEP`'],
        ['Contract TCAM Rules (`zoning-rule`)', 'Ingress or Egress Leaf ASIC', 'Local to leaves hosting relevant EPGs', '`CON-WEB-TO-APP` (`TCP/8443`)']
      ]
    },
    troubleshooting: [
      {
        symptom: 'WAN clients in 172.16.20.0/24 can route to EPG-WEB via L3OUT-WAN-BGP, but packets drop at Border Leaf or Egress Leaf',
        causes: [
          '`EXTEPG-CORP-WAN` has `172.16.0.0/12` checked as `Export Route Control` only, without `External Subnets for External EPG` (`import-security` classification flag), so traffic receives no matching `sclass`.',
          'Another `ExtEPG` in `VRF-PROD` also defines `0.0.0.0/0` (`External Subnets`), stealing LPM or causing unintended `sclass` overlap.'
        ],
        resolution: [
          'Check `moquery -c actrlPfxEntry` on `ALPHA-BL-105` to verify `172.16.0.0/12` maps to `EXTEPG-CORP-WAN` `pcTag`.',
          'Ensure `External Subnets for External EPG` is enabled on `172.16.0.0/12` under `EXTEPG-CORP-WAN` and avoid duplicate `0.0.0.0/0` classification across multiple ExtEPGs.'
        ]
      },
      {
        symptom: 'Shared Services DNS (10.90.0.53 in TEN-SHARED) works from TEN-PRODUCTION but fails from TEN-DEVELOPMENT after adding a new contract',
        causes: [
          '`CON-SHARED-DNS-AD` was created with `scope = tenant` or `context` instead of `global` (or `EPG-SHARED-DNS-AD` BD subnet `10.90.0.1/24` lacks `Shared between VRFs` flag), preventing cross-VRF `pcTag` distribution and route leaking.',
          'The consumer `VRF-DEV` BD (`BD-DEV-201`) lacks `Shared between VRFs` (`shared`) on its subnet (`10.201.1.1/24`) for return-route leaking into `VRF-SHARED`.'
        ],
        resolution: [
          'Confirm `CON-SHARED-DNS-AD` `scope` is `global` and exported/imported cleanly across `TEN-SHARED` -> `TEN-DEVELOPMENT`.',
          'Verify both `BD-SHARED-DNS-AD` (`10.90.0.1/24`) and `BD-DEV-201` (`10.201.1.1/24`) subnets have `Shared between VRFs` enabled, and check `show ip route vrf TEN-DEVELOPMENT:VRF-DEV` on compute leaves.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Tracing Ingress sclass Assignment & Local-vs-Distributed Policy Tables in DC-ALPHA',
      objectives: [
        'Compare standard Port+VLAN classification (`EPG-WEB`) with L3Out LPM prefix classification (`EXTEPG-CORP-WAN`).',
        'Observe `global` vs `context` `pcTag` numbering when `TEN-PRODUCTION` and `TEN-DEVELOPMENT` consume `TEN-SHARED`.'
      ],
      steps: [
        'Run `moquery -c fvAEPg` on `APIC-ALPHA-01` to record `pcTag` values for `EPG-WEB`, `EPG-DEV-APP`, and `EPG-SHARED-DNS-AD`.',
        'Inspect `show vlan extended` on `Node 113` (`EPG-WEB`) vs `Node 111` (where `EPG-WEB` is not bound) to confirm local VLAN binding scope.',
        'Check `moquery -c actrlPfxEntry` on `ALPHA-BL-105` to verify `172.16.0.0/12` `sclass` assignment.'
      ]
    },
    interviewQA: [
      {
        q: 'How does ACI classify packets arriving from an external L3Out router (WAN-RTR-01) differently from packets arriving from a bare-metal server port?',
        a: 'B1-B2: Server ports classify packets by physical port plus VLAN ID, whereas L3Out links classify packets by the external source IP prefix matching an External EPG. Senior Detail: On `Node 113` `Eth1/5`, `vlan-101` directly identifies `EPG-WEB`. On `ALPHA-BL-105`, `WAN-RTR-01` sends packets from many corporate subnets over one `vlan-3901` SVI, so `Node 115` performs an LPM lookup in `actrlPfxEntry`—matching `172.16.0.0/12` to `EXTEPG-CORP-WAN` `sclass`—before encapsulating into iVXLAN. Follow-up: What happens if you omit `External Subnets` on `EXTEPG-CORP-WAN`? The packet gets no valid `EXTEPG` `sclass` and drops against `CON-WAN-TO-WEB`.',
        difficulty: 'Foundation'
      },
      {
        q: 'If EPG-WEB is deployed only on Node 113 and EPG-APP only on Node 111, do Node 112 and Node 114 allocate VLANs or TCAM zoning-rules for them?',
        a: 'B1-B2: No, unless `Pre-Provision` is used, leaves only program local VLAN bindings and TCAM zoning-rules for the EPGs actually deployed on their ports. Senior Detail: This "policy on-demand" localization keeps `N9K-C93180YC-FX3` hardware tables compact across large fabrics. `Node 113` holds `BD-WEB-101`, `EPG-WEB`, and `CON-WEB-TO-APP` consumer TCAMs; `Node 111` holds `BD-APP-102`, `EPG-APP`, and `CON-WEB-TO-APP` provider TCAMs; `Node 114` stays completely untouched unless an `EPG-WEB` or `EPG-APP` port is bound there. Follow-up: Which table *is* shared across the pod regardless? Spine **COOP** stores all Pod 1 endpoint mappings so any leaf can resolve traffic via Hardware Proxy.',
        difficulty: 'Intermediate'
      },
      {
        q: 'Why does ACI assign a different pcTag range when an EPG participates in a `global` contract (like Shared Services DNS/AD) versus a `context` (VRF) contract?',
        a: 'B1-B2: Within one VRF, `pcTag` IDs only need to be unique inside that VRF, but cross-VRF Shared Services require a globally unique `pcTag` so two different VRFs never collide on the same ID. Senior Detail: `VRF-PROD` and `VRF-DEV` can safely reuse local `pcTag` integers (`> 16384` range) for `EPG-WEB` and `EPG-DEV-APP` because their contracts stay inside their respective VRFs (`context` scope). However, when `EPG-SHARED-DNS-AD` (`VRF-SHARED`) provides `CON-SHARED-DNS-AD` (`global` scope) to both VRFs, its `sclass` crosses VRF boundaries during route leaking—requiring APIC to allocate a fabric-wide unique global `pcTag` (`<= 16384` space) to prevent security misattribution. Follow-up: What happens if you convert a `context` contract to `global` on a live EPG? APIC may reallocate `pcTag` IDs, briefly refreshing leaf `zoning-rule` TCAM entries.',
        difficulty: 'Senior'
      },
      {
        q: 'Compare how standard EPGs classify endpoints versus Endpoint Security Groups (ESGs) in APIC 5.x/6.x—and state the migration caveats.',
        a: 'B1-B2: Traditional EPGs bind security to VLAN/port encapsulation inside a single Bridge Domain, whereas ESGs decouple security completely from network VLANs/BDs using IP, MAC, or tag selectors across multiple BDs in a VRF. Senior Detail: In EuroForge `TEN-PRODUCTION`, `EPG-WEB` (`vlan-101` in `BD-WEB-101`) ties forwarding and security together; splitting a subnet requires `uSeg` EPGs inside that same BD. **ESGs (`APIC 5.0+` / `6.0(x)`)** allow grouping servers from *different* Bridge Domains (`BD-WEB-101` + `BD-ERP-104`) under one `pcTag` using IP/tag selectors (`DOC_RELEASE_DEPENDENT`). However, EPG-to-ESG contract compatibility, hardware generation requirements (`EX/FX`+ CloudScale), and mixed `VRF` enforcement limits mean architects must validate release matrices before migrating legacy EPGs to ESGs. Follow-up: Can ESGs span multiple VRFs? No, an ESG is scoped to a single VRF (`VRF-PROD`).',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Cisco APIC Security Configuration Guide — EPGs, ESGs & Contracts, Release 6.0(x)', url: REFS.apicSecurity60 },
      { label: 'Cisco ACI Forwarding White Paper — Endpoint Classification & Zoning Rules', url: REFS.aciForwardingWp }
    ]
  });

  // =========================================================================
  // 11. aci5d3-arch-aci-vs-nxos-sda-catc
  // =========================================================================
  addTopic(cisco, CAT, SUB_ARCH, {
    id: 'aci5d3-arch-aci-vs-nxos-sda-catc',
    title: 'Technical Comparison: Catalyst Center vs APIC, SD-Access vs ACI, NX-OS EVPN vs ACI & NDFC vs APIC',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Eliminate false equivalence across Cisco fabric domains by contrasting APIC, NDFC, and Catalyst Center alongside ACI, NX-OS VXLAN EVPN, and Campus SD-Access in EuroForge hybrid deployments.',
    tags: ['ACI vs NX-OS EVPN', 'APIC vs NDFC', 'Catalyst Center', 'SD-Access', 'SGT vs EPG', 'Comparison'],
    overview: 'Engineers transitioning from Cisco Campus networks (`Catalyst 9200/9300/9500`, `Catalyst Center`, `SD-Access`) or standalone Nexus fabrics (`NX-OS`, `NDFC`) frequently draw **false equivalences**—assuming Catalyst Center manages Nexus ACI switches, NDFC is "just another APIC", or SD-Access LISP/SGT equals ACI COOP/EPG. In reality, Cisco splits enterprise networking across three purpose-built architectures: **Cisco ACI (`APIC`)** for policy-driven data center leaf-spine fabrics, **NX-OS VXLAN EVPN (`NDFC`)** for open standards-based BGP EVPN data center fabrics, and **SD-Access (`Catalyst Center` + `ISE`)** for campus wired/wireless user/IoT identity fabrics. EuroForge connects **all three**: Catalyst Center/SD-Access on the campus/plant floor bridging across `WAN-RTR-01/02` into `DC-ALPHA` ACI.',
    keyConcepts: [
      { term: 'APIC vs NDFC (Data Center Controllers — Fundamentally Different Models)', detail: '**APIC** manages **ACI-Mode** Nexus 9000 switches using proprietary OpFlex, COOP, iVXLAN, and a single centralized MIT (`policyelem`) where local switch CLI writes are blocked. **NDFC (Nexus Dashboard Fabric Controller)** manages **NX-OS Standalone** switches over SSH/NX-API by generating standard CLI templates (`feature bgp`, `feature nv overlay`), leaving standard BGP EVPN (`RFC 7432/8365`) and local switch CLI intact.' },
      { term: 'ACI vs NX-OS VXLAN EVPN (Data Plane & Multihoming Split)', detail: 'Both use VXLAN over a leaf-spine Clos underlay (`N9K-C93180YC-FX3`). However, ACI relies on **IS-IS + COOP + iVXLAN (`sclass`) + peer-link-less vPC + leaf TCAM whitelist contracts**, whereas NX-OS EVPN runs **OSPF/IS-IS/eBGP + BGP EVPN Type-2/3/5 + RFC 7348 VXLAN + traditional vPC with physical peer-link** (relying on VRFs/ACL/firewalls rather than native EPG microsegmentation).' },
      { term: 'Catalyst Center vs APIC (Campus vs Data Center Domain)', detail: '**Catalyst Center** (formerly DNA Center) automates Catalyst 9200/9300/9500 switches and Catalyst 9800 WLCs for user onboarding, Assurance, PnP, and SD-Access; it **cannot** manage or push policies to Nexus 9000 ACI fabrics. Similarly, **APIC** never manages campus Catalyst access switches or wireless APs.' },
      { term: 'SD-Access (LISP + VXLAN-GPO + SGT) vs ACI (COOP + iVXLAN + EPG/pcTag)', detail: 'Conceptually both carry group IDs inside VXLAN! **SD-Access** uses **ISE** + **LISP** Control Plane Nodes + **VXLAN-GPO** carrying **16-bit SGTs** for user/device TrustSec identity across campus buildings. **ACI** uses **COOP** + **iVXLAN** carrying **16-bit `sclass`/`pcTag`** for application-tier workload policy in the DC. Bridging them across `WAN-RTR-01/02` requires L3Out/Fusion translation or ISE-to-APIC pxGrid integration—not native VXLAN tunneling.' }
    ],
    architectureDetails: [
      {
        term: 'EuroForge Cross-Domain Fabric Boundary: Campus SD-Access to DC-ALPHA ACI',
        title: 'EuroForge Cross-Domain Fabric Boundary: Campus SD-Access to DC-ALPHA ACI',
        detail: 'Avoiding False Equivalence Across EuroForge Domains:\n```\n[CAMPUS / PLANT FLOOR]                        [WAN EDGE]          [DATA CENTER DC-ALPHA]\nCatalyst 9200/9300/9500                       WAN-RTR-01/02       Nexus 93180YC-FX3 / 9508\nController: Catalyst Center + ISE             (AS 65500)          Controller: APIC-ALPHA-01..03\nFabric:     SD-Access (LISP + VXLAN-GPO SGT)  <-- eBGP / VRF -->  Fabric: ACI (COOP + iVXLAN sclass)\n                                              (No direct VXLAN    (Or NX-OS EVPN via NDFC for\n                                               or LISP across!)    standards-based BGP EVPN DC)\n```'
      },
      {
        term: 'Why NDFC + NX-OS EVPN Exists Alongside ACI in Cisco’s Portfolio',
        title: 'Why NDFC + NX-OS EVPN Exists Alongside ACI in Cisco’s Portfolio',
        detail: 'Many senior architects ask why Cisco sells both ACI and NDFC/NX-OS EVPN on the exact same `N9K-C93180YC-FX3` hardware. Enterprises choosing **ACI** prioritize native leaf-level whitelist microsegmentation (`EPG`/`ESG`/`Contracts`), automated service-graph firewall PBR (`FW-ALPHA-HA`), and deep VMM/Kubernetes integration. Enterprises choosing **NDFC + NX-OS EVPN** prioritize open multi-vendor BGP EVPN standards, transparent NX-OS CLI troubleshooting, and lower controller lock-in.'
      },
      {
        term: 'Precondition & Operational Risk Warning',
        title: 'Precondition & Operational Risk Warning',
        detail: 'Preconditions: Confirm hardware SKU and software mode compatibility (`ACI Mode` vs `NX-OS Mode` vs `IOS-XE`) before procurement, and establish clear organizational boundaries between Campus NetOps (`Catalyst Center`/`ISE`) and DC NetOps (`APIC`/`NDO`). Operational Risk: Attempting to extend SD-Access LISP/VXLAN-GPO directly into ACI fabric leaves—or importing NX-OS CLI mental models like local `vPC peer-link` cabling into an ACI build—causes invalid hardware topologies and cross-domain outages.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: Maintain strict Layer 3 demarcation at `WAN-RTR-01/02` (`L3OUT-WAN-BGP` `AS 65100 <-> 65500`) between EuroForge’s Catalyst campus and `DC-ALPHA` ACI. When testing ISE-to-APIC TrustSec SGT-to-EPG mapping or NDFC-to-ACI Multi-Site interconnections, stage changes in a dedicated `TEN-DEVELOPMENT` VRF (`VRF-DEV`) with a pre-change `configSnapshot` so any policy/route-leak mismatch rolls back cleanly without touching `VRF-PROD` or campus SD-Access.'
      }
    ],
    cliConfigs: [
      {
        title: 'Contrast ACI APIC/Switch Inspection vs NX-OS EVPN Inspection Commands (Simulated evidence)',
        label: 'Contrast ACI APIC/Switch Inspection vs NX-OS EVPN Inspection Commands (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
! ACI Mode (APIC / ALPHA-LEAF-101): IS-IS overlay-1, COOP, iVXLAN sclass/zoning-rule
show isis adjacency vrf overlay-1
show endpoint vrf TEN-PRODUCTION:VRF-PROD
show zoning-rule scope 2818049

! Compare mentally against NX-OS Standalone EVPN (NDFC-managed, NOT ACI Mode):
! show bgp l2vpn evpn summary
! show nve peers
! show l2route evpn mac-ip all`
      },
      {
        title: 'Verify L3Out Demarcation Between Campus WAN (AS 65500) and ACI (AS 65100) (Simulated evidence)',
        label: 'Verify L3Out Demarcation Between Campus WAN (AS 65500) and ACI (AS 65100) (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
! On ALPHA-BL-105 (Node 115): verify clean eBGP L3 boundary toward Campus/WAN
show bgp ipv4 unicast summary vrf TEN-PRODUCTION:VRF-PROD
show ip route vrf TEN-PRODUCTION:VRF-PROD 172.16.0.0/12
moquery -c l3extOut -f 'l3ext.Out.name=="L3OUT-WAN-BGP"'`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): On `ALPHA-LEAF-101`, `IS-IS`, `EPM`, and `zoning-rule` verify ACI-mode operation; on `ALPHA-BL-105`, `show bgp ipv4 unicast summary` confirms clean eBGP `AS 65100 <-> 65500` demarcation isolating `DC-ALPHA` ACI internals from Campus Catalyst / SD-Access routing.',
    comparisonTable: {
      title: 'Cisco Fabric & Controller Architecture Matrix (Zero False Equivalence)',
      headers: ['Dimension', 'Cisco ACI (APIC)', 'NX-OS VXLAN EVPN (NDFC)', 'Campus SD-Access (Catalyst Center)'],
      rows: [
        ['Target Domain', 'Data Center Clos Fabric', 'Data Center Clos Fabric', 'Campus / Plant Wired & Wireless Access'],
        ['Hardware / OS', 'Nexus 9000 (ACI Mode image)', 'Nexus 9000 (NX-OS Standalone)', 'Catalyst 9200/9300/9500/9600 (IOS-XE) + 9800 WLC'],
        ['Controller Model', 'APIC (OpFlex/MIT; locks local CLI writes)', 'NDFC (SSH/NX-API CLI template automation)', 'Catalyst Center + ISE (REST/NETCONF/pxGrid)'],
        ['Control Plane', 'IS-IS (`overlay-1`) + COOP + MP-BGP (L3Out)', 'IGP/BGP Underlay + BGP EVPN (RFC 7432/8365)', 'IS-IS Underlay + LISP (Mapping System)'],
        ['Encapsulation & Security Tag', 'iVXLAN (`sclass` / `pcTag` + leaf TCAM contracts)', 'RFC 7348 VXLAN (VRF/ACL/external firewall)', 'VXLAN-GPO (`SGT` + TrustSec SGACL + ISE)']
      ]
    },
    troubleshooting: [
      {
        symptom: 'A campus network engineer attempts to onboard a Nexus 93180YC-FX3 into Catalyst Center or expects show bgp l2vpn evpn inside Pod 1 ACI',
        causes: [
          'False equivalence between Campus Catalyst Center / NX-OS EVPN and ACI Mode: Catalyst Center does not manage Nexus 9000 ACI switches, and single-pod ACI does not use BGP EVPN Type-2/5 between leaves.',
          'The engineer is searching for NX-OS Standalone EVPN CLI outputs (`show nve peers`, `show bgp l2vpn evpn`) on an ACI-mode switch.'
        ],
        resolution: [
          'Verify switch mode with `show version` (ACI Mode vs NX-OS Standalone) and direct ACI fabric onboarding to `APIC-ALPHA-01`.',
          'Use ACI-native commands (`show endpoint`, `show isis dteps vrf overlay-1`, `show coop internal info`) to inspect ACI overlay reachability.'
        ]
      },
      {
        symptom: 'Campus user VLANs with ISE SGTs lose TrustSec identity tags after traversing WAN-RTR-01 into DC-ALPHA TEN-PRODUCTION',
        causes: [
          'Standard eBGP IP routing over `L3OUT-WAN-BGP` strips Campus VXLAN-GPO SGT headers at the Fusion/WAN boundary because ACI `sclass` is independent of Campus SGTs.',
          'ISE-to-APIC pxGrid integration (`TrustSec-ACI` mapping) or inline CMD SGT propagation was never configured between ISE and `APIC-ALPHA-01`.'
        ],
        resolution: [
          'Verify whether `VRF-PROD` security relies on `EXTEPG-CORP-WAN` IP prefix classification (`172.16.0.0/12`) or requires ISE-to-APIC pxGrid SGT-to-External-EPG synchronization.',
          'Validate `EXTEPG-CORP-WAN` subnet definitions (`actrlPfxEntry`) on `ALPHA-BL-105/106` to ensure campus subnets receive the expected `sclass` regardless of SGT stripping.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Mapping Functional Equivalents & Demarcation Points Across ACI, NX-OS EVPN & SD-Access',
      objectives: [
        'Contrast ACI `overlay-1` IS-IS/COOP/iVXLAN commands against NX-OS EVPN and Campus SD-Access architectures.',
        'Verify clean `L3OUT-WAN-BGP` eBGP demarcation (`AS 65100 <-> 65500`) between EuroForge Campus and `DC-ALPHA`.'
      ],
      steps: [
        'Inspect `show isis dteps vrf overlay-1` and `show endpoint` on `ALPHA-LEAF-101` to map ACI equivalents of `show nve peers` and `show l2route evpn`.',
        'Verify `L3OUT-WAN-BGP` (`ALPHA-BL-105`) routes campus `172.16.0.0/12` cleanly via standard IPv4 eBGP without leaking internal VXLAN headers.',
        'Document which controller (`Catalyst Center`, `APIC`, `NDFC`) owns each EuroForge device tier.'
      ]
    },
    interviewQA: [
      {
        q: 'What is the fundamental architectural difference between Cisco NDFC and Cisco APIC when both manage Nexus 93180YC-FX3 switches?',
        a: 'B1-B2: NDFC automates standard NX-OS Standalone switches running open BGP EVPN via CLI templates, whereas APIC controls ACI-mode switches running a proprietary OS, COOP, and OpFlex policy engine where local config writes are disabled. Senior Detail: On identical `N9K-C93180YC-FX3` CloudScale hardware, `NX-OS` + `NDFC` keeps local CLI, `show bgp l2vpn evpn`, and standard vPC peer-links intact—so if NDFC goes down or is removed, switches remain standard autonomous BGP EVPN devices. In `ACI`, APIC pushes an object model (`policyelem`) that compiles into `iVXLAN` `sclass` and leaf TCAM contracts, offering tighter native microsegmentation at the cost of platform lock-in. Follow-up: Can you switch a Nexus 93180YC-FX3 between modes? Yes, via an offline maintenance wipe, bootflash image swap, and re-onboarding.',
        difficulty: 'Foundation'
      },
      {
        q: 'Why is saying "SD-Access is just ACI for the Campus" a dangerous oversimplification?',
        a: 'B1-B2: While both use VXLAN encapsulation and group tags, SD-Access uses LISP, Catalyst IOS-XE, and ISE SGTs for user mobility, whereas ACI uses IS-IS/COOP, Nexus 9000, and EPG Contracts for server tiers. Senior Detail: In SD-Access (`Catalyst 9200/9300/9500`), endpoints roam wirelessly across floors via 802.1X/MAB authenticated by **ISE**, tracked in **LISP** Map-Servers, and tagged with **SGTs** inside **VXLAN-GPO**. In ACI (`DC-ALPHA`), workloads attach statically or via `VCENTER-ALPHA-01` VMM, register in Spine **COOP**, and carry **EPG `sclass`** inside **iVXLAN**. You cannot directly peer ACI `overlay-1` with SD-Access LISP; they integrate via clean L3 handoffs (`L3OUT-WAN-BGP`) or ISE pxGrid SGT-to-EPG mapping. Follow-up: Which tool manages EuroForge’s Catalyst 9500 campus core? Catalyst Center, never APIC.',
        difficulty: 'Intermediate'
      },
      {
        q: 'Compare how Nexus VXLAN EVPN (NDFC) and Cisco ACI handle east-west microsegmentation between two servers inside the same subnet.',
        a: 'B1-B2: Standard NX-OS VXLAN EVPN forwards same-subnet traffic freely at L2 without checking policies, whereas ACI can isolate or contract traffic within a Bridge Domain using separate EPGs, Intra-EPG Isolation, or ESGs. Senior Detail: In NX-OS EVPN, east-west microsegmentation inside one VLAN typically requires Private VLANs, VACLs, or hairpinning through an external firewall. In ACI `DC-ALPHA`, two EPGs can share one `fvBD` subnet while enforcing `vzBrCP` whitelist contracts in leaf TCAM, or a single EPG (`EPG-WEB`) can enable `Intra-EPG Isolation` to block lateral VM-to-VM traffic on the exact same leaf at line rate. Follow-up: Does NX-OS EVPN have *any* equivalent? Only external firewall PBR/inspection or host-based firewalls, unless combined with specialized security overlays.',
        difficulty: 'Senior'
      },
      {
        q: 'EuroForge CTO asks whether to deploy Cisco ACI or NDFC-managed NX-OS VXLAN EVPN for a brand-new greenfield factory data center (DC-BETA). Frame the decision criteria neutrally.',
        a: 'B1-B2: Choose ACI if built-in leaf microsegmentation, firewall PBR service graphs, and tight VMware VMM automation are top priorities; choose NDFC NX-OS EVPN if open standards, team CLI familiarity, and minimal vendor lock-in matter most. Senior Detail: Present a balanced TCO and capability trade-off: **ACI** excels when EuroForge wants unified whitelist contracts (`EPG`/`ESG`), automated `FW-ALPHA-HA` Service Graph insertion, and multi-site orchestration via `NDO-CLUSTER-01`—especially if team skillsets invest in APIC/REST automation. **NX-OS EVPN + NDFC** excels when engineers already know BGP/EVPN/OSPF, want multi-vendor DCI interoperability (`RFC 7432/8365`), or want an exit path without proprietary `sclass`/APIC migration friction. Follow-up: Can NDO manage both ACI and NX-OS EVPN fabrics? Yes, Nexus Dashboard Orchestrator supports cross-fabric orchestration across ACI and NDFC-managed EVPN sites.',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Cisco Nexus Dashboard Fabric Controller (NDFC) Configuration Guide 12.1(3)', url: REFS.ndfcFabric121 },
      { label: 'Cisco Catalyst Center (DNA Center) User Guide — SD-Access Architecture', url: REFS.catCenterUg235 },
      { label: 'Cisco Nexus 9000 NX-OS VXLAN Configuration Guide 10.4(x)', url: REFS.nxVxlan104 }
    ]
  });

  // =========================================================================
  // 12. aci5d3-arch-migration-readiness-foundation
  // =========================================================================
  addTopic(cisco, CAT, SUB_ARCH, {
    id: 'aci5d3-arch-migration-readiness-foundation',
    title: 'Translating Campus Catalyst 9200/9300/9500 & VLAN Experience to ACI Architecture Selection',
    level: 'Foundation',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Bridge senior Catalyst 9200/9300/9500 IOS-XE engineers into Cisco ACI architecture and Day-0 readiness in EuroForge, mapping familiar VLAN/SVI/VRF/ACL concepts safely to ACI migration patterns.',
    tags: ['Catalyst to ACI', 'Migration Readiness', 'VLAN Mapping', 'Network-Centric', 'Application-Centric', 'Cutover'],
    overview: 'Experienced Catalyst `9200/9300/9500` engineers already understand 80% of the networking physics behind ACI—VLANs, SVIs, VRFs, LACP port-channels, and BGP—yet struggle during ACI adoption because the **naming, policy boundaries, and migration order** invert traditional habits. When EuroForge migrates legacy Catalyst/Nexus racks into `DC-ALPHA` (`Pod 1`), architects choose between two phased adoption models: **Network-Centric Mode** (`1 VLAN = 1 BD = 1 EPG`, temporarily `unenforced` VRF or `Preferred Group`, preserving familiar migration parity) and **Application-Centric Mode** (`AP-ERP-3TIER` with multi-EPG whitelist contracts and `enforced` `VRF-PROD`). Mastering this translation prevents dangerous Day-1 cutover mistakes.',
    keyConcepts: [
      { term: 'Mental Translation Map: Catalyst IOS-XE -> Cisco ACI', detail: 'Every Catalyst construct maps cleanly to an ACI object: `VRF` -> `fvCtx` (`VRF-PROD`), `interface Vlan101` (SVI) -> `fvBD` (`BD-WEB-101` Anycast GW `10.101.1.1/24`), `VLAN 101` port membership -> `fvAEPg` (`EPG-WEB`) + `fvRsPathAtt` (`vlan-101`), `Port-Channel` -> `IPG-VPC-SRV-LACP` (`vPC`), and `IP ACL` -> `vzBrCP` Contract + `vzFilter`.' },
      { term: 'Network-Centric Migration Bridge (Phase 1 Parity)', detail: 'Migrating 40 legacy Catalyst VLANs directly into strict `enforced` ACI contracts on cutover night invites outages from undocumented backup/monitoring ports. **Network-Centric mode** maps each legacy VLAN 1:1 to a `BD` + `EPG` with `arp-flood = on` (initially) and `Preferred Group` / `unenforced` VRF—moving the Anycast Gateway safely into ACI first.' },
      { term: 'Application-Centric Hardening (Phase 2 Microsegmentation)', detail: 'Once workloads stabilize inside `DC-ALPHA` and flow telemetry confirms exact application dependencies (`TCP/8443` Web->App, `TCP/5432` App->DB), engineers transition `VRF-PROD` to `enforced`, bind `CON-WEB-TO-APP` and `CON-APP-TO-DB`, disable unnecessary `arp-flood`, and adopt `VMM-DOM-VMWARE` dynamic port-groups.' },
      { term: 'Day-0 Architecture Selection & L2 Bridge Safeguards (MCP & Spanning-Tree)', detail: 'During phased Catalyst-to-ACI L2 migrations (bridging a legacy Catalyst `9500` trunk into `ALPHA-LEAF-101` while servers move rack-by-rack), ACI leaves do not run STP! Engineers must enable **MCP (MisCabling Protocol)** across `IPG-VPC-SRV-LACP`, verify `Trombone/Gateway` ownership (never leave both Catalyst HSRP and ACI BD Anycast Gateway active on the same subnet simultaneously!), and plan a crisp gateway cutover.' }
    ],
    architectureDetails: [
      {
        term: 'Phased Catalyst 9500 Core to EuroForge DC-ALPHA ACI Migration Architecture',
        title: 'Phased Catalyst 9500 Core to EuroForge DC-ALPHA ACI Migration Architecture',
        detail: 'Safe Two-Phase Catalyst-to-ACI Cutover Blueprint:\n```\nPHASE 1: L2 Extension Bridge (Catalyst 9500 holds Default Gateway HSRP)\n[Cat 9500 Core (SVI 10.101.1.1 HSRP)] ===L2 Trunk (vlan 101)===> [ALPHA-LEAF-101 (EPG-WEB)]\n  * ACI BD-WEB-101: L2-only (unicast routing=OFF), arp-flood=ON, MCP=ON!\n  * Migrate hosts rack-by-rack without changing IPs or dropping traffic.\n\nPHASE 2: Gateway Cutover & Application-Centric Hardening\n  1. Shut Cat 9500 SVI 101; enable BD-WEB-101 unicast routing=ON (10.101.1.1/24 Anycast GW)\n  2. Shift North-South routing from Cat 9500 to ALPHA-BL-105/106 (L3OUT-WAN-BGP)\n  3. Enable VRF-PROD Enforced + CON-WEB-TO-APP / CON-APP-TO-DB; decommission L2 trunk\n```'
      },
      {
        term: 'Why Running Dual Default Gateways (HSRP + ACI Anycast GW) Breaks Migrations',
        title: 'Why Running Dual Default Gateways (HSRP + ACI Anycast GW) Breaks Migrations',
        detail: 'A classic Catalyst migration error is configuring `10.101.1.1/24` on `BD-WEB-101` with `Unicast Routing = ON` while the legacy Catalyst `9500` SVI `10.101.1.1/24` is still up across a migration L2 trunk! Both devices respond to ARP for `10.101.1.1` with different MACs (`HSRP vMAC` vs `ACI Anycast MAC`), creating intermittent blackholes. Always leave `Unicast Routing = OFF` on the ACI BD until the exact moment the Catalyst SVI is shut down.'
      },
      {
        term: 'Precondition & Operational Risk Warning',
        title: 'Precondition & Operational Risk Warning',
        detail: 'Preconditions: Inventory every Catalyst `9200/9300/9500` VLAN, SVI IP, HSRP MAC, static route, and port-channel LACP setting; enable **MCP (`Miscabling Protocol`)** globally on APIC (`mcpInstPol`) and on access IPGs before connecting any legacy L2 migration trunk. Operational Risk: Leaving `STP` assumptions unchecked when dual-homing a legacy Catalyst switch into two ACI leaves without a proper vPC creates an external L2 forwarding loop because ACI leaves do not run STP BPDUs to block redundant ports.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: Execute gateway cutover one VLAN/BD at a time (`BD-WEB-101` first) during a defined maintenance window with pre-staged `configSnapshot` on `APIC-ALPHA-01` and `rollback` script on Catalyst `9500`. If post-cutover routing fails, set `BD-WEB-101` `unicastRoute` back to `no` (`L2-only`), re-execute `no shutdown` on Catalyst `9500` `interface Vlan101`, and clear ARP caches—restoring pre-cutover forwarding in under 60 seconds.'
      }
    ],
    cliConfigs: [
      {
        title: 'Verify Global MCP Protection & L2-Only Bridge Domain Staging During Migration (Simulated evidence)',
        label: 'Verify Global MCP Protection & L2-Only Bridge Domain Staging During Migration (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
! On APIC-ALPHA-01: confirm global Miscabling Protocol (MCP) & Phase-1 L2-only BD flags
moquery -c mcpInstPol
moquery -c fvBD -f 'fv.BD.dn*"TEN-PRODUCTION"' | egrep "dn|unicastRoute|arpFlood|unkMacUcastAct"`
      },
      {
        title: 'Verify Gateway Ownership & ARP Convergence After Catalyst-to-ACI SVI Cutover (Simulated evidence)',
        label: 'Verify Gateway Ownership & ARP Convergence After Catalyst-to-ACI SVI Cutover (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
! On ALPHA-LEAF-101 (Node 111): verify Anycast GW active & zero conflicting MAC flaps
show ip interface brief vrf TEN-PRODUCTION:VRF-PROD
show endpoint ip 10.101.1.1
show mcp internal info global
show system internal epm counters`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `mcpInstPol` confirms `adminSt: enabled` (`per-vlan` MCP enabled in APIC `6.0(x)`); during Phase 1 `BD-WEB-101` shows `unicastRoute: no`, and post-cutover Phase 2 shows `unicastRoute: yes` with `10.101.1.1/24` active on `Node 111..114` and zero MCP loop error-disables.',
    comparisonTable: {
      title: 'Catalyst IOS-XE Construct Mapping & Network-Centric vs Application-Centric ACI Modes',
      headers: ['Catalyst 9200/9300/9500 Concept', 'ACI Network-Centric Mode (Phase 1)', 'ACI Application-Centric Mode (Phase 2)'],
      rows: [
        ['`vrf definition PROD`', '`fvCtx` (`VRF-PROD`, `unenforced` or `Preferred Group`)', '`fvCtx` (`VRF-PROD`, `enforced` whitelist)'],
        ['`vlan 101` + `interface Vlan101`', '1:1 `BD-101` (`arp-flood=on`) + `EPG-101`', '`BD-WEB-101` (`arp-flood=off`, `proxy`) + `EPG-WEB`'],
        ['`ip access-group` ACLs', 'Minimal/Open (`vzAny` or `Preferred Group`)', 'Explicit `vzBrCP` contracts (`CON-WEB-TO-APP`)'],
        ['`channel-group mode active`', '`IPG-VPC-SRV-LACP` (`vPC` with `MCP` enabled)', '`IPG-VPC-SRV-LACP` + `VMM-DOM-VMWARE` dynamic vPC'],
        ['Best Fit Use Case', 'Low-risk lift-and-shift from Catalyst/Nexus', 'Greenfield or hardened microsegmented workloads']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Hosts migrated to ALPHA-LEAF-101 (EPG-WEB) experience 50% packet loss to their default gateway 10.101.1.1 across the Catalyst 9500 migration trunk',
        causes: [
          'Both Catalyst `9500` (`interface Vlan101` HSRP) and ACI `BD-WEB-101` (`unicastRoute = yes`) are advertising `10.101.1.1` on the bridged VLAN simultaneously.',
          'Hosts cache alternating ARP replies between the Catalyst HSRP MAC and the ACI Anycast Gateway MAC.'
        ],
        resolution: [
          'Disable `Unicast Routing` (`unicastRoute = no`) on `BD-WEB-101` immediately if Catalyst `9500` is still the active L3 gateway, OR `shutdown` Catalyst `9500` `Vlan101` if ACI has taken over routing.',
          'Clear ARP (`clear ip arp` / gratuitous ARP) on connected hosts and verify `show endpoint ip 10.101.1.1` shows only one owner.'
        ]
      },
      {
        symptom: 'A migration trunk port connecting a legacy Catalyst 9300 access switch to ALPHA-LEAF-101 suddenly enters err-disabled (MCP loop detected)',
        causes: [
          'A looping patch cable or misconfigured non-vPC dual-link on the legacy Catalyst `9300` looped an ACI MCP PDU back onto another ACI leaf port.',
          'Because ACI leaves do not run STP to block external loops, **MCP** intervened and shut down the offending interface/VLAN to protect `DC-ALPHA`.'
        ],
        resolution: [
          'Inspect `show mcp internal info global` and `moquery -c faultInst -f \'fault.Inst.code=="F2536"\'` to identify the exact looping port and VLAN.',
          'Correct the Catalyst `9300` port-channel/STP configuration so external dual-links terminate on a valid ACI vPC (`IPG-VPC-SRV-LACP`), then re-enable the port in APIC.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Executing a Phased Catalyst-to-ACI Migration Readiness Audit for TEN-PRODUCTION',
      objectives: [
        'Translate a Catalyst `9500` VLAN/SVI/VRF/ACL inventory into a two-phase ACI `Network-Centric` -> `Application-Centric` plan.',
        'Verify `MCP` loop protection and safe `L2-only` -> `Anycast Gateway` cutover flags.'
      ],
      steps: [
        'Map Catalyst `Vlan101..104` and `VRF PROD` to `BD-WEB-101..BD-ERP-104`, `EPG-WEB..EPG-ERP-MFG`, and `VRF-PROD`.',
        'Verify `moquery -c mcpInstPol` confirms MCP is globally active with per-VLAN loop detection enabled.',
        'Walk through the Phase-1 (`unicastRoute: no`) to Phase-2 (`unicastRoute: yes` + `VRF-PROD enforced`) rollback checklist.'
      ]
    },
    interviewQA: [
      {
        q: 'How do you translate familiar Catalyst 9500 constructs (VLAN, SVI, VRF, Port-Channel, ACL) to Cisco ACI equivalents?',
        a: 'B1-B2: A Catalyst VRF maps to an ACI Tenant VRF (`fvCtx`), an SVI maps to a Bridge Domain (`fvBD`), port VLAN assignment maps to an EPG (`fvAEPg`), Port-Channels map to Access IPGs/vPCs, and ACLs map to Contracts (`vzBrCP`). Senior Detail: Unlike Catalyst where `interface Vlan101` lives on one or two core switches, `BD-WEB-101` programs `10.101.1.1/24` as a distributed Anycast Gateway on every deployed leaf. And `vlan-101` on `Node 113` `Eth1/5` is merely a local port encap mapped into `EPG-WEB` via the Access Policy chain (`SWP`->`IFP`->`IPG`->`AEP`->`Domain`->`VLAN Pool`). Follow-up: Which single Catalyst concept has *no* fabric-wide active equivalent inside ACI? Spanning Tree Protocol (`STP`) inside the fabric core—ACI replaces it with routed Clos ECMP and `MCP` at the edge.',
        difficulty: 'Foundation'
      },
      {
        q: 'Why do most brownfield Catalyst-to-ACI migrations start in "Network-Centric" mode before transitioning to "Application-Centric" contracts?',
        a: 'B1-B2: Network-centric mode keeps a simple 1-to-1 mapping of VLANs to Bridge Domains and EPGs with permissive routing so you can migrate servers without breaking undocumented application ports. Senior Detail: Legacy Catalyst environments rarely have a 100% accurate firewall matrix of every ephemeral backup, monitoring, or RPC port. Trying to jump straight into `VRF-PROD` `enforced` whitelist contracts during a physical rack cutover mixes layer-1/2 migration risk with security-policy risk. Moving in Phase 1 (`1 VLAN = 1 BD = 1 EPG`, `Preferred Group` or `unenforced`, `arp-flood=on`) stabilizes the fabric, after which Phase 2 turns on `enforced` contracts safely. Follow-up: What must you check before enabling `enforced` in Phase 2? Contract hit/drop logs and flow telemetry covering at least one full business cycle.',
        difficulty: 'Intermediate'
      },
      {
        q: 'During a phased Catalyst 9500-to-ACI L2 migration, why must `Unicast Routing` stay OFF on BD-WEB-101 until the Catalyst SVI is shut down, and how does ACI protect against loops on that trunk?',
        a: 'B1-B2: Keeping `Unicast Routing` off avoids having two conflicting `10.101.1.1` gateways on the same subnet, while ACI MCP (MisCabling Protocol) protects against external loops because ACI does not run STP. Senior Detail: If both Catalyst `9500` HSRP and ACI `BD-WEB-101` Anycast GW answer ARP for `10.101.1.1`, traffic flaps between routers and breaks stateful flows or L3Out return paths. Meanwhile, because ACI leaves forward STP BPDUs transparently rather than blocking ports via STP, enabling **MCP** (`mcpInstPol`) causes `Node 111` to send periodic multicast MCP frames (`01:80:c2...` / Cisco ethertype) and immediately err-disable a port or VLAN if a loop bounces those frames back. Follow-up: What legacy Catalyst feature must also be verified alongside MCP? BPDU Guard on server-facing ports and clean vPC LACP toward any dual-homed Catalyst switch.',
        difficulty: 'Senior'
      },
      {
        q: 'A senior Catalyst engineer asks why they shouldn’t just stretch all 200 legacy campus/server VLANs across a single Bridge Domain and put every server in one giant EPG to "keep ACI simple". Defend why that architecture fails.',
        a: 'B1-B2: Putting 200 subnets or all servers in one giant Bridge Domain/EPG creates a massive broadcast failure domain and throws away ACI’s security segmentation and Anycast routing benefits. Senior Detail: First, collapsing multiple legacy VLANs into one `fvBD` merges broadcast/ARP domains and breaks subnet-specific DHCP/L3Out advertisement (`BD` is the broadcast and public-subnet unit). Second, placing all servers inside a single EPG disables inter-tier `zoning-rule` contract enforcement (since intra-EPG traffic is permitted by default), turning an expensive ACI fabric into a dumb L2 switch. Proper ACI architecture preserves per-subnet Bridge Domains (`BD-WEB-101..BD-ERP-104`) and groups workloads by security tier (`EPG-WEB`, `EPG-APP`, `EPG-DB`)—starting network-centric if needed, never collapsing everything into one flat EPG. Follow-up: When *can* multiple subnets live on one BD? Only intentional secondary/migration subnets sharing the exact same L2 broadcast domain and security boundary.',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Cisco APIC Getting Started Guide — Migrating to Cisco ACI, Release 6.0(x)', url: REFS.apicGettingStarted60 },
      { label: 'Cisco APIC Layer 2 Networking Guide — Bridge Domains & MCP, Release 6.0(x)', url: REFS.apicL2Config60 }
    ]
  });
})();
