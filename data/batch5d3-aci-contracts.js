/**
 * Batch 5D.3 Cisco ACI Expert Masterclass — Module E: Contracts and Microsegmentation (15 Topics)
 * - Category: aci-expert-masterclass (Cisco ACI Expert Masterclass, icon '🕸️')
 * - Subcategory: aci-contracts-microseg (E. Contracts and Microsegmentation)
 * - Topic IDs: aci5d3-con-*
 *
 * Reference Environment: EuroForge Precision Manufacturing GmbH (ACI_REFERENCE_ENVIRONMENT.md)
 * - DC-ALPHA (Pod 1): APIC-ALPHA-01/02/03 (OOB 10.250.0.11/.12/.13/24), ALPHA-SPINE-101/102 (N9K-C9508/9332C),
 *   ALPHA-LEAF-101..104 (Node 111..114, N9K-C93180YC-FX3), Border Leaves ALPHA-BL-105/106 (Node 115/116)
 * - External: WAN-RTR-01/02 (AS 65500 <-> ACI AS 65100), FW-ALPHA-HA (PBR VIP 10.10.250.10), VCENTER-ALPHA-01 (10.250.10.20)
 * - Tenants/VRFs/EPGs:
 *   - TEN-PRODUCTION (VRF-PROD, Enforced, PrefGrp Excluded): BD-WEB-101 (10.101.1.1/24, public),
 *     BD-APP-102 (10.102.1.1/24, private), BD-DB-103 (10.103.1.1/24, private), BD-ERP-104 (10.104.1.1/24, public);
 *     EPG-WEB (pcTag 16386), EPG-APP (16387), EPG-DB (16388), EPG-ERP-MFG (16389), EPG-MONITORING (16390),
 *     EPG-BACKUP (16391), EPG-BASTION (16392), uSeg-PCI (16393), ESG-RND (16394), EXTEPG-CORP-WAN (16401 / 0.0.0.0/0 -> 15)
 *   - TEN-DEVELOPMENT (VRF-DEV, Enforced): BD-DEV-201 (10.201.1.1/24), EPG-DEV-APP (16395)
 *   - TEN-SHARED (VRF-SHARED, Enforced): BD-SHARED-DNS-AD (10.90.0.1/24, shared+public),
 *     EPG-SHARED-DNS-AD (global pcTag 16380; 10.90.0.53 DNS, 10.90.0.88 AD)
 *   - TEN-OT-MFG (VRF-OT, Enforced): BD-OT-301 (10.30.1.1/24), EPG-OT-PLC (16396)
 *
 * Governance notes:
 * - All APIC moquery, show zoning-rule, ELAM, and REST API payloads are Simulated evidence (Device tested: 0).
 * - All IP addresses use RFC 1918 / RFC 5737 synthetic documentation ranges only.
 * - Zero employer data, zero real credentials, 100% offline file:// compatible.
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

  const SUB_CON = {
    id: 'aci-contracts-microseg',
    name: 'E. Contracts and Microsegmentation',
    summary: 'ACI whitelist enforcement (pcTag/sclass/dclass), provider/consumer semantics, contract hierarchy (vzBrCP/vzSubj/vzFilter/vzEntry), stateless vs established TCP behavior, VRF modes and Preferred Groups, vzAny/scope/shared services, inheritance and vzTaboo, uSeg EPG and ESG microsegmentation, hardware TCAM zoning-rules, 25 production contract policy exercises (#01–#25), intent-vs-forwarding separation, and silent drop troubleshooting.'
  };

  const PLAT_LEAF = 'Cisco Nexus 9000 ACI Mode (N9K-C93180YC-FX3, APIC 6.0(x)) — Simulated evidence';
  const PLAT_APIC = 'Cisco APIC 6.0(x) REST / moquery — Simulated evidence';

  const REFS = {
    apicSecurity60: 'https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/6x/security-configuration/cisco-apic-security-configuration-guide-60x.html',
    apicFundamentals60: 'https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/6x/fundamentals/cisco-apic-fundamentals-configuration-guide-60x.html',
    apicL3Config60: 'https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/6x/l3-configuration/cisco-apic-layer-3-networking-configuration-guide-60x.html',
    apicL2Config60: 'https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/6x/l2-configuration/cisco-apic-layer-2-networking-configuration-guide-60x.html',
    aciTroubleshoot60: 'https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/6x/troubleshooting/cisco-aci-troubleshooting-guide-60x.html',
    aciForwardingWp: 'https://www.cisco.com/c/en/us/td/docs/dcn/whitepapers/cisco-aci-forwarding-white-paper.html',
    aciVmm60: 'https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/6x/virtualization/cisco-apic-and-vmware-vcenter-integration-guide-60x.html',
    aciDesignWp: 'https://www.cisco.com/c/en/us/solutions/collateral/data-center-virtualization/application-centric-infrastructure/white-paper-c11-737909.html'
  };

  // =========================================================================
  // 1. aci5d3-con-policy-enforcement-model
  // =========================================================================
  addTopic(cisco, CAT, SUB_CON, {
    id: 'aci5d3-con-policy-enforcement-model',
    title: 'ACI Whitelist Policy Enforcement (pcTag/sclass/dclass, TCAM Zoning Rules & Implicit Deny When Enforced)',
    level: 'Intermediate',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Explain how Cisco ACI enforces inter-EPG zero-trust whitelisting in leaf CloudScale ASIC TCAM using source/destination pcTag (sclass/dclass) labels inside VRF-PROD rather than IP-based interface ACLs.',
    tags: ['Whitelist', 'pcTag', 'sclass', 'dclass', 'TCAM', 'Zoning Rules', 'Implicit Deny'],
    overview: 'Unlike traditional VRF routing where all subnets inside a VRF communicate freely until restricted by per-interface ACLs, Cisco ACI uses a **whitelist policy model** whenever a VRF operates in **Enforced** mode (`pcEnfPref: enforced`). Every Endpoint Group (`fvAEPg`), External EPG (`l3extInstP`), or Endpoint Security Group (`fvESg`) is assigned a numeric **Policy Control Tag (`pcTag`)**—represented in leaf hardware and iVXLAN headers as **source class (`sclass`)** and **destination class (`dclass`)**. When `EPG-WEB` (`pcTag 16386`) sends traffic to `EPG-APP` (`pcTag 16387`) inside `VRF-PROD`, leaf ASICs evaluate hardware `zoning-rule` TCAM entries keyed by `(VRF VNID scope, sclass, dclass, filter)`: if no explicit `permit` entry matches, a default lower-priority `deny` entry drops the frame in hardware.',
    keyConcepts: [
      { term: 'pcTag / sclass / dclass Identity Decoupling', detail: 'A `pcTag` is a 16-bit security class identifier assigned to each policy group. When a frame enters `ALPHA-LEAF-101` (`Node 111`), the ingress classification lookup binds the source MAC/IP/VLAN to `sclass` (`16386` for `EPG-WEB`). The leaf encodes `sclass` directly inside the iVXLAN header (`Source Group` field) so remote leaves know the sender identity without re-learning source IPs.' },
      { term: 'Local vs Global vs System pcTag Ranges', detail: 'ACI partitions `pcTag` space strictly: `1–15` are reserved system tags (for example, `pcTag 15` commonly represents an L3Out `0.0.0.0/0` external prefix match), `16–16383` are **globally unique** tags allocated to `global`-scope shared-service providers (`EPG-SHARED-DNS-AD` `pcTag 16380`), and `16384–65535` are **VRF-local** tags reused independently per VRF (`EPG-WEB` `16386`, `EPG-APP` `16387`).' },
      { term: 'Ingress vs Egress Policy Enforcement Point', detail: 'ACI attempts **ingress leaf enforcement** whenever the ingress leaf already knows both `sclass` (from local endpoint/VLAN classification) and `dclass` (from local endpoint table, COOP-synced prefix, or LPM external route). If `dclass` is unknown at ingress (for instance, silent destination behind spine proxy or unlearned remote endpoint), the ingress leaf sets the iVXLAN `Policy Applied` (`DP`) bit to `0`, forcing the **egress leaf** (which owns the destination endpoint) to apply the TCAM zoning rule.' },
      { term: 'Implicit Deny TCAM Baseline Under Enforced VRF', detail: 'Deploying `VRF-PROD` in `enforced` mode programs catch-all `implicit` drop rules (`src-epg: any`, `dst-epg: any`, `action: deny`) at low TCAM priority inside `scope 2818049`. Only explicit contract `permit` rules or `Preferred Group` permit-all entries at higher priority override the implicit drop—ensuring uncontracted lateral movement fails closed.' }
    ],
    architectureDetails: [
      {
        term: 'iVXLAN sclass/dclass Packet Classification & TCAM Lookup Pipeline',
        title: 'iVXLAN sclass/dclass Packet Classification & TCAM Lookup Pipeline',
        detail: 'EuroForge `DC-ALPHA` Hardware Enforcement Flow (`VRF-PROD` VNID `2818049`):\n```\n[Web VM 10.101.1.10] --vlan-101--> [Node 113 Ingress Leaf]\n   1) Classify Port/VLAN -> sclass = 16386 (EPG-WEB)\n   2) Lookup Dst 10.102.1.20 -> Hit! dclass = 16387 (EPG-APP)\n   3) TCAM Zoning Lookup: (scope=2818049, src=16386, dst=16387, TCP dPort=8443)\n      -> Match Rule 4201: action=permit (DP=1, Policy Applied)\n   4) Encap iVXLAN (srcTEP=Node113, dstTEP=Node111, sclass=16386, DP=1)\n      ---> [ALPHA-SPINE-101] ---> [Node 111 Egress Leaf: DP=1 skip TCAM] ---> [App VM]\n```'
      },
      {
        term: 'Why Intra-EPG Traffic Bypasses Inter-EPG Contracts',
        title: 'Why Intra-EPG Traffic Bypasses Inter-EPG Contracts',
        detail: 'When source and destination endpoints resolve to the same `pcTag` (`sclass == dclass`, e.g., two servers in `EPG-WEB` `pcTag 16386`), ACI leaves permit traffic by default without requiring a contract—unless **Intra-EPG Isolation** (`pcEnfPref: isolated`) is explicitly enabled on `EPG-WEB`, which installs a higher-priority intra-EPG `deny` rule.'
      },
      {
        term: 'Precondition & Operational Risk Warning',
        title: 'Precondition & Operational Risk Warning',
        detail: 'Preconditions: Confirm `VRF-PROD` (`fvCtx`) enforcement preference (`enforced` vs `unenforced`), verify every EPG has a valid `pcTag` programmed (`moquery -c fvAEPg`), and confirm `DP` (Policy Applied) behavior when testing cross-leaf paths. Operational Risk: Leaving an unexpected `any-to-any` rule or switching `VRF-PROD` to `unenforced` silently disables whitelist enforcement across all Bridge Domains in that VRF.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: Capture a pre-change APIC snapshot (`configExportP`) and record `show zoning-rule scope <vrf-vnid>` output. If a newly enforced contract causes unintended production drops, temporarily add the impacted contract/filter or revert the offending `vzBrCP` binding (`fvRsCons`/`fvRsProv`) via APIC REST/GUI rather than toggling the entire `VRF-PROD` to `unenforced` unless emergency outage recovery requires full VRF bypass.'
      }
    ],
    cliConfigs: [
      {
        title: 'Inspect EPG pcTag Allocation and VRF Scope VNID on APIC (Simulated evidence)',
        label: 'Inspect EPG pcTag Allocation and VRF Scope VNID on APIC (Simulated evidence)',
        platform: PLAT_APIC,
        code: `! # (Simulated evidence) Device tested: 0
! Check VRF-PROD scope (VNID) and enforcement mode
moquery -c fvCtx -f 'fv.Ctx.dn=="uni/tn-TEN-PRODUCTION/ctx-VRF-PROD"' | egrep "dn|pcEnfPref|scope"

! Verify assigned pcTag values for AP-ERP-3TIER EPGs
moquery -c fvAEPg -f 'fv.AEPg.dn*"AP-ERP-3TIER"' | egrep "dn|pcTag"`
      },
      {
        title: 'Inspect Leaf Hardware TCAM Zoning Rules & Implicit Deny on Node 111 (Simulated evidence)',
        label: 'Inspect Leaf Hardware TCAM Zoning Rules & Implicit Deny on Node 111 (Simulated evidence)',
        platform: PLAT_LEAF,
        code: `! # (Simulated evidence) Device tested: 0
! Show hardware policy CAM rules programmed for VRF-PROD scope 2818049
show zoning-rule scope 2818049

! Sample output excerpt:
! Rule ID | SrcEPG | DstEPG | FilterID | Dir  | operSt  | Scope   | Action
! 4201    | 16386  | 16387  | 12       | bi   | enabled | 2818049 | permit
! 4202    | 16387  | 16386  | 13       | bi   | enabled | 2818049 | permit
! 4098    | any    | any    | implicit | uni  | enabled | 2818049 | deny`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `moquery` confirms `VRF-PROD` (`scope: 2818049`, `pcEnfPref: enforced`) and distinct `pcTag` assignments (`16386` for `EPG-WEB`, `16387` for `EPG-APP`); `show zoning-rule scope 2818049` on `Node 111` displays explicit `permit` rules alongside the catch-all `any -> any implicit deny` rule.',
    comparisonTable: {
      title: 'ACI pcTag Whitelist Enforcement vs Traditional Stateless Interface ACLs',
      headers: ['Policy Dimension', 'Traditional VRF + Interface ACL', 'Cisco ACI Whitelist (`pcTag` + Zoning Rule)'],
      rows: [
        ['Default VRF Posture', 'Permit-all across SVIs until ACL restricts traffic', 'Implicit deny between EPGs when VRF is `enforced`'],
        ['Rule Keying Identifier', 'IPv4/IPv6 CIDR blocks per router interface', '16-bit `sclass`/`dclass` (`pcTag`) + VRF VNID scope'],
        ['Workload Mobility Impact', 'Moving IP/VLAN forces ACL edits on new switches', 'EPG `pcTag` follows workload anywhere in fabric'],
        ['Enforcement Location', 'Manual placement on ingress/egress SVI', 'Distributed ingress leaf ASIC (fallback to egress if `dclass` unknown)']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Endpoints in EPG-WEB (10.101.1.10) and EPG-APP (10.102.1.20) have valid ARP and routes in VRF-PROD, yet all packets drop silently',
        causes: [
          '`VRF-PROD` is in `enforced` mode and no contract links `EPG-WEB` (`16386`) and `EPG-APP` (`16387`), hitting the `any -> any implicit deny` TCAM rule.',
          'The ingress leaf lacks a `dclass` entry for `10.102.1.20`, and the egress leaf (`Node 111`) never received the contract (`On-Demand` immediacy or missing domain association).'
        ],
        resolution: [
          'Run `show zoning-rule scope 2818049` on both ingress and egress leaves and confirm `16386 <-> 16387` `permit` entries exist in `enabled` state.',
          'Check `show system internal policy-mgr stats | grep -i drop` or run ELAM on the ingress/egress leaf to verify whether `implicit deny` dropped the packet.'
        ]
      },
      {
        symptom: 'Traffic between EPG-WEB and EPG-APP succeeds when both VMs sit on Node 111, but fails when EPG-WEB moves to Node 113',
        causes: [
          '`EPG-WEB` uses `On-Demand` deployment immediacy or lacks a valid `fvRsPathAtt` / VMM leaf deployment on `Node 113`, preventing `pcTag 16386` and its zoning rules from downloading to `Node 113`.',
          'The remote endpoint `10.102.1.20` is classified into `pcTag 16387` on `Node 111` only locally without proper BD/VRF deployment on `Node 113`.'
        ],
        resolution: [
          'Verify `show zoning-rule scope 2818049` directly on `Node 113` and compare against `Node 111`.',
          'Set `instrImedcy` to `immediate` (where appropriate) or verify `PHYS-DOM-PROD` / `VMM-DOM-VMWARE` resolves on `Node 113` so `policyelem` pushes `pcTag 16386` rules.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Tracing pcTag Classification and Implicit Deny TCAM Rules in VRF-PROD',
      objectives: [
        'Inspect VRF `scope` VNID and EPG `pcTag` values in `TEN-PRODUCTION` using `moquery`.',
        'Correlate `show zoning-rule` TCAM entries with `sclass`/`dclass` enforcement on `Node 111`.'
      ],
      steps: [
        'Query `fvCtx` (`VRF-PROD`) and `fvAEPg` (`AP-ERP-3TIER`) on `APIC-ALPHA-01` to record `scope` (`2818049`) and `pcTag` IDs (`16386`, `16387`, `16388`).',
        'Run `show zoning-rule scope 2818049` on `Node 111` before binding `CON-WEB-TO-APP` and observe the `any -> any implicit deny` rule.',
        'Bind `CON-WEB-TO-APP` (`TCP/8443`) and re-run `show zoning-rule scope 2818049` to verify the new `permit` rule IDs and `enabled` operational state.'
      ]
    },
    interviewQA: [
      {
        q: 'In Cisco ACI, how do `pcTag`, `sclass`, and `dclass` relate to each other in the data plane?',
        a: 'B1-B2: They all refer to the same security group tag, viewed from different stages: APIC assigns a `pcTag` to an EPG, and leaf ASICs use it as `sclass` for source and `dclass` for destination. Senior Detail: In `TEN-PRODUCTION`, `EPG-WEB` gets `pcTag 16386` in the MIT. When a packet enters `Node 113`, ingress classification stamps `sclass=16386` into the iVXLAN header and looks up the destination endpoint `10.102.1.20` to find `dclass=16387` (`EPG-APP`), matching `(scope, sclass, dclass, filter)` in hardware TCAM. Follow-up: What happens if `dclass` is unknown at ingress? The ingress leaf sets the iVXLAN `DP=0` bit and defers TCAM enforcement to the egress leaf.',
        difficulty: 'Intermediate'
      },
      {
        q: 'Why does Cisco ACI use numeric `pcTag` ranges `1–15`, `16–16383`, and `16384–65535` instead of one flat pool?',
        a: 'B1-B2: ACI separates system defaults, globally shared providers, and per-VRF local EPGs so local `pcTag` numbers can be reused across VRFs without colliding. Senior Detail: Tags `16384–65535` are VRF-local (`16386` can mean `EPG-WEB` in `VRF-PROD` and a different EPG in `VRF-DEV`). Conversely, `16–16383` are globally unique across the fabric so an inter-VRF shared provider like `EPG-SHARED-DNS-AD` (`pcTag 16380`) carries an unambiguous `sclass`/`dclass` across VRF boundaries, while `1–15` cover special tags such as `pcTag 15` for `0.0.0.0/0` L3Out defaults. Follow-up: When does an EPG shift from local to global `pcTag`? When it provides a `global`-scoped contract.',
        difficulty: 'Senior'
      },
      {
        q: 'Explain the exact condition under which an ingress leaf sets the iVXLAN Policy Applied (`DP`) bit to `1` versus `0`.',
        a: 'B1-B2: The ingress leaf sets `DP=1` when it knows both the source and destination `pcTag` and applies the contract locally; it sets `DP=0` when it does not know the destination `pcTag`. Senior Detail: If `10.102.1.20` is present in `Node 113`\'s local/COOP-cached endpoint table or an L3Out LPM table with a `dclass`, `Node 113` executes the `zoning-rule` TCAM lookup immediately and marks `DP=1` in iVXLAN so `Node 111` skips re-evaluating policy. If `Node 113` sends via spine proxy (`dclass` unknown at ingress), `DP=0` tells `Node 111` to enforce TCAM upon egress lookup. Follow-up: Why can `DP=1` reduce TCAM usage on border leaves? Traffic returning from known endpoints is enforced before traversing the spine.',
        difficulty: 'Architecture Defense'
      },
      {
        q: 'Why does Cisco ACI encode `sclass` inside the outer iVXLAN header rather than relying solely on egress IP-to-EPG lookups?',
        a: 'B1-B2: Carrying `sclass` in the iVXLAN header lets the egress leaf know the sender’s security EPG immediately without maintaining a fabric-wide source-IP table for every remote host. Senior Detail: In EuroForge `DC-ALPHA`, `Node 111` does not need local endpoint entries for every VM on `Node 113` (`EPG-WEB`, `16386`) to enforce egress policy when `DP=0`; it simply extracts `sclass=16386` from the iVXLAN header, resolves local `dclass=16387`, and evaluates `(scope, 16386, 16387, filter)` in hardware TCAM—even across overlapping RFC 1918 VRFs or NATed borders. Follow-up: What happens if an external packet arrives from a non-ACI spine/IPN without `sclass`? In Multi-Pod/Multi-Site, the IPN/ISN preserves iVXLAN `sclass` (translating local-to-global `pcTag` via NDO) so security identity survives cross-site transit.',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Cisco APIC Security Configuration Guide, Release 6.0(x)', url: REFS.apicSecurity60 },
      { label: 'Cisco ACI Forwarding White Paper', url: REFS.aciForwardingWp }
    ]
  });

  // =========================================================================
  // 2. aci5d3-con-provider-consumer-semantics
  // =========================================================================
  addTopic(cisco, CAT, SUB_CON, {
    id: 'aci5d3-con-provider-consumer-semantics',
    title: 'Provider (fvRsProv) vs Consumer (fvRsCons), Source vs Destination Ports & Reversing Client/Server Flows',
    level: 'Intermediate',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Demystify Consumer vs Provider directionality in ACI contracts, proving how client-to-server port definitions bind to fvRsCons and fvRsProv and how reversing roles breaks production 3-tier flows.',
    tags: ['Provider', 'Consumer', 'fvRsProv', 'fvRsCons', 'Ports', 'Directionality'],
    overview: 'One of the most frequent sources of ACI outages occurs when engineers confuse **contract Provider (`fvRsProv`) / Consumer (`fvRsCons`) roles** with **traffic initiation direction**. In ACI terminology, the **Provider** is the EPG hosting the **service listening port** (the server, e.g., `EPG-APP` listening on `TCP/8443` or `EPG-DB` listening on `TCP/5432`), while the **Consumer** is the **client** initiating connections to that listening port (e.g., `EPG-WEB` connecting to `TCP/8443`). When a filter specifies `Destination Port = 8443` (`Source Port = unspecified`), ACI interprets the filter in the **Consumer -> Provider** direction (`EPG-WEB` -> `EPG-APP`), and automatically generates the reverse return rule (`Provider -> Consumer` with `Source Port = 8443`) when `Reverse Filter Ports` is enabled.',
    keyConcepts: [
      { term: 'Consumer = Client (Ephemeral Source Port), Provider = Server (Listening Destination Port)', detail: 'In `AP-ERP-3TIER`, `EPG-WEB` acts as client (`fvRsCons`) opening random high TCP ports (`49152–65535`) toward `EPG-APP` (`fvRsProv`) listening on `TCP/8443`. Therefore, the filter entry sets `sPort=unspecified` and `dPort=8443`. Swapping `fvRsCons` and `fvRsProv` makes ACI expect `EPG-APP` to initiate to `EPG-WEB:8443`, blocking real traffic.' },
      { term: 'Why ACI Allows One EPG to Be Both Consumer and Provider Simultaneously', detail: 'Middle-tier workloads routinely play dual roles. `EPG-APP` (`pcTag 16387`) is a **Provider** (`fvRsProv`) for `CON-WEB-TO-APP` (`TCP/8443`), and simultaneously a **Consumer** (`fvRsCons`) for `CON-APP-TO-DB` (`TCP/5432`) and `CON-SHARED-DNS-AD` (`TCP/UDP 53`). Each contract evaluates its own Consumer -> Provider orientation independently.' },
      { term: 'Reversing Client/Server Flows (Monitoring Pull vs Agent Push, Backup Agents)', detail: 'Before attaching `fvRsCons`/`fvRsProv`, engineers must verify which side initiates the TCP SYN or UDP request. If `EPG-BACKUP` (`16391`) connects to an agent port `TCP/9000` on `EPG-DB` (`16388`), `EPG-BACKUP` is Consumer and `EPG-DB` is Provider; if the database pushes backups to a storage target port `TCP/9000` on `EPG-BACKUP`, the roles invert.' },
      { term: 'Stateful Flag & Return Traffic Symmetry Dependence', detail: 'When `Apply Both Directions` and `Reverse Filter Ports` are enabled (the APIC default), a forward entry (`Consumer -> Provider`, `dPort=8443`) produces a mirror hardware rule (`Provider -> Consumer`, `sPort=8443`, `dPort=unspecified`, `tcpRules=est` if `Stateful` is checked). If `Provider` and `Consumer` were reversed by mistake, both directions expect the wrong listening port.' }
    ],
    architectureDetails: [
      {
        term: 'EuroForge 3-Tier ERP Consumer/Provider Chaining & Port Direction Map',
        title: 'EuroForge 3-Tier ERP Consumer/Provider Chaining & Port Direction Map',
        detail: 'Dual-role middleware topology in `TEN-PRODUCTION / AP-ERP-3TIER`:\n```\n  [EPG-WEB: 16386]                                [EPG-APP: 16387]                                [EPG-DB: 16388]\n   fvRsCons: CON-WEB-TO-APP                        fvRsProv: CON-WEB-TO-APP                        fvRsProv: CON-APP-TO-DB\n       |                                               ^         |                                     ^\n       +--- SYN: sPort=ephemeral, dPort=8443 --------->+         +--- SYN: sPort=ephemeral, dPort=5432 + \n       +<-- SYN-ACK/ACK (est): sPort=8443, dPort=any --+         +<-- SYN-ACK/ACK (est): sPort=5432 ---+\n                                                       |\n                                             fvRsCons: CON-APP-TO-DB\n```'
      },
      {
        term: 'Contract Interfaces (`vzCPIf`) & External/Shared Provider Abstractions',
        title: 'Contract Interfaces (`vzCPIf`) & External/Shared Provider Abstractions',
        detail: 'When exporting a contract from `TEN-SHARED` (`EPG-SHARED-DNS-AD`) to `TEN-PRODUCTION` or `TEN-DEVELOPMENT`, the provider creates a **Contract Interface (`vzCPIf`)** (`CON-SHARED-DNS-AD-IF`) in the consumer tenant referencing the exported `vzBrCP`. The consumer EPG (`EPG-WEB`) then attaches `fvRsConsIf` pointing to the `vzCPIf`, preserving exact Consumer-to-Provider port semantics across tenant boundaries.'
      },
      {
        term: 'Precondition & Operational Risk Warning',
        title: 'Precondition & Operational Risk Warning',
        detail: 'Preconditions: Always validate packet-capture/netstat initiation direction (`SYN` originator and listening socket port) before assigning `fvRsCons` vs `fvRsProv`. Operational Risk: Accidentally binding `CON-WEB-TO-APP` with `EPG-WEB` as Provider and `EPG-APP` as Consumer while keeping `dPort=8443` causes immediate production outage (`implicit deny` on `16386 -> 16387 dPort=8443`) and can even open unintended reverse exposure if `Reverse Filter Ports` is set.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: Verify `fvRsCons` and `fvRsProv` child MOs via `moquery` before committing role swaps. If reversing an existing `fvRsCons`/`fvRsProv` breaks active sessions, first add the corrected `fvRsCons`/`fvRsProv` relationship (or a parallel transition contract) before removing the misbound relationship so TCAM `permit` entries overlap rather than momentarily dropping traffic.'
      }
    ],
    cliConfigs: [
      {
        title: 'Audit Consumer (fvRsCons) vs Provider (fvRsProv) Bindings in AP-ERP-3TIER (Simulated evidence)',
        label: 'Audit Consumer (fvRsCons) vs Provider (fvRsProv) Bindings in AP-ERP-3TIER (Simulated evidence)',
        platform: PLAT_APIC,
        code: `! # (Simulated evidence) Device tested: 0
! Verify EPG-WEB consumes CON-WEB-TO-APP and EPG-APP provides CON-WEB-TO-APP while consuming CON-APP-TO-DB
moquery -c fvRsCons -f 'fv.RsCons.dn*"AP-ERP-3TIER"' | egrep "dn|tnVzBrCPName|state"
moquery -c fvRsProv -f 'fv.RsProv.dn*"AP-ERP-3TIER"' | egrep "dn|tnVzBrCPName|state"

! Inspect filter entry port direction (sFromPort/sToPort vs dFromPort/dToPort)
moquery -c vzEntry -f 'vz.Entry.dn*"TEN-PRODUCTION"' | egrep "dn|prot|sFromPort|dFromPort|dToPort|stateful"`
      },
      {
        title: 'Verify Forward and Reversed TCAM Zoning Rules on Node 111 (Simulated evidence)',
        label: 'Verify Forward and Reversed TCAM Zoning Rules on Node 111 (Simulated evidence)',
        platform: PLAT_LEAF,
        code: `! # (Simulated evidence) Device tested: 0
! Confirm Consumer (16386) -> Provider (16387) matches dPort 8443, and Provider -> Consumer matches sPort 8443 est
show zoning-rule scope 2818049 | grep -E "16386|16387"
show zoning-filter | grep -A 3 "FilterId: 12\|FilterId: 13"`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `moquery` shows `EPG-WEB` (`fvRsCons`) -> `CON-WEB-TO-APP` -> `EPG-APP` (`fvRsProv`), and `EPG-APP` (`fvRsCons`) -> `CON-APP-TO-DB` -> `EPG-DB` (`fvRsProv`); `show zoning-rule` and `show zoning-filter` on `Node 111` confirm `16386 -> 16387` (`dstPort 8443`) and `16387 -> 16386` (`srcPort 8443`, `tcpFlags: est`).',
    comparisonTable: {
      title: 'Consumer (fvRsCons) vs Provider (fvRsProv) Semantics in ACI',
      headers: ['Attribute', 'Consumer EPG (`fvRsCons`)', 'Provider EPG (`fvRsProv`)'],
      rows: [
        ['TCP/UDP Session Role', 'Client initiating requests (ephemeral `sPort`)', 'Server listening on service port (`dPort`)'],
        ['Filter Port Evaluation (Forward)', 'Matches `sPort` (typically `unspecified`)', 'Matches `dPort` (e.g., `8443`, `5432`)'],
        ['Filter Port Evaluation (Reversed)', 'Matches `dPort` (typically `unspecified`)', 'Matches `sPort` (e.g., `8443`, `5432`)'],
        ['Shared Services / Inter-VRF Export', 'Consumes via `fvRsConsIf` -> `vzCPIf`', 'Exports `vzBrCP` and holds global `pcTag` (`16–16383`)']
      ]
    },
    troubleshooting: [
      {
        symptom: 'CON-WEB-TO-APP is bound between EPG-WEB and EPG-APP with filter dPort=8443, yet Node 111 drops HTTP/TLS SYNs from 10.101.1.10 to 10.102.1.20:8443',
        causes: [
          'An engineer accidentally attached `CON-WEB-TO-APP` as `Provided` (`fvRsProv`) on `EPG-WEB` and `Consumed` (`fvRsCons`) on `EPG-APP`.',
          'Consequently, `show zoning-rule` programmed `16387 -> 16386` for `dPort=8443` and `16386 -> 16387` for `sPort=8443`, leaving `16386 -> 16387 dPort=8443` denied.'
        ],
        resolution: [
          'Inspect `moquery -c fvRsCons` and `fvRsProv` on both EPGs to verify which side actually holds `fvRsProv`.',
          'Add `fvRsCons` on `EPG-WEB` and `fvRsProv` on `EPG-APP`, verify `16386 -> 16387 dstPort 8443` appears in `show zoning-rule`, then delete the inverted bindings.'
        ]
      },
      {
        symptom: 'Backup jobs between EPG-BACKUP and EPG-DB succeed for management control connections, but data-mover streams on TCP/9000 fail',
        causes: [
          'Control connections (`TCP/443`) are initiated by `EPG-BACKUP`, whereas the bulk data-mover connection (`TCP/9000`) is initiated by `EPG-DB` toward `EPG-BACKUP` (active/push model).',
          'Putting both `TCP/443` and `TCP/9000` into a single contract where `EPG-BACKUP` is Consumer and `EPG-DB` is Provider leaves `EPG-DB -> EPG-BACKUP dPort=9000` unpermitted.'
        ],
        resolution: [
          'Split directional flows into separate contracts (`CON-BACKUP-CTRL` with `EPG-BACKUP` consumer, and `CON-BACKUP-DATA` with `EPG-DB` consumer -> `EPG-BACKUP` provider `TCP/9000`).',
          'Validate both `zoning-rule` directions using `show zoning-rule scope 2818049 | grep -E "16388|16391"`.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Validating Consumer/Provider Port Orientation & Role Inversion Failure',
      objectives: [
        'Configure `CON-WEB-TO-APP` (`TCP/8443`) with `EPG-WEB` as Consumer and `EPG-APP` as Provider.',
        'Observe TCAM `zoning-rule` inversion when `fvRsProv` and `fvRsCons` are swapped.'
      ],
      steps: [
        'Inspect `vzEntry` for `FIL-HTTPS-8443` (`prot=tcp`, `sFromPort=unspecified`, `dFromPort=8443`, `dToPort=8443`) via `moquery`.',
        'Verify `show zoning-rule scope 2818049` on `Node 111` confirms `16386 -> 16387` maps to `dPort 8443` and `16387 -> 16386` maps to `sPort 8443`.',
        'Temporarily test an inverted mock contract (`EPG-MONITORING` <-> `EPG-DB`) in a lab VRF and observe how `show zoning-rule` flips `sPort`/`dPort` filters.'
      ]
    },
    interviewQA: [
      {
        q: 'How does ACI interpret a filter with `dPort=5432` and `sPort=unspecified` relative to Provider and Consumer EPGs?',
        a: 'B1-B2: ACI always evaluates filter destination ports in the Consumer-to-Provider direction, meaning the Consumer connects to `dPort=5432` on the Provider. Senior Detail: In `CON-APP-TO-DB`, `EPG-APP` (`fvRsCons`) sends packets toward `EPG-DB` (`fvRsProv`) with `dPort=5432`. When `Reverse Filter Ports` is enabled, APIC automatically creates the return filter flipping `dPort=5432` into `sPort=5432` (`dPort=unspecified`) for traffic returning from `EPG-DB` to `EPG-APP`. Follow-up: What if the protocol uses fixed symmetric ports on both ends (such as NTP `UDP/123` or BGP `TCP/179`)? For fixed ports or dual-initiator protocols, either specify `sPort`/`dPort` carefully or separate directional subjects.',
        difficulty: 'Foundation'
      },
      {
        q: 'Can one EPG consume and provide the exact same contract name, or act as both Consumer and Provider across different tiers?',
        a: 'B1-B2: Yes, an EPG can easily be a Provider for one tier and a Consumer for another, and can even consume and provide the same contract when symmetric peer-to-peer communication across two EPGs is intended. Senior Detail: `EPG-APP` provides `CON-WEB-TO-APP` to `EPG-WEB` and consumes `CON-APP-TO-DB` from `EPG-DB`. If two EPGs both consume and provide the same `CON-CLUSTER-SYNC` contract, ACI generates rules in both consumer-provider permutations—though engineers should remember that intra-EPG traffic inside a single EPG does not require any contract unless Intra-EPG Isolation is enabled. Follow-up: Does attaching a contract to an EPG allow intra-EPG traffic when isolation is on? Only if `Intra-EPG Contract` / isolated rules are explicitly satisfied.',
        difficulty: 'Intermediate'
      },
      {
        q: 'Why does a misbound Provider/Consumer role often confuse engineers who only inspect APIC Faults?',
        a: 'B1-B2: APIC raises zero faults when Provider and Consumer are swapped, because both objects resolve cleanly in the MIT—it simply programs the wrong port direction in leaf TCAM. Senior Detail: Since `fvRsProv` on `EPG-WEB` and `fvRsCons` on `EPG-APP` are syntactically valid Managed Objects, health score stays 100% and `show zoning-rule` shows `enabled`. Only inspecting the `SrcEPG`, `DstEPG`, and `FilterID` port columns on the leaf proves the directional bug. Follow-up: How can teams prevent role-swap mistakes in CI/CD? Enforce naming conventions (`CON-<CONSUMER>-TO-<PROVIDER>`) and automated `zoning-rule` assertion tests.',
        difficulty: 'Senior'
      },
      {
        q: 'When migrating an undocumented legacy application into `VRF-PROD`, how do you deterministically distinguish Consumer from Provider before authoring contracts?',
        a: 'B1-B2: Inspect active TCP/UDP listening sockets (`ss -tulpn` or NetFlow/SPAN) to identify which host owns the fixed listening port—that host belongs in the Provider EPG, while hosts initiating ephemeral-source sockets belong in the Consumer EPG. Senior Detail: Relying on business names like "backup server" or "monitoring server" causes role-inversion outages (`Exercise #05` vs `#04`). By correlating `SYN`-only ingress flows or `LISTEN` sockets on `10.102.1.20:8443` and `10.103.1.10:5432` while temporarily staging inside `Preferred Group`, engineers map exact `(Consumer, Provider, dPort)` tuples before enforcing pure whitelist contracts. Follow-up: What if an RPC protocol opens dynamic reverse callbacks? Capture both session directions and model two separate contracts or evaluate a stateful service boundary.',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Cisco APIC Security Configuration Guide, Release 6.0(x)', url: REFS.apicSecurity60 },
      { label: 'Cisco APIC Fundamentals Configuration Guide, Release 6.0(x)', url: REFS.apicFundamentals60 }
    ]
  });

  // =========================================================================
  // 3. aci5d3-con-contracts-subjects-filters-entries
  // =========================================================================
  addTopic(cisco, CAT, SUB_CON, {
    id: 'aci5d3-con-contracts-subjects-filters-entries',
    title: 'Contract Hierarchy (vzBrCP -> vzSubj -> vzFilter -> vzEntry), Bidirectional Apply & Reverse Filter Ports',
    level: 'Intermediate',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Break down the APIC contract object tree (vzBrCP, vzSubj, vzRsSubjFiltAtt, vzFilter, vzEntry) and prove how Apply Both Directions and Reverse Filter Ports compile into two distinct hardware TCAM rules.',
    tags: ['vzBrCP', 'vzSubj', 'vzFilter', 'vzEntry', 'revFltPorts', 'consMatchT'],
    overview: 'A Cisco ACI contract is not a flat firewall line—it is a four-tier reusable policy object hierarchy inside the MIT: **Contract (`vzBrCP`)** -> **Subject (`vzSubj`)** -> **Filter (`vzFilter`)** -> **Filter Entry (`vzEntry`)**. Subjects bind Filters via `vzRsSubjFiltAtt` (or unidirectional `vzInTerm` / `vzOutTerm` containers) and attach optional **QoS (`qosCustomPol`)** or **L4–L7 Service Graph (`vzRsSubjGraphAtt`)** policies. Two boolean attributes on `vzSubj`—**`Apply Both Directions` (`consMatchT` / `provMatchT` + `InTerm`/`OutTerm` vs unified `vzSubj`)** and **`Reverse Filter Ports` (`revFltPorts: yes|no`)**—govern whether APIC generates one unidirectional TCAM rule or a paired forward + reversed-port TCAM rule.',
    keyConcepts: [
      { term: 'Four-Tier MIT Object Model (`vzBrCP` -> `vzSubj` -> `vzFilter` -> `vzEntry`)', detail: '`vzBrCP` defines visibility `scope` (`context`, `tenant`, `application-profile`, `global`). Child `vzSubj` groups traffic classifications and action (`permit`, `redirect`, `log`). `vzFilter` is a reusable container (such as `FIL-ERP-APP` in `TEN-PRODUCTION`) holding one or more `vzEntry` primitives specifying `etherT` (`ip`), `prot` (`tcp`/`udp`/`icmp`), `sFromPort`/`sToPort`, `dFromPort`/`dToPort`, `tcpRules` (`est`/`syn`/`ack`), and `stateful`.' },
      { term: 'Apply Both Directions (`vzSubj` Unified vs `vzInTerm` / `vzOutTerm`)', detail: 'When `Apply Both Directions` is enabled (default), filters attached directly under `vzSubj` apply to both Consumer-to-Provider and Provider-to-Consumer directions. When disabled (`applyBoth=no`), `vzSubj` splits into explicit `vzInTerm` (Consumer -> Provider) and `vzOutTerm` (Provider -> Consumer) containers—requiring separate filter attachments for return packets.' },
      { term: 'Reverse Filter Ports (`revFltPorts: yes` vs `no`)', detail: 'With `Apply Both Directions = yes` and `Reverse Filter Ports = yes`, a single `vzEntry` (`sPort=unspecified, dPort=8443`) compiles into two hardware filters: forward (`dPort=8443`) and reverse (`sPort=8443`). If `revFltPorts = no` while `Apply Both Directions = yes`, **both** Consumer->Provider and Provider->Consumer match `dPort=8443`—breaking normal TCP client return traffic (`dPort=ephemeral`) while unnecessarily allowing `Provider -> Consumer:8443`!' },
      { term: 'Directives (`log`, `no-stats`) & `etherT` Match Discipline', detail: 'A `vzEntry` with `etherT=ip` matches IPv4/IPv6; setting `etherT=arp` or `unspecified` matches non-IP L2 EtherTypes when needed, while `directives=log` on `vzRsSubjFiltAtt` copies matching packets to the leaf syslog/ACL-log engine (`acllog`). Note that `vzEntry` should avoid overly broad `prot=unspecified` unless full IP permit is explicitly intended.' }
    ],
    architectureDetails: [
      {
        term: 'Contract Compilation Matrix: Apply Both & Reverse Filter Ports Combinations',
        title: 'Contract Compilation Matrix: Apply Both & Reverse Filter Ports Combinations',
        detail: 'Resulting Leaf TCAM Rules for `CON-WEB-TO-APP` (`vzEntry`: `prot=tcp, sPort=any, dPort=8443, stateful=yes`):\n```\n1) applyBoth=yes, revFltPorts=yes (STANDARD CLIENT-SERVER):\n   Rule A: 16386 (WEB) -> 16387 (APP) | tcp dPort=8443               | permit\n   Rule B: 16387 (APP) -> 16386 (WEB) | tcp sPort=8443, flags=est    | permit\n\n2) applyBoth=yes, revFltPorts=no (BROKEN FOR NORMAL CLIENT-SERVER):\n   Rule A: 16386 (WEB) -> 16387 (APP) | tcp dPort=8443               | permit\n   Rule B: 16387 (APP) -> 16386 (WEB) | tcp dPort=8443               | permit  <-- Return to ephemeral port DROPPED!\n\n3) applyBoth=no (vzInTerm only: dPort=8443, vzOutTerm empty):\n   Rule A: 16386 (WEB) -> 16387 (APP) | tcp dPort=8443               | permit  <-- Return packets DROPPED!\n```'
      },
      {
        term: 'Reusing Filters Across Tenants via `common` vs Tenant-Local Filters',
        title: 'Reusing Filters Across Tenants via `common` vs Tenant-Local Filters',
        detail: 'Filters defined in `uni/tn-common` (such as `default` or shared `FIL-DNS-53`) are visible to every tenant (`TEN-PRODUCTION`, `TEN-DEVELOPMENT`, `TEN-SHARED`), whereas filters created under `uni/tn-TEN-PRODUCTION` are scoped strictly to `TEN-PRODUCTION`. Standardizing common L4 filters in `common` reduces filter duplication and prevents subtle flag discrepancies across teams.'
      },
      {
        term: 'Precondition & Operational Risk Warning',
        title: 'Precondition & Operational Risk Warning',
        detail: 'Preconditions: Confirm `revFltPorts` and `applyBoth` settings on every `vzSubj` and check whether `vzInTerm`/`vzOutTerm` is populated before modifying live contracts. Operational Risk: Unchecking `Reverse Filter Ports` on an active `vzSubj` (or switching from `Apply Both` to `InTerm`-only without adding `OutTerm` return entries) drops all established return traffic in `VRF-PROD` within seconds.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: Export `uni/tn-TEN-PRODUCTION/brc-CON-*` JSON prior to editing `vzSubj` flags. If return traffic drops after altering `revFltPorts` or `vzInTerm`/`vzOutTerm`, restore `revFltPorts="yes"` or re-POST the pre-change `vzBrCP` JSON payload and verify both forward and reverse `zoning-rule` IDs return on `Node 111`.'
      }
    ],
    cliConfigs: [
      {
        title: 'Inspect vzBrCP, vzSubj, vzFilter, and vzEntry MIT Hierarchy on APIC (Simulated evidence)',
        label: 'Inspect vzBrCP, vzSubj, vzFilter, and vzEntry MIT Hierarchy on APIC (Simulated evidence)',
        platform: PLAT_APIC,
        code: `! # (Simulated evidence) Device tested: 0
! Inspect contract CON-WEB-TO-APP and its Subject flags (revFltPorts, consMatchT, provMatchT)
moquery -d uni/tn-TEN-PRODUCTION/brc-CON-WEB-TO-APP -x query-target=subtree

! Check explicit unidirectional vzInTerm / vzOutTerm usage if applyBoth is disabled
moquery -c vzInTerm -f 'vz.InTerm.dn*"TEN-PRODUCTION"'
moquery -c vzOutTerm -f 'vz.OutTerm.dn*"TEN-PRODUCTION"'`
      },
      {
        title: 'Verify Compiled Filter Entries in Leaf Hardware Zoning-Filter Table (Simulated evidence)',
        label: 'Verify Compiled Filter Entries in Leaf Hardware Zoning-Filter Table (Simulated evidence)',
        platform: PLAT_LEAF,
        code: `! # (Simulated evidence) Device tested: 0
! Inspect hardware filter IDs referenced by show zoning-rule on Node 111
show zoning-filter filter 12
show zoning-filter filter 13

! Filter 12 (forward): etherT=ip, prot=tcp, dstFromPort=8443, dstToPort=8443
! Filter 13 (reverse): etherT=ip, prot=tcp, srcFromPort=8443, srcToPort=8443, tcpFlags=est`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `moquery` confirms `CON-WEB-TO-APP` contains `vzSubj` (`revFltPorts: yes`) referencing `vzFilter` / `vzEntry` (`prot: tcp`, `dFromPort: 8443`); `show zoning-filter` on `Node 111` proves APIC compiled two distinct hardware filters (`Filter 12` `dstPort=8443` and `Filter 13` `srcPort=8443`, `tcpFlags=est`).',
    comparisonTable: {
      title: 'ACI Contract Object Layers & Directional Flag Behavior',
      headers: ['MIT Class', 'Role in Contract Hierarchy', 'Key Operational Attributes'],
      rows: [
        ['`vzBrCP`', 'Top-level Contract container', '`scope` (`context`, `tenant`, `application-profile`, `global`), `prio`'],
        ['`vzSubj`', 'Subject grouping filters, QoS & Service Graph', '`revFltPorts` (`yes`/`no`), `applyBoth` (`vzSubj` vs `vzInTerm`/`vzOutTerm`)'],
        ['`vzRsSubjFiltAtt`', 'Links Subject to Filter with action/logging', '`action` (`permit`/`deny`), `directives` (`log`, `no-stats`)'],
        ['`vzFilter` / `vzEntry`', 'Reusable L2–L4 match criteria', '`etherT`, `prot`, `sFromPort`/`sToPort`, `dFromPort`/`dToPort`, `stateful`, `tcpRules`']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Clients in EPG-WEB send TCP SYN to EPG-APP:8443 and packets hit EPG-APP, but SYN-ACK replies never return to EPG-WEB',
        causes: [
          '`Apply Both Directions` was disabled on `vzSubj` (`vzInTerm` configured for `dPort=8443`, `vzOutTerm` left unconfigured).',
          '`Apply Both Directions` is enabled, but `Reverse Filter Ports` (`revFltPorts`) was set to `no`, forcing return packets to match `dPort=8443` instead of `sPort=8443`.'
        ],
        resolution: [
          'Inspect `moquery -d uni/tn-TEN-PRODUCTION/brc-CON-WEB-TO-APP -x query-target=subtree` to verify `revFltPorts` and check for `vzInTerm`/`vzOutTerm` children.',
          'Enable `Apply Both Directions` + `Reverse Filter Ports` (or add a matching `sPort=8443` entry in `vzOutTerm`) and verify both `zoning-rule` directions exist on `Node 111`.'
        ]
      },
      {
        symptom: 'Modifying a shared filter in tenant common unexpectedly alters port rules for multiple unrelated contracts in TEN-PRODUCTION and TEN-DEVELOPMENT',
        causes: [
          'Filters (`vzFilter`) are referenced by pointer (`vzRsSubjFiltAtt`), not copied by value into each contract.',
          'Editing a shared `vzFilter` in `common` immediately recompiles TCAM `zoning-filter` entries for every contract referencing that filter.'
        ],
        resolution: [
          'Query `moquery -c vzRsSubjFiltAtt -f \'vz.RsSubjFiltAtt.tDn*"<filter-name>"\'` before editing any filter to map its full blast radius.',
          'Clone a dedicated `vzFilter` inside `TEN-PRODUCTION` when custom port ranges or `stateful` flags are needed for a single application.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Comparing revFltPorts=yes vs Unidirectional vzInTerm/vzOutTerm Compilation',
      objectives: [
        'Inspect the complete `vzBrCP -> vzSubj -> vzFilter -> vzEntry` MIT subtree in `TEN-PRODUCTION`.',
        'Verify how `revFltPorts` and `vzInTerm`/`vzOutTerm` change `show zoning-rule` and `show zoning-filter` output on `Node 111`.'
      ],
      steps: [
        'Run `moquery -d uni/tn-TEN-PRODUCTION/brc-CON-WEB-TO-APP -x query-target=subtree` and document `revFltPorts` and `stateful` flags.',
        'Run `show zoning-filter` on `Node 111` for both forward and reverse filter IDs.',
        'Create a non-prod test contract in `TEN-DEVELOPMENT` with `applyBoth=no` and `vzInTerm` only, then observe only one unidirectional rule appearing in `show zoning-rule`.'
      ]
    },
    interviewQA: [
      {
        q: 'What happens in leaf hardware TCAM if `Apply Both Directions` is enabled on a Subject while `Reverse Filter Ports` is disabled?',
        a: 'B1-B2: Both directions use the exact same destination port filter, which breaks normal client-server return traffic because reply packets use the service port as their source port. Senior Detail: With `dPort=8443` and `revFltPorts=no`, Consumer->Provider matches `dPort=8443` and Provider->Consumer *also* matches `dPort=8443`. Reply packets from `EPG-APP:8443` to `EPG-WEB:51234` get dropped by implicit deny, while `EPG-APP` unexpectedly gains permission to initiate connections to `EPG-WEB:8443`. Follow-up: When is `revFltPorts=no` intentionally valid? Only for symmetric port-to-port protocols like IKE (`UDP/500->500`) or ICMP.',
        difficulty: 'Intermediate'
      },
      {
        q: 'Why would an ACI architect deliberately disable `Apply Both Directions` and use `vzInTerm` and `vzOutTerm` separately?',
        a: 'B1-B2: Separate In/Out terms allow asymmetric port rules, logging, or QoS markings in each traffic direction. Senior Detail: When Consumer->Provider must traverse a different port or service graph than Provider->Consumer—or when applying strict `syn` vs `est` flags, distinct `directives=log`, or unidirectional `ICMP` Echo Request vs Echo Reply rules—splitting into `vzInTerm` (`Cons -> Prov`) and `vzOutTerm` (`Prov -> Cons`) gives granular control over each TCAM entry. Follow-up: Which MIT class replaces direct `vzRsSubjFiltAtt` when `Apply Both` is disabled? `vzInTerm` and `vzOutTerm` become children of `vzSubj` and hold the `vzRsFiltAtt` links.',
        difficulty: 'Senior'
      },
      {
        q: 'How do `consMatchT` and `provMatchT` on `vzSubj` affect multi-filter evaluation?',
        a: 'B1-B2: They control how multiple labels or filters match (`AtleastOne`, `All`, `AtmostOne`, `None`) for Consumer and Provider EPG bindings. Senior Detail: Normally set to `AtleastOne` (logical OR across attached filters/labels), changing `consMatchT` or `provMatchT` to `All` requires matching every subject label before a rule applies—useful when gating access with multiple security tags, though misconfiguring it to `All` on label-less EPGs can unintentionally prevent rule generation. Follow-up: Where are these attributes stored? Directly on `vzSubj` in the APIC MIT.',
        difficulty: 'Senior'
      },
      {
        q: 'Why should EuroForge avoid reusing a single mutable `vzFilter` across both critical production ERP contracts and sandbox development contracts?',
        a: 'B1-B2: Because subjects reference `vzFilter` objects by pointer rather than copying them, so any quick port edit for a dev sandbox immediately recompiles TCAM rules for production ERP contracts sharing that filter. Senior Detail: If `CON-WEB-TO-APP` in `TEN-PRODUCTION` and a sandbox contract in `TEN-DEVELOPMENT` both point to a shared `common` filter `FIL-APP-PORTS`, adding `TCP/8080` or clearing `stateful="yes"` during dev testing instantly opens `TCP/8080` across `VRF-PROD` with zero change-control isolation. Reserve `common` strictly for immutable standard L4 primitives (`FIL-DNS-53`, `FIL-HTTPS-443`) and keep application-specific filters inside their own tenant. Follow-up: How do you audit which contracts depend on a filter before editing it? Run `moquery -c vzRsSubjFiltAtt` matching the filter DN.',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Cisco APIC Security Configuration Guide, Release 6.0(x)', url: REFS.apicSecurity60 },
      { label: 'Cisco ACI Design Guide White Paper', url: REFS.aciDesignWp }
    ]
  });

  // =========================================================================
  // 4. aci5d3-con-stateless-vs-stateful-reality
  // =========================================================================
  addTopic(cisco, CAT, SUB_CON, {
    id: 'aci5d3-con-stateless-vs-stateful-reality',
    title: 'Why ACI Contracts Are NOT Stateful NGFWs: Established TCP Flag Tricks, Stateless UDP Entries & Policy Exceptions',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Expose the hardware reality of Cisco ACI "stateful" contracts on CloudScale ASICs, contrasting stateless TCP ACK/RST flag matching and stateless UDP entries against true 5-tuple NGFW connection tracking.',
    tags: ['Stateless', 'Stateful Flag', 'TCP Established', 'UDP', 'NGFW Boundary', 'Security'],
    overview: 'A dangerous misconception among engineers migrating from Palo Alto or FortiGate firewalls is believing that checking the **`Stateful`** box on an ACI `vzEntry` turns Nexus 9000 leaf switches into stateful connection-tracking firewalls. **ACI leaf ASICs do not maintain a dynamic L4 TCP/UDP session state table.** Instead, checking `stateful="yes"` on a TCP filter entry merely sets the **`tcpRules=est`** flag (`ACK` or `RST` bit present in the TCP header) on the **reverse** (`Provider -> Consumer`) TCAM `zoning-rule`. Forward traffic (`Consumer -> Provider`) still permits any TCP flags unless further constrained, UDP and ICMP filters remain completely **stateless** in both directions, and a compromised host in the Provider EPG can bypass the `est` check simply by sending forged TCP `ACK` packets from the service port.',
    keyConcepts: [
      { term: 'What `stateful="yes"` Actually Programs in Hardware TCAM', detail: 'In `CON-WEB-TO-APP` (`TCP/8443`, `stateful="yes"`, `revFltPorts="yes"`), the forward rule (`16386 -> 16387 dPort=8443`) accepts `SYN`, `ACK`, etc. The reverse rule (`16387 -> 16386 sPort=8443`) adds `tcpFlags: est` (`ACK=1` OR `RST=1`). Thus, the leaf blocks unsolicited TCP `SYN` packets (`ACK=0, RST=0`) initiated from `EPG-APP` (`sPort=8443`) back toward `EPG-WEB`, **without** tracking whether a matching 3-way handshake ever occurred.' },
      { term: 'Why UDP and ICMP Have Zero Session State in ACI', detail: 'UDP has no `ACK`/`RST` header flags. Enabling `stateful="yes"` on `CON-SHARED-DNS-AD` (`UDP/53`) has **zero stateful effect**: leaf TCAM permits `16386 -> 16380 dPort=53` and statelessly permits `16380 -> 16386 sPort=53` for **any** UDP datagram arriving from source port `53` at any time—making DNS amplification/spoofed-source-port UDP return paths possible unless mitigated by an NGFW.' },
      { term: 'TCP ACK-Scan / Unsolicited ACK Bypass Risk', detail: 'Because `est` only inspects stateless TCP header bits (`ACK` or `RST`), a compromised server inside `EPG-APP` (`16387`) can send arbitrary TCP packets with `sPort=8443, flags=ACK` toward `EPG-WEB` (`16386`) and pass through the leaf TCAM—allowing covert C2 channels or TCP ACK-scans into `EPG-WEB` unless an actual stateful firewall (`FW-ALPHA-HA`) inspects the flow.' },
      { term: 'When to Steer Flows via PBR to FW-ALPHA-HA', detail: 'ACI contracts excel at wire-speed L2–L4 microsegmentation across racks (`EPG-WEB` <-> `EPG-APP`, `EPG-APP` <-> `EPG-DB`), whereas compliance zones requiring true 5-tuple TCP sequence tracking, UDP pseudo-session timers, ALG (`FTP`/`SIP`), or L7 App-ID/IPS/TLS inspection must redirect traffic via **Policy-Based Redirect (PBR)** to `FW-ALPHA-HA` (`10.10.250.10`).' }
    ],
    architectureDetails: [
      {
        term: 'ACI Leaf Stateless `est` Flag vs True NGFW Connection Table',
        title: 'ACI Leaf Stateless `est` Flag vs True NGFW Connection Table',
        detail: 'Packet Behavior Comparison for `EPG-APP` (`16387`) -> `EPG-WEB` (`16386`) with `sPort=8443`:\n```\nPacket 1: EPG-APP -> EPG-WEB [sPort=8443, dPort=51000, Flags=SYN]\n  * ACI Leaf TCAM (est): DROPPED (ACK=0, RST=0 -> fails est match)\n  * FW-ALPHA-HA NGFW:    DROPPED (no active session)\n\nPacket 2: EPG-APP -> EPG-WEB [sPort=8443, dPort=51000, Flags=ACK] (NO prior SYN!)\n  * ACI Leaf TCAM (est): PERMITTED! (ACK=1 matches stateless est TCAM bit)\n  * FW-ALPHA-HA NGFW:    DROPPED!   (no matching 5-tuple session in state table)\n```'
      },
      {
        term: 'Forward Rule Vulnerability When `tcpRules` Is Left Unspecified',
        title: 'Forward Rule Vulnerability When `tcpRules` Is Left Unspecified',
        detail: 'Even on TCP contracts, `stateful="yes"` only adds `est` to the **reverse** filter; the forward filter (`Consumer -> Provider`) accepts all TCP flags (`SYN`, `ACK`, `FIN`, `NULL`). Engineers requiring strict flag hygiene can build explicit unidirectional filters (`vzInTerm` / `vzOutTerm`), though CloudScale leaves still do not track per-flow sequence numbers or connection tables.'
      },
      {
        term: 'Precondition & Operational Risk Warning',
        title: 'Precondition & Operational Risk Warning',
        detail: 'Preconditions: Classify trust boundaries (e.g., `EXTEPG-CORP-WAN` -> `EPG-WEB` or `TEN-PRODUCTION` -> `TEN-OT-MFG`) before relying solely on ACI contracts without PBR to `FW-ALPHA-HA`. Operational Risk: Treating ACI `stateful="yes"` as equivalent to a stateful firewall leaves UDP (`UDP/53`, `UDP/161`) permanently open in the reverse direction (`sPort=53`) and permits forged `ACK` frames from compromised providers.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: Before toggling `stateful="yes"` on an existing production `vzEntry` (`TCP/8443` or `TCP/5432`), verify no legacy asymmetric application sends reverse-initiated `SYN` packets. If enabling `stateful` breaks a misbehaving cluster heartbeat, revert `stateful="no"` on that specific `vzEntry` (or insert a dedicated directional subject) without removing the parent contract.'
      }
    ],
    cliConfigs: [
      {
        title: 'Compare Stateful vs Stateless vzEntry Configuration on APIC (Simulated evidence)',
        label: 'Compare Stateful vs Stateless vzEntry Configuration on APIC (Simulated evidence)',
        platform: PLAT_APIC,
        code: `! # (Simulated evidence) Device tested: 0
! Inspect stateful attribute on TCP/8443 vs UDP/53 filter entries
moquery -c vzEntry -f 'vz.Entry.name=="ENT-TCP-8443"' | egrep "dn|prot|dFromPort|stateful|tcpRules"
moquery -c vzEntry -f 'vz.Entry.name=="ENT-UDP-53"' | egrep "dn|prot|dFromPort|stateful|tcpRules"`
      },
      {
        title: 'Verify tcpFlags: est Only Exists on Reverse TCP Rule on Node 111 (Simulated evidence)',
        label: 'Verify tcpFlags: est Only Exists on Reverse TCP Rule on Node 111 (Simulated evidence)',
        platform: PLAT_LEAF,
        code: `! # (Simulated evidence) Device tested: 0
! Forward vs reverse zoning-filter on Node 111
show zoning-filter filter 12
! -> prot: tcp, dstFromPort: 8443, dstToPort: 8443, tcpFlags: unspecified

show zoning-filter filter 13
! -> prot: tcp, srcFromPort: 8443, srcToPort: 8443, tcpFlags: est

show zoning-filter filter 21
! -> prot: udp, srcFromPort: 53, srcToPort: 53, tcpFlags: unspecified`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show zoning-filter` on `Node 111` proves `stateful="yes"` adds `tcpFlags: est` strictly to the reverse TCP filter (`Filter 13`, `srcPort 8443`), while the forward TCP filter (`Filter 12`) and reverse UDP filter (`Filter 21`, `srcPort 53`) remain completely stateless (`tcpFlags: unspecified`).',
    comparisonTable: {
      title: 'Cisco ACI `stateful="yes"` Contract vs True Stateful NGFW (`FW-ALPHA-HA`)',
      headers: ['Inspection Capability', 'ACI Leaf TCAM (`stateful="yes"`)', 'Stateful NGFW (`FW-ALPHA-HA` via PBR)'],
      rows: [
        ['Session State Table', 'None (stateless per-packet TCAM match)', 'Full 5-tuple dynamic connection state table'],
        ['TCP Reverse Filtering', 'Checks `ACK` or `RST` bit only (`est`)', 'Tracks 3-way handshake, sequence numbers & window state'],
        ['Unsolicited Reverse TCP `ACK`', 'Permitted if `sPort` matches service port', 'Dropped (no matching active session)'],
        ['UDP Return Traffic', 'Statelessly permits any `sPort=53` packet', 'Permits only matching 5-tuple replies within UDP timeout'],
        ['L7 App-ID / IPS / TLS Inspection', 'Not supported (L2–L4 headers only)', 'Full L7 DPI, threat prevention & decryption']
      ]
    },
    troubleshooting: [
      {
        symptom: 'A penetration test from a compromised VM in EPG-APP successfully reaches EPG-WEB using forged TCP ACK packets sourced from port 8443 despite stateful=yes',
        causes: [
          'ACI `stateful="yes"` only programs `tcpRules=est` (`ACK`/`RST` flag match) in stateless leaf TCAM rather than tracking TCP handshakes.',
          'Any packet from `EPG-APP` (`16387`) to `EPG-WEB` (`16386`) with `sPort=8443` and `ACK=1` matches the reverse hardware rule.'
        ],
        resolution: [
          'Validate the reverse rule behavior via `show zoning-filter` (`tcpFlags: est`).',
          'For untrusted/DMZ-to-internal trust boundaries (e.g., `EXTEPG-CORP-WAN` -> `EPG-WEB` or DMZ -> `EPG-APP`), attach a PBR Service Graph (`vzRsSubjGraphAtt`) redirecting traffic through `FW-ALPHA-HA`.'
        ]
      },
      {
        symptom: 'Enabling stateful=yes on a legacy UDP/TCP contract causes asymmetric cluster nodes to drop legitimate reverse-initiated sessions',
        causes: [
          'Both peers occasionally initiate new TCP connections (`SYN`) with the well-known port as source or in reverse direction.',
          'The reverse `est` rule blocks packets carrying `SYN` (`ACK=0, RST=0`).'
        ],
        resolution: [
          'Inspect captured SYN packets or ELAM drop reason (`SECURITY_GROUP_DENY`) to identify reverse `SYN` initiation.',
          'Model both directions explicitly with separate Consumer/Provider contracts or set `stateful="no"` on that specific port entry only after risk sign-off.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Inspecting Stateless vs Established (`est`) Hardware Filter Rules',
      objectives: [
        'Prove that `stateful="yes"` maps to `tcpFlags: est` in `show zoning-filter` rather than a session table.',
        'Verify UDP `53` reverse rules have zero flag inspection in leaf hardware.'
      ],
      steps: [
        'Query `vzEntry` objects for `TCP/8443` (`stateful="yes"`) and `UDP/53` (`stateful="yes"`) on `APIC-ALPHA-01`.',
        'Run `show zoning-filter` on `Node 111` and compare `tcpFlags` across forward TCP, reverse TCP, and reverse UDP filters.',
        'Document which EuroForge trust boundaries require `FW-ALPHA-HA` PBR Service Graphs instead of pure ACI contracts.'
      ]
    },
    interviewQA: [
      {
        q: 'Why is calling an ACI contract with `stateful="yes"` a "stateful firewall" technically inaccurate?',
        a: 'B1-B2: ACI leaves do not track active TCP or UDP connections in a session table; `stateful="yes"` simply checks whether the TCP `ACK` or `RST` bit is set on return packets. Senior Detail: In hardware TCAM, APIC compiles `stateful="yes"` into `tcpFlags: est` on the reversed filter (`Provider -> Consumer`). It rejects unsolicited `SYN` packets from the Provider, but cannot stop forged `ACK` packets, sequence-number spoofing, or unsolicited UDP packets (`sPort=53`), nor perform L7 inspection. Follow-up: How do EuroForge engineers add true stateful inspection between tiers? By attaching a Service Graph with PBR to `FW-ALPHA-HA`.',
        difficulty: 'Senior'
      },
      {
        q: 'What does `stateful="yes"` do when configured on a UDP or ICMP filter entry in APIC?',
        a: 'B1-B2: Nothing—UDP and ICMP have no TCP flags, so the hardware rule remains completely stateless in both directions. Senior Detail: When `CON-SHARED-DNS-AD` permits `UDP/53` with `revFltPorts="yes"`, leaf TCAM permits `Consumer -> Provider dPort=53` and `Provider -> Consumer sPort=53` unconditionally. Any host in the Provider EPG (or spoofed source matching that `pcTag`) can send unsolicited `UDP/53` datagrams into the Consumer EPG. Follow-up: How should high-risk UDP services be protected? Scope providers tightly (`10.90.0.53` in dedicated EPG) or inspect across an NGFW.',
        difficulty: 'Intermediate'
      },
      {
        q: 'If a security auditor asks why `EPG-WEB` -> `EPG-APP` uses ACI contracts directly while `EXTEPG-CORP-WAN` -> `EPG-WEB` uses PBR to `FW-ALPHA-HA`, how do you defend that architecture?',
        a: 'B1-B2: Internal east-west microsegmentation runs at wire speed in leaf TCAM, while untrusted ingress boundaries go through `FW-ALPHA-HA` for true stateful tracking and L7 DPI/IPS. Senior Detail: Routing every internal `TCP/8443` and `TCP/5432` packet through an external firewall creates bandwidth bottlenecks and asymmetric hashing complexity, whereas ACI `pcTag` contracts enforce zero-trust port boundaries at 40/100G per leaf while reserving `FW-ALPHA-HA` for WAN/OT/PCI trust boundaries. Follow-up: Does PBR still require a contract? Yes—in ACI, PBR is triggered by the contract Subject.',
        difficulty: 'Architecture Defense'
      },
      {
        q: 'How can an engineer verify whether an intermittent drop on a TCP contract is caused by the reverse `est` flag rejecting an out-of-state `SYN` rather than a routing failure?',
        a: 'B1-B2: Inspect the leaf `zoning-filter` for `tcpFlags: est` on the reverse rule and run ELAM or packet capture to confirm whether the Provider is sending a `SYN` (`ACK=0, RST=0`) toward the Consumer. Senior Detail: Routing failures drop both `SYN` and `ACK` indiscriminately, whereas an `est`-induced drop specifically drops `SYN` packets initiated from the Provider (`16387 -> 16386 sPort=8443 Flags=S`) while permitting packets carrying `ACK=1`. Comparing `show zoning-filter` against a host `tcpdump` proves within minutes whether the application is initiating reverse connections that require a dedicated contract. Follow-up: What happens if you uncheck `Stateful` to work around it? Reverse `SYN`s pass, but the Provider also gains ability to initiate arbitrary TCP connections from `sPort=8443` into the Consumer.',
        difficulty: 'Senior'
      }
    ],
    references: [
      { label: 'Cisco APIC Security Configuration Guide, Release 6.0(x)', url: REFS.apicSecurity60 },
      { label: 'Cisco ACI Forwarding White Paper', url: REFS.aciForwardingWp }
    ]
  });

  // =========================================================================
  // 5. aci5d3-con-vrf-enforced-unenforced-prefgrp
  // =========================================================================
  addTopic(cisco, CAT, SUB_CON, {
    id: 'aci5d3-con-vrf-enforced-unenforced-prefgrp',
    title: 'VRF Modes (Enforced vs Unenforced), Preferred Groups & Intra-EPG Isolation (pcEnfPref)',
    level: 'Intermediate',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Analyze VRF policy enforcement modes (enforced vs unenforced), Preferred Group migration semantics (pcEnfPref), and Intra-EPG Isolation in EuroForge VRF-PROD.',
    tags: ['VRF Enforced', 'Unenforced', 'Preferred Group', 'pcEnfPref', 'Intra-EPG Isolation'],
    overview: 'Before evaluating individual contracts, ACI checks the parent **VRF (`fvCtx`) Policy Control Enforcement Preference (`pcEnfPref`)** and **Preferred Group (`vzAny prefGrMemb`)** settings. In **`Enforced`** mode (`VRF-PROD`), all inter-EPG traffic defaults to **implicit deny** unless permitted by a contract or shared **Preferred Group** membership. In **`Unenforced`** mode, ACI programs an `any -> any permit` rule across the entire VRF—useful temporarily during brownfield VLAN-to-ACI migrations, but dangerous if forgotten in production. Meanwhile, **Intra-EPG Isolation** (`pcEnfPref: isolated` on `fvAEPg`) locks down peer-to-peer lateral traffic *inside* the same EPG.',
    keyConcepts: [
      { term: 'VRF `Enforced` vs `Unenforced` (`fvCtx.pcEnfPref`)', detail: 'In `Enforced` mode (`VRF-PROD`), leaf TCAM programs `any -> any deny` and enforces explicit contracts. In `Unenforced` mode, APIC installs a VRF-wide `any -> any permit` rule—bypassing all inter-EPG contracts inside that VRF (though **Taboo** contracts and **Intra-EPG Isolation** still enforce, and inter-VRF shared-service rules still require explicit global contracts!).' },
      { term: 'Preferred Group (`prefGrMemb: include` vs `exclude`)', detail: 'Enabled under `vzAny` (`prefGrMemb: enabled`) inside an **Enforced** VRF, a **Preferred Group** acts as a default-permit zone for selected EPGs (`include`) while keeping non-member EPGs (`exclude`) strictly isolated by contracts. Every EPG marked `include` can communicate freely with every other `include` EPG without individual contracts, while any `exclude` EPG (like `EPG-DB` or `uSeg-PCI`) still needs explicit contracts to talk to *anyone*, including Preferred Group members.' },
      { term: 'VRF Policy Control Enforcement Direction (`pcEnfDir`: `ingress` vs `egress`)', detail: 'Modern CloudScale leaves (`N9K-C93180YC-FX3`) default to `ingress` enforcement (`pcEnfDir: ingress`), allowing the ingress leaf to enforce contracts for locally learned or LPM-resolved destinations immediately (reducing egress border-leaf TCAM pressure). Legacy `egress` enforcement defers L3Out/remote enforcement to the egress leaf.' },
      { term: 'Intra-EPG Isolation (`fvAEPg.pcEnfPref: isolated`)', detail: 'Standard EPGs permit endpoints sharing the same `pcTag` (`sclass == dclass`) freely. Setting `pcEnfPref: isolated` on `uSeg-PCI` or `EPG-WEB` programs a leaf TCAM `deny` rule for `sclass == dclass` (`16393 -> 16393 deny`) and configures port/private-VLAN isolation on physical/VMM ports (including disabling proxy-ARP bypass unless BD `arp-flood` / isolation rules allow gateway reachability).' }
    ],
    architectureDetails: [
      {
        term: 'EuroForge Migration Decision Matrix: Unenforced vs Preferred Group vs Full Whitelist',
        title: 'EuroForge Migration Decision Matrix: Unenforced vs Preferred Group vs Full Whitelist',
        detail: 'Phased Zero-Trust Cutover for `TEN-PRODUCTION` (`VRF-PROD`):\n```\nPhase 1 (Brownfield Cutover):  VRF-PROD = unenforced  (All migrated EPGs talk freely)\nPhase 2 (Segmented Migration): VRF-PROD = enforced + Preferred Group ENABLED\n   - Included in PrefGrp: EPG-ERP-MFG, legacy migrated EPGs -> talk freely to each other\n   - Excluded (Zero-Trust): EPG-WEB, EPG-APP, EPG-DB -> explicit CON-WEB-TO-APP / CON-APP-TO-DB only!\nPhase 3 (Target End-State):    VRF-PROD = enforced + Preferred Group DISABLED (Pure Whitelist)\n   - Optional Intra-EPG Isolation on EPG-PCI-DB / EPG-WEB DMZ\n```'
      },
      {
        term: 'Preferred Group Gotcha: Excluded EPGs Cannot Talk to Included EPGs',
        title: 'Preferred Group Gotcha: Excluded EPGs Cannot Talk to Included EPGs',
        detail: 'A frequent misconception is assuming an `Included` EPG can reach *every* EPG in the VRF. In reality, APIC programs permit rules **only between pairs of `Included` EPGs** (or via a dedicated Preferred Group tag bit). If `EPG-MONITORING` stays `Excluded` while `EPG-ERP-MFG` is `Included`, they still drop each other’s packets until an explicit contract (`CON-MON-TO-MFG`) is attached!'
      },
      {
        term: 'Precondition & Operational Risk Warning',
        title: 'Precondition & Operational Risk Warning',
        detail: 'Preconditions: Inventory all active EPG `prefGrMemb` flags (`moquery -c fvAEPg`) and active contracts before disabling Preferred Group or switching `VRF-PROD` from `unenforced` to `enforced`. Operational Risk: Accidentally excluding a shared utility EPG (`EPG-BASTION` or `EPG-MONITORING`) from Preferred Group without an explicit contract breaks management access across all included EPGs immediately.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: Capture `configExportP` before flipping `fvCtx.pcEnfPref` or `vzAny.prefGrMemb`. If tightening `EPG-DB` out of Preferred Group drops an undocumented dependency, re-set `prefGrMemb="include"` on `EPG-DB` (faster and narrower blast radius than switching all of `VRF-PROD` to `unenforced`) while capturing flow logs.'
      }
    ],
    cliConfigs: [
      {
        title: 'Inspect VRF Enforcement, Direction, Preferred Group & Intra-EPG Isolation on APIC (Simulated evidence)',
        label: 'Inspect VRF Enforcement, Direction, Preferred Group & Intra-EPG Isolation on APIC (Simulated evidence)',
        platform: PLAT_APIC,
        code: `! # (Simulated evidence) Device tested: 0
! Check VRF-PROD enforcement mode and ingress/egress direction
moquery -c fvCtx -f 'fv.Ctx.dn*"VRF-PROD"' | egrep "dn|pcEnfPref|pcEnfDir"

! Check Preferred Group state on vzAny and per-EPG membership + Intra-EPG Isolation
moquery -c vzAny -f 'vz.Any.dn*"VRF-PROD"' | egrep "dn|prefGrMemb"
moquery -c fvAEPg -f 'fv.AEPg.dn*"TEN-PRODUCTION"' | egrep "dn|prefGrMemb|pcEnfPref"`
      },
      {
        title: 'Verify Preferred Group & Intra-EPG Isolation TCAM Rules on Node 111 (Simulated evidence)',
        label: 'Verify Preferred Group & Intra-EPG Isolation TCAM Rules on Node 111 (Simulated evidence)',
        platform: PLAT_LEAF,
        code: `! # (Simulated evidence) Device tested: 0
! Inspect zoning-rules for VRF-PROD (unenforced vs enforced/prefGrp vs isolated EPG 16393)
show zoning-rule scope 2818049 | grep -E "16393|pref|any"

! Example when Intra-EPG Isolation is enabled on uSeg-PCI (pcTag 16393):
! Rule 4310 | SrcEPG: 16393 | DstEPG: 16393 | Filter: implicit | Action: deny`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `moquery` confirms `VRF-PROD` (`pcEnfPref: enforced`, `pcEnfDir: ingress`), `vzAny` Preferred Group status, and `uSeg-PCI` (`pcEnfPref: isolated`); `show zoning-rule scope 2818049` on `Node 111` displays explicit intra-EPG `deny` (`16393 -> 16393`) while un-isolated EPGs permit same-`pcTag` communication.',
    comparisonTable: {
      title: 'ACI VRF Enforcement & Isolation Modes Compared',
      headers: ['Mode / Feature', 'Inter-EPG Default', 'Intra-EPG Default', 'Typical EuroForge Use Case'],
      rows: [
        ['`VRF Enforced` (No PrefGrp)', 'Implicit Deny (Contracts required)', 'Permit (unless `isolated`)', 'Production zero-trust (`VRF-PROD`)'],
        ['`VRF Enforced` + `Preferred Group`', 'Permit among `Included`; Deny for `Excluded`', 'Permit (unless `isolated`)', 'Brownfield migration with tiered exceptions'],
        ['`VRF Unenforced`', 'Permit-All inside VRF (Taboo still blocks)', 'Permit (unless `isolated`)', 'Temporary cutover staging only (Audit risk in Prod)'],
        ['`Intra-EPG Isolation` (`isolated`)', 'Follows VRF/Contract policy', 'Deny peer-to-peer inside same EPG', 'DMZ web nodes, PCI DB tier, multi-tenant VDI']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Endpoints inside EPG-WEB can reach their default gateway 10.101.1.1 and EPG-APP, but two web servers on 10.101.1.10 and 10.101.1.11 cannot ping each other',
        causes: [
          '`Intra-EPG Isolation` (`pcEnfPref: isolated`) was enabled on `EPG-WEB`, programming `16386 -> 16386 deny` in leaf TCAM and port isolation locally.',
          'Note: `isolated` blocks both L2 switched and L3 routed traffic between members of the same EPG.'
        ],
        resolution: [
          'Check `moquery -c fvAEPg -f \'fv.AEPg.name=="EPG-WEB"\'` for `pcEnfPref: isolated` and inspect `show zoning-rule` for `16386 -> 16386 deny`.',
          'If peer-to-peer cluster sync is intentionally needed between web nodes, either disable `isolated` or split into sub-EPGs/uSeg EPGs with an explicit sync contract.'
        ]
      },
      {
        symptom: 'Traffic between EPG-DEV-APP and a newly created EPG-DEV-CACHE succeeds in VRF-DEV despite zero contracts configured',
        causes: [
          '`VRF-DEV` (`fvCtx`) is set to `pcEnfPref: unenforced`, or both EPGs are members of an enabled `Preferred Group` (`prefGrMemb: include`).',
          'Auditors often miss `vzAny` Preferred Group inclusion when checking only `fvRsCons`/`fvRsProv`.'
        ],
        resolution: [
          'Check `fvCtx.pcEnfPref`, `vzAny.prefGrMemb`, and each EPG’s `prefGrMemb` flag via `moquery`.',
          'Switch `VRF-DEV` to `enforced` or exclude `EPG-DEV-CACHE` from the Preferred Group after pre-staging required contracts.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Phased VRF Policy Hardening Using Preferred Groups & Intra-EPG Isolation',
      objectives: [
        'Observe TCAM rule generation differences between `unenforced`, `enforced`, and `Preferred Group` modes.',
        'Verify `Intra-EPG Isolation` (`pcEnfPref: isolated`) blocks east-west traffic within a single Bridge Domain subnet.'
      ],
      steps: [
        'Inspect `VRF-PROD` (`pcEnfPref: enforced`) and `vzAny` (`prefGrMemb`) via `moquery` on `APIC-ALPHA-01`.',
        'Enable `Preferred Group` on a test VRF, include two test EPGs while leaving a third `excluded`, and inspect `show zoning-rule` on `Node 111`.',
        'Toggle `pcEnfPref: isolated` on a test EPG (`uSeg-PCI`) and confirm `16393 -> 16393 deny` appears in leaf hardware.'
      ]
    },
    interviewQA: [
      {
        q: 'In an Enforced VRF with Preferred Group enabled, why can an `Included` EPG still fail to reach an `Excluded` EPG?',
        a: 'B1-B2: Preferred Group only permits communication among EPGs marked `Included`; `Excluded` EPGs remain under full whitelist enforcement and require explicit contracts. Senior Detail: APIC assigns a Preferred Group rule only between `Included` pairs. Any `Excluded` EPG—such as `EPG-DB` or `EPG-PCI`—still obeys `implicit deny` toward every `Included` EPG until a contract (`CON-APP-TO-DB`) is attached. Follow-up: What happens if a `vzTaboo` contract is attached to an `Included` EPG? Taboo explicit deny still overrides Preferred Group permit.',
        difficulty: 'Intermediate'
      },
      {
        q: 'What is the difference between `VRF Unenforced` and `Preferred Group` during a brownfield data center migration?',
        a: 'B1-B2: `Unenforced` disables contract enforcement across the entire VRF, whereas `Preferred Group` keeps the VRF `Enforced` and allows selective opt-out for high-security EPGs. Senior Detail: With `VRF Unenforced`, migrating a sensitive `EPG-DB` into `VRF-PROD` immediately exposes it to every legacy VLAN in `VRF-PROD` unless placed in another VRF. With `Enforced + Preferred Group`, legacy EPGs sit in `Included` (communicating freely during Day-1 cutover) while `EPG-DB` and `uSeg-PCI` sit in `Excluded` under strict whitelist contracts from hour zero. Follow-up: Does `Preferred Group` consume significant extra TCAM? Minimal—modern CloudScale leaves use a dedicated `prefGrp` bit/rule rather than O(N^2) pairwise rules.',
        difficulty: 'Senior'
      },
      {
        q: 'Does enabling `Intra-EPG Isolation` stop endpoints inside the same EPG from reaching their Bridge Domain Anycast Gateway or external contracted EPGs?',
        a: 'B1-B2: No—endpoints inside an isolated EPG can still talk to their default gateway and any external EPGs allowed by contracts; only peer-to-peer traffic within the same EPG is blocked. Senior Detail: `pcEnfPref: isolated` installs an intra-EPG `sclass == dclass` deny in leaf TCAM and blocks direct L2 bridging/proxy-ARP between peer ports inside that EPG, while inter-EPG contracts (`CON-WEB-TO-APP`) and `BD-WEB-101` gateway reachability (`10.101.1.1`) continue working normally. Follow-up: What VMware DVS setting does VMM configure for an isolated EPG? Private VLAN (PVLAN) isolated ports on the DVS port group.',
        difficulty: 'Senior'
      },
      {
        q: 'Why can toggling `VRF-PROD` from `enforced` to `unenforced` during an outage fail to restore traffic between `EPG-WEB` and `EPG-SHARED-DNS-AD`?',
        a: 'B1-B2: Because `Unenforced` mode only bypasses contracts *within* `VRF-PROD`; traffic crossing into `VRF-SHARED` still requires a `global`-scoped contract and bidirectional `shared` subnet route leaks. Senior Detail: During high-pressure outage calls, engineers sometimes flip `fvCtx.pcEnfPref` to `unenforced` expecting every flow to recover. While `EPG-WEB <-> EPG-APP <-> EPG-DB` inside `VRF-PROD` immediately resumes, inter-VRF flows to `EPG-SHARED-DNS-AD` (`VRF-SHARED`) remain blocked if `CON-SHARED-DNS-AD` lacks `global` scope or `10.101.1.1/24` lacks the `shared` flag. Follow-up: What else continues blocking inside an `unenforced` VRF? `Intra-EPG Isolation` and `vzTaboo` rules.',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Cisco APIC Security Configuration Guide, Release 6.0(x)', url: REFS.apicSecurity60 },
      { label: 'Cisco APIC Layer 2 Networking Configuration Guide, Release 6.0(x)', url: REFS.apicL2Config60 }
    ]
  });

  // =========================================================================
  // 6. aci5d3-con-vzany-and-contract-scope
  // =========================================================================
  addTopic(cisco, CAT, SUB_CON, {
    id: 'aci5d3-con-vzany-and-contract-scope',
    title: 'vzAny Any-to-Any VRF Contracts vs Contract Scope (Application Profile, VRF, Tenant, Global)',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Master vzAny VRF-wide contract aggregation to slash TCAM rule explosions safely, and define exact Contract Scope boundaries (application-profile, context/VRF, tenant, global) in APIC 6.0(x).',
    tags: ['vzAny', 'Contract Scope', 'TCAM Optimization', 'Application Profile', 'VRF', 'Global'],
    overview: 'Binding shared infrastructure contracts (DNS, AD, NTP, SNMP monitoring, or backup) individually to dozens of EPGs creates **O(N) or O(N²) TCAM rule growth** and operational drift. Cisco ACI solves this via **`vzAny`**—a VRF-level object (`uni/tn-.../ctx-.../any`) representing **all EPGs and L3Out External EPGs inside that VRF**. Critically, **only** putting `vzAny` as Consumer to a shared service (`CON-SHARED-DNS-AD`) preserves zero-trust isolation inside `VRF-PROD`, whereas attaching a broad contract as **both Provider and Consumer on `vzAny`** opens every EPG in the VRF to every other EPG. Alongside `vzAny`, every `vzBrCP` carries a mandatory **`scope`** (`application-profile`, `context`, `tenant`, or `global`) defining the maximum boundary across which that contract may be resolved.',
    keyConcepts: [
      { term: '`vzAny` as Consumer Only (Safe Shared-Service Scaling)', detail: 'When `VRF-PROD/any` (`vzAny`) consumes `CON-SHARED-DNS-AD` (`UDP/TCP 53`, `TCP/389`, `TCP/636`) provided by `EPG-SHARED-DNS-AD` (`pcTag 16380`), APIC generates **one** wildcard TCAM entry (`SrcEPG: any (0) -> DstEPG: 16380`) per filter instead of N separate rules for `EPG-WEB`, `EPG-APP`, `EPG-DB`, and `EPG-ERP-MFG`. Crucially, intra-VRF east-west traffic between `EPG-WEB` and `EPG-DB` remains **denied**!' },
      { term: '`vzAny` as Both Provider and Consumer (VRF-Wide Permit Trap)', detail: 'If an engineer binds `CON-ICMP-ALL` or `default` (`permit-all`) as **both** `vzRsAnyToCons` and `vzRsAnyToProv` on `vzAny`, leaf TCAM programs `any -> any permit` for that filter across **all** EPGs (and even L3Out `EXTEPG`s!) inside `VRF-PROD`, effectively punching a hole through whitelist segmentation—and notably, `vzAny` also encompasses L3Out External EPGs inside that VRF.' },
      { term: 'Four Contract Scopes (`application-profile`, `context`, `tenant`, `global`)', detail: 'Contract `scope` enforces policy boundaries at MIT resolution: `application-profile` limits communication strictly to EPGs inside the same `fvAp` (`AP-ERP-3TIER`); `context` (default) allows any EPG within the same `fvCtx` (`VRF-PROD`) across Application Profiles; `tenant` spans VRFs within one `fvTenant` (requiring route-leaking); `global` permits **inter-tenant and inter-VRF** shared services (`TEN-SHARED` -> `TEN-PRODUCTION`).' },
      { term: '`vzAny` TCAM Savings vs L3Out Inclusion Caveat', detail: 'Because `vzAny` represents **every** EPG and `l3extInstP` (`EXTEPG-CORP-WAN`) inside `VRF-PROD`, making `vzAny` a **Provider** of a broad contract accidentally exposes `EXTEPG-CORP-WAN` or allows WAN prefixes to reach every EPG in `VRF-PROD`. Always check whether external L3Outs reside in the same VRF before attaching `vzAny` as a Provider.' }
    ],
    architectureDetails: [
      {
        term: 'Contract Scope Boundaries & vzAny Wildcard TCAM Architecture',
        title: 'Contract Scope Boundaries & vzAny Wildcard TCAM Architecture',
        detail: 'EuroForge `DC-ALPHA` Contract Scope & `vzAny` Resolution:\n```\n  [TEN-SHARED / VRF-SHARED]                           [TEN-PRODUCTION / VRF-PROD]\n  EPG-SHARED-DNS-AD (Global pcTag 16380)              vzAny (pcTag 0/any -> ALL EPGs + EXTEPG in VRF-PROD)\n        ^                                                    |\n        |  Provide: CON-SHARED-DNS-AD (scope=global)         | Consume: CON-SHARED-DNS-AD-IF\n        +----------------------------------------------------+\n\n  TCAM in VRF-PROD (scope 2818049): 1 wildcard rule per filter (any -> 16380 permit)!\n  * EPG-WEB (16386) -> EPG-DB (16388): STILL DENIED (no rule between 16386 and 16388)!\n\n  Contract Scope Ceiling:\n  [Application Profile] < [VRF / context (Default)] < [Tenant] < [Global (Inter-Tenant/VRF)]\n```'
      },
      {
        term: 'Why Contract Scope Too Narrow Causes Silent Policy Non-Deployment',
        title: 'Why Contract Scope Too Narrow Causes Silent Policy Non-Deployment',
        detail: 'If `CON-SHARED-DNS-AD` is left at default `scope=context` (VRF) instead of `global`, `TEN-PRODUCTION` (`VRF-PROD`) cannot resolve the contract to `TEN-SHARED` (`VRF-SHARED`) across the VRF boundary—APIC raises fault `F0467`/`F1124` or omits the cross-VRF `zoning-rule` entirely.'
      },
      {
        term: 'Precondition & Operational Risk Warning',
        title: 'Precondition & Operational Risk Warning',
        detail: 'Preconditions: Audit all `l3extInstP` (`EXTEPG-CORP-WAN`) objects in `VRF-PROD` before binding any `vzAny` Provider contract, and confirm `scope` (`context` vs `tenant` vs `global`) matches the source/destination VRF topology. Operational Risk: Binding `vzAny` as **Provider** of a management or monitoring contract unintentionally opens `EXTEPG-CORP-WAN` or external WAN subnets to inbound probing on those ports unless a separate L3Out VRF or explicit EPG binding is used.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: Query `moquery -c vzAny` and export `uni/tn-TEN-PRODUCTION/ctx-VRF-PROD/any` prior to modifying `vzRsAnyToCons`/`vzRsAnyToProv`. If a `vzAny` provider binding over-exposes an L3Out, immediately delete the `vzRsAnyToProv` MO and replace it with targeted `fvRsProv` bindings on internal server EPGs only.'
      }
    ],
    cliConfigs: [
      {
        title: 'Audit vzAny Bindings and Contract Scope Across Tenants on APIC (Simulated evidence)',
        label: 'Audit vzAny Bindings and Contract Scope Across Tenants on APIC (Simulated evidence)',
        platform: PLAT_APIC,
        code: `! # (Simulated evidence) Device tested: 0
! Check all contracts consumed or provided by vzAny in VRF-PROD
moquery -c vzRsAnyToCons -f 'vz.RsAnyToCons.dn*"VRF-PROD"'
moquery -c vzRsAnyToConsIf -f 'vz.RsAnyToConsIf.dn*"VRF-PROD"'
moquery -c vzRsAnyToProv -f 'vz.RsAnyToProv.dn*"VRF-PROD"'

! Verify Contract Scope values across TEN-PRODUCTION and TEN-SHARED
moquery -c vzBrCP -f 'vz.BrCP.dn*"TEN-"' | egrep "dn|scope"`
      },
      {
        title: 'Verify Wildcard vzAny TCAM Rules on Node 111 (Simulated evidence)',
        label: 'Verify Wildcard vzAny TCAM Rules on Node 111 (Simulated evidence)',
        platform: PLAT_LEAF,
        code: `! # (Simulated evidence) Device tested: 0
! Confirm vzAny consumer rule generates src=any (0) -> dst=16380 in VRF-PROD (scope 2818049)
show zoning-rule scope 2818049 | grep -E "16380|any"`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `moquery` confirms `VRF-PROD` `vzAny` consumes `CON-SHARED-DNS-AD-IF` (`vzRsAnyToConsIf`) with `vzRsAnyToProv` empty, and `CON-SHARED-DNS-AD` carries `scope: global`; `show zoning-rule scope 2818049` shows compact `src=any -> dst=16380` (`TCP/UDP 53`, `TCP/389/636`) rules without permitting arbitrary intra-VRF traffic.',
    comparisonTable: {
      title: 'ACI Contract Scope Levels (`vzBrCP.scope`)',
      headers: ['Scope Value', 'Permitted Communication Boundary', 'Route Leaking Needed?', 'EuroForge Example'],
      rows: [
        ['`application-profile`', 'Only EPGs within the same `fvAp`', 'No (same VRF)', 'Strict isolation inside `AP-ERP-3TIER` only'],
        ['`context` (Default)', 'Any EPGs inside the same `fvCtx` (VRF)', 'No (same VRF)', '`CON-WEB-TO-APP`, `CON-APP-TO-DB` in `VRF-PROD`'],
        ['`tenant`', 'Across different VRFs inside the same `fvTenant`', 'Yes (shared BD subnet)', 'Two VRFs inside one tenant'],
        ['`global`', 'Across different `fvTenant` and `fvCtx` boundaries', 'Yes (shared BD subnet + `vzCPIf`)', '`CON-SHARED-DNS-AD` (`TEN-SHARED` -> `TEN-PRODUCTION`)']
      ]
    },
    troubleshooting: [
      {
        symptom: 'A contract between two EPGs in different Application Profiles within VRF-PROD fails to program hardware zoning rules',
        causes: [
          'The contract `scope` was explicitly set to `application-profile` instead of `context` (VRF).',
          'Because the Consumer sits in `AP-INFRA-MGMT` and Provider sits in `AP-ERP-3TIER`, `application-profile` scope blocks resolution.'
        ],
        resolution: [
          'Check `moquery -c vzBrCP` and verify the `scope` attribute.',
          'Change `scope` from `application-profile` to `context` (or `tenant`/`global` if crossing VRFs) and confirm `show zoning-rule scope 2818049` populates.'
        ]
      },
      {
        symptom: 'External WAN hosts on EXTEPG-CORP-WAN unexpectedly gain SSH/SNMP reachability to internal VRF-PROD servers after adding vzAny monitoring',
        causes: [
          'An engineer bound `CON-MONITORING-SSH` as a **Provider** (`vzRsAnyToProv`) on `VRF-PROD` `vzAny`, forgetting that `vzAny` includes `EXTEPG-CORP-WAN` inside `VRF-PROD`.',
          'Consequently, `EXTEPG-CORP-WAN` inherited the provider/consumer relationship inadvertently if also paired broadly.'
        ],
        resolution: [
          'Audit `moquery -c vzRsAnyToProv` and remove `vzAny` as a Provider for management/monitoring contracts.',
          'Attach `CON-MONITORING-SSH` only as `fvRsProv` on targeted internal server EPGs, or place `L3OUT-WAN-BGP` in a dedicated transit VRF.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Scaling Shared DNS/AD via vzAny Consumer Binding & Validating Contract Scope',
      objectives: [
        'Observe TCAM rule compaction when `vzAny` consumes `CON-SHARED-DNS-AD` (`scope=global`) compared to per-EPG bindings.',
        'Demonstrate how setting `scope=application-profile` prevents cross-AP contract resolution.'
      ],
      steps: [
        'Inspect `CON-SHARED-DNS-AD` (`scope=global`) and `VRF-PROD/any` (`vzRsAnyToConsIf`) on `APIC-ALPHA-01`.',
        'Verify `show zoning-rule scope 2818049` on `Node 111` shows `any -> 16380` rules while `16386 -> 16388` remains denied.',
        'Test changing a non-prod contract scope from `context` to `application-profile` between two APs and observe the raised APIC fault / missing TCAM entry.'
      ]
    },
    interviewQA: [
      {
        q: 'Why is attaching a contract as **Consumer** on `vzAny` safe for zero-trust segmentation, whereas attaching it as **Provider** (or both) on `vzAny` is risky?',
        a: 'B1-B2: Using `vzAny` as Consumer only lets every EPG in the VRF talk to one specific shared server EPG, whereas making `vzAny` a Provider exposes every EPG—including L3Out External EPGs—to incoming traffic. Senior Detail: When `VRF-PROD/any` consumes `CON-SHARED-DNS-AD`, hardware TCAM adds `any -> 16380` (`UDP/TCP 53`), preserving deny-all between `EPG-WEB`, `EPG-APP`, and `EPG-DB`. Making `vzAny` a Provider allows the Consumer (or everyone, if `vzAny` is also Consumer) to reach every endpoint and `EXTEPG` in `VRF-PROD`. Follow-up: Does `vzAny` exclude L3Out `l3extInstP` objects? No—`vzAny` encompasses all EPGs and L3Out External EPGs inside that VRF.',
        difficulty: 'Senior'
      },
      {
        q: 'What happens if an ACI contract has `scope=context` while Consumer and Provider reside in `VRF-DEV` and `VRF-SHARED`?',
        a: 'B1-B2: The contract fails to deploy across the VRFs because `context` scope restricts enforcement to a single VRF. Senior Detail: Inter-VRF communication inside the same tenant requires at least `scope=tenant`, and cross-tenant communication (`TEN-DEVELOPMENT` -> `TEN-SHARED`) requires `scope=global` plus Contract Export / `vzCPIf` and bidirectional route leaking. Follow-up: What `pcTag` change happens when an EPG provides a `global` contract? APIC allocates it a globally unique `pcTag` from `16–16383`.',
        difficulty: 'Intermediate'
      },
      {
        q: 'How does `vzAny` improve leaf hardware TCAM efficiency in large EuroForge VRFs with 100+ EPGs?',
        a: 'B1-B2: It collapses 100 individual per-EPG rules into a single wildcard rule (`src=any`) per filter entry. Senior Detail: Without `vzAny`, 100 EPGs consuming 4 DNS/AD filter entries (`UDP/53`, `TCP/53`, `TCP/389`, `TCP/636`) consume 400 forward + 400 reverse = 800 TCAM entries per leaf. Binding `vzAny` as Consumer compiles the entire VRF into 4 forward + 4 reverse = 8 TCAM entries regardless of EPG growth. Follow-up: Can `vzTaboo` still override a `vzAny` Consumer? Yes—Taboo rules sit at higher TCAM priority.',
        difficulty: 'Senior'
      },
      {
        q: 'In a multi-L3Out topology inside `VRF-PROD`, what security regression occurs if an engineer attaches a broad management contract to `vzAny` as Provider?',
        a: 'B1-B2: Because `vzAny` includes every L3Out External EPG (`EXTEPG-CORP-WAN`) in `VRF-PROD`, making `vzAny` a Provider exposes external WAN subnets to inbound management connections or pairs external endpoints into the contract unintentionally. Senior Detail: `vzAny` represents all `fvAEPg` and `l3extInstP` objects inside `VRF-PROD`. Binding `CON-BASTION-MGMT` (`TCP/22, 443`) as `vzRsAnyToProv` allows `EPG-BASTION` (or any consumer of that contract) to reach every server EPG *and* external prefixes matched by `EXTEPG-CORP-WAN`, and if combined with a broad consumer, exposes internal servers back toward the WAN. Always bind Provider contracts explicitly to server EPGs—or isolate L3Outs in a dedicated transit VRF. Follow-up: How do you audit `vzAny` exposure across all VRFs? Query `moquery -c vzRsAnyToProv` in CI/CD.',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Cisco APIC Security Configuration Guide, Release 6.0(x)', url: REFS.apicSecurity60 },
      { label: 'Cisco ACI Design Guide White Paper', url: REFS.aciDesignWp }
    ]
  });

  // =========================================================================
  // 7. aci5d3-con-shared-services-inter-vrf
  // =========================================================================
  addTopic(cisco, CAT, SUB_CON, {
    id: 'aci5d3-con-shared-services-inter-vrf',
    title: 'Inter-VRF & Shared Services Contracts (Global Scope, CON-SHARED-DNS-AD, Subnet Leak Rules & Provider Route Reachability)',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Engineer complete inter-VRF and cross-tenant shared services between TEN-SHARED (VRF-SHARED) and TEN-PRODUCTION/TEN-DEVELOPMENT, proving why global contracts fail without bidirectional subnet leaking.',
    tags: ['Shared Services', 'Inter-VRF', 'Route Leaking', 'Global Scope', 'vzCPIf', 'shared flag'],
    overview: 'In Cisco ACI, **policy (`vzBrCP`) and routing (`fvSubnet` / VRF RIB) are coupled for inter-VRF communication**. Allowing `EPG-WEB` (`TEN-PRODUCTION / VRF-PROD`) or `EPG-DEV-APP` (`TEN-DEVELOPMENT / VRF-DEV`) to reach `EPG-SHARED-DNS-AD` (`TEN-SHARED / VRF-SHARED`, `10.90.0.53` / `.88`) requires **both** a `global`-scoped exported contract (`CON-SHARED-DNS-AD`) **and** explicit **route leaking** via subnet `Scope` flags (`Shared between VRFs`). Even if `show zoning-rule` displays `permit` entries in `VRF-PROD` and `VRF-SHARED`, packets still drop if either the **Provider subnet** (`10.90.0.1/24` on `BD-SHARED-DNS-AD`) or the **Consumer subnet** (`10.101.1.1/24` on `BD-WEB-101` / `10.201.1.1/24` on `BD-DEV-201`) lacks the `shared` flag!',
    keyConcepts: [
      { term: 'Four Mandatory Building Blocks for Inter-Tenant Shared Services', detail: '1) **Global Contract (`CON-SHARED-DNS-AD`)** with `scope: global` exported from `TEN-SHARED` to `TEN-PRODUCTION`/`TEN-DEVELOPMENT` as a Contract Interface (`vzCPIf`). 2) **Provider Subnet (`fvSubnet`)** on `BD-SHARED-DNS-AD` (`10.90.0.1/24`) marked **`Shared between VRFs`** (`scope: shared,public`). 3) **Consumer Subnet (`fvSubnet`)**—either under `BD-WEB-101` or specifically under **`EPG-WEB` (`fvSubnet` under EPG)**—marked **`Shared between VRFs`** so `VRF-SHARED` receives the return route! 4) **Consumer/Provider Binding** (`fvRsConsIf` on consumer EPG/`vzAny` and `fvRsProv` on `EPG-SHARED-DNS-AD`).' },
      { term: 'Why Consumer Subnets Must Also Be Marked `shared` (Return Route Leak)', detail: 'Marking `10.90.0.1/24` as `shared` leaks `10.90.0.0/24` into `VRF-PROD` so `EPG-WEB` can route forward packets toward DNS/AD. However, `VRF-SHARED` has **no route back** to `10.101.1.0/24` unless `10.101.1.1/24` (`BD-WEB-101` or an EPG subnet under `EPG-WEB`) also enables `scope: shared`—causing classic silent asymmetric drops at `VRF-SHARED` lookup!' },
      { term: 'Provider-Side Subnet Under BD vs Consumer-Side Subnet Under EPG (`fvSubnet`)', detail: 'Best practice places the shared **Provider subnet** on the Bridge Domain (`BD-SHARED-DNS-AD` `10.90.0.1/24` `shared,public`) and places **Consumer shared subnets** either on `BD-WEB-101` or granularly as an EPG-level `fvSubnet` (`10.101.1.1/24` `shared`) when a BD houses multiple EPGs and only one EPG should leak into `VRF-SHARED` (and note: EPG subnets require `no-default-svi-gateway` if the gateway already lives on the BD, or the BD subnet itself carries `shared`).' },
      { term: 'Global `pcTag` Assignment & VRF Route-Leaking Limits (`vzAny` Warning)', detail: 'Because `EPG-SHARED-DNS-AD` provides a `global` contract, APIC allocates it a global `pcTag` (`16380` in `16–16383`) programmed into **both** `VRF-PROD` (`2818049`) and `VRF-SHARED` zoning tables. Note a critical limitation: **`vzAny` cannot automatically leak Bridge Domain subnets**—even if `VRF-PROD/any` consumes `CON-SHARED-DNS-AD-IF`, each consumer BD/EPG subnet requiring return reachability must still carry the `shared` scope flag (and consumer `fvSubnet`s cannot overlap across VRFs sharing `VRF-SHARED`!).' }
    ],
    architectureDetails: [
      {
        term: 'Inter-Tenant Shared Services Control & Data Plane Architecture (EuroForge)',
        title: 'Inter-Tenant Shared Services Control & Data Plane Architecture (EuroForge)',
        detail: 'Route Leaking + Global Contract Resolution (`TEN-PRODUCTION` <-> `TEN-SHARED`):\n```\n[TEN-PRODUCTION / VRF-PROD (VNID 2818049)]          [TEN-SHARED / VRF-SHARED (VNID 2949120)]\nBD-WEB-101: 10.101.1.1/24 (scope: public,shared)     BD-SHARED-DNS-AD: 10.90.0.1/24 (scope: public,shared)\nEPG-WEB (pcTag 16386)                                EPG-SHARED-DNS-AD (Global pcTag 16380)\n  | fvRsConsIf: CON-SHARED-DNS-AD-IF                   | fvRsProv: CON-SHARED-DNS-AD (scope=global)\n  |                                                    |\n  +--> RIB VRF-PROD learns 10.90.0.0/24 (leaked) <-----+ (via MP-BGP / PolicyElem route leak)\n  +<-- RIB VRF-SHARED learns 10.101.1.0/24 (leaked) <--+ (ONLY if 10.101.1.1/24 has "shared" flag!)\n```'
      },
      {
        term: 'Non-Overlapping IP Constraint Across Shared Consumers',
        title: 'Non-Overlapping IP Constraint Across Shared Consumers',
        detail: 'Because `VRF-SHARED` imports leaked prefixes from both `TEN-PRODUCTION` (`10.101.1.0/24`) and `TEN-DEVELOPMENT` (`10.201.1.0/24`) into a single `VRF-SHARED` routing table, **consumer subnets leaking into the same shared VRF must not overlap**. Overlapping sandbox subnets in `VRF-DEV` must either NAT behind `FW-ALPHA-HA` or remain isolated.'
      },
      {
        term: 'Precondition & Operational Risk Warning',
        title: 'Precondition & Operational Risk Warning',
        detail: 'Preconditions: Verify non-overlapping consumer CIDRs (`10.101.1.0/24` vs `10.201.1.0/24`), confirm `CON-SHARED-DNS-AD` `scope="global"`, and confirm `shared` subnet scope on **both** `BD-SHARED-DNS-AD` and consumer BD/EPG subnets before cutover. Operational Risk: Adding `shared` to a consumer subnet (`10.101.1.1/24`) without understanding which VRFs already consume contracts from that BD/EPG can leak production prefixes into unintended VRFs.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: Capture `show ip route vrf TEN-SHARED:VRF-SHARED` and `TEN-PRODUCTION:VRF-PROD` baselines before toggling `fvSubnet.scope`. If unintended route leaking occurs across VRFs, remove the `shared` flag from the affected `fvSubnet` (or detach `fvRsConsIf`) and confirm the leaked prefix disappears from `show ip route vrf` immediately.'
      }
    ],
    cliConfigs: [
      {
        title: 'Verify Global Contract Export, Subnet Shared Scope & Leaked Routes (Simulated evidence)',
        label: 'Verify Global Contract Export, Subnet Shared Scope & Leaked Routes (Simulated evidence)',
        platform: PLAT_APIC,
        code: `! # (Simulated evidence) Device tested: 0
! 1. Verify CON-SHARED-DNS-AD scope is global and exported as vzCPIf
moquery -c vzBrCP -f 'vz.BrCP.name=="CON-SHARED-DNS-AD"' | egrep "dn|scope"
moquery -c vzCPIf -f 'vz.CPIf.name*"SHARED-DNS"'

! 2. Verify BOTH Provider and Consumer subnets have "shared" in scope!
moquery -c fvSubnet -f 'fv.Subnet.dn*"BD-SHARED-DNS-AD"' | egrep "dn|ip|scope"
moquery -c fvSubnet -f 'fv.Subnet.dn*"BD-WEB-101"' | egrep "dn|ip|scope"`
      },
      {
        title: 'Inspect Leaked Routes and Inter-VRF Zoning Rules on Node 111 (Simulated evidence)',
        label: 'Inspect Leaked Routes and Inter-VRF Zoning Rules on Node 111 (Simulated evidence)',
        platform: PLAT_LEAF,
        code: `! # (Simulated evidence) Device tested: 0
! Confirm VRF-PROD learns 10.90.0.0/24 and VRF-SHARED learns 10.101.1.0/24
show ip route 10.90.0.0/24 vrf TEN-PRODUCTION:VRF-PROD
show ip route 10.101.1.0/24 vrf TEN-SHARED:VRF-SHARED

! Confirm global pcTag 16380 zoning-rules exist in VRF-PROD scope 2818049
show zoning-rule scope 2818049 | grep 16380`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `moquery` shows `CON-SHARED-DNS-AD` (`scope: global`), `vzCPIf`, and `scope: shared` on both `10.90.0.1/24` and `10.101.1.1/24`; `Node 111` routing tables confirm leaked routes in both `VRF-PROD` and `VRF-SHARED` alongside `16380` TCAM `permit` rules.',
    comparisonTable: {
      title: 'Inter-VRF Shared Services Dependency Checklist',
      headers: ['Component', 'Missing Configuration Symptom', 'Verification Command'],
      rows: [
        ['Contract `scope=global`', 'No `zoning-rule` programmed in consumer VRF', '`moquery -c vzBrCP` (`scope`)'],
        ['Exported `vzCPIf` + `fvRsConsIf`', 'Consumer tenant cannot see `TEN-SHARED` contract', '`moquery -c vzCPIf` / `fvRsConsIf`'],
        ['Provider `fvSubnet` `scope=shared`', 'Consumer VRF has no route to `10.90.0.0/24`', '`show ip route 10.90.0.0/24 vrf TEN-PRODUCTION:VRF-PROD`'],
        ['Consumer `fvSubnet` `scope=shared`', 'Packets reach DNS/AD, return packets drop at `VRF-SHARED`', '`show ip route 10.101.1.0/24 vrf TEN-SHARED:VRF-SHARED`']
      ]
    },
    troubleshooting: [
      {
        symptom: 'EPG-DEV-APP (10.201.1.20) sends DNS UDP/53 to 10.90.0.53 and packets arrive at DNS server, but EPG-DEV-APP never receives replies',
        causes: [
          'Provider subnet `10.90.0.1/24` (`BD-SHARED-DNS-AD`) is marked `shared`, so `VRF-DEV` has a route to `10.90.0.0/24` and forward traffic succeeds.',
          'Consumer subnet `10.201.1.1/24` (`BD-DEV-201`) lacks the `shared` flag, leaving `VRF-SHARED` without a return route to `10.201.1.0/24`.'
        ],
        resolution: [
          'Run `show ip route 10.201.1.0/24 vrf TEN-SHARED:VRF-SHARED` on the leaf hosting `EPG-SHARED-DNS-AD`—observe missing prefix.',
          'Add `shared` to `scope` on `10.201.1.1/24` (`BD-DEV-201` or `EPG-DEV-APP` `fvSubnet`) and confirm `10.201.1.0/24` appears in `VRF-SHARED`.'
        ]
      },
      {
        symptom: 'show zoning-rule in VRF-PROD shows zero rules for EPG-SHARED-DNS-AD despite CON-SHARED-DNS-AD being attached',
        causes: [
          '`CON-SHARED-DNS-AD` was created with `scope=context` or `scope=tenant` instead of `scope=global`.',
          'Or `BD-SHARED-DNS-AD` / `EPG-SHARED-DNS-AD` lacks an explicit `fvSubnet` or `BD` `shared` leak triggering VRF prefix/policy synchronization.'
        ],
        resolution: [
          'Verify `moquery -c vzBrCP` confirms `scope: global` and `moquery -c fvRsConsIf` links to the exported `vzCPIf`.',
          'Ensure `CON-SHARED-DNS-AD` has `scope: global` and both Provider and Consumer subnets have `shared` enabled.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Engineering Inter-Tenant Shared DNS/AD Services Between TEN-SHARED & TEN-PRODUCTION',
      objectives: [
        'Configure `CON-SHARED-DNS-AD` (`scope=global`) export via `vzCPIf` and `fvRsConsIf`.',
        'Prove the asymmetric failure when Provider `shared` is enabled without Consumer `shared` subnet scope.'
      ],
      steps: [
        'Export `CON-SHARED-DNS-AD` (`scope=global`) from `TEN-SHARED` to `TEN-PRODUCTION` and attach via `fvRsConsIf` on `EPG-WEB` (or `VRF-PROD/any`).',
        'Verify `10.90.0.1/24` has `scope: shared,public` and temporarily leave `10.101.1.1/24` as `public` only; observe `10.101.1.0/24` missing in `show ip route vrf TEN-SHARED:VRF-SHARED`.',
        'Enable `shared` on `10.101.1.1/24` and confirm bidirectional route leaking plus global `pcTag 16380` `zoning-rule` programming.'
      ]
    },
    interviewQA: [
      {
        q: 'In Cisco ACI inter-VRF shared services, why is marking `scope=shared` only on the Provider Bridge Domain subnet insufficient?',
        a: 'B1-B2: Marking only the Provider subnet as `shared` leaks the server route into the consumer VRF, but the provider VRF still has no route back to the consumer subnet. Senior Detail: In EuroForge, `BD-SHARED-DNS-AD` (`10.90.0.1/24`, `shared`) lets `VRF-PROD` forward DNS queries to `10.90.0.53`, yet `VRF-SHARED` drops DNS responses unless `10.101.1.1/24` (`BD-WEB-101` or `EPG-WEB` `fvSubnet`) is also marked `shared` to leak `10.101.1.0/24` into `VRF-SHARED`. Follow-up: What happens if `EPG-WEB` and `EPG-APP` share a BD and only `EPG-WEB` needs shared DNS? Put the `shared` `fvSubnet` directly under `EPG-WEB` (or leak carefully per EPG).',
        difficulty: 'Senior'
      },
      {
        q: 'Why does ACI require `Contract Scope = Global` plus `Contract Interface (vzCPIf)` for `TEN-SHARED` -> `TEN-PRODUCTION`, whereas `scope = Tenant` works inside one tenant?',
        a: 'B1-B2: `Tenant` scope stops at the tenant boundary, whereas `Global` scope allows a contract exported via `vzCPIf` to be consumed across different tenants. Senior Detail: Even within one tenant across two VRFs (`scope=tenant`), you still need bidirectional `shared` subnet leaking; crossing from `TEN-SHARED` into `TEN-PRODUCTION` adds the MIT tenant boundary, which is bridged cleanly by exporting `CON-SHARED-DNS-AD` as a `vzCPIf` in `TEN-PRODUCTION` and assigning `EPG-SHARED-DNS-AD` a global `pcTag` (`16380`). Follow-up: What if `TEN-SHARED` resources sit in `tenant common` instead? Contracts in `common` are directly visible to all tenants without manual export, though `scope=global` and `shared` subnets are still required across VRFs.',
        difficulty: 'Intermediate'
      },
      {
        q: 'If `VRF-PROD` `vzAny` consumes `CON-SHARED-DNS-AD-IF`, does `vzAny` automatically leak all `VRF-PROD` subnets into `VRF-SHARED`?',
        a: 'B1-B2: No—`vzAny` only aggregates contract policy bindings, not routing; each consumer subnet in `VRF-PROD` must still explicitly enable `shared` scope to leak routes into `VRF-SHARED`. Senior Detail: Policy and routing remain separate checks: `vzAny` generates the `any -> 16380` TCAM rule in `VRF-PROD` and `VRF-SHARED`, while `fvSubnet` `scope: shared` controls MP-BGP/policyelem route distribution between VRFs—preventing accidental leaking of private/overlapping subnets. Follow-up: Which subnets should never be leaked into `VRF-SHARED`? Overlapping lab/RFC 1918 subnets that collide with another consumer VRF.',
        difficulty: 'Senior'
      },
      {
        q: 'What happens in the control plane if `TEN-PRODUCTION` and `TEN-DEVELOPMENT` both leak overlapping `10.200.0.0/24` subnets into `VRF-SHARED`?',
        a: 'B1-B2: APIC raises route-leaking/prefix-collision faults (`F1374` / overlapping subnet fault) or rejects deterministic return routing in `VRF-SHARED`, causing asymmetric blackholing for shared DNS/AD replies. Senior Detail: Inside `VRF-SHARED`, there is only one L3 RIB (`show ip route vrf TEN-SHARED:VRF-SHARED`). Two distinct VRFs leaking identical `10.200.0.0/24` prefixes cannot coexist cleanly in the same shared RIB; return packets from `10.90.0.53` will route deterministically to only one (or fail validation), breaking the other tenant. Enforce strict IPAM uniqueness across any VRF sharing `VRF-SHARED`, or place NAT on `FW-ALPHA-HA` in front of overlapping dev sandboxes. Follow-up: Can two non-leaking VRFs reuse `10.200.0.0/24` safely? Yes—provided neither leaks it into a common VRF.',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Cisco APIC Layer 3 Networking Configuration Guide, Release 6.0(x)', url: REFS.apicL3Config60 },
      { label: 'Cisco APIC Security Configuration Guide, Release 6.0(x)', url: REFS.apicSecurity60 }
    ]
  });

  // =========================================================================
  // 8. aci5d3-con-contract-inheritance-and-taboo
  // =========================================================================
  addTopic(cisco, CAT, SUB_CON, {
    id: 'aci5d3-con-contract-inheritance-and-taboo',
    title: 'Contract Inheritance (Master EPG / vzRsSecInherited), Priority Overrides & Taboo Contracts (vzTaboo) Limitations',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Evaluate EPG Contract Inheritance (fvRsSecInherited), QoS/Subject priority ordering, and Taboo explicit-deny contracts (vzTaboo)—including the critical Taboo provider-side-only and filter limitation traps.',
    tags: ['Contract Inheritance', 'fvRsSecInherited', 'vzTaboo', 'Priority', 'Explicit Deny'],
    overview: 'To reduce repetitive contract attachments across homogeneous server tiers and enforce defensive explicit-deny overrides, Cisco ACI provides **EPG Contract Inheritance (`fvRsSecInherited`)**, **Subject Priority (`prio`)**, and **Taboo Contracts (`vzTaboo`)**. Inheritance lets a child EPG automatically inherit all Consumer, Provider, and Taboo relationships from a **Master EPG** (`fvRsSecInherited`). **Taboo Contracts (`vzTaboo`)** install high-priority hardware **`deny`** TCAM rules to carve out dangerous ports from overly permissive contracts—but carry strict architectural constraints that routinely trip up engineers during audits.',
    keyConcepts: [
      { term: 'EPG Contract Inheritance (`fvRsSecInherited` / Master EPG)', detail: 'By pointing `EPG-ERP-MFG` (`fvRsSecInherited`) to a template/master EPG such as `EPG-BASE-LINUX` inside the same Tenant (across any AP/VRF if scope allows), `EPG-ERP-MFG` inherits all `fvRsProv`, `fvRsCons`, `fvRsConsIf`, and `fvRsProtBy` (`vzTaboo`) contracts of the master EPG without duplicating bindings. Inherited rules allocate TCAM entries using the child EPG’s own `pcTag` (`16389`).' },
      { term: 'Taboo Contract (`vzTaboo`) Mechanics & Priority Override', detail: 'In a whitelist fabric, explicit `deny` rules are only needed to block specific ports inside a broader `permit` contract (e.g., `CON-APP-MGMT` permits `TCP/8000–8999`, while `TABOO-DENY-8080` blocks `TCP/8080`). Attached via `fvRsProtBy` ("Protected By"), a `vzTaboo` compiles into TCAM **`deny`** entries at higher priority (`prio` / Taboo tier) than standard `permit` contracts.' },
      { term: 'Critical `vzTaboo` Limitation #1: Provider-Side / Source-Agnostic Only!', detail: 'A `vzTaboo` contract binds to a **single protected EPG** (`fvRsProtBy`)—it does **not** have a Consumer vs Provider pair! Therefore, `vzTaboo` blocks matching ports **from ALL sources (`src=any`, `dst=protected-EPG`)** (and reverse `src=protected-EPG -> dst=any` depending on subject flags). You **cannot** say "deny `TCP/8080` from `EPG-DEV-APP` only while permitting `TCP/8080` from `EPG-WEB`" using `vzTaboo`!' },
      { term: 'Critical `vzTaboo` Limitation #2: Cannot Bypass TCAM Without Caution & Priority Rules', detail: 'Standard contract subjects support priority tiers (`level1` highest, `level2`, `level3`, `default_level`), plus `vzTaboo` sits above standard contracts so explicit denies override standard permits. However, `vzTaboo` does not allow per-source exceptions, cannot redirect to a PBR Service Graph, and does not override intra-EPG (`sclass == dclass`) un-isolated traffic!' }
    ],
    architectureDetails: [
      {
        term: 'TCAM Priority Evaluation: Taboo Explicit Deny vs Standard Permit vs Implicit Deny',
        title: 'TCAM Priority Evaluation: Taboo Explicit Deny vs Standard Permit vs Implicit Deny',
        detail: 'Hardware Zoning-Rule Precedence Inside `VRF-PROD` (`scope 2818049`):\n```\n[HIGHEST TCAM PRIORITY]  1. Taboo Explicit Deny (vzTaboo via fvRsProtBy)\n                            e.g. src=any -> dst=16387 (EPG-APP) TCP dPort=8080 -> DENY\n                         2. Standard Contract Subject Permits (level1 > level2 > level3 > default)\n                            e.g. src=16386 (EPG-WEB) -> dst=16387 (EPG-APP) TCP 8443 -> PERMIT\n                            e.g. src=16386 (EPG-WEB) -> dst=16387 (EPG-APP) TCP 8000-8999 -> PERMIT (8080 still DENIED by #1!)\n                         3. Preferred Group Permit (Included <-> Included)\n[LOWEST TCAM PRIORITY]   4. VRF Enforced Implicit Deny (any -> any -> DENY)\n```'
      },
      {
        term: 'Inheritance Blast-Radius & Cross-VRF Caveat',
        title: 'Inheritance Blast-Radius & Cross-VRF Caveat',
        detail: 'When `EPG-BASE-LINUX` acts as Master EPG for 20 child EPGs via `fvRsSecInherited`, adding or removing a contract on `EPG-BASE-LINUX` immediately updates all 20 child EPGs in leaf TCAM. Furthermore, if child EPGs span different VRFs, any `context`-scoped contract on the Master EPG resolves strictly inside each child’s local VRF (`vzAny` or local provider permitting).'
      },
      {
        term: 'Precondition & Operational Risk Warning',
        title: 'Precondition & Operational Risk Warning',
        detail: 'Preconditions: Query all `fvRsSecInherited` dependents before modifying a Master EPG, and verify whether a `vzTaboo` will accidentally block legitimate health-check/monitoring consumers on that port. Operational Risk: Attaching `vzTaboo` (`TCP/8080 deny`) to `EPG-APP` (`fvRsProtBy`) blocks `TCP/8080` from **every** consumer (including `EPG-BASTION` and `EPG-MONITORING`), not just `EPG-WEB`.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: Capture `moquery -c fvRsSecInherited` and `moquery -c fvRsProtBy` prior to rollout. If `vzTaboo` drops an unintended consumer on `EPG-APP`, remove `fvRsProtBy` from `EPG-APP` and instead narrow the permissive contract’s `vzFilter` port range (for example, split `8000-8999` into `8000-8079` and `8081-8999` for untrusted consumers) so `EPG-BASTION` keeps access.'
      }
    ],
    cliConfigs: [
      {
        title: 'Inspect Contract Inheritance (fvRsSecInherited) and Taboo (vzTaboo / fvRsProtBy) on APIC (Simulated evidence)',
        label: 'Inspect Contract Inheritance (fvRsSecInherited) and Taboo (vzTaboo / fvRsProtBy) on APIC (Simulated evidence)',
        platform: PLAT_APIC,
        code: `! # (Simulated evidence) Device tested: 0
! Verify Master EPG inheritance links in TEN-PRODUCTION
moquery -c fvRsSecInherited -f 'fv.RsSecInherited.dn*"TEN-PRODUCTION"'

! Inspect Taboo contracts and EPGs protected by vzTaboo (fvRsProtBy)
moquery -c vzTaboo -f 'vz.Taboo.dn*"TEN-PRODUCTION"'
moquery -c fvRsProtBy -f 'fv.RsProtBy.dn*"TEN-PRODUCTION"'`
      },
      {
        title: 'Verify Taboo Deny Precedence Over Permit Rules in Leaf TCAM on Node 111 (Simulated evidence)',
        label: 'Verify Taboo Deny Precedence Over Permit Rules in Leaf TCAM on Node 111 (Simulated evidence)',
        platform: PLAT_LEAF,
        code: `! # (Simulated evidence) Device tested: 0
! Inspect rule priority and action for EPG-APP (16387) protected by TABOO-DENY-8080
show zoning-rule scope 2818049 | grep -E "16387|deny|taboo"

! Sample output excerpt:
! Rule 4150 | SrcEPG: any   | DstEPG: 16387 | Filter: 44 (tcp/8080) | Action: deny   | Prio: taboo
! Rule 4201 | SrcEPG: 16386 | DstEPG: 16387 | Filter: 12 (tcp/8443) | Action: permit | Prio: grp_src_dst`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `moquery` confirms `fvRsSecInherited` and `TABOO-DENY-8080` (`fvRsProtBy` on `EPG-APP`); `show zoning-rule scope 2818049` on `Node 111` proves `Rule 4150` (`any -> 16387`, `tcp/8080`, `action: deny`) sits at higher TCAM priority than `Rule 4201` (`permit`).',
    comparisonTable: {
      title: 'ACI Contract Inheritance vs Taboo Contract vs Narrow Whitelist Filter',
      headers: ['Mechanism', 'Primary Purpose', 'Granularity / Source Control', 'Key Limitation'],
      rows: [
        ['Contract Inheritance (`fvRsSecInherited`)', 'Reuse baseline contracts from Master EPG', 'Inherits all Cons/Prov/Taboo identically', 'Edits on Master EPG hit all child EPGs at once'],
        ['Taboo Contract (`vzTaboo`)', 'Explicit `deny` override above `permit` rules', 'Protected EPG (`dst`) only — `src` is always `any`', 'Cannot permit one source while denying another on same port'],
        ['Narrow `vzFilter` + `vzEntry`', 'Strict least-privilege port whitelisting', 'Full `(Consumer, Provider, Port)` control', 'Requires disciplined filter design rather than broad ranges']
      ]
    },
    troubleshooting: [
      {
        symptom: 'EPG-BASTION (16392) loses TCP/8080 admin console access to EPG-APP (16387) immediately after TABOO-DENY-8080 is added to block EPG-WEB',
        causes: [
          '`vzTaboo` (`fvRsProtBy` on `EPG-APP`) programs a source-wildcard rule (`src=any -> dst=16387 TCP/8080 deny`).',
          'Because `vzTaboo` outranks `CON-BASTION-MGMT` in leaf TCAM, `EPG-BASTION` is blocked along with `EPG-WEB`.'
        ],
        resolution: [
          'Verify `Rule 4150` (`SrcEPG: any -> DstEPG: 16387 deny`) via `show zoning-rule scope 2818049`.',
          'Remove `TABOO-DENY-8080` from `EPG-APP` and tighten `CON-WEB-TO-APP` filters to permit strictly `TCP/8443` while keeping `TCP/8080` solely inside `CON-BASTION-MGMT`.'
        ]
      },
      {
        symptom: 'A newly onboarded child EPG configured with fvRsSecInherited stops inheriting contracts when the Master EPG is deleted or moved to another Tenant',
        causes: [
          '`fvRsSecInherited` resolves strictly via target DN (`tDn`) inside the same `fvTenant`.',
          'Deleting or renaming the Master EPG raises APIC fault `F0467` (`missing-target`) and drops inherited TCAM rules.'
        ],
        resolution: [
          'Inspect `moquery -c fvRsSecInherited` and check `state` (`formed` vs `missing-target`).',
          'Keep Master template EPGs in a locked, non-workload Application Profile (`AP-TEMPLATES`) within the same tenant with strict RBAC protection.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Testing Taboo Explicit-Deny Precedence & Master EPG Inheritance',
      objectives: [
        'Attach `TABOO-DENY-8080` to `EPG-APP` (`fvRsProtBy`) and verify TCAM precedence over a broad permit contract.',
        'Bind a child EPG to a Master EPG via `fvRsSecInherited` and observe inherited `zoning-rule` generation.'
      ],
      steps: [
        'Configure a test Master EPG (`EPG-BASE-LINUX`) consuming `CON-SHARED-DNS-AD-IF` and link a child EPG via `fvRsSecInherited`.',
        'Attach a broad test permit (`TCP/8000-8999`) to `EPG-APP`, then bind `TABOO-DENY-8080` (`vzTaboo`) via `fvRsProtBy`.',
        'Run `show zoning-rule scope 2818049` on `Node 111` and observe `any -> 16387` (`tcp/8080 deny`) prioritized above `permit` rules.'
      ]
    },
    interviewQA: [
      {
        q: 'Why can a `vzTaboo` contract NOT be used to block `TCP/8080` from `EPG-WEB` while still permitting `TCP/8080` from `EPG-BASTION` to `EPG-APP`?',
        a: 'B1-B2: Because `vzTaboo` attaches only to the target EPG (`fvRsProtBy`) with no source selector—it blocks that port from *all* sources (`any`). Senior Detail: In leaf hardware TCAM, `vzTaboo` generates `src=any -> dst=16387 TCP/8080 deny` at higher priority than standard contract permits. Therefore, `EPG-BASTION` hits the Taboo deny before `CON-BASTION-MGMT` is ever evaluated. Follow-up: What is the right ACI design instead of `vzTaboo`? Author narrow whitelist contracts (`CON-WEB-TO-APP` permits `8443` only; `CON-BASTION-MGMT` permits `8080` only) and avoid broad `8000–8999` permits.',
        difficulty: 'Senior'
      },
      {
        q: 'Does a `vzTaboo` contract block peer-to-peer traffic inside the same EPG (`sclass == dclass`)?',
        a: 'B1-B2: No—intra-EPG traffic inside a standard un-isolated EPG bypasses inter-EPG zoning enforcement unless Intra-EPG Isolation is enabled. Senior Detail: Taboo contracts enforce on inter-EPG flows (even inside `Unenforced` VRFs or `Preferred Groups`), whereas two servers in `EPG-APP` (`16387 -> 16387`) communicate freely by default. To restrict intra-EPG lateral movement on `TCP/8080`, use `Intra-EPG Isolation` (`pcEnfPref: isolated`), `uSeg EPG`, or `ESG`. Follow-up: Does Taboo still override `Preferred Group`? Yes—Taboo sits above `Preferred Group` in TCAM.',
        difficulty: 'Senior'
      },
      {
        q: 'What operational risk should teams guard against when using `fvRsSecInherited` (Master EPG Contract Inheritance) in production?',
        a: 'B1-B2: Any edit to the Master EPG instantly propagates to every inheriting child EPG, creating a large shared blast radius. Senior Detail: If 30 production EPGs inherit from `EPG-BASE-LINUX` and someone removes a monitoring contract or deletes `EPG-BASE-LINUX`, all 30 EPGs lose TCAM rules simultaneously (or hit `F0467` faults). Always place Master EPGs in a dedicated `AP-TEMPLATES` profile, restrict write RBAC, and audit `fvRsSecInherited` dependents before changes. Follow-up: Can an EPG inherit from an EPG in another tenant? No—`fvRsSecInherited` targets an EPG within the same `fvTenant`.',
        difficulty: 'Intermediate'
      },
      {
        q: 'How do you safely refactor a Master EPG (`fvRsSecInherited`) shared by 25 production EPGs without causing fabric-wide contract churn?',
        a: 'B1-B2: Clone the current Master EPG bindings onto a new template EPG (or apply direct contracts on the child EPGs first) before detaching `fvRsSecInherited` so TCAM `permit` entries overlap without disrupting active flows. Senior Detail: Removing `fvRsSecInherited` before staging direct `fvRsCons`/`fvRsProv` or a replacement Master EPG strips inherited TCAM rules immediately across all 25 child `pcTag`s. By staging the replacement contract bindings first (`show zoning-rule` confirms duplicate/overlapping rule IDs), then deleting `fvRsSecInherited` child by child in controlled waves, engineers refactor policy safely during live operations. Follow-up: Does `fvRsSecInherited` save leaf TCAM? No—each child EPG still programs TCAM rules under its own `pcTag`; it saves APIC configuration repetition only.',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Cisco APIC Security Configuration Guide, Release 6.0(x)', url: REFS.apicSecurity60 },
      { label: 'Cisco APIC Fundamentals Configuration Guide, Release 6.0(x)', url: REFS.apicFundamentals60 }
    ]
  });

  // =========================================================================
  // 9. aci5d3-con-microsegmentation-useg-and-esg
  // =========================================================================
  addTopic(cisco, CAT, SUB_CON, {
    id: 'aci5d3-con-microsegmentation-useg-and-esg',
    title: 'Intra-EPG Microsegmentation (uSeg EPG Attributes: IP, MAC, VMware VM Name/Tag) & ESG Contracts/Tag Selectors',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Contrast uSeg EPG attribute-based intra-BD microsegmentation against modern Endpoint Security Groups (ESGs) in APIC 6.0(x), including IP/MAC/VMware tag selectors and VMM/hardware caveats.',
    tags: ['uSeg EPG', 'ESG', 'Microsegmentation', 'VMware Attributes', 'Tag Selector', 'Security'],
    overview: 'Traditional EPGs assign security identity (`pcTag`) strictly by physical/VMM port + VLAN encapsulation (`vlan-101` -> `EPG-WEB`). When workloads sharing the same Bridge Domain subnet (`10.103.1.0/24` or `10.102.1.0/24`) need finer-grained segmentation without re-IPing or creating dozens of new VLANs, Cisco ACI provides two mechanisms: **Microsegmented (`uSeg`) EPGs** (`fvAEPg` with `isAttrBasedEPg: yes`) and **Endpoint Security Groups (`ESG`, `fvESg`)** introduced in APIC `5.0+` / `6.0(x)`. While `uSeg EPGs` pull matching endpoints out of a base EPG within the **same Bridge Domain** using IP, MAC, or VMware attributes, **ESGs decouple security (`pcTag`) from the Bridge Domain entirely**—grouping endpoints across multiple BDs inside the same VRF via IP subnet, MAC, or policy tag selectors.',
    keyConcepts: [
      { term: 'uSeg EPG Attribute Matching (IP, MAC, VMware VM Name / Custom Tag / OS)', detail: 'A `uSeg EPG` (`uSeg-PCI` `pcTag 16393` linked to `BD-DB-103`) uses `fvCrtrn` rules (`fvIpAttr`, `fvMacAttr`, `fvVmAttr`) to reclassify specific hosts away from a base EPG (`EPG-DB` `pcTag 16388`) into `pcTag 16393`. **Network-based attributes** (IP/MAC) work for both physical bare-metal and VMs directly in leaf TCAM (`fvIpAttr` / `fvMacAttr`), whereas **VM-based attributes** (VM Name, vSphere Tag, Guest OS) require **VMM Integration (`VCENTER-ALPHA-01`)** where APIC pushes `PVLAN`/isolated DVS micro-ports and vNIC MAC-to-uSeg bindings.' },
      { term: 'uSeg Prerequisite: Base EPG Deployment & Intra-BD Restriction', detail: 'Every `uSeg EPG` remains tied to a single Bridge Domain (`BD-DB-103`) and requires a **Base EPG** deployed on the target leaf/VMM domain (carrying the encapsulation VLAN) so packets initially enter the fabric before `uSeg` reclassification shifts them from the base `pcTag` to the `uSeg` `pcTag` (`16393`). You cannot span one `uSeg EPG` across `BD-WEB-101` and `BD-DB-103`.' },
      { term: 'Endpoint Security Groups (`ESG`) — Security Decoupled From Bridge Domains', detail: 'An **`ESG` (`fvESg`)** (`ESG-RND` `pcTag 16394`) lives under `fvAp` and attaches directly to a **VRF (`VRF-PROD`)** rather than a single BD. Using **Tag Selectors** (`fvTagSelector` matching `BD`, `EPG`, or `fvSubnet` tags), **EPG Selectors**, or **IP Subnet Selectors**, an ESG assigns a unified `pcTag` across endpoints sitting in **multiple Bridge Domains** (`BD-APP-102` + `BD-ERP-104`)—dramatically simplifying migration from legacy flat VLANs or multi-subnet zones.' },
      { term: 'Release & Hardware Caveats (`DOC_RELEASE_DEPENDENT`)', detail: 'In APIC `5.2(x)`/`6.0(x)`, ESG-to-EPG direct contract interaction and ESG IP-selector precedence have strict rules: ESGs cannot simultaneously attach contracts alongside legacy EPG contracts on the exact same endpoint without hitting classification precedence/overlap rules (ESG match overrides EPG `pcTag` for endpoints in that VRF), and **uSeg VMware attributes** require **VMM DVS** (`VCENTER-ALPHA-01`) rather than static physical ports. Verify exact CloudScale FX3/GX hardware compatibility per APIC release.' }
    ],
    architectureDetails: [
      {
        term: 'uSeg EPG (Single-BD Reclassification) vs ESG (Cross-BD VRF-Scoped Classification)',
        title: 'uSeg EPG (Single-BD Reclassification) vs ESG (Cross-BD VRF-Scoped Classification)',
        detail: 'EuroForge `TEN-PRODUCTION` Microsegmentation Models (`VRF-PROD`):\n```\nMODEL A: uSeg EPG (Same BD-DB-103 10.103.1.0/24)\n  [Base EPG-DB: vlan-103 -> pcTag 16388] ---> Default DB hosts (10.103.1.10)\n     +-- fvIpAttr (10.103.1.50/32) ----------> [uSeg-PCI: pcTag 16393] (Isolated + CON-PCI-ONLY)\n     +-- fvVmAttr (vSphere Tag="PCI-DB") ----> [uSeg-PCI: pcTag 16393] (via VCENTER-ALPHA-01 DVS)\n\nMODEL B: ESG (Cross-BD inside VRF-PROD)\n  [BD-APP-102: 10.102.1.0/24]  +  [BD-ERP-104: 10.104.1.0/24]\n        |                                |\n        +---- IP/Tag Selector (env=rnd) -+---> [ESG-RND: pcTag 16394] ---> Contracts to/from ESG!\n```'
      },
      {
        term: 'Why uSeg VMM Requires PVLAN / Port-Level Enforcement on ESXi Hosts',
        title: 'Why uSeg VMM Requires PVLAN / Port-Level Enforcement on ESXi Hosts',
        detail: 'If two VMs in `BD-DB-103` sit on the **same** ESXi host behind `VCENTER-ALPHA-01` and one belongs to `uSeg-PCI` while the other sits in `EPG-DB`, the ESXi vSwitch normally switches same-VLAN frames locally without hitting `ALPHA-LEAF-101`! Therefore, VMM `uSeg` automatically converts the DVS port-group into **PVLAN Isolated** mode (hairpinning traffic up to `Node 111/112` so leaf ASIC TCAM enforces `16388 <-> 16393` contracts).'
      },
      {
        term: 'Precondition & Operational Risk Warning',
        title: 'Precondition & Operational Risk Warning',
        detail: 'Preconditions: Confirm `BD-DB-103` Base EPG (`EPG-DB`) is deployed on all target leaves/VMM hosts before activating `uSeg-PCI`, and confirm ESG selector precedence (`IP` vs `EPG` vs `Tag`) inside `VRF-PROD` before assigning contracts to `ESG-RND`. Operational Risk: Overlapping `uSeg` IP/MAC criteria (`fvIpAttr` matching `/24` accidentally) or deploying an ESG selector that captures active ERP hosts without migrating contracts immediately shifts their `pcTag` and triggers `implicit deny` drops.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: Capture `moquery -c fvCrtrn` and `moquery -c fvESg` snapshots before enabling attribute matching. If a `uSeg` or `ESG` selector misclassifies production endpoints into an uncontracted `pcTag`, delete the offending `fvIpAttr` / `fvTagSelector` child MO so endpoints immediately revert to their Base EPG `pcTag` (`16388`) and existing contracts.'
      }
    ],
    cliConfigs: [
      {
        title: 'Inspect uSeg EPG Match Criteria (fvCrtrn) & ESG Selectors on APIC (Simulated evidence)',
        label: 'Inspect uSeg EPG Match Criteria (fvCrtrn) & ESG Selectors on APIC (Simulated evidence)',
        platform: PLAT_APIC,
        code: `! # (Simulated evidence) Device tested: 0
! Verify uSeg-PCI attribute matching (isAttrBasedEPg=yes) and IP/VM selectors
moquery -c fvAEPg -f 'fv.AEPg.name=="uSeg-PCI"' | egrep "dn|pcTag|isAttrBasedEPg"
moquery -c fvCrtrn -f 'fv.Crtrn.dn*"uSeg-PCI"'
moquery -c fvIpAttr -f 'fv.IpAttr.dn*"uSeg-PCI"'

! Verify ESG-RND VRF binding and Tag/IP Selectors
moquery -c fvESg -f 'fv.ESg.name=="ESG-RND"' | egrep "dn|pcTag|pcEnfPref"
moquery -c fvTagSelector -f 'fv.TagSelector.dn*"ESG-RND"'`
      },
      {
        title: 'Verify Reclassified Endpoint pcTag on ALPHA-LEAF-101 Node 111 (Simulated evidence)',
        label: 'Verify Reclassified Endpoint pcTag on ALPHA-LEAF-101 Node 111 (Simulated evidence)',
        platform: PLAT_LEAF,
        code: `! # (Simulated evidence) Device tested: 0
! Confirm 10.103.1.50 shifted from Base EPG-DB (16388) to uSeg-PCI (16393)
show endpoint ip 10.103.1.50
! -> VLAN: 103, IP: 10.103.1.50, EPG: TEN-PRODUCTION:AP-ERP-3TIER:uSeg-PCI (sclass 16393)

show zoning-rule scope 2818049 | grep 16393`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `moquery` confirms `uSeg-PCI` (`isAttrBasedEPg: yes`, `pcTag: 16393`) matching `10.103.1.50/32` and `ESG-RND` (`pcTag: 16394`) bound to `VRF-PROD`; `show endpoint ip 10.103.1.50` on `Node 111` proves the host reclassified to `sclass 16393` and follows `uSeg-PCI` TCAM rules.',
    comparisonTable: {
      title: 'Standard EPG vs uSeg EPG vs Endpoint Security Group (ESG)',
      headers: ['Dimension', 'Standard EPG (`fvAEPg`)', 'uSeg EPG (`isAttrBasedEPg=yes`)', 'Endpoint Security Group (`fvESg`)'],
      rows: [
        ['Policy Boundary Anchor', '1 Bridge Domain (`fvRsBd`)', '1 Bridge Domain + Base EPG', '1 VRF (`fvRsScope`) — spans multiple BDs'],
        ['Classification Mechanism', 'Port + Encapsulation VLAN', 'IP, MAC, or VMware VM Name/Tag/OS', 'IP Subnet, MAC, EPG Selector, or Policy Tag'],
        ['VMM Same-Host Hairpinning', 'Local ESXi vSwitch switching (unless isolated)', 'Auto-provisions PVLAN on DVS via VMM', 'Hardware VRF/IP/Tag classification on leaf'],
        ['Best EuroForge Use Case', 'Standard tier separation (`WEB`/`APP`/`DB`)', 'Isolating PCI/sensitive hosts inside existing BD', 'Cross-BD zero-trust security decoupling (`ESG-RND`)']
      ]
    },
    troubleshooting: [
      {
        symptom: 'uSeg-PCI (fvVmAttr matching vSphere Tag "PCI-DB") fails to classify 10.103.1.50 on bare-metal or static-port servers',
        causes: [
          'VM-attribute selectors (`fvVmAttr`: VM Name, vSphere Tag, Guest OS) only evaluate endpoints learned dynamically via VMM (`VCENTER-ALPHA-01`).',
          'Bare-metal or static `fvRsPathAtt` ports never report VMware metadata to APIC.'
        ],
        resolution: [
          'Inspect `show endpoint ip 10.103.1.50` to confirm whether the endpoint retains the base EPG `pcTag 16388`.',
          'Use network-based `fvIpAttr` (`10.103.1.50/32`) or `fvMacAttr` for bare-metal/static ports, or migrate the workload onto `VMM-DOM-VMWARE`.'
        ]
      },
      {
        symptom: 'Two VMs in the same subnet on the same ESXi host still communicate even after placing one into uSeg-PCI with Intra-EPG Isolation',
        causes: [
          'VMM domain resolution or PVLAN synchronization between APIC and `VCENTER-ALPHA-01` failed, leaving the DVS port-group in standard promiscuous switching mode.',
          'Or `BD-DB-103` Proxy-ARP / local vSwitch bypass occurred before `uSeg` attribute push completed.'
        ],
        resolution: [
          'Verify `VCENTER-ALPHA-01` DVS port-group shows **PVLAN Isolated** (`primary/secondary` VLAN pair) pushed by APIC VMM.',
          'Check `moquery -c compVm` and `faultInst` under `uSeg-PCI` on APIC to clear any VMM sync error.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Microsegmenting PCI Hosts Inside BD-DB-103 via uSeg EPG & Cross-BD ESGs',
      objectives: [
        'Reclassify `10.103.1.50/32` from `EPG-DB` (`16388`) into `uSeg-PCI` (`16393`) without changing its VLAN or IP.',
        'Model `ESG-RND` (`16394`) across `BD-APP-102` and `BD-ERP-104` using `fvTagSelector`.'
      ],
      steps: [
        'Verify Base `EPG-DB` (`vlan-103`) is deployed on `Node 111/112` and create `uSeg-PCI` (`BD-DB-103`, `fvIpAttr: 10.103.1.50/32`).',
        'Run `show endpoint ip 10.103.1.50` on `Node 111` to verify `sclass` transitions from `16388` to `16393`.',
        'Create `ESG-RND` tied to `VRF-PROD` (`fvTagSelector` matching `env=rnd`), attach a test contract, and inspect `show zoning-rule scope 2818049`.'
      ]
    },
    interviewQA: [
      {
        q: 'Why does an ACI `uSeg EPG` still depend on a Base EPG inside the same Bridge Domain, and how do Endpoint Security Groups (ESGs) overcome that limitation?',
        a: 'B1-B2: A `uSeg EPG` has no encapsulation VLAN of its own—it relies on a Base EPG to bring traffic onto the leaf within one Bridge Domain—whereas an `ESG` maps directly to a VRF and can group endpoints across multiple Bridge Domains. Senior Detail: In `TEN-PRODUCTION`, `uSeg-PCI` must share `BD-DB-103` with `EPG-DB` (`vlan-103`) so `fvIpAttr`/`fvVmAttr` can reclassify `10.103.1.50` from `16388` to `16393`. By contrast, `ESG-RND` (`fvESg`) binds directly to `VRF-PROD` and uses IP or Tag Selectors to unify endpoints from `BD-APP-102` and `BD-ERP-104` under `pcTag 16394`, completely decoupling L2 broadcast domains from L4 security zones. Follow-up: What happens if an endpoint matches both an EPG and an ESG? The ESG `pcTag` overrides the EPG `pcTag` for contract enforcement.',
        difficulty: 'Senior'
      },
      {
        q: 'How does ACI enforce `uSeg` microsegmentation between two virtual machines residing on the exact same ESXi host?',
        a: 'B1-B2: APIC instructs `VCENTER-ALPHA-01` to convert the VMware DVS port-group to Private VLAN (PVLAN) mode so all VM-to-VM frames hairpin up to the ACI leaf switch. Senior Detail: Normally, an ESXi Distributed Virtual Switch switches frames between co-located VMs in `vlan-103` locally without ever sending packets to `Node 111`. When `uSeg` (`or Intra-EPG Isolation`) is configured under `VMM-DOM-VMWARE`, APIC allocates secondary isolated PVLAN pairs so the DVS forwards every frame uplink to `Node 111`, where CloudScale ASIC TCAM enforces `sclass`/`dclass` rules and returns allowed frames via primary/community VLANs. Follow-up: What if the hypervisor is KVM or bare-metal without VMM integration? Same-port/same-switch local traffic cannot be intercepted by `fvVmAttr`—use `fvIpAttr` across distinct leaf ports or host-based agents.',
        difficulty: 'Architecture Defense'
      },
      {
        q: 'When configuring `uSeg` with IP attributes (`fvIpAttr`), what happens if you match a `/24` subnet instead of `/32` host IPs while a Base EPG shares that subnet?',
        a: 'B1-B2: Matching the entire `/24` pulls every host in that subnet out of the Base EPG into the `uSeg EPG`, potentially breaking contracts bound to the Base EPG. Senior Detail: Leaf hardware evaluates longest/most-specific `uSeg` match criteria. Putting `10.103.1.0/24` into `uSeg-PCI` captures `10.103.1.10` (`EPG-DB`) as well as `10.103.1.50`, shifting all database servers to `pcTag 16393` and dropping `CON-APP-TO-DB` (`16387 -> 16388`). Always scope `fvIpAttr` tightly to `/32` hosts or dedicated non-overlapping ranges. Follow-up: How do you check which `pcTag` a host actually received? Run `show endpoint ip <ip>` on its attached leaf.',
        difficulty: 'Intermediate'
      },
      {
        q: 'During a phased migration from `uSeg EPG`s to Endpoint Security Groups (`ESG`s) in `VRF-PROD`, what classification precedence rule must architects enforce to prevent policy gaps?',
        a: 'B1-B2: Once an endpoint matches an `ESG` selector inside `VRF-PROD`, the `ESG` `pcTag` overrides its legacy EPG or `uSeg` `pcTag`—so all required contracts must be attached to the `ESG` before activating its selector. Senior Detail: In APIC `5.2(x)`/`6.0(x)` (`DOC_RELEASE_DEPENDENT`), `fvESg` selectors (IP, MAC, or Tag) re-stamp matching endpoints in `VRF-PROD` with `ESG-RND` `pcTag 16394`. If `CON-APP-TO-DB` still points only to `EPG-APP` (`16387`), traffic drops immediately once `10.102.1.20` matches `ESG-RND`. Pre-stage contracts on `ESG-RND`, verify release/hardware compatibility for EPG-to-ESG contracts, and run `show endpoint ip` after cutover to confirm deterministic `sclass` transition. Follow-up: Can an `ESG` span Bridge Domains across two different VRFs? No—an `ESG` is scoped to a single `fvCtx` (VRF).',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Cisco APIC Security Configuration Guide, Release 6.0(x)', url: REFS.apicSecurity60 },
      { label: 'Cisco APIC and VMware vCenter Integration Guide, Release 6.0(x)', url: REFS.aciVmm60 }
    ]
  });

  // =========================================================================
  // 10. aci5d3-con-hardware-zoning-tcam-programming
  // =========================================================================
  addTopic(cisco, CAT, SUB_CON, {
    id: 'aci5d3-con-hardware-zoning-tcam-programming',
    title: 'Leaf Hardware TCAM Programming (show zoning-rule, ruleId, action permit, Policy Compression & TCAM Exhaustion)',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Inspect CloudScale ASIC policy CAM internals (show zoning-rule, actrlRule, Policy Compression / Indirection) and diagnose hardware TCAM capacity exhaustion before production contracts fail to program.',
    tags: ['Hardware TCAM', 'show zoning-rule', 'Policy Compression', 'Indirection', 'TCAM Exhaustion', 'CloudScale'],
    overview: 'Every APIC contract ultimately competes for finite **hardware Policy CAM (TCAM)** entries inside leaf switches such as `ALPHA-LEAF-101` (`N9K-C93180YC-FX3`). Each `(SrcEPG, DstEPG, FilterEntry, Scope)` permutation expands multiplicatively: a contract with 10 filter entries (`applyBoth=yes, revFltPorts=yes`) shared between 5 Consumer EPGs and 4 Provider EPGs generates `5 * 4 * 10 * 2 = 400` hardware `zoning-rule` entries! Understanding **`show zoning-rule`**, **Policy Compression (`Label` / Indirection)**, **Contract-Preferred compression**, and **`TCAM` capacity alerts (`F1507` / `eqptcapacityPolUsage5min`)** prevents catastrophic hardware rule exhaustion.',
    keyConcepts: [
      { term: 'Multiplicative TCAM Expansion Formula (`C × P × E × Dir`)', detail: 'Hardware rules scale as `Consumers × Providers × Filter Entries × Directions` (2 when bidirectional with `revFltPorts=yes`). Adding 20 EPGs consuming and providing a 15-entry monitoring contract without `vzAny` or compression rapidly consumes `20 × 20 × 15 × 2 = 12,000` TCAM entries on every leaf where those EPGs deploy!' },
      { term: 'Policy Compression / Indirection (CloudScale Label Grouping)', detail: 'In APIC `4.2+` / `6.0(x)` on CloudScale EX/FX/FX2/FX3/GX leaves, enabling **Policy Compression** (`policyCompression` / `indirection` on `vzSubj` or global `vzBrCP` settings) groups multiple Consumer or Provider EPGs sharing the exact same contract subject under a shared **Policy Label / Compression Group ID** in ASIC hardware—turning `O(C × P × E)` expansion into `O((C + P) + E)`!' },
      { term: 'Reading `show zoning-rule` Hardware Columns Accurately', detail: 'Key fields in `show zoning-rule scope <vnid>` include `Rule ID` (`ruleId` matching `actrlRule` on leaf MIT), `SrcEPG` (`sclass`), `DstEPG` (`dclass`), `FilterID` (index into `show zoning-filter`), `Dir` (`bi`/`uni`), `operSt` (`enabled` vs `hw_err`/`tcam_full`), `Scope` (VRF VNID), `Action` (`permit`/`deny`/`redir`), and `Hits` (hardware packet hit counters via `show zoning-rule ...` or `actrlRule` stats).' },
      { term: 'TCAM Exhaustion Symptoms & Scale Faults (`F1507` / `Policy CAM Full`)', detail: 'When Policy CAM approaches 100% (`~64K–128K` entries depending on CloudScale leaf generation and forwarding profile), APIC raises capacity threshold faults (`F1507` / `eqptcapacityPolUsage`) and new `actrlRule` entries fail to program in ASIC (`operSt: hw_err` / unprogrammed)—causing new EPGs to silently drop traffic even though `APIC MIT` shows 100% valid contracts!' }
    ],
    architectureDetails: [
      {
        term: 'TCAM Rule Explosion vs Policy Compression & vzAny Reduction',
        title: 'TCAM Rule Explosion vs Policy Compression & vzAny Reduction',
        detail: 'EuroForge `VRF-PROD` (`Node 111` `N9K-C93180YC-FX3`) Policy CAM Scaling:\n```\nWITHOUT OPTIMIZATION (10 Consumers x 5 Providers x 10 Filters x 2 Directions):\n  -> 1,000 TCAM zoning-rules programmed per leaf!\n\nWITH vzAny CONSUMER (Shared DNS/AD/Monitoring):\n  -> (any -> Provider) collapses 10 Consumers to 1 wildcard: 1 x 5 x 10 x 2 = 100 rules!\n\nWITH POLICY COMPRESSION (Label/Indirection on Contract Subject):\n  -> Consumers mapped to Group Label C_GRP; Providers mapped to P_GRP\n  -> 10 Consumers + 5 Providers share 10 x 2 Filter rules in ASIC!\n```'
      },
      {
        term: 'Why `On-Demand` vs `Immediate` Resolution Affects Leaf TCAM Footprint',
        title: 'Why `On-Demand` vs `Immediate` Resolution Affects Leaf TCAM Footprint',
        detail: 'Setting EPG domain association `resImedcy="immediate"` pushes all contracts for that EPG onto a leaf as soon as a static port attaches, whereas `on-demand` delays TCAM programming until an endpoint is actively learned on that leaf. Note that `Pre-Provision` consumes TCAM across **all** leaves in the Switch Profile even with zero endpoints attached—avoid `Pre-Provision` on large multi-tenant fabrics to conserve Policy CAM.'
      },
      {
        term: 'Precondition & Operational Risk Warning',
        title: 'Precondition & Operational Risk Warning',
        detail: 'Preconditions: Monitor `eqptcapacityPolUsage5min` (`moquery -c eqptcapacityPolUsage5min`) across `Node 111..116` before onboarding large multi-EPG contracts or port-range expansions. Operational Risk: Creating a filter with hundreds of fragmented port ranges, using `Pre-Provision` across all leaves, or binding `N × M` contracts without `vzAny`/compression can exhaust Policy CAM on older leaves, triggering silent drops for newly deployed EPGs.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: Capture `show platform internal hal objects` / `eqptcapacityPolUsage` baselines before deploying bulk contracts. If Policy CAM crosses 85–90% utilization or `zoning-rule` `operSt` reports `hw_err`, immediately detach redundant `vzRsSubjFiltAtt` / unused contracts or consolidate identical filters (`8000-8010` range instead of 11 `/32` port entries) to free TCAM entries cleanly.'
      }
    ],
    cliConfigs: [
      {
        title: 'Audit Policy CAM Utilization & TCAM Rule Counts on Node 111 & APIC (Simulated evidence)',
        label: 'Audit Policy CAM Utilization & TCAM Rule Counts on Node 111 & APIC (Simulated evidence)',
        platform: PLAT_LEAF,
        code: `! # (Simulated evidence) Device tested: 0
! Inspect hardware Policy CAM capacity and active zoning-rule count on Node 111
show platform internal ns table-health | grep -i policy
show zoning-rule | wc -l
show zoning-rule scope 2818049 | grep -i -E "err|disable|deny|permit" | head -n 20

! Inspect hardware hit counters on a specific ruleId (Simulated evidence)
moquery -c actrlRule -f 'actrl.Rule.id=="4201"' | egrep "dn|operSt|fltId|sPcTag|dPcTag"`
      },
      {
        title: 'Check Fabric-Wide Policy CAM Usage Metrics via APIC moquery (Simulated evidence)',
        label: 'Check Fabric-Wide Policy CAM Usage Metrics via APIC moquery (Simulated evidence)',
        platform: PLAT_APIC,
        code: `! # (Simulated evidence) Device tested: 0
! Query 5-minute Policy CAM usage across all Pod 1 leaf nodes
moquery -c eqptcapacityPolUsage5min | egrep "dn|polCum|polCapCum|polBase"

! Check for TCAM capacity threshold faults
moquery -c faultInst -f 'fault.Inst.code=="F1507"'`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `Node 111` `show zoning-rule` confirms all `actrlRule` entries in `operSt: enabled` well below CloudScale Policy CAM ceiling, and `moquery -c eqptcapacityPolUsage5min` on `APIC-ALPHA-01` confirms healthy TCAM headroom with zero `F1507` capacity faults.',
    comparisonTable: {
      title: 'TCAM Scaling Techniques in Cisco ACI Leaf Hardware',
      headers: ['Technique', 'Formula Impact', 'Ideal Scenario', 'Key Caveat'],
      rows: [
        ['`vzAny` Consumer', 'Collapses `C` Consumers to `1` (`any`)', 'Shared DNS/AD/NTP/Backup across VRF', 'Includes L3Out `EXTEPG` in same VRF'],
        ['Policy Compression (Label/Indirection)', 'Compresses `C × P` into grouped labels', 'Many-to-many contracts on CloudScale leaves', 'Verify APIC release/hardware compatibility (`EX`/`FX+`)'],
        ['Port Range Consolidation (`8000–8010`)', 'Reduces `E` filter entries to 1–2 TCAM masks', 'Sequential application port blocks', 'Avoid overly wide ranges that expose unused ports'],
        ['`On-Demand` Deployment Immediacy', 'Programs TCAM only on leaves with active EPs', 'Sparse VMs across many racks', 'Tiny first-packet delay during initial endpoint learn']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Newly bound contract appears healthy in APIC GUI, yet Node 112 drops traffic and show zoning-rule shows operSt disabled or missing ruleId',
        causes: [
          'Leaf Policy CAM (TCAM) is 100% exhausted (`F1507` / `polCum >= polCapCum`), preventing `policyelem` from installing new `actrlRule` entries into ASIC hardware.',
          'An `N × M` contract with numerous individual port entries or `Pre-Provision` immediacy filled TCAM on `Node 112`.'
        ],
        resolution: [
          'Check `moquery -c eqptcapacityPolUsage5min` and `show zoning-rule | wc -l` on `Node 112` to confirm TCAM exhaustion.',
          'Consolidate port ranges, convert shared services to `vzAny` Consumer, enable Policy Compression, and switch unused static bindings from `Pre-Provision` to `On-Demand`.'
        ]
      },
      {
        symptom: 'Enabling a single L4 port range (1024–65535) unexpectedly consumes far more than 1 TCAM entry on CloudScale leaves',
        causes: [
          'Hardware TCAM represents arbitrary port ranges as binary power-of-two bitmasks (ternary masks).',
          'Non-power-of-two ranges (such as `1024–49999` or `8001–8999`) decompose into multiple TCAM bitmask expansions.'
        ],
        resolution: [
          'Inspect `show zoning-filter` / ASIC rule expansion on the leaf to observe bitmask splitting for non-aligned ranges.',
          'Avoid arbitrary giant port ranges; group contiguous power-of-two blocks or distinct service ports cleanly.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Measuring Leaf Policy CAM Consumption & Verifying actrlRule Programming',
      objectives: [
        'Measure Policy CAM usage across `Node 111..116` using `eqptcapacityPolUsage5min`.',
        'Observe multiplicative rule expansion vs `vzAny` reduction in `show zoning-rule`.'
      ],
      steps: [
        'Query `moquery -c eqptcapacityPolUsage5min` on `APIC-ALPHA-01` and record baseline `polCum` vs `polCapCum` per leaf.',
        'Run `show zoning-rule scope 2818049` on `Node 111` and map `Rule ID` to `actrlRule` (`operSt: enabled`).',
        'Calculate TCAM rule delta before and after replacing 5 individual EPG DNS bindings with a single `vzAny` Consumer binding.'
      ]
    },
    interviewQA: [
      {
        q: 'Why can adding a single 10-entry contract between 10 Consumer EPGs and 10 Provider EPGs silently exhaust Policy CAM on a leaf switch?',
        a: 'B1-B2: Without optimization, ACI expands every Consumer-Provider-Filter combination into separate TCAM rules, multiplying `10 × 10 × 10 × 2 = 2,000` hardware entries from one contract. Senior Detail: In CloudScale ASICs, uncompressed `zoning-rules` scale as `C × P × E × 2` (forward + reverse). Repeating that pattern across dozens of shared services quickly hits leaf Policy CAM limits (`F1507`), causing `operSt` failures for new contracts. Follow-up: Which two native ACI features break that `C × P` multiplication? `vzAny` Consumer binding and CloudScale Policy Compression (Indirection).',
        difficulty: 'Senior'
      },
      {
        q: 'How does `show zoning-rule` differ from querying `vzBrCP` on the APIC?',
        a: 'B1-B2: `vzBrCP` shows the intended logical contract on APIC, whereas `show zoning-rule` shows the actual compiled hardware rules programmed into the leaf switch TCAM. Senior Detail: A contract can exist cleanly in APIC (`vzBrCP`), yet fail to appear (or appear `disabled`) in `show zoning-rule` on `Node 111` if deployment immediacy is `On-Demand` with no active endpoints, if `scope` is too narrow, or if leaf TCAM is exhausted. Always verify `show zoning-rule` on the target ingress/egress leaves during data-plane validation. Follow-up: Which command shows the actual L4 port numbers referenced by `FilterID`? `show zoning-filter filter <id>`.',
        difficulty: 'Intermediate'
      },
      {
        q: 'What is Policy Compression (Indirection) in ACI and why should architects verify leaf hardware generation before relying on it?',
        a: 'B1-B2: Policy Compression groups multiple EPGs under shared hardware labels so one set of filter rules serves many EPGs, though older first-generation leaves have stricter limits than CloudScale EX/FX3/GX leaves. Senior Detail: With compression enabled on a contract subject, APIC assigns a shared label/indirection group so `C` consumers and `P` providers share `E × 2` filter entries instead of `C × P × E × 2`. Always confirm uniform CloudScale hardware (`N9K-C93180YC-FX3` in `DC-ALPHA`) and APIC release compatibility (`DOC_RELEASE_DEPENDENT`) because mixed-generation leaves can fall back to uncompressed expansion. Follow-up: How do you verify Policy CAM headroom across all nodes? Query `eqptcapacityPolUsage5min`.',
        difficulty: 'Architecture Defense'
      },
      {
        q: 'Why can a single non-power-of-two L4 port range in `vzEntry` consume dozens of Policy CAM entries on `N9K-C93180YC-FX3` leaves?',
        a: 'B1-B2: Hardware TCAM only matches binary value/mask bit patterns, so arbitrary port ranges like `1024–49999` must be split into many power-of-two sub-masks multiplied across every Consumer-Provider pair. Senior Detail: Unlike software ACLs that compare `port >= 1024 && port <= 49999` in one line, CloudScale ASIC TCAM decomposes `1024–49999` into multiple ternary bitmasks—each creating separate `zoning-filter` / `actrlRule` hardware entries for both forward (`dPort`) and reverse (`sPort`) directions across every EPG pair. Keeping filters to exact service ports or aligned blocks preserves Policy CAM headroom. Follow-up: How do you inspect actual hardware filter expansion on `Node 111`? Run `show zoning-filter` and count hardware rules via `show zoning-rule | wc -l`.',
        difficulty: 'Senior'
      }
    ],
    references: [
      { label: 'Cisco APIC Security Configuration Guide, Release 6.0(x)', url: REFS.apicSecurity60 },
      { label: 'Cisco ACI Troubleshooting Guide, Release 6.0(x)', url: REFS.aciTroubleshoot60 }
    ]
  });

  // =========================================================================
  // 11. aci5d3-con-exercises-01-to-08-3tier-infra
  // =========================================================================
  addTopic(cisco, CAT, SUB_CON, {
    id: 'aci5d3-con-exercises-01-to-08-3tier-infra',
    title: 'ACI Contract Policy Exercises #01–#08: 3-Tier ERP, Shared Infrastructure & Reverse Role Patterns',
    level: 'Intermediate',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Trace ACI Contract Policy Exercises #01 through #08 end-to-end across EuroForge DC-ALPHA—verifying pcTag pairs, filter port/flag directionality, scope, VRF enforcement, outcome, and leaf evidence commands.',
    tags: ['Policy Exercises', '3-Tier ERP', 'Shared DNS/AD', 'SNMP', 'Backup', 'Bastion', 'Role Inversion'],
    overview: 'Real-world ACI contract mastery requires tracing exact `(Consumer pcTag, Provider pcTag, Filter, Scope, VRF Enforcement)` tuples rather than guessing from APIC GUI diagrams. This module works through **ACI Contract Policy Exercise #01** through **ACI Contract Policy Exercise #08** on the EuroForge `DC-ALPHA` topology (`VRF-PROD` VNID `2818049`, `VRF-SHARED` VNID `2949120`), covering 3-tier ERP traffic (`Web -> App -> DB`), shared DNS/AD (`10.90.0.53`/`.88`), SNMP/Prometheus monitoring, backup data movers, bastion management, and a classic inverted Provider/Consumer outage.',
    keyConcepts: [
      { term: 'Exercises #01–#02: Canonical 3-Tier ERP (`Web -> App -> DB`)', detail: '`ACI Contract Policy Exercise #01` validates `EPG-WEB` (`16386`) consuming `CON-WEB-TO-APP` (`TCP/8443`) from `EPG-APP` (`16387`); `ACI Contract Policy Exercise #02` validates `EPG-APP` (`16387`) consuming `CON-APP-TO-DB` (`TCP/5432`) from `EPG-DB` (`16388`), proving `EPG-APP` simultaneously holds `fvRsProv` and `fvRsCons`.' },
      { term: 'Exercises #03 & #07: Inter-Tenant Shared Infrastructure (`DNS` & `AD`)', detail: '`ACI Contract Policy Exercise #03` (`EPG-WEB` -> `EPG-SHARED-DNS-AD` `UDP/TCP 53`) and `ACI Contract Policy Exercise #07` (`EPG-ERP-MFG` -> `EPG-SHARED-DNS-AD` `TCP/389, 636`) prove how `scope=global`, global `pcTag 16380`, `vzCPIf`, and bidirectional `shared` BD subnets enable `TEN-PRODUCTION` <-> `TEN-SHARED` reachability.' },
      { term: 'Exercises #04–#06: Operational Plane Flows (`Monitoring`, `Backup`, `Bastion`)', detail: '`ACI Contract Policy Exercise #04` (`EPG-MONITORING` -> `EPG-DB` `UDP/161` + `TCP/9100`), `ACI Contract Policy Exercise #05` (`EPG-DB` initiator pushing to `EPG-BACKUP` `TCP/9000`!), and `ACI Contract Policy Exercise #06` (`EPG-BASTION` -> `EPG-APP` `TCP/22, 443`) highlight identifying the true TCP/UDP connection initiator before binding `fvRsCons`.' },
      { term: 'Exercise #08: Inverted Provider/Consumer Trap', detail: '`ACI Contract Policy Exercise #08` demonstrates a real outage where `EPG-WEB` (`16386`) is mistakenly assigned `fvRsProv` and `EPG-APP` (`16387`) `fvRsCons` on `CON-WEB-TO-APP` (`dPort=8443`, `applyBoth=no` or `revFltPorts=yes` inverted)—causing `16386 -> 16387 dPort=8443` packets to hit `implicit deny`!' }
    ],
    architectureDetails: [
      {
        term: 'ACI Contract Policy Exercises #01–#04 (3-Tier ERP, DNS & Monitoring)',
        title: 'ACI Contract Policy Exercises #01–#04 (3-Tier ERP, DNS & Monitoring)',
        detail: [
          '**ACI Contract Policy Exercise #01 — Web -> App (TCP/8443):**',
          '- **Consumer EPG (`pcTag`):** `EPG-WEB` (`pcTag 16386`)',
          '- **Provider EPG (`pcTag`):** `EPG-APP` (`pcTag 16387`)',
          '- **Filter (`proto/sPort/dPort/flags/direction`):** `tcp / sPort=any / dPort=8443 / stateful(est on rev) / bi (applyBoth=yes, revFltPorts=yes)`',
          '- **Scope:** `context` (`VRF-PROD`)',
          '- **VRF Enforcement:** `VRF-PROD` (`pcEnfPref: enforced`)',
          '- **Outcome:** `PERMITTED`',
          '- **Technical Why:** `EPG-WEB` initiates `SYN` to `TCP/8443` matching forward rule `16386 -> 16387 dPort=8443`; `EPG-APP` returns `SYN-ACK/ACK` matching reversed rule `16387 -> 16386 sPort=8443 est`.',
          '- **Evidence Command:** `show zoning-rule scope 2818049 | grep -E "16386.*16387|16387.*16386"`',
          '',
          '**ACI Contract Policy Exercise #02 — App -> DB (TCP/5432):**',
          '- **Consumer EPG (`pcTag`):** `EPG-APP` (`pcTag 16387`)',
          '- **Provider EPG (`pcTag`):** `EPG-DB` (`pcTag 16388`)',
          '- **Filter (`proto/sPort/dPort/flags/direction`):** `tcp / sPort=any / dPort=5432 / stateful(est on rev) / bi (applyBoth=yes, revFltPorts=yes)`',
          '- **Scope:** `context` (`VRF-PROD`)',
          '- **VRF Enforcement:** `VRF-PROD` (`pcEnfPref: enforced`)',
          '- **Outcome:** `PERMITTED`',
          '- **Technical Why:** `EPG-APP` cleanly acts as `fvRsCons` for `CON-APP-TO-DB` while simultaneously serving as `fvRsProv` for `CON-WEB-TO-APP`; `EPG-WEB` -> `EPG-DB` remains `DENIED` (no direct rule between `16386` and `16388`).',
          '- **Evidence Command:** `show zoning-rule scope 2818049 | grep -E "16387.*16388|16388.*16387"`',
          '',
          '**ACI Contract Policy Exercise #03 — Clients -> Shared DNS (UDP/TCP 53):**',
          '- **Consumer EPG (`pcTag`):** `EPG-WEB` (`pcTag 16386`, via `fvRsConsIf` -> `CON-SHARED-DNS-AD-IF`)',
          '- **Provider EPG (`pcTag`):** `EPG-SHARED-DNS-AD` (`global pcTag 16380` in `TEN-SHARED`)',
          '- **Filter (`proto/sPort/dPort/flags/direction`):** `udp+tcp / sPort=any / dPort=53 / stateless(udp), est-rev(tcp) / bi (applyBoth=yes, revFltPorts=yes)`',
          '- **Scope:** `global` (with `shared` on `10.90.0.1/24` AND `10.101.1.1/24`)',
          '- **VRF Enforcement:** `VRF-PROD` (`enforced`) <-> `VRF-SHARED` (`enforced`)',
          '- **Outcome:** `PERMITTED`',
          '- **Technical Why:** `global` contract exports `vzCPIf`, assigns `EPG-SHARED-DNS-AD` global `pcTag 16380` in both VRFs, and bidirectional `shared` BD subnets provide symmetric L3 routes between `10.101.1.0/24` and `10.90.0.0/24`.',
          '- **Evidence Command:** `show zoning-rule scope 2818049 | grep 16380` and `show ip route 10.90.0.0/24 vrf TEN-PRODUCTION:VRF-PROD`',
          '',
          '**ACI Contract Policy Exercise #04 — SNMP & Telemetry Monitoring (`EPG-MONITORING` -> `EPG-DB`):**',
          '- **Consumer EPG (`pcTag`):** `EPG-MONITORING` (`pcTag 16390`)',
          '- **Provider EPG (`pcTag`):** `EPG-DB` (`pcTag 16388`)',
          '- **Filter (`proto/sPort/dPort/flags/direction`):** `udp / dPort=161` and `tcp / dPort=9100 / sPort=any / stateless(udp), est-rev(tcp) / bi (revFltPorts=yes)`',
          '- **Scope:** `context` (`VRF-PROD`)',
          '- **VRF Enforcement:** `VRF-PROD` (`pcEnfPref: enforced`)',
          '- **Outcome:** `PERMITTED`',
          '- **Technical Why:** Prometheus/SNMP poller (`EPG-MONITORING`) initiates requests to `UDP/161` and `TCP/9100` on `EPG-DB`, matching Consumer->Provider `dPort`; reverse rule permits `sPort=161`/`9100` replies.',
          '- **Evidence Command:** `show zoning-rule scope 2818049 | grep -E "16390.*16388|16388.*16390"`'
        ].join('\n')
      },
      {
        term: 'ACI Contract Policy Exercises #05–#08 (Backup, Bastion, Shared AD & Role Inversion)',
        title: 'ACI Contract Policy Exercises #05–#08 (Backup, Bastion, Shared AD & Role Inversion)',
        detail: [
          '**ACI Contract Policy Exercise #05 — Backup Data Push (`EPG-DB` -> `EPG-BACKUP` TCP/9000):**',
          '- **Consumer EPG (`pcTag`):** `EPG-DB` (`pcTag 16388`, initiating backup stream)',
          '- **Provider EPG (`pcTag`):** `EPG-BACKUP` (`pcTag 16391`, backup storage target listening on `9000`)',
          '- **Filter (`proto/sPort/dPort/flags/direction`):** `tcp / sPort=any / dPort=9000 / stateful(est on rev) / bi (applyBoth=yes, revFltPorts=yes)`',
          '- **Scope:** `context` (`VRF-PROD`)',
          '- **VRF Enforcement:** `VRF-PROD` (`pcEnfPref: enforced`)',
          '- **Outcome:** `PERMITTED`',
          '- **Technical Why:** Even though `EPG-BACKUP` is an infrastructure service, the DB backup client initiates the TCP SYN toward `EPG-BACKUP:9000`—so `EPG-DB` MUST be Consumer (`fvRsCons`) and `EPG-BACKUP` MUST be Provider (`fvRsProv`).',
          '- **Evidence Command:** `show zoning-rule scope 2818049 | grep -E "16388.*16391|16391.*16388"`',
          '',
          '**ACI Contract Policy Exercise #06 — Bastion SSH/HTTPS Management (`EPG-BASTION` -> `EPG-APP`):**',
          '- **Consumer EPG (`pcTag`):** `EPG-BASTION` (`pcTag 16392`)',
          '- **Provider EPG (`pcTag`):** `EPG-APP` (`pcTag 16387`)',
          '- **Filter (`proto/sPort/dPort/flags/direction`):** `tcp / sPort=any / dPort=22,443 / stateful(est on rev) / bi (applyBoth=yes, revFltPorts=yes)`',
          '- **Scope:** `context` (`VRF-PROD`)',
          '- **VRF Enforcement:** `VRF-PROD` (`pcEnfPref: enforced`)',
          '- **Outcome:** `PERMITTED`',
          '- **Technical Why:** Jump hosts in `EPG-BASTION` consume `CON-BASTION-MGMT` (`TCP/22`, `TCP/443`) provided by `EPG-APP`, isolating admin SSH strictly to `pcTag 16392` while denying `EPG-WEB` (`16386`) SSH access.',
          '- **Evidence Command:** `show zoning-rule scope 2818049 | grep -E "16392.*16387|16387.*16392"`',
          '',
          '**ACI Contract Policy Exercise #07 — Shared Active Directory LDAP/LDAPS (`EPG-ERP-MFG` -> `EPG-SHARED-DNS-AD`):**',
          '- **Consumer EPG (`pcTag`):** `EPG-ERP-MFG` (`pcTag 16389`)',
          '- **Provider EPG (`pcTag`):** `EPG-SHARED-DNS-AD` (`global pcTag 16380`, `10.90.0.88`)',
          '- **Filter (`proto/sPort/dPort/flags/direction`):** `tcp / sPort=any / dPort=389,636 / stateful(est on rev) / bi (applyBoth=yes, revFltPorts=yes)`',
          '- **Scope:** `global` (with `shared` on `10.90.0.1/24` AND `10.104.1.1/24`)',
          '- **VRF Enforcement:** `VRF-PROD` (`enforced`) <-> `VRF-SHARED` (`enforced`)',
          '- **Outcome:** `PERMITTED`',
          '- **Technical Why:** `EPG-ERP-MFG` consumes `CON-SHARED-DNS-AD-IF` across tenants; leaked `10.104.1.0/24` (`BD-ERP-104`) and `10.90.0.0/24` routes plus `global` `pcTag 16380` rules permit LDAP/LDAPS authentication.',
          '- **Evidence Command:** `show zoning-rule scope 2818049 | grep 16380` and `show ip route 10.104.1.0/24 vrf TEN-SHARED:VRF-SHARED`',
          '',
          '**ACI Contract Policy Exercise #08 — Misconfigured Reverse Provider/Consumer (`CON-WEB-TO-APP` Swapped):**',
          '- **Consumer EPG (`pcTag`):** `EPG-APP` (`pcTag 16387`, bound as `fvRsCons` by mistake!)',
          '- **Provider EPG (`pcTag`):** `EPG-WEB` (`pcTag 16386`, bound as `fvRsProv` by mistake!)',
          '- **Filter (`proto/sPort/dPort/flags/direction`):** `tcp / sPort=any / dPort=8443 / stateful(est on rev) / bi (applyBoth=yes, revFltPorts=yes)`',
          '- **Scope:** `context` (`VRF-PROD`)',
          '- **VRF Enforcement:** `VRF-PROD` (`pcEnfPref: enforced`)',
          '- **Outcome:** `DENIED` (for real `EPG-WEB` client SYNs to `EPG-APP:8443`)',
          '- **Technical Why:** Swapping roles programs `16387 -> 16386 dPort=8443` and `16386 -> 16387 sPort=8443 est` in leaf TCAM. Real `EPG-WEB` client packets have `sPort=ephemeral, dPort=8443`, failing both rules and hitting `any -> any implicit deny`!',
          '- **Evidence Command:** `moquery -c fvRsProv -f \'fv.RsProv.dn*"EPG-WEB"\'` and `show zoning-rule scope 2818049 | grep -E "16386|16387"`'
        ].join('\n')
      },
      {
        term: 'Precondition & Operational Risk Warning',
        title: 'Precondition & Operational Risk Warning',
        detail: 'Preconditions: Confirm exact TCP/UDP initiator (`SYN` sender) and listening port (`dPort`) from application owners before assigning `fvRsCons` vs `fvRsProv` in Exercises #01–#08. Operational Risk: Reversing `fvRsCons`/`fvRsProv` on live contracts (`Exercise #08`) raises zero APIC faults while silently breaking production 3-tier traffic in hardware TCAM.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: Capture `moquery -c fvRsCons` and `moquery -c fvRsProv` state before changing Consumer/Provider bindings. If an inverted binding (`Exercise #08`) drops `EPG-WEB` -> `EPG-APP`, attach the corrected `fvRsCons` (`EPG-WEB`) and `fvRsProv` (`EPG-APP`) bindings first, verify `16386 -> 16387 dPort=8443` in `show zoning-rule`, and then delete the swapped bindings.'
      }
    ],
    cliConfigs: [
      {
        title: 'Verify Exercises #01–#07 Hardware Rules & Inter-VRF Routes on Node 111 (Simulated evidence)',
        label: 'Verify Exercises #01–#07 Hardware Rules & Inter-VRF Routes on Node 111 (Simulated evidence)',
        platform: PLAT_LEAF,
        code: `! # (Simulated evidence) Device tested: 0
! Verify VRF-PROD (scope 2818049) zoning-rules for Exercises #01-#07
show zoning-rule scope 2818049 | grep -E "16386|16387|16388|16389|16390|16391|16392|16380"

! Verify shared-service routes for Exercises #03 and #07
show ip route 10.90.0.0/24 vrf TEN-PRODUCTION:VRF-PROD
show ip route 10.101.1.0/24 vrf TEN-SHARED:VRF-SHARED
show ip route 10.104.1.0/24 vrf TEN-SHARED:VRF-SHARED`
      },
      {
        title: 'Detect Exercise #08 Role Inversion via APIC moquery & Leaf Filter Inspection (Simulated evidence)',
        label: 'Detect Exercise #08 Role Inversion via APIC moquery & Leaf Filter Inspection (Simulated evidence)',
        platform: PLAT_APIC,
        code: `! # (Simulated evidence) Device tested: 0
! Audit Exercise #08 misconfiguration: EPG-WEB mistakenly holds fvRsProv for CON-WEB-TO-APP
moquery -c fvRsProv -f 'fv.RsProv.dn*"EPG-WEB"' | egrep "dn|tnVzBrCPName"
moquery -c fvRsCons -f 'fv.RsCons.dn*"EPG-APP"' | egrep "dn|tnVzBrCPName"`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): Exercises `#01`–`#07` resolve to `PERMITTED` with matching `show zoning-rule` IDs (`16386->16387`, `16387->16388`, `any/16386/16389->16380`, `16390->16388`, `16388->16391`, `16392->16387`) and symmetric `VRF-PROD`/`VRF-SHARED` routes, while Exercise `#08` exposes `EPG-WEB` holding `fvRsProv` causing `DENIED` on real client `SYN`s to `TCP/8443`.',
    comparisonTable: {
      title: 'ACI Contract Policy Exercises #01–#08 Summary Matrix',
      headers: ['Exercise', 'Consumer (`pcTag`) -> Provider (`pcTag`)', 'Filter / Scope / VRF', 'Outcome & Key Reason'],
      rows: [
        ['`#01` Web -> App', '`EPG-WEB (16386)` -> `EPG-APP (16387)`', '`tcp/dPort=8443 est-rev`, `context`, `Enforced`', '`PERMITTED`: Forward `dPort=8443`, reverse `sPort=8443 est`'],
        ['`#02` App -> DB', '`EPG-APP (16387)` -> `EPG-DB (16388)`', '`tcp/dPort=5432 est-rev`, `context`, `Enforced`', '`PERMITTED`: `EPG-APP` is dual-role Provider & Consumer'],
        ['`#03` Clients -> DNS', '`EPG-WEB (16386)` -> `EPG-SHARED-DNS-AD (16380)`', '`udp+tcp/dPort=53`, `global`, `Enforced`', '`PERMITTED`: `global` + `vzCPIf` + bidirectional `shared` subnets'],
        ['`#04` Monitoring', '`EPG-MONITORING (16390)` -> `EPG-DB (16388)`', '`udp/161, tcp/9100`, `context`, `Enforced`', '`PERMITTED`: Poller initiates toward DB metrics ports'],
        ['`#05` Backup Push', '`EPG-DB (16388)` -> `EPG-BACKUP (16391)`', '`tcp/dPort=9000 est-rev`, `context`, `Enforced`', '`PERMITTED`: DB client initiates stream to backup listener'],
        ['`#06` Bastion Mgmt', '`EPG-BASTION (16392)` -> `EPG-APP (16387)`', '`tcp/22,443 est-rev`, `context`, `Enforced`', '`PERMITTED`: Jump host isolated admin access only'],
        ['`#07` Shared AD Auth', '`EPG-ERP-MFG (16389)` -> `EPG-SHARED-DNS-AD (16380)`', '`tcp/389,636 est-rev`, `global`, `Enforced`', '`PERMITTED`: Global `pcTag 16380` + `10.104.1.0/24` leaked'],
        ['`#08` Swapped Roles', '`EPG-APP (16387)` -> `EPG-WEB (16386)` (inverted!)', '`tcp/dPort=8443`, `context`, `Enforced`', '`DENIED`: Real `EPG-WEB -> EPG-APP:8443` hits implicit deny']
      ]
    },
    troubleshooting: [
      {
        symptom: 'In Exercise #05, backup control traffic from EPG-BACKUP succeeds, while bulk TCP/9000 data streams initiated by EPG-DB drop silently',
        causes: [
          'The engineer bound `EPG-BACKUP` as Consumer and `EPG-DB` as Provider for `TCP/9000`, assuming all backup flows initiate from the backup server.',
          'Because `EPG-DB` opens the TCP `SYN` to `EPG-BACKUP:9000`, `16388 -> 16391 dPort=9000` is missing from TCAM.'
        ],
        resolution: [
          'Inspect `tcpdump` / `netstat` on the DB server to verify which side calls `connect()` on `TCP/9000`.',
          'Rebind `CON-BACKUP-DATA` (`TCP/9000`) with `EPG-DB` as `fvRsCons` and `EPG-BACKUP` as `fvRsProv`.'
        ]
      },
      {
        symptom: 'In Exercise #07, EPG-ERP-MFG resolves DNS UDP/53 via vzAny, yet LDAPS TCP/636 to 10.90.0.88 fails',
        causes: [
          '`CON-SHARED-DNS-AD` filter included `UDP/53` and `TCP/53` only, omitting `TCP/389` and `TCP/636`, OR `BD-ERP-104` (`10.104.1.1/24`) lacked `scope=shared` for return routing.',
          'Note: Both `VRF-PROD` policy filters and bidirectional `shared` subnet flags are required.'
        ],
        resolution: [
          'Check `moquery -c vzEntry` under `CON-SHARED-DNS-AD` for `dFromPort=389` and `636`.',
          'Confirm `show ip route 10.104.1.0/24 vrf TEN-SHARED:VRF-SHARED` returns an active leaked route.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Auditing & Reproducing Exercises #01–#08 in EuroForge VRF-PROD & VRF-SHARED',
      objectives: [
        'Verify all 7 working production contract patterns (`#01`–`#07`) in `show zoning-rule` and `show ip route`.',
        'Diagnose and remediate role-inversion failure `#08` without deleting healthy bindings prematurely.'
      ],
      steps: [
        'Run `show zoning-rule scope 2818049` on `Node 111` and map every `Rule ID` to Exercises `#01`–`#07`.',
        'Verify `10.101.1.0/24` and `10.104.1.0/24` appear inside `VRF-SHARED` routing table for `#03` and `#07`.',
        'Audit `moquery -c fvRsProv` on `EPG-WEB` to catch Exercise `#08` inverted contracts in a pre-prod check.'
      ]
    },
    interviewQA: [
      {
        q: 'In Exercise #01 and #02, if `EPG-WEB` can reach `EPG-APP` (`TCP/8443`) and `EPG-APP` can reach `EPG-DB` (`TCP/5432`), can `EPG-WEB` reach `EPG-DB` directly?',
        a: 'B1-B2: No—ACI contracts are not transitive; `EPG-WEB` (`16386`) and `EPG-DB` (`16388`) have zero direct `zoning-rule` entries between them and are dropped by implicit deny. Senior Detail: Transitive reachability only happens at L7 if the application proxy running inside `EPG-APP` terminates the `8443` TLS session and initiates a new `5432` socket to `EPG-DB`. At L3/L4 leaf TCAM, `sclass 16386 -> dclass 16388` has no permit rule. Follow-up: What if `VRF-PROD` were mistakenly switched to `unenforced`? Then `16386 -> 16388` would be permitted immediately.',
        difficulty: 'Foundation'
      },
      {
        q: 'Why does Exercise #05 (Backup Data Stream) require `EPG-DB` to be Consumer even though `EPG-BACKUP` is conceptually the "backup service"?',
        a: 'B1-B2: ACI Consumer/Provider roles follow TCP/UDP connection initiation and listening ports, not business service labels. Senior Detail: Whenever the database backup agent initiates a socket to `EPG-BACKUP` listening on `TCP/9000`, `EPG-DB` uses an ephemeral `sPort` and targets `dPort=9000`—making `EPG-DB` the Consumer (`fvRsCons`) and `EPG-BACKUP` the Provider (`fvRsProv`). Follow-up: What if the backup appliance initiates control on `TCP/443` while the DB initiates data on `TCP/9000`? Split them into two contracts with opposite Consumer/Provider bindings.',
        difficulty: 'Intermediate'
      },
      {
        q: 'How do you prove Exercise #08 (swapped Consumer/Provider) within 60 seconds during an outage bridge?',
        a: 'B1-B2: Run `show zoning-rule` on the leaf and check which `pcTag` is `SrcEPG` vs `DstEPG` for `dPort=8443`—if `16387 -> 16386` holds `dPort=8443` instead of `16386 -> 16387`, the roles are inverted. Senior Detail: Pairing `show zoning-rule scope 2818049` with `show zoning-filter filter <id>` immediately reveals whether `dstFromPort=8443` sits on `16386 -> 16387` or `16387 -> 16386`, while `moquery -c fvRsProv` on `EPG-WEB` confirms the MIT misbinding with zero guesswork. Follow-up: Why did APIC show 100% health score during this outage? Because the MIT references resolved validly with no missing targets.',
        difficulty: 'Senior'
      },
      {
        q: 'Across Exercises #01 through #07, why is binding `CON-SHARED-DNS-AD` explicitly to `EPG-WEB` and `EPG-ERP-MFG` (or `vzAny` Consumer) safer than enabling `Preferred Group` across `VRF-PROD`?',
        a: 'B1-B2: `Preferred Group` opens unrestricted all-port communication between every `Included` EPG in `VRF-PROD`, whereas `CON-SHARED-DNS-AD` permits strictly `UDP/TCP 53` and `TCP/389, 636` toward `10.90.0.53`/`.88` only. Senior Detail: In Exercises `#01`–`#07`, EuroForge maintains strict least-privilege (`EPG-WEB` reaches `EPG-APP` only on `8443`, `EPG-BASTION` reaches `EPG-APP` only on `22,443`, and shared infrastructure opens only DNS/LDAP). Using `Preferred Group` to simplify shared services would accidentally allow `EPG-WEB` to connect directly to `EPG-DB` on `TCP/5432` or `EPG-ERP-MFG` on arbitrary ports. Follow-up: When is `Preferred Group` acceptable? Only as a temporary brownfield migration bridge with `EPG-DB` and `uSeg-PCI` kept `Excluded`.',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Cisco APIC Security Configuration Guide, Release 6.0(x)', url: REFS.apicSecurity60 },
      { label: 'Cisco ACI Troubleshooting Guide, Release 6.0(x)', url: REFS.aciTroubleshoot60 }
    ]
  });

  // =========================================================================
  // 12. aci5d3-con-exercises-09-to-17-policy-bugs
  // =========================================================================
  addTopic(cisco, CAT, SUB_CON, {
    id: 'aci5d3-con-exercises-09-to-17-policy-bugs',
    title: 'ACI Contract Policy Exercises #09–#17: Real-World ACI Contract Bugs & Policy Failures',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Diagnose ACI Contract Policy Exercises #09 through #17—exposing wrong L4 protocols, inverted port ranges, narrow scope, missing apply-both, wrong pcTag classification, Preferred Group surprises, unenforced VRFs, missing route leaks, and TCP ACK bypasses.',
    tags: ['Policy Bugs', 'Troubleshooting', 'Scope Bug', 'applyBoth', 'Preferred Group', 'ACK Bypass'],
    overview: 'Production ACI contract failures rarely look like syntax errors—every Managed Object in APIC may show `formed` and green health while real flows silently fail or silently bypass controls. **ACI Contract Policy Exercise #09** through **ACI Contract Policy Exercise #17** examine the nine most deceptive contract bugs encountered by senior EuroForge engineers: protocol typos (`#09`), inverted source/destination ports (`#10`), narrow `context` scope (`#11`), missing `apply-both` (`#12`), endpoint `pcTag` misclassification (`#13`), Preferred Group exclusion (`#14`), forgotten `unenforced` VRF (`#15`), missing inter-VRF route leak (`#16`), and the stateless TCP `ACK` bypass exception (`#17`).',
    keyConcepts: [
      { term: 'Exercises #09–#12: Filter & Subject Compilation Bugs', detail: '`ACI Contract Policy Exercise #09` (`udp` instead of `tcp` `5432`), `#10` (`sPort=8443` instead of `dPort=8443`), `#11` (`scope=context` blocking `VRF-DEV` -> `VRF-SHARED`), and `#12` (`applyBoth=no` omitting `vzOutTerm`) all compile clean MIT objects yet drop packets in leaf TCAM.' },
      { term: 'Exercises #13–#15: Classification & VRF Enforcement Surprises', detail: '`ACI Contract Policy Exercise #13` proves an intact contract still drops traffic if the server landed in the wrong EPG (`pcTag 16386` instead of `16387`); `#14` exposes why an `Excluded` EPG cannot reach an `Included` Preferred Group EPG; and `#15` catches an audit violation where `VRF-DEV` `unenforced` permits uncontracted flows.' },
      { term: 'Exercises #16–#17: Routing-Policy Split & Security Bypass Reality', detail: '`ACI Contract Policy Exercise #16` proves `zoning-rule` `permit` still fails when `BD-SHARED-DNS-AD` or `BD-DEV-201` misses `shared` subnet scope; `#17` demonstrates why forged TCP `ACK` packets from `EPG-APP:8443` bypass `stateful=yes` (`est`) leaf TCAM!' }
    ],
    architectureDetails: [
      {
        term: 'ACI Contract Policy Exercises #09–#13 (Protocol, Ports, Scope, Apply-Both & Classification)',
        title: 'ACI Contract Policy Exercises #09–#13 (Protocol, Ports, Scope, Apply-Both & Classification)',
        detail: [
          '**ACI Contract Policy Exercise #09 — Wrong Protocol (`UDP` vs `TCP` 5432):**',
          '- **Consumer EPG (`pcTag`):** `EPG-APP` (`pcTag 16387`)',
          '- **Provider EPG (`pcTag`):** `EPG-DB` (`pcTag 16388`)',
          '- **Filter (`proto/sPort/dPort/flags/direction`):** `udp / sPort=any / dPort=5432 / stateless / bi (applyBoth=yes, revFltPorts=yes)`',
          '- **Scope:** `context` (`VRF-PROD`)',
          '- **VRF Enforcement:** `VRF-PROD` (`pcEnfPref: enforced`)',
          '- **Outcome:** `DENIED` (for PostgreSQL `TCP/5432` traffic)',
          '- **Technical Why:** Leaf TCAM matches protocol `17 (UDP)`, whereas PostgreSQL sends protocol `6 (TCP)` `dPort=5432`, falling through to `any -> any implicit deny`.',
          '- **Evidence Command:** `show zoning-filter filter <id>` (observe `prot: udp` instead of `tcp`)',
          '',
          '**ACI Contract Policy Exercise #10 — Inverted Source/Destination Port Range (`sPort=8443`):**',
          '- **Consumer EPG (`pcTag`):** `EPG-WEB` (`pcTag 16386`)',
          '- **Provider EPG (`pcTag`):** `EPG-APP` (`pcTag 16387`)',
          '- **Filter (`proto/sPort/dPort/flags/direction`):** `tcp / sPort=8443 / dPort=any / stateful(est on rev) / bi (applyBoth=yes, revFltPorts=yes)`',
          '- **Scope:** `context` (`VRF-PROD`)',
          '- **VRF Enforcement:** `VRF-PROD` (`pcEnfPref: enforced`)',
          '- **Outcome:** `DENIED`',
          '- **Technical Why:** The engineer populated `sFromPort=8443` instead of `dFromPort=8443`. Forward rule expects `EPG-WEB` to use source port `8443`, so real client connections (`sPort=ephemeral, dPort=8443`) hit `implicit deny`.',
          '- **Evidence Command:** `moquery -c vzEntry -f \'vz.Entry.dn*"CON-WEB-TO-APP"\'` and `show zoning-filter filter <id>`',
          '',
          '**ACI Contract Policy Exercise #11 — Narrow `context` Scope Blocking Inter-VRF Shared Service:**',
          '- **Consumer EPG (`pcTag`):** `EPG-DEV-APP` (`pcTag 16395` in `VRF-DEV`)',
          '- **Provider EPG (`pcTag`):** `EPG-SHARED-DNS-AD` (`pcTag 16380` in `VRF-SHARED`)',
          '- **Filter (`proto/sPort/dPort/flags/direction`):** `udp+tcp / sPort=any / dPort=53 / bi (revFltPorts=yes)`',
          '- **Scope:** `context` (BUG: must be `global`!)',
          '- **VRF Enforcement:** `VRF-DEV` (`enforced`) <-> `VRF-SHARED` (`enforced`)',
          '- **Outcome:** `DENIED`',
          '- **Technical Why:** Because `scope=context` limits resolution to a single VRF, APIC refuses to program inter-VRF `zoning-rules` between `VRF-DEV` and `VRF-SHARED`, dropping queries at `VRF-DEV`.',
          '- **Evidence Command:** `moquery -c vzBrCP -f \'vz.BrCP.name=="CON-SHARED-DNS-AD"\'` (`scope: context`) and `show zoning-rule scope <vrf-dev-vnid>`',
          '',
          '**ACI Contract Policy Exercise #12 — Missing Subject `apply-both` (`vzInTerm` Only):**',
          '- **Consumer EPG (`pcTag`):** `EPG-WEB` (`pcTag 16386`)',
          '- **Provider EPG (`pcTag`):** `EPG-APP` (`pcTag 16387`)',
          '- **Filter (`proto/sPort/dPort/flags/direction`):** `tcp / sPort=any / dPort=8443 / uni (applyBoth=no, vzInTerm only, vzOutTerm empty)`',
          '- **Scope:** `context` (`VRF-PROD`)',
          '- **VRF Enforcement:** `VRF-PROD` (`pcEnfPref: enforced`)',
          '- **Outcome:** `DENIED` (return `SYN-ACK` / `ACK` from `EPG-APP` -> `EPG-WEB` dropped!)',
          '- **Technical Why:** Forward `SYN` reaches `EPG-APP`, but because `vzOutTerm` is empty, `EPG-APP` (`16387`) -> `EPG-WEB` (`16386`) return packets have zero TCAM `permit` rule and drop at `Node 111`.',
          '- **Evidence Command:** `show zoning-rule scope 2818049 | grep -E "16386|16387"` (only `16386 -> 16387 uni` present!)',
          '',
          '**ACI Contract Policy Exercise #13 — Correct Contract With Wrong EPG Classification:**',
          '- **Consumer EPG (`pcTag`):** Actual host landed in `EPG-WEB` (`pcTag 16386`) instead of intended `EPG-APP` (`pcTag 16387`)',
          '- **Provider EPG (`pcTag`):** `EPG-DB` (`pcTag 16388`)',
          '- **Filter (`proto/sPort/dPort/flags/direction`):** `tcp / sPort=any / dPort=5432 / bi` (on `16387 -> 16388` only!)',
          '- **Scope:** `context` (`VRF-PROD`)',
          '- **VRF Enforcement:** `VRF-PROD` (`pcEnfPref: enforced`)',
          '- **Outcome:** `DENIED`',
          '- **Technical Why:** `CON-APP-TO-DB` is healthy (`16387 -> 16388 permit`), yet the mis-cabled/wrongly tagged App server (`10.102.1.20` on `vlan-101`) is stamped `sclass=16386`, which has no rule to `16388`!',
          '- **Evidence Command:** `show endpoint ip 10.102.1.20` (observe `sclass 16386` instead of `16387`)'
        ].join('\n')
      },
      {
        term: 'ACI Contract Policy Exercises #14–#17 (PrefGrp, Unenforced Audit, Route Leak & ACK Bypass)',
        title: 'ACI Contract Policy Exercises #14–#17 (PrefGrp, Unenforced Audit, Route Leak & ACK Bypass)',
        detail: [
          '**ACI Contract Policy Exercise #14 — Preferred Group Exclusion Surprise:**',
          '- **Consumer EPG (`pcTag`):** `EPG-MONITORING` (`pcTag 16390`, `prefGrMemb: exclude`)',
          '- **Provider EPG (`pcTag`):** `EPG-ERP-MFG` (`pcTag 16389`, `prefGrMemb: include`)',
          '- **Filter (`proto/sPort/dPort/flags/direction`):** None (relying mistakenly on `Preferred Group`)',
          '- **Scope:** `context` (`VRF-PROD`)',
          '- **VRF Enforcement:** `VRF-PROD` (`enforced`, `Preferred Group: enabled`)',
          '- **Outcome:** `DENIED`',
          '- **Technical Why:** Preferred Group permits communication **only** between pairs of `Included` EPGs. Because `EPG-MONITORING` is `Excluded`, it hits `implicit deny` toward `EPG-ERP-MFG` until an explicit contract is attached.',
          '- **Evidence Command:** `moquery -c fvAEPg -f \'fv.AEPg.dn*"TEN-PRODUCTION"\' | egrep "dn|prefGrMemb"`',
          '',
          '**ACI Contract Policy Exercise #15 — Unenforced VRF Audit Finding (Silent Bypass):**',
          '- **Consumer EPG (`pcTag`):** `EPG-DEV-APP` (`pcTag 16395`)',
          '- **Provider EPG (`pcTag`):** `EPG-DEV-DB` (`pcTag 16399`)',
          '- **Filter (`proto/sPort/dPort/flags/direction`):** None (`0` contracts attached!)',
          '- **Scope:** `N/A`',
          '- **VRF Enforcement:** `VRF-DEV` (`pcEnfPref: unenforced` — left open after migration!)',
          '- **Outcome:** `PERMITTED` (Critical Security Audit Violation!)',
          '- **Technical Why:** `VRF-DEV` (`unenforced`) installs a VRF-wide `any -> any permit` rule, allowing `EPG-DEV-APP` full unrestricted port access to `EPG-DEV-DB` despite zero contracts.',
          '- **Evidence Command:** `moquery -c fvCtx -f \'fv.Ctx.name=="VRF-DEV"\'` (`pcEnfPref: unenforced`) and `show zoning-rule scope <vrf-dev-vnid>`',
          '',
          '**ACI Contract Policy Exercise #16 — Policy Present Without Inter-VRF Routing (`shared` Missing):**',
          '- **Consumer EPG (`pcTag`):** `EPG-DEV-APP` (`pcTag 16395`, `BD-DEV-201` `10.201.1.1/24` missing `shared` flag)',
          '- **Provider EPG (`pcTag`):** `EPG-SHARED-DNS-AD` (`global pcTag 16380`, `BD-SHARED-DNS-AD` `10.90.0.1/24` `shared,public`)',
          '- **Filter (`proto/sPort/dPort/flags/direction`):** `udp+tcp / sPort=any / dPort=53 / bi (revFltPorts=yes)`',
          '- **Scope:** `global`',
          '- **VRF Enforcement:** `VRF-DEV` (`enforced`) <-> `VRF-SHARED` (`enforced`)',
          '- **Outcome:** `DENIED` (End-to-end flow fails at return L3 lookup!)',
          '- **Technical Why:** `zoning-rule` `permit` entries exist cleanly in both VRFs, and `VRF-DEV` reaches `10.90.0.53`, yet `VRF-SHARED` drops DNS return packets because `10.201.1.1/24` lacks `scope: shared`—leaving no route to `10.201.1.0/24` in `VRF-SHARED`.',
          '- **Evidence Command:** `show ip route 10.201.1.0/24 vrf TEN-SHARED:VRF-SHARED` (Route not found)',
          '',
          '**ACI Contract Policy Exercise #17 — Stateful TCP ACK-Bypass Exception (`est` Flag Abuse):**',
          '- **Consumer EPG (`pcTag`):** `EPG-WEB` (`pcTag 16386`, target of rogue reverse packet)',
          '- **Provider EPG (`pcTag`):** `EPG-APP` (`pcTag 16387`, compromised server sends unsolicited `sPort=8443, Flags=ACK` toward `16386`)',
          '- **Filter (`proto/sPort/dPort/flags/direction`):** `tcp / sPort=any / dPort=8443 / stateful=yes (reverse: sPort=8443, tcpFlags=est) / bi`',
          '- **Scope:** `context` (`VRF-PROD`)',
          '- **VRF Enforcement:** `VRF-PROD` (`pcEnfPref: enforced`)',
          '- **Outcome:** `PERMITTED` (at leaf TCAM despite zero prior TCP handshake!)',
          '- **Technical Why:** CloudScale ASICs do not maintain a 5-tuple session state table; `stateful=yes` only checks `ACK`/`RST` bits (`est`). A rogue `EPG-APP` host spoofing `sPort=8443` with `ACK=1` matches `Filter 13` and enters `EPG-WEB` unimpeded unless an NGFW (`FW-ALPHA-HA`) inspects the flow.',
          '- **Evidence Command:** `show zoning-filter filter 13` (`tcpFlags: est`) and ELAM/SPAN packet capture showing `ACK` without `SYN`'
        ].join('\n')
      },
      {
        term: 'Precondition & Operational Risk Warning',
        title: 'Precondition & Operational Risk Warning',
        detail: 'Preconditions: Always verify protocol (`tcp`/`udp`), `sPort`/`dPort` orientation, `scope`, `applyBoth`, `pcTag` classification (`show endpoint`), and `VRF` routes (`show ip route vrf`) together rather than trusting APIC green health scores alone. Operational Risk: Leaving `VRF-DEV` in `unenforced` (`#15`) or assuming `stateful=yes` blocks unsolicited `ACK` / `UDP` payloads (`#17`) exposes workloads to silent lateral movement.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: Before remediating bugs `#09`–`#16` in production (especially switching `#15` from `unenforced` to `enforced`), export `fvTenant` JSON and stage contracts + `shared` subnets first; if hardening breaks an undocumented flow, toggle the specific `prefGrMemb` or revert the edited `vzFilter`/`vzBrCP` JSON subtree atomically.'
      }
    ],
    cliConfigs: [
      {
        title: 'Diagnostic Audit Script for Exercises #09–#15 on APIC (Simulated evidence)',
        label: 'Diagnostic Audit Script for Exercises #09–#15 on APIC (Simulated evidence)',
        platform: PLAT_APIC,
        code: `! # (Simulated evidence) Device tested: 0
! Audit Exercise #09/#10 (protocol & sFromPort vs dFromPort), #11 (scope), #14/#15 (PrefGrp & VRF enforced)
moquery -c vzEntry -f 'vz.Entry.dn*"TEN-PRODUCTION"' | egrep "dn|prot|sFromPort|dFromPort|stateful"
moquery -c vzBrCP | egrep "dn|scope"
moquery -c fvCtx | egrep "dn|pcEnfPref"`
      },
      {
        title: 'Leaf-Side Verification for Exercises #12, #13, #16, and #17 on Node 111 (Simulated evidence)',
        label: 'Leaf-Side Verification for Exercises #12, #13, #16, and #17 on Node 111 (Simulated evidence)',
        platform: PLAT_LEAF,
        code: `! # (Simulated evidence) Device tested: 0
! Check #12 (missing reverse rule), #13 (endpoint pcTag), #16 (missing leaked route), #17 (est filter)
show zoning-rule scope 2818049 | grep -E "16386|16387"
show endpoint ip 10.102.1.20
show ip route 10.201.1.0/24 vrf TEN-SHARED:VRF-SHARED
show zoning-filter filter 13`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): APIC `moquery` and `Node 111` checks expose each of the 9 bugs deterministically (`prot: udp`, `sFromPort: 8443`, `scope: context`, `uni` missing reverse rule, `sclass 16386` mismatch, `prefGrMemb: exclude`, `pcEnfPref: unenforced`, missing `10.201.1.0/24` in `VRF-SHARED`, and stateless `tcpFlags: est` matching unsolicited `ACK`s).',
    comparisonTable: {
      title: 'ACI Contract Policy Exercises #09–#17 Bug Classification Matrix',
      headers: ['Exercise', 'Root Defect', 'Outcome', 'Primary Verification Command'],
      rows: [
        ['`#09` Wrong Protocol', '`prot: udp` instead of `tcp` `5432`', '`DENIED`', '`show zoning-filter filter <id>`'],
        ['`#10` Inverted Ports', '`sPort=8443` instead of `dPort=8443`', '`DENIED`', '`moquery -c vzEntry` / `show zoning-filter`'],
        ['`#11` Narrow Scope', '`scope=context` across VRFs', '`DENIED`', '`moquery -c vzBrCP` (`scope`)'],
        ['`#12` No `apply-both`', '`vzInTerm` only; `vzOutTerm` empty', '`DENIED` (return)', '`show zoning-rule` (`Dir: uni`)'],
        ['`#13` Wrong `pcTag`', 'App host landed in `EPG-WEB` (`16386`)', '`DENIED`', '`show endpoint ip <host>`'],
        ['`#14` PrefGrp Exclude', '`Excluded` EPG -> `Included` EPG', '`DENIED`', '`moquery -c fvAEPg` (`prefGrMemb`)'],
        ['`#15` Unenforced VRF', '`VRF-DEV` `pcEnfPref: unenforced`', '`PERMITTED` (Audit fail)', '`moquery -c fvCtx` (`pcEnfPref`)'],
        ['`#16` Missing Route Leak', 'Consumer `fvSubnet` missing `shared`', '`DENIED` (L3 return)', '`show ip route <cidr> vrf TEN-SHARED:VRF-SHARED`'],
        ['`#17` TCP ACK Bypass', 'Forged `sPort=8443 ACK` hits `est`', '`PERMITTED` (Bypass)', '`show zoning-filter` (`tcpFlags: est`)']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Engineers observe TCP SYN reaching EPG-DB (Exercise #09/#12) or DNS server (Exercise #16) in packet captures, yet client application hangs on connect',
        causes: [
          'In `#12`, `vzInTerm` permitted the forward `SYN`, while empty `vzOutTerm` dropped the `SYN-ACK` at the leaf.',
          'In `#16`, `VRF-DEV` routed the forward packet to `10.90.0.53`, while `VRF-SHARED` lacked a `shared` return route to `10.201.1.0/24`.'
        ],
        resolution: [
          'Verify bidirectional `show zoning-rule` entries (`16386->16387` AND `16387->16386`) for `#12`.',
          'Run `show ip route <consumer-cidr> vrf TEN-SHARED:VRF-SHARED` for `#16` and enable `shared` on the consumer `fvSubnet`.'
        ]
      },
      {
        symptom: 'Security scanner reports unexpected lateral TCP reachability between EPG-DEV-APP and EPG-DEV-DB despite zero contracts configured',
        causes: [
          'Either `VRF-DEV` was left in `pcEnfPref: unenforced` (`#15`), or both EPGs sit inside an enabled `Preferred Group`.',
          'Alternatively, if traffic came from a compromised Provider using `sPort=<service> ACK`, it matched a stateless `est` reverse rule (`#17`).'
        ],
        resolution: [
          'Audit `fvCtx.pcEnfPref` and `vzAny.prefGrMemb` across all VRFs via `moquery`.',
          'Enforce `VRF-DEV` (`pcEnfPref: enforced`) with explicit contracts, and place `FW-ALPHA-HA` PBR at high-trust boundaries where forged-ACK / L7 protection is mandatory.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Bug-Hunting Exercises #09–#17 via moquery, show zoning-rule & show endpoint',
      objectives: [
        'Distinguish APIC-level configuration bugs (`#09`–`#11`, `#14`–`#16`) from data-plane classification (`#13`) and hardware stateless behavior (`#17`).',
        'Build a repeatable pre-audit CLI checklist covering `fvCtx`, `vzBrCP`, `vzEntry`, `fvSubnet`, and `show zoning-rule`.'
      ],
      steps: [
        'Execute the APIC audit `moquery` commands to verify `prot`, `sFromPort`/`dFromPort`, `scope`, `prefGrMemb`, and `pcEnfPref`.',
        'On `Node 111`, correlate `show endpoint ip` (`sclass`) with `show zoning-rule` and `show zoning-filter` for Exercises `#12`, `#13`, and `#17`.',
        'Confirm both `VRF-DEV` and `VRF-SHARED` contain symmetric leaked prefixes via `show ip route vrf` (`#16`).'
      ]
    },
    interviewQA: [
      {
        q: 'In Exercise #12 (`applyBoth=no` with `vzInTerm` only), why does `tcpdump` on the Provider server show the incoming `SYN` arriving, making engineers think "the network is fine"?',
        a: 'B1-B2: Because the forward rule allows the `SYN` in, so the server receives it and sends a `SYN-ACK`—which is then silently dropped by the leaf because no reverse rule exists in `vzOutTerm`. Senior Detail: `show zoning-rule` shows only `uni` (`16386 -> 16387`) without `16387 -> 16386`. If `tcpdump` on the client shows zero `SYN-ACK` returning while the server sees `SYN`, checking `show zoning-rule` on the server leaf immediately reveals the missing return rule. Follow-up: How do you fix it cleanly? Enable `Apply Both Directions` + `Reverse Filter Ports` (or populate `vzOutTerm` with `sPort=8443`).',
        difficulty: 'Intermediate'
      },
      {
        q: 'In Exercise #13, the contract between `EPG-APP` (`16387`) and `EPG-DB` (`16388`) is 100% correct—why does the App server still fail to reach the DB?',
        a: 'B1-B2: Because the App server’s packets were classified into the wrong EPG (`pcTag`) when entering the leaf, so the contract’s `16387 -> 16388` rule never matches them. Senior Detail: A wrong static port VLAN (`vlan-101` instead of `vlan-102`), stale VMM port-group, or overly broad `uSeg` attribute stamps the App server’s frames with `sclass 16386` (`EPG-WEB`) instead of `16387`. Always run `show endpoint ip <src-ip>` and `show endpoint ip <dst-ip>` to verify actual hardware `sclass`/`dclass` before editing contracts. Follow-up: What else breaks when `vlan-101` is used? The host may even get ARP/gateway behavior from the wrong BD.',
        difficulty: 'Senior'
      },
      {
        q: 'How does Exercise #17 (TCP ACK-Bypass) demonstrate the architectural boundary between ACI leaf TCAM and `FW-ALPHA-HA`?',
        a: 'B1-B2: ACI leaf TCAM cannot verify whether a TCP 3-way handshake actually happened—it only inspects TCP header bits (`ACK`/`RST`), whereas `FW-ALPHA-HA` tracks full session state. Senior Detail: When `CON-WEB-TO-APP` sets `stateful=yes`, reverse rule `16387 -> 16386` checks `sPort=8443` and `tcpFlags=est`. A compromised server in `EPG-APP` can send forged `ACK` packets from `sPort=8443` straight through the leaf into `EPG-WEB`. Only steering cross-zone traffic through `FW-ALPHA-HA` via PBR enforces true 5-tuple TCP handshake and sequence tracking. Follow-up: What about UDP contracts? UDP has zero flags, so reverse `sPort=53` is completely open.',
        difficulty: 'Architecture Defense'
      },
      {
        q: 'Comparing Exercises #11, #13, and #16, which diagnostic sequence separates a `scope` bug, a `pcTag` classification bug, and a missing `shared` route leak in under two minutes?',
        a: 'B1-B2: Check `show endpoint ip` first (`#13`), then `show zoning-rule` (`#11`), and finally `show ip route vrf` on both VRFs (`#16`). Senior Detail: In Exercise `#13`, `show endpoint ip` immediately reveals the wrong `sclass` (`16386` instead of `16387`) even though `zoning-rule` looks healthy. In Exercise `#11`, `show zoning-rule` lacks the `16380` inter-VRF permit rules because `scope=context` blocked compilation. In Exercise `#16`, both `show endpoint` and `show zoning-rule` pass, yet `show ip route vrf TEN-SHARED:VRF-SHARED` shows the consumer CIDR missing due to an omitted `shared` flag. Follow-up: Which command confirms the exact APIC `scope` attribute? `moquery -c vzBrCP`.',
        difficulty: 'Senior'
      }
    ],
    references: [
      { label: 'Cisco ACI Troubleshooting Guide, Release 6.0(x)', url: REFS.aciTroubleshoot60 },
      { label: 'Cisco APIC Security Configuration Guide, Release 6.0(x)', url: REFS.apicSecurity60 }
    ]
  });

  // =========================================================================
  // 13. aci5d3-con-exercises-18-to-25-defensive
  // =========================================================================
  addTopic(cisco, CAT, SUB_CON, {
    id: 'aci5d3-con-exercises-18-to-25-defensive',
    title: 'ACI Contract Policy Exercises #18–#25: Defensive Microsegmentation, Taboo, L3Out & NGFW Boundaries',
    level: 'Expert',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Evaluate defensive & boundary policy patterns in ACI Contract Policy Exercises #18 through #25 across Production-to-OT isolation, PCI/R&D intra-EPG lockdown, vzAny shared DNS, Taboo precedence, L3Out EXTEPG classification, PBR asymmetry, and NGFW inspection boundaries.',
    tags: ['Defensive Policy', 'OT Isolation', 'Intra-EPG', 'Taboo', 'L3Out EXTEPG', 'PBR', 'NGFW Boundary'],
    overview: 'At senior/architect depth, ACI policy validation moves beyond basic 3-tier permits into **defensive segmentation and cross-boundary enforcement**: air-gapping `TEN-PRODUCTION` from `TEN-OT-MFG` (`#18`), locking down lateral movement inside PCI/R&D (`#19`), safely deploying `vzAny` for shared DNS (`#20`), understanding `vzTaboo` precedence (`#21`) and multi-provider contract ordering (`#22`), catching L3Out `EXTEPG` classification (`pcTag 15` vs `16401`) drops (`#23`), handling asymmetric Service Graph PBR redirects (`#24`), and defining the exact L4-vs-L7 inspection boundary with `FW-ALPHA-HA` (`#25`).',
    keyConcepts: [
      { term: 'Exercises #18–#20: Hard Perimeter, Lateral Lockdown & Safe `vzAny`', detail: '`ACI Contract Policy Exercise #18` verifies zero leaked routes and zero global contracts block `EPG-ERP-MFG` -> `EPG-OT-PLC` by default; `#19` proves `pcEnfPref=isolated` blocks lateral peer traffic inside `uSeg-PCI`; `#20` proves `vzAny` Consumer to `CON-SHARED-DNS-AD` opens DNS safely without exposing `VRF-PROD` east-west.' },
      { term: 'Exercises #21–#23: Taboo Precedence, Multi-Provider Ordering & L3Out `EXTEPG`', detail: '`ACI Contract Policy Exercise #21` shows `vzTaboo` overriding a broad permit on `TCP/8080`; `#22` demonstrates multi-provider contract subject `prio` ordering; `#23` diagnoses why omitting `External Subnets for External EPG` drops `EXTEPG-CORP-WAN` (`172.16.0.0/12`) traffic classified as default `pcTag 15`.' },
      { term: 'Exercises #24–#25: PBR Asymmetry & NGFW L7 Inspection Boundary', detail: '`ACI Contract Policy Exercise #24` isolates why symmetric PBR hashing through `FW-ALPHA-HA` fails when return traffic bypasses the firewall; `#25` contrasts L4 leaf TCAM `PERMITTED` vs L7 DPI/IPS `DENIED` at `FW-ALPHA-HA`.' }
    ],
    architectureDetails: [
      {
        term: 'ACI Contract Policy Exercises #18–#21 (OT Isolation, PCI Intra-EPG, Safe vzAny & Taboo)',
        title: 'ACI Contract Policy Exercises #18–#21 (OT Isolation, PCI Intra-EPG, Safe vzAny & Taboo)',
        detail: [
          '**ACI Contract Policy Exercise #18 — Production -> OT Denied Defensive Baseline:**',
          '- **Consumer EPG (`pcTag`):** `EPG-ERP-MFG` (`pcTag 16389` in `VRF-PROD`)',
          '- **Provider EPG (`pcTag`):** `EPG-OT-PLC` (`pcTag 16396` in `VRF-OT`)',
          '- **Filter (`proto/sPort/dPort/flags/direction`):** None (no global contract, no `shared` BD subnets)',
          '- **Scope:** `N/A` (isolated VRFs `VRF-PROD` vs `VRF-OT`)',
          '- **VRF Enforcement:** `VRF-PROD` (`enforced`) / `VRF-OT` (`enforced`)',
          '- **Outcome:** `DENIED`',
          '- **Technical Why:** Separate VRF RIBs contain zero leaked prefixes between `10.104.1.0/24` and `10.30.1.0/24`, and zero `global` contracts exist—enforcing air-gapped IT/OT segmentation unless explicitly routed via an inspected OT DMZ firewall.',
          '- **Evidence Command:** `show ip route 10.30.1.0/24 vrf TEN-PRODUCTION:VRF-PROD` and `show zoning-rule scope 2818049 | grep 16396`',
          '',
          '**ACI Contract Policy Exercise #19 — Intra-EPG Isolation for PCI/R&D (`uSeg-PCI`):**',
          '- **Consumer EPG (`pcTag`):** `uSeg-PCI` (`pcTag 16393`, `10.103.1.50`)',
          '- **Provider EPG (`pcTag`):** `uSeg-PCI` (`pcTag 16393`, `10.103.1.51`)',
          '- **Filter (`proto/sPort/dPort/flags/direction`):** `any / intra-EPG implicit (pcEnfPref: isolated)`',
          '- **Scope:** `context` (`VRF-PROD`)',
          '- **VRF Enforcement:** `VRF-PROD` (`enforced`), `uSeg-PCI` (`pcEnfPref: isolated`)',
          '- **Outcome:** `DENIED` (lateral peer-to-peer inside `uSeg-PCI` blocked; gateway `10.103.1.1` still reachable!)',
          '- **Technical Why:** `pcEnfPref: isolated` installs `16393 -> 16393 deny` in leaf TCAM and DVS PVLAN isolation on `VCENTER-ALPHA-01`, halting lateral ransomware/SMB (`TCP/445`) movement between co-located PCI nodes.',
          '- **Evidence Command:** `show zoning-rule scope 2818049 | grep -E "16393.*16393"` and `moquery -c fvAEPg -f \'fv.AEPg.name=="uSeg-PCI"\'`',
          '',
          '**ACI Contract Policy Exercise #20 — `vzAny` Consuming Shared DNS Safely:**',
          '- **Consumer EPG (`pcTag`):** `VRF-PROD/vzAny` (`pcTag 0/any`, via `vzRsAnyToConsIf` -> `CON-SHARED-DNS-AD-IF`)',
          '- **Provider EPG (`pcTag`):** `EPG-SHARED-DNS-AD` (`global pcTag 16380`, `10.90.0.53`)',
          '- **Filter (`proto/sPort/dPort/flags/direction`):** `udp+tcp / sPort=any / dPort=53 / stateless(udp), est-rev(tcp) / bi (revFltPorts=yes)`',
          '- **Scope:** `global` (`shared` on `10.90.0.1/24` + consumer subnets)',
          '- **VRF Enforcement:** `VRF-PROD` (`enforced`, `vzAny` Consumer-only) <-> `VRF-SHARED` (`enforced`)',
          '- **Outcome:** `PERMITTED` (for DNS to `16380`; intra-VRF `EPG-WEB -> EPG-DB` remains `DENIED`!)',
          '- **Technical Why:** Binding `vzAny` strictly as Consumer (`vzRsAnyToConsIf`) creates one `any -> 16380` TCAM rule per filter without creating any `any -> any` intra-VRF permit rules.',
          '- **Evidence Command:** `moquery -c vzRsAnyToProv -f \'vz.RsAnyToProv.dn*"VRF-PROD"\'` (empty) and `show zoning-rule scope 2818049 | grep 16380`',
          '',
          '**ACI Contract Policy Exercise #21 — Taboo Explicit Deny Interaction (`TABOO-DENY-HTTP-8080`):**',
          '- **Consumer EPG (`pcTag`):** `EPG-WEB` (`pcTag 16386`)',
          '- **Provider EPG (`pcTag`):** `EPG-APP` (`pcTag 16387`, `fvRsProtBy: TABOO-DENY-HTTP-8080`)',
          '- **Filter (`proto/sPort/dPort/flags/direction`):** Broad permit `tcp / dPort=8000-8999` vs Taboo `tcp / dPort=8080 / deny`',
          '- **Scope:** `context` (`VRF-PROD`)',
          '- **VRF Enforcement:** `VRF-PROD` (`enforced`)',
          '- **Outcome:** `DENIED` on `TCP/8080` (while `TCP/8443` remains `PERMITTED`)',
          '- **Technical Why:** `vzTaboo` programs `src=any -> dst=16387 dPort=8080 action=deny` at higher TCAM priority than standard contract permits—carving out `8080` from `8000–8999` for *all* sources.',
          '- **Evidence Command:** `show zoning-rule scope 2818049 | grep -E "16387|taboo|deny"`'
        ].join('\n')
      },
      {
        term: 'ACI Contract Policy Exercises #22–#25 (Multi-Provider Ordering, L3Out EXTEPG, PBR & NGFW)',
        title: 'ACI Contract Policy Exercises #22–#25 (Multi-Provider Ordering, L3Out EXTEPG, PBR & NGFW)',
        detail: [
          '**ACI Contract Policy Exercise #22 — Multi-Provider `CON` Priority Ordering (`CON-BASTION-MGMT` vs `CON-APP-LOG`):**',
          '- **Consumer EPG (`pcTag`):** `EPG-BASTION` (`pcTag 16392`)',
          '- **Provider EPG (`pcTag`):** `EPG-APP` (`pcTag 16387`) & `EPG-DB` (`pcTag 16388`) providing multiple overlapping subjects (`prio=level1` permit `TCP/22` vs `prio=level2` `redirect`/`log`)',
          '- **Filter (`proto/sPort/dPort/flags/direction`):** `tcp / sPort=any / dPort=22 / stateful(est on rev) / bi` (`prio=level1` on `CON-BASTION-MGMT`, `dPort=22` vs `CON-APP-LOG` `log` directive)',
          '- **Scope:** `context` (`VRF-PROD`)',
          '- **VRF Enforcement:** `VRF-PROD` (`enforced`)',
          '- **Outcome:** `PERMITTED` (follows highest-priority matching subject rule deterministically; unmatched ports `DENIED`)',
          '- **Technical Why:** When multiple contracts match the same `(sclass, dclass, filter)` tuple, leaf TCAM prioritizes explicit subject `prio` (`level1` > `level2` > `level3` > `default`) and `deny/redirect` precedence deterministically—preventing unintended `redirect` or `log` bypass when priorities align.',
          '- **Evidence Command:** `show zoning-rule scope 2818049 | grep -E "16392.*16387"` and `moquery -c vzSubj | egrep "dn|prio"`',
          '',
          '**ACI Contract Policy Exercise #23 — L3Out `EXTEPG` Consumer Contract Failure (`pcTag 15` vs `16401`):**',
          '- **Consumer EPG (`pcTag`):** External client `172.16.40.10` via `L3OUT-WAN-BGP` (`EXTEPG-CORP-WAN` intended `pcTag 16401`, actually classified `pcTag 15`!)',
          '- **Provider EPG (`pcTag`):** `EPG-WEB` (`pcTag 16386`, `CON-WAN-TO-WEB`)',
          '- **Filter (`proto/sPort/dPort/flags/direction`):** `tcp / sPort=any / dPort=443 / stateful(est on rev) / bi` (bound to `16401 -> 16386`)',
          '- **Scope:** `context` (`VRF-PROD`)',
          '- **VRF Enforcement:** `VRF-PROD` (`enforced`)',
          '- **Outcome:** `DENIED`',
          '- **Technical Why:** `EXTEPG-CORP-WAN` (`l3extInstP`) had `172.16.0.0/12` omitted from `External Subnets for External EPG` (`l3extSubnet` `import-security`), while a catch-all `0.0.0.0/0` `EXTEPG-DEFAULT` (`pcTag 15`) captured `172.16.40.10`. Because `CON-WAN-TO-WEB` allows `16401 -> 16386` (not `15 -> 16386`), border leaf `Node 115` drops the packet.',
          '- **Evidence Command:** `show zoning-rule scope 2818049 | grep -E "16401|16386|15"` and `moquery -c l3extSubnet -f \'l3ext.Subnet.dn*"L3OUT-WAN-BGP"\'`',
          '',
          '**ACI Contract Policy Exercise #24 — Asymmetric Policy Redirect (PBR) Impact (`FW-ALPHA-HA`):**',
          '- **Consumer EPG (`pcTag`):** `EPG-WEB` (`pcTag 16386`)',
          '- **Provider EPG (`pcTag`):** `EPG-APP` (`pcTag 16387`)',
          '- **Filter (`proto/sPort/dPort/flags/direction`):** `tcp / dPort=8443 / action=redir (PBR to 10.10.250.10) / uni or asymmetric PBR` (forward subject redirects via `FW-ALPHA-HA`, reverse path returns directly `16387 -> 16386` without PBR or hits split vPC hash!)',
          '- **Scope:** `context` (`VRF-PROD`)',
          '- **VRF Enforcement:** `VRF-PROD` (`enforced`)',
          '- **Outcome:** `DENIED` (dropped by stateful `FW-ALPHA-HA` asymmetric state check even though leaf TCAM `PERMITTED`/`redir`!)',
          '- **Technical Why:** ACI leaf TCAM redirects forward `SYN` (`16386 -> 16387`) to `FW-ALPHA-HA`, which opens a TCP session; if `vzOutTerm` omits PBR or uses inconsistent hashing across active/standby firewall legs, return `SYN-ACK` bypasses `FW-ALPHA-HA` (or fails `FW-ALPHA-HA` sequence inspection), breaking the TCP handshake.',
          '- **Evidence Command:** `show service-graph-pbr-info` / `show zoning-rule scope 2818049 | grep redir` on `Node 111`',
          '',
          '**ACI Contract Policy Exercise #25 — NGFW Inspection Boundary Comparison (`EPG-APP` -> `EPG-DB` L4 vs L7 SQLi):**',
          '- **Consumer EPG (`pcTag`):** `EPG-APP` (`pcTag 16387`)',
          '- **Provider EPG (`pcTag`):** `EPG-DB` (`pcTag 16388`)',
          '- **Filter (`proto/sPort/dPort/flags/direction`):** `tcp / sPort=any / dPort=5432 / stateful(est on rev) / bi` (pure ACI contract vs PBR to `FW-ALPHA-HA`)',
          '- **Scope:** `context` (`VRF-PROD`)',
          '- **VRF Enforcement:** `VRF-PROD` (`enforced`)',
          '- **Outcome:** `PERMITTED` at leaf TCAM (`L4 TCP/5432`), `DENIED` at `FW-ALPHA-HA` NGFW if payload violates L7 App-ID/IPS SQLi signature',
          '- **Technical Why:** Leaf TCAM inspects only L2–L4 (`pcTag`, protocol, ports, TCP flags) and permits any valid or malicious SQL payload over `TCP/5432`; only redirecting the contract Subject to `FW-ALPHA-HA` enforces L7 IPS, TLS decryption, and full 5-tuple session state.',
          '- **Evidence Command:** `show zoning-rule scope 2818049 | grep -E "16387.*16388"` (action `permit` vs `redir`)'
        ].join('\n')
      },
      {
        term: 'Precondition & Operational Risk Warning',
        title: 'Precondition & Operational Risk Warning',
        detail: 'Preconditions: Verify `l3extSubnet` `import-security` classification for all L3Out prefixes (`#23`), confirm `applyBoth=yes` + symmetric PBR hashing for `FW-ALPHA-HA` Service Graphs (`#24`), and classify compliance zones requiring L7 IPS (`#25`) before sign-off. Operational Risk: Relying on `0.0.0.0/0` External EPGs (`pcTag 15`) or asymmetric PBR breaks enforcement and silently drops flows behind border leaves or stateful firewalls.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: Capture `l3extSubnet`, `vzBrCP`, and `vnsSvcRedirectPol` exports before changing L3Out classification or PBR graphs. If PBR asymmetry (`#24`) drops `EPG-WEB` -> `EPG-APP`, detach the `vzRsSubjGraphAtt` Service Graph link on `vzSubj` (reverting to direct L4 `permit` during emergency maintenance) while fixing `vzInTerm`/`vzOutTerm` symmetry.'
      }
    ],
    cliConfigs: [
      {
        title: 'Verify Defensive Baseline, Intra-EPG Isolation & L3Out EXTEPG Security Subnets on APIC (Simulated evidence)',
        label: 'Verify Defensive Baseline, Intra-EPG Isolation & L3Out EXTEPG Security Subnets on APIC (Simulated evidence)',
        platform: PLAT_APIC,
        code: `! # (Simulated evidence) Device tested: 0
! Verify #18 (OT VRF isolation), #19 (uSeg-PCI isolated), #23 (L3Out security subnets)
moquery -c fvCtx -f 'fv.Ctx.name=="VRF-OT"' | egrep "dn|pcEnfPref|scope"
moquery -c fvAEPg -f 'fv.AEPg.name=="uSeg-PCI"' | egrep "dn|pcTag|pcEnfPref"
moquery -c l3extSubnet -f 'l3ext.Subnet.dn*"EXTEPG-CORP-WAN"' | egrep "dn|ip|scope"`
      },
      {
        title: 'Inspect PBR Redirect Rules, Taboo & Multi-Provider Zoning-Rules on Node 111/115 (Simulated evidence)',
        label: 'Inspect PBR Redirect Rules, Taboo & Multi-Provider Zoning-Rules on Node 111/115 (Simulated evidence)',
        platform: PLAT_LEAF,
        code: `! # (Simulated evidence) Device tested: 0
! Verify #21 (Taboo), #23 (Border Leaf pcTag 16401 vs 15), and #24 (PBR redir action)
show zoning-rule scope 2818049 | grep -E "16393|16380|16401|redir|deny"
show ip route 172.16.0.0/12 vrf TEN-PRODUCTION:VRF-PROD`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): APIC and leaf queries confirm `VRF-OT` route/contract isolation (`#18`), `16393 -> 16393 deny` (`#19`), `vzAny` Consumer-only `any -> 16380` (`#20`), `vzTaboo` priority (`#21`), subject `prio` ordering (`#22`), `l3extSubnet` `import-security` `pcTag 16401` vs `15` (`#23`), symmetric `redir` rules (`#24`), and L4-vs-L7 inspection separation (`#25`).',
    comparisonTable: {
      title: 'ACI Contract Policy Exercises #18–#25 Defensive & Boundary Matrix',
      headers: ['Exercise', 'Consumer (`pcTag`) -> Provider (`pcTag`)', 'Key Mechanism / Scope / VRF', 'Outcome & Architectural Lesson'],
      rows: [
        ['`#18` Prod -> OT', '`EPG-ERP-MFG (16389)` -> `EPG-OT-PLC (16396)`', 'Zero contract, separate VRF, `Enforced`', '`DENIED`: Complete IT/OT L3 + policy air-gap'],
        ['`#19` PCI Isolation', '`uSeg-PCI (16393)` -> `uSeg-PCI (16393)`', '`pcEnfPref=isolated`, `context`, `Enforced`', '`DENIED`: Stops peer lateral movement, keeps GW'],
        ['`#20` Safe `vzAny`', '`VRF-PROD/vzAny (0)` -> `EPG-SHARED-DNS-AD (16380)`', '`vzRsAnyToConsIf`, `global`, `Enforced`', '`PERMITTED`: Compact DNS without opening VRF east-west'],
        ['`#21` Taboo Override', '`EPG-WEB (16386)` -> `EPG-APP (16387)`', '`vzTaboo TCP/8080 deny`, `context`, `Enforced`', '`DENIED` (`8080`): Taboo outranks broad `8000–8999`'],
        ['`#22` Multi-Provider', '`EPG-BASTION (16392)` -> `EPG-APP (16387)`', 'Subject `prio=level1` vs `level2`, `context`', '`PERMITTED` (`22`): Higher-priority subject wins'],
        ['`#23` L3Out `EXTEPG`', '`EXTEPG (15 vs 16401)` -> `EPG-WEB (16386)`', 'Missing `l3extSubnet` `import-security`, `context`', '`DENIED`: Classified as `pcTag 15` instead of `16401`'],
        ['`#24` PBR Asymmetry', '`EPG-WEB (16386)` -> `EPG-APP (16387)`', 'Forward `redir` without symmetric reverse PBR', '`DENIED` (by `FW-ALPHA-HA`): Asymmetric stateful drop'],
        ['`#25` NGFW Boundary', '`EPG-APP (16387)` -> `EPG-DB (16388)`', 'Leaf L4 `TCP/5432` vs NGFW L7 SQLi/IPS', '`PERMITTED` (Leaf L4) / `DENIED` (NGFW L7)']
      ]
    },
    troubleshooting: [
      {
        symptom: 'In Exercise #23, Border Leaf Node 115 has a valid BGP route to 172.16.40.0/24 and CON-WAN-TO-WEB binds EXTEPG-CORP-WAN to EPG-WEB, yet TCP/443 drops at Node 115',
        causes: [
          'The `172.16.0.0/12` subnet under `EXTEPG-CORP-WAN` has `Export Route Control` checked without `External Subnets for External EPG` (`import-security`), OR another L3Out `0.0.0.0/0` entry exists without `172.16.0.0/12` classification.',
          'Packets from `172.16.40.10` receive `sclass=15` (`0.0.0.0/0` default) instead of `16401`, missing the `16401 -> 16386` permit rule.'
        ],
        resolution: [
          'Inspect `moquery -c l3extSubnet -f \'l3ext.Subnet.dn*"EXTEPG-CORP-WAN"\'` and confirm `scope` contains `import-security`.',
          'Verify `show zoning-rule scope 2818049` on `Node 115` shows `16401 -> 16386` and check longest-prefix `l3extSubnet` overlap across all `EXTEPG`s in `VRF-PROD`.'
        ]
      },
      {
        symptom: 'In Exercise #24, enabling PBR Service Graph redirection to FW-ALPHA-HA causes TCP connections from EPG-WEB to EPG-APP to time out after SYN',
        causes: [
          'PBR redirect (`vzRsSubjGraphAtt`) was attached only to `vzInTerm` (`Cons -> Prov`), leaving `Prov -> Cons` return traffic bypassing `FW-ALPHA-HA` directly inside leaf switching.',
          '`FW-ALPHA-HA` drops subsequent ACKs or never completes asymmetric inspection; alternatively, active/standby firewall MAC/IP health-probe failed.'
        ],
        resolution: [
          'Verify `show zoning-rule scope 2818049` shows `action: redir` in **both** `16386 -> 16387` and `16387 -> 16386` directions.',
          'Verify `FW-ALPHA-HA` (`10.10.250.10`) PBR endpoint reachability (`show service-graph-pbr-info` / `show endpoint ip 10.10.250.10`).'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Validating Exercises #18–#25 Defensive Boundaries, L3Out pcTag & PBR Symmetry',
      objectives: [
        'Audit `VRF-OT` isolation (`#18`), `uSeg-PCI` intra-EPG lockdown (`#19`), and `vzAny` DNS safety (`#20`).',
        'Verify L3Out `l3extSubnet` `import-security` classification (`#23`) and bidirectional PBR `redir` rules (`#24`).'
      ],
      steps: [
        'Confirm `VRF-OT` and `VRF-PROD` share zero leaked routes and zero global contracts (`#18`).',
        'Verify `EXTEPG-CORP-WAN` `l3extSubnet` (`172.16.0.0/12`) carries `import-security` so `Node 115` assigns `pcTag 16401` rather than `15` (`#23`).',
        'Inspect `show zoning-rule scope 2818049 | grep redir` on `Node 111` to verify symmetric PBR redirection toward `FW-ALPHA-HA` (`#24`).'
      ]
    },
    interviewQA: [
      {
        q: 'In Exercise #23, why does a valid BGP route on `L3OUT-WAN-BGP` not guarantee that external traffic gets the `EXTEPG-CORP-WAN` `pcTag`?',
        a: 'B1-B2: BGP installs prefixes in the VRF RIB for routing, whereas ACI classifies external traffic into an `EXTEPG` `pcTag` separately using `External Subnets for External EPG` (`l3extSubnet` `import-security`). Senior Detail: If `172.16.0.0/12` is learned via BGP (`WAN-RTR-01`) but missing `import-security` under `EXTEPG-CORP-WAN`, the border leaf (`Node 115`) falls back to `0.0.0.0/0` (`pcTag 15`) if present—or drops the packet as unclassified—even though `show ip route` looks healthy. Follow-up: What if two `EXTEPG`s in the same VRF both list `0.0.0.0/0`? That raises an APIC validation conflict; `0.0.0.0/0` can belong to only one `EXTEPG` per VRF.',
        difficulty: 'Senior'
      },
      {
        q: 'Why does Exercise #24 fail when PBR redirects `EPG-WEB -> EPG-APP` to `FW-ALPHA-HA` in only one direction?',
        a: 'B1-B2: A stateful firewall like `FW-ALPHA-HA` must see both the forward `SYN` and the return `SYN-ACK/ACK` to track TCP state; asymmetric return routing causes the firewall to drop the flow. Senior Detail: In ACI, `vzSubj` with `Apply Both Directions` and symmetric PBR redirects both forward (`dPort=8443`) and reverse (`sPort=8443 est`) through `10.10.250.10`. If someone splits into `vzInTerm`/`vzOutTerm` and forgets PBR on `vzOutTerm` (or disables `Symmetric PBR`), leaf TCAM sends `SYN-ACK` straight from `Node 111` to `Node 113`, starving `FW-ALPHA-HA` of half the handshake. Follow-up: What feature keeps multi-node firewall clusters symmetric in ACI? Symmetric PBR (`vnsSvcRedirectPol` + consistent hashing).',
        difficulty: 'Architecture Defense'
      },
      {
        q: 'How should EuroForge architects decide between pure ACI contracts (`#01`/`#02`) versus PBR to `FW-ALPHA-HA` (`#25`)?',
        a: 'B1-B2: Use native ACI contracts for high-speed L2–L4 segmentation between trusted application tiers, and use PBR to `FW-ALPHA-HA` whenever L7 inspection, TLS decryption, IPS, or true stateful tracking is mandatory. Senior Detail: Leaf TCAM enforces `TCP/8443` and `TCP/5432` at line rate across racks with zero hairpins, whereas `EXTEPG-CORP-WAN` ingress, OT/IT boundaries, and PCI compliance scopes require `FW-ALPHA-HA` to block SQLi payloads, forged `ACK` channels (`#17`), and unsolicited UDP floods. Follow-up: Can ACI contracts perform L7 App-ID? No—CloudScale hardware matches L2–L4 headers only.',
        difficulty: 'Architecture Defense'
      },
      {
        q: 'In Exercises #21 and #22, how does CloudScale leaf TCAM resolve conflicts between a `vzTaboo` deny, a `level1` subject permit, and an implicit VRF deny?',
        a: 'B1-B2: Leaf TCAM evaluates rules strictly by hardware priority order: `vzTaboo` deny sits highest, followed by explicit contract subjects (`level1` > `level2` > `level3` > `default`), and finally the VRF implicit deny at the bottom. Senior Detail: Because `vzTaboo` (`TABOO-DENY-HTTP-8080`, `Exercise #21`) occupies the highest Taboo priority tier (`src=any -> dst=16387 TCP/8080 deny`), even a `level1` subject permit on `TCP/8000–8999` cannot override it on `8080`. Conversely, when two standard contracts compete on `TCP/22` (`Exercise #22`) without a Taboo, `prio=level1` wins deterministically over `level2` and `default` before traffic ever reaches `any -> any implicit deny`. Follow-up: Can `vzTaboo` be overridden by a `level1` contract? No—Taboo always outranks standard `vzBrCP` contracts.',
        difficulty: 'Senior'
      }
    ],
    references: [
      { label: 'Cisco APIC Security Configuration Guide, Release 6.0(x)', url: REFS.apicSecurity60 },
      { label: 'Cisco APIC Layer 3 Networking Configuration Guide, Release 6.0(x)', url: REFS.apicL3Config60 }
    ]
  });

  // =========================================================================
  // 14. aci5d3-con-intent-vs-deployment-vs-forwarding
  // =========================================================================
  addTopic(cisco, CAT, SUB_CON, {
    id: 'aci5d3-con-intent-vs-deployment-vs-forwarding',
    title: 'Separating Contract Creation (APIC MIT), Deployment (Concrete/Policy CAM), Classification (pcTag) & Actual Forwarding',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Build a four-layer verification discipline separating APIC Logical Intent (MIT), Leaf Concrete Deployment (actrlRule/Policy CAM), Endpoint pcTag Classification, and L2/L3 Forwarding Tables.',
    tags: ['Verification Model', 'APIC MIT', 'Concrete Model', 'Classification', 'Forwarding', 'Policy Lifecycle'],
    overview: 'When traffic fails between two ACI endpoints, junior engineers repeatedly re-check the contract GUI tab (`vzBrCP`) while ignoring three other independent layers required for packet delivery. In Cisco ACI, successful inter-EPG communication requires **four distinct planes** to align simultaneously: **1) Logical Contract Intent (`APIC MIT`: `vzBrCP`, `fvRsCons`, `fvRsProv`)**, **2) Leaf Concrete Deployment (`policyelem` -> `actrlRule` / `show zoning-rule` in `enabled` state)**, **3) Endpoint Classification (`show endpoint` assigning exact `sclass` and `dclass` `pcTag`s)**, and **4) L2/L3 Reachability & Forwarding (`fvBD` ARP/Proxy, `show ip route vrf`, iVXLAN TEP reachability)**. Separating these four layers eliminates guesswork in complex outages.',
    keyConcepts: [
      { term: 'Layer 1 — Contract Creation / Logical Intent (`APIC MIT`)', detail: 'Lives inside `APIC-ALPHA-01/02/03` (`uni/tn-TEN-PRODUCTION`). Validates whether `vzBrCP` exists, `scope` matches VRF/Tenant boundaries, `vzSubj` enables `applyBoth`/`revFltPorts`, `vzEntry` matches the right `prot`/`dPort`, and `fvRsCons`/`fvRsProv` attach to the intended EPGs without `F0467`/`F1124` faults.' },
      { term: 'Layer 2 — Concrete Deployment (`policyelem` & Hardware Policy CAM)', detail: 'Lives on each leaf (`Node 111..116`). Even if Layer 1 is 100% healthy, Layer 2 can remain unprogrammed on `Node 111` if deployment immediacy is `on-demand` with no active endpoint, if the EPG lacks a valid `fvRsDomAtt` / `fvRsPathAtt` on that leaf, or if leaf Policy CAM is exhausted (`hw_err`).' },
      { term: 'Layer 3 — Endpoint Classification (`pcTag` / `sclass` / `dclass`)', detail: 'Lives in `epm` / `coop` / `l3ext` leaf tables (`show endpoint`, `l3extSubnet`). If `10.102.1.20` sits on `vlan-101` instead of `vlan-102`, or matches an unintended `uSeg`/`ESG` selector, or arrives via L3Out as `pcTag 15` instead of `16401`, Layer 2 rules for `16387` are never matched!' },
      { term: 'Layer 4 — Actual L2/L3 Forwarding (`BD` ARP, VRF RIB & iVXLAN Underlay)', detail: 'Lives in `arp`, `urib`, and IS-IS TEP routing (`show ip route vrf`, `show bgp`, `show isis adjacency`). Even with Layers 1–3 green, packets still fail if `BD-APP-102` has `unicast routing=off` when routing inter-subnet, if `shared` route leaking is missing across VRFs, or if an endpoint MAC moved / aged out.' }
    ],
    architectureDetails: [
      {
        term: 'The Four-Plane ACI Contract Verification Pipeline',
        title: 'The Four-Plane ACI Contract Verification Pipeline',
        detail: 'Deterministic 4-Layer Triage Stack (`EPG-WEB` -> `EPG-APP` on `Node 113` -> `Node 111`):\n```\n[Layer 1: APIC Logical Intent]       moquery -c vzBrCP / fvRsCons / fvRsProv / faultInst\n       |  (OpFlex push when Domain + Immediacy resolve)\n       v\n[Layer 2: Leaf Concrete CAM]         show zoning-rule scope <vnid> + show zoning-filter\n       |  (Requires valid ingress/egress pcTag match)\n       v\n[Layer 3: Endpoint Classification]   show endpoint ip <src> & <dst> -> verify sclass / dclass\n       |  (Requires valid ARP, BD subnet, VRF RIB, TEP path)\n       v\n[Layer 4: L2/L3 Forwarding Plane]    show ip route vrf <vrf> + show endpoint mac + iVXLAN TEP\n```'
      },
      {
        term: 'Why "The Contract Looks Right in APIC" Is Never Proof of Data-Plane Enforcement',
        title: 'Why "The Contract Looks Right in APIC" Is Never Proof of Data-Plane Enforcement',
        detail: 'APIC GUI displays Layer 1 intent (`uni/...`). It does **not** prove `Node 113` compiled `actrlRule` into ASIC Policy CAM (Layer 2), nor that `10.101.1.10` landed in `sclass 16386` (Layer 3), nor that `VRF-SHARED` holds a return route to `10.101.1.0/24` (Layer 4). Disciplined verification checks all four layers in order.'
      },
      {
        term: 'Precondition & Operational Risk Warning',
        title: 'Precondition & Operational Risk Warning',
        detail: 'Preconditions: Always record source IP, destination IP, VRF name/VNID, and ingress/egress leaf Node IDs (`Node 111..116`) before starting 4-layer diagnostics. Operational Risk: Blindly adding broad `permit any` contracts at Layer 1 to "fix" a Layer 3 classification bug or Layer 4 missing route leak fails to resolve the outage while leaving dangerous security holes behind once routing is later repaired.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: Never leave temporary troubleshooting `permit-all` contracts attached after isolating a Layer 3/Layer 4 issue; capture `moquery` state before edits and remove any diagnostic bypass contract immediately once `show zoning-rule`, `show endpoint`, and `show ip route vrf` confirm clean convergence.'
      }
    ],
    cliConfigs: [
      {
        title: 'Layers 1–2 Check: APIC Intent vs Leaf Concrete Rule Compilation (Simulated evidence)',
        label: 'Layers 1–2 Check: APIC Intent vs Leaf Concrete Rule Compilation (Simulated evidence)',
        platform: PLAT_APIC,
        code: `! # (Simulated evidence) Device tested: 0
! Layer 1 (Logical Intent & Faults)
moquery -c vzBrCP -f 'vz.BrCP.name=="CON-WEB-TO-APP"' | egrep "dn|scope"
moquery -c faultInst -f 'fault.Inst.dn*"AP-ERP-3TIER"'

! Verify Layer 2 deployment targets (which leaves received EPG-WEB/EPG-APP policy)
moquery -c fvRsDomAtt -f 'fv.RsDomAtt.dn*"EPG-WEB"' | egrep "dn|resImedcy|instrImedcy|state"`
      },
      {
        title: 'Layers 2–4 Check on Node 111: Zoning-Rule, Endpoint pcTag & VRF Route (Simulated evidence)',
        label: 'Layers 2–4 Check on Node 111: Zoning-Rule, Endpoint pcTag & VRF Route (Simulated evidence)',
        platform: PLAT_LEAF,
        code: `! # (Simulated evidence) Device tested: 0
! Layer 2: Concrete Hardware Policy CAM
show zoning-rule scope 2818049 | grep -E "16386|16387"

! Layer 3: Endpoint sclass / dclass Classification
show endpoint ip 10.101.1.10
show endpoint ip 10.102.1.20

! Layer 4: VRF RIB & Anycast Gateway SVI
show ip interface brief vrf TEN-PRODUCTION:VRF-PROD
show ip route 10.102.1.0/24 vrf TEN-PRODUCTION:VRF-PROD`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): Layer 1 confirms `CON-WEB-TO-APP` with zero faults; Layer 2 confirms `enabled` `zoning-rules` on `Node 111`; Layer 3 confirms `10.101.1.10` (`sclass 16386`) and `10.102.1.20` (`sclass 16387`); Layer 4 confirms `BD-WEB-101`/`BD-APP-102` SVIs and VRF routes are up.',
    comparisonTable: {
      title: 'Four-Plane ACI Verification Matrix (Intent vs Deployment vs Classification vs Forwarding)',
      headers: ['Layer', 'Scope / Owner', 'Typical Failure Mode', 'Primary Proof Command'],
      rows: [
        ['1. Contract Intent', 'APIC MIT (`uni/...`)', 'Wrong `scope`, swapped `Prov`/`Cons`, typo in `dPort`', '`moquery -c vzBrCP` / `vzEntry` / `fvRsCons`'],
        ['2. Leaf Deployment', 'Leaf `policyelem` / ASIC TCAM', '`On-Demand` not triggered, missing Domain, TCAM full', '`show zoning-rule scope <vnid>`'],
        ['3. `pcTag` Classification', 'Leaf `epm` / `l3ext` / `uSeg`', 'Wrong VLAN encap, `uSeg` capture, L3Out `pcTag 15`', '`show endpoint ip <ip>` / `l3extSubnet`'],
        ['4. L2/L3 Forwarding', 'Leaf `urib` / `arp` / iVXLAN', 'Missing `shared` route leak, `unicast routing=off`', '`show ip route vrf` / `show ip int brief`']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Layer 1 APIC contract configuration is 100% valid with zero faults, yet show zoning-rule scope 2818049 on Node 113 shows zero rules for EPG-WEB (16386)',
        causes: [
          'Layer 2 deployment did not trigger on `Node 113` because `EPG-WEB` uses `on-demand` resolution immediacy and no active endpoint/LLDP/static path is resolved on `Node 113`.',
          'Or `EPG-WEB` lacks the `fvRsDomAtt` link to `PHYS-DOM-PROD`, preventing leaf deployment entirely.'
        ],
        resolution: [
          'Check `moquery -c fvRsDomAtt` and `fvRsPathAtt` under `EPG-WEB` for missing domain or `resImedcy` state.',
          'Switch deployment/resolution immediacy to `immediate` (where appropriate) or verify endpoint learning via `show endpoint vlan 101` on `Node 113`.'
        ]
      },
      {
        symptom: 'Layers 1, 2, and 3 all pass on Node 111 (rules enabled, sclass 16386 and 16387 verified), yet inter-subnet packets between 10.101.1.10 and 10.102.1.20 still fail',
        causes: [
          'Layer 4 forwarding defect: `BD-WEB-101` or `BD-APP-102` has `Unicast Routing` disabled (`unicastRoute: no`), or `BD` `fvSubnet` `10.102.1.1/24` was mistakenly deleted.',
          'Without `Unicast Routing` + pervasive `fvSubnet`, the leaf never installs the BD SVI or `/24` connected route in `VRF-PROD`.'
        ],
        resolution: [
          'Run `show ip interface brief vrf TEN-PRODUCTION:VRF-PROD` and `show ip route vrf TEN-PRODUCTION:VRF-PROD` on `Node 111`.',
          'Re-enable `unicastRoute: yes` on the Bridge Domain and verify the `/24` Anycast Gateway SVI returns.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Executing the 4-Layer ACI Policy-to-Forwarding Verification Workflow',
      objectives: [
        'Separate APIC MIT intent checks from leaf Policy CAM, `pcTag` classification, and VRF RIB checks.',
        'Rapidly isolate whether a simulated drop occurs at Layer 1, 2, 3, or 4.'
      ],
      steps: [
        'Run Layer 1 `moquery` checks for `CON-WEB-TO-APP` and `fvRsDomAtt` on `APIC-ALPHA-01`.',
        'Run Layer 2 `show zoning-rule scope 2818049` and `show zoning-filter` on `Node 111`.',
        'Run Layer 3 `show endpoint ip` and Layer 4 `show ip route vrf TEN-PRODUCTION:VRF-PROD` to complete end-to-end proof.'
      ]
    },
    interviewQA: [
      {
        q: 'An engineer tells you, "I created `CON-WEB-TO-APP` in APIC and there are zero faults, so ACI policy cannot be the problem." How do you refute that in 30 seconds?',
        a: 'B1-B2: APIC having zero faults only proves Layer 1 logical intent syntax is valid—it does not prove the leaf programmed the rule in hardware TCAM (Layer 2), classified the endpoints into the right `pcTag` (Layer 3), or installed the VRF routes (Layer 4). Senior Detail: For example, `on-demand` immediacy with an unlearned endpoint leaves `show zoning-rule` empty on `Node 113` with zero APIC faults; swapped Provider/Consumer bindings raise zero faults; and `show endpoint` revealing `sclass 16388` instead of `16387` breaks traffic despite healthy contracts. Follow-up: Which single leaf command proves Layer 2 hardware programming? `show zoning-rule scope <vrf-vnid>`.',
        difficulty: 'Senior'
      },
      {
        q: 'What is the difference between `Resolution Immediacy` and `Deployment Immediacy` in Layer 2 concrete policy push?',
        a: 'B1-B2: `Resolution Immediacy` controls when APIC resolves and downloads policy/VLANs to the leaf (`Immediate`, `On-Demand`, or `Pre-Provision`), while `Deployment Immediacy` controls when the leaf programs those entries into hardware ASIC TCAM/CAM. Senior Detail: Setting `resImedcy=on-demand` keeps `policyelem` from downloading contracts until CDP/LLDP/VMM detects an endpoint on that leaf; `instrImedcy=immediate` programs ASIC CAM as soon as the port/domain resolves rather than waiting for the first data frame (`on-demand`). For static bare-metal servers, `Immediate`/`Immediate` avoids first-packet TCAM programming delays. Follow-up: Why avoid `Pre-Provision` everywhere? It consumes leaf TCAM on every leaf in the Switch Profile even without cabling.',
        difficulty: 'Intermediate'
      },
      {
        q: 'When troubleshooting cross-VRF shared services, why do you inspect Layer 4 (`show ip route vrf`) even after seeing `PERMIT` rules in `show zoning-rule`?',
        a: 'B1-B2: Because `zoning-rule` only authorizes security policy—inter-VRF packets still require leaked routes in both the consumer VRF and provider VRF RIBs to actually forward. Senior Detail: In `TEN-PRODUCTION` <-> `TEN-SHARED`, `CON-SHARED-DNS-AD` (`scope=global`) programs `16380` TCAM rules in `VRF-PROD`, yet if `BD-WEB-101` lacks `scope=shared` on `10.101.1.1/24`, `VRF-SHARED` has zero route back to `10.101.1.0/24` and drops DNS replies at Layer 4. Follow-up: What else at Layer 4 can silently break same-BD communication? Unicast routing disabled or stale COOP endpoint location.',
        difficulty: 'Intermediate'
      },
      {
        q: 'Why should ACI change-control gates require leaf-level Layer 2–4 verification alongside APIC MIT health scores before closing a production cutover?',
        a: 'B1-B2: APIC health scores only confirm logical MIT syntax and object resolution, whereas production forwarding depends on concrete Policy CAM programming, exact endpoint `pcTag` classification, and VRF RIB convergence on every participating leaf. Senior Detail: During EuroForge `DC-ALPHA` cutovers, an APIC tenant can display 100% health while `on-demand` immediacy leaves `Node 113` TCAM unprogrammed, a misbound VLAN puts a server in `sclass 16386` instead of `16387`, or a missing `shared` flag breaks `VRF-SHARED` return routes. Requiring `show zoning-rule`, `show endpoint`, and `show ip route vrf` sign-off catches silent blackholes before application teams wake up. Follow-up: Which automated tool can run those four-plane checks pre/post-change? Ansible or Python REST/NX-API verification suites.',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Cisco ACI Troubleshooting Guide, Release 6.0(x)', url: REFS.aciTroubleshoot60 },
      { label: 'Cisco ACI Forwarding White Paper', url: REFS.aciForwardingWp }
    ]
  });

  // =========================================================================
  // 15. aci5d3-con-troubleshooting-silent-drops
  // =========================================================================
  addTopic(cisco, CAT, SUB_CON, {
    id: 'aci5d3-con-troubleshooting-silent-drops',
    title: 'Troubleshooting Silent Contract Drops (show zoning-rule, show zoning-filter, ELAM, Drop Counters & Unintended Bypass Audit)',
    level: 'Expert',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Execute hardware-level packet drop forensics on Nexus 9000 CloudScale leaves using ELAM, contract drop counters, show zoning-rule/filter, and unintended policy-bypass audit workflows.',
    tags: ['ELAM', 'Drop Counters', 'Silent Drops', 'Policy Audit', 'show zoning-rule', 'Forensics'],
    overview: 'ACI leaf switches drop denied packets silently in ASIC Policy CAM without generating syslog messages unless `log` directives or APIC contract-drop stats are inspected. To prove definitively whether a packet was dropped by **`SECURITY_GROUP_DENY` (contract TCAM)** versus routing, VLAN encapsulation, or fabric MTU, senior engineers combine **hardware contract drop counters (`actrlRule` / `policy-mgr` stats)**, **`show zoning-rule` / `show zoning-filter`**, and **CloudScale ELAM (`elam` on `vsh_lc`)**. Equally critical in production security governance is auditing the opposite failure mode: **unintended contract bypasses** caused by `unenforced` VRFs, over-broad `Preferred Groups`, `vzAny` Provider bindings, or `0.0.0.0/0` L3Out tags.',
    keyConcepts: [
      { term: 'Hardware Drop Counters (`actrlRule` Hits & `policy-mgr` Contract Drops)', detail: 'Every `zoning-rule` entry (including the `any -> any implicit deny` rule `4098`) maintains ASIC hit counters readable via `moquery -c actrlRule` (`pkts` / `actrlRuleHit`) or `vsh_lc` platform counters (`show system internal aclqos ...`). Watching the `implicit deny` rule’s hit counter increment in real time during a `curl`/`nc` test isolates contract drops immediately—and attaching `directives=log` on a temporary diagnostic filter writes denied/permitted 5-tuples to `show logging ip access-list` (`acllog`).' },
      { term: 'CloudScale ELAM (`trigger init` -> `report`) for Contract Forensics', detail: 'When counters are noisy in busy VRFs, **ELAM (Embedded Logic Analyzer Module)** inside `vsh_lc` captures the exact single ingress or egress packet inside the CloudScale ASIC (`tahoe` / `roc` / `sugarbowl`). ELAM prints **exact `sclass`**, **exact `dclass`**, **VRF VNID**, **iVXLAN `DP` (Policy Applied) bit**, and the hardware drop vector (`SECURITY_GROUP_DENY` vs `UC_L3_MISS` vs `VLAN_XLATE_MISS`)—removing 100% of ambiguity.' },
      { term: 'Ingress vs Egress Leaf ELAM Placement (`DP=1` vs `DP=0`)', detail: 'Remember where ACI enforces TCAM! Always check ELAM on the **ingress leaf** first (`Node 113`): if ELAM shows `DP=1` and `SECURITY_GROUP_DENY`, the ingress leaf dropped it. If ELAM on `Node 113` shows `DP=0` (`dclass` unknown at ingress, forwarded via spine proxy), run ELAM on the **egress leaf** (`Node 111`) where `dclass` resolves and policy drop occurs.' },
      { term: 'Unintended Policy-Bypass Audit Checklist (Security Governance)', detail: 'To verify zero accidental bypasses across `DC-ALPHA`, periodically audit: 1) `fvCtx.pcEnfPref == "unenforced"`, 2) `vzAny.prefGrMemb == "enabled"` with unintended `Included` EPGs, 3) `vzAny` bound as Provider (`vzRsAnyToProv`), 4) overly broad `vzEntry` (`prot=unspecified`, `dFromPort=unspecified`, `stateful=no` on TCP), and 5) `0.0.0.0/0` `l3extSubnet` (`pcTag 15`) bound to permissive contracts.' }
    ],
    architectureDetails: [
      {
        term: 'End-to-End Silent Drop & Bypass Forensic Decision Tree',
        title: 'End-to-End Silent Drop & Bypass Forensic Decision Tree',
        detail: 'CloudScale Leaf Triage (`Node 113` Ingress -> `Node 111` Egress):\n```\n[Symptom: TCP SYN from 10.101.1.10 -> 10.102.1.20:8443 Fails]\n  1) Run show endpoint ip 10.101.1.10 & 10.102.1.20 -> Confirm sclass=16386, dclass=16387\n  2) Run show zoning-rule scope 2818049 | grep 16386 -> Confirm Rule ID & operSt=enabled\n  3) Run CloudScale ELAM on Ingress Leaf (Node 113, vsh_lc):\n     - Drop Vector = SECURITY_GROUP_DENY -> Check Rule ID / FilterID / flags (est/proto/port)!\n     - Drop Vector = NONE & DP=0 (to Spine) -> Run ELAM on Egress Leaf (Node 111)!\n     - Drop Vector = NONE & DP=1 -> Not a contract drop! Check egress port/MTU/OS firewall!\n```'
      },
      {
        term: 'Using `Contract Drop` Atomic Counters & APIC Contract Viewer Safely',
        title: 'Using `Contract Drop` Atomic Counters & APIC Contract Viewer Safely',
        detail: 'In APIC `6.0(x)`, Tenant Operational > Contracts / Leaf `acllog` and `actrlRule` statistics aggregate contract drop counts per VRF/EPG pair (`dbgexp` / `acllog`). When enabling `directives=log` on a troubleshooting filter, restrict the filter strictly to the test `/32` or specific port and remove `log` after capture to avoid saturating leaf CPU punt queues (`COPP`).'
      },
      {
        term: 'Precondition & Operational Risk Warning',
        title: 'Precondition & Operational Risk Warning',
        detail: 'Preconditions: Always scope ELAM triggers tightly (`src-ip`, `dst-ip`, `dst-port`) inside `vsh_lc` and disable `directives=log` immediately after capturing forensic evidence. Operational Risk: Running unfiltered `permit ip any any log` diagnostic rules on high-throughput production leaves (`Node 111..114`) can punt millions of packets to the leaf supervisor CPU, triggering CoPP drops or control-plane instability.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: Capture `moquery` of any `vzRsSubjFiltAtt` before enabling `directives=log`. After forensic capture completes, reset `directives=""`, clear ELAM state (`reset` inside `vsh_lc`), and execute all remediation fixes via clean APIC REST/GUI changes backed by a fresh `configSnapshot`.'
      }
    ],
    cliConfigs: [
      {
        title: 'CloudScale ELAM Capture for Silent Contract Drop on Node 113 (Simulated evidence)',
        label: 'CloudScale ELAM Capture for Silent Contract Drop on Node 113 (Simulated evidence)',
        platform: PLAT_LEAF,
        code: `! # (Simulated evidence) Device tested: 0
! Enter vsh_lc on ALPHA-LEAF-103 (Node 113) to capture 10.101.1.10 -> 10.102.1.20:8443
vsh_lc
debug platform internal tah elam asic 0
trigger reset
trigger init in-select 6 out-select 0
set outer ipv4 src_ip 10.101.1.10 dst_ip 10.102.1.20
start
status
report | grep -i -E "sclass|dclass|drop|security|dp|rw_vrf"`
      },
      {
        title: 'Unintended Policy-Bypass Security Audit Script on APIC (Simulated evidence)',
        label: 'Unintended Policy-Bypass Security Audit Script on APIC (Simulated evidence)',
        platform: PLAT_APIC,
        code: `! # (Simulated evidence) Device tested: 0
! 1. Find any Unenforced VRFs
moquery -c fvCtx -f 'fv.Ctx.pcEnfPref=="unenforced"' | egrep "dn|pcEnfPref"

! 2. Find any vzAny Provider bindings (high-risk exposure)
moquery -c vzRsAnyToProv | egrep "dn|tnVzBrCPName"

! 3. Find overly broad filter entries (unspecified proto OR unspecified dst port)
moquery -c vzEntry -f 'vz.Entry.prot=="unspecified"' | egrep "dn|etherT|prot|dFromPort"`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `vsh_lc` ELAM `report` on `Node 113` displays exact `sclass`, `dclass`, `rw_vrf`, `DP` bit, and `SECURITY_GROUP_DENY` if dropped in leaf TCAM; the APIC security audit script flags any `unenforced` VRFs, `vzRsAnyToProv` exposures, and `prot=="unspecified"` wildcard filters across all tenants.',
    comparisonTable: {
      title: 'ACI Contract Forensics & Audit Toolset Comparison',
      headers: ['Diagnostic Tool', 'What It Proves', 'Best Usage Scenario', 'Operational Caution'],
      rows: [
        ['`show zoning-rule` / `zoning-filter`', 'Whether TCAM `permit`/`deny` rule exists & `operSt`', 'First-line check for missing/inverted rules', 'Shows static rules, not per-packet `sclass` match'],
        ['`actrlRule` / `acllog` (`directives=log`)', 'Live hit counts and logged 5-tuples', 'Validating whether rule `4201` vs `implicit deny` fires', 'Scope `log` tightly to avoid leaf CPU punt load'],
        ['CloudScale `ELAM` (`vsh_lc`)', 'Exact `sclass`/`dclass`, `DP` bit & ASIC drop vector', 'Definitive single-packet proof on silent drops', 'Check egress leaf too if ingress shows `DP=0`'],
        ['APIC Bypass Audit (`moquery`)', 'Finds `unenforced`, `vzRsAnyToProv`, `prot=unspecified`', 'Scheduled zero-trust compliance audits', 'Verify `Preferred Group` EPGs alongside `fvCtx`']
      ]
    },
    troubleshooting: [
      {
        symptom: 'ELAM on ingress leaf Node 113 shows zero SECURITY_GROUP_DENY drops for 10.101.1.10 -> 10.102.1.20:8443, yet the packet still never reaches the VM on Node 111',
        causes: [
          'Ingress ELAM shows `DP=0` (Policy Applied = 0) because `Node 113` lacked `dclass` for `10.102.1.20` and forwarded the frame via spine proxy to `Node 111`.',
          'Consequently, `Node 111` (the egress leaf) executed the Policy CAM lookup and dropped the packet with `SECURITY_GROUP_DENY`!'
        ],
        resolution: [
          'Inspect `DP` (`pol_applied`) in the ingress ELAM report on `Node 113`.',
          'When `DP=0`, run ELAM on egress leaf `Node 111` (matching `inner` IP header inside iVXLAN `in-select 14` or outer+inner trigger) and inspect `show zoning-rule` on `Node 111`.'
        ]
      },
      {
        symptom: 'Security compliance scan flags unauthorized TCP/22 reachability from EXTEPG-CORP-WAN to EPG-DB despite CON-WAN-TO-WEB allowing only TCP/443 to EPG-WEB',
        causes: [
          'A forgotten `vzAny` Provider binding (`vzRsAnyToProv`) or an old `Preferred Group` / `unenforced` VRF bypass exists in `VRF-PROD`.',
          'Alternatively, a shared filter (`default` / `permit-all`) with `prot=unspecified` was bound to a legacy contract referencing `EPG-DB`.'
        ],
        resolution: [
          'Run the APIC Bypass Audit (`moquery -c fvCtx`, `vzRsAnyToProv`, `vzEntry prot=="unspecified"`) and `show zoning-rule scope 2818049 | grep 16388`.',
          'Trace the offending `Rule ID` back to its parent `vzBrCP` via `moquery -c actrlRule` on the leaf and remove the over-permissive binding.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Hardware ELAM Contract Drop Forensics & Zero-Trust Bypass Audit',
      objectives: [
        'Use CloudScale ELAM triggers and `show zoning-rule` to prove a `SECURITY_GROUP_DENY` vs non-policy drop.',
        'Execute an APIC-wide bypass audit catching `unenforced` VRFs, `vzAny` Providers, and `prot=unspecified` filters.'
      ],
      steps: [
        'Capture baseline `show zoning-rule scope 2818049` rule IDs and `actrlRule` hit counts on `Node 113`.',
        'Practice constructing a scoped `vsh_lc` ELAM trigger (`src_ip 10.101.1.10`, `dst_ip 10.102.1.20`) and locating `sclass`, `dclass`, `DP`, and drop vector fields.',
        'Run the 3-command APIC Bypass Audit across `TEN-PRODUCTION`, `TEN-DEVELOPMENT`, and `TEN-SHARED` and remediate any findings.'
      ]
    },
    interviewQA: [
      {
        q: 'Why can running ELAM only on the ingress leaf mislead an engineer troubleshooting a silent contract drop?',
        a: 'B1-B2: Because when the ingress leaf does not know the destination endpoint’s `pcTag` (`dclass`), it sets `DP=0` and defers contract enforcement to the egress leaf—so ingress ELAM shows a clean pass right before the egress leaf drops it. Senior Detail: On `Node 113`, if `10.102.1.20` is absent from local/COOP cache, `Node 113` sends the packet to the spine proxy with `sclass=16386, DP=0`. Only running ELAM (and checking `show zoning-rule`) on egress leaf `Node 111` catches `SECURITY_GROUP_DENY` (`DP=0 -> egress drop`). Follow-up: Which ELAM field tells you whether ingress already enforced policy? The iVXLAN `DP` / `Policy Applied` bit.',
        difficulty: 'Expert'
      },
      {
        q: 'How do you trace an unexpected `permit` rule seen in `show zoning-rule` on `Node 111` back to the exact APIC contract (`vzBrCP`) responsible for it?',
        a: 'B1-B2: Query `actrlRule` on the leaf using the `Rule ID`, or match the `SrcEPG`, `DstEPG`, and `FilterID` against APIC `vzBrCP` / `fvRsCons` / `fvRsProv` objects. Senior Detail: On the leaf, `moquery -c actrlRule -f \'actrl.Rule.id=="4201"\'` exposes the rule’s `ruleName` / `fltId` / `sPcTag` / `dPcTag` and parent contract reference (`tn-TEN-PRODUCTION/brc-...` embedded in `fltId` or rule metadata), allowing fast surgical remediation without guessing across dozens of Application Profiles. Follow-up: What if `SrcEPG` and `DstEPG` are both `any`? Check `vzAny` or `VRF unenforced`.',
        difficulty: 'Senior'
      },
      {
        q: 'What five checks belong in every automated EuroForge ACI contract security audit?',
        a: 'B1-B2: Check for `unenforced` VRFs, unintended `Preferred Group` members, `vzAny` Provider bindings, wildcard `prot=unspecified` filters, and `0.0.0.0/0` L3Out External EPG exposures. Senior Detail: Each of those five patterns silently punches wide holes in zero-trust segmentation without raising any APIC fault: `unenforced` turns a VRF into permit-all; `vzAny` Provider exposes L3Outs inside the VRF; `prot=unspecified` permits all L4 protocols; and `pcTag 15` (`0.0.0.0/0`) can absorb misclassified external traffic. Running `moquery` assertions in CI/CD catches drift before auditors do. Follow-up: Should `stateful=yes` UDP filters also be flagged? Yes—flag UDP/ICMP exposure at untrusted trust boundaries for NGFW PBR review.',
        difficulty: 'Architecture Defense'
      },
      {
        q: 'When enabling `directives=log` on a troubleshooting `vzRsSubjFiltAtt` to capture silent drops, what CoPP safeguard prevents leaf control-plane overload?',
        a: 'B1-B2: Attach `directives=log` strictly to a narrow test filter matching only the specific `/32` test IP or exact service port, and remove the `log` directive immediately after capturing the sample—never enable `log` on broad `any` or high-throughput production rules. Senior Detail: Hardware-switched packets matching `directives=log` are punted/copied to the leaf supervisor CPU (`acllog` process) under Control Plane Policing (`CoPP`) rate limits. Logging bulk `TCP/8443` or `TCP/5432` production traffic can saturate CoPP `acllog` queues and obscure genuine drop diagnostics, whereas scoped `/32` or `ELAM` captures isolate exact `sclass`/`dclass` behavior with zero CPU impact. Follow-up: Where are logged ACL packets viewed on the leaf? Via `show logging ip access-list internal` / `acllog` CLI or APIC Operational Logs.',
        difficulty: 'Senior'
      }
    ],
    references: [
      { label: 'Cisco ACI Troubleshooting Guide, Release 6.0(x)', url: REFS.aciTroubleshoot60 },
      { label: 'Cisco APIC Security Configuration Guide, Release 6.0(x)', url: REFS.apicSecurity60 }
    ]
  });
})();
