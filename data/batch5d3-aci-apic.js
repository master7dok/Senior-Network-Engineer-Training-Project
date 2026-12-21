/**
 * Batch 5D.3 Cisco ACI Expert Masterclass — Module B: APIC and Management (12 Topics)
 * - Category: aci-expert-masterclass
 * - Subcategory: aci-apic-management (12 topics, IDs aci5d3-apic-*)
 *
 * Reference Environment: EuroForge Cisco ACI Reference Environment (ACI_REFERENCE_ENVIRONMENT.md)
 * - DC-ALPHA (Pod 1): APIC-ALPHA-01/02/03 (Cluster Quorum 3), ALPHA-SPINE-101/102,
 *   ALPHA-LEAF-101..104 (Node 111..114), Border Leaves ALPHA-BL-105/106 (Node 115/116)
 * - TEP Pool: 10.0.0.0/16, Infra VLAN: 3967, GIPo: 225.0.0.0/15
 * - OOB Management: 10.250.0.11/.12/.13/24 (GW 10.250.0.1), NDO-CLUSTER-01 10.250.0.50
 * - Tenants: TEN-PRODUCTION (VRF-PROD, BD-WEB-101/APP-102/DB-103/ERP-104, AP-ERP-3TIER, L3OUT-WAN-BGP),
 *   TEN-DEVELOPMENT (VRF-DEV), TEN-SHARED (VRF-SHARED)
 *
 * Governance notes:
 * - All CLI outputs, REST payloads, moquery & acidiag outputs are Simulated evidence (Device tested: 0).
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
    summary: 'Architect-level Cisco Application Centric Infrastructure (ACI) fabric design, APIC cluster governance, MIT/REST programmability, Multi-Pod/Multi-Site NDO orchestration, L3Out routing, VMM integration, PBR service graphs, and live fabric troubleshooting on Cisco Nexus 9000 ACI Mode (APIC 6.0(x)).'
  };

  const SUB_APIC = {
    id: 'aci-apic-management',
    name: 'B. APIC and Management',
    summary: 'APIC cluster quorum and sharding, fabric node discovery and fnvread, out-of-band vs in-band management contracts, external AAA and RBAC security domains, PKI trust and certificates, config backups/snapshots and rollback boundaries, fault lifecycle and health scores, MIT/MO/DN/RN hierarchy, core MOs, Visore/moquery, and REST API engineering.'
  };

  const REFS = {
    apicGettingStarted60x: 'https://www.cisco.com/c/en/us/td/docs/switches/datacenter/aci/apic/sw/6x/getting-started/cisco-apic-getting-started-guide-60x.html',
    apicBasicConfig60x: 'https://www.cisco.com/c/en/us/td/docs/switches/datacenter/aci/apic/sw/6x/basic-configuration/cisco-apic-basic-config-60x.html',
    apicSecurity60x: 'https://www.cisco.com/c/en/us/td/docs/switches/datacenter/aci/apic/sw/6x/security/cisco-apic-security-config-60x.html',
    apicSysMgmt60x: 'https://www.cisco.com/c/en/us/td/docs/switches/datacenter/aci/apic/sw/6x/system-management/cisco-apic-system-management-config-60x.html',
    aciFundamentals60x: 'https://www.cisco.com/c/en/us/td/docs/switches/datacenter/aci/apic/sw/6x/fundamentals/Cisco_ACI_Fundamentals_60x.html',
    apicL3Config60x: 'https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/6x/l3-configuration/cisco-apic-layer-3-networking-configuration-guide-60x.html',
    apicRestProc: 'https://developer.cisco.com/docs/aci/b_Application_Policy_Infrastructure_Controller_REST_API_Configuration_Procedures/',
    apicMimPicker: 'https://developer.cisco.com/docs/apic-mim-ref-api-picker/'
  };

  // =========================================================================
  // 1. aci5d3-apic-cluster-architecture-quorum
  // =========================================================================
  addTopic(cisco, CAT, SUB_APIC, {
    id: 'aci5d3-apic-cluster-architecture-quorum',
    title: 'APIC Cluster Architecture, 3-Node Quorum, Data Sharding & Sizing Considerations',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Design a fault-tolerant 3-node APIC cluster (APIC-ALPHA-01/02/03) for EuroForge DC-ALPHA Pod 1 with strict quorum semantics, 3-replica data sharding, standby controller placement rules, and headless data-plane survival boundaries.',
    tags: ['APIC', 'Quorum', 'Sharding', 'Cluster', 'Data Layer', 'Cisco ACI'],
    overview: 'The **Application Policy Infrastructure Controller (APIC)** is a distributed, scale-out policy and telemetry engine—never a single-controller bottleneck and never placed in the switching data path. In EuroForge **DC-ALPHA (`Pod 1`)**, **APIC-ALPHA-01/02/03** form a **3-node quorum cluster** (`clusterSize: 3`) that partitions the Management Information Tree (MIT) across **32 logical shards** (depending on service engine), each replicated **3 times** across controllers (`1 leader + 2 followers` per shard) using consensus-driven state synchronization. Because ACI separates policy authority from hardware forwarding, losing APIC quorum freezes policy writes and REST/GUI mutations while leaf and spine switches continue forwarding existing flows (**headless operation**).',
    keyConcepts: [
      { term: 'Odd-Number Quorum & Split-Brain Prevention', detail: 'Write quorum requires `floor(N/2) + 1` healthy active controllers (`2 of 3` in a 3-node cluster, `3 of 5` in a 5-node cluster). If `APIC-ALPHA-01/02/03` suffer a partition leaving only 1 isolated node (`minority`), that node drops to **read-only** to prevent conflicting policy commits (`split-brain`).' },
      { term: 'Distributed Data Sharding & 3-Replica Model', detail: 'Every APIC service (such as `policyelem`, `topomgr`, `eventmgr`, and `observer`) stores its portion of the MIT in hashed shards distributed across cluster members (`acidiag rvread`). Each shard maintains three replicas in a 3+ node cluster so any single APIC failure preserves full data availability.' },
      { term: 'Headless Data-Plane Survival vs Control-Plane Freeze', detail: 'If two of the three EuroForge APICs go offline simultaneously, quorum is lost: GUI/REST writes fail, new fabric node discovery pauses, and fault/stats collection degrades—but existing EPGs, contracts, VXLAN tunnels, IS-IS underlay, and COOP endpoint lookups on `ALPHA-LEAF-101..104` keep forwarding packets.' },
      { term: 'Cluster Sizing, APIC-M4/L4 Hardware Tiers & Standby Nodes', detail: 'APIC sizing depends on leaf/spine count, endpoints, policies, and APIC hardware generation (`APIC-M4` medium vs `APIC-L4` large, or virtual APIC limits in `6.0(x)`). Expanding from 3 to 5 nodes increases read/write shard spread and tolerates 2 simultaneous node failures, whereas a **standby APIC** remains synchronized out-of-quorum for rapid manual replacement.' }
    ],
    architectureDetails: [
      {
        term: 'EuroForge 3-Node APIC Quorum & Dual-Leaf Attachment Topology',
        title: 'EuroForge 3-Node APIC Quorum & Dual-Leaf Attachment Topology',
        detail: 'EuroForge DC-ALPHA Cluster Attachment & Shard Distribution:\n```\n  APIC-ALPHA-01 (10.250.0.11)    APIC-ALPHA-02 (10.250.0.12)    APIC-ALPHA-03 (10.250.0.13)\n     |  [VIC Active/Backup]         |  [VIC Active/Backup]         |  [VIC Active/Backup]\n  +--+--+                        +--+--+                        +--+--+\n  |Leaf1|  Leaf2                 |Leaf3|  Leaf4                 |Leaf1|  Leaf2\n  | 111 |  112                   | 113 |  114                   | 111 |  112\n  +-----+--+---+-----------------+-----+--+---+-----------------+-----+--+\n                 Infra VLAN 3967 / TEP Pool 10.0.0.0/16 (APIC Intra-Cluster Sync)\n```\nEach APIC connects via dual 10G/25G VIC ports in active/backup (never LACP/vPC) to two distinct leaf switches so no single leaf reload isolates a controller.'
      },
      {
        term: 'Intra-Cluster Communication Over TEP vs OOB Management',
        title: 'Intra-Cluster Communication Over TEP vs OOB Management',
        detail: 'APIC cluster consensus, shard replication, and leaf/spine `policyelem` pushes traverse the **Infra VLAN (`3967`)** using fabric TEP addresses inside `10.0.0.0/16`—not the OOB `10.250.0.0/24` network. Consequently, misconfiguring Infra VLAN `3967` or disconnecting leaf fabric links breaks APIC cluster convergence even when OOB pings succeed.'
      },
      {
        term: 'Precondition & Operational Risk Warning',
        title: 'Precondition & Operational Risk Warning',
        detail: 'Preconditions: Verify identical APIC software versions across `APIC-ALPHA-01/02/03`, symmetric MTU/Infra VLAN `3967` reachability across `ALPHA-LEAF-101..104`, and unique `chassisId` values before joining a replacement node. Operational Risk: Adding a **2-node** cluster is unsupported for production quorum (`2` nodes cannot survive a single-node partition cleanly without external tie-breaker), and attaching an APIC to a single leaf switch creates a single point of failure for that controller.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: Before deactivating or replacing an APIC member during maintenance, verify `acidiag avread` shows `clusterSize=3` and `operSize=3` with `Data Layer` converged (`acidiag rvread`). If a newly joined or upgraded controller causes shard divergence (`diverged` replicas), set `infraWiNode` `adminSt` to `out-of-service` for the faulty node (or decommission via GUI/CLI) and confirm the remaining 2 nodes hold valid `2/3` quorum before wiping and re-imaging the failed controller.'
      }
    ],
    cliConfigs: [
      {
        title: 'Inspect APIC Cluster Membership, Operational Size & Chassis IDs (Simulated evidence)',
        label: 'Inspect APIC Cluster Membership, Operational Size & Chassis IDs (Simulated evidence)',
        platform: 'Cisco Nexus 9000 ACI Mode (APIC 6.0(x)) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
acidiag avread
moquery -c infraWiNode`
      },
      {
        title: 'Inspect APIC Data Layer Shards, Leaders & Replica Convergence (Simulated evidence)',
        label: 'Inspect APIC Data Layer Shards, Leaders & Replica Convergence (Simulated evidence)',
        platform: 'Cisco Nexus 9000 ACI Mode (APIC 6.0(x)) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
acidiag rvread
acidiag rvread policymgr`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `acidiag avread` reports `clusterSize=3`, `operSize=3`, `active=YES` across `APIC-ALPHA-01/02/03` with matching TEP IPs in `10.0.0.0/16` and health `255` (`fully-fit`), while `acidiag rvread` confirms all shards across `policymgr` and peer services show balanced leaders (`L`) and converged replicas (`R`) with zero `diverged` flags.',
    comparisonTable: {
      title: 'APIC Cluster Topologies & Quorum Failure Tolerance',
      headers: ['Cluster Size', 'Write Quorum Required', 'Simultaneous Node Failures Tolerated', 'EuroForge Architectural Guidance'],
      rows: [
        ['1 Node (Lab / PoC)', '1 of 1', '0 (Complete control-plane loss on failure)', 'Never use in production; lab/sandbox only'],
        ['3 Nodes (Standard Prod)', '2 of 3', '1 controller failure preserves full read/write', 'Baseline for DC-ALPHA (APIC-ALPHA-01/02/03)'],
        ['4 Nodes (3 Active + 1 Standby)', '2 of 3 active', '1 active failure; manual/scripted standby activation', 'Used when cold/warm spare readiness is required without 5-node cost'],
        ['5 Nodes (Large Scale)', '3 of 5', '2 controller failures preserve quorum', 'Required only for high endpoint/leaf scale or Multi-Pod spread resilience']
      ]
    },
    troubleshooting: [
      {
        symptom: 'APIC GUI displays "Cluster is in read-only mode" and REST API POST mutations fail with HTTP 400/503 after maintenance on APIC-ALPHA-02',
        causes: [
          'Only 1 of 3 APIC nodes is reachable in the data layer (`operSize=1` vs `clusterSize=3`), so the cluster lost 2-of-3 write quorum.',
          'APIC-ALPHA-03 lost Infra VLAN `3967` connectivity due to a leaf uplink flap while APIC-ALPHA-02 was powered down.'
        ],
        resolution: [
          'Run `acidiag avread` on each reachable APIC via OOB/CIMC console to identify which controllers are `active=NO` or `inoperable`.',
          'Restore leaf fabric links or Infra VLAN `3967` reachability for at least two controllers so `operSize` reaches `2` and `policymgr` shards elect leaders.'
        ]
      },
      {
        symptom: 'A single leaf switch reload disconnects APIC-ALPHA-01 from the cluster despite dual VIC ports',
        causes: [
          'Both VIC ports of `APIC-ALPHA-01` were cabled to the same leaf (`Node 111`) instead of spanning two different leaves (`Node 111` and `Node 112`).',
          'Or an engineer attempted to configure an LACP port-channel toward an APIC instead of native active/backup NIC teaming.'
        ],
        resolution: [
          'Re-cable one VIC port of `APIC-ALPHA-01` to `Node 112` and verify native APIC active/backup bonding (no leaf-side vPC/LACP toward APIC).',
          'Confirm LLDP adjacency from `APIC-ALPHA-01` to both `Node 111` and `Node 112` via `show lldp neighbors` on the leaves.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Auditing APIC 3-Node Quorum & Shard Health via acidiag and moquery',
      objectives: [
        'Verify `clusterSize=3`, `operSize=3`, and shard replica convergence across `APIC-ALPHA-01/02/03`.',
        'Map `infraWiNode` MOs to physical TEP addresses and verify active/backup VIC leaf connectivity.'
      ],
      steps: [
        'Execute `acidiag avread` and record `clusterSize`, `operSize`, `chassisId`, and `health` for all three controllers.',
        'Run `moquery -c infraWiNode` to correlate each controller node ID (`1`, `2`, `3`) with its `addr` in `10.0.0.0/16` and `adminSt`.',
        'Run `acidiag rvread policymgr` and confirm every shard displays one leader and synchronized replicas with zero `diverged` states.'
      ]
    },
    interviewQA: [
      {
        q: 'What happens to live application traffic across EuroForge DC-ALPHA if all three APIC controllers go offline simultaneously?',
        a: 'B1-B2: Existing traffic keeps flowing normally because APIC is not in the packet forwarding path, though administrators cannot make configuration changes. Senior Detail: In ACI, `ALPHA-LEAF-101..104` and `ALPHA-SPINE-101/102` run IS-IS underlay, COOP endpoint database, and hardware TCAM/policy CAM locally. During an APIC outage (**headless mode**), existing EPG contracts, VXLAN routing, and L3Out BGP sessions continue operating. However, new policy pushes, VMM port-group orchestration, dynamic fault aggregation, and new switch onboarding halt until at least `2 of 3` APICs restore quorum. Follow-up: Does silent endpoint learning still work during headless mode? Local data-plane MAC/IP learning and spine COOP updates continue on the switches, though APIC UI/API endpoint views become stale until sync resumes.',
        difficulty: 'Foundation'
      },
      {
        q: 'Why does Cisco prohibit configuring LACP/vPC between an APIC controller and two leaf switches?',
        a: 'B1-B2: APIC uses built-in active/backup NIC bonding rather than LACP so it can discover and join the fabric before any leaf policy exists. Senior Detail: During initial fabric bootstrap, leaf ports have no LACP port-channel policy pushed yet; APIC relies on LLDP over Infra VLAN `3967` across two independent VIC interfaces (`active/backup`) to obtain a DHCP TEP IP from the directly attached leaf. Configuring vPC/LACP on leaf ports facing an APIC breaks controller discovery and risks infra-VLAN loops. Follow-up: What happens if the active APIC VIC link fails? The APIC bond fails over to its standby VIC port connected to the second leaf without requiring LACP negotiation.',
        difficulty: 'Intermediate'
      },
      {
        q: 'Explain how APIC data sharding and quorum interact when 1 of 3 controllers fails versus when 2 of 3 controllers fail.',
        a: 'B1-B2: With 1 node down (2 of 3 up), the cluster keeps write quorum and stays operational; with 2 nodes down (1 of 3 up), the surviving node becomes read-only. Senior Detail: Each APIC service shards its MIT state across `32` shards (`3` replicas each). When 1 node fails, `2 of 3` replicas remain online for every shard, allowing leader election and read/write quorum (`floor(3/2) + 1 = 2`). When 2 nodes fail, the lone survivor holds only 1 replica per shard (`< 2`), so it refuses writes (`read-only`) to prevent split-brain divergence if the other two nodes are merely network-partitioned. Follow-up: How do you recover if two APIC hardware chassis suffer permanent failure? Wipe or replace the failed units, commission them with matching Fabric Name/TEP/Infra VLAN, or perform supported TAC single-node recovery procedures.',
        difficulty: 'Senior'
      },
      {
        q: 'An architect proposes deploying 2 APIC nodes in DC-ALPHA and 1 APIC node in DC-BETA across a single Multi-Pod WAN link. Defend or critique this design.',
        a: 'B1-B2: That works as a 3-node cluster only if latency and Infra VLAN rules are respected, though a WAN outage can isolate the DC-BETA APIC. Senior Detail: A 3-node cluster spanning two Pods (`2` in Pod 1, `1` in Pod 2) is valid in Multi-Pod provided round-trip latency between APICs stays within Cisco Multi-Pod limits (typically `<= 50 ms` RTT, verify release guide) and IPN carries Infra VLAN/TEP reachability. However, if the IPN/DCI fails, `DC-ALPHA` retains `2/3` quorum (read/write) while the isolated `DC-BETA` APIC drops to `1/3` (read-only), leaving `DC-BETA` switches headless for policy edits until IPN recovers. Never confuse this with Multi-Site, where each site requires its own independent APIC cluster orchestrated by NDO. Follow-up: Why not deploy 2 APICs total to save cost? A 2-node cluster has quorum `2`, meaning losing either node freezes all policy writes—worse availability than 1 node.',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Cisco APIC Getting Started Guide, Release 6.0(x)', url: REFS.apicGettingStarted60x },
      { label: 'Cisco ACI Fundamentals, Release 6.0(x)', url: REFS.aciFundamentals60x }
    ]
  });

  // =========================================================================
  // 2. aci5d3-apic-controller-discovery-node-reg
  // =========================================================================
  addTopic(cisco, CAT, SUB_APIC, {
    id: 'aci5d3-apic-controller-discovery-node-reg',
    title: 'APIC Cluster Formation, Fabric Node Registration (Node ID, Pod ID) & acidiag fnvread',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Orchestrate deterministic zero-touch ACI fabric bring-up in EuroForge DC-ALPHA (Pod 1), registering leaf Node 111..116 and spine Node 101..102 sequentially via LLDP, DHCP TEP assignment, and acidiag fnvread verification.',
    tags: ['Fabric Discovery', 'fnvread', 'Node ID', 'Pod ID', 'TEP DHCP', 'LLDP'],
    overview: 'Cisco ACI fabric bring-up replaces manual switch-by-switch CLI bootstrapping with a deterministic **LLDP + DHCP + Infra VLAN** discovery cascade. Starting from `APIC-ALPHA-01` (which acts as the initial DHCP server and cluster seed), discovery propagates hop-by-hop: directly attached seed leaves (`Node 111/112`) request a **TEP IP** from `10.0.0.0/16` over **Infra VLAN `3967`**, get registered in the APIC Fabric Membership table with an explicit **Pod ID (`1`)** and **Node ID (`111..116`)**, then download policy so discovery advances upstream to `ALPHA-SPINE-101/102` and downstream to remaining leaves (`Node 113..116`). The authoritative Fabric Node Vector (`FNV`) state is verified via **`acidiag fnvread`** and the **`fabricNode`** MO.',
    keyConcepts: [
      { term: 'Immutable Bootstrap Parameters (Fabric Name, TEP Pool, Infra VLAN, GIPo)', detail: 'During APIC-ALPHA-01 setup, four parameters are locked for the life of the fabric: **Fabric Name**, **TEP Pool** (`10.0.0.0/16`), **Infra VLAN** (`3967`), and **GIPo Pool** (`225.0.0.0/15`). Changing any of these later requires a destructive fabric wipe (`setup-clean-config.sh`).' },
      { term: 'Hop-by-Hop LLDP & Infra VLAN 3967 DHCP Cascade', detail: 'Switches ship unconfigured in ACI mode with LLDP enabled. When an unregistered leaf connects to an already-registered switch or APIC, it sends an LLDP TLV identifying its serial/chassis model, receives Infra VLAN `3967` + DHCP relay assistance, and obtains a `/32` TEP IP from the APIC DHCP pool.' },
      { term: 'Pod ID, Node ID & Fabric Membership Registration', detail: 'Administrators assign each discovered serial number a **Pod ID** (`1` for `DC-ALPHA`), **Node ID** (`101–102` spines, `111–114` leaves, `115–116` border leaves — valid switch Node IDs `101–4000`), and **Node Name**. Once registered, the APIC pushes an identity certificate and moves the node to `active`.' },
      { term: 'acidiag fnvread & fabricNode State Lifecycle', detail: '`acidiag fnvread` prints the live Fabric Node Vector across all APICs and switches, displaying `ID`, `Pod ID`, `Name`, `Serial Number`, `IP Address` (TEP), `Role` (`leaf`/`spine`), and `State` (`active`, `discovering`, `inactive`, `decommissioned`).' }
    ],
    architectureDetails: [
      {
        term: 'Sequential Hop-by-Hop ACI Fabric Discovery Flow',
        title: 'Sequential Hop-by-Hop ACI Fabric Discovery Flow',
        detail: 'DC-ALPHA Discovery Sequence:\n```\n[1] APIC-ALPHA-01 Setup (TEP 10.0.0.1, Infra VLAN 3967, GIPo 225.0.0.0/15)\n       |\n       v  (LLDP + DHCP Discover on Infra VLAN 3967)\n[2] Seed Leaf ALPHA-LEAF-101 (Node 111) -> Registered -> Receives TEP 10.0.0.64/32\n       |\n       v  (Leaf 111 relays DHCP / LLDP upstream)\n[3] Spines ALPHA-SPINE-101/102 (Node 101/102) -> Registered -> TEP 10.0.0.65-66\n       |\n       v  (Spines relay downstream to remaining leaves)\n[4] Leaves 112..116 + APIC-ALPHA-02/03 join cluster -> Full IS-IS + COOP convergence\n```'
      },
      {
        term: 'Infra VLAN 3967 Overlap Hazard with External Switches',
        title: 'Infra VLAN 3967 Overlap Hazard with External Switches',
        detail: 'Because ACI reserves Infra VLAN `3967` internally on fabric uplinks and APIC-facing ports, external legacy switches or VMware vSwitches connected to leaf access ports must never carry `VLAN 3967` unless specifically extending AVS/AVE or Multi-Pod infra configurations. In EuroForge, access VLANs stay within `101–120` and `1100–1199` to eliminate accidental Infra VLAN collisions.'
      },
      {
        term: 'Precondition & Operational Risk Warning',
        title: 'Precondition & Operational Risk Warning',
        detail: 'Preconditions: Confirm `Infra VLAN 3967` does not collide with legacy trunk VLANs (`VP-PHYS-STATIC` `101–120`, `VP-L3OUT-STATIC` `3901–3910`), ensure TEP Pool `10.0.0.0/16` does not overlap corporate subnets (`10.101.0.0/16`), and verify switch BIOS/ACI image compatibility. Operational Risk: Registering a switch with the wrong **Pod ID** or duplicate **Node ID**, or mis-typing the Infra VLAN on `APIC-ALPHA-02/03`, leaves nodes stuck in `discovering`/`inactive` and blocks cluster join.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: If a leaf or spine is registered with an incorrect Node ID (`e.g., 199` instead of `113`) or wrong Pod ID, do not edit the Node ID in-place. Decommission the node (`Remove From Controller` / `fabricNode` decommission), wipe the switch cleanly (`setup-clean-config.sh` + reload if already active), wait for `acidiag fnvread` to clear the stale entry, and re-register the serial number with the canonical EuroForge Node ID.'
      }
    ],
    cliConfigs: [
      {
        title: 'Verify Fabric Node Vector (FNV) Registration & TEP Assignments via acidiag fnvread (Simulated evidence)',
        label: 'Verify Fabric Node Vector (FNV) Registration & TEP Assignments via acidiag fnvread (Simulated evidence)',
        platform: 'Cisco Nexus 9000 ACI Mode (APIC 6.0(x)) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
acidiag fnvread
moquery -c fabricNode -f 'fabric.Node.role!="controller"'`
      },
      {
        title: 'Inspect DHCP TEP Pool Allocation & LLDP Adjacency on Seed Leaf Node 111 (Simulated evidence)',
        label: 'Inspect DHCP TEP Pool Allocation & LLDP Adjacency on Seed Leaf Node 111 (Simulated evidence)',
        platform: 'Cisco Nexus 9000 ACI Mode (APIC 6.0(x)) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show fabric membership
show lldp neighbors
moquery -c dhcpLease`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `acidiag fnvread` displays `Node 101/102` (`spine`, `Pod 1`), `Node 111..114` (`leaf`, `Pod 1`), and `Node 115/116` (`leaf`, `Pod 1`) all in `active` state with `/32` TEP IPs allocated from `10.0.0.0/16`; `moquery -c dhcpLease` confirms active DHCP bindings for each switch serial number.',
    comparisonTable: {
      title: 'ACI Fabric Discovery States & Root Causes',
      headers: ['fnvread / Fabric Membership State', 'Operational Meaning', 'Primary Diagnostic Check', 'Remediation Action'],
      rows: [
        ['undiscovered (not listed)', 'Leaf/Spine has not completed LLDP + DHCP exchange', 'Check physical SFP/QSFP optics & LLDP on upstream leaf/spine', 'Verify fabric ports are admin-up and transceivers are Cisco-supported'],
        ['discovering / inactive (TEP assigned)', 'Switch obtained TEP IP but lacks registration or cert/version match', 'Check Fabric Membership pending list & APIC firmware policy', 'Approve Node ID/Pod ID or align switch ACI firmware version'],
        ['active (in-service)', 'Node registered, IS-IS/COOP up, receiving APIC policies', 'Verify `acidiag fnvread` & `show isis adjacency`', 'Ready for tenant/access policy provisioning'],
        ['decommissioned / unsupported', 'Node removed from fabric or incompatible hardware PID', 'Check `fabricNode` `fabricSt` and hardware compatibility matrix', 'Wipe switch cleanly before re-registering or replace unsupported PID']
      ]
    },
    troubleshooting: [
      {
        symptom: 'ALPHA-LEAF-103 (Node 113) stays missing from APIC Fabric Membership pending list after cabling uplinks to ALPHA-SPINE-101/102',
        causes: [
          'Spines `Node 101/102` have not yet been registered in `Pod 1`, so they cannot act as DHCP relays on Infra VLAN `3967` for downstream leaves.',
          'Or `Node 113` was previously used in a lab fabric and still holds stale configuration on bootflash instead of booting clean.'
        ],
        resolution: [
          'Verify `acidiag fnvread` shows `Node 101` and `Node 102` in `active` state first.',
          'Console into `Node 113`, check `show lldp neighbors`, and if stale fabric state exists run `setup-clean-config.sh` followed by `reload` to trigger fresh discovery.'
        ]
      },
      {
        symptom: 'APIC-ALPHA-02 fails cluster bring-up with "Cluster configuration mismatch" against APIC-ALPHA-01',
        causes: [
          'The operator entered a different `Infra VLAN` (e.g. `3966` instead of `3967`), `Fabric Name`, or `TEP Pool` during `APIC-ALPHA-02` initial setup wizard.',
          'Or `APIC-ALPHA-02` is attached to an unregistered leaf port that cannot reach `APIC-ALPHA-01` over `Infra VLAN 3967`.'
        ],
        resolution: [
          'Ensure `APIC-ALPHA-02` is wired to already-active seed leaves (`Node 111/112` or `113/114`) with matching `Fabric Name`, `TEP Pool 10.0.0.0/16`, and `Infra VLAN 3967`.',
          'Re-run `acidiag cluster clean` / initial setup on `APIC-ALPHA-02` with exact cluster parameters (in APIC `6.0(2)+`, Simplified Cluster Bringup GUI propagates these automatically).'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Tracing Hop-by-Hop Fabric Discovery & fnvread Verification in DC-ALPHA',
      objectives: [
        'Trace LLDP, Infra VLAN `3967`, and DHCP TEP allocation from `APIC-ALPHA-01` through `Node 111` to `ALPHA-SPINE-101`.',
        'Validate `acidiag fnvread` and `fabricNode` MO state for `Pod 1` leaves and spines.'
      ],
      steps: [
        'Run `acidiag fnvread` and verify every node in `DC-ALPHA` (`101-102`, `111-116`) matches the canonical `Pod ID = 1` and `Name` inventory.',
        'Inspect `moquery -c dhcpLease` to confirm TEP leases from `10.0.0.0/16` are bound to switch serial numbers.',
        'Query `moquery -c fabricNode -f \'fabric.Node.id=="111"\'` and confirm `fabricSt` is `active` and `adSt` is `on`.'
      ]
    },
    interviewQA: [
      {
        q: 'Walk through the exact sequence of events when a brand-new leaf switch (`ALPHA-LEAF-104`, Node 114) is cabled to `ALPHA-SPINE-101/102` and powered on.',
        a: 'B1-B2: The new leaf uses LLDP and DHCP on the Infra VLAN to get a TEP IP from APIC, appears in Fabric Membership for approval, and then downloads policies. Senior Detail: (1) `Node 114` boots ACI mode and sends LLDP frames with its hardware model and serial number on fabric uplinks; (2) Active `ALPHA-SPINE-101/102` recognize the neighbor as an ACI switch and relay DHCP Discover packets over `Infra VLAN 3967` to the APIC cluster; (3) APIC allocates a `/32` TEP IP from `10.0.0.0/16` (`dhcpLease`) and lists the serial in pending Fabric Membership; (4) Once the admin assigns `Pod 1`, `Node ID 114`, and name `ALPHA-LEAF-104`, APIC validates its hardware certificate, establishes TLS/OpFlex, updates `acidiag fnvread` to `active`, and pushes baseline fabric policies. Follow-up: Why are Node IDs 1–100 skipped for switches? Node IDs `1–31` are reserved for APIC controllers, and Cisco recommends starting switches at `101+`.',
        difficulty: 'Foundation'
      },
      {
        q: 'Why can you not change the TEP pool (`10.0.0.0/16`) or Infra VLAN (`3967`) non-disruptively once DC-ALPHA is in production?',
        a: 'B1-B2: Every controller, spine, leaf, and internal tunnel depends on the TEP pool and Infra VLAN, so changing them requires rebuilding the fabric. Senior Detail: The TEP pool and Infra VLAN bootstrap IS-IS underlay routing, APIC intra-cluster shard replication, VXLAN VTEP addressing, and VMM/AVS infra encapsulations. Modifying either parameter invalidates every switch `dhcpLease`, breaks APIC quorum communication, and requires wiping controllers and switches cleanly (`setup-clean-config.sh`). Follow-up: What should you check before selecting a TEP pool during greenfield design? Ensure zero overlap with existing corporate routing, L3Out subnets, or future Multi-Pod/Multi-Site Pod TEP pools (`10.1.0.0/16`, `10.2.0.0/16`).',
        difficulty: 'Intermediate'
      },
      {
        q: 'How does `acidiag fnvread` differ from `moquery -c fabricNode`, and when do engineers check both?',
        a: 'B1-B2: `acidiag fnvread` shows the low-level Fabric Node Vector table locally, while `moquery -c fabricNode` queries the APIC object store. Senior Detail: `acidiag fnvread` inspects the live fabric node vector distributed across nodes—crucial when APIC data-layer sync is degraded or during switch RMA/decommissioning when a stale serial lingers in FNV despite UI cleanup. `moquery -c fabricNode` displays the MIT representation (`dn`, `role`, `fabricSt`, `adSt`, `serial`, `version`). Checking both exposes discrepancies between MIT intent and distributed FNV reality. Follow-up: What state appears in `fnvread` while a switch is upgrading firmware during discovery? Nodes transition through `discovering` / `inactive` until the firmware upgrade and reboot complete.',
        difficulty: 'Senior'
      },
      {
        q: 'During a DC-ALPHA hardware expansion, an engineer connects a new leaf whose factory ACI version is older than APIC 6.0(x) and fails auto-discovery. How do you design safe onboarding?',
        a: 'B1-B2: Check the compatibility matrix first and configure a Fabric Maintenance / Firmware Group or pre-stage the switch image before cabling if versions are too far apart. Senior Detail: APIC auto-upgrades newly discovered switches only within supported upgrade/downgrade paths defined in the Cisco ACI Compatibility Matrix. If a factory-shipped leaf runs an ancient 4.x/5.x image outside direct APIC `6.0(x)` auto-bootstrap support, pre-stage the target ACI switch image via USB/console (`bootflash:`) or a staging step before integrating it into production `ALPHA-SPINE-101/102`. Also bind the new Node ID into the target Switch Firmware Group in advance so it matches `Node 111..116`. Follow-up: How do you verify firmware parity post-registration? Inspect `fabricNode` `version` or `show version` across `acidiag fnvread` members.',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Cisco APIC Getting Started Guide, Release 6.0(x)', url: REFS.apicGettingStarted60x },
      { label: 'Cisco APIC Basic Configuration Guide, Release 6.0(x)', url: REFS.apicBasicConfig60x }
    ]
  });

  // =========================================================================
  // 3. aci5d3-apic-oob-vs-inband-mgmt
  // =========================================================================
  addTopic(cisco, CAT, SUB_APIC, {
    id: 'aci5d3-apic-oob-vs-inband-mgmt',
    title: 'Out-of-Band (mgmt:oob) vs In-Band (mgmt:inb) Management Connectivity, Contracts & Reachability Isolation',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Architect isolated Out-of-Band (10.250.0.11/.12/.13/24) and optional In-Band management planes inside the system mgmt tenant with explicit vzBrCP contracts, VRF separation, and deterministic failover preferences.',
    tags: ['mgmt:oob', 'mgmt:inb', 'Management Contracts', 'Tenants mgmt', 'mgmtOoB', 'mgmtInB'],
    overview: 'Every APIC, spine, and leaf in EuroForge `DC-ALPHA` participates in two distinct management planes configured under the built-in **`mgmt` tenant**: **Out-of-Band (`mgmt:oob`, `mgmtOoB`)** using the physical dedicated `mgmt0` RJ45/SFP management port, and **In-Band (`mgmt:inb`, `mgmtInB`)** using front-panel fabric data ports mapped into the **`inb` VRF** via a dedicated Bridge Domain and management EPG. Unlike standalone NX-OS where `mgmt0` defaults to open access, ACI applies a **zero-trust whitelist model** even on the management plane: external reachability to APICs and switches (HTTPS, SSH, SNMP, NTP, Syslog, TACACS+) requires explicit **Out-of-Band or In-Band Contracts** (`vzBrCP`) and **Management Connectivity Preference** ordering.',
    keyConcepts: [
      { term: 'Tenant mgmt Pre-Built VRFs (oob vs inb)', detail: 'The `mgmt` tenant contains two separate VRFs: `oob` (isolated to hardware `mgmt0` ports, never routed through leaf front-panel ASICs) and `inb` (routed across the ACI VXLAN data plane through a Bridge Domain such as `inb` and an L3Out or static default gateway).' },
      { term: 'mgmtRsOoBStNode vs mgmtRsInBStNode Static Addressing', detail: 'Static management IPs are bound to fabric nodes (`topology/pod-1/node-111`) using `mgmtRsOoBStNode` (`10.250.0.x/24`, GW `10.250.0.1`) under `mgmtOoB` and `mgmtRsInBStNode` under `mgmtInB`. APIC OOB IPs (`10.250.0.11/.12/.13`) live on the `oob` interface (`oobmgmt`).' },
      { term: 'Explicit Management Contracts (ooBContract / inBContract)', detail: 'Configuring an OOB IP alone does **not** permit SSH, HTTPS, NTP, or TACACS+ traffic. You must attach an **Out-of-Band Contract** (`vzOOBBrCP`) between an **External Management Instance Profile** (`mgmtExtMgmtEntity` / `0.0.0.0/0` or jump-host `/24`) and the `default` OOB EPG (`mgmtOoB`), or standard `vzBrCP` contracts for `mgmtInB`.' },
      { term: 'Management Connectivity Preference (OOB vs In-Band)', detail: 'Fabric-originated management services (DNS, NTP, Syslog, SNMP traps, TACACS+/RADIUS, call-home) consult the **Connectivity Preference** (`oob` vs `inband`) to decide which source interface and routing table to exit. If `inband` is preferred without a working `inb` L3Out/BD gateway, external AAA and NTP fail silently even though OOB works.' }
    ],
    architectureDetails: [
      {
        term: 'EuroForge mgmt Tenant OOB vs In-Band Isolation Blueprint',
        title: 'EuroForge mgmt Tenant OOB vs In-Band Isolation Blueprint',
        detail: 'Management Plane Separation in EuroForge DC-ALPHA:\n```\n  OOB Mgmt Switch (10.250.0.1/24) <=== [mgmt0 physical ports] ===> APIC-01..03 (.11-.13)\n       (Tenant mgmt / VRF oob)                                      Leaves 111..116 / Spines\n       Contract: CON-OOB-MGMT (HTTPS 443, SSH 22, TACACS 49, NTP 123)\n\n  [Optional Data-Plane Mgmt]     <=== [Front-panel Data Ports] ===> In-Band EPG (VRF inb)\n       (Tenant mgmt / VRF inb)    Requires BD + Encap VLAN + L3Out / External GW\n```'
      },
      {
        term: 'Why OOB Contracts Differ from Standard Tenant Contracts',
        title: 'Why OOB Contracts Differ from Standard Tenant Contracts',
        detail: 'In the data plane, leaf ASIC policy CAM enforces `vzBrCP` contracts. On the `mgmt0` OOB port, traffic bypasses the front-panel switching ASIC and hits the Linux/management CPU `iptables`/CoPP filters programmed by **Out-of-Band Contracts** (`vzOOBBrCP`) under `uni/tn-mgmt`. Missing an OOB contract filter (such as `UDP/123` for NTP or `TCP/49` for TACACS+) drops management traffic at the node CPU even if the OOB switch shows L2/L3 reachability.'
      },
      {
        term: 'Precondition & Operational Risk Warning',
        title: 'Precondition & Operational Risk Warning',
        detail: 'Preconditions: Confirm `10.250.0.0/24` does not overlap any tenant subnet (`TEN-PRODUCTION`, `TEN-SHARED`) or TEP pool (`10.0.0.0/16`), and ensure the OOB contract permits `HTTPS (443)`, `SSH (22)`, and `ICMP` from the management jump-host subnet before restricting `0.0.0.0/0`. Operational Risk: Deleting or tightening the active OOB contract without an allowed jump-host prefix locks out GUI/SSH access to `APIC-ALPHA-01/02/03`, forcing recovery via hardware **CIMC KVM** console.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: Capture a pre-change APIC configuration snapshot (`configSnapshot`) before modifying `uni/tn-mgmt` contracts or switching **Connectivity Preference** between `oob` and `inband`. If GUI/REST access drops immediately after an OOB contract edit, connect via CIMC serial/vKVM console on `APIC-ALPHA-01`, verify `moquery -c mgmtRsOoBStNode` and `vzOOBBrCP`, or trigger rollback to the pre-change snapshot from the APIC CLI.'
      }
    ],
    cliConfigs: [
      {
        title: 'Verify OOB & In-Band Static Node Address Bindings in Tenant mgmt (Simulated evidence)',
        label: 'Verify OOB & In-Band Static Node Address Bindings in Tenant mgmt (Simulated evidence)',
        platform: 'Cisco Nexus 9000 ACI Mode (APIC 6.0(x)) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
moquery -c mgmtRsOoBStNode
moquery -c mgmtRsInBStNode
moquery -c mgmtConnectivityPrefs`
      },
      {
        title: 'Verify Active OOB Contract Filters & Leaf mgmt0 IP/Route State (Simulated evidence)',
        label: 'Verify Active OOB Contract Filters & Leaf mgmt0 IP/Route State (Simulated evidence)',
        platform: 'Cisco Nexus 9000 ACI Mode (APIC 6.0(x)) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
moquery -c vzOOBBrCP
show ip interface brief vrf management
show ip route vrf management`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `moquery -c mgmtRsOoBStNode` returns static `10.250.0.0/24` bindings (`gw=10.250.0.1`) for `APIC-ALPHA-01/02/03`, `Node 101/102`, and `Node 111..116`; `moquery -c mgmtConnectivityPrefs` confirms `interfacePref: ooband`, and `vzOOBBrCP` permits `TCP/443`, `TCP/22`, `TCP/49`, and `UDP/123` from authorized management subnets.',
    comparisonTable: {
      title: 'Out-of-Band (mgmt:oob) vs In-Band (mgmt:inb) Management Plane Comparison',
      headers: ['Attribute', 'Out-of-Band (mgmt:oob)', 'In-Band (mgmt:inb)'],
      rows: [
        ['Physical Interface & VRF', 'Dedicated `mgmt0` port; `mgmt:oob` VRF', 'Front-panel fabric leaf ports; `mgmt:inb` VRF'],
        ['Failure Independence', 'Survives total fabric spine/leaf data-plane outage', 'Depends on leaf/spine VXLAN fabric & BD/L3Out health'],
        ['Contract Object Model', 'Out-of-Band Contract (`vzOOBBrCP`) + External Mgmt Instance Profile', 'Standard Contract (`vzBrCP`) between `mgmtInB` EPG and L3Out/ExtEPG'],
        ['EuroForge Deployment Role', 'Mandatory primary plane (`10.250.0.11/.12/.13/24`) for APICs, NDO & AAA', 'Optional secondary plane for telemetry/automation only if L3Out mgmt exists']
      ]
    },
    troubleshooting: [
      {
        symptom: 'OOB switch ARP shows APIC-ALPHA-01 MAC on 10.250.0.11, but HTTPS (443) and SSH (22) connections time out',
        causes: [
          'An `oob` static node IP (`mgmtRsOoBStNode`) is configured, but no Out-of-Band Contract (`vzOOBBrCP`) is provided by `mgmtOoB` and consumed by `mgmtExtMgmtEntity` for the admin jump-host subnet.',
          'Or the OOB filter explicitly permits `TCP/443` while omitting `TCP/22` or stateful reverse-flow flags.'
        ],
        resolution: [
          'Connect via APIC CIMC KVM console and query `moquery -c vzOOBBrCP` and `moquery -c mgmtInstP`.',
          'Attach an OOB contract permitting `TCP/443`, `TCP/22`, and `ICMP` from the EuroForge jump-host CIDR (`10.250.0.0/24` or admin Bastion subnet) and verify immediately.'
        ]
      },
      {
        symptom: 'NTP synchronization and TACACS+ logins fail on all leaves despite valid OOB gateway 10.250.0.1',
        causes: [
          '`mgmtConnectivityPrefs` (`Connectivity Preference`) was switched to `inband` even though `mgmt:inb` has no valid In-Band default gateway or L3Out.',
          'Or the OOB contract permits inbound `TCP/443` only and omits outbound/bidirectional `UDP/123` (NTP) and `TCP/49` (TACACS+).'
        ],
        resolution: [
          'Inspect `moquery -c mgmtConnectivityPrefs` and set `interfacePref` to `ooband` unless an operational `inb` path is deliberately engineered.',
          'Verify `vzOOBBrCP` filters include `UDP/123` and `TCP/49` (plus `UDP/1812` if RADIUS is enabled) and check `show ntp peers` on a leaf.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Auditing mgmt Tenant OOB Bindings, Contracts & Connectivity Preferences',
      objectives: [
        'Inspect `mgmtRsOoBStNode` and `vzOOBBrCP` objects in `uni/tn-mgmt` for EuroForge `DC-ALPHA`.',
        'Verify `mgmtConnectivityPrefs` aligns management traffic egress with the active `oob` gateway `10.250.0.1`.'
      ],
      steps: [
        'Run `moquery -c mgmtRsOoBStNode` and verify node DNs `topology/pod-1/node-1..3` and `node-111..116` map to `10.250.0.0/24` with `gw=10.250.0.1`.',
        'Run `moquery -c vzOOBBrCP` to confirm explicit filter bindings for `443`, `22`, `49`, and `123`.',
        'Verify `moquery -c mgmtConnectivityPrefs` reports `interfacePref` matching the intended OOB management design.'
      ]
    },
    interviewQA: [
      {
        q: 'Why can an engineer ping or see ARP for an APIC `mgmt0` IP (`10.250.0.11`) yet still be blocked from HTTPS or SSH?',
        a: 'B1-B2: ACI enforces whitelist contracts even on Out-of-Band management, so configuring an IP without an OOB contract blocks application ports. Senior Detail: Under `uni/tn-mgmt`, `mgmtRsOoBStNode` programs the interface IP/gateway, while **Out-of-Band Contracts** (`vzOOBBrCP`) provided by the `default` `mgmtOoB` EPG and consumed by an External Management Instance Profile (`mgmtExtMgmtEntity`) populate CPU management filters. Without explicit filter entries for `TCP/443`, `TCP/22`, or `ICMP`, packets are dropped at the management plane. Follow-up: Where do you recover if you accidentally remove the OOB contract? Via CIMC hardware KVM/SOL console, REST via local loopback, or In-Band management if previously configured.',
        difficulty: 'Foundation'
      },
      {
        q: 'What is the architectural purpose of `mgmtConnectivityPrefs` (`Connectivity Preference`), and what breaks when it is misconfigured?',
        a: 'B1-B2: It tells ACI controllers and switches whether to use Out-of-Band or In-Band management for fabric-initiated services like NTP, DNS, and TACACS+. Senior Detail: When both `mgmtOoB` and `mgmtInB` addresses exist on `Node 111..116`, management daemons need a deterministic source interface and VRF (`oob` vs `inb`). Setting `interfacePref` to `inband` without a working `inb` Bridge Domain, leaf encap, and L3Out breaks NTP, Syslog, SNMP traps, and remote AAA even while `mgmt0` responds to inbound SSH. Follow-up: Can specific services override global preference? Some policies (like AAA provider groups or syslog) let you bind a specific management EPG (`epgDn` pointing to `oob` or `inb`), overriding or scoping reachability.',
        difficulty: 'Intermediate'
      },
      {
        q: 'Contrast how In-Band management (`mgmt:inb`) reaches external servers compared to Out-of-Band (`mgmt:oob`).',
        a: 'B1-B2: OOB uses dedicated `mgmt0` cables straight to an OOB switch, whereas In-Band routes management packets across the ACI VXLAN fabric through a BD and L3Out. Senior Detail: `mgmt:oob` bypasses front-panel switching ASICs and relies on an independent OOB network (`10.250.0.0/24`), surviving leaf/spine data-plane failures. `mgmt:inb` requires configuring an `inb` Bridge Domain, an internal management VLAN encap, static node bindings (`mgmtRsInBStNode`), and an `inb` VRF L3Out (or direct leaf attachment) plus standard `vzBrCP` contracts—offering higher bandwidth for telemetry/firmware downloads at the cost of fate-sharing with fabric uplinks. Follow-up: What happens to APIC `mgmt:inb` if Infra VLAN `3967` fails? APIC In-Band packets enter via its VIC ports over the fabric, so leaf-to-APIC uplink loss kills `mgmt:inb`.',
        difficulty: 'Senior'
      },
      {
        q: 'Design a resilient management architecture for EuroForge DC-ALPHA that satisfies both zero-trust security audit and emergency fabric recovery.',
        a: 'B1-B2: Keep OOB on an isolated management VRF (`10.250.0.0/24`) with strict jump-host OOB contracts, and pair it with CIMC hardware console access. Senior Detail: Enforce four controls: (1) Place `APIC-ALPHA-01/02/03` and all switch `mgmt0` ports on dedicated OOB switches (`10.250.0.0/24`, GW `10.250.0.1`), (2) Replace `0.0.0.0/0` in `mgmtExtMgmtEntity` with explicit Bastion, `NDO-CLUSTER-01` (`10.250.0.50`), ISE/TACACS+, NTP, and monitoring CIDRs inside `vzOOBBrCP`, (3) Set `mgmtConnectivityPrefs` to `ooband` (with `mgmtInB` only if needed for high-rate streaming telemetry), and (4) Place CIMC BMC ports on a separate hardware-recovery subnet so a bad OOB contract never blocks console recovery. Follow-up: Should `NDO-CLUSTER-01` (`10.250.0.50`) reach APICs over OOB or In-Band? In EuroForge, NDO communicates with APICs over the dedicated OOB network (`10.250.0.0/24`) so fabric changes never sever orchestrator control.',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Cisco APIC Basic Configuration Guide, Release 6.0(x)', url: REFS.apicBasicConfig60x },
      { label: 'Cisco APIC Security Configuration Guide, Release 6.0(x)', url: REFS.apicSecurity60x }
    ]
  });

  // =========================================================================
  // 4. aci5d3-apic-aaa-tacacs-radius-rbac
  // =========================================================================
  addTopic(cisco, CAT, SUB_APIC, {
    id: 'aci5d3-apic-aaa-tacacs-radius-rbac',
    title: 'External AAA (TACACS+ / RADIUS), Local Fallback, Security Domains, RBAC Privileges & CoA/Login Domains',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Enforce centralized ISE/TACACS+ and RADIUS administrative access on APIC-ALPHA-01/02/03 with login domains, Security Domains (aaaDomain) isolating TEN-PRODUCTION from TEN-DEVELOPMENT, RBAC role mappings, and deterministic fallback recovery.',
    tags: ['AAA', 'TACACS+', 'RADIUS', 'RBAC', 'Security Domains', 'aaaLoginDomain'],
    overview: 'Cisco ACI enforces granular multi-tenant administrative governance by decoupling **Authentication** (who you are via **Login Domains** and **`aaaTacacsPlusProvider` / `aaaRadiusProvider`**) from **Authorization** (what portion of the MIT you can touch via **Security Domains `aaaDomain`** and **RBAC Roles/Privileges**). External AAA relies on Cisco vendor-specific AV-pairs (`cisco-av-pair=shell:domains=...`) returned by ISE or ACS to map operators onto `TEN-PRODUCTION`, `TEN-DEVELOPMENT`, or `all` domains with `read` or `write` bitmasks. Crucially, administrators must distinguish **Login Domain fallback** (`fallback` vs `DefaultAuth`) and account for **TACACS+ RFC 8907** transport caveats (12-byte cleartext header with MD5 XOR body obfuscation—requiring encrypted management reachability or **RFC 9887 TLS 1.3** where supported).',
    keyConcepts: [
      { term: 'Login Domains (aaaLoginDomain) & DefaultAuth vs Fallback', detail: 'An `aaaLoginDomain` binds an authentication realm (`tacacs`, `radius`, `ldap`, `saml`, `local`) and provider group to a login dropdown/prefix (`apic#<domain>\\user`). When external servers are reachable and return **Access-Reject**, APIC honors the rejection and does **not** fall back to local passwords; local **Fallback** (`fallback` domain) activates only when external AAA providers are unreachable/timed out—or via explicit `apic#fallback\\admin` recovery.' },
      { term: 'Security Domains (aaaDomain) Partitioning', detail: 'Every tenant (`TEN-PRODUCTION`, `TEN-DEVELOPMENT`, `TEN-SHARED`) and access infrastructure block can be tagged with one or more `aaaDomain` objects. Built-in domains include `all` (entire MIT) and `infra` (fabric/access policies). A user assigned only to the `DOM-DEV` security domain can read/write `TEN-DEVELOPMENT` without seeing or altering `TEN-PRODUCTION`.' },
      { term: 'RBAC Roles, Read/Write Privileges & Cisco AV-Pairs', detail: 'External TACACS+/RADIUS responses carry `shell:domains=<domain>/<write-roles>/<read-roles>` (for example `shell:domains=DOM-PROD/tenant-admin/` or `all/admin/`). Without a valid domain/role mapping in the AAA response, authentication succeeds on ISE yet APIC denies login with empty privileges.' },
      { term: 'TACACS+ (RFC 8907) vs RADIUS Security & Management EPG Reachability', detail: 'Classic TACACS+ (`TCP/49`, RFC 8907) leaves a 12-byte header in cleartext and applies MD5-based XOR payload obfuscation rather than modern TLS encryption (addressed by RFC 9887 TACACS+ over TLS 1.3 or IPsec/isolated OOB VRF). Both `aaaTacacsPlusProvider` and `aaaRadiusProvider` require specifying the source **Management EPG** (`epgDn`, e.g., `uni/tn-mgmt/mgmtp-default/oob-default`) and matching `vzOOBBrCP` contract rules.' }
    ],
    architectureDetails: [
      {
        term: 'ACI External AAA & RBAC Resolution Pipeline',
        title: 'ACI External AAA & RBAC Resolution Pipeline',
        detail: 'Authentication & Authorization Decision Flow:\n```\n  Operator Login (apic#ISE-TACACS\\netops) OR API aaaLogin\n         |\n         v\n  [1] aaaLoginDomain -> Provider Group (aaaTacacsPlusProvider via mgmt:oob)\n         |--- Reachable & Valid   --> Parse cisco-av-pair (shell:domains=...)\n         |--- Reachable & Reject  --> DENY IMMEDIATELY (No local fallback!)\n         |--- Unreachable/Timeout --> Consult Fallback Domain (apic#fallback\\admin)\n         v\n  [2] Map aaaDomain (e.g., DOM-PROD -> TEN-PRODUCTION) + RBAC Role (write/read)\n         v\n  [3] MIT Access Check on every GUI click / REST POST / moquery\n```'
      },
      {
        term: 'RADIUS CoA / Session Invalidation vs Web Token Lifecycle',
        title: 'RADIUS CoA / Session Invalidation vs Web Token Lifecycle',
        detail: 'Unlike network access switches using 802.1X RADIUS CoA (RFC 5176) to bounce endpoint sessions, APIC management sessions authenticate at login (`aaaLogin` / GUI) and issue a time-bounded cryptographic web token (`pkiWebTokenData` `webtokenTimeoutSeconds`, default typically `600s`–`3600s` depending on configuration) plus `aaaRefresh` renewals. Revoking an admin account in ISE blocks new logins and token refreshes immediately, while active tokens remain valid until expiry or explicit `aaaLogout`/session termination.'
      },
      {
        term: 'Precondition & Operational Risk Warning',
        title: 'Precondition & Operational Risk Warning',
        detail: 'Preconditions: Verify OOB `vzOOBBrCP` permits `TCP/49` (TACACS+) or `UDP/1812-1813` (RADIUS) between `APIC-ALPHA-01/02/03` and ISE, confirm shared secrets match without special-character shell escaping errors, and test `apic#fallback\\admin` in a separate session before changing `DefaultAuth`. Operational Risk: Setting `DefaultAuth` to a misconfigured external TACACS+ realm without retaining local emergency `fallback` (or blocking `apic#fallback\\admin`) can lock out all REST/GUI administrators if ISE is unreachable.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: Always maintain an active verified `apic#fallback\\admin` local account and keep a second SSH/GUI administrative session open while testing `aaaLoginDomain` changes. If external AAA returns broken AV-pairs (`shell:domains` mismatch) or times out, log in via `apic#fallback\\admin` (or local serial CIMC console) and revert `DefaultAuth` realm back to `local` or restore the pre-change AAA snapshot immediately.'
      }
    ],
    cliConfigs: [
      {
        title: 'Inspect APIC AAA Login Domains, Security Domains & TACACS+/RADIUS Providers (Simulated evidence)',
        label: 'Inspect APIC AAA Login Domains, Security Domains & TACACS+/RADIUS Providers (Simulated evidence)',
        platform: 'Cisco Nexus 9000 ACI Mode (APIC 6.0(x)) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
moquery -c aaaLoginDomain
moquery -c aaaDomain
moquery -c aaaTacacsPlusProvider
moquery -c aaaRadiusProvider`
      },
      {
        title: 'Verify Web Token Timeout Policy & Recent AAA Login/Config Audit Trail (Simulated evidence)',
        label: 'Verify Web Token Timeout Policy & Recent AAA Login/Config Audit Trail (Simulated evidence)',
        platform: 'Cisco Nexus 9000 ACI Mode (APIC 6.0(x)) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
moquery -c pkiWebTokenData
moquery -c aaaSessionLR -x order-by="aaaSessionLR.created|desc" page=0 page-size=10
moquery -c aaaModLR -x order-by="aaaModLR.created|desc" page=0 page-size=10`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `moquery -c aaaLoginDomain` lists `DefaultAuth` (`realm=tacacs`) alongside `fallback` (`realm=local`); `moquery -c aaaDomain` shows `all`, `infra`, `DOM-PROD`, and `DOM-DEV`; `aaaTacacsPlusProvider` binds `epgDn="uni/tn-mgmt/mgmtp-default/oob-default"` on port `49`, and `aaaSessionLR` logs authenticated login domains and timestamps.',
    comparisonTable: {
      title: 'Cisco APIC External AAA Protocols & Authorization Mechanisms',
      headers: ['Mechanism', 'Transport & Security Caveats', 'Authorization / Privilege Mapping', 'Best-Fit Use Case in EuroForge'],
      rows: [
        ['TACACS+ (`aaaTacacsPlusProvider`)', 'TCP/49; RFC 8907 uses 12-byte cleartext header + MD5 XOR obfuscation (use isolated OOB or RFC 9887 TLS 1.3 where supported)', 'Cisco AV-Pair `shell:domains` + per-command authorization accounting', 'Preferred for APIC/switch admin CLI/GUI AAA with ISE command audit'],
        ['RADIUS (`aaaRadiusProvider`)', 'UDP/1812-1813 (or RadSec/TLS where supported); encrypts User-Password attribute via MD5 authenticator', 'Vendor-Specific Attribute (`Cisco-AVPair`) `shell:domains`', 'Standardized auth when TACACS+ is absent; lacks granular CLI command accounting'],
        ['Local Fallback (`fallback` domain)', 'APIC internal encrypted shadow DB replicated across 3-node cluster', 'Explicit `aaaUser` -> `aaaUserDomain` -> `aaaUserRole`', 'Break-glass recovery via `apic#fallback\\\\admin` during ISE outage'],
        ['Security Domain (`aaaDomain`)', 'MIT subtree tag on Tenants (`TEN-PRODUCTION`, `TEN-DEVELOPMENT`) & Fabric', 'Partitions read/write blast radius per team', 'Isolates DevOps sandbox admins (`TEN-DEVELOPMENT`) from Production (`TEN-PRODUCTION`)']
      ]
    },
    troubleshooting: [
      {
        symptom: 'ISE logs show "Authentication Passed" for an operator, yet APIC GUI rejects login with "Authorization failed / No privileges"',
        causes: [
          'ISE TACACS+/RADIUS authorization profile omitted `cisco-av-pair` (`shell:domains=...`) or misspelled the APIC Security Domain / Role name (`DOM-PROD` vs `dom-prod`).',
          'Or the APIC `aaaDomain` `DOM-PROD` exists on ISE but was never created under `Admin -> AAA -> Security Domains` on the APIC.'
        ],
        resolution: [
          'Inspect `moquery -c aaaDomain` and `moquery -c aaaRole` on APIC to verify exact case-sensitive domain and role names.',
          'Fix ISE shell profile to return `shell:domains=DOM-PROD/tenant-admin/` (or `all/admin/` for Tier-3 architects) and re-test login.'
        ]
      },
      {
        symptom: 'Admin tries to use local emergency credentials while TACACS+ server is reachable, and login fails',
        causes: [
          'Because TACACS+ is reachable and returned `FAIL` (Access-Reject), APIC strictly blocks automatic fallback to local user databases.',
          'The operator logged in without prefixing `apic#fallback\\admin` in the username field.'
        ],
        resolution: [
          'Log in explicitly with `apic#fallback\\<local-user>` in the GUI/SSH username prompt or `/api/aaaLogin.json` payload (`"name": "apic#fallback\\\\admin"`).',
          'Confirm `fallback` login domain (`aaaLoginDomain`) is enabled in `Admin -> AAA -> Authentication`.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Verifying AAA Login Domains, Security Domain Isolation & AV-Pair Mappings',
      objectives: [
        'Validate `aaaDomain` partitioning between `TEN-PRODUCTION` and `TEN-DEVELOPMENT`.',
        'Verify `aaaTacacsPlusProvider` `epgDn` reachability and emergency `apic#fallback\\admin` path.'
      ],
      steps: [
        'Query `moquery -c aaaLoginDomain` and `moquery -c aaaTacacsPlusProvider` to verify `DefaultAuth`, `fallback`, and `mgmt:oob` EPG binding.',
        'Check `moquery -c aaaDomain` and verify `TEN-PRODUCTION` and `TEN-DEVELOPMENT` carry distinct `aaaDomainRef` tags.',
        'Inspect `aaaSessionLR` and `aaaModLR` to confirm user identity, login domain, and audited configuration changes appear accurately.'
      ]
    },
    interviewQA: [
      {
        q: 'How does ACI separate Authentication from Authorization using `aaaLoginDomain` and `aaaDomain`?',
        a: 'B1-B2: `aaaLoginDomain` decides which server verifies your password (TACACS+, RADIUS, Local), while `aaaDomain` decides which tenants or fabric objects you can access. Senior Detail: When an engineer logs into `APIC-ALPHA-01`, the chosen `aaaLoginDomain` (`DefaultAuth` or `apic#<domain>\\user`) routes credentials to ISE (`aaaTacacsPlusProvider` over `mgmt:oob`). ISE replies with `cisco-av-pair` (`shell:domains=<domain>/<write>/<read>`), which APIC matches against `aaaDomain` security domains (`all`, `infra`, `DOM-PROD`, `DOM-DEV`) and RBAC roles. Follow-up: What happens if a user only has `DOM-DEV` write access and views `TEN-PRODUCTION`? `TEN-PRODUCTION` objects are hidden or read-blocked according to the security domain boundary.',
        difficulty: 'Foundation'
      },
      {
        q: 'Why does local fallback NOT trigger when an engineer mistypes their TACACS+ password while ISE is online?',
        a: 'B1-B2: Fallback only activates when the external AAA servers are unreachable or time out, not when the server actively rejects a bad password. Senior Detail: Allowing fallback on `Access-Reject` would let attackers bypass centralized MFA/lockout policies by probing local credentials. APIC enters fallback automatically only if all configured providers in the group fail to respond within timeout/retry limits, or when an operator explicitly specifies the `fallback` login domain (`apic#fallback\\admin`). Follow-up: How does an automated REST script invoke the fallback domain? By passing `"name": "apic#fallback\\\\admin"` in the `aaaLogin` JSON body.',
        difficulty: 'Intermediate'
      },
      {
        q: 'What security caveat applies to classic TACACS+ (`RFC 8907`) between APIC and ISE, and how should EuroForge mitigate it?',
        a: 'B1-B2: Classic TACACS+ only obfuscates the packet body with MD5 XOR and leaves a 12-byte header unencrypted, so it must run over a protected management path or TLS 1.3. Senior Detail: Per RFC 8907, TACACS+ does not provide modern AEAD encryption (12-byte cleartext header + MD5-derived XOR pad on body, sensitive to weak shared keys). In EuroForge, isolate `aaaTacacsPlusProvider` strictly onto the dedicated OOB management network (`10.250.0.0/24` via `mgmt:oob` EPG) with strong random pre-shared keys and strict `vzOOBBrCP` IP allow-lists—or upgrade to TACACS+ over TLS 1.3 (`RFC 9887`) on platforms/releases supporting it. Follow-up: Does RADIUS encrypt the entire packet? No—standard RADIUS only encrypts `User-Password` (and `Tunnel-Password` attr 69) using MD5 unless wrapped in RadSec (TLS).',
        difficulty: 'Senior'
      },
      {
        q: 'A DevOps team demands write access to deploy EPGs in `TEN-DEVELOPMENT` (`VRF-DEV`), while Security forbids them from modifying `TEN-PRODUCTION` or `L3OUT-WAN-BGP`. Design the RBAC model.',
        a: 'B1-B2: Tag `TEN-DEVELOPMENT` with a dedicated Security Domain (`DOM-DEV`) and grant the DevOps AD/ISE group `tenant-admin` only inside `DOM-DEV`. Senior Detail: Create `aaaDomain` `DOM-DEV` and associate it with `TEN-DEVELOPMENT` (while `TEN-PRODUCTION`, `TEN-SHARED`, and Fabric/Access Policies remain bound to `DOM-PROD` and `infra`). In ISE, return `shell:domains=DOM-DEV/tenant-admin/` (plus optional read-only `common/` if consuming shared filters). Verify `TEN-PRODUCTION` and `L3OUT-WAN-BGP` remain completely unmodifiable by DevOps tokens, and audit every API write via `aaaModLR`. Follow-up: What if DevOps needs to consume `CON-SHARED-DNS-AD` from `TEN-SHARED`? Grant read-only access or pre-export the contract from `TEN-SHARED` so `DOM-DEV` consumes it without editing `TEN-SHARED`.',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Cisco APIC Security Configuration Guide, Release 6.0(x)', url: REFS.apicSecurity60x },
      { label: 'Cisco APIC Basic Configuration Guide, Release 6.0(x)', url: REFS.apicBasicConfig60x }
    ]
  });

  // =========================================================================
  // 5. aci5d3-apic-certificates-apic-leaf-trust
  // =========================================================================
  addTopic(cisco, CAT, SUB_APIC, {
    id: 'aci5d3-apic-certificates-apic-leaf-trust',
    title: 'APIC CA Certificates, Fabric Node Hardware Manufacturing Certs, External HTTPS/REST Certs & Expiry Risk',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Manage the dual PKI trust domains in EuroForge DC-ALPHA: internal Cisco manufacturing X.509 fabric node certificates vs external enterprise CA-signed HTTPS/REST keyrings (pkiTP / pkiKeyRing), mitigating legacy SHA-1/expiry outages.',
    tags: ['PKI', 'Certificates', 'pkiTP', 'pkiKeyRing', 'pkiEp', 'HTTPS'],
    overview: 'Cisco ACI relies on **two completely separate Public Key Infrastructure (PKI) planes** under `pkiEp`: (1) **Internal Fabric Trust**, where APICs and Nexus 9000 switches validate each other via **Cisco hardware manufacturing certificates** (burned into the tamper-resistant **ACT2/SUDI** chip during manufacturing) and internal APIC-issued identity certificates for intra-fabric TLS/OpFlex; and (2) **External Management HTTPS/REST Trust**, governed by **Trust Points (`pkiTP`)** and **Key Rings (`pkiKeyRing`)** presented to browsers, `NDO-CLUSTER-01` (`10.250.0.50`), and REST automation clients. Confusing these planes—or letting either an external enterprise cert or an older hardware manufacturing/internal cert expire—causes silent automation outages or catastrophic fabric registration failures.',
    keyConcepts: [
      { term: 'Hardware Manufacturing Certificates (ACT2/SUDI) vs Internal Fabric CA', detail: 'Every physical APIC and Nexus 9000 ACI switch carries a factory-installed Cisco manufacturing certificate bound to its hardware chassis/serial. During discovery (`acidiag fnvread`), APIC verifies this certificate against built-in Cisco Root/Sub-CA trust chains before admitting the node and issuing operational fabric certificates.' },
      { term: 'External HTTPS / REST API Trust Points (pkiTP) & Key Rings (pkiKeyRing)', detail: 'By default, APIC serves HTTPS (`TCP/443`) using a self-signed `default` keyring (`uni/userext/pkiext/keyring-default`). Production fabrics deploy an enterprise CA chain in `pkiTP`, generate a CSR inside a custom `pkiKeyRing` (`modulus 2048/4096`), import the signed X.509 cert (with Subject Alternative Names for `APIC-ALPHA-01/02/03` IPs and FQDNs), and bind it to `commHttps`.' },
      { term: 'APIC Fabric Certificate Expiry & Older Hardware Field Notices', detail: 'Historically, older Cisco Nexus 9000/APIC manufacturing or internal certificates (such as the widely documented 10-year manufacturing cert / SHA-1 deprecation issues on older hardware/firmware) caused switches or APICs to reject TLS handshakes after a specific date or firmware upgrade. APIC `5.2(x)` / `6.0(x)` include updated CA bundles and certificate validation diagnostics.' },
      { term: 'NDO & REST Client Certificate Pinning / Chain Validation', detail: '`NDO-CLUSTER-01` (`10.250.0.50`) and Python/Ansible REST pipelines validate APIC `commHttps` certificates against the enterprise CA. Replacing a `pkiKeyRing` without the full intermediate CA chain in `pkiTP`—or missing SAN entries for all three APIC OOB IPs (`10.250.0.11..13`)—breaks NDO sync and CI/CD pipelines.' }
    ],
    architectureDetails: [
      {
        term: 'Dual PKI Planes Under pkiEp in Cisco ACI',
        title: 'Dual PKI Planes Under pkiEp in Cisco ACI',
        detail: 'ACI Internal vs External Certificate Architecture:\n```\n  [Plane 1: Internal Fabric Trust] (Managed by APIC / Hardware ACT2)\n    APIC-ALPHA-01..03 <== TLS / OpFlex (Infra VLAN 3967) ==> Leaves 111..116 & Spines 101-102\n    *Uses Cisco Mfg Cert + APIC Internal CA (Do NOT overwrite with Enterprise Web Cert)*\n\n  [Plane 2: External HTTPS / REST Trust] (Managed via pkiTP + pkiKeyRing -> commHttps)\n    Browser / NDO-CLUSTER-01 (10.250.0.50) / Python REST --HTTPS 443--> APIC OOB (10.250.0.11..13)\n    *Uses Enterprise PKI KeyRing (SANs: FQDNs + 10.250.0.11/.12/.13) + Intermediate/Root pkiTP*\n```'
      },
      {
        term: 'Certificate Renewal Without Cluster Restart',
        title: 'Certificate Renewal Without Cluster Restart',
        detail: 'When renewing an external HTTPS certificate on APIC `6.0(x)`, create a new `pkiKeyRing` (or update the cert on a staged keyring) containing the complete **Root + Intermediate CA chain** in `pkiTP`, then switch `uni/fabric/comm-default/https` (`commHttps`) `keyRing` reference atomically. Because `commHttps` is a policy object pushed to all three APIC web proxies (`nginx`), the new certificate takes effect across `APIC-ALPHA-01/02/03` without rebooting controllers.'
      },
      {
        term: 'Precondition & Operational Risk Warning',
        title: 'Precondition & Operational Risk Warning',
        detail: 'Preconditions: Confirm `NTP` synchronization is active across `APIC-ALPHA-01/02/03` and all switches (`date` skew breaks X.509 `NotBefore`/`NotAfter` checks), verify the CSR includes Subject Alternative Names (`SAN`) for all three APIC FQDNs and OOB IPs, and validate the full CA chain via `openssl verify` prior to import. Operational Risk: Binding an incomplete or mismatched `pkiKeyRing` to `commHttps` can crash the `nginx` HTTPS listener on all APICs simultaneously, locking out GUI and REST API access until reverted via CLI/console.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: Never overwrite the built-in `default` keyring. Keep `default` intact and bind a newly named keyring (`KR-EUROFORGE-2026`) to `commHttps`. If browsers, `NDO-CLUSTER-01`, or `nginx` fail TLS negotiation after switching `commHttps`, log into `APIC-ALPHA-01` via SSH or CIMC console and immediately re-bind `commHttps` back to `default` (or the prior valid `KR-EUROFORGE-2025` keyring) using `moquery`/REST over localhost or NX-OS style CLI.'
      }
    ],
    cliConfigs: [
      {
        title: 'Inspect External PKI Trust Points, Key Rings & Active HTTPS Binding (Simulated evidence)',
        label: 'Inspect External PKI Trust Points, Key Rings & Active HTTPS Binding (Simulated evidence)',
        platform: 'Cisco Nexus 9000 ACI Mode (APIC 6.0(x)) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
moquery -c pkiTP
moquery -c pkiKeyRing
moquery -c commHttps`
      },
      {
        title: 'Verify Internal Fabric Node Manufacturing Cert Status & Local APIC HTTPS Chain (Simulated evidence)',
        label: 'Verify Internal Fabric Node Manufacturing Cert Status & Local APIC HTTPS Chain (Simulated evidence)',
        platform: 'Cisco Nexus 9000 ACI Mode (APIC 6.0(x)) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
moquery -c pkiFabricNodeSSLCertificate
openssl s_client -connect 10.250.0.11:443 -showcerts </dev/null 2>/dev/null | openssl x509 -noout -subject -dates`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `moquery -c commHttps` shows `keyRing` bound to `KR-EUROFORGE-2026` (`adminSt: enabled`, `tlsv1_2`/`tlsv1_3` active), `pkiTP` holds the valid Enterprise Root/Intermediate CA chain, `pkiFabricNodeSSLCertificate` confirms valid fabric node certificates across `Node 101..116`, and `openssl s_client` verifies non-expired `NotAfter` dates.',
    comparisonTable: {
      title: 'ACI PKI Certificate Planes & Failure Blast Radius',
      headers: ['Certificate Plane', 'MIT Classes', 'Who Validates Whom', 'Blast Radius on Expiry / Corruption'],
      rows: [
        ['External HTTPS / REST Web Cert', '`pkiTP`, `pkiKeyRing`, `commHttps`', 'Browsers, NDO, Ansible/Python -> APIC `nginx`', 'GUI/REST/NDO TLS failures; switch data plane & internal cluster unaffected'],
        ['Hardware Manufacturing Cert (ACT2/SUDI)', '`pkiFabricNodeSSLCertificate`', 'APIC <-> Newly discovered Spine/Leaf hardware', 'Prevents new node discovery/RMA onboarding or triggers TAC cert faults'],
        ['Internal Fabric / OpFlex Session Cert', '`pkiEp` internal fabric CA', 'APIC <-> Active Leaf/Spine `policyelem` & OpFlex', 'Stalls policy pushes and APIC-to-leaf telemetry until trust restored'],
        ['External AAA / LDAP / Syslog TLS', '`pkiTP` referenced by LDAP/RADIUS/Syslog policies', 'APIC -> Enterprise LDAPS / RadSec servers', 'Breaks encrypted LDAPS/external auth while local fallback survives']
      ]
    },
    troubleshooting: [
      {
        symptom: 'NDO-CLUSTER-01 (10.250.0.50) and Python REST scripts fail TLS verification after installing a new Enterprise CA cert on APIC',
        causes: [
          'The `pkiTP` associated with `KR-EUROFORGE-2026` only contains the Root CA and is missing the Intermediate CA certificate, breaking chain building for non-browser clients.',
          'Or the X.509 certificate SAN only lists `apic.euroforge.local` and omits `10.250.0.11/.12/.13` or individual controller FQDNs.'
        ],
        resolution: [
          'Inspect `openssl s_client -connect 10.250.0.11:443 -showcerts` to confirm the full intermediate chain and SAN list.',
          'Create a complete `pkiTP` (Root + Intermediate PEM), bind it to a new `pkiKeyRing`, and re-assign `commHttps`.'
        ]
      },
      {
        symptom: 'APIC raises major fault on fabric node certificate validation after replacing an RMA leaf or restoring an offline switch',
        causes: [
          'NTP clock drift on APIC or the newly joined leaf places current system time outside the certificate `NotBefore`/`NotAfter` window.',
          'Or an older replacement switch carries an expired/legacy manufacturing certificate requiring APIC `6.0(x)` certificate-handling upgrade or TAC RMA.'
        ],
        resolution: [
          'Check `show clock` and `show ntp peers` across `APIC-ALPHA-01/02/03` and fabric nodes; fix NTP via `mgmt:oob` immediately.',
          'Query `moquery -c pkiFabricNodeSSLCertificate` and check Cisco Field Notices for manufacturing cert compatibility on that switch serial/PID.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Auditing Dual PKI Planes (commHttps KeyRing vs Fabric Node Certificates)',
      objectives: [
        'Inspect `pkiTP`, `pkiKeyRing`, and `commHttps` without altering the built-in `default` keyring.',
        'Verify internal `pkiFabricNodeSSLCertificate` status and external TLS chain dates via `openssl`.'
      ],
      steps: [
        'Run `moquery -c pkiTP` and `moquery -c pkiKeyRing` to confirm trust point chains and keyring validity states.',
        'Run `moquery -c commHttps` to verify which keyring is active and which TLS versions (`TLSv1.2`/`TLSv1.3`) are enabled.',
        'Verify `pkiFabricNodeSSLCertificate` across `Node 101..116` and run `openssl s_client` against `10.250.0.11:443` to inspect certificate SANs and expiry dates.'
      ]
    },
    interviewQA: [
      {
        q: 'What is the difference between `pkiTP` and `pkiKeyRing` when configuring an Enterprise CA certificate for APIC HTTPS access?',
        a: 'B1-B2: `pkiTP` holds the trusted CA certificates, while `pkiKeyRing` holds the APIC private key, CSR, and signed server certificate. Senior Detail: Under `uni/userext/pkiext`, you first upload the Enterprise Root/Intermediate CA PEM into a `pkiTP` (Trust Point). Next, you create a `pkiKeyRing` referencing that `pkiTP`, generate a CSR (`2048`/`4096`-bit RSA or ECDSA), import the signed leaf certificate, and point `commHttps` (`uni/fabric/comm-default/https`) to the new `pkiKeyRing`. Follow-up: Should you overwrite the `default` keyring? Never—keep `default` untouched as an instant rollback target.',
        difficulty: 'Foundation'
      },
      {
        q: 'Why must all three APICs (`APIC-ALPHA-01/02/03`) share or accept the same external `commHttps` certificate, and how should SANs be built?',
        a: 'B1-B2: `commHttps` is a fabric-wide policy pushed to every APIC, so the certificate must cover every controller FQDN and IP that clients connect to. Senior Detail: Because `commHttps` binds one `pkiKeyRing` across the entire 3-node cluster, `APIC-ALPHA-01`, `02`, and `03` all present that identical certificate on port `443`. Therefore, the CSR Subject Alternative Name (`SAN`) extension must list every controller FQDN (`apic-01..03.euroforge.local`), VIP/DNS alias, and all three OOB IPs (`10.250.0.11`, `.12`, `.13`) so `NDO-CLUSTER-01` and browsers pass hostname verification regardless of which APIC answers. Follow-up: What happens if you omit the Intermediate CA from `pkiTP`? Browsers may cache intermediates, but Python `requests` and NDO fail SSL verification.',
        difficulty: 'Intermediate'
      },
      {
        q: 'How does NTP drift cause sudden PKI failures across both external HTTPS and internal fabric node discovery?',
        a: 'B1-B2: X.509 certificates have strict start and expiration timestamps, so wrong system clocks make valid certificates look expired or not-yet-valid. Senior Detail: If `APIC-ALPHA-01` boots with a drifted hardware clock (e.g., year 2018 or 2038) because NTP over `mgmt:oob` failed, TLS validation against Cisco hardware manufacturing certs (`pkiFabricNodeSSLCertificate`) or newly issued Enterprise certs fails `NotBefore`/`NotAfter` validation. In ACI, NTP reaches fabric nodes via APIC/oob, making healthy `mgmt:oob` NTP a prerequisite for PKI stability. Follow-up: Which Cisco CLI/MO checks confirm clock sync before cert import? `show clock`, `show ntp peers`, and `moquery -c datetimePol`.',
        difficulty: 'Senior'
      },
      {
        q: 'An operations engineer accidentally uploads a malformed key/cert pair into the active `commHttps` keyring, crashing the APIC GUI across all 3 controllers. How do you restore access without wiping the fabric?',
        a: 'B1-B2: Connect via SSH or CIMC console on an APIC and switch `commHttps` back to the untouched `default` keyring. Senior Detail: Data-plane forwarding on `ALPHA-LEAF-101..104` is completely unaffected when `nginx` HTTPS fails. Log into `APIC-ALPHA-01` via SSH (if SSH remains up) or hardware CIMC KVM console, verify `moquery -c commHttps` shows the broken keyring, and execute a local loopback REST call (or NX-OS style CLI `fabric comm https` / `icurl http://127.0.0.1:7777/...` if local HTTP is bound, or `configure` CLI policy update) to re-bind `keyRing="default"`. Within seconds `policyelem` restores `nginx` across all 3 APICs. Follow-up: How can pre-change governance prevent this? Always stage new certificates on a brand-new `pkiKeyRing` name and test `openssl verify` + pre-change snapshot before editing `commHttps`.',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Cisco APIC Security Configuration Guide, Release 6.0(x)', url: REFS.apicSecurity60x },
      { label: 'Cisco APIC System Management Configuration Guide, Release 6.0(x)', url: REFS.apicSysMgmt60x }
    ]
  });

  // =========================================================================
  // 6. aci5d3-apic-config-export-import-snapshots
  // =========================================================================
  addTopic(cisco, CAT, SUB_APIC, {
    id: 'aci5d3-apic-config-export-import-snapshots',
    title: 'Configuration Export Policies, JSON/XML Backups, Encryption Keys & Pre-Change Snapshots',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Standardize EuroForge pre-change and scheduled configuration backups using configExportP, AES encryption keys, remote SCP/SFTP export targets, local configSnapshot archives, and deterministic JSON vs XML import modes.',
    tags: ['configExportP', 'configSnapshot', 'Backup', 'Encryption Key', 'JSON', 'XML'],
    overview: 'Backing up Cisco ACI differs fundamentally from copying `running-config` on standalone NX-OS switches: there is no single flat text file to copy. Instead, APIC exports the **user-configurable MIT subtree** (`uni`, `fabric`, `infra`) as a compressed archive of **JSON** or **XML** objects orchestrated by **`configExportP`** policies and stored locally as **`configSnapshot`** objects or shipped off-box via **SCP/SFTP**. Properly securing **AES encryption passphrases**, scoping **Tenant-level vs Global (`root`) exports**, and validating **Import Modes (`atomic` vs `best-effort`, `merge` vs `replace`)** determines whether a disaster recovery restore succeeds cleanly or fails on encrypted secrets.',
    keyConcepts: [
      { term: 'Global vs Tenant-Scoped Export (configExportP)', detail: 'A global `configExportP` anchored at `uni` captures tenants, fabric access policies, AAA, and system settings—excluding dynamic operational MOs (`fvCEp`, `faultInst`, stats). A tenant-scoped `configExportP` exports only a single tenant (`TEN-PRODUCTION`) for modular migrations or tenant-level rollback.' },
      { term: 'AES Encryption Passphrase & Global Encryption Key', detail: 'ACI stores sensitive secrets (TACACS+/RADIUS shared keys, BGP MD5 passwords, SNMPv3 keys, `pkiKeyRing` private keys) encrypted inside the MIT. To export and re-import those secrets cleanly, you must configure the **Global AES Passphrase** (`pkiExportEncryptionKey` / `Export Encryption Key`) and record it in the enterprise password vault; without it, imported backups strip or fail to decrypt credentials.' },
      { term: 'Local Snapshots (configSnapshot) vs Off-Box SCP/SFTP Archives', detail: 'Every `configExportP` execution generates a local **`configSnapshot`** stored on the APIC cluster (capped by snapshot retention limits on APIC storage) and optionally pushes a `.tar.gz` bundle to a remote SCP/SFTP server over `mgmt:oob`. Relying solely on local snapshots leaves backups vulnerable if all 3 APICs suffer storage corruption.' },
      { term: 'Import Mechanics (atomic vs best-effort, merge vs replace)', detail: '`configImportP` supports **Merge** (adds/updates objects without deleting existing unrelated MOs) vs **Replace** (overwrites the target scope to match the backup), and **Atomic** (aborts entire import on any single schema/validation error) vs **Best-Effort** (commits valid objects and logs failures).' }
    ],
    architectureDetails: [
      {
        term: 'EuroForge Backup & Disaster Recovery Pipeline',
        title: 'EuroForge Backup & Disaster Recovery Pipeline',
        detail: 'Two-Tier ACI Backup Architecture:\n```\n  [Pre-Change Manual Trigger] ---> configExportP (Snapshot=True, JSON, AES Key)\n                                      |\n                                      +--> Local APIC configSnapshot (Fast Diff & Rollback)\n                                      +--> Remote SFTP Backup Vault via mgmt:oob (10.250.0.x)\n\n  [Nightly Scheduled Cron]    ---> trigSchedP (02:00 UTC) -> configExportP -> Remote SFTP\n  *Note: Exports capture config MOs ONLY (uni/fabric/infra); runtime fvCEp/counters excluded.*\n```'
      },
      {
        term: 'JSON vs XML Payload Choice & NDO Considerations',
        title: 'JSON vs XML Payload Choice & NDO Considerations',
        detail: 'APIC `configExportP` supports both `json` and `xml` serialization (`format`). EuroForge standardizes on **JSON** because REST automation pipelines (`git` diffs, Python parsers, CI validation) inspect JSON natively with smaller verbosity. In Multi-Site deployments managed by `NDO-CLUSTER-01` (`10.250.0.50`), remember that NDO holds its own MongoDB template state; restoring an APIC snapshot without reconciling NDO can create schema drift between NDO and the APIC.'
      },
      {
        term: 'Precondition & Operational Risk Warning',
        title: 'Precondition & Operational Risk Warning',
        detail: 'Preconditions: Set and vault the **Global AES Passphrase** (`Admin -> Config Rollbacks -> Export Policy / Global AES`) before running scheduled exports, verify `vzOOBBrCP` permits outbound `TCP/22` (SCP/SFTP) from `APIC-ALPHA-01/02/03` to the backup server, and ensure APIC `/data` disk usage is healthy. Operational Risk: Running `configImportP` with **`replace`** mode on a production fabric during a partial restore deletes every tenant or access policy created after that backup—and importing without the matching AES key silently clears AAA/BGP/PKI secrets.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: Always trigger a labeled on-demand snapshot (`pre-chg-<ticket-id>`) immediately before any fabric maintenance window AND confirm the remote SFTP `.tar.gz` landed off-box (`ls -lh` / checksum). Test restores only on an isolated lab APIC or scoped tenant (`merge` + `atomic`) before executing `replace` in production.'
      }
    ],
    cliConfigs: [
      {
        title: 'Inspect Export Policies, Scheduled Triggers & Local Configuration Snapshots (Simulated evidence)',
        label: 'Inspect Export Policies, Scheduled Triggers & Local Configuration Snapshots (Simulated evidence)',
        platform: 'Cisco Nexus 9000 ACI Mode (APIC 6.0(x)) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
moquery -c configExportP
moquery -c configSnapshot
moquery -c trigSchedP`
      },
      {
        title: 'Verify Import Policies, Job Execution Status & Global AES Export Encryption State (Simulated evidence)',
        label: 'Verify Import Policies, Job Execution Status & Global AES Export Encryption State (Simulated evidence)',
        platform: 'Cisco Nexus 9000 ACI Mode (APIC 6.0(x)) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
moquery -c configImportP
moquery -c configJobCont
moquery -c pkiExportEncryptionKey`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `moquery -c configExportP` shows `SCHED-NIGHTLY-JSON` (`format: json`, `snapshot: no`, `target` SFTP over `mgmt:oob`) and `MANUAL-PRECHG` (`snapshot: yes`); `moquery -c configSnapshot` lists timestamped `pre-chg-*` snapshots, and `pkiExportEncryptionKey` confirms `configureStatus: configured` (`strongEncryptionEnabled: yes`).',
    comparisonTable: {
      title: 'ACI Configuration Export & Import Modes',
      headers: ['Mode / Option', 'Scope & Behavior', 'Primary Advantage', 'Operational Risk'],
      rows: [
        ['Local `configSnapshot` (`snapshot=true`)', 'Stored on APIC cluster; enables GUI/API diff & rollback', 'Sub-minute pre-change diff & rollback', 'Consumes APIC storage; lost if entire cluster storage dies'],
        ['Remote `configExportP` (SFTP/SCP)', 'Compressed JSON/XML `.tar.gz` pushed off-box via `mgmt:oob`', 'Survives total APIC cluster loss & enables DR rebuild', 'Requires `TCP/22` OOB contract & valid remote path/creds'],
        ['Import: `atomic` + `merge`', 'Adds/updates MOs; aborts cleanly on any validation error', 'Safest way to restore a deleted EPG/tenant policy', 'Does not remove unwanted objects added after backup'],
        ['Import: `replace` (Global)', 'Reconciles entire target scope to match backup archive', 'True point-in-time full fabric rebuild', 'Deletes all policies/tenants created since backup was taken']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Scheduled configExportP backup fails with fault "Remote path unreachable" or SFTP authentication error',
        causes: [
          'OOB contract `vzOOBBrCP` or intermediate firewall blocks outbound `TCP/22` from `10.250.0.11/.12/.13` to the backup SFTP server.',
          'Or `configExportP` points to an unreachable `In-Band` management EPG while `mgmtConnectivityPrefs` uses `mgmt:oob` (or SFTP server host key/credentials rotated).'
        ],
        resolution: [
          'Verify `moquery -c fileRemotePath` to confirm `epgDn` points to `uni/tn-mgmt/mgmtp-default/oob-default` and valid SFTP host/path.',
          'Confirm `vzOOBBrCP` allows `TCP/22` toward the SFTP server and trigger a manual `adminSt: triggered` export to verify `configJobCont`.'
        ]
      },
      {
        symptom: 'After restoring a global backup onto a rebuilt APIC cluster, TACACS+ logins, BGP MD5 peers, and HTTPS certificates fail',
        causes: [
          'The Global AES Encryption Passphrase (`pkiExportEncryptionKey`) was either never configured before export or was not re-entered identically before running `configImportP`.',
          'Without the matching AES passphrase, APIC cannot decrypt exported private keys and shared secrets.'
        ],
        resolution: [
          'Configure the exact AES passphrase stored in the vault on the destination APIC **before** initiating `configImportP`.',
          'If the original export lacked AES encryption, manually re-enter TACACS+ secrets, L3Out BGP MD5 passwords, and re-import `pkiKeyRing` certs.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Triggering AES-Protected Pre-Change Snapshots & Validating Export Jobs',
      objectives: [
        'Verify `pkiExportEncryptionKey` is configured before executing `configExportP`.',
        'Inspect `configSnapshot` and `configJobCont` to confirm local snapshot creation and off-box SFTP delivery.'
      ],
      steps: [
        'Query `moquery -c pkiExportEncryptionKey` and confirm strong AES encryption is enabled.',
        'Inspect `moquery -c configExportP` and `moquery -c fileRemotePath` to verify JSON format and `mgmt:oob` EPG path.',
        'Run `moquery -c configSnapshot` to confirm the latest pre-change snapshot `fileName` and timestamp exist prior to any fabric edit.'
      ]
    },
    interviewQA: [
      {
        q: 'What is included in an APIC `configExportP` backup, and what is intentionally excluded?',
        a: 'B1-B2: It backs up all user-configured policies (tenants, EPGs, contracts, fabric access policies, AAA), while excluding live operational/learned state. Senior Detail: APIC exports the declarative configuration subtree (`fvTenant`, `infra`, `fabric`, `aaa`, `mgmt`, `pki`) in JSON or XML. Operational/runtime MOs such as dynamic endpoint tables (`fvCEp`), live faults (`faultInst`), interface counters, and routing tables (`urib`/`bgp`) are excluded because switches re-learn them dynamically from the network. Follow-up: What happens to `fvCEp` endpoints when restoring a fabric? Once policies are imported and switches register, endpoints re-learn automatically via GARP/ARP/data traffic.',
        difficulty: 'Foundation'
      },
      {
        q: 'Why is the Global AES Export Encryption Passphrase (`pkiExportEncryptionKey`) critical before taking your first production backup?',
        a: 'B1-B2: Without it, passwords, private keys, and shared secrets inside the backup cannot be securely exported or decrypted during a restore. Senior Detail: APIC encrypts sensitive attributes (TACACS+/RADIUS shared keys, BGP auth keys, SNMPv3 credentials, `pkiKeyRing` private keys) using the cluster AES master key. Configuring an explicit export AES passphrase allows encrypted secrets to be unwrapped on a **different** replacement APIC cluster during DR. Restoring without the matching passphrase either rejects encrypted MOs or leaves credentials blank. Follow-up: Should the AES passphrase be stored inside the same SFTP folder as the backup? Never—store the AES passphrase in an external enterprise secrets vault separate from the SFTP archive.',
        difficulty: 'Intermediate'
      },
      {
        q: 'When should you choose `merge` + `atomic` versus `replace` during a `configImportP` operation?',
        a: 'B1-B2: Use `merge` + `atomic` to safely restore a deleted tenant or policy without touching other tenants, and reserve `replace` for full point-in-time fabric recovery. Senior Detail: `merge` + `atomic` performs an all-or-nothing transaction that adds or updates objects in the backup while leaving newer unrelated tenants untouched—ideal if an engineer deleted `EPG-APP` inside `TEN-PRODUCTION`. `replace` deletes any configuration objects inside the import scope that are absent from the backup archive, making it destructive to post-backup changes if applied at `uni` root level. Follow-up: How do you test a risky `configImportP` before touching production? Test in a virtual/staging APIC or scope the export/import strictly to the affected tenant.',
        difficulty: 'Senior'
      },
      {
        q: 'EuroForge runs `NDO-CLUSTER-01` (`10.250.0.50`) orchestrating DC-ALPHA and DR-GAMMA. Why is restoring an old APIC snapshot insufficient by itself after a major policy mistake?',
        a: 'B1-B2: Because NDO holds the authoritative Multi-Site intent and will overwrite or drift against an APIC restored out-of-band. Senior Detail: When `NDO-CLUSTER-01` manages stretched schemas (`TEN-PRODUCTION`), NDO pushes policies down to APICs and tracks template versions. Rolling back or importing an older APIC snapshot directly on `DC-ALPHA` reverts local APIC MOs temporarily, creating schema divergence until NDO either overwrites them on the next deploy or fails validation. Always back up both NDO and APICs, and revert NDO-managed objects through NDO schema versioning while using APIC `configExportP` for site-local fabric/access policies. Follow-up: Which objects live only on APIC rather than NDO? Fabric access policies (`SWP`, `IFP`, `IPG`, `AEP`), AAA, PKI, and OOB management.',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Cisco APIC Basic Configuration Guide, Release 6.0(x)', url: REFS.apicBasicConfig60x },
      { label: 'Cisco APIC System Management Configuration Guide, Release 6.0(x)', url: REFS.apicSysMgmt60x }
    ]
  });

  // =========================================================================
  // 7. aci5d3-apic-rollback-limitations-atomic
  // =========================================================================
  addTopic(cisco, CAT, SUB_APIC, {
    id: 'aci5d3-apic-rollback-limitations-atomic',
    title: 'Configuration Rollback Mechanics, Snapshot Diff & Why Rollback Cannot Undo Physical/External Disruptions',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Operate APIC configRollbackP snapshot diffs and atomic rollbacks safely in EuroForge DC-ALPHA while enforcing strict operational boundaries around dynamic hardware state, BGP/OSPF adjacency drops, VMM DVS churn, and physical optic/cable changes.',
    tags: ['configRollbackP', 'Snapshot Diff', 'Rollback', 'Blast Radius', 'VMM', 'BGP'],
    overview: 'APIC **Configuration Rollback (`configRollbackP`)** enables administrators to diff the live MIT against a saved **`configSnapshot`** and revert declarative policies (`fvTenant`, `vzBrCP`, `infra`) atomically. However, treating APIC rollback as an "instant undo button" for any outage is a dangerous architectural misconception. Rollback only restores **APIC MIT configuration objects**; it **cannot** instantaneously re-converge torn-down `L3OUT-WAN-BGP` peerings, re-create deleted vCenter Distributed Virtual Switch (`VMM-DOM-VMWARE`) port groups without transient VM NIC drops, undo firmware downgrades, or revert physical optics/cabling errors—and a broad global rollback can inadvertently wipe parallel engineering changes made after the snapshot.',
    keyConcepts: [
      { term: 'Snapshot Diff Inspection Before Rollback', detail: 'Before triggering `configRollbackP`, engineers run a **Snapshot Comparison (`Compare`)** between the current MIT and the pre-change `configSnapshot`. The diff enumerates every MO to be **Created**, **Modified**, or **Deleted**—exposing unintended parallel edits by other operators before any delete hits production.' },
      { term: 'Tenant-Scoped vs Global Rollback Boundaries', detail: 'A **tenant-level rollback** restricts `configRollbackP` to a single subtree (`uni/tn-TEN-PRODUCTION`), leaving `TEN-DEVELOPMENT` and fabric access policies untouched. A **global rollback** touches `uni` broadly and can revert unrelated access policies, AAA keys, or peer tenants.' },
      { term: 'Transient Re-Deployment & Control-Plane Churn on Revert', detail: 'If a bad edit deleted `EPG-APP` or `L3OUT-WAN-BGP`, rolling back re-creates the MOs—which forces leaf switches to re-push VLAN encaps, re-program TCAM `zoning-rule` entries, and re-establish `AS 65100 <-> 65500` BGP sessions with `WAN-RTR-01/02`. Expect brief forwarding/convergence interruptions rather than hitless continuity.' },
      { term: 'What APIC Rollback Cannot Undo', detail: 'Rollback cannot fix hardware SFP/fiber disconnects, reverse a switch firmware downgrade/EPLD update, restore externally deleted `VCENTER-ALPHA-01` VMware VMs, undo immutable bootstrap parameters (TEP/Infra VLAN), or reconcile out-of-band `NDO-CLUSTER-01` schema state automatically.' }
    ],
    architectureDetails: [
      {
        term: 'APIC Snapshot Diff & Scoped Rollback Workflow',
        title: 'APIC Snapshot Diff & Scoped Rollback Workflow',
        detail: 'Controlled Rollback Decision Gate:\n```\n  Fault / Regression Detected after Change\n       |\n       v\n  [1] Compare Live MIT vs configSnapshot (pre-chg-ticket)\n       |--- Diff shows ONLY target change? --> Proceed with Scoped Rollback\n       |--- Diff shows parallel team edits? -> STOP: Cherry-pick via REST/GUI\n       v\n  [2] Execute Scoped configRollbackP (Tenant / Policy Subtree)\n       v\n  [3] Re-verify Data Plane (BGP L3Out, VMM PortGroups, Hardware TCAM, Endpoints)\n```'
      },
      {
        term: 'Why Rolling Back a Deleted L3Out or VMM Domain Still Causes Outage',
        title: 'Why Rolling Back a Deleted L3Out or VMM Domain Still Causes Outage',
        detail: 'Deleting `VMM-DOM-VMWARE` or `BD-WEB-101` sends immediate teardown instructions to `VCENTER-ALPHA-01` (removing DVS port groups) and flushes `fvCEp` / `urib` entries on `Node 111..116`. Rolling back restores the policy objects, but ESXi VM NICs may remain detached from the newly re-created DVS port-groups until vCenter/vSphere re-binds them, and `WAN-RTR-01/02` BGP hold timers (`180s` or BFD) must renegotiate.'
      },
      {
        term: 'Precondition & Operational Risk Warning',
        title: 'Precondition & Operational Risk Warning',
        detail: 'Preconditions: Always run a **Snapshot Diff** first, verify no other engineers or `NDO-CLUSTER-01` pushed changes since the snapshot timestamp, and capture a fresh "current broken state" snapshot before rolling back so you have a forward audit record. Operational Risk: Executing an un-diffed **Global Rollback** during an incident frequently wipes concurrent emergency fixes or deletes newly added `fvAEPg` / `mgmtRsOoBStNode` entries across unrelated teams.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: Prefer **surgical targeted reversion** (restoring only the modified `vzBrCP` or `fvBD` via saved JSON `POST` or tenant-scoped `configRollbackP`) over global rollback. After rollback completes (`configJobCont` status `success`), verify leaf hardware state (`show bgp ipv4 unicast summary`, `show zoning-rule`, `show vlan extended`) and `VCENTER-ALPHA-01` DVS health before closing the incident.'
      }
    ],
    cliConfigs: [
      {
        title: 'Inspect Existing Rollback Policies, Snapshots & Rollback Job Results (Simulated evidence)',
        label: 'Inspect Existing Rollback Policies, Snapshots & Rollback Job Results (Simulated evidence)',
        platform: 'Cisco Nexus 9000 ACI Mode (APIC 6.0(x)) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
moquery -c configRollbackP
moquery -c configSnapshot -x order-by="configSnapshot.createTime|desc"
moquery -c configJobCont`
      },
      {
        title: 'Verify Post-Rollback Audit Log (aaaModLR) & Leaf Hardware Re-Convergence (Simulated evidence)',
        label: 'Verify Post-Rollback Audit Log (aaaModLR) & Leaf Hardware Re-Convergence (Simulated evidence)',
        platform: 'Cisco Nexus 9000 ACI Mode (APIC 6.0(x)) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
moquery -c aaaModLR -x order-by="aaaModLR.created|desc" page=0 page-size=15
show bgp ipv4 unicast summary vrf TEN-PRODUCTION:VRF-PROD
show zoning-rule scope 2818049`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `moquery -c configRollbackP` confirms `adminSt: triggered` completed cleanly on `uni/tn-TEN-PRODUCTION`, `configJobCont` reports `status: success`, `aaaModLR` logs exact restored MOs with user attribution, and `show bgp ipv4 unicast summary` confirms `L3OUT-WAN-BGP` peers with `WAN-RTR-01/02` returned to `Established` state.',
    comparisonTable: {
      title: 'Surgical MO Revert vs Tenant-Scoped Rollback vs Global Rollback',
      headers: ['Recovery Method', 'Blast Radius', 'Handling of Parallel Edits', 'Recommended EuroForge Use Case'],
      rows: [
        ['Surgical JSON/GUI Revert', 'Single MO / subtree (`CON-WEB-TO-APP`)', 'Preserves all parallel work cleanly', 'Minor contract, filter, or EPG port-binding error'],
        ['Tenant-Scoped `configRollbackP`', 'One tenant (`TEN-PRODUCTION`)', 'Preserves other tenants & fabric access policies', 'Complex multi-BD/EPG regression inside one tenant'],
        ['Global `configRollbackP`', 'Entire `uni` configuration tree', 'Overwrites ALL post-snapshot edits fabric-wide', 'Last-resort fabric-wide policy corruption (only after Snapshot Diff)']
      ]
    },
    troubleshooting: [
      {
        symptom: 'After rolling back an accidental deletion of VMM-DOM-VMWARE, APIC shows VMM domain active but ESXi VMs in EPG-APP remain disconnected',
        causes: [
          'Rollback re-created the `vmmDomP` MO on APIC and pushed a new DVS port-group, but vCenter lost the original port-group `moref` key during the deletion window.',
          'VM vNICs in `VCENTER-ALPHA-01` now point to an orphaned/deleted port-group ID or `Invalid Backing`.'
        ],
        resolution: [
          'Inspect `VCENTER-ALPHA-01` networking view and verify `EPG-APP` port-group presence and VM vNIC backing.',
          'Re-attach affected VM vNICs to the newly provisioned `AP-ERP-3TIER|EPG-APP` DVS port-group (or automate via PowerCLI) and verify `fvCEp` re-learning on `Node 111/112`.'
        ]
      },
      {
        symptom: 'Global rollback appears hung or fails midway with dependency validation errors',
        causes: [
          'A physical leaf switch (`Node 114`) is temporarily offline/unreachable, or an external service graph/L3Out object references a modified fabric access policy outside the rollback target.',
          'Or an immutable/system-managed MO conflict blocked `atomic` transaction execution.'
        ],
        resolution: [
          'Check `moquery -c configJobCont` and `moquery -c faultInst` for the exact failing DN and validation message.',
          'Narrow rollback scope to the affected tenant/policy subtree or resolve the conflicting child reference manually before re-triggering.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Performing a Snapshot Diff & Tenant-Scoped Rollback Without Touching Sibling Tenants',
      objectives: [
        'Compare a pre-change `configSnapshot` against live MIT state to inspect exact MO deltas.',
        'Execute a scoped rollback on `TEN-DEVELOPMENT` while proving `TEN-PRODUCTION` remains untouched.'
      ],
      steps: [
        'Capture a baseline snapshot (`pre-lab-diff`) and inspect `moquery -c configSnapshot`.',
        'Make a test contract change in `TEN-DEVELOPMENT` and a separate note/description edit in `TEN-PRODUCTION` to simulate parallel work.',
        'Run a Snapshot Diff to observe both changes, then apply a tenant-scoped `configRollbackP` strictly to `TEN-DEVELOPMENT` and confirm `TEN-PRODUCTION` retains its edit.'
      ]
    },
    interviewQA: [
      {
        q: 'Why must an engineer always inspect a Snapshot Diff before executing `configRollbackP` in a multi-admin ACI fabric?',
        a: 'B1-B2: A Snapshot Diff shows everything that changed since the snapshot, preventing you from accidentally erasing another engineer\'s valid work. Senior Detail: In active environments, multiple operators and `NDO-CLUSTER-01` commit changes between your pre-change snapshot and a later rollback decision. Running an un-inspected global `configRollbackP` reverts the entire `uni` tree back to that point in time, silently deleting another team\'s new EPGs, static paths, or OOB contracts. Inspecting the diff lets you either narrow scope to one tenant or surgically revert only the broken MOs. Follow-up: Should you capture a snapshot *before* rolling back? Yes—snapshotting the current state preserves forensic evidence and gives you a path forward if the rollback worsens things.',
        difficulty: 'Foundation'
      },
      {
        q: 'If an engineer deletes `L3OUT-WAN-BGP` and immediately executes an APIC rollback 30 seconds later, why is the recovery not hitless?',
        a: 'B1-B2: Deleting the L3Out tears down hardware BGP sessions and routing state, so rollback has to rebuild adjacencies from scratch. Senior Detail: APIC rollback restores the `l3extOut` MO in the MIT, which triggers `policyelem` on `ALPHA-BL-105/106` (`Node 115/116`) to re-program SVI/subinterfaces, redistribute prefixes, and re-initiate TCP/179 eBGP peering (`AS 65100 <-> 65500`) with `WAN-RTR-01/02`. BGP hold-timer/graceful-restart timers, ARP resolution, and fabric COOP/MP-BGP route distribution impose finite convergence downtime. Follow-up: What happens if `WAN-RTR-01` enforces BGP peer flap dampening? Rapid delete-then-rollback can even trigger remote BGP peer hold-down timers.',
        difficulty: 'Intermediate'
      },
      {
        q: 'List four real-world operational scenarios where APIC `configRollbackP` cannot restore service.',
        a: 'B1-B2: Rollback only fixes APIC database configuration—it cannot fix physical cables, hardware failures, firmware downgrades, or external system deletions. Senior Detail: Specifically: (1) Physical/optics faults (transceiver DOM loss, bad fiber patch, peer switch port `err-disabled`), (2) Firmware/EPLD upgrades already committed to switch bootflash (`firmware` changes are not reverted by config snapshots), (3) External state loss (vCenter `VCENTER-ALPHA-01` VM NICs detached after DVS port-group deletion, or `NDO-CLUSTER-01` template overwrite), and (4) Immutable fabric bootstrap parameters (TEP pool, Infra VLAN, Fabric Name). Follow-up: How do you recover from a broken firmware upgrade? Via controlled Switch/APIC firmware downgrade policies—not config snapshots.',
        difficulty: 'Senior'
      },
      {
        q: 'During a high-severity outage in `TEN-PRODUCTION`, a junior engineer proposes running a global `configRollbackP` to yesterday\'s nightly backup. Evaluate the blast radius and propose a safer alternative.',
        a: 'B1-B2: Rolling back the whole fabric to yesterday\'s nightly backup risks wiping 24 hours of valid changes across all tenants, NDO schemas, and management policies. Senior Detail: Yesterday\'s global snapshot could revert recent `TEN-DEVELOPMENT` deployments, `mgmtRsOoBStNode` additions, `pkiKeyRing` renewals, and `NDO-CLUSTER-01` pushed templates—creating secondary outages while troubleshooting the first. Instead: (1) Query `aaaModLR` for the last 2 hours to pinpoint the exact offending change (`user`, `dn`, `txId`), (2) Run Snapshot Diff against the latest pre-change snapshot, and (3) Apply either a surgical JSON revert or a strictly scoped `TEN-PRODUCTION` rollback while coordinating NDO sync. Follow-up: What if `aaaModLR` shows the change came from `NDO-CLUSTER-01`? Remediate from NDO directly so NDO and APIC stay aligned.',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Cisco APIC Basic Configuration Guide, Release 6.0(x)', url: REFS.apicBasicConfig60x },
      { label: 'Cisco APIC System Management Configuration Guide, Release 6.0(x)', url: REFS.apicSysMgmt60x }
    ]
  });

  // =========================================================================
  // 8. aci5d3-apic-faults-events-audit-health
  // =========================================================================
  addTopic(cisco, CAT, SUB_APIC, {
    id: 'aci5d3-apic-faults-events-audit-health',
    title: 'Fault Lifecycle (raised/soaking/retaining), Events, Audit Logs (aaaModLR) & Health Score Weighting',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Diagnose EuroForge DC-ALPHA operational anomalies using ACI fault lifecycle finite-state machines (faultInst), immutable event/audit records (aaaModLR), and hierarchical health score propagation (healthInst).',
    tags: ['faultInst', 'aaaModLR', 'healthInst', 'Soaking', 'Retaining', 'Audit Logs'],
    overview: 'Cisco ACI replaces raw unstructured syslog scraping with an object-attached telemetry model embedded directly inside the MIT. **Faults (`faultInst`)** are stateful conditions bound to the exact MO that broke (a leaf interface, `fvAEPg`, or `l3extOut`), progressing through strict **`soaking`**, **`raised`**, **`clearing`**, and **`retaining`** timers to suppress transient flap noise. **Events (`eventRecord`)** and **Audit Logs (`aaaModLR`)** provide immutable historical records of state transitions and every GUI/REST/CLI mutation (`created`, `modified`, `deleted` with `user` and `txId`). Finally, **`healthInst`** aggregates weighted fault penalties upward from leaf interfaces and EPGs to Tenants and the overall Pod.',
    keyConcepts: [
      { term: 'Fault Lifecycle States (soaking -> raised -> clearing -> retaining)', detail: 'When a condition triggers, it enters **`soaking`** (waiting out the soaking timer, e.g., brief link debounce) before escalating to **`raised`** (`ack=no`, impacting health score). When resolved, it transitions to **`clearing`** and then **`retaining`** (visible for audit/retention window, e.g., 1 hour, with `severity=cleared` before automatic purge).' },
      { term: 'Fault Delegate vs Direct Faults & Severity Weighting', detail: 'Every `faultInst` carries a `code` (e.g., `F0467` invalid path/VLAN, `F1543` BGP peer down), `severity` (`critical`, `major`, `minor`, `warning`, `cleared`), `lc` (lifecycle), and `cause`. Faults penalize the owning MO’s **`healthInst`** (`cur` score `0–100`) and propagate upward via **`faultDelegate`** summaries to parent objects (`fvAp`, `fvTenant`, `fabricPod`).' },
      { term: 'Immutable Audit Trail (aaaModLR) vs Event Logs (eventRecord)', detail: '`aaaModLR` records **who changed configuration** (`user`, `trig` REST/GUI/CLI, `affected` DN, `changeSet` old/new values, `txId`, `created`). `eventRecord` logs **operational occurrences** (interface link-up/down, endpoint move, BGP state change) that are not necessarily faults or admin edits.' },
      { term: 'Health Score Aggregation & Why 100 != Packet-Flow Proof', detail: 'A `healthInst` score of `100` on `TEN-PRODUCTION` means zero unacknowledged weighted faults exist on tracked child MOs—it does **not** prove external WAN firewalls allow traffic or that an application server process is listening. Conversely, a single `minor` fault on a redundant uplink lowers health slightly (`e.g., 95`) without indicating a data-plane outage.' }
    ],
    architectureDetails: [
      {
        term: 'ACI Fault Lifecycle Finite-State Machine & Health Propagation',
        title: 'ACI Fault Lifecycle Finite-State Machine & Health Propagation',
        detail: 'Fault Lifecycle & Upward Health Aggregation:\n```\n  Condition Occurs --> [SOAKING] --(persists)--> [RAISED] (Impacts healthInst)\n                          |                         |\n                     (clears fast)             (resolved)\n                          v                         v\n                    [No Raise]                 [CLEARING] --> [RETAINING] --> [Purged]\n\n  Child MO (eth1/10 down) -> faultInst -> healthInst(cur=60)\n         \\---> Aggregates upward ---> EPG-DB -> AP-ERP-3TIER -> TEN-PRODUCTION\n```'
      },
      {
        term: 'Fault Acknowledgment (`ack=yes`) & Suppression Hygiene',
        title: 'Fault Acknowledgment (`ack=yes`) & Suppression Hygiene',
        detail: 'Acknowledging a `faultInst` marks it reviewed by operations (`ack: yes`), which clears it from active unacknowledged dashboards—yet **acknowledging never fixes the root condition**, and unaddressed critical faults still reflect operational risk. Senior engineers use `faultSummary` and `aaaModLR` correlation rather than blindly acknowledging noisy faults.'
      },
      {
        term: 'Precondition & Operational Risk Warning',
        title: 'Precondition & Operational Risk Warning',
        detail: 'Preconditions: Configure `Syslog` / `SNMP` / `Call-Home` export over `mgmt:oob` (`vzOOBBrCP`) so `faultRecord` and `aaaModLR` entries ship off-box before circular local retention buffers roll over. Operational Risk: Adjusting global **Fault Retention/Soaking** intervals aggressively (e.g., setting soaking to `0` or retention to `30 days` on large fabrics) floods APIC observer/eventmgr databases and masks real alarms behind alert fatigue.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: If a change triggers new `raised` faults (`F0467` VLAN/domain deploy error or `F1543` L3Out drop), cross-reference `aaaModLR` by `created` timestamp and `txId` to identify the exact offending MO edit, revert that MO edit cleanly, and confirm the `faultInst` transitions to `retaining`/`cleared` while `healthInst` returns to `100`.'
      }
    ],
    cliConfigs: [
      {
        title: 'Query Active Raised Faults & Historical Fault Records via moquery (Simulated evidence)',
        label: 'Query Active Raised Faults & Historical Fault Records via moquery (Simulated evidence)',
        platform: 'Cisco Nexus 9000 ACI Mode (APIC 6.0(x)) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
moquery -c faultInst -f 'fault.Inst.severity!="cleared"'
moquery -c faultInst -f 'fault.Inst.code=="F0467"'
show faults`
      },
      {
        title: 'Correlate Recent Configuration Changes (aaaModLR) & Tenant Health Scores (healthInst) (Simulated evidence)',
        label: 'Correlate Recent Configuration Changes (aaaModLR) & Tenant Health Scores (healthInst) (Simulated evidence)',
        platform: 'Cisco Nexus 9000 ACI Mode (APIC 6.0(x)) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
moquery -c aaaModLR -x order-by="aaaModLR.created|desc" page=0 page-size=20
moquery -c healthInst -f 'health.Inst.dn*"TEN-PRODUCTION"'`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `moquery -c faultInst` returns active faults with exact `dn`, `code`, `lc` (`raised` vs `retaining`), and `descr`; `aaaModLR` reveals the exact `user`, `affected` DN, and `changeSet` for recent commits; `healthInst` displays `cur` and `prev` scores for `TEN-PRODUCTION` (`cur: 100` when zero active faults exist).',
    comparisonTable: {
      title: 'ACI Telemetry Record Classes: faultInst vs faultRecord vs eventRecord vs aaaModLR',
      headers: ['MO Class', 'Nature of Record', 'Lifecycle / Mutability', 'Primary Troubleshooting Question Answered'],
      rows: [
        ['`faultInst`', 'Current active/retaining fault state', 'Mutable FSM (`soaking` -> `raised` -> `retaining` -> purged)', 'What is currently broken on this specific MO right now?'],
        ['`faultRecord`', 'Historical snapshot log of fault transitions', 'Immutable circular log (`created` timestamp)', 'Did this fault flap 2 hours ago before auto-clearing?'],
        ['`eventRecord`', 'Operational state-change event log', 'Immutable circular log (non-fault events)', 'When did port `eth1/10` link-flap or endpoint move happen?'],
        ['`aaaModLR`', 'Administrative configuration audit record', 'Immutable audit trail (`user`, `txId`, `changeSet`)', 'Who changed `CON-WEB-TO-APP` or `BD-WEB-101`, when, and how?']
      ]
    },
    troubleshooting: [
      {
        symptom: 'TEN-PRODUCTION health score drops from 100 to 75 immediately after binding EPG-DB to Node 111/112 Eth1/10, yet traffic fails',
        causes: [
          'APIC raised `F0467` (`configuration-failed: invalid-vlan` or `missing-domain`) on `EPG-DB` static path binding because `vlan-103` is missing from `VP-PHYS-STATIC` or `PHYS-DOM-PROD` is not associated with `EPG-DB`.',
          'Because the fault occurred immediately on policy deploy, `faultInst` entered `raised` state and penalized `EPG-DB` and `TEN-PRODUCTION` `healthInst`.'
        ],
        resolution: [
          'Run `moquery -c faultInst -f \'fault.Inst.dn*"EPG-DB"\'` to read the exact `descr` and missing dependency.',
          'Associate `PHYS-DOM-PROD` to `EPG-DB` (and verify `vlan-103` exists in `VP-PHYS-STATIC`), then verify `faultInst` transitions to `clearing`/`retaining` and `healthInst` returns to `100`.'
        ]
      },
      {
        symptom: 'Engineers see an outage window at 03:15 UTC, but `show faults` shows zero active faults at 08:00 UTC',
        causes: [
          'The fault resolved earlier and aged past its `retaining` timer, purging the live `faultInst` MO.',
          'Investigation must pivot to historical immutable logs (`faultRecord`, `eventRecord`, and `aaaModLR`) or external Syslog.'
        ],
        resolution: [
          'Query `moquery -c aaaModLR -x order-by="aaaModLR.created|desc"` and `moquery -c faultRecord` around `03:15 UTC` (or inspect remote Syslog server).',
          'Export `aaaModLR` and `eventRecord` continuously to EuroForge central SIEM over `mgmt:oob` so short retention windows never blind post-mortems.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Correlating faultInst Lifecycle, aaaModLR Audit Trail & healthInst Scores',
      objectives: [
        'Observe `faultInst` transitions from `raised` to `retaining` upon resolving a missing Domain association.',
        'Trace the exact `user`, `txId`, and `changeSet` inside `aaaModLR`.'
      ],
      steps: [
        'Query `moquery -c healthInst -f \'health.Inst.dn*"TEN-PRODUCTION"\'` to capture baseline `cur=100`.',
        'Inspect `moquery -c faultInst -f \'fault.Inst.severity!="cleared"\'` and identify any active `code` and `lc` values.',
        'Query `moquery -c aaaModLR -x order-by="aaaModLR.created|desc" page=0 page-size=10` to correlate configuration edits with timestamps and `faultRecord` events.'
      ]
    },
    interviewQA: [
      {
        q: 'Explain the four states of the ACI `faultInst` lifecycle (`soaking`, `raised`, `clearing`, `retaining`).',
        a: 'B1-B2: Faults wait in `soaking` to ignore brief glitches, become `raised` when real, enter `clearing` once fixed, and stay visible in `retaining` briefly before deletion. Senior Detail: When an error condition appears, APIC starts a soaking timer (`soaking`) so sub-second transients do not page operators. If the issue persists, `lc` becomes `raised`, penalizing the parent `healthInst`. Once fixed, `lc` moves to `clearing` and then `retaining` (`severity=cleared`) for the configured retention period so admins can still see what recently cleared before the `faultInst` MO is garbage-collected. Follow-up: Where is a fault still visible after `retaining` expires? In the historical `faultRecord` log (until circular buffer rollover) or external Syslog/SNMP trap archives.',
        difficulty: 'Foundation'
      },
      {
        q: 'How do `aaaModLR`, `eventRecord`, and `faultInst` complement each other during a root-cause analysis?',
        a: 'B1-B2: `aaaModLR` shows who changed config, `eventRecord` shows network events, and `faultInst` shows active broken states. Senior Detail: Suppose `EPG-WEB` loses connectivity at `14:05`. `faultInst` tells you `F0467` or link-down is currently raised; `eventRecord` logs operational state transitions (like `eth1/5` carrier drop or MAC move) that do not always stay as faults; and `aaaModLR` tells you whether an admin or REST script modified `CON-WEB-TO-APP` (`user`, `trig`, `changeSet`, `txId`) at `14:04`. Follow-up: Can an operator delete `aaaModLR` entries via REST API? No—audit records (`aaaModLR`) are read-only immutable logs in the MIT.',
        difficulty: 'Intermediate'
      },
      {
        q: 'Why does a `healthInst` score of `100` on `TEN-PRODUCTION` NOT guarantee end-to-end application reachability?',
        a: 'B1-B2: Health score `100` only proves APIC detects no raised faults on configured objects—it cannot verify missing contracts, external firewalls, or server-side issues. Senior Detail: If an engineer forgets to attach `CON-WEB-TO-APP` between `EPG-WEB` and `EPG-APP`, or configures the wrong subnet mask inside `BD-WEB-101`, APIC sees zero invalid syntax or hardware faults, so `healthInst` stays `100` while leaf TCAM drops every packet (`implicit deny`). Similarly, external `FW-ALPHA-HA` drops or `WAN-RTR-01` ACLs are invisible to APIC `healthInst`. Follow-up: What tools verify actual packet forwarding when `healthInst` is `100`? Leaf `show zoning-rule`, contract hit counters, Endpoint Tracker (`fvCEp`), Atomic Counters, and ELAM.',
        difficulty: 'Senior'
      },
      {
        q: 'An auditor asks how EuroForge proves no unauthorized changes occurred to `TEN-PRODUCTION` during a 30-day compliance window if APIC circular logs overwrite old `aaaModLR` records.',
        a: 'B1-B2: Local APIC circular buffers have finite size, so compliance requires streaming `aaaModLR` and `eventRecord` off-box to SIEM/Syslog in real time. Senior Detail: APIC stores `aaaModLR`, `eventRecord`, and `faultRecord` in bounded ring buffers per shard/node; high churn (e.g., busy VMM/Kubernetes endpoints or frequent automation commits) can roll older records off APIC storage within days. Therefore, EuroForge configures APIC Monitoring Policies (`syslogGroup` / `callhome` / REST log collector) over `mgmt:oob` (`10.250.0.0/24`) to forward `audit`, `events`, and `faults` to an immutable enterprise SIEM, pairing `aaaModLR` `txId` logs with ISE TACACS+ command accounting. Follow-up: What `vzOOBBrCP` port must be allowed for Syslog? Typically `UDP/514` or `TCP/6514` (TLS syslog).',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Cisco ACI Fundamentals, Release 6.0(x)', url: REFS.aciFundamentals60x },
      { label: 'Cisco APIC System Management Configuration Guide, Release 6.0(x)', url: REFS.apicSysMgmt60x }
    ]
  });

  // =========================================================================
  // 9. aci5d3-apic-mit-mo-dn-rn-tree
  // =========================================================================
  addTopic(cisco, CAT, SUB_APIC, {
    id: 'aci5d3-apic-mit-mo-dn-rn-tree',
    title: 'The ACI Management Information Tree (MIT): Managed Objects, dn, rn, Parent-Child Containment & Class Inheritance',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Master the structural grammar of the ACI Management Information Tree (MIT) across EuroForge DC-ALPHA: root-to-leaf Distinguished Names (dn), Relative Names (rn), parent-child containment deletion rules, and package:Class inheritance.',
    tags: ['MIT', 'Managed Object', 'DN', 'RN', 'Class Inheritance', 'uni'],
    overview: 'Every physical port, tenant, EPG, fault, and routing table inside Cisco ACI is represented as a **Managed Object (MO)** inside a single hierarchical **Management Information Tree (MIT)** rooted at **`topRoot` (`/` or `uni` for policy universe)**. Unlike flat CLI stanzas, every MO has an unambiguous **Distinguished Name (`dn`)** assembled by concatenating its ancestor **Relative Names (`rn`)** from root to leaf. Mastering MIT **containment rules**, **cascade deletion** (deleting a parent deletes all child MOs), **Relationship MOs (`Rs*` / `Rt*`)**, and **class inheritance** (`topMeta` -> `naming` -> `fv*`) is the prerequisite for writing bug-free REST payloads, `moquery` filters, and Ansible/Terraform ACI modules.',
    keyConcepts: [
      { term: 'Distinguished Name (dn) vs Relative Name (rn)', detail: 'Each MO defines a local **`rn`** combining its prefix and naming key (e.g., `tn-TEN-PRODUCTION`, `ap-AP-ERP-3TIER`, `epg-EPG-WEB`). Concatenating every parent `rn` with `/` yields the globally unique **`dn`**: `uni/tn-TEN-PRODUCTION/ap-AP-ERP-3TIER/epg-EPG-WEB`.' },
      { term: 'Parent-Child Containment & Cascade Delete Risk', detail: 'In the MIT, children live strictly inside their parent container (`fvSubnet` inside `fvBD`; `fvAEPg` inside `fvAp`; `fvAp` inside `fvTenant`). Deleting a parent MO (`fvTenant` `uni/tn-TEN-PRODUCTION`) **atomically cascades** to delete every child VRF, BD, Application Profile, EPG, and L3Out underneath it.' },
      { term: 'Relationship MOs (fvRs* Forward vs fvRt* Reverse)', detail: 'Because a tree cannot directly place one child under two parents, ACI links objects across branches using **Relationship MOs**: forward references (`Rs*`, e.g., `fvRsBd` inside `EPG-WEB` pointing `tnFvBDName="BD-WEB-101"` / `tDn`) are user-configurable, while reverse pointers (`Rt*`, e.g., `fvRtBd` under `BD-WEB-101`) are system-generated read-only back-links.' },
      { term: 'Package:Class Naming & Abstract Base Classes', detail: 'Every MO class uses `<package><Class>` in CamelCase (`fvTenant` = package `fv`, class `Tenant`; `vzBrCP` = package `vz`, class `BrCP`) and `package.Class` in REST/moquery filters (`fv.Tenant`, `fv.AEPg`). Abstract superclasses (like `fvEPg` or `namingNamedObject`) let a single query inspect multiple concrete subclasses simultaneously.' }
    ],
    architectureDetails: [
      {
        term: 'EuroForge MIT Tree Containment & Cross-Branch Relationship Diagram',
        title: 'EuroForge MIT Tree Containment & Cross-Branch Relationship Diagram',
        detail: 'MIT Tree Structure in `uni` (`TEN-PRODUCTION`):\n```\n  uni\n   +-- tn-TEN-PRODUCTION                      (fvTenant)\n        |-- ctx-VRF-PROD                      (fvCtx)\n        |-- BD-BD-WEB-101                     (fvBD)\n        |    |-- subnet-[10.101.1.1/24]       (fvSubnet)\n        |    +-- rsctx                        (fvRsCtx -> tnFvCtxName="VRF-PROD")\n        +-- ap-AP-ERP-3TIER                   (fvAp)\n             +-- epg-EPG-WEB                  (fvAEPg)\n                  |-- rsbd                    (fvRsBd  -> tnFvBDName="BD-WEB-101")\n                  |-- rsprov-CON-WAN-TO-WEB   (fvRsProv -> tnVzBrCPName="CON-WAN-TO-WEB")\n                  +-- rscons-CON-WEB-TO-APP   (fvRsCons -> tnVzBrCPName="CON-WEB-TO-APP")\n```'
      },
      {
        term: 'Policy Universe (uni) vs Operational Topology Tree (topology)',
        title: 'Policy Universe (uni) vs Operational Topology Tree (topology)',
        detail: 'The MIT splits cleanly into two major branches: **`uni`** (User-configured logical policy intent: tenants, fabric/access policies, AAA, VMM) and **`topology/pod-1/node-111/sys`** (Hardware & operational state on physical switches: `topSystem`, `eqptCh`, `l3Inst`, `vlanCktEp`, `ethpmPhysIf`). Policy intent under `uni` is compiled by APIC into concrete **`polUni` / `policyelem`** rules pushed to `topology/pod-1/node-*`.'
      },
      {
        term: 'Precondition & Operational Risk Warning',
        title: 'Precondition & Operational Risk Warning',
        detail: 'Preconditions: Always verify exact `dn` and `rn` syntax (especially bracketed keys like `subnet-[10.101.1.1/24]` or `rspathAtt-[topology/pod-1/paths-111/pathep-[eth1/5]]`) via Visore or `moquery -d <dn>` before issuing `DELETE` or `POST` requests. Operational Risk: Issuing a `DELETE` to a high-level parent `dn` (`uni/tn-TEN-PRODUCTION` or `uni/infra`) instead of a leaf child `dn` triggers an immediate **cascade deletion** across thousands of child MOs and production workloads.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: Before mutating or deleting any subtree in the MIT, query and export the target `dn` with `rsp-subtree=full` (or trigger a pre-change `configSnapshot`). If an unintended parent/child MO is modified or deleted, re-POST the exported JSON subtree (`merge` + `atomic`) or run a scoped `configRollbackP` on that tenant.'
      }
    ],
    cliConfigs: [
      {
        title: 'Inspect Parent-Child Containment & Distinguished Names in TEN-PRODUCTION (Simulated evidence)',
        label: 'Inspect Parent-Child Containment & Distinguished Names in TEN-PRODUCTION (Simulated evidence)',
        platform: 'Cisco Nexus 9000 ACI Mode (APIC 6.0(x)) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
moquery -d uni/tn-TEN-PRODUCTION/ap-AP-ERP-3TIER/epg-EPG-WEB -x rsp-subtree=children
moquery -c fvRsBd -f 'fv.RsBd.dn*"TEN-PRODUCTION"'`
      },
      {
        title: 'Inspect Operational Node Topology Tree (topSystem & fabricNode) vs Policy Tree (uni) (Simulated evidence)',
        label: 'Inspect Operational Node Topology Tree (topSystem & fabricNode) vs Policy Tree (uni) (Simulated evidence)',
        platform: 'Cisco Nexus 9000 ACI Mode (APIC 6.0(x)) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
moquery -d topology/pod-1/node-111/sys
moquery -c topSystem -f 'top.System.role=="leaf"'`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `moquery -d uni/tn-TEN-PRODUCTION/ap-AP-ERP-3TIER/epg-EPG-WEB -x rsp-subtree=children` returns `fvAEPg` along with child `fvRsBd` (`tnFvBDName: BD-WEB-101`), `fvRsCons`, `fvRsProv`, and `fvRsDomAtt`; `moquery -c topSystem` returns operational node DNs (`topology/pod-1/node-111/sys`, TEP `address` in `10.0.0.0/16`, `state: in-service`).',
    comparisonTable: {
      title: 'MIT Structural Concepts: Policy vs Relationship vs Operational Trees',
      headers: ['MIT Element', 'Example DN / Class', 'Configurable by Admin?', 'Lifecycle Behavior'],
      rows: [
        ['Containment Policy MO', '`uni/tn-TEN-PRODUCTION/BD-BD-WEB-101` (`fvBD`)', 'Yes (GUI / REST / CLI)', 'Cascade-deletes all child `fvSubnet` & `fvRsCtx` if removed'],
        ['Forward Relationship (`Rs*`)', '`.../epg-EPG-WEB/rsbd` (`fvRsBd`)', 'Yes (binds EPG to BD)', 'Resolves `tDn`; raises fault (`F0467`/unresolved) if target missing'],
        ['Reverse Relationship (`Rt*`)', '`.../BD-BD-WEB-101/rtbd-[...]` (`fvRtBd`)', 'No (System read-only)', 'Auto-generated back-pointer showing which EPGs use `BD-WEB-101`'],
        ['Operational System MO', '`topology/pod-1/node-111/sys` (`topSystem`)', 'No (Runtime telemetry)', 'Populated dynamically by leaf/spine switches in `Pod 1`']
      ]
    },
    troubleshooting: [
      {
        symptom: 'REST API or Ansible task fails with "Invalid DN" or "Rn cannot be empty" when creating a static path or subnet MO',
        causes: [
          'DNs containing slashes inside naming properties (such as `10.101.1.1/24` on `fvSubnet` or `topology/pod-1/paths-111/pathep-[eth1/5]`) require square brackets `[...]` around the key in the `rn`/`dn`.',
          'Omitting brackets splits the path at `/` and misparses the MIT containment depth.'
        ],
        resolution: [
          'Wrap CIDR or DN-valued naming keys in square brackets: `subnet-[10.101.1.1/24]` and `rspathAtt-[topology/pod-1/paths-111/pathep-[eth1/5]]`.',
          'Inspect an existing valid object in `Visore` or `moquery` to copy the exact canonical `dn` / `rn` format.'
        ]
      },
      {
        symptom: 'EPG-WEB displays an unresolved reference fault even though BD-WEB-101 exists inside common or another tenant',
        causes: [
          '`fvRsBd` inside `TEN-PRODUCTION` resolves `tnFvBDName="BD-WEB-101"` locally first, then falls back to `common`—it cannot silently reach into a separate sibling tenant like `TEN-SHARED` unless explicitly exported/referenced.',
          'Or `tnFvBDName` contains a typo or trailing whitespace mismatch.'
        ],
        resolution: [
          'Run `moquery -c fvRsBd -f \'fv.RsBd.dn*"EPG-WEB"\'` and inspect `state` (`formed` vs `missing-target`) and `tDn`.',
          'Match the exact `fvBD` `name` inside `TEN-PRODUCTION` (or `common` if shared) and verify `state` transitions to `formed`.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Navigating MIT Containment, DNs, RNs & Forward/Reverse Relationships',
      objectives: [
        'Trace full `dn` paths from `uni` down to `fvSubnet` and `fvRsBd`.',
        'Distinguish writable `fvRs*` objects from read-only system `fvRt*` back-pointers.'
      ],
      steps: [
        'Run `moquery -d uni/tn-TEN-PRODUCTION/BD-BD-WEB-101 -x rsp-subtree=children` and list every child `rn` (`fvSubnet`, `fvRsCtx`, `fvRtBd`).',
        'Observe how `fvRsBd` on `EPG-WEB` points forward (`tDn`) to `BD-WEB-101`, while `fvRtBd` on `BD-WEB-101` points back to `EPG-WEB`.',
        'Query `moquery -c topSystem` to contrast the `topology/pod-1/node-*` operational subtree against `uni`.'
      ]
    },
    interviewQA: [
      {
        q: 'Explain the relationship between an MO\'s `rn`, its `dn`, and MIT cascade deletion.',
        a: 'B1-B2: An `rn` is an object\'s local name under its parent, the `dn` is its full path from root, and deleting any parent automatically deletes all children below it. Senior Detail: In the MIT, `EPG-WEB` has `rn: epg-EPG-WEB` inside `ap-AP-ERP-3TIER` inside `tn-TEN-PRODUCTION` under `uni`, forming the unique `dn: uni/tn-TEN-PRODUCTION/ap-AP-ERP-3TIER/epg-EPG-WEB`. Because objects are strictly contained, sending an HTTP `DELETE` to `uni/tn-TEN-PRODUCTION` cascades through every `fvCtx`, `fvBD`, `fvAp`, `fvAEPg`, and `l3extOut` in that tenant atomically. Follow-up: How do you safely remove one EPG without touching the Application Profile? Target the exact child `dn` (`.../ap-AP-ERP-3TIER/epg-EPG-WEB`).',
        difficulty: 'Foundation'
      },
      {
        q: 'How do `fvRs*` and `fvRt*` relationship objects work when linking an EPG to a Bridge Domain?',
        a: 'B1-B2: `fvRsBd` is the writable link on the EPG pointing to the Bridge Domain, while `fvRtBd` is the read-only reverse link on the BD showing which EPGs use it. Senior Detail: Under `fvAEPg`, you configure `fvRsBd` with `tnFvBDName="BD-WEB-101"`. APIC resolves `tDn` (`uni/tn-TEN-PRODUCTION/BD-BD-WEB-101`), sets `state="formed"`, and automatically synthesizes a read-only `fvRtBd` child under `BD-WEB-101`. Attempting to POST or DELETE `fvRt*` objects directly fails because the MIT maintains reverse pointers internally. Follow-up: What happens if you create `fvRsBd` before creating `BD-WEB-101`? `fvRsBd` enters `missing-target` (`unresolved`) state until `BD-WEB-101` is created, at which point it self-heals to `formed`.',
        difficulty: 'Intermediate'
      },
      {
        q: 'Why does Cisco ACI use square brackets `[...]` in certain DNs such as `subnet-[10.101.1.1/24]` or `rspathAtt-[...]`?',
        a: 'B1-B2: Square brackets escape forward slashes `/` inside an object\'s key so the MIT parser does not treat them as tree path separators. Senior Detail: Because `/` delimits parent-child containment in every `dn`, any naming property containing `/` (IP/CIDR prefixes like `10.101.1.1/24` or target DNs like `topology/pod-1/paths-111/pathep-[eth1/5]`) would break tree tokenization if left unbracketed. The `[...]` delimiter tells the MIT and REST URI router to treat everything inside as a single `rn` key. Follow-up: What happens in REST if you omit brackets when querying a `fvSubnet` DN? APIC returns HTTP 400 (`Invalid DN`) or `imdata: []` empty match.',
        difficulty: 'Senior'
      },
      {
        q: 'How does class inheritance in the ACI MIT help an architect audit all endpoints or policy consumers across a large multi-tenant fabric?',
        a: 'B1-B2: Querying an abstract parent class lets you retrieve all concrete subclasses in one API call without knowing every child class name. Senior Detail: In the MIM schema, concrete classes inherit from abstract superclasses (e.g., `fvAEPg` and `l3extInstP` inherit policy-attachment behaviors under `fvEPg`; `topMeta` / `namingNamedObject` / `polObj` form base trees). Querying a parent class like `/api/class/fvEPg.json` or inspecting `vzBrCP` relationships lets auditing scripts enumerate every EPG and external EPG consuming `CON-SHARED-DNS-AD` across `TEN-PRODUCTION`, `TEN-DEVELOPMENT`, and `TEN-SHARED` in a single paginated query. Follow-up: Should writes ever target an abstract superclass? No—REST POST/creation must instantiate concrete classes (`fvAEPg`, `l3extInstP`), never abstract ones.',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Cisco DevNet: APIC Management Information Model (MIM) Reference', url: REFS.apicMimPicker },
      { label: 'Cisco DevNet: APIC REST API Configuration Procedures', url: REFS.apicRestProc }
    ]
  });

  // =========================================================================
  // 10. aci5d3-apic-core-mo-classes-hierarchy
  // =========================================================================
  addTopic(cisco, CAT, SUB_APIC, {
    id: 'aci5d3-apic-core-mo-classes-hierarchy',
    title: 'Release-Qualified Core MOs (fvTenant, fvCtx, fvBD, fvAp, fvAEPg, vzBrCP, vzSubj, vzFilter, vzEntry, l3extOut) & Config vs Operational MOs',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Map EuroForge TEN-PRODUCTION logical architecture end-to-end across core ACI Managed Object classes and distinguish writable configuration MOs from read-only operational/hardware-compiled MOs.',
    tags: ['fvTenant', 'fvCtx', 'fvBD', 'fvAp', 'fvAEPg', 'vzBrCP', 'l3extOut'],
    overview: 'Daily ACI engineering, troubleshooting, and REST automation center on ten foundational MIT classes: **`fvTenant`**, **`fvCtx`** (VRF), **`fvBD`** (Bridge Domain), **`fvAp`** (Application Profile), **`fvAEPg`** (Application EPG), **`vzBrCP`** (Contract), **`vzSubj`** (Contract Subject), **`vzFilter`** (Filter), **`vzEntry`** (Filter Entry), and **`l3extOut`** (L3Out). Every one of these logical classes is a **Configuration MO** inside `uni` that APIC resolves and pushes to Nexus 9000 switches—where switches instantiate corresponding **Operational MOs** (`fvCEp` learned endpoints, `l3Inst`, `actrlRule` TCAM rules, `vlanCktEp`). Knowing exact parent-child placement and config-vs-operational separation prevents broken automation and invalid `moquery` debugging.',
    keyConcepts: [
      { term: 'Tenant Networking Core (fvTenant -> fvCtx -> fvBD -> fvSubnet)', detail: '`fvTenant` (`TEN-PRODUCTION`) contains VRFs (`fvCtx`: `VRF-PROD`, `pcEnfPref="enforced"`) and Bridge Domains (`fvBD`: `BD-WEB-101`, `unicastRoute="yes"`, `unkMacUcastAct="proxy"`, `arpFlood="no"`). Gateways (`10.101.1.1/24`, `scope="public"`) live as **`fvSubnet`** objects inside `fvBD`, which binds to `fvCtx` via `fvRsCtx`.' },
      { term: 'Application Policy Grouping (fvAp -> fvAEPg)', detail: '`fvAp` (`AP-ERP-3TIER`) groups Application EPGs (`fvAEPg`: `EPG-WEB`, `EPG-APP`, `EPG-DB`). Each `fvAEPg` binds to one `fvBD` (`fvRsBd`), attaches to domains (`fvRsDomAtt` -> `PHYS-DOM-PROD` or `VMM-DOM-VMWARE`), maps static ports (`fvRsPathAtt`), and provides/consumes contracts (`fvRsProv` / `fvRsCons`).' },
      { term: 'Contract Policy Chain (vzBrCP -> vzSubj -> vzFilter -> vzEntry)', detail: 'Security policies live in `vzBrCP` (`CON-WEB-TO-APP`, `scope="context"`), containing one or more Subjects (`vzSubj` with `revFltPorts="yes"` for stateful/reflexive return traffic). `vzSubj` references Filters (`vzFilter` via `vzRsSubjFiltAtt`), and each `vzFilter` contains L2–L4 rules in **`vzEntry`** (`etherT="ip"`, `prot="tcp"`, `dFromPort="8443"`, `dToPort="8443"`).' },
      { term: 'External Routing (l3extOut) & Config vs Operational MOs', detail: '`l3extOut` (`L3OUT-WAN-BGP` under `TEN-PRODUCTION`) defines external L3 routing (`l3extRsEctx` -> `VRF-PROD`, `l3extLNodeP`, `l3extLIfP`, `l3extInstP` -> `EXTEPG-CORP-WAN`). In contrast, **`fvCEp`** (learned MAC/IP endpoints), **`actrlRule`** (leaf hardware TCAM zoning rules), and **`fabricNode`** are **Operational MOs** written by the fabric, never POSTed manually by users.' }
    ],
    architectureDetails: [
      {
        term: 'EuroForge TEN-PRODUCTION Canonical MO Class Hierarchy',
        title: 'EuroForge TEN-PRODUCTION Canonical MO Class Hierarchy',
        detail: 'Complete Core MO Wiring (`TEN-PRODUCTION`):\n```\n  fvTenant (TEN-PRODUCTION)\n   |-- fvCtx (VRF-PROD) [enforced]\n   |-- fvBD (BD-WEB-101) --fvRsCtx--> VRF-PROD\n   |    +-- fvSubnet (10.101.1.1/24, scope=public)\n   |-- fvAp (AP-ERP-3TIER)\n   |    |-- fvAEPg (EPG-WEB) --fvRsBd--> BD-WEB-101 | --fvRsCons--> CON-WEB-TO-APP\n   |    +-- fvAEPg (EPG-APP) --fvRsBd--> BD-APP-102 | --fvRsProv--> CON-WEB-TO-APP\n   |-- vzBrCP (CON-WEB-TO-APP) -> vzSubj -> vzRsSubjFiltAtt -> vzFilter -> vzEntry (TCP/8443)\n   +-- l3extOut (L3OUT-WAN-BGP) --l3extRsEctx--> VRF-PROD -> l3extInstP (EXTEPG-CORP-WAN)\n```'
      },
      {
        term: 'Release-Qualified Policy Model Notes (APIC 6.0(x) ESG vs EPG)',
        title: 'Release-Qualified Policy Model Notes (APIC 6.0(x) ESG vs EPG)',
        detail: 'In APIC `5.x`/`6.0(x)`, Cisco introduced **Endpoint Security Groups (`fvESg`)** to decouple security grouping from Bridge Domain mapping via IP/tag selectors. However, **ESG-to-EPG compatibility caveats and VRF-level restrictions apply per release**—and EuroForge `TEN-PRODUCTION` currently standardizes on classic `fvAEPg` + `vzBrCP` contracts (`CON-WEB-TO-APP`, `CON-APP-TO-DB`). Always consult the APIC `6.0(x)` MIM Reference before mixing `fvESg` with `fvAEPg` or L3Out `l3extInstP`.'
      },
      {
        term: 'Precondition & Operational Risk Warning',
        title: 'Precondition & Operational Risk Warning',
        detail: 'Preconditions: Verify `fvCtx` enforcement mode (`enforced` vs `unenforced`), `vzBrCP` scope (`context` = VRF, `tenant`, `application-profile`, `global`), and `BD-WEB-101` `fvSubnet` `scope="public"` (required for L3Out BGP advertisement) before deploying contracts. Operational Risk: Leaving `BD-WEB-101` `fvSubnet` as `private` prevents `L3OUT-WAN-BGP` from advertising `10.101.1.0/24` externally—while accidentally setting `VRF-PROD` `pcEnfPref="unenforced"` disables all contract enforcement across the VRF immediately.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: Capture a `TEN-PRODUCTION` `configSnapshot` before altering `fvCtx` `pcEnfPref`, `fvBD` flags (`unkMacUcastAct`, `unicastRoute`), or `vzBrCP` filters. If traffic drops after modifying a contract or subnet scope, revert the specific `vzEntry`/`fvSubnet` MO and verify `actrlRule` / `show zoning-rule` on `Node 111..116` re-programs the expected `pcTag` allow rules.'
      }
    ],
    cliConfigs: [
      {
        title: 'Inspect Core Tenant, VRF, Bridge Domain, EPG & Contract MOs in TEN-PRODUCTION (Simulated evidence)',
        label: 'Inspect Core Tenant, VRF, Bridge Domain, EPG & Contract MOs in TEN-PRODUCTION (Simulated evidence)',
        platform: 'Cisco Nexus 9000 ACI Mode (APIC 6.0(x)) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
moquery -c fvTenant -f 'fv.Tenant.name=="TEN-PRODUCTION"'
moquery -c fvCtx -f 'fv.Ctx.dn*"TEN-PRODUCTION"'
moquery -c fvBD -f 'fv.BD.dn*"TEN-PRODUCTION"'
moquery -c fvAEPg -f 'fv.AEPg.dn*"TEN-PRODUCTION"'`
      },
      {
        title: 'Inspect Contract Filter Chain (vzBrCP/vzSubj/vzEntry), L3Out & Operational Endpoints (fvCEp) (Simulated evidence)',
        label: 'Inspect Contract Filter Chain (vzBrCP/vzSubj/vzEntry), L3Out & Operational Endpoints (fvCEp) (Simulated evidence)',
        platform: 'Cisco Nexus 9000 ACI Mode (APIC 6.0(x)) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
moquery -c vzEntry -f 'vz.Entry.dn*"TEN-PRODUCTION"'
moquery -c l3extOut -f 'l3ext.Out.dn*"TEN-PRODUCTION"'
moquery -c fvCEp -f 'fv.CEp.dn*"EPG-WEB"'`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `moquery` returns `fvCtx` `VRF-PROD` (`pcEnfPref: enforced`), `fvBD` `BD-WEB-101` (`unicastRoute: yes`, `unkMacUcastAct: proxy`), `fvAEPg` `EPG-WEB` (`pcTag` assigned), `vzEntry` (`TCP/8443` and `TCP/5432`), `l3extOut` `L3OUT-WAN-BGP`, and operational `fvCEp` entries showing live MAC/IPs learned inside `EPG-WEB`.',
    comparisonTable: {
      title: 'Core ACI Managed Object Classes: Configuration vs Operational Classification',
      headers: ['MO Class', 'Role in EuroForge ACI', 'Config or Operational?', 'Key Parent / Child Relationship'],
      rows: [
        ['`fvTenant` / `fvCtx` / `fvBD`', 'Tenant isolation, VRF routing, L2/gateway flooding domain', 'Config (`uni/tn-*`)', '`fvBD` contains `fvSubnet` & links to `fvCtx` via `fvRsCtx`'],
        ['`fvAp` / `fvAEPg`', 'Application grouping & endpoint security zone (`pcTag`)', 'Config (`uni/tn-*/ap-*`)', '`fvAEPg` links to `fvBD` (`fvRsBd`) & contracts (`fvRsProv`/`fvRsCons`)'],
        ['`vzBrCP` / `vzSubj` / `vzFilter` / `vzEntry`', 'Whitelist contract policy & L2–L4 filter entries', 'Config (`uni/tn-*/brc-*`, `flt-*`)', '`vzBrCP` -> `vzSubj` -> `vzRsSubjFiltAtt` -> `vzFilter` -> `vzEntry`'],
        ['`l3extOut`', 'External routed domain (BGP/OSPF/Static L3Out)', 'Config (`uni/tn-*/out-*`)', 'Links to `fvCtx` (`l3extRsEctx`) & contains `l3extInstP` ExtEPGs'],
        ['`fvCEp` / `actrlRule`', 'Learned MAC/IP endpoints & compiled hardware TCAM rules', 'Operational (Read-only)', '`fvCEp` lives under `fvAEPg`; `actrlRule` lives on leaf `sys/actrl`']
      ]
    },
    troubleshooting: [
      {
        symptom: 'EPG-WEB and EPG-APP both exist under AP-ERP-3TIER with CON-WEB-TO-APP attached, yet TCP/8443 traffic drops between them',
        causes: [
          '`CON-WEB-TO-APP` was configured with `scope="application-profile"` instead of `context`, OR `vzSubj` inside `CON-WEB-TO-APP` omitted `applyBothDirections` / `revFltPorts="yes"` (`stateful` return ports), OR `EPG-WEB` and `EPG-APP` were accidentally linked to two different VRFs without `global` contract scope.',
          'Or `vzEntry` specified `dFromPort="8443"` while forgetting `etherT="ip"` and `prot="tcp"`.'
        ],
        resolution: [
          'Inspect `moquery -c vzBrCP`, `vzSubj`, and `vzEntry` for `CON-WEB-TO-APP` and verify `scope="context"`, `revFltPorts="yes"`, `etherT="ip"`, `prot="tcp"`, `dFromPort="8443"`.',
          'Check `show zoning-rule` on `Node 111/112` for `EPG-WEB` <-> `EPG-APP` `pcTag` pairs to confirm bidirectional hardware rules exist.'
        ]
      },
      {
        symptom: 'A Python automation script gets HTTP 400 "Cannot modify read-only MO" when trying to POST a test endpoint directly into fvCEp',
        causes: [
          '`fvCEp` is an **operational** MO populated exclusively by leaf switch endpoint learning (`EPM` -> `COOP` -> APIC), never writable via REST configuration payloads.',
          'Similarly, `actrlRule`, `faultInst`, and `healthInst` cannot be created manually by users.'
        ],
        resolution: [
          'Remove `fvCEp` from declarative configuration payloads; instead configure `fvAEPg` + static paths (`fvRsPathAtt`) or VMM domains so switches learn real hosts into `fvCEp`.',
          'Consult the Cisco APIC MIM Reference (`apicMimPicker`) to verify `Config` vs `Operational` class attributes before scripting.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Tracing EuroForge TEN-PRODUCTION Across Core Config MOs and Operational Leaf MOs',
      objectives: [
        'Query all ten core config MO classes (`fvTenant` through `l3extOut`) for `TEN-PRODUCTION`.',
        'Verify how `fvAEPg` `pcTag` compiles down to leaf operational `actrlRule` and `fvCEp` objects.'
      ],
      steps: [
        'Run `moquery -d uni/tn-TEN-PRODUCTION -x rsp-subtree=full` (or filtered per class) to map `VRF-PROD`, `BD-WEB-101`, `EPG-WEB`, `CON-WEB-TO-APP`, and `L3OUT-WAN-BGP`.',
        'Check `fvAEPg` `pcTag` values for `EPG-WEB` and `EPG-APP` and match them against `show zoning-rule` / `actrlRule` on `Node 111`.',
        'Confirm `fvCEp` entries under `EPG-WEB` reflect dynamically learned MAC/IPs rather than static config.'
      ]
    },
    interviewQA: [
      {
        q: 'Trace the exact containment chain from `fvTenant` down to `vzEntry` and `fvSubnet` in Cisco ACI.',
        a: 'B1-B2: `fvSubnet` lives inside `fvBD` under `fvTenant`, while `vzEntry` lives inside `vzFilter` referenced by `vzSubj` inside `vzBrCP` under `fvTenant`. Senior Detail: Under `uni/tn-TEN-PRODUCTION`: networking splits into `fvCtx` (`VRF-PROD`) and `fvBD` (`BD-WEB-101` containing `fvSubnet` `10.101.1.1/24` and `fvRsCtx`). Policy splits into `fvAp` (`AP-ERP-3TIER` -> `fvAEPg` `EPG-WEB`) and `vzBrCP` (`CON-WEB-TO-APP` -> `vzSubj` -> `vzRsSubjFiltAtt` -> `vzFilter` -> `vzEntry` `TCP/8443`). Note that `vzFilter` is actually a sibling of `vzBrCP` directly under `fvTenant` (`flt-<name>`), referenced by `vzSubj` rather than contained inside `vzBrCP`. Follow-up: Why is `vzFilter` reusable across multiple contracts? Because storing `vzFilter` directly under `fvTenant` (or `common`) lets multiple `vzBrCP` subjects reference one shared filter.',
        difficulty: 'Foundation'
      },
      {
        q: 'Why does `BD-WEB-101` require `fvSubnet` `scope="public"` while `BD-DB-103` uses `scope="private"` in EuroForge `TEN-PRODUCTION`?',
        a: 'B1-B2: `public` allows the Bridge Domain subnet to be advertised out through an L3Out like `L3OUT-WAN-BGP`, whereas `private` keeps it strictly internal to the VRF. Senior Detail: In ACI, setting `scope="public"` (`Advertised Externally`) on `fvSubnet` under `BD-WEB-101` (`10.101.1.1/24`) permits `ALPHA-BL-105/106` to export that prefix over eBGP `L3OUT-WAN-BGP` (provided a contract exists between `EPG-WEB` and `EXTEPG-CORP-WAN` or the BD is explicitly associated with the L3Out). Meanwhile, `BD-DB-103` (`10.103.1.1/24`) stays `private` so database subnets are never leaked to the corporate WAN. Follow-up: What does the third subnet scope flag, `shared` (`Shared Between VRFs`), enable? Inter-VRF route leaking when paired with a `global` or `tenant` contract (like `TEN-SHARED` `BD-SHARED-DNS-AD`).',
        difficulty: 'Intermediate'
      },
      {
        q: 'What is the difference between a Configuration MO and an Operational MO in the ACI MIT, and how does this affect backup/restore and automation?',
        a: 'B1-B2: Configuration MOs store admin intent and can be edited and backed up, while Operational MOs are read-only runtime state populated by the fabric. Senior Detail: Classes like `fvTenant`, `fvCtx`, `fvBD`, `fvAEPg`, `vzBrCP`, and `l3extOut` are Configuration MOs under `uni`; APIC persists, backs up (`configExportP`), and pushes them to switches. Classes like `fvCEp` (endpoints), `faultInst` (faults), `healthInst` (health scores), `topSystem`, and `actrlRule` (hardware TCAM) are Operational MOs—they are excluded from backups and reject REST `POST`/`DELETE` writes. Follow-up: If an operational `fvCEp` shows a stale IP, how do you clear it? You clear the endpoint on the leaf (`clear system internal epm endpoint ...`) or bounce/age out the host—not by deleting `fvCEp` via REST.',
        difficulty: 'Senior'
      },
      {
        q: 'An engineering lead asks to migrate `TEN-PRODUCTION` from classic `fvAEPg` microsegmentation to Application-Centric `fvESg` (Endpoint Security Groups) in APIC 6.0(x). What release/architectural checks must you perform first?',
        a: 'B1-B2: Verify APIC 6.0(x) ESG compatibility limits with L3Outs, contracts, and VMM before migrating, because ESGs cannot freely mix with every legacy EPG construct. Senior Detail: While `fvESg` simplifies classification by decoupling security groups from Bridge Domains (`IP/MAC/tag` selectors inside a `fvCtx`), Cisco APIC `6.0(x)` documents explicit **release-dependent constraints** (such as VRF-level interaction rules, shared-services contract nuances, Service Graph PBR caveats, and intra-VRF EPG-to-ESG contract boundaries). Pilot `fvESg` inside `TEN-DEVELOPMENT` (`VRF-DEV`) first, verify exact MIM/release notes for `6.0(x)` hardware (`EX/FX3/GX`), and avoid mixing `fvAEPg` and `fvESg` ad-hoc inside `VRF-PROD` without documented validation. Follow-up: Where are `fvESg` objects placed in the MIT? Inside `fvAp` under `fvTenant`, similar to `fvAEPg`, but bound to `fvCtx` (`fvRsScope`) rather than `fvBD`.',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Cisco DevNet: APIC Management Information Model (MIM) Reference', url: REFS.apicMimPicker },
      { label: 'Cisco ACI Fundamentals, Release 6.0(x)', url: REFS.aciFundamentals60x }
    ]
  });

  // =========================================================================
  // 11. aci5d3-apic-gui-to-api-visore
  // =========================================================================
  addTopic(cisco, CAT, SUB_APIC, {
    id: 'aci5d3-apic-gui-to-api-visore',
    title: 'Moving from APIC GUI Objects to Visore Object Store Browser & moquery CLI Verification',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Bridge the gap between APIC GUI clicks and programmatic ACI engineering using API Inspector, the built-in Visore object browser (/visore.html), and APIC/Leaf moquery verification filters.',
    tags: ['Visore', 'API Inspector', 'moquery', 'GUI to API', 'MIT Browser', 'icurl'],
    overview: 'Every click inside the Cisco APIC GUI is literally a REST API call against the MIT—making the GUI itself the fastest teacher for automation and deep troubleshooting. By pairing **API Inspector** (live capture of GUI `GET`/`POST` transactions), **`Visore`** (`https://<apic-ip>/visore.html`, the built-in read-only Managed Object Browser), and **`moquery`** on APIC/leaf shells, senior engineers translate any visual screen in `TEN-PRODUCTION` into exact MO classes, `dn` paths, and property filters without guessing schema names.',
    keyConcepts: [
      { term: 'API Inspector (Live GUI-to-REST Reverse Engineering)', detail: 'Enabling **Show API Inspector** from the APIC user menu opens a floating trace window recording every URI (`GET` / `POST`), HTTP method, and exact JSON payload emitted by the GUI as you navigate or click **Submit**. Saving or replaying that JSON (with sanitized/templated names) yields an instant valid REST payload.' },
      { term: 'Visore Managed Object Browser (/visore.html)', detail: '`Visore` (`https://10.250.0.11/visore.html`) provides a live tree-and-table explorer of the entire MIT authenticated with your APIC session. You can search by **Class** (`fvAEPg`, `faultInst`) or **DN**, apply property **Filters** (`name=="EPG-WEB"`), jump down to **Children (`>`)** or up to **Parent (`<`)**, and inspect raw JSON/XML.' },
      { term: 'moquery CLI Syntax (-c Class, -d DN, -f Filter, -x Query Args)', detail: '`moquery` wraps APIC REST queries directly in SSH (`APIC-ALPHA-01` or leaf/spine diagnostic shell): `-c <class>` queries by class, `-d <dn>` queries a specific Distinguished Name, `-f` applies property filters (using dot-notation class e.g. `\'fv.AEPg.name=="EPG-WEB"\'`), and `-x` passes REST query parameters like `rsp-subtree=children` or `order-by`.' },
      { term: 'APIC Cluster moquery vs Switch-Local moquery Boundary', detail: 'Running `moquery` on an **APIC** queries the distributed cluster MIT (`uni` + aggregated fabric `topology`). Running `moquery` on a **Leaf switch** (`Node 111`) queries only that switch’s local `policyelem` and hardware/operational MIT (`actrlRule`, `epmMacEp`, `ethpmPhysIf`)—critical when checking whether an APIC policy actually compiled onto a leaf.' }
    ],
    architectureDetails: [
      {
        term: 'EuroForge GUI -> API Inspector -> Visore -> moquery Workflow',
        title: 'EuroForge GUI -> API Inspector -> Visore -> moquery Workflow',
        detail: 'Four-Step Object Reverse-Engineering Loop:\n```\n  [1] APIC GUI Screen (e.g. Create CON-WEB-TO-APP) + API Inspector ON\n         |\n         v  Captures exact POST URI & JSON payload\n  [2] Visore (/visore.html) -> Verify Class/Properties/Children (< Parent / > Children)\n         |\n         v  Confirm exact MO relationships & operational state\n  [3] APIC moquery (-c / -d / -f) -> Scriptable CLI verification\n         |\n         v  Cross-check switch hardware compilation\n  [4] Leaf Node 111 moquery / show commands -> Confirm ASIC programming\n```'
      },
      {
        term: 'moquery Filter Operator Precision (==, !=, *, !*)',
        title: 'moquery Filter Operator Precision (==, !=, *, !*)',
        detail: '`moquery -f` uses the MIM dot-notation (`fv.AEPg.name`, NOT `fvAEPg.name`!) inside single quotes: `==` (exact match), `!=` (not equal), `*` (wildcard/substring match, e.g., `fv.AEPg.dn*"TEN-PRODUCTION"`), and `!*` (does not contain). Using `fvAEPg.name` without the dot after the package name (`fv.`) is the single most common `moquery` syntax error.'
      },
      {
        term: 'Precondition & Operational Risk Warning',
        title: 'Precondition & Operational Risk Warning',
        detail: 'Preconditions: Respect RBAC Security Domain visibility (`Visore` and `moquery` only expose MOs readable by your logged-in `aaaDomain`), and bound broad queries with `-f` filters or `page-size` in large fabrics. Operational Risk: Running unfiltered `moquery -c fvCEp` or `moquery -c actrlRule` with `-x rsp-subtree=full` across tens of thousands of endpoints/rules can spike APIC `nginx`/service CPU and time out interactive sessions.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: Because `API Inspector`, `Visore`, and `moquery` are read-only inspection workflows, they introduce zero MIT state risk themselves. However, before replaying any JSON payload captured by **API Inspector** into production via `POST`, strip read-only timestamps (`modTs`), verify target `dn` paths, and capture a pre-change `configSnapshot` so any unintended mutation reverts cleanly.'
      }
    ],
    cliConfigs: [
      {
        title: 'Translate GUI Views to Filtered moquery Lookups on APIC-ALPHA-01 (Simulated evidence)',
        label: 'Translate GUI Views to Filtered moquery Lookups on APIC-ALPHA-01 (Simulated evidence)',
        platform: 'Cisco Nexus 9000 ACI Mode (APIC 6.0(x)) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
moquery -c fvAEPg -f 'fv.AEPg.dn*"TEN-PRODUCTION"'
moquery -d uni/tn-TEN-PRODUCTION/brc-CON-WEB-TO-APP -x rsp-subtree=full
moquery -c faultInst -f 'fault.Inst.severity=="critical" and fault.Inst.lc=="raised"'`
      },
      {
        title: 'Verify APIC Policy Compilation Directly in Leaf Node 111 Local MIT (Simulated evidence)',
        label: 'Verify APIC Policy Compilation Directly in Leaf Node 111 Local MIT (Simulated evidence)',
        platform: 'Cisco Nexus 9000 ACI Mode (APIC 6.0(x)) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Run on ALPHA-LEAF-101 (Node 111) shell:
moquery -c actrlRule -f 'actrl.Rule.scopeId=="2818049"'
moquery -c epmMacEp -f 'epm.MacEp.addr*"00:50:56"'
icurl -s 'http://127.0.0.1:7777/api/class/topSystem.json?query-target-filter=eq(topSystem.role,"leaf")'`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `moquery -c fvAEPg -f \'fv.AEPg.dn*"TEN-PRODUCTION"\'` returns `EPG-WEB`, `EPG-APP`, `EPG-DB`, and `EPG-ERP-MFG` with their assigned `pcTag` and `scope`; `moquery -c actrlRule` on `Node 111` confirms hardware filter rules compiled for `VRF-PROD`, and `icurl` returns clean JSON from the local APIC REST endpoint.',
    comparisonTable: {
      title: 'ACI Inspection Tooling: GUI vs API Inspector vs Visore vs moquery',
      headers: ['Tool', 'Access Interface', 'Best Strength', 'Limitation / Caveat'],
      rows: [
        ['APIC GUI', 'HTTPS Web Browser', 'Visual topology, Wizards, Dependency trees', 'Hides raw MO class names & `rn`/`dn` hierarchy'],
        ['API Inspector', 'GUI User-Menu Overlay', 'Captures exact live JSON/XML `POST` payloads on submit', 'Captures noisy polling `GET`s unless filtered/paused'],
        ['Visore (`/visore.html`)', 'HTTPS Browser (`/visore.html`)', 'Interactive parent/child MIT traversal & raw XML/JSON view', 'Strictly read-only; cannot submit changes'],
        ['`moquery` (APIC / Leaf)', 'SSH CLI (`APIC` or `Leaf`)', 'Fast filterable CLI queries & leaf-local hardware MIT checks', 'Requires `package.Class.prop` dot syntax in `-f` filters']
      ]
    },
    troubleshooting: [
      {
        symptom: 'moquery -c fvAEPg -f \'fvAEPg.name=="EPG-WEB"\' fails with syntax/invalid property error',
        causes: [
          'The `-f` filter omitted the dot separating package and class (`fvAEPg.name` instead of `fv.AEPg.name`).',
          'Or double quotes were placed outside while single quotes were omitted around the filter expression, letting Bash strip the inner quotes.'
        ],
        resolution: [
          'Use exact package.Class.property dot notation inside single quotes: `moquery -c fvAEPg -f \'fv.AEPg.name=="EPG-WEB"\'`.',
          'Verify property names by inspecting one sample object via `moquery -c fvAEPg | head -n 40` or in `Visore`.'
        ]
      },
      {
        symptom: 'Visore shows EPG-WEB exists in APIC MIT, yet Node 111 reports no VLAN or zoning-rule for EPG-WEB',
        causes: [
          'APIC `uni` contains `EPG-WEB`, but `EPG-WEB` lacks a valid `fvRsDomAtt` (Domain association) or `fvRsPathAtt` / VMM dynamic deployment targeting `Node 111`—so APIC never pushed `policyelem` to `Node 111` (or `deployIssues` fault `F0467` blocked deployment).',
          'Checking only APIC `Visore` misses switch-local deployment state.'
        ],
        resolution: [
          'Inspect `EPG-WEB` child `fvRsDomAtt` and `fvRsPathAtt` in `Visore`, plus `faultInst` for deployment errors.',
          'SSH to `Node 111` and verify `moquery -c vlanCktEp` and `show vlan extended` once the domain/path binding is fixed.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Reverse-Engineering GUI Changes via API Inspector, Visore & moquery',
      objectives: [
        'Capture a valid `vzFilter`/`vzEntry` creation JSON payload using GUI API Inspector.',
        'Traverse parent/child relationships in `Visore` and validate with APIC/Leaf `moquery`.'
      ],
      steps: [
        'Open **API Inspector** in the APIC GUI, create a test filter in `TEN-DEVELOPMENT`, and inspect the captured `POST` URI and JSON body.',
        'Open `https://10.250.0.11/visore.html`, search class `vzFilter`, navigate to its child `vzEntry` (`>`), and inspect exact property names.',
        'Run `moquery -c vzFilter -f \'vz.Filter.dn*"TEN-DEVELOPMENT"\' -x rsp-subtree=children` and compare output against Visore.'
      ]
    },
    interviewQA: [
      {
        q: 'How do you quickly discover the exact JSON payload and MO class required to automate a task you only know how to do in the APIC GUI?',
        a: 'B1-B2: Turn on **API Inspector** in the APIC GUI before clicking Submit—it shows the exact REST URL and JSON payload sent by the browser. Senior Detail: API Inspector captures every `GET` and `POST` transaction in real time. Filter or pause the log right after submitting your GUI action (`e.g., creating BD-WEB-101`), copy the JSON body, remove runtime metadata like `status` or read-only timestamps, and use `Visore` (`/visore.html`) to inspect any linked `fvRs*` children. Follow-up: What should you sanitize from an API Inspector capture before putting it in Git? Remove session cookies, `modTs`, and environment-specific hardcoded passwords.',
        difficulty: 'Foundation'
      },
      {
        q: 'What is the difference between running `moquery` on `APIC-ALPHA-01` versus running `moquery` on leaf `Node 111`?',
        a: 'B1-B2: On APIC you query the cluster-wide policy database, while on a leaf you query only what was actually pushed and running on that switch. Senior Detail: APIC `moquery` reads the distributed controller MIT (`uni/tn-TEN-PRODUCTION`, cluster-wide `faultInst`, `fabricNode`). Leaf `moquery` inspects the switch\'s local `policyelem` and hardware/protocol state (`actrlRule` TCAM entries, `epmMacEp` local endpoint table, `vlanCktEp` allocated PI VLANs). Comparing APIC vs Leaf `moquery` instantly isolates whether a failure is a missing APIC policy push or a leaf hardware/forwarding bug. Follow-up: Can you run `moquery` on a spine switch too? Yes—spines expose `coopEp`, `isisAdjacency`, and `topSystem` in their local MIT.',
        difficulty: 'Intermediate'
      },
      {
        q: 'Why does `moquery -c fvAEPg -f \'fvAEPg.name=="EPG-WEB"\'` fail, and what is the correct filter syntax?',
        a: 'B1-B2: `moquery` filters require a dot between the package and class name (`fv.AEPg.name`), unlike the `-c` class parameter (`fvAEPg`). Senior Detail: In ACI’s MIM schema, `fvAEPg` belongs to package `fv` and class `AEPg`. While `-c` accepts concatenated CamelCase (`fvAEPg`), the `-f` filter expression parser requires `package.Class.property` (`\'fv.AEPg.name=="EPG-WEB"\'`), and single quotes around the entire `-f` string prevent Bash from stripping double quotes around `"EPG-WEB"`. Follow-up: How do you match partial strings in `-f`? Use the `*` operator, such as `\'fv.AEPg.dn*"TEN-PRODUCTION"\'`.',
        difficulty: 'Senior'
      },
      {
        q: 'Why can `Visore` and `moquery` behave dangerously if used carelessly on a busy 100-leaf production APIC cluster?',
        a: 'B1-B2: Unfiltered queries on huge classes with `rsp-subtree=full` force APIC to serialize massive trees, risking high CPU and timeouts. Senior Detail: Running `moquery -c fvCEp -x rsp-subtree=full` or querying `faultRecord`/`aaaModLR` without `query-target-filter` or `page-size` pulls tens of thousands of MOs across distributed shards simultaneously through `nginx`/`policymgr`. Best practice is always scoping by `-d <specific-dn>`, tight `-f` filters, `rsp-subtree=children` instead of `full`, and explicit pagination (`page=0 page-size=50`). Follow-up: Which tool should you use on APIC localhost for quick scripted JSON queries without opening external HTTPS? `icurl` against `http://127.0.0.1:7777/api/...` (when local HTTP/loopback API is accessible on the controller).',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Cisco DevNet: APIC REST API Configuration Procedures', url: REFS.apicRestProc },
      { label: 'Cisco APIC Basic Configuration Guide, Release 6.0(x)', url: REFS.apicBasicConfig60x }
    ]
  });

  // =========================================================================
  // 12. aci5d3-apic-rest-api-fundamentals
  // =========================================================================
  addTopic(cisco, CAT, SUB_APIC, {
    id: 'aci5d3-apic-rest-api-fundamentals',
    title: 'APIC REST API (aaaLogin, JSON/XML payloads, rsp-subtree, query-target-filter, pagination & idempotency boundaries)',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Engineer reliable APIC 6.0(x) REST API automation for EuroForge DC-ALPHA covering aaaLogin/aaaRefresh token management, URI .json/.xml suffix routing, query-target/rsp-subtree scoping, pagination, and strict idempotency/deletion boundaries.',
    tags: ['REST API', 'aaaLogin', 'JSON', 'rsp-subtree', 'query-target-filter', 'Idempotency'],
    overview: 'The Cisco APIC exposes its entire MIT natively over HTTPS via a **declarative REST API** supporting **JSON** and **XML** payloads—where the GUI, Ansible `cisco.aci`, Terraform, and `NDO-CLUSTER-01` all act as REST clients. Every request authenticates via **`POST /api/aaaLogin.json`** (issuing an `APIC-cookie` token refreshed via `aaaRefresh`), selects serialization strictly via **URI suffix (`.json` or `.xml`)** rather than `Accept` headers, and narrows responses using **`query-target`**, **`rsp-subtree`**, **`query-target-filter`**, and **`page`/`page-size`**. Crucially, engineers must understand **APIC’s transactional `POST` idempotency** versus **partial child-deletion hazards** so automation pipelines never wipe live EPG bindings.',
    keyConcepts: [
      { term: 'aaaLogin Session Tokens, aaaRefresh & Rate/Timeout Boundaries', detail: 'Sending `POST /api/aaaLogin.json` with `{"aaaUser":{"attributes":{"name":"...","pwd":"..."}}}` returns a cryptographic `token` (`Set-Cookie: APIC-cookie=...`) valid for `refreshTimeoutSeconds` (per `pkiWebTokenData`). Long-running scripts call `GET /api/aaaRefresh.json` before expiry rather than spamming `aaaLogin` on every loop iteration (which exhausts session tables and triggers AAA rate limits).' },
      { term: 'URI Suffix Serialization (.json / .xml) & /api/mo vs /api/class', detail: 'APIC’s REST engine determines payload format strictly from the URI extension (`.json` or `.xml`)—not HTTP `Accept` headers. Requests target either **`/api/mo/<dn>.json`** (a single Distinguished Name) or **`/api/class/<class>.json`** (all instances of an MO class, e.g., `/api/class/fvAEPg.json`).' },
      { term: 'Query Modifiers (query-target, rsp-subtree, query-target-filter, order-by, page)', detail: '`query-target=self|children|subtree` controls which objects are queried; `rsp-subtree=no|children|full` controls how deep nested MOs are returned; `query-target-filter=and(eq(fvAEPg.name,"EPG-WEB"))` filters server-side; and `order-by=...&page=0&page-size=100` prevents memory exhaustion on large tables like `aaaModLR` or `fvCEp`.' },
      { term: 'POST Idempotency & Child Deletion Boundaries (status="deleted")', detail: 'Posting a subtree (`status="created,modified"` or omitted `status`) is **idempotent and atomic** for the posted attributes—re-sending identical `fvBD` JSON leaves existing unspecified sibling children intact! Removing an object requires either `DELETE /api/mo/<dn>.json` or explicitly setting `"status": "deleted"` on the target child MO inside a `POST` payload.' }
    ],
    architectureDetails: [
      {
        term: 'APIC REST API Request Lifecycle & Query Scoping Pipeline',
        title: 'APIC REST API Request Lifecycle & Query Scoping Pipeline',
        detail: 'Programmatic REST Workflow:\n```\n  [1] POST /api/aaaLogin.json ---> Receive APIC-cookie token (+ aaaRefresh loop)\n         |\n  [2] Read / Audit: GET /api/mo/uni/tn-TEN-PRODUCTION.json?\n         query-target=subtree&target-subtree-class=fvAEPg&rsp-subtree=children\n         |\n  [3] Mutate (Atomic & Idempotent): POST /api/mo/uni/tn-TEN-PRODUCTION/ap-AP-ERP-3TIER.json\n         Body: {"fvAEPg":{"attributes":{"name":"EPG-WEB"},"children":[...]}}\n         |\n  [4] Cleanup: POST /api/aaaLogout.json (prevents stale session accumulation)\n```'
      },
      {
        term: 'Why POSTing at uni Root vs Target Parent DN Matters',
        title: 'Why POSTing at uni Root vs Target Parent DN Matters',
        detail: 'Although `POST /api/mo/uni.json` with a full nested `fvTenant` tree works, scoping `POST` to the narrowest parent DN (e.g., `/api/mo/uni/tn-TEN-PRODUCTION/ap-AP-ERP-3TIER/epg-EPG-WEB.json`) improves readability, limits accidental `status="deleted"` impact, and ensures RBAC `aaaDomain` checks validate cleanly for domain-scoped operators (`DOM-DEV`).'
      },
      {
        term: 'Precondition & Operational Risk Warning',
        title: 'Precondition & Operational Risk Warning',
        detail: 'Preconditions: Always verify HTTPS TLS certificates against the Enterprise CA `pkiTP` (avoid disabling TLS verification in production pipelines), use a dedicated RBAC-scoped automation account, and call `aaaLogout` upon script exit. Operational Risk: Writing a script that calls `aaaLogin` on every REST call (hundreds of logins per minute) saturates ISE TACACS+ and APIC `nginx` session limits—and sending `status="deleted"` on a parent `fvTenant` or `fvAp` payload triggers immediate cascade deletion.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Rollback: Before any automated REST deployment pipeline mutates `TEN-PRODUCTION`, perform a `GET /api/mo/<target-dn>.json?rsp-subtree=full` (or trigger `configExportP` snapshot) and persist the pre-change JSON artifact in CI/CD. If integration validation fails, `POST` the captured pre-change JSON (or explicitly `status="deleted"` on newly added child MOs) and verify `healthInst` and `faultInst` return clean.'
      }
    ],
    cliConfigs: [
      {
        title: 'Authenticate (aaaLogin), Query EPGs with Subtree Filtering & Pagination via curl (Simulated evidence)',
        label: 'Authenticate (aaaLogin), Query EPGs with Subtree Filtering & Pagination via curl (Simulated evidence)',
        platform: 'Cisco Nexus 9000 ACI Mode (APIC 6.0(x)) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
# 1. Authenticate and capture APIC-cookie (placeholder credentials only)
curl -sk -c apic_cookies.txt -X POST https://10.250.0.11/api/aaaLogin.json \\
  -d '{"aaaUser":{"attributes":{"name":"netops-auto","pwd":"<VAULT_SECRET>"}}}'

# 2. Filtered, paginated class query for TEN-PRODUCTION EPGs + child bindings
curl -sk -b apic_cookies.txt \\
  'https://10.250.0.11/api/class/fvAEPg.json?query-target-filter=wcard(fvAEPg.dn,"TEN-PRODUCTION")&rsp-subtree=children&order-by=fvAEPg.name|asc&page=0&page-size=50'`
      },
      {
        title: 'Idempotent JSON POST for EPG-to-Contract Binding & Clean Session Logout (Simulated evidence)',
        label: 'Idempotent JSON POST for EPG-to-Contract Binding & Clean Session Logout (Simulated evidence)',
        platform: 'Cisco Nexus 9000 ACI Mode (APIC 6.0(x)) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
# 3. Idempotent atomic POST binding EPG-WEB -> CON-WEB-TO-APP
curl -sk -b apic_cookies.txt -X POST https://10.250.0.11/api/mo/uni/tn-TEN-PRODUCTION/ap-AP-ERP-3TIER/epg-EPG-WEB.json \\
  -d '{"fvAEPg":{"attributes":{"name":"EPG-WEB"},"children":[{"fvRsCons":{"attributes":{"tnVzBrCPName":"CON-WEB-TO-APP"}}}]}}'

# 4. Graceful session logout
curl -sk -b apic_cookies.txt -X POST https://10.250.0.11/api/aaaLogout.json \\
  -d '{"aaaUser":{"attributes":{"name":"netops-auto"}}}'`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `aaaLogin.json` returns HTTP `200` with `imdata` containing `token` and `refreshTimeoutSeconds`; the filtered `fvAEPg.json` query returns paginated JSON objects solely for `TEN-PRODUCTION` with child `fvRsBd`/`fvRsCons`/`fvRsProv`; the idempotent `POST` returns HTTP `200` (`"imdata": []`) and updates `EPG-WEB` without altering sibling bindings; `aaaLogout.json` closes the session cleanly.',
    comparisonTable: {
      title: 'APIC REST Query Parameters & Transactional Semantics',
      headers: ['REST Construct / Parameter', 'Behavior & Valid Values', 'Impact on APIC Performance / State', 'Common Production Pitfall'],
      rows: [
        ['URI Extension (`.json` / `.xml`)', 'Selects JSON or XML parser/serializer', 'Mandatory on every `/api/` URI', 'Relying on `Accept: application/json` without `.json` fails'],
        ['`query-target`', '`self` (default), `children`, `subtree`', 'Controls scope of objects evaluated', 'Confusing `query-target=children` with `rsp-subtree=children`'],
        ['`rsp-subtree`', '`no` (default), `children`, `full`', 'Controls nested child tree in response JSON', 'Using `rsp-subtree=full` on `uni` causes huge payloads/timeouts'],
        ['`query-target-filter`', '`eq()`, `ne()`, `wcard()`, `and()`, `or()`', 'Server-side MIT filtering before serialization', 'Missing quotes around string values or wrong property prefix'],
        ['`page` & `page-size`', 'Zero-indexed page (`0,1..`) + max rows (`page-size`)', 'Prevents `512 MB`/timeout issues on `aaaModLR`/`fvCEp`', 'Using `page-size` without deterministic `order-by` skips/duplicates rows']
      ]
    },
    troubleshooting: [
      {
        symptom: 'A Python script parsing APIC REST responses receives XML instead of JSON despite setting Accept: application/json',
        causes: [
          'The APIC REST URI ended in `.xml` (or omitted `.json`), and APIC ignores HTTP `Accept` / `Content-Type` headers for serialization selection.',
          'Also, `GET /api/aaaLogin` without `.json` defaults or rejects with HTTP 404/400.'
        ],
        resolution: [
          'Ensure every endpoint URI explicitly ends with `.json` before any `?` query string (e.g., `/api/class/fvBD.json?query-target=self`).',
          'Validate HTTP status codes and check `imdata[0].error.attributes.text` whenever APIC returns HTTP `400`.'
        ]
      },
      {
        symptom: 'Paginated REST query across aaaModLR or fvCEp misses or duplicates records between page=0 and page=1',
        causes: [
          'The request passed `page=0&page-size=100` without an explicit `order-by=` clause, allowing concurrent writes or shard ordering shifts to reorder rows between page fetches.',
          'Or `totalCount` changed mid-loop without deterministic sorting.'
        ],
        resolution: [
          'Always pair `page` and `page-size` with an explicit `order-by` parameter (e.g., `order-by=aaaModLR.created|desc` or `fvCEp.dn|asc`).',
          'In APIC `5.1+`/`6.0(x)` log queries (`aaaModLR`, `eventRecord`, `faultRecord`), combine `order-by` with time-range filtering to bound result sets.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Executing Paginated Filtered Queries & Idempotent JSON Mutations via APIC REST API',
      objectives: [
        'Authenticate via `aaaLogin.json`, inspect `refreshTimeoutSeconds`, and close cleanly via `aaaLogout.json`.',
        'Contrast `query-target` vs `rsp-subtree`, apply `query-target-filter` + `order-by` + `page-size`, and verify `POST` idempotency.'
      ],
      steps: [
        'Execute `POST /api/aaaLogin.json` and inspect `token`, `refreshTimeoutSeconds`, and `APIC-cookie`.',
        'Run `GET /api/class/fvAEPg.json` with `query-target-filter=wcard(fvAEPg.dn,"TEN-DEVELOPMENT")`, `rsp-subtree=children`, `order-by=fvAEPg.name|asc`, `page=0&page-size=25`.',
        'Submit an idempotent `POST` creating a test `vzFilter`/`vzEntry` in `TEN-DEVELOPMENT` twice in a row, verify HTTP `200` on both runs, then remove it cleanly with `"status": "deleted"` and log out via `aaaLogout.json`.'
      ]
    },
    interviewQA: [
      {
        q: 'Why does Cisco APIC require `.json` or `.xml` in the REST URL even when `Content-Type: application/json` is provided?',
        a: 'B1-B2: APIC\'s REST router picks the data format strictly from the `.json` or `.xml` extension in the URL path, ignoring HTTP headers. Senior Detail: Every `/api/mo/...` or `/api/class/...` endpoint parses the extension immediately before `?` query parameters (`e.g., /api/mo/uni/tn-TEN-PRODUCTION.json?rsp-subtree=children`). Omitting the extension returns `404` or `400`, and mixing `.xml` URI with JSON body returns parse errors. Follow-up: What is the difference between `/api/mo/` and `/api/class/`? `/api/mo/<dn>.json` addresses one exact Distinguished Name in the MIT, while `/api/class/<class>.json` queries all instances of that MO class across the fabric.',
        difficulty: 'Foundation'
      },
      {
        q: 'Contrast `query-target=children` versus `rsp-subtree=children` when querying `uni/tn-TEN-PRODUCTION.json`.',
        a: 'B1-B2: `query-target=children` returns the direct child objects themselves as a flat list, while `rsp-subtree=children` returns the parent object (`fvTenant`) with its direct children nested inside it. Senior Detail: By default (`query-target=self&rsp-subtree=no`), `GET /api/mo/uni/tn-TEN-PRODUCTION.json` returns only the `fvTenant` attributes. Adding `query-target=children` shifts the query root down one level to return `[fvCtx, fvBD, fvAp, ...]` in `imdata`. Adding `rsp-subtree=children` keeps `fvTenant` at the top and nests `children: [...]` inside it. You can combine `query-target=subtree&target-subtree-class=fvAEPg&rsp-subtree=children` to fetch all EPGs in a tenant along with their immediate `fvRsBd`/`fvRsCons` links. Follow-up: What happens if you run `rsp-subtree=full` on `uni.json`? APIC tries to dump the entire configuration tree in one HTTP response, risking timeouts.',
        difficulty: 'Intermediate'
      },
      {
        q: 'Is an APIC REST `POST` to an existing `fvAEPg` idempotent, and how can an automation engineer accidentally cause an outage with `POST`?',
        a: 'B1-B2: Re-POSTing the same attributes or adding a child MO is idempotent, but including `status="deleted"` on a parent or conflicting attributes can delete or overwrite live config. Senior Detail: When you `POST` `EPG-WEB` with child `fvRsCons` (`CON-WEB-TO-APP`) and omit `status` (defaults to `created,modified`), APIC creates missing objects, updates changed properties, and leaves other existing children (like `fvRsPathAtt` static ports or `fvRsDomAtt`) untouched. Outages happen when scripts: (1) Include `"status": "deleted"` at the wrong nesting level (cascade-deleting the whole EPG or Tenant), (2) POST an empty/changed `tnFvBDName` on `fvRsBd` (re-homing `EPG-WEB` to the wrong Bridge Domain), or (3) Replace a shared `vzEntry` filter used by unrelated contracts. Follow-up: Does APIC have a dry-run / commit-check flag on `POST`? APIC validates schema atomically inside the single `POST` transaction (rejecting the entire payload if any child fails), though true diff preview requires comparing against a snapshot or staging fabric.',
        difficulty: 'Senior'
      },
      {
        q: 'Your CI/CD pipeline runs 500 sequential APIC REST updates every deployment and starts failing with HTTP 403/503 and ISE TACACS+ overload. Diagnose the architectural flaw and fix it.',
        a: 'B1-B2: Calling `aaaLogin` for every single API request hammers ISE and fills APIC session tables; scripts must log in once, reuse the token with `aaaRefresh`, batch MOs into fewer `POST`s, and log out. Senior Detail: Three design bugs cause this failure: (1) Authenticating 500 times per run floods `APIC-ALPHA-01..03` session caches and ISE `TCP/49` TACACS+ queues instead of calling `aaaLogin.json` once and using `aaaRefresh.json` before `refreshTimeoutSeconds` expires, (2) Issuing 500 tiny individual `POST`s instead of grouping related MOs under one atomic `fvTenant`/`fvAp` subtree `POST` increases transaction overhead and `aaaModLR` churn, and (3) Omitting `aaaLogout.json` leaves orphaned sessions open until idle timeout. Fix by implementing a persistent session context manager (`login -> batch atomic POSTs -> logout`) plus exponential backoff on transient `429`/`503` responses. Follow-up: How does distributing REST calls across all 3 APIC IPs help? Wait—if a script authenticates to `10.250.0.11`, the token is valid on `.11` or across the cluster? Note that tokens are issued per controller/session; pinning one active APIC per job (with failover) avoids unnecessary re-auth churn.',
        difficulty: 'Architecture Defense'
      }
    ],
    references: [
      { label: 'Cisco DevNet: APIC REST API Configuration Procedures', url: REFS.apicRestProc },
      { label: 'Cisco DevNet: APIC Management Information Model (MIM) Reference', url: REFS.apicMimPicker }
    ]
  });
})();
