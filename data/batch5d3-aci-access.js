/**
 * Batch 5D.3 Cisco ACI Expert Masterclass — Module C: Fabric Access Policies (14 Topics)
 * - Category: aci-expert-masterclass
 * - Subcategory: aci-fabric-access-policies (14 topics, IDs aci5d3-acc-*)
 *
 * Reference Environment: EuroForge Cisco ACI Reference Environment (ACI_REFERENCE_ENVIRONMENT.md)
 * - Pod 1 (DC-ALPHA): APIC-ALPHA-01/02/03 (10.250.0.11-.13/24), ALPHA-SPINE-101/102,
 *   ALPHA-LEAF-101..104 (Node 111..114, N9K-C93180YC-FX3), Border Leaves ALPHA-BL-105/106 (Node 115/116)
 * - TEP Pool: 10.0.0.0/16 (Infra VLAN 3967, GIPo 225.0.0.0/15)
 * - Access Objects: SWP-LEAF-111-112, SWP-LEAF-113, IFP-LEAF-111-112, IFP-LEAF-113, IFP-ESX-111-112,
 *   IFS-SRV-VPC-10, IFS-APP-ACC-05, IFS-ESX-VPC, IPG-VPC-SRV-LACP, IPG-ACC-SINGLE, IPG-VPC-ESX-LACP,
 *   IPG-L3OUT-WAN, AEP-PROD-SERVERS, AEP-VMWARE-ESX, AEP-BORDER-WAN, PHYS-DOM-PROD, VMM-DOM-VMWARE,
 *   L3DOM-WAN-BGP, VP-PHYS-STATIC (101-120), VP-VMM-DYN (1100-1199), VP-L3OUT-STATIC (3901-3910)
 * - Tenants/EPGs: TEN-PRODUCTION (VRF-PROD, BD-WEB-101..BD-ERP-104, EPG-WEB/APP/DB/ERP-MFG),
 *   TEN-DEVELOPMENT (VRF-DEV, EPG-DEV-APP), TEN-SHARED (VRF-SHARED, EPG-SHARED-DNS-AD)
 *
 * Governance notes:
 * - All APIC moquery, REST payloads, NX-OS CLI commands, and outputs are Simulated evidence (Device tested: 0).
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
    id: 'aci-expert-masterclass',
    name: 'Cisco ACI Expert Masterclass',
    icon: '🕸️',
    summary: 'Production Cisco Application Centric Infrastructure (ACI) fabric architecture, tenant policy model, Fabric Access Policies, L3Out external routing, VMM integration, Multi-Pod/Multi-Site NDO orchestration, and fault-driven troubleshooting on Nexus 9000 CloudScale leaves (APIC 5.2(x)/6.0(x)).'
  };

  const SUB_ACC = {
    id: 'aci-fabric-access-policies',
    name: 'C. Fabric Access Policies',
    summary: 'Complete APIC Fabric Access Policy dependency chain, Switch/Interface Profiles, Policy Groups (Access/PC/vPC), AEPs, Domains, Static/Dynamic VLAN Pools, 15 production ACI Connection Workflows (#01–#15), LACP/vPC/STP/MCP/Storm-Control protection, infrastructure VLAN traps, fault decoding (F0467/F0469/F1426), and safe live refactoring.'
  };

  const REFS = {
    aciAccessOverview: 'https://www.cisco.com/c/en/us/support/docs/cloud-systems-management/application-policy-infrastructure-controller-apic/213936-aci-access-policies-overview.html',
    aciL2Guide60: 'https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/6x/l2-configuration/cisco-apic-layer-2-networking-configuration-guide-60x.html',
    aciBasic60: 'https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/6x/basic-configuration/cisco-apic-basic-configuration-guide-60x.html',
    aciVmm60: 'https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/6x/virtualization/cisco-apic-and-vmware-vcenter-integration-guide-60x.html',
    aciFaultsAll: 'https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/all/aci-faults-and-error-messages-reference/cisco-aci-faults-and-system-messages-reference.html',
    aciTshoot60: 'https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/6x/troubleshooting/cisco-apic-troubleshooting-guide-60x.html',
    aciRest60: 'https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/6x/rest-api-configuration/cisco-apic-rest-api-configuration-guide-60x.html',
    aciGettingStarted60: 'https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/6x/getting-started/cisco-apic-getting-started-guide-60x.html'
  };

  // =========================================================================
  // 1. aci5d3-acc-dependency-chain-overview
  // =========================================================================
  addTopic(cisco, CAT, SUB_ACC, {
    id: 'aci5d3-acc-dependency-chain-overview',
    title: 'Complete ACI Fabric Access Policy Dependency Chain (Node -> Interface -> IPG -> AEP -> Domain -> VLAN Pool -> EPG)',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Map the complete APIC Fabric Access Policy object hierarchy to Tenant EPG deployment in EuroForge Pod 1 (DC-ALPHA), proving how physical port policy resolution and logical EPG binding intersect on Nexus 9000 CloudScale leaves.',
    tags: ['ACI', 'Access Policies', 'Dependency Chain', 'AEP', 'Domain', 'VLAN Pool', 'MIT'],
    overview: 'In Cisco ACI, a physical leaf interface never receives VLANs directly under `interface Ethernet1/10` as in standalone NX-OS. Instead, APIC splits switch-facing hardware configuration (**Fabric > Access Policies**) from application segmentation (**Tenant > Application Profiles > EPGs**), uniting them only at the **Attachable Access Entity Profile (AEP)** and **Domain** intersection. Understanding this complete chain—`Switch Profile (infraNodeP)` -> `Interface Profile (infraAccPortP)` -> `Interface Policy Group (infraAccPortGrp / infraAccBndlGrp)` -> `AEP (infraAttEntityP)` -> `Domain (physDomP / vmmDomP / l3extDomP)` -> `VLAN Pool (fvnsVlanInstP)` intersecting with `EPG (fvAEPg)` -> `Domain Association (fvRsDomAtt)` + `Static Path (fvRsPathAtt)`—is the single most critical operational skill in ACI.',
    keyConcepts: [
      { term: 'Two Halves of the ACI Connectivity Equation', detail: 'The **Fabric Access side** declares *which leaves, ports, L2/LACP settings, and legal VLAN pools* are reachable on a cable (`SWP-LEAF-111-112` -> `IFP-LEAF-111-112` -> `IPG-VPC-SRV-LACP` -> `AEP-PROD-SERVERS` -> `PHYS-DOM-PROD` -> `VP-PHYS-STATIC`). The **Tenant side** declares *which EPG consumes a specific encap* from that Domain (`EPG-DB` -> `fvRsDomAtt: PHYS-DOM-PROD` + `fvRsPathAtt: vlan-103`). Neither half programs hardware alone.' },
      { term: 'Platform-Independent (PI) vs Platform-Dependent (PD) VLANs', detail: 'When `vlan-103` (`encap`) is bound to `EPG-DB` on `Node 111/112`, the APIC Policy Element translates `encap vlan-103` into a leaf-local **Platform-Independent (PI)** internal VLAN ID and a **Platform-Dependent (PD)** hardware VLAN (`bdVlan` / `fdVlan`) in the CloudScale ASIC—plus a fabric VXLAN `fabEncap` (`VNI`) for spine-to-leaf forwarding.' },
      { term: 'Managed Object Tree (MIT) Relationship Resolution', detail: 'Every arrow in the APIC GUI corresponds to a `fvRs*` or `infraRs*` relationship MO inside the MIT (`uni/infra/...` for Access Policies, `uni/tn-TEN-PRODUCTION/...` for Tenant Policies). If a single `infraRs*` or `fvRs*` target string (`tDn`) misspells a name or points to a deleted object, APIC raises `F0467`/`F0469` and omits the VLAN from leaf CAM/hardware tables.' },
      { term: 'Explicit Policy Reuse vs Blast-Radius Boundaries', detail: 'Because `AEP-PROD-SERVERS`, `PHYS-DOM-PROD`, and `VP-PHYS-STATIC` are shared across `Node 111..114`, a change at the top or middle of the chain (`Switch Profile` or `AEP`) cascades instantly to every dependent port. Separating `AEP-PROD-SERVERS`, `AEP-VMWARE-ESX`, and `AEP-BORDER-WAN` enforces clean failure boundaries.' }
    ],
    architectureDetails: [
      {
        term: 'EuroForge Pod 1 End-to-End Access Policy Dependency Map',
        title: 'EuroForge Pod 1 End-to-End Access Policy Dependency Map',
        detail: 'Complete APIC MIT intersection on `ALPHA-LEAF-101/102` (`Node 111/112`, `Eth1/10`):\n```\n  [FABRIC ACCESS POLICIES: uni/infra]                 [TENANT POLICY: uni/tn-TEN-PRODUCTION]\n  SWP-LEAF-111-112 (infraNodeP: Nodes 111,112)        AP-ERP-3TIER -> EPG-DB (fvAEPg)\n         | (infraRsAccPortP)                            |                |\n  IFP-LEAF-111-112 (infraAccPortP)                      | (fvRsDomAtt)   | (fvRsPathAtt)\n         | (IFS-SRV-VPC-10: Eth1/10)                    v                |\n  IPG-VPC-SRV-LACP (infraAccBndlGrp, lagT=node)    PHYS-DOM-PROD         |\n         | (infraRsAttEntP)                             ^                |\n  AEP-PROD-SERVERS (infraAttEntityP) -------------------+                |\n         | (infraRsDomP)                                                 |\n  PHYS-DOM-PROD (physDomP) --(infraRsVlanNs)--> VP-PHYS-STATIC (101-120) |\n                                                        |                |\n         +============== HARDWARE INTERSECTION =========+================+\n         v  (Node 111/112 Eth1/10 programs encap vlan-103 -> PI/PD VLAN + VXLAN)\n```'
      },
      {
        term: 'Why Link-Up Occurs Even When Dependency Chain Is Broken',
        title: 'Why Link-Up Occurs Even When Dependency Chain Is Broken',
        detail: 'Once `SWP-LEAF-111-112` -> `IFP-LEAF-111-112` -> `IPG-VPC-SRV-LACP` resolves to `Node 111/112 Eth1/10`, the leaf applies physical link-level, LLDP, and LACP settings—bringing L1/L2 port-channel status `UP`. However, until `AEP` -> `Domain` -> `VLAN Pool` intersects with `EPG` `fvRsDomAtt` + `fvRsPathAtt`, **zero encapsulations are deployed** on `Eth1/10`, causing silent blackholing of tagged server frames.'
      },
      {
        term: 'Precondition & Operational Risk Warning',
        title: 'Precondition & Operational Risk Warning',
        detail: 'Preconditions: Confirm leaf node IDs (`111..116`), interface IDs (`Eth1/10`), encapsulation VLANs (`101-120`), and exact domain type (`physDomP` vs `vmmDomP` vs `l3extDomP`) before creating MIT objects. Operational Risk: Attaching an EPG to a VLAN Pool that lacks the target VLAN or omitting `fvRsDomAtt` leaves the port physically `up/up` while silently dropping production frames or raising `F0467`/`F0469`.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: Capture an APIC `configSnapshot` (`pre-access-chain-change`) before modifying `infraNodeP`, `infraAttEntityP`, or `fvnsVlanInstP`. If an access-policy edit drops VLAN programming on `Node 111/112`, remove the offending `fvRsPathAtt` or restore the `configSnapshot` via APIC Admin > Import/Export rollback to re-program `PI/PD` VLAN mappings deterministically within 30–60 seconds.'
      }
    ],
    cliConfigs: [
      {
        title: 'Trace Full Access Dependency Chain via APIC moquery (Simulated evidence)',
        label: 'Trace Full Access Dependency Chain via APIC moquery (Simulated evidence)',
        platform: 'Cisco APIC 6.0(x) Bash / moquery — Simulated evidence',
        code: `# (Simulated evidence) Device tested: 0
# 1. Switch Profile -> Leaf Nodes & Interface Profile
moquery -c infraNodeP -f 'infra.NodeP.name=="SWP-LEAF-111-112"'
moquery -c infraRsAccPortP -f 'infra.RsAccPortP.dn*"SWP-LEAF-111-112"'

# 2. Interface Profile -> Port Selector -> IPG -> AEP
moquery -c infraHPortS -f 'infra.HPortS.dn*"IFP-LEAF-111-112"'
moquery -c infraRsAccBaseGrp -f 'infra.RsAccBaseGrp.dn*"IFS-SRV-VPC-10"'
moquery -c infraRsAttEntP -f 'infra.RsAttEntP.dn*"IPG-VPC-SRV-LACP"'

# 3. AEP -> Domain -> VLAN Pool
moquery -c infraRsDomP -f 'infra.RsDomP.dn*"AEP-PROD-SERVERS"'
moquery -c infraRsVlanNs -f 'infra.RsVlanNs.dn*"PHYS-DOM-PROD"'

# 4. Tenant EPG Domain + Static Path Binding
moquery -c fvRsDomAtt -f 'fv.RsDomAtt.dn*"EPG-DB"'
moquery -c fvRsPathAtt -f 'fv.RsPathAtt.dn*"EPG-DB"'`
      },
      {
        title: 'Verify Hardware VLAN & Port Realization on ALPHA-LEAF-101 Node 111 (Simulated evidence)',
        label: 'Verify Hardware VLAN & Port Realization on ALPHA-LEAF-101 Node 111 (Simulated evidence)',
        platform: 'Cisco Nexus 9000 ACI Mode (Node 111 N9K-C93180YC-FX3) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show vlan extended | grep -E "VLAN|103|104"
show vpc brief
show interface Ethernet1/10 switchport
show endpoint vlan 103`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `moquery` traces an unbroken MIT reference path from `SWP-LEAF-111-112` (`Nodes 111,112`) -> `IFP-LEAF-111-112` -> `IFS-SRV-VPC-10` -> `IPG-VPC-SRV-LACP` -> `AEP-PROD-SERVERS` -> `PHYS-DOM-PROD` -> `VP-PHYS-STATIC` (`vlan-101`..`vlan-120`), while `show vlan extended` on `Node 111` displays `vlan-103` (`TEN-PRODUCTION:AP-ERP-3TIER:EPG-DB`) mapped to `Po1` (`IPG-VPC-SRV-LACP`) with an active `PI/PD` VLAN ID.',
    comparisonTable: {
      title: 'ACI Access Policy Chain vs Tenant Policy Chain vs Standalone NX-OS Equivalent',
      headers: ['Layer / Function', 'ACI Fabric Access Policy (`uni/infra`)', 'ACI Tenant Policy (`uni/tn-*`)', 'Standalone NX-OS Equivalent'],
      rows: [
        ['Leaf & Port Selection', '`infraNodeP` + `infraAccPortP` + `infraHPortS`', 'Referenced indirectly via `fvRsPathAtt` (`paths-111/112`)', '`interface Ethernet1/10` on specific switch'],
        ['Port Behavior (LACP/LLDP/MTU)', '`infraAccPortGrp` / `infraAccBndlGrp` (IPG)', 'Not configured per EPG', '`channel-group`, `lldp`, `mtu` directly under interface'],
        ['Authorized VLAN Range', '`infraAttEntityP` -> `physDomP` -> `fvnsVlanInstP`', '`fvRsDomAtt` links EPG to `physDomP`', '`switchport trunk allowed vlan 101-120`'],
        ['Per-VLAN Port Assignment', 'Never configures EPG VLANs (unless `infraGeneric`)', '`fvRsPathAtt` binds `encap vlan-103` + `mode`', '`switchport trunk allowed vlan add 103`']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Port Eth1/10 on Node 111/112 is link-up and LACP bundled, yet EPG-DB (vlan-103) does not appear in show vlan extended',
        causes: [
          'The `infraRsDomP` link under `AEP-PROD-SERVERS` or the `fvRsDomAtt` link under `EPG-DB` is missing `PHYS-DOM-PROD`.',
          '`VP-PHYS-STATIC` does not cover `vlan-103`, preventing Policy Element from allocating a leaf PI/PD VLAN.'
        ],
        resolution: [
          'Run `moquery -c infraRsDomP` on `AEP-PROD-SERVERS` and `moquery -c fvRsDomAtt` on `EPG-DB` to confirm both reference `uni/phys-PHYS-DOM-PROD`.',
          'Check `fvnsEncapBlk` inside `VP-PHYS-STATIC` covers `from="vlan-101" to="vlan-120"` with `allocMode="static"`, then re-verify `show vlan extended` on `Node 111` and `Node 112`.'
        ]
      },
      {
        symptom: 'Static path binding fails to deploy on Node 113 Eth1/5 when targeting IPG-ACC-SINGLE',
        causes: [
          '`fvRsPathAtt` must target `topology/pod-1/paths-113/pathep-[eth1/5]` for an access port IPG, NOT `pathep-[IPG-ACC-SINGLE]` (which only applies as a virtual path for PC/vPC `infraAccBndlGrp`).'
        ],
        resolution: [
          'Replace the `fvRsPathAtt` target `tDn` with `topology/pod-1/paths-113/pathep-[eth1/5]`.',
          'Confirm fault `F0467` clears immediately and `vlan-101` appears on `Eth1/5`.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Tracing the Complete MIT Access Policy Chain in EuroForge Pod 1',
      objectives: [
        'Trace all seven MIT layers from `SWP-LEAF-111-112` down to `VP-PHYS-STATIC` and cross-reference `EPG-DB` (`vlan-103`).',
        'Verify how breaking a single `infraRsDomP` or `fvRsDomAtt` link removes `vlan-103` from leaf hardware tables without dropping L1 link state.'
      ],
      steps: [
        'Inspect `SWP-LEAF-111-112`, `IFP-LEAF-111-112`, `IPG-VPC-SRV-LACP`, `AEP-PROD-SERVERS`, `PHYS-DOM-PROD`, and `VP-PHYS-STATIC` using APIC GUI or `moquery`.',
        'Observe `show vlan extended` on `Node 111` before and after confirming `fvRsDomAtt` on `EPG-DB`.',
        'Document the exact PI VLAN, PD VLAN, and VXLAN `fabEncap` allocated for `EPG-DB` (`vlan-103`).'
      ]
    },
    interviewQA: [
      {
        q: 'In Cisco ACI, why can a leaf switch port show link-up and LACP active while zero EPG VLANs are programmed on it?',
        a: 'B1-B2: Physical port bring-up only needs the Switch Profile, Interface Profile, and Interface Policy Group, whereas VLAN programming also requires the AEP, Domain, VLAN Pool, and EPG bindings to line up. Senior Detail: On `Node 111/112` `Eth1/10`, `SWP-LEAF-111-112` -> `IFP-LEAF-111-112` -> `IPG-VPC-SRV-LACP` brings up optics, LLDP, and LACP. However, `vlan-103` is only translated into a leaf `PI/PD` VLAN when `IPG` -> `AEP-PROD-SERVERS` -> `PHYS-DOM-PROD` -> `VP-PHYS-STATIC` intersects with `EPG-DB` `fvRsDomAtt` (`PHYS-DOM-PROD`) and `fvRsPathAtt`. Follow-up: Which CLI command on the leaf proves the intersection succeeded? `show vlan extended` showing `TEN-PRODUCTION:AP-ERP-3TIER:EPG-DB` mapped to `Po1`.',
        difficulty: 'Foundation'
      },
      {
        q: 'What is the architectural difference between an Access Policy AEP and a Domain in APIC MIT?',
        a: 'B1-B2: The AEP glues physical switch ports (via IPGs) to one or more Domains, while the Domain owns the VLAN Pool and connects to Tenant EPGs. Senior Detail: `infraAttEntityP` (`AEP-PROD-SERVERS`) aggregates interface policy groups across many leaf profiles (`IFP-LEAF-111-112`, `IFP-LEAF-113`) and links them via `infraRsDomP` to `PHYS-DOM-PROD`. Meanwhile, `physDomP` holds `infraRsVlanNs` (`VP-PHYS-STATIC`) and receives `fvRsDomAtt` from EPGs (`EPG-WEB`, `EPG-DB`). Separating AEP from Domain lets multiple ports share an AEP without forcing every EPG to know about physical switch profiles. Follow-up: What happens if `EPG-DB` references `PHYS-DOM-PROD` but `AEP-PROD-SERVERS` does not? APIC raises fault `F0469` / `F0467` and refuses to deploy `vlan-103` on `Eth1/10`.',
        difficulty: 'Intermediate'
      },
      {
        q: 'Why does fvRsPathAtt point to eth1/5 for an Access Port IPG but to the IPG name for a vPC IPG?',
        a: 'B1-B2: Access ports belong to a single leaf interface path (`paths-113/pathep-[eth1/5]`), whereas a vPC bundle spans two leaves as a virtual logical path named after the vPC IPG (`protpaths-111-112/pathep-[IPG-VPC-SRV-LACP]`). Senior Detail: Because `IPG-ACC-SINGLE` (`infraAccPortGrp`) can be shared by multiple single ports, `eth1/5` is uniquely identified by node+port (`paths-113/pathep-[eth1/5]`). Conversely, a vPC IPG (`infraAccBndlGrp`, `lagT=node`) represents one unique bundle across `Node 111` and `Node 112`, so APIC uses the IPG name as the virtual path endpoint (`pathep-[IPG-VPC-SRV-LACP]`). Follow-up: What happens if you share one vPC IPG across two different servers on `Eth1/10` and `Eth1/11`? APIC merges all ports sharing that vPC IPG into the SAME port-channel, causing LACP failure and cross-server packet drops.',
        difficulty: 'Senior'
      },
      {
        q: 'A colleague proposes creating one giant AEP-ALL and one giant VP-ALL (VLAN 1-4094) for every EuroForge port to "save clicks." Defend why this violates senior ACI design.',
        a: 'B1-B2: Putting all ports and VLANs in one AEP and pool destroys blast-radius isolation and invites accidental VLAN collisions and fabric-wide outages. Senior Detail: Three concrete risks break production governance: (1) Any edit to `AEP-ALL` or `VP-ALL` affects `ALPHA-BL-105/106` WAN L3Outs, `ESXi` VMM pools, and bare-metal servers simultaneously; (2) Including reserved infra VLAN `3967` or overlapping static/dynamic ranges (`1100-1199` VMM vs `101-120` physical) triggers `F0467`/allocation faults; (3) Any rogue `infraGeneric` mapping on `AEP-ALL` would push an EPG onto WAN border uplinks and hypervisor trunks indiscriminately. EuroForge enforces strict domain isolation (`AEP-PROD-SERVERS`, `AEP-VMWARE-ESX`, `AEP-BORDER-WAN`). Follow-up: What is the safest way to share policies without cross-domain risk? Reuse fine-grained link/CDP/LLDP/MCP policies inside role-specific IPGs and AEPs.',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Cisco ACI Access Policies Overview (Doc ID 213936)', url: REFS.aciAccessOverview },
      { label: 'Cisco APIC Layer 2 Networking Configuration Guide 6.0(x)', url: REFS.aciL2Guide60 }
    ]
  });

  // =========================================================================
  // 2. aci5d3-acc-switch-interface-profiles
  // =========================================================================
  addTopic(cisco, CAT, SUB_ACC, {
    id: 'aci5d3-acc-switch-interface-profiles',
    title: 'Switch Profiles, Interface Profiles, Switch/Port Selectors & Overlapping Selector Hazards',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Structure Switch Profiles (infraNodeP) and Interface Profiles (infraAccPortP) cleanly for Pod 1 leaves (Node 111-116) while eliminating overlapping selector conflicts and non-deterministic port-policy overrides.',
    tags: ['Switch Profile', 'Interface Profile', 'infraNodeP', 'infraAccPortP', 'Overlapping Selectors'],
    overview: 'Switch Profiles (`infraNodeP`) and Interface Profiles (`infraAccPortP`) determine *which physical leaf switches and ports* receive a given Interface Policy Group (`IPG`). Although APIC allows arbitrary combinations of Switch Selectors (`infraLeafS`), Interface Selectors (`infraHPortS`), and Port Blocks (`infraPortBlk`), careless modeling creates **overlapping selectors**—where two different Interface Profiles attached to the same leaf both select `Eth1/10` with different IPGs—causing silent overrides, policy validation faults, or unexpected vPC mismatches between `Node 111` and `Node 112`.',
    keyConcepts: [
      { term: 'Canonical 1:1 Leaf & vPC-Pair Profile Pattern', detail: 'EuroForge standardizes one Switch Profile per individual leaf (`SWP-LEAF-113` -> `IFP-LEAF-113` for standalone ports) and one Switch Profile per vPC domain pair (`SWP-LEAF-111-112` -> `IFP-LEAF-111-112` for vPC ports), plus dedicated Border Leaf profiles (`SWP-BL-115-116` -> `IFP-BL-WAN`). Never mix standalone single-leaf ports and vPC pair profiles indiscriminately without strict port-block hygiene.' },
      { term: 'Overlapping Switch & Port Selector Hazard', detail: 'If `SWP-LEAF-111-112` links `IFP-LEAF-111-112` (`Eth1/10-12` -> `IPG-VPC-SRV-LACP`) AND a legacy `SWP-LEAF-111` links `IFP-LEAF-111` (`Eth1/10` -> `IPG-ACC-SINGLE`), `Node 111 Eth1/10` matches two selectors simultaneously. APIC raises configuration overlap faults (`F0467` / `invalid-port-cfg`) or applies conflicting vPC vs access-port intent, breaking `Node 111/112` symmetry.' },
      { term: 'Sub-Port Blocks (infraSubPortBlk) & Breakout Interfaces', detail: 'On 100G/40G QSFP28 ports broken out into `4x25G` or `4x10G` (`Eth1/49/1..4`), `infraHPortS` uses `infraSubPortBlk` (`fromCard=1, fromPort=49, fromSubPort=1, toSubPort=4`). Mixing normal `infraPortBlk` and `infraSubPortBlk` on the same parent port without breakout policy causes link bring-up failure.' },
      { term: 'FEX Profile Deprecation & Hardware Caveats (DOC_RELEASE_DEPENDENT)', detail: 'Earlier APIC releases supported Nexus 2000 FEX via `infraFexP` / `infraFexBndlGrp`; however, `DOC_RELEASE_DEPENDENT` APIC `6.0(x)` and newer CloudScale FX3/GX leaves deprecate or drop support for specific legacy 1G/10G FEX models—making direct leaf (`Node 111..114`) attachment EuroForge’s strict standard.' }
    ],
    architectureDetails: [
      {
        term: 'Clean Separation of Single-Leaf vs vPC-Pair Switch Profiles',
        title: 'Clean Separation of Single-Leaf vs vPC-Pair Switch Profiles',
        detail: 'EuroForge Pod 1 Profile Layout (`Nodes 111..116`):\n```\n  SWP-LEAF-111-112 (Nodes 111,112) ---> IFP-LEAF-111-112 (vPC ports: Eth1/10, 1/20-21)\n  SWP-LEAF-111     (Node 111 only) ---> IFP-LEAF-111     (Single-homed ports: Eth1/1-9)\n  SWP-LEAF-112     (Node 112 only) ---> IFP-LEAF-112     (Single-homed ports: Eth1/1-9)\n  SWP-LEAF-113     (Node 113 only) ---> IFP-LEAF-113     (IFS-APP-ACC-05: Eth1/5)\n  SWP-BL-115-116   (Nodes 115,116) ---> IFP-BL-WAN       (IFS-BL-WAN-47-48: Eth1/47-48)\n  *Rule: Port numbers inside IFP-LEAF-111-112 and IFP-LEAF-111 MUST be strictly disjoint.*\n```'
      },
      {
        term: 'Why Port-Range Wildcards (Eth1/1-48) Break Incremental Engineering',
        title: 'Why Port-Range Wildcards (Eth1/1-48) Break Incremental Engineering',
        detail: 'Assigning a blanket port block `Eth1/1-48` to a default `IPG-ACC-SINGLE` on `IFP-LEAF-113` forces engineers to split blocks every time `Eth1/5` or `Eth1/10` becomes a vPC or L3Out port. Worse, leaving unused ports pre-bound to an active AEP creates security exposure and overlap conflicts. Allocate explicit port blocks per host/role (`Eth1/5`, `Eth1/10`) and leave unused ports unconfigured (`admin down`).'
      },
      {
        term: 'Precondition & Operational Risk Warning',
        title: 'Precondition & Operational Risk Warning',
        detail: 'Preconditions: Audit existing `infraPortBlk` entries across ALL `infraAccPortP` associated with target leaf nodes before adding a new port selector. Operational Risk: Overlapping `Eth1/10` across two Interface Profiles attached to `Node 111` (for example, `IFP-LEAF-111` and `IFP-LEAF-111-112`) causes immediate port-policy conflict faults and can drop active vPC member `Eth1/10` on `Node 111` while `Node 112` stays up.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: Capture `moquery -c infraHPortS` output and an APIC `configSnapshot` before splitting or refactoring `IFP-LEAF-111-112`. If an overlapping port block triggers `F0467` or drops `Eth1/10`, delete only the newly added `infraPortBlk` / `infraHPortS` or roll back the snapshot to immediately restore deterministic single-selector ownership.'
      }
    ],
    cliConfigs: [
      {
        title: 'Define vPC-Pair and Single-Leaf Switch/Interface Profiles via APIC REST JSON (Simulated evidence)',
        label: 'Define vPC-Pair and Single-Leaf Switch/Interface Profiles via APIC REST JSON (Simulated evidence)',
        platform: 'Cisco APIC 6.0(x) REST API Payload — Simulated evidence',
        code: `# (Simulated evidence) Device tested: 0
# POST https://apic-alpha-01.euroforge.local/api/mo/uni/infra.json
{
  "infraInfra": {
    "children": [
      {
        "infraNodeP": {
          "attributes": { "name": "SWP-LEAF-111-112" },
          "children": [
            { "infraLeafS": { "attributes": { "name": "SEL-NODES-111-112", "type": "range" },
              "children": [{ "infraNodeBlk": { "attributes": { "name": "blk-111-112", "from_": "111", "to_": "112" } } }] } },
            { "infraRsAccPortP": { "attributes": { "tDn": "uni/infra/accportprof-IFP-LEAF-111-112" } } }
          ]
        }
      },
      {
        "infraAccPortP": {
          "attributes": { "name": "IFP-LEAF-111-112" },
          "children": [
            {
              "infraHPortS": {
                "attributes": { "name": "IFS-SRV-VPC-10", "type": "range" },
                "children": [
                  { "infraPortBlk": { "attributes": { "name": "blk-eth1-10", "fromCard": "1", "fromPort": "10", "toCard": "1", "toPort": "10" } } },
                  { "infraRsAccBaseGrp": { "attributes": { "tDn": "uni/infra/funcprof/accbundle-IPG-VPC-SRV-LACP" } } }
                ]
              }
            }
          ]
        }
      }
    ]
  }
}`
      },
      {
        title: 'Audit Overlapping Port Selectors & Node Associations via moquery (Simulated evidence)',
        label: 'Audit Overlapping Port Selectors & Node Associations via moquery (Simulated evidence)',
        platform: 'Cisco APIC 6.0(x) Bash / moquery — Simulated evidence',
        code: `# (Simulated evidence) Device tested: 0
moquery -c infraPortBlk | egrep "dn|fromPort|toPort"
moquery -c infraNodeBlk | egrep "dn|from_|to_"
moquery -c faultInst -f 'fault.Inst.cause=="configuration-failed"'`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `SWP-LEAF-111-112` selects nodes `111..112` and links strictly to `IFP-LEAF-111-112` (`Eth1/10`, `Eth1/20-21`), while `SWP-LEAF-113` selects node `113` (`Eth1/5`), with zero overlapping `infraPortBlk` ranges and zero `configuration-failed` faults.',
    comparisonTable: {
      title: 'Switch & Interface Profile Modeling Patterns',
      headers: ['Pattern', 'Topology Scope', 'Overlap Risk', 'EuroForge Recommendation'],
      rows: [
        ['1:1 Single-Leaf (`SWP-LEAF-113` -> `IFP-LEAF-113`)', 'Single-homed bare-metal & L3 access ports', 'Low if ports are allocated explicitly per host', 'Standard for non-vPC ports on Nodes 111–114'],
        ['vPC-Pair (`SWP-LEAF-111-112` -> `IFP-LEAF-111-112`)', 'Dual-homed vPC ports symmetric across pair', 'Medium if mixed with single-leaf blocks on same port IDs', 'Standard for vPC ports; keep port numbers disjoint'],
        ['Global Blanket (`SWP-ALL-LEAVES` -> `Eth1/1-48`)', 'All ports on all leaves share one template', 'Very High: collides with vPC, ESXi, and L3Out ports', 'Prohibited in EuroForge production']
      ]
    },
    troubleshooting: [
      {
        symptom: 'After adding IFS-SRV-VPC-10 (Eth1/10) to IFP-LEAF-111-112, Node 111 Eth1/10 remains configured as a standalone access port while Node 112 joins the vPC',
        causes: [
          'A legacy `SWP-LEAF-111` -> `IFP-LEAF-111` still contains an `infraPortBlk` covering `Eth1/10` (`1/1-1/24` wildcard) pointing to `IPG-ACC-SINGLE`.',
          'Overlapping port selectors on `Node 111` trigger an APIC policy deployment conflict.'
        ],
        resolution: [
          'Inspect `moquery -c infraPortBlk` for all Interface Profiles linked to `Node 111` and identify the wildcard `1/1-1/24` block.',
          'Split the legacy block in `IFP-LEAF-111` into `1/1-1/9` and `1/11-1/24` so `Eth1/10` belongs exclusively to `IFP-LEAF-111-112`, then confirm `show vpc` shows `Po1` up on both `Node 111` and `Node 112`.'
        ]
      },
      {
        symptom: 'Creating a new Interface Selector on Node 115 for Eth1/49/1 (25G breakout) fails to bring up link',
        causes: [
          'The port block used `infraPortBlk` (`fromPort=49`) instead of `infraSubPortBlk` (`fromPort=49, fromSubPort=1`) alongside a `4x25G` breakout policy (`infraBrkoutPortGrp`).'
        ],
        resolution: [
          'Apply `infraBrkoutPortGrp` (`map=25g-4x`) on port `49` first, then attach `IFS-BREAKOUT-49-1` using `infraSubPortBlk` (`1/49/1`).'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Detecting and Resolving Overlapping Port Selectors Across Pod 1 Profiles',
      objectives: [
        'Construct disjoint `SWP-LEAF-111-112` and `SWP-LEAF-113` Switch/Interface Profile hierarchies.',
        'Diagnose an intentional `Eth1/10` overlap fault between a standalone profile and a vPC profile using `moquery`.'
      ],
      steps: [
        'Query all `infraNodeBlk` and `infraPortBlk` entries targeting `Node 111` and `Node 112`.',
        'Identify where a broad `1/1-1/20` block collides with `IFS-SRV-VPC-10` (`Eth1/10`).',
        'Refactor the broad block into disjoint non-overlapping segments and verify `faultInst` clears.'
      ]
    },
    interviewQA: [
      {
        q: 'Why does EuroForge prohibit using a single Eth1/1-48 port block inside a leaf Interface Profile?',
        a: 'B1-B2: Assigning all 48 ports in one block causes collisions as soon as any port needs a different IPG, such as a vPC or L3Out link. Senior Detail: In ACI, ports don’t share one uniform role—`Node 111` runs `Eth1/10` in `IPG-VPC-SRV-LACP`, `Eth1/20-21` in `IPG-VPC-ESX-LACP`, and single ports in `IPG-ACC-SINGLE`. A `1/1-48` wildcard forces constant block splitting and creates overlapping selector faults (`configuration-failed`) when another profile selects `Eth1/10`. Follow-up: What is the cleanest granularity? One `infraHPortS` per server, host pair, or port role with explicit single ports or small contiguous ranges.',
        difficulty: 'Foundation'
      },
      {
        q: 'What happens in APIC when two Switch Profiles attach different Interface Profiles that both select Eth1/10 on Node 111?',
        a: 'B1-B2: APIC detects an overlapping port selector conflict and refuses to apply deterministic policies, often breaking one side of a vPC. Senior Detail: Because `Node 111` cannot belong simultaneously to `IPG-ACC-SINGLE` (`infraAccPortGrp`) and `IPG-VPC-SRV-LACP` (`infraAccBndlGrp`, `lagT=node`) on `Eth1/10`, APIC raises a policy deployment / overlapping selector fault (`F0467` / `configuration-failed`), leaving `Eth1/10` either unconfigured or stuck with legacy state while `Node 112` moves forward. Follow-up: How do you find all profiles touching `Node 111`? Query `infraNodeBlk` for `111`, follow `infraRsAccPortP` to each `infraAccPortP`, and inspect `infraPortBlk`.',
        difficulty: 'Intermediate'
      },
      {
        q: 'When should two switches share one Switch Profile (SWP-LEAF-111-112) versus having separate Switch Profiles (SWP-LEAF-111 and SWP-LEAF-112)?',
        a: 'B1-B2: Use a combined Switch Profile (`SWP-LEAF-111-112`) for symmetric vPC bundles, and separate per-leaf Switch Profiles for standalone single-homed ports. Senior Detail: A vPC bundle requires identical port numbers (`Eth1/10` on both `111` and `112`, or symmetric port blocks) mapped to the same `infraAccBndlGrp` (`lagT=node`); linking `SWP-LEAF-111-112` -> `IFP-LEAF-111-112` enforces that symmetry by construction. Conversely, if `Node 111 Eth1/5` connects to Server-A and `Node 112 Eth1/5` connects to Server-B independently, separate `SWP-LEAF-111` and `SWP-LEAF-112` profiles prevent accidental cross-leaf policy coupling. Follow-up: Can an asymmetric vPC (e.g., `Node 111 Eth1/10` + `Node 112 Eth1/11`) work in ACI? Yes, by creating separate `IFP-LEAF-111` and `IFP-LEAF-112` selectors pointing to the same `IPG-VPC-*`, though symmetric cabling is strongly preferred.',
        difficulty: 'Senior'
      },
      {
        q: 'A junior engineer puts an asymmetric vPC across Node 111 Eth1/10 and Node 112 Eth1/12 inside one shared IFP-LEAF-111-112. Explain what breaks and how to model it cleanly.',
        a: 'B1-B2: Putting both `Eth1/10` and `Eth1/12` in a shared vPC-pair profile puts four physical ports into the same bundle instead of two, mixing unrelated server ports across leaves. Senior Detail: Because `SWP-LEAF-111-112` applies `IFP-LEAF-111-112` to BOTH `Node 111` and `Node 112`, adding `Eth1/10` and `Eth1/12` in `IFP-LEAF-111-112` assigns `IPG-VPC-SRV-LACP` to `111:1/10`, `111:1/12`, `112:1/10`, and `112:1/12`—either hijacking live ports or failing LACP bundling. If asymmetric cabling is unavoidable, keep `SWP-LEAF-111-112` strictly for symmetric ports and place `111:1/10` in `IFP-LEAF-111` and `112:1/12` in `IFP-LEAF-112`, both referencing `IPG-VPC-SRV-LACP`. Follow-up: Why is symmetric port numbering still superior? Operational clarity during optic replacement, troubleshooting, and automated cabling audits.',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Cisco APIC Basic Configuration Guide 6.0(x)', url: REFS.aciBasic60 },
      { label: 'Cisco ACI Access Policies Overview (Doc ID 213936)', url: REFS.aciAccessOverview }
    ]
  });

  // =========================================================================
  // 3. aci5d3-acc-interface-policy-groups
  // =========================================================================
  addTopic(cisco, CAT, SUB_ACC, {
    id: 'aci5d3-acc-interface-policy-groups',
    title: 'Access Port, Direct Port-Channel & vPC Interface Policy Groups (Link-Level, CDP, LLDP, LACP, STP BPDU, MCP)',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Design and differentiate ACI Access Port (infraAccPortGrp), Direct Port-Channel (lagT=link), and vPC (lagT=node) Interface Policy Groups with deterministic link-level, CDP, LLDP, LACP, STP, and MCP sub-policies.',
    tags: ['IPG', 'infraAccPortGrp', 'infraAccBndlGrp', 'vPC', 'Port-Channel', 'LACP', 'LLDP', 'MCP'],
    overview: 'An **Interface Policy Group (IPG)** is the APIC equivalent of an NX-OS `interface` template bundling L1/L2 protocol behaviors—**Link-Level (Speed/Auto-Neg/FEC)**, **CDP**, **LLDP**, **LACP**, **STP Interface (BPDU Guard/Filter)**, **MCP**, **Storm Control**, and **L2 Interface (VLAN scope)**—together with a pointer to an **AEP (`infraRsAttEntP`)**. Choosing the wrong IPG class (`Access Port` vs `Direct Port-Channel` vs `vPC`) or reusing a single PC/vPC IPG across multiple servers is one of the fastest ways to create LACP loops and cross-server outages.',
    keyConcepts: [
      { term: 'Three Distinct IPG Types in APIC', detail: '(1) **Leaf Access Port IPG (`infraAccPortGrp`)**: single non-bundled links (`IPG-ACC-SINGLE` on `Node 113 Eth1/5`); safely reusable across many independent single-homed servers. (2) **Direct Port-Channel IPG (`infraAccBndlGrp`, `lagT=link`)**: multi-link LAG to a *single* leaf (`Node 111 Eth1/15-16`). (3) **vPC IPG (`infraAccBndlGrp`, `lagT=node`)**: multi-chassis LAG spanning two leaves (`Node 111` + `Node 112`, e.g., `IPG-VPC-SRV-LACP`).' },
      { term: 'The Golden Rule of Bundle IPG Exclusivity (1 Host = 1 PC/vPC IPG)', detail: 'While `IPG-ACC-SINGLE` can safely serve dozens of single-homed servers, a **Port-Channel or vPC IPG MUST NEVER be shared across two different servers or downstream switches**. Every port referencing `IPG-VPC-SRV-LACP` becomes a member of the *same* `Po1` bundle on `Node 111/112`. Sharing one vPC IPG across Server-A (`Eth1/10`) and Server-B (`Eth1/11`) merges both servers into one LACP port-channel!' },
      { term: 'Link-Level Policy (fabricHIfPol) & FEC Matching', detail: 'Controls port speed (`1G`, `10G`, `25G`, `100G`), auto-negotiation (`on`/`off`), and Forward Error Correction (`inherit`, `cons-rs-fec`, `ieee-rs-fec`, `disable-fec`). On `N9K-C93180YC-FX3` `25GBASE-SR/LR` connections to Linux servers or ESXi hosts, FEC mismatches (`RS-FEC` vs `FC-FEC` vs `No-FEC`) leave optics glowing with zero L1 link-up.' },
      { term: 'Protocol Sub-Policies (CDP, LLDP, LACP, STP, MCP)', detail: 'EuroForge defaults: `LLDP` enabled Tx/Rx for topology/VMM discovery (`IPG-VPC-ESX-LACP` requires CDP or LLDP for DVS association); `CDP` enabled toward Cisco/VMware peers; `LACP Active` (`lacpLagPol`) on dynamic server/firewall LAGs; `BPDU Guard` (`stpIfPol`) on server access ports; `MCP` enabled on all non-L3Out L2 ports.' }
    ],
    architectureDetails: [
      {
        term: 'IPG Class Selection & Sub-Policy Wiring Matrix',
        title: 'IPG Class Selection & Sub-Policy Wiring Matrix',
        detail: 'EuroForge IPG Architecture (`uni/infra/funcprof`):\n```\n  [infraAccPortGrp: IPG-ACC-SINGLE] (Reusable across single-homed access hosts)\n     |-- Link: 25G-AUTO-FEC | CDP: ON | LLDP: ON | STP: BPDU-GUARD | MCP: ON | AEP-PROD-SERVERS\n\n  [infraAccBndlGrp (lagT=link): IPG-PC-STORAGE-01] (1:1 per single-leaf LAG)\n     |-- Link: 25G-AUTO-FEC | LACP: ACTIVE | LLDP: ON | MCP: ON | AEP-PROD-SERVERS\n\n  [infraAccBndlGrp (lagT=node): IPG-VPC-SRV-LACP] (1:1 per vPC Host/Switch)\n     |-- Link: 25G-AUTO-FEC | LACP: ACTIVE | LLDP: ON | MCP: ON | AEP-PROD-SERVERS\n```'
      },
      {
        term: 'L2 Interface Policy (l2IfPol) Global vs Port-Local VLAN Scope',
        title: 'L2 Interface Policy (l2IfPol) Global vs Port-Local VLAN Scope',
        detail: 'By default (`vlanScope=global`), `vlan-103` maps to one BD/EPG per leaf across all ports. Setting `vlanScope=portlocal` allows the same `vlan-103` encap on different ports of the same leaf to map to different EPGs (e.g., multi-tenant colocation), at the expense of higher internal VLAN consumption (`Hardware scale caveat: DOC_RELEASE_DEPENDENT`). EuroForge keeps `vlanScope=global` across `DC-ALPHA` unless a dedicated border translation design demands otherwise.'
      },
      {
        term: 'Precondition & Operational Risk Warning',
        title: 'Precondition & Operational Risk Warning',
        detail: 'Preconditions: Verify peer NIC speed/FEC capabilities (`25G RS-FEC` vs `No-FEC`), LACP capability (`802.3ad` vs `active-backup`), and confirm a unique vPC IPG name for every dual-homed host. Operational Risk: Sharing `IPG-VPC-SRV-LACP` across two separate hosts merges unrelated NICs into one logical vPC, triggering LACP PDU rejection, MAC flapping, and unpredictable traffic blackholing across both hosts.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: Never edit a live shared IPG (`IPG-ACC-SINGLE` or `IPG-L3OUT-WAN`) directly without cloning first. Create `IPG-VPC-SRV-LACP-NEW` or revert via APIC `configSnapshot`. If a FEC or LACP mode change drops a server port, switch the `infraRsHIfPol` or `infraRsLacpPol` reference back to the prior named policy (`POL-LINK-25G-AUTO`, `POL-LACP-ACTIVE`) to restore the port within seconds.'
      }
    ],
    cliConfigs: [
      {
        title: 'Inspect Access, Direct PC & vPC IPGs and Sub-Policy Bindings via moquery (Simulated evidence)',
        label: 'Inspect Access, Direct PC & vPC IPGs and Sub-Policy Bindings via moquery (Simulated evidence)',
        platform: 'Cisco APIC 6.0(x) Bash / moquery — Simulated evidence',
        code: `# (Simulated evidence) Device tested: 0
# Access Port IPG
moquery -c infraAccPortGrp -f 'infra.AccPortGrp.name=="IPG-ACC-SINGLE"'
moquery -c infraRsHIfPol -f 'infra.RsHIfPol.dn*"IPG-ACC-SINGLE"'

# Direct Port-Channel & vPC IPGs (lagT="link" vs lagT="node")
moquery -c infraAccBndlGrp -f 'infra.AccBndlGrp.name=="IPG-VPC-SRV-LACP"'
moquery -c infraRsLacpPol -f 'infra.RsLacpPol.dn*"IPG-VPC-SRV-LACP"'
moquery -c infraRsStpIfPol -f 'infra.RsStpIfPol.dn*"IPG-ACC-SINGLE"'
moquery -c infraRsMcpIfPol -f 'infra.RsMcpIfPol.dn*"IPG-VPC-SRV-LACP"'`
      },
      {
        title: 'Verify Realized Port-Channel, FEC, LLDP & LACP State on Node 111 (Simulated evidence)',
        label: 'Verify Realized Port-Channel, FEC, LLDP & LACP State on Node 111 (Simulated evidence)',
        platform: 'Cisco Nexus 9000 ACI Mode (Node 111 N9K-C93180YC-FX3) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show port-channel summary
show lacp interface Ethernet1/10
show interface Ethernet1/10 capabilities
show lldp neighbors interface Ethernet1/10`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `moquery` confirms `IPG-ACC-SINGLE` (`infraAccPortGrp`) links to `POL-STP-BPDU-GUARD`, `POL-LLDP-ON`, `POL-MCP-ON`, and `AEP-PROD-SERVERS`, while `IPG-VPC-SRV-LACP` (`infraAccBndlGrp`, `lagT="node"`) binds `POL-LACP-ACTIVE` and `Node 111` `show port-channel summary` reports `Po1(SU)` with `Eth1/10(P)`.',
    comparisonTable: {
      title: 'ACI Interface Policy Group (IPG) Types Compared',
      headers: ['Attribute', 'Access Port IPG (`infraAccPortGrp`)', 'Direct Port-Channel IPG (`lagT=link`)', 'vPC IPG (`lagT=node`)'],
      rows: [
        ['Leaf Topology', 'Single port on one leaf (`Node 113 Eth1/5`)', '2+ ports on ONE leaf (`Node 111 Eth1/15-16`)', 'Ports across TWO paired leaves (`Node 111 + 112 Eth1/10`)'],
        ['Reusability Across Hosts', 'Safe to reuse across many single-homed ports', 'MUST be 1:1 unique per port-channel bundle', 'MUST be 1:1 unique per vPC bundle'],
        ['`fvRsPathAtt` Target Path', '`paths-113/pathep-[eth1/5]`', '`paths-111/pathep-[IPG-PC-NAME]`', '`protpaths-111-112/pathep-[IPG-VPC-NAME]`'],
        ['Typical EuroForge Use Case', 'Single server, Linux `active-backup` NICs', 'Single-leaf SAN/backup array LAG', 'Dual-homed Linux LACP, ESXi DVS, HA Firewall']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Linux server dual-homed to Node 111 Eth1/10 and Node 112 Eth1/10 shows only one link active in bonding while the second link stays in individual/suspended state',
        causes: [
          'The IPG was accidentally created as a **Direct Port-Channel (`lagT=link`)** instead of a **vPC IPG (`lagT=node`)**, creating two independent single-leaf port-channels with different LACP System IDs.',
          'Alternatively, two separate servers were attached to the same `IPG-VPC-SRV-LACP` object.'
        ],
        resolution: [
          'Verify `moquery -c infraAccBndlGrp` shows `lagT="node"` (not `link`). If `lagT="link"`, recreate as a vPC IPG (`lagT="node"`) with a unique name per host and update `IFS-SRV-VPC-10` + `fvRsPathAtt`.',
          'Confirm `show lacp internal` shows identical vPC System MAC on both `Node 111` and `Node 112`.'
        ]
      },
      {
        symptom: '25G SFP28 link between Node 113 Eth1/5 and a bare-metal NIC remains down/notconnect despite good optical Tx/Rx power',
        causes: [
          'FEC mismatch between `N9K-C93180YC-FX3` (`cons-rs-fec` / `ieee-rs-fec`) and the server 25G NIC driver (`No-FEC` or `FC-FEC`).',
          'Auto-negotiation enabled on one end and forced `speed 25G` without auto-neg on the other.'
        ],
        resolution: [
          'Align `fabricHIfPol` `fecMode` (`ieee-rs-fec` vs `disable-fec`) and `autoNeg` (`on` vs `off`) to match the NIC optic specification (`25GBASE-SR` vs `DAC` twinax).'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Building Role-Specific Access, PC, and vPC IPGs Without Bundle Collision',
      objectives: [
        'Create reusable sub-policies (`POL-LINK-25G-AUTO`, `POL-LLDP-ON`, `POL-CDP-ON`, `POL-LACP-ACTIVE`, `POL-STP-BPDU-GUARD`, `POL-MCP-ON`).',
        'Wire `IPG-ACC-SINGLE` (`infraAccPortGrp`) and host-unique `IPG-VPC-SRV-LACP` (`infraAccBndlGrp`, `lagT=node`) and verify port-channel ID allocation on `Node 111/112`.'
      ],
      steps: [
        'Inspect existing Interface Policies under `Fabric > Access Policies > Policies > Interface`.',
        'Verify `lagT` attribute and `infraRsAttEntP` target on `IPG-VPC-SRV-LACP` vs `IPG-ACC-SINGLE`.',
        'Confirm `show port-channel summary` and `show lacp interface` on `Node 111` show active LACP negotiation.'
      ]
    },
    interviewQA: [
      {
        q: 'Why can IPG-ACC-SINGLE be safely shared across 20 standalone servers while IPG-VPC-SRV-LACP must be unique to a single dual-homed host?',
        a: 'B1-B2: An Access Port IPG only applies settings to individual ports, whereas a vPC IPG defines one logical port-channel bundle—sharing it merges separate hosts into the same bundle. Senior Detail: On `Node 113`, `IPG-ACC-SINGLE` (`infraAccPortGrp`) acts purely as a template, and `fvRsPathAtt` binds EPGs to `paths-113/pathep-[eth1/5]`. Conversely, `IPG-VPC-SRV-LACP` (`infraAccBndlGrp`, `lagT=node`) creates ONE virtual `Po` across `Node 111/112` and is itself the target of `fvRsPathAtt` (`protpaths-111-112/pathep-[IPG-VPC-SRV-LACP]`). Putting two hosts on one vPC IPG bridges their LACP streams into a single LAG and breaks both hosts. Follow-up: Does the same rule apply to Direct Port-Channels (`lagT=link`)? Yes—1:1 unique IPG per bundle.',
        difficulty: 'Foundation'
      },
      {
        q: 'What happens if an engineer enables LACP Active on IPG-VPC-SRV-LACP for a Linux server configured with bonding mode=1 (active-backup)?',
        a: 'B1-B2: The Linux server does not send LACP PDUs, so ACI keeps the vPC ports suspended unless LACP fallback/suspend-individual is disabled. Senior Detail: With `POL-LACP-ACTIVE` (`ctrl: susp-individual`), `Node 111` and `Node 112` expect `802.3ad` LACPDU replies on `Eth1/10`. Since Linux `mode=1` never speaks LACP, ACI suspends the member ports (`Eth1/10` state `S`), dropping all traffic! Linux `mode=1` requires two independent **Access Port IPGs** (`IPG-ACC-SINGLE`), NOT a vPC IPG. Follow-up: What if a peer uses `mac-pinning` (`ESXi`)? Use `LACP` mode `mac-pin` inside the vPC IPG (`IPG-VPC-ESX-LACP`).',
        difficulty: 'Intermediate'
      },
      {
        q: 'Explain how FEC and Auto-Negotiation inside fabricHIfPol cause silent link-down failures on 25G/100G CloudScale leaf ports.',
        a: 'B1-B2: On 25G and 100G optics/DACs, mismatched Forward Error Correction (RS-FEC vs FC-FEC vs Off) or auto-negotiation settings prevent the physical PCS layer from locking even when light is present. Senior Detail: `N9K-C93180YC-FX3` defaults `25G` ports to `autoNeg=on` and standard FEC (`cons-rs-fec` or `ieee-rs-fec` depending on optic/cable). Many bare-metal NICs or older transceivers disable auto-neg or require `FC-FEC`/`No-FEC` on short `25GBASE-SR` or passive `DAC` cables. Without matching `fabricHIfPol` settings, DOM shows normal Tx/Rx dBm while `show interface` remains `linkFlap`/`notconnect`. Follow-up: Why avoid editing FEC on a shared `IPG-ACC-SINGLE`? Changing `fabricHIfPol` in a shared IPG flaps every port referencing it.',
        difficulty: 'Senior'
      },
      {
        q: 'A peer asks whether to deploy one vPC IPG with LLDP disabled and CDP enabled for all Linux, ESXi, and firewall connections in Pod 1. Critique this choice.',
        a: 'B1-B2: Disabling LLDP breaks Linux/hypervisor discovery and VMM DVS automation, and sharing one vPC IPG across all devices is a critical topology error. Senior Detail: First, sharing one vPC IPG merges servers, ESXi, and `FW-ALPHA-HA` into one broken LACP bundle. Second, disabling LLDP blinds `LLDP`-only Linux `lldpd`, non-Cisco hypervisors, and `VMM-DOM-VMWARE` when ESXi hosts use standard/LLDP DVS discovery (CDP works on Cisco UCS/ESXi, but non-Cisco NICs/appliances rely on LLDP). Third, firewalls and bare-metal servers need distinct `STP BPDU`, `storm-control`, and `LACP` timers. EuroForge separates `IPG-VPC-SRV-LACP`, `IPG-VPC-ESX-LACP`, and `IPG-VPC-FW-HA` with LLDP enabled on all server/ESXi IPGs. Follow-up: Should CDP/LLDP be enabled toward untrusted external WAN routers on `IPG-L3OUT-WAN`? Keep LLDP/CDP controlled per security policy on WAN demarcation.',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Cisco APIC Layer 2 Networking Configuration Guide 6.0(x)', url: REFS.aciL2Guide60 },
      { label: 'Cisco ACI Access Policies Overview (Doc ID 213936)', url: REFS.aciAccessOverview }
    ]
  });

  // =========================================================================
  // 4. aci5d3-acc-aep-domains-vlan-pools
  // =========================================================================
  addTopic(cisco, CAT, SUB_ACC, {
    id: 'aci5d3-acc-aep-domains-vlan-pools',
    title: 'Attachable Access Entity Profiles (infraAttEntityP), Physical Domains (physDomP) & Static vs Dynamic VLAN Pools (fvnsVlanInstP)',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Architect Attachable Access Entity Profiles (AEP), Physical/VMM/L3Out Domains, and Static vs Dynamic VLAN Pools across Pod 1 without pool overlap collisions.',
    tags: ['AEP', 'infraAttEntityP', 'physDomP', 'vmmDomP', 'l3extDomP', 'fvnsVlanInstP', 'VLAN Pool'],
    overview: 'In APIC, the **Attachable Access Entity Profile (`infraAttEntityP`)**, **Domain (`physDomP`, `vmmDomP`, `l3extDomP`, `l2extDomP`)**, and **VLAN Pool (`fvnsVlanInstP`)** form the authorization and encapsulation boundary of the fabric. An AEP groups interface policy groups by workload role (`AEP-PROD-SERVERS`, `AEP-VMWARE-ESX`, `AEP-BORDER-WAN`) and associates them with one or more Domains; each Domain owns a VLAN Pool specifying *which VLAN numbers are valid* and *who allocates them* (`static` operator-assigned vs `dynamic` APIC-VMM-assigned).',
    keyConcepts: [
      { term: 'AEP (infraAttEntityP) as Role-Based Fabric Boundary', detail: 'An AEP does NOT hold VLANs directly; it connects physical/virtual ports (via IPGs) to Domains (`infraRsDomP`). EuroForge maintains three isolated AEPs: `AEP-PROD-SERVERS` -> `PHYS-DOM-PROD`, `AEP-VMWARE-ESX` -> `VMM-DOM-VMWARE` (+ optionally `PHYS-DOM-PROD` only if ESXi boot/MGMT uses static physical bindings), and `AEP-BORDER-WAN` -> `L3DOM-WAN-BGP`.' },
      { term: 'Four Domain Classes & Strict Type Matching', detail: '`physDomP` (`PHYS-DOM-PROD`) authorizes bare-metal EPG `fvRsPathAtt` bindings; `vmmDomP` (`VMM-DOM-VMWARE`) authorizes vCenter DVS port-group automation; `l3extDomP` (`L3DOM-WAN-BGP`) authorizes L3Out routed subinterfaces/SVIs; `l2extDomP` authorizes legacy bridged L2Out trunks. Binding an EPG to `L3DOM-WAN-BGP` or binding an L3Out to `PHYS-DOM-PROD` fails validation immediately.' },
      { term: 'Static vs Dynamic VLAN Pools (fvnsVlanInstP)', detail: 'A **Static VLAN Pool** (`allocMode="static"`, e.g., `VP-PHYS-STATIC` `vlan 101-120` and `VP-L3OUT-STATIC` `vlan 3901-3910`) requires the engineer to specify `vlan-103` explicitly inside `fvRsPathAtt` or L3Out path configs. A **Dynamic VLAN Pool** (`allocMode="dynamic"`, e.g., `VP-VMM-DYN` `vlan 1100-1199`) lets APIC auto-assign an unused VLAN from the pool whenever `EPG-APP` associates with `VMM-DOM-VMWARE`.' },
      { term: 'VLAN Pool Overlap & Shared Pool Collisions', detail: 'Never let `VP-PHYS-STATIC` and `VP-VMM-DYN` share overlapping VLAN numbers on the same leaf unless intentional static-override is required (and even then, static and dynamic `fvnsEncapBlk` inside the same pool or overlapping pools on one leaf cause `encap-already-in-use` or `F0467` faults if APIC VMM picks a VLAN already statically bound!). EuroForge keeps ranges strictly disjoint: `101-120` (Physical), `1100-1199` (VMM Dynamic), `3901-3910` (L3Out).' }
    ],
    architectureDetails: [
      {
        term: 'EuroForge Domain & Non-Overlapping VLAN Pool Matrix',
        title: 'EuroForge Domain & Non-Overlapping VLAN Pool Matrix',
        detail: 'Pod 1 Disjoint Pool Design:\n```\n  [AEP-PROD-SERVERS] ---> [PHYS-DOM-PROD]  ---> [VP-PHYS-STATIC]  (vlan 101-120, static)\n  [AEP-VMWARE-ESX]   ---> [VMM-DOM-VMWARE] ---> [VP-VMM-DYN]      (vlan 1100-1199, dynamic)\n  [AEP-BORDER-WAN]   ---> [L3DOM-WAN-BGP]  ---> [VP-L3OUT-STATIC] (vlan 3901-3910, static)\n  *Reserved Untouchable Range: Infra VLAN 3967 + Leaf Internal VLANs (3968-4094)*\n```'
      },
      {
        term: 'Hybrid Static + Dynamic Encap Blocks Within a Single VMM Pool',
        title: 'Hybrid Static + Dynamic Encap Blocks Within a Single VMM Pool',
        detail: 'A single `fvnsVlanInstP` can contain multiple `fvnsEncapBlk` children—for example, `vlan 1100-1199` (`allocMode="dynamic"`) for automatic EPG port-groups plus a non-overlapping `vlan 105-109` (`allocMode="static"`) block if an ESXi host requires a pre-pinned static VMkernel VLAN (e.g., vMotion or ESXi management) via `fvRsDomAtt` static encap override inside VMM.'
      },
      {
        term: 'Precondition & Operational Risk Warning',
        title: 'Precondition & Operational Risk Warning',
        detail: 'Preconditions: Maintain an authoritative VLAN Registry assigning disjoint blocks per Domain (`101-120`, `1100-1199`, `3901-3910`) and explicitly blocking Infrastructure VLAN `3967`. Operational Risk: Shrinking a `fvnsEncapBlk` range or changing a pool’s `allocMode` from `static` to `dynamic` (or deleting a `infraRsDomP` link on `AEP-PROD-SERVERS`) immediately withdraws every active EPG encap in that range across all leaves in Pod 1.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: Before editing `VP-PHYS-STATIC` or `AEP-PROD-SERVERS` domain links, export the MIT subtree (`uni/infra/vlanns-[VP-PHYS-STATIC]-static` and `uni/infra/attentp-AEP-PROD-SERVERS`) and create an APIC `configSnapshot`. If shrinking or editing a VLAN block triggers `F0467` on `EPG-DB`, immediately restore the prior `fvnsEncapBlk` `from`/`to` bounds or roll back the snapshot.'
      }
    ],
    cliConfigs: [
      {
        title: 'Create AEP, Physical/VMM Domains & Static/Dynamic VLAN Pools via APIC REST JSON (Simulated evidence)',
        label: 'Create AEP, Physical/VMM Domains & Static/Dynamic VLAN Pools via APIC REST JSON (Simulated evidence)',
        platform: 'Cisco APIC 6.0(x) REST API Payload — Simulated evidence',
        code: `# (Simulated evidence) Device tested: 0
# 1. Static VLAN Pool VP-PHYS-STATIC (vlan 101-120)
# POST /api/mo/uni/infra/vlanns-[VP-PHYS-STATIC]-static.json
{
  "fvnsVlanInstP": {
    "attributes": { "name": "VP-PHYS-STATIC", "allocMode": "static" },
    "children": [
      { "fvnsEncapBlk": { "attributes": { "name": "prod-static", "from": "vlan-101", "to": "vlan-120", "allocMode": "static" } } }
    ]
  }
}

# 2. Physical Domain PHYS-DOM-PROD -> VP-PHYS-STATIC
# POST /api/mo/uni/phys-PHYS-DOM-PROD.json
{
  "physDomP": {
    "attributes": { "name": "PHYS-DOM-PROD" },
    "children": [
      { "infraRsVlanNs": { "attributes": { "tDn": "uni/infra/vlanns-[VP-PHYS-STATIC]-static" } } }
    ]
  }
}

# 3. AEP-PROD-SERVERS -> PHYS-DOM-PROD
# POST /api/mo/uni/infra/attentp-AEP-PROD-SERVERS.json
{
  "infraAttEntityP": {
    "attributes": { "name": "AEP-PROD-SERVERS" },
    "children": [
      { "infraRsDomP": { "attributes": { "tDn": "uni/phys-PHYS-DOM-PROD" } } }
    ]
  }
}`
      },
      {
        title: 'Verify VLAN Pool Allocations, Dynamic VMM Encaps & Overlap Checks via moquery (Simulated evidence)',
        label: 'Verify VLAN Pool Allocations, Dynamic VMM Encaps & Overlap Checks via moquery (Simulated evidence)',
        platform: 'Cisco APIC 6.0(x) Bash / moquery — Simulated evidence',
        code: `# (Simulated evidence) Device tested: 0
moquery -c fvnsVlanInstP
moquery -c fvnsEncapBlk | egrep "dn|from|to|allocMode"
moquery -c vmmEpPD | egrep "dn|encap|epgPKey"`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `moquery -c fvnsEncapBlk` displays strictly disjoint ranges (`VP-PHYS-STATIC`: `vlan-101..120 static`, `VP-VMM-DYN`: `vlan-1100..1199 dynamic`, `VP-L3OUT-STATIC`: `vlan-3901..3910 static`), and `vmmEpPD` shows dynamic VLANs assigned from `1100-1199` for `EPG-APP` without colliding with `101-120`.',
    comparisonTable: {
      title: 'Static vs Dynamic VLAN Pools & Domain Types in Cisco ACI',
      headers: ['Dimension', 'Static VLAN Pool (`allocMode=static`)', 'Dynamic VLAN Pool (`allocMode=dynamic`)', 'L3Out Static VLAN Pool (`l3extDomP`)'],
      rows: [
        ['Allocation Authority', 'Network Engineer in `fvRsPathAtt`', 'APIC VMM Manager (`VCENTER-ALPHA-01`)', 'Network Engineer in `l3extRsPathL3OutAtt`'],
        ['Typical Domain Binding', '`physDomP` (`PHYS-DOM-PROD`) or `l2extDomP`', '`vmmDomP` (`VMM-DOM-VMWARE`)', '`l3extDomP` (`L3DOM-WAN-BGP`)'],
        ['EuroForge Range', '`VP-PHYS-STATIC` (`vlan 101-120`)', '`VP-VMM-DYN` (`vlan 1100-1199`)', '`VP-L3OUT-STATIC` (`vlan 3901-3910`)'],
        ['Failure Mode If Misconfigured', 'Missing encap in pool -> `F0467` invalid-path', 'Pool exhaustion or overlap with static VLAN -> VMM deploy fault', 'Wrong domain type (`physDomP` on L3Out) -> `F0469` / routing down']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Associating EPG-APP to VMM-DOM-VMWARE fails to create a DVS port-group VLAN in VCENTER-ALPHA-01',
        causes: [
          '`VP-VMM-DYN` `fvnsEncapBlk` was accidentally created with `allocMode="static"` instead of `dynamic`.',
          'All VLANs in `VP-VMM-DYN` are exhausted or `AEP-VMWARE-ESX` lacks `infraRsDomP` to `VMM-DOM-VMWARE`.'
        ],
        resolution: [
          'Inspect `moquery -c fvnsEncapBlk` on `VP-VMM-DYN` and verify `allocMode="dynamic"` (`vlan 1100-1199`).',
          'Check `moquery -c vmmEpPD` and confirm `AEP-VMWARE-ESX` links to `uni/vmmp-VMware/dom-VMM-DOM-VMWARE`.'
        ]
      },
      {
        symptom: 'Two physical EPGs (EPG-DB and EPG-DEV-APP) fail deployment on Node 111 with encap-already-in-use',
        causes: [
          'Two different `physDomP` domains with overlapping `vlan-103` pools were attached to the same leaf under `vlanScope=global`, causing `Node 111` to reject duplicate `vlan-103` -> different BD/EPG mappings.'
        ],
        resolution: [
          'Keep global-scope VLAN IDs unique per EPG (`EPG-DB` = `vlan-103`, `EPG-DEV-APP` = `vlan-201`) across `VP-PHYS-STATIC` and `VP-DEV-STATIC`.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Segregating Physical, VMM Dynamic & L3Out VLAN Pools Across Pod 1 AEPs',
      objectives: [
        'Provision `VP-PHYS-STATIC`, `VP-VMM-DYN`, and `VP-L3OUT-STATIC` with strictly disjoint ranges.',
        'Verify `AEP-PROD-SERVERS`, `AEP-VMWARE-ESX`, and `AEP-BORDER-WAN` each link exclusively to their intended domain class.'
      ],
      steps: [
        'Query `fvnsVlanInstP` and `fvnsEncapBlk` to verify zero overlap across `101-120`, `1100-1199`, `3901-3910`, and `3967`.',
        'Verify `EPG-APP` receives a dynamic VLAN from `1100-1199` when linked to `VMM-DOM-VMWARE`, while `EPG-DB` uses static `vlan-103` via `PHYS-DOM-PROD`.'
      ]
    },
    interviewQA: [
      {
        q: 'What is the difference between a Static VLAN Pool and a Dynamic VLAN Pool in Cisco ACI?',
        a: 'B1-B2: In a Static VLAN Pool, engineers manually pick the VLAN ID per EPG static binding; in a Dynamic VLAN Pool, APIC automatically picks an available VLAN ID for VMM integration. Senior Detail: `VP-PHYS-STATIC` (`allocMode=static`, `101-120`) supports `PHYS-DOM-PROD` where `fvRsPathAtt` specifies `vlan-103` on `Eth1/10`. `VP-VMM-DYN` (`allocMode=dynamic`, `1100-1199`) backs `VMM-DOM-VMWARE` so APIC allocates a free VLAN on `VCENTER-ALPHA-01` DVS when `EPG-APP` attaches to `VMM-DOM-VMWARE`—removing manual VLAN tracking per VM port-group. Follow-up: Can a static pool be attached to a `VMM` domain? Only for explicit static encap overrides (`encap` pinned under `fvRsDomAtt`), not for automatic dynamic port-group allocation.',
        difficulty: 'Foundation'
      },
      {
        q: 'Why can two EPGs on the same leaf not share VLAN 103 even if they sit in different Tenants (TEN-PRODUCTION vs TEN-DEVELOPMENT)?',
        a: 'B1-B2: By default, VLAN IDs on an ACI leaf have global switch significance, so VLAN 103 can only map to one EPG/BD per leaf unless port-local VLAN scope is enabled. Senior Detail: With default `l2IfPol` `vlanScope=global`, `Node 111` builds one global CAM table mapping `encap vlan-103` -> `EPG-DB` (`BD-DB-103`). Attempting to bind `vlan-103` to `EPG-DEV-APP` on another port of `Node 111` triggers an `encap-already-in-use` fault (`F0467`). Follow-up: When is `vlanScope=portlocal` used? Only on multi-tenant border ports where overlapping customer VLAN tags must enter separate EPGs on the same leaf.',
        difficulty: 'Intermediate'
      },
      {
        q: 'What happens if an ESXi host connects through AEP-VMWARE-ESX and also needs a static physical VLAN for management or vMotion before vCenter is reachable?',
        a: 'B1-B2: You either bind a Physical Domain alongside the VMM Domain on `AEP-VMWARE-ESX` (using disjoint VLAN ranges) or use a static encap block inside the VMM pool / pre-boot `infraGeneric` mapping. Senior Detail: EuroForge avoids `infraGeneric` surprises by keeping ESXi management/vMotion in a disjoint static block (`vlan 105-106` inside `VP-PHYS-STATIC`) and associating `PHYS-DOM-PROD` ONLY to the bootstrap/MGMT EPG, OR pinning static VMkernel VLANs inside `VMM-DOM-VMWARE` using a static `fvnsEncapBlk` block (`105-106 static` alongside `1100-1199 dynamic`) so `1100-1199` never collides. Follow-up: Why must the static and dynamic blocks never overlap? APIC does not reserve static VLANs out of an overlapping dynamic pool unless excluded, causing runtime VMM collision faults.',
        difficulty: 'Senior'
      },
      {
        q: 'An engineer proposes merging PHYS-DOM-PROD and L3DOM-WAN-BGP onto a single AEP-FABRIC so border leaves and server leaves share one template. Explain why this fails governance.',
        a: 'B1-B2: Merging server Physical Domains and WAN L3Out Domains into one AEP allows L3Out border ports to carry production L2 server VLANs and exposes server ports to L3Out VLANs. Senior Detail: In EuroForge `Pod 1`, `ALPHA-BL-105/106` (`AEP-BORDER-WAN`) peer eBGP (`AS 65100` <-> `65500`) to `WAN-RTR-01/02` using `VP-L3OUT-STATIC` (`3901-3910`). Merging AEPs means any accidental `infraGeneric` mapping or mis-targeted `fvRsPathAtt` can leak server L2 segments toward WAN border trunks or pollute leaf internal VLAN tables across all leaves. Strict AEP separation (`AEP-PROD-SERVERS`, `AEP-VMWARE-ESX`, `AEP-BORDER-WAN`) enforces zero cross-role leakage. Follow-up: How can you verify an AEP only touches its intended domain? Audit `moquery -c infraRsDomP` per AEP in CI/CD validation.',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Cisco APIC Layer 2 Networking Configuration Guide 6.0(x)', url: REFS.aciL2Guide60 },
      { label: 'Cisco APIC and VMware vCenter Integration Guide 6.0(x)', url: REFS.aciVmm60 }
    ]
  });

  // =========================================================================
  // 5. aci5d3-acc-static-binding-encapsulation
  // =========================================================================
  addTopic(cisco, CAT, SUB_ACC, {
    id: 'aci5d3-acc-static-binding-encapsulation',
    title: 'EPG Domain Association (fvRsDomAtt), Static Path Binding (fvRsPathAtt), regular Tagged vs native 802.1P vs untagged Encapsulations',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Master Tenant EPG static attachment bindings (fvRsDomAtt + fvRsPathAtt), wire-level 802.1Q behavior across regular, native (802.1P), and untagged modes, and deployment immediacy flags (immediate vs lazy).',
    tags: ['fvRsDomAtt', 'fvRsPathAtt', 'regular', 'native', 'untagged', '802.1P', 'Static Binding'],
    overview: 'Even with a complete Fabric Access Policy chain, an EPG receives zero traffic on a physical port until two Tenant MIT objects exist under `fvAEPg`: **Domain Association (`fvRsDomAtt`)** and **Static Path Binding (`fvRsPathAtt`)**. Under `fvRsPathAtt`, choosing the wrong encapsulation **mode**—`regular` (Trunk), `native` (802.1P), or `untagged` (Access)—determines whether the leaf expects `802.1Q` headers on ingress and whether it strips or preserves tags on egress.',
    keyConcepts: [
      { term: 'Dual Requirement: fvRsDomAtt + fvRsPathAtt', detail: '`fvRsDomAtt` links `EPG-DB` to `PHYS-DOM-PROD` (authorizing the VLAN pool), while `fvRsPathAtt` binds `EPG-DB` to a specific port or vPC (`protpaths-111-112/pathep-[IPG-VPC-SRV-LACP]`) with `encap="vlan-103"`. Creating `fvRsPathAtt` without `fvRsDomAtt` leaves the binding un-deployed with fault `F0469` (`domain-not-configured`).' },
      { term: 'regular (Tagged Trunk) Mode', detail: 'Equivalent to `switchport trunk allowed vlan 103`. On ingress, the leaf accepts frames tagged with `802.1Q VLAN 103`; on egress, it sends frames tagged with `VLAN 103`. Multiple `regular` EPGs can share the same trunk port (`EPG-DB` `vlan-103` + `EPG-ERP-MFG` `vlan-104`).' },
      { term: 'native (802.1P) vs untagged (Access) Mode', detail: '**`untagged` (Access)**: Accepts untagged ingress frames and transmits untagged egress frames (`Node 113 Eth1/5` for `EPG-WEB` `vlan-101`); strictly 1 untagged/native EPG per port, and traditionally used on pure access ports without tagged VLANs. **`native` (802.1P)**: Accepts untagged (or `802.1P` VLAN `0` priority-tagged) frames on ingress and transmits untagged frames on egress while allowing other `regular` tagged EPGs on the same trunk (e.g., PXE boot / bare-metal management untagged + tagged workload VLANs).' },
      { term: 'Deployment Immediacy (instrImedcy) & Resolution Immediacy', detail: 'In `fvRsPathAtt`, `instrImedcy="immediate"` pushes the `PI/PD` VLAN and policy CAM entries to leaf hardware right away (recommended for bare-metal servers so ARP/PXE works instantly); `instrImedcy="lazy"` (`on-demand`) waits for LLDP/CDP/packet resolution or port-up, reducing CAM consumption on unused ports but delaying initial packet bring-up if LLDP is absent.' }
    ],
    architectureDetails: [
      {
        term: 'Wire-Level 802.1Q Framing Behavior Across Encapsulation Modes',
        title: 'Wire-Level 802.1Q Framing Behavior Across Encapsulation Modes',
        detail: 'Ingress & Egress Tagging Matrix on `Node 111 Eth1/10` (`encap vlan-103`):\n```\n  Mode: regular  | Ingress: Must carry 802.1Q tag 103  | Egress: Tagged 802.1Q 103   | Coexists w/ tagged EPGs: YES\n  Mode: native   | Ingress: Untagged or 802.1P (tag 0)| Egress: Untagged (no tag)   | Coexists w/ tagged EPGs: YES (Max 1 native)\n  Mode: untagged | Ingress: Untagged only            | Egress: Untagged (no tag)   | Coexists w/ tagged EPGs: NO/Access intent\n```'
      },
      {
        term: 'One Native/Untagged EPG Per Physical Port Enforcement',
        title: 'One Native/Untagged EPG Per Physical Port Enforcement',
        detail: 'Because an untagged Ethernet frame carries zero VLAN identifier, a leaf port cannot distinguish which EPG an untagged frame belongs to if two EPGs are configured as `native` or `untagged` on `Eth1/10`. APIC blocks the second `native`/`untagged` static binding on the same path with fault `F0467` (`multiple-untagged-epg` / `native-vlan-conflict`).'
      },
      {
        term: 'Precondition & Operational Risk Warning',
        title: 'Precondition & Operational Risk Warning',
        detail: 'Preconditions: Verify the server NIC `802.1Q` subinterface/bonding config (`eth0.103` tagged vs `eth0` untagged) before selecting `regular`, `native`, or `untagged`, and verify `fvRsDomAtt` is already present on the EPG. Operational Risk: Flipping an active `fvRsPathAtt` mode from `regular` to `untagged` (or vice versa) immediately drops all host traffic because tagged frames arriving on an `untagged` binding—or untagged frames arriving on a `regular` binding—are silently discarded at leaf ingress.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: Capture `moquery -c fvRsPathAtt` for the target EPG before altering `mode` or `encap`. If a host loses connectivity after switching `regular` <-> `native`/`untagged`, revert `fvRsPathAtt` `mode` back to its documented value via REST POST/PATCH within 10 seconds and clear stale endpoint cache if required (`clear endpoint`).'
      }
    ],
    cliConfigs: [
      {
        title: 'Bind EPG-WEB (untagged) and EPG-DB / EPG-ERP-MFG (regular + native) via APIC REST JSON (Simulated evidence)',
        label: 'Bind EPG-WEB (untagged) and EPG-DB / EPG-ERP-MFG (regular + native) via APIC REST JSON (Simulated evidence)',
        platform: 'Cisco APIC 6.0(x) REST API Payload — Simulated evidence',
        code: `# (Simulated evidence) Device tested: 0
# 1. EPG-WEB: Domain Assoc + Untagged Access Binding on Node 113 Eth1/5
# POST /api/mo/uni/tn-TEN-PRODUCTION/ap-AP-ERP-3TIER/epg-EPG-WEB.json
{
  "fvAEPg": {
    "attributes": { "name": "EPG-WEB" },
    "children": [
      { "fvRsDomAtt": { "attributes": { "tDn": "uni/phys-PHYS-DOM-PROD" } } },
      { "fvRsPathAtt": {
          "attributes": {
            "tDn": "topology/pod-1/paths-113/pathep-[eth1/5]",
            "encap": "vlan-101",
            "mode": "untagged",
            "instrImedcy": "immediate"
          }
      } }
    ]
  }
}

# 2. EPG-DB (regular tagged vlan-103) + EPG-ERP-MFG (native vlan-104) on vPC IPG-VPC-SRV-LACP
# POST /api/mo/uni/tn-TEN-PRODUCTION/ap-AP-ERP-3TIER/epg-EPG-DB.json
{
  "fvAEPg": {
    "attributes": { "name": "EPG-DB" },
    "children": [
      { "fvRsDomAtt": { "attributes": { "tDn": "uni/phys-PHYS-DOM-PROD" } } },
      { "fvRsPathAtt": {
          "attributes": {
            "tDn": "topology/pod-1/protpaths-111-112/pathep-[IPG-VPC-SRV-LACP]",
            "encap": "vlan-103",
            "mode": "regular",
            "instrImedcy": "immediate"
          }
      } }
    ]
  }
}`
      },
      {
        title: 'Verify Leaf Port Mode, Native Tagging & Immediacy State on Node 111/113 (Simulated evidence)',
        label: 'Verify Leaf Port Mode, Native Tagging & Immediacy State on Node 111/113 (Simulated evidence)',
        platform: 'Cisco Nexus 9000 ACI Mode (Node 111 / Node 113) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show interface Ethernet1/5 switchport
show vlan extended | grep -E "101|103|104"
moquery -c fvRsPathAtt -f 'fv.RsPathAtt.dn*"EPG-DB"'
moquery -c fvRsDomAtt -f 'fv.RsDomAtt.dn*"EPG-DB"'`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `Node 113 Eth1/5` operates in untagged access mode for `EPG-WEB` (`vlan-101`), while `Node 111/112 Po1` (`IPG-VPC-SRV-LACP`) carries `EPG-DB` (`vlan-103`, `regular` tagged) alongside `EPG-ERP-MFG` (`vlan-104`, `native` 802.1P) with `instrImedcy="immediate"` and zero `F0467`/`F0469` faults.',
    comparisonTable: {
      title: 'ACI Static Path Binding Encapsulation Modes (`fvRsPathAtt`)',
      headers: ['Property', '`regular` (Trunk)', '`native` (802.1P)', '`untagged` (Access)'],
      rows: [
        ['Ingress Frame Expectation', 'Must contain `802.1Q` VLAN tag matching `encap`', 'Untagged or `802.1P` (VLAN `0`) frame', 'Untagged frame only'],
        ['Egress Frame Format', 'Tagged with `802.1Q` VLAN ID (`vlan-103`)', 'Untagged (tag stripped at leaf egress)', 'Untagged (tag stripped at leaf egress)'],
        ['Multiple EPGs on Same Port', 'Yes (multiple `regular` + max 1 `native`)', 'Yes (1 `native` + multiple `regular` trunks)', 'Single access EPG intent (max 1 untagged/native)'],
        ['Typical EuroForge Workload', 'Tagged Linux `bond0.103`, ESXi, external switch trunks', 'Bare-metal PXE/management + tagged app VLANs', 'Legacy single-NIC bare-metal server (`Node 113 Eth1/5`)']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Bare-metal server on Node 113 Eth1/5 receives DHCP/ARP only when configured without VLAN tagging on OS NIC, or fails completely when server sends tagged vlan-101',
        causes: [
          '`fvRsPathAtt` on `EPG-WEB` was configured as `mode="untagged"` while the server NIC was configured with `eth0.101` (`802.1Q` tagged), or vice versa (`mode="regular"` against an untagged OS interface).'
        ],
        resolution: [
          'Match `fvRsPathAtt` `mode` to the host NIC config: use `mode="untagged"` for untagged OS NICs or `mode="regular"` for `eth0.101` tagged subinterfaces.'
        ]
      },
      {
        symptom: 'Adding EPG-ERP-MFG (vlan-104, mode=native) to IPG-VPC-SRV-LACP fails with fault F0467',
        causes: [
          'Another EPG (e.g., `EPG-WEB` `vlan-101`) is already bound to `IPG-VPC-SRV-LACP` with `mode="native"` or `mode="untagged"`.'
        ],
        resolution: [
          'Inspect `moquery -c fvRsPathAtt -f \'fv.RsPathAtt.tDn*"IPG-VPC-SRV-LACP"\'` and ensure at most ONE EPG uses `native`/`untagged`; convert the other to `mode="regular"`.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Validating regular, native (802.1P), and untagged Encapsulations on Pod 1 Ports',
      objectives: [
        'Deploy `EPG-WEB` (`vlan-101`, `untagged`) on `Node 113 Eth1/5` and `EPG-DB` (`vlan-103`, `regular`) + `EPG-ERP-MFG` (`vlan-104`, `native`) on `IPG-VPC-SRV-LACP`.',
        'Verify hardware VLAN programming and observe the APIC block when adding a second `native` binding to the same bundle.'
      ],
      steps: [
        'Verify `fvRsDomAtt` -> `PHYS-DOM-PROD` exists on `EPG-WEB`, `EPG-DB`, and `EPG-ERP-MFG`.',
        'Apply `fvRsPathAtt` with `instrImedcy="immediate"` and inspect `show interface switchport` and `show vlan extended` on `Node 111` and `Node 113`.',
        'Test adding a conflicting second `native` EPG on `IPG-VPC-SRV-LACP` to observe `F0467` rejection, then revert cleanly.'
      ]
    },
    interviewQA: [
      {
        q: 'What is the operational difference between mode="native" (802.1P) and mode="untagged" (Access) in an ACI fvRsPathAtt binding?',
        a: 'B1-B2: Both send and receive untagged traffic for one VLAN, but `native` is designed to sit on a trunk alongside tagged `regular` EPGs while `untagged` is for pure single-EPG access ports. Senior Detail: With `mode="untagged"`, `Node 113 Eth1/5` serves `EPG-WEB` (`vlan-101`) as a traditional access port. With `mode="native"` (`802.1P`), `Node 111/112 Po1` strips `vlan-104` tags on egress and accepts untagged (or priority-tagged `802.1P`) frames on ingress while simultaneously carrying `regular` tagged `vlan-103` (`EPG-DB`). Follow-up: How many `native` or `untagged` EPGs can share one port? Strictly one—multiple untagged EPGs on a single port trigger `F0467`.',
        difficulty: 'Foundation'
      },
      {
        q: 'Why should bare-metal static path bindings normally set Deployment Immediacy (instrImedcy) to "immediate" instead of "on-demand" (lazy)?',
        a: 'B1-B2: `immediate` pre-programs the VLAN and policy on the leaf right away, whereas `on-demand` waits until the port/neighbor resolves and can delay silent hosts or PXE boot. Senior Detail: With `instrImedcy="immediate"`, `Node 111` installs `PI/PD` VLAN `103` and `EPG-DB` zoning rules into TCAM as soon as the policy commits—so a server sending a first ARP or PXE DHCP discover immediately gets forwarded. With `lazy`, silent hosts without LLDP/CDP or slow-booting NICs can miss initial packets until resolution completes. Follow-up: When is `lazy` useful? High-scale VMM domains (`VMM-DOM-VMWARE`) where hundreds of EPGs shouldn’t consume TCAM on ESXi leaves that host zero VMs in that port-group.',
        difficulty: 'Intermediate'
      },
      {
        q: 'An engineer creates fvRsPathAtt on EPG-DB pointing to IPG-VPC-SRV-LACP with encap vlan-103, yet show vlan extended on Node 111 is empty. What tenant-side link is typically missing?',
        a: 'B1-B2: They forgot to attach the Physical Domain (`fvRsDomAtt` -> `PHYS-DOM-PROD`) to `EPG-DB`. Senior Detail: `fvRsPathAtt` only specifies *where* (`Node 111/112` bundle) and *which encap* (`vlan-103`), whereas `fvRsDomAtt` authorizes the EPG to pull `vlan-103` from `PHYS-DOM-PROD` (`VP-PHYS-STATIC`). Without `fvRsDomAtt`, APIC cannot validate the VLAN pool against `AEP-PROD-SERVERS`, raises fault `F0469` (`domain-not-configured`), and leaves `Node 111` hardware tables unprogrammed. Follow-up: Does `fvRsDomAtt` alone program any port? No—both `fvRsDomAtt` and `fvRsPathAtt` are mandatory for static bindings.',
        difficulty: 'Senior'
      },
      {
        q: 'A legacy server migration requires converting Node 113 Eth1/5 from untagged vlan-101 (EPG-WEB) to a dual-VLAN trunk carrying untagged vlan-101 plus tagged vlan-102 (EPG-APP) with minimal outage. Plan the exact cutover.',
        a: 'B1-B2: Convert `EPG-WEB` from `untagged` to `native` (`802.1P`) first while keeping `vlan-101` untagged on the wire, then add `EPG-APP` (`vlan-102`, `regular`) before configuring `eth0.102` on the Linux host. Senior Detail: Changing `EPG-WEB` `fvRsPathAtt` from `mode="untagged"` to `mode="native"` preserves untagged wire framing for `10.101.1.x` while lifting the single-access-port restriction. Once `EPG-APP` (`fvRsDomAtt: PHYS-DOM-PROD`, `fvRsPathAtt: vlan-102, regular`) is committed and verified in `show vlan extended`, add `eth0.102` on the host OS. Rollback: keep `EPG-WEB` untouched or remove `EPG-APP` `fvRsPathAtt` and revert `mode="untagged"` if needed. Follow-up: Why not switch `EPG-WEB` to `regular`? That would instantly break untagged `10.101.1.x` traffic until the host NIC was reconfigured.',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Cisco APIC Layer 2 Networking Configuration Guide 6.0(x)', url: REFS.aciL2Guide60 },
      { label: 'Cisco APIC REST API Configuration Guide 6.0(x)', url: REFS.aciRest60 }
    ]
  });

  // =========================================================================
  // 6. aci5d3-acc-workflows-01-to-05-servers
  // =========================================================================
  addTopic(cisco, CAT, SUB_ACC, {
    id: 'aci5d3-acc-workflows-01-to-05-servers',
    title: 'ACI Connection Workflows #01–#05: Single Physical Server, Tagged/Untagged Ports, Linux Active-Backup & LACP',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Execute standardized end-to-end provisioning playbooks for ACI Connection Workflows #01 through #05 covering single physical servers, tagged/untagged ports, Linux active-backup bonding, and Linux 802.3ad LACP vPCs in Pod 1.',
    tags: ['Connection Workflows', 'Workflow #01-#05', 'Bare-Metal', 'Linux Bonding', 'LACP', 'vPC'],
    overview: 'Production ACI failures rarely come from exotic features—they happen during routine server turn-ups when engineers skip an object dependency or mismatch host NIC teaming with leaf IPG policies. This module defines **ACI Connection Workflow #01** through **ACI Connection Workflow #05** as complete, auditable runbooks for single-homed and dual-homed bare-metal Linux servers on `ALPHA-LEAF-101/102/103` (`Node 111..113`).',
    keyConcepts: [
      { term: 'Workflows #01–#03 (Single-Homed Physical Server Variants)', detail: 'Workflow #01 establishes the base Access Port dependency chain (`SWP-LEAF-113` -> `IFP-LEAF-113` -> `IPG-ACC-SINGLE` -> `AEP-PROD-SERVERS` -> `PHYS-DOM-PROD` -> `VP-PHYS-STATIC`). Workflow #02 binds `mode="regular"` for `802.1Q` tagged NICs (`eth0.101`). Workflow #03 binds `mode="untagged"` for native untagged OS NICs (`eth0`).' },
      { term: 'Workflow #04 (Linux Active-Backup Bonding mode=1)', detail: 'Uses two independent single-leaf Access Port IPGs (`IPG-ACC-SINGLE` on `Node 111 Eth1/6` and `Node 112 Eth1/6`)—NEVER a vPC IPG or LACP—plus identical `fvRsPathAtt` bindings on both leaves and `arp_interval` / `miimon` failover on the host.' },
      { term: 'Workflow #05 (Linux 802.3ad LACP Bonding mode=4)', detail: 'Pairs `Node 111` + `Node 112` `Eth1/10` behind a unique `vPC` IPG (`IPG-VPC-SRV-LACP`, `lagT=node`, `LACP Active`) matching Linux `mode=802.3ad` (`lacp_rate=fast` or `slow`, `xmit_hash_policy=layer3+4`) and binding `fvRsPathAtt` to `protpaths-111-112/pathep-[IPG-VPC-SRV-LACP]`.' },
      { term: 'Uniform 9-Point Operational Checklist', detail: 'Every EuroForge workflow strictly mandates: Required objects, Object dependencies, Planning inputs, Config/verification, Expected endpoint learning, Failure points, Troubleshooting, Operational risk, and Rollback.' }
    ],
    architectureDetails: [
      {
        term: 'ACI Connection Workflow #01: Single Physical Server (Base Access Port Lifecycle)',
        title: 'ACI Connection Workflow #01: Single Physical Server (Base Access Port Lifecycle)',
        detail: [
          '**Required objects:** `SWP-LEAF-113` (`infraNodeP`), `IFP-LEAF-113` (`infraAccPortP`), `IFS-APP-ACC-05` (`infraHPortS`), `IPG-ACC-SINGLE` (`infraAccPortGrp`), `AEP-PROD-SERVERS` (`infraAttEntityP`), `PHYS-DOM-PROD` (`physDomP`), `VP-PHYS-STATIC` (`fvnsVlanInstP`), `EPG-WEB` (`fvAEPg`), `fvRsDomAtt`, `fvRsPathAtt`.',
          '**Object dependencies:** `SWP-LEAF-113` -> `IFP-LEAF-113` -> `IFS-APP-ACC-05` -> `IPG-ACC-SINGLE` -> `AEP-PROD-SERVERS` -> `PHYS-DOM-PROD` -> `VP-PHYS-STATIC`; intersecting with `EPG-WEB` -> `fvRsDomAtt(PHYS-DOM-PROD)` + `fvRsPathAtt(paths-113/pathep-[eth1/5])`.',
          '**Planning inputs:** Leaf `Node 113`, port `Eth1/5`, speed/FEC (`25G auto/RS-FEC`), server MAC/IP (`10.101.1.15/24`), target `EPG-WEB` (`BD-WEB-101`), VLAN `101` inside `101-120`, BPDU Guard ON, MCP ON.',
          '**Config/verification:** Apply `SWP/IFP/IPG` + `fvRsDomAtt` + `fvRsPathAtt` (`immediate`); verify via `moquery -c fvRsPathAtt`, `show interface eth1/5 status`, `show vlan extended`, and `show zoning-rule` on `Node 113`.',
          '**Expected endpoint learning:** `show endpoint vlan 101` on `Node 113` learns `Local` MAC + IP `10.101.1.15` on `eth1/5` (`BD-WEB-101` / `VRF-PROD`) upon first ARP/GARP; `ALPHA-LEAF-101..104` learn remote VTEP `Node 113` in COOP/EPM.',
          '**Failure points:** Missing `fvRsDomAtt`, `vlan-101` absent from `VP-PHYS-STATIC`, `Eth1/5` overlapped by another `infraPortBlk`, or FEC mismatch on `25G` SFP28.',
          '**Troubleshooting:** Check `moquery -c faultInst` for `F0467`/`F0469`; verify `show vlan extended` displays `vlan-101` on `eth1/5`; run `show interface eth1/5 transceiver details` for optical Rx power.',
          '**Operational risk:** Editing shared `IPG-ACC-SINGLE` sub-policies (`fabricHIfPol`, `cdpIfPol`) live disrupts all other access servers referencing `IPG-ACC-SINGLE`.',
          '**Rollback:** Delete `fvRsPathAtt` (`paths-113/pathep-[eth1/5]`) and `IFS-APP-ACC-05` selector (or restore APIC `configSnapshot`), leaving shared `IPG-ACC-SINGLE` and `AEP-PROD-SERVERS` untouched.'
        ].join('\n')
      },
      {
        term: 'ACI Connection Workflow #02: Tagged Server Port (802.1Q Trunk Single Host)',
        title: 'ACI Connection Workflow #02: Tagged Server Port (802.1Q Trunk Single Host)',
        detail: [
          '**Required objects:** Same access chain as Workflow #01 (`SWP-LEAF-113` -> `IFP-LEAF-113` -> `IFS-APP-ACC-05` -> `IPG-ACC-SINGLE` -> `AEP-PROD-SERVERS` -> `PHYS-DOM-PROD` -> `VP-PHYS-STATIC`) plus `EPG-APP` (`vlan-102`, `mode="regular"`) and `EPG-DB` (`vlan-103`, `mode="regular"`).',
          '**Object dependencies:** Both `EPG-APP` and `EPG-DB` must possess `fvRsDomAtt` -> `PHYS-DOM-PROD` and `fvRsPathAtt` -> `paths-113/pathep-[eth1/5]` with `mode="regular"`.',
          '**Planning inputs:** Host OS `8021q` module loaded (`eth0.102` `10.102.1.20/24`, `eth0.103` `10.103.1.20/24`), MTU `1500` or `9000` (`fabricHIfPol` / tenant QoS), exact VLAN IDs `102` and `103` verified free in `VP-PHYS-STATIC`.',
          '**Config/verification:** Commit `fvRsPathAtt` `mode="regular"` for `vlan-102` and `vlan-103`; confirm `show interface eth1/5 switchport` shows trunking with `102,103` and `show vlan extended` lists both EPGs on `eth1/5`.',
          '**Expected endpoint learning:** `show endpoint` on `Node 113` records the host MAC separately per BD/encap (`vlan-102` in `BD-APP-102` and `vlan-103` in `BD-DB-103`) on `eth1/5`.',
          '**Failure points:** Host sends untagged frames expecting `vlan-102`, host OS missing `8021q` VLAN subinterface, or `vlan-102` missing from `VP-PHYS-STATIC`.',
          '**Troubleshooting:** Run `tcpdump -i eth0 -e -n` on host to verify outgoing `802.1Q` `vlan 102` headers; run `show interface eth1/5 counters` and `show vlan extended` on `Node 113`.',
          '**Operational risk:** Switching an existing `untagged` binding to `regular` drops untagged host management immediately if host lacks `eth0.101` subinterface.',
          '**Rollback:** Remove the new `fvRsPathAtt` (`vlan-102` / `vlan-103`) from `EPG-APP`/`EPG-DB` or revert `mode` to `untagged` if migrating a legacy interface.'
        ].join('\n')
      },
      {
        term: 'ACI Connection Workflow #03: Untagged Server Port (Single Access EPG)',
        title: 'ACI Connection Workflow #03: Untagged Server Port (Single Access EPG)',
        detail: [
          '**Required objects:** `SWP-LEAF-113`, `IFP-LEAF-113`, `IFS-APP-ACC-05`, `IPG-ACC-SINGLE`, `AEP-PROD-SERVERS`, `PHYS-DOM-PROD`, `VP-PHYS-STATIC`, `EPG-WEB` (`fvRsDomAtt` + `fvRsPathAtt` with `encap="vlan-101"`, `mode="untagged"`).',
          '**Object dependencies:** Strictly ONE `fvRsPathAtt` with `mode="untagged"` (or `native`) permitted on `paths-113/pathep-[eth1/5]`; requires `PHYS-DOM-PROD` containing `vlan-101`.',
          '**Planning inputs:** Leaf `Node 113`, port `Eth1/5`, host OS interface `eth0` untagged (`10.101.1.15/24`, GW `10.101.1.1`), PXE/IPMI boot requirement (`instrImedcy="immediate"`).',
          '**Config/verification:** Apply `fvRsPathAtt` `mode="untagged"` `instrImedcy="immediate"`; verify `show interface eth1/5 switchport` displays `Access Mode VLAN: vlan-101 (untagged)` and `show endpoint vlan 101` learns host.',
          '**Expected endpoint learning:** Untagged ingress frames from `eth0` are classified into `EPG-WEB` (`BD-WEB-101`, `10.101.1.15` learned locally on `Node 113 Eth1/5`), and egress ARP/unicast leaves `Eth1/5` untagged.',
          '**Failure points:** Binding a second EPG as `untagged`/`native` on `Eth1/5` (`F0467`), leaving `instrImedcy="lazy"` during PXE boot, or sending tagged `vlan-101` from host NIC.',
          '**Troubleshooting:** Confirm `moquery -c fvRsPathAtt -f \'fv.RsPathAtt.tDn*"eth1/5"\'` returns exactly one `untagged` entry; check `show interface eth1/5 counters` for `input discard` on tagged frames.',
          '**Operational risk:** Accidentally changing `mode="untagged"` to `regular` severs out-of-band/PXE/legacy hosts instantly with zero OS fallback.',
          '**Rollback:** PATCH `fvRsPathAtt` back to `mode="untagged"` `encap="vlan-101"` `instrImedcy="immediate"`, or delete the conflicting second EPG static binding.'
        ].join('\n')
      },
      {
        term: 'ACI Connection Workflow #04: Linux Active-Backup Bonding (mode=1) Across Two Leaves',
        title: 'ACI Connection Workflow #04: Linux Active-Backup Bonding (mode=1) Across Two Leaves',
        detail: [
          '**Required objects:** `SWP-LEAF-111` + `IFP-LEAF-111` (`Eth1/6` -> `IPG-ACC-SINGLE`), `SWP-LEAF-112` + `IFP-LEAF-112` (`Eth1/6` -> `IPG-ACC-SINGLE`), `AEP-PROD-SERVERS`, `PHYS-DOM-PROD`, `VP-PHYS-STATIC`, `EPG-APP` (`fvRsDomAtt` + TWO `fvRsPathAtt` entries: `paths-111/pathep-[eth1/6]` and `paths-112/pathep-[eth1/6]`).',
          '**Object dependencies:** Independent `infraAccPortGrp` (`IPG-ACC-SINGLE`) on BOTH leaves (NO `vPC` IPG, NO `LACP`), plus identical `fvRsPathAtt` (`encap="vlan-102"`, `mode="regular"` or `untagged`, `instrImedcy="immediate"`) on BOTH leaves.',
          '**Planning inputs:** Linux `/etc/netplan` or `nmcli` `bond0` (`mode=active-backup`, `miimon=100`, `primary=eno1`, `fail_over_mac=active` or `none`), host NICs wired to `Node 111 Eth1/6` and `Node 112 Eth1/6`.',
          '**Config/verification:** Verify `show vlan extended` shows `vlan-102` on `Eth1/6` of BOTH `Node 111` and `Node 112`; test manual `ifenslave` / `ip link set eno1 down` failover and confirm GARP updates fabric.',
          '**Expected endpoint learning:** Active slave (`Node 111 Eth1/6`) holds the `Local` MAC/IP `10.102.1.30`; standby slave (`Node 112 Eth1/6`) transmits nothing. On failover, Linux sends GARP (or `fail_over_mac=none` reuses bond MAC), triggering an instantaneous COOP/EPM local MAC move to `Node 112 Eth1/6`.',
          '**Failure points:** Using a `vPC` IPG (`lagT=node`) with `LACP Active` (suspends both ports!), forgetting `fvRsPathAtt` on `Node 112` (failover blackholes traffic!), or disabling `GARP`/`arp-flood` during failover without `fail_over_mac` awareness.',
          '**Troubleshooting:** Check `/proc/net/bonding/bond0` on Linux for `Currently Active Slave`; check `show endpoint mac <bond-mac>` across `Node 111` and `Node 112` to confirm clean location tracking.',
          '**Operational risk:** If `Node 112 Eth1/6` lacks `fvRsPathAtt` for `vlan-102`, the bond appears healthy while primary is up, then fails silently during a `Node 111` reboot/ISSU.',
          '**Rollback:** Force Linux active slave back to `eno1` (`Node 111`), verify `show endpoint` returns to `Node 111 Eth1/6`, and remove/correct broken `Node 112` bindings cleanly.'
        ].join('\n')
      },
      {
        term: 'ACI Connection Workflow #05: Linux LACP (802.3ad / mode=4) Server to ACI vPC',
        title: 'ACI Connection Workflow #05: Linux LACP (802.3ad / mode=4) Server to ACI vPC',
        detail: [
          '**Required objects:** `fabricExplicitGEp` (`Node 111-112` vPC protection group), `SWP-LEAF-111-112`, `IFP-LEAF-111-112`, `IFS-SRV-VPC-10` (`Eth1/10`), unique `IPG-VPC-SRV-LACP` (`infraAccBndlGrp`, `lagT=node`, `POL-LACP-ACTIVE`), `AEP-PROD-SERVERS`, `PHYS-DOM-PROD`, `VP-PHYS-STATIC`, `EPG-DB` (`vlan-103`, `regular`), `EPG-ERP-MFG` (`vlan-104`, `regular`).',
          '**Object dependencies:** `Node 111` + `Node 112` must share a `fabricExplicitGEp` vPC domain; `IFS-SRV-VPC-10` -> `IPG-VPC-SRV-LACP` (exclusive to this host!) -> `AEP-PROD-SERVERS` -> `PHYS-DOM-PROD` -> `VP-PHYS-STATIC`; `EPG-DB`/`EPG-ERP-MFG` bind `protpaths-111-112/pathep-[IPG-VPC-SRV-LACP]`.',
          '**Planning inputs:** Host `bond0` (`mode=802.3ad`, `lacp_rate=fast` or `slow` matching `lacpLagPol`, `xmit_hash_policy=layer3+4`), subinterfaces `bond0.103` (`10.103.1.40/24`) & `bond0.104` (`10.104.1.40/24`), `Node 111/112 Eth1/10`.',
          '**Config/verification:** Verify `show vpc extended` (`Po1` up on both nodes, consistency `success`), `show lacp interface eth1/10` (`Partner` MAC matches Linux `bond0`), and `cat /proc/net/bonding/bond0` (`Aggregator ID` identical on both slaves).',
          '**Expected endpoint learning:** Both `Node 111` and `Node 112` learn `10.103.1.40` / `10.104.1.40` locally on `Po1` (`IPG-VPC-SRV-LACP`) via vPC CFS/ZMQ sync (`vpc` peer-sync flags `L` + `vPC`).',
          '**Failure points:** Reusing `IPG-VPC-SRV-LACP` on a second host, `LACP` timer/mode mismatch (`fast` vs `slow` causes intermittent flaps or delays, `Passive` on both sides stalls), or `Eth1/10` overlapped by `IFP-LEAF-111`.',
          '**Troubleshooting:** Run `show port-channel summary` and `show lacp counters eth1/10` on both `Node 111` and `Node 112`; verify both Linux slaves show `Aggregator ID: 1` (two different Aggregator IDs prove `lagT=link` or vPC domain failure).',
          '**Operational risk:** Modifying `lacpLagPol` (`active` <-> `passive` or `rate`) on a shared `POL-LACP-*` policy flaps every LACP vPC referencing that policy across Pod 1.',
          '**Rollback:** Remove `fvRsPathAtt` on `protpaths-111-112/pathep-[IPG-VPC-SRV-LACP]`, or if migrating from single-port access, keep one NIC standalone on `Node 113` while reverting `IPG-VPC-SRV-LACP` and `IFS-SRV-VPC-10`.'
        ].join('\n')
      },
      {
        term: 'Precondition & Operational Risk Warning',
        title: 'Precondition & Operational Risk Warning',
        detail: 'Preconditions: Confirm physical cabling LLDP neighbors (`show lldp neighbors`), Linux bonding driver (`mode=1` vs `802.3ad`), and unique vPC IPG naming before committing APIC changes. Operational Risk: Mixing `mode=1` active-backup hosts with `LACP Active` vPC IPGs—or sharing one vPC IPG across two servers—causes immediate port suspension or split-bundle traffic drops.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: Capture an APIC `configSnapshot` and Linux `/etc/netplan/` backup before port turn-up. Any broken workflow `#01–#05` can be isolated in under 60 seconds by deleting only the host-specific `fvRsPathAtt` and `infraHPortS` (never deleting shared `IPG-ACC-SINGLE` or `AEP-PROD-SERVERS`), then restoring the prior OS netplan.'
      }
    ],
    cliConfigs: [
      {
        title: 'Workflow #04 vs #05 Verification Commands on APIC, Leaf & Linux Host (Simulated evidence)',
        label: 'Workflow #04 vs #05 Verification Commands on APIC, Leaf & Linux Host (Simulated evidence)',
        platform: 'Cisco ACI Node 111/112 + Linux Host — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! On ALPHA-LEAF-101 (Node 111) & ALPHA-LEAF-102 (Node 112):
show vpc extended
show port-channel summary
show lacp interface Ethernet1/10
show vlan extended | grep -E "101|102|103|104"
show endpoint vlan 103

# On Linux Server (Workflow #05 802.3ad check):
cat /proc/net/bonding/bond0 | egrep "Bonding Mode|MII Status|Aggregator ID|Partner Mac"
lldpctl eth1`
      },
      {
        title: 'Bind Workflow #05 Linux LACP Server (EPG-DB + EPG-ERP-MFG) via REST JSON (Simulated evidence)',
        label: 'Bind Workflow #05 Linux LACP Server (EPG-DB + EPG-ERP-MFG) via REST JSON (Simulated evidence)',
        platform: 'Cisco APIC 6.0(x) REST API Payload — Simulated evidence',
        code: `# (Simulated evidence) Device tested: 0
# Bind EPG-DB (vlan-103) and EPG-ERP-MFG (vlan-104) to vPC IPG-VPC-SRV-LACP
{
  "fvRsPathAtt": {
    "attributes": {
      "tDn": "topology/pod-1/protpaths-111-112/pathep-[IPG-VPC-SRV-LACP]",
      "encap": "vlan-103",
      "mode": "regular",
      "instrImedcy": "immediate"
    }
  }
}`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): Workflows `#01–#03` bring up `Node 113 Eth1/5` (`regular` or `untagged`), Workflow `#04` brings up independent `Eth1/6` on `Node 111` & `Node 112` with seamless active-backup GARP failover, and Workflow `#05` forms `Po1` (`vPC` active-active `802.3ad`) across `Node 111/112` with matching `Aggregator ID` on Linux `bond0`.',
    comparisonTable: {
      title: 'ACI Connection Workflows #01–#05 Quick Engineering Comparison',
      headers: ['Workflow', 'Leaf IPG Type', 'Host NIC Config', 'EPG `fvRsPathAtt` Mode & Target'],
      rows: [
        ['`ACI Connection Workflow #01`', '`infraAccPortGrp` (`IPG-ACC-SINGLE`)', 'Single NIC base lifecycle', '`paths-113/pathep-[eth1/5]`'],
        ['`ACI Connection Workflow #02`', '`infraAccPortGrp` (`IPG-ACC-SINGLE`)', 'Single NIC `802.1Q` (`eth0.102/103`)', '`mode="regular"` on `paths-113/pathep-[eth1/5]`'],
        ['`ACI Connection Workflow #03`', '`infraAccPortGrp` (`IPG-ACC-SINGLE`)', 'Single untagged NIC (`eth0`)', '`mode="untagged"` on `paths-113/pathep-[eth1/5]`'],
        ['`ACI Connection Workflow #04`', '2x `infraAccPortGrp` (NO vPC/LACP)', 'Linux `mode=1` (`active-backup`)', '2x `paths-111` & `paths-112` `[eth1/6]`'],
        ['`ACI Connection Workflow #05`', '`infraAccBndlGrp` (`lagT=node`, LACP Active)', 'Linux `mode=802.3ad` (`bond0.103/104`)', '`protpaths-111-112/pathep-[IPG-VPC-SRV-LACP]`']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Workflow #04 Linux active-backup host loses network completely whenever primary NIC (Node 111) is shut down during maintenance',
        causes: [
          'The engineer configured `fvRsPathAtt` only on `paths-111/pathep-[eth1/6]` and forgot `paths-112/pathep-[eth1/6]`, or `Node 112 Eth1/6` was mistakenly put in a vPC LACP bundle.'
        ],
        resolution: [
          'Verify `moquery -c fvRsPathAtt` includes BOTH `paths-111/pathep-[eth1/6]` and `paths-112/pathep-[eth1/6]` and verify `IPG-ACC-SINGLE` (`infraAccPortGrp`) on both.'
        ]
      },
      {
        symptom: 'Workflow #05 Linux bond0 splits into two separate Aggregator IDs (Aggregator ID 1 and Aggregator ID 2) with 50% packet loss',
        causes: [
          '`IPG-VPC-SRV-LACP` was created with `lagT="link"` instead of `lagT="node"`, OR `Node 111` and `Node 112` lack a `fabricExplicitGEp` vPC protection group.'
        ],
        resolution: [
          'Confirm `fabricExplicitGEp` pairs `111` and `112`, recreate IPG as `lagT="node"`, and verify `show lacp interface eth1/10` shows identical vPC System ID on both leaves.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Provisioning & Validating ACI Connection Workflows #01–#05 in Pod 1',
      objectives: [
        'Trace all 9 checklist items for Workflows `#01`–`#05` against `Node 111`, `Node 112`, and `Node 113`.',
        'Test `mode=1` active-backup failover vs `mode=802.3ad` vPC LACP aggregation.'
      ],
      steps: [
        'Validate `IPG-ACC-SINGLE` on `Node 113 Eth1/5` (`Workflow #01-#03`) and `Node 111/112 Eth1/6` (`Workflow #04`).',
        'Validate `IPG-VPC-SRV-LACP` (`lagT=node`) on `Node 111/112 Eth1/10` (`Workflow #05`) and confirm `show vpc extended` + `show endpoint`.'
      ]
    },
    interviewQA: [
      {
        q: 'Why must Workflow #04 (Linux active-backup mode=1) use two independent Access Port IPGs instead of a vPC IPG?',
        a: 'B1-B2: A Linux `mode=1` bond does not run LACP and only transmits on one NIC at a time; putting it on a vPC LACP bundle suspends the links or breaks MAC learning. Senior Detail: In `Workflow #04`, `Node 111 Eth1/6` and `Node 112 Eth1/6` use `IPG-ACC-SINGLE` (`infraAccPortGrp`) with two separate `fvRsPathAtt` bindings (`paths-111/pathep-[eth1/6]` and `paths-112/pathep-[eth1/6]`). If a vPC IPG with `LACP Active` were used, both ports stay suspended; even with `suspend-individual` disabled, standby link awareness on Linux `mode=1` expects independent switch ports and clean GARP MAC moves between leaves. Follow-up: What happens if you forget `fvRsPathAtt` on `Node 112`? The server runs fine on `Node 111` until a link cut fails over to `Node 112`, causing a silent outage.',
        difficulty: 'Foundation'
      },
      {
        q: 'In Workflow #05 (Linux 802.3ad LACP), what leaf CLI output proves that Node 111 and Node 112 are acting as a single vPC LACP partner rather than two standalone switches?',
        a: 'B1-B2: Both leaves advertise the exact same vPC LACP System MAC/ID in `show lacp internal` / `show lacp interface` and Linux reports a single shared `Aggregator ID` across both NICs. Senior Detail: When `fabricExplicitGEp` (`111-112`) and `IPG-VPC-SRV-LACP` (`lagT=node`) are configured properly, `Node 111` and `Node 112` share the vPC domain’s virtual System ID (`00:23:04:ee:be:...` derived from vPC domain ID). On Linux `/proc/net/bonding/bond0`, both `eno1` and `eno2` show the same `Partner Mac Address` and identical `Aggregator ID`. Follow-up: What causes two different `Aggregator ID`s on Linux? Using `lagT=link` instead of `lagT=node` or missing `fabricExplicitGEp`.',
        difficulty: 'Intermediate'
      },
      {
        q: 'When running Workflow #02 (Tagged Server Port) alongside PXE boot on the same NIC, how do you convert Workflow #03 without breaking PXE?',
        a: 'B1-B2: Change the PXE/provisioning EPG `fvRsPathAtt` mode from `untagged` to `native` (`802.1P`), then add the workload EPGs as `regular` tagged bindings. Senior Detail: PXE ROMs on bare-metal NICs transmit untagged DHCP/TFTP requests (`vlan-101` in `EPG-WEB`). Setting `EPG-WEB` to `mode="native"` accepts untagged PXE frames and sends untagged replies while allowing `EPG-APP` (`vlan-102`, `regular`) and `EPG-DB` (`vlan-103`, `regular`) to coexist once the booted Linux OS brings up `eth0.102` and `eth0.103`. Follow-up: Can two EPGs be `native` on that PXE port? Never—only one `native` EPG per interface.',
        difficulty: 'Senior'
      },
      {
        q: 'During a Workflow #05 deployment on Node 111/112 Eth1/10, LACP comes up on Node 111 but Node 112 Eth1/10 remains suspended (S). Walk through the top three root causes.',
        a: 'B1-B2: Either `Node 112 Eth1/10` has a different/overlapping Interface Profile selector, a physical cabling/optic/FEC issue, or Linux `bond0` has `lacp_rate` / slave interface mismatch. Senior Detail: Check in order: (1) `moquery -c infraPortBlk` for `Node 112` to confirm `Eth1/10` isn’t captured by a conflicting `IFP-LEAF-112` selector; (2) `show vpc consistency-parameters vpc <id>` and `show lacp counters eth1/10` on `Node 112` to see whether LACPDUs are actually arriving from `eno2`; (3) `show interface eth1/10 transceiver details` and Linux `ethtool eno2` to rule out `25G` FEC mismatch or swapped patch cable (`Node 112 Eth1/10` patched to a different server!). Follow-up: Why check `show lldp neighbors` on both leaves first? LLDP immediately proves which physical server NIC is cabled to `Node 112 Eth1/10`.',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Cisco APIC Layer 2 Networking Configuration Guide 6.0(x)', url: REFS.aciL2Guide60 },
      { label: 'Cisco ACI Access Policies Overview (Doc ID 213936)', url: REFS.aciAccessOverview }
    ]
  });

  // =========================================================================
  // 7. aci5d3-acc-workflows-06-to-10-ha-fw
  // =========================================================================
  addTopic(cisco, CAT, SUB_ACC, {
    id: 'aci5d3-acc-workflows-06-to-10-ha-fw',
    title: 'ACI Connection Workflows #06–#10: Dual-Homed vPC, VMware ESXi, External L2 Switch & Firewall Attachments',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Engineer ACI Connection Workflows #06 through #10 for dual-homed vPC servers, VMware ESXi hosts (LACP vs MAC-Pinning), external STP switches, and routed/vPC HA firewall clusters (FW-ALPHA-HA).',
    tags: ['Connection Workflows', 'Workflow #06-#10', 'ESXi', 'VMM', 'External Switch', 'Firewall', 'vPC'],
    overview: 'Enterprise fabrics interconnect far more than bare-metal Linux hosts: Pod 1 (`DC-ALPHA`) anchors dual-homed vPC application hosts (`Node 111/112`), `VCENTER-ALPHA-01` ESXi clusters (`Eth1/20-21`), legacy Catalyst access switches bridging shop-floor equipment, and `FW-ALPHA-HA` (`10.10.250.10`) perimeter/east-west firewalls. Each attachment demands distinct STP BPDU, MCP, LACP (`Active` vs `mac-pin`), and Domain (`physDomP` vs `vmmDomP` vs `l3extDomP`) policies documented in **ACI Connection Workflow #06** through **ACI Connection Workflow #10**.',
    keyConcepts: [
      { term: 'Workflow #06 & #07 (Dual-Homed vPC Server vs VMware ESXi DVS)', detail: 'Workflow #06 covers general dual-homed vPC resilience (`Node 111/112` + `vPC` peer-sync + orphan avoidance). Workflow #07 contrasts **ESXi with vPC LACP** (`IPG-VPC-ESX-LACP`, DVS LAG, requires `LACP Active`) against **ESXi with MAC-Pinning** (`IPG-VPC-ESX-MACPIN`, `lacp mode mac-pin`, DVS "Route Based on Originating Virtual Port" where ESXi sends ZERO LACP PDUs!).' },
      { term: 'Workflow #08 (External L2 Switch & STP BPDU Flooding)', detail: 'Connecting an external Catalyst switch requires **disabling BPDU Guard** (`bpdu-guard off`) on the ACI port selector IPG, enabling **MCP (`mcpIfPol`)** to catch external loops, matching VLAN encaps via `PHYS-DOM-PROD`, and recognizing that ACI floods external STP BPDUs inside the Bridge Domain!' },
      { term: 'Workflow #09 (Firewall Routed L3Out vs L2 Transparent Port)', detail: 'Connecting `FW-ALPHA-HA` as a **routed L3Out firewall** uses `AEP-BORDER-WAN` (or dedicated `AEP-FW-L3`) -> `l3extDomP` -> `L3OUT` SVI/subinterface; whereas an **L2/One-Arm/Service Graph PBR** attachment (`10.10.250.10` / `00:50:56:fa:01:10`) uses `PHYS-DOM-PROD` (`fvRsPathAtt` or Service Graph device cluster).' },
      { term: 'Workflow #10 (Firewall vPC Cluster FW-ALPHA-HA)', detail: 'Active/Standby `FW-ALPHA-HA` firewalls dual-homed into `Node 111/112` (or `BL-115/116`) use **one shared vPC IPG per firewall node** (NO—each firewall chassis needs its OWN unique vPC IPG! `IPG-VPC-FW01` and `IPG-VPC-FW02`!) with Active/Standby MAC failover + GARP handling.' }
    ],
    architectureDetails: [
      {
        term: 'ACI Connection Workflow #06: Dual-Homed vPC Server (Two Independent 25G Leaves)',
        title: 'ACI Connection Workflow #06: Dual-Homed vPC Server (Two Independent 25G Leaves)',
        detail: [
          '**Required objects:** `fabricExplicitGEp` (`111-112`), `SWP-LEAF-111-112`, `IFP-LEAF-111-112`, `IFS-SRV-VPC-11`, unique `IPG-VPC-APP06` (`lagT=node`, `LACP Active`, `MCP ON`, `BPDU Guard ON`), `AEP-PROD-SERVERS`, `PHYS-DOM-PROD`, `VP-PHYS-STATIC`, `EPG-APP` (`vlan-102`).',
          '**Object dependencies:** `Node 111` & `Node 112` paired in `fabricExplicitGEp`; `IFS-SRV-VPC-11` maps `Eth1/11` on both leaves to `IPG-VPC-APP06` -> `AEP-PROD-SERVERS` -> `PHYS-DOM-PROD` (`VP-PHYS-STATIC`); `EPG-APP` binds `fvRsDomAtt` + `fvRsPathAtt` (`protpaths-111-112/pathep-[IPG-VPC-APP06]`).',
          '**Planning inputs:** Dual-port `25G` NIC (`Node 111 Eth1/11` + `Node 112 Eth1/11`), FEC policy (`ieee-rs-fec`), LACP fast/normal rate, `vlan-102` (`regular`), `10.102.1.50/24`.',
          '**Config/verification:** Verify `show vpc brief` (`Po` state `up`), `show vpc consistency-parameters vpc <id>`, `show vlan extended`, and test single-leaf pull (`Eth1/11` shut on `Node 111`) confirming <1s loss.',
          '**Expected endpoint learning:** Both `Node 111` and `Node 112` program `10.102.1.50` as `local` + `vPC` on the shared `Po` interface via ZMQ/CFS vPC peer sync; spine COOP maps `/32` to the shared vPC Anycast VTEP (`VPC-VIP`).',
          '**Failure points:** Missing `fabricExplicitGEp`, asymmetric IPG policies (`SWP-LEAF-111` overlapping `Eth1/11`), or host connected asymmetrically without matching port selectors.',
          '**Troubleshooting:** Inspect `show vpc consistency-parameters global` & `vpc <id>`, `show lacp internal`, and `moquery -c fabricExplicitGEp`.',
          '**Operational risk:** Reloading both `Node 111` and `Node 112` simultaneously drops the entire vPC; always stage leaf maintenance one node at a time.',
          '**Rollback:** Delete `fvRsPathAtt` (`protpaths-111-112/pathep-[IPG-VPC-APP06]`) and `IFS-SRV-VPC-11`; revert host NIC to single-link if isolating a vPC defect.'
        ].join('\n')
      },
      {
        term: 'ACI Connection Workflow #07: VMware ESXi Host (LACP vs MAC-Pinning)',
        title: 'ACI Connection Workflow #07: VMware ESXi Host (LACP vs MAC-Pinning)',
        detail: [
          '**Required objects:** `SWP-LEAF-111-112`, `IFP-ESX-111-112`, `IFS-ESX-VPC` (`Eth1/20-21`), `IPG-VPC-ESX-LACP` (`lagT=node`, `LACP Active` OR `mac-pin` if non-LACP DVS), `POL-LLDP-ON` + `POL-CDP-ON`, `AEP-VMWARE-ESX`, `VMM-DOM-VMWARE` (`vmmDomP` integrated with `VCENTER-ALPHA-01` `10.250.10.20`), `VP-VMM-DYN` (`vlan 1100-1199 dynamic`), `EPG-APP` (`fvRsDomAtt` -> `VMM-DOM-VMWARE`).',
          '**Object dependencies:** `IFS-ESX-VPC` -> `IPG-VPC-ESX-LACP` -> `AEP-VMWARE-ESX` -> `VMM-DOM-VMWARE` (`VP-VMM-DYN`); APIC discovers ESXi `vmnic` via **CDP or LLDP** matching `VMM-DOM-VMWARE` DVS uplinks and pushes dynamic port-group VLANs (`1100-1199`) automatically when `EPG-APP` attaches `fvRsDomAtt` (`VMM-DOM-VMWARE`).',
          '**Planning inputs:** `VCENTER-ALPHA-01` credentials/DVS name, ESXi uplink teaming choice (**LACP vPC**: `LACP Active` in ACI + LACP LAG on VMware DVS; **MAC-Pinning**: `mac-pin` in ACI + DVS "Route Based on Originating Virtual Port" + NO LACP on DVS), `Eth1/20-21` on `Node 111/112`.',
          '**Config/verification:** Verify `moquery -c compHv` (ESXi host discovered), `moquery -c lldpAdjEp` / `cdpAdjEp` (`vmnic0/1` seen), `show vpc extended` (`mac-pin` shows individual active uplinks or `LACP` shows bundled `Po`), and `moquery -c vmmEpPD` (`vlan-110x` pushed to DVS).',
          '**Expected endpoint learning:** Each VM vNIC MAC/IP (`10.102.1.61`) is learned on the specific `vmnic` / `Po` carrying that VM; under `mac-pin`, ACI disables LACP and treats each uplink independently while maintaining vPC loop prevention (`VPC-VIP`).',
          '**Failure points:** Turning `LACP Active` in ACI while ESXi DVS uses standard non-LACP teaming (ports immediately suspend!), disabling both CDP and LLDP (VMM fails to map `vmnic` to leaf port!), or omitting static ESXi management/vMotion VLAN path if bootstrap runs before VMM.',
          '**Troubleshooting:** Check `vCenter` DVS Uplink Port Group Teaming vs ACI `lacpLagPol` mode; inspect `show cdp neighbors` / `show lldp neighbors` on `Node 111/112 Eth1/20-21` and `APIC > Virtual Networking > Inventory`.',
          '**Operational risk:** Switching a live `IPG-VPC-ESX-LACP` between `LACP Active` and `mac-pin` disconnects ESXi management/vSAN/VM traffic unless hosts are placed in Maintenance Mode and migrated one host at a time.',
          '**Rollback:** Place affected ESXi host in vSphere Maintenance Mode, revert `lacpLagPol` on `IPG-VPC-ESX-LACP` (or swap port back to cloned `IPG-VPC-ESX-MACPIN`), and verify `compHv` health.'
        ].join('\n')
      },
      {
        term: 'ACI Connection Workflow #08: External L2 Switch (STP BPDUs & Trunk Uplinks)',
        title: 'ACI Connection Workflow #08: External L2 Switch (STP BPDUs & Trunk Uplinks)',
        detail: [
          '**Required objects:** `SWP-LEAF-113-114`, `IFP-EXT-SW`, `IFS-EXT-SW-VPC`, `IPG-VPC-EXT-SW` (`lagT=node`, `LACP Active`, **BPDU Guard OFF / BPDU Filter OFF**, `MCP ON`, `Storm Control 5%`), `AEP-PROD-SERVERS`, `PHYS-DOM-PROD`, `VP-PHYS-STATIC`, target EPGs (`fvRsDomAtt` + `fvRsPathAtt` `regular`).',
          '**Object dependencies:** External Catalyst switch port-channel (`channel-group 10 mode active`) wired to `Node 113/114` -> `IPG-VPC-EXT-SW` -> `AEP-PROD-SERVERS` -> `PHYS-DOM-PROD` -> `VP-PHYS-STATIC`; `EPG` `fvRsPathAtt` deploys `vlan-101..104` onto `IPG-VPC-EXT-SW`.',
          '**Planning inputs:** Allowed VLAN list (`101-104`), external STP mode (`Rapid-PVST+` / `MST`), confirmation of whether external switch links back to ACI on a second trunk (requiring ACI BD BPDU flooding across leaves!).',
          '**Config/verification:** Confirm `show interface` UP (NOT `err-disabled` from BPDU Guard!), `show port-channel summary`, `show mcp internal`, and verify Catalyst `show spanning-tree vlan 101` sees clean root/designated path across vPC.',
          '**Expected endpoint learning:** Behind the external switch, multiple downstream host MACs/IPs (`10.101.1.70..79`) learn locally on `Po` (`IPG-VPC-EXT-SW`) across `Node 113/114`.',
          '**Failure points:** Leaving `BPDU Guard` ON in the IPG (external Catalyst BPDU immediately `err-disables` the ACI leaf port!), disabling `MCP` (unprotected external cabling loop causes fabric-wide broadcast storm!), or `Bridge Domain` flooding disabling TCN flush propagation (`L2 Unknown Unicast: Hardware Proxy` vs `Flood` caveats).',
          '**Troubleshooting:** Run `show interface eth1/12 status` (check `err-disabled` reason `bpduguard` or `mcp-loop-errdisable`); check `show spanning-tree` on the Catalyst switch for `T0`/port-channel root guard conflicts.',
          '**Operational risk:** Enabling `BPDU Filter` blindly masks external STP loops instead of letting ACI flood BPDUs to detect loops—never combine `BPDU Filter` with redundant external L2 loops unless validated.',
          '**Rollback:** Shut down the external Catalyst `Port-channel10`, remove `fvRsPathAtt` from `IPG-VPC-EXT-SW`, and restore `BPDU Guard` if reverting the port to server access.'
        ].join('\n')
      },
      {
        term: 'ACI Connection Workflow #09: Firewall Routed/L2 Port (L3Out SVI vs Service Graph PBR/GoTo)',
        title: 'ACI Connection Workflow #09: Firewall Routed/L2 Port (L3Out SVI vs Service Graph PBR/GoTo)',
        detail: [
          '**Required objects:** (Routed L3Out mode) `SWP-BL-115-116`, `IFP-BL-FW`, `IPG-FW-L3`, `AEP-FW-L3`, `L3DOM-FW` (`l3extDomP`), `VP-L3OUT-STATIC`, `l3extOut` + `l3extLNodeP` + `l3extLIfP` (`SVI` or routed subinterface); OR (L2/PBR mode) `AEP-PROD-SERVERS` -> `PHYS-DOM-PROD` -> `EPG-FW-IN`/`EPG-FW-OUT` (`fvRsPathAtt`) / `vnsLDevVip` (`FW-ALPHA-HA` `10.10.250.10`).',
          '**Object dependencies:** Routed firewall ports MUST bind an `l3extDomP` (NEVER `physDomP`) via `AEP` -> `L3DOM-FW`; L2/PBR firewall ports bind `physDomP` (`fvRsDomAtt` + `fvRsPathAtt` or Service Graph concrete interface).',
          '**Planning inputs:** Firewall mode (`Routed BGP/OSPF` vs `L2 Transparent/PBR`), VIP `10.10.250.10`, MAC `00:50:56:fa:01:10`, MTU `1500/9000`, `VLAN` encap (`3905` L3Out or `105` PBR), `ARP` / `ICMP` health probes.',
          '**Config/verification:** Verify `show bgp ipv4 unicast summary vrf TEN-PRODUCTION:VRF-PROD` (routed) or `show service redir info` + `show endpoint ip 10.10.250.10` (PBR), plus `show vlan extended` on `Node 115/116`.',
          '**Expected endpoint learning:** Routed L3Out learns firewall peer IP/MAC in `VRF-PROD` adjacency table (`show ip arp vrf ...`); PBR/L2 learns `10.10.250.10` (`00:50:56:fa:01:10`) in the service BD (`BD-FW-SVC`).',
          '**Failure points:** Binding an L3Out interface to `PHYS-DOM-PROD` instead of `l3extDomP`, MTU mismatch dropping BGP/OSPF or large PBR flows, or missing `redirect` health-group tracking when `FW-ALPHA-HA` fails over.',
          '**Troubleshooting:** Check `moquery -c l3extRsPathL3OutAtt` (routed) or `moquery -c fvRsPathAtt` (L2); verify `show ip ospf neighbors` / `show bgp` or `show service redir health-group` on `Node 115/116`.',
          '**Operational risk:** Misconfiguring an L3Out SVI VLAN overlapping an active Tenant EPG VLAN on the same border leaf causes `F0467` encap conflict and drops north-south inspection.',
          '**Rollback:** Drain firewall BGP/PBR policy (`disable PBR` or shut `l3extLIfP`), remove `l3extRsPathL3OutAtt` / `fvRsPathAtt`, and restore `configSnapshot` to reinstate direct routing.'
        ].join('\n')
      },
      {
        term: 'ACI Connection Workflow #10: Firewall vPC Cluster Connection (FW-ALPHA-HA Active/Standby)',
        title: 'ACI Connection Workflow #10: Firewall vPC Cluster Connection (FW-ALPHA-HA Active/Standby)',
        detail: [
          '**Required objects:** `SWP-BL-115-116`, `IFP-BL-FW`, `IFS-FW01-VPC` -> **unique `IPG-VPC-FW01`** (`lagT=node`, `LACP Active`) AND `IFS-FW02-VPC` -> **unique `IPG-VPC-FW02`** (`lagT=node`, `LACP Active`), `AEP-FW-L3` / `AEP-PROD-SERVERS`, `L3DOM-FW` / `PHYS-DOM-PROD`, `l3extLIfP` / `fvRsPathAtt` bound to BOTH `IPG-VPC-FW01` and `IPG-VPC-FW02`.',
          '**Object dependencies:** Each physical firewall (`FW-ALPHA-01` and `FW-ALPHA-02` in `FW-ALPHA-HA`) MUST have its OWN dedicated vPC IPG! Active/Standby `FW-ALPHA-HA` shares virtual IP `10.10.250.10` and virtual MAC `00:50:56:fa:01:10` across failover.',
          '**Planning inputs:** Port pairs (`Node 115/116 Eth1/30` -> `FW-ALPHA-01`; `Node 115/116 Eth1/31` -> `FW-ALPHA-02`), LACP timers (`slow`/`fast` matching firewall HA hold-down), `Limit IP Learning to Subnet` + `Dataplane Learning` settings on BD for HA GARP failover.',
          '**Config/verification:** Confirm `show vpc extended` shows TWO distinct vPC bundles (`Po10` for `IPG-VPC-FW01`, `Po11` for `IPG-VPC-FW02`); trigger HA failover and watch `00:50:56:fa:01:10` move cleanly from `Po10` to `Po11`.',
          '**Expected endpoint learning:** Active unit (`FW-ALPHA-01`) owns `10.10.250.10` / `00:50:56:fa:01:10` on `IPG-VPC-FW01`; on failover, `FW-ALPHA-02` emits GARP so `Node 115/116` update `show endpoint` to `IPG-VPC-FW02` in <1 second.',
          '**Failure points:** Putting BOTH `FW-ALPHA-01` and `FW-ALPHA-02` into ONE shared `IPG-VPC-FW-HA` (breaks LACP because active and standby chassis have distinct LACP System IDs!), or enabling aggressive Rogue Endpoint Control that quarantines `00:50:56:fa:01:10` during rapid HA flaps.',
          '**Troubleshooting:** Check `show lacp interface` on `Po10` and `Po11` separately; inspect `moquery -c epControlP` and `show endpoint mac 0050.56fa.0110` for rogue-EP freeze.',
          '**Operational risk:** If Rogue Endpoint Control freezes `00:50:56:fa:01:10` after 3 HA failovers within 60 seconds, all firewalled traffic in `DC-ALPHA` blackholes until cleared.',
          '**Rollback:** Fail `FW-ALPHA-HA` back to primary unit `FW-ALPHA-01`, clear any rogue-EP hold, or revert `IPG-VPC-FW02` binding to restore single-chassis vPC forwarding.'
        ].join('\n')
      },
      {
        term: 'Precondition & Operational Risk Warning',
        title: 'Precondition & Operational Risk Warning',
        detail: 'Preconditions: Validate VMware DVS teaming mode (`LACP` vs `Originating Virtual Port`), external switch STP compatibility, and per-chassis firewall vPC IPG separation (`IPG-VPC-FW01` vs `IPG-VPC-FW02`) prior to cutover. Operational Risk: Leaving `BPDU Guard` enabled on an external switch trunk (`Workflow #08`) or sharing one vPC IPG across two HA firewall chassis (`Workflow #10`) causes immediate link `err-disable` or LACP split-brain.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: Snapshot APIC access + tenant policies before modifying ESXi, external switch, or `FW-ALPHA-HA` ports. Isolate any failing attachment by draining traffic (`FW-ALPHA-HA` manual failover or vSphere Maintenance Mode), removing the newly added `fvRsPathAtt`/`l3extRsPathL3OutAtt`, and reverting the dedicated IPG or snapshot.'
      }
    ],
    cliConfigs: [
      {
        title: 'Verify ESXi VMM Discovery & MAC-Pinning vs LACP vPC State on Node 111 (Simulated evidence)',
        label: 'Verify ESXi VMM Discovery & MAC-Pinning vs LACP vPC State on Node 111 (Simulated evidence)',
        platform: 'Cisco APIC + Node 111 N9K-C93180YC-FX3 — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show cdp neighbors interface Ethernet1/20-21
show lldp neighbors interface Ethernet1/20-21
show vpc extended | grep -E "Po|ESX|FW"
show endpoint mac 0050.56fa.0110

# APIC VMM inventory verification:
moquery -c compHv | egrep "dn|name|state"
moquery -c vmmEpPD | egrep "dn|encap"`
      },
      {
        title: 'Inspect Separate Firewall HA vPC IPGs (IPG-VPC-FW01 & IPG-VPC-FW02) & STP/MCP State (Simulated evidence)',
        label: 'Inspect Separate Firewall HA vPC IPGs (IPG-VPC-FW01 & IPG-VPC-FW02) & STP/MCP State (Simulated evidence)',
        platform: 'Cisco APIC + Border Leaf Node 115 — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
moquery -c infraAccBndlGrp -f 'infra.AccBndlGrp.name*"FW"'
show mcp internal interface Ethernet1/12
show interface Ethernet1/12 status`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `Node 111/112` discover `VCENTER-ALPHA-01` ESXi uplinks via LLDP/CDP with `vmmEpPD` deploying dynamic VLANs (`1100-1199`), external switch trunks pass BPDUs cleanly without `bpduguard` err-disable while protected by `MCP`, and `FW-ALPHA-HA` units operate on separate `IPG-VPC-FW01` and `IPG-VPC-FW02` vPC bundles with clean failover of `00:50:56:fa:01:10`.',
    comparisonTable: {
      title: 'ACI Connection Workflows #06–#10 Engineering Matrix',
      headers: ['Workflow', 'Domain & Pool', 'IPG & LACP Setting', 'STP / MCP / Special Guardrail'],
      rows: [
        ['`ACI Connection Workflow #06`', '`PHYS-DOM-PROD` (`101-120`)', '`lagT=node`, `LACP Active` (unique IPG)', '`BPDU Guard ON`, `MCP ON`, symmetric leaf cabling'],
        ['`ACI Connection Workflow #07`', '`VMM-DOM-VMWARE` (`1100-1199`)', '`LACP Active` (DVS LAG) OR `mac-pin` (Orig. Port)', '`CDP` or `LLDP` mandatory for VMM DVS mapping'],
        ['`ACI Connection Workflow #08`', '`PHYS-DOM-PROD` (`101-120`)', '`lagT=node`, `LACP Active`', '**BPDU Guard OFF** (ACI floods BPDUs), `MCP ON`, Storm Control'],
        ['`ACI Connection Workflow #09`', '`L3DOM-FW` (`l3extDomP`) or `PHYS`', 'Access or vPC IPG per mode', 'Routed uses `l3extLIfP`; PBR checks `service redir` health'],
        ['`ACI Connection Workflow #10`', '`L3DOM-FW` or `PHYS-DOM-PROD`', '2 SEPARATE vPC IPGs (`FW01` & `FW02`)', 'Verify Rogue EP Control won’t freeze `00:50:56:fa:01:10`']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Workflow #07 ESXi host loses connectivity to all VMs immediately after migrating from standard vSwitch to VMM-DOM-VMWARE DVS',
        causes: [
          'ACI `IPG-VPC-ESX-LACP` was set to `LACP Active`, while the vCenter DVS uplink port-group was still set to `Route Based on Originating Virtual Port` (no LACP) — or vice versa (`mac-pin` in ACI while DVS runs LACP).'
        ],
        resolution: [
          'Align both sides: use `LACP Active` in ACI + DVS LACP LAG, OR use `mac-pin` in ACI + DVS Originating Virtual Port.'
        ]
      },
      {
        symptom: 'Workflow #10 FW-ALPHA-HA standby failover breaks VIP 10.10.250.10 traffic after 3 test failovers',
        causes: [
          'Both firewalls shared one vPC IPG (breaking LACP), OR ACI Rogue Endpoint Control detected rapid MAC movement of `00:50:56:fa:01:10` between `IPG-VPC-FW01` and `IPG-VPC-FW02` and quarantined the MAC.'
        ],
        resolution: [
          'Ensure `FW-ALPHA-01` and `FW-ALPHA-02` use distinct vPC IPGs, check `show endpoint mac 0050.56fa.0110` for `rogue` flag, and tune `epControlP` thresholds or exclude service VIP MACs per policy.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Validating ESXi VMM, External Switch BPDU Flooding & HA Firewall vPC Workflows',
      objectives: [
        'Compare `LACP Active` vs `mac-pin` port-channel state for `Workflow #07` (`IPG-VPC-ESX-LACP`).',
        'Verify `BPDU Guard OFF` + `MCP ON` on `Workflow #08` and dual-IPG isolation (`IPG-VPC-FW01`/`FW02`) on `Workflow #10`.'
      ],
      steps: [
        'Inspect `compHv`, `lldpAdjEp`, and `vmmEpPD` for `VMM-DOM-VMWARE` integration.',
        'Verify `IPG-VPC-FW01` and `IPG-VPC-FW02` resolve to separate `Po` IDs in `show vpc extended`.'
      ]
    },
    interviewQA: [
      {
        q: 'In Workflow #07, when should you pick mac-pinning (mac-pin) vs LACP Active on an ESXi vPC IPG?',
        a: 'B1-B2: Use `LACP Active` when the VMware DVS is configured with an LACP LAG; use `mac-pin` when the ESXi host uses standard DVS teaming ("Route Based on Originating Virtual Port") without LACP. Senior Detail: In `mac-pin`, `Node 111/112` never send or expect LACP PDUs—so ESXi PXE/kickstart boot and non-LACP VMkernel links work out-of-the-box without LACP fallback delays, while ACI still maintains vPC split-horizon loop prevention. `LACP Active` gives deterministic hash-based multi-NIC load balancing per flow inside a DVS LAG, but requires ESXi hosts to run Enterprise Plus DVS LACP and careful bootstrap sequencing. Follow-up: What happens if you run `LACP Active` in ACI against a non-LACP DVS? ACI suspends the member ports.',
        difficulty: 'Foundation'
      },
      {
        q: 'Why must BPDU Guard be disabled on Workflow #08 (External L2 Switch trunk) and what replaces STP loop protection inside ACI?',
        a: 'B1-B2: An external switch sends legitimate STP BPDUs that would instantly err-disable an ACI port with BPDU Guard enabled; ACI replaces STP blocking with MCP loop detection and BD BPDU flooding. Senior Detail: ACI does not participate in STP, so it floods external BPDUs across the Bridge Domain (within the same encap VLAN) so the external switch can detect redundant paths itself. Meanwhile, `mcpIfPol` (`MCP`) sends periodic probes per VLAN on leaf ports; if an external wiring loop reflects a probe back into any ACI port, MCP immediately err-disables the offending port to prevent a fabric-wide storm. Follow-up: Why avoid `BPDU Filter` on external switch ports? Filtering BPDUs blinds external switches to loops between two ACI trunks.',
        difficulty: 'Intermediate'
      },
      {
        q: 'Why is sharing a single vPC IPG (IPG-VPC-FW-HA) across FW-ALPHA-01 and FW-ALPHA-02 in Workflow #10 a guaranteed outage?',
        a: 'B1-B2: Because active and standby firewall chassis are separate physical devices with different LACP System IDs, putting both in one ACI vPC IPG forces ACI to treat both chassis as one port-channel and drop one unit. Senior Detail: In an Active/Standby HA pair (`FW-ALPHA-HA`), `FW-ALPHA-01` (`Node 115/116 Eth1/30`) and `FW-ALPHA-02` (`Node 115/116 Eth1/31`) run independent LACP engines. Each firewall MUST have its own unique `infraAccBndlGrp` (`IPG-VPC-FW01` and `IPG-VPC-FW02`) so `Node 115/116` form two separate vPCs (`Po10` and `Po11`). On HA failover, `00:50:56:fa:01:10` simply moves from `Po10` to `Po11` via GARP. Follow-up: What ACI feature can block rapid failover MAC moves if tuned too tightly? Rogue Endpoint Control (`epControlP`).',
        difficulty: 'Senior'
      },
      {
        q: 'An architect wants to migrate FW-ALPHA-HA from L2/PBR mode on PHYS-DOM-PROD to an L3Out BGP peering on Node 115/116 without changing physical fiber. Which access-policy objects must change and why?',
        a: 'B1-B2: The firewall ports must move off `AEP-PROD-SERVERS` / `PHYS-DOM-PROD` onto a dedicated `AEP-FW-L3` / `L3DOM-FW` (`l3extDomP`) with an L3Out static VLAN pool, because L3Out routed/SVI bindings cannot use a Physical Domain. Senior Detail: In ACI, `l3extLIfP` (`l3extRsPathL3OutAtt`) validates encapsulations strictly against an `l3extDomP` (`L3DOM-FW`), NOT `physDomP`. Keep `IPG-VPC-FW01`/`IPG-VPC-FW02` (or routed `IPG-FW-L3`) distinct, assign a non-overlapping L3Out VLAN (`3905`) in `VP-L3OUT-STATIC`, switch the AEP link (`AEP-FW-L3` -> `L3DOM-FW`), and decommission the old `fvRsPathAtt` bindings so `F0467` encap-already-in-use does not block cutover. Follow-up: Can one port carry both a Tenant EPG (`fvRsPathAtt`) and an L3Out SVI (`l3extRsPathL3OutAtt`)? Only with separate non-overlapping VLANs and careful dual-domain AEP design—EuroForge isolates them.',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Cisco APIC and VMware vCenter Integration Guide 6.0(x)', url: REFS.aciVmm60 },
      { label: 'Cisco APIC Layer 2 Networking Configuration Guide 6.0(x)', url: REFS.aciL2Guide60 }
    ]
  });

  // =========================================================================
  // 8. aci5d3-acc-workflows-11-to-15-ops
  // =========================================================================
  addTopic(cisco, CAT, SUB_ACC, {
    id: 'aci5d3-acc-workflows-11-to-15-ops',
    title: 'ACI Connection Workflows #11–#15: Multi-VLAN Storage, Bare-Metal Multi-EPG, Leaf Migration, Live VLAN Add & Safe Decommission',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Execute Day-2 ACI operational workflows #11 through #15: multi-VLAN storage appliances, bare-metal multi-EPG hosts, leaf-to-leaf server migrations, hitless live VLAN additions, and zero-orphan decommissioning.',
    tags: ['Connection Workflows', 'Workflow #11-#15', 'Storage', 'Migration', 'Day-2 Ops', 'Decommission'],
    overview: 'Day-2 data center operations account for the majority of production outages when engineers add VLANs, migrate workloads across leaves, or decommission retired servers without removing stale `fvRsPathAtt` or `infraPortBlk` references. **ACI Connection Workflow #11** through **ACI Connection Workflow #15** establish hitless Day-2 runbooks for multi-VLAN storage/compute hosts, leaf migrations (`Node 113` -> `Node 111/112` vPC), non-disruptive VLAN expansion, and clean decommissioning.',
    keyConcepts: [
      { term: 'Workflow #11 & #12 (Multi-VLAN Storage & Bare-Metal Multi-EPG)', detail: 'Workflow #11 isolates storage control/iSCSI/NFS/replication VLANs on dedicated EPGs (`EPG-STORAGE-ISCSI`, `EPG-STORAGE-NFS`) with jumbo MTU (`9000` tenant QoS + `9216` fabric), strict `LACP` or multipath non-LACP per vendor HCL, and separate BDs (`arp-flood`, `unicast routing`). Workflow #12 handles bare-metal hosts mixing 1 `native` (`802.1P`) provisioning VLAN with multiple `regular` workload EPGs.' },
      { term: 'Workflow #13 (Server Migration Between Leaves)', detail: 'Moving a host from `Node 113 Eth1/5` to `Node 111/112 Eth1/10` (`vPC`) requires **pre-staging** the target `IFP/IPG/fvRsPathAtt` (`immediate`) BEFORE moving cables, migrating one redundant NIC (if dual-homed) or swinging the port during window, flushing/verifying COOP/EPM endpoint learning, and cleaning up the old `Node 113` binding.' },
      { term: 'Workflow #14 (Hitless New VLAN Addition)', detail: 'Adding `vlan-105` to an active trunk (`IPG-VPC-SRV-LACP`) MUST NEVER touch the existing `IPG`, `AEP`, or existing `fvRsPathAtt` (`vlan-103`). You only extend `VP-PHYS-STATIC` (`fvnsEncapBlk`, additive only!), confirm `fvRsDomAtt` on the new EPG, and add a new `fvRsPathAtt` (`vlan-105`, `regular`).' },
      { term: 'Workflow #15 (Safe Attachment Decommissioning)', detail: 'Deleting objects in reverse order—Tenant `fvRsPathAtt` FIRST -> check `show endpoint` & `show vlan extended` cleared -> delete `infraHPortS` (`IFS-*`) -> delete unique `PC/vPC IPG` -> admin-shut/unpatch physical cable—prevents orphaned `F0467` faults and stale `CAM` entries.' }
    ],
    architectureDetails: [
      {
        term: 'ACI Connection Workflow #11: Storage Appliance Multi-VLAN (iSCSI/NFS/Replication Separation)',
        title: 'ACI Connection Workflow #11: Storage Appliance Multi-VLAN (iSCSI/NFS/Replication Separation)',
        detail: [
          '**Required objects:** `SWP-LEAF-111-112`, `IFP-LEAF-111-112`, `IFS-STG01-VPC` (or separate `IPG-ACC-SINGLE` ports for iSCSI A/B multipath without LACP!), unique `IPG-VPC-STG01-NFS` (`lagT=node`, MTU `9000` QoS/L2 policy, `LACP Active`, `LLDP ON`), `AEP-PROD-SERVERS`, `PHYS-DOM-PROD`, `VP-PHYS-STATIC`, `EPG-STG-NFS` (`vlan-106`), `EPG-STG-REPL` (`vlan-107`).',
          '**Object dependencies:** Storage NAS/NFS LIFs typically use LACP vPC (`IPG-VPC-STG01-NFS`), whereas block **iSCSI** multipathing (MPIO) best practice isolates iSCSI Fabric A (`Node 111`, `IPG-ACC-SINGLE`) and Fabric B (`Node 112`, `IPG-ACC-SINGLE`) across separate VLANs/subnets (`vlan-108`, `vlan-109`) WITHOUT LACP.',
          '**Planning inputs:** Storage controller teaming spec (NFS LACP vs iSCSI MPIO), jumbo MTU (`9000` on storage NICs + `9216` fabric), separate `BD`/`VRF` policies (`arp-flood` if cluster VIPs require it), and VLAN IDs `106..109` in `VP-PHYS-STATIC`.',
          '**Config/verification:** Verify `show interface eth1/14 counters` (`MTU 9216`, zero `giant`/`drop`), `ping -M do -s 8972` between ESXi/DB and storage LIFs, and `show vlan extended` confirming all storage VLANs deployed.',
          '**Expected endpoint learning:** Storage controller MACs/IPs (`10.106.1.10` NFS, `10.108.1.10` iSCSI-A, `10.109.1.10` iSCSI-B) appear deterministically in their respective BDs without cross-leaf MAC flapping.',
          '**Failure points:** Running iSCSI MPIO across a single shared LACP vPC when vendor requires separate L2 domains, omitting jumbo MTU end-to-end (causing silent `8972B` blackhole), or enabling `BPDU Guard` when storage chassis bridges internal ports.',
          '**Troubleshooting:** Test `ping` with `DF=1` at `1472B` vs `8972B`; inspect `show queuing interface eth1/14` and `show policy-map interface` for MTU/QoS drops.',
          '**Operational risk:** Editing QoS/MTU policy on a live shared IPG flaps storage paths across the pod and triggers iSCSI/NFS datastore APD (`All Paths Down`).',
          '**Rollback:** Revert newly added storage `fvRsPathAtt` bindings or migrate LIFs back to pre-change MTU `1500` / prior port selector before removing `IFS-STG01-VPC`.'
        ].join('\n')
      },
      {
        term: 'ACI Connection Workflow #12: Multiple VLANs on Bare-Metal Host (Mixed Native + Tagged Subinterfaces)',
        title: 'ACI Connection Workflow #12: Multiple VLANs on Bare-Metal Host (Mixed Native + Tagged Subinterfaces)',
        detail: [
          '**Required objects:** `SWP-LEAF-111-112`, `IFP-LEAF-111-112`, `IFS-SRV-VPC-10`, `IPG-VPC-SRV-LACP`, `AEP-PROD-SERVERS`, `PHYS-DOM-PROD`, `VP-PHYS-STATIC`, `EPG-WEB` (`vlan-101`, `mode="native"`), `EPG-APP` (`vlan-102`, `mode="regular"`), `EPG-DB` (`vlan-103`, `mode="regular"`).',
          '**Object dependencies:** All 3 EPGs require `fvRsDomAtt` -> `PHYS-DOM-PROD` and `fvRsPathAtt` -> `protpaths-111-112/pathep-[IPG-VPC-SRV-LACP]`; ONLY `EPG-WEB` uses `mode="native"` while `EPG-APP` and `EPG-DB` use `mode="regular"`.',
          '**Planning inputs:** Host bond `bond0` untagged (`10.101.1.40/24` PXE/MGMT), `bond0.102` (`10.102.1.40/24`), `bond0.103` (`10.103.1.40/24`), confirmation that `EPG-WEB` is the sole native VLAN on `IPG-VPC-SRV-LACP`.',
          '**Config/verification:** Check `show vlan extended` (`vlan-101` native, `vlan-102,103` tagged on `Po1`) and `ip -d link show` on Linux verifying `bond0` + `802.1Q` VLAN subinterfaces.',
          '**Expected endpoint learning:** Same bond MAC (`aa:bb:cc:dd:ee:10`) appears cleanly in `BD-WEB-101` (from untagged frames), `BD-APP-102` (`vlan-102`), and `BD-DB-103` (`vlan-103`) on `Po1` because ACI scopes MAC tables per BD/VLAN.',
          '**Failure points:** Binding a second EPG as `native` or `untagged` (`F0467`), configuring `bond0.101` tagged on Linux while ACI has `mode="native"` (tagged `101` dropped!), or missing contract between `EPG-APP` and `EPG-DB`.',
          '**Troubleshooting:** Run `moquery -c fvRsPathAtt -f \'fv.RsPathAtt.tDn*"IPG-VPC-SRV-LACP"\'` to audit `mode` per encap; verify Linux `tcpdump -i bond0 -e` tag presence.',
          '**Operational risk:** Changing the `native` EPG while bare-metal OS boots or accesses NFS/PXE severs untagged management immediately.',
          '**Rollback:** Remove the added `regular` `fvRsPathAtt` (`vlan-102`/`103`) or flip `EPG-WEB` back to `mode="untagged"` if reverting to single-VLAN.'
        ].join('\n')
      },
      {
        term: 'ACI Connection Workflow #13: Server Migration Between Leaves (Node 113 to Node 111/112 vPC)',
        title: 'ACI Connection Workflow #13: Server Migration Between Leaves (Node 113 to Node 111/112 vPC)',
        detail: [
          '**Required objects:** Source `SWP-LEAF-113` / `IFP-LEAF-113` (`Eth1/5`) / `fvRsPathAtt(paths-113/pathep-[eth1/5])`; Target `SWP-LEAF-111-112` / `IFP-LEAF-111-112` / `IFS-SRV-VPC-10` / `IPG-VPC-SRV-LACP` / `fvRsPathAtt(protpaths-111-112/pathep-[IPG-VPC-SRV-LACP])`.',
          '**Object dependencies:** Both source and target paths MUST reference the same `PHYS-DOM-PROD` (`VP-PHYS-STATIC`) and EPG (`EPG-DB` `vlan-103`) **simultaneously** during the pre-staged migration window (`instrImedcy="immediate"`).',
          '**Planning inputs:** Maintenance window, target patch ports (`Node 111/112 Eth1/10`), host bonding reconfiguration plan (standalone -> `802.3ad` or NIC2-first swing), pre-move `show endpoint` baseline.',
          '**Config/verification:** (1) Pre-stage target `IFS-SRV-VPC-10` + `IPG-VPC-SRV-LACP` + `fvRsPathAtt` (`immediate`); (2) verify `show vlan extended` on `Node 111/112` BEFORE unplugging `Node 113`; (3) re-cable/swing host and send GARP; (4) verify `show endpoint` moved to `Node 111/112 Po1`; (5) delete old `Node 113` `fvRsPathAtt`.',
          '**Expected endpoint learning:** Upon GARP/first frame at `Node 111/112`, COOP updates spine endpoint registry to `Node 111/112` `VPC-VIP`, and `Node 113` ages out/deletes the old `Local` entry via bounce/update.',
          '**Failure points:** Deleting `Node 113` binding before target is verified, target `fvRsPathAtt` missing `mode="untagged"`/`regular` parity, or stale silent IP on `Node 113` until `Node 113` link drops (`local` bounce entry).',
          '**Troubleshooting:** Check `show endpoint ip 10.103.1.40` on `Node 113`, `Node 111`, and `ALPHA-SPINE-101` (`show coop internal info repo ep`); force host `arping -U` if silent.',
          '**Operational risk:** Unplugging `Node 113` before `Node 111/112` `IPG-VPC-SRV-LACP` and `fvRsPathAtt` are committed turns a 5-second swing into an extended outage.',
          '**Rollback:** Because `Node 113` `fvRsPathAtt` remains pre-staged until post-migration sign-off, simply re-patch the cable back to `Node 113 Eth1/5` (and revert host NIC bonding if changed) for instant rollback.'
        ].join('\n')
      },
      {
        term: 'ACI Connection Workflow #14: New VLAN Addition Without Dropping Existing Production Traffic',
        title: 'ACI Connection Workflow #14: New VLAN Addition Without Dropping Existing Production Traffic',
        detail: [
          '**Required objects:** `VP-PHYS-STATIC` (`fvnsVlanInstP` — additive `fvnsEncapBlk` only if new VLAN is outside `101-120`), new `EPG-ERP-MFG` (`fvAEPg` + `BD-ERP-104`), `fvRsDomAtt` (`PHYS-DOM-PROD`), `fvRsPathAtt` (`protpaths-111-112/pathep-[IPG-VPC-SRV-LACP]`, `encap="vlan-104"`, `mode="regular"`, `instrImedcy="immediate"`).',
          '**Object dependencies:** ZERO edits to `SWP-LEAF-111-112`, `IFP-LEAF-111-112`, `IPG-VPC-SRV-LACP`, `AEP-PROD-SERVERS`, or existing `EPG-DB` `fvRsPathAtt` (`vlan-103`).',
          '**Planning inputs:** Confirmed free VLAN (`104`), verified `BD-ERP-104` + Contract (`CON-*`), confirmation `mode="regular"` (NOT `native`/`untagged`), and host `bond0.104` ready.',
          '**Config/verification:** Apply `fvRsDomAtt` + `fvRsPathAtt` (`vlan-104`, `regular`) on `EPG-ERP-MFG`; run continuous `ping` on `10.103.1.40` (`vlan-103`) confirming **0 lost packets**; verify `show vlan extended` now lists both `103` and `104` on `Po1`.',
          '**Expected endpoint learning:** Existing `EPG-DB` (`10.103.1.40`) remains untouched in CAM/EPM; `EPG-ERP-MFG` (`10.104.1.40`) learns independently on `Po1` once `bond0.104` sends ARP.',
          '**Failure points:** Accidentally editing `VP-PHYS-STATIC` existing block bounds (`101-120` deleted & re-added instead of adding a new `fvnsEncapBlk`!), adding a second `native` VLAN (`F0467`), or touching `IPG-VPC-SRV-LACP` sub-policies.',
          '**Troubleshooting:** Check `moquery -c faultInst -f \'fault.Inst.dn*"EPG-ERP-MFG"\'` and `show vlan extended` on `Node 111/112`.',
          '**Operational risk:** Modifying or shrinking an existing `fvnsEncapBlk` (`from="vlan-101" to="vlan-120"`) instead of adding a separate block drops all active VLANs in that block fabric-wide!',
          '**Rollback:** Delete ONLY the new `fvRsPathAtt` (`vlan-104`) under `EPG-ERP-MFG`; existing `vlan-103` production traffic experiences zero impact.'
        ].join('\n')
      },
      {
        term: 'ACI Connection Workflow #15: Safe Attachment Decommissioning (Zero Orphaned CAM / Stale Bindings)',
        title: 'ACI Connection Workflow #15: Safe Attachment Decommissioning (Zero Orphaned CAM / Stale Bindings)',
        detail: [
          '**Required objects:** Target `fvRsPathAtt` entries across all EPGs on the port/vPC, `IFS-*` (`infraHPortS`), unique `IPG-VPC-*` (`infraAccBndlGrp`, if PC/vPC), physical port admin state (`fabric:OutOfService` / admin-down).',
          '**Object dependencies:** Strictly **top-down Tenant -> Access -> Physical order**: (1) Confirm host powered down & zero `show endpoint` traffic; (2) Delete ALL `fvRsPathAtt` targeting the port/vPC; (3) Verify `show vlan extended` shows zero EPG VLANs left on port; (4) Admin-shut / blacklist port (`OutOfService`); (5) Delete `IFS-*` (`infraHPortS`) and unique `IPG-VPC-*` (NEVER delete shared `IPG-ACC-SINGLE` or `AEP-PROD-SERVERS`!).',
          '**Planning inputs:** Decommission ticket sign-off, exact list of `fvRsPathAtt` consumers (`moquery -c fvRsPathAtt -f \'fv.RsPathAtt.tDn*"..."\'`), confirmation whether IPG is shared (`IPG-ACC-SINGLE`) or dedicated (`IPG-VPC-SRV-LACP`).',
          '**Config/verification:** Query `moquery -c fvRsPathAtt` returning 0 hits for the retired path; confirm `show endpoint` empty, `show vlan extended` empty on `Eth1/10`, and `moquery -c faultInst` shows zero `F0467` orphaned-path faults.',
          '**Expected endpoint learning:** Endpoint MAC/IP (`10.103.1.40`) is purged from `Node 111/112` EPM and spine COOP immediately upon link-down / `fvRsPathAtt` removal, leaving zero stale bounce entries.',
          '**Failure points:** Deleting `IPG-VPC-SRV-LACP` or `IFS-SRV-VPC-10` BEFORE removing `fvRsPathAtt` (leaves orphaned `fvRsPathAtt` throwing `F0467` indefinitely!), or accidentally deleting shared `IPG-ACC-SINGLE` (takes down all remaining single-homed servers!).',
          '**Troubleshooting:** If `F0467` appears post-decommission, run `moquery -c fvRsPathAtt -f \'fv.RsPathAtt.tDn*"OLD_NAME"\'` and delete the lingering Tenant static bindings.',
          '**Operational risk:** Re-patching a new server onto a port that still holds legacy `fvRsPathAtt` VLAN bindings leaks the old tenant EPGs to the new host.',
          '**Rollback:** Restore from pre-decommission `configSnapshot` (or re-post saved `fvRsPathAtt` + `IFS-*` JSON) and bring port back `InService` if server retirement is cancelled.'
        ].join('\n')
      },
      {
        term: 'Precondition & Operational Risk Warning',
        title: 'Precondition & Operational Risk Warning',
        detail: 'Preconditions: Confirm additive-only VLAN pool block changes (`Workflow #14`), pre-stage target bindings prior to physical cable moves (`Workflow #13`), and audit all `fvRsPathAtt` consumers before deleting any IPG (`Workflow #15`). Operational Risk: Deleting a vPC IPG before removing `fvRsPathAtt` leaves permanent `F0467` faults, while modifying an active `fvnsEncapBlk` bounds instead of adding a new block drops production VLANs.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: Capture `moquery -c fvRsPathAtt` + APIC `configSnapshot` before Day-2 additions, migrations, or decommissions. In `Workflow #13`, keep source `Node 113` bindings active until `Node 111/112` `show endpoint` passes; in `Workflow #14`, delete only the newly added `fvRsPathAtt`; in `Workflow #15`, re-apply exported JSON or snapshot.'
      }
    ],
    cliConfigs: [
      {
        title: 'Workflow #13/#14/#15 Pre-Flight Audit & Zero-Orphan Decommission Queries (Simulated evidence)',
        label: 'Workflow #13/#14/#15 Pre-Flight Audit & Zero-Orphan Decommission Queries (Simulated evidence)',
        platform: 'Cisco APIC 6.0(x) Bash / moquery — Simulated evidence',
        code: `# (Simulated evidence) Device tested: 0
# Find EVERY EPG bound to IPG-VPC-SRV-LACP before migration or decommission:
moquery -c fvRsPathAtt -f 'fv.RsPathAtt.tDn*"IPG-VPC-SRV-LACP"' | egrep "dn|encap|mode"

# Find EVERY Interface Selector using IPG-ACC-SINGLE (never delete shared IPG!):
moquery -c infraRsAccBaseGrp -f 'infra.RsAccBaseGrp.tDn*"IPG-ACC-SINGLE"' | grep dn

# Additive-only VLAN block check in VP-PHYS-STATIC:
moquery -c fvnsEncapBlk -f 'fvns.EncapBlk.dn*"VP-PHYS-STATIC"'`
      },
      {
        title: 'Verify Hitless Workflow #14 VLAN Add & Workflow #13 Endpoint Move on Leaves (Simulated evidence)',
        label: 'Verify Hitless Workflow #14 VLAN Add & Workflow #13 Endpoint Move on Leaves (Simulated evidence)',
        platform: 'Cisco Nexus 9000 ACI Mode (Node 111 / Node 113) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show vlan extended | grep -E "103|104"
show endpoint ip 10.103.1.40
show coop internal info repo ep key 10.103.1.40`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): Storage (`Workflow #11`) and mixed bare-metal (`Workflow #12`) bring up multi-VLAN subinterfaces cleanly, `Workflow #13` pre-stages `Node 111/112` for rapid cable swing, `Workflow #14` adds `vlan-104` with zero loss on `vlan-103`, and `Workflow #15` clears `fvRsPathAtt` -> `IFS` -> `IPG` with zero orphaned `F0467` faults.',
    comparisonTable: {
      title: 'ACI Connection Workflows #11–#15 Operational Summary',
      headers: ['Workflow', 'Primary Goal', 'Critical Sequencing Rule', 'Common Mistake Avoided'],
      rows: [
        ['`ACI Connection Workflow #11`', 'Multi-VLAN Storage (`NFS`/`iSCSI`)', 'Separate LACP NAS vs non-LACP iSCSI + MTU `9000`', 'Putting MPIO iSCSI into single LACP or dropping jumbo frames'],
        ['`ACI Connection Workflow #12`', 'Bare-metal mixed `native` + `regular`', 'Max 1 `native` EPG + N `regular` EPGs on `IPG-VPC-SRV-LACP`', 'Binding two `native`/`untagged` EPGs on one bundle (`F0467`)'],
        ['`ACI Connection Workflow #13`', 'Server migration (`Node 113` -> `111/112`)', 'Pre-stage target `fvRsPathAtt` BEFORE unplugging `113`', 'Deleting source binding before target cabling is verified'],
        ['`ACI Connection Workflow #14`', 'Hitless live VLAN add (`vlan-104`)', 'Add `fvRsPathAtt` only (additive `fvnsEncapBlk` if needed)', 'Editing live IPG or shrinking existing VLAN pool block'],
        ['`ACI Connection Workflow #15`', 'Safe attachment decommission', 'Delete `fvRsPathAtt` FIRST -> `IFS-*` -> unique `IPG`', 'Orphaned `F0467` faults or deleting shared `IPG-ACC-SINGLE`']
      ]
    },
    troubleshooting: [
      {
        symptom: 'After decommissioning a retired vPC server, EPG-DB raises persistent critical fault F0467 (invalid-path)',
        causes: [
          'The engineer deleted `IPG-VPC-SRV-OLD` and `IFS-SRV-VPC-OLD` before deleting `fvRsPathAtt` under `EPG-DB` (and `EPG-ERP-MFG`).'
        ],
        resolution: [
          'Run `moquery -c fvRsPathAtt -f \'fv.RsPathAtt.tDn*"IPG-VPC-SRV-OLD"\'` to locate all remaining EPG bindings and delete those `fvRsPathAtt` objects.'
        ]
      },
      {
        symptom: 'After migrating a bare-metal host from Node 113 to Node 111/112 (Workflow #13), replies still try to reach Node 113 for 60+ seconds',
        causes: [
          'Host remained silent after cable swap or `Node 113 Eth1/5` still held an active `UP` optical loop/transceiver preventing immediate link-down bounce flush.'
        ],
        resolution: [
          'Trigger `arping -U -I bond0.103 10.103.1.40` from the migrated host and admin-shut/decommission `Node 113 Eth1/5` immediately once verified.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Executing Day-2 Live VLAN Add (#14) and Safe Decommission (#15) Without Faults',
      objectives: [
        'Add `vlan-104` (`EPG-ERP-MFG`) onto `IPG-VPC-SRV-LACP` with zero packet loss on `vlan-103` (`EPG-DB`).',
        'Decommission a test vPC server cleanly in reverse order (`fvRsPathAtt` -> `IFS` -> unique `IPG`) and confirm `0` `F0467` faults.'
      ],
      steps: [
        'Run `moquery -c fvRsPathAtt` before and after adding `EPG-ERP-MFG` (`vlan-104`) to `IPG-VPC-SRV-LACP`.',
        'Execute the 5-step Workflow #15 decommission sequence on a test port and verify `faultInst` remains clean.'
      ]
    },
    interviewQA: [
      {
        q: 'In Workflow #14, why is adding a new VLAN to a live vPC server hitless in ACI—and what careless click would turn it into an outage?',
        a: 'B1-B2: Adding a new `fvRsPathAtt` (`vlan-104`) to an EPG only programs the new VLAN without touching the physical IPG or existing VLAN `103`—unless someone edits the IPG or shrinks/replaces the existing VLAN pool block. Senior Detail: In ACI, `IPG-VPC-SRV-LACP` stays completely untouched during a VLAN addition. Outages happen when an engineer (1) edits an existing `fvnsEncapBlk` (`101-120`) carelessly or deletes/re-adds it instead of creating a second additive block, (2) modifies `LACP`/`LLDP`/`Link-Level` on `IPG-VPC-SRV-LACP`, or (3) adds the new VLAN as `mode="native"` when another `native` VLAN already exists. Follow-up: What should always be verified in `VP-PHYS-STATIC` first? Whether `vlan-104` already lies inside `101-120`.',
        difficulty: 'Foundation'
      },
      {
        q: 'What is the mandatory deletion order in Workflow #15 when decommissioning a retired vPC server, and what happens if you reverse it?',
        a: 'B1-B2: Always remove Tenant `fvRsPathAtt` bindings first, then the Interface Selector (`IFS-*`), and finally the unique vPC IPG—reversing the order leaves orphaned `F0467` faults or breaks other servers if an IPG was shared. Senior Detail: If you delete `IPG-VPC-OLD` while `EPG-DB` and `EPG-ERP-MFG` still hold `fvRsPathAtt` pointing to `protpaths-111-112/pathep-[IPG-VPC-OLD]`, APIC immediately raises critical `F0467` (`invalid-path`) faults across those EPGs. Even worse, deleting a shared `IPG-ACC-SINGLE` destroys L1/L2 configuration for every remaining single-homed server on that leaf. Follow-up: How do you check every consumer before deleting an IPG? Query `fvRsPathAtt` for the IPG name and `infraRsAccBaseGrp` for all `infraHPortS` consumers.',
        difficulty: 'Intermediate'
      },
      {
        q: 'Plan Workflow #13 to migrate a single-homed server on Node 113 Eth1/5 (EPG-DB vlan-103) to Node 111/112 Eth1/10 (vPC) with sub-second downtime.',
        a: 'B1-B2: Pre-stage the target `Node 111/112` vPC selector, IPG, and `fvRsPathAtt` (`immediate`) before moving cables, verify `show vlan extended` on both target leaves, swing the host, trigger GARP, and only then remove `Node 113` bindings. Senior Detail: Keeping `fvRsPathAtt` active on BOTH `Node 113` (`paths-113/pathep-[eth1/5]`) and `Node 111/112` (`protpaths-111-112/pathep-[IPG-VPC-SRV-LACP]`) ensures `vlan-103` is pre-programmed in `Node 111/112` hardware before the cable ever moves. Once the NIC connects to `111/112` and emits GARP, COOP updates the leaf VTEP mapping immediately. Removing `Node 113` `fvRsPathAtt` *last* preserves an instant re-plug rollback path. Follow-up: What if the host is dual-NIC `active-backup`? Move the standby NIC to `Node 111` first, fail over to it, then move the second NIC.',
        difficulty: 'Senior'
      },
      {
        q: 'In Workflow #11, why does a storage engineer insist on two non-LACP Access Port IPGs on Node 111 and Node 112 for iSCSI block storage instead of an LACP vPC?',
        a: 'B1-B2: Storage arrays using iSCSI MPIO want two isolated, independent L2 paths (`Fabric A` and `Fabric B`) so each initiator session deterministically pins to one physical NIC and leaf without LACP hashing ambiguity or vPC failover coupling. Senior Detail: With MPIO across `EPG-STG-ISCSI-A` (`vlan-108` on `Node 111`, `IPG-ACC-SINGLE`) and `EPG-STG-ISCSI-B` (`vlan-109` on `Node 112`, `IPG-ACC-SINGLE`), storage initiators establish parallel TCP sessions over completely disjoint L2 broadcast domains and leaves. Meanwhile, NFS/SMB NAS LIFs often use `IPG-VPC-STG01-NFS` (`LACP Active` vPC) for multi-client bandwidth aggregation. Combining `MTU 9000` (with `9216` fabric MTU) and keeping `BPDU Guard` verified per vendor NIC spec ensures zero APD events. Follow-up: Can iSCSI A and B share one VLAN across vPC? Possible, but disjoint VLANs/subnets on separate access ports remain the cleanest isolation.',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Cisco APIC Layer 2 Networking Configuration Guide 6.0(x)', url: REFS.aciL2Guide60 },
      { label: 'Cisco APIC Troubleshooting Guide 6.0(x)', url: REFS.aciTshoot60 }
    ]
  });

  // =========================================================================
  // 9. aci5d3-acc-lacp-vpc-domain-protection
  // =========================================================================
  addTopic(cisco, CAT, SUB_ACC, {
    id: 'aci5d3-acc-lacp-vpc-domain-protection',
    title: 'LACP Active/Passive/MAC-Pinning, vPC Explicit Protection Groups (fabricProtPol) & Asymmetric Link-Down Behavior',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Master ACI peer-link-less vPC domain protection (fabricExplicitGEp), LACP modes (active, passive, off, mac-pin), fast vs normal timers, and asymmetric orphan-link bounce forwarding via the spine VTEP overlay.',
    tags: ['LACP', 'vPC', 'fabricProtPol', 'fabricExplicitGEp', 'MAC-Pinning', 'Bounce Entry', 'Orphan Port'],
    overview: 'Unlike standalone NX-OS—which requires a dedicated physical **vPC Peer-Link** and **Peer-Keepalive** between two switches—Cisco ACI builds a **peer-link-less vPC** using the spine-leaf VXLAN IP fabric itself as the control and data plane. Two leaves (`Node 111` + `Node 112`) are paired via an **Explicit vPC Protection Group (`fabricExplicitGEp` under `fabricProtPol`)** that assigns a shared Anycast **vPC Virtual IP (`VPC-VIP`)** inside TEP pool `10.0.0.0/16` and synchronizes endpoint/LACP state over ZMQ/CFS across the spines.',
    keyConcepts: [
      { term: 'Explicit vPC Protection Group (fabricExplicitGEp)', detail: 'Located under `Fabric > Access Policies > Policies > Switch > Virtual Port Channel default`, `fabricExplicitGEp` pairs two leaves (`Node 111` + `Node 112`, Logical Pair ID `111`) using a **vPC Domain Policy** (`peerDeadIntvl` = `200s` default) and allocates a shared `VPC-VIP` TEP. Both leaves MUST belong to the same Pod (`Pod 1`) and cannot be paired across Pods.' },
      { term: 'LACP Modes in lacpLagPol (active, passive, off, mac-pin, mac-pin-nicload)', detail: '**`active`**: Initiates LACP PDUs (EuroForge standard for Linux `802.3ad` and firewalls). **`passive`**: Only replies to peer LACP PDUs (risks mutual passive deadlock). **`off`**: Static mode-on port-channel (avoid due to silent cabling mismatch risk). **`mac-pin` / `mac-pin-nicload`**: Disables LACP entirely and pins each VM/host MAC to a single member link (used for ESXi `Originating Virtual Port` without DVS LACP).' },
      { term: 'LACP Control Flags & Timers (suspend-individual, fast vs normal)', detail: 'Default `lacpLagPol` enables `susp-individual` (`suspend-individual`) so a port failing LACP negotiation suspends rather than leaking untagged/unbundled loops—disable `susp-individual` (`graceful-conv` / non-suspend) ONLY when a PXE-booting server needs one link up before Linux loads its bonding driver! `fast` timer (`1s` TX / `3s` timeout) vs `normal` (`30s` TX / `90s` timeout) must match the host.' },
      { term: 'Asymmetric Link-Down & Bounce-Entry Forwarding (Peer-Link-Less vPC)', detail: 'If `Node 111 Eth1/10` goes down while `Node 112 Eth1/10` stays up, `Node 111` has **no direct peer-link** to `Node 112`. Instead, `Node 111` checks its ZMQ-synced vPC state: if `Node 112` still holds the vPC up, `Node 111` redirects frames destined to that host over the VXLAN spine overlay directly to `Node 112`’s individual PTEP (or uses the shared `VPC-VIP` routing convergence) with zero orphan traffic blackhole.' }
    ],
    architectureDetails: [
      {
        term: 'ACI Peer-Link-Less vPC Architecture & Asymmetric Link-Down Path',
        title: 'ACI Peer-Link-Less vPC Architecture & Asymmetric Link-Down Path',
        detail: 'EuroForge `Node 111 / Node 112` vPC Overlay (`VPC-VIP` in `10.0.0.0/16`):\n```\n               [ALPHA-SPINE-101 / 102]  (VXLAN Underlay + COOP)\n                /                   \\\n   (PTEP 10.0.0.111)             (PTEP 10.0.0.112)\n  [ALPHA-LEAF-101: 111] <--ZMQ--> [ALPHA-LEAF-102: 112]\n         |  (Shared Anycast VPC-VIP: 10.0.0.211)  |\n     Eth1/10 [DOWN!]                           Eth1/10 [UP]\n         \\                                        /\n          +=====[Linux Server: IPG-VPC-SRV-LACP]===+\n  *Traffic arriving at Node 111 for Server redirects via Spine VXLAN to Node 112 PTEP.*\n```'
      },
      {
        term: 'Why ACI vPC Requires No Peer-Link & What Happens During Peer Dead',
        title: 'Why ACI vPC Requires No Peer-Link & What Happens During Peer Dead',
        detail: 'Because spines connect every leaf at 40G/100G, ACI treats the spine tier as a multi-terabit distributed backplane. Each leaf maintains a **Physical TEP (`PTEP`)** plus the shared **vPC Virtual TEP (`VPC-VIP`)**. Remote leaves send traffic for dual-homed servers to `VPC-VIP` (ECMP across `Node 111` and `Node 112`); if `Node 111` loses its local `Eth1/10` member, `Node 111` withdraws local reachability or bounces packets to `Node 112` PTEP; if `Node 111` reloads completely, spines withdraw `Node 111` from `VPC-VIP` ECMP automatically via IS-IS.'
      },
      {
        term: 'Precondition & Operational Risk Warning',
        title: 'Precondition & Operational Risk Warning',
        detail: 'Preconditions: Verify `Node 111` and `Node 112` are in the same Pod (`Pod 1`), run identical APIC-managed NX-OS versions, and have symmetric `fabricProtPol` (`fabricExplicitGEp`) configuration before binding any `lagT=node` IPG. Operational Risk: Disabling `susp-individual` globally on `POL-LACP-ACTIVE` without strict need allows un-negotiated host ports (mis-wired to two different servers!) to forward unbundled traffic and cause MAC flapping.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: Never delete a live `fabricExplicitGEp` (`111-112`) during production—doing so tears down every vPC across `Node 111` and `Node 112` simultaneously! If a `lacpLagPol` change (`fast` timer or `suspend-individual`) destabilizes a host, create a cloned `POL-LACP-*` policy and swap ONLY that host’s IPG `infraRsLacpPol` back to the prior validated policy.'
      }
    ],
    cliConfigs: [
      {
        title: 'Configure vPC Explicit Protection Group & LACP Policies via REST JSON (Simulated evidence)',
        label: 'Configure vPC Explicit Protection Group & LACP Policies via REST JSON (Simulated evidence)',
        platform: 'Cisco APIC 6.0(x) REST API Payload — Simulated evidence',
        code: `# (Simulated evidence) Device tested: 0
# 1. Explicit vPC Protection Group pairing Node 111 & Node 112 (ID 111)
# POST /api/mo/uni/fabric/protpol.json
{
  "fabricProtPol": {
    "attributes": { "pairT": "explicit" },
    "children": [
      {
        "fabricExplicitGEp": {
          "attributes": { "name": "VPC-PAIR-111-112", "id": "111" },
          "children": [
            { "fabricNodePEp": { "attributes": { "id": "111" } } },
            { "fabricNodePEp": { "attributes": { "id": "112" } } },
            { "fabricRsVpcInstPol": { "attributes": { "tDn": "uni/fabric/vpcInst-default" } } }
          ]
        }
      }
    ]
  }
}

# 2. LACP Active vs MAC-Pinning Policies
# POST /api/mo/uni/infra/lacplagp-POL-LACP-ACTIVE.json
{
  "lacpLagPol": {
    "attributes": {
      "name": "POL-LACP-ACTIVE",
      "mode": "active",
      "ctrl": "fast-sel-hot-stdby,graceful-conv,susp-individual"
    }
  }
}`
      },
      {
        title: 'Inspect vPC VIP, Peer Sync & Asymmetric Link-Down State on Node 111/112 (Simulated evidence)',
        label: 'Inspect vPC VIP, Peer Sync & Asymmetric Link-Down State on Node 111/112 (Simulated evidence)',
        platform: 'Cisco Nexus 9000 ACI Mode (Node 111 N9K-C93180YC-FX3) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show vpc brief
show vpc extended
show vpc consistency-parameters global
show lacp internal
show coop internal info repo ep`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `fabricExplicitGEp` `VPC-PAIR-111-112` (`id=111`) allocates a shared `VPC-VIP` across `Node 111` and `Node 112`; `show vpc extended` shows `Peer status: peer adjacency formed ok` over ZMQ/IS-IS, and shutting `Node 111 Eth1/10` redirects traffic cleanly via `Node 112` PTEP without interrupting `IPG-VPC-SRV-LACP`.',
    comparisonTable: {
      title: 'ACI `lacpLagPol` Modes Compared',
      headers: ['Mode', 'LACP PDUs Sent?', 'Failover / Loop Safety', 'EuroForge Target Workload'],
      rows: [
        ['`active` (LACP Active)', 'Yes (initiates negotiation)', 'High: detects cabling mismatches via `susp-individual`', 'Linux `802.3ad`, HA Firewalls, External Switches'],
        ['`passive` (LACP Passive)', 'Replies only if peer initiates', 'Deadlocks if peer is also passive', 'Rarely used; only if peer mandates active-only'],
        ['`off` (Static PC / On)', 'None (forced bundle)', 'Low: silent drops on mis-wiring', 'Legacy static LAG devices incapable of LACP'],
        ['`mac-pin` / `mac-pin-nicload`', 'None (LACP disabled)', 'MAC pinned per uplink; vPC prevents loops', 'VMware ESXi DVS without LACP (`Orig. Virtual Port`)']
      ]
    },
    troubleshooting: [
      {
        symptom: 'vPC bundles on Node 111 and Node 112 refuse to form (show vpc brief reports Domain not configured or Peer down)',
        causes: [
          '`fabricExplicitGEp` is missing `Node 111` or `Node 112`, OR both switches reside in different APIC Pods (`Pod 1` vs `Pod 2`), OR IS-IS underlay reachability to `VPC-VIP` is broken.'
        ],
        resolution: [
          'Verify `moquery -c fabricExplicitGEp` lists `id="111"` and `id="112"` inside the same Pod; check `show isis adjacency vrf overlay-1` on both leaves.'
        ]
      },
      {
        symptom: 'PXE-booting server on IPG-VPC-SRV-LACP fails to obtain DHCP because Eth1/10 stays suspended before Linux loads 802.3ad',
        causes: [
          '`POL-LACP-ACTIVE` has `susp-individual` enabled, so `Node 111/112` suspend `Eth1/10` while BIOS/PXE transmits untagged DHCP without speaking LACP.'
        ],
        resolution: [
          'Either use a dedicated PXE provisioning port (`Workflow #01`), or temporarily enable LACP Fallback (disable `susp-individual` on a provisioning-specific `POL-LACP-FALLBACK` policy) during PXE.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Validating vPC Explicit Protection Group & Asymmetric Link-Down Bounce Behavior',
      objectives: [
        'Inspect `fabricExplicitGEp` `VPC-PAIR-111-112` and verify `VPC-VIP` allocation in `show vpc extended`.',
        'Simulate shutting `Node 111 Eth1/10` (`Workflow #05`) and verify zero drop on `Node 112 Eth1/10`.'
      ],
      steps: [
        'Run `show vpc extended` and `show lacp internal` on `Node 111` and `Node 112` to record `VPC-VIP` and System MAC.',
        'Admin-shut `Node 111 Eth1/10` and verify `Node 111` bounces inbound spine traffic to `Node 112` PTEP while `Node 112` keeps `Po1` `up`.'
      ]
    },
    interviewQA: [
      {
        q: 'How does Cisco ACI implement vPC without a dedicated physical Peer-Link between Node 111 and Node 112?',
        a: 'B1-B2: ACI uses the spine-leaf VXLAN IP underlay and ZMQ/CFS over the spines instead of a dedicated peer-link cable, pairing the two leaves via an Explicit vPC Protection Group. Senior Detail: When `fabricExplicitGEp` pairs `Node 111` and `Node 112`, APIC allocates a shared Anycast **vPC Virtual IP (`VPC-VIP`)** advertised by both leaves in IS-IS `overlay-1`. Control-plane MAC/IP and vPC state sync over ZMQ/CFS via the spines; if one leaf loses its local vPC member (`Node 111 Eth1/10` down), it redirects traffic via VXLAN bounce over the spines to `Node 112`’s individual `PTEP`. Follow-up: Can a vPC span across Pod 1 and Pod 2? Never—both leaves must be in the same Pod.',
        difficulty: 'Foundation'
      },
      {
        q: 'What is the function of the LACP suspend-individual flag, and when would you ever disable it?',
        a: 'B1-B2: `suspend-individual` suspends a port-channel member if LACP negotiation fails, preventing loops; you only disable it (LACP Fallback) for temporary PXE/auto-install servers that cannot speak LACP at boot. Senior Detail: Leaving `susp-individual` enabled on `POL-LACP-ACTIVE` guarantees that if one cable goes to the wrong switch or a NIC lacks `802.3ad`, ACI puts the port in suspended (`S`) state rather than forwarding unbundled broadcast frames. Disabling `susp-individual` lets one port forward as an individual link until LACP PDUs arrive—useful ONLY for bare-metal PXE provisioning on a dedicated `POL-LACP-FALLBACK` policy. Follow-up: What risk arises if `susp-individual` is disabled on a server plugged into two different hosts? Both ports forward simultaneously without LACP agreement.',
        difficulty: 'Intermediate'
      },
      {
        q: 'Explain what happens to traffic arriving at Node 111 for a vPC-attached server when Node 111 Eth1/10 fails while Node 112 Eth1/10 stays up.',
        a: 'B1-B2: `Node 111` redirects frames over the spine VXLAN underlay to `Node 112` (`PTEP`) so packets still reach the server with minimal loss. Senior Detail: Remote leaves hash traffic toward the shared `VPC-VIP` across `ALPHA-SPINE-101/102`, meaning half of remote flows still land on `Node 111` during link-down. Because `Node 111` tracks via ZMQ that `Node 112` still has `Po1` up, `Node 111` re-encapsulates those packets to `Node 112`’s `PTEP` (bounce/overlay redirection) until endpoint/routing state stabilizes, preventing asymmetric orphan blackholing. Follow-up: What happens if BOTH `Node 111` and `Node 112` lose `Eth1/10`? Both leaves remove the local endpoint and report link-down to COOP.',
        difficulty: 'Senior'
      },
      {
        q: 'A colleague suggests changing LACP timers from normal (30s) to fast (1s) globally on POL-LACP-ACTIVE for all EuroForge servers and firewalls. What operational hazards should you warn against?',
        a: 'B1-B2: Switching a shared LACP policy to `fast` flaps all live bundles if peers don’t support 1-second timers, and `1s` LACP timeouts risk false port drops during CPU spikes on busy hypervisors or firewalls. Senior Detail: First, modifying `POL-LACP-ACTIVE` in place forces renegotiation across every vPC using it (`IPG-VPC-SRV-LACP`, `IPG-VPC-FW01`, etc.). Second, during heavy VMware/firewall control-plane load or ISSU, missing three `1s` LACP PDUs (`3s` timeout) tears down healthy links unnecessarily, whereas `normal` (`90s` timeout) rides through transient CPU pauses while physical carrier loss (`link-down`) still triggers sub-second failover immediately. Use `fast` only on cloned IPGs for explicitly tested peers. Follow-up: Which link failure mechanism triggers sub-second failover even with `normal` LACP timers? Optical/electrical L1 link-down (`carrier-delay`).',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Cisco APIC Layer 2 Networking Configuration Guide 6.0(x)', url: REFS.aciL2Guide60 },
      { label: 'Cisco APIC Basic Configuration Guide 6.0(x)', url: REFS.aciBasic60 }
    ]
  });

  // =========================================================================
  // 10. aci5d3-acc-stp-mcp-storm-control
  // =========================================================================
  addTopic(cisco, CAT, SUB_ACC, {
    id: 'aci5d3-acc-stp-mcp-storm-control',
    title: 'External Spanning Tree BPDU Flooding (infraStpIfPol), MisCabling Protocol (mcpIfPol) & Ingress Storm-Control',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Protect Pod 1 leaf ports against external Layer 2 loops and broadcast storms using ACI BD BPDU flooding mechanics, STP Interface Policies (stpIfPol), MisCabling Protocol (mcpInstPol/mcpIfPol), and Ingress Storm Control.',
    tags: ['STP', 'BPDU Guard', 'MCP', 'mcpIfPol', 'Storm Control', 'Loop Prevention'],
    overview: 'Cisco ACI does **not** run Spanning Tree Protocol internally—its leaf-spine VXLAN fabric is inherently loop-free via IS-IS ECMP. However, external cables still mis-patch, servers still bridge vSwitches accidentally, and external Catalyst switches still emit BPDUs. Understanding how ACI **floods external BPDUs per encap VLAN inside a Bridge Domain**, when to enforce **BPDU Guard (`stpIfPol`)**, how **MisCabling Protocol (`MCP`)** catches non-STP loops, and how **Ingress Storm Control** caps BUM bursts is essential to keeping `DC-ALPHA` resilient.',
    keyConcepts: [
      { term: 'External STP BPDU Flooding in ACI Bridge Domains', detail: 'ACI leaves neither generate BPDUs nor block ports via STP. Instead, an incoming `802.1D`/`PVST+`/`MST` BPDU on `Node 113 Eth1/12` (`vlan-101`) is **flooded inside the Bridge Domain (`BD-WEB-101`) to all other ports sharing that same encap VLAN (`vlan-101`)**—allowing external switches plugged into two different ACI leaves to detect loops and block one port themselves! (Wait: MST/802.1D BPDUs flood on native/VLAN 1 or BD-wide per encap rules—check encap match!).' },
      { term: 'STP Interface Policy (stpIfPol): BPDU Guard vs BPDU Filter', detail: '**`BPDU Guard`**: Immediately `err-disables` a leaf port (`IPG-ACC-SINGLE`, `IPG-VPC-SRV-LACP`) if any BPDU arrives—mandatory on bare-metal/server ports so a rogue desktop switch or mis-patched Catalyst uplink cannot bridge VLANs silently. **`BPDU Filter`**: Silently drops incoming/outgoing BPDUs—dangerous unless a very specific boundary design requires suppressing external STP interaction.' },
      { term: 'MisCabling Protocol (mcpInstPol + mcpIfPol)', detail: 'Because ACI doesn’t run STP, a loop created by plugging two bare-metal ports or two non-STP dumb switches together wouldn’t trigger STP! **MCP** solves this: global `mcpInstPol` sets a secret HMAC key and probe frequency (enable `strict` per-VLAN mode on `APIC 6.0(x)` / `5.2(x)`!), and `mcpIfPol` (`Admin State: Enabled`) injects periodic L2 multicast MCP probes per VLAN. If a leaf receives its own (or another ACI leaf’s) MCP probe back on a port, it immediately `err-disables` the port (`mcp-loop-errdisable`).' },
      { term: 'Ingress Storm-Control Policy (stormctrlIfPol)', detail: 'Limits **Broadcast**, **Unknown Unicast**, and **Multicast** traffic rates (percentage of link bandwidth, e.g., `5%` or `10%`, or PPS rate; `action=drop` vs `shutdown`) at leaf ingress (`stormctrlIfPol` attached to IPG). Dropping excessive BUM (`action=drop`) protects fabric spines and GIPo multicast replication without permanently shutting down a noisy server port unless `shutdown` is required.' }
    ],
    architectureDetails: [
      {
        term: 'ACI Multi-Layer External Loop & Broadcast Protection Stack',
        title: 'ACI Multi-Layer External Loop & Broadcast Protection Stack',
        detail: 'Pod 1 Leaf Edge Protection (`Node 111..114`):\n```\n  Layer 1/2 Rogue Switch on Server Port -> [stpIfPol: BPDU Guard] -> Instant err-disable\n  Non-STP External Wiring Loop          -> [mcpIfPol: MCP Probes] -> Loop detected -> err-disable\n  Faulty NIC / ARP/BUM Flood Burst      -> [stormctrlIfPol: 5%] -> Drop excess BUM at ingress\n  Legitimate External Switch Trunk      -> [BPDU Guard OFF + MCP ON] -> Flood BPDUs across BD\n```'
      },
      {
        term: 'Global MCP Per-VLAN Mode vs Legacy MCP Global Key Caveat',
        title: 'Global MCP Per-VLAN Mode vs Legacy MCP Global Key Caveat',
        detail: 'In legacy MCP mode, ACI sent probes only on the native/untagged VLAN—missing loops restricted to a single tagged VLAN (`vlan-103`)! EuroForge enables **Per-VLAN MCP** (`mcpPerVlan` enabled under `mcpInstPol`, `DOC_RELEASE_DEPENDENT` on APIC 3.2+/5.2/6.0 scales up to hardware PDU limits per leaf—keep max VLANs-per-port reasonable) plus explicit `mcpIfPol` enabled on every L2 access/vPC IPG (`disabled` only on L3Out ports where `l3ext` forbids L2 loop probes).'
      },
      {
        term: 'Precondition & Operational Risk Warning',
        title: 'Precondition & Operational Risk Warning',
        detail: 'Preconditions: Set `mcpInstPol` global key and `loopProtectPduFreq` before enabling `mcpIfPol` on production IPGs, and confirm `BPDU Guard` is OFF on `Workflow #08` external switch trunks (`IPG-VPC-EXT-SW`). Operational Risk: Enabling `BPDU Guard` inside an IPG shared with an external switch—or setting `stormctrlIfPol` action to `shutdown` with an overly low threshold (`1%`) during multicast storage/cluster heartbeats—will `err-disable` live production trunks.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: If `BPDU Guard` or `MCP` err-disables a port during a change window, isolate the external loop/rogue switch first, then revert `stpIfPol` or `stormctrlIfPol` on the affected IPG and recover the port (`enable` / `no shutdown` in APIC Interface Policies or wait for `errdisable` recovery interval).'
      }
    ],
    cliConfigs: [
      {
        title: 'Configure Global MCP, Per-Port MCP, BPDU Guard & Storm-Control Policies via REST JSON (Simulated evidence)',
        label: 'Configure Global MCP, Per-Port MCP, BPDU Guard & Storm-Control Policies via REST JSON (Simulated evidence)',
        platform: 'Cisco APIC 6.0(x) REST API Payload — Simulated evidence',
        code: `# (Simulated evidence) Device tested: 0
# 1. Global MCP Instance Policy (Per-VLAN enabled)
# POST /api/mo/uni/infra/mcpInstP-default.json
{
  "mcpInstPol": {
    "attributes": {
      "name": "default",
      "adminSt": "enabled",
      "ctrl": "pdu-per-vlan",
      "key": "euroforge-mcp-key-01",
      "loopDetectMult": "3",
      "txFreq": "2",
      "txFreqMsec": "0"
    }
  }
}

# 2. Port-level STP BPDU Guard, MCP Enabled & 5% Storm Control (Drop)
# POST /api/mo/uni/infra.json
{
  "infraInfra": {
    "children": [
      { "stpIfPol": { "attributes": { "name": "POL-STP-BPDU-GUARD", "ctrl": "bpdu-guard" } } },
      { "mcpIfPol": { "attributes": { "name": "POL-MCP-ON", "adminSt": "enabled" } } },
      { "stormctrlIfPol": {
          "attributes": { "name": "POL-STORM-5PCT-DROP", "burstRate": "5", "rate": "5", "stormCtrlAction": "drop" }
      } }
    ]
  }
}`
      },
      {
        title: 'Inspect MCP Loop Detection, BPDU Guard Counters & Storm-Control Drops on Node 111 (Simulated evidence)',
        label: 'Inspect MCP Loop Detection, BPDU Guard Counters & Storm-Control Drops on Node 111 (Simulated evidence)',
        platform: 'Cisco Nexus 9000 ACI Mode (Node 111 N9K-C93180YC-FX3) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show mcp internal info global
show mcp internal interface Ethernet1/10
show interface Ethernet1/10 status
show storm-control interface Ethernet1/10`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show mcp internal info global` reports `Admin State: Enabled`, `PDU Per VLAN: Enabled`; `Node 111 Eth1/10` passes MCP probes cleanly with `Loop Detected: No`, `POL-STP-BPDU-GUARD` guards server ports, and `show storm-control` enforces a `5%` ingress BUM ceiling with `Action: Drop`.',
    comparisonTable: {
      title: 'ACI Leaf Edge Protection Policies Compared',
      headers: ['Mechanism', 'Trigger Condition', 'Default Action', 'Where Used in EuroForge'],
      rows: [
        ['BD BPDU Flooding', 'External STP BPDU enters non-guard port', 'Flooded inside BD per encap VLAN', 'External Catalyst trunks (`Workflow #08`)'],
        ['`stpIfPol` (`BPDU Guard`)', 'Any STP BPDU enters server access port', 'Instant `err-disable` (`bpduguard`)', 'All bare-metal & ESXi ports (`IPG-ACC-SINGLE`, `IPG-VPC-SRV-LACP`)'],
        ['`mcpIfPol` + `mcpInstPol`', 'ACI MCP probe loops back into fabric', 'Instant `err-disable` (`mcp-loop`)', 'All L2 access, vPC, & external switch ports (OFF on L3Out)'],
        ['`stormctrlIfPol`', 'Ingress BUM exceeds `rate` (`5%`)', '`drop` excess BUM (or `shutdown`)', 'All server, ESXi, & external switch IPGs']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Newly attached port Eth1/12 on Node 113 immediately enters err-disabled (mcp-loop-errdisable) within 5 seconds of link-up',
        causes: [
          'Two ports on an unmanaged external switch or mis-patched twinax patch panel are looped together on the same VLAN, reflecting ACI MCP probes back to `Node 113`.',
          'Alternatively, two different ACI fabrics share the same default MCP key on a direct L2 interconnect.'
        ],
        resolution: [
          'Run `show mcp internal interface eth1/12` to confirm the exact VLAN and remote leaf/port seen in the looped MCP payload; fix the physical external wiring loop before re-enabling the port.'
        ]
      },
      {
        symptom: 'External Catalyst trunk port flips err-disabled immediately after connecting to Node 113 Eth1/12',
        causes: [
          'The Catalyst port uses `IPG-ACC-SINGLE` or an IPG with `POL-STP-BPDU-GUARD` enabled, tripping on the first Catalyst PVST+/RSTP BPDU.'
        ],
        resolution: [
          'Assign a dedicated external-switch IPG (`IPG-VPC-EXT-SW`) with `BPDU Guard OFF` and `MCP ON`, then clear `err-disable`.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Validating MCP Per-VLAN Loop Protection, BPDU Guard & Ingress Storm Control',
      objectives: [
        'Enable `mcpInstPol` (`pdu-per-vlan`) and verify MCP TX/RX counters on `Node 111 Eth1/10`.',
        'Verify `POL-STP-BPDU-GUARD` triggers on server ports while `POL-STORM-5PCT-DROP` caps simulated broadcast bursts without shutting down the port.'
      ],
      steps: [
        'Inspect `moquery -c mcpInstPol` and `show mcp internal info global` on `Node 111`.',
        'Verify `POL-STP-BPDU-GUARD`, `POL-MCP-ON`, and `POL-STORM-5PCT-DROP` attachments on `IPG-ACC-SINGLE` vs `IPG-VPC-EXT-SW`.'
      ]
    },
    interviewQA: [
      {
        q: 'Why does Cisco ACI need MisCabling Protocol (MCP) when its spine-leaf fabric doesn’t run Spanning Tree?',
        a: 'B1-B2: Because ACI doesn’t run STP, an external non-STP loop (like two looped server ports or dumb switches) wouldn’t be blocked by STP—MCP detects that loop using probe frames and shuts the port down. Senior Detail: Inside the ACI fabric, IS-IS and VXLAN prevent leaf-spine loops natively, but external Layer 2 loops still flood BUM packets infinitely if an unmanaged switch or mis-patched server NIC bridges two ports. Enabling `mcpInstPol` (`pdu-per-vlan`) + `mcpIfPol` causes leaves to send periodic HMAC-authenticated L2 probes; receiving that probe back on another ACI port triggers immediate `mcp-loop-errdisable`. Follow-up: Should MCP be enabled on L3Out routed ports (`IPG-L3OUT-WAN`)? No—L3Out ports terminate L3 routing and don’t participate in bridged L2 domains.',
        difficulty: 'Foundation'
      },
      {
        q: 'What happens to an STP BPDU sent by an external Catalyst switch into an ACI leaf port that does NOT have BPDU Guard or BPDU Filter enabled?',
        a: 'B1-B2: ACI treats the BPDU as Layer 2 multicast data and floods it across the Bridge Domain to other ports carrying that same encapsulation VLAN. Senior Detail: Because ACI leaves never run STP, they neither process BPDUs nor elect a root bridge. Instead, flooding external BPDUs within the matching encap VLAN (`vlan-101` in `BD-WEB-101`) allows two external Catalyst switches connected to `Node 113` and `Node 114` to hear each other’s BPDUs through the ACI fabric and block redundant external links cleanly. Follow-up: What happens if `BPDU Guard` IS enabled on that port? ACI drops the BPDU and immediately `err-disables` the leaf port.',
        difficulty: 'Intermediate'
      },
      {
        q: 'Why is MCP "pdu-per-vlan" critical compared to legacy MCP mode, and what scale caveat exists?',
        a: 'B1-B2: Legacy MCP only sends probes on the untagged/native VLAN, missing loops confined to a tagged VLAN (`vlan-103`); `pdu-per-vlan` probes every active VLAN on the port. Senior Detail: If a downstream switch loops only `vlan-103` (`EPG-DB`) while leaving `vlan-101` unlooped, legacy MCP stays blind while `BD-DB-103` melts down. Enabling `ctrl="pdu-per-vlan"` inside `mcpInstPol` sends per-VLAN probes at `txFreq` (`2s`). Caveat (`DOC_RELEASE_DEPENDENT`): `pdu-per-vlan` increases control-plane PDU generation proportional to `(ports x VLANs)`, so Cisco enforces per-leaf logical port-VLAN scale limits (`~2000` VLANs/leaf or hardware-dependent frequency tuning). Follow-up: What happens if you lower `txFreq` below 2s on a heavily loaded 2000-VLAN leaf? Control-plane CPU spikes and false MCP timeouts.',
        difficulty: 'Senior'
      },
      {
        q: 'A storage team asks you to set stormctrlIfPol action to "shutdown" at 1% on IPG-VPC-STG01-NFS to "stop bad hosts fast." Defend why 5% with "drop" is the safer production standard.',
        a: 'B1-B2: Setting storm-control to `shutdown` at 1% risks taking down a shared storage vPC completely during normal bursty ARP/multicast spikes, whereas `5%` with `drop` caps fabric damage without severing storage I/O. Senior Detail: On a `25G` or `100G` port (`25 Gbps`), `1%` is `250 Mbps`; temporary multicast discovery, vMotion bursts, or storage cluster heartbeats can briefly cross `1%` and permanently `err-disable` `Po1`—causing VMware APD across dozens of hosts! Setting `rate=5%` (`1.25 Gbps` on `25G`) with `stormCtrlAction="drop"` clips abusive BUM storms safely at the CloudScale ASIC ingress buffer while keeping unicast storage traffic (`iSCSI`/`NFS`) 100% operational. Follow-up: When would `action=shutdown` ever be justified? On untrusted guest/DMZ lab ports where any BUM spike signals an active attack.',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Cisco APIC Layer 2 Networking Configuration Guide 6.0(x)', url: REFS.aciL2Guide60 },
      { label: 'Cisco APIC Troubleshooting Guide 6.0(x)', url: REFS.aciTshoot60 }
    ]
  });

  // =========================================================================
  // 11. aci5d3-acc-aep-infrastructure-vlan-trap
  // =========================================================================
  addTopic(cisco, CAT, SUB_ACC, {
    id: 'aci5d3-acc-aep-infrastructure-vlan-trap',
    title: 'AEP infraGeneric Mapping vs fvRsPathAtt, Global Infrastructure VLAN Overlap Traps & Reserved VLANs',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Distinguish AEP infraGeneric EPG-to-AEP automation from explicit fvRsPathAtt static path bindings, and prevent catastrophic global Infrastructure VLAN (3967) and reserved internal VLAN overlap outages.',
    tags: ['AEP', 'infraGeneric', 'infraRsFuncToEpg', 'Infra VLAN', '3967', 'Reserved VLANs'],
    overview: 'Two innocent-looking options inside an Attachable Access Entity Profile (`infraAttEntityP`) carry some of the highest blast radius in all of Cisco ACI: **Associated Application EPGs (`infraGeneric` / `infraRsFuncToEpg`)** and the **"Enable Infrastructure VLAN"** flag. Meanwhile, accidentally placing EuroForge’s global **Infrastructure VLAN `3967`** (or leaf reserved internal VLANs) inside a user VLAN pool like `VP-PHYS-STATIC` creates fabric-wide VXLAN/TEP corruption or immediate `F0467` allocation failures.',
    keyConcepts: [
      { term: 'AEP infraGeneric (infraRsFuncToEpg) vs Static Path Binding (fvRsPathAtt)', detail: 'Binding an EPG under `AEP > Associated Application EPGs` (`infraGeneric`) deploys that EPG + encap across **EVERY single port using EVERY IPG attached to that AEP** automatically! While convenient for automated hypervisor PXE/MGMT or ACI Virtual Pod/AVE, putting `EPG-DB` inside `AEP-PROD-SERVERS` pushes `vlan-103` onto every server port in Pod 1—bypassing per-port `fvRsPathAtt` segmentation.' },
      { term: 'The "Enable Infrastructure VLAN" Trap (Infra VLAN 3967)', detail: 'Checking **"Enable Infrastructure VLAN"** on an AEP extends the ACI fabric’s internal overlay VLAN (`3967` in `DC-ALPHA`, carrying APIC-to-leaf DHCP, LLDP, IS-IS, and VXLAN VTEP control/data traffic) out onto external leaf ports! It is required **only** for UCS FI integration, ACI Virtual Pod / AVE, or Mini-ACI—enabling it on `AEP-PROD-SERVERS` leaks internal TEP DHCP/overlay frames onto customer server NICs and risks rogue TEP spoofing.' },
      { term: 'Global Infra VLAN Overlap Prohibition', detail: 'EuroForge’s Pod 1 Infra VLAN `3967` is configured during APIC Day-0 fabric initialization (`fabricSetupP` / `infraVlan`) and **cannot be changed non-disruptively without wiping the fabric**. Adding `vlan-3967` inside `VP-PHYS-STATIC` or `VP-L3OUT-STATIC` causes immediate encap collision faults (`encap-already-in-use` / `infra-vlan-overlap`) because `3967` is reserved globally on every leaf.' },
      { term: 'ACI Reserved Internal VLAN Ranges (3968–4094 & Dynamic PD Blocks)', detail: 'Beyond `3967`, ACI CloudScale leaves reserve system internal VLANs (`3968–4094` / platform-dependent internal VLANs like `4094` for fabric-internal/routed subinterfaces and dynamic BD/VRF PD allocations—`DOC_RELEASE_DEPENDENT` per NX-OS hardware generation). EuroForge restricts user static pools strictly to `101–120` (Physical), `1100–1199` (VMM), and `3901–3910` (L3Out).' }
    ],
    architectureDetails: [
      {
        term: 'Scope Comparison: fvRsPathAtt vs AEP infraGeneric vs Enable Infrastructure VLAN',
        title: 'Scope Comparison: fvRsPathAtt vs AEP infraGeneric vs Enable Infrastructure VLAN',
        detail: 'Blast Radius Across `AEP-PROD-SERVERS` (`Node 111..114`):\n```\n  [fvRsPathAtt on EPG-DB]       ---> Programs vlan-103 ONLY on Node 111/112 Eth1/10\n  [infraGeneric on AEP-PROD]    ---> Programs vlan-103 on EVERY port of EVERY IPG on AEP-PROD-SERVERS!\n  [Enable Infra VLAN on AEP]    ---> Exposes TEP Overlay VLAN 3967 externally! (Only for AVE/UCS-FI)\n```'
      },
      {
        term: 'Where infraGeneric Is Legitimately Justified (And Guardrails)',
        title: 'Where infraGeneric Is Legitimately Justified (And Guardrails)',
        detail: 'If an enterprise uses an isolated `AEP-ESX-MGMT` exclusively for ESXi management uplinks (`vmnic0/1` across 80 identical blades) where **every single port** genuinely requires `EPG-ESX-MGMT` (`vlan-105`, `mode="native"`), `infraGeneric` eliminates 80 repetitive `fvRsPathAtt` entries. Even then, NEVER mix `infraGeneric` onto a multi-purpose `AEP-PROD-SERVERS`, and NEVER bind `Enable Infrastructure VLAN` unless running AVE/UCS-FI.'
      },
      {
        term: 'Precondition & Operational Risk Warning',
        title: 'Precondition & Operational Risk Warning',
        detail: 'Preconditions: Verify Pod 1 global `infraVlan` (`3967`) before creating any `fvnsEncapBlk`, keep **"Enable Infrastructure VLAN"** unchecked on `AEP-PROD-SERVERS` / `AEP-BORDER-WAN`, and verify `moquery -c infraGeneric` returns zero unexpected EPG mappings. Operational Risk: Deleting an `infraGeneric` entry that live hosts depend on—or enabling `Infra VLAN 3967` on a production bare-metal AEP—either drops all hosts using that AEP simultaneously or exposes the fabric TEP plane.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: Capture `moquery -c infraGeneric` and an APIC `configSnapshot` before adding or removing any AEP-level EPG mapping. If an accidental `infraGeneric` pushes `EPG-DB` across unintended ports, delete ONLY the offending `infraRsFuncToEpg` child inside `infraGeneric` (or restore snapshot); never delete the parent `AEP-PROD-SERVERS` object.'
      }
    ],
    cliConfigs: [
      {
        title: 'Audit Global Infra VLAN (3967), AEP Infra-VLAN Flag & infraGeneric Mappings via moquery (Simulated evidence)',
        label: 'Audit Global Infra VLAN (3967), AEP Infra-VLAN Flag & infraGeneric Mappings via moquery (Simulated evidence)',
        platform: 'Cisco APIC 6.0(x) Bash / moquery — Simulated evidence',
        code: `# (Simulated evidence) Device tested: 0
# 1. Confirm Fabric Infra VLAN (3967 in EuroForge Pod 1)
moquery -c fabricSetupP | egrep "dn|infraVlan|tepPool"

# 2. Audit ALL AEPs for Enable Infrastructure VLAN (infraRsInfraBD / infraProvP)
moquery -c infraRsInfraBD
moquery -c infraGeneric
moquery -c infraRsFuncToEpg | egrep "dn|encap|mode|tDn"

# 3. Verify no user VLAN pool overlaps 3967 or 3968-4094
moquery -c fvnsEncapBlk | egrep "dn|from|to"`
      },
      {
        title: 'Verify Infra VLAN 3967 Is Isolated to Fabric Uplinks & Absent on Server Port Eth1/10 (Simulated evidence)',
        label: 'Verify Infra VLAN 3967 Is Isolated to Fabric Uplinks & Absent on Server Port Eth1/10 (Simulated evidence)',
        platform: 'Cisco Nexus 9000 ACI Mode (Node 111 N9K-C93180YC-FX3) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show vlan extended | grep -E "3967|infra"
show interface Ethernet1/10 switchport`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `moquery -c fabricSetupP` confirms `infraVlan="3967"` (`10.0.0.0/16`), `moquery -c infraRsInfraBD` and `infraRsFuncToEpg` return zero unintended entries on `AEP-PROD-SERVERS`, and `show vlan extended` on `Node 111` confirms `3967` is absent from server port `Eth1/10`.',
    comparisonTable: {
      title: 'AEP `infraGeneric` vs `fvRsPathAtt` vs `Enable Infrastructure VLAN`',
      headers: ['Mechanism', 'Deployment Blast Radius', 'Security / Segmentation Risk', 'EuroForge Standard'],
      rows: [
        ['`fvRsPathAtt` (Static Path on EPG)', 'Explicit single port, PC, or vPC (`Eth1/10`)', 'Minimal; strict least-privilege per cable', 'Mandatory default for `AEP-PROD-SERVERS`'],
        ['AEP `infraGeneric` (`infraRsFuncToEpg`)', 'Every port of every IPG tied to that AEP', 'High: leaks EPG onto newly added ports silently', 'Prohibited on shared `AEP-PROD-SERVERS`; only isolated pools'],
        ['AEP `Enable Infrastructure VLAN` (`3967`)', 'Exposes fabric TEP/DHCP/IS-IS VLAN `3967` to external port', 'Critical: risks rogue TEP/DHCP or infra saturation', 'Strictly disabled on bare-metal/WAN AEPs (`AVE`/UCS-FI only)']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Adding vlan-3967 (or 3960-3975) to VP-L3OUT-STATIC triggers immediate fault F0467 / encap-overlap on Border Leaves Node 115/116',
        causes: [
          'The range `3960-3975` overlaps Pod 1 global Infrastructure VLAN `3967`, which is permanently reserved across every leaf in `DC-ALPHA`.'
        ],
        resolution: [
          'Restrict `VP-L3OUT-STATIC` strictly to `vlan-3901`..`vlan-3910` (disjoint from `3967` and `3968-4094`) and verify `F0467` clears.'
        ]
      },
      {
        symptom: 'A newly provisioned bare-metal port on Node 114 immediately receives EPG-WEB (vlan-101) before any fvRsPathAtt was configured on EPG-WEB',
        causes: [
          'An engineer previously added `EPG-WEB` inside `AEP-PROD-SERVERS` `infraGeneric` (`infraRsFuncToEpg`), silently pushing `vlan-101` to every port linked to `AEP-PROD-SERVERS`.'
        ],
        resolution: [
          'Audit `moquery -c infraRsFuncToEpg`, migrate existing intentional ports to explicit `fvRsPathAtt` bindings under `EPG-WEB` first, then remove the `infraGeneric` mapping.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Auditing AEP infraGeneric Mappings and Protecting Infra VLAN 3967',
      objectives: [
        'Audit `fabricSetupP`, `infraGeneric`, `infraRsInfraBD`, and `fvnsEncapBlk` across `Pod 1`.',
        'Verify how `fvRsPathAtt` isolates `EPG-DB` to `Eth1/10` whereas `infraGeneric` propagates globally across an AEP.'
      ],
      steps: [
        'Run `moquery -c fabricSetupP` and `moquery -c fvnsEncapBlk` to verify `3967` is excluded from all `VP-*` pools.',
        'Verify `infraRsInfraBD` and `infraRsFuncToEpg` are absent on `AEP-PROD-SERVERS` and `AEP-BORDER-WAN`.'
      ]
    },
    interviewQA: [
      {
        q: 'Why can checking "Enable Infrastructure VLAN" on AEP-PROD-SERVERS create a severe security and stability incident?',
        a: 'B1-B2: That checkbox exposes the ACI fabric’s internal overlay VLAN (`3967`) onto external server ports, letting non-fabric devices see internal VTEP DHCP and control-plane traffic. Senior Detail: In EuroForge `Pod 1`, `infraVlan 3967` carries APIC-to-leaf/spine DHCP (`10.0.0.0/16` TEP pool), IS-IS, and VXLAN infrastructure signaling. Only ACI Virtual Edge (AVE), Virtual Pod, or Cisco UCS FI integrations require external exposure of `3967`. Enabling it on `AEP-PROD-SERVERS` leaks `3967` onto bare-metal NICs and invites accidental DHCP exhaustion or rogue VTEP spoofing. Follow-up: Can you change `infraVlan 3967` after Pod 1 is in production? No—changing the Infra VLAN requires a complete fabric wipe and re-initialization.',
        difficulty: 'Foundation'
      },
      {
        q: 'How does binding an EPG inside AEP infraGeneric differ from using fvRsPathAtt on the EPG itself?',
        a: 'B1-B2: `fvRsPathAtt` binds an EPG to one specific port or vPC, whereas `infraGeneric` under an AEP automatically deploys that EPG to EVERY port referencing that AEP. Senior Detail: With `fvRsPathAtt`, `EPG-DB` (`vlan-103`) deploys strictly on `Node 111/112 Eth1/10` (`IPG-VPC-SRV-LACP`). If someone instead binds `EPG-DB` under `AEP-PROD-SERVERS` -> `infraGeneric` (`infraRsFuncToEpg`), APIC pushes `vlan-103` onto every server port across `Node 111..114`—including ports belonging to unrelated development or DMZ hosts! Follow-up: If you discover an unintended `infraGeneric` mapping in production, can you delete it right away? No—convert required ports to explicit `fvRsPathAtt` first so live hosts don’t drop when `infraGeneric` is removed.',
        difficulty: 'Intermediate'
      },
      {
        q: 'Why does Cisco ACI reject or fail when an engineer puts VLAN 3967 or VLAN 4094 inside VP-L3OUT-STATIC?',
        a: 'B1-B2: `3967` is the global fabric Infrastructure VLAN and `3968-4094` fall into reserved leaf internal VLAN space, so user pools cannot allocate them. Senior Detail: Every leaf (`N9K-C93180YC-FX3`) reserves `infraVlan` (`3967`) globally for the `overlay-1` VRF/TEP plane and reserves upper internal VLAN IDs (`3968-4094` / dynamic PD blocks) for platform-dependent Bridge Domain, L3Out internal subinterface, and spine-facing plumbing (`DOC_RELEASE_DEPENDENT`). Overlapping them in `fvnsEncapBlk` causes `F0467` allocation collisions or silent hardware deployment failures. Follow-up: What ranges does EuroForge reserve for L3Outs? `3901-3910` in `VP-L3OUT-STATIC`.',
        difficulty: 'Senior'
      },
      {
        q: 'An automation team asks to use AEP infraGeneric on AEP-PROD-SERVERS for 3 standard infrastructure VLANs (PXE, Monitoring, Backup) so server builds need zero fvRsPathAtt calls. Evaluate this design.',
        a: 'B1-B2: Putting 3 VLANs on a shared bare-metal AEP breaks least-privilege segmentation because every port—including external switches, storage, or untrusted hosts using that AEP—receives all 3 VLANs automatically. Senior Detail: While `infraGeneric` speeds up homogeneous blade chassis, `AEP-PROD-SERVERS` covers diverse hosts (`Node 111..114`). Worse, `infraGeneric` forces identical `mode` (`regular` vs `native`) globally and bypasses per-EPG `fvRsPathAtt` lifecycle control (`Workflow #15`). Instead, keep `AEP-PROD-SERVERS` clean with `0` `infraGeneric` mappings and automate `fvRsPathAtt` cleanly via Terraform/Ansible REST payloads—or isolate `infraGeneric` strictly to a dedicated homogeneous `AEP-PXE-COMPUTE` pool. Follow-up: How can you audit `infraGeneric` drift nightly? Run `moquery -c infraRsFuncToEpg` in automated compliance checks.',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Cisco ACI Access Policies Overview (Doc ID 213936)', url: REFS.aciAccessOverview },
      { label: 'Cisco APIC Layer 2 Networking Configuration Guide 6.0(x)', url: REFS.aciL2Guide60 }
    ]
  });

  // =========================================================================
  // 12. aci5d3-acc-link-up-no-traffic-failures
  // =========================================================================
  addTopic(cisco, CAT, SUB_ACC, {
    id: 'aci5d3-acc-link-up-no-traffic-failures',
    title: 'Diagnosing Link-Up With Zero Connectivity: Missing VLAN Pool Entry, Missing Domain Association & Wrong Selector',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Execute a deterministic 5-step leaf-and-APIC diagnostic workflow for the #1 ACI operational trap: physical port up/up with zero packets passing due to broken Access Policy or Tenant binding links.',
    tags: ['Troubleshooting', 'Link Up No Traffic', 'VLAN Pool', 'Domain Association', 'Selector Mismatch'],
    overview: 'In standalone NX-OS, if an interface is `up/up` and `switchport trunk allowed vlan` lists VLAN 103, traffic passes. In Cisco ACI, **L1 link-up only proves that `SWP -> IFP -> IPG` reached the port**—it says nothing about whether the VLAN was actually programmed into CloudScale ASIC hardware! The most common ACI connectivity failure ("port is up/up, optics are green, yet ping/ARP completely fails") occurs whenever any single link in `IPG -> AEP -> Domain -> VLAN Pool <-> EPG fvRsDomAtt + fvRsPathAtt` is broken or mismatched.',
    keyConcepts: [
      { term: 'Failure #1: Missing VLAN Pool Entry (fvnsEncapBlk)', detail: 'If `EPG-DB` binds `encap="vlan-103"` via `fvRsPathAtt`, yet `VP-PHYS-STATIC` only covers `vlan-101..102`, the link stays `up/up` while `Node 111` **never allocates a PI/PD VLAN for 103** (`show vlan extended` omits `vlan-103`) and raises `F0467`.' },
      { term: 'Failure #2: Missing EPG Domain Association (fvRsDomAtt) or Wrong AEP Domain', detail: 'If `EPG-DB` has `fvRsPathAtt` (`vlan-103`) but lacks `fvRsDomAtt` (`PHYS-DOM-PROD`), OR `AEP-PROD-SERVERS` lacks `infraRsDomP` (`PHYS-DOM-PROD`), APIC cannot bridge the Tenant EPG to the physical port (`F0469` / `F0467`) and drops all frames silently at ingress.' },
      { term: 'Failure #3: Wrong Switch/Port Selector or Wrong Path Target (tDn)', detail: 'If the server cable lands on `Node 113 Eth1/5`, `IFS-APP-ACC-05` selects `Eth1/6` (typo), or `fvRsPathAtt` targets `paths-113/pathep-[eth1/6]`, the port may still come `up/up` via default/LLDP policies while `show vlan extended` shows zero EPG VLANs on `Eth1/5`.' },
      { term: 'Failure #4: Encap Mode Mismatch & Lazy Immediacy Delay', detail: 'Binding `mode="regular"` when the host sends untagged frames (or `mode="untagged"` when the host sends `802.1Q` tagged `vlan-103`) drops every frame at ingress (`input discard`) even though `show vlan extended` looks populated! Meanwhile, `instrImedcy="lazy"` without LLDP/CDP delays hardware programming.' }
    ],
    architectureDetails: [
      {
        term: '5-Step Leaf-First Diagnostic Pipeline for Link-Up / Zero-Traffic Faults',
        title: '5-Step Leaf-First Diagnostic Pipeline for Link-Up / Zero-Traffic Faults',
        detail: 'Diagnostic Decision Tree on `Node 111` / `Node 113`:\n```\n  1. show interface Eth1/X status & lldp/cdp neighbors -> Confirms physical port & cabling\n  2. show vlan extended | grep <encap>               -> MISSING? Access Chain/Domain/Pool broken!\n  3. show interface Eth1/X switchport                -> Check Trunk vs Access (regular vs untagged)\n  4. show endpoint vlan <encap> / ip <host-ip>       -> Learned locally? If NO, check drops/LACP/MCP\n  5. show zoning-rule scope <vrf-vnid>               -> If learned locally, check Contract/BD routing!\n```'
      },
      {
        term: 'Why show vlan extended Is the Ultimate Ground-Truth Check',
        title: 'Why show vlan extended Is the Ultimate Ground-Truth Check',
        detail: 'In APIC GUI, an EPG static path can appear configured in the `Static Ports` tab even while broken (`Faults` tab shows `F0467`/`F0469`!). Running `show vlan extended` directly on the leaf (`Node 111` or `Node 113`) proves instantaneously whether APIC Policy Element actually pushed the `encap` (`vlan-103`), mapped it to `TEN-PRODUCTION:AP-ERP-3TIER:EPG-DB`, and programmed it onto `Eth1/10` / `Po1`.'
      },
      {
        term: 'Precondition & Operational Risk Warning',
        title: 'Precondition & Operational Risk Warning',
        detail: 'Preconditions: Always verify physical cabling via `show lldp neighbors` / `show cdp neighbors` BEFORE editing access policies so you don’t "fix" the wrong port! Operational Risk: Blindly toggling `AEP` domains or changing `fvRsPathAtt` `mode` on a live trunk during troubleshooting without reading `show vlan extended` and `faultInst` first can break healthy sibling VLANs on the same bundle.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: Record `moquery -c fvRsPathAtt` and `moquery -c fvnsEncapBlk` before remediation. When fixing a missing pool range (`103` missing from `VP-PHYS-STATIC`), add a separate additive `fvnsEncapBlk` (`from="vlan-103" to="vlan-103"`) rather than modifying existing blocks, so reverting simply deletes that single block.'
      }
    ],
    cliConfigs: [
      {
        title: '5-Command Leaf Ground-Truth Diagnostic Suite on Node 111 / Node 113 (Simulated evidence)',
        label: '5-Command Leaf Ground-Truth Diagnostic Suite on Node 111 / Node 113 (Simulated evidence)',
        platform: 'Cisco Nexus 9000 ACI Mode (Node 111 N9K-C93180YC-FX3) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Step 1: Confirm L1 link, speed/FEC, and physical neighbor
show interface Ethernet1/10 status
show lldp neighbors interface Ethernet1/10

! Step 2: Confirm PI/PD VLAN and EPG are ACTUALLY programmed on the port
show vlan extended | grep -E "VLAN|103|Eth1/10|Po1"

! Step 3: Verify tagged (regular) vs untagged/native switchport encap mode
show interface Ethernet1/10 switchport

! Step 4: Verify L2/L3 endpoint learning & drop counters
show endpoint vlan 103
show interface Ethernet1/10 counters errors`
      },
      {
        title: 'APIC MIT Chain Check to Pinpoint Exact Broken Link (Simulated evidence)',
        label: 'APIC MIT Chain Check to Pinpoint Exact Broken Link (Simulated evidence)',
        platform: 'Cisco APIC 6.0(x) Bash / moquery — Simulated evidence',
        code: `# (Simulated evidence) Device tested: 0
moquery -c faultInst -f 'fault.Inst.dn*"EPG-DB"' | egrep "code|descr|cause"
moquery -c fvRsDomAtt -f 'fv.RsDomAtt.dn*"EPG-DB"'
moquery -c fvRsPathAtt -f 'fv.RsPathAtt.dn*"EPG-DB"'
moquery -c fvnsEncapBlk -f 'fvns.EncapBlk.dn*"VP-PHYS-STATIC"'`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): When any dependency link breaks, `show interface status` remains `connected` (`up/up`) while `show vlan extended` omits `vlan-103` on the port and `faultInst` flags `F0467`/`F0469`; once fixed, `show vlan extended` immediately displays `TEN-PRODUCTION:AP-ERP-3TIER:EPG-DB` on `Po1` and `show endpoint vlan 103` populates.',
    comparisonTable: {
      title: 'Link-Up / Zero-Traffic Failure Signature Matrix',
      headers: ['Root Cause', '`show interface` State', '`show vlan extended` on Port', 'APIC Fault & Fix'],
      rows: [
        ['Missing `vlan-103` in `VP-PHYS-STATIC`', '`connected` (`up/up`)', 'Absent (`vlan-103` not programmed)', '`F0467` (`vlan-comp-not-deployed`) -> add to pool'],
        ['Missing `fvRsDomAtt` on `EPG-DB`', '`connected` (`up/up`)', 'Absent (`vlan-103` not programmed)', '`F0469` (`domain-not-configured`) -> bind `PHYS-DOM-PROD`'],
        ['Wrong `infraPortBlk` (`Eth1/6` vs `1/5`)', '`connected` (`up/up`)', 'Absent on `Eth1/5` (on `1/6` instead)', 'Fix `infraPortBlk` + `fvRsPathAtt` target path'],
        ['`regular` vs `untagged` mismatch', '`connected` (`up/up`)', 'Present, but `show endpoint` stays empty', 'Align `fvRsPathAtt` `mode` with host NIC tagging']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Host connected to Node 113 Eth1/5 shows link up/up, show vlan extended shows vlan-101 programmed on Eth1/5, yet show endpoint vlan 101 stays empty',
        causes: [
          'Encapsulation mode mismatch (`mode="regular"` on `EPG-WEB` while host transmits untagged frames, or `mode="untagged"` while host sends tagged `802.1Q` `101`).',
          'Alternatively, `LACP` is configured on an IPG where host does not run LACP, or `LLDP/CDP` lazy immediacy delayed deployment.'
        ],
        resolution: [
          'Check `show interface eth1/5 switchport` (`Native`/`Access` vs `Trunk`) against host NIC tagging and set `instrImedcy="immediate"`.'
        ]
      },
      {
        symptom: 'Host NIC on Node 111 Eth1/10 is link up/up, show vlan extended has NO entry for vlan-103, and faultInst shows no fault on EPG-DB',
        causes: [
          '`fvRsPathAtt` was bound to `paths-111/pathep-[eth1/10]` instead of `protpaths-111-112/pathep-[IPG-VPC-SRV-LACP]`, OR `instrImedcy="lazy"` is waiting for resolution on an inactive selector.'
        ],
        resolution: [
          'Verify `fvRsPathAtt` `tDn` matches `protpaths-111-112/pathep-[IPG-VPC-SRV-LACP]` with `instrImedcy="immediate"`, and verify `SWP-LEAF-111-112` includes `Node 111`.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Diagnosing Four Silent Link-Up Connectivity Failures in Pod 1',
      objectives: [
        'Distinguish physical `up/up` port status from ASIC VLAN programming via `show vlan extended`.',
        'Resolve missing VLAN pool entry, missing `fvRsDomAtt`, wrong port selector, and `regular`/`untagged` mismatch.'
      ],
      steps: [
        'Run the 5-command leaf diagnostic suite on `Node 111` and `Node 113` for a simulated silent host.',
        'Correlate `show vlan extended` absence against `moquery -c faultInst` and repair the broken MIT link.'
      ]
    },
    interviewQA: [
      {
        q: 'When a newly cabled server in ACI has link-up (up/up) and green optics but cannot ping its Bridge Domain gateway, what is the very first leaf CLI command you run and why?',
        a: 'B1-B2: Run `show vlan extended` on the leaf switch to verify whether the target encapsulation VLAN (`vlan-103`) and EPG were actually programmed onto that physical port or port-channel. Senior Detail: Because L1 bring-up only needs `SWP -> IFP -> IPG`, a port comes `up/up` even when `fvRsDomAtt`, `VP-PHYS-STATIC`, or `fvRsPathAtt` is broken. `show vlan extended` gives instant ground truth: if `vlan-103` is missing from `Eth1/10`/`Po1`, the problem is 100% in Access Policies/Domain/VLAN Pool/Static Path; if `vlan-103` IS present, you immediately pivot to encapsulation mode (`regular` vs `untagged`), `show endpoint`, or Contracts (`show zoning-rule`). Follow-up: What complementary command confirms whether the host itself is wired to the expected port? `show lldp neighbors` / `show cdp neighbors`.',
        difficulty: 'Foundation'
      },
      {
        q: 'Why can show vlan extended display vlan-101 on Node 113 Eth1/5 while show endpoint vlan 101 remains completely empty despite the server sending ARP?',
        a: 'B1-B2: Most commonly, the encapsulation `mode` (`regular` tagged vs `untagged`) on `fvRsPathAtt` doesn’t match how the server NIC formats frames, so the leaf drops every packet at ingress. Senior Detail: If `EPG-WEB` is bound with `mode="regular"`, `Node 113` expects `802.1Q` tag `101` and silently discards untagged ARP requests from `eth0` (or vice versa, drops `802.1Q` tagged frames arriving on a `mode="untagged"` port). Other causes include port `err-disable` (`bpduguard`/`mcp`), LACP suspension (`S`), or `Limit IP Learning to Subnet` dropping out-of-subnet source IPs. Follow-up: How do you check the port mode directly on the leaf? `show interface eth1/5 switchport`.',
        difficulty: 'Intermediate'
      },
      {
        q: 'How does instrImedcy="lazy" (on-demand) cause subtle "link-up, no traffic" failures during bare-metal provisioning?',
        a: 'B1-B2: With `on-demand`, the leaf waits for LLDP/CDP/port resolution before pushing the VLAN to hardware—so a silent PXE server or host without LLDP/CDP sends packets before the leaf programs the VLAN. Senior Detail: Under `instrImedcy="lazy"`, Policy Element delays allocating the `PI/PD` VLAN and TCAM zoning rules until an interface event or discovery protocol resolves the attachment on `AEP-PROD-SERVERS`. During PXE boot or on bare-metal NICs with LLDP/CDP disabled, initial DHCP/ARP frames can drop before resolution completes. EuroForge sets `instrImedcy="immediate"` on all static `fvRsPathAtt` bare-metal/firewall bindings. Follow-up: Does `immediate` consume slightly more leaf TCAM? Yes, which is why `on-demand` is reserved for high-scale VMM EPGs.',
        difficulty: 'Senior'
      },
      {
        q: 'You verify Node 111 Eth1/10 is up/up, show vlan extended shows EPG-DB (vlan-103) programmed, and show endpoint vlan 103 learns the server MAC+IP—yet the server still cannot reach EPG-APP (vlan-102). Where do you look next?',
        a: 'B1-B2: Once `show vlan extended` and `show endpoint` prove the Access Policy chain and local learning succeeded, the fault has moved out of Fabric Access Policies into Tenant policy—Contracts (`zoning-rule`), Bridge Domain routing (`unicast routing`), or VRF enforcement. Senior Detail: Specifically check: (1) `BD-DB-103` has `unicast routing=on` and subnet `10.103.1.1/24` (if `BD-APP-102` is in `VRF-PROD`); (2) `EPG-APP` consumes `CON-APP-TO-DB` provided by `EPG-DB` (`TCP/5432`) and `show zoning-rule` on `Node 111` has an active permit rule matching `EPG-APP` `pcTag` <-> `EPG-DB` `pcTag`; (3) `VRF-PROD` `Policy Control=Enforced` isn’t dropping reverse traffic due to missing filter bidirectionality. Follow-up: Which leaf command shows live contract drops? `show logging ip access-list internal packet-log deny` (with logging enabled on contract) or `elam`.',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Cisco APIC Troubleshooting Guide 6.0(x)', url: REFS.aciTshoot60 },
      { label: 'Cisco ACI Access Policies Overview (Doc ID 213936)', url: REFS.aciAccessOverview }
    ]
  });

  // =========================================================================
  // 13. aci5d3-acc-fault-codes-f0467-f1426
  // =========================================================================
  addTopic(cisco, CAT, SUB_ACC, {
    id: 'aci5d3-acc-fault-codes-f0467-f1426',
    title: 'Decoding Access Policy Faults (F0467 invalid-path/VLAN missing, F0469 domain mismatch, F1426/vPC inconsistency, CAM/VLAN programming checks)',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Decode critical APIC Access Policy and EPG deployment faults (F0467, F0469, F1426, F1296) and verify hardware CAM/VLAN programming directly on Nexus 9000 CloudScale leaves.',
    tags: ['Fault Codes', 'F0467', 'F0469', 'F1426', 'nwissues', 'fvNwIssues', 'CAM', 'VLAN Programming'],
    overview: 'APIC translates broken dependencies into deterministic **Fault MOs (`faultInst`)** and **Network Issue descriptors (`fvNwIssues` / `nwissues`)**. Rather than guessing through GUI menus, senior ACI engineers query `faultInst` directly by code—most notably **`F0467`**, **`F0469`**, and **`F1426`**—read the exact `configIssues` string (`invalid-path`, `encap-already-in-use`, `missing-target`, `domain-not-configured`, `vpc-mismatch`), and cross-check leaf ASIC VLAN/CAM tables (`show vlan extended`, `vsh_lc`) to confirm resolution.',
    keyConcepts: [
      { term: 'Fault F0467 (EPG / Static Path Deployment Failure)', detail: 'Raised on `fvRsPathAtt` or `fvAEPg` (`nwissues` / `configuration-failed`). Its `changeSet` / `configIssues` field reveals the exact culprit: **`invalid-path`** (wrong `tDn` or deleted IPG), **`vlan-comp-not-deployed` / `invalid-vlan`** (`vlan-103` missing from `VP-PHYS-STATIC`), **`encap-already-in-use`** (another EPG already owns `vlan-103` on that leaf), or **`multiple-untagged-epg`** (two `native`/`untagged` EPGs on one port).' },
      { term: 'Fault F0469 (Domain Mismatch / Missing fvRsDomAtt)', detail: 'Raised when `fvRsPathAtt` deploys an encapsulation on a port whose AEP/Domain doesn’t match any `fvRsDomAtt` on that EPG (e.g., `EPG-DB` has `fvRsPathAtt` -> `IPG-VPC-SRV-LACP` [`AEP-PROD-SERVERS` -> `PHYS-DOM-PROD`], yet `EPG-DB` lacks `fvRsDomAtt` -> `PHYS-DOM-PROD`, or attaches `VMM-DOM-VMWARE` instead).' },
      { term: 'Fault F1426 & vPC / Port-Channel Consistency Faults', detail: '`F1426` (and companion vPC/interface policy deployment faults such as `F1296` / `F0471` / `F1425`) flags **vPC configuration inconsistency or invalid bundle deployment** across `Node 111` and `Node 112`—for example, mismatched speed/MTU/LACP/L2 policies across paired switches, port selector overlap on one member leaf, or `fabricExplicitGEp` peer mismatch.' },
      { term: 'Leaf Hardware CAM & VLAN Programming Checks', detail: 'Even after APIC clears `F0467`/`F0469`, verify hardware realization on `Node 111` via `show vlan extended` (`PI` <-> `PD` mapping), `show platform internal hal l2 port-vlan` (`vsh_lc` CloudScale HAL table), and `show system internal epm vlan` to ensure ASIC TCAM/CAM tables match APIC MIT intent.' }
    ],
    architectureDetails: [
      {
        term: 'APIC Fault-to-Hardware Verification Workflow',
        title: 'APIC Fault-to-Hardware Verification Workflow',
        detail: 'Fault Triage Sequence (`APIC` -> `Node 111/112`):\n```\n  [APIC faultInst] -> F0467 / F0469 / F1426 -> Read `descr` + `fvNwIssues.configIssues`\n         |\n         +--> invalid-path / missing-target  -> Audit fvRsPathAtt tDn vs IPG/Selector\n         +--> invalid-vlan / domain-mismatch -> Audit fvRsDomAtt + AEP + fvnsEncapBlk\n         +--> F1426 / vpc inconsistency      -> Audit SWP/IFP/IPG symmetry on 111 & 112\n         |\n  [Leaf ASIC Verify] -> `show vlan extended` + `show vpc consistency-parameters` + `vsh_lc`\n```'
      },
      {
        term: 'Reading configIssues Strings Inside fvNwIssues & l3extNwIssues',
        title: 'Reading configIssues Strings Inside fvNwIssues & l3extNwIssues',
        detail: 'A single `F0467` code covers over a dozen distinct failure reasons! Always inspect the `descr` and `configIssues` property (`moquery -c fvNwIssues` or `moquery -c fvRsPathAtt` `state`/`stateQual`)—for instance, `state="unformed"` with `stateQual="invalid-path"` points straight to a typo in `tDn`, whereas `encap-already-in-use` points straight to a VLAN collision on the leaf.'
      },
      {
        term: 'Precondition & Operational Risk Warning',
        title: 'Precondition & Operational Risk Warning',
        detail: 'Preconditions: Always filter `moquery -c faultInst` by fault code AND `lifecycle` (`raised` vs `soaking`/`retaining`) so you chase live active faults rather than historical cleared logs. Operational Risk: Fixing an `encap-already-in-use` fault (`F0467`) by deleting the *other* EPG’s `fvRsPathAtt` without checking which workload actually owns `vlan-103` will knock a live production EPG offline.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: Before resolving `F0467`/`F1426` on live ports, record `moquery -c fvRsPathAtt` and `moquery -c faultInst`. If correcting a vPC selector or domain link introduces new faults, revert the last modified MO or restore the pre-change `configSnapshot` immediately.'
      }
    ],
    cliConfigs: [
      {
        title: 'Query F0467, F0469, F1426 & fvNwIssues Exact Root-Cause Strings via APIC moquery (Simulated evidence)',
        label: 'Query F0467, F0469, F1426 & fvNwIssues Exact Root-Cause Strings via APIC moquery (Simulated evidence)',
        platform: 'Cisco APIC 6.0(x) Bash / moquery — Simulated evidence',
        code: `# (Simulated evidence) Device tested: 0
moquery -c faultInst -f 'fault.Inst.code=="F0467"' | egrep "dn|code|cause|descr|lc"
moquery -c faultInst -f 'fault.Inst.code=="F0469"' | egrep "dn|code|cause|descr|lc"
moquery -c faultInst -f 'fault.Inst.code=="F1426"' | egrep "dn|code|cause|descr|lc"

# Inspect detailed deployment state & configIssues on static path bindings
moquery -c fvRsPathAtt | egrep "dn|encap|state|stateQual"
moquery -c fvNwIssues | egrep "dn|configIssues"`
      },
      {
        title: 'Verify Hardware VLAN, vPC Consistency & CloudScale HAL CAM Programming on Node 111 (Simulated evidence)',
        label: 'Verify Hardware VLAN, vPC Consistency & CloudScale HAL CAM Programming on Node 111 (Simulated evidence)',
        platform: 'Cisco Nexus 9000 ACI Mode (Node 111 N9K-C93180YC-FX3) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show vlan extended | grep -E "103|104"
show vpc consistency-parameters vpc 1
show system internal epm vlan all
vsh_lc -c "show platform internal hal l2 port-vlan"`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `moquery -c faultInst` isolates exact `F0467`/`F0469`/`F1426` descriptions and `fvNwIssues.configIssues`; after fixing the target link, `fvRsPathAtt` transitions from `unformed` to `formed`, fault `lc` transitions to `soaking`/`cleared`, and `Node 111` `vsh_lc` HAL + `show vlan extended` confirm hardware CAM programming.',
    comparisonTable: {
      title: 'Critical ACI Access Policy Fault Codes Decoded',
      headers: ['Fault Code', 'MO / Trigger Scope', 'Common `configIssues` / Cause', 'Remediation Action'],
      rows: [
        ['`F0467`', '`fvRsPathAtt` / `fvAEPg`', '`invalid-path`, `vlan-comp-not-deployed`, `encap-already-in-use`, `multiple-untagged-epg`', 'Verify IPG/path `tDn`, add VLAN to pool, resolve encap/native conflict'],
        ['`F0469`', '`fvAEPg` / `fvRsPathAtt`', 'Domain mismatch (`fvRsDomAtt` missing or wrong domain on AEP)', 'Attach matching `PHYS-DOM-PROD` to BOTH `EPG` and `AEP`'],
        ['`F1426`', '`vpcIf` / `pcAggrIf`', 'vPC / Port-Channel policy mismatch or asymmetric port config across paired leaves', 'Align `SWP`/`IFP`/`IPG` selectors and sub-policies on `Node 111` & `112`'],
        ['`F1296` / `F0471`', '`infra` / `eqpt` port deployment', 'Overlapping port selector or invalid breakout / hardware capability mismatch', 'Remove overlapping `infraPortBlk` or fix speed/breakout capability']
      ]
    },
    troubleshooting: [
      {
        symptom: 'APIC reports F0467 with configIssues="invalid-vlan" on EPG-DB even though VP-PHYS-STATIC contains vlan-101..120',
        causes: [
          'The `physDomP` (`PHYS-DOM-PROD`) attached to `EPG-DB` is linked to a *different* or empty VLAN pool (`VP-TEST`), OR `VP-PHYS-STATIC` was created with `allocMode="dynamic"` instead of `static`.'
        ],
        resolution: [
          'Check `moquery -c infraRsVlanNs -f \'infra.RsVlanNs.dn*"PHYS-DOM-PROD"\'` and confirm it points to `vlanns-[VP-PHYS-STATIC]-static` with `allocMode="static"`.'
        ]
      },
      {
        symptom: 'Node 111/112 raises F1426 vPC inconsistency on Po1 after modifying Eth1/10 interface profile',
        causes: [
          'One leaf (`Node 111`) inherited a stray `IFP-LEAF-111` policy (`CDP OFF` or `MTU 1500` or `access`) while `Node 112` applied `IFP-LEAF-111-112` (`IPG-VPC-SRV-LACP`).'
        ],
        resolution: [
          'Remove the overlapping `Eth1/10` block from `IFP-LEAF-111`, verify `show vpc consistency-parameters vpc 1`, and confirm `F1426` clears.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Fault-Driven Triage of F0467, F0469, F1426 & HAL CAM Verification',
      objectives: [
        'Use `moquery -c faultInst` and `fvNwIssues` to classify `F0467`, `F0469`, and `F1426` faults without guessing.',
        'Cross-verify APIC policy clearance against `Node 111` `show vlan extended` and `vsh_lc` HAL port-vlan state.'
      ],
      steps: [
        'Inspect `faultInst` and `fvRsPathAtt` `state`/`stateQual` fields on `APIC-ALPHA-01`.',
        'Verify `Node 111` `show vlan extended`, `show vpc consistency-parameters`, and `vsh_lc` output after remediation.'
      ]
    },
    interviewQA: [
      {
        q: 'When APIC raises fault F0467 on an EPG static path binding, why isn’t "F0467" alone enough to tell you what to fix?',
        a: 'B1-B2: `F0467` is a generic deployment failure code covering multiple different causes—you must read the `descr` or `configIssues` field to see whether the problem is an invalid path, missing VLAN pool entry, duplicate VLAN, or duplicate untagged EPG. Senior Detail: Querying `moquery -c faultInst -f \'fault.Inst.code=="F0467"\'` or `fvNwIssues` reveals exact qualifiers: `invalid-path` means the `tDn` target IPG/port doesn’t exist; `vlan-comp-not-deployed` means the encap is missing from `VP-PHYS-STATIC`; `encap-already-in-use` means another EPG already owns that VLAN on the leaf; `multiple-untagged-epg` means two `native`/`untagged` bindings collide on one port. Follow-up: Which property on `fvRsPathAtt` confirms deployment succeeded? `state="formed"`.',
        difficulty: 'Foundation'
      },
      {
        q: 'Distinguish fault F0469 from fault F0467 during an access-policy deployment.',
        a: 'B1-B2: `F0469` specifically points to a Domain association mismatch (`fvRsDomAtt` missing or pointing to a domain not linked on the port’s AEP), whereas `F0467` covers path, VLAN pool, and encapsulation conflicts. Senior Detail: When `EPG-DB` binds `IPG-VPC-SRV-LACP` (`AEP-PROD-SERVERS` -> `PHYS-DOM-PROD`) but the engineer forgets `fvRsDomAtt` -> `PHYS-DOM-PROD` on `EPG-DB` (or links `VMM-DOM-VMWARE` instead), APIC flags `F0469` (`domain-not-configured`) because no overlapping Domain authorizes that path. Follow-up: Can both `F0467` and `F0469` appear on the same EPG? Yes, if one path has a missing domain and another has an out-of-pool VLAN.',
        difficulty: 'Intermediate'
      },
      {
        q: 'What does fault F1426 indicate on a dual-homed vPC leaf pair (Node 111 / Node 112), and how do you prove whether hardware CAM/VLAN tables actually converged?',
        a: 'B1-B2: `F1426` flags a vPC/port-channel policy inconsistency or bundle deployment failure across the leaf pair; you prove convergence using `show vpc consistency-parameters`, `show vlan extended`, and leaf HAL checks. Senior Detail: `F1426` triggers when `Node 111` and `Node 112` diverge on Type-1 vPC parameters (speed, LACP mode, STP/MCP, or one side missing the port selector due to an overlapping profile). After fixing the profile symmetry in APIC, verify `show vpc consistency-parameters vpc <id>` returns `success`, `show vlan extended` displays the `PI/PD` VLAN on `Po<id>` on *both* `111` and `112`, and `vsh_lc -c "show platform internal hal l2 port-vlan"` confirms ASIC programming. Follow-up: What `lc` value in `faultInst` means a fault just cleared and is aging out? `soaking` or `retaining`.',
        difficulty: 'Senior'
      },
      {
        q: 'You resolve an F0467 encap-already-in-use fault on Node 111 by enabling port-local VLAN scope (l2IfPol vlanScope=portlocal) on a shared server IPG. What unintended side effects could this cause?',
        a: 'B1-B2: Turning on `portlocal` VLAN scope globally on a shared IPG multiplies internal leaf VLAN consumption and complicates troubleshooting across every port using that IPG. Senior Detail: With `vlanScope=global` (default), `vlan-103` consumes ONE `PI/PD` VLAN per leaf across all ports. Switching to `portlocal` allocates a separate internal `PD` VLAN *per port per VLAN*, rapidly burning through CloudScale per-leaf VLAN scale (~`4K` internal VLANs shared with BDs/L3Outs/reserved IDs) if enabled on a shared server IPG! It also disables cross-port VLAN consistency assumptions and requires careful `F1426`/vPC verification. Keep `global` scope and assign unique VLANs per EPG (`101-120`) unless a multi-tenant border translation design explicitly mandates `portlocal` on one isolated IPG. Follow-up: Can one port in a vPC use `portlocal` while the peer uses `global`? No—that triggers vPC inconsistency (`F1426`).',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Cisco ACI Faults and System Messages Reference', url: REFS.aciFaultsAll },
      { label: 'Cisco APIC Troubleshooting Guide 6.0(x)', url: REFS.aciTshoot60 }
    ]
  });

  // =========================================================================
  // 14. aci5d3-acc-operational-risk-rollback
  // =========================================================================
  addTopic(cisco, CAT, SUB_ACC, {
    id: 'aci5d3-acc-operational-risk-rollback',
    title: 'Access Policy Refactoring Hazards (Editing Shared IPG/AEP Live), Leaf-Port Disruption Blast Radius & Snapshot Rollback',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Prevent fabric-wide outages during Access Policy refactoring by quantifying shared IPG/AEP/Domain blast radius, applying the clone-and-migrate IPG pattern, and executing deterministic APIC Configuration Snapshot rollbacks.',
    tags: ['Operational Risk', 'Refactoring', 'Blast Radius', 'IPG', 'AEP', 'Config Snapshot', 'Rollback'],
    overview: 'In Cisco ACI, **object reuse is a double-edged sword**: linking 40 ports to `IPG-ACC-SINGLE`, 200 ports to `AEP-PROD-SERVERS`, or 20 vPCs to `POL-LACP-ACTIVE` makes initial deployment fast—but means a single careless live edit can bounce or blackhole half of `DC-ALPHA` in one REST commit! Senior ACI engineers never edit live shared Access Policy primitives blindly; instead, they run blast-radius dependency queries first, use **Clone-and-Migrate** for risky IPG/policy changes, and anchor every change window with an **APIC Configuration Snapshot (`configExportP`)** for deterministic rollback.',
    keyConcepts: [
      { term: 'Blast Radius of Live Shared Object Edits', detail: 'Changing `fabricHIfPol` (`speed`/`FEC`), `lacpLagPol` (`mode`/`rate`), `cdpIfPol`, or `lldpIfPol` inside a shared IPG/policy **flaps or renegotiates every port referencing it across all leaves simultaneously**. Worse, removing `PHYS-DOM-PROD` from `AEP-PROD-SERVERS` or editing `VP-PHYS-STATIC` bounds instantly tears down every EPG VLAN across `Node 111..114`!' },
      { term: 'The IPG Rename / Delete Trap', detail: 'In APIC MIT, an IPG’s Distinguished Name (`uni/infra/funcprof/accbundle-IPG-VPC-SRV-LACP`) IS its identity. Renaming or deleting+recreating `IPG-VPC-SRV-LACP` breaks every Tenant `fvRsPathAtt` pointing to `protpaths-111-112/pathep-[IPG-VPC-SRV-LACP]` (`F0467` `invalid-path`) and tears down the live vPC bundle.' },
      { term: 'Safe Refactoring Pattern: Clone-and-Migrate', detail: 'To upgrade sub-policies (e.g., changing `POL-STORM-5PCT-DROP` or `25G FEC` or `LACP fast` timers) without mass disruption: (1) Clone `IPG-ACC-SINGLE` -> `IPG-ACC-SINGLE-V2` with the new sub-policy; (2) Migrate **one canary port** (`Node 113 Eth1/5`) in `IFP-LEAF-113` and validate for 24h; (3) Migrate remaining ports in controlled batches. For vPC IPGs, clone `IPG-VPC-SRV-LACP-V2`, pre-stage `fvRsPathAtt` on the new IPG if needed, and swing port-by-port during a window.' },
      { term: 'APIC Configuration Snapshots (configSnapshot / configRollback)', detail: 'Before any Access Policy refactoring, trigger an on-demand **APIC Configuration Snapshot** (`configExportP` / `Admin > Config Rollbacks` -> `Take Snapshot`). Unlike manual GUI undo, `configRollback` restores the exact MIT state (Access + Tenant) atomically—though note that reverting a physical port-channel or AEP change still triggers a brief dataplane bounce while hardware re-programs.' }
    ],
    architectureDetails: [
      {
        term: 'Blast-Radius Hierarchy & Clone-and-Migrate Refactoring Workflow',
        title: 'Blast-Radius Hierarchy & Clone-and-Migrate Refactoring Workflow',
        detail: 'Access Policy Change Risk Pyramid (`DC-ALPHA`):\n```\n  [CRITICAL BLAST RADIUS]  VP-PHYS-STATIC / PHYS-DOM-PROD / AEP-PROD-SERVERS / fabricExplicitGEp\n                           (1 edit = dozens/hundreds of ports across Node 111..116)\n  [HIGH BLAST RADIUS]      Shared sub-policies (POL-LACP-ACTIVE, POL-LINK-25G) & Shared IPG-ACC-SINGLE\n                           (1 edit = every port sharing that sub-policy flaps!)\n  [BOUNDED BLAST RADIUS]   Cloned IPG-V2 + Single-Host IFS-* + Single EPG fvRsPathAtt\n                           (Safe canary migration & instant 1-port rollback)\n```'
      },
      {
        term: 'Pre-Change Consumer Audit Before Touching Any Shared Object',
        title: 'Pre-Change Consumer Audit Before Touching Any Shared Object',
        detail: 'Before modifying ANY policy under `uni/infra`, run `moquery` on its relationship back-references (`Rt*` MOs—e.g., `infraRtAccBaseGrp` on an IPG, `infraRtAttEntP` on an AEP, `infraRtLacpPol` on an LACP policy, `fvRtDomAtt` on a Domain). APIC maintains `Rt*` reverse-pointer objects automatically, letting you print the exact list of every affected leaf, port, and EPG in two seconds before committing!'
      },
      {
        term: 'Precondition & Operational Risk Warning',
        title: 'Precondition & Operational Risk Warning',
        detail: 'Preconditions: Execute `Rt*` consumer audit (`moquery -c infraRt*`), capture a labeled APIC `configSnapshot` (`pre-acc-refactor-YYYYMMDD`), and secure a maintenance window even for "minor" sub-policy tweaks. Operational Risk: Deleting an AEP, shrinking an active `fvnsEncapBlk`, or editing `POL-LACP-ACTIVE` in place causes simultaneous multi-leaf traffic blackholes and vPC renegotiations.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: Keep the original `IPG-ACC-SINGLE` (or `POL-*`) untouched throughout Clone-and-Migrate so canary port rollback is a single-port selector flip back to `IPG-ACC-SINGLE`. For multi-object refactoring incidents, execute APIC `configRollback` to `pre-acc-refactor-YYYYMMDD` and verify `faultInst` + `show vpc extended` + `show vlan extended` across `Node 111..116`.'
      }
    ],
    cliConfigs: [
      {
        title: 'Blast-Radius Consumer Audit via APIC Rt* Reverse-Pointer Queries (Simulated evidence)',
        label: 'Blast-Radius Consumer Audit via APIC Rt* Reverse-Pointer Queries (Simulated evidence)',
        platform: 'Cisco APIC 6.0(x) Bash / moquery — Simulated evidence',
        code: `# (Simulated evidence) Device tested: 0
# 1. List EVERY port selector referencing IPG-ACC-SINGLE before touching it
moquery -c infraRtAccBaseGrp -f 'infra.RtAccBaseGrp.dn*"IPG-ACC-SINGLE"' | grep tDn

# 2. List EVERY IPG referencing POL-LACP-ACTIVE before changing LACP timers
moquery -c infraRtLacpPol -f 'infra.RtLacpPol.dn*"POL-LACP-ACTIVE"' | grep tDn

# 3. List EVERY IPG referencing AEP-PROD-SERVERS & EVERY EPG using PHYS-DOM-PROD
moquery -c infraRtAttEntP -f 'infra.RtAttEntP.dn*"AEP-PROD-SERVERS"' | grep tDn
moquery -c fvRtDomAtt -f 'fv.RtDomAtt.dn*"PHYS-DOM-PROD"' | grep tDn`
      },
      {
        title: 'Trigger Pre-Change APIC Configuration Snapshot via REST API (Simulated evidence)',
        label: 'Trigger Pre-Change APIC Configuration Snapshot via REST API (Simulated evidence)',
        platform: 'Cisco APIC 6.0(x) REST API Payload — Simulated evidence',
        code: `# (Simulated evidence) Device tested: 0
# POST https://apic-alpha-01.euroforge.local/api/mo/uni/fabric/configexp-defaultOneTime.json
{
  "configExportP": {
    "attributes": {
      "dn": "uni/fabric/configexp-defaultOneTime",
      "name": "defaultOneTime",
      "adminSt": "triggered",
      "snapshot": "true",
      "descr": "Pre-change snapshot before Access Policy refactor (Pod 1)"
    }
  }
}`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `infraRt*` and `fvRtDomAtt` queries enumerate 100% of downstream port selectors, IPGs, and EPGs prior to modification; `configExportP` stores an atomic APIC snapshot; Clone-and-Migrate moves canary `Node 113 Eth1/5` to `IPG-ACC-SINGLE-V2` with zero blast radius to sibling ports.',
    comparisonTable: {
      title: 'ACI Access Policy Refactoring Strategies Compared',
      headers: ['Approach', 'Blast Radius', 'Port Bounce Impact', 'Rollback Speed & Safety'],
      rows: [
        ['Live In-Place Edit on Shared IPG/AEP', 'Fabric/Pod-wide across all consumers', 'All dependent ports flap/drop simultaneously', 'Slow manual undo or disruptive global snapshot rollback'],
        ['Clone-and-Migrate (`IPG-*-V2`)', 'Strictly 1 canary port/host at a time', 'Isolated to target canary port only', 'Instant 1-selector revert back to untouched original IPG'],
        ['APIC `configSnapshot` + `configRollback`', 'Atomic restoration of whole MIT subtree', 'Only changed objects re-converge', 'Mandatory safety anchor before every refactoring window']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Changing LLDP or CDP state inside a shared IPG causes momentary packet drops or port renegotiation across 30 production servers',
        causes: [
          'The engineer edited the live shared IPG (or shared `POL-LLDP-ON`) directly instead of cloning a `-V2` policy and testing a canary port.'
        ],
        resolution: [
          'Restore the original sub-policy setting immediately (or trigger `configRollback`), then implement future policy transitions exclusively via Clone-and-Migrate.'
        ]
      },
      {
        symptom: 'Renaming an IPG (by deleting old IPG-OLD and creating IPG-NEW) leaves 6 EPGs with F0467 invalid-path faults',
        causes: [
          'Tenant `fvRsPathAtt` objects still reference `pathep-[IPG-OLD]` because APIC treats IPG name as the immutable path key.'
        ],
        resolution: [
          'Pre-stage `fvRsPathAtt` on `IPG-NEW` (or restore from `configSnapshot`) and remove stale `IPG-OLD` bindings cleanly.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Pre-Change Consumer Audit, Snapshot Anchor & Clone-and-Migrate Refactoring',
      objectives: [
        'Run `infraRt*` / `fvRtDomAtt` reverse-pointer audits to quantify exact blast radius before touching any shared object.',
        'Capture an APIC `configSnapshot`, clone `IPG-ACC-SINGLE` -> `IPG-ACC-SINGLE-V2`, and migrate canary `Node 113 Eth1/5` safely.'
      ],
      steps: [
        'Trigger `configExportP` (`snapshot="true"`) on `APIC-ALPHA-01` and confirm snapshot appears in `Admin > Config Rollbacks`.',
        'Run `moquery -c infraRtAccBaseGrp` for `IPG-ACC-SINGLE` and migrate solely `IFS-APP-ACC-05` to `IPG-ACC-SINGLE-V2`, verifying all other ports remain untouched.'
      ]
    },
    interviewQA: [
      {
        q: 'Why can editing a seemingly minor setting like CDP or Storm-Control inside a shared IPG cause a multi-rack outage in ACI?',
        a: 'B1-B2: Because every port selector pointing to that shared IPG inherits the change simultaneously, so modifying a live IPG or shared sub-policy pushes a synchronized reconfiguration across all dependent ports at once. Senior Detail: Changing `fabricHIfPol` (`FEC`/`auto-neg`), `lacpLagPol`, or `l2IfPol` inside `IPG-ACC-SINGLE` or `POL-LACP-ACTIVE` forces immediate port/bundle re-initialization on every leaf (`Node 111..114`) referencing it. Always run `moquery -c infraRtAccBaseGrp` / `infraRtLacpPol` first to see the exact consumer count, and use Clone-and-Migrate (`IPG-*-V2`) to test one canary port first. Follow-up: Does APIC warn you before editing a shared sub-policy? Not forcefully enough—you must check `Used By` / `Rt*` MOs manually or in CI.',
        difficulty: 'Foundation'
      },
      {
        q: 'How can you find every single Switch/Interface Selector, IPG, or EPG that depends on a policy object BEFORE editing or deleting it?',
        a: 'B1-B2: Query APIC’s built-in reverse-pointer (`Rt*`) Managed Objects via `moquery` (or inspect the GUI `Show Usage` / `Operational` tab) to list every consumer referencing that object. Senior Detail: APIC automatically maintains reverse-relationship MOs: `infraRtAccBaseGrp` under an IPG lists all `infraHPortS` port selectors using it; `infraRtAttEntP` under an AEP lists all IPGs; `fvRtDomAtt` under `PHYS-DOM-PROD` lists all bound EPGs; `infraRtLacpPol` lists all IPGs using an LACP policy. Auditing `Rt*` MOs turns blind edits into deterministic impact analysis. Follow-up: Which MO lists all EPG static bindings pointing to `IPG-VPC-SRV-LACP`? `moquery -c fvRsPathAtt -f \'fv.RsPathAtt.tDn*"IPG-VPC-SRV-LACP"\'`.',
        difficulty: 'Intermediate'
      },
      {
        q: 'Explain the Clone-and-Migrate pattern for upgrading LACP timers or FEC settings on production servers without mass outage.',
        a: 'B1-B2: Clone the live IPG or sub-policy into a `-V2` version, migrate one low-risk canary port first to verify behavior, and then roll out port-by-port during approved windows while keeping the original IPG intact for instant rollback. Senior Detail: For example, to move `IPG-ACC-SINGLE` to a new `POL-STORM-5PCT-DROP` or `ieee-rs-fec`, leave `IPG-ACC-SINGLE` untouched, create `IPG-ACC-SINGLE-V2`, and repoint ONLY `IFS-APP-ACC-05` (`Node 113 Eth1/5`) to `IPG-ACC-SINGLE-V2`. If `Node 113 Eth1/5` drops, repointing `IFS-APP-ACC-05` back to `IPG-ACC-SINGLE` takes 3 seconds while the other 39 servers never experienced a single blip. Follow-up: Why is Clone-and-Migrate slightly trickier for a vPC IPG? Because `fvRsPathAtt` targets the vPC IPG name directly (`pathep-[IPG-VPC-SRV-LACP]`), so migrating a vPC IPG name requires updating `fvRsPathAtt` as well (or cloning the *sub-policy* inside that host’s unique vPC IPG!).',
        difficulty: 'Senior'
      },
      {
        q: 'If an engineer accidentally deletes AEP-PROD-SERVERS or shrinks VP-PHYS-STATIC during business hours, how does APIC Configuration Snapshot rollback behave and what post-rollback checks are mandatory?',
        a: 'B1-B2: Triggering `configRollback` to the pre-change APIC snapshot restores the deleted AEP/VLAN pool and Tenant bindings atomically, after which you must verify faults clear, vPCs re-form, and leaf VLAN/endpoint tables re-populate. Senior Detail: Because `configRollback` replays the MIT diff against the pre-change `configExportP` (`snapshot="true"`), APIC recreates `AEP-PROD-SERVERS`, `infraRsDomP`, and `VP-PHYS-STATIC`, then re-pushes `PI/PD` VLANs (`101-120`) to `Node 111..114`. Note that physical LACP/vPC ports may briefly bounce during re-programming, so immediately verify: (1) `moquery -c faultInst` shows `F0467`/`F0469`/`F1426` clearing, (2) `show vpc extended` shows all `Po` bundles `up`, (3) `show vlan extended` restores `101-120`, and (4) `show endpoint` re-learns critical servers (`EPG-DB`, `FW-ALPHA-HA`). Follow-up: Should snapshots also be exported off-box to an external SCP/SFTP vault? Yes—in case APIC quorum itself is compromised.',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Cisco APIC Basic Configuration Guide 6.0(x)', url: REFS.aciBasic60 },
      { label: 'Cisco APIC REST API Configuration Guide 6.0(x)', url: REFS.aciRest60 }
    ]
  });
})();
