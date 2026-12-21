/**
 * Batch 5D.2C EVPN Multi-Site, DCI & Nexus Dashboard (NDFC) Masterclass — Module C (12 Topics):
 * - Category: evpn-multisite-dci-ndfc-masterclass
 * - Subcategory: ms-nexus-dashboard-ndfc (12 topics, IDs ms5d2c-ndfc-*)
 *
 * Governance notes:
 * - All CLI outputs, REST payloads, and verification snippets are Simulated evidence (Device tested: 0).
 * - All IP addresses use RFC 1918 / RFC 5737 synthetic documentation ranges only.
 * - Zero employer data, zero secrets, zero credentials.
 * - Reference topology: EuroForge (ND-CLUSTER-01, MSD-EUROFORGE, FAB-ALPHA, FAB-BETA, FAB-GAMMA).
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
    name: 'EVPN Multi-Site, DCI & Nexus Dashboard (NDFC) Masterclass',
    icon: '🎛️',
    summary: 'Principal-grade EVPN Multi-Site architecture, Data Center Interconnect (DCI), and Cisco Nexus Dashboard / NDFC fabric lifecycle automation across multi-fabric enterprise environments.'
  };

  const SUB_NDFC = {
    id: 'ms-nexus-dashboard-ndfc',
    name: 'Cisco Nexus Dashboard & NDFC',
    summary: 'Architectural evolution from DCNM to NDFC 12.x on ND 3.x and unified Nexus Dashboard 4.1+, 3-node clustering and licensing, MSD-EUROFORGE hierarchy, brownfield vs greenfield import, policy templates, six operational states, drift reconciliation, image management, unified backup, REST/GitOps workflows, and controller incident recovery.'
  };

  const REFS = {
    ndPortal: 'https://www.cisco.com/c/en/us/support/cloud-systems-management/nexus-dashboard/series.html',
    ndDocs: 'https://www.cisco.com/c/en/us/td/docs/dcn/nd/index.html',
    ndfcPortal: 'https://www.cisco.com/c/en/us/support/cloud-systems-management/nexus-dashboard-fabric-controller/series.html',
    ndfcDocs: 'https://www.cisco.com/c/en/us/td/docs/dcn/ndfc/index.html',
    ndDevNet: 'https://developer.cisco.com/docs/nexus-dashboard',
    nxVxlan104: 'https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/104x/configuration/vxlan/cisco-nexus-9000-series-nx-os-vxlan-configuration-guide-release-104x.html',
    nxPoap104: 'https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/104x/fundamentals/configuration/guide/b-cisco-nexus-9000-series-nx-os-fundamentals-configuration-guide-104x.html'
  };

  // =========================================================================
  // 1. ms5d2c-ndfc-lineage-architecture
  // =========================================================================
  addTopic(cisco, CAT, SUB_NDFC, {
    id: 'ms5d2c-ndfc-lineage-architecture',
    title: 'Evolution & Architecture: Legacy DCNM -> NDFC 12.x on ND 3.x -> Unified Nexus Dashboard 4.1+',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Trace Cisco data center fabric controller evolution from standalone DCNM 11.x to containerized NDFC 12.x on Nexus Dashboard 3.x and the unified Nexus Dashboard 4.1+ platform, mapping UI, backup, and L4-L7 service terminology shifts.',
    tags: ['DCNM', 'NDFC 12.x', 'Nexus Dashboard 3.x', 'Nexus Dashboard 4.1+', 'Architecture', 'EuroForge'],
    overview: 'Understanding Cisco data center automation requires distinguishing three distinct architectural eras. Legacy **Cisco DCNM (Data Center Network Manager)** ran as a monolithic OVA/ISO appliance up to release 11.5(x) with separate LAN/SAN databases and manual HA pairing. With **NDFC 12.x** (starting 12.0/12.1), Cisco re-architected DCNM into microservices running as an application atop **Cisco Nexus Dashboard (ND 2.x/3.x)** alongside separate apps such as Nexus Dashboard Insights (NDI) and Nexus Dashboard Orchestrator (NDO). Starting in **Cisco Nexus Dashboard 4.1+**, Cisco collapsed separate app lifecycles into a **single unified product** under ND versioning: Fabric Controller, Insights, and Orchestrator capabilities operate natively inside one UI, one upgrade bundle, and one unified backup.',
    keyConcepts: [
      { term: 'Era 1 (DCNM 11.x) vs Era 2 (NDFC 12.x on ND 3.x)', detail: 'DCNM 11.x coupled OS, PostgreSQL/Elasticsearch, and fabric state inside an active/standby appliance pair. NDFC 12.x decoupled platform clustering (ND 3.x Kubernetes/microservice base) from the fabric controller service, enabling 3-node quorum HA and shared SSO with NDI/NDO.' },
      { term: 'Era 3: Unified Cisco Nexus Dashboard 4.1+ Versioning', detail: 'In ND 4.1+, separate NDFC 12.x/3.x application `.aci`/`.nap` packages and independent app version numbers are superseded by unified **Nexus Dashboard 4.1.x** feature personas enabled directly on the platform, removing cross-app compatibility matrix friction.' },
      { term: 'Sites -> Fabrics & L4-L7 Service Nomenclature Shift', detail: 'Across ND 3.2 and 4.x, administrative terminology standardized around fabric-centric operations: legacy **Sites** navigation evolved into **Fabrics** (`Manage > Fabrics`) for NX-OS domains, while L4-L7 **Service appliance / route peering / service policy** constructs transitioned to **Service cluster / service function / service insertion** workflows.' },
      { term: 'Unified Backup Scope (Platform + Services)', detail: 'Earlier ND 2.x/3.0 deployments required coordinating platform backups separately from NDFC database backups. Late ND 3.x and unified ND 4.1+ consolidate cluster identity, certificates, and embedded fabric controller state into a **unified backup** archive.' }
    ],
    architectureDetails: [
      {
        term: 'Three-Era Controller Architecture Progression',
        title: 'Three-Era Controller Architecture Progression',
        detail: 'EuroForge Reference Evolution (`ND-CLUSTER-01` -> `MSD-EUROFORGE`):\n```\nEra 1: DCNM 11.x        -> Monolithic Active/Standby VM; separate LAN/SAN/PM\nEra 2: ND 3.x + NDFC 12 -> 3-Node ND Platform hosting NDFC + NDI + NDO apps\nEra 3: ND 4.1+ Unified  -> Single ND 4.1.x software image; native Fabric Controller,\n                           Telemetry & Multi-Cluster; unified backup; Fabrics & Service clusters\n```'
      },
      {
        term: 'Control-Plane Separation Principle',
        title: 'Control-Plane Separation Principle',
        detail: 'Across all three eras, ND/NDFC is an **out-of-band management and intent orchestration plane**, never an inline BGP/EVPN route reflector or data-plane forwarder. Existing VXLAN encapsulation and MP-BGP EVPN sessions between `FAB-ALPHA`, `FAB-BETA`, and `FAB-GAMMA` switches continue forwarding packets if `ND-CLUSTER-01` reboots.'
      },
      {
        term: 'Precondition & Risk Warning',
        title: 'Precondition & Risk Warning',
        detail: 'Before migrating DCNM 11.x or upgrading ND 3.x + NDFC 12.x to unified ND 4.1+, verify hardware node generation compatibility (e.g., physical ND-NODE-G4/G5 vs virtual OVA sizing) and confirm zero pending or out-of-sync configurations on `MSD-EUROFORGE`. Upgrading while switches hold uncommitted `Pending` intent can leave template metadata misaligned across releases.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Always export a verified pre-upgrade **Unified Backup** to an off-cluster SCP/SFTP vault and snapshot virtual ND nodes only when powered down cleanly in cluster maintenance mode (never live-snapshot etcd-backed cluster nodes). Keep `ND-CLUSTER-01` read-only during cutover; if migration fails, restore the original cluster nodes from the pre-upgrade unified backup rather than running mixed versions.'
      }
    ],
    cliConfigs: [
      {
        title: 'Inspect ND Cluster Platform, Service Personas & Version Alignment (Simulated evidence)',
        label: 'Inspect ND Cluster Platform, Service Personas & Version Alignment (Simulated evidence)',
        platform: 'Cisco Nexus Dashboard 3.x / 4.1+ (`ND-CLUSTER-01` CLI) — Simulated evidence',
        code: `# (Simulated evidence) Device tested: 0
# Run from rescue-user / admin shell on ND-CLUSTER-01 (10.250.10.11)
acs health
# Expected cluster summary: 3/3 nodes Healthy, etcd quorum OK, VIP 10.250.10.10 active
kubectl get nodes -o wide
# ND-NODE-1  Ready  master,worker  10.250.10.11  (ND 4.1.1 / Unified Platform)
# ND-NODE-2  Ready  master,worker  10.250.10.12
# ND-NODE-3  Ready  master,worker  10.250.10.13`
      },
      {
        title: 'Illustrative Read-Only Fabric Inventory Query via NDFC/ND API Family (Simulated evidence)',
        label: 'Illustrative Read-Only Fabric Inventory Query via NDFC/ND API Family (Simulated evidence)',
        platform: 'Cisco NDFC 12.x / ND REST API (Illustrative / release-dependent) — Simulated evidence',
        code: `# (Simulated evidence) Device tested: 0
# Verified NDFC LAN-fabric path family (exact wrapper headers depend on ND 3.x vs 4.1+ release)
curl -sk -H "Authorization: Bearer <ND_SESSION_TOKEN>" \\
  "https://10.250.10.10/appcenter/cisco/ndfc/api/v1/lan-fabric/rest/control/fabrics" | jq '.[].fabricName'
# Simulated output:
# "MSD-EUROFORGE"
# "FAB-ALPHA"
# "FAB-BETA"
# "FAB-GAMMA"`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `acs health` reports 3/3 cluster nodes healthy with quorum intact, and the fabric inventory query lists `MSD-EUROFORGE` plus child fabrics `FAB-ALPHA`, `FAB-BETA`, and `FAB-GAMMA` without modifying switch state.',
    comparisonTable: {
      title: 'Cisco Data Center Controller Evolution: DCNM 11.x vs NDFC 12.x (ND 3.x) vs Unified ND 4.1+',
      headers: ['Dimension', 'Legacy DCNM 11.x', 'NDFC 12.x on ND 3.x', 'Unified Nexus Dashboard 4.1+'],
      rows: [
        ['Packaging & OS', 'Monolithic OVA/ISO appliance', 'Separate NDFC app on ND 3.x K8s cluster', 'Single unified ND 4.1.x image & persona model'],
        ['High Availability', '2-node Active/Standby VM pair', '3-node ND quorum cluster (+ optional standby)', '3-node ND quorum cluster (on-prem, virtual, AWS)'],
        ['Navigation & Terminology', 'Lan/Fabric Builder, Service Appliance/Policy', 'ND Sites -> NDFC Fabrics; Service Nodes', 'Unified Fabrics (`Manage > Fabrics`), Service Cluster / Insertion'],
        ['Backup Architecture', 'Separate DCNM backup (`appmgr backup`)', 'Platform + app backups (unified in late 3.x)', 'Mandatory single unified platform + service backup'],
        ['Upgrade Model', 'DCNM inline/fresh OVA migration', '2-step: ND platform upgrade, then NDFC app', 'Single unified ND upgrade lifecycle']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Operations team searches ND 4.1+ UI for standalone NDFC app installation tab or legacy L4-L7 Service Appliance menu',
        causes: [
          'Engineers accustomed to ND 2.x/3.x look for separate `.aci`/`.nap` app uploads in the App Store.',
          'Runbooks still reference legacy DCNM/early-NDFC terms (`Sites`, `Service Appliance`, `Route Peering`) instead of unified `Fabrics` and `Service Cluster / Service Insertion`.'
        ],
        resolution: [
          'Verify ND release version (`ND 4.1+`) and enable Fabric Controller capabilities directly under platform services/personas.',
          'Update EuroForge standard operating procedures to reference `Manage > Fabrics` and `Services > Service Clusters`.'
        ]
      },
      {
        symptom: 'Legacy DCNM 11.x migration pre-check fails when targeting ND-CLUSTER-01',
        causes: [
          'Source DCNM fabric contains unsupported custom freeform templates or switches running EOS NX-OS releases.',
          'Unresolved `Out-of-Sync` devices exist in the source DCNM database prior to export.'
        ],
        resolution: [
          'Reconcile all `Out-of-Sync` switches and upgrade NX-OS images to the ND compatibility matrix baseline first.',
          'Validate exported DCNM backup with Cisco migration readiness checks before importing into `MSD-EUROFORGE`.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Mapping EuroForge Controller Lineage & Terminology',
      objectives: ['Map DCNM 11.x, NDFC 12.x on ND 3.x, and ND 4.1+ architectural layers', 'Translate legacy L4-L7 and site terms to ND 3.2/4.1+ equivalents'],
      steps: [
        'Document the 3-node `ND-CLUSTER-01` management VIP (`10.250.10.10`) and node IPs (`.11`, `.12`, `.13`) across Management and Data networks.',
        'Create a cross-reference table mapping `Sites` -> `Fabrics`, `Service Appliance / Route Peering / Service Policy` -> `Service Cluster / Service Function / Service Insertion`.',
        'Verify which components remain operational on `FAB-ALPHA` switches if `ND-CLUSTER-01` experiences a total cluster outage.'
      ]
    },
    interviewQA: [
      { q: 'How does the architectural role of Cisco NDFC 12.x on Nexus Dashboard 3.x differ from legacy DCNM 11.x?', a: 'B1-B2: DCNM was a standalone active/standby appliance, whereas NDFC runs as microservices on a 3-node Nexus Dashboard cluster. Senior Detail: DCNM 11.x bundled platform services and fabric databases into a two-node HA VM pair. NDFC 12.x separated the clustered Kubernetes runtime (ND 3.x) from the fabric controller service, enabling 3-node quorum HA, shared SSO, and co-hosted telemetry (NDI). Follow-up: Does NDFC sit in the VXLAN data plane? No, it is strictly an out-of-band management and intent orchestration plane.', difficulty: 'Foundation' },
      { q: 'What major architectural shift did Cisco introduce in Nexus Dashboard 4.1+ regarding NDFC, NDI, and NDO?', a: 'B1-B2: ND 4.1+ merged Nexus Dashboard and its apps into one unified software product instead of separate app packages. Senior Detail: Rather than upgrading ND 3.x and then separately upgrading NDFC 12.x, NDI, and NDO while juggling app compatibility matrices, ND 4.1+ embeds fabric controller, telemetry, and multi-site functions directly under ND versioning with a single UI and unified backup. Follow-up: What happened to L4-L7 naming in newer ND/NDFC workflows? Service appliance, route peering, and service policy evolved into service cluster, service function, and service insertion.', difficulty: 'Intermediate' },
      { q: 'If ND-CLUSTER-01 loses all three nodes simultaneously, what happens to active BGP EVPN traffic between FAB-ALPHA and FAB-BETA?', a: 'B1-B2: Existing data-plane traffic and BGP EVPN sessions keep running because switches forward packets independently. Senior Detail: Underlay OSPF/IS-IS, MP-BGP EVPN sessions, and hardware VXLAN NVE tables reside entirely on the Nexus 9000 ASICs and NX-OS control plane. Only controller-driven provisioning, POAP bootstrapping, compliance polling, and telemetry collection pause until ND quorum recovers. Follow-up: What controller-dependent feature *can* break during a prolonged ND outage? New switch POAP onboarding and automated drift remediation.', difficulty: 'Senior' },
      { q: 'During an enterprise audit, why should you reject a proposal to live-snapshot virtual ND-CLUSTER-01 nodes via vSphere before an upgrade?', a: 'B1-B2: Live VM snapshots of a 3-node clustered database can corrupt quorum and etcd state on restore. Senior Detail: ND relies on distributed consensus (etcd) and replicated state stores across all three nodes. Taking unsynchronized live VM snapshots introduces clock/disk skew and split-brain journal states if reverted. Cisco requires using the native Unified Backup export (or cleanly shutting down the entire cluster before offline snapshots). Follow-up: What does unified backup capture in ND 3.2/4.1+? Both ND platform settings/certificates and integrated Fabric Controller/service state.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus Dashboard Documentation Library', url: REFS.ndDocs },
      { label: 'Cisco Nexus Dashboard Support & Release Notes Portal', url: REFS.ndPortal },
      { label: 'Cisco NDFC Documentation Library', url: REFS.ndfcDocs }
    ]
  });

  // =========================================================================
  // 2. ms5d2c-ndfc-cluster-mgmt-licensing
  // =========================================================================
  addTopic(cisco, CAT, SUB_NDFC, {
    id: 'ms5d2c-ndfc-cluster-mgmt-licensing',
    title: '3-Node ND Cluster Deployment, High Availability, Management Reachability & Tiered Licensing',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Design a resilient 3-node Nexus Dashboard cluster (ND-CLUSTER-01) with strict Management vs Data network separation, persistent service IPs, quorum failure boundaries, and NX-OS Essentials/Advantage/Premier licensing alignment.',
    tags: ['3-Node Cluster', 'Quorum HA', 'Management Network', 'Data Network', 'Persistent IP', 'Licensing'],
    overview: 'A production **Cisco Nexus Dashboard** deployment requires at least **three primary nodes** (`ND-NODE-1`, `ND-NODE-2`, `ND-NODE-3`) to form an etcd-backed Kubernetes quorum cluster. Each node separates **Management Network** traffic (UI/REST APIs, GUI VIP, external auth) from **Data (Fabric) Network** traffic (inter-node cluster sync, telemetry streaming, switch discovery, and persistent service IPs). Understanding quorum failure behavior (surviving 1 node loss out of 3, losing write quorum on 2 node losses) and aligning switch-side **DCN Essentials / Advantage / Premier** licensing prevents silent onboarding blocks or compliance lockouts.',
    keyConcepts: [
      { term: 'Management Network vs Data Network Separation', detail: 'Every ND node binds two distinct interfaces: the **Management network** (`10.250.10.0/24` on `ND-CLUSTER-01`) carries operator GUI/REST/SSH and NTP/DNS/TACACS+, while the **Data network** (`10.250.20.0/24`) carries intra-cluster East-West overlay traffic, switch `mgmt0`/inband discovery, NXAPI/SSH config pushes, and telemetry.' },
      { term: '3-Node Quorum & Persistent Service IP Pool', detail: 'A 3-node cluster tolerates **1 node failure** (`N/2 + 1 = 2` quorum). Cisco also requires a pool of **Persistent IPs** (e.g., `10.250.30.10-19`) hosted on the Data/Management interfaces for NDFC POAP/DHCP/syslog/EPL endpoints and BGP peering (such as Route Reflector/telemetry collectors) that float cleanly during pod failover.' },
      { term: 'Out-of-Band `mgmt0` vs In-Band Switch Reachability', detail: 'ND/NDFC typically discovers and configures switches via OOB `mgmt0` over the Data (or routed Management) subnet, while telemetry streaming (gRPC/NX-OS telemetry) and POAP often prefer high-bandwidth in-band reachability or dedicated VRF routing. Asymmetric firewalls dropping NXAPI (`443`), SSH (`22`), SNMP (`161`), or syslog (`514`) break discovery.' },
      { term: 'Smart Licensing & Tiered DCN Feature Gating', detail: 'NX-OS fabrics managed by ND/NDFC consume **Cisco Data Center Networking (DCN) Essentials, Advantage, or Premier** tiers (per switch platform/port speed). Multi-Site orchestration, advanced telemetry/assurance, and specific VXLAN EVPN automation features require Advantage or Premier entitlements aligned in Cisco Smart Software Manager (CSSM).' }
    ],
    architectureDetails: [
      {
        term: 'EuroForge ND-CLUSTER-01 Dual-Network Addressing',
        title: 'EuroForge ND-CLUSTER-01 Dual-Network Addressing',
        detail: 'EuroForge 3-Node Cluster Blueprint:\n```\n  [Operators / GitOps] ---> Management VIP: 10.250.10.10/24\n                              |\n     +------------------------+------------------------+\n     |                        |                        |\n[ND-NODE-1]              [ND-NODE-2]              [ND-NODE-3]\nMgmt: 10.250.10.11       Mgmt: 10.250.10.12       Mgmt: 10.250.10.13\nData: 10.250.20.11       Data: 10.250.20.12       Data: 10.250.20.13\n     |                        |                        |\n     +---- Data / Fabric Network (10.250.20.0/24) -----+\n           Persistent IPs: 10.250.30.10-19 (POAP, Syslog, Collectors)\n           Latency budget <= 50ms RTT between nodes (prefer <10ms LAN)\n```'
      },
      {
        term: 'Cluster Sizing, Form Factors & Latency Bounds',
        title: 'Cluster Sizing, Form Factors & Latency Bounds',
        detail: 'Nodes may be physical UCS appliances (`ND-NODE-G4`/`G5`), virtual OVAs (vND on ESXi/KVM), or cloud instances (AWS in ND 4.1+). Intra-cluster nodes must share low-latency L2/L3 connectivity (Cisco guidance requires strict RTT bounds—typically `< 50 ms`, ideally same metro campus `< 10 ms`) and synchronized NTP clocks; stretching two nodes across a high-latency WAN invites etcd leader election churn.'
      },
      {
        term: 'Precondition & Risk Warning',
        title: 'Precondition & Risk Warning',
        detail: 'Never place Management and Data interfaces in the same overlapping IP subnet or assign a Persistent IP from an active DHCP scope. Overlapping subnets cause Linux asymmetric routing (rp_filter drops) on ND nodes, causing intermittent switch `Unreachable` flaps and stalled pod readiness.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'During cluster bootstrap, keep all three nodes on isolated staging VLANs until `acs health` confirms 3/3 nodes `Ready` and Persistent IPs ping from `FAB-ALPHA` `mgmt0` VRF. If a single node hardware fails post-deployment, do not rebuild all three nodes; replace only the failed node using ND node-replacement / re-join workflow while the 2-node quorum stays online.'
      },
        { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Rollback: retain a verified pre-change Nexus Dashboard cluster backup archive off-box so node replacement or failed cluster updates can be restored cleanly without disturbing switch forwarding.' }
      ],
    cliConfigs: [
      {
        title: 'Verify ND-CLUSTER-01 Quorum, Interface Separation & Persistent IPs (Simulated evidence)',
        label: 'Verify ND-CLUSTER-01 Quorum, Interface Separation & Persistent IPs (Simulated evidence)',
        platform: 'Cisco Nexus Dashboard (`ND-CLUSTER-01` Node CLI) — Simulated evidence',
        code: `# (Simulated evidence) Device tested: 0
# Inspect cluster health, VIP ownership, and Data/Mgmt IP assignments
acs config show | grep -E "mgmt|data|vip|persistent"
# Simulated excerpt:
# mgmt_vip: 10.250.10.10/24   data_vip: 10.250.20.10/24
# node1: mgmt=10.250.10.11 data=10.250.20.11 role=primary
# node2: mgmt=10.250.10.12 data=10.250.20.12 role=primary
# node3: mgmt=10.250.10.13 data=10.250.20.13 role=primary
# persistent_ip_pool: 10.250.30.10-10.250.30.19`
      },
      {
        title: 'Validate Switch-Side Reachability & Smart Licensing Readiness on FAB-ALPHA Leaf (Simulated evidence)',
        label: 'Validate Switch-Side Reachability & Smart Licensing Readiness on FAB-ALPHA Leaf (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (`FAB-ALPHA-L1`) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
ping 10.250.20.11 vrf management count 3
ping 10.250.30.10 vrf management count 3
show nxapi
show license usage
! Confirm nxapi HTTPS (443), SSH (22), and DCN Advantage/Premier entitlement active`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `acs config show` confirms separate non-overlapping Management (`10.250.10.0/24`) and Data (`10.250.20.0/24`) networks with 3 primary nodes and Persistent IP pool `10.250.30.10-19`, while `FAB-ALPHA-L1` confirms `vrf management` reachability, active `nxapi`, and licensed DCN features.',
    comparisonTable: {
      title: 'ND Cluster Deployment & Failure Tolerance Matrix',
      headers: ['Cluster Topology', 'Active Nodes', 'Fault Tolerance', 'Production Suitability'],
      rows: [
        ['Single-Node Lab ND (vND)', '1 node', '0 node loss (total outage on reboot)', 'Lab / PoC only; never for production'],
        ['3-Node Primary Cluster (Standard)', '3 nodes (2/3 quorum)', 'Survives 1 node failure without outage', 'EuroForge standard (`ND-CLUSTER-01`)'],
        ['3-Node + 1 Standby Node', '3 active + 1 warm standby', 'Fast replacement if 1 primary fails permanently', 'Large enterprise / mission-critical HA'],
        ['2-Node Loss in 3-Node Cluster', '1 surviving node (< quorum)', 'Read-only / API & write quorum lost', 'Switch data plane intact; controller paused']
      ]
    },
    troubleshooting: [
      {
        symptom: 'ND-CLUSTER-01 shows healthy Management VIP, but switch discovery against FAB-ALPHA fails with NXAPI timeout',
        causes: [
          'Firewall between ND Data network (`10.250.20.0/24`) and switch `mgmt0` drops TCP/443 (NXAPI) or TCP/22 (SSH).',
          'Management and Data subnets were accidentally configured on overlapping L2/L3 VLANs, triggering Linux `rp_filter` asymmetric drops.'
        ],
        resolution: [
          'Verify bidirectional reachability from each ND node Data IP (`10.250.20.11-13`) and Persistent IPs to switch `mgmt0` on TCP/22, TCP/443, UDP/161.',
          'Enforce strict VLAN and subnet isolation between Management (`10.250.10.0/24`) and Data (`10.250.20.0/24`) networks.'
        ]
      },
      {
        symptom: 'ND-NODE-2 enters NotReady state after ESXi host migration and fabric writes return errors',
        causes: [
          'NTP drift exceeding threshold or stretched storage latency disrupted etcd heartbeats on `ND-NODE-2`.',
          'A second node maintenance event simultaneously reduced cluster membership below 2/3 quorum.'
        ],
        resolution: [
          'Do NOT reboot the remaining healthy nodes simultaneously; verify NTP sync and Data-network MTU/latency on `ND-NODE-2`.',
          'Restore `ND-NODE-2` quorum first (or execute documented single-node replace workflow if disk/etcd corrupted) before touching `ND-NODE-1`/`3`.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Sizing & Reachability Audit for ND-CLUSTER-01',
      objectives: ['Validate dual-subnet separation and Persistent IP sizing', 'Verify firewall port matrix between ND Data network and NX-OS mgmt0'],
      steps: [
        'Diagram `ND-CLUSTER-01` Management (`10.250.10.0/24`), Data (`10.250.20.0/24`), and Persistent IP (`10.250.30.10-19`) subnets with zero overlap.',
        'List all required firewall openings from ND Data/Persistent IPs to `FAB-ALPHA` switches (SSH 22, NXAPI 443, SNMP 161/162, DHCP/POAP 67/68, TFTP/HTTP/SCP for image/POAP, Syslog 514, gRPC telemetry).',
        'Trace what happens to `ND-CLUSTER-01` write API calls when 1 node fails vs when 2 nodes fail simultaneously.'
      ]
    },
    interviewQA: [
      { q: 'Why does a production Cisco Nexus Dashboard cluster require a minimum of three primary nodes instead of two?', a: 'B1-B2: Three nodes provide odd-numbered consensus quorum so one node can fail without split-brain. Senior Detail: ND relies on etcd and distributed Kubernetes state stores requiring `floor(N/2) + 1` nodes for write quorum. A 2-node cluster has quorum 2—meaning losing either node halts writes—whereas a 3-node cluster maintains quorum with 2 surviving nodes. Follow-up: What happens if two of three nodes fail? The remaining node loses write quorum and controller mutations pause until a second node recovers.', difficulty: 'Foundation' },
      { q: 'What is the functional difference between the ND Management network, Data network, and Persistent IP pool?', a: 'B1-B2: Management handles admin GUI/API access, Data handles cluster sync and switch communication, and Persistent IPs float across nodes for services. Senior Detail: Keeping admin traffic (`10.250.10.0/24`) separate from internal K8s East-West and southbound switch/telemetry traffic (`10.250.20.0/24`) prevents telemetry spikes from starving GUI access. Persistent IPs (`10.250.30.x`) anchor stateful endpoints such as POAP DHCP/HTTP servers and syslog receivers across pod restarts. Follow-up: Why must Management and Data subnets never overlap? Overlapping routes cause Linux `rp_filter` asymmetric packet drops.', difficulty: 'Intermediate' },
      { q: 'How do NX-OS DCN Essentials, Advantage, and Premier licenses constrain NDFC / ND automation features?', a: 'B1-B2: Basic fabric management works with Essentials, while EVPN Multi-Site and advanced assurance require higher tiers. Senior Detail: In Cisco DCN licensing, Essentials covers foundational NX-OS switching and basic VXLAN/fabric onboarding, Advantage unlocks full VXLAN BGP EVPN and Multi-Site/DCI orchestration across `MSD-EUROFORGE`, and Premier bundles deep Nexus Dashboard Insights/telemetry analytics. Mismatched CSSM entitlements trigger compliance warnings or restrict multi-site feature workflows. Follow-up: Should license reservations be verified before brownfield import? Yes, especially for Border Gateways entering an MSD.', difficulty: 'Senior' },
      { q: 'An architect proposes placing ND-NODE-1 in DC1 (FAB-ALPHA), ND-NODE-2 in DC2 (FAB-BETA), and ND-NODE-3 in DC3 (FAB-GAMMA) across a 35 ms WAN. What risks do you raise?', a: 'B1-B2: Stretching an etcd cluster across three WAN sites risks quorum instability and split-brain during link jitter. Senior Detail: Even when RTT is technically under Cisco maximum cluster thresholds, WAN packet loss, asymmetric firewall state, or DCI congestion spikes etcd leader elections and Data-network pod sync, potentially stalling deployments across all three fabrics simultaneously. Best practice is hosting the 3-node cluster within one low-latency metro site and using standby/backup or multi-cluster federation for geo-DR. Follow-up: How do you protect controller state across DCs safely? Export scheduled Unified Backups to a cross-site object/SCP store and maintain documented DR restore runbooks.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus Dashboard Deployment & Cluster Administration Guides', url: REFS.ndDocs },
      { label: 'Cisco NDFC Installation & Licensing Documentation', url: REFS.ndfcDocs }
    ]
  });

  // =========================================================================
  // 3. ms5d2c-ndfc-fabric-onboarding-msd
  // =========================================================================
  addTopic(cisco, CAT, SUB_NDFC, {
    id: 'ms5d2c-ndfc-fabric-onboarding-msd',
    title: 'Fabric Onboarding, Multi-Site Domain (MSD-EUROFORGE) & Child Fabric Hierarchy',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Structure parent-child fabric hierarchies in ND/NDFC using Multi-Site Domain MSD-EUROFORGE, coordinating global Site IDs, Loopback100 Anycast BGW VIPs, VNI/VLAN pools, and Inter-Site Network (ISN) External Fabrics.',
    tags: ['MSD-EUROFORGE', 'Multi-Site Domain', 'Easy_Fabric', 'External_Fabric', 'Child Fabric', 'Site ID'],
    overview: 'In ND/NDFC, large enterprises do not stretch a single giant IGP/EVPN domain across geographically separated data centers. Instead, engineers instantiate independent child **Data Center VXLAN EVPN** (`Easy_Fabric`) fabrics—`FAB-ALPHA` (ASN `65101`), `FAB-BETA` (ASN `65102`), and `FAB-GAMMA` (ASN `65103`)—and attach them as members under a parent **Multi-Site Domain (`MSD-EUROFORGE`)**. The MSD parent acts as the single authoritative policy broker for shared tenant VRFs, L2/L3 VNIs, Site IDs, and Border Gateway (`BGW`) EVPN peerings, while each child fabric retains independent underlay IGP, local route reflectors, and failure isolation.',
    keyConcepts: [
      { term: 'Parent MSD Fabric (`VXLAN_EVPN_MSD`) vs Child Fabrics', detail: 'In `MSD-EUROFORGE`, VRFs and Networks intended to span multiple sites are defined at the **MSD parent level** and selectively extended to child fabrics (`FAB-ALPHA`, `FAB-BETA`, `FAB-GAMMA`). Site-local VRFs/networks can remain inside a single child fabric without leaking to Border Gateways.' },
      { term: 'Authoritative Parameter Inheritance & Site ID Uniqueness', detail: 'Each child fabric requires a globally unique **Site ID** (e.g., `101`, `102`, `103`), distinct BGP ASN (`65101`, `65102`, `65103`), non-overlapping Underlay Loopback0 (`10.101.255.0/24`, `10.102.255.0/24`, `10.103.255.0/24`), and VTEP Loopback1 ranges. MSD automatically enforces Anycast BGW VIP (`Loopback100`) uniqueness per site.' },
      { term: 'External Fabric (`External_Fabric`) for the ISN Core', detail: 'The **Inter-Site Network (ISN)** routers connecting `FAB-ALPHA`, `FAB-BETA`, and `FAB-GAMMA` Border Gateways are commonly modeled in ND/NDFC as an `External_Fabric` (or monitored external devices) so NDFC can automate BGW-to-ISN eBGP underlay interfaces and track end-to-end multi-site health.' },
      { term: 'Direct-to-MSD vs Overlay-on-External DCI', detail: 'MSD supports **Direct** BGW-to-BGW peering or **Multi-Site over ISN** (`Multi-Site Overlay` eBGP between Loopback0/BGW VIPs over an L3 ISN carrying jumbo MTU >= 9216 for VXLAN-to-VXLAN re-encapsulation).' }
    ],
    architectureDetails: [
      {
        term: 'EuroForge Parent-Child MSD Hierarchy',
        title: 'EuroForge Parent-Child MSD Hierarchy',
        detail: 'MSD-EUROFORGE Hierarchy (`ND-CLUSTER-01`):\n```\n               [ MSD-EUROFORGE (Parent VXLAN_EVPN_MSD) ]\n          Shared Tenant VRFs, Extended L2/L3 VNIs, BGW Policy\n          /                      |                      \\\n         v                       v                       v\n  [FAB-ALPHA]               [FAB-BETA]              [FAB-GAMMA]\n  ASN: 65101 / Site: 101    ASN: 65102 / Site: 102  ASN: 65103 / Site: 103\n  Lo100 VIP: 10.101.254.254 Lo100 VIP: 10.102.254.254 Lo100 VIP: 10.103.254.254\n         \\                       |                       /\n          +--------> [ ISN-CORE (External_Fabric) ] <----+\n```'
      },
      {
        term: 'VRF/Network Ownership Rule in MSD',
        title: 'VRF/Network Ownership Rule in MSD',
        detail: 'Once a child fabric joins `MSD-EUROFORGE`, shared multi-site VRFs and Networks **must** be created and edited at the MSD parent level—never directly inside both `FAB-ALPHA` and `FAB-BETA` independently. Creating identically named VRFs locally in two child fabrics without MSD ownership causes L3VNI/Route-Target collisions and MSD import rejection.'
      },
      {
        term: 'Precondition & Risk Warning',
        title: 'Precondition & Risk Warning',
        detail: 'Never add a production child fabric to `MSD-EUROFORGE` if its local BGP ASN, Site ID, or Underlay/VTEP loopback pools overlap with an existing member fabric, or before verifying ISN jumbo MTU (`>= 9216` end-to-end) and Loopback0 reachability. Attaching an overlapping fabric triggers immediate MSD recalculation errors or duplicate Anycast BGW VIP routing.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Onboard one child fabric at a time (`FAB-ALPHA` first, validate `Recalculate` preview before `Deploy`), take an NDFC fabric config backup snapshot before attaching `FAB-BETA`, and if MSD policy push introduces unintended BGW peering changes, detach the newly added child fabric from `MSD-EUROFORGE` and restore its pre-MSD fabric backup or NX-OS `checkpoint`.'
      }
    ],
    cliConfigs: [
      {
        title: 'Verify MSD-Generated Multi-Site BGW Configuration on FAB-ALPHA-BGW1 (Simulated evidence)',
        label: 'Verify MSD-Generated Multi-Site BGW Configuration on FAB-ALPHA-BGW1 (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (`FAB-ALPHA-BGW1`) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Generated by ND/NDFC from MSD-EUROFORGE + FAB-ALPHA settings
evpn multisite border-gateway 101
  delay-restore time 300
!
interface loopback100
  description MSD-EUROFORGE-FAB-ALPHA-BGW-VIP
  ip address 10.101.254.254/32
!
interface nve1
  multisite border-gateway interface loopback100
!
show nve multisite dci-links
show nve multisite fabric-links`
      },
      {
        title: 'Verify Inter-Site EVPN L2VPN Multi-Site Peering Between FAB-ALPHA and FAB-BETA (Simulated evidence)',
        label: 'Verify Inter-Site EVPN L2VPN Multi-Site Peering Between FAB-ALPHA and FAB-BETA (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (`FAB-ALPHA-BGW1`) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show bgp l2vpn evpn summary | include 10.102|10.103
! Expected eBGP Multi-Site peers (AS 65102 FAB-BETA, AS 65103 FAB-GAMMA) Established:
! Neighbor        V    AS   MsgRcvd   MsgSent   TblVer  InQ OutQ Up/Down  State/PfxRcd
! 10.102.255.11   4 65102     18420     18391      912    0    0 14d06h   420
! 10.103.255.11   4 65103     14102     14088      912    0    0 14d06h   310`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `FAB-ALPHA-BGW1` shows `evpn multisite border-gateway 101` bound to `loopback100` (`10.101.254.254/32`), active `dci-links` and `fabric-links`, and `Established` `l2vpn evpn` eBGP sessions to `FAB-BETA` (`65102`) and `FAB-GAMMA` (`65103`).',
    comparisonTable: {
      title: 'EuroForge Multi-Fabric Hierarchy & Addressing Allocation',
      headers: ['Fabric Object', 'NDFC Template Type', 'BGP ASN / Site ID', 'Underlay Lo0 / BGW VIP Lo100'],
      rows: [
        ['`MSD-EUROFORGE`', 'VXLAN EVPN Multi-Site (`VXLAN_EVPN_MSD`)', 'Parent Broker (no local ASN)', 'Owns shared VRFs, VNIs, BGW policies'],
        ['`FAB-ALPHA`', 'Data Center VXLAN EVPN (`Easy_Fabric`)', 'ASN `65101` / Site `101`', '`10.101.255.0/24` / VIP `10.101.254.254`'],
        ['`FAB-BETA`', 'Data Center VXLAN EVPN (`Easy_Fabric`)', 'ASN `65102` / Site `102`', '`10.102.255.0/24` / VIP `10.102.254.254`'],
        ['`FAB-GAMMA`', 'Data Center VXLAN EVPN (`Easy_Fabric`)', 'ASN `65103` / Site `103`', '`10.103.255.0/24` / VIP `10.103.254.254`'],
        ['`ISN-CORE`', 'External Connectivity (`External_Fabric`)', 'ASN `65100` (ISN Core)', 'Carries BGW underlay & jumbo MTU >= 9216']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Child fabric attachment to MSD-EUROFORGE fails during MSD onboarding wizard',
        causes: [
          'The child fabric (`FAB-GAMMA`) has a duplicate Site ID or overlapping Underlay/VTEP IP pool already assigned to `FAB-BETA`.',
          'A VRF or Network with the same name/VNI already exists independently in two child fabrics with conflicting attributes.'
        ],
        resolution: [
          'Assign unique Site ID (`103`) and disjoint loopback/VTEP subnets before MSD association.',
          'Harmonize or remove conflicting local VRF definitions so `MSD-EUROFORGE` assumes single authoritative ownership.'
        ]
      },
      {
        symptom: 'BGW eBGP EVPN sessions between FAB-ALPHA and FAB-BETA establish, but inter-site VXLAN traffic drops large frames',
        causes: [
          'One hop inside `ISN-CORE` lacks jumbo MTU (`>= 9216`), silently dropping VXLAN-encapsulated 1500B+ frames with DF bit set.',
          '`nve1` on `FAB-ALPHA-BGW1` is missing `multisite border-gateway interface loopback100` or DCI tracking on uplinks.'
        ],
        resolution: [
          'Verify end-to-end ISN MTU with `ping <remote-bgw-lo0> df-bit packet-size 9000` and raise interface MTU across all ISN links.',
          'Run `Recalculate` on `MSD-EUROFORGE` and inspect `show nve multisite dci-links` / `fabric-links` for `Up` operational state.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Designing the MSD-EUROFORGE Fabric Hierarchy',
      objectives: ['Map parent MSD vs child fabric ownership boundaries', 'Verify BGW Site ID, Loopback100, and ISN link tracking states'],
      steps: [
        'Define `MSD-EUROFORGE` fabric settings and attach `FAB-ALPHA` (Site 101, AS 65101) and `FAB-BETA` (Site 102, AS 65102).',
        'Verify that creating a shared VRF `TENANT-PROD` at the `MSD-EUROFORGE` level propagates L3VNI policy cleanly to both child fabrics.',
        'Inspect `show nve multisite dci-links` and explain what happens if a BGW loses all `dci-links` while `delay-restore time 300` is configured.'
      ]
    },
    interviewQA: [
      { q: 'Why does NDFC use a parent MSD fabric above child Easy_Fabric instances instead of managing one giant cross-DC fabric?', a: 'B1-B2: A parent MSD isolates local IGP and route-reflector failure domains per site while centralizing multi-site VRF/VNI policy. Senior Detail: Each child fabric (`FAB-ALPHA`, `FAB-BETA`) runs its own underlay IGP, AS number, and local EVPN control plane so a routing flap in DC1 cannot destabilize DC2. The `MSD-EUROFORGE` parent coordinates only cross-site extensions, Site IDs, and BGW EVPN sessions. Follow-up: Where must shared multi-site VRFs be created? Always at the parent MSD level, never independently inside child fabrics.', difficulty: 'Foundation' },
      { q: 'What is the function of Loopback100 (Anycast BGW VIP) generated by NDFC on Border Gateways inside a child fabric?', a: 'B1-B2: Loopback100 is the shared multi-site VTEP IP advertised by all BGWs in a site so remote sites load-balance across them. Senior Detail: Remote BGWs in `FAB-BETA` encapsulate VXLAN frames toward `FAB-ALPHA` BGW VIP (`10.101.254.254/32`) rather than individual BGW Loopback1 IPs, enabling ECMP across `FAB-ALPHA-BGW1` and `BGW2` plus fast failover without re-learning host MACs. Follow-up: Why must every BGW in the same child fabric share the exact same Site ID? So BGP EVPN routes from both BGWs share identical site origin metadata and avoid inter-BGW loops.', difficulty: 'Intermediate' },
      { q: 'Why should the Inter-Site Network (ISN) connecting FAB-ALPHA, FAB-BETA, and FAB-GAMMA be represented as an External_Fabric in ND/NDFC?', a: 'B1-B2: Modeling the ISN as an External_Fabric lets NDFC manage or monitor BGW-to-core edge links and BGP peering cleanly. Senior Detail: ISN routers are often non-VXLAN WAN/core devices (ASR, Catalyst 8500, or Nexus 9000 L3 routers) outside VXLAN EVPN leaf-spine templates. An `External_Fabric` models external ASNs (`65100`), automates BGW `dci-tracking` eBGP underlay interfaces via fabric link policies, and gives operators end-to-end topology visibility. Follow-up: What happens if `dci-links` tracking is misclassified as `fabric-links`? BGW isolation/failover triggers incorrectly during DCI outages.', difficulty: 'Senior' },
      { q: 'A junior engineer manually creates VRF `CORP-APP` locally in FAB-ALPHA and again in FAB-BETA with different L3VNIs before attaching both to MSD-EUROFORGE. What breaks and how do you remediate?', a: 'B1-B2: Conflicting local VRF definitions cause MSD policy collisions and fail cross-site extension. Senior Detail: MSD requires consistent VRF/L3VNI intent managed from the parent domain (unless explicit VNI mapping/harmonization is engineered cleanly). Independent local VRFs cause deployment rejections or broken Route-Target import/export alignment across BGWs. Remediate by backing up configs, migrating the workload to an MSD-owned VRF (or aligning VRF/VNI attributes during controlled brownfield MSD adoption), and running `Recalculate` + preview before deploying. Follow-up: Which NDFC view shows whether an MSD VRF is deployed vs only defined? The MSD `VRFs` attachment/deployment status matrix per child fabric.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco NDFC VXLAN EVPN Multi-Site Configuration Guide', url: REFS.ndfcDocs },
      { label: 'Cisco Nexus 9000 VXLAN EVPN Multi-Site Architecture', url: REFS.nxVxlan104 }
    ]
  });

  // =========================================================================
  // 4. ms5d2c-ndfc-brownfield-vs-greenfield
  // =========================================================================
  addTopic(cisco, CAT, SUB_NDFC, {
    id: 'ms5d2c-ndfc-brownfield-vs-greenfield',
    title: 'Greenfield Provisioning vs Brownfield Discovery & Safe Seed-Switch Import Risks',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Contrast day-0 greenfield POAP automation against brownfield discovery of existing NX-OS fabrics, detailing seed-switch CDP/LLDP traversal, template-matching rules, and why premature Recalculate-and-Deploy can wipe non-templated CLI.',
    tags: ['Greenfield', 'Brownfield', 'POAP', 'Seed Switch', 'Discovery', 'Freeform'],
    overview: 'Onboarding switches into Nexus Dashboard / NDFC follows one of two fundamentally different paths: **Greenfield** provisioning (clean switches booted via POAP or minimal day-0 bootstrap where NDFC owns every line of configuration) versus **Brownfield** import (adopting an already-running production NX-OS fabric without disrupting live forwarding). Brownfield import is one of the highest-risk operations in controller engineering: if NDFC fabric settings do not match the running underlay/overlay (e.g., OSPF area, BGP ASN, NVE Loopback ID, Anycast Gateway MAC, or custom interface syntax), clicking **Deploy** before auditing **Pending Config** can strip unrecognized CLI or bounce BGP/NVE sessions.',
    keyConcepts: [
      { term: 'Greenfield Mode (`Deploy` & POAP Ownership)', detail: 'In Greenfield mode, switches start from `write erase` with a bootstrap `mgmt0` IP or full **POAP (Power-On Auto Provisioning)** DHCP/script workflow. NDFC generates 100% of underlay, overlay, VPC, and host-port policies cleanly from deterministic templates.' },
      { term: 'Seed-Switch CDP/LLDP Hop Discovery & Preserve-Config', detail: 'In Brownfield discovery, the operator provides a **Seed Switch** IP (e.g., `FAB-ALPHA-S1`), credentials, and max hop count (`Preserve Config = true`). NDFC traverses CDP/LLDP neighbors, imports switches into the fabric, and parses `show running-config` against fabric templates.' },
      { term: 'Intent Parsing vs Unmatched CLI -> Freeform Policies', detail: 'CLI stanzas that match NDFC templates (BGP, OSPF, VRF, Network, vPC) become structured intent objects. Unrecognized or non-standard stanzas (custom QoS, ACLs, legacy routing tweaks) are placed into switch-level or interface-level **Freeform** policies—or flagged for deletion if fabric settings conflict.' },
      { term: 'Never Blindly Click "Recalculate and Deploy" on Brownfield Import', detail: 'After brownfield discovery, switches commonly show `Out-of-Sync` or `Pending` solely because NDFC wants to normalize descriptions, SNMP traps, or minor defaults. Operators **must** inspect the line-by-line **Pending Config** / **Side-by-Side Diff** first before deploying a single line.' }
    ],
    architectureDetails: [
      {
        term: 'Greenfield vs Brownfield Import State Machine',
        title: 'Greenfield vs Brownfield Import State Machine',
        detail: 'Brownfield Safe Import Gate (`FAB-BETA` Adoption):\n```\n[1. Freeze CLI changes] -> [2. Match Fabric Settings to Running Config (ASN/OSPF/VTEP/GW-MAC)]\n   -> [3. Seed Discovery (Preserve Config = YES, Max Hops = 2)]\n   -> [4. Assign Switch Roles (Leaf/Spine/BGW)] -> [5. Recalculate Config ONLY (NO DEPLOY!)]\n   -> [6. Inspect Pending Diff / Negate "no ..." deletions via Freeform] -> [7. Staged Deploy]\n```'
      },
      {
        term: 'Critical Brownfield Matching Parameters',
        title: 'Critical Brownfield Matching Parameters',
        detail: 'Before importing `FAB-BETA`, operators must pre-align fabric template parameters to match running NX-OS values: Underlay protocol (`OSPF` vs `IS-IS`), Underlay area/process tag, BGP ASN (`65102`), Anycast Gateway MAC (`fabric forwarding anycast-gateway-mac`), VTEP `Loopback1` ID, `NVE` source interface, and `vPC` peer-link/keepalive VRFs. Mismatches cause NDFC to generate destructive `no ...` negations.'
      },
      {
        term: 'Precondition & Risk Warning',
        title: 'Precondition & Risk Warning',
        detail: 'Never import a live production fabric with `Preserve Config = false` (which erases switch configs) and never run `Deploy Config` immediately after seed discovery without reading every `no ...` line in `Pending Config`. A single mismatched Anycast Gateway MAC or Loopback ID causes NDFC to delete and recreate `interface nve1`, dropping all active VXLAN tunnels.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Before starting brownfield discovery on `FAB-BETA`, capture an NX-OS `checkpoint pre-ndfc-import` and external `show running-config` archive on every switch, freeze manual CLI edits, and import in **read/discover-only** mode (`Recalculate` without `Deploy`). If any deployment pushes an unwanted change, execute `rollback running-config checkpoint pre-ndfc-import` via OOB console/SSH and revert the NDFC policy.'
      }
    ],
    cliConfigs: [
      {
        title: 'Pre-Import Audit on Production Switch Before Brownfield Discovery (Simulated evidence)',
        label: 'Pre-Import Audit on Production Switch Before Brownfield Discovery (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (`FAB-BETA-L1`) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Capture baseline checkpoint & extract exact parameters required by NDFC Easy_Fabric wizard
checkpoint pre-ndfc-import
show running-config | include "anycast-gateway-mac|router bgp|router ospf|source-interface"
! Simulated critical values to match in NDFC Fabric Settings BEFORE discovery:
!   fabric forwarding anycast-gateway-mac 2020.0000.00aa
!   router bgp 65102
!   router ospf UNDERLAY
!   interface nve1 -> source-interface loopback1`
      },
      {
        title: 'Simulated Brownfield Pending-Config Diff Inspection Flagging Dangerous Negation (Simulated evidence)',
        label: 'Simulated Brownfield Pending-Config Diff Inspection Flagging Dangerous Negation (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) / NDFC 12.x / ND 4.1+ Pending Config Preview — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! STOP-THE-LINE example in NDFC Pending Config preview after mismatched brownfield import:
! Danger: Fabric Settings used default Anycast GW MAC 2020.0000.0001 instead of 2020.0000.00aa
  no fabric forwarding anycast-gateway-mac 2020.0000.00aa
  fabric forwarding anycast-gateway-mac 2020.0000.0001
! Action: DO NOT DEPLOY. Cancel deploy, update Fabric Settings -> Anycast GW MAC, re-run Recalculate.`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): Pre-import audit captures `checkpoint pre-ndfc-import` and exact Anycast GW MAC / BGP ASN / OSPF / NVE values, while inspecting the `Pending Config` preview catches destructive `no fabric forwarding anycast-gateway-mac` negations before any CLI is pushed to `FAB-BETA-L1`.',
    comparisonTable: {
      title: 'Greenfield POAP Provisioning vs Brownfield Seed-Switch Import',
      headers: ['Operational Aspect', 'Greenfield (POAP / Bootstrap)', 'Brownfield (Existing Production Fabric)'],
      rows: [
        ['Initial Switch State', '`write erase` / factory default', 'Live traffic, existing running-config'],
        ['Discovery Mechanism', 'POAP DHCP + bootstrap script -> ND Persistent IP', 'Seed switch IP + CDP/LLDP hop traversal (`Preserve Config=true`)'],
        ['Parameter Alignment', 'NDFC dictates IP pools, ASNs, MACs from day 0', 'Operator must match NDFC Fabric Settings to live switch values'],
        ['Unrecognized CLI Handling', 'None (100% template-born)', 'Captured as Freeform or flagged for deletion (`no ...`)'],
        ['Primary Outage Risk', 'POAP DHCP/image reachability failure', 'Premature `Deploy` negating live BGP, NVE, or GW MAC']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Seed-switch discovery imports Spine-1 and Spine-2 but misses half of the Leaf switches in FAB-BETA',
        causes: [
          '`Max Hops` in discovery settings was set to `0` or `1`, or CDP/LLDP is disabled on Spine-to-Leaf P2P interfaces.',
          'Some leaf `mgmt0` IPs are unreachable from ND Data network (`10.250.20.0/24`) or use non-matching SNMP/SSH credentials.'
        ],
        resolution: [
          'Verify `feature lldp` / `cdp enable` across Spine-Leaf links and increase `Max Hops` to `2` during discovery.',
          'Confirm every leaf `mgmt0` is reachable from `ND-CLUSTER-01` Data IPs with identical SSH/NXAPI credentials.'
        ]
      },
      {
        symptom: 'After brownfield discovery and Recalculate, 18 leaf switches show Pending Config deleting custom QoS/COPP stanzas',
        causes: [
          'Custom CoPP/QoS CLI did not map to a built-in NDFC template and brownfield import did not wrap it into a Freeform policy.',
          'Fabric-level default `CoPP` or `PM` settings differ from the switches existing configuration.'
        ],
        resolution: [
          'Do NOT click Deploy; extract the flagged custom stanzas and attach them via NDFC `switch_freeform` or custom policy template.',
          'Re-run `Recalculate` (without Deploy) until `Pending Config` shows zero unintended `no ...` removals.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Safe Brownfield Discovery Checklist for FAB-BETA',
      objectives: ['Extract mandatory fabric-matching parameters before seed discovery', 'Demonstrate safe Recalculate-only diff triage'],
      steps: [
        'Run the pre-import audit commands on simulated `FAB-BETA-L1` to extract Anycast GW MAC, BGP ASN, OSPF tag, and NVE source interface.',
        'Walk through seed discovery with `Preserve Config = true`, assign Spine/Leaf/BGW roles, and run `Recalculate` ONLY.',
        'Identify a dangerous `no ...` line in the simulated `Pending Config` preview and resolve it by correcting Fabric Settings rather than deploying.'
      ]
    },
    interviewQA: [
      { q: 'What is the fundamental difference between Greenfield POAP onboarding and Brownfield discovery in Nexus Dashboard / NDFC?', a: 'B1-B2: Greenfield builds clean factory switches from templates, while Brownfield imports already-running production switches while preserving their configs. Senior Detail: Greenfield uses POAP DHCP/boot scripts to push a clean baseline (`Easy_Fabric`), whereas Brownfield connects to a seed switch, traverses CDP/LLDP neighbors with `Preserve Config = true`, and reverse-parses running CLI into NDFC intent and Freeform policies. Follow-up: Which path carries higher live-outage risk? Brownfield, if Fabric Settings fail to match live running parameters before Deploy.', difficulty: 'Foundation' },
      { q: 'Why must you NEVER click "Recalculate and Deploy" blindly right after importing a brownfield fabric?', a: 'B1-B2: NDFC may generate `no` commands that delete live BGP, NVE, or Anycast Gateway settings if fabric templates do not match the running config. Senior Detail: Before deployment, NDFC reconciles intended template output against parsed running configuration. Any mismatch in Anycast Gateway MAC, OSPF area, NVE source interface, or unparsed QoS/ACL lines turns into destructive `no ...` removals inside `Pending Config`. Operators must inspect the line-by-line diff first. Follow-up: How do you preserve legitimate non-templated CLI in NDFC? Wrap it in switch or interface Freeform policies.', difficulty: 'Intermediate' },
      { q: 'During brownfield discovery of FAB-BETA, NDFC discovers Spine-1 via its mgmt0 IP but fails to onboard Leaf-1 through Leaf-8. What three checks isolate the cause?', a: 'B1-B2: Check neighbor discovery protocols (CDP/LLDP), hop count, and ND reachability to each leaf mgmt0 IP. Senior Detail: Verify (1) CDP or LLDP is enabled on Spine-Leaf P2P uplinks and discovery `Max Hops >= 2`, (2) ND Data/Management IPs can reach every leaf `mgmt0` over SSH/NXAPI (`TCP 22/443`), and (3) credentials/SNMP match across all switches rather than only the seed switch. Follow-up: What if leaves have no `mgmt0` connectivity and only in-band reachability? Configure discovery via in-band management interface/VRF once L3 reachability to ND exists.', difficulty: 'Senior' },
      { q: 'Your team must onboard a 40-leaf brownfield EVPN fabric with minimal disruption tolerance (recognizing NDFC discovery carries no guarantee of zero packet loss). Describe the staged governance workflow from discovery to In-Sync.', a: 'B1-B2: Freeze CLI changes, snapshot switches, align fabric template parameters, discover with Preserve Config, audit Pending diffs, and deploy per-switch in maintenance windows. Senior Detail: (1) Place a manual CLI freeze and capture NX-OS `checkpoint` snapshots on all 40 switches; (2) audit live running-config to pre-populate exact ASN, OSPF/IS-IS, Loopback IDs, and Anycast GW MAC in NDFC Fabric Settings; (3) discover with `Preserve Config=true` and assign roles; (4) run `Recalculate` (never Deploy) and resolve all `no ...` diffs via settings alignment or Freeform policies; (5) deploy first on a non-critical test pair and verify BGP/NVE stability before batching the rest. Follow-up: How do you roll back if a single leaf loses NXAPI or forwarding? Trigger `rollback running-config checkpoint` over OOB console/SSH.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco NDFC LAN Fabric Discovery & Brownfield Import Guide', url: REFS.ndfcDocs },
      { label: 'Cisco Nexus 9000 NX-OS POAP Fundamentals Guide 10.4(x)', url: REFS.nxPoap104 }
    ]
  });

  // =========================================================================
  // 5. ms5d2c-ndfc-inventory-roles-policies
  // =========================================================================
  addTopic(cisco, CAT, SUB_NDFC, {
    id: 'ms5d2c-ndfc-inventory-roles-policies',
    title: 'Inventory Lifecycle, Switch Roles (Leaf/Spine/Border Gateway), Fabric Settings & Policy Objects',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Examine how switch roles dictate template selection and BGP/IGP personas in NDFC, manage fabric-wide settings vs per-switch policy objects, and control inventory state transitions without unintended role-change reprovisioning.',
    tags: ['Switch Roles', 'Leaf', 'Spine', 'Border Gateway', 'Policy Objects', 'Inventory'],
    overview: 'In Nexus Dashboard / NDFC, a switch’s **Role** is not merely a UI label—it is the primary selector that determines which NX-OS template bundle NDFC instantiates during **Recalculate**. Assigning **Leaf**, **Spine**, **Border**, **Border Spine**, or **Border Gateway (`BGW`)** automatically governs whether the node acts as an EVPN Route Reflector, instantiates `interface nve1` and Anycast Gateways, allocates `Loopback100`, or receives eBGP Multi-Site peering. Around those roles, NDFC layers **Fabric Settings** (global defaults), **Links** (P2P/vPC/DCI policy attachments), and **Policy Objects** (PTP, CoPP, SNMP, syslog, Freeform), forming a deterministic inheritance hierarchy.',
    keyConcepts: [
      { term: 'Switch Roles as Template Persona Selectors', detail: 'Setting a switch to **Spine** triggers Route Reflector (`route-reflector-client`) templates and disables VTEP `nve1`/Anycast GW rendering; **Leaf** enables `nve1`, `Loopback1`, and VRF/Network attachments; **Border Gateway** adds `evpn multisite border-gateway` and `Loopback100` DCI tracking.' },
      { term: 'Border vs Border Gateway vs Border Spine', detail: 'A **Border** (`Border Leaf`) terminates external L3Out/VRF-lite peerings inside a single fabric; a **Border Gateway (`BGW`)** terminates VXLAN EVPN Multi-Site DCI tunnels across `MSD-EUROFORGE`; a **Border Spine** combines Spine RR + Border roles in compact 2-tier topologies.' },
      { term: 'Fabric Settings vs Policy Objects Hierarchy', detail: 'Fabric Settings define global parameters (Underlay IGP, BGP ASN, VNI/VLAN pools, BFD, vPC domains), whereas **Policy Objects** (`Policies` tab) bind reusable templates to specific switches or interfaces—allowing targeted exceptions (e.g., custom BGP timers on `FAB-ALPHA-BGW1`) without breaking fabric uniformity.' },
      { term: 'Inventory Lifecycle States (Managed vs Monitor vs Maintenance)', detail: 'Switches transition through **Discovered -> Managed** (full config push), **Monitor** (read-only telemetry/inventory without config writes), or **Maintenance Mode** (GIR / Graceful Insertion and Removal isolating BGP/OSPF cost before hardware service).' }
    ],
    architectureDetails: [
      {
        term: 'NDFC Role-to-Feature Instantiation Matrix',
        title: 'NDFC Role-to-Feature Instantiation Matrix',
        detail: 'EuroForge (`FAB-ALPHA`) Role Topology:\n```\n  [Spine-1 / Spine-2] (Role: Spine) -> OSPF P2P + iBGP EVPN Route Reflector (No NVE1)\n         |         |\n  +------+---------+------+\n  |                       |\n[Leaf-1 / Leaf-2]      [BGW-1 / BGW-2]\n(Role: Leaf)           (Role: Border Gateway)\n- NVE1 (Lo1 VTEP)      - NVE1 (Lo1 VTEP) + Multi-Site Lo100 VIP\n- Anycast SVI + vPC    - eBGP EVPN DCI + dci/fabric-link tracking\n```'
      },
      {
        term: 'Policy Priority & Conflict Resolution',
        title: 'Policy Priority & Conflict Resolution',
        detail: 'Each Policy Object carries a **Priority** (integer) and unique template signature. When NDFC generates switch intent, lower-priority policy blocks render earlier and higher-priority/manual overrides or duplicate interface policies trigger validation errors unless reconciled. Never attach conflicting interface templates to the same port.'
      },
      {
        term: 'Precondition & Risk Warning',
        title: 'Precondition & Risk Warning',
        detail: 'Never change an already-deployed switch’s role in production (for example, changing a live `Border` to `Border Gateway` or `Leaf` to `Spine`) without running a `Recalculate` preview first. Role transitions rewrite core BGP Route Reflector, `nve1`, and `evpn multisite` stanzas in one push, which can tear down all overlay sessions on that switch.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Place a target switch into **Maintenance Mode** (`System Mode: Maintenance` via NDFC GIR workflow) so BGP `graceful-shutdown` / OSPF `max-metric` drains traffic gracefully before modifying roles or core Policy Objects. Keep an NX-OS `checkpoint` and switch role note; revert by restoring original role/Policy Object and executing `Recalculate & Deploy`, or rolling back the NX-OS checkpoint if control-plane reachability drops.'
      }
    ],
    cliConfigs: [
      {
        title: 'Compare Spine (RR) vs Leaf (VTEP) Generated Intent Stanzas in FAB-ALPHA (Simulated evidence)',
        label: 'Compare Spine (RR) vs Leaf (VTEP) Generated Intent Stanzas in FAB-ALPHA (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (`FAB-ALPHA-S1` vs `FAB-ALPHA-L1`) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! === FAB-ALPHA-S1 (NDFC Role: Spine) ===
router bgp 65101
  template peer EVPN-LEAF-RR
    remote-as 65101
    update-source loopback0
    address-family l2vpn evpn
      send-community
      send-community extended
      route-reflector-client
! Notice: NO interface nve1, NO Loopback1 VTEP on Spine!

! === FAB-ALPHA-L1 (NDFC Role: Leaf) ===
interface nve1
  no shutdown
  host-reachability protocol bgp
  source-interface loopback1`
      },
      {
        title: 'Verify Maintenance Mode (GIR) Drain State Before Policy Modification on FAB-ALPHA-L2 (Simulated evidence)',
        label: 'Verify Maintenance Mode (GIR) Drain State Before Policy Modification on FAB-ALPHA-L2 (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (`FAB-ALPHA-L2`) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show system mode
! Simulated output during NDFC Maintenance Mode:
! System Mode: Maintenance (Graceful Insertion and Removal active)
show bgp l2vpn evpn summary | include graceful
show ip ospf | include "Max-Metric"`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `FAB-ALPHA-S1` (`Spine`) renders `route-reflector-client` without `nve1`, `FAB-ALPHA-L1` (`Leaf`) renders `interface nve1` bound to `loopback1`, and `FAB-ALPHA-L2` confirms `System Mode: Maintenance` before disruptive policy changes.',
    comparisonTable: {
      title: 'NDFC Switch Roles & Generated Control/Data-Plane Responsibilities',
      headers: ['NDFC Switch Role', 'Underlay & BGP RR Role', 'Overlay VTEP (`nve1`)', 'Multi-Site / External Peering'],
      rows: [
        ['`Spine`', 'Underlay P2P + EVPN Route Reflector', 'Disabled (no VTEP / no SVIs)', 'None (unless `Border Spine`)'],
        ['`Leaf`', 'Underlay P2P + RR client', 'Active (`Loopback1` + Anycast SVI)', 'Host/server edge + vPC'],
        ['`Border`', 'Underlay + RR client', 'Active (`Loopback1`)', 'Local L3Out / VRF-lite external peering'],
        ['`Border Gateway (BGW)`', 'Underlay + RR client', 'Active (`Loopback1` + `Loopback100` VIP)', 'eBGP EVPN Multi-Site DCI across `MSD-EUROFORGE`'],
        ['`Monitor` (Inventory Mode)', 'Read-only discovery/telemetry', 'Unchanged by NDFC', 'No automated config deployment']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Newly onboarded FAB-GAMMA-S1 refuses to establish EVPN RR sessions with FAB-GAMMA-L1 after Recalculate',
        causes: [
          'Switch role on `FAB-GAMMA-S1` was left as default `Leaf` instead of `Spine` prior to config generation.',
          'Underlay Loopback0 reachability or Fabric Setting `Route Reflector` count mismatch prevented RR template instantiation.'
        ],
        resolution: [
          'Change `FAB-GAMMA-S1` role to `Spine` in Fabric Inventory, inspect `Recalculate` preview for `route-reflector-client`, and deploy.',
          'Verify `show bgp l2vpn evpn summary` on `FAB-GAMMA-S1` shows all leaves as RR clients.'
        ]
      },
      {
        symptom: 'Deploying a custom BGP Policy Object on FAB-ALPHA-BGW1 fails NDFC config-preview validation',
        causes: [
          'An older conflicting policy object with identical entity name (`router bgp` neighbor stanza) already exists on `FAB-ALPHA-BGW1`.',
          'Template input variables reference an interface or VRF not yet created in the fabric database.'
        ],
        resolution: [
          'Search `Policies` filtered by `FAB-ALPHA-BGW1` for duplicate template/entity keys and delete or merge the superseded policy object.',
          'Re-run `Recalculate` to confirm clean non-conflicting CLI synthesis before deployment.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Role Assignment & GIR Maintenance Workflow on FAB-ALPHA',
      objectives: ['Differentiate generated CLI across Spine, Leaf, and BGW roles', 'Demonstrate safe Monitor-only vs Maintenance Mode transitions'],
      steps: [
        'Inspect the template differences generated by NDFC when a Nexus 9300/9500 is classified as `Spine` vs `Leaf` vs `Border Gateway`.',
        'Identify when to place a switch in `Monitor` mode (e.g., shared core router during partial adoption) vs `Managed` mode.',
        'Trace the GIR `Maintenance` state transitions (`Normal -> Maintenance -> Normal`) before replacing a fabric line card or modifying BGW policies.'
      ]
    },
    interviewQA: [
      { q: 'Why does changing a switch role from Leaf to Spine in NDFC rewrite its configuration so drastically?', a: 'B1-B2: The switch role selects which NDFC template bundle builds the device configuration. Senior Detail: Setting a switch to `Spine` instructs NDFC to configure iBGP `route-reflector-client` templates and remove `nve1` VTEP/Anycast gateway constructs, whereas `Leaf` instantiates `nve1`, `Loopback1`, and VRF/Network attachments. Follow-up: What must you always do after changing a switch role? Run `Recalculate` and review `Pending Config` before ever clicking `Deploy`.', difficulty: 'Foundation' },
      { q: 'When would you intentionally set a discovered switch to Monitor mode instead of Managed mode in ND/NDFC?', a: 'B1-B2: Monitor mode lets ND collect inventory, topology, and compliance visibility without pushing CLI changes to the device. Senior Detail: Use `Monitor` mode for legacy core routers, third-party-adjacent Nexus switches, or phased brownfield migrations where an operations team is not yet ready for controller write ownership. Follow-up: Can a `Monitor`-mode switch still show up in `ISN-CORE` topology maps? Yes, for visibility and neighbor correlation without automated writes.', difficulty: 'Intermediate' },
      { q: 'How do Policy Objects and Priorities resolve conflicts when both Fabric Settings and per-switch policies target the same switch?', a: 'B1-B2: Fabric Settings generate baseline intent, while Policy Objects add or customize per-switch/per-interface stanzas ordered by priority. Senior Detail: NDFC maintains a policy table per switch/interface where built-in fabric templates and user-attached Policy Objects each have template names, entity keys, and priority weights. Conflicting policies targeting the exact same entity fail generation or require removing the overlapping policy object before `Recalculate`. Follow-up: What policy type handles non-templated custom CLI? `switch_freeform` or `interface_freeform`.', difficulty: 'Senior' },
      { q: 'Explain how NDFC Maintenance Mode (GIR) reduces traffic loss compared to simply shutting down uplinks before a switch policy refactor.', a: 'B1-B2: Maintenance Mode gracefully drains routing protocols via BGP graceful-shutdown and OSPF max-metric before interfaces go down. Senior Detail: Abruptly shutting links forces remote peers to wait for BFD/IGP/BGP hold timers or causes micro-loops during in-flight ECMP re-hashing. NDFC Maintenance Mode (`system mode maintenance`) injects high OSPF cost (`max-metric`) and BGP `graceful-shutdown` community first so remote Spines/Leaves shift traffic cleanly before the switch isolates. Follow-up: What prerequisite must exist on peer switches for `graceful-shutdown` to drain BGP cleanly? Peers must honor the well-known `GRACEFUL_SHUTDOWN` (`65535:0`) community or OSPF max-metric.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco NDFC Switch Roles, Policies & GIR Maintenance Guide', url: REFS.ndfcDocs },
      { label: 'Cisco Nexus Dashboard Fabric Controller Overview', url: REFS.ndfcPortal }
    ]
  });

  // =========================================================================
  // 6. ms5d2c-ndfc-vrf-network-attachments
  // =========================================================================
  addTopic(cisco, CAT, SUB_NDFC, {
    id: 'ms5d2c-ndfc-vrf-network-attachments',
    title: 'Tenant VRF & Network Definitions, Freeform Policies, Profiles & Interface Attachments',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Master top-down multi-tenant provisioning in ND/NDFC: decoupling logical VRF/L3VNI and Network/L2VNI definitions from leaf-switch attachments, port-level VLAN trunk bindings, and controlled Freeform escape hatches.',
    tags: ['Top-Down', 'VRF', 'Network', 'L2VNI', 'L3VNI', 'Attachments', 'Freeform'],
    overview: 'NDFC uses a **top-down intent model** that cleanly separates **what** a tenant service is from **where** it is instantiated. Engineers first define a logical **VRF** (e.g., `EURO-PROD`, L3VNI `50001`) and child **Networks** (e.g., `NET-APP-110`, L2VNI `30110`, VLAN `110`, Anycast Gateway `10.110.0.1/24`) inside `MSD-EUROFORGE` or a child fabric. Nothing touches any switch until those objects are **Attached** to specific Leaf/BGW switches and host-facing interfaces (`Ethernet1/1-20` or `port-channel10`). This lazy-instantiation model conserves hardware TCAM/MAC/VLAN scale by deploying VRFs and VNIs only onto leaves that actually host attached workloads.',
    keyConcepts: [
      { term: 'Logical Definition vs Switch/Interface Attachment', detail: 'Creating a VRF or Network in NDFC only writes intent to the controller database. Switch CLI (`vrf context`, `vlan`, `vn-segment`, `interface Vlan`, `member vni`) is generated **only** on switches where the Network/VRF is explicitly **Attached** (or inherited via VRF-attach-on-Network).' },
      { term: 'VRF Extension & Network Profiles', detail: 'VRF templates configure RD/RT (`auto`), L3VNI VLAN/SVI (`vlan 2001`), and BGP EVPN VRF context; Network templates configure L2VNI, Anycast Gateway (`fabric forwarding mode anycast-gateway`), and DHCP relay/suppress-ARP. Optional VRF/Network **Extension Templates** inject custom OSPF/BGP/PBR per attachment.' },
      { term: 'Port-Level Attachment vs Orphan/vPC Interfaces', detail: 'Attaching a Network to `FAB-ALPHA-L1` interface `Ethernet1/10` automatically appends `switchport trunk allowed vlan add 110` (or access VLAN). For vPC-paired leaves, NDFC coordinates symmetric deployment across both vPC peers to avoid Type-1 consistency drops.' },
      { term: 'Freeform Policies (`switch_freeform` / `interface_freeform`)', detail: 'When an enterprise requires NX-OS knobs outside standard templates (e.g., custom `storm-control`, `netflow`, or specialized `ip verify source`), **Freeform** fields embed verbatim CLI into NDFC intent so `Configuration Compliance` treats those lines as intended rather than drift.' }
    ],
    architectureDetails: [
      {
        term: 'Top-Down Attachment & TCAM Conservation Flow',
        title: 'Top-Down Attachment & TCAM Conservation Flow',
        detail: 'EuroForge Top-Down Model (`MSD-EUROFORGE` -> `FAB-ALPHA`):\n```\n[1. Define VRF: EURO-PROD (L3VNI 50001)]\n       |\n       +--> [2. Define Network: NET-APP-110 (L2VNI 30110, VLAN 110, 10.110.0.1/24)]\n                 |\n                 +--> Attach to FAB-ALPHA-L1 + L2 (Eth1/10, Po11) -> CLI Generated\n                 +--> NOT attached to FAB-ALPHA-L3               -> Zero VLAN/VNI TCAM used!\n```'
      },
      {
        term: 'Multi-Site Border Gateway Automatic Extension',
        title: 'Multi-Site Border Gateway Automatic Extension',
        detail: 'When a Network or VRF defined in `MSD-EUROFORGE` is attached to at least one leaf in `FAB-ALPHA` and one leaf in `FAB-BETA`, NDFC automatically marks the corresponding child-fabric **Border Gateways** for extension (`multisite ingress-replication` / L3VNI transit), preventing manual BGW-by-BGW VNI omissions.'
      },
      {
        term: 'Precondition & Risk Warning',
        title: 'Precondition & Risk Warning',
        detail: 'Never detach a live VRF or Network from a Leaf switch—or delete a Freeform stanza—without verifying zero active hosts/routes remain on that switch’s interfaces. Detaching a Network triggers NDFC to remove `interface Vlan<id>`, `vn-segment`, and `switchport trunk allowed vlan` simultaneously, immediately dropping active tenant traffic.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Before detaching or modifying shared `EURO-PROD` VRF/Network parameters across `MSD-EUROFORGE`, attach new test VLANs on a single non-production leaf first and inspect `Pending Config`. If a bulk attachment update causes unintended port-channel trunk rewrites, re-attach the original Network/port mapping in NDFC and deploy, or apply the pre-change NX-OS `checkpoint` while updating NDFC intent to match.'
      },
        { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Rollback: detach the staged network/VRF association in NDFC Preview first, or revert individual leaf NVE/VLAN changes via `rollback running-config checkpoint` if partial deployment breaks forwarding.' }
      ],
    cliConfigs: [
      {
        title: 'Inspect Top-Down Generated VRF, L2VNI Network & Interface Attachment CLI (Simulated evidence)',
        label: 'Inspect Top-Down Generated VRF, L2VNI Network & Interface Attachment CLI (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (`FAB-ALPHA-L1`) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Generated by NDFC Top-Down Attachment (VRF EURO-PROD + Network NET-APP-110)
vlan 110
  name NET-APP-110
  vn-segment 30110
vrf context EURO-PROD
  vni 50001
  rd auto
  address-family ipv4 unicast
    route-target both auto
    route-target both auto evpn
interface Vlan110
  vrf member EURO-PROD
  ip address 10.110.0.1/24
  fabric forwarding mode anycast-gateway
interface nve1
  member vni 30110
    suppress-arp
    ingress-replication protocol bgp
  member vni 50001 associate-vrf
interface Ethernet1/10
  switchport trunk allowed vlan add 110`
      },
      {
        title: 'Illustrative Top-Down Network Attachment Payload via NDFC REST Family (Simulated evidence)',
        label: 'Illustrative Top-Down Network Attachment Payload via NDFC REST Family (Simulated evidence)',
        platform: 'Cisco NDFC 12.x / ND 4.1+ REST API (Illustrative / release-dependent) — Simulated evidence',
        code: `# (Simulated evidence) Device tested: 0
# Verified path family: /appcenter/cisco/ndfc/api/v1/lan-fabric/rest/top-down/fabrics/{fabric}/networks/attachments
curl -sk -X POST -H "Authorization: Bearer <ND_TOKEN>" -H "Content-Type: application/json" \\
  "https://10.250.10.10/appcenter/cisco/ndfc/api/v1/lan-fabric/rest/top-down/fabrics/FAB-ALPHA/networks/attachments" \\
  -d '[{"networkName":"NET-APP-110","lanAttachList":[{"fabric":"FAB-ALPHA","networkName":"NET-APP-110","serialNumber":"FDO000001L1","vlan":110,"switchPorts":"Ethernet1/10","deployment":true}]}]'`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): NDFC renders `vlan 110` (`vn-segment 30110`), `vrf context EURO-PROD` (`vni 50001`), Anycast Gateway `Vlan110`, `nve1` VNI bindings, and `Ethernet1/10` trunk update only on attached leaf `FAB-ALPHA-L1`.',
    comparisonTable: {
      title: 'NDFC Top-Down Provisioning Constructs & Responsibilities',
      headers: ['Construct', 'Scope', 'Hardware / CLI Generated', 'Primary Guardrail'],
      rows: [
        ['VRF Definition (`EURO-PROD`)', 'MSD or Child Fabric', '`vrf context`, L3VNI VLAN/SVI, BGP VRF', 'Unique VRF name & L3VNI across MSD'],
        ['Network Definition (`NET-APP-110`)', 'MSD or Child Fabric', 'L2VNI `vn-segment`, Anycast SVI, `nve1` L2VNI', 'Non-overlapping VLAN/IP gateway per VRF'],
        ['Switch/Port Attachment', 'Selected Leaf/BGW + ports', 'Applies VRF/Network CLI + `allowed vlan`', 'Leaves without workloads remain untouched'],
        ['Freeform Policy (`switch`/`int`)', 'Single switch or port', 'Verbatim custom CLI tracked by compliance', 'Avoid duplicating NDFC-managed BGP/NVE lines'],
        ['VRF/Network Extension Profile', 'Per-attachment hook', 'Custom OSPF/BGP/PBR per leaf/border', 'Test template syntax before MSD rollout']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Network NET-APP-110 is defined in MSD-EUROFORGE and deployed, but hosts on FAB-ALPHA-L1 Eth1/10 cannot reach their Anycast Gateway',
        causes: [
          'Network was attached to `FAB-ALPHA-L1` switch without selecting `Ethernet1/10` in the `Switch Ports` attachment field.',
          'Parent VRF `EURO-PROD` had `Deploy` skipped or `Ethernet1/10` has a conflicting manual `interface_freeform` trunk overwrite (`switchport trunk allowed vlan 100` without `add`).'
        ],
        resolution: [
          'Edit Network attachment on `FAB-ALPHA-L1`, explicitly bind `Ethernet1/10`, and inspect `Pending Config` for `switchport trunk allowed vlan add 110`.',
          'Audit interface policies for non-additive `switchport trunk allowed vlan` overrides inside Freeform blocks.'
        ]
      },
      {
        symptom: 'Symmetric vPC leaf pair FAB-ALPHA-L1/L2 shows vPC Type-1 VLAN suspension on VLAN 110 after partial Network attach',
        causes: [
          'Network `NET-APP-110` was attached only to `FAB-ALPHA-L1` instead of both vPC peer leaves, causing asymmetric VLAN/VNI existence across the vPC peer-link.'
        ],
        resolution: [
          'Attach `NET-APP-110` symmetrically to both `FAB-ALPHA-L1` and `FAB-ALPHA-L2` (and matching vPC port-channel members) and deploy.',
          'Confirm `show vpc consistency-parameters global` and `vlan 110` state `up` on both peers.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Top-Down Tenant Onboarding in MSD-EUROFORGE',
      objectives: ['Create VRF EURO-PROD and Network NET-APP-110 without touching unattached leaves', 'Verify symmetric vPC port attachment and Freeform coexistence'],
      steps: [
        'Define `EURO-PROD` (L3VNI `50001`) and `NET-APP-110` (L2VNI `30110`, VLAN `110`) in `MSD-EUROFORGE` and observe zero switch configs generated prior to attachment.',
        'Attach `NET-APP-110` to `FAB-ALPHA-L1`/`L2` vPC `port-channel11` and verify `Pending Config` creates `Vlan110`, `nve1` VNI `30110`, and `vrf EURO-PROD` on both leaves only.',
        'Add an `interface_freeform` `storm-control broadcast level 5.00` policy to `Ethernet1/10` and verify compliance stays `In-Sync`.'
      ]
    },
    interviewQA: [
      { q: 'Why does NDFC separate VRF/Network creation from Switch/Interface attachment instead of pushing every VLAN to every leaf?', a: 'B1-B2: Lazy attachment deploys VLANs and VNIs only on leaves that host workloads, conserving switch TCAM and control-plane scale. Senior Detail: Defining 2,000 networks globally does not consume hardware VLAN, SVI, or VNI table entries on leaves until an attachment binds a network to a specific leaf and port. This preserves ASIC scale and limits BUM/EVPN flooding scope. Follow-up: What automatically triggers when you attach a Network without first attaching its parent VRF? NDFC automatically includes the parent VRF attachment on that leaf.', difficulty: 'Foundation' },
      { q: 'What is the purpose of Freeform policies (`switch_freeform` and `interface_freeform`) in NDFC, and what anti-pattern should you avoid?', a: 'B1-B2: Freeform stores custom CLI not covered by NDFC GUI fields so compliance keeps it intact; avoid putting NDFC-owned commands inside Freeform. Senior Detail: Freeform injects verbatim NX-OS lines (such as custom QoS, NetFlow, or storm-control) into the controller’s **Intended Config** so Compliance stops flagging them as drift. Putting BGP EVPN neighbors or `vn-segment` definitions inside Freeform creates shadow intent that conflicts with top-down templates. Follow-up: What happens if a Freeform trunk command omits the `add` keyword? It overwrites NDFC-managed VLANs on that port and triggers constant Out-of-Sync churn.', difficulty: 'Intermediate' },
      { q: 'How does NDFC handle vPC pair attachments when you deploy a Network onto a dual-homed server port-channel?', a: 'B1-B2: NDFC must attach the Network and VLAN to both vPC peer switches so vPC consistency checks pass. Senior Detail: When leaves are paired in a vPC domain inside `Easy_Fabric`, NDFC displays the paired leaves together in the attachment table and coordinates pushing `vlan`, `vn-segment`, `interface Vlan`, and `port-channel` trunk membership to both switches. Attaching to only one peer causes vPC Type-1 inconsistency and suspends the VLAN on the orphan side. Follow-up: Where should anycast gateway `suppress-arp` remain enabled? Identically on both vPC VTEPs.', difficulty: 'Senior' },
      { q: 'An engineer attaches Network NET-APP-110 in MSD-EUROFORGE to one leaf in FAB-ALPHA and one leaf in FAB-BETA. How does NDFC automate the Border Gateways without manual BGW attachments?', a: 'B1-B2: MSD tracks which child fabrics have active attachments for a Network/VRF and automatically provisions the BGWs in those fabrics. Senior Detail: When `MSD-EUROFORGE` detects active attachments for `NET-APP-110` in >=2 child fabrics (or an explicit BGW extension policy), it programs the child-fabric BGWs (`FAB-ALPHA-BGW1/2`, `FAB-BETA-BGW1/2`) with the L2VNI/L3VNI and `multisite ingress-replication` stanzas during MSD `Recalculate & Deploy`. If the Network is attached only in `FAB-ALPHA`, BGWs in `FAB-BETA` stay clean. Follow-up: What check verifies BGW extension actually landed? Inspect `show nve vni` on both sites BGWs for `MS-IR` / active state.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco NDFC Top-Down VRF & Network Provisioning Guide', url: REFS.ndfcDocs },
      { label: 'Cisco Nexus Dashboard API Reference (DevNet)', url: REFS.ndDevNet }
    ]
  });

  // =========================================================================
  // 7. ms5d2c-ndfc-templates-config-gen
  // =========================================================================
  addTopic(cisco, CAT, SUB_NDFC, {
    id: 'ms5d2c-ndfc-templates-config-gen',
    title: 'Intent-to-CLI Generation: POAP/PTP Templates, Recalculate Config, Deployment Previews & Pending Changes',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Demystify NDFC’s template rendering pipeline—from Python/Jython policy templates and POAP bootstrap scripts to Recalculate Config, Side-by-Side Diff evaluation, and staged Pending Changes deployment.',
    tags: ['Templates', 'POAP', 'PTP', 'Recalculate Config', 'Pending Changes', 'Config Preview'],
    overview: 'Every change in Nexus Dashboard / NDFC passes through a deterministic **Intent-to-CLI compilation pipeline**. Rather than issuing imperative commands as you click through forms, NDFC stores structured intent objects (Fabric Settings, Switch Roles, POAP DHCP/bootstrap definitions, PTP/Telemetry policies, VRFs, Networks) and runs **Recalculate Config** to evaluate parameterized Python/policy templates into a complete **Intended Config**. Only then does the Configuration Compliance engine diff Intended vs Running state to build a minimal ordered **Pending Config** preview for human approval and deployment.',
    keyConcepts: [
      { term: 'Parameterized Policy Templates (System vs Custom)', detail: 'NDFC renders CLI using versioned templates—e.g., `Easy_Fabric`, `POAP` bootstrap templates, `base_ptp` / `ptp_interface`, `int_trunk_host`, and `bgp_neighbor`. Custom user templates must obey NDFC template headers (`##template properties`, `##template variables`, `##template content`) and idempotent entity scoping.' },
      { term: 'POAP & Day-0 Bootstrap Templates', detail: 'During **POAP (Power-On Auto Provisioning)**, a blank Nexus switch requests DHCP on `mgmt0` (or in-band), pulls a Python POAP script and target NX-OS image from ND Persistent IP (`10.250.30.10`), installs the day-0 bootstrap template, and transitions into NDFC `Pending` state for full role provisioning.' },
      { term: 'Recalculate Config vs Deploy Config Separation', detail: '**Recalculate Config** is a pure control-plane computation inside `ND-CLUSTER-01`—it synthesizes Intended Config and updates `Pending` / `Out-of-Sync` statuses **without touching any switch**. **Deploy Config** pushes the calculated delta over NXAPI/SSH.' },
      { term: 'Pending Changes Preview & Side-by-Side Diff', detail: 'Before deployment, **Deployment Preview** displays exact line additions (`+`) and removals (`-` / `no ...`) per switch, allowing change-window peer review and selective per-switch deployment rather than blind fabric-wide pushes.' }
    ],
    architectureDetails: [
      {
        term: 'NDFC Intent-to-CLI Compilation Pipeline',
        title: 'NDFC Intent-to-CLI Compilation Pipeline',
        detail: 'Compilation & Preview Pipeline:\n```\n[Intent DB: Fabric + Role + Policies + VRF/Net + Freeform]\n                       |\n                       v  (1. "Recalculate Config" — Zero switch impact)\n[Template Compiler] -> [Intended Config per Switch]\n                       |\n                       v  (2. Diff against cached/polled Running Config)\n[Pending Config Delta] -> [Operator Reviews Preview / Side-by-Side Diff]\n                       |\n                       v  (3. "Deploy Config" — Staged NXAPI/SSH push)\n[Switch Running Config Updated] -> [Status: In-Sync]\n```'
      },
      {
        term: 'PTP & Timing Template Precision on Spine-Leaf',
        title: 'PTP & Timing Template Precision on Spine-Leaf',
        detail: 'For financial or media (`IPFM`) fabrics on EuroForge, enabling **PTP (IEEE 1588)** in Fabric Settings automatically injects `feature ptp`, `ptp source` Loopback, and boundary-clock `ptp` interface policies on Spine-Leaf P2P links during `Recalculate`—preventing asymmetric clock domains caused by manual per-port edits.'
      },
      {
        term: 'Precondition & Risk Warning',
        title: 'Precondition & Risk Warning',
        detail: 'Never edit built-in Cisco system templates directly in place or execute **Deploy Config** without inspecting `Pending Config` after modifying a fabric-wide template (such as CoPP, NTP, PTP, or BGP timers). A single fabric-level setting change recalculates into dozens of simultaneous switch pushes across `FAB-ALPHA`.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Duplicate built-in templates with a `cust_` prefix before customizing, test new templates on a single canary switch in `FAB-GAMMA`, and export the pre-change switch config/NDFC fabric backup before running fabric-wide `Deploy`. If a template renders flawed CLI, revert the policy parameter, re-run `Recalculate`, verify the inverse delta in `Deployment Preview`, and deploy.'
      }
    ],
    cliConfigs: [
      {
        title: 'Inspect POAP Bootstrap & PTP Boundary Clock Generated CLI on FAB-GAMMA-L1 (Simulated evidence)',
        label: 'Inspect POAP Bootstrap & PTP Boundary Clock Generated CLI on FAB-GAMMA-L1 (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (`FAB-GAMMA-L1`) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Phase 1: Day-0 POAP Bootstrap snippet fetched from ND Persistent IP 10.250.30.10
! Phase 2: Post-POAP Recalculate & Deploy adds PTP & Underlay
feature ptp
ptp source 10.103.255.11
ptp priority1 128
ptp domain 0
interface Ethernet1/49
  description P2P-TO-FAB-GAMMA-S1
  no switchport
  mtu 9216
  ip address 10.103.1.1/30
  ptp
  ptp announce interval 0`
      },
      {
        title: 'Illustrative Config-Preview & Selective Deploy Calls via NDFC REST Family (Simulated evidence)',
        label: 'Illustrative Config-Preview & Selective Deploy Calls via NDFC REST Family (Simulated evidence)',
        platform: 'Cisco NDFC 12.x / ND 4.1+ REST API (Illustrative / release-dependent) — Simulated evidence',
        code: `# (Simulated evidence) Device tested: 0
# Step 1: Recalculate & Preview without pushing to switches
curl -sk -H "Authorization: Bearer <ND_TOKEN>" \\
  "https://10.250.10.10/appcenter/cisco/ndfc/api/v1/lan-fabric/rest/control/fabrics/FAB-GAMMA/config-preview" | jq '.[].switchName'

# Step 2: Deploy ONLY after peer-reviewing Pending Config delta
curl -sk -X POST -H "Authorization: Bearer <ND_TOKEN>" \\
  "https://10.250.10.10/appcenter/cisco/ndfc/api/v1/lan-fabric/rest/control/fabrics/FAB-GAMMA/config-deploy"`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `FAB-GAMMA-L1` transitions cleanly from POAP bootstrap into template-rendered PTP boundary clock + P2P underlay configuration, while `config-preview` enables verification of exact pending deltas prior to `config-deploy`.',
    comparisonTable: {
      title: 'NDFC Configuration Generation & Deployment Actions',
      headers: ['Controller Action', 'Modifies Switch CLI?', 'Updates Intended Config?', 'Primary Operational Use'],
      rows: [
        ['Save Fabric / Policy Edit', 'No', 'No (queues intent change)', 'Stage multiple settings before compilation'],
        ['`Recalculate Config`', 'No', 'Yes (re-renders templates)', 'Compute `Pending` / `Out-of-Sync` delta safely'],
        ['`Preview` / `Side-by-Side Diff`', 'No', 'No (reads computed delta)', 'Mandatory CAB / peer review before push'],
        ['`Deploy Config` (per-switch)', 'Yes (selected switch)', 'Uses latest Intended Config', 'Controlled canary / maintenance deployment'],
        ['`Recalculate and Deploy`', 'Yes (immediately)', 'Yes (re-renders + pushes)', 'Use only after verified low-risk intent edits']
      ]
    },
    troubleshooting: [
      {
        symptom: 'New Nexus 9300 switch completes POAP reboot in FAB-GAMMA, appears in inventory, but remains stuck in Pending state',
        causes: [
          'POAP only applies day-0 management/image bootstrap; full fabric persona requires `Recalculate` + `Deploy` (or auto-deploy policy if enabled).',
          'Switch serial number was not pre-mapped to a role/POAP definition with required underlay IP pool entries.'
        ],
        resolution: [
          'Confirm switch role (`Leaf`) and POAP interface/serial mapping in `FAB-GAMMA` inventory.',
          'Run `Recalculate Config`, review the `Pending Config` preview, and deploy to transition from `Pending` to `In-Sync`.'
        ]
      },
      {
        symptom: 'Custom policy template fails during Recalculate Config with Python syntax or missing entity error',
        causes: [
          'Custom template omitted required NDFC metadata headers or referenced an uninitialized variable.',
          'Duplicate `CONF` entity key collided with a system template on the same interface.'
        ],
        resolution: [
          'Validate template syntax in NDFC Template Editor and verify unique `cust_` template naming and entity keys.',
          'Test template rendering on a single lab/canary switch before assigning across `FAB-ALPHA`.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Tracing Intent-to-CLI & Pending Preview in FAB-GAMMA',
      objectives: ['Separate Recalculate Config from Deploy Config safely', 'Audit POAP and PTP generated stanzas in Pending Config'],
      steps: [
        'Enable `PTP` globally in `FAB-GAMMA` Fabric Settings without clicking Deploy.',
        'Run `Recalculate Config` and inspect the `Pending Config` preview on `FAB-GAMMA-L1` and `FAB-GAMMA-S1` to confirm zero unintended removals.',
        'Trigger selective deployment on one switch pair first and verify `show ptp brief` / `In-Sync` transition.'
      ]
    },
    interviewQA: [
      { q: 'Does clicking "Recalculate Config" in Nexus Dashboard / NDFC immediately push configuration changes to switches?', a: 'B1-B2: No, Recalculate Config only computes the intended CLI and updates pending diffs inside the controller. Senior Detail: `Recalculate` evaluates all Fabric Settings, switch roles, and Policy Objects through NDFC’s template engine to produce the new Intended Config and compare it against Running Config. Zero SSH or NXAPI writes hit the switches until an operator triggers `Deploy`. Follow-up: Why is separating Recalculate from Deploy essential in production? It allows peer review of exact `Pending Config` diffs before execution.', difficulty: 'Foundation' },
      { q: 'Walk through how POAP onboards a brand-new Nexus 9000 switch into ND-CLUSTER-01 without manual console configuration.', a: 'B1-B2: The blank switch gets a DHCP IP and Python script from ND, installs its OS/bootstrap config, and joins NDFC inventory for full deployment. Senior Detail: On boot without startup-config, NX-OS POAP broadcasts DHCP on `mgmt0`/in-band, receives an IP plus bootfile server pointing to ND’s Persistent IP (`10.250.30.10`), downloads the NX-OS image + NDFC POAP script matched by serial number, applies initial `mgmt0`/credentials, and registers into NDFC as `Pending` ready for `Recalculate & Deploy`. Follow-up: What happens if DHCP option 66/67 or the Persistent IP is blocked? POAP loops and retries until console intervention or DHCP fix.', difficulty: 'Intermediate' },
      { q: 'Why does NDFC recommend duplicating built-in templates (`cust_*`) rather than editing Cisco default templates directly?', a: 'B1-B2: Built-in templates can be overwritten during NDFC/ND upgrades and are shared across fabrics. Senior Detail: Modifying system templates in place risks upgrade overwrites, breaks Cisco TAC supportability baselines, and silently alters every fabric using that template. Copying to a `cust_` template isolates scope and preserves clean upgrade diffs. Follow-up: What must you check after any ND upgrade if you rely on custom templates? Diff your `cust_` templates against the new release’s base templates for deprecated NX-OS syntax.', difficulty: 'Senior' },
      { q: 'A junior engineer enables "Auto Deploy" on a production fabric right after editing global NTP and BGP timers in Fabric Settings. What operational hazard does this create?', a: 'B1-B2: Fabric-wide settings recalculate across every switch at once, causing simultaneous unreviewed pushes to all leaves and spines. Senior Detail: Without a manual Recalculate -> Preview -> Staged Deploy gate, a single typo or unintended default change hits every switch concurrently—potentially bouncing BGP timers or CoPP across the entire fabric simultaneously. Always disable blind auto-deploy in production change-controlled environments and deploy in Spine/Leaf canary waves. Follow-up: How can you verify blast radius before touching any switch? Inspect `config-preview` switch count and line diffs first.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco NDFC Templates & Configuration Compliance Guide', url: REFS.ndfcDocs },
      { label: 'Cisco Nexus 9000 NX-OS POAP Configuration Guide 10.4(x)', url: REFS.nxPoap104 }
    ]
  });

  // =========================================================================
  // 8. ms5d2c-ndfc-six-states-compliance
  // =========================================================================
  addTopic(cisco, CAT, SUB_NDFC, {
    id: 'ms5d2c-ndfc-six-states-compliance',
    title: 'Six Operational States: Intended vs Generated vs Deployed vs Running vs Operational vs Compliance',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Distinguish all six operational truth states in controller-managed EVPN fabrics—Intended, Generated, Deployed, Running, Operational, and Compliance—explaining why a green In-Sync badge never proves packets are forwarding.',
    tags: ['Six States', 'Intended Config', 'Running Config', 'Compliance', 'Operational State', 'NDFC'],
    overview: 'One of the deepest mental traps in SDN/controller operations is treating a green **In-Sync** badge as proof of network health. In reality, Nexus Dashboard / NDFC manages **six distinct state planes**: (1) **Intended** (desired VRF/Network/Policy intent in the DB), (2) **Generated** (template-rendered CLI awaiting push), (3) **Deployed** (last CLI batch NDFC pushed), (4) **Running** (actual NX-OS `running-config` on the switch), (5) **Operational** (live ASIC/BGP/OSPF/NVE forwarding state), and (6) **Compliance** (controller’s comparison verdict between Intended and Running). Mastery requires knowing which plane each symptom belongs to.',
    keyConcepts: [
      { term: '1. Intended vs 2. Generated State', detail: '**Intended** is the abstract model in `ND-CLUSTER-01` (e.g., `NET-APP-110` attached to `FAB-ALPHA-L1`). **Generated** is the concrete NX-OS text produced only after **Recalculate Config** compiles templates from that intent.' },
      { term: '3. Deployed vs 4. Running State', detail: '**Deployed** is what NDFC believes it last pushed successfully. **Running** is the ground-truth `show running-config` residing in the switch’s memory—which diverges from Deployed whenever an engineer runs manual CLI over SSH/console or an NXAPI push partially fails.' },
      { term: '5. Operational State (Live Forwarding Truth)', detail: '**Operational** state is live data-plane and protocol state (`show bgp l2vpn evpn`, `show nve peers`, `show interface status`, transceiver DOM, ECMP RIB/FIB). A switch can be 100% `In-Sync` in Running vs Intended config while **Operationally broken** due to a dirty fiber, wrong remote BGP ASN, or upstream firewall block.' },
      { term: '6. Compliance State (`In-Sync` / `Out-of-Sync` / `Pending`)', detail: '**Compliance** (`CC` engine) solely measures alignment between **Intended/Generated** and **Running** configuration—either cached or freshly polled (`Resync`). Compliance is blind to physical optics, BGP `Idle` timers, or dropped MTU packets.' }
    ],
    architectureDetails: [
      {
        term: 'Six-State Truth Stack Diagram',
        title: 'Six-State Truth Stack Diagram',
        detail: 'Six-State Separation Model:\n```\n[1. INTENDED]   (DB Model: VRF, Net, Role)  -- edited in UI/API\n      |  Recalculate Config\n      v\n[2. GENERATED]  (Rendered Template CLI)    <--+  [6. COMPLIANCE]\n      |  Deploy Config                        |-- diffs [2] vs [4]\n      v                                       |   (In-Sync / Out-of-Sync / Pending)\n[3. DEPLOYED]   (Last NDFC Push Record)       |\n      |  OOB CLI / Partial Failure drift      |\n      v                                       |\n[4. RUNNING]    (Switch show running-config) <-+\n      |  Optics, BGP, OSPF, ASIC FIB\n      v\n[5. OPERATIONAL](Packet Forwarding & Protocols) <-- ONLY plane proving traffic flows!\n```'
      },
      {
        term: 'Why Cached Running State Lies After Out-of-Band Edits',
        title: 'Why Cached Running State Lies After Out-of-Band Edits',
        detail: 'If an engineer edits `FAB-ALPHA-L1` directly via SSH and syslog/CC polling has not yet refreshed, NDFC’s cached Running snapshot still matches Intended—showing a stale green **In-Sync** compliance badge even though **Running** already drifted!'
      },
      {
        term: 'Precondition & Risk Warning',
        title: 'Precondition & Risk Warning',
        detail: 'Never sign off a production change window solely because NDFC reports **Config Status: In-Sync**. A switch with a valid `In-Sync` configuration can still have down BGP EVPN peers, suspended vPC ports, or blackholed VXLAN flows due to peer mismatches or hardware faults.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Establish a two-tier post-change gate: (Tier 1) Verify **Compliance = In-Sync** after `Deploy`, and (Tier 2) verify **Operational State** (`show bgp l2vpn evpn summary`, `show nve peers`, synthetic ping/BFD) within 5 minutes. If Tier 2 fails while Tier 1 is green, do not keep clicking `Recalculate & Deploy`—roll back the intent change in NDFC (or NX-OS `checkpoint`) and inspect operational telemetry.'
      }
    ],
    cliConfigs: [
      {
        title: 'Audit Running vs Operational Truth on an In-Sync Leaf (Simulated evidence)',
        label: 'Audit Running vs Operational Truth on an In-Sync Leaf (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (`FAB-ALPHA-L1`) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Running Config (Plane 4) matches NDFC Intended Config -> NDFC Compliance (Plane 6) = In-Sync!
show running-config interface nve1
! interface nve1
!   no shutdown
!   source-interface loopback1
!
! Operational State (Plane 5) exposes the ACTUAL outage invisible to Config Compliance:
show nve peers
! Interface  Peer-IP          State  LearnType  Uptime   Router-Mac
! nve1       10.101.254.12    Down   CP         00:00:00 n/a
show interface Ethernet1/49 transceiver details | include Lane|Alarm`
      },
      {
        title: 'Trigger On-Demand CC Resync & Inspect Compliance Detail via NDFC REST Family (Simulated evidence)',
        label: 'Trigger On-Demand CC Resync & Inspect Compliance Detail via NDFC REST Family (Simulated evidence)',
        platform: 'Cisco NDFC 12.x / ND 4.1+ REST API (Illustrative / release-dependent) — Simulated evidence',
        code: `# (Simulated evidence) Device tested: 0
# Illustrative compliance check / config-preview polling against FAB-ALPHA
curl -sk -H "Authorization: Bearer <ND_TOKEN>" \\
  "https://10.250.10.10/appcenter/cisco/ndfc/api/v1/lan-fabric/rest/control/fabrics/FAB-ALPHA/config-preview" \\
  | jq '.[] | {switchName, status, ccStatus}'
# Simulated output:
# {"switchName": "FAB-ALPHA-L1", "status": "ok", "ccStatus": "In-Sync"}
# {"switchName": "FAB-ALPHA-L2", "status": "ok", "ccStatus": "Out-of-Sync"}`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `FAB-ALPHA-L1` reports `ccStatus: "In-Sync"` on Config Compliance (Plane 6) yet `show nve peers` (Plane 5 Operational) reveals a `Down` VTEP peer—demonstrating why Operational validation is mandatory alongside Compliance.',
    comparisonTable: {
      title: 'The Six Operational States of an NDFC-Managed Fabric',
      headers: ['State Plane', 'Where It Lives', 'Updated By', 'What Failure Looks Like'],
      rows: [
        ['1. Intended', '`ND-CLUSTER-01` DB', 'UI/API VRF, Network, Role edits', 'Wrong subnet/VNI typed by operator'],
        ['2. Generated', 'NDFC Template Engine', '`Recalculate Config`', 'Template error or unexpected `no ...` diff'],
        ['3. Deployed', 'NDFC Job History', '`Deploy Config` task', 'Partial push failure / NXAPI timeout'],
        ['4. Running', 'Switch RAM (`running-config`)', 'NDFC deploy or manual SSH/CLI', 'Out-of-band CLI edit (`Out-of-Sync`)'],
        ['5. Operational', 'NX-OS Protocols & ASIC FIB', 'Optics, OSPF, BGP, NVE, ARP', 'Green `In-Sync` UI while packets drop'],
        ['6. Compliance', 'NDFC CC Engine', 'Periodic / on-demand `Resync`', '`Pending`, `Out-of-Sync`, or stale `In-Sync`']
      ]
    },
    troubleshooting: [
      {
        symptom: 'NDFC dashboard shows FAB-ALPHA 100% green In-Sync, yet workloads in VLAN 110 cannot reach FAB-BETA',
        causes: [
          'Config Compliance only checks Plane 2 (Generated) vs Plane 4 (Running); it does not verify Plane 5 (Operational) BGP EVPN route exchange or ISN MTU.',
          'An upstream `ISN-CORE` link is dropping jumbo VXLAN packets or a BGW eBGP session is stuck in `Active`.'
        ],
        resolution: [
          'Validate Operational Plane 5 directly on BGWs/Leaves: `show bgp l2vpn evpn summary`, `show nve peers`, `show nve multisite dci-links`, and DF-bit jumbo ping.',
          'Correlate Nexus Dashboard Insights / Assurance telemetry (or NX-OS counters) alongside NDFC compliance.'
        ]
      },
      {
        symptom: 'Engineer modified a BGP neighbor description via SSH 10 minutes ago, but NDFC still reports In-Sync',
        causes: [
          'Compliance Engine relies on periodic polling or syslog config-change triggers; if syslog to ND Persistent IP is blocked, cached Running config is stale.'
        ],
        resolution: [
          'Run `Resync` / `Recalculate` in NDFC to force live `show running-config` collection and confirm `Out-of-Sync` detection.',
          'Restore syslog (`logging server 10.250.30.10 ...`) from switch `mgmt0` to ND Persistent IP for real-time drift alerts.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Auditing All Six States Across FAB-ALPHA',
      objectives: ['Differentiate Intended, Generated, Deployed, Running, Operational, and Compliance states', 'Prove why In-Sync does not equal Operational reachability'],
      steps: [
        'Edit a Network description in `MSD-EUROFORGE` without recalculating: identify which state changed (`Intended` only) and which stayed unchanged (`Generated`, `Deployed`, `Running`, `Operational`).',
        'Run `Recalculate Config`: observe `Generated` update and `Compliance` flip to `Pending` while `Running` remains unchanged.',
        'Simulate a manual SSH edit on `FAB-ALPHA-L2` with syslog blocked, force a `Resync`, and contrast `Compliance` against `show nve peers` Operational verification.'
      ]
    },
    interviewQA: [
      { q: 'Why can a fabric show 100% "In-Sync" in NDFC Compliance while tenant VXLAN traffic is completely down?', a: 'B1-B2: Config Compliance only verifies that switch running-config matches controller templates; it does not check live BGP, NVE, or physical link state. Senior Detail: `In-Sync` compares Plane 2 (`Generated`) against Plane 4 (`Running`). If a physical fiber fails, an ISN firewall drops UDP 4789, or a remote BGW has an ASN mismatch, the local switch still has the exact Intended config (`In-Sync`) while Plane 5 (`Operational` NVE peers / BGP EVPN) is broken. Follow-up: Which ND capability monitors Operational anomalies alongside NDFC config state? Nexus Dashboard Insights / unified Assurance telemetry.', difficulty: 'Foundation' },
      { q: 'Explain the exact difference between "Pending" and "Out-of-Sync" in NDFC Compliance.', a: 'B1-B2: Pending means controller intent changed and awaits deployment; Out-of-Sync means the live switch config drifted from what the controller expects. Senior Detail: `Pending` arises top-down when an operator edits Fabric Settings, attaches a Network, or runs `Recalculate` inside ND without deploying yet. `Out-of-Sync` typically indicates bottom-up divergence (someone edited the switch via SSH/CLI, a deployment failed mid-batch, or a brownfield switch has unparsed config). Follow-up: What happens if you run `Deploy` on an `Out-of-Sync` switch without reviewing? NDFC pushes the delta to overwrite the manual change.', difficulty: 'Intermediate' },
      { q: 'How does NDFC detect an out-of-band SSH edit immediately vs waiting for scheduled compliance polling?', a: 'B1-B2: NDFC listens for NX-OS configuration-change syslog messages sent to its Persistent IP to trigger fast compliance checks. Senior Detail: When properly configured, switches send syslog (`%VSHD-5-VSHD_SYSLOG_CONFIG_I`) to ND’s Persistent syslog IP (`10.250.30.10`), prompting the Compliance Engine to re-fetch `running-config` and flip status to `Out-of-Sync` within seconds/minutes instead of waiting for the periodic background audit interval. Follow-up: Why might `Compliance` appear falsely `In-Sync` after an OOB edit? Syslog blocked by firewall or VRF mismatch.', difficulty: 'Senior' },
      { q: 'During a post-incident review, you discover a switch showed "Deployed: Success" in job history, yet Plane 4 Running config lacked the last 10 lines of a VRF stanza. How can Deployed diverge from Running?', a: 'B1-B2: Partial NXAPI/CLI execution errors, reload without `copy run start`, or a subsequent OOB change can make Running differ from the last Deployed record. Senior Detail: (1) A switch may accept the first part of a push and reject a later line (e.g., TCAM exhaustion) while an older job summary reports partial completion, (2) a switch reloads before `copy running-config startup-config` persists NVRAM, reverting to an older startup-config, or (3) another operator rolls back an NX-OS checkpoint via console. Always follow `Deploy` with `Resync` + `copy run start` verification + Operational checks. Follow-up: Which NDFC action ensures startup-config matches running-config? NDFC’s automatic/explicit `Save Config` (`copy run start`) step.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco NDFC Configuration Compliance Engine Documentation', url: REFS.ndfcDocs },
      { label: 'Cisco Nexus Dashboard Unified Operations Guide', url: REFS.ndDocs }
    ]
  });

  // =========================================================================
  // 9. ms5d2c-ndfc-config-drift-reconcile
  // =========================================================================
  addTopic(cisco, CAT, SUB_NDFC, {
    id: 'ms5d2c-ndfc-config-drift-reconcile',
    title: 'Configuration Drift Detection, Out-of-Sync Triage & Controller vs Device Operational Divergence',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Triage Out-of-Sync configuration drift systematically—deciding when to overwrite the switch with controller intent vs adopting valid emergency CLI fixes into NDFC Policy Objects or Freeform without causing traffic drops.',
    tags: ['Config Drift', 'Out-of-Sync', 'Reconciliation', 'Side-by-Side Diff', 'Freeform', 'NDFC'],
    overview: 'In live enterprise data centers, configuration drift is inevitable: an on-call engineer logs into `FAB-ALPHA-L2` via SSH during a 02:00 incident to shut a noisy interface, adjust a BGP route-map, or add a temporary ACL. The next morning, Nexus Dashboard / NDFC flags `FAB-ALPHA-L2` as **Out-of-Sync**. Blindly clicking **Deploy** to force `In-Sync` can accidentally undo a critical mitigation—re-opening a loop or dropping an active BGP peer. Senior NDFC engineers follow a disciplined triage workflow: inspect **Side-by-Side Diff**, classify whether the switch change was unauthorized drift or a valid emergency fix, and reconcile cleanly in the right direction.',
    keyConcepts: [
      { term: 'Two Reconciliation Directions: Overwrite Switch vs Adopt into Intent', detail: 'When `Intended != Running`, engineers have two paths: (1) **Enforce Controller Intent** (`Deploy` overwrites the switch back to NDFC’s model), or (2) **Adopt Switch Change** (update the NDFC Network/Policy/Freeform object to match the valid emergency CLI, then `Recalculate`).' },
      { term: 'Side-by-Side Diff & Pending Negations (`no ...`)', detail: 'NDFC’s Compliance Diff separates **Missing on Switch** (lines NDFC wants to add) from **Extra on Switch** (lines NDFC will negate with `no ...`). Paying extreme attention to `Extra on Switch` lines prevents deleting live ACLs, BGP peers, or static routes.' },
      { term: 'Intent-vs-Runtime Operational Divergence', detail: 'Not all drift is CLI text. If an interface has `no shutdown` in Intended/Running config yet is **err-disabled** by BPDU Guard or `link-flap`, or a BGP prefix is filtered by an upstream neighbor, Compliance remains `In-Sync` while runtime diverges.' },
      { term: 'Change-Control Guardrails (RBAC & Freeze Windows)', detail: 'Minimizing drift requires pairing ND RBAC + TACACS+ switch command accounting so emergency SSH sessions require ticket annotations, and scheduled compliance audits immediately surface out-of-band edits before the next automated deployment window.' }
    ],
    architectureDetails: [
      {
        term: 'Out-of-Sync Triage Decision Matrix',
        title: 'Out-of-Sync Triage Decision Matrix',
        detail: 'EuroForge Drift Reconciliation Workflow:\n```\n[Out-of-Sync Alert on FAB-ALPHA-L2]\n         |\n         v  (Run Resync + Open Side-by-Side Diff)\n[Inspect Extra / Missing CLI Lines]\n    |                                   |\n    v (Unauthorized / Obsolete edit)    v (Valid Emergency Incident Fix)\n[Confirm Zero Impact of Negation]   [Update NDFC Policy / Interface / Freeform]\n    |                                   |\n    v                                   v\n[Deploy from NDFC -> In-Sync]       [Recalculate -> Zero Diff -> In-Sync]\n```'
      },
      {
        term: 'Resolving Phantom Drift from Syntax Normalization',
        title: 'Resolving Phantom Drift from Syntax Normalization',
        detail: 'Occasionally NX-OS stores a command in canonical shorthand or expanded default syntax (e.g., `ip ospf network point-to-point` order or default timer expansion) that mismatches a custom template string, causing perpetual `Out-of-Sync` even immediately after `Deploy`. Fix this inside the template/Freeform syntax rather than repeatedly deploying.'
      },
      {
        term: 'Precondition & Risk Warning',
        title: 'Precondition & Risk Warning',
        detail: 'Never approve a fabric-wide `Deploy All` when unrelated switches show `Out-of-Sync` from prior emergency CLI work. Deploying the whole fabric simultaneously pushes your new VRF change **and** unexpectedly reverts the other team’s emergency mitigation on `FAB-ALPHA-L2`.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Before reconciling any `Out-of-Sync` switch, archive the current live `show running-config` and create an NX-OS `checkpoint pre-drift-reconcile`. Reconcile one switch at a time; if overwriting a drifted stanza causes BGP/port instability, roll back immediately with `rollback running-config checkpoint pre-drift-reconcile` and adopt the emergency config into NDFC instead.'
      }
    ],
    cliConfigs: [
      {
        title: 'Inspect Out-of-Band SSH Accounting & Diff Against NDFC Checkpoint on FAB-ALPHA-L2 (Simulated evidence)',
        label: 'Inspect Out-of-Band SSH Accounting & Diff Against NDFC Checkpoint on FAB-ALPHA-L2 (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (`FAB-ALPHA-L2`) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Identify who made the out-of-band CLI change and compare against last baseline
show accounting log | last 12
! Simulated output:
!   Mon Dec 21 02:14:11 2026:update:pts/1:oncall_net:configure terminal ; interface Ethernet1/14 ; shutdown
show diff rollback-patch running-config checkpoint pre-change-baseline
! Shows exact delta: interface Ethernet1/14 now has 'shutdown' (emergency mitigation for flapping NIC)`
      },
      {
        title: 'Adopt Valid Emergency Mitigation in NDFC Without Dropping Traffic (Simulated evidence)',
        label: 'Adopt Valid Emergency Mitigation in NDFC Without Dropping Traffic (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) / NDFC 12.x / ND 4.1+ Reconciliation Workflow — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! WRONG: Clicking Deploy immediately -> NDFC pushes 'no shutdown' on Eth1/14 and re-triggers storm!
! RIGHT: Update Interface Policy for FAB-ALPHA-L2 Ethernet1/14 in NDFC -> Admin State = Shutdown (disabled)
! Verify Recalculate -> Pending Config = EMPTY (0 lines) -> Status flips Out-of-Sync -> In-Sync safely!`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show accounting log` identifies the `02:14` emergency `Ethernet1/14 shutdown` mitigation, and adopting `Admin State = Disabled` in NDFC interface policy reconciles `FAB-ALPHA-L2` from `Out-of-Sync` back to `In-Sync` with zero packet disruption.',
    comparisonTable: {
      title: 'Drift Scenarios & Correct Reconciliation Action',
      headers: ['Drift Cause', 'Diff Signature in NDFC', 'Safe Remediation', 'Danger of Blind Deploy'],
      rows: [
        ['Valid emergency port `shutdown` via SSH', 'NDFC wants `no shutdown`', 'Set port `disabled` in NDFC -> `Recalculate`', 'Re-enables faulty NIC / loop'],
        ['Ad-hoc diagnostic `debug`/ACL left behind', 'Extra ACL/remark lines on switch', 'Verify unused, then `Deploy` to clean', 'Low risk if ACL confirmed unused'],
        ['Manual BGP `route-map` edit for traffic shift', 'NDFC wants `no route-map` / old map', 'Capture into NDFC Policy/Freeform', 'Snaps traffic back onto degraded link'],
        ['Phantom template syntax mismatch', 'Same lines loop `Pending` after deploy', 'Align template/Freeform exact NX-OS syntax', 'Perpetual noisy `Out-of-Sync` false alarms']
      ]
    },
    troubleshooting: [
      {
        symptom: 'FAB-BETA-BGW1 stays perpetually Out-of-Sync immediately after every successful Deploy Config',
        causes: [
          'A `switch_freeform` or custom template contains deprecated shorthand, trailing spaces, or a command NX-OS auto-converts (e.g., `ip address ... secondary` ordering or default metric keyword).',
          'Another automation script (cron/Ansible outside NDFC) keeps rewriting a banner or SNMP community after NDFC pushes.'
        ],
        resolution: [
          'Compare `Side-by-Side Diff` exact character strings between `Generated` and `Running` config and update the Freeform/custom template to emit canonical NX-OS output.',
          'Audit `show accounting log` on `FAB-BETA-BGW1` to catch external scripts colliding with NDFC.'
        ]
      },
      {
        symptom: 'Deploying a new VLAN on FAB-ALPHA-L1 fails because unrelated Out-of-Sync drift exists on Ethernet1/20',
        causes: [
          'Switch-wide `Deploy` attempts to reconcile all pending diffs on `FAB-ALPHA-L1`, hitting a syntax or conflict error on the unrelated drifted interface.'
        ],
        resolution: [
          'Inspect `Pending Config` for `FAB-ALPHA-L1`, triage the `Ethernet1/20` drift first (adopt or clean), run `Recalculate`, and then deploy VLAN changes cleanly.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Reconciling Out-of-Sync Drift Without Re-Opening an Incident',
      objectives: ['Use accounting logs and Side-by-Side Diff to classify drift', 'Demonstrate zero-push adoption into NDFC intent'],
      steps: [
        'Simulate an emergency SSH `shutdown` on `FAB-ALPHA-L2` `Ethernet1/14` and run `Resync` in NDFC to observe `Out-of-Sync`.',
        'Inspect the `Pending Config` diff showing `no shutdown` queued by NDFC and document the blast radius if deployed blindly.',
        'Update the interface policy inside NDFC to disabled (`shutdown`), run `Recalculate`, and verify compliance turns `In-Sync` with 0 CLI lines pushed.'
      ]
    },
    interviewQA: [
      { q: 'What is the danger of resolving every "Out-of-Sync" switch alert by immediately clicking "Deploy"?', a: 'B1-B2: Blindly clicking Deploy overwrites manual switch changes that may have been valid emergency fixes during an incident. Senior Detail: On-call engineers often apply temporary mitigations via SSH (shutting a flapping port, adjusting a BGP local-pref, or adding an emergency ACL). Pushing controller intent without reading `Side-by-Side Diff` removes those mitigations and can immediately re-trigger the original outage. Follow-up: What should you always check before reconciling? `Side-by-Side Diff` and `show accounting log` on the switch.', difficulty: 'Foundation' },
      { q: 'How do you bring a switch back to "In-Sync" when an out-of-band CLI edit was intentional and must stay on the switch?', a: 'B1-B2: Update the matching NDFC setting, policy, or Freeform block so the controller’s Intended Config matches the switch, then run Recalculate. Senior Detail: Instead of pushing CLI down to the switch, update the NDFC top-down object (e.g., interface admin state, VRF timer, or `switch_freeform` / `interface_freeform` block) to mirror the running CLI, then execute `Recalculate Config`. Because `Generated` now equals `Running`, `Pending Config` drops to zero lines and status flips to `In-Sync` with zero traffic disruption. Follow-up: What if the fix belongs across multiple switches? Use a reusable Policy Object instead of per-switch Freeform.', difficulty: 'Intermediate' },
      { q: 'Why can a switch remain stuck in "Out-of-Sync" right after a successful deployment, and how do you eliminate that false-positive loop?', a: 'B1-B2: If a template or Freeform emits non-canonical CLI syntax that NX-OS rewrites in running-config, NDFC sees a permanent text mismatch. Senior Detail: NX-OS normalizes certain commands (expanding abbreviations, reordering subcommands, or stripping defaults like `no shutdown` on L3 interfaces). When a custom template or Freeform block contains the un-normalized syntax, `Generated` never matches `show running-config` textually. Inspect `Side-by-Side Diff`, match the exact canonical NX-OS output, and verify `Recalculate` produces an empty diff. Follow-up: Could an external script also cause this? Yes—check `show accounting log` for competing cron/Ansible writes.', difficulty: 'Senior' },
      { q: 'During a high-severity change on MSD-EUROFORGE, you need to deploy a new VRF to FAB-ALPHA, but FAB-ALPHA-BGW1 shows unrelated Out-of-Sync BGP drift from an earlier maintenance. How do you proceed safely?', a: 'B1-B2: Never push across a drifted BGW blindly; inspect the BGW diff first, reconcile or isolate the drift via CAB owner, and confirm clean preview before deploying the new VRF. Senior Detail: Because `Deploy Config` on `FAB-ALPHA-BGW1` evaluates all pending differences for that switch—not only the new VRF—deploying immediately would overwrite the drifted BGP policy on the Border Gateway. First run `Recalculate` and `config-preview`, identify the owner of the BGP drift via `show accounting log`, adopt valid policy into NDFC (or schedule its removal), verify `Pending Config` contains only the intended VRF stanzas, and then execute staged deployment. Follow-up: What safeguard protects `FAB-ALPHA-BGW1` if the push unexpectedly alters BGP? Pre-change NX-OS `checkpoint` plus GIR/OOB console access.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco NDFC Configuration Compliance & Drift Management', url: REFS.ndfcDocs },
      { label: 'Cisco NX-OS Rollback & Configuration Checkpoint Guide', url: REFS.nxPoap104 }
    ]
  });

  // =========================================================================
  // 10. ms5d2c-ndfc-image-mgmt-backups
  // =========================================================================
  addTopic(cisco, CAT, SUB_NDFC, {
    id: 'ms5d2c-ndfc-image-mgmt-backups',
    title: 'Image Management (IM), Upgrade Sequencing via Controller & Unified ND Cluster Backup/Restore',
    level: 'Senior',
    studyTime: '2.0 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Orchestrate deterministic NX-OS switch upgrades via NDFC Image Management (EPLD, ISSU vs disruptive, Spine-first vs vPC staggered waves) and protect ND-CLUSTER-01 using Unified Backup & Restore.',
    tags: ['Image Management', 'ISSU', 'EPLD', 'Upgrade Sequencing', 'Unified Backup', 'Restore'],
    overview: 'Nexus Dashboard / NDFC centralizes two distinct lifecycle planes that must never be conflated: (1) **Switch Software Lifecycle** via **Image Management (IM)**—staging NX-OS / EPLD binaries, running pre-upgrade ISSU/disruptive compatibility checks, and sequencing Spines, vPC Leaf pairs, and Border Gateways in controlled waves; and (2) **Controller Lifecycle** via **Unified Backup & Restore**—capturing the complete `ND-CLUSTER-01` platform and Fabric Controller database into an encrypted off-cluster archive before any ND upgrade or cluster recovery.',
    keyConcepts: [
      { term: 'Image Policies & Staging vs Installation', detail: 'NDFC **Image Management** decouples image upload/policy assignment, **Stage** (copying `.bin` / EPLD to switch `bootflash:` and verifying MD5/SHA256 + free space), **Validate** (`show install all impact`), and **Install**—avoiding overnight failures caused by full `bootflash:` or corrupted transfers.' },
      { term: 'Fabric Upgrade Sequencing (Spines -> Leaves -> BGWs, vPC Alternating)', detail: 'In a redundant Leaf-Spine fabric (`FAB-ALPHA`), upgrade **one Spine at a time** (preserving ECMP capacity), then **vPC Leaf Peer A** across pairs (waiting for vPC peer-link recovery and BGP convergence) before **vPC Leaf Peer B**, and stagger **BGW1 before BGW2** so Multi-Site DCI never loses both gateways simultaneously.' },
      { term: 'ISSU (Non-Disruptive) vs Disruptive / EPLD Upgrades', detail: 'NX-OS supports non-disruptive **ISSU** only across strictly validated upgrade paths and supported Nexus 9000 platforms/features; major jumps or **EPLD (FPGA/CPLD)** updates are disruptive and require traffic draining via GIR Maintenance Mode or vPC peer failover.' },
      { term: 'Unified ND Backup & Restore (Late ND 3.x / ND 4.1+)', detail: 'Legacy ND 2.x/3.0 separated platform vs NDFC app backups. Late ND 3.x and unified ND 4.1+ enforce a **Unified Backup** (platform certs, RBAC, cluster settings, fabric/VRF/template DB, historical configs) encrypted with a user passphrase and exported to remote SCP/SFTP/HTTPS storage.' }
    ],
    architectureDetails: [
      {
        term: 'EuroForge Upgrade Wave Sequencing',
        title: 'EuroForge Upgrade Wave Sequencing',
        detail: 'FAB-ALPHA Staggered Upgrade Order:\n```\nWave 0: Pre-check (Unified ND Backup + NX-OS checkpoints + bootflash free space)\nWave 1: Stage NX-OS image to all switches + run Validate (show install all impact)\nWave 2: Spine-1 -> verify OSPF/BGP EVPN UP -> Spine-2\nWave 3: All vPC Primary Leaves (Peer-A) + BGW-1 -> verify vPC & Multi-Site UP\nWave 4: All vPC Secondary Leaves (Peer-B) + BGW-2 -> verify In-Sync & Operational\n```'
      },
      {
        term: 'Unified Backup Restore Boundaries & Prerequisites',
        title: 'Unified Backup Restore Boundaries & Prerequisites',
        detail: 'A Unified Backup from `ND-CLUSTER-01` must be restored onto a cluster running the **exact matching ND software version** (and matching network IP/VIP topology for seamless switch reconnection). Store the backup passphrase in an enterprise password vault separately from the encrypted `.tar.gz`/archive file; without the passphrase, restore is impossible.'
      },
      {
        term: 'Precondition & Risk Warning',
        title: 'Precondition & Risk Warning',
        detail: 'Never select both peers of a vPC leaf pair (`FAB-ALPHA-L1` and `FAB-ALPHA-L2`) or both Border Gateways (`BGW-1` and `BGW-2`) in the same concurrent upgrade wave, and never assume ISSU is non-disruptive without inspecting NDFC’s `Validate` output (`install all impact`). Unsupported ISSU paths silently fall back to disruptive cold reboot.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Retain the previous known-good NX-OS `.bin` image on `bootflash:` (verify space for dual images) alongside a pre-upgrade `checkpoint` and `copy run start`. If a switch fails post-upgrade verification in Wave 2/3, halt subsequent waves immediately, boot the prior image via `boot nxos bootflash:<old.bin>` (or NDFC downgrade policy), and restore `ND-CLUSTER-01` from the pre-upgrade Unified Backup if controller state itself was corrupted during an ND platform upgrade.'
      }
    ],
    cliConfigs: [
      {
        title: 'Pre-Upgrade Image Staging, Bootflash Check & ISSU Impact Validation on FAB-ALPHA-L1 (Simulated evidence)',
        label: 'Pre-Upgrade Image Staging, Bootflash Check & ISSU Impact Validation on FAB-ALPHA-L1 (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (`FAB-ALPHA-L1`) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
dir bootflash: | include nxos|free
show install all impact nxos bootflash:nxos64-cs.10.4.3.F.bin
! Simulated output excerpt:
!   Images will be upgraded according to following table:
!   Module   Image        Running-Version   New-Version   Upg-Required
!   1        nxos         10.4(1)F          10.4(3)F      yes
!   Non-disruptive ISSU supported: YES (or "Disruptive reboot required" if major jump)`
      },
      {
        title: 'Inspect Unified Backup Configuration & Schedule Status on ND-CLUSTER-01 (Simulated evidence)',
        label: 'Inspect Unified Backup Configuration & Schedule Status on ND-CLUSTER-01 (Simulated evidence)',
        platform: 'Cisco Nexus Dashboard 3.x / 4.1+ (`ND-CLUSTER-01`) — Simulated evidence',
        code: `# (Simulated evidence) Device tested: 0
# Illustrative ND cluster backup verification (exact CLI/API wrapper release-dependent)
# Ensure: (1) off-cluster SCP/SFTP destination, (2) encryption passphrase stored in vault,
# (3) backup covers Platform + Fabric Controller unified state before ND upgrade.
curl -sk -H "Authorization: Bearer <ND_TOKEN>" \\
  "https://10.250.10.10/api/v1/infra/aaa/backups" | jq '.items[] | {name, status, scope, timestamp}'
# Simulated output:
# {"name": "nd-cluster-01-pre-4.1-unified", "status": "Success", "scope": "Unified(Platform+Services)", "timestamp": "2026-12-21T01:00:00Z"}`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show install all impact` verifies ISSU vs disruptive status and `bootflash:` free space before Wave 2, while the `ND-CLUSTER-01` backup check confirms a fresh `Unified(Platform+Services)` archive exists off-cluster prior to maintenance.',
    comparisonTable: {
      title: 'Switch & Controller Lifecycle Operations Comparison',
      headers: ['Lifecycle Operation', 'Mechanism', 'Traffic Impact', 'Mandatory Pre-Check'],
      rows: [
        ['NDFC Image `Stage`', 'SCP/HTTP copy to `bootflash:`', 'Zero (background transfer)', 'Confirm `bootflash:` space + MD5'],
        ['NDFC `Validate`', '`show install all impact`', 'Zero (dry-run compatibility)', 'Check ISSU vs Disruptive flag'],
        ['NX-OS `ISSU` Upgrade', 'Stateful control-plane reload', 'Minimal/hitless (supported paths)', 'Strict Cisco ISSU matrix + vPC stagger'],
        ['NX-OS Disruptive / `EPLD`', 'Cold module/chassis reload', 'Full node outage during boot', 'Drain via GIR / upgrade Peer-A then Peer-B'],
        ['ND Unified Backup', 'Platform + Services snapshot', 'Zero (control plane only)', 'Off-cluster SCP + vault passphrase']
      ]
    },
    troubleshooting: [
      {
        symptom: 'NDFC Image Management staging fails on 6 leaves in FAB-BETA with SCP timeout or insufficient disk space',
        causes: [
          'Old NX-OS images, core dumps, or packet captures exhausted `bootflash:` below the required ~2.5-3.5 GB threshold.',
          'Image staging protocol (SCP/HTTP from ND Persistent IP) is blocked by a `mgmt0` firewall or `vrf management` ACL.'
        ],
        resolution: [
          'Purge unused prior `.bin` images (keeping only current running + target) and stale tech-supports from `bootflash:`.',
          'Test SCP/HTTPS reachability from `FAB-BETA` `vrf management` to `ND-CLUSTER-01` Persistent IP (`10.250.30.10`).'
        ]
      },
      {
        symptom: 'Unified Backup restore onto a replacement ND-CLUSTER-01 fails partway through validation',
        causes: [
          'Target replacement cluster is running a different ND software version than the backup archive.',
          'Backup encryption passphrase was mistyped or Management/Data node network topology mismatches the original cluster.'
        ],
        resolution: [
          'Deploy the replacement cluster at the **exact** ND version recorded with the backup metadata before importing.',
          'Retrieve the verified passphrase from the secrets vault and confirm cluster IP/VIP parameters match restore prerequisites.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Staged Upgrade Plan & Unified Backup Verification',
      objectives: ['Design a zero-simultaneous-outage upgrade wave table for FAB-ALPHA', 'Validate ISSU impact and Unified Backup prerequisites'],
      steps: [
        'Build a 4-wave upgrade schedule for `FAB-ALPHA` (2 Spines, 4 Leaves in 2 vPC pairs, 2 BGWs) ensuring no vPC pair or BGW pair ever reloads concurrently.',
        'Run `show install all impact` in a simulated lab output and identify what changes if an EPLD update is included.',
        'Document the Unified Backup restore prerequisites for `ND-CLUSTER-01` (exact ND version match, off-cluster SCP target, separate passphrase custody).'
      ]
    },
    interviewQA: [
      { q: 'Why does NDFC Image Management separate "Stage", "Validate", and "Install" into distinct phases?', a: 'B1-B2: Separating Stage and Validate lets engineers transfer images and catch disk-space or ISSU errors during business hours without touching live traffic. Senior Detail: Copying 2+ GB NX-OS binaries over `mgmt0` WAN links during a tight maintenance window wastes hours and risks checksum failures. Staging + running `show install all impact` beforehand guarantees binaries exist on `bootflash:` and confirms whether ISSU is truly supported before the change window begins. Follow-up: What happens if `bootflash:` runs out of space during Stage? Staging aborts cleanly before any reload occurs.', difficulty: 'Foundation' },
      { q: 'What is the correct upgrade sequence for Spines, vPC Leaf pairs, and Border Gateways inside FAB-ALPHA?', a: 'B1-B2: Upgrade one Spine at a time, then stagger vPC Peer-A leaves before Peer-B leaves, and stagger BGW-1 before BGW-2. Senior Detail: Never reload both Spines or both vPC peers simultaneously. Wait for OSPF/BGP EVPN sessions and vPC peer-link/orphan ports (`delay restore`) to stabilize completely after each node before moving to its redundant partner, and verify `dci-links` / `delay-restore` recovery between `BGW-1` and `BGW-2`. Follow-up: What happens if a BGW reloads faster than `delay-restore time 300`? Its `dci-links`/orphan forwarding waits cleanly until BGP EVPN converges.', difficulty: 'Intermediate' },
      { q: 'How did ND backup architecture change between early ND 2.x/3.0 and late ND 3.x / unified ND 4.1+?', a: 'B1-B2: Early ND required separate backups for the platform and NDFC app, whereas late ND 3.x and ND 4.1+ use one Unified Backup covering both. Senior Detail: Coordinating separate platform and service backups created version skew risks during disaster recovery. Unified Backup captures ND cluster certificates, RBAC, platform config, and embedded Fabric Controller intent/history in one encrypted archive. Follow-up: Where must that backup NEVER be stored exclusively? On the ND cluster’s own local disk—always export to off-cluster SCP/SFTP/object storage.', difficulty: 'Senior' },
      { q: 'You attempt to restore a Unified Backup from ND-CLUSTER-01 (running ND 3.2) directly onto a newly built ND 4.1.1 cluster after a data-center disaster. Why will this fail and what is the proper DR sequence?', a: 'B1-B2: ND Unified Backup requires restoring onto the exact same ND software version that created the backup. Senior Detail: Database schemas, etcd layout, and service metadata evolve across ND 3.x and 4.1+. Restoring a 3.2 backup directly into 4.1.1 fails version validation. The proper DR procedure is to deploy the fresh replacement cluster at the **exact matching ND 3.2 version**, restore the Unified Backup, verify all fabrics reconnect cleanly, and only *then* perform a standard upgrade from 3.2 to 4.1.1. Follow-up: What single secret must be archived alongside every backup? The backup encryption passphrase.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco NDFC Image Management & Switch Upgrade Guide', url: REFS.ndfcDocs },
      { label: 'Cisco Nexus Dashboard Unified Backup & Restore Guide', url: REFS.ndDocs }
    ]
  });

  // =========================================================================
  // 11. ms5d2c-ndfc-api-workflow-automation
  // =========================================================================
  addTopic(cisco, CAT, SUB_NDFC, {
    id: 'ms5d2c-ndfc-api-workflow-automation',
    title: 'NDFC/ND REST API Workflow: Token Auth, Async Jobs, Partial Failures, Idempotency & GitOps/Ansible',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Build production-grade GitOps and Ansible (`cisco.dcnm`) pipelines against Nexus Dashboard / NDFC REST APIs—handling bearer token/API-key auth, asynchronous deployment polling, partial switch failures, and idempotent CRUD design.',
    tags: ['REST API', 'GitOps', 'Ansible', 'cisco.dcnm', 'Idempotency', 'Async Jobs'],
    overview: 'Automating Nexus Dashboard / NDFC through Python, Terraform, or the **`cisco.dcnm` Ansible collection** requires understanding that controller APIs are **stateful, multi-step, and partially asynchronous**. Unlike direct switch SSH, a top-down VRF or Network rollout involves (1) authenticating to ND (`Bearer` token / API key), (2) `POST`/`PUT` intent updates with idempotent checks, (3) triggering `Recalculate` / `config-preview` as a CI dry-run gate, (4) issuing `deploy` and polling async job/switch status, and (5) explicitly handling **partial multi-switch failures** where 19 leaves succeed and 1 leaf times out.',
    keyConcepts: [
      { term: 'ND Authentication & Token Lifecycle (`login` / API Keys)', detail: 'Programmatic clients authenticate to the ND platform endpoint (`https://<nd-cluster>/login` or RBAC API keys in newer ND releases) to obtain a short-lived `jwttoken` / `Bearer` token, then pass it to `/appcenter/cisco/ndfc/api/v1/...` routes (noting exact auth headers/API-key flows vary by ND 3.x vs 4.1+).' },
      { term: 'Verified Path Families vs Release-Dependent Wrappers', detail: 'Core NDFC LAN fabric endpoints follow `/appcenter/cisco/ndfc/api/v1/lan-fabric/rest/control/fabrics/...` and `/top-down/fabrics/...`. Always inspect the live cluster’s built-in Swagger/OpenAPI spec (`/api-docs` / DevNet portal) for exact payload schemas on your installed ND release.' },
      { term: 'Idempotency & Read-Before-Write Pattern', detail: 'Calling `POST .../networks` twice without checking existence returns `409 Conflict` / `400 Bad Request` or triggers unwanted churn. Idempotent pipelines (`cisco.dcnm` modules or custom Python) execute `GET` first, compare desired attributes (VLAN, VNI, gateway), `PUT` only on delta, and skip `deploy` when `Pending` is empty.' },
      { term: 'Asynchronous Deployment & Partial-Failure Recovery', detail: 'A `deploy` call across 24 leaves can return `HTTP 200/202` for job submission while individual switches fail mid-push due to NXAPI busy locks or syntax errors. Pipelines must inspect per-switch status (`In-Sync` vs `Failed`/`Out-of-Sync`) rather than trusting HTTP `200` alone.' }
    ],
    architectureDetails: [
      {
        term: 'GitOps CI/CD Pipeline Against ND-CLUSTER-01',
        title: 'GitOps CI/CD Pipeline Against ND-CLUSTER-01',
        detail: 'Idempotent Pull-Request & Deploy Flow:\n```\n[Git PR: networks.yml] -> [CI Stage 1: GET existing VRF/Net & diff]\n                       -> [CI Stage 2: POST/PUT intent -> config-preview (Dry Run)]\n                       -> [CAB / PR Approval: Inspect exact CLI diff per switch]\n                       -> [CD Stage 3: POST deploy -> Poll per-switch CC status]\n                       -> [Gate: Fail pipeline if ANY switch != In-Sync]\n```'
      },
      {
        term: 'Using `cisco.dcnm` Ansible Collection Safely',
        title: 'Using `cisco.dcnm` Ansible Collection Safely',
        detail: 'Cisco’s official `cisco.dcnm` Ansible collection (`dcnm_vrf`, `dcnm_network`, `dcnm_interface`, `dcnm_policy`) implements idempotent `merged`, `replaced`, `overridden`, `deleted`, and `query` states. In brownfield fabrics, avoid `state: overridden` until every single legacy port/network is represented in Git; otherwise Ansible deletes unmodeled objects.'
      },
      {
        term: 'Precondition & Risk Warning',
        title: 'Precondition & Risk Warning',
        detail: 'Never embed hardcoded admin passwords in CI scripts, never use Ansible `state: overridden` without a dry-run (`check_mode`) diff against `FAB-ALPHA`, and never ignore HTTP `200` responses without checking per-switch deployment status. An unguarded `overridden` run can wipe hundreds of live network attachments in seconds.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Keep all VRF/Network YAML definitions in Git with tagged releases, store a pre-pipeline NDFC fabric backup / Unified Backup, and separate intent update from deployment (`deploy: false` in Stage 1, inspect `config-preview`, then deploy). If a partial failure occurs mid-batch, halt downstream CD steps, revert the Git commit, re-run idempotent sync on impacted switches, and verify `In-Sync`.'
      }
    ],
    cliConfigs: [
      {
        title: 'Illustrative Idempotent Python/cURL Workflow: Auth, GET Check, Preview & Deploy Guard (Simulated evidence)',
        label: 'Illustrative Idempotent Python/cURL Workflow: Auth, GET Check, Preview & Deploy Guard (Simulated evidence)',
        platform: 'Cisco ND 4.1+ / NDFC 12.x REST API (Illustrative / release-dependent) — Simulated evidence',
        code: `# (Simulated evidence) Device tested: 0
# Illustrative release-dependent workflow (verify exact OpenAPI schema on ND-CLUSTER-01)
# 1. Authenticate (use vault-injected credentials or ND API key; never commit secrets)
TOKEN=$(curl -sk -X POST "https://10.250.10.10/login" \\
  -H "Content-Type: application/json" \\
  -d '{"userName":"automation_svc","userPasswd":"<VAULT_SECRET>","domain":"DefaultAuth"}' | jq -r '.token')

# 2. Idempotent GET before write on verified top-down path family
curl -sk -H "Authorization: Bearer $TOKEN" \\
  "https://10.250.10.10/appcenter/cisco/ndfc/api/v1/lan-fabric/rest/top-down/fabrics/MSD-EUROFORGE/networks"

# 3. Preview pending CLI before any deploy
curl -sk -H "Authorization: Bearer $TOKEN" \\
  "https://10.250.10.10/appcenter/cisco/ndfc/api/v1/lan-fabric/rest/control/fabrics/FAB-ALPHA/config-preview"`
      },
      {
        title: 'Safe Ansible cisco.dcnm Network Task Using Merged State & Check-Mode Gate (Simulated evidence)',
        label: 'Safe Ansible cisco.dcnm Network Task Using Merged State & Check-Mode Gate (Simulated evidence)',
        platform: 'Ansible `cisco.dcnm` 3.x / ND 4.1+ — Simulated evidence',
        code: `# (Simulated evidence) Device tested: 0
- name: Idempotently stage NET-APP-110 in MSD-EUROFORGE without destructive override
  cisco.dcnm.dcnm_network:
    fabric: MSD-EUROFORGE
    state: merged
    config:
      - net_name: NET-APP-110
        vrf_name: EURO-PROD
        net_id: 30110
        vlan_id: 110
        gw_ip_subnet: "10.110.0.1/24"
        deploy: false   # Stage intent first -> inspect config-preview -> deploy in gated job`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): The REST workflow authenticates via vault-sourced credentials, performs an idempotent `GET` and `config-preview` dry run before pushing, while the Ansible `cisco.dcnm` task safely uses `state: merged` and `deploy: false` to prevent destructive overrides.',
    comparisonTable: {
      title: 'Ansible cisco.dcnm & REST API State Semantics',
      headers: ['Mode / Pattern', 'Behavior on Existing Objects', 'Risk Level', 'Recommended Production Use'],
      rows: [
        ['`state: query` / `GET`', 'Read-only inspection', 'None', 'CI drift check & pre-change audit'],
        ['`state: merged` + `deploy: false`', 'Creates/updates listed items; stages intent', 'Low', 'PR validation + `config-preview` review'],
        ['`state: merged` + `deploy: true`', 'Creates/updates + pushes listed items', 'Medium', 'Approved CD deployment after preview'],
        ['`state: replaced`', 'Replaces attributes of listed objects', 'Medium-High', 'Strict schema enforcement per VRF/Net'],
        ['`state: overridden`', 'Deletes ANY unlisted objects in scope!', 'Critical', 'Avoid in brownfield; greenfield Git-only fabrics']
      ]
    },
    troubleshooting: [
      {
        symptom: 'CI/CD Ansible playbook fails midway with HTTP 401 Unauthorized after running for 25 minutes',
        causes: [
          'ND session `jwttoken` expired during a long multi-fabric deploy loop without token refresh logic.',
          'Load-balanced or VIP failover switched pods while using cookie auth instead of stateless Bearer/API-key auth.'
        ],
        resolution: [
          'Use ND RBAC **API Keys** (where supported on ND 3.x/4.1+) or refresh the `Bearer` token before each deployment phase.',
          'Keep token lifetime and automation timeouts aligned in ND RBAC settings.'
        ]
      },
      {
        symptom: 'API deploy job returns HTTP 200 OK, yet 2 out of 20 switches in FAB-ALPHA lack the new Network configuration',
        causes: [
          'NDFC accepted the async deploy request (`200/202`), then 2 leaves encountered NXAPI lock or `Out-of-Sync` conflict during switch push.',
          'Automation script checked only HTTP status code instead of polling per-switch compliance/job status.'
        ],
        resolution: [
          'Poll per-switch status via `config-preview` / switch inventory compliance endpoints until all target serial numbers confirm `In-Sync`.',
          'Inspect failure logs for the 2 switches, resolve the NXAPI/drift block, and re-deploy only to those 2 switches.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Designing an Idempotent GitOps Gate for MSD-EUROFORGE',
      objectives: ['Implement GET-before-PUT idempotency and config-preview gating', 'Contrast merged vs overridden risk in cisco.dcnm'],
      steps: [
        'Trace a two-stage pipeline where Stage 1 runs `dcnm_network` with `state: merged` + `deploy: false` and calls `config-preview` to attach the CLI diff to a Pull Request.',
        'Simulate a partial deployment failure where 1 of 4 leaves fails NXAPI push while HTTP deploy returned `200`, and write the polling logic needed to catch it.',
        'Document why `state: overridden` is prohibited on brownfield `FAB-BETA` until 100% of legacy VRFs/Networks are captured in Git.'
      ]
    },
    interviewQA: [
      { q: 'Why is checking only for HTTP 200/202 on an NDFC deploy API call insufficient in production automation?', a: 'B1-B2: HTTP 200/202 only confirms NDFC accepted the job—it does not guarantee every target switch applied the CLI successfully. Senior Detail: Fabric deployments are asynchronous fan-outs across dozens of switches. One switch can fail mid-push due to TCAM limits, NXAPI lock, or unreachable `mgmt0` while others succeed. Production pipelines must poll job/compliance endpoints and verify every targeted switch reaches `In-Sync`. Follow-up: What state remains on the failed switch? `Out-of-Sync` or `Pending`.', difficulty: 'Foundation' },
      { q: 'What is the operational difference between `state: merged` and `state: overridden` in the `cisco.dcnm` Ansible collection?', a: 'B1-B2: `merged` updates or adds only what is in your YAML file, whereas `overridden` deletes anything in the fabric not listed in your YAML. Senior Detail: Running `state: overridden` against a fabric containing manually created or legacy brownfield VRFs/Networks instructs Ansible to delete every unmodeled object—causing a catastrophic outage. Use `merged` with `deploy: false` + `config-preview` validation by default. Follow-up: When is `overridden` acceptable? Only when 100% of fabric intent is owned by Git in a strictly controlled greenfield CI/CD model.', difficulty: 'Intermediate' },
      { q: 'How do you guarantee idempotency when writing custom Python scripts against NDFC REST endpoints?', a: 'B1-B2: Always query current state with GET first, compare against desired parameters, and only issue PUT/POST/deploy when an actual difference exists. Senior Detail: Repeated `POST` calls fail with duplicate resource errors (`409`/`400`), and unnecessary `deploy` triggers waste switch NXAPI cycles and audit noise. Implement a read-diff-write loop keying on `vrfName` / `networkName` / `serialNumber` and check `config-preview` before triggering `config-deploy`. Follow-up: Why should automation also verify exact OpenAPI schemas per ND version? Wrapper fields and auth methods (JWT vs API keys) evolve across ND 3.x and 4.1+.', difficulty: 'Senior' },
      { q: 'Design a safe GitOps CI/CD rollback mechanism when an automated NDFC pipeline succeeds on 15 switches in FAB-ALPHA and fails on 3 Border/Leaf switches.', a: 'B1-B2: Halt further fabric rollouts, revert the intent change in Git, and re-deploy the reverted intent (or NX-OS checkpoint) to restore consistency across all 18 switches. Senior Detail: Because 15 switches already received the new intent while 3 did not, the fabric is split-state. Immediately freeze subsequent stages (`FAB-BETA`), check whether the 3 failures are benign (`mgmt0` timeout) or systemic (TCAM/syntax error). If systemic, revert the Git PR to the previous commit, run `state: merged` + `config-preview` to verify the rollback diff restores prior state on the 15 switches, and deploy in reverse order. Follow-up: What pre-pipeline artifact protects against catastrophic controller DB loss? An automated Unified Backup triggered before major schema/fabric pipelines.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Nexus Dashboard Developer & REST API Portal (DevNet)', url: REFS.ndDevNet },
      { label: 'Cisco NDFC REST API & Ansible Automation Guides', url: REFS.ndfcDocs }
    ]
  });

  // =========================================================================
  // 12. ms5d2c-ndfc-incidents-and-failure-cases
  // =========================================================================
  addTopic(cisco, CAT, SUB_NDFC, {
    id: 'ms5d2c-ndfc-incidents-and-failure-cases',
    title: 'Controller Incidents (UI Green vs Data-Plane Broken, Stale Inventory, Partial Deploy, Controller Unavailable)',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Diagnose and recover from four high-severity Nexus Dashboard / NDFC incident archetypes—UI green while packets drop, stale cached inventory after switch RMA, partial multi-switch deployment failures, and total ND-CLUSTER-01 unavailability.',
    tags: ['Incidents', 'UI Green Data-Plane Broken', 'Stale Inventory', 'Partial Deploy', 'Controller Outage', 'RMA'],
    overview: 'At Principal Engineer level, controller mastery is tested when tools contradict reality. Four incident patterns dominate enterprise ND/NDFC escalations: (1) **UI Green vs Data-Plane Broken** (Compliance reports `In-Sync` while VXLAN packets drop silently), (2) **Stale Inventory / RMA Serial Mismatch** (a replaced switch breaks NDFC serial-keyed state), (3) **Partial Multi-Switch Deploy** (half a vPC or MSD pair gets updated while the partner fails), and (4) **Total Controller Unavailability** (`ND-CLUSTER-01` loses quorum during an active fabric incident, forcing controlled emergency CLI survival without later poisoning reconciliation).',
    keyConcepts: [
      { term: 'Incident 1: UI Green (`In-Sync`) vs Data-Plane Broken', detail: 'NDFC Config Compliance only compares Intended vs Running CLI. Silent data-plane outages—such as ISN MTU drops, unprogrammed ASIC TCAM, BGP `Idle` peers, or wrong remote BGW Route-Target—leave NDFC green. Always pivot immediately to NX-OS Operational verification (`show bgp l2vpn evpn`, `show nve peers`, `ethanalyzer`).' },
      { term: 'Incident 2: Stale Inventory & Hardware RMA Reconciliation', detail: 'NDFC keys switch identity by **chassis Serial Number** and management IP. Swapping a failed Nexus 9300 during an RMA without using NDFC’s **RMA Replacement** workflow leaves orphaned serial entries, stuck `Unreachable` badges, and stale POAP/vPC bindings.' },
      { term: 'Incident 3: Partial Deploy Leaving Asymmetric vPC / MSD State', detail: 'If `Deploy` updates `FAB-ALPHA-L1` with VLAN 110 and fails on `FAB-ALPHA-L2`, vPC suspends VLAN 110 or blackholes dual-homed server flows. Similarly, deploying `FAB-ALPHA` without `FAB-BETA` in `MSD-EUROFORGE` breaks end-to-end inter-site forwarding.' },
      { term: 'Incident 4: Controller Unavailable During Live Switch Incident', detail: 'If `ND-CLUSTER-01` is down (2-of-3 nodes lost), **existing EVPN forwarding stays intact**. If an emergency switch fix cannot wait for ND recovery, log the exact CLI commands applied via SSH/console so you can adopt them cleanly into NDFC (`Recalculate`) once quorum returns.' }
    ],
    architectureDetails: [
      {
        term: 'Four-Archetype Controller Incident Playbook',
        title: 'Four-Archetype Controller Incident Playbook',
        detail: 'EuroForge Incident Response Decision Tree:\n```\n[Symptom] -> UI Green / Traffic Down  -> Pivot to Plane 5 (NVE/BGP/MTU/ASIC)\n          -> RMA / Stale Inventory    -> Use NDFC RMA workflow (Serial swap)\n          -> Partial vPC/MSD Deploy   -> Freeze, fix blocked peer, re-sync pair\n          -> ND-CLUSTER-01 Down       -> Do NOT panic-reboot all 3 nodes!\n                                         Check etcd/quorum; log any emergency CLI\n```'
      },
      {
        term: 'RMA Workflow Preservation of Intent',
        title: 'RMA Workflow Preservation of Intent',
        detail: 'Using NDFC’s built-in **RMA** action (`Actions > RMA`) maps the failed switch’s existing role, POAP serial replacement, policy objects, and VRF/Network attachments onto the new chassis serial number cleanly—avoiding manual re-attachment of hundreds of VLANs.'
      },
      {
        term: 'Precondition & Risk Warning',
        title: 'Precondition & Risk Warning',
        detail: 'During a partial `ND-CLUSTER-01` outage, never force-delete and re-discover a whole fabric to clear a stale switch badge, and never delete a switch from inventory before capturing its attachments. Deleting a live fabric object destroys stored intent history and forces a risky brownfield re-import.'
      },
      {
        term: 'Deterministic Rollback Strategy',
        title: 'Deterministic Rollback Strategy',
        detail: 'Before executing emergency CLI while `ND-CLUSTER-01` is unavailable, create `checkpoint emergency-pre-fix` on the affected switch and record every command in the incident ticket. When `ND-CLUSTER-01` quorum recovers, run `Resync` **before** any `Deploy`, inspect `Side-by-Side Diff`, and either adopt the fix into NDFC or gracefully revert the switch back to controller intent.'
      }
    ],
    cliConfigs: [
      {
        title: 'Emergency Operational Triage When UI Shows In-Sync Yet Data-Plane Fails (Simulated evidence)',
        label: 'Emergency Operational Triage When UI Shows In-Sync Yet Data-Plane Fails (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (`FAB-ALPHA-L1` / `BGW1`) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! NDFC UI is 100% green In-Sync, yet hosts in VLAN 110 across FAB-ALPHA <-> FAB-BETA fail!
show nve peers
show nve vni 30110 detail
show bgp l2vpn evpn vni 30110
ping 10.102.254.254 source 10.101.254.254 df-bit packet-size 9000
! Result reveals DF-bit jumbo drop at 9000B -> ISN-CORE router MTU misconfigured at 1500B!`
      },
      {
        title: 'Documented Emergency Switch Fix During ND-CLUSTER-01 Outage for Clean Re-Sync (Simulated evidence)',
        label: 'Documented Emergency Switch Fix During ND-CLUSTER-01 Outage for Clean Re-Sync (Simulated evidence)',
        platform: 'Cisco NX-OS 10.4(x) (`FAB-ALPHA-L2`) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Executed ONLY while ND-CLUSTER-01 is offline (quorum lost) during P1 incident:
checkpoint pre-p1-nd-offline
configure terminal
  interface Ethernet1/18
    description P1-TEMP-ISOLATE-FAULTY-NIC-INC9941
    shutdown
! Log exact stanza in INC9941 ticket!
! When ND-CLUSTER-01 recovers: Run Resync -> update Eth1/18 policy in NDFC -> Recalculate (no blind Deploy!)`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): DF-bit jumbo ping (`9000B`) exposes an `ISN-CORE` MTU drop invisible to NDFC’s green Compliance UI, while the `pre-p1-nd-offline` checkpoint and logged emergency CLI allow clean `Resync` adoption once `ND-CLUSTER-01` recovers.',
    comparisonTable: {
      title: 'NDFC / ND Controller Incident Archetypes & Recovery Playbook',
      headers: ['Incident Archetype', 'False Symptom / Trap', 'Root Diagnostic Action', 'Safe Recovery Path'],
      rows: [
        ['UI Green, Data-Plane Broken', '`In-Sync` green badge', 'Check `show nve peers`, EVPN RIB, DF-bit MTU', 'Fix physical/ISN/protocol fault; leave config intact'],
        ['Stale Inventory / RMA', 'Switch `Unreachable` / serial mismatch', 'Verify `show inventory` serial vs NDFC DB', 'Execute NDFC `RMA` replacement workflow'],
        ['Partial Multi-Switch Deploy', 'Job partially done; vPC VLAN suspended', 'Check per-switch Deploy logs & `show vpc`', 'Fix blocked peer; re-deploy partner or revert pair'],
        ['Controller Unavailable', 'UI/API down (`< 2/3` quorum)', 'Verify switch data plane still up; check `acs health`', 'Recover ND cluster; log any emergency CLI for Resync']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Hardware RMA replaced FAB-ALPHA-L3 chassis, new switch booted with old IP, but NDFC refuses config push',
        causes: [
          'NDFC inventory record is still bound to the failed chassis’s old serial number (`FDO000001L3`), rejecting the new chassis serial (`FDO000009L3`).',
          'Engineer manually pasted old startup-config instead of using NDFC’s `RMA` replacement workflow.'
        ],
        resolution: [
          'Run NDFC’s official `RMA` device replacement workflow mapping old serial -> new serial so all VRF/Network attachments and policies transfer intact.',
          'Run `Recalculate` + `Preview` and deploy to bring the replacement chassis `In-Sync`.'
        ]
      },
      {
        symptom: 'Network NET-APP-110 deployed cleanly to FAB-ALPHA-L1 but failed on vPC peer FAB-ALPHA-L2, suspending port-channel11 VLAN 110',
        causes: [
          '`FAB-ALPHA-L2` hit an NXAPI lock or transient `mgmt0` reachability drop mid-deployment, creating vPC Type-1 VLAN asymmetry.'
        ],
        resolution: [
          'Verify `mgmt0` reachability and clear stuck config sessions (`show configuration session summary`) on `FAB-ALPHA-L2`.',
          'Re-run `Deploy` specifically for `FAB-ALPHA-L2` (or roll back `FAB-ALPHA-L1` if `L2` hardware is down) and verify `show vpc consistency-parameters global`.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Four-Scenario Controller Incident Simulation',
      objectives: ['Break the "UI Green = Network Healthy" assumption', 'Execute safe RMA, partial-deploy, and ND-offline recovery runbooks'],
      steps: [
        'Given a green `In-Sync` `MSD-EUROFORGE` dashboard with broken inter-site reachability, list the 5 Plane-5 NX-OS commands to isolate an ISN MTU drop vs BGP EVPN route drop.',
        'Walk through the NDFC `RMA` replacement steps for `FAB-ALPHA-L3` and explain why deleting the switch from inventory first causes unnecessary rework.',
        'Practice the offline-controller emergency CLI logging protocol so `ND-CLUSTER-01` reconciles cleanly without reverting the P1 fix upon quorum restoration.'
      ]
    },
    interviewQA: [
      { q: 'When ND-CLUSTER-01 loses all three nodes during an outage, what happens to existing VXLAN EVPN traffic in FAB-ALPHA and FAB-BETA?', a: 'B1-B2: Existing traffic keeps forwarding normally because ND/NDFC is an out-of-band management plane, not in the data or BGP control path. Senior Detail: Hardware VTEP encapsulation, Spine iBGP Route Reflectors, OSPF/IS-IS underlay, and Multi-Site BGW eBGP sessions run autonomously on NX-OS switches. Only new provisioning, POAP, compliance polling, and telemetry ingestion pause while ND is down. Follow-up: Should engineers panic and immediately re-install ND from scratch if 2 nodes reboot? No—recover the existing nodes first to restore quorum without losing recent DB state.', difficulty: 'Foundation' },
      { q: 'Why should you use NDFC’s built-in RMA replacement workflow instead of deleting a failed Leaf from inventory and discovering the new one as a fresh switch?', a: 'B1-B2: Deleting a switch erases all its VRF, Network, port, and Freeform policy attachments inside NDFC. Senior Detail: NDFC anchors switch intent—every VLAN/port attachment, vPC pairing, and custom policy—to the chassis serial number. The `RMA` workflow transfers that entire intent graph seamlessly from the failed serial number to the replacement serial number so one `Deploy` restores the exact personality. Follow-up: What happens if you paste an old backup manually without running RMA in NDFC? NDFC flags a serial mismatch / unreachable old node.', difficulty: 'Intermediate' },
      { q: 'Describe how a partial multi-switch deployment failure on a vPC leaf pair causes a live data-plane blackhole, and how you triage it.', a: 'B1-B2: Updating only one vPC peer with a new VLAN/Network creates a vPC Type-1 mismatch that suspends the VLAN across the vPC port-channel. Senior Detail: If `Deploy` adds `NET-APP-110` on `FAB-ALPHA-L1` but fails on `FAB-ALPHA-L2`, `L1` advertises/forwards VLAN 110 while `L2` lacks it—causing vPC consistency checks to suspend VLAN 110 on `L2`’s member ports or drop hashed return frames. Immediately check per-switch deploy error logs, clear any NXAPI lock on `L2`, and re-deploy `L2` (or roll back `L1` if `L2` is offline). Follow-up: Which command confirms vPC symmetry once fixed? `show vpc consistency-parameters global` and `show vpc brief`.', difficulty: 'Senior' },
      { q: 'During a P1 incident while ND-CLUSTER-01 is completely unreachable, you must apply an emergency BGP route-map fix via SSH on FAB-BETA-BGW1. Walk through your exact pre-edit, during-outage, and post-ND-recovery steps.', a: 'B1-B2: Snapshot the switch first, log every emergency CLI command, and when ND returns, Resync and adopt the fix into NDFC before any deployment. Senior Detail: (1) Run `checkpoint pre-p1-nd-offline` on `FAB-BETA-BGW1`; (2) apply and test the minimal BGP fix and paste the exact stanza into the P1 ticket; (3) once `ND-CLUSTER-01` recovers quorum, immediately place a temporary deploy freeze on `FAB-BETA` and run `Resync` so NDFC flags `Out-of-Sync` cleanly; (4) either encode the BGP fix into an NDFC Policy Object/`Recalculate` (if permanent) or execute controlled rollback via NDFC after traffic restoration. Follow-up: What happens if another team clicks `Deploy` right after ND boots before you update NDFC intent? NDFC wipes your P1 BGP fix.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco NDFC RMA, Compliance & Troubleshooting Guide', url: REFS.ndfcDocs },
      { label: 'Cisco Nexus Dashboard Cluster Recovery & Administration Guide', url: REFS.ndDocs }
    ]
  });

})();
