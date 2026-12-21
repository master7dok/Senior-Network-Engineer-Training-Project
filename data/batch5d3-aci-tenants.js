/**
 * Batch 5D.3 Cisco ACI Expert Masterclass — Module D: Tenants, VRFs, Bridge Domains & EPGs (15 Topics)
 * - Category: aci-expert-masterclass
 * - Subcategory: aci-tenants-vrf-bd-epg (D. Tenants, VRFs, Bridge Domains and EPGs)
 * - Topic IDs: aci5d3-ten-*
 *
 * Reference Environment: EuroForge Precision Manufacturing GmbH (ACI_REFERENCE_ENVIRONMENT.md)
 * - DC-ALPHA (Pod 1): APIC-ALPHA-01/02/03 (10.250.0.11/.12/.13/24), ALPHA-SPINE-101/102,
 *   ALPHA-LEAF-101..104 (Node 111..114, N9K-C93180YC-FX3), ALPHA-BL-105/106 (Node 115/116)
 * - Tenants: TEN-PRODUCTION (VRF-PROD, BD-WEB-101..BD-ERP-104, AP-ERP-3TIER, L3OUT-WAN-BGP),
 *   TEN-DEVELOPMENT (VRF-DEV, BD-DEV-201, AP-DEV-SANDBOX), TEN-SHARED (VRF-SHARED, BD-SHARED-DNS-AD)
 *
 * Governance notes:
 * - All CLI, moquery, show endpoint, show zoning-rule, and REST payloads are Simulated evidence (Device tested: 0).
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

  const SUB_TEN = {
    id: 'aci-tenants-vrf-bd-epg',
    name: 'D. Tenants, VRFs, Bridge Domains and EPGs',
    summary: 'Logical ACI tenant policy model on APIC 6.0(x): production vs built-in common/mgmt/infra tenants, VRF enforcement modes (enforced vs unenforced), Bridge Domain L2/L3 flags, fvSubnet scopes (private/public/shared), Application Profiles, EPG classification vs VLAN encapsulation, Endpoint Security Groups (fvESg), worked multi-BD/3-tier/shared-services/OT-isolation designs, and MIT dependency troubleshooting.'
  };

  const PLAT = 'Cisco Nexus 9000 ACI Mode (APIC 6.0(x)) — Simulated evidence';

  const REFS = {
    apicFundamentals60: 'https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/6x/fundamentals/cisco-apic-fundamentals-configuration-guide-60x.html',
    apicBasicConfig60: 'https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/6x/basic-configuration/cisco-apic-basic-configuration-guide-60x.html',
    apicL2Config60: 'https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/6x/l2-configuration/cisco-apic-layer-2-networking-configuration-guide-60x.html',
    apicL3Config60: 'https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/6x/l3-configuration/cisco-apic-layer-3-networking-configuration-guide-60x.html',
    apicSecurity60: 'https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/6x/security-configuration/cisco-apic-security-configuration-guide-60x.html',
    aciTroubleshoot60: 'https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/6x/troubleshooting/cisco-apic-troubleshooting-guide-60x.html',
    aciForwardingWp: 'https://www.cisco.com/c/en/us/td/docs/dcn/whitepapers/cisco-aci-forwarding-white-paper.html',
    aciDesignWp: 'https://www.cisco.com/c/en/us/solutions/collateral/data-center-virtualization/application-centric-infrastructure/white-paper-c11-737909.html'
  };

  // =========================================================================
  // 1. aci5d3-ten-tenant-architecture-common-mgmt-infra
  // =========================================================================
  addTopic(cisco, CAT, SUB_TEN, {
    id: 'aci5d3-ten-tenant-architecture-common-mgmt-infra',
    title: 'Tenant Architecture (TEN-PRODUCTION, TEN-DEVELOPMENT, TEN-SHARED) & Built-In common, mgmt, infra Tenants',
    level: 'Foundation',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Structure EuroForge multi-tenant logical isolation across user tenants (TEN-PRODUCTION, TEN-DEVELOPMENT, TEN-SHARED) while cleanly scoping built-in common, mgmt, and infra system tenants in APIC 6.0(x).',
    tags: ['fvTenant', 'common', 'mgmt', 'infra', 'Multi-Tenancy', 'RBAC'],
    overview: 'In Cisco ACI, a **Tenant (`fvTenant`)** is the top-level logical container for policy, routing (`fvCtx`), L2 switching (`fvBD`), application security (`fvAp` / `fvAEPg`), L3Outs, and Role-Based Access Control (RBAC) security domains. EuroForge separates workloads into dedicated user tenants—`TEN-PRODUCTION`, `TEN-DEVELOPMENT`, and `TEN-SHARED`—alongside the three built-in system tenants created automatically on every APIC cluster: **`common`**, **`mgmt`**, and **`infra`**. Misusing `common` as a dumping ground for production VRFs or placing user endpoints in `infra` violates multi-tenant blast-radius boundaries and introduces irreversible operational risk.',
    keyConcepts: [
      { term: 'User-Defined Tenants (`TEN-PRODUCTION`, `TEN-DEVELOPMENT`, `TEN-SHARED`)', detail: 'User tenants isolate routing tables, contract scopes, and administrative RBAC domains. Objects inside `TEN-PRODUCTION` are invisible to `TEN-DEVELOPMENT` unless explicitly exported via a `vzBrCPIf` Contract Interface and `global` scope contract.' },
      { term: 'Built-In `common` Tenant (Global Visibility & Blast-Radius Risk)', detail: 'Objects created in `common` (contracts, filters, L3Outs, or shared `default` VRF) are automatically visible to all user tenants. EuroForge permits only read-only baseline filters or explicitly governed shared contracts in `common`, avoiding shared production BDs there.' },
      { term: 'Built-In `mgmt` Tenant (`oob` vs `inb` Management Plane)', detail: 'Holds `oob` (Out-of-Band `10.250.0.11/.12/.13/24`) and `inb` (In-Band) node management EPGs (`mgmtOoB`, `mgmtInB`) plus management contracts controlling SSH, HTTPS, SNMP, and syslog access to APICs, spines, and leaves.' },
      { term: 'Built-In `infra` Tenant (`overlay-1` Underlay Protection)', detail: 'Owns the fabric TEP pool (`10.0.0.0/16`), Infra VLAN (`3967`), `overlay-1` VRF, APIC-to-leaf OpFlex control channels, and VXLAN/AVE fabric services. Never place application workloads or custom user VRFs inside `infra`.' }
    ],
    architectureDetails: [
      {
        term: 'EuroForge Tenant Hierarchy & Built-In Tenant Boundaries',
        title: 'EuroForge Tenant Hierarchy & Built-In Tenant Boundaries',
        detail: 'APIC MIT Logical Isolation (`uni/tn-*`):\n```\n                         [APIC MIT Root: uni]\n     +-------------------+-------------------+-------------------+\n     |                   |                   |                   |\n[Built-In: common]  [Built-In: mgmt]    [Built-In: infra]   [User Tenants]\n - Global filters    - oob EPG (10.250)  - overlay-1 VRF     - TEN-PRODUCTION\n - Shared templates  - inb EPG           - TEP 10.0.0.0/16   - TEN-DEVELOPMENT\n * Visible to ALL    * Node mgmt only    - Infra VLAN 3967     - TEN-SHARED\n```'
      },
      {
        term: 'Object Resolution Order Across User Tenant vs `common`',
        title: 'Object Resolution Order Across User Tenant vs `common`',
        detail: 'When `EPG-WEB` in `TEN-PRODUCTION` resolves a BD, VRF, or contract name, APIC checks `TEN-PRODUCTION` first and falls back to `common` if no local object matches. This fallback enables convenient filter reuse (`common:default`), yet creates dangerous ambiguity if someone accidentally creates a VRF or BD with the same name in both tenants.'
      },
      {
        term: 'Precondition & Operational Risk Warning',
        title: 'Precondition & Operational Risk Warning',
        detail: 'Preconditions: Confirm RBAC security domains (`securityDomain`) and naming conventions (`TEN-*`, `VRF-*`, `BD-*`) before creating tenants on `APIC-ALPHA-01`. Operational Risk: Placing `BD-WEB-101` inside `common:default` VRF merges routing with unrelated tenants that also default to `common:default`, bypassing `VRF-PROD` isolation; deleting or mis-scoping `infra` or `mgmt` objects can sever APIC fabric management.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: Capture a `configExportP` backup before modifying `common` or `mgmt` policies. If a `common` contract or `mgmt` OOB filter change disrupts administrative access, restore the snapshot from `APIC-ALPHA-01` serial console (`acidiag` / `configRollbackP`) or revert the offending `fvTenant` subtree JSON payload immediately.'
      }
    ],
    cliConfigs: [
      {
        title: 'Inspect User Tenants vs Built-In common/mgmt/infra Tenants via moquery (Simulated evidence)',
        label: 'Inspect User Tenants vs Built-In common/mgmt/infra Tenants via moquery (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
! List all user and built-in tenants in APIC MIT
moquery -c fvTenant | grep -E "dn |name "
moquery -c fvCtx -f 'fv.Ctx.dn*"tn-common"'
moquery -c mgmtOoB -f 'mgmt.OoB.dn*"tn-mgmt"'`
      },
      {
        title: 'Verify infra overlay-1 VRF & TEN-PRODUCTION Isolation on Leaf Node 111 (Simulated evidence)',
        label: 'Verify infra overlay-1 VRF & TEN-PRODUCTION Isolation on Leaf Node 111 (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
! Confirm distinct hardware VRF instances on ALPHA-LEAF-101 (Node 111)
show vrf
show vrf TEN-PRODUCTION:VRF-PROD detail
show ip interface brief vrf overlay-1`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `moquery -c fvTenant` returns `TEN-PRODUCTION`, `TEN-DEVELOPMENT`, `TEN-SHARED`, `common`, `mgmt`, and `infra`; on `Node 111`, `show vrf` isolates `TEN-PRODUCTION:VRF-PROD` cleanly from `overlay-1` (`infra`) and `common:default`.',
    comparisonTable: {
      title: 'ACI Built-In Tenants vs EuroForge User-Defined Tenants',
      headers: ['Tenant (`fvTenant`)', 'Primary Purpose', 'Visibility / Scope', 'Production Design Rule'],
      rows: [
        ['`common`', 'Reusable filters, shared templates, optional shared L3Out', 'Visible to all user tenants', 'Keep minimal; never host production `VRF-PROD` BDs here'],
        ['`mgmt`', 'APIC & switch OOB (`10.250.0.0/24`) and In-Band management', 'Fabric management plane only', 'Bind explicit OOB/InB contracts; isolate from workload traffic'],
        ['`infra`', 'Fabric TEP (`10.0.0.0/16`), Infra VLAN (`3967`), `overlay-1`', 'Internal ACI fabric control/data', 'Never deploy user EPGs or application subnets in `infra`'],
        ['`TEN-PRODUCTION`', 'EuroForge ERP, Web, App, DB, and WAN L3Out', 'Private to `TEN-PRODUCTION` + RBAC', 'Dedicated `VRF-PROD` (`enforced`) with explicit contracts'],
        ['`TEN-SHARED`', 'Centralized DNS (`10.90.0.53`) & AD (`10.90.0.88`)', 'Exports `global` contracts only', 'Explicit consumer/provider leaking; no transitive bridging']
      ]
    },
    troubleshooting: [
      {
        symptom: 'A newly created BD-TEMP-199 in TEN-DEVELOPMENT unexpectedly routes directly to servers in TEN-TEST without any shared contract',
        causes: [
          '`BD-TEMP-199` `fvRsCtx` was left at default or linked to `common:default` instead of `TEN-DEVELOPMENT:VRF-DEV`.',
          'Because `common:default` is visible to all tenants, both tenants inadvertently placed BDs into the identical shared VRF.'
        ],
        resolution: [
          'Run `moquery -d uni/tn-TEN-DEVELOPMENT/BD-BD-TEMP-199/rsctx` to inspect `tDn`.',
          'Re-point `fvRsCtx` from `common/ctx-default` to `VRF-DEV` (warning: triggers brief BD/EPG reprogramming on attached leaves).'
        ]
      },
      {
        symptom: 'APIC GUI and SSH access to ALPHA-LEAF-101 OOB IP fails after a management policy edit',
        causes: [
          'The `oob` contract under `tn-mgmt/epg-default` (`mgmtOoB`) removed TCP/22 or TCP/443 or dropped the external OOB subnet `10.250.0.0/24`.',
          'The OOB management node IP policy (`mgmtNodeGrp`) was unbound from `Node 111`.'
        ],
        resolution: [
          'Connect via APIC CIMC/KVM console and inspect `moquery -c mgmtOoB` and `moquery -c vzBrCP -f \'vz.BrCP.dn*"tn-mgmt"\'`.',
          'Restore the `mgmt` contract filter entries (`TCP/22`, `TCP/443`, `ICMP`) or roll back to the pre-change APIC snapshot.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Auditing User vs System Tenant Boundaries in EuroForge APIC 6.0(x)',
      objectives: [
        'Verify `fvTenant`, `fvCtx`, and `mgmtOoB` objects across `TEN-PRODUCTION`, `common`, `mgmt`, and `infra`.',
        'Confirm zero production BDs resolve to `common:default`.'
      ],
      steps: [
        'Run `moquery -c fvTenant` and `moquery -c fvRsCtx` on `APIC-ALPHA-01` to map every BD to its exact VRF DN.',
        'Inspect `tn-mgmt` OOB static IP assignments (`10.250.0.11/.12/.13`) and verify `infra` `overlay-1` separation on `Node 111`.'
      ]
    },
    interviewQA: [
      {
        q: 'Why does Cisco ACI provide three built-in tenants (common, mgmt, infra) alongside user tenants like TEN-PRODUCTION?',
        a: 'B1-B2: Built-in tenants separate global shared templates (`common`), switch/APIC management (`mgmt`), and internal fabric overlay tunneling (`infra`) from customer or business-unit application tenants. Senior Detail: In EuroForge `DC-ALPHA`, `infra` owns `overlay-1` and `10.0.0.0/16` TEPs, `mgmt` secures OOB `10.250.0.11..13` access, and `common` holds globally readable filters while `TEN-PRODUCTION` and `TEN-DEVELOPMENT` maintain strict RBAC and routing isolation. Follow-up: What breaks if an admin builds application BDs inside `common`? Every tenant gains visibility to those objects, weakening RBAC and risking accidental `common:default` VRF merging.',
        difficulty: 'Foundation'
      },
      {
        q: 'What is the operational danger of leaving a Bridge Domain linked to `common:default` VRF during rapid provisioning?',
        a: 'B1-B2: Any BD across any tenant that leaves its VRF linked to `common:default` lands in the exact same routing table, breaking multi-tenant isolation. Senior Detail: Because APIC resolves missing tenant VRF names against `common`, two separate teams creating BDs in `TEN-DEVELOPMENT` and `TEN-PRODUCTION` without explicit `fvRsCtx` assignments to `VRF-DEV` or `VRF-PROD` end up sharing `common:default` VNID—allowing unintended L3 reachability if `unenforced` or contract collisions if `enforced`. Follow-up: How do you prevent this at scale? Enforce tenant naming audits and Terraform/Ansible CI validation rejecting `tn-common/ctx-default`.',
        difficulty: 'Intermediate'
      },
      {
        q: 'Should EuroForge place its shared DNS (10.90.0.53) and AD (10.90.0.88) inside the `common` tenant or a dedicated `TEN-SHARED` tenant?',
        a: 'B1-B2: Either works technically, but a dedicated `TEN-SHARED` tenant provides stricter RBAC, cleaner failure domains, and explicit contract exports compared to `common`. Senior Detail: Placing `BD-SHARED-DNS-AD` in `TEN-SHARED` (`VRF-SHARED`) ensures `TEN-DEVELOPMENT` admins cannot accidentally view, modify, or bind directly to core infrastructure BDs without an explicit exported `vzBrCPIf` contract interface (`CON-SHARED-DNS-AD`). Using `common` is acceptable only when the platform team strictly locks down `common` write permissions. Follow-up: Which contract scope is required when exporting from `TEN-SHARED`? `global` scope.',
        difficulty: 'Senior'
      },
      {
        q: 'An auditor claims that because `TEN-PRODUCTION` and `TEN-DEVELOPMENT` share the same physical leaves (Node 111..114), they cannot achieve true L3 isolation. How do you defend ACI multi-tenancy?',
        a: 'B1-B2: ACI enforces hardware VRF separation per tenant on every leaf ASIC using distinct VXLAN VNIDs and hardware zoning scopes, even on shared switches. Senior Detail: On `ALPHA-LEAF-101` (`Node 111`), `VRF-PROD` and `VRF-DEV` compile into separate hardware routing tables (`vrf` contexts) with unique `scope` VNIDs (`show vrf`) and isolated `zoning-rule` TCAM entries; packets encapsulated in iVXLAN carry the source VRF VNID and `sclass` across the spine fabric, preventing cross-VRF routing without explicit route leaking and `global` contracts. Follow-up: What single shared resource can still affect both tenants on the same leaf? Physical port bandwidth, hardware TCAM/EPM table scale, and control-plane CoPP.',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Cisco APIC Fundamentals Configuration Guide 6.0(x)', url: REFS.apicFundamentals60 },
      { label: 'Cisco APIC Basic Configuration Guide 6.0(x)', url: REFS.apicBasicConfig60 }
    ]
  });

  // =========================================================================
  // 2. aci5d3-ten-vrf-context-isolation-enforced
  // =========================================================================
  addTopic(cisco, CAT, SUB_TEN, {
    id: 'aci5d3-ten-vrf-context-isolation-enforced',
    title: 'VRFs (fvCtx): L3 Routing Domains, Policy Control Enforcement (enforced vs unenforced), VRF Isolation & Leaking Boundaries',
    level: 'Intermediate',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Engineer fvCtx L3 routing isolation in EuroForge DC-ALPHA, comparing enforced vs unenforced policy control, ingress vs egress enforcement direction, Preferred Group, vzAny, and VRF leaking boundaries.',
    tags: ['fvCtx', 'VRF', 'pcEnfPref', 'pcEnfDir', 'Preferred Group', 'vzAny'],
    overview: 'A **VRF (`fvCtx`)**—historically called a Context or Private Network—defines an independent Layer 3 routing and forwarding domain inside a Cisco ACI tenant, allowing overlapping RFC 1918 IP space across isolated tenants such as `VRF-PROD` and `VRF-DEV`. Beyond routing separation, `fvCtx` controls **how security policy is enforced** across every Bridge Domain attached to it via **`pcEnfPref` (`enforced` vs `unenforced`)** and **`pcEnfDir` (`ingress` vs `egress`)**. Understanding how `fvCtx` interacts with **Preferred Group**, **`vzAny`**, and inter-VRF route leaking is essential to prevent silent traffic drops or accidental security bypasses.',
    keyConcepts: [
      { term: 'Policy Control Enforcement Preference (`pcEnfPref`: `enforced` vs `unenforced`)', detail: 'In **`enforced`** mode (default and EuroForge `VRF-PROD` standard), all inter-EPG communication is denied unless an explicit `vzBrCP` contract permits it. In **`unenforced`** mode, contracts are ignored and all EPGs inside the VRF communicate freely—useful strictly during temporary VLAN-centric migrations.' },
      { term: 'Policy Control Enforcement Direction (`pcEnfDir`: `ingress` vs `egress`)', detail: 'Controls whether leaf hardware applies `zoning-rule` TCAM lookups on the ingress leaf (if destination `pcTag` is learned) or egress leaf (reduces ingress TCAM usage for L3Out/shared services). CloudScale EX/FX/GX leaves support `ingress` efficiently for most topologies.' },
      { term: 'Preferred Group (`prefGrMemb`: `include` / `exclude`)', detail: 'When enabled on `fvCtx`, EPGs marked `Include` in the Preferred Group can talk freely with one another without contracts, while `Excluded` EPGs (e.g., `EPG-DB`) still require explicit contracts—offering a hybrid migration bridge without disabling VRF enforcement.' },
      { term: '`vzAny` (All-EPGs-in-VRF Contract Attachment)', detail: 'Represents the collection of all EPGs within a single `fvCtx` (including L3Out External EPGs!). Attaching a `vzAny` consumer to `CON-SHARED-DNS-AD` saves massive TCAM by collapsing N per-EPG rules into one VRF-wide rule, but attaching `vzAny` as *both* consumer and provider to a permit-any contract turns `enforced` into permit-all.' }
    ],
    architectureDetails: [
      {
        term: 'VRF Enforcement Modes & TCAM Zoning Scope Architecture',
        title: 'VRF Enforcement Modes & TCAM Zoning Scope Architecture',
        detail: 'EuroForge `VRF-PROD` (`pcEnfPref: enforced`) vs `Preferred Group` vs `unenforced`:\n```\n[VRF-PROD: fvCtx VNID/Scope = 2818049]\n  |-- Mode: ENFORCED (Default Deny) --> Only explicit vzBrCP rules in TCAM\n  |     EPG-WEB --(CON-WEB-TO-APP: 8443)--> EPG-APP --(CON-APP-TO-DB: 5432)--> EPG-DB\n  |     (vzAny consumer -> CON-SHARED-DNS-AD -> EPG-SHARED-DNS-AD in VRF-SHARED)\n  |\n  |-- Mode: ENFORCED + Preferred Group --> Included EPGs permit all; EPG-DB Excluded\n  |-- Mode: UNENFORCED ------------------> TCAM zoning-rule bypassed (Permit All intra-VRF)\n```'
      },
      {
        term: 'VRF Leaking Boundary Requirements',
        title: 'VRF Leaking Boundary Requirements',
        detail: 'Routes NEVER leak automatically between `VRF-PROD` and `VRF-SHARED` or `VRF-DEV`. Crossing a VRF boundary requires three conditions simultaneously: (1) a `global` (or `tenant` within the same tenant) contract binding provider and consumer across the two VRFs, (2) `shared` (`Shared between VRFs`) scope on the provider `fvSubnet`, and (3) `shared` scope on the consumer BD/EPG `fvSubnet` so return routing installs in the provider VRF.'
      },
      {
        term: 'Precondition & Operational Risk Warning',
        title: 'Precondition & Operational Risk Warning',
        detail: 'Preconditions: Inventory every active east-west application flow and `vzAny` consumer/provider binding before toggling `pcEnfPref` or `pcEnfDir` on `VRF-PROD`. Operational Risk: Changing `pcEnfDir` (`ingress` <-> `egress`) triggers brief TCAM reprogramming across leaves hosting `VRF-PROD`; switching `pcEnfPref` from `unenforced` to `enforced` without contracts immediately blackholes production ERP traffic; adding `permit-any` to `vzAny` silently exposes `EXTEPG-CORP-WAN`.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: Before enforcing `VRF-PROD`, snapshot `uni/tn-TEN-PRODUCTION/ctx-VRF-PROD`. If an application outage occurs immediately upon setting `pcEnfPref=enforced`, revert `pcEnfPref` to `unenforced` (or enable `Preferred Group` on `VRF-PROD` and include impacted EPGs) via APIC GUI/REST to restore connectivity within seconds without modifying BD subnets or L3Outs.'
      }
    ],
    cliConfigs: [
      {
        title: 'Inspect VRF Policy Control Enforcement, Direction & Preferred Group on APIC (Simulated evidence)',
        label: 'Inspect VRF Policy Control Enforcement, Direction & Preferred Group on APIC (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
moquery -c fvCtx -f 'fv.Ctx.name=="VRF-PROD"'
moquery -c vzAny -f 'vz.Any.dn*"ctx-VRF-PROD"'
moquery -c vzRsAnyToCons -f 'vz.RsAnyToCons.dn*"ctx-VRF-PROD"'`
      },
      {
        title: 'Verify Hardware VRF VNID Scope & TCAM Zoning Rules on ALPHA-LEAF-101 (Simulated evidence)',
        label: 'Verify Hardware VRF VNID Scope & TCAM Zoning Rules on ALPHA-LEAF-101 (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
show vrf TEN-PRODUCTION:VRF-PROD detail
show zoning-rule scope 2818049
show system internal policy-mgr stats | grep -i actrl`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `moquery` shows `VRF-PROD` with `pcEnfPref: enforced`, `pcEnfDir: ingress`, and `vzAny` consuming `CON-SHARED-DNS-AD`; `show zoning-rule scope 2818049` on `Node 111` displays explicit `permit` rules and implicit `deny` entries for `VRF-PROD`.',
    comparisonTable: {
      title: 'ACI VRF Enforcement & Grouping Options Compared',
      headers: ['VRF Mechanism', 'Default Inter-EPG Behavior', 'TCAM Utilization', 'Recommended EuroForge Use Case'],
      rows: [
        ['`pcEnfPref: enforced`', 'Deny all unless contract exists', 'Moderate (per EPG-pair)', 'Steady-state `VRF-PROD` and `VRF-OT` zero-trust'],
        ['`pcEnfPref: unenforced`', 'Permit all inside VRF (no contracts)', 'Minimal (bypassed)', 'Short-term L2/L3 migration window only'],
        ['`Preferred Group` (`enforced`)', 'Permit among `Include` EPGs; deny `Exclude`', 'Low for included EPGs', 'Phased Catalyst-to-ACI cutover protecting `EPG-DB`'],
        ['`vzAny` Consumer/Provider', 'Applies contract to all EPGs + ExtEPGs in VRF', 'Very Low (1 rule vs N)', 'Consuming `CON-SHARED-DNS-AD` across `VRF-PROD`']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Contracts configured between EPG-APP and EPG-DB in VRF-PROD appear ignored—unauthorized ports like TCP/22 succeed',
        causes: [
          '`VRF-PROD` `pcEnfPref` is still set to `unenforced` from initial lab bring-up.',
          'Both `EPG-APP` and `EPG-DB` were placed in `Preferred Group` (`prefGrMemb: include`), or a `vzAny` permit-any contract exists on `VRF-PROD`.'
        ],
        resolution: [
          'Check `moquery -c fvCtx -f \'fv.Ctx.name=="VRF-PROD"\'` for `pcEnfPref` and `vzAny` bindings.',
          'Set `pcEnfPref` to `enforced`, mark `EPG-DB` `Exclude` from Preferred Group, and verify `show zoning-rule scope <vnid>` removes bypass rules.'
        ]
      },
      {
        symptom: 'After adding vzAny consumer to CON-SHARED-DNS-AD on VRF-PROD, External WAN hosts via L3OUT-WAN-BGP can also query internal DNS',
        causes: [
          '`vzAny` matches **every** EPG inside `VRF-PROD`, which includes `EXTEPG-CORP-WAN` under `L3OUT-WAN-BGP` as well as internal application EPGs.'
        ],
        resolution: [
          'Do not attach `vzAny` to sensitive shared services if `EXTEPG-CORP-WAN` resides in the same VRF and must be restricted.',
          'Bind `CON-SHARED-DNS-AD` selectively to internal EPGs (`EPG-WEB`, `EPG-APP`, `EPG-DB`) or isolate external traffic via ESG/deny rules.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Comparing VRF Enforced, Preferred Group & vzAny Behavior on VRF-PROD',
      objectives: [
        'Inspect `fvCtx` attributes (`pcEnfPref`, `pcEnfDir`, `scope` VNID) and correlate them to `show zoning-rule` on `Node 111`.',
        'Verify how `vzAny` includes L3Out External EPGs inside the same VRF.'
      ],
      steps: [
        'Query `VRF-PROD` via `moquery -c fvCtx` and note its hardware `scope` VNID.',
        'Inspect `show zoning-rule scope <vnid>` on `Node 111` under `enforced` vs `Preferred Group` to compare TCAM rule counts.'
      ]
    },
    interviewQA: [
      {
        q: 'What is the difference between `pcEnfPref: enforced` and `pcEnfPref: unenforced` on a Cisco ACI fvCtx?',
        a: 'B1-B2: `enforced` activates ACI whitelist security so inter-EPG traffic is blocked without a contract, while `unenforced` disables contract enforcement inside that VRF so all EPGs can talk freely. Senior Detail: In EuroForge `VRF-PROD` (`enforced`), leaf TCAM programs explicit `permit` rules for `CON-WEB-TO-APP` and `CON-APP-TO-DB` plus implicit `deny` entries under the VRF VNID `scope`. Switching to `unenforced` skips zoning-rule enforcement for intra-VRF traffic—useful temporarily during migration, but unsafe for steady-state production. Follow-up: Does `unenforced` allow traffic across different VRFs without contracts? No, VRFs remain completely isolated at L3.',
        difficulty: 'Foundation'
      },
      {
        q: 'What hidden trap exists when using `vzAny` as a contract consumer or provider in a VRF that also contains an L3Out?',
        a: 'B1-B2: `vzAny` includes every EPG in the VRF—including External EPGs (`l3extInstP`) belonging to L3Outs—which can accidentally grant external WAN users access to internal or shared services. Senior Detail: In `TEN-PRODUCTION`, `VRF-PROD` contains both `AP-ERP-3TIER` EPGs and `EXTEPG-CORP-WAN` (`L3OUT-WAN-BGP`). Binding `vzAny` as consumer of `CON-SHARED-DNS-AD` or as provider of a broad management contract exposes those targets to external WAN routes matching `EXTEPG-CORP-WAN`. Follow-up: How can you keep `vzAny` TCAM savings safely? Place untrusted external L3Outs in a separate perimeter VRF or bind contracts explicitly per internal EPG/ESG.',
        difficulty: 'Senior'
      },
      {
        q: 'How does Preferred Group differ from unenforced VRF mode during a brownfield migration?',
        a: 'B1-B2: `unenforced` disables all contract checks for the entire VRF, whereas Preferred Group keeps the VRF `enforced` and lets selected EPGs communicate freely while sensitive EPGs remain contract-protected. Senior Detail: On `VRF-PROD`, enabling Preferred Group allows legacy migrated VLAN EPGs (`Include`) to maintain unrestricted east-west flows during cutover, while `EPG-DB` and `EXTEPG-CORP-WAN` remain `Exclude` so `CON-APP-TO-DB` (`TCP/5432`) and `CON-WAN-TO-WEB` (`TCP/443`) stay strictly enforced in TCAM. Follow-up: What happens between two `Exclude` EPGs? They remain blocked unless connected by a contract.',
        difficulty: 'Intermediate'
      },
      {
        q: 'When would you choose `egress` policy enforcement direction (`pcEnfDir`) over `ingress` on a VRF, and what trade-offs apply?',
        a: 'B1-B2: `ingress` enforces contracts on the source leaf to drop unwanted traffic early, while `egress` enforces on the destination leaf to reduce TCAM duplication when one VRF consumes many external/shared subnets. Senior Detail: On `ingress` enforcement, an ingress leaf only enforces if the destination IP/MAC `pcTag` is already learned locally or via bounce/COOP; if unlearned, enforcement shifts to the egress leaf anyway (except L3Out/shared services where `egress` avoids programming huge external prefix-to-pcTag tables on every leaf). Note that toggling `pcEnfDir` causes brief policy reprogramming across all leaves hosting `VRF-PROD`. Follow-up: Which Cisco ASIC generation lifted older first-gen `ingress` TCAM constraints? CloudScale EX/FX/FX3/GX leaves.',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Cisco APIC Fundamentals Configuration Guide 6.0(x)', url: REFS.apicFundamentals60 },
      { label: 'Cisco APIC Security Configuration Guide 6.0(x)', url: REFS.apicSecurity60 }
    ]
  });

  // =========================================================================
  // 3. aci5d3-ten-bridge-domain-architecture
  // =========================================================================
  addTopic(cisco, CAT, SUB_TEN, {
    id: 'aci5d3-ten-bridge-domain-architecture',
    title: 'Bridge Domains (fvBD) vs Traditional VLANs: L2 Flood/Broadcast Scope & Multiple EPGs per BD',
    level: 'Foundation',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Distinguish Cisco ACI Bridge Domains (fvBD) from traditional Catalyst VLANs in EuroForge DC-ALPHA, mapping GIPo BUM multicast replication, VRF attachment, and multi-EPG L2 sharing.',
    tags: ['fvBD', 'Bridge Domain', 'GIPo', 'BUM Flooding', 'L2 Scope', 'fvRsCtx'],
    overview: 'One of the most persistent errors among engineers transitioning from Catalyst IOS-XE to Cisco ACI is equating a **Bridge Domain (`fvBD`)** with a traditional **VLAN**. In ACI, a Bridge Domain is a **fabric-wide Layer 2 broadcast and flooding container** backed by its own **24-bit VXLAN VNID** and **GIPo multicast group (`225.0.0.0/15`)**, linked to **exactly one VRF (`fvRsCtx`)**. A Bridge Domain can hold zero, one, or multiple IP subnets (`fvSubnet`), and can serve one or multiple EPGs (`fvAEPg`)—while the physical 802.1Q VLAN tag on a leaf port is merely a local encapsulation identifier mapped into an EPG and BD.',
    keyConcepts: [
      { term: 'Bridge Domain as L2 Broadcast / VNID Container (Not a VLAN)', detail: 'In `TEN-PRODUCTION`, `BD-WEB-101` receives a unique fabric-wide BD VNID (`16xxx`). Every leaf where `EPG-WEB` deploys maps its local port encapsulation (`vlan-101` or `vlan-2101`) into that single `BD-WEB-101` VNID.' },
      { term: 'Strict `1 BD : 1 VRF` Relationship (`fvRsCtx`)', detail: 'Every `fvBD` must associate with exactly one `fvCtx` (`VRF-PROD`). A BD cannot span two VRFs, whereas a single VRF (`VRF-PROD`) routinely hosts dozens of BDs (`BD-WEB-101`, `BD-APP-102`, `BD-DB-103`, `BD-ERP-104`).' },
      { term: 'GIPo Multicast Group for BUM Replication (`bcastP`)', detail: 'APIC assigns each BD a Group IP Outer (GIPo) address from `225.0.0.0/15` in the underlay IS-IS fabric. Broadcast, Unknown Unicast (if set to flood), and Multicast (BUM) frames replicate only to leaves currently hosting that BD.' },
      { term: 'Multiple EPGs Sharing One Bridge Domain (`N EPGs : 1 BD`)', detail: 'Two EPGs (`EPG-WEB-A` and `EPG-WEB-B`) linked to the same `BD-WEB-101` share the same L2 broadcast domain and Anycast Gateway `10.101.1.1/24`, yet remain isolated at L2/L3 unicast under `VRF-PROD` (`enforced`) unless a contract permits them.' }
    ],
    architectureDetails: [
      {
        term: 'Bridge Domain Internal Forwarding & Multi-EPG Mapping',
        title: 'Bridge Domain Internal Forwarding & Multi-EPG Mapping',
        detail: 'EuroForge `TEN-PRODUCTION` (`VRF-PROD`) BD-to-EPG Topology:\n```\n[VRF-PROD (fvCtx)] <--- fvRsCtx --- [BD-WEB-101 (fvBD, VNID 16001, GIPo 225.1.10.1)]\n                                        |-- fvSubnet: 10.101.1.1/24 (Anycast GW)\n                                        |-- EPG-WEB-STATIC (encap vlan-101 on Node 113)\n                                        |-- EPG-WEB-VMM    (encap vlan-1101 on Node 111)\n                                        * Shared L2 Broadcast; Contract Needed Between EPGs!\n```'
      },
      {
        term: 'Multi-Destination Flooding Modes (`bd-flood` vs `encap-flood` vs `drop`)',
        title: 'Multi-Destination Flooding Modes (`bd-flood` vs `encap-flood` vs `drop`)',
        detail: 'By default, `multiDstPktAct` is `bd-flood`, meaning BUM traffic floods across all EPGs/encaps inside the BD. Setting `encap-flood` restricts BUM flooding strictly within the same ingress encapsulation VLAN (useful for isolated legacy sub-domains), while `drop` suppresses multi-destination flooding entirely.'
      },
      {
        term: 'Precondition & Operational Risk Warning',
        title: 'Precondition & Operational Risk Warning',
        detail: 'Preconditions: Confirm target VRF (`VRF-PROD`), subnet gateway IP, and whether STP/L2 loops exist on external switches before connecting multiple leaf ports into one `fvBD`. Operational Risk: Bridging two external Catalyst VLANs into the same `fvBD` without MisCabling Protocol (`MCP`) or proper STP BPDU forwarding creates a bridged L2 loop across leaves; changing `fvRsCtx` on an active BD flushes all endpoints and resets its hardware VNID.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: Snapshot `uni/tn-TEN-PRODUCTION/BD-BD-WEB-101` before altering `fvRsCtx` or `multiDstPktAct`. If external L2 bridging triggers broadcast storms or MAC flapping, admin-down the newly attached migration port (`infraPortBlk`) or revert `multiDstPktAct` to `bd-flood` and restore the pre-change BD policy snapshot.'
      }
    ],
    cliConfigs: [
      {
        title: 'Inspect BD VNID, GIPo Multicast Group, and VRF Link on APIC (Simulated evidence)',
        label: 'Inspect BD VNID, GIPo Multicast Group, and VRF Link on APIC (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
moquery -c fvBD -f 'fv.BD.name=="BD-WEB-101"'
moquery -c fvRsCtx -f 'fv.RsCtx.dn*"BD-WEB-101"'
moquery -c fvRsBd -f 'fv.RsBd.tnFvBDName=="BD-WEB-101"'`
      },
      {
        title: 'Verify Concrete BD VLAN, VXLAN VNID, and GIPo on Node 113 (Simulated evidence)',
        label: 'Verify Concrete BD VLAN, VXLAN VNID, and GIPo on Node 113 (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
show vlan extended | grep -E "VLAN|BD-WEB-101"
show system internal epm vlan all | grep -i BD-WEB-101
show fabric multicast globals | head -n 20`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `moquery -c fvBD` shows `BD-WEB-101` with its allocated `seg` VNID, `bcastP` GIPo (`225.x.x.x`), and `fvRsCtx` pointing to `VRF-PROD`; on `Node 113`, `show vlan extended` displays the BD hardware VLAN bound to `EPG-WEB` encapsulation `vlan-101`.',
    comparisonTable: {
      title: 'Traditional Catalyst VLAN vs Cisco ACI Bridge Domain (fvBD)',
      headers: ['Property', 'Traditional Catalyst VLAN', 'Cisco ACI Bridge Domain (`fvBD`)'],
      rows: [
        ['L2 Identifier', '12-bit 802.1Q VLAN ID (1–4094)', '24-bit VXLAN VNID (`seg`, up to 16M logical segments)'],
        ['Subnets per L2 Domain', '1 primary SVI (+ optional secondary IPs)', '0, 1, or multiple `fvSubnet` Anycast Gateways'],
        ['Security Boundary', 'Same VLAN = unrestricted L2 switching', 'Multiple EPGs in 1 BD still require contracts under `enforced` VRF'],
        ['BUM Replication', 'Flooded across STP-active trunk links', 'IS-IS GIPo multicast (`225.0.0.0/15`) only to leaves hosting the BD'],
        ['Physical Port Tagging', 'Global trunk VLAN ID must match switch-to-switch', 'Port-local `encap` VLAN mapped by EPG into the BD VNID']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Two EPGs (EPG-WEB-A and EPG-WEB-B) share BD-WEB-101 (10.101.1.0/24); hosts in both EPGs resolve ARP for 10.101.1.1 but cannot ping each other',
        causes: [
          'Engineers assumed sharing `BD-WEB-101` permits intra-subnet L2 communication automatically.',
          'Under `VRF-PROD` (`enforced`), even same-BD inter-EPG unicast traffic is dropped in leaf TCAM without a `vzBrCP` contract.'
        ],
        resolution: [
          'Verify `EPG-WEB-A` and `EPG-WEB-B` `pcTag` values via `moquery -c fvAEPg` and inspect `show zoning-rule` on `Node 113`.',
          'Add an explicit contract between `EPG-WEB-A` and `EPG-WEB-B` (or merge them into one EPG if no microsegmentation is required).'
        ]
      },
      {
        symptom: 'Broadcast traffic from a legacy server on Node 113 does not reach a silent backup appliance on Node 114 inside the same BD',
        causes: [
          '`multiDstPktAct` on the Bridge Domain was modified from `bd-flood` to `drop` or `encap-flood` while the two ports use different encapsulations (`vlan-101` vs `vlan-2101`).',
          'The static path binding on `Node 114` uses `On-Demand` deployment immediacy with no active link/endpoint yet.'
        ],
        resolution: [
          'Inspect `multiDstPktAct` via `moquery -c fvBD` and restore `bd-flood` if cross-encap L2 flooding is intentional.',
          'Check `show vlan extended` on `Node 114` to verify the BD and EPG encapsulation are programmed in hardware.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Tracing Bridge Domain VNIDs, GIPo Groups & Multi-EPG Behavior',
      objectives: [
        'Inspect `BD-WEB-101` `seg` VNID, `bcastP` GIPo address, and `fvRsCtx` VRF binding.',
        'Verify why two EPGs in one BD require a contract for unicast despite sharing ARP broadcast scope.'
      ],
      steps: [
        'Run `moquery -c fvBD -f \'fv.BD.name=="BD-WEB-101"\'` on `APIC-ALPHA-01` and record `seg` and `bcastP`.',
        'Test or trace `show zoning-rule` for two EPGs sharing a single BD under `VRF-PROD` (`enforced`) to confirm TCAM denies intra-BD inter-EPG traffic without a contract.'
      ]
    },
    interviewQA: [
      {
        q: 'Why is an ACI Bridge Domain not the same thing as a VLAN?',
        a: 'B1-B2: A VLAN is a local 802.1Q tag on a physical port or wire, whereas a Bridge Domain is a fabric-wide logical Layer 2 broadcast domain backed by a VXLAN VNID. Senior Detail: In EuroForge `DC-ALPHA`, `BD-WEB-101` spans `Node 111..114` using a single VXLAN VNID and GIPo multicast group (`225.x.x.x`), while `EPG-WEB` can map `vlan-101` on `Node 113` and `vlan-1101` via VMM on `Node 111` into that exact same `BD-WEB-101`. Follow-up: Can a single BD contain multiple EPGs and multiple IP subnets? Yes—one BD supports multiple EPGs and multiple `fvSubnet` entries, though it can belong to only one VRF.',
        difficulty: 'Foundation'
      },
      {
        q: 'If EPG-A and EPG-B are both mapped to BD-WEB-101, what traffic is shared and what traffic is blocked under an enforced VRF?',
        a: 'B1-B2: They share L2 broadcast/ARP domain membership and the Anycast Gateway, but unicast traffic between EPG-A and EPG-B is still blocked unless a contract permits it. Senior Detail: With default `multiDstPktAct=bd-flood`, broadcast and ARP packets flood across the BD, yet leaf hardware assigns different `pcTag`/`sclass` values to `EPG-A` and `EPG-B`. When `VRF-PROD` is `enforced`, hardware `zoning-rule` TCAM drops L2/L3 unicast between those `pcTag`s without an explicit `vzBrCP` permit rule. Follow-up: How can you stop even broadcast/BUM flooding between different encapsulations in the same BD? Change `multiDstPktAct` from `bd-flood` to `encap-flood`.',
        difficulty: 'Intermediate'
      },
      {
        q: 'How does ACI replicate broadcast and multicast traffic across leaves for a Bridge Domain without flooding the entire fabric?',
        a: 'B1-B2: APIC assigns each Bridge Domain a unique GIPo multicast group in the underlay so BUM packets reach only the leaves where that BD is actually deployed. Senior Detail: Inside `DC-ALPHA`, `IS-IS` builds a multicast forwarding tree across `ALPHA-SPINE-101/102` for each BD `bcastP` address (`225.0.0.0/15`). Leaves with no EPGs deployed in `BD-WEB-101` do not join its GIPo group and never receive its BUM frames. Follow-up: What changes in Multi-Pod or Multi-Site? Multi-Pod extends GIPo over IPN via PIM-Bidir, whereas Multi-Site uses ingress replication on spine-to-ISN tunnels when `intersiteBumTrafficAllow` is enabled.',
        difficulty: 'Senior'
      },
      {
        q: 'An application architect asks to attach BD-SHARED-DMZ to both VRF-PROD and VRF-DEV simultaneously so both VRFs share one L2 subnet. Explain why this is impossible and what the correct design is.',
        a: 'B1-B2: A Bridge Domain can attach to only one VRF (`fvRsCtx`), because routing and Anycast Gateway ownership cannot be ambiguous across two routing tables. Senior Detail: `fvBD` holds a singleton `fvRsCtx` relationship; if two VRFs shared one L2 BD, ARP responses and return routing from `10.101.1.1` would break VRF isolation. Instead, place `BD-SHARED-DMZ` in one VRF (such as `VRF-SHARED`) and use `shared` subnet scopes with a `global` contract (`CON-SHARED-*`) to leak routes cleanly between `VRF-SHARED`, `VRF-PROD`, and `VRF-DEV`. Follow-up: What if they truly need shared L2 bridging to an external firewall? Terminate two separate BDs or VLAN subinterfaces on the firewall (`L3Out` or `PBR`).',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Cisco APIC Layer 2 Networking Configuration Guide 6.0(x)', url: REFS.apicL2Config60 },
      { label: 'Cisco ACI Forwarding White Paper', url: REFS.aciForwardingWp }
    ]
  });

  // =========================================================================
  // 4. aci5d3-ten-bd-unicast-routing-unk-ucast
  // =========================================================================
  addTopic(cisco, CAT, SUB_TEN, {
    id: 'aci5d3-ten-bd-unicast-routing-unk-ucast',
    title: 'BD Settings: Unicast Routing, L2 Unknown Unicast (Hardware Proxy vs Flood), Unknown Multicast (Flood vs Optimized) & Anycast GW MAC',
    level: 'Intermediate',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Tune Bridge Domain forwarding flags (unicastRoute, unkMacUcastAct, unkMcastAct, Anycast GW MAC) for EuroForge DC-ALPHA workloads, preventing silent-host drops and external L2 MAC collisions.',
    tags: ['unicastRoute', 'Hardware Proxy', 'unkMacUcastAct', 'unkMcastAct', 'Anycast MAC'],
    overview: 'Four core Bridge Domain (`fvBD`) forwarding knobs determine whether ACI behaves like a **scalable L3-optimized fabric** or a **traditional L2 flood-based switch**: **`unicastRoute`**, **`L2 Unknown Unicast (unkMacUcastAct)`**, **`L3 Unknown Multicast (unkMcastAct)`**, and **`Custom/Anycast Gateway MAC (mac)`**. Misconfiguring these flags is a top root cause of silent-host packet drops (Cluster VIPs/NLB), missing IP learning in the Endpoint Table (`EPM`), and unintended external L2 loops when interconnecting legacy Catalyst switches.',
    keyConcepts: [
      { term: '`Unicast Routing` (`unicastRoute`: `yes` vs `no`)', detail: 'When `yes` (default on `BD-WEB-101`..`BD-ERP-104`), ACI instantiates the pervasive Anycast Gateway SVI across leaves and learns both **MAC + IP** in EPM/COOP. Setting `no` turns the BD into an **L2-only switched BD** (gateway lives on an external router/firewall), disabling SVI routing and stopping IP learning.' },
      { term: '`L2 Unknown Unicast` (`unkMacUcastAct`: `proxy` vs `flood`)', detail: 'In **`Hardware Proxy` (`proxy`)** mode, leaves forward unknown destination MACs to the Spine COOP proxy (`0x...`) instead of flooding across the BD—dramatically cutting noise. For **silent hosts** or active/standby firewall VIPs that never source packets, switch to **`Flood` (`flood`)** so the leaf discovers them.' },
      { term: '`L3 Unknown Multicast` (`unkMcastAct`: `flood` vs `opt-flood`)', detail: '`flood` sends unknown multicast packets to all leaves in the BD via GIPo, whereas **`opt-flood` (Optimized Flood)** uses IGMP/MLD snooping and spine multicast trees to deliver streams only to interested receivers and multicast routers (mrouters).' },
      { term: 'Default Fabric Anycast Gateway MAC (`00:22:BD:F8:19:FF`) vs Custom BD MAC', detail: 'Every routed BD defaults to the shared fabric virtual MAC **`00:22:BD:F8:19:FF`** across all leaves. Override the BD `mac` *only* when bridging two separate BDs through an external L2 switch/transparent firewall or when a legacy appliance rejects identical gateway MACs across different VLANs.' }
    ],
    architectureDetails: [
      {
        term: 'Hardware Proxy vs Flood Forwarding Path for Unknown L2 Unicast',
        title: 'Hardware Proxy vs Flood Forwarding Path for Unknown L2 Unicast',
        detail: 'Data-Plane Path Inside EuroForge `BD-WEB-101` (`Node 113` -> `Node 114`):\n```\n[Hardware Proxy Mode: unkMacUcastAct = proxy]\n  Leaf 113 (MAC miss) --iVXLAN--> [Spine COOP Proxy] --COOP Hit--> [Leaf 114]\n  * If MAC absent in COOP -> DROPPED at Spine! (Silent host unreachable!)\n\n[Flood Mode: unkMacUcastAct = flood]\n  Leaf 113 (MAC miss) --GIPo Multicast 225.x.x.x--> [All Leaves in BD-WEB-101]\n  * Reaches silent host on Leaf 114; reply populates EPM + COOP.\n```'
      },
      {
        term: 'Why `unicastRoute=no` Disables IP Endpoint Learning',
        title: 'Why `unicastRoute=no` Disables IP Endpoint Learning',
        detail: 'In an L2-only BD (`unicastRoute=no`), ACI expects an external router (such as `FW-ALPHA-HA` or legacy Catalyst SVI) to own the default gateway. Therefore, ACI disables ARP gleaning and stops populating IP entries in the leaf EPM table—relying purely on MAC forwarding (note: IP-based contracts or uSeg/ESG IP matching will NOT work on an L2-only BD).'
      },
      {
        term: 'Precondition & Operational Risk Warning',
        title: 'Precondition & Operational Risk Warning',
        detail: 'Preconditions: Verify whether endpoints include passive/silent appliances (storage failover IPs, Microsoft NLB, non-GARPing HA VIPs) and whether external L2 devices bridge multiple BDs before selecting `proxy` vs `flood` or changing `mac`. Operational Risk: Changing `mac` (Anycast Gateway MAC) on a live `BD-WEB-101` forces every connected server to re-ARP; until ARP caches expire or GARP propagates, all routed traffic through `10.101.1.1` drops.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: Capture `BD-WEB-101` JSON attributes before editing `unicastRoute`, `unkMacUcastAct`, or `mac`. If changing `unkMacUcastAct` to `proxy` breaks a silent VIP, immediately toggle back to `flood` + enable `arpFlood`; if a custom BD `mac` stalls servers, restore `00:22:BD:F8:19:FF` and trigger a brief gateway ping/GARP sweep.'
      }
    ],
    cliConfigs: [
      {
        title: 'Audit BD Unicast Routing, Unknown Unicast/Multicast & Anycast MAC on APIC (Simulated evidence)',
        label: 'Audit BD Unicast Routing, Unknown Unicast/Multicast & Anycast MAC on APIC (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
moquery -c fvBD -f 'fv.BD.dn*"TEN-PRODUCTION"' | grep -E "name |unicastRoute|unkMacUcastAct|unkMcastAct|mac "
moquery -c fvBD -f 'fv.BD.name=="BD-WEB-101"'`
      },
      {
        title: 'Verify Anycast Gateway SVI & MAC Programming on Node 111 (Simulated evidence)',
        label: 'Verify Anycast Gateway SVI & MAC Programming on Node 111 (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
show interface vlan 10 | grep -E "Hardware|Internet|MTU"
show ip interface brief vrf TEN-PRODUCTION:VRF-PROD
show endpoint mac 0022.bdf8.19ff`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `moquery` confirms `BD-WEB-101`..`BD-ERP-104` run `unicastRoute: yes`, `unkMacUcastAct: proxy`, `unkMcastAct: flood` (or `opt-flood`), and `mac: 00:22:BD:F8:19:FF`; `Node 111` `show interface vlan` shows the pervasive Anycast SVI `up/up` using `0022.bdf8.19ff`.',
    comparisonTable: {
      title: 'Bridge Domain Forwarding Flags Impact Matrix',
      headers: ['BD Setting', 'Default / Production Value', 'Alternative Value', 'When to Change from Default'],
      rows: [
        ['`unicastRoute`', '`yes` (L3 SVI + IP learning)', '`no` (L2-only BD)', 'External firewall/router owns the default gateway during L2 migration'],
        ['`unkMacUcastAct`', '`proxy` (Spine COOP lookup)', '`flood` (BD GIPo flood)', 'Silent hosts, NLB clusters, or passive HA VIPs that rarely transmit'],
        ['`unkMcastAct`', '`flood` (Standard BD flood)', '`opt-flood` (IGMP snooped)', 'High-volume multicast video/replication needing receiver-only delivery'],
        ['`mac` (Gateway MAC)', '`00:22:BD:F8:19:FF`', 'Unique custom MAC per BD', 'Two ACI BDs bridged externally or vendor appliance rejecting duplicate vMACs']
      ]
    },
    troubleshooting: [
      {
        symptom: 'A passive storage monitoring interface in BD-ERP-104 never responds to ARP/ICMP until an admin logs into its console and pings out',
        causes: [
          '`BD-ERP-104` uses `unkMacUcastAct: proxy` and `arpFlood: no`.',
          'Because the silent host has not sent frames recently, its MAC expired from Leaf EPM and Spine COOP, causing the Spine proxy to drop unknown unicast probes.'
        ],
        resolution: [
          'Change `BD-ERP-104` `unkMacUcastAct` from `proxy` to `flood` and enable `arpFlood: yes` (or configure `fvIp` static endpoints if applicable).',
          'Verify `show endpoint` on the leaf learns the host immediately upon ARP reply.'
        ]
      },
      {
        symptom: 'After migrating an L2-only VLAN from Catalyst to ACI with unicastRoute=no, IP-based uSeg EPG rules and L3 contracts fail to classify endpoints',
        causes: [
          'With `unicastRoute=no`, ACI suppresses IP address learning in EPM (`show endpoint` displays MAC only, `0.0.0.0` IP).',
          'IP-based uSeg/ESG selectors and routed contracts depend on learned IP-to-pcTag mappings.'
        ],
        resolution: [
          'Confirm whether the external gateway can move into ACI (`unicastRoute=yes` + `fvSubnet`) or keep security strictly MAC/VLAN-EPG based while `unicastRoute=no`.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Inspecting Hardware Proxy, Anycast MAC & Unicast Routing State',
      objectives: [
        'Compare `BD-WEB-101` (`unicastRoute=yes`, `proxy`) against an L2-only BD (`unicastRoute=no`, `flood`).',
        'Observe pervasive `00:22:BD:F8:19:FF` SVI instantiation across `Node 111` and `Node 113`.'
      ],
      steps: [
        'Query `BD-WEB-101` attributes via `moquery -c fvBD` on `APIC-ALPHA-01`.',
        'Run `show interface vlan` and `show endpoint` on `Node 111` to verify IP+MAC learning when `unicastRoute=yes`.'
      ]
    },
    interviewQA: [
      {
        q: 'What does `L2 Unknown Unicast = Hardware Proxy` actually do in the ACI data plane, and when must you change it to `Flood`?',
        a: 'B1-B2: `Hardware Proxy` sends packets for unknown destination MACs to the Spine switches instead of flooding them to all leaves, saving bandwidth, whereas `Flood` broadcasts them across the BD so silent hosts can reply. Senior Detail: On `ALPHA-LEAF-101`, a local EPM MAC miss encapsulates the frame to the Spine COOP Anycast TEP (`proxy`). If the silent appliance never transmitted and aged out of COOP (`900s`), the Spine drops the packet. Enabling `unkMacUcastAct=flood` replicates the frame via the BD GIPo group (`225.x.x.x`) to every leaf hosting that BD. Follow-up: What complementary BD knob usually needs enabling alongside `flood` for silent hosts? `ARP Flooding = yes`.',
        difficulty: 'Intermediate'
      },
      {
        q: 'What happens to Endpoint Table (EPM) learning and Anycast Gateways if you uncheck `Unicast Routing` (`unicastRoute=no`) on a Bridge Domain?',
        a: 'B1-B2: Unchecking `Unicast Routing` turns the BD into an L2-only broadcast domain—ACI removes the Anycast Gateway SVI and stops learning endpoint IP addresses. Senior Detail: When `unicastRoute=no`, `fvSubnet` gateways are not programmed as pervasive SVIs on leaf nodes, and `show endpoint` shows only MAC addresses without IPs. This is strictly intended for L2-extension migrations where an external Catalyst or firewall still routes the subnet. Follow-up: Why do IP-based uSeg EPGs and ESGs fail on an L2-only BD? Because ACI cannot match IP selectors without EPM IP learning.',
        difficulty: 'Intermediate'
      },
      {
        q: 'Why do all routed Bridge Domains in ACI default to the exact same Anycast Gateway MAC (`00:22:BD:F8:19:FF`), and when does that cause an outage?',
        a: 'B1-B2: Because every BD is a separate L2 domain, sharing one virtual MAC saves hardware MAC table resources and allows consistent Anycast routing across every leaf. Senior Detail: Outages occur only if two different BDs are accidentally bridged together externally (e.g., via a miswired Catalyst trunk or transparent L2 appliance), or if a specialized cluster/firewall software refuses to see the same gateway MAC on two different VLAN subinterfaces—in which case configuring a unique custom BD `mac` resolves the conflict. Follow-up: What happens immediately when you edit the BD `mac` on a live subnet? Connected hosts retain the old ARP entry until `arp` timeout unless GARP refreshes them.',
        difficulty: 'Senior'
      },
      {
        q: 'Compare `Flood` vs `Optimized Flood` (`opt-flood`) for L3 Unknown Multicast (`unkMcastAct`) in a data center fabric.',
        a: 'B1-B2: `Flood` sends unknown multicast to every leaf in the BD, whereas `Optimized Flood` uses IGMP/PIM snooping to forward multicast only toward leaves with active listeners or multicast routers. Senior Detail: In EuroForge `DC-ALPHA`, standard enterprise `BD-WEB-101` runs fine with `flood` (or `opt-flood`), but high-throughput streaming/telemetry BDs benefit from `opt-flood` + IGMP Snooping Policy so unsubscribed leaves avoid unnecessary GIPo multicast replication. Note that `opt-flood` requires endpoints or mrouters to send IGMP joins properly—otherwise silent multicast listeners drop traffic. Follow-up: Which BD setting pairs with `opt-flood` to keep IGMP memberships accurate? `IGMP Snooping Policy` (`igmpSnoopPol`) attached to the BD.',
        difficulty: 'Senior'
      }
    ],
    references: [
      { label: 'Cisco APIC Layer 2 Networking Configuration Guide 6.0(x)', url: REFS.apicL2Config60 },
      { label: 'Cisco ACI Forwarding White Paper', url: REFS.aciForwardingWp }
    ]
  });

  // =========================================================================
  // 5. aci5d3-ten-arp-flooding-garp-ep-retention
  // =========================================================================
  addTopic(cisco, CAT, SUB_TEN, {
    id: 'aci5d3-ten-arp-flooding-garp-ep-retention',
    title: 'ARP Flooding, GARP Based EP Move Detection, Limit IP Learning to Subnet & End Point Retention Policy (fvEpRetPol)',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Configure ARP Flooding, GARP move detection, Limit IP Learning to Subnet, and End Point Retention timers (fvEpRetPol) on EuroForge Bridge Domains to prevent IP spoofing, stale VM vMotion drops, and silent-host blackholes.',
    tags: ['ARP Flooding', 'GARP', 'limitIpLearnToSubnet', 'fvEpRetPol', 'EPM', 'vMotion'],
    overview: 'Beyond basic unicast routing, four Bridge Domain controls govern **how ACI learns, tracks, ages, and sanitizes endpoint IP/MAC state**: **`ARP Flooding` (`arpFlood`)**, **`GARP Based EP Move Detection` (`epMoveDetectMode`)**, **`Limit IP Learning to Subnet` (`limitIpLearnToSubnet`)**, and **`End Point Retention Policy` (`fvEpRetPol`)**. Getting these wrong produces subtle production incidents: secondary VIPs disappearing from EPM, VMware vMotion blackholing traffic until a packet leaves the migrated VM, or ARP failure for quiet appliances.',
    keyConcepts: [
      { term: '`ARP Flooding` (`arpFlood`: `no` vs `yes`)', detail: 'When `arpFlood=no` (ARP suppression, default when `unicastRoute=yes`), the ingress leaf intercepts ARP requests, looks up the target IP in COOP/EPM, and unicast-delivers the ARP directly to the destination leaf. Enable `arpFlood=yes` for silent hosts, Microsoft NLB, or L2-only BDs so ARP broadcasts via GIPo.' },
      { term: '`GARP Based EP Move Detection` (`epMoveDetectMode`: `garp`)', detail: 'During VMware vMotion or active/standby HA failover, the moved host emits a Gratuitous ARP (GARP). Enabling `garp` on `BD-APP-102` forces leaves to immediately update EPM and send a **COOP bounce** notification, avoiding multi-second traffic blackholes.' },
      { term: '`Limit IP Learning to Subnet` (`limitIpLearnToSubnet`: `yes`)', detail: 'Instructs the leaf to learn endpoint IPs in EPM **only if the IP falls inside an `fvSubnet`** configured on that BD (or EPG). Crucial defense against misconfigured hosts (`169.254.x.x` APIPA, Docker `172.17.0.0/16`, spoofed VIPs) polluting EPM/COOP—yet drops traffic if an undocumented secondary IP is missing from `fvSubnet`!' },
      { term: '`End Point Retention Policy` (`fvEpRetPol`) Timers', detail: 'Controls how long EPM retains idle entries: **`localEpAgeIntvl`** (default `900s`), **`remoteEpAgeIntvl`** (default `300s`), **`bounceAgeIntvl`** (default `630s`), **`holdIntvl`** (`1800s` penalty hold on rapid MAC/IP flaps), and **`moveFreq`** (moves/sec threshold for rogue endpoint detection).' }
    ],
    architectureDetails: [
      {
        term: 'GARP-Based vMotion Move & Bounce Entry Flow',
        title: 'GARP-Based vMotion Move & Bounce Entry Flow',
        detail: 'EuroForge VMware vMotion (`BD-APP-102`, `Node 111` -> `Node 112`):\n```\n[VM moves ESXi host: Node 111 --> Node 112]\n  1. VM emits GARP (epMoveDetectMode = garp enabled on BD-APP-102)\n  2. Node 112 learns (MAC, IP) locally -> registers new TEP in [Spine COOP]\n  3. Spine COOP sends Delete/Bounce update to Node 111\n  4. Node 111 installs temporary Bounce entry (bounceAgeIntvl 630s) -> forwards in-flight packets to Node 112!\n```'
      },
      {
        term: 'How `limitIpLearnToSubnet` Protects COOP & Prevents Rogue IP Hijacks',
        title: 'How `limitIpLearnToSubnet` Protects COOP & Prevents Rogue IP Hijacks',
        detail: 'Without `limitIpLearnToSubnet=yes`, a container bridge (`172.17.0.1`) or rogue server sending GARP for `10.103.1.50` inside `BD-WEB-101` (`10.101.1.0/24`) can inject foreign IPs into `BD-WEB-101` EPM—hijacking remote leaf traffic or exhausting leaf IP-table capacity. With `limitIpLearnToSubnet=yes` (APIC default since 4.x/5.x/6.x), out-of-subnet IPs are ignored by EPM.'
      },
      {
        term: 'Precondition & Operational Risk Warning',
        title: 'Precondition & Operational Risk Warning',
        detail: 'Preconditions: Document every valid primary and secondary VIP/keepalived IP subnet on `BD-WEB-101`..`BD-ERP-104` before enabling `limitIpLearnToSubnet=yes`. Operational Risk: Setting `fvEpRetPol` timers too aggressively (e.g., `localEpAgeIntvl=60s`) triggers constant ARP gleaning and COOP churn on quiet servers; lowering `holdIntvl`/`moveFreq` too tightly on load-balanced clusters can trigger false rogue-EP lockdown (`EP-Move-Loop`).'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: Capture `fvBD` and `fvEpRetPol` defaults before tuning timers. If `limitIpLearnToSubnet=yes` drops a legitimate undocumented secondary VIP, either add the missing `fvSubnet` (`no-default-gateway` if externally routed) or temporarily toggle `limitIpLearnToSubnet=no` on the affected BD while auditing host IPs.'
      }
    ],
    cliConfigs: [
      {
        title: 'Inspect BD ARP Flooding, GARP Move Detection, Subnet IP Limit & Retention Policy on APIC (Simulated evidence)',
        label: 'Inspect BD ARP Flooding, GARP Move Detection, Subnet IP Limit & Retention Policy on APIC (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
moquery -c fvBD -f 'fv.BD.name=="BD-APP-102"' | grep -E "arpFlood|epMoveDetectMode|limitIpLearnToSubnet"
moquery -c fvRsBdToEpRet -f 'fv.RsBdToEpRet.dn*"BD-APP-102"'
moquery -c fvEpRetPol`
      },
      {
        title: 'Verify Endpoint Learning, Bounce Entries & Subnet-Limit Drops on Node 111 (Simulated evidence)',
        label: 'Verify Endpoint Learning, Bounce Entries & Subnet-Limit Drops on Node 111 (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
show endpoint vrf TEN-PRODUCTION:VRF-PROD
show endpoint ip 10.102.1.25 detail
show system internal epm counters | grep -i -E "learn|drop|bounce|limit"`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `moquery` confirms `BD-APP-102` has `epMoveDetectMode: garp`, `limitIpLearnToSubnet: yes`, and `fvEpRetPol` timers (`localEpAgeIntvl: 900`, `remoteEpAgeIntvl: 300`, `bounceAgeIntvl: 630`); `show endpoint ip 10.102.1.25 detail` on `Node 111` displays active local/remote flags without `bounce` errors.',
    comparisonTable: {
      title: 'Bridge Domain Endpoint Learning & ARP Controls',
      headers: ['Parameter / MO', 'Default (APIC 6.0)', 'Recommended EuroForge Tuning', 'Operational Effect'],
      rows: [
        ['`arpFlood`', '`no` (when routed)', '`no` (Prod BDs) / `yes` (VIP/HA/L2)', 'Suppresses ARP via COOP or floods via GIPo'],
        ['`epMoveDetectMode`', 'Unset (data-driven)', '`garp` on VMM & HA BDs (`BD-APP-102`)', 'Instant EPM & COOP update on vMotion/HA GARP'],
        ['`limitIpLearnToSubnet`', '`yes`', '`yes` on all routed BDs', 'Ignores rogue/APIPA/container IPs outside `fvSubnet`'],
        ['`fvEpRetPol` (`local/remote/bounce`)', '`900s / 300s / 630s`', 'Keep defaults unless silent host needs longer', 'Balances EPM scale vs stale/quiet host reachability']
      ]
    },
    troubleshooting: [
      {
        symptom: 'A Linux Pacemaker/Keepalived VIP (10.101.2.50) fails over inside BD-WEB-101 (10.101.1.1/24), yet ACI never learns 10.101.2.50 in show endpoint',
        causes: [
          '`limitIpLearnToSubnet` is `yes` on `BD-WEB-101`, and `10.101.2.0/24` was never added as an `fvSubnet` under `BD-WEB-101`.',
          'Because `10.101.2.50` falls outside `10.101.1.0/24`, leaf EPM drops IP learning for the VIP.'
        ],
        resolution: [
          'Verify `show system internal epm counters` for out-of-subnet drops.',
          'Add `10.101.2.1/24` (or secondary `fvSubnet` with `no-default-gateway` if routed elsewhere) to `BD-WEB-101` and ensure `epMoveDetectMode=garp` + `arpFlood=yes` for HA VIPs.'
        ]
      },
      {
        symptom: 'After vMotion of an ERP app VM from Node 111 to Node 112, inbound client connections hang for 15–30 seconds',
        causes: [
          '`epMoveDetectMode` was left unset instead of `garp` on `BD-APP-102`, so ESXi vMotion RARP/GARP frames did not update Spine COOP immediately.',
          'Remote leaves kept forwarding traffic to `Node 111` until the VM transmitted outbound data.'
        ],
        resolution: [
          'Set `epMoveDetectMode: garp` on `BD-APP-102` and verify `VCENTER-ALPHA-01` DVS sends notify-switches/GARP on vMotion.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Verifying GARP Move Detection, Subnet IP Limiting & fvEpRetPol Timers',
      objectives: [
        'Inspect `BD-APP-102` `epMoveDetectMode`, `arpFlood`, `limitIpLearnToSubnet`, and `fvEpRetPol` timers.',
        'Trace `show endpoint detail` and `show system internal epm counters` on `Node 111`.'
      ],
      steps: [
        'Query `BD-APP-102` and `fvEpRetPol` via `moquery` on `APIC-ALPHA-01`.',
        'Inspect `show endpoint vrf TEN-PRODUCTION:VRF-PROD` and `show system internal epm counters` on `Node 111` to confirm zero out-of-subnet IP drops.'
      ]
    },
    interviewQA: [
      {
        q: 'How does ACI ARP Flooding (`arpFlood=no` vs `yes`) change how ARP requests cross the fabric?',
        a: 'B1-B2: With `arpFlood=no`, the ingress leaf suppresses flooding and unicasts the ARP directly to the destination leaf using Spine COOP knowledge; with `arpFlood=yes`, ARP requests broadcast via GIPo multicast to every leaf in the BD. Senior Detail: In EuroForge `BD-WEB-101` (`arpFlood=no`), if `10.101.1.20` is in COOP on `Node 114`, `Node 113` sends the ARP unicast-encapsulated straight to `Node 114`. If `10.101.1.20` is a silent host absent from COOP, `arpFlood=no` triggers a Spine glean/drop rather than flooding—so silent-host or HA-VIP BDs require `arpFlood=yes`. Follow-up: Does `arpFlood=no` work when `unicastRoute=no`? No—ARP suppression requires ACI IP learning (`unicastRoute=yes`).',
        difficulty: 'Intermediate'
      },
      {
        q: 'Why is `Limit IP Learning to Subnet` (`limitIpLearnToSubnet=yes`) both a critical security feature and a common cause of silent VIP outages?',
        a: 'B1-B2: It stops leaves from learning rogue, spoofed, or container-internal IPs outside the BD subnet, but it also ignores legitimate secondary IPs if you forget to declare their `fvSubnet`. Senior Detail: Without `limitIpLearnToSubnet=yes`, a server running Docker (`172.17.0.1`) or an APIPA client (`169.254.x.x`) pollutes EPM and Spine COOP—or worse, spoofs an IP from another BD in the same VRF (`10.103.1.50`). However, if EuroForge deploys an un-declared secondary subnet or `10.101.2.50` VIP inside `BD-WEB-101`, `limitIpLearnToSubnet=yes` refuses to learn it until the `fvSubnet` is added. Follow-up: What `fvSubnet` flag prevents ACI from creating an unwanted Anycast SVI IP when you only want IP learning? `no-default-gateway` (`ctrl: no-default-gateway`).',
        difficulty: 'Senior'
      },
      {
        q: 'Explain the role of `GARP Based EP Move Detection` and Spine COOP bounce entries during ESXi vMotion.',
        a: 'B1-B2: Enabling GARP move detection makes ACI update the endpoint location the moment ESXi sends a Gratuitous ARP after vMotion, instead of waiting for normal traffic. Senior Detail: When an ERP VM moves from `Node 111` to `Node 112` on `BD-APP-102`, ESXi emits GARP/RARP. With `epMoveDetectMode=garp`, `Node 112` updates local EPM and Spine COOP immediately, and COOP tells `Node 111` to install a temporary **bounce entry** (`bounceAgeIntvl`, default `630s`) so in-flight packets arriving at `Node 111` redirect cleanly to `Node 112` without packet loss. Follow-up: What happens if a misconfigured server loop sends constant GARPs from two ports? ACI Rogue Endpoint Control (`epLoopProtectP`) detects excessive moves (`moveFreq`) and quarantines the port.',
        difficulty: 'Senior'
      },
      {
        q: 'Why does `fvEpRetPol` define separate `localEpAgeIntvl` (900s) and `remoteEpAgeIntvl` (300s) timers, and why shouldn’t you set both to 30 seconds?',
        a: 'B1-B2: Local endpoints are directly attached and tracked longer (900s), while remote endpoints learned from other leaves age faster (300s) to save hardware space; setting 30s causes heavy ARP/COOP churn. Senior Detail: On `Node 111`, local EPs trigger hardware ARP gleaning around 75% of `localEpAgeIntvl` (`~675s`) to keep active hosts alive, while remote EPs learned via data-plane iVXLAN age out in `300s` if unused, freeing leaf XR MAC/IP tables without harming COOP (which retains `900s` state). Aggressive 30s timers overwhelm CPU ARP-glean queues and trigger false endpoint flaps across `DC-ALPHA`. Follow-up: How can you verify an endpoint age timer on a leaf? `show system internal epm endpoint ip <ip>` displays exact hit/age timestamps.',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Cisco APIC Layer 2 Networking Configuration Guide 6.0(x)', url: REFS.apicL2Config60 },
      { label: 'Cisco ACI Troubleshooting Guide 6.0(x)', url: REFS.aciTroubleshoot60 }
    ]
  });

  // =========================================================================
  // 6. aci5d3-ten-subnet-scope-private-public-shared
  // =========================================================================
  addTopic(cisco, CAT, SUB_TEN, {
    id: 'aci5d3-ten-subnet-scope-private-public-shared',
    title: 'BD Subnet (fvSubnet) Scopes (Private to VRF, Advertised Externally / Public, Shared between VRFs) & Why Subnet Alone != Reachability',
    level: 'Intermediate',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Master fvSubnet scopes (private, public, shared) on EuroForge Bridge Domains and EPGs, explaining why configuring a subnet scope alone never produces L3Out advertisement or inter-VRF reachability without contracts and L3Out links.',
    tags: ['fvSubnet', 'Private', 'Public', 'Shared', 'Route Leaking', 'fvRsBDToOut'],
    overview: 'In Cisco ACI, adding an IP gateway **`fvSubnet`** (e.g., `10.101.1.1/24` on `BD-WEB-101`) programs the pervasive Anycast SVI inside its VRF, **but its three visibility scope flags—`private`, `public` (`Advertised Externally`), and `shared` (`Shared between VRFs`)—govern where that prefix can be advertised**. Crucially, **setting `public` or `shared` on `fvSubnet` NEVER grants connectivity by itself**: `public` requires an L3Out association (`fvRsBDToOut`) and contract to `EXTEPG`, while `shared` requires a `global`/`tenant` contract *and* matching `shared` scope on the partner VRF!',
    keyConcepts: [
      { term: '`Private to VRF` (`scope: private`)', detail: 'Default scope (`BD-APP-102` `10.102.1.1/24`, `BD-DB-103` `10.103.1.1/24`). The subnet routes only within `VRF-PROD`; Border Leaves (`ALPHA-BL-105/106`) will never advertise it to `L3OUT-WAN-BGP`, and other VRFs cannot import it.' },
      { term: '`Advertised Externally` (`scope: public`)', detail: 'Marks the prefix eligible for export out of an L3Out (`BD-WEB-101` `10.101.1.1/24` -> `L3OUT-WAN-BGP`). **Prerequisite:** The BD must also link to the L3Out via **`fvRsBDToOut`** (Associated L3Outs) AND an EPG/External EPG contract must exist so Border Leaves install the prefix in BGP/OSPF!' },
      { term: '`Shared between VRFs` (`scope: shared`)', detail: 'Marks the subnet eligible for inter-VRF route leaking (`BD-SHARED-DNS-AD` `10.90.0.1/24` -> `VRF-PROD` and `VRF-DEV`). **Symmetric rule:** Both the provider `fvSubnet` AND the consumer BD/EPG `fvSubnet` must carry `shared` for bidirectional VRF route installation (alongside a `global`/`tenant` contract).' },
      { term: 'BD Subnet vs EPG Subnet (`fvSubnet` under `fvAEPg`)', detail: 'While standard gateways live under `fvBD`, placing a more-specific `fvSubnet` directly under `fvAEPg` (with `shared` or `public`) lets architects leak or advertise *only* a `/32` or `/28` subset of a multi-EPG BD without exposing the entire BD subnet.' }
    ],
    architectureDetails: [
      {
        term: 'fvSubnet Scope Matrix: Private vs Public vs Shared Dependency Gates',
        title: 'fvSubnet Scope Matrix: Private vs Public vs Shared Dependency Gates',
        detail: 'EuroForge `TEN-PRODUCTION` & `TEN-SHARED` Advertisement Gates:\n```\n[BD-DB-103: 10.103.1.1/24]  scope=private  --> Stays inside VRF-PROD ONLY\n\n[BD-WEB-101: 10.101.1.1/24] scope=public   + [fvRsBDToOut -> L3OUT-WAN-BGP]\n                                            + [CON-WAN-TO-WEB (EXTEPG <-> EPG-WEB)]\n                                            --> Advertised to WAN-RTR-01/02 (AS 65500)\n\n[BD-SHARED-DNS-AD: 10.90.0.1/24] scope=shared,public\n  + [Consumer BD/EPG 10.101.1.1/24 scope=shared] + [CON-SHARED-DNS-AD (global)]\n  --> Symmetrically leaked between VRF-SHARED and VRF-PROD!\n```'
      },
      {
        term: 'Why `public` + `fvRsBDToOut` Without a Contract Still Blocks External Traffic',
        title: 'Why `public` + `fvRsBDToOut` Without a Contract Still Blocks External Traffic',
        detail: 'Even if `BD-WEB-101` sets `scope=public` and links `fvRsBDToOut` to `L3OUT-WAN-BGP`, ACI suppresses or blocks L3Out communication if no contract joins `EPG-WEB` and `EXTEPG-CORP-WAN`. Moreover, `VRF-PROD` `enforced` TCAM drops packets between `EPG-WEB` `pcTag` and `EXTEPG-CORP-WAN` `pcTag` until `CON-WAN-TO-WEB` (`TCP/443`) is bound.'
      },
      {
        term: 'Precondition & Operational Risk Warning',
        title: 'Precondition & Operational Risk Warning',
        detail: 'Preconditions: Confirm IP summarization plans, BGP export route-maps (`default-export`), and VRF leaking requirements before changing `fvSubnet` `scope`. Operational Risk: Setting `scope=public` and binding `fvRsBDToOut` on `BD-DB-103` exposes internal database subnets to `WAN-RTR-01/02`; adding `scope=shared` on an overlapping RFC 1918 prefix (`10.201.1.0/24` duplicated in two tenants) triggers route-leaking conflicts and blackholes.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: Capture `fvSubnet` and `fvRsBDToOut` state prior to advertisement changes. If `10.103.1.0/24` leaks unexpectedly to WAN BGP, remove `public` from `fvSubnet` (or unlink `fvRsBDToOut` on the BD) to withdraw the prefix from Border Leaves `ALPHA-BL-105/106` immediately.'
      }
    ],
    cliConfigs: [
      {
        title: 'Inspect BD Subnet Scopes and Associated L3Outs (fvRsBDToOut) on APIC (Simulated evidence)',
        label: 'Inspect BD Subnet Scopes and Associated L3Outs (fvRsBDToOut) on APIC (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
moquery -c fvSubnet -f 'fv.Subnet.dn*"TEN-PRODUCTION"' | grep -E "dn |ip |scope |ctrl "
moquery -c fvRsBDToOut -f 'fv.RsBDToOut.dn*"BD-WEB-101"'`
      },
      {
        title: 'Verify Leaked Routes & L3Out BGP Advertisement on Border Leaf Node 115 (Simulated evidence)',
        label: 'Verify Leaked Routes & L3Out BGP Advertisement on Border Leaf Node 115 (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
show ip route vrf TEN-PRODUCTION:VRF-PROD
show ip route vrf TEN-SHARED:VRF-SHARED
show bgp ipv4 unicast vrf TEN-PRODUCTION:VRF-PROD`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `moquery -c fvSubnet` displays `BD-WEB-101` (`10.101.1.1/24`, `scope: public,shared`), `BD-APP-102` (`scope: private`), and `fvRsBDToOut` linking `BD-WEB-101` to `L3OUT-WAN-BGP`; `Node 115` `show ip route` confirms leaked `10.90.0.0/24` in `VRF-PROD` and `10.101.1.0/24` exported into BGP.',
    comparisonTable: {
      title: 'ACI fvSubnet Scope Flags & Required Companion Objects',
      headers: ['`fvSubnet` Scope', 'Routing Visibility', 'Required Companion Objects', 'EuroForge Example'],
      rows: [
        ['`private`', 'Local `fvCtx` only', 'BD -> VRF (`fvRsCtx`), intra-VRF contract', '`BD-APP-102` (`10.102.1.1/24`), `BD-DB-103` (`10.103.1.1/24`)'],
        ['`public`', 'Local `fvCtx` + L3Out export', '`fvRsBDToOut` + L3Out export route-map + `EXTEPG` contract', '`BD-WEB-101` (`10.101.1.1/24`) -> `L3OUT-WAN-BGP`'],
        ['`shared`', 'Leaked into contract-linked VRFs', '`global`/`tenant` contract + consumer `fvSubnet` `shared`', '`BD-SHARED-DNS-AD` (`10.90.0.1/24`) <-> `VRF-PROD`'],
        ['`public,shared`', 'Both L3Out export & VRF leaking', '`fvRsBDToOut` + `global` contract + consumer `shared`', '`BD-SHARED-DNS-AD` reachable from Prod, Dev, and WAN']
      ]
    },
    troubleshooting: [
      {
        symptom: 'BD-WEB-101 subnet 10.101.1.1/24 is marked Advertised Externally (public), yet WAN-RTR-01 never receives 10.101.1.0/24 via BGP',
        causes: [
          '`BD-WEB-101` is missing the `fvRsBDToOut` association to `L3OUT-WAN-BGP`.',
          'No contract exists between an EPG in `BD-WEB-101` (`EPG-WEB`) and `EXTEPG-CORP-WAN`, or `L3OUT-WAN-BGP` lacks a `default-export` route-map permitting `10.101.1.0/24`.'
        ],
        resolution: [
          'Inspect `moquery -c fvRsBDToOut` on `BD-WEB-101` and confirm `tnL3extOutName=="L3OUT-WAN-BGP"`.',
          'Verify `CON-WAN-TO-WEB` binds `EPG-WEB` and `EXTEPG-CORP-WAN`, then check `show bgp ipv4 unicast vrf TEN-PRODUCTION:VRF-PROD` on `Node 115`.'
        ]
      },
      {
        symptom: 'VRF-PROD receives 10.90.0.0/24 from VRF-SHARED, yet DNS replies from 10.90.0.53 fail to return to EPG-APP (10.102.1.0/24)',
        causes: [
          '`BD-SHARED-DNS-AD` `10.90.0.1/24` has `scope=shared`, so `VRF-PROD` learned `10.90.0.0/24`, **but** `BD-APP-102` `10.102.1.1/24` was left at `scope=private`.',
          'Because `10.102.1.1/24` lacks `shared`, `VRF-SHARED` never imports the return route for `10.102.1.0/24`.'
        ],
        resolution: [
          'Add `shared` to `BD-APP-102` `fvSubnet` (or define a `shared` `fvSubnet` under `EPG-APP`) and confirm `show ip route vrf TEN-SHARED:VRF-SHARED` installs `10.102.1.0/24`.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Validating Private, Public & Shared fvSubnet Scopes Across VRF-PROD and VRF-SHARED',
      objectives: [
        'Verify why `public` alone does not advertise a BD prefix without `fvRsBDToOut` and an External EPG contract.',
        'Observe symmetric `shared` route installation in `VRF-PROD` and `VRF-SHARED`.'
      ],
      steps: [
        'Inspect `fvSubnet` and `fvRsBDToOut` on `BD-WEB-101` and `BD-APP-102` via `moquery`.',
        'Verify `show ip route vrf TEN-PRODUCTION:VRF-PROD` and `show ip route vrf TEN-SHARED:VRF-SHARED` on `Node 115`.'
      ]
    },
    interviewQA: [
      {
        q: 'If you mark a Bridge Domain subnet as `Advertised Externally` (`public`), why might it still fail to appear on your WAN routers?',
        a: 'B1-B2: Marking a subnet `public` only makes it eligible for export—ACI still requires linking the BD to an L3Out (`fvRsBDToOut`) and having an active contract to an External EPG. Senior Detail: In EuroForge `TEN-PRODUCTION`, `BD-WEB-101` (`10.101.1.1/24`, `scope=public`) must reference `L3OUT-WAN-BGP` via `fvRsBDToOut`, `CON-WAN-TO-WEB` must link `EPG-WEB` and `EXTEPG-CORP-WAN`, and `L3OUT-WAN-BGP` BGP export policy must permit the prefix on `ALPHA-BL-105/106` (`Node 115/116`). Follow-up: Which CLI command on Border Leaf `Node 115` confirms the prefix entered BGP? `show bgp ipv4 unicast vrf TEN-PRODUCTION:VRF-PROD`.',
        difficulty: 'Intermediate'
      },
      {
        q: 'Why does inter-VRF route leaking fail when only the Shared Services BD subnet is marked `Shared between VRFs`?',
        a: 'B1-B2: Route leaking in ACI is bidirectional—both the provider subnet and the consumer subnet must carry the `shared` flag, along with a `global` or `tenant` contract. Senior Detail: Marking `BD-SHARED-DNS-AD` (`10.90.0.1/24`) as `shared` pushes `10.90.0.0/24` into `VRF-PROD` when `CON-SHARED-DNS-AD` (`global`) is bound, but if `BD-APP-102` (`10.102.1.1/24`) remains `private`, `VRF-SHARED` has no route back to `10.102.1.0/24` and drops DNS replies. Follow-up: What if you want to leak only `EPG-APP` without leaking other EPGs in the same BD? Put the `shared` `fvSubnet` directly under `EPG-APP` instead of the BD.',
        difficulty: 'Senior'
      },
      {
        q: 'When should an engineer configure `fvSubnet` under an EPG (`fvAEPg`) instead of under the Bridge Domain (`fvBD`)?',
        a: 'B1-B2: Putting a subnet under an EPG is useful when multiple EPGs share one Bridge Domain and you want only one EPG’s IP range leaked to another VRF or advertised out an L3Out. Senior Detail: While the primary gateway SVI typically lives on `fvBD`, an `fvSubnet` under `fvAEPg` allows granular `shared` or `public` route leaking for a subset of endpoints—or enforces `limitIpLearnToSubnet` per EPG—without exposing sibling EPGs in that same BD. Note that an EPG subnet must still fall within or match valid BD forwarding rules (and overlaps across EPGs in the same BD are disallowed). Follow-up: Can an `fvSubnet` under `fvAEPg` also act as the default gateway? Yes, if configured with the gateway IP, though BD-level placement is standard for shared gateways.',
        difficulty: 'Senior'
      },
      {
        q: 'An engineer wants `BD-DB-103` (10.103.1.1/24) reachable only from `VRF-PROD`, never from `L3OUT-WAN-BGP`. Which scope and contract safeguards enforce this?',
        a: 'B1-B2: Keep `BD-DB-103` `fvSubnet` set to `Private to VRF`, do not add `fvRsBDToOut` to `L3OUT-WAN-BGP`, and never bind `EXTEPG-CORP-WAN` or `vzAny` contracts to `EPG-DB`. Senior Detail: Three independent defense layers protect `10.103.1.0/24`: (1) `scope=private` prevents Border Leaves `Node 115/116` from redistributing `10.103.1.0/24` into BGP; (2) omitting `fvRsBDToOut` detaches `BD-DB-103` from L3Out export; (3) `VRF-PROD` (`enforced`) denies `EXTEPG-CORP-WAN` `pcTag` -> `EPG-DB` `pcTag` in hardware TCAM even if a static WAN route existed. Follow-up: What L3Out check should you also audit? Ensure `EXTEPG-CORP-WAN` does not use `0.0.0.0/0` carelessly alongside `vzAny`.',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Cisco APIC Layer 3 Networking Configuration Guide 6.0(x)', url: REFS.apicL3Config60 },
      { label: 'Cisco APIC Fundamentals Configuration Guide 6.0(x)', url: REFS.apicFundamentals60 }
    ]
  });

  // =========================================================================
  // 7. aci5d3-ten-application-profile-epg-classification
  // =========================================================================
  addTopic(cisco, CAT, SUB_TEN, {
    id: 'aci5d3-ten-application-profile-epg-classification',
    title: 'Application Profiles (fvAp) & EPG (fvAEPg) Classification: Static Path Binding vs Dynamic VMM vs IP/uSeg EPGs',
    level: 'Intermediate',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Classify EuroForge workloads into Application Profiles (fvAp) and Endpoint Groups (fvAEPg) using static leaf/vPC bindings, dynamic VMware VMM port-groups, and attribute-based microsegmentation (uSeg) EPGs.',
    tags: ['fvAp', 'fvAEPg', 'Static Path', 'VMM', 'uSeg EPG', 'pcTag'],
    overview: 'An **Application Profile (`fvAp`)**—such as EuroForge `AP-ERP-3TIER`, `AP-DEV-SANDBOX`, or `AP-CORE-SERVICES`—is a logical folder grouping the **Endpoint Groups (`fvAEPg`)** that compose an application (`EPG-WEB`, `EPG-APP`, `EPG-DB`). Because `fvAEPg` is the fundamental policy identity mapped to a hardware **`pcTag` (`sclass`)**, endpoints must be **classified** into an EPG through one of three deterministic mechanisms: **Static Path Binding (`fvRsPathAtt`)**, **Dynamic VMM Domain Integration (`fvRsDomAtt` -> `VMM-DOM-VMWARE`)**, or **Attribute-Based Microsegmented (`uSeg`) EPGs (`fvCrtrn`)**.',
    keyConcepts: [
      { term: 'Application Profile (`fvAp`) as Policy Container (Not a Forwarding Boundary)', detail: '`fvAp` organizes related EPGs visually and administratively (`AP-ERP-3TIER`). Note that **`fvAp` imposes zero forwarding or security boundaries by itself**: two EPGs inside the same `fvAp` still need contracts under an `enforced` VRF, and EPGs in different `fvAp`s can share one BD.' },
      { term: 'Static Path Binding (`fvRsPathAtt`: `regular`, `native`, `untagged`)', detail: 'Used for bare-metal servers, storage, and static trunks (`EPG-DB` on `Node 111/112` `IPG-VPC-SRV-LACP` `encap vlan-103`, `mode: regular` tagged; `untagged` for access hosts; `native` for 802.1Q native VLAN). Requires matching `PHYS-DOM-PROD` `fvRsDomAtt`.' },
      { term: 'Dynamic VMM Classification (`fvRsDomAtt` -> `VMM-DOM-VMWARE`)', detail: 'APIC connects to `VCENTER-ALPHA-01` (`10.250.10.20`), pushes a Distributed Virtual Switch port-group (`TEN-PRODUCTION|AP-ERP-3TIER|EPG-APP`), allocates a dynamic VLAN (`1100-1199` from `VP-VMM-DYN`), and deploys it to `Node 111/112` vPCs dynamically.' },
      { term: 'Microsegmented (`uSeg`) EPGs (`isAttrBasedEPg: true`, `fvCrtrn`)', detail: 'Matches endpoints inside an existing Base EPG/BD by **IP address/subnet, MAC address, or VMware attributes** (VM name, guest OS, vNIC tag) and dynamically reclassifies them into a separate `pcTag`/`sclass`—enabling intra-subnet microsegmentation without re-VLaning.' }
    ],
    architectureDetails: [
      {
        term: 'Three EPG Classification Mechanisms in EuroForge DC-ALPHA',
        title: 'Three EPG Classification Mechanisms in EuroForge DC-ALPHA',
        detail: 'Ingress Packet Classification to `pcTag` (`sclass`) Inside `AP-ERP-3TIER`:\n```\n1. Static Bare-Metal  : Node 111/112 Po1 (vlan-103) ----> [EPG-DB: pcTag 16386]\n2. Dynamic VMM ESXi   : vCenter PortGroup (vlan-1104) --> [EPG-APP: pcTag 16385]\n3. Attribute uSeg EPG : Base BD-WEB-101 + (IP/VM-Tag) --> [uSeg-WEB-DMZ: pcTag 16390]\n   (All three enforce policies uniformly in Leaf TCAM via sclass/pcTag!)\n```'
      },
      {
        term: 'Deployment & Resolution Immediacy on `fvRsPathAtt` and `fvRsDomAtt`',
        title: 'Deployment & Resolution Immediacy on `fvRsPathAtt` and `fvRsDomAtt`',
        detail: 'Static paths use `instrImedcy` (`immediate` vs `lazy` On-Demand). VMM domains expose **Resolution Immediacy** (`pre-provision` vs `immediate` vs `on-demand`) and **Deployment Immediacy** (`immediate` vs `on-demand`): `immediate` pushes policy once CDP/LLDP detects the ESXi host, whereas `on-demand` waits until a VM actually powers on inside that port-group.'
      },
      {
        term: 'Precondition & Operational Risk Warning',
        title: 'Precondition & Operational Risk Warning',
        detail: 'Preconditions: Verify Domain association (`fvRsDomAtt`), VLAN pool allocation mode (`static` for bare-metal vs `dynamic` for VMM), and `unicastRoute=yes` (required for IP-based uSeg) before binding EPGs. Operational Risk: Binding `mode=untagged` (access) on a trunk port carrying tagged frames—or binding two EPGs with the same `encap vlan-101` on the same port—raises `F0467` or silently misclassifies traffic; overlapping IP/MAC criteria across two uSeg EPGs causes non-deterministic `pcTag` collisions.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: Export `AP-ERP-3TIER` JSON prior to modifying `fvRsPathAtt` or adding `uSeg` `fvCrtrn` rules. If an `untagged`/`regular` mode mismatch or uSeg selector drops server traffic, delete the offending `fvRsPathAtt` / `fvCrtrn` child MO or restore the pre-change `fvAp` subtree to revert leaf `sclass` classification within seconds.'
      }
    ],
    cliConfigs: [
      {
        title: 'Inspect EPG Classification Bindings (Static Path, VMM Domain & uSeg Criteria) on APIC (Simulated evidence)',
        label: 'Inspect EPG Classification Bindings (Static Path, VMM Domain & uSeg Criteria) on APIC (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
moquery -c fvAEPg -f 'fv.AEPg.dn*"AP-ERP-3TIER"' | grep -E "name |pcTag |isAttrBasedEPg"
moquery -c fvRsPathAtt -f 'fv.RsPathAtt.dn*"EPG-DB"'
moquery -c fvRsDomAtt -f 'fv.RsDomAtt.dn*"EPG-APP"'`
      },
      {
        title: 'Verify Hardware pcTag (sclass), VLAN Mode, and VMM/Static Endpoints on Node 111 (Simulated evidence)',
        label: 'Verify Hardware pcTag (sclass), VLAN Mode, and VMM/Static Endpoints on Node 111 (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
show vlan extended | grep -E "103|110"
show system internal epm endpoint vrf TEN-PRODUCTION:VRF-PROD | grep -E "sclass|vlan"
show interface Ethernet1/10 switchport`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `moquery` returns `EPG-DB` (`isAttrBasedEPg: false`, `fvRsPathAtt` `encap: vlan-103`, `mode: regular`) and `EPG-APP` (`fvRsDomAtt` targeting `VMM-DOM-VMWARE`); `Node 111` `show system internal epm endpoint` confirms learned endpoints tagged with their assigned `sclass` (`pcTag`).',
    comparisonTable: {
      title: 'ACI EPG Classification Mechanisms Compared',
      headers: ['Classification Type', 'Primary Match Key', 'Domain & Pool Requirement', 'Best-Fit Workload in EuroForge'],
      rows: [
        ['Static Path (`fvRsPathAtt`)', 'Leaf/vPC + `encap vlan-X` (`regular`/`untagged`/`native`)', '`PHYS-DOM-PROD` + `VP-PHYS-STATIC`', 'Bare-metal DB (`EPG-DB`), physical Linux, storage'],
        ['Dynamic VMM (`vmmDomP`)', 'Dynamic DVS PortGroup VLAN (`1100-1199`)', '`VMM-DOM-VMWARE` + `VP-VMM-DYN`', 'ESXi VMs managed by `VCENTER-ALPHA-01` (`EPG-APP`)'],
        ['Attribute uSeg (`fvCrtrn`)', 'IP/MAC or VM name/OS/tag inside Base BD', 'Same BD as Base EPG; `unicastRoute=yes` for IP', 'Intra-subnet quarantine or granular VM tiering']
      ]
    },
    troubleshooting: [
      {
        symptom: 'A bare-metal server on Node 113 Eth1/5 sends untagged frames, yet show endpoint shows zero MACs under EPG-WEB (vlan-101)',
        causes: [
          '`fvRsPathAtt` on `EPG-WEB` was configured with `mode: regular` (802.1Q tagged) instead of `mode: untagged` (access) or `native` (802.1p).',
          'Untagged ingress frames are dropped when only tagged `regular` mode is programmed on `Eth1/5`.'
        ],
        resolution: [
          'Verify `moquery -c fvRsPathAtt -f \'fv.RsPathAtt.dn*"EPG-WEB"\'` for the `mode` attribute and match the server NIC configuration (`untagged` vs `regular`).'
        ]
      },
      {
        symptom: 'An IP-based uSeg EPG inside BD-APP-102 fails to reclassify VM 10.102.1.40 away from the Base EPG',
        causes: [
          'The Base EPG and uSeg EPG do not share the exact same Bridge Domain (`BD-APP-102`), or `unicastRoute` on `BD-APP-102` is `no`.',
          'The uSeg `fvCrtrn` `fvIpAttr` prefix (`10.102.1.40/32`) is missing or overlaps with another uSeg rule.'
        ],
        resolution: [
          'Confirm both Base EPG and uSeg EPG point to `BD-APP-102` (`unicastRoute: yes`) and verify `show system internal epm endpoint ip 10.102.1.40` updates `sclass` to the uSeg `pcTag`.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Comparing Static Path, VMM Dynamic & uSeg EPG Classification',
      objectives: [
        'Inspect `fvRsPathAtt` (`regular`/`untagged`), `fvRsDomAtt` (`VMM-DOM-VMWARE`), and `fvCrtrn` uSeg criteria in `AP-ERP-3TIER`.',
        'Correlate `pcTag` (`sclass`) values on `APIC-ALPHA-01` with `Node 111` EPM hardware entries.'
      ],
      steps: [
        'Run `moquery -c fvAEPg` for `EPG-WEB`, `EPG-APP`, and `EPG-DB` and inspect their `pcTag` values.',
        'Run `show vlan extended` and `show system internal epm endpoint` on `Node 111` to trace `encap` -> `sclass` mapping.'
      ]
    },
    interviewQA: [
      {
        q: 'Does placing two EPGs inside the same Application Profile (`fvAp`) automatically allow them to communicate?',
        a: 'B1-B2: No—an Application Profile is purely an administrative grouping folder inside a tenant; EPGs in the same `fvAp` still require contracts when the VRF is enforced. Senior Detail: In EuroForge `AP-ERP-3TIER`, `EPG-WEB`, `EPG-APP`, and `EPG-DB` share an `fvAp` for operational clarity, yet `VRF-PROD` (`enforced`) isolates them in leaf TCAM until `CON-WEB-TO-APP` and `CON-APP-TO-DB` are attached. Follow-up: Can an EPG in `AP-ERP-3TIER` consume a contract from an EPG in a different `fvAp`? Yes—contracts operate across Application Profiles effortlessly.',
        difficulty: 'Foundation'
      },
      {
        q: 'Explain the difference between `regular` (trunk), `native` (802.1p), and `untagged` (access) modes on an EPG static path binding (`fvRsPathAtt`).',
        a: 'B1-B2: `regular` expects 802.1Q tagged packets, `untagged` converts the port into an access port for one untagged EPG, and `native` allows one untagged native VLAN alongside tagged trunks. Senior Detail: On `Node 111/112` `IPG-VPC-SRV-LACP`, `EPG-DB` (`vlan-103`, `regular`) expects Linux 802.1Q tagging. On `Node 113` `Eth1/5`, if a single server NIC sends untagged frames, binding `EPG-WEB` as `untagged` strips tags egress and classifies untagged ingress into `vlan-101`. You cannot bind two `untagged`/`native` EPGs on the same port. Follow-up: What fault fires if you bind `untagged` and `native` simultaneously on one interface? APIC raises a deployment/encap conflict fault (`F0467` / `invalid-path`).',
        difficulty: 'Intermediate'
      },
      {
        q: 'How does an ACI VMM domain (`VMM-DOM-VMWARE`) classify ESXi VMs without an admin manually configuring static VLAN paths on every leaf port?',
        a: 'B1-B2: APIC integrates with vCenter to create Distributed Switch port-groups backed by a dynamic VLAN pool, then automatically pushes those VLANs to the leaf ports where ESXi hosts are discovered via LLDP/CDP. Senior Detail: When `EPG-APP` links to `VMM-DOM-VMWARE`, APIC creates port-group `TEN-PRODUCTION|AP-ERP-3TIER|EPG-APP` on `VCENTER-ALPHA-01`, allocates a VLAN from `VP-VMM-DYN` (`1100-1199`), and via `AEP-VMWARE-ESX` programs that dynamic VLAN onto `Node 111/112` `Eth1/20-21` according to Resolution/Deployment Immediacy. Follow-up: What breaks dynamic leaf programming if LLDP/CDP is disabled on the vSwitch or `IPG-VPC-ESX-LACP`? Leaves cannot discover which ports host ESXi uplinks, stalling `Immediate` / `On-Demand` VMM deployment.',
        difficulty: 'Intermediate'
      },
      {
        q: 'When would you use a uSeg EPG (`fvCrtrn`) vs an APIC 6.0 Endpoint Security Group (`fvESg`) for microsegmentation?',
        a: 'B1-B2: A uSeg EPG splits workloads inside a single Bridge Domain using IP/MAC/VM attributes, whereas an ESG spans multiple Bridge Domains across an entire VRF. Senior Detail: Use uSeg when you already have an EPG-centric design (`TEN-PRODUCTION`) and want to isolate one VM or IP inside `BD-APP-102` without migrating to ESG contracts—remembering that uSeg requires sharing the same BD as a Base EPG and `unicastRoute=yes` for IP attributes. Choose `fvESg` for greenfield APIC `5.2+/6.0` architectures that decouple security zones cleanly from L2 BDs. Follow-up: Can a uSeg EPG match by VMware guest OS or VM tag? Yes—via `fvVmAttr` criteria inside a VMM domain.',
        difficulty: 'Senior'
      }
    ],
    references: [
      { label: 'Cisco APIC Basic Configuration Guide 6.0(x)', url: REFS.apicBasicConfig60 },
      { label: 'Cisco APIC Security Configuration Guide 6.0(x)', url: REFS.apicSecurity60 }
    ]
  });

  // =========================================================================
  // 8. aci5d3-ten-epg-vs-vlan-encap-myth
  // =========================================================================
  addTopic(cisco, CAT, SUB_TEN, {
    id: 'aci5d3-ten-epg-vs-vlan-encap-myth',
    title: 'Why EPG != VLAN and Encapsulation != Complete Policy Boundary (Per-Leaf Platform-Local vs Global VLANs)',
    level: 'Intermediate',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Refute the EPG-equals-VLAN myth in EuroForge DC-ALPHA, proving how leaf-local Platform-Independent VLANs, Port-Local VLAN Scope, and sclass/pcTag hardware classification separate encapsulation from security boundaries.',
    tags: ['EPG vs VLAN', 'Port-Local VLAN', 'PI/PD VLAN', 'sclass', 'Encap Scope'],
    overview: 'A persistent misconception among network engineers migrating from Catalyst 9500 is treating **EPG = VLAN** and assuming the 802.1Q VLAN tag is the fabric security boundary. In Cisco ACI, **the 802.1Q VLAN ID (`encap`) is strictly an ingress classification label on a wire**, translated at the leaf into a **Platform-Independent (`PI`) internal VLAN**, a **Bridge Domain VNID**, and a **security `sclass` (`pcTag`)**. One EPG (`EPG-WEB`) can simultaneously consume `vlan-101` on `Node 113` and `vlan-2101` on `Node 114`—while conversely, **Per-Port VLAN Scope (`l2IfPol: port-local`)** allows two ports on the same leaf to reuse the same `vlan-101` tag in *completely different* EPGs.',
    keyConcepts: [
      { term: 'Encapsulation (`encap`) as Ingress Label Only', detail: 'When a packet tagged `vlan-101` enters `Node 113 Eth1/5`, the leaf maps `(Port, vlan-101)` -> `EPG-WEB` (`pcTag/sclass`) + `BD-WEB-101` (`VNID`). Inside the spine-leaf iVXLAN fabric, the 802.1Q tag is stripped and replaced by VXLAN `VNID` + `sclass`.' },
      { term: 'Global vs Port-Local VLAN Scope (`l2IfPol`: `vlanScope`)', detail: 'By default (`Global` scope on a leaf), `vlan-101` on a leaf maps to a single EPG/BD across all ports of that leaf. Setting **`Port Local`** (`l2IfPol: port-local`) in an IPG lets `Eth1/5` map `vlan-101` -> `EPG-A` while `Eth1/6` maps `vlan-101` -> `EPG-B` on the *exact same leaf*.' },
      { term: 'One EPG Spanning Multiple Different VLAN IDs Across Leaves', detail: 'Because `EPG-WEB` binds per path (`fvRsPathAtt`), `Node 113` can bind `vlan-101` and `Node 114` can bind `vlan-2101` (or VMM dynamic `vlan-1101`) into the exact same `EPG-WEB` and `BD-WEB-101`—with APIC rewriting tags seamlessly at egress.' },
      { term: 'Why Encap Alone != Complete Policy Boundary', detail: 'Two servers sharing `vlan-101` in `EPG-WEB` communicate peer-to-peer unless `Intra-EPG Isolation` or `uSeg`/`ESG` rules split them; conversely, two servers using `vlan-101` on `Node 113` and `vlan-1101` on `Node 111` inside `EPG-WEB` share one identical security boundary.' }
    ],
    architectureDetails: [
      {
        term: 'Wire Encap vs Leaf PI/PD Translation vs Fabric iVXLAN sclass',
        title: 'Wire Encap vs Leaf PI/PD Translation vs Fabric iVXLAN sclass',
        detail: 'EuroForge `EPG-WEB` Multi-Encap Translation Across `DC-ALPHA`:\n```\n[Server A: vlan-101] ---> [Node 113 Eth1/5] --(PI VLAN 15, sclass 16384)--> iVXLAN (VNID 16001, sclass 16384)\n                                                                                  |\n[Server B: vlan-2101] <-- [Node 114 Eth1/6] <--(PI VLAN 22, sclass 16384)---------+ [ALPHA-SPINE-101]\n* Same EPG-WEB, same BD-WEB-101, DIFFERENT wire VLANs!\n```'
      },
      {
        term: 'Per-Port VLAN (`port-local`) Design Constraints & Hardware Caveats',
        title: 'Per-Port VLAN (`port-local`) Design Constraints & Hardware Caveats',
        detail: 'Enabling `vlanScope: port-local` via `L2 Interface Policy` inside an IPG isolates `(port, vlan)` translation per interface—valuable for multi-tenant bare-metal colocation or overlapping customer VLAN 100s on one leaf. However, `port-local` cannot be mixed inconsistently across vPC peers (`Node 111/112` must match), consumes extra leaf `PI VLAN` entries, and disables certain shared-encap optimizations.'
      },
      {
        term: 'Precondition & Operational Risk Warning',
        title: 'Precondition & Operational Risk Warning',
        detail: 'Preconditions: Check `show vlan extended` PI VLAN capacity (`~4096` local PI VLANs per leaf) and confirm identical `l2IfPol` settings on vPC peers before enabling `port-local` or binding heterogeneous VLAN encaps to a single EPG. Operational Risk: Connecting two ports of an external unmanaged L2 switch into `Node 113` (`vlan-101`) and `Node 114` (`vlan-2101`) inside the same BD bridges both external VLANs together, collapsing STP domains if MCP is disabled.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: Capture `l2IfPol` and `fvRsPathAtt` JSON before changing `vlanScope` to `port-local` or consolidating disparate VLANs into one EPG. If overlapping VLAN faults (`F0467` / encap collision) or L2 bridging loops occur, remove the newly added `fvRsPathAtt` binding and revert `l2IfPol` to `global` scope.'
      }
    ],
    cliConfigs: [
      {
        title: 'Inspect Global vs Port-Local L2 Interface Policies & Multi-Encap EPG Paths on APIC (Simulated evidence)',
        label: 'Inspect Global vs Port-Local L2 Interface Policies & Multi-Encap EPG Paths on APIC (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
moquery -c l2IfPol | grep -E "name |vlanScope"
moquery -c fvRsPathAtt -f 'fv.RsPathAtt.dn*"EPG-WEB"' | grep -E "tDn|encap|mode"`
      },
      {
        title: 'Verify Wire Encap vs Internal PI VLAN vs EPG sclass Mapping on Node 113 (Simulated evidence)',
        label: 'Verify Wire Encap vs Internal PI VLAN vs EPG sclass Mapping on Node 113 (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
show vlan extended | grep -E "VLAN|Encap|EPG-WEB"
show system internal epm vlan all | grep -E "101|2101"
show interface Ethernet1/5 switchport`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `moquery -c l2IfPol` displays `vlanScope: global` (or `port-local` where configured) and `EPG-WEB` `fvRsPathAtt` lists heterogeneous encaps; on `Node 113`, `show vlan extended` maps wire `vlan-101` to a leaf-local PI VLAN and `TEN-PRODUCTION:AP-ERP-3TIER:EPG-WEB`.',
    comparisonTable: {
      title: 'VLAN Scope Global vs Port-Local & EPG vs VLAN Reality',
      headers: ['Dimension', 'Global Leaf VLAN Scope (Default)', 'Port-Local VLAN Scope (`port-local`)'],
      rows: [
        ['Same VLAN ID on 2 ports of same leaf', 'Must belong to the SAME EPG', 'Can belong to DIFFERENT EPGs/BDs'],
        ['Hardware PI VLAN Consumption', '1 PI VLAN shared across all ports using `vlan-X`', '1 PI VLAN consumed per `(port, vlan-X)` binding'],
        ['vPC Pair Requirement', 'Standard across `IPG-VPC-SRV-LACP`', 'Must match identically on both vPC peer IPGs'],
        ['Primary Use Case', 'Standard enterprise `TEN-PRODUCTION` (`DC-ALPHA`)', 'Overlapping legacy/customer VLAN IDs on shared leaves']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Binding vlan-101 to a second EPG (EPG-TEST) on Node 113 Eth1/8 raises fault F0467 (encap-already-in-use) while Node 113 Eth1/5 already uses vlan-101 for EPG-WEB',
        causes: [
          'Both `Eth1/5` and `Eth1/8` use default `Global` VLAN Scope (`l2IfPol: vlanScope=global`), which permits `vlan-101` to map to only one EPG per leaf.'
        ],
        resolution: [
          'Either assign a distinct VLAN (`vlan-109`) from `VP-PHYS-STATIC` to `EPG-TEST`, OR apply a `port-local` `l2IfPol` inside the IPG for `Eth1/8` (and `Eth1/5` if reusing `vlan-101` across separate EPGs).'
        ]
      },
      {
        symptom: 'Engineers expect changing an EPG encap from vlan-101 to vlan-2101 on Node 114 to isolate servers on Node 114 from Node 113 (vlan-101)',
        causes: [
          'Both `Node 113 (vlan-101)` and `Node 114 (vlan-2101)` remain inside the same `EPG-WEB` and `BD-WEB-101`, so ACI translates between `vlan-101` and `vlan-2101` transparently.'
        ],
        resolution: [
          'To isolate servers at policy level, create separate EPGs (or enable `Intra-EPG Isolation` / `uSeg` / `ESG`) rather than merely changing port VLAN tags.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Proving Leaf-Local PI VLAN Translation & Port-Local Encap Separation',
      objectives: [
        'Trace how `encap vlan-101` translates into a leaf-local PI VLAN and fabric iVXLAN `VNID` + `sclass`.',
        'Verify how `l2IfPol` `port-local` overrides per-leaf global VLAN uniqueness.'
      ],
      steps: [
        'Run `show vlan extended` on `Node 113` and `Node 114` to compare leaf-local PI VLAN IDs for `EPG-WEB`.',
        'Inspect `l2IfPol` `vlanScope` via `moquery` on `APIC-ALPHA-01` and observe `F0467` behavior when reusing an encap under `global` scope.'
      ]
    },
    interviewQA: [
      {
        q: 'Why is the statement "an ACI EPG is just a renamed VLAN" technically false?',
        a: 'B1-B2: A VLAN is just a local 802.1Q tag on an interface, whereas an EPG is a fabric-wide security group that can use different VLANs—or even VMM and IP attributes—across different leaves. Senior Detail: On `Node 113`, `EPG-WEB` can bind `vlan-101`, while on `Node 114` it binds `vlan-2101`, and on `VCENTER-ALPHA-01` it binds dynamic `vlan-1101`; APIC strips the wire VLAN on ingress, forwards via `BD-WEB-101` VNID and `EPG-WEB` `sclass` (`pcTag`), and rewrites the target wire VLAN on egress. Follow-up: What happens if you run out of global `vlan-101` IDs on a leaf serving overlapping customers? Enable `Port Local` VLAN scope in `l2IfPol`.',
        difficulty: 'Foundation'
      },
      {
        q: 'When does Cisco ACI allow the exact same VLAN ID (e.g., vlan-101) to belong to two different EPGs on the same leaf switch?',
        a: 'B1-B2: Only when the interface Policy Group uses an L2 Interface Policy (`l2IfPol`) configured with `Port Local` VLAN Scope instead of the default `Global` scope. Senior Detail: With default `Global` leaf scope, `vlan-101` maps to one internal PI VLAN per leaf (`F0467` blocks binding `vlan-101` to a second EPG on that leaf). Enabling `vlanScope: port-local` allocates separate PI VLANs per `(interface, encap)` pair—supporting overlapping legacy VLAN IDs on `Node 113` `Eth1/5` vs `Eth1/6`, provided vPC peer leaves match symmetrically. Follow-up: What hardware resource limit must you watch when using `port-local` heavily? Per-leaf Platform-Independent (`PI`) VLAN exhaustion (`~4096` minus system/infra VLANs).',
        difficulty: 'Senior'
      },
      {
        q: 'Why is VLAN encapsulation alone not a complete security boundary inside an EPG?',
        a: 'B1-B2: Because traffic from multiple ports and VLANs mapped into the same EPG receives the same `sclass` and can talk freely without contracts, and `Intra-EPG` isolation requires explicit features. Senior Detail: Inside `EPG-WEB`, endpoints on `Node 113 (vlan-101)` and `Node 114 (vlan-2101)` share identical `pcTag` identity and exchange L2/L3 unicast unrestricted by default. True microsegmentation requires separate EPGs with contracts, `Intra-EPG Isolation` (`pcEnfDir`), `uSeg` EPGs, or APIC `6.0` ESGs. Follow-up: If you enable `Intra-EPG Isolation` on `EPG-WEB`, can `EPG-WEB` servers still reach `EPG-APP`? Yes—intra-EPG traffic is blocked, while inter-EPG contracts (`CON-WEB-TO-APP`) continue working.',
        difficulty: 'Intermediate'
      },
      {
        q: 'A legacy switch engineer asks: "If leaf switches use internal PI VLANs up to ~4096, how does ACI claim 16 million segments?"',
        a: 'B1-B2: The 4096 limit applies only to local physical encapsulations on a single leaf, whereas across the spine-leaf fabric ACI uses 24-bit VXLAN VNIDs (up to 16 million segments). Senior Detail: Each leaf locally translates active port encapsulations into internal `PI/PD` VLANs only for EPGs deployed on *that specific leaf* (scoped by `On-Demand` or static path bindings), while carrying the global 24-bit BD VNID and 16-bit `sclass` inside iVXLAN headers across `ALPHA-SPINE-101/102`. Thus a fabric can host tens of thousands of BDs fabric-wide without exhausting a single leaf’s 4K local VLAN table. Follow-up: What happens if you deploy 4,000 static EPGs onto *one* single leaf? That leaf hits its local ~4K VLAN/BD table limit.',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Cisco APIC Layer 2 Networking Configuration Guide 6.0(x)', url: REFS.apicL2Config60 },
      { label: 'Cisco ACI Design Guide White Paper', url: REFS.aciDesignWp }
    ]
  });

  // =========================================================================
  // 9. aci5d3-ten-esg-endpoint-security-groups
  // =========================================================================
  addTopic(cisco, CAT, SUB_TEN, {
    id: 'aci5d3-ten-esg-endpoint-security-groups',
    title: 'Endpoint Security Groups (fvESg, APIC 5.x/6.x): Decoupling Security From BD, IP/Tag/Selector Classification & Release Caveats',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Architect Endpoint Security Groups (fvESg) in APIC 5.2(x)/6.0(x) to decouple EuroForge security zones from Bridge Domains via VRF-scoped IP, Tag, and EPG selectors while enforcing strict release and compatibility caveats.',
    tags: ['fvESg', 'ESG', 'Selectors', 'APIC 6.0', 'DOC_RELEASE_DEPENDENT', 'Security Decoupling'],
    overview: 'Historically in Cisco ACI, every **`fvAEPg`** coupled **forwarding** (one `fvBD`) with **security** (one `pcTag` + contracts)—meaning servers in different subnets (`BD-APP-102` and `BD-ERP-104`) could not belong to the same security group. Introduced in APIC `5.0(1)` and expanded across `5.2(x)/6.0(x)`, **Endpoint Security Groups (`fvESg`)** break that lock: **EPGs + BDs handle L2/L3 forwarding**, while **ESGs attach directly to a VRF (`fvCtx`)** and classify endpoints across *multiple Bridge Domains* using **IP Subnet, Tag (VMM/static), and EPG/L3Out Selectors**—subject to explicit APIC release and hardware caveats.',
    keyConcepts: [
      { term: 'VRF-Scoped Security (`fvESg` -> `fvCtx`) vs BD-Scoped EPG (`fvAEPg` -> `fvBD`)', detail: 'An ESG links to `VRF-PROD` (`fvRsScope`), not to a single BD. A single `ESG-ERP-APP-TIER` can therefore unify workloads sitting in `BD-APP-102` (`10.102.1.0/24`) and `BD-ERP-104` (`10.104.1.0/24`) under one `pcTag` and one contract set.' },
      { term: 'ESG Selectors (`fvEPSelector`, `fvTagSelector`, `fvEPgSelector`)', detail: 'Endpoints dynamically inherit the ESG `pcTag` via three selector families: **IP/Subnet Selectors** (`10.102.1.50/32` or `/24`), **Tag Selectors** (vCenter VM tags or static IP/MAC policy tags), and **EPG Selectors** (wrapping legacy `fvAEPg`s during ESG migration).' },
      { term: 'Forwarding Still Requires EPGs & Bridge Domains', detail: 'ESGs **never** bind to VLANs, physical ports, or VMM port-groups directly. Endpoints still enter the fabric through a forwarding EPG (`EPG-APP` on `BD-APP-102`), which must have `unicastRoute=yes` so leaf EPM learns IP/tag state for ESG reclassification.' },
      { term: '`DOC_RELEASE_DEPENDENT` Caveats (EPG-to-ESG Limits & CloudScale ASICs)', detail: 'In APIC `5.x/6.0(x)`, **direct contracts between an EPG and an ESG in the same VRF are generally unsupported** (all communicating groups in a VRF should migrate to ESGs, or communicate across L3Out/VRF boundaries depending on exact 6.0(x) patch matrix); CloudScale EX/FX/FX3/GX leaves are required (first-gen leaves unsupported).' }
    ],
    architectureDetails: [
      {
        term: 'Decoupled Forwarding (BD/EPG) vs Security (VRF/ESG) Architecture',
        title: 'Decoupled Forwarding (BD/EPG) vs Security (VRF/ESG) Architecture',
        detail: 'EuroForge `TEN-PRODUCTION` (`VRF-PROD`) Under APIC 6.0(x) ESG Design:\n```\n[FORWARDING PLANE: BD + EPG]                  [SECURITY PLANE: VRF-PROD + fvESg]\n  BD-APP-102 (10.102.1.1/24) -> EPG-APP ---+---> [ESG-ERP-MIDDLEWARE] (IP/Tag Selector)\n  BD-ERP-104 (10.104.1.1/24) -> EPG-ERP ---+           |\n                                                (CON-ESG-APP-TO-DB: TCP/5432)\n  BD-DB-103  (10.103.1.1/24) -> EPG-DB  -------> [ESG-ERP-DATA] (EPG Selector)\n```'
      },
      {
        term: 'Selector Precedence & Intra-ESG Isolation (`pcEnfDir` / `prefGrMemb`)',
        title: 'Selector Precedence & Intra-ESG Isolation (`pcEnfDir` / `prefGrMemb`)',
        detail: 'When an endpoint matches an ESG selector, its leaf `sclass` switches from the underlying forwarding EPG `pcTag` to the ESG `pcTag` (IP > MAC/Tag > EPG selector precedence). ESGs support **Intra-ESG Isolation** (`intraEsgIsolation`) and **Preferred Group** membership just like EPGs—keeping flat forwarding BDs while achieving zero-trust microsegmentation.'
      },
      {
        term: 'Precondition & Operational Risk Warning',
        title: 'Precondition & Operational Risk Warning',
        detail: 'Preconditions: Confirm APIC release (`5.2(x)`/`6.0(x)`), CloudScale EX/FX/GX leaf hardware (`N9K-C93180YC-FX3` in `DC-ALPHA`), `unicastRoute=yes` on all member BDs, and check the exact Cisco APIC `6.0(x)` ESG compatibility matrix (`DOC_RELEASE_DEPENDENT`) before converting EPGs to ESGs. Operational Risk: Wrapping `EPG-APP` into an ESG without also migrating `EPG-WEB` and `EPG-DB` to ESGs drops `CON-WEB-TO-APP` and `CON-APP-TO-DB` because direct EPG-to-ESG contracts inside the same VRF are restricted!'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: Maintain a `configExportP` snapshot before attaching `fvEPgSelector` or `fvEPSelector` to `TEN-PRODUCTION`. If workloads lose connectivity after ESG reclassification, delete the `fvESg` selector child MOs (which immediately restores the underlying forwarding EPG `pcTag` and legacy EPG contracts) or roll back the APIC snapshot.'
      }
    ],
    cliConfigs: [
      {
        title: 'Inspect Endpoint Security Groups (fvESg), Scope & Selectors on APIC 6.0(x) (Simulated evidence)',
        label: 'Inspect Endpoint Security Groups (fvESg), Scope & Selectors on APIC 6.0(x) (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
moquery -c fvESg -f 'fv.ESg.dn*"TEN-PRODUCTION"'
moquery -c fvEPSelector -f 'fv.EPSelector.dn*"TEN-PRODUCTION"'
moquery -c fvTagSelector -f 'fv.TagSelector.dn*"TEN-PRODUCTION"'
moquery -c fvEPgSelector -f 'fv.EPgSelector.dn*"TEN-PRODUCTION"'`
      },
      {
        title: 'Verify Reclassified ESG sclass (pcTag) & Hardware Zoning Rules on Node 111 (Simulated evidence)',
        label: 'Verify Reclassified ESG sclass (pcTag) & Hardware Zoning Rules on Node 111 (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
show system internal epm endpoint vrf TEN-PRODUCTION:VRF-PROD | grep -E "ip|sclass|epg"
show zoning-rule scope 2818049 | grep -E "permit|Rule"`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `moquery -c fvESg` lists `ESG-ERP-MIDDLEWARE` scoped to `VRF-PROD` with `fvEPSelector`/`fvTagSelector` entries; `Node 111` `show system internal epm endpoint` confirms endpoints from `10.102.1.0/24` and `10.104.1.0/24` carry the shared ESG `sclass` (`pcTag`) enforced by `show zoning-rule`.',
    comparisonTable: {
      title: 'Traditional EPG (fvAEPg) vs uSeg EPG vs Endpoint Security Group (fvESg)',
      headers: ['Capability', 'Standard EPG (`fvAEPg`)', 'uSeg EPG (`fvCrtrn`)', 'Endpoint Security Group (`fvESg`)'],
      rows: [
        ['Parent Policy Scope', '1 Bridge Domain (`fvBD`)', '1 Bridge Domain (same as Base EPG)', '1 VRF (`fvCtx`) across ANY BDs in VRF'],
        ['VLAN / Port Binding', 'Direct (`fvRsPathAtt` / `vmmDomP`)', 'Inherits Base EPG BD/Ports', 'None—relies on forwarding EPGs for L2'],
        ['Classification Criteria', 'Port + VLAN / VMM PortGroup', 'IP / MAC / VM attributes in 1 BD', 'IP Subnets, VMM/Policy Tags, whole EPGs'],
        ['Release & Hardware Caveats', 'All APIC releases & switches', 'Requires CloudScale/Gen2+ for full IP/VM', 'APIC `5.0+` (`DOC_RELEASE_DEPENDENT`); CloudScale EX/FX/GX']
      ]
    },
    troubleshooting: [
      {
        symptom: 'After creating ESG-ERP-APP and selecting EPG-APP via fvEPgSelector, EPG-APP loses communication with EPG-WEB (which is still a standard EPG)',
        causes: [
          'In APIC `5.x/6.0(x)`, once `EPG-APP` endpoints reclassify into `ESG-ERP-APP`, direct contracts between a standard `fvAEPg` (`EPG-WEB`) and an `fvESg` (`ESG-ERP-APP`) inside `VRF-PROD` are unsupported.',
          'Legacy `CON-WEB-TO-APP` attached to `EPG-APP` no longer applies to the new ESG `pcTag`.'
        ],
        resolution: [
          'Wrap `EPG-WEB` into `ESG-ERP-WEB` (and `EPG-DB` into `ESG-ERP-DB`) inside `VRF-PROD` and bind contracts (`CON-WEB-TO-APP`, `CON-APP-TO-DB`) between the ESGs—or revert `fvEPgSelector` until all tiers migrate together.'
        ]
      },
      {
        symptom: 'An IP-based ESG selector (10.102.1.50/32) never reclassifies the server out of its forwarding EPG',
        causes: [
          'The forwarding Bridge Domain (`BD-APP-102`) has `unicastRoute=no`, preventing leaf EPM from learning endpoint IP addresses.',
          'The ESG `fvRsScope` points to the wrong VRF (`VRF-DEV` instead of `VRF-PROD`).'
        ],
        resolution: [
          'Verify `fvRsScope` on `fvESg` targets `VRF-PROD` and confirm `BD-APP-102` runs `unicastRoute=yes` so `show endpoint ip 10.102.1.50` is populated.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Designing VRF-Scoped Endpoint Security Groups (fvESg) Across Multiple Bridge Domains',
      objectives: [
        'Observe how `fvESg` binds to `VRF-PROD` while forwarding EPGs remain bound to `BD-APP-102` and `BD-ERP-104`.',
        'Verify ESG `pcTag` assignment and why all communicating peers in a VRF must align on ESG policy.'
      ],
      steps: [
        'Inspect `fvESg`, `fvRsScope`, and `fvEPSelector` objects via `moquery` on `APIC-ALPHA-01`.',
        'Compare `show system internal epm endpoint` `sclass` values before and after matching an ESG selector on `Node 111`.'
      ]
    },
    interviewQA: [
      {
        q: 'What core architectural limitation of ACI EPGs do Endpoint Security Groups (fvESg) solve?',
        a: 'B1-B2: Standard EPGs lock security policy to a single Bridge Domain, whereas ESGs attach to a VRF so one security zone can span multiple Bridge Domains and subnets. Senior Detail: In EuroForge `TEN-PRODUCTION`, if middleware servers sit in both `BD-APP-102` (`10.102.1.0/24`) and `BD-ERP-104` (`10.104.1.0/24`), standard EPGs force duplicating contracts across two EPGs. With `fvESg` (`APIC 5.2+/6.0`), `BD-APP-102` and `BD-ERP-104` continue handling L2/L3 forwarding via lightweight forwarding EPGs while `ESG-ERP-MIDDLEWARE` unifies both subnets under one `pcTag` using IP or Tag selectors. Follow-up: Can an ESG work without any forwarding EPG or BD? No—endpoints still enter ACI through a forwarding EPG/BD.',
        difficulty: 'Intermediate'
      },
      {
        q: 'What critical migration caveat (`DOC_RELEASE_DEPENDENT`) must you warn a team about before introducing ESGs into an existing EPG-based VRF?',
        a: 'B1-B2: In APIC `5.x/6.0(x)`, you generally cannot mix direct contracts between standard EPGs and ESGs inside the same VRF, so migrating one tier breaks its contracts to unmigrated EPGs. Senior Detail: Once `EPG-APP` is selected by `ESG-ERP-APP`, its endpoints receive the ESG `pcTag`, invalidating `CON-WEB-TO-APP` against unmigrated `EPG-WEB` (`fvAEPg`). Architects must plan a coordinated VRF migration—wrapping `EPG-WEB`, `EPG-APP`, and `EPG-DB` into ESGs (via `fvEPgSelector`) simultaneously—and verify exact APIC `6.0(x)` hardware/feature matrix limits (such as CloudScale leaf requirements). Follow-up: Do L3Out External EPGs work with ESGs? Yes—APIC `5.2+/6.0` supports ESG-to-L3Out contracts, though exact features depend on release version.',
        difficulty: 'Senior'
      },
      {
        q: 'How do ESG Tag Selectors work with VMware vCenter (`VCENTER-ALPHA-01`) vs static IP selectors?',
        a: 'B1-B2: Tag selectors automatically assign VMs to ESGs based on vCenter VM tags or static policy tags, eliminating brittle manual IP lists when VMs scale or DHCP changes. Senior Detail: With `VMM-DOM-VMWARE`, APIC syncs VMware custom attributes/tags into `fvTagSelector` rules, classifying newly spawned `VCENTER-ALPHA-01` VMs into `ESG-ERP-APP` even if they land in different BDs or subnets—while IP Subnet selectors (`fvEPSelector`) handle bare-metal servers in `BD-DB-103`. Follow-up: Which selector wins if an endpoint matches both an IP selector and a Tag selector? IP selector has higher precedence than MAC/Tag or EPG selectors.',
        difficulty: 'Senior'
      },
      {
        q: 'If a company is running greenfield APIC 6.0(x) on N9K-FX3 leaves, would you recommend 1:1 BD/EPG or decoupled Forwarding-EPG + ESG? Defend your choice.',
        a: 'B1-B2: Decoupled Forwarding-EPG + ESG is superior for modern greenfield APIC 6.0(x) because network teams manage VLANs/subnets independently while security teams manage VRF-wide ESGs by IP or tag. Senior Detail: On `N9K-C93180YC-FX3` (`APIC 6.0(x)`), separating `BD-APP-102`/`BD-ERP-104` forwarding from `fvESg` security prevents contract explosion when applications span subnets, supports cloud-style tag-based zero-trust, and aligns with Nexus Dashboard Orchestrator (`NDO 4.x`) multi-site policy models—provided the operations team commits to 100% ESG contracts inside `VRF-PROD` and validates `L3Out`/PBR compatibility per release notes. Follow-up: When would you stick with classic `fvAEPg`? On older first-gen hardware or brownfield VRFs tightly coupled to EPG contracts/Service Graphs.',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Cisco APIC Security Configuration Guide 6.0(x)', url: REFS.apicSecurity60 },
      { label: 'Cisco APIC Fundamentals Configuration Guide 6.0(x)', url: REFS.apicFundamentals60 }
    ]
  });

  // =========================================================================
  // 10. aci5d3-ten-multiple-bds-epgs-design
  // =========================================================================
  addTopic(cisco, CAT, SUB_TEN, {
    id: 'aci5d3-ten-multiple-bds-epgs-design',
    title: 'Worked Design: Multiple EPGs Within One BD vs Separate BDs per EPG & Multi-BD VRF Topologies',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Compare 1:1 EPG-per-BD vs N:1 Multi-EPG-per-BD architectures in EuroForge VRF-PROD, evaluating L2 BUM blast radius, subnet conservation, intra-BD contract TCAM behavior, and multi-BD VRF scaling.',
    tags: ['Multi-BD Design', 'Multiple EPGs per BD', 'L2 Blast Radius', 'Subnet Conservation', 'VRF Topology'],
    overview: 'Every ACI architect eventually faces a foundational design fork inside a VRF: **should each EPG receive its own dedicated Bridge Domain (`1 EPG : 1 BD`)**, or **should multiple EPGs share one Bridge Domain (`N EPGs : 1 BD`)**? In EuroForge `TEN-PRODUCTION`, `AP-ERP-3TIER` uses `1:1` (`BD-WEB-101`->`EPG-WEB`, `BD-APP-102`->`EPG-APP`, `BD-DB-103`->`EPG-DB`) for clean L2/L3 isolation, whereas legacy flat `/24` migrations often require `N:1` to microsegment servers inside an existing IP subnet without re-IPing. Both patterns have sharp operational consequences.',
    keyConcepts: [
      { term: '`1 EPG : 1 BD` Pattern (Maximum Isolation & Clean Defaults)', detail: 'Each tier owns a dedicated L2 broadcast domain, independent `arpFlood` / `unkMacUcastAct` / `fvEpRetPol` tuning, and unambiguous `fvSubnet` `private`/`public` scoping—eliminating shared BUM failure domains.' },
      { term: '`N EPGs : 1 BD` Pattern (IP Subnet Conservation & Re-IP Avoidance)', detail: 'Multiple EPGs (`EPG-LEGACY-APP`, `EPG-LEGACY-DB`) point to one BD (`BD-LEGACY-105`, `10.105.1.1/24`). Hosts keep their existing `/24` IPs and default gateway while `VRF-PROD` (`enforced`) still enforces contracts on all traffic between `EPG-LEGACY-APP` and `EPG-LEGACY-DB`.' },
      { term: 'Shared L2 Broadcast & `multiDstPktAct` Trade-off in `N:1`', detail: 'In `N:1`, ARP and broadcasts flood across all EPGs in the BD unless `multiDstPktAct=encap-flood` is set—meaning a broadcast storm or rogue DHCP server in `EPG-LEGACY-APP` can still affect `EPG-LEGACY-DB` at Layer 2.' },
      { term: 'Multi-BD VRF Scaling & Contract Hygiene', detail: 'A single `fvCtx` (`VRF-PROD`) comfortably scales to hundreds of BDs on CloudScale leaves, whereas `1:1` maximizes subnet clarity and `N:1` saves IP space. Never share a single BD across unrelated security zones merely to avoid allocating a `/24` RFC 1918 prefix.' }
    ],
    architectureDetails: [
      {
        term: '1:1 Dedicated BD vs N:1 Multi-EPG Shared BD Architecture',
        title: '1:1 Dedicated BD vs N:1 Multi-EPG Shared BD Architecture',
        detail: 'Comparison Inside `TEN-PRODUCTION` (`VRF-PROD`):\n```\nOPTION A (1:1 Isolation - ERP Standard)          OPTION B (N:1 Shared Subnet - Legacy Migration)\n[BD-APP-102] (10.102.1.1/24)                     [BD-LEGACY-105] (10.105.1.1/24)\n   +-- EPG-APP (ARP suppress, proxy)                |-- EPG-LEGACY-APP (vlan-105)\n[BD-DB-103]  (10.103.1.1/24)                        +-- EPG-LEGACY-DB  (vlan-106)\n   +-- EPG-DB  (Isolated L2 + Private)              * Shared ARP/BUM domain; contract enforces unicast!\n```'
      },
      {
        term: 'Intra-BD L2 Unicast Contract Enforcement Reality',
        title: 'Intra-BD L2 Unicast Contract Enforcement Reality',
        detail: 'A frequent surprise in `N:1` designs: even though `10.105.1.10` (`EPG-LEGACY-APP`) and `10.105.1.20` (`EPG-LEGACY-DB`) sit in the same `/24` subnet and resolve ARP to each other’s MACs, **leaf TCAM still drops their L2 unicast frames** under `VRF-PROD` (`enforced`) unless a contract joins `EPG-LEGACY-APP` and `EPG-LEGACY-DB`! Note that L2-only contracts must avoid Layer 3/4 port assumptions if pure non-IP L2 protocols exist.'
      },
      {
        term: 'Precondition & Operational Risk Warning',
        title: 'Precondition & Operational Risk Warning',
        detail: 'Preconditions: Confirm IP addressing flexibility, non-IP L2 protocol requirements (e.g., cluster heartbeat multicast), and DHCP/ARP storm risk before choosing `N:1` over `1:1`. Operational Risk: Moving an EPG from `BD-LEGACY-105` to a new `BD-DB-106` later requires re-IPing endpoints unless the subnet also moves; in `N:1`, enabling `public` on the shared BD exposes *all* EPGs in that BD to `L3OUT-WAN-BGP` unless per-EPG `/32` `fvSubnet` scoping is used.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: Snapshot `BD-LEGACY-105` and child EPGs before splitting a monolithic legacy VLAN into `N:1` EPGs. If an unexpected intra-BD broadcast or contract drop impacts `EPG-LEGACY-DB`, temporarily place both EPGs into `Preferred Group` (if `VRF-PROD` uses it) or bind a permissive `CON-LEGACY-TEMP` contract while capturing exact flow logs.'
      }
    ],
    cliConfigs: [
      {
        title: 'Audit Multi-EPG-to-BD Mapping & BD Subnet Scopes in VRF-PROD on APIC (Simulated evidence)',
        label: 'Audit Multi-EPG-to-BD Mapping & BD Subnet Scopes in VRF-PROD on APIC (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
moquery -c fvRsBd -f 'fv.RsBd.dn*"TEN-PRODUCTION"' | grep -E "dn |tnFvBDName"
moquery -c fvBD -f 'fv.BD.dn*"TEN-PRODUCTION"' | grep -E "name |multiDstPktAct|arpFlood"`
      },
      {
        title: 'Verify Same-BD Inter-EPG Zoning Rules & Endpoint Sclass on Node 111 (Simulated evidence)',
        label: 'Verify Same-BD Inter-EPG Zoning Rules & Endpoint Sclass on Node 111 (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
show zoning-rule scope 2818049
show endpoint vrf TEN-PRODUCTION:VRF-PROD | grep 10.105`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `moquery -c fvRsBd` shows `1:1` BDs (`BD-WEB-101`..`BD-DB-103`) alongside any `N:1` migration BDs (`BD-LEGACY-105` referenced by both `EPG-LEGACY-APP` and `EPG-LEGACY-DB`); `Node 111` `show zoning-rule` proves distinct `pcTag` enforcement inside the shared BD.',
    comparisonTable: {
      title: '1:1 EPG-per-BD vs N:1 Multi-EPG-per-BD Architecture',
      headers: ['Design Factor', '`1 EPG : 1 BD` (EuroForge Standard)', '`N EPGs : 1 BD` (Shared Subnet)'],
      rows: [
        ['IP Subnet Flexibility', 'Dedicated `/24` per tier (`10.101`, `10.102`, `10.103`)', 'Preserves existing flat `/24` without re-IPing'],
        ['L2 Broadcast / Storm Domain', 'Isolated per EPG', 'Shared across all EPGs in BD (unless `encap-flood`)'],
        ['L3Out `public` Granularity', 'Clean BD-level `scope=public` (`BD-WEB-101`)', 'Requires per-EPG `fvSubnet` to avoid exposing sibling EPGs'],
        ['Per-Tier BD Tuning (`arpFlood`/`proxy`)', 'Independent per tier', 'Forced identical across all EPGs in the BD']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Two servers in the same subnet (10.105.1.10 in EPG-LEGACY-APP and 10.105.1.20 in EPG-LEGACY-DB, both in BD-LEGACY-105) resolve each other’s MAC via ARP yet ping fails',
        causes: [
          'ARP broadcast succeeds because both EPGs share `BD-LEGACY-105` (`bd-flood`), creating the illusion of L2 connectivity.',
          'Actual ICMP unicast frames between `EPG-LEGACY-APP` `pcTag` and `EPG-LEGACY-DB` `pcTag` are blocked by `VRF-PROD` (`enforced`) without a contract.'
        ],
        resolution: [
          'Bind an explicit `vzBrCP` contract permitting required ports (and ICMP if desired) between `EPG-LEGACY-APP` and `EPG-LEGACY-DB`.',
          'Verify `show zoning-rule scope <vnid>` on `Node 111` installs the permit rule.'
        ]
      },
      {
        symptom: 'Enabling arpFlood=yes on a shared N:1 BD for one legacy cluster VIP causes high broadcast noise for modern Linux servers in a sibling EPG',
        causes: [
          'BD forwarding settings (`arpFlood`, `unkMacUcastAct`, `fvEpRetPol`) apply to the **entire** Bridge Domain, not per EPG.'
        ],
        resolution: [
          'Split the silent cluster workload into its own dedicated BD (`1:1`) during the next maintenance window so modern tiers retain `arpFlood=no` and `proxy`.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Evaluating 1:1 vs N:1 BD-to-EPG Topologies in VRF-PROD',
      objectives: [
        'Observe how `N:1` preserves IP addressing while enforcing L2 unicast contracts in TCAM.',
        'Validate `1:1` benefits for independent `arpFlood` and `public`/`private` subnet scopes.'
      ],
      steps: [
        'Trace `fvRsBd` references for `BD-WEB-101` (`1:1`) and a multi-EPG BD via `moquery`.',
        'Verify `show zoning-rule` on `Node 111` to confirm intra-BD inter-EPG enforcement.'
      ]
    },
    interviewQA: [
      {
        q: 'When should you design 1 BD per EPG versus multiple EPGs inside a single BD?',
        a: 'B1-B2: Use 1 BD per EPG whenever you can allocate separate IP subnets per tier for clean isolation, and use multiple EPGs in 1 BD only when migrating legacy workloads that cannot change IP addresses. Senior Detail: In EuroForge `TEN-PRODUCTION`, `1:1` (`BD-WEB-101`, `BD-APP-102`, `BD-DB-103`) lets each tier tune `public`/`private` scopes, `arpFlood`, and `unkMacUcastAct` independently with minimal L2 blast radius. `N:1` is reserved for brownfield `/24` segmentation where app and DB servers share a legacy subnet and must stay on one gateway while gaining contract microsegmentation. Follow-up: Does `1:1` cost extra VRF resources? No—`VRF-PROD` handles hundreds of BDs cleanly.',
        difficulty: 'Intermediate'
      },
      {
        q: 'If two EPGs share one Bridge Domain and subnet, why can ARP succeed while ICMP ping and TCP fail?',
        a: 'B1-B2: Because ARP broadcasts flood across the shared Bridge Domain by default (`bd-flood`), whereas unicast IP/MAC packets between different EPGs are blocked by VRF contract rules. Senior Detail: With `multiDstPktAct=bd-flood`, `10.105.1.10` receives the ARP reply from `10.105.1.20` and populates its local ARP cache. However, the subsequent unicast ICMP/TCP frame matches `sclass(EPG-A) -> sclass(EPG-B)` in `Node 111` TCAM and is dropped under `VRF-PROD` (`enforced`) until a contract is attached. Follow-up: How could you block even ARP flooding between two EPGs in one BD? Switch `multiDstPktAct` to `encap-flood` (if they use different encap VLANs).',
        difficulty: 'Senior'
      },
      {
        q: 'What happens if you mark a Bridge Domain subnet `public` when three EPGs share that BD, and only one EPG should be reachable from the WAN?',
        a: 'B1-B2: Marking the BD subnet `public` advertises the whole prefix out the L3Out, though contracts still control which EPGs can actually talk to `EXTEPG-CORP-WAN`. Senior Detail: Even if `10.105.1.0/24` is advertised to `WAN-RTR-01`, only the EPG with a contract to `EXTEPG-CORP-WAN` receives traffic—while sibling EPGs in that BD remain blocked in TCAM. However, if you want strict IP route isolation (only leaking `/32` or `/28` for one EPG), move `fvSubnet` down to the specific `fvAEPg` or split into `1:1` BDs. Follow-up: What risk remains if `EPG-A` and `EPG-B` share a subnet advertised externally? An external firewall/router sees one aggregate `/24` and cannot distinguish tiers by IP prefix.',
        difficulty: 'Senior'
      },
      {
        q: 'A team wants to put 50 unrelated applications into one giant `/16` Bridge Domain with 50 EPGs to "simplify IP management." Why would you reject this design?',
        a: 'B1-B2: Putting 50 applications into one Bridge Domain creates a massive Layer 2 broadcast/ARP failure domain and prevents per-application BD tuning or clean L3Out routing. Senior Detail: Four architectural failures emerge: (1) any L2 loop, GARP storm, or rogue DHCP frame hits all 50 apps via the single GIPo group; (2) all 50 apps are forced into identical `arpFlood`, `proxy`, and `fvEpRetPol` settings; (3) `fvSubnet` L3Out advertisement (`public`) and inter-VRF leaking (`shared`) lose subnet-level precision; (4) future migration to multi-site stretched vs non-stretched BDs becomes painful. Follow-up: What is the modern alternative if they want simpler security zoning across clean `/24` BDs? `1:1` BDs combined with APIC `6.0` `fvESg` VRF-level security groups.',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Cisco ACI Design Guide White Paper', url: REFS.aciDesignWp },
      { label: 'Cisco APIC Layer 2 Networking Configuration Guide 6.0(x)', url: REFS.apicL2Config60 }
    ]
  });

  // =========================================================================
  // 11. aci5d3-ten-worked-vlan-centric-vs-app-centric
  // =========================================================================
  addTopic(cisco, CAT, SUB_TEN, {
    id: 'aci5d3-ten-worked-vlan-centric-vs-app-centric',
    title: 'Worked Migration Example: Traditional Catalyst VLAN-Centric Migration (1 BD + 1 EPG per VLAN) vs Application-Centric Segmentation',
    level: 'Intermediate',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Execute a zero-downtime EuroForge two-phase Catalyst-to-ACI migration: Phase 1 VLAN-Centric (1 VLAN = 1 BD = 1 EPG with L2 extension & Preferred Group) followed by Phase 2 Application-Centric segmentation.',
    tags: ['Catalyst Migration', 'VLAN-Centric', 'App-Centric', 'L2 Extension', 'Gateway Cutover'],
    overview: 'Attempting a "big-bang" jump from Catalyst 9500 VLANs directly into strict zero-trust ACI microsegmentation during a single maintenance window almost always causes outages from undocumented application ports. Proven enterprise practice at EuroForge uses a **two-phase migration**: **Phase 1 (Network-/VLAN-Centric)** maps `1 Legacy VLAN = 1 BD = 1 EPG` (`BD-ERP-104` + `EPG-ERP-104`) with `unicastRoute=no` (while Catalyst keeps HSRP) and `Preferred Group` / `unenforced` VRF, then migrates gateways into ACI; **Phase 2 (Application-Centric)** refactors workloads into `EPG-WEB`, `EPG-APP`, `EPG-DB` (or `fvESg`) and locks down `VRF-PROD` to `enforced`.',
    keyConcepts: [
      { term: 'Phase 1: Network-Centric (`1 VLAN = 1 BD = 1 EPG`)', detail: 'Mirrors Catalyst VLAN `104` identically (`BD-ERP-104` + `EPG-ERP-104`, `encap vlan-104`), keeping `arpFlood=yes` and `unkMacUcastAct=flood` initially over a vPC L2 trunk (`IPG-VPC-SRV-LACP` with `MCP` enabled) to Catalyst 9500.' },
      { term: 'Staged Gateway Cutover (`unicastRoute=no` -> `yes` + Shut Catalyst SVI)', detail: 'During Phase 1 server moves, `BD-ERP-104` runs `unicastRoute=no` so Catalyst HSRP `10.104.1.1` remains active. Once servers move to `ALPHA-LEAF-101..104`, shut Catalyst `interface Vlan104`, configure `10.104.1.1/24` on `BD-ERP-104`, and enable `unicastRoute=yes` + `L3OUT-WAN-BGP`.' },
      { term: 'Phase 2: Application-Centric Refactoring (`EPG-WEB` / `APP` / `DB` or `fvESg`)', detail: 'After stabilizing routing on ACI, collect flow telemetry (NetFlow/Contract Viewer/ELAM), carve workloads into functional EPGs (`AP-ERP-3TIER`) or ESGs, tighten `VRF-PROD` from `Preferred Group`/`unenforced` to strict `enforced`, and optimize BD flags (`arpFlood=no`, `unkMacUcastAct=proxy`).' },
      { term: 'Why Skipping Phase 1 Fails in Production', detail: 'Legacy Catalyst SVIs lack complete East-West port inventories (`TCP/8443`, `5432`, RPC, monitoring agents). Separating physical L2/L3 fabric migration (Phase 1) from security policy tightening (Phase 2) isolates failure domains cleanly.' }
    ],
    architectureDetails: [
      {
        term: 'Two-Phase Catalyst 9500 to EuroForge ACI Migration Timeline',
        title: 'Two-Phase Catalyst 9500 to EuroForge ACI Migration Timeline',
        detail: 'EuroForge `DC-ALPHA` Cutover Workflow (`VLAN 104` -> `AP-ERP-3TIER`):\n```\nPHASE 1 (VLAN-Centric):                        PHASE 2 (App-Centric):\n[Catalyst 9500 HSRP: 10.104.1.1]               [Catalyst Decommissioned]\n   | vPC L2 Trunk (MCP On, vlan-104)              |\n[BD-ERP-104 (unicastRoute=no -> yes)]          [VRF-PROD: Enforced + Exclude PrefGrp]\n   +-- EPG-ERP-104 (flood, PrefGrp Include)       |-- EPG-WEB (CON-WEB-TO-APP: 8443)\n   * Zero ACL risk while moving cables!           |-- EPG-APP (CON-APP-TO-DB: 5432)\n                                                  +-- EPG-DB  (arpFlood=no, proxy)\n```'
      },
      {
        term: 'L2 Extension Loop & STP TCN Guards During Phase 1',
        title: 'L2 Extension Loop & STP TCN Guards During Phase 1',
        detail: 'While `BD-ERP-104` bridges via vPC to Catalyst 9500, ACI leaves do NOT run STP—they flood Catalyst BPDUs across the BD via GIPo and trigger MAC flushes on Catalyst TCNs (`STP TCN` propagation). Always enable **`MCP` (`Miscabling Protocol`)** globally and keep **only one logical vPC** bridging each VLAN between ACI and Catalyst.'
      },
      {
        term: 'Precondition & Operational Risk Warning',
        title: 'Precondition & Operational Risk Warning',
        detail: 'Preconditions: Verify overlapping VLAN IDs on `VP-PHYS-STATIC`, confirm Catalyst STP root priority (`priority 4096`), and ensure `unicastRoute=no` while Catalyst HSRP is still active. Operational Risk: Enabling `unicastRoute=yes` with `10.104.1.1/24` on `BD-ERP-104` *before* shutting down Catalyst `interface Vlan104` creates an active **duplicate default gateway IP** across Catalyst and ACI Anycast, causing severe asymmetric routing and ARP flapping!'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: During gateway cutover, keep Catalyst `interface Vlan104` configuration intact (merely `shutdown`). If ACI L3Out routing fails after enabling `BD-ERP-104` `unicastRoute=yes`, immediately disable `unicastRoute` on `BD-ERP-104` (or remove `10.104.1.1/24`) and issue `no shutdown` on Catalyst `interface Vlan104` to restore legacy routing in under 30 seconds.'
      }
    ],
    cliConfigs: [
      {
        title: 'Verify Phase 1 L2-Only Migration BD State & MCP Protection on APIC/Leaf (Simulated evidence)',
        label: 'Verify Phase 1 L2-Only Migration BD State & MCP Protection on APIC/Leaf (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
moquery -c fvBD -f 'fv.BD.name=="BD-ERP-104"' | grep -E "unicastRoute|arpFlood|unkMacUcastAct"
moquery -c mcpIfPol
! On ALPHA-LEAF-101 (Node 111): verify L2 MAC learning & vPC trunk status
show mac address-table vlan 104
show vpc brief`
      },
      {
        title: 'Verify Phase 2 Gateway Cutover & Enforced Contract State on Node 111 (Simulated evidence)',
        label: 'Verify Phase 2 Gateway Cutover & Enforced Contract State on Node 111 (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
show ip interface brief vrf TEN-PRODUCTION:VRF-PROD | grep 10.104
show endpoint ip 10.104.1.10 detail
show zoning-rule scope 2818049 | grep -E "8443|5432"`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): Phase 1 check confirms `BD-ERP-104` starts with `unicastRoute: no`, `arpFlood: yes`, `unkMacUcastAct: flood` and learns MACs cleanly over the Catalyst vPC trunk; Phase 2 check confirms `10.104.1.1/24` active as Anycast Gateway on `Node 111` with `show zoning-rule` enforcing `8443` and `5432`.',
    comparisonTable: {
      title: 'Phase 1 VLAN-Centric Migration vs Phase 2 Application-Centric End State',
      headers: ['Attribute', 'Phase 1: VLAN-Centric Cutover', 'Phase 2: App-Centric End State'],
      rows: [
        ['BD : EPG Ratio', '`1 VLAN = 1 BD = 1 EPG` (`BD-ERP-104`)', 'Tiered (`EPG-WEB`/`APP`/`DB` or `fvESg`)'],
        ['`unicastRoute` & Gateway', '`no` during L2 move -> `yes` at SVI cutover', '`yes` (Pervasive Anycast Gateway on all leaves)'],
        ['`arpFlood` & `unkMacUcastAct`', '`yes` / `flood` (mimics Catalyst flooding)', '`no` / `proxy` (unless silent VIP requires flood)'],
        ['VRF / Contract Posture', '`Preferred Group` (`Include`) or `unenforced`', '`VRF-PROD: enforced`, explicit `vzBrCP` whitelist']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Immediately after adding 10.104.1.1/24 to BD-ERP-104 during migration, half of the servers on Catalyst lose internet/WAN reachability',
        causes: [
          'Catalyst `interface Vlan104` (`10.104.1.1/24`) was not shut down before `BD-ERP-104` `unicastRoute=yes` was activated, creating a split-brain duplicate gateway IP.',
          'Or `BD-ERP-104` `10.104.1.1/24` was not yet marked `public` + linked to `L3OUT-WAN-BGP`, so ACI leaves intercepted traffic destined for `0.0.0.0/0` without a WAN return path.'
        ],
        resolution: [
          'Confirm `BD-ERP-104` `fvRsBDToOut -> L3OUT-WAN-BGP` and `EXTEPG` contracts are pre-staged *before* gateway cutover.',
          'Shut down Catalyst HSRP SVIs immediately before enabling `unicastRoute=yes` on `BD-ERP-104` (or keep `unicastRoute=no` until SVI cutover).'
        ]
      },
      {
        symptom: 'Servers still attached to Catalyst 9500 experience 2-second packet drops whenever another port on Catalyst flaps during Phase 1',
        causes: [
          'Catalyst sends STP TCNs across the vPC trunk into `BD-ERP-104`; ACI leaves flush/age MACs cleanly only when BPDU flooding works across the BD (`bd-flood`).',
          'If `multiDstPktAct` was set to `drop` or `encap-flood`, Catalyst BPDUs fail to traverse ACI.'
        ],
        resolution: [
          'Verify `multiDstPktAct` is `bd-flood` on `BD-ERP-104` and confirm `IPG-VPC-SRV-LACP` does not enable BPDU Filter/Guard on the inter-switch Catalyst trunk.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Executing a Staged Phase 1 VLAN-Centric to Phase 2 App-Centric Cutover',
      objectives: [
        'Validate `unicastRoute=no` L2-bridge mode vs `unicastRoute=yes` Anycast Gateway takeover.',
        'Transition `EPG-ERP-104` from `Preferred Group` to strict `enforced` whitelist contracts.'
      ],
      steps: [
        'Verify `BD-ERP-104` flags (`unicastRoute`, `arpFlood`, `unkMacUcastAct`) via `moquery` in Phase 1 vs Phase 2.',
        'Verify `show ip interface brief` and `show endpoint` on `Node 111` after SVI cutover.'
      ]
    },
    interviewQA: [
      {
        q: 'Why do experienced ACI architects recommend a Phase 1 VLAN-centric migration (1 BD + 1 EPG per VLAN) instead of going straight to microsegmented EPGs on cutover night?',
        a: 'B1-B2: Going straight to strict EPGs and contracts during physical server migration mixes routing cutover risk with undocumented firewall-rule outages, making troubleshooting chaotic. Senior Detail: In EuroForge `DC-ALPHA`, Phase 1 (`1 VLAN = 1 BD = 1 EPG`, `Preferred Group`, `arpFlood=yes`) isolates physical cabling and SVI gateway migration (`Catalyst 9500` -> `BD-ERP-104`) from security enforcement. Once routing via `L3OUT-WAN-BGP` is verified stable, Phase 2 applies `EPG-WEB`/`APP`/`DB` or `fvESg` segmentation calmly with known flow baselines. Follow-up: How long should Phase 1 stay in `unenforced` or `Preferred Group`? Strictly as a bounded migration window with a scheduled Phase 2 lock-down date.',
        difficulty: 'Intermediate'
      },
      {
        q: 'During Phase 1 L2 extension from Catalyst 9500 into ACI, what must `unicastRoute` be set to on the Bridge Domain, and what breaks if you turn it on early?',
        a: 'B1-B2: Keep `unicastRoute=no` while Catalyst HSRP still owns the default gateway; turning it on early with the same gateway IP creates duplicate-gateway ARP and routing blackholes. Senior Detail: With `unicastRoute=yes` and `10.104.1.1/24` programmed on `BD-ERP-104` while Catalyst `interface Vlan104` (`10.104.1.1/24`) is still up, servers ARP-resolve `10.104.1.1` inconsistently between Catalyst (`0000.0c07.acxx`) and ACI Anycast (`00:22:BD:F8:19:FF`), breaking stateful flows and return routing. Always keep `unicastRoute=no` during L2 moves, then shut Catalyst SVI and flip `unicastRoute=yes` atomically. Follow-up: What happens if `BD-ERP-104` has `10.104.1.1/24` configured with `ctrl: no-default-gateway`? ACI learns IPs without answering ARP for `10.104.1.1`.',
        difficulty: 'Senior'
      },
      {
        q: 'How does ACI handle STP BPDUs from a legacy Catalyst switch connected to a Bridge Domain during migration?',
        a: 'B1-B2: ACI leaves do not participate in Spanning Tree elections; instead, they flood incoming Catalyst BPDUs across the Bridge Domain so external switches still detect loops. Senior Detail: When `Catalyst 9500` sends BPDUs into `BD-ERP-104` (`multiDstPktAct=bd-flood`), `ALPHA-LEAF-101` encapsulates them in GIPo multicast (`225.x.x.x`) to every other leaf hosting `BD-ERP-104`—allowing Catalyst switches to see each other’s BPDUs and block redundant external links, while ACI `MCP` guards against accidental ACI-to-ACI port loops. Follow-up: Why must you NEVER enable `BPDU Guard` on an IPG facing a Catalyst trunk? It will `err-disable` the migration trunk upon the first BPDU.',
        difficulty: 'Senior'
      },
      {
        q: 'Once Phase 2 completes on `BD-ERP-104`, which three Bridge Domain defaults should you harden from Phase 1 settings?',
        a: 'B1-B2: Turn off `ARP Flooding` (`arpFlood=no`), switch `L2 Unknown Unicast` from `Flood` to `Hardware Proxy` (`proxy`), and enable `Limit IP Learning to Subnet` (`limitIpLearnToSubnet=yes`). Senior Detail: Phase 1 mimics legacy switch flooding (`arpFlood=yes`, `unkMacUcastAct=flood`) so silent legacy hosts aren’t dropped before ACI learns them. In Phase 2 steady state, switching to `arpFlood=no`, `unkMacUcastAct=proxy`, `epMoveDetectMode=garp`, and `limitIpLearnToSubnet=yes` maximizes Spine COOP efficiency, curbs BUM broadcast noise, and blocks spoofed out-of-subnet IPs. Follow-up: When should `arpFlood=yes` + `flood` stay on even in Phase 2? On BDs hosting silent appliances or Microsoft NLB clusters.',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Cisco ACI Design Guide White Paper', url: REFS.aciDesignWp },
      { label: 'Cisco APIC Layer 2 Networking Configuration Guide 6.0(x)', url: REFS.apicL2Config60 }
    ]
  });

  // =========================================================================
  // 12. aci5d3-ten-worked-3tier-erp-web-app-db
  // =========================================================================
  addTopic(cisco, CAT, SUB_TEN, {
    id: 'aci5d3-ten-worked-3tier-erp-web-app-db',
    title: 'Worked Design: EuroForge Three-Tier AP-ERP-3TIER (EPG-WEB, EPG-APP, EPG-DB) With BD Subnet & Policy Separation',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Build the complete EuroForge TEN-PRODUCTION three-tier ERP architecture (EPG-WEB, EPG-APP, EPG-DB) integrating heterogeneous attachments (static access, VMM, vPC), BD subnet isolation, and directional stateful contracts.',
    tags: ['AP-ERP-3TIER', '3-Tier Design', 'CON-WEB-TO-APP', 'CON-APP-TO-DB', 'TEN-PRODUCTION'],
    overview: 'Putting all Tenant, VRF, Bridge Domain, and EPG primitives together, EuroForge’s flagship application **`AP-ERP-3TIER`** inside **`TEN-PRODUCTION` (`VRF-PROD`)** demonstrates production three-tier microsegmentation. **`EPG-WEB`** (`BD-WEB-101`, `10.101.1.1/24`, `public`) accepts external HTTPS from `EXTEPG-CORP-WAN` (`TCP/443`); **`EPG-APP`** (`BD-APP-102`, `10.102.1.1/24`, `private`, `VMM-DOM-VMWARE`) receives `TCP/8443` from `EPG-WEB`; and **`EPG-DB`** (`BD-DB-103`, `10.103.1.1/24`, `private`, bare-metal `Node 111/112` vPC `vlan-103`) accepts only `TCP/5432` from `EPG-APP`—zero lateral bypass permitted.',
    keyConcepts: [
      { term: 'Tier-Specific BD & Subnet Exposure (`public` vs `private`)', detail: 'Only `BD-WEB-101` (`10.101.1.1/24`) sets `scope=public` + `fvRsBDToOut -> L3OUT-WAN-BGP`. `BD-APP-102` (`10.102.1.1/24`) and `BD-DB-103` (`10.103.1.1/24`) remain strictly `private` (or `shared` solely for `CON-SHARED-DNS-AD` return routing), shielding app/DB tiers from WAN routing.' },
      { term: 'Heterogeneous Attachment Independence Across Tiers', detail: '`EPG-WEB` binds via single-homed `Node 113 Eth1/5` (`vlan-101`), `EPG-APP` binds dynamically via `VMM-DOM-VMWARE` (`vlan 1100-1199`), and `EPG-DB` binds via `Node 111/112` LACP vPC (`IPG-VPC-SRV-LACP`, `vlan-103`). Contracts enforce policy uniformly regardless of attachment type.' },
      { term: 'Consumer/Provider Directionality & Stateful TCP Filter Flags', detail: 'In `CON-WEB-TO-APP` (`EPG-WEB` consumer -> `EPG-APP` provider, `TCP/8443`), enabling **`applyBothDirections: yes`** with **Stateful (`stateful: yes`)** or reverse-port filters (`established` ACK flag) allows `EPG-WEB` -> `8443` and return `8443` -> ephemeral `ACK` packets without allowing `EPG-APP` to initiate new connections back to `EPG-WEB`.' },
      { term: 'Zero-Trust Lateral Prevention (`EPG-WEB` -X-> `EPG-DB`)', detail: 'Because `VRF-PROD` is `enforced` and no contract exists between `EPG-WEB` and `EPG-DB`, a compromised web server in `10.101.1.0/24` cannot reach PostgreSQL (`10.103.1.0/24:5432`) directly—enforced in leaf ASIC TCAM at line rate.' }
    ],
    architectureDetails: [
      {
        term: 'Complete EuroForge AP-ERP-3TIER Forwarding & Contract Blueprint',
        title: 'Complete EuroForge AP-ERP-3TIER Forwarding & Contract Blueprint',
        detail: 'EuroForge `TEN-PRODUCTION` (`VRF-PROD`: `pcEnfPref=enforced`):\n```\n[EXTEPG-CORP-WAN] --CON-WAN-TO-WEB (TCP/443)--> [EPG-WEB: BD-WEB-101, 10.101.1.1/24, PUBLIC]\n                                                         |\n                                           CON-WEB-TO-APP (TCP/8443, context)\n                                                         v\n[VCENTER-ALPHA-01 VMM] ------------------------> [EPG-APP: BD-APP-102, 10.102.1.1/24, PRIVATE]\n                                                         |\n                                           CON-APP-TO-DB (TCP/5432, context)\n                                                         v\n[Node 111/112 vPC Po1] -----------------------> [EPG-DB:  BD-DB-103,  10.103.1.1/24, PRIVATE]\n  (All 3 tiers consume CON-SHARED-DNS-AD [global] -> TEN-SHARED 10.90.0.53/88)\n```'
      },
      {
        term: 'Contract Scope (`context` vs `global`) & TCAM Rule Footprint',
        title: 'Contract Scope (`context` vs `global`) & TCAM Rule Footprint',
        detail: '`CON-WEB-TO-APP` and `CON-APP-TO-DB` use `scope: context` (VRF-local) because all three tiers reside inside `VRF-PROD`, keeping TCAM rules scoped cleanly to `VRF-PROD` VNID `2818049`. Only `CON-SHARED-DNS-AD` (crossing to `TEN-SHARED:VRF-SHARED`) uses `scope: global`.'
      },
      {
        term: 'Precondition & Operational Risk Warning',
        title: 'Precondition & Operational Risk Warning',
        detail: 'Preconditions: Verify `EPG-WEB`, `EPG-APP`, and `EPG-DB` Domain associations (`PHYS-DOM-PROD` vs `VMM-DOM-VMWARE`), `CON-WEB-TO-APP` (`TCP/8443`), `CON-APP-TO-DB` (`TCP/5432`), and `CON-SHARED-DNS-AD` bindings before placing `AP-ERP-3TIER` in production. Operational Risk: Omitting `stateful: yes` (or reverse-direction `established` filter) on a one-way `vzSubj` drops TCP return SYN-ACK/data packets; accidentally setting `EPG-DB` `BD-DB-103` subnet to `public` + `fvRsBDToOut` leaks DB prefixes to WAN routers.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: Capture `uni/tn-TEN-PRODUCTION/ap-AP-ERP-3TIER` and contract `vzBrCP` JSON prior to filter tightening. If a stateful filter change breaks `EPG-APP` <-> `EPG-DB` queries, revert the `vzSubj` filter to the pre-change bidirectional snapshot or temporarily toggle `stateful: no` with `applyBothDirections: yes` while capturing `elam` / `zoning-rule` hits.'
      }
    ],
    cliConfigs: [
      {
        title: 'Inspect AP-ERP-3TIER EPGs, BD Links & Contracts on APIC (Simulated evidence)',
        label: 'Inspect AP-ERP-3TIER EPGs, BD Links & Contracts on APIC (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
moquery -c fvAEPg -f 'fv.AEPg.dn*"AP-ERP-3TIER"' | grep -E "dn |pcTag "
moquery -c fvRsCons -f 'fv.RsCons.dn*"AP-ERP-3TIER"'
moquery -c fvRsProv -f 'fv.RsProv.dn*"AP-ERP-3TIER"'
moquery -c vzBrCP -f 'vz.BrCP.dn*"TEN-PRODUCTION"' | grep -E "name |scope "`
      },
      {
        title: 'Verify Hardware TCAM Contract Rules & Endpoints on ALPHA-LEAF-101 Node 111 (Simulated evidence)',
        label: 'Verify Hardware TCAM Contract Rules & Endpoints on ALPHA-LEAF-101 Node 111 (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
show zoning-rule scope 2818049
show zoning-filter | grep -E "8443|5432|443"
show endpoint vrf TEN-PRODUCTION:VRF-PROD`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `moquery` confirms `EPG-WEB` (`fvRsCons: CON-WEB-TO-APP`, `fvRsProv: CON-WAN-TO-WEB`), `EPG-APP` (`fvRsProv: CON-WEB-TO-APP`, `fvRsCons: CON-APP-TO-DB`), and `EPG-DB` (`fvRsProv: CON-APP-TO-DB`); `Node 111` `show zoning-rule` displays hardware `permit` entries for `8443`, `5432`, and `443` with zero `EPG-WEB` <-> `EPG-DB` rules.',
    comparisonTable: {
      title: 'EuroForge AP-ERP-3TIER Architecture Matrix',
      headers: ['Tier EPG', 'Bridge Domain & Subnet', 'Attachment Type', 'Consumes / Provides Contracts'],
      rows: [
        ['`EPG-WEB`', '`BD-WEB-101` (`10.101.1.1/24`, `public`)', 'Static `Node 113 Eth1/5` (`vlan-101`)', 'Provides `CON-WAN-TO-WEB` (`443`); Consumes `CON-WEB-TO-APP` (`8443`)'],
        ['`EPG-APP`', '`BD-APP-102` (`10.102.1.1/24`, `private`)', 'Dynamic `VMM-DOM-VMWARE` (`1100-1199`)', 'Provides `CON-WEB-TO-APP` (`8443`); Consumes `CON-APP-TO-DB` (`5432`)'],
        ['`EPG-DB`', '`BD-DB-103` (`10.103.1.1/24`, `private`)', 'Static vPC `Node 111/112` (`vlan-103`)', 'Provides `CON-APP-TO-DB` (`5432`) only']
      ]
    },
    troubleshooting: [
      {
        symptom: 'EPG-APP sends TCP SYN on port 5432 to EPG-DB and EPG-DB replies SYN-ACK, yet EPG-APP never receives the SYN-ACK',
        causes: [
          '`CON-APP-TO-DB` subject (`vzSubj`) was configured with `revFltPorts: no` (unidirectional) without a reverse `established` ACK filter permitting `5432 -> any` back to `EPG-APP`.',
          'Or `stateful: yes` was omitted on the filter entry when `applyBothDirections: no` was selected.'
        ],
        resolution: [
          'Inspect `show zoning-rule scope 2818049` on `Node 111` and `Node 112` for both directions (`EPG-APP -> EPG-DB` and `EPG-DB -> EPG-APP`).',
          'Enable `Reverse Filter Ports` (`revFltPorts: yes`) with `stateful: yes` (TCP `established` flag) on `CON-APP-TO-DB` so `EPG-DB` can reply to `EPG-APP` without opening outbound `EPG-DB -> EPG-APP` initiation.'
        ]
      },
      {
        symptom: 'EPG-WEB cannot reach EPG-APP despite CON-WEB-TO-APP bound correctly, and Node 113 shows EPG-WEB endpoints while Node 111 shows zero EPG-APP endpoints',
        causes: [
          '`EPG-APP` uses `VMM-DOM-VMWARE` with `Deployment Immediacy: On-Demand`, and ESXi uplinks on `Node 111/112` failed LLDP discovery or vCenter port-group attachment.',
          'Without an active endpoint in `EPG-APP`, `EPG-APP` `pcTag` and `BD-APP-102` are not deployed on leaves.'
        ],
        resolution: [
          'Check `moquery -c fvRsDomAtt -f \'fv.RsDomAtt.dn*"EPG-APP"\'` and `show lldp neighbors` on `Node 111/112` `Eth1/20-21` facing ESXi.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Validating EuroForge 3-Tier ERP End-to-End Policy & TCAM Programming',
      objectives: [
        'Trace `EPG-WEB` -> `EPG-APP` (`TCP/8443`) and `EPG-APP` -> `EPG-DB` (`TCP/5432`) contracts and stateful return filters.',
        'Confirm `EPG-WEB` cannot reach `EPG-DB` directly in `VRF-PROD` hardware TCAM.'
      ],
      steps: [
        'Inspect `fvRsCons`, `fvRsProv`, and `vzSubj` on `AP-ERP-3TIER` via `moquery`.',
        'Verify `show zoning-rule scope 2818049` on `Node 111` and `Node 113` to confirm exact `sclass` permit/deny pairs.'
      ]
    },
    interviewQA: [
      {
        q: 'In EuroForge AP-ERP-3TIER, why do EPG-WEB, EPG-APP, and EPG-DB each sit in their own Bridge Domain (`BD-WEB-101`, `BD-APP-102`, `BD-DB-103`)?',
        a: 'B1-B2: Separate Bridge Domains give each tier its own subnet, L2 broadcast isolation, and independent external advertisement control (`public` for Web vs `private` for App and DB). Senior Detail: `BD-WEB-101` (`10.101.1.1/24`) sets `scope=public` and links `fvRsBDToOut` to `L3OUT-WAN-BGP` for inbound WAN HTTPS (`TCP/443`), while `BD-APP-102` and `BD-DB-103` remain strictly `private` inside `VRF-PROD`. Furthermore, `EPG-APP` runs dynamic VMM with `epMoveDetectMode=garp` for ESXi vMotion, whereas `EPG-DB` runs static bare-metal vPCs without VMM churn. Follow-up: Does placing tiers in separate BDs add routing hops? No—every leaf hosts the Anycast Gateways for all deployed BDs, routing at line rate.',
        difficulty: 'Intermediate'
      },
      {
        q: 'How do you configure `CON-APP-TO-DB` (`TCP/5432`) so `EPG-APP` can query PostgreSQL on `EPG-DB` without allowing a compromised DB server to initiate connections back to `EPG-APP`?',
        a: 'B1-B2: Use a directional contract subject with `Reverse Filter Ports` and a `Stateful` TCP filter (`established` flag), so `EPG-DB` can only send TCP reply packets for sessions started by `EPG-APP`. Senior Detail: In `CON-APP-TO-DB`, `EPG-APP` is Consumer (`src`) and `EPG-DB` is Provider (`dst`). Setting `Apply Both Directions: No`, `Reverse Filter Ports: Yes`, and `Stateful: Yes` on the `TCP/5432` filter programs two hardware TCAM rules: `EPG-APP -> EPG-DB dst-port 5432` (any TCP flags) and `EPG-DB -> EPG-APP src-port 5432` (matching `ACK`/`RST` `established` bits only—blocking raw `SYN` from `EPG-DB`). Follow-up: What happens with UDP or ICMP flows? UDP is stateless, so reverse rules permit matching source/destination port pairs without TCP `established` flags.',
        difficulty: 'Senior'
      },
      {
        q: 'Why can `EPG-WEB` (static bare-metal on Node 113) communicate seamlessly with `EPG-APP` (dynamic VMware VMM on Node 111/112) without any special gateway or translation?',
        a: 'B1-B2: Because ACI normalizes every ingress packet into a Bridge Domain VNID and an EPG `sclass` (`pcTag`) at the leaf edge, so contracts work identically regardless of whether the endpoint is physical or virtual. Senior Detail: On `Node 113` `Eth1/5`, `vlan-101` classifies into `EPG-WEB` (`sclass` A) + `BD-WEB-101`; on `Node 111/112`, `VMM-DOM-VMWARE` dynamic `vlan-1102` classifies into `EPG-APP` (`sclass` B) + `BD-APP-102`. `Node 113` routes `10.101.1.x -> 10.102.1.y` locally via `BD-WEB-101`/`BD-APP-102` Anycast SVIs and stamps `VRF-PROD` VNID + `sclass` A into iVXLAN toward `Node 111`. Follow-up: Which leaf enforces `CON-WEB-TO-APP` if `pcEnfDir=ingress`? `Node 113` if `10.102.1.y` is already learned locally, otherwise `Node 111`.',
        difficulty: 'Intermediate'
      },
      {
        q: 'An auditor sees `BD-DB-103` (`10.103.1.1/24`) is `private` and asks: "What if we leak `10.103.1.0/24` to `TEN-SHARED` so DNS/AD replies work—does that expose `EPG-DB` to `L3OUT-WAN-BGP`?"',
        a: 'B1-B2: No—marking a subnet `Shared between VRFs` leaks routes only to VRFs connected by an explicit `global` contract, and does NOT mark it `Advertised Externally` (`public`) to the WAN L3Out. Senior Detail: Even when `BD-DB-103` adds `scope: shared` alongside `CON-SHARED-DNS-AD` (`global`, `UDP/TCP 53, TCP 389/636`), `10.103.1.0/24` is leaked exclusively into `VRF-SHARED` for DNS/AD return routing; it stays omitted from `L3OUT-WAN-BGP` (`fvRsBDToOut` absent, `public` absent) and blocked from `TEN-DEVELOPMENT` (`VRF-DEV`). Follow-up: What if `TEN-SHARED` has an L3Out and accidentally sets `public,shared`? Only `TEN-SHARED` prefixes with `public` advertise there—unless `L3OUT` export route-maps explicitly permit leaked prefixes.',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Cisco APIC Basic Configuration Guide 6.0(x)', url: REFS.apicBasicConfig60 },
      { label: 'Cisco APIC Security Configuration Guide 6.0(x)', url: REFS.apicSecurity60 }
    ]
  });

  // =========================================================================
  // 13. aci5d3-ten-worked-shared-services-dns-ad
  // =========================================================================
  addTopic(cisco, CAT, SUB_TEN, {
    id: 'aci5d3-ten-worked-shared-services-dns-ad',
    title: 'Worked Shared Services: TEN-SHARED / common DNS (10.90.0.53) & AD (10.90.0.88) Reachable by Prod, Dev & Industrial Tenants',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Implement inter-tenant/inter-VRF shared services in EuroForge DC-ALPHA so Prod, Dev, and Industrial OT tenants consume DNS (10.90.0.53) and AD (10.90.0.88) in TEN-SHARED without creating transitive bridging.',
    tags: ['Shared Services', 'TEN-SHARED', 'Inter-VRF Leaking', 'Contract Interface', 'global Scope'],
    overview: 'Enterprise fabrics require centralized core services—specifically EuroForge’s **DNS (`10.90.0.53`)** and **Active Directory (`10.90.0.88`)** inside **`TEN-SHARED` (`VRF-SHARED`, `BD-SHARED-DNS-AD` `10.90.0.1/24`, `EPG-SHARED-DNS-AD`)**—to be reachable from **`TEN-PRODUCTION` (`VRF-PROD`)**, **`TEN-DEVELOPMENT` (`VRF-DEV`)**, and **`TEN-OT-MONITORING` (`VRF-OT`)** while keeping those consumer tenants 100% isolated from each other. Achieving this requires exact orchestration of **Provider `global` Contract Export (`vzBrCPIf`)**, **Symmetric `shared` `fvSubnet` Scopes**, and **non-transitive VRF route leaking**.',
    keyConcepts: [
      { term: 'Provider-Side Export (`vzBrCP` `scope: global` + `vzBrCPIf` Contract Interface)', detail: '`CON-SHARED-DNS-AD` (`UDP/53`, `TCP/53`, `TCP/389`, `TCP/636`) is defined in `TEN-SHARED` with `scope: global`, provided by `EPG-SHARED-DNS-AD`, and exported to `TEN-PRODUCTION`, `TEN-DEVELOPMENT`, and `TEN-OT-MONITORING` as a **Contract Interface (`vzBrCPIf`)**.' },
      { term: 'Symmetric `shared` Subnet Scope Rule (Both Sides Required!)', detail: 'Provider `BD-SHARED-DNS-AD` (`10.90.0.1/24`) sets `scope: shared` (plus `public` if WAN-reachable), **AND** every consuming BD/EPG (`BD-WEB-101`, `BD-DEV-201`, `BD-OT-301`) must also carry `scope: shared` on its `fvSubnet` so `VRF-SHARED` receives return routes!' },
      { term: 'Non-Transitive VRF Leaking Guarantee', detail: 'Leaking `10.90.0.0/24` into `VRF-PROD` and `VRF-DEV` creates a hub-and-spoke routing table: `VRF-SHARED` learns `10.101.1.0/24` and `10.201.1.0/24`, **but `VRF-PROD` NEVER learns `10.201.1.0/24`**, preventing transitive lateral routing between Prod and Dev.' },
      { term: '`TEN-SHARED` vs `common` Tenant Governance', detail: 'Hosting shared services in `TEN-SHARED` instead of `common` enforces explicit `vzBrCPIf` export control and RBAC protection so a `TEN-DEVELOPMENT` admin cannot read or alter `BD-SHARED-DNS-AD`.' }
    ],
    architectureDetails: [
      {
        term: 'EuroForge Inter-Tenant Shared Services Hub-and-Spoke Route Leaking',
        title: 'EuroForge Inter-Tenant Shared Services Hub-and-Spoke Route Leaking',
        detail: 'Symmetric `shared` Subnets + Exported `vzBrCPIf` (`CON-SHARED-DNS-AD`):\n```\n[TEN-PRODUCTION: VRF-PROD]               [TEN-SHARED: VRF-SHARED]                [TEN-DEVELOPMENT: VRF-DEV]\n BD-WEB-101: 10.101.1.1/24 (shared)      BD-SHARED-DNS-AD: 10.90.0.1/24 (shared) BD-DEV-201: 10.201.1.1/24 (shared)\n   |                                       |-- 10.90.0.53 (DNS)                    |\n   +-- Consumes vzBrCPIf (global) -------->|-- 10.90.0.88 (AD) <--- Consumes vzBrCPIf+\n\n* VRF-PROD RIB  : 10.101.1.0/24 + leaked 10.90.0.0/24 (NO VRF-DEV!)\n* VRF-SHARED RIB: 10.90.0.0/24 + leaked 10.101.1.0/24 + leaked 10.201.1.0/24\n```'
      },
      {
        term: 'TCAM & Shared-Service `sclass` Translation (`global` vs `context` `pcTag`)',
        title: 'TCAM & Shared-Service `sclass` Translation (`global` vs `context` `pcTag`)',
        detail: 'Because `EPG-SHARED-DNS-AD` provides a `global` contract across VRFs, APIC allocates it a **fabric-wide unique `pcTag` (`< 16384` global range)** rather than a VRF-local `pcTag` (`>= 16384`), ensuring `zoning-rule` entries in `VRF-PROD`, `VRF-DEV`, and `VRF-SHARED` match `EPG-SHARED-DNS-AD` unambiguously without `pcTag` collisions.'
      },
      {
        term: 'Precondition & Operational Risk Warning',
        title: 'Precondition & Operational Risk Warning',
        detail: 'Preconditions: Confirm zero overlapping IP space across `VRF-PROD`, `VRF-DEV`, `VRF-OT`, and `VRF-SHARED` before setting `scope=shared` on `fvSubnet`s! Operational Risk: If `TEN-DEVELOPMENT` reuses `10.101.1.0/24` (overlapping `TEN-PRODUCTION`), leaking both into `VRF-SHARED` causes a route-leak collision and asymmetric blackhole; forgetting `scope: global` on `CON-SHARED-DNS-AD` prevents cross-VRF contract enforcement even when routes appear.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: Capture `TEN-SHARED` and consumer `fvRsConsIf` / `fvSubnet` JSON prior to enabling inter-VRF leaking. If an IP overlap or route-leak conflict impacts `VRF-SHARED`, immediately remove the consumer `fvRsConsIf` binding on the offending tenant (`TEN-DEVELOPMENT`) or remove `shared` from its `fvSubnet` to purge the conflicting leaked route cleanly.'
      }
    ],
    cliConfigs: [
      {
        title: 'Inspect Exported Contract Interface (vzBrCPIf), Consumer Links & Global pcTag on APIC (Simulated evidence)',
        label: 'Inspect Exported Contract Interface (vzBrCPIf), Consumer Links & Global pcTag on APIC (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
moquery -c vzBrCP -f 'vz.BrCP.name=="CON-SHARED-DNS-AD"' | grep -E "dn |scope "
moquery -c vzBrCPIf -f 'vz.BrCPIf.dn*"CON-SHARED-DNS-AD"'
moquery -c fvRsConsIf
moquery -c fvAEPg -f 'fv.AEPg.name=="EPG-SHARED-DNS-AD"' | grep -E "pcTag |scope "`
      },
      {
        title: 'Verify Non-Transitive Inter-VRF Leaked Routes & Shared Zoning Rules on Node 111 (Simulated evidence)',
        label: 'Verify Non-Transitive Inter-VRF Leaked Routes & Shared Zoning Rules on Node 111 (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
show ip route vrf TEN-PRODUCTION:VRF-PROD | grep 10.90.0.0
show ip route vrf TEN-SHARED:VRF-SHARED | grep -E "10.101|10.201"
show ip route vrf TEN-DEVELOPMENT:VRF-DEV | grep 10.101
show zoning-rule scope 2818049 | grep -E "53|389|636"`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `moquery` confirms `CON-SHARED-DNS-AD` (`scope: global`) exported via `vzBrCPIf` and consumed via `fvRsConsIf`; `Node 111` `show ip route` confirms `10.90.0.0/24` inside `VRF-PROD`, `10.101.1.0/24` + `10.201.1.0/24` inside `VRF-SHARED`, and ZERO `10.101` route inside `VRF-DEV`.',
    comparisonTable: {
      title: 'Shared Services Models: TEN-SHARED Export vs common Tenant Placement',
      headers: ['Criteria', 'Dedicated `TEN-SHARED` + `vzBrCPIf` (EuroForge)', 'Hosting Services Inside `common` Tenant'],
      rows: [
        ['Contract Scope Required', '`global` (`vzBrCP` -> `vzBrCPIf` -> `fvRsConsIf`)', '`tenant` (if same VRF) or `global` (if separate VRF)'],
        ['RBAC & Change Isolation', 'Strict—consumer tenants cannot see/edit `TEN-SHARED`', 'Weaker unless `common` write access is heavily locked'],
        ['Route-Leak Symmetry', 'Both provider & consumer `fvSubnet` must set `shared`', 'Still requires `shared` if crossing VRFs'],
        ['Transitive Routing Risk', 'Zero—hub-and-spoke VRF RIBs only', 'High if consumer accidentally binds to `common:default` VRF']
      ]
    },
    troubleshooting: [
      {
        symptom: 'TEN-PRODUCTION servers in BD-WEB-101 see 10.90.0.0/24 in VRF-PROD route table, yet DNS queries to 10.90.0.53 time out',
        causes: [
          '`BD-WEB-101` `10.101.1.1/24` `fvSubnet` has `scope: public` WITHOUT `shared`—so `VRF-SHARED` has no return route to `10.101.1.0/24`.',
          'Or `CON-SHARED-DNS-AD` was left at default `scope: context` instead of `scope: global`.'
        ],
        resolution: [
          'Verify `BD-WEB-101` `fvSubnet` sets `scope: public,shared` and run `show ip route vrf TEN-SHARED:VRF-SHARED` on `Node 111` to confirm `10.101.1.0/24` is installed.',
          'Confirm `CON-SHARED-DNS-AD` `scope` equals `global`.'
        ]
      },
      {
        symptom: 'After adding TEN-DEVELOPMENT (10.201.1.0/24) to CON-SHARED-DNS-AD, traffic drops for a new sandbox BD that accidentally reused 10.101.1.0/24',
        causes: [
          'Two consumer VRFs (`VRF-PROD` and `VRF-DEV`) leaked identical overlapping `10.101.1.0/24` subnets into `VRF-SHARED`, causing route conflict / asymmetric return.'
        ],
        resolution: [
          'Never leak overlapping RFC 1918 subnets into a shared VRF; re-IP `TEN-DEVELOPMENT` to unique `10.201.1.0/24` (or NAT behind an external firewall/L3Out).'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Implementing Non-Transitive Inter-VRF Shared DNS & AD in EuroForge',
      objectives: [
        'Export `CON-SHARED-DNS-AD` (`global`) via `vzBrCPIf` from `TEN-SHARED` to `TEN-PRODUCTION` and `TEN-DEVELOPMENT`.',
        'Prove `VRF-PROD` and `VRF-DEV` both reach `10.90.0.53`/`.88` without gaining routes to each other.'
      ],
      steps: [
        'Query `vzBrCP`, `vzBrCPIf`, and `fvRsConsIf` via `moquery` on `APIC-ALPHA-01`.',
        'Inspect `show ip route` across `VRF-PROD`, `VRF-DEV`, and `VRF-SHARED` on `Node 111`.'
      ]
    },
    interviewQA: [
      {
        q: 'What exact four configuration elements are mandatory for inter-VRF / inter-tenant Shared Services route leaking to work in Cisco ACI?',
        a: 'B1-B2: You need (1) a `global` scope contract exported via Contract Interface, (2) provider and consumer EPGs bound to it, (3) `shared` scope on the provider subnet, and (4) `shared` scope on the consumer subnet. Senior Detail: In EuroForge `DC-ALPHA`, `CON-SHARED-DNS-AD` in `TEN-SHARED` uses `scope: global` and exports via `vzBrCPIf`; `BD-SHARED-DNS-AD` (`10.90.0.1/24`) sets `shared`; and `BD-WEB-101` (`10.101.1.1/24`) sets `public,shared` while `EPG-WEB` consumes the interface via `fvRsConsIf`. Missing any one of those four causes silent route or TCAM failure. Follow-up: What happens if you omit `shared` on the consumer BD? `VRF-PROD` learns `10.90.0.0/24`, but `VRF-SHARED` drops return packets.',
        difficulty: 'Senior'
      },
      {
        q: 'If both `VRF-PROD` (10.101.1.0/24) and `VRF-DEV` (10.201.1.0/24) leak routes into `VRF-SHARED`, can `VRF-DEV` route through `VRF-SHARED` to attack `VRF-PROD`?',
        a: 'B1-B2: No—ACI inter-VRF route leaking is non-transitive, so `VRF-DEV` learns only `10.90.0.0/24` from `VRF-SHARED` and never learns `VRF-PROD` routes. Senior Detail: On `Node 111`, `VRF-SHARED` installs both `10.101.1.0/24` and `10.201.1.0/24` in its VRF RIB solely for return traffic from `EPG-SHARED-DNS-AD`, while `VRF-DEV` imports only `BD-SHARED-DNS-AD` (`10.90.0.0/24`) and `VRF-PROD` imports only `10.90.0.0/24`. Even if a host in `VRF-DEV` forged a packet toward `10.101.1.10`, `VRF-DEV` has no route and `enforced` TCAM drops it. Follow-up: What if an attacker compromises the DNS server inside `TEN-SHARED` itself? Host-based hardening plus strict outbound rules on `EPG-SHARED-DNS-AD` mitigate pivot risk.',
        difficulty: 'Senior'
      },
      {
        q: 'Why does APIC assign a `pcTag` below 16384 to `EPG-SHARED-DNS-AD` when it provides a `global` contract?',
        a: 'B1-B2: Global contracts cross multiple VRFs, so the provider EPG needs a fabric-wide unique `pcTag` (`< 16384`) rather than a VRF-local `pcTag` (`>= 16384`) that could collide across VRFs. Senior Detail: Normally, two independent VRFs (`VRF-PROD` and `VRF-DEV`) can reuse the same local `pcTag` `16385` safely because `zoning-rule` tables are scoped per VRF VNID. When `EPG-SHARED-DNS-AD` exports `CON-SHARED-DNS-AD` (`global`), leaf TCAM in `VRF-PROD` and `VRF-DEV` must reference `EPG-SHARED-DNS-AD` unambiguously—so APIC promotes it to the reserved global `pcTag` pool (`16–16383`). Follow-up: Does global `pcTag` pool size limit how many shared providers you can deploy? Yes—keep `global` contracts reserved strictly for true cross-VRF shared services.',
        difficulty: 'Architecture Defense'
      },
      {
        q: 'What happens if `TEN-DEVELOPMENT` and `TEN-PRODUCTION` use overlapping IP space (`10.50.1.0/24`) and both need `TEN-SHARED` DNS (`10.90.0.53`)?',
        a: 'B1-B2: Direct ACI inter-VRF route leaking cannot disambiguate identical subnets in `VRF-SHARED`, so overlapping tenants must use NAT or separate DNS instances. Senior Detail: Leaking `10.50.1.0/24` from both `VRF-PROD` and `VRF-DEV` into `VRF-SHARED` produces conflicting routes for `10.50.1.0/24` inside `VRF-SHARED`. The clean architectural solutions are: (1) assign non-overlapping RFC 1918 blocks (`10.101.x` vs `10.201.x`) per EuroForge standards, (2) route shared services through an external NAT firewall (`L3Out` / PBR), or (3) deploy a dedicated DNS forwarder inside the overlapping tenant. Follow-up: Can ACI leaf hardware perform native source NAT for overlapping VRF leaking? No—CloudScale ACI leaves do not perform general stateful NAT.',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Cisco APIC Layer 3 Networking Configuration Guide 6.0(x)', url: REFS.apicL3Config60 },
      { label: 'Cisco APIC Security Configuration Guide 6.0(x)', url: REFS.apicSecurity60 }
    ]
  });

  // =========================================================================
  // 14. aci5d3-ten-worked-dev-prod-ot-isolation
  // =========================================================================
  addTopic(cisco, CAT, SUB_TEN, {
    id: 'aci5d3-ten-worked-dev-prod-ot-isolation',
    title: 'Worked Multi-Tenant Enterprise Design: Prod vs Dev vs EuroForge Industrial OT-Monitoring Isolation & Common Policy Traps',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Architect strict multi-tenant separation across EuroForge TEN-PRODUCTION, TEN-DEVELOPMENT, and Industrial TEN-OT-MONITORING, neutralizing common ACI policy traps including 0.0.0.0/0 External Subnet pcTag hijacking and over-broad vzAny.',
    tags: ['Multi-Tenant Isolation', 'OT Monitoring', '0.0.0.0/0 Trap', 'EXTEPG', 'Policy Traps'],
    overview: 'EuroForge’s `DC-ALPHA` fabric hosts three sensitive security zones on shared Nexus 9000 CloudScale hardware: **`TEN-PRODUCTION` (`VRF-PROD`)**, **`TEN-DEVELOPMENT` (`VRF-DEV`)**, and **Industrial OT-Monitoring (`TEN-OT-MONITORING`, `VRF-OT`, `BD-OT-301` `10.30.1.1/24`, `EPG-OT-COLLECTOR`)** ingesting telemetry from 48 manufacturing sites. Isolation must guarantee **zero Dev-to-Prod or Dev-to-OT reachability**, strictly gated OT telemetry export to ERP, and immunity against classic ACI traps—specifically **`0.0.0.0/0` External Subnet (`l3extSubnetP`) `pcTag` hijacking**, **accidental `common` VRF sharing**, and **unscoped `vzAny`**. ',
    keyConcepts: [
      { term: 'Three-Tenant / Three-VRF Blast-Radius Design', detail: 'Separate `fvTenant` + `fvCtx` (`VRF-PROD`, `VRF-DEV`, `VRF-OT`) guarantee distinct hardware routing tables, separate RBAC domains, and zero shared L2/L3 state—even on shared `Node 111..114` hardware.' },
      { term: 'The `0.0.0.0/0` External Subnet (`l3extSubnetP`) Classification Trap', detail: 'Marking `0.0.0.0/0` with `External Subnets for External EPG` (`import-security`) inside `EXTEPG-CORP-WAN` is safe *only* for routing outside ACI unless `shared` route-leaking or internal-subnet overlap triggers Longest Prefix Match (`LPM`) `pcTag` classification collisions!' },
      { term: 'Controlled One-Way OT Telemetry Export (`VRF-OT` -> `VRF-PROD`)', detail: 'Rather than merging `VRF-OT` and `VRF-PROD`, `EPG-OT-COLLECTOR` (`10.30.1.50/32` per-EPG `shared` `fvSubnet`) sends unidirectional `TCP/9092` (Kafka/telemetry) via a `global` contract `CON-OT-TO-ERP` (`stateful: yes`) to `EPG-APP`—exposing zero plant-floor OT subnets.' },
      { term: 'RBAC Security Domains (`aaaDomain`) Enforcement', detail: 'Bind `TEN-DEVELOPMENT` to `SEC-DOM-DEV` and `TEN-OT-MONITORING` to `SEC-DOM-OT` so Dev engineers cannot view or modify `VRF-PROD`, `VRF-OT`, or `TEN-SHARED` objects.' }
    ],
    architectureDetails: [
      {
        term: 'EuroForge Prod vs Dev vs Industrial OT-Monitoring Isolation Topology',
        title: 'EuroForge Prod vs Dev vs Industrial OT-Monitoring Isolation Topology',
        detail: 'Multi-Tenant Guardrails on `DC-ALPHA` (`Pod 1`):\n```\n[TEN-DEVELOPMENT]          [TEN-PRODUCTION]                 [TEN-OT-MONITORING]\n VRF-DEV (Enforced)         VRF-PROD (Enforced)              VRF-OT (Enforced)\n BD-DEV-201 (10.201.1/24)   BD-ERP-104 (10.104.1/24)         BD-OT-301 (10.30.1/24)\n   |                          ^   |                            |\n   X (ZERO Path/Contract!)    |   +-- CON-SHARED-DNS-AD -------+--> [TEN-SHARED: 10.90.0.53/88]\n                              |                                |\n                              +--- CON-OT-TO-ERP (TCP/9092) ---+ (Per-EPG /32 shared only!)\n```'
      },
      {
        term: 'Why `0.0.0.0/0` `import-security` in Shared Services Breaks Classification',
        title: 'Why `0.0.0.0/0` `import-security` in Shared Services Breaks Classification',
        detail: 'In ACI hardware, packets arriving from an L3Out (`L3OUT-WAN-BGP`) classify into an External EPG `pcTag` via **Longest Prefix Match (`LPM`)**. If `EXTEPG-CORP-WAN` carries `0.0.0.0/0` (`import-security` + `shared-security`!) across a shared-service leak, or if a leaked internal BD subnet is missing `shared` scope in the target VRF, internal traffic can misclassify as `EXTEPG` `0.0.0.0/0`—suddenly applying WAN external contracts to internal servers!'
      },
      {
        term: 'Precondition & Operational Risk Warning',
        title: 'Precondition & Operational Risk Warning',
        detail: 'Preconditions: Audit `aaaDomain` RBAC assignments, verify unique non-overlapping subnets across `VRF-PROD` (`10.101..104`), `VRF-DEV` (`10.201`), `VRF-OT` (`10.30`), and `VRF-SHARED` (`10.90`), and scope `EXTEPG-CORP-WAN` to exact WAN blocks (`172.16.0.0/12`, etc.) where possible. Operational Risk: Adding `shared-security` on a `0.0.0.0/0` L3Out subnet or attaching `vzAny` inside `VRF-OT` compromises Purdue-model OT segmentation immediately.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: Capture JSON exports of `TEN-OT-MONITORING` and `L3OUT-WAN-BGP` `l3extInstP` before adjusting `CON-OT-TO-ERP` or `l3extSubnetP`. If OT telemetry or WAN classification misfires, detach `CON-OT-TO-ERP` (`fvRsConsIf`) or narrow `l3extSubnetP` back to pre-change prefixes immediately.'
      }
    ],
    cliConfigs: [
      {
        title: 'Audit Multi-Tenant VRF Isolation, RBAC Domains & L3Out External Subnets on APIC (Simulated evidence)',
        label: 'Audit Multi-Tenant VRF Isolation, RBAC Domains & L3Out External Subnets on APIC (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
moquery -c aaaDomainRef
moquery -c l3extSubnet -f 'l3ext.Subnet.dn*"TEN-PRODUCTION"' | grep -E "dn |ip |scope "
moquery -c fvCtx | grep -E "dn |pcEnfPref "`
      },
      {
        title: 'Verify Strict Route & Zoning Separation Between VRF-DEV, VRF-PROD & VRF-OT on Node 115 (Simulated evidence)',
        label: 'Verify Strict Route & Zoning Separation Between VRF-DEV, VRF-PROD & VRF-OT on Node 115 (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
show ip route vrf TEN-DEVELOPMENT:VRF-DEV
show ip route vrf TEN-OT-MONITORING:VRF-OT
show zoning-rule scope 2818049 | grep -E "9092|Deny"`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `moquery` shows separate `aaaDomainRef` security domains per tenant, `enforced` VRFs across Prod/Dev/OT, and explicit `172.16.0.0/12` `l3extSubnet` scoping; `Node 115` `show ip route` verifies zero `VRF-PROD` routes in `VRF-DEV` and only `/32` telemetry host `10.30.1.50/32` leaked for `CON-OT-TO-ERP`.',
    comparisonTable: {
      title: 'Common Multi-Tenant Isolation Traps & EuroForge Guardrails',
      headers: ['Policy Trap', 'Failure / Security Breach Mechanism', 'EuroForge Guardrail'],
      rows: [
        ['`common:default` VRF fallback', 'Dev & Prod BDs accidentally share one VRF', 'Mandatory explicit `fvRsCtx` to `VRF-DEV`/`VRF-PROD`/`VRF-OT`'],
        ['`0.0.0.0/0` `shared-security` L3Out', 'LPM hijack reclassifies internal traffic as `EXTEPG`', 'Never apply `shared-security` to `0.0.0.0/0`; use explicit prefixes'],
        ['`vzAny` + L3Out in same VRF', 'External WAN EPG inherits internal `vzAny` contracts', 'Bind `CON-OT-TO-ERP` / `CON-SHARED-DNS-AD` per EPG, not `vzAny`'],
        ['Broad BD-level `shared` in OT', 'Exposes entire OT `/24` to IT VRF', 'Attach `shared` `/32` `fvSubnet` solely under `EPG-OT-COLLECTOR`']
      ]
    },
    troubleshooting: [
      {
        symptom: 'After adding 0.0.0.0/0 (import-security, shared-security) on EXTEPG-CORP-WAN, internal shared-service flows unexpectedly match WAN deny/permit rules',
        causes: [
          'In shared-service L3Out classification, `0.0.0.0/0` with `shared-security` matches any prefix lacking a more-specific `shared` LPM entry in the target VRF, hijacking the packet’s source `pcTag` into `EXTEPG-CORP-WAN`.'
        ],
        resolution: [
          'Remove `shared-security` from `0.0.0.0/0` under `EXTEPG-CORP-WAN`; use `0.0.0.0/0` only for local-VRF `import-security` or list exact explicit prefixes for shared L3Out consumption.'
        ]
      },
      {
        symptom: 'A TEN-DEVELOPMENT developer can view TEN-PRODUCTION BD subnets in APIC GUI despite separate VRFs',
        causes: [
          'The developer’s AAA user/group was assigned to the `all` security domain instead of `SEC-DOM-DEV` (`TEN-DEVELOPMENT` only).'
        ],
        resolution: [
          'Verify `moquery -c aaaDomainRef` and restrict the developer role to `SEC-DOM-DEV` (`TEN-DEVELOPMENT`) with read-only or zero visibility into `TEN-PRODUCTION` and `TEN-OT-MONITORING`.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Auditing Prod/Dev/OT Multi-Tenant Isolation & External Subnet Traps',
      objectives: [
        'Verify non-overlapping VRF RIBs across `VRF-PROD`, `VRF-DEV`, and `VRF-OT`.',
        'Practice replacing `0.0.0.0/0` `shared-security` and `vzAny` anti-patterns with scoped `/32` per-EPG leaking and explicit contracts.'
      ],
      steps: [
        'Inspect `l3extSubnet`, `aaaDomainRef`, and `fvCtx` via `moquery` on `APIC-ALPHA-01`.',
        'Verify `show ip route` across all three tenant VRFs on `Node 115` to confirm zero unintended leaking.'
      ]
    },
    interviewQA: [
      {
        q: 'Why can `0.0.0.0/0` under an L3Out External EPG (`l3extInstP`) cause unexpected policy drops or hijacks when mixed with Shared Services?',
        a: 'B1-B2: ACI classifies L3Out traffic by Longest Prefix Match (`LPM`), so `0.0.0.0/0` with `shared-security` can accidentally match internal or cross-VRF prefixes that lack a more-specific rule and assign them the external EPG’s `pcTag`. Senior Detail: When `EXTEPG-CORP-WAN` sets both `import-security` and `shared-security` on `0.0.0.0/0`, any shared-VRF packet not covered by a specific `/24` `shared` rule falls into `EXTEPG-CORP-WAN` `pcTag`—breaking `CON-SHARED-DNS-AD` or bypassing `VRF-OT` isolation. Always scope `shared-security` strictly to explicit external WAN blocks (`172.16.0.0/12`), reserving `0.0.0.0/0` for local-VRF internet/WAN edge classification. Follow-up: What `l3extSubnet` scope flag controls routing import vs security `pcTag`? `import-rtctrl` controls BGP/OSPF route import, whereas `import-security` controls `pcTag` classification.',
        difficulty: 'Senior'
      },
      {
        q: 'How do you allow EuroForge `TEN-OT-MONITORING` (`VRF-OT`) to send Kafka telemetry to `TEN-PRODUCTION` (`EPG-APP`) without exposing the entire OT plant network?',
        a: 'B1-B2: Leak only the dedicated OT collector’s `/32` IP using an EPG-level `fvSubnet` (`shared`) and a unidirectional stateful `global` contract (`TCP/9092`), keeping the rest of `BD-OT-301` `private`. Senior Detail: Leaving `BD-OT-301` (`10.30.1.1/24`) `private` and placing `10.30.1.50/32` (`shared`) directly under `EPG-OT-COLLECTOR` ensures `VRF-PROD` only learns `10.30.1.50/32`, while `CON-OT-TO-ERP` (`stateful: yes`) permits `EPG-OT-COLLECTOR` -> `EPG-APP` on `TCP/9092` without allowing `VRF-PROD` to initiate connections into OT. Follow-up: Should `VRF-OT` also use `vzAny`? Never—explicit EPG contracts only.',
        difficulty: 'Senior'
      },
      {
        q: 'Why is RBAC Security Domain separation (`aaaDomain`) required in addition to VRF separation between `TEN-DEVELOPMENT` and `TEN-PRODUCTION`?',
        a: 'B1-B2: VRFs isolate data-plane routing in switch hardware, whereas RBAC Security Domains isolate who can view or edit tenant objects in the APIC control plane. Senior Detail: Without `aaaDomain` scoping (`SEC-DOM-DEV` vs `SEC-DOM-PROD`), a Dev administrator with tenant-admin privileges in the `all` domain could create a `global` contract or modify `common` objects to bridge into `VRF-PROD`. Binding `TEN-DEVELOPMENT` exclusively to `SEC-DOM-DEV` restricts Dev admins strictly to `VRF-DEV` and `BD-DEV-201`. Follow-up: Which built-in tenant should Dev admins never have write access to? `common`, `mgmt`, and `infra`.',
        difficulty: 'Intermediate'
      },
      {
        q: 'A manager suggests collapsing `TEN-PRODUCTION`, `TEN-DEVELOPMENT`, and `TEN-OT-MONITORING` into one tenant with three VRFs to "reduce object count." Evaluate the trade-offs.',
        a: 'B1-B2: Three VRFs inside one tenant preserve data-plane L3 isolation, but lose tenant-level RBAC boundaries, clean billing/audit views, and `tenant`-scope contract containment. Senior Detail: While `VRF-PROD`, `VRF-DEV`, and `VRF-OT` would stay L3-isolated in leaf TCAM, a single `fvTenant` shares one RBAC boundary (`SEC-DOM`) unless complex per-object domains are used, risks accidental `fvRsCtx` selection across VRFs during GUI clicks, and mixes OT industrial compliance audits with Dev sandbox churn. Separate `fvTenant` objects give crisp administrative, lifecycle, and compliance isolation at negligible APIC MIT overhead. Follow-up: When *is* putting multiple VRFs inside one tenant justified? When one business unit owns multiple security zones (`VRF-CORP` + `VRF-DMZ` inside `TEN-PRODUCTION`) managed by the same team.',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Cisco APIC Security Configuration Guide 6.0(x)', url: REFS.apicSecurity60 },
      { label: 'Cisco APIC Layer 3 Networking Configuration Guide 6.0(x)', url: REFS.apicL3Config60 }
    ]
  });

  // =========================================================================
  // 15. aci5d3-ten-object-dependency-troubleshooting
  // =========================================================================
  addTopic(cisco, CAT, SUB_TEN, {
    id: 'aci5d3-ten-object-dependency-troubleshooting',
    title: 'Troubleshooting Missing Subnets, Wrong BD->VRF Links, limitIpLearnToSubnet Drops & Misunderstood Shared Scopes',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Diagnose and resolve tenant/VRF/BD/EPG dependency failures in EuroForge DC-ALPHA using systematic APIC moquery, faultInst, Leaf EPM, RIB, and TCAM zoning-rule triage.',
    tags: ['Troubleshooting', 'fvRsCtx', 'limitIpLearnToSubnet', 'Shared Scope', 'EPM', 'ELAM'],
    overview: 'Even when the Fabric Access Policy chain (`SWP` -> `IPG` -> `AEP` -> `Domain` -> `VLAN Pool`) is 100% healthy and ports are `up/up`, tenant-layer object mistakes silently break production traffic: a **BD linked to the wrong VRF (`fvRsCtx`)**, a **missing `fvSubnet` or `unicastRoute=no`**, **`limitIpLearnToSubnet=yes` dropping valid secondary VIPs**, **one-sided `shared` subnet scopes**, or **missing `fvRsBDToOut` L3Out bindings**. Mastering a top-down APIC-to-ASIC triage workflow cuts mean time to resolution from hours to minutes.',
    keyConcepts: [
      { term: 'Step 1 — Verify `fvAEPg` -> `fvBD` -> `fvCtx` Object Chain (`moquery`)', detail: 'Confirm `fvRsBd` targets the intended BD (`BD-WEB-101`) and `fvRsCtx` targets the intended VRF (`VRF-PROD`—never `common:default`!). A wrong `fvRsCtx` compiles the BD into the wrong hardware VRF VNID.' },
      { term: 'Step 2 — Verify `fvSubnet` Presence, `unicastRoute` & `limitIpLearnToSubnet`', detail: 'Check `moquery -c fvSubnet` and leaf `show ip interface brief vrf <tenant>:<vrf>`. If an endpoint MAC is learned (`show endpoint`) but its IP is missing, inspect `limitIpLearnToSubnet` (`show system internal epm counters`) or `unicastRoute`.' },
      { term: 'Step 3 — Verify `fvRsBDToOut` & Symmetric `shared` Scopes', detail: 'External reachability requires `scope: public` + `fvRsBDToOut` + `EXTEPG` contract; inter-VRF reachability requires `global` contract + `shared` on **both** VRFs—verified via `show ip route vrf ...` on Border Leaves.' },
      { term: 'Step 4 — Verify Leaf Hardware `zoning-rule` & Drop Counters (`ELAM` / `actrl`)', detail: 'When routes and endpoints look healthy, `show zoning-rule scope <vrf-vnid>` and `show system internal policy-mgr stats` reveal implicit TCAM `deny` drops (`pcTag` mismatch or missing contract).' }
    ],
    architectureDetails: [
      {
        term: 'Systematic Tenant-to-Leaf Troubleshooting Decision Tree',
        title: 'Systematic Tenant-to-Leaf Troubleshooting Decision Tree',
        detail: 'EuroForge APIC + Nexus 9000 Leaf Triage Flow:\n```\n[Symptom: No Reachability (Port is UP, VLAN in show vlan extended)]\n  |-> 1. EPG->BD->VRF?   : moquery fvRsBd & fvRsCtx (Check != common:default!)\n  |-> 2. Gateway / IP?   : show ip int brief vrf ... & show endpoint ip <IP>\n  |     (MAC only, no IP -> check unicastRoute=yes or limitIpLearnToSubnet drop!)\n  |-> 3. Route / Leak?   : show ip route vrf <VRF> (Check public+fvRsBDToOut or both-sides shared)\n  |-> 4. TCAM Permit?    : show zoning-rule scope <VRF-VNID> (Verify src/dst pcTag + port)\n```'
      },
      {
        term: 'Correlating `faultInst` Codes With Silent Logical Misconfigurations',
        title: 'Correlating `faultInst` Codes With Silent Logical Misconfigurations',
        detail: 'Unlike broken Access Policy chains (which raise obvious `F0467`/`F0469`), several tenant errors—such as pointing `fvRsCtx` to `common:default`, omitting `shared` on the consumer `fvSubnet`, or `limitIpLearnToSubnet` dropping a VIP—**raise ZERO APIC faults** because each config is syntactically valid! That is why leaf CLI (`show endpoint`, `show ip route`, `show zoning-rule`) is indispensable.'
      },
      {
        term: 'Precondition & Operational Risk Warning',
        title: 'Precondition & Operational Risk Warning',
        detail: 'Preconditions: Always run non-intrusive read-only diagnostics (`moquery`, `show endpoint`, `show ip route`, `show zoning-rule`) before editing `fvRsCtx`, `fvSubnet`, or `limitIpLearnToSubnet` on a live tenant. Operational Risk: Re-pointing `fvRsCtx` on a live BD with active workloads flushes all endpoints, resets the BD VNID/GIPo, and causes a momentary outage; disabling `limitIpLearnToSubnet` fabric-wide without auditing exposes EPM to rogue IP pollution.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: Export the target `fvBD` / `fvAEPg` / `vzBrCP` JSON before applying remediation. If adding a `shared` scope or altering `fvRsCtx` triggers unexpected route churn on `ALPHA-BL-105/106`, re-POST the pre-change JSON object immediately to restore exact baseline state.'
      }
    ],
    cliConfigs: [
      {
        title: 'Run Full APIC Tenant Dependency & Fault Audit via moquery (Simulated evidence)',
        label: 'Run Full APIC Tenant Dependency & Fault Audit via moquery (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
moquery -c fvRsCtx -f 'fv.RsCtx.dn*"TEN-PRODUCTION"'
moquery -c fvSubnet -f 'fv.Subnet.dn*"TEN-PRODUCTION"'
moquery -c fvRsBDToOut -f 'fv.RsBDToOut.dn*"TEN-PRODUCTION"'
moquery -c faultInst -f 'fault.Inst.dn*"TEN-PRODUCTION"'`
      },
      {
        title: 'Run Leaf EPM, VRF Route & TCAM Zoning Diagnostics on Node 111 / 115 (Simulated evidence)',
        label: 'Run Leaf EPM, VRF Route & TCAM Zoning Diagnostics on Node 111 / 115 (Simulated evidence)',
        platform: PLAT,
        code: `! # (Simulated evidence) Device tested: 0
show endpoint vrf TEN-PRODUCTION:VRF-PROD
show system internal epm counters | grep -i -E "subnet|drop|rogue"
show ip route vrf TEN-PRODUCTION:VRF-PROD
show zoning-rule scope 2818049`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `moquery` confirms unbroken `fvRsCtx -> VRF-PROD`, `fvSubnet` scopes, `fvRsBDToOut -> L3OUT-WAN-BGP`, and zero `faultInst` objects; `Node 111`/`115` outputs verify IP+MAC endpoint learning without subnet-limit drops, expected VRF routes, and matching TCAM `zoning-rule` permits.',
    comparisonTable: {
      title: 'Tenant Object Misconfiguration Symptoms vs Root Cause & Verification Command',
      headers: ['Observed Symptom', 'Most Likely Tenant Misconfiguration', 'Definitive Verification Command'],
      rows: [
        ['MAC learned, IP missing in EPM', '`unicastRoute=no` OR `limitIpLearnToSubnet=yes` drop', '`show system internal epm counters` / `moquery -c fvBD`'],
        ['No SVI on leaf; routing fails across BDs', 'Wrong `fvRsCtx` (`common:default`) or missing `fvSubnet`', '`moquery -c fvRsCtx` + `show ip int brief vrf ...`'],
        ['Public BD prefix absent from WAN BGP', 'Missing `fvRsBDToOut` or missing `EXTEPG` contract', '`moquery -c fvRsBDToOut` + `show bgp ipv4 unicast vrf ...`'],
        ['Leaked route visible in VRF A, replies fail in VRF B', 'One-sided `shared` `fvSubnet` scope', '`show ip route vrf ...` on BOTH VRFs'],
        ['Routes + EPs valid, packets still drop', 'Missing/unidirectional `vzBrCP` or `enforced` VRF deny', '`show zoning-rule scope <vrf-vnid>` on leaf']
      ]
    },
    troubleshooting: [
      {
        symptom: 'A newly deployed BD-ANALYTICS-108 fails to route to BD-APP-102 inside TEN-PRODUCTION despite a valid contract between their EPGs',
        causes: [
          '`BD-ANALYTICS-108` `fvRsCtx` was left pointing to `common:default` instead of `TEN-PRODUCTION:VRF-PROD`.',
          'Because the two BDs reside in different VRFs without `global` + `shared` leaking, `VRF-PROD` has no route to `BD-ANALYTICS-108`.'
        ],
        resolution: [
          'Run `moquery -d uni/tn-TEN-PRODUCTION/BD-BD-ANALYTICS-108/rsctx` and re-point `tnFvCtxName` to `VRF-PROD` during a brief maintenance window.',
          'Verify `show ip interface brief vrf TEN-PRODUCTION:VRF-PROD` lists `BD-ANALYTICS-108` SVI.'
        ]
      },
      {
        symptom: 'A database VIP 10.103.5.50 inside BD-DB-103 responds to ARP on Node 111 locally, but remote leaves cannot route to it',
        causes: [
          '`BD-DB-103` only declared `10.103.1.1/24` as `fvSubnet`, and `limitIpLearnToSubnet: yes` prevented `Node 111` EPM from learning `10.103.5.50` and registering it in Spine COOP.'
        ],
        resolution: [
          'Confirm out-of-subnet drops via `show system internal epm counters` on `Node 111`, then add `10.103.5.1/24` (or `no-default-gateway` if externally routed) as an `fvSubnet` under `BD-DB-103`.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: End-to-End Tenant Object Dependency Break/Fix Triage',
      objectives: [
        'Systematically diagnose silent tenant misconfigurations that raise zero APIC faults.',
        'Correlate `moquery` logical dependencies with `show endpoint`, `show ip route`, and `show zoning-rule` on `Node 111`/`115`.'
      ],
      steps: [
        'Audit `fvRsCtx`, `fvSubnet`, and `fvRsBDToOut` across `TEN-PRODUCTION` using `moquery`.',
        'Verify `show system internal epm counters`, `show ip route`, and `show zoning-rule` on `Node 111` and `Node 115`.'
      ]
    },
    interviewQA: [
      {
        q: 'Why can a major tenant misconfiguration (like wrong `fvRsCtx` or one-sided `shared` subnet) break production traffic while APIC shows 100% health and zero faults?',
        a: 'B1-B2: APIC faults report broken references or hardware errors, not logical intent mistakes—linking a BD to `common:default` or forgetting `shared` on one VRF is valid syntax, so APIC raises no fault. Senior Detail: APIC validates MIT schema integrity (`fvRsCtx` points to a real `fvCtx`, `fvSubnet` syntax is valid), whereas routing mismatches (`BD-ANALYTICS-108` in `common:default` vs `VRF-PROD`) or silent EPM drops (`limitIpLearnToSubnet=yes` ignoring `10.103.5.50`) only appear when inspecting `moquery` relationships alongside leaf `show ip route`, `show endpoint`, and `show system internal epm counters`. Follow-up: How can teams catch silent intent mistakes proactively? Automated CI/CD pre-flight checks validating `fvRsCtx`, `fvSubnet` scopes, and `fvRsBDToOut` against architecture rules.',
        difficulty: 'Senior'
      },
      {
        q: 'If `show endpoint` on Node 111 displays a server’s MAC address in BD-WEB-101, why would its IP address be missing?',
        a: 'B1-B2: Either `Unicast Routing` is disabled on the Bridge Domain (`unicastRoute=no`), or `Limit IP Learning to Subnet` (`limitIpLearnToSubnet=yes`) dropped the IP because it fell outside the BD’s `fvSubnet`. Senior Detail: First check `moquery -c fvBD -f \'fv.BD.name=="BD-WEB-101"\'` for `unicastRoute`. If `unicastRoute=yes`, check `show system internal epm counters` on `Node 111` for `out-of-subnet` IP drops and verify the host’s IP matches `BD-WEB-101` `fvSubnet` (`10.101.1.0/24`). Silent hosts that have not sent ARP/IP traffic yet also show MAC-only until ARP/data traffic arrives. Follow-up: Can a host with MAC-only learning still ping its Anycast Gateway? Only once it sends ARP/IP packets inside the declared `fvSubnet` (when `unicastRoute=yes`).',
        difficulty: 'Intermediate'
      },
      {
        q: 'Walk through your 60-second triage when `EPG-WEB` (10.101.1.10 on Node 113) cannot reach `EPG-DB` (10.103.1.20 on Node 111) over a newly added port.',
        a: 'B1-B2: Check four layers in order: (1) Access/EPG binding (`show vlan extended`), (2) EPM IP/MAC learning (`show endpoint`), (3) VRF routing (`show ip route` & `fvRsCtx`), and (4) TCAM contract enforcement (`show zoning-rule`). Senior Detail: On `Node 113` and `Node 111`, run `show endpoint ip 10.101.1.10` and `10.103.1.20` to confirm both have valid `sclass` and `VRF-PROD` VNID (`fvRsCtx` match); inspect `show ip route vrf TEN-PRODUCTION:VRF-PROD` for both `/24`s; then run `show zoning-rule scope <vrf-vnid>` filtering for their `pcTag`s to verify an active `permit` rule—isolating the exact dropped layer in under a minute. Follow-up: What tool confirms whether an ingress leaf ASIC dropped a packet due to zoning TCAM? `ELAM` (`elam assistant`) on the ingress CloudScale leaf.',
        difficulty: 'Senior'
      },
      {
        q: 'What happens operationally if you change `fvRsCtx` (the VRF link) on a live Bridge Domain carrying production traffic?',
        a: 'B1-B2: Re-pointing a Bridge Domain to a different VRF flushes its endpoints, reprograms hardware VNID/SVI bindings across leaves, and causes a brief traffic outage. Senior Detail: Changing `fvRsCtx` moves `BD-WEB-101` and all its `fvSubnet`s and EPGs out of one hardware VRF `scope` into another—tearing down existing Anycast SVIs, Spine COOP bindings, `zoning-rule` TCAM entries, and L3Out advertisements (`fvRsBDToOut`) before reprogramming them under the new VRF. Always schedule a maintenance window and capture a `configExportP` snapshot before changing `fvRsCtx` on any active BD. Follow-up: Can you avoid this by keeping `fvRsCtx` immutable in Terraform/Ansible? Yes—treat `fvRsCtx` as a destructive replacement property in IaC pipelines.',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Cisco ACI Troubleshooting Guide 6.0(x)', url: REFS.aciTroubleshoot60 },
      { label: 'Cisco APIC Fundamentals Configuration Guide 6.0(x)', url: REFS.apicFundamentals60 }
    ]
  });
})();
