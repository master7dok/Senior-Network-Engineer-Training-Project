/**
 * Batch 5D.1 Cisco Catalyst SD-WAN Expert Masterclass — Module 1 (25 Topics):
 * - Subcategory 1: sdwan-arch-planes (13 topics, IDs sdwan5d1-arch-*)
 * - Subcategory 2: sdwan-identities-onboarding (12 topics, IDs sdwan5d1-onb-*)
 *
 * Governance notes:
 * - All CLI outputs, packet traces, API JSON, and fixtures are Simulated evidence (Device tested: 0).
 * - All IP addresses use RFC 1918 / RFC 5737 synthetic documentation ranges only.
 * - Zero employer data, zero secrets, zero credentials, zero verify=False.
 * - Complements (does not duplicate) sdwan-control-plane-omp, sdwan-bfd-aar-policies,
 *   cisco-sdwan-appqoe-zbfw, and cisco-sdwan-tloc-omp-bfdfailover.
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
    id: 'sdwan-expert-masterclass',
    name: 'Cisco Catalyst SD-WAN Expert Masterclass',
    icon: '🌐',
    summary: 'Senior/Principal-level Cisco Catalyst SD-WAN (20.12+/17.12+) architecture, 4-plane separation, platform sizing, hosting models, PKI, automated onboarding, NAT/STUN traversal, firewall matrices, and deep control-plane troubleshooting.'
  };

  const SUB_ARCH = {
    id: 'sdwan-arch-planes',
    name: 'SD-WAN Architecture, Control Planes, Platforms & Blueprints',
    summary: 'Enterprise WAN evolution, Manager/Controller/Validator internals, 4-plane failure domains, hosting models, cEdge vs vEdge, Catalyst 8200/8300/8500/8000V sizing, 20.12+ terminology, 50-site manufacturing blueprint, and multivendor tradeoffs.'
  };

  const SUB_ONB = {
    id: 'sdwan-identities-onboarding',
    name: 'SD-WAN Identities, PKI, Onboarding & Control-Plane Triage',
    summary: 'System IP/Site ID/Org Name design, automated vs Enterprise CA PKI, SUDI/TPM whitelist sync, PnP/ZTP and air-gapped bootstrap, DTLS vs TLS control tunnels, Validator HA, Controller Groups, NAT/STUN, certificate rotation, firewall matrices, and stuck-state triage.'
  };

  const REFS = {
    sdwanCvd: 'https://www.cisco.com/c/en/us/td/docs/solutions/CVD/SDWAN/cisco-sdwan-design-guide.html',
    sdwanDeploy: 'https://www.cisco.com/c/en/us/td/docs/routers/sdwan/configuration/sdwan-xe-gs-book/install-overview.html',
    sdwanTerms: 'https://www.cisco.com/c/en/us/td/docs/routers/sdwan/configuration/sdwan-xe-gs-book/cisco-sdwan-rebranding.html',
    sdwanSystemIp: 'https://www.cisco.com/c/en/us/td/docs/routers/sdwan/configuration/system-interface/vedge-20-x/systems-interfaces-book/system-ip.html',
    sdwanCerts: 'https://www.cisco.com/c/en/us/td/docs/routers/sdwan/configuration/sdwan-xe-gs-book/hardware-and-software-installation.html',
    sdwanFirewall: 'https://www.cisco.com/c/en/us/td/docs/routers/sdwan/configuration/sdwan-xe-gs-book/firewall-ports-for-sdwan-deployments.html',
    sdwanPnp: 'https://www.cisco.com/c/en/us/td/docs/routers/sdwan/configuration/sdwan-xe-gs-book/sdwan-xe-gs-book_chapter_0100.html',
    c8200Ds: 'https://www.cisco.com/c/en/us/products/collateral/routers/catalyst-8200-series-edge-platforms/nb-06-cat8200-series-edge-plat-ds-cte-en.html',
    c8300Ds: 'https://www.cisco.com/c/en/us/products/collateral/routers/catalyst-8300-series-edge-platforms/datasheet-c78-744088.html',
    c8500Ds: 'https://www.cisco.com/c/en/us/products/collateral/routers/catalyst-8500-series-edge-platforms/datasheet-c78-744089.html',
    c8000vDs: 'https://www.cisco.com/c/en/us/products/collateral/routers/catalyst-8000v-edge-software/datasheet-c78-744100.html',
    sdwanCloud: 'https://www.cisco.com/c/en/us/td/docs/routers/sdwan/configuration/cloudonramp/ios-xe-17/cloud-onramp-book-xe/m-cloud-onramp-for-iaas.html',
    sdwanCluster: 'https://www.cisco.com/c/en/us/td/docs/routers/sdwan/configuration/sdwan-xe-gs-book/manage-vmanage-cluster.html',
    sdwanTshoot: 'https://www.cisco.com/c/en/us/support/docs/routers/sd-wan/214509-troubleshoot-control-connections.html',
    rfc1918: 'https://www.rfc-editor.org/rfc/rfc1918',
    rfc4301: 'https://www.rfc-editor.org/rfc/rfc4301',
    rfc5280: 'https://www.rfc-editor.org/rfc/rfc5280',
    rfc5389: 'https://www.rfc-editor.org/rfc/rfc5389',
    rfc5737: 'https://www.rfc-editor.org/rfc/rfc5737',
    rfc6347: 'https://www.rfc-editor.org/rfc/rfc6347',
    rfc8446: 'https://www.rfc-editor.org/rfc/rfc8446',
    rfc9147: 'https://www.rfc-editor.org/rfc/rfc9147'
  };

  // =========================================================================
  // SUBCATEGORY 1: sdwan-arch-planes (13 topics)
  // =========================================================================

  // 1. Enterprise WAN Evolution: Legacy MPLS/DMVPN vs Cisco Catalyst SD-WAN
  addTopic(cisco, CAT, SUB_ARCH, {
    id: 'sdwan5d1-arch-evolution-vs-mpls',
    title: 'Enterprise WAN Evolution: Legacy MPLS/DMVPN vs Cisco Catalyst SD-WAN',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Compare legacy MPLS, Phase-3 DMVPN, and Cisco Catalyst SD-WAN across transport independence, cryptographic lifecycle, routing scale, application steering, and operational total cost of ownership.',
    tags: ['SD-WAN', 'MPLS', 'DMVPN', 'WAN Architecture', 'Migration', 'TCO'],
    overview: 'Traditional **MPLS** networks bind enterprise routing and SLA guarantees tightly to a single carrier, while **DMVPN** adds encrypted overlay flexibility over broadband at the cost of manual NHRP, IKEv2/IPsec PSK/PKI rotation, and rigid hop-by-hop routing policies. **Cisco Catalyst SD-WAN** separates the control, management, orchestration, and data planes—treating MPLS, DIA broadband, and 5G/LTE as interchangeable underlays under centralized PKI, automated IPsec key rotation, and SLA-driven **Application-Aware Routing (AAR)**.',
    keyConcepts: [
      { term: 'Transport Independence & Active/Active Usage', detail: 'In legacy MPLS + broadband backup designs, expensive backup circuits sit idle behind floating static routes or BGP local-preference. Catalyst SD-WAN binds all transports simultaneously into a unified **TLOC fabric**, using per-tunnel BFD loss/latency/jitter probing to steer critical traffic dynamically across active circuits.' },
      { term: 'Centralized Policy vs CLI Drift', detail: 'DMVPN requires per-spoke PBR, PfRv3, and ACL tuning that drifts across hundreds of routers. Catalyst SD-WAN compiles business intent (topology, VPN segmentation, QoS, AAR) centrally on the Manager and pushes consistent **OMP policies** via Controllers without touching underlay routing tables.' },
      { term: 'Operational Risk Shift', detail: 'Migrating off MPLS lowers circuit cost per Mbps and speeds site turn-up, but shifts responsibility for **ISP underlay SLA variance, MTU/fragmentation, controller PKI availability, and security stack integration** (DIA/SASE) onto the enterprise network engineering team.' }
    ],
    architectureDetails: [
      { term: 'Control-Plane Scale & Routing Convergence', title: 'Control-Plane Scale & Routing Convergence', detail: 'MPLS CE routers maintain BGP peerings only to carrier PEs; DMVPN hubs terminate NHRP and IGP/BGP adjacencies from every spoke. Catalyst SD-WAN offloads overlay route distribution to redundant **Controllers (vSmart)** running **OMP** (TCP/UDP control tunnels), decoupling spoke count from mesh routing adjacencies while supporting hierarchical hub-and-spoke or partial-mesh topologies.' },
      { term: 'Cryptographic Key Lifecycle', title: 'Cryptographic Key Lifecycle', detail: 'Legacy DMVPN frequently suffers from static pre-shared keys or manual IKEv2 rekey windows. Catalyst SD-WAN authenticates every edge via X.509 device certificates on the control plane and automatically exchanges **IPsec ESP data-plane keys over OMP**—eliminating per-pair IKEv1/IKEv2 negotiation storms across full-mesh overlays.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Replacing MPLS directly with public Internet DIA assumes your SaaS and DC hubs can absorb encrypted IPsec overhead (typically 50–80 bytes depending on NAT-T/cipher) and regional ISP peering latency. Never decommission MPLS circuits at latency-sensitive plants before running a **30-day dual-transport BFD telemetry baseline**.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Deploy Catalyst SD-WAN as an **overlay bridge behind existing MPLS CE/core routers** using Service-Side BGP/OSPF handoffs and AS-Path prepending or route-metric preference. Keep legacy MPLS routing live with higher administrative priority during pilot waves so rollback requires only flipping one route-map/metric at the site core switch.' }
    ],
    cliConfigs: [
      {
        title: 'Legacy DMVPN vs Catalyst SD-WAN Overlay State Check (Simulated evidence)',
        label: 'Legacy DMVPN vs Catalyst SD-WAN Overlay State Check (Simulated evidence)',
        platform: 'Cisco IOS-XE 17.12 (Catalyst 8300 cEdge) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! === Legacy DMVPN Spoke Check ===
show dmvpn | include #|UP
show crypto ikev2 sa | include Tunnel-id|Status
! Observation: Requires per-peer IKEv2 negotiation and NHRP registration

! === Catalyst SD-WAN cEdge Equivalent ===
show sdwan control connections | tab
show sdwan omp tlocs | include tloc|encap|color|state
show sdwan bfd sessions | include site|color|state|detect
! Expected: Control plane UP to Manager/Controllers; IPsec keys distributed via OMP`
      },
      {
        title: 'Coexistence Migration Check — Service-Side BGP vs OMP (Simulated evidence)',
        label: 'Coexistence Migration Check — Service-Side BGP vs OMP (Simulated evidence)',
        platform: 'Cisco IOS-XE 17.12 (Catalyst 8300 cEdge) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show ip route vrf 10 10.200.0.0 255.255.0.0
show sdwan omp routes vpn 10 10.200.0.0/16 detail
show ip bgp vpnv4 vrf 10 summary
! Verify mutual redistribution tags prevent routing loops between legacy MPLS and SD-WAN`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show sdwan control connections` shows DTLS/TLS `up` to Manager and Controllers, `show sdwan bfd sessions` confirms active IPsec data tunnels across both `mpls` and `biz-internet` colors without manual IKEv2 PSK configuration, and service-side BGP prefixes show distinct loop-prevention tags during MPLS coexistence.',
    comparisonTable: {
      title: 'Legacy MPLS vs DMVPN Phase-3 vs Cisco Catalyst SD-WAN',
      headers: ['Dimension', 'Legacy MPLS L3VPN', 'DMVPN Phase-3 (IOS-XE)', 'Cisco Catalyst SD-WAN'],
      rows: [
        ['Transport Dependency', 'Single carrier SLA backbone', 'Any IP transport', 'Any IP transport (active/active TLOCs)'],
        ['Crypto Key Exchange', 'Unencrypted (unless GETVPN)', 'IKEv2/IPsec per tunnel pair', 'OMP-based automated IPsec key exchange'],
        ['App SLA Steering', 'Static QoS queues only', 'PfRv3 (complex, fragile)', 'Centralized AAR + per-tunnel BFD'],
        ['Segmentation Scale', 'Carrier-managed VRFs', 'VRF-Lite / manual GRE', 'End-to-end VPN/VRF carried in OMP'],
        ['Operations Model', 'CLI + Carrier tickets', 'Per-router CLI templates', 'Centralized Manager API + Policy']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Dual-transport site stays pinned to MPLS even during peak saturation while DIA broadband sits idle',
        causes: ['AAR policy SLA thresholds are too tight for broadband RTT/jitter, causing fallback to default transport.', 'Missing NAT-T/UDP 12346-12426 permit on local broadband firewall preventing BFD tunnel establishment.'],
        resolution: ['Inspect `show sdwan app-route sla-class` and 24-hour BFD latency/loss history in Manager before tightening SLA thresholds.', 'Verify `show sdwan bfd sessions` shows `up` on `biz-internet` color; remediate upstream NAT/ACL blocks before moving production traffic.']
      },
      {
        symptom: 'Asymmetric routing and TCP drops during MPLS-to-SD-WAN pilot migration',
        causes: ['Legacy MPLS CE and new cEdge both advertise the same branch subnet into the LAN core without consistent route-tagging or preference.', 'One direction traverses stateful firewall on legacy hub while return traffic enters directly via SD-WAN.'],
        resolution: ['Enforce a single active exit per site/VRF using BGP Local-Pref/MED or OSPF cost paired with redistribution tags.', 'Run traceroute bidirectionally from branch LAN host to DC app server inside VRF 10 and confirm symmetric path before removing legacy routes.']
      }
    ],
    labExercise: {
      title: 'Lab: WAN Architecture Migration Readiness Matrix',
      objectives: ['Map transport costs, encryption overhead, and SLA gaps for a branch moving from MPLS to hybrid MPLS+DIA SD-WAN', 'Design a zero-outage rollback path using service-side BGP metrics'],
      steps: [
        'Inventory 3 representative sites (HQ, Factory, Small Office) with bandwidth, SaaS mix, and latency tolerance.',
        'Calculate IPsec ESP + NAT-T overhead on a 1500-byte MTU DIA circuit and document effective TCP MSS (`1360` bytes conservative baseline).',
        'Write the exact route-map/tag criteria allowing instant fallback to legacy MPLS CE if DIA BFD loss exceeds 2% for 5 minutes.'
      ]
    },
    interviewQA: [
      { q: 'Why does Catalyst SD-WAN scale IPsec overlays better than full-mesh DMVPN?', a: 'B1-B2: SD-WAN avoids setting up separate IKE security associations for every pair of branches. Senior Detail: In DMVPN, N spokes require pairwise IKEv2 negotiations and complex NHRP hub state. Catalyst SD-WAN separates authentication from data forwarding: edges establish persistent DTLS/TLS control tunnels only to redundant Controllers, and IPsec SA keys/TLOCs are exchanged inside OMP updates—eliminating pairwise IKE negotiation storms.', difficulty: 'Senior' },
      { q: 'What hidden operational cost catches enterprises off guard when migrating from MPLS to DIA-heavy SD-WAN?', a: 'B1-B2: Troubleshooting ISP routing and broadband outages becomes the customer team’s job instead of one MPLS carrier. Senior Detail: Multi-carrier DIA introduces variable peering, asymmetrical middle-mile latency, carrier-grade NAT (CGNAT), and higher SaaS/SSE security enforcement requirements. Without automated BFD telemetry, DIA health baselines, and local break-out security design, MTTR rises sharply compared to managed MPLS.', difficulty: 'Principal' },
      { q: 'How do you keep routing loops out of a site running legacy MPLS and Catalyst SD-WAN side by side?', a: 'B1-B2: Tag routes when redistributing between OMP and BGP/OSPF so they cannot loop back into the origin protocol. Senior Detail: Set distinct route tags/communities at the service-side handoff, adjust BGP Local-Preference/AS-Path prepending or OMP preference so only one plane is preferred per prefix, and apply prefix-list filters on both the MPLS CE and cEdge during dual-connected migration waves.', difficulty: 'Senior' },
      { q: 'When is keeping a dedicated MPLS circuit justified alongside broadband SD-WAN?', a: 'B1-B2: For mission-critical sites like factories, hospitals, or trading floors that need guaranteed low jitter and carrier SLAs. Senior Detail: Broadband Internet provides cheap capacity for bulk/SaaS flows, but cannot contractually guarantee packet loss or end-to-end latency across autonomous systems. A hybrid MPLS + DIA design reserves MPLS for voice, OT/MES telemetry, and ERP traffic while offloading cloud/bulk flows onto DIA via AAR.', difficulty: 'Senior' }
    ],
    references: [
      { label: 'Cisco Catalyst SD-WAN Design Guide (CVD)', url: REFS.sdwanCvd },
      { label: 'RFC 4301 — Security Architecture for the Internet Protocol', url: REFS.rfc4301 }
    ]
  });

  // 2. Catalyst SD-WAN Manager (vManage): Single-Tenant vs Cluster, HA, API & Plane Boundaries
  addTopic(cisco, CAT, SUB_ARCH, {
    id: 'sdwan5d1-arch-manager-vmanage',
    title: 'Catalyst SD-WAN Manager (vManage): Single-Tenant vs Cluster, HA, API & Plane Boundaries',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Architect Catalyst SD-WAN Manager (formerly vManage) for high availability, cluster quorum, REST API automation, RBAC separation, and strict management-plane isolation.',
    tags: ['SD-WAN', 'Manager', 'vManage', 'Cluster', 'HA', 'REST API', 'Management Plane'],
    overview: '**Cisco Catalyst SD-WAN Manager** (formerly vManage) is the single-pane-of-glass management plane for device onboarding, configuration groups/templates, policy authoring, certificate lifecycle, monitoring, and REST API automation. Crucially, Manager is **not** in the live packet-forwarding path or OMP route-reflection path: if all Manager nodes go offline temporarily, existing Controllers and WAN edges continue forwarding user traffic seamlessly.',
    keyConcepts: [
      { term: 'Standalone vs 3-Node / 6-Node Cluster', detail: 'A standalone Manager node is a single point of failure for provisioning and telemetry. Production enterprise clusters deploy a **minimum of 3 nodes** (odd quorum for Neo4j graph DB, Kafka messaging, and Elasticsearch statistics) scaling horizontally to 6+ nodes for thousands of WAN edges.' },
      { term: 'Quorum & Split-Brain Protection', detail: 'Because Manager clusters rely on distributed state stores, inter-node latency must stay strictly below **100 ms RTT** (ideally <10–20 ms inside one region or paired AZs). Losing two nodes in a 3-node cluster breaks write quorum—leaving data plane intact but halting config pushes until quorum is restored.' },
      { term: 'REST API & Automation Surface', detail: 'Manager exposes versioned HTTPS REST APIs (`/dataservice/*`) secured by `JSESSIONID` + `X-XSRF-TOKEN` (or token-based auth). Production automation should enforce **least-privilege API service accounts**, TLS certificate validation (never disabling TLS verification), and read-only tokens for monitoring scrapers.' }
    ],
    architectureDetails: [
      { term: 'Internal Database & Service Separation', title: 'Internal Database & Service Separation', detail: 'Manager splits state across specialized engines: **Configuration DB** (Neo4j graph storing templates, devices, policies), **Statistics DB** (Elasticsearch/OpenSearch storing DPI, BFD, interface metrics), and **Messaging Bus** (Kafka). Oversized DPI collection without retention tuning can exhaust disk IOPS and destabilize cluster UI responsiveness.' },
      { term: 'Control Connections to Edges & Controllers', title: 'Control Connections to Edges & Controllers', detail: 'Each edge device maintains **one permanent DTLS/TLS control connection** to Manager (primarily for NETCONF/YANG config pushes, software upgrades, and alarms). In a cluster, edges distribute across Manager personas, while Controllers connect to all active Manager nodes.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never upgrade Manager **cluster nodes out of order** or place cluster inter-node traffic across high-latency WAN links (>100 ms). A split-brain database corruption event requires rebuilding from verified config-db backups and re-syncing device inventory.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Before every software upgrade or major Configuration Group rollout, capture an automated **configuration database backup (`request nms configuration-db backup`)** plus VM snapshots (only for standalone or synchronized full-cluster cold snapshots). Test API changes against a staging tenant or dry-run template preview first.' }
    ],
    cliConfigs: [
      {
        title: 'Manager Cluster Health & Service Status Verification (Simulated evidence)',
        label: 'Manager Cluster Health & Service Status Verification (Simulated evidence)',
        platform: 'Catalyst SD-WAN Manager 20.12 CLI — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show control local-properties | include personality|organization-name|system-ip|certificate-validity
show cluster-status
request nms application-server status
request nms configuration-db status
request nms statistics-db status
! Verify all 3 cluster members report UP and Neo4j/Kafka/Stats DBs are healthy`
      },
      {
        title: 'Manager Backup & Edge Control Connection Audit (Simulated evidence)',
        label: 'Manager Backup & Edge Control Connection Audit (Simulated evidence)',
        platform: 'Catalyst SD-WAN Manager 20.12 CLI — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
request nms configuration-db backup path /home/admin/backup-pre-chg
show control connections | include vedge|vsmart|vbond|up
show control connections-history | tab
! Confirm backup archive exists off-box before executing any cluster change`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show cluster-status` lists 3 cluster members in `READY/ACTIVE` state with synchronized Configuration DB and Messaging Server personas, while `show control connections` confirms active connections to Controllers, Validator, and WAN edges.',
    troubleshooting: [
      {
        symptom: 'Manager UI becomes sluggish or shows "503 Service Unavailable" while branch traffic still flows normally',
        causes: ['Statistics DB (Elasticsearch/OpenSearch) disk utilization exceeded 85–90%, triggering read-only index locks.', 'Cluster node lost quorum or inter-node VPN0/private interface suffered packet drops.'],
        resolution: ['Run `show disk` and `request nms statistics-db status`; prune old DPI/flow indices or expand dedicated stats volume.', 'Verify inter-node RTT and `show cluster-status` on all 3 nodes; restore degraded cluster member before pushing templates.']
      },
      {
        symptom: 'Config push fails with NETCONF lock or template attachment timeout on a single cEdge',
        causes: ['Stale Manager-to-edge control tunnel flapping behind asymmetric NAT or MTU blackhole.', 'Operator left an interactive CLI edit session open on the cEdge (`config-transaction`).'],
        resolution: ['Confirm `show sdwan control connections` on the cEdge shows Manager `up` with zero recent resets.', 'Clear stuck NETCONF session or abort stale `config-transaction` on the edge, then re-push the template/config group.']
      }
    ],
    labExercise: {
      title: 'Lab: Manager 3-Node Cluster Design & Failure Matrix',
      objectives: ['Map out the 3-node cluster IP plan (cluster-internal vs VPN 0 transport vs OOB VPN 512)', 'Document exact impact when 1 node vs 2 nodes fail'],
      steps: [
        'Assign RFC 1918 private IPs for inter-node cluster traffic (`10.250.10.11-13/24`) separate from VPN 0 public control reachability (`203.0.113.11-13/28` doc range) and VPN 512 OOB (`192.168.100.11-13/24`).',
        'Verify RTT budget (<100 ms, target <20 ms) and firewall permits for Kafka, Neo4j, and HTTPS cluster replication.',
        'Build a failure-mode table showing forwarding impact, API write impact, and recovery procedure for 1-node loss vs 2-node loss.'
      ]
    },
    interviewQA: [
      { q: 'Does a full Manager (vManage) outage drop live enterprise traffic across WAN branches?', a: 'B1-B2: No, branches keep forwarding user traffic because Manager is only the management plane. Senior Detail: Data-plane IPsec tunnels and OMP route tables run independently on WAN edges and Controllers (vSmart). During a Manager outage you lose provisioning, GUI/API visibility, and automated telemetry—only control/data plane outages or expired certificates affect forwarding.', difficulty: 'Senior' },
      { q: 'Why do production Catalyst SD-WAN Manager clusters require 3 nodes instead of 2?', a: 'B1-B2: Two nodes cannot safely agree on which one is right if the link between them breaks. Senior Detail: Distributed stores like Neo4j/Kafka require an odd-numbered quorum (`N/2 + 1`). A 2-node cluster has no tie-breaker and risks split-brain corruption; 3 nodes tolerate 1 complete node failure while maintaining majority write quorum.', difficulty: 'Senior' },
      { q: 'What separates Manager cluster-internal traffic from VPN 0 control traffic in hardened designs?', a: 'B1-B2: Internal database syncing uses a dedicated private network while WAN edges talk to VPN 0. Senior Detail: Isolating cluster DB replication (Neo4j/Kafka/Stats) onto a non-routable private interface prevents WAN edge bursts or public-facing ACL errors from disrupting quorum, reduces exposed attack surface, and keeps latency deterministic.', difficulty: 'Principal' },
      { q: 'Which security practice is mandatory when calling the Manager `/dataservice` REST API from Python pipelines?', a: 'B1-B2: Always verify TLS certificates and use least-privilege RBAC accounts rather than admin credentials. Senior Detail: Never disable TLS certificate verification in scripts, store API credentials in a secret vault, handle both `JSESSIONID` cookie and `X-XSRF-TOKEN` header renewal cleanly, and separate read-only monitoring roles from write-enabled change-automation roles.', difficulty: 'Senior' }
    ],
    references: [
      { label: 'Manage Cisco Catalyst SD-WAN Manager Cluster', url: REFS.sdwanCluster },
      { label: 'Cisco Catalyst SD-WAN Design Guide (CVD)', url: REFS.sdwanCvd }
    ]
  });

  // 3. Catalyst SD-WAN Controller (vSmart): OMP Route Reflection, Policy Enforcement & Scale
  addTopic(cisco, CAT, SUB_ARCH, {
    id: 'sdwan5d1-arch-controller-vsmart',
    title: 'Catalyst SD-WAN Controller (vSmart): OMP Route Reflection, Policy Enforcement & Scale',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Engineer redundant Catalyst SD-WAN Controller (vSmart) pairs for Overlay Management Protocol (OMP) route reflection, centralized policy enforcement, IPsec key distribution, and high-scale branch fabrics.',
    tags: ['SD-WAN', 'Controller', 'vSmart', 'OMP', 'Centralized Policy', 'Route Reflection'],
    overview: 'The **Cisco Catalyst SD-WAN Controller** (formerly vSmart) is the centralized **control plane**—architecturally analogous to a BGP Route Reflector combined with a policy compiler and IPsec key broker. It holds zero user data-plane traffic; instead, every WAN edge establishes permanent **DTLS/TLS control tunnels** to at least two Controllers to exchange OMP routes, TLOCs, service routes, and encrypted data-plane keys.',
    keyConcepts: [
      { term: 'OMP Route Reflection Without Full Mesh', detail: 'Instead of edges peering directly with every other edge, each edge sends its local service routes and TLOCs once over OMP to its Controllers. Controllers run best-path selection (default sending up to 4 ECMP paths) and reflect approved routes downstream—collapsing `O(N^2)` control-plane peering to `O(N)`.' },
      { term: 'Centralized Policy Enforcement Point', detail: 'All **Centralized Control Policies** (hub-and-spoke, regional mesh, VPN extranet, TLOC filtering) and **Centralized Data Policies** (delivered to edges via OMP) are evaluated and enforced through the Controllers. Control policies change what routes are advertised *before* reaching edges.' },
      { term: 'IPsec Data-Plane Key Broker', detail: 'WAN edges generate IPsec ESP encryption keys locally and advertise them inside OMP **TLOC attributes** over the encrypted DTLS/TLS control channel. Controllers reflect those keys to authorized peers—eliminating IKEv1/IKEv2 negotiation across the WAN.' }
    ],
    architectureDetails: [
      { term: 'Active-Active Redundancy & Graceful Restart', title: 'Active-Active Redundancy & Graceful Restart', detail: 'Deploy Controllers in **even redundant pairs** (minimum 2 per region/fabric, scaling to 4–8+ for large deployments). Every edge connects to `max-control-connections` Controllers simultaneously. If *all* Controllers fail simultaneously, **OMP Graceful Restart** allows edges to continue forwarding on cached routes/keys for a configurable timer (default 12 hours) while retrying control connectivity.' },
      { term: 'Policy Consistency Across Controller Pairs', title: 'Policy Consistency Across Controller Pairs', detail: 'All Controllers in the same policy domain **must** receive identical centralized policies from Manager. If one Controller has a stale or missing policy attachment, branches receive inconsistent routing views depending on which Controller wins OMP tie-breakers.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never place Controllers directly inline with user data traffic or oversubscribe vCPU/RAM on hypervisors hosting Controllers. Memory exhaustion during a full WAN flap can delay OMP route recalculation and cause silent policy convergence stalls across thousands of sites.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Before activating a new centralized control policy, test it on a **scoped site-list** or lab Controller pair first. Retain the previous active policy name in Manager so rollback is a single policy deactivation/reactivation pushing prior OMP state within seconds.' }
    ],
    cliConfigs: [
      {
        title: 'Controller OMP Peering & Scale Health (Simulated evidence)',
        label: 'Controller OMP Peering & Scale Health (Simulated evidence)',
        platform: 'Catalyst SD-WAN Controller 20.12 CLI — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show omp summary
show omp peers | include PEER|DOMAIN|SITE|STATE
show omp routes received | count
show omp tlocs | count
show policy from-vmanage
! Expected: All WAN edges in state UP; identical policy revision pushed from Manager`
      },
      {
        title: 'Verify Centralized Policy Effect on Outbound Edge Routes (Simulated evidence)',
        label: 'Verify Centralized Policy Effect on Outbound Edge Routes (Simulated evidence)',
        platform: 'Catalyst SD-WAN Controller 20.12 CLI — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show omp routes vpn 10 10.50.0.0/16 advertised peer 10.100.1.101
show omp tlocs advertised peer 10.100.1.101 | include tloc|color|encap|status
show control connections | include vedge|vmanage|vbond|up
! Confirms control policy filters/sets next-hop TLOC before route hits branch edge`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show omp summary` reports healthy route/TLOC counts matching fleet scale, all peers show `up` in `show omp peers`, and `show policy from-vmanage` matches the expected centralized control/data policy version across every Controller in the pair.',
    troubleshooting: [
      {
        symptom: 'Branches exhibit split routing where half the sites reach a DC hub directly and half loop or drop',
        causes: ['Centralized policy pushed cleanly to Controller-1 but failed or remained stale on Controller-2.', 'Edges in different Controller Groups have inconsistent `send-path-limit` or OMP preference values.'],
        resolution: ['Compare `show policy from-vmanage` on every Controller node in the domain.', 'Re-activate the centralized policy from Manager to force identical policy compilation and verify `show omp routes advertised` matches on both Controllers.']
      },
      {
        symptom: 'High CPU spike on Controllers after ISP regional outage affects 200 branches simultaneously',
        causes: ['Rapid TLOC/OMP withdrawal and re-advertisement storm with aggressive BFD/hold timers.', 'Under-provisioned vCPU/RAM or noisy neighbor on ESXi/KVM host running the Controller VM.'],
        resolution: ['Reserve dedicated vCPU/RAM with zero oversubscription on hypervisors hosting Controllers.', 'Verify OMP graceful restart timers and distribute branches across Controller Groups to shrink per-Controller blast radius.']
      }
    ],
    labExercise: {
      title: 'Lab: Controller Policy Verification & Graceful Restart Resilience',
      objectives: ['Trace an OMP route from ingress cEdge to Controller to egress cEdge', 'Verify forwarding continuity during simulated Controller isolation'],
      steps: [
        'Inspect `show sdwan omp routes vpn 10` on Branch-A and record the received `FROM PEER` Controller System IP and `TLOC` attributes.',
        'Trace the matching route on Controller-1 using `show omp routes received` and `show omp routes advertised`.',
        'Document the OMP Graceful Restart timer (`show sdwan omp summary`) and confirm how long cached data tunnels survive when both Controllers are unreachable.'
      ]
    },
    interviewQA: [
      { q: 'How is a Catalyst SD-WAN Controller (vSmart) architecturally similar to a BGP Route Reflector?', a: 'B1-B2: It collects routes from every branch and redistributes them so branches do not have to peer with each other. Senior Detail: Like a BGP RR, the Controller terminates control sessions from all edges in an `O(N)` star, executes best-path/ECMP selection (default 4 paths), enforces centralized routing policy, and reflects approved OMP routes + TLOCs + IPsec keys—without sitting in the data forwarding path.', difficulty: 'Senior' },
      { q: 'What happens to live branch traffic if both Controllers become completely unreachable?', a: 'B1-B2: Existing traffic keeps flowing for hours thanks to cached routes and Graceful Restart. Senior Detail: Edges enter **OMP Graceful Restart** (default 12 hours), keeping learned OMP routes, TLOCs, and IPsec SAs active while retrying DTLS/TLS connections. New topology changes, new branch onboarding, and key rotations pause until at least one Controller returns.', difficulty: 'Senior' },
      { q: 'Why do Catalyst SD-WAN edges not need IKEv1/IKEv2 negotiation to build IPsec data tunnels?', a: 'B1-B2: Encryption keys are exchanged securely inside OMP through the Controller. Senior Detail: Because every edge already has an authenticated, mutually encrypted DTLS/TLS control tunnel to its Controllers, edges generate symmetric IPsec keys locally and distribute them as attributes of their TLOC advertisements in OMP—avoiding pairwise IKE SA scale issues.', difficulty: 'Principal' },
      { q: 'What risk occurs if two Controllers in the same region have different centralized policies attached?', a: 'B1-B2: Branches can receive conflicting routes depending on which Controller they use. Senior Detail: OMP best-path and policy enforcement happen per Controller. Policy drift between Controllers breaks deterministic hub-and-spoke steering, causes asymmetric paths across stateful firewalls, or silently drops VPN extranet prefixes on a subset of sites.', difficulty: 'Senior' }
    ],
    references: [
      { label: 'Cisco Catalyst SD-WAN Design Guide (CVD)', url: REFS.sdwanCvd },
      { label: 'RFC 6347 — Datagram Transport Layer Security (DTLS)', url: REFS.rfc6347 }
    ]
  });

  // 4. Catalyst SD-WAN Validator (vBond): Orchestration, NAT Traversal, STUN & Public IP Design
  addTopic(cisco, CAT, SUB_ARCH, {
    id: 'sdwan5d1-arch-validator-vbond',
    title: 'Catalyst SD-WAN Validator (vBond): Orchestration, NAT Traversal, STUN & Public IP Design',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Design the Catalyst SD-WAN Validator (formerly vBond) orchestration plane with correct public IP reachability, STUN NAT-discovery behavior, and zero-trust onboarding handoff.',
    tags: ['SD-WAN', 'Validator', 'vBond', 'Orchestration', 'STUN', 'NAT Traversal'],
    overview: 'The **Cisco Catalyst SD-WAN Validator** (formerly vBond) is the orchestration plane and **single initial entry point** for every WAN edge joining the fabric. It authenticates devices against the authorized serial-number whitelist synced from Manager, acts as a **STUN server** to reveal each edge’s public IP/port behind NAT, and distributes the IP addresses of available Managers and Controllers—after which edges keep only a transient/minimal orchestration link unless re-registering.',
    keyConcepts: [
      { term: 'Only Component Requiring Public IP (Directly or 1:1 Static NAT)', detail: 'In Internet-facing fabrics, Validator **must** sit on a publicly reachable IP (or behind a strict 1:1 static NAT with UDP 12346 forwarded and **no PAT**). Edges discover Validator via FQDN DNS resolution (e.g., `vbond.enterprise.example`), allowing dynamic Controller/Manager IP changes without touching branch configs.' },
      { term: 'Built-In STUN & NAT Detection', detail: 'When an edge connects to Validator over DTLS (UDP 12346), Validator inspects the packet’s observed source IP:port and compares it against the private IP:port reported inside the payload. Any mismatch flags the edge as behind NAT and triggers `public-ip:public-port` advertisement inside TLOCs.' },
      { term: 'Whitelist Gatekeeper & `vbond <ip> local`', detail: 'Validator holds **no** user routes or config templates. It verifies **Organization Name**, certificate chain, and chassis/serial number against the whitelist pushed by Manager. On-premises dual-NIC Validators behind 1:1 NAT require the `local` keyword so they bind correctly inside the DMZ.' }
    ],
    architectureDetails: [
      { term: 'Control Plane Handoff Sequence', title: 'Control Plane Handoff Sequence', detail: 'Step 1: Edge resolves Validator FQDN via DNS and opens DTLS UDP 12346. Step 2: Mutual certificate authentication + Org Name match + serial whitelist check. Step 3: Validator replies with Manager and Controller public/private IP lists and performs STUN discovery. Step 4: Edge tears down permanent dependency on Validator (for cEdge/vEdge, Validator maintains minimal keepalive/reconnect role) and builds persistent DTLS/TLS sessions to Manager and Controllers.' },
      { term: 'Multi-Validator HA & Private MPLS Reachability', title: 'Multi-Validator HA & Private MPLS Reachability', detail: 'Always deploy **at least two Validators** in separate failure domains (AZs/DCs) behind a single DNS A-record FQDN returning multiple IPs. If edges connect over **private MPLS** without Internet breakout, advertise Validator reachability into MPLS or deploy private/hybrid Validators accessible over both transports.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never place Validator behind **Symmetric NAT or PAT** where source UDP ports change per destination, and never hardcode raw Validator IPs into Day-0 configs if FQDN is available. Symmetric NAT breaks Validator’s ability to advertise a predictable public port to Controllers and remote edges.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'During Validator IP migration or replacement, **add** the new Validator IP to the DNS A-record first (keep TTL low at 60–300s), verify sync of the authorized serial whitelist from Manager, and wait for edges to register cleanly before draining and removing the old IP from DNS.' }
    ],
    cliConfigs: [
      {
        title: 'Validator Local Properties & Authorized Serial Check (Simulated evidence)',
        label: 'Validator Local Properties & Authorized Serial Check (Simulated evidence)',
        platform: 'Catalyst SD-WAN Validator 20.12 CLI — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show orchestrator local-properties | include personality|organization-name|public-ip|private-ip|certificate
show orchestrator valid-vedges | include CHASSIS|VALID
show orchestrator connections | tab
! Confirm organization-name matches Manager/Controllers and valid-vedges list is populated`
      },
      {
        title: 'Dual-NAT 1:1 Config Pattern on Validator VPN 0 (Simulated evidence)',
        label: 'Dual-NAT 1:1 Config Pattern on Validator VPN 0 (Simulated evidence)',
        platform: 'Catalyst SD-WAN Validator 20.12 CLI — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
system
 system-ip 10.100.0.11
 site-id 100
 organization-name "CORP-PROD-ORG"
 vbond 203.0.113.10 local
!
vpn 0
 interface ge0/0
  ip address 10.250.0.11/24
  tunnel-interface
   encapsulation ipsec
  no shutdown
 ip route 0.0.0.0/0 10.250.0.1
! Note: Firewall maps 203.0.113.10:12346/udp 1:1 static NAT -> 10.250.0.11:12346/udp`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show orchestrator valid-vedges` lists authorized edge chassis/serial pairs as `valid`, `show orchestrator local-properties` shows matching `organization-name` and valid root/device certs, and edges complete STUN discovery cleanly.',
    troubleshooting: [
      {
        symptom: 'New WAN edges fail control setup immediately with `vbond-unreachable` or `STUN` timeout',
        causes: ['Upstream firewall is doing PAT instead of 1:1 static NAT or blocks UDP 12346 inbound to Validator.', 'Edge DNS cannot resolve the Validator FQDN or firewall blocks UDP/53.'],
        resolution: ['Verify `nslookup vbond.enterprise.example` from edge VPN 0 and confirm it returns valid Validator public IPs.', 'Check firewall translation tables for strict 1:1 static NAT on UDP 12346 with zero port translation or ALG inspection.']
      },
      {
        symptom: 'Validator rejects legitimate branch router with `CRTP` / `boardid` / `serial not valid` error',
        causes: ['Device serial list was uploaded to Manager but never pushed/synced to Validator.', 'Mismatched `organization-name` string (case-sensitive!) between edge Day-0 config and Validator certificate OU/O field.'],
        resolution: ['Verify `show orchestrator valid-vedges` on Validator contains the exact chassis ID and serial number; trigger `Send to Controllers` in Manager.', 'Compare `organization-name` character-for-character across Manager, Controllers, Validator, and the edge router.']
      }
    ],
    labExercise: {
      title: 'Lab: Validator NAT Traversal & DNS Failover Audit',
      objectives: ['Differentiate Validator public vs private IP bindings behind a 1:1 DMZ firewall', 'Verify DNS A-record multi-IP failover behavior'],
      steps: [
        'Draw a DMZ diagram showing Validator (`10.250.0.11/24`) mapped 1:1 to public IP `203.0.113.10` (RFC 5737 doc range) with UDP 12346 permitted.',
        'Trace the packet header source IP:port vs payload IP:port for a branch router behind a PAT firewall connecting to Validator.',
        'Write a DNS cutover checklist (TTL=60s) to replace Validator-1 without interrupting existing edge registrations.'
      ]
    },
    interviewQA: [
      { q: 'Why must Validator (vBond) have a public IP or 1:1 static NAT while Manager and Controllers can sometimes stay private?', a: 'B1-B2: Validator is the first door every edge knocks on and must be reachable on a predictable port. Senior Detail: Validator performs STUN discovery and tells edges where Managers and Controllers live. If Validator sits behind PAT, UDP port translation breaks symmetric peer discovery. In hybrid designs, once Validator is reachable publicly, Managers/Controllers can even use private IPs if accessible over private MPLS/VPN or their own 1:1 static NAT.', difficulty: 'Senior' },
      { q: 'What exact security checks does Validator execute before introducing an edge to Controllers?', a: 'B1-B2: It checks the device certificate, Organization Name, and authorized serial number list. Senior Detail: Validator enforces mutual DTLS certificate authentication signed by the trusted Root CA, verifies exact case-sensitive `organization-name` match in the cert subject, and checks chassis ID + serial number against the `valid-vedges` whitelist synced from Manager.', difficulty: 'Senior' },
      { q: 'How does the `local` keyword change Validator’s behavior in `vbond <ip> local`?', a: 'B1-B2: It tells the Validator router that it *is* the Validator itself, not just pointing to one. Senior Detail: Every SD-WAN node runs a `vbond` pointer. Setting `vbond <ip> local` activates the orchestration daemon persona on that interface so it listens for STUN/DTLS registrations from WAN edges, Managers, and Controllers.', difficulty: 'Senior' },
      { q: 'Why is using an FQDN for Validator strongly preferred over configuring raw IP addresses on branch routers?', a: 'B1-B2: An FQDN lets you add, move, or replace Validators in DNS without touching hundreds of branches. Senior Detail: Raw IPs force manual template/bootstrap edits during DC migrations or cloud re-IPing. Using an FQDN with multiple A-records provides zero-touch failover and clean lifecycle migrations across regions.', difficulty: 'Senior' }
    ],
    references: [
      { label: 'Cisco Catalyst SD-WAN Getting Started — Validator/Components', url: REFS.sdwanDeploy },
      { label: 'RFC 5389 — Session Traversal Utilities for NAT (STUN)', url: REFS.rfc5389 }
    ]
  });

  // 5. 4-Plane Architecture: Management, Control, Data & Orchestration Failure Domains
  addTopic(cisco, CAT, SUB_ARCH, {
    id: 'sdwan5d1-arch-plane-separation',
    title: '4-Plane Architecture: Management, Control, Data & Orchestration Failure Domains',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Decompose Cisco Catalyst SD-WAN into its four decoupled architectural planes—Management, Orchestration, Control, and Data—mapping protocols, blast radii, and outage survivability matrices.',
    tags: ['SD-WAN', '4-Plane Architecture', 'Blast Radius', 'Failure Domains', 'Design'],
    overview: 'A defining strength of **Cisco Catalyst SD-WAN** is strict **4-plane separation**. Unlike monolithic routers where management UI hangs, control-plane bugs, and data forwarding share one fate, SD-WAN isolates **Orchestration (Validator)**, **Management (Manager)**, **Control (Controller)**, and **Data (WAN Edge)**—so engineers can predict *exactly* what keeps working and what degrades during any single-plane outage.',
    keyConcepts: [
      { term: 'Survivability Hierarchy', detail: 'Data plane (WAN edges forwarding user IPsec packets) survives **Manager outage indefinitely**, **Validator outage indefinitely** (for already-connected edges), and **Controller outage up to the OMP Graceful Restart timer** (default 12 hours). Only edge hardware loss, underlay failure, or expired certs immediately drop traffic.' },
      { term: 'Protocol & Transport Mapping', detail: 'Orchestration/Control/Management run over **DTLS (UDP 12346–12426)** or **TLS (TCP 23456–23536)** using NETCONF, OMP, and STUN. Data plane runs over **IPsec ESP (UDP 4500/12346–12426)** or GRE with **BFD** liveness probing inside every tunnel.' },
      { term: 'Distinct Security Boundaries', detail: 'Compromising a single branch edge does **not** grant access to Manager’s database or let the edge forge routes for unauthorized VPNs if centralized policies and zero-trust certificates are enforced. Control traffic never crosses inside user VRFs/VPNs—it terminates strictly in **VPN 0** (transport) or OOB **VPN 512**.' }
    ],
    architectureDetails: [
      { term: 'Failure Domain Coupling Risks', title: 'Failure Domain Coupling Risks', detail: 'Logical plane separation fails if architects **physically collocate** Manager, Controllers, and Validators on the *same* single hypervisor, *same* power PDU, *same* DC subnet, or *same* ISP circuit. Always distribute redundant pairs across separate Availability Zones, hosts, and power/network spines.' },
      { term: 'VPN 0 vs VPN 512 vs Service VPNs', title: 'VPN 0 vs VPN 512 vs Service VPNs', detail: '**VPN 0** carries underlay transport and control/data tunnels. **VPN 512** is strictly for out-of-band management (SSH/SNMP/syslog/API) and never participates in OMP. **VPNs 1–511 & 513–65527** isolate enterprise user/OT/guest data-plane VRFs.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'A **shared certificate expiry** (Root CA or Controller cert) is the #1 event that cuts across *multiple* planes simultaneously—preventing Validator auth, Controller OMP refresh, and Manager config pushes in one wave. Treat PKI monitoring as a Tier-0 availability control.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'When troubleshooting or changing plane boundaries, isolate *one plane at a time*: verify VPN 0 underlay reachability first, then Orchestration/STUN, then Control/OMP, and finally Data/BFD/IPsec. Never bounce all planes or clear all control connections blindly across a production hub.' }
    ],
    cliConfigs: [
      {
        title: '4-Plane Health Snapshot on a cEdge Router (Simulated evidence)',
        label: '4-Plane Health Snapshot on a cEdge Router (Simulated evidence)',
        platform: 'Cisco IOS-XE 17.12 (Catalyst 8300 cEdge) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! 1) Orchestration Plane (Validator)
show sdwan control connections | include vbond
! 2) Management Plane (Manager)
show sdwan control connections | include vmanage
! 3) Control Plane (Controllers + OMP)
show sdwan control connections | include vsmart
show sdwan omp summary | include operstate|peers|routes
! 4) Data Plane (BFD/IPsec Tunnels)
show sdwan bfd summary
show sdwan tunnel statistics | include interface|tx|rx`
      },
      {
        title: 'Verify VPN 0 / VPN 512 / Service VPN Isolation (Simulated evidence)',
        label: 'Verify VPN 0 / VPN 512 / Service VPN Isolation (Simulated evidence)',
        platform: 'Cisco IOS-XE 17.12 (Catalyst 8300 cEdge) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show vrf
show ip interface brief | include GigabitEthernet|Tunnel
show sdwan control local-properties | include wan-interfaces|port-hop`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): Output maps cleanly to all four planes: Validator (`vbond`), Manager (`vmanage`), two Controllers (`vsmart`), OMP `up` peers, and active BFD IPsec tunnels across VPN 0 transports with strict separation from VPN 512 and Service VPNs.',
    comparisonTable: {
      title: 'Catalyst SD-WAN 4-Plane Failure Impact Matrix',
      headers: ['Plane', 'Primary Component', 'Control Protocol', 'Impact if Down (Existing Edges)', 'Impact on New Branches'],
      rows: [
        ['Management', 'Manager (vManage)', 'NETCONF / HTTPS', 'None on forwarding; no GUI/API/changes', 'Cannot onboard or push templates'],
        ['Orchestration', 'Validator (vBond)', 'DTLS / STUN', 'Minimal (keeps forwarding)', 'Blocked from joining fabric'],
        ['Control', 'Controller (vSmart)', 'OMP over DTLS/TLS', 'Survives up to Graceful Restart timer (12h)', 'Cannot learn routes or IPsec keys'],
        ['Data', 'WAN Edge (cEdge/vEdge)', 'IPsec ESP + BFD', 'Immediate local site/hub traffic drop', 'N/A (endpoint device)']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Engineers report "SD-WAN is down" because Manager GUI is unreachable, even though branches pass traffic',
        causes: ['Conflating Management Plane outage with Data Plane outage.', 'No out-of-band monitoring distinguishing synthetic user probes from Manager UI status.'],
        resolution: ['Verify live forwarding via ICMP/app probes across Service VPNs and inspect `show sdwan bfd summary` directly via SSH/VPN 512.', 'Restore Manager cluster quorum calmly without rebooting healthy Controllers or WAN edges.']
      },
      {
        symptom: 'Control plane is UP to Controllers, yet two sites cannot pass user data packets',
        causes: ['Data-plane IPsec UDP ports blocked by intermediate firewall while DTLS control port succeeded.', 'MTU blackhole dropping 1500-byte encapsulated ESP packets while small OMP control packets pass.'],
        resolution: ['Check `show sdwan bfd sessions` for `down` tunnels and inspect `show sdwan tunnel statistics` drops.', 'Test DF-bit ICMP pings across VPN 0 (`ping 198.51.100.1 size 1472 df-bit`) and permit IPsec NAT-T/UDP ports.']
      }
    ],
    labExercise: {
      title: 'Lab: 4-Plane Failure Simulation & Blast-Radius Audit',
      objectives: ['Map every component and port to its exact SD-WAN plane', 'Verify zero hidden coupling in a dual-DC topology'],
      steps: [
        'Draw a 4-layer architecture diagram separating Manager, Validator, Controller, and WAN Edge across two DC Availability Zones.',
        'Mark shared failure points (hypervisor cluster, root CA cert, DNS server, NTP server, ISP circuit).',
        'Write a 4-step triage runbook ordering recovery checks from Data Plane impact down to Management Plane UI.'
      ]
    },
    interviewQA: [
      { q: 'If you lose Manager, Validator, and both Controllers simultaneously at 2:00 AM, what happens to active branch calls and ERP traffic?', a: 'B1-B2: Active traffic keeps running temporarily thanks to cached routes and encryption keys on the WAN edges. Senior Detail: Data forwarding persists until the OMP Graceful Restart timer expires (default 12 hours) or a branch reboots/loses its underlay IPsec session. No new sites can join, no route updates propagate, and no policies can be pushed until control/orchestration return.', difficulty: 'Principal' },
      { q: 'How can a well-designed logical 4-plane SD-WAN still fail all at once?', a: 'B1-B2: Through shared underlying infrastructure like one hypervisor, one ISP, or an expired Root CA certificate. Senior Detail: Common-mode failures violate physical diversity: running all controllers on one vCenter cluster/PDU, relying on a single DNS zone with no secondary, or letting an enterprise Root/Controller certificate expire simultaneously collapses multiple planes together.', difficulty: 'Principal' },
      { q: 'Why does Catalyst SD-WAN reserve VPN 0 and VPN 512 instead of mixing control and user traffic in one VRF?', a: 'B1-B2: To keep underlay, out-of-band management, and user data strictly isolated. Senior Detail: VPN 0 isolates WAN transports and encrypted tunnel endpoints, VPN 512 keeps SSH/SNMP/syslog out of OMP and Internet reachability, and Service VPNs (1–511, 513+) carry segmented enterprise traffic with zero cross-leak unless explicitly authorized by policy.', difficulty: 'Senior' },
      { q: 'Why can OMP control connections stay `UP` while data-plane BFD tunnels stay `DOWN`?', a: 'B1-B2: Control and data planes can take different paths or use different ports and packet sizes. Senior Detail: Control tunnels terminate on Controllers (often TCP 23456 or DTLS UDP 12346), whereas data tunnels run edge-to-edge IPsec ESP over UDP 12346–12426 / 4500. A firewall blocking direct branch-to-branch UDP, NAT mismatch, or an MTU blackhole will kill BFD data tunnels while leaving control connections healthy.', difficulty: 'Senior' }
    ],
    references: [
      { label: 'Cisco Catalyst SD-WAN Design Guide (CVD)', url: REFS.sdwanCvd },
      { label: 'Cisco SD-WAN Troubleshoot Control Connections', url: REFS.sdwanTshoot }
    ]
  });

  // 6. Hosting Models: Cisco Cloud, AWS/Azure Customer-Managed, On-Premises Air-Gapped & MSP
  addTopic(cisco, CAT, SUB_ARCH, {
    id: 'sdwan5d1-arch-hosting-models',
    title: 'Hosting Models: Cisco Cloud, AWS/Azure Customer-Managed, On-Premises Air-Gapped & MSP',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Evaluate Cisco-Hosted Cloud, customer-managed AWS/Azure IaaS, on-premises air-gapped DC, and MSP multi-tenant controller hosting models across security compliance, sovereignty, upgrades, and cost.',
    tags: ['SD-WAN', 'Hosting Models', 'Cisco Cloud', 'AWS', 'Azure', 'On-Premises', 'Air-Gapped'],
    overview: 'Before deploying a single WAN edge, architects must choose **where the Management, Orchestration, and Control planes live**. Cisco supports four primary hosting models—**Cisco-Hosted Cloud** (most common), **Customer-Managed Public Cloud (AWS/Azure)**, **On-Premises / Air-Gapped Data Center**, and **MSP Multi-Tenant**—each trading operational burden against data sovereignty, upgrade control, and strict network isolation.',
    keyConcepts: [
      { term: 'Cisco-Hosted Cloud (SaaS Control)', detail: 'Cisco operates the Manager, Controllers, and Validators in AWS/Azure/FedRAMP regions with automated HA, backups, and patching. Customers gain fastest time-to-value and reduced ops overhead, while retaining control over upgrade scheduling windows and firewall allowlists.' },
      { term: 'On-Premises & Air-Gapped Constraints', detail: 'Defense, banking, OT/SCADA, and sovereign-cloud environments often forbid public-cloud controller hosting. On-premises deployments require **dedicated hypervisors, Enterprise Root CA PKI, manual PnP/bootstrap (no Cisco ZTP cloud), manual upgrade staging, and independent DR sites**.' },
      { term: 'Customer-Managed AWS/Azure IaaS', detail: 'Enterprises run official Catalyst SD-WAN controller AMIs/VHDs inside their own cloud subscriptions—gaining full control over VPC peering, encryption keys, private links, and change windows, while owning OS patching, snapshot backups, and HA automation themselves.' }
    ],
    architectureDetails: [
      { term: 'Compliance & Sovereignty Tradeoffs', title: 'Compliance & Sovereignty Tradeoffs', detail: 'Check regulatory mandates early: GDPR data residency, FedRAMP High, HIPAA, or national energy/rail OT isolation rules determine whether Cisco Cloud telemetry metadata is permitted or whether **region-pinned/on-prem** hosting is mandatory.' },
      { term: 'Upgrade & Lifecycle Ownership', title: 'Upgrade & Lifecycle Ownership', detail: 'In Cisco Cloud, Cisco executes underlying infra lifecycle and coordinates controller upgrades via Portal requests. In On-Prem/Customer-Cloud models, the customer owns the **strict upgrade sequence**: Validator → Manager → Controllers → WAN Edges, plus hypervisor/VM resource scaling.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Do **not** deploy On-Premises controllers into a single data center without a secondary DR host/AZ. Losing that DC’s controllers removes all control-plane recovery and template pushes precisely during a disaster event.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Treat hosting-model migration (e.g., On-Prem to Cisco Cloud) as a **controller-replacement project**: deploy new cloud controllers with synced serial lists and PKI trust chains, add new Validator FQDN entries, migrate pilot sites incrementally, and retain old controllers in read-only standby for 14 days post-cutover.' }
    ],
    cliConfigs: [
      {
        title: 'Cloud/On-Prem Hosting Reachability Check (Simulated evidence)',
        label: 'Cloud/On-Prem Hosting Reachability Check (Simulated evidence)',
        platform: 'Cisco IOS-XE 17.12 (Catalyst 8300 cEdge) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Verify DNS resolution & VPN 0 reachability to chosen hosting model
show ip dns view
ping 203.0.113.10 source GigabitEthernet0/0/0 repeat 5
show sdwan control local-properties | include organization-name|vbond|port-hop
show sdwan control connections | include peer-type|public-ip|private-ip|state`
      },
      {
        title: 'Air-Gapped On-Premises Trust-Chain Verification (Simulated evidence)',
        label: 'Air-Gapped On-Premises Trust-Chain Verification (Simulated evidence)',
        platform: 'Catalyst SD-WAN Manager 20.12 CLI — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show certificate root-ca-cert | include Issuer:|Subject:|Not After
show control local-properties | include certificate-validity|certificate-status
! Air-gapped sites must carry Enterprise Root CA manually (no public ZTP dependency)`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): DNS resolves Validator FQDN cleanly within VPN 0, controller public/private IPs match the chosen hosting model, and root CA certificate chain validates locally even with zero public Internet ZTP access in air-gapped deployments.',
    comparisonTable: {
      title: 'Catalyst SD-WAN Controller Hosting Model Comparison',
      headers: ['Criteria', 'Cisco-Hosted Cloud', 'Customer AWS/Azure', 'On-Prem / Air-Gapped', 'MSP Multi-Tenant'],
      rows: [
        ['Infra & Ops Effort', 'Low (Cisco managed)', 'Medium-High (Customer IaaS)', 'High (Hardware + DR + PKI)', 'Low (MSP managed)'],
        ['Air-Gapped / OT Ready', 'No', 'No (unless private region)', 'Yes (Full isolation)', 'Usually No'],
        ['Upgrade Control', 'Scheduled via Cisco', 'Full customer control', 'Full customer control', 'MSP window'],
        ['PKI Default', 'Cisco Automated CA', 'Auto or Enterprise CA', 'Enterprise CA mandatory', 'Shared/Dedicated CA'],
        ['DR Responsibility', 'Cisco multi-AZ SLA', 'Customer IaC/multi-AZ', 'Customer secondary DC', 'MSP SLA']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Air-gapped on-premises edges never complete onboarding and log continuous HTTPS lookups to `ztp.cisco.com`',
        causes: ['Factory-default cEdge attempts Cisco PnP/ZTP over the Internet when no local Day-0 bootstrap file is provided.', 'Enterprise Root CA certificate was omitted from the bootstrap package.'],
        resolution: ['Provide explicit manual/USB `ciscosdwan.cfg` bootstrap containing local Validator IP/FQDN, Org Name, and Enterprise Root CA.', 'Disable unused PnP cloud discovery once local bootstrap is confirmed healthy.']
      },
      {
        symptom: 'Customer-managed AWS Controllers lose cluster sync after VPC Security Group update',
        causes: ['Inbound rules between Manager private cluster subnets accidentally dropped Kafka/Neo4j ports.', 'Elastic IP/NAT association changed after instance stop/start without static binding.'],
        resolution: ['Audit AWS Security Groups / Azure NSGs for bidirectional private cluster subnet permits.', 'Pin static Elastic IPs to Validator/Controller VPN 0 ENIs and verify `show cluster-status`.']
      }
    ],
    labExercise: {
      title: 'Lab: Hosting Model Selection Decision Matrix',
      objectives: ['Score Cisco Cloud vs AWS/Azure vs On-Premises against compliance, latency, and team size criteria', 'Document exact DR and PKI dependencies for an air-gapped factory site'],
      steps: [
        'Define 5 decision weights: Data Sovereignty (30%), Ops Team Capacity (25%), Upgrade Control (20%), DR Resilience (15%), TCO (10%).',
        'Score two scenarios: (A) Global Retail SaaS-first enterprise; (B) National defense/energy OT air-gapped network.',
        'List the mandatory manual prerequisites when selecting On-Premises Air-Gapped over Cisco Cloud.'
      ]
    },
    interviewQA: [
      { q: 'Why do most commercial enterprises pick Cisco-Hosted Cloud over running Controllers on-premises?', a: 'B1-B2: It eliminates buying servers, maintaining VMware HA, and doing routine controller backups and patching. Senior Detail: Cisco Cloud provides multi-AZ SLA resilience, automated PKI workflows, integrated Cisco PnP/ZTP onboarding, and lower operational overhead—letting network architects focus on overlay policy, segmentation, and site cutovers instead of VM lifecycle.', difficulty: 'Senior' },
      { q: 'What forces an organization to choose On-Premises Air-Gapped hosting despite the higher operational cost?', a: 'B1-B2: Strict regulatory, defense, or OT security rules forbidding external cloud connections. Senior Detail: Environments subject to strict data sovereignty, zero-Internet air-gaps (power grids, classified labs), or custom internal CA mandates cannot use `ztp.cisco.com` or Cisco Cloud metadata planes. They trade convenience for full physical, cryptographic, and upgrade custody.', difficulty: 'Principal' },
      { q: 'What single mistake ruins disaster recovery in an on-premises Catalyst SD-WAN deployment?', a: 'B1-B2: Putting all controllers in one data center with no backup site. Senior Detail: Even though active data tunnels survive temporarily on cached state, losing the only DC running Manager/Validator/Controllers prevents any recovery, replacement-router onboarding, or policy change during the outage. Always split Validator/Controller/Manager cluster or standby nodes across two geographically distinct failure domains.', difficulty: 'Senior' },
      { q: 'When does Customer-Managed AWS/Azure IaaS make sense over both Cisco Cloud and On-Premises?', a: 'B1-B2: When a company already runs mature cloud infrastructure and wants total control over VPC security, keys, and upgrade timing. Senior Detail: Cloud-mature enterprises with strict InfoSec key-management policies, private DirectConnect/ExpressRoute backbones, and Terraform/IaC pipelines can host controllers directly inside their own tenancy while avoiding on-prem DC hardware refresh cycles.', difficulty: 'Senior' }
    ],
    references: [
      { label: 'Cisco Catalyst SD-WAN Design Guide (CVD)', url: REFS.sdwanCvd },
      { label: 'Cisco Catalyst SD-WAN Cloud OnRamp Documentation', url: REFS.sdwanCloud }
    ]
  });

  // 7. cEdge (IOS-XE SD-WAN) vs Legacy vEdge: Architecture, Migration & Parity Gaps
  addTopic(cisco, CAT, SUB_ARCH, {
    id: 'sdwan5d1-arch-cedge-vs-vedge',
    title: 'cEdge (IOS-XE SD-WAN) vs Legacy vEdge: Architecture, Migration & Parity Gaps',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Compare Cisco IOS-XE SD-WAN (cEdge) architecture against legacy Viptela OS (vEdge), covering packet engines, CLI syntax, feature parity, hardware EoL migration, and dual-mode operations.',
    tags: ['SD-WAN', 'cEdge', 'vEdge', 'IOS-XE', 'Viptela', 'Migration'],
    overview: 'Legacy **vEdge** appliances ran Viptela OS (Linux-based networking stack) and defined early Cisco SD-WAN deployments, while modern **cEdge** routers (Catalyst 8200/8300/8500/8000V, ISR/ASR) run **IOS-XE SD-WAN (Controller Mode)**. Today, legacy vEdge hardware is end-of-life/migrating off, making cEdge the strategic enterprise platform—combining SD-WAN overlay agility with mature IOS-XE QFP hardware forwarding, TrustSec/MACsec, voice/DSP, and native AppQoE.',
    keyConcepts: [
      { term: 'IOS-XE Controller Mode vs Autonomous Mode', detail: 'Every Catalyst 8000 platform ships with a single unified IOS-XE image capable of booting in **Autonomous Mode** (classic router CLI) or **Controller Mode** (`sdwan` overlay managed by Manager). Converting modes requires a wipe/reload and proper DNA licensing.' },
      { term: 'CLI & Show-Command Syntax Shift', detail: 'On vEdge, commands sit at root level (`show omp peers`, `show control connections`). On cEdge IOS-XE, SD-WAN operational commands prefix with **`show sdwan`** (e.g., `show sdwan omp peers`, `show sdwan control connections`), while underlay/routing uses familiar IOS-XE commands (`show ip route vrf 10`).' },
      { term: 'Feature & Hardware Parity Advantages', detail: 'cEdge brings IOS-XE enterprise capabilities vEdge lacked: hardware **QFP crypto acceleration**, **Umbrella/Sig**, **Snort IPS/UTD**, **SSL/TLS proxy**, **AppQoE/DRE**, **MACsec**, and integrated **SRST/voice gateways**—while Manager Configuration Groups simplify day-to-day standardization.' }
    ],
    architectureDetails: [
      { term: 'Daemons & Packet-Path Split on cEdge', title: 'Daemons & Packet-Path Split on cEdge', detail: 'On cEdge, **IOSd** runs traditional routing (BGP/OSPF/VRF) while **SD-WAN control daemons** (`vdaemon`, `ompd`, `ftmd`) handle DTLS/TLS control tunnels and OMP. Data-plane forwarding executes in the **QFP/ESP** (Quantum Flow Processor) or **DPDK/vPath** (on C8000V) for deterministic multi-Gbps IPsec throughput.' },
      { term: 'Configuration Locking & Feature Templates', title: 'Configuration Locking & Feature Templates', detail: 'Unlike vEdge where local CLI edits can coexist with partial templates, cEdge in Controller Mode uses **strict NETCONF/YANG config ownership**: changes pushed from Manager overwrite conflicting CLI lines unless executed in read-only troubleshooting or authorized CLI templates.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'During vEdge-to-cEdge migration, check **encryption ciphers, MTU, BGP timers, and ZBFW/data policy parity** carefully. Some legacy vEdge CLI knobs map differently inside IOS-XE Feature Templates or Configuration Groups, causing subtle NAT/QoS drift if translated blindly.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Migrate sites using **parallel staging**: keep the old vEdge cabled on secondary LAN/WAN switchports with higher BGP metric/AS-Path prepend while burning in the replacement cEdge. Cut over the site core preference in a 15-minute window and preserve the old vEdge powered up for 48 hours for instant physical rollback.' }
    ],
    cliConfigs: [
      {
        title: 'Side-by-Side Operational Commands: vEdge vs cEdge (Simulated evidence)',
        label: 'Side-by-Side Operational Commands: vEdge vs cEdge (Simulated evidence)',
        platform: 'Viptela OS 20.x vs Cisco IOS-XE 17.12 — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! === Legacy vEdge (Viptela OS) ===
show control connections
show omp peers
show bfd sessions
show running-config vpn 10

! === Modern cEdge (IOS-XE SD-WAN Controller Mode) ===
show sdwan control connections
show sdwan omp peers
show sdwan bfd sessions
show running-config | section ip vrf 10`
      },
      {
        title: 'Verify cEdge Controller Mode & Hardware Platform State (Simulated evidence)',
        label: 'Verify cEdge Controller Mode & Hardware Platform State (Simulated evidence)',
        platform: 'Cisco IOS-XE 17.12 (Catalyst 8300 cEdge) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show version | include Mode|Cisco IOS XE
show sdwan control local-properties | include personality|organization-name|uuid
show platform software status control-processor brief
! Expected: Router Operating Mode: Controller-Managed`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show version` confirms `Controller-Managed` mode on cEdge, `show sdwan` commands return identical control/OMP/BFD telemetry fields as legacy vEdge, and control-processor CPU/memory stay healthy.',
    troubleshooting: [
      {
        symptom: 'Operator enters `show omp peers` on a cEdge and gets `% Invalid input detected`',
        causes: ['Habitual vEdge CLI syntax missing the `sdwan` keyword on IOS-XE.', 'Router accidentally booted into Autonomous Mode rather than Controller Mode.'],
        resolution: ['Prefix operational SD-WAN commands with `show sdwan` (`show sdwan omp peers`).', 'Verify `show version | include Mode`; if Autonomous, run `controller-mode enable` only during planned maintenance (wipes config!).']
      },
      {
        symptom: 'Migrated cEdge drops VoIP/SIP calls that worked fine on the replaced vEdge',
        causes: ['IOS-XE NAT/SIP inspection or ZBFW ALG behavior differs from legacy Viptela OS defaults.', 'QoS queuing class-map policy template not mapped identically to physical interface speed/shaper.'],
        resolution: ['Compare active ZBFW/SIP inspection and QoS shaper config on the cEdge against legacy vEdge running-config.', 'Disable unwanted SIP ALG if media/signaling terminates on internal SBCs, and verify egress policy-map drops via `show policy-map interface`.']
      }
    ],
    labExercise: {
      title: 'Lab: vEdge-to-cEdge Migration Parity Audit',
      objectives: ['Translate a legacy vEdge config snippet into IOS-XE cEdge template equivalents', 'Verify zero outage during BGP-preferred dual-router swap'],
      steps: [
        'List 6 operational CLI commands that change prefix between vEdge and cEdge (`control`, `omp`, `bfd`, `app-route`, `certificate`, `tunnel`).',
        'Document the difference between Autonomous Mode and Controller Mode boot behavior on a Catalyst 8300.',
        'Draft a cutover/rollback checklist for swapping one branch vEdge1000 to a Catalyst 8200-1N-4T.'
      ]
    },
    interviewQA: [
      { q: 'What is the fundamental architectural difference between a legacy vEdge and a Catalyst cEdge?', a: 'B1-B2: vEdge runs Viptela OS, while cEdge runs Cisco IOS-XE in Controller Mode on Catalyst/ISR/ASR hardware. Senior Detail: cEdge unifies SD-WAN control daemons (`vdaemon`, `ompd`, `ftmd`) with IOS-XE routing (IOSd) and hardware QFP forwarding, unlocking native enterprise services like Snort IPS, SSL proxy, AppQoE/DRE, MACsec, and integrated voice while using a single universal software image.', difficulty: 'Senior' },
      { q: 'What happens operationally when you run `controller-mode enable` on an Autonomous IOS-XE router?', a: 'B1-B2: It switches the router into SD-WAN mode and erases its local startup configuration. Senior Detail: Switching between Autonomous and Controller Mode triggers a reboot, initializes the SD-WAN YANG/NETCONF datastore, and expects onboarding via PnP/ZTP or a bootstrap `ciscosdwan.cfg` file—so always back up configs and schedule a maintenance window.', difficulty: 'Senior' },
      { q: 'Why do engineers frequently run into subtle surprises during vEdge-to-cEdge hardware refreshes?', a: 'B1-B2: Some CLI defaults for firewalls, NAT, and QoS behave differently between Viptela OS and IOS-XE. Senior Detail: While OMP and overlay routing stay interoperable in mixed vEdge/cEdge fabrics, IOS-XE differs in interface naming, QoS shaping/bandwidth units, ZBFW/SIP inspection defaults, and template variable mapping—requiring pilot-site validation before mass rollout.', difficulty: 'Principal' },
      { q: 'Can legacy vEdge and modern cEdge routers coexist inside the same Catalyst SD-WAN fabric during a multi-year migration?', a: 'B1-B2: Yes, they communicate seamlessly over the same Controllers and OMP fabric. Senior Detail: Both platforms share identical DTLS/TLS control protocols, OMP attributes, and IPsec data-plane framing as long as software versions sit within Cisco’s supported compatibility matrix (e.g., 20.9/20.12 Controllers supporting mixed 17.9/17.12 cEdge and supported vEdge releases).', difficulty: 'Senior' }
    ],
    references: [
      { label: 'Cisco Catalyst SD-WAN Getting Started Guide', url: REFS.sdwanDeploy },
      { label: 'Cisco Catalyst SD-WAN Design Guide (CVD)', url: REFS.sdwanCvd }
    ]
  });

  // 8. Catalyst 8200 & 8300 Branch Sizing: IPsec Throughput, AppQoE, Memory & Licensing
  addTopic(cisco, CAT, SUB_ARCH, {
    id: 'sdwan5d1-arch-platform-c8200-c8300',
    title: 'Catalyst 8200 & 8300 Branch Sizing: IPsec Throughput, AppQoE, Memory & Licensing',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Size Catalyst 8200, 8200L, and 8300 branch edge platforms accurately using IMIX encrypted SD-WAN throughput, AppQoE/UTD RAM ceilings, NIM/SM expansion, and DNA Advantage/Premier tiering.',
    tags: ['SD-WAN', 'Catalyst 8200', 'Catalyst 8300', 'Hardware Sizing', 'AppQoE', 'Licensing'],
    overview: 'Datasheet "CEF throughput" numbers drastically overstate real-world branch capacity once you turn on **IPsec encryption, IMIX packet sizes, NAT, Zone-Based Firewall (ZBFW), Snort IPS (UTD), and SSL proxy**. Proper **Catalyst 8200 / 8200L / 8300** sizing blends *encrypted bidirectional SD-WAN throughput*, *DRAM requirements for integrated security/AppQoE*, *interface density (1G vs 10G SFP+)*, and *DNA licensing tiers (Essentials/Advantage/Premier)*.',
    keyConcepts: [
      { term: 'C8200L vs C8200-1N-4T vs C8300 Families', detail: '**C8200L** suits lean micro-branches (~500 Mbps–1 Gbps class, no UTD/AppQoE container headroom at full load). **C8200-1N-4T** serves small/medium branches (1 Gbps SD-WAN target, 1 NIM slot, 4x1G ports). **C8300** (1RU/2RU, 1N/2N/SM variants) powers large branches and small regional hubs with **10G SFP+**, higher QFP crypto, and container storage.' },
      { term: 'DRAM & SSD Sizing for Security/AppQoE', detail: 'Running SD-WAN routing alone works in 8 GB DRAM. Enabling **UTD (Snort IPS), URL filtering, SSL Proxy, or AppQoE (TCP Optimization/DRE)** requires **16 GB to 32 GB DRAM** plus an M.2 SSD/NVMe module to host IOx containers and DRE caches without exhausting control-plane memory.' },
      { term: 'Bandwidth Licensing & Subscription Tiers', detail: 'Cisco Catalyst SD-WAN licenses combine **bandwidth tier** (T0–T4 / throughput caps) with **feature tier**: **DNA Essentials** (basic overlay/security), **DNA Advantage** (unlimited VPNs, AAR, Cloud OnRamp, AppQoE), and **DNA Premier** (adds Umbrella SIG/advanced security bundles).' }
    ],
    architectureDetails: [
      { term: 'IMIX Bidirectional vs Unidirectional Throughput', title: 'IMIX Bidirectional vs Unidirectional Throughput', detail: 'Datasheets often quote **1400-byte unidirectional** or cleartext figures. Real enterprise branches see **IMIX** (mix of 64/594/1518-byte frames) with full-duplex encrypted traffic. Always size for **at least 30–40% headroom** above peak measured encrypted bandwidth—especially when running ZBFW + DPI + IPS simultaneously.' },
      { term: 'Redundant PSU & Interface Diversity', title: 'Redundant PSU & Interface Diversity', detail: 'C8200-1N-4T uses a single fixed PSU (requiring dual routers for hardware HA at critical sites). C8300 chassis support **dual field-replaceable power supplies**, making them mandatory for flagship offices, hospitals, and plants requiring dual-PDU power resilience.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never deploy **SSL Proxy + Snort IPS** on an 8 GB RAM C8200L expecting full 1 Gbps throughput. Enabling deep packet inspection without sufficient DRAM/vCPU causes severe throughput collapse (often >60% drop) and risks Linux OOM killer terminating IOx security containers.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'If a branch hits QFP crypto or DRAM ceilings after enabling security policies, **decouple heavy inspection immediately**: steer bulk trusted SaaS directly to cloud SSE/Umbrella, disable local SSL Proxy/UTD container cleanly via feature template, and schedule an ordered C8300 hardware upgrade.' }
    ],
    cliConfigs: [
      {
        title: 'Branch Hardware Headroom & Crypto Load Audit (Simulated evidence)',
        label: 'Branch Hardware Headroom & Crypto Load Audit (Simulated evidence)',
        platform: 'Cisco IOS-XE 17.12 (Catalyst 8300 cEdge) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show platform hardware qfp active datapath utilization summary
show memory statistics | include Processor|IOx
show processes cpu sorted | exclude 0.00%
show sdwan policy access-list-counters | include count
! Verify QFP datapath utilization < 70% during peak business hours`
      },
      {
        title: 'AppQoE / IOx Container & License Tier Check (Simulated evidence)',
        label: 'AppQoE / IOx Container & License Tier Check (Simulated evidence)',
        platform: 'Cisco IOS-XE 17.12 (Catalyst 8300 cEdge) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show app-hosting list
show license summary | include Status|DNA
show platform resources
! Confirm adequate DRAM/bootflash/SSD headroom before enabling UTD/AppQoE`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): QFP datapath utilization remains below 70% at peak traffic, `show memory statistics` shows ample free Processor and IOx memory, and `show license summary` displays an authorized DNA Advantage/Premier tier matching deployed features.',
    troubleshooting: [
      {
        symptom: 'Branch on a 1 Gbps DIA circuit tops out around 300 Mbps with high latency after enabling UTD/IPS',
        causes: ['Hardware sized off cleartext/1400B datasheet figure rather than encrypted IMIX + IPS/SSL inspection rate.', 'QFP CPU saturation causing tail-drops and TCP retransmissions.'],
        resolution: ['Inspect `show platform hardware qfp active datapath utilization` during load test.', 'Offload heavy TLS/IPS inspection to cloud SSE (Umbrella/Zscaler) or upgrade platform from C8200L/C8200 to C8300 with appropriate crypto headroom.']
      },
      {
        symptom: 'AppQoE / DRE service fails to start on branch cEdge',
        causes: ['Missing SSD/NVMe storage module required for DRE caching.', 'Platform has only 8 GB DRAM instead of the 16–32 GB minimum for AppQoE containers.'],
        resolution: ['Run `show app-hosting list` and `dir harddisk:` / `show platform resources` to verify SSD presence and free RAM.', 'Install supported M.2 SSD/RAM upgrade or disable AppQoE on undersized micro-branch hardware.']
      }
    ],
    labExercise: {
      title: 'Lab: Branch Platform Sizing Workbook (3 Site Tiers)',
      objectives: ['Select C8200L vs C8200 vs C8300 using encrypted IMIX throughput and security-stack load', 'Validate DRAM, SSD, PSU, and DNA license tier requirements'],
      steps: [
        'Size Site 1 (Small retail, 150 Mbps DIA+LTE, no local IPS, SSE breakout).',
        'Size Site 2 (Medium office, 500 Mbps dual-DIA, ZBFW + Snort IPS + AppQoE).',
        'Size Site 3 (Flagship plant, 2 Gbps MPLS+DIA, dual-PSU HA, 10G SFP+ handoff to core switch).'
      ]
    },
    interviewQA: [
      { q: 'Why should architects never size Catalyst 8200/8300 routers using the headline "CEF throughput" number?', a: 'B1-B2: Headline CEF numbers measure unencrypted large packets with no security features turned on. Senior Detail: Production SD-WAN runs IPsec ESP encryption, NAT, DPI, QoS shaping, and often ZBFW/IPS over smaller IMIX packet distributions. Real-world encrypted throughput can be 40–70% lower than cleartext CEF—always size against Cisco’s official SD-WAN IPsec IMIX benchmarks plus 30–40% growth headroom.', difficulty: 'Senior' },
      { q: 'What hardware components must be upgraded before enabling AppQoE or UTD (Snort IPS) on a Catalyst 8300?', a: 'B1-B2: You typically need extra DRAM (16–32 GB) and an SSD storage module. Senior Detail: UTD/IPS and AppQoE run inside IOx service containers requiring dedicated memory reservations and persistent disk cache (especially for DRE TCP optimization). Running them on a base 8 GB chassis without an SSD either blocks activation or destabilizes control-plane memory.', difficulty: 'Senior' },
      { q: 'When would you choose a Catalyst 8300 over a Catalyst 8200 even if bandwidth is only 400 Mbps?', a: 'B1-B2: When you need redundant power supplies, 10G SFP+ ports, or heavy local security/voice modules. Senior Detail: The C8200-1N-4T has a single PSU and limited NIM density. Manufacturing plants, clinics, and flagship offices needing dual-PDU power redundancy, high-speed SFP+ core uplinks, or SM voice/compute modules require a C8300.', difficulty: 'Senior' },
      { q: 'What separates DNA Essentials from DNA Advantage licensing in Catalyst SD-WAN?', a: 'B1-B2: Essentials covers basic SD-WAN connectivity, while Advantage unlocks advanced routing, unlimited VPNs, and cloud optimization. Senior Detail: DNA Advantage adds unlimited segmented VPNs/VRFs, Application-Aware Routing (AAR), Cloud OnRamp, AppQoE, and richer analytics—features almost every mid-to-large enterprise requires beyond simple site-to-site tunnels.', difficulty: 'Senior' }
    ],
    references: [
      { label: 'Cisco Catalyst 8200 Series Edge Platforms Datasheet', url: REFS.c8200Ds },
      { label: 'Cisco Catalyst 8300 Series Edge Platforms Datasheet', url: REFS.c8300Ds }
    ]
  });

  // 9. Catalyst 8500 & 8500L Hub/DC Edge Architecture: QFP Scale, Tunnel Limits & Redundancy
  addTopic(cisco, CAT, SUB_ARCH, {
    id: 'sdwan5d1-arch-platform-c8500-hub',
    title: 'Catalyst 8500 & 8500L Hub/DC Edge Architecture: QFP Scale, Tunnel Limits & Redundancy',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Engineer high-scale Data Center and regional SD-WAN hubs using Catalyst 8500 / 8500L platforms, balancing QFP crypto limits, IPsec tunnel ceilings, ECMP/BGP peering, and hub redundancy.',
    tags: ['SD-WAN', 'Catalyst 8500', 'Catalyst 8500L', 'Hub Architecture', 'QFP', 'Scale'],
    overview: 'At regional Data Centers and Internet aggregation hubs, branch-class routers quickly exhaust **IPsec tunnel counts, BFD session limits, and QFP crypto ASIC capacity**. The **Cisco Catalyst 8500 Series** (powered by 3rd-gen QFP ASICs, 40G/100G ports) and **8500L** (software-crypto aggregation alternative) deliver tens of gigabits of encrypted overlay aggregation—serving as the resilient spine between thousands of SD-WAN spokes and core DC fabrics.',
    keyConcepts: [
      { term: 'Catalyst 8500 (ASIC QFP) vs 8500L (x86/Software)', detail: 'The **C8500-12X / C8500-20X6C** utilizes custom **QFP hardware ASICs** for ultra-high deterministic IPsec crypto, high PPS, and 40G/100G line-rate aggregation. The **C8500L-8S4X** uses a multi-core x86 architecture at a lower price point—great for moderate DC hubs (~10–20 Gbps) without 100G ASIC cost.' },
      { term: 'IPsec Tunnel & BFD Session Ceiling', detail: 'Every spoke with dual transports (MPLS + DIA) builds **2 to 4 BFD/IPsec tunnels** to *each* Hub router! A 500-site deployment with dual transports immediately drives **1,000–2,000 BFD tunnels per Hub**—making tunnel scale and BFD timer tuning (`1000ms x 7` instead of aggressive `100ms`!) essential to avoid hub CPU spikes.' },
      { term: 'Pair Topology & Horizontal Hub Scaling', detail: 'Always deploy Hubs in **active/active pairs** per DC with independent WAN uplinks and BGP service-side peerings. Beyond ~4,000–6,000 tunnels per hub pair, scale horizontally by adding **Regional Hub pairs** rather than pushing one pair past crypto/control ceilings.' }
    ],
    architectureDetails: [
      { term: 'Transport Color & Hub TLOC Design', title: 'Transport Color & Hub TLOC Design', detail: 'Match hub transport colors carefully to spokes (e.g., `mpls` with `restrict` on private MPLS; `biz-internet` on DIA) so spokes do **not** waste tunnels trying to cross-connect private MPLS directly to public DIA hubs—cutting hub tunnel count by 50% immediately.' },
      { term: 'Service-Side Core Integration & Loop Prevention', title: 'Service-Side Core Integration & Loop Prevention', detail: 'Dual hubs peering BGP/OSPF into DC core switches inside multiple VRFs must apply **consistent Site IDs** (matching `site-id` prevents unnecessary direct hub-to-hub overlay hairpins while enabling DC intra-site routing) and **SoO / route tags** to eliminate redistribution loops.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Do **not** set aggressive sub-second BFD hello timers (`300ms x 3`) on a hub terminating >1,500 tunnels unless explicitly validated on Cisco scale matrices. One micro-burst or ISSU event triggers cascading BFD flap storms that saturate control CPU across the entire region.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'For DC hub upgrades or QFP hardware swaps, **drain one hub gracefully** by lowering OMP preference or prepending AS-Path/TLOC preference via centralized policy before reloading. Confirm traffic shifts cleanly to Hub-2 via QFP utilization and flow counters before touching Hub-1.' }
    ],
    cliConfigs: [
      {
        title: 'DC Hub Scale, Tunnel Count & QFP Check (Simulated evidence)',
        label: 'DC Hub Scale, Tunnel Count & QFP Check (Simulated evidence)',
        platform: 'Cisco IOS-XE 17.12 (Catalyst 8500-12X) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show sdwan bfd summary
show sdwan bfd sessions | count
show platform hardware qfp active datapath utilization summary
show platform hardware qfp active feature ipsec datapath drops
show sdwan omp summary | include routes|tlocs|peers
! Expected: Tunnel/BFD counts well within platform ceiling; zero IPsec crypto drops`
      },
      {
        title: 'Hub Graceful Drain Check — Service-Side BGP & TLOC Preference (Simulated evidence)',
        label: 'Hub Graceful Drain Check — Service-Side BGP & TLOC Preference (Simulated evidence)',
        platform: 'Cisco IOS-XE 17.12 (Catalyst 8500-12X) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show sdwan omp tlocs | include tloc|preference|color|state
show ip bgp vpnv4 all summary
show interfaces HundredGigE0/1/0 | include rate|errors|drops`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show sdwan bfd summary` confirms active sessions match the expected dual-transport spoke math, `show platform hardware qfp active feature ipsec datapath drops` reports zero drops, and both Hub-1 and Hub-2 carry balanced ECMP traffic.',
    troubleshooting: [
      {
        symptom: 'DC Hub intermittently drops BFD tunnels across random branches during morning logon peak',
        causes: ['Too many branches using aggressive BFD timers (`1000ms x 3`) hitting hub interrupt/CPU spikes.', 'Unrestricted colors creating unwanted cross-color mesh tunnels between MPLS and DIA interfaces.'],
        resolution: ['Relax hub-facing BFD multiplier (e.g., `1000ms x 7` on DIA, `1000ms x 5` on MPLS) via centralized/feature template.', 'Apply `restrict` keyword on private `mpls` TLOCs and enforce hub-and-spoke topology policy to eliminate unnecessary spoke tunnels.']
      },
      {
        symptom: 'Spokes hairpin DC traffic through Hub-1 to Hub-2 over the WAN instead of switching inside the DC LAN',
        causes: ['Mismatched `site-id` configured between Hub-1 and Hub-2, tricking SD-WAN into thinking they are separate sites.'],
        resolution: ['Assign the **exact same `site-id`** to redundant hub pairs inside the same Data Center so edges recognize them as co-located and suppress intra-DC WAN tunneling.']
      }
    ],
    labExercise: {
      title: 'Lab: Regional Hub Capacity & Tunnel Math Calculation',
      objectives: ['Calculate exact IPsec/BFD tunnel count for a 600-branch dual-transport fabric', 'Compare C8500-12X vs C8500L-8S4X selection criteria'],
      steps: [
        'Compute total tunnels per hub router for 600 sites with 2 transports each (with vs without `restrict` on private MPLS).',
        'Calculate peak PPS crypto load assuming 500-byte average packets and 15 Gbps aggregate hub throughput.',
        'Document the BGP/TLOC drain sequence to upgrade Hub-1 with zero packet loss across all 600 branches.'
      ]
    },
    interviewQA: [
      { q: 'Why do Catalyst 8500 hub routers require assigning the exact same `site-id` to both routers in a DC pair?', a: 'B1-B2: It stops the two routers from building useless overlay tunnels to each other across the WAN. Senior Detail: When two edges share the same `site-id`, SD-WAN knows they are co-located in one campus/DC and skips establishing DTLS/IPsec data tunnels between them—routing intra-DC traffic natively through the LAN core switches instead of consuming QFP crypto.', difficulty: 'Senior' },
      { q: 'How does omitting the `restrict` keyword on private `mpls` TLOCs hurt hub tunnel scale?', a: 'B1-B2: Spokes try to build extra tunnels from MPLS to public Internet interfaces that can never connect. Senior Detail: Without `restrict`, every TLOC tries to establish BFD/IPsec sessions with every remote color. In a dual-transport hub, that doubles wasted BFD probing, generates endless `down` alarms, and burns control/tunnel table state.', difficulty: 'Senior' },
      { q: 'What is the practical difference between a Catalyst 8500 (12X/20X6C) and a Catalyst 8500L (8S4X)?', a: 'B1-B2: The 8500 uses custom hardware ASICs for massive encrypted speed, while the 8500L uses lower-cost x86 processors. Senior Detail: C8500’s 3rd-gen QFP ASICs deliver deterministic high-PPS IPsec throughput and 40G/100G aggregation suited for large global hubs. C8500L handles moderate DC aggregation efficiently at lower cost without custom ASIC silicon.', difficulty: 'Senior' },
      { q: 'Why do architects relax BFD timers on high-scale DC hubs instead of running 100ms timers everywhere?', a: 'B1-B2: Aggressive timers across thousands of tunnels can overwhelm the hub CPU and cause false outages. Senior Detail: At 2,000+ tunnels, sub-second BFD creates massive constant PPS processing and amplifies micro-congestion into mass tunnel flaps. Tuning timers (e.g., `1000ms x 5–7`) balances fast failover against fabric-wide control stability.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Catalyst 8500 Series Edge Platforms Datasheet', url: REFS.c8500Ds },
      { label: 'Cisco Catalyst SD-WAN Design Guide (CVD)', url: REFS.sdwanCvd }
    ]
  });

  // 10. Catalyst 8000V Virtual Edge: ESXi/KVM/AWS/Azure Deployment, SR-IOV & Sizing
  addTopic(cisco, CAT, SUB_ARCH, {
    id: 'sdwan5d1-arch-platform-c8000v-cloud',
    title: 'Catalyst 8000V Virtual Edge: ESXi/KVM/AWS/Azure Deployment, SR-IOV & Sizing',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Deploy and tune Cisco Catalyst 8000V virtual SD-WAN edges on ESXi, KVM, AWS Transit Gateway/Cloud OnRamp, and Azure Virtual WAN with SR-IOV/DPDK throughput optimization.',
    tags: ['SD-WAN', 'Catalyst 8000V', 'Virtual Edge', 'AWS', 'Azure', 'SR-IOV', 'DPDK'],
    overview: 'The **Cisco Catalyst 8000V** extends the SD-WAN overlay into **public clouds (AWS, Azure, GCP)** and **on-premises hypervisors (VMware ESXi, KVM)** as a software-defined IOS-XE router. Because it lacks physical QFP ASICs, achieving predictable multi-Gbps IPsec throughput hinges on **vCPU pinning, zero CPU oversubscription, NUMA alignment, SR-IOV / DPDK NIC passthrough, and proper cloud instance-family selection**.',
    keyConcepts: [
      { term: 'Hypervisor Performance: vmxnet3 vs SR-IOV', detail: 'Standard emulated vNICs (`vmxnet3`/`virtio`) pass packets through the hypervisor virtual switch, creating context-switch bottlenecks above ~1–2 Gbps. **SR-IOV** (and **ENA/Accelerated Networking** in AWS/Azure) bypasses the hypervisor switch directly to physical VF queues for near-line-rate packet forwarding.' },
      { term: 'Compute Profile & Control/Data Core Split', detail: 'Catalyst 8000V allocates dedicated cores internally: at least 1 core for **control plane (IOSd/SD-WAN)** and remaining cores for **data plane (DPDK/QFP-in-software)**. Use **4, 8, or 16 vCPUs** matching Cisco’s exact datasheet templates (`throughput` profile) with 100% CPU/RAM reservation.' },
      { term: 'Public Cloud Integration (AWS & Azure)', detail: 'In AWS/Azure, deploy redundant C8000V pairs across **two Availability Zones** using **Cloud OnRamp for Multi-Cloud** or Transit Gateway Connect/vWAN—avoiding single-AZ outages and eliminating manual route-table scripting.' }
    ],
    architectureDetails: [
      { term: 'AWS/Azure Instance Selection & Jumbo MTU', title: 'AWS/Azure Instance Selection & Jumbo MTU', detail: 'Choose compute-optimized instances supporting **AES-NI** hardware crypto extensions and Enhanced Networking (e.g., AWS `c5n`/`c6in`, Azure `F8s_v2`/`D8s_v5`). Remember that AWS Transit Gateway / VPC encapsulation constrains path MTU—verify **TCP MSS clamping** (typically `1360` or `1350`) on every cloud tunnel interface.' },
      { term: 'Bootstrapping Virtual Edges via cloud-init', title: 'Bootstrapping Virtual Edges via cloud-init', detail: 'Virtual C8000V instances lack physical SUDI hardware TPMs; they authenticate using **virtual software tokens (OTP)** pushed via **`cloud-init` / user-data** (`ciscosdwan_cloud_init.cfg`) generated by Manager—making automated Terraform/IaC provisioning clean and repeatable.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never live-migrate (vMotion) a high-throughput C8000V running **SR-IOV**, and never place C8000V on an **oversubscribed ESXi host** alongside noisy database VMs. CPU-ready wait spikes translate straight into BFD drops and false site-down events.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Because C8000V is ephemeral software, maintain **golden IaC templates (Terraform/ARM/CloudFormation)** and immutable image versions. To roll back a bad cloud-router change, spin up a fresh C8000V pair in parallel, attach the prior stable Configuration Group, swing VPC/TGW route targets, and terminate the old pair.' }
    ],
    cliConfigs: [
      {
        title: 'Catalyst 8000V Virtual Platform & Throughput Check (Simulated evidence)',
        label: 'Catalyst 8000V Virtual Platform & Throughput Check (Simulated evidence)',
        platform: 'Cisco IOS-XE 17.12 (Catalyst 8000V) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show platform hardware throughput level
show platform hardware qfp active datapath utilization summary
show platform software vnic-if interface-mapping
show sdwan control local-properties | include uuid|otp|organization-name
! Verify virtual NICs map to expected ENA/SR-IOV/vmxnet3 drivers and throughput license`
      },
      {
        title: 'Verify Cloud MTU & MSS Clamping on Virtual Tunnel (Simulated evidence)',
        label: 'Verify Cloud MTU & MSS Clamping on Virtual Tunnel (Simulated evidence)',
        platform: 'Cisco IOS-XE 17.12 (Catalyst 8000V) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show running-config interface GigabitEthernet1 | include mtu|ip tcp adjust-mss
show sdwan bfd sessions | include color|state|detect
! Cloud VPC/TGW overlays frequently drop DF-bit packets >1400 bytes without MSS clamp`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show platform hardware throughput level` displays the licensed crypto throughput tier (e.g., 2.5G/5G/10G), NIC driver mappings confirm accelerated ENA/SR-IOV adapters, and `ip tcp adjust-mss` prevents cloud fragmentation stalls.',
    troubleshooting: [
      {
        symptom: 'C8000V in AWS passes small ICMP pings fine but TLS/HTTPS web transfers hang across the cloud hub',
        causes: ['Missing TCP MSS clamping across layered IPsec + AWS TGW/GRE encapsulation.', 'AWS Security Group or NACL dropping ICMP "Fragmentation Needed" (PMTUD blackhole).'],
        resolution: ['Apply `ip tcp adjust-mss 1350` on C8000V tunnel/service interfaces (conservative baseline for cloud overlays).', 'Allow ICMP Type 3 Code 4 (Fragmentation Needed) in VPC Security Groups and verify DF-bit ping sizing.']
      },
      {
        symptom: 'On-premises ESXi C8000V drops BFD tunnels sporadically despite low average VM CPU usage',
        causes: ['ESXi host CPU oversubscription causing high `%RDY` (CPU Ready) scheduling jitter.', 'Memory ballooning enabled on the VMware host because RAM reservation was not locked to 100%.'],
        resolution: ['Set **100% CPU and RAM reservation** on the C8000V VM and pin vCPUs within a single NUMA node.', 'Audit ESXi `esxtop` `%RDY` metrics; target `<1–2%` for real-time SD-WAN forwarding workloads.']
      }
    ],
    labExercise: {
      title: 'Lab: AWS/Azure C8000V Multi-AZ Cloud Edge Blueprint',
      objectives: ['Design a dual-AZ C8000V cloud hub with ENA/Accelerated Networking', 'Document `cloud-init` bootstrap fields and MSS clamping values'],
      steps: [
        'Map out VPC/VNet subnets: Transport (public/NAT), Service (private TGW/hub peering), and Management.',
        'Select instance size (`c6in.2xlarge` or `F8s_v2` equivalent) with 8 vCPUs, 16 GB RAM, and AES-NI crypto.',
        'List the mandatory fields inside `ciscosdwan_cloud_init.cfg` (System IP, Site ID, Org Name, Validator FQDN, OTP token).'
      ]
    },
    interviewQA: [
      { q: 'Why do Catalyst 8000V VMs require 100% CPU and RAM reservation on ESXi or KVM?', a: 'B1-B2: Because sharing CPU or memory causes sudden pauses that break real-time packet forwarding and BFD keepalives. Senior Detail: Even brief hypervisor scheduling stalls (`%RDY > 5%`) delay DPDK packet polling and BFD timers, triggering false tunnel flaps and voice jitter across the entire cloud region.', difficulty: 'Senior' },
      { q: 'How does SR-IOV improve throughput compared to a standard virtual switch NIC on C8000V?', a: 'B1-B2: It lets the router VM talk straight to the physical network card instead of going through the hypervisor software switch. Senior Detail: Bypassing the vSwitch cuts CPU overhead and interrupt latency drastically—enabling multi-Gbps encrypted forwarding at high PPS—at the tradeoff of losing standard hypervisor live vMotion.', difficulty: 'Senior' },
      { q: 'How does virtual C8000V authentication differ from physical Catalyst 8200/8300 routers?', a: 'B1-B2: Virtual routers do not have a physical security chip, so they use a one-time token generated by Manager. Senior Detail: Physical boxes ship with factory-burned **SUDI/TPM chips** carrying an X.509 identity certificate. Virtual C8000V instances load a Chassis UUID + **One-Time Password (OTP) token** via `cloud-init` to authenticate to Validator, receive a signed cert from Manager/CA, and lock their identity.', difficulty: 'Senior' },
      { q: 'Why is TCP MSS clamping even more critical on AWS/Azure C8000V deployments than on simple branch links?', a: 'B1-B2: Cloud networks add extra tunnel layers that shrink packet size, and cloud firewalls often block fragmentation hints. Senior Detail: Combining SD-WAN IPsec ESP + NAT-T + AWS TGW/GRE or Azure vWAN encapsulation leaves less payload MTU. Setting `ip tcp adjust-mss` (e.g., `1350` bytes) prevents silent TLS/HTTPS hangs caused by PMTUD blackholes.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Catalyst 8000V Edge Software Datasheet', url: REFS.c8000vDs },
      { label: 'Cisco Catalyst SD-WAN Cloud OnRamp for IaaS', url: REFS.sdwanCloud }
    ]
  });

  // 11. Cisco Catalyst SD-WAN 20.12+/17.12+ Terminology vs Legacy Viptela Vocabulary
  addTopic(cisco, CAT, SUB_ARCH, {
    id: 'sdwan5d1-arch-modern-vs-legacy-terms',
    title: 'Cisco Catalyst SD-WAN 20.12+/17.12+ Terminology vs Legacy Viptela Vocabulary',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Bridge legacy Viptela terminology (vManage, vSmart, vBond, vEdge, Feature Templates) accurately to modern Cisco Catalyst SD-WAN 20.12+/17.12+ vocabulary (Manager, Controller, Validator, Configuration Groups) without breaking CLI/API literacy.',
    tags: ['SD-WAN', 'Terminology', '20.12', '17.12', 'Configuration Groups', 'UX 2.0'],
    overview: 'Starting with **Catalyst SD-WAN 20.12 / IOS-XE 17.12**, Cisco unified branding under the **Catalyst SD-WAN** name and redesigned the management UX (**UX 2.0**). Senior architects must speak both vocabularies fluently—because modern GUI documentation says **Manager / Controller / Validator / Configuration Groups**, while CLI outputs, API endpoints, and older certifications still display `vmanage`, `vsmart`, `vbond`, and `vedge`.',
    keyConcepts: [
      { term: 'Component Rebranding Mapping', detail: '**vManage** → **Catalyst SD-WAN Manager**; **vSmart** → **Catalyst SD-WAN Controller**; **vBond** → **Catalyst SD-WAN Validator**; **vEdge/cEdge** → **WAN Edge**; **vAnalytics** → **Catalyst SD-WAN Analytics**; **vManage Portal** → **Catalyst SD-WAN Portal**.' },
      { term: 'Feature/Device Templates vs Configuration Groups (UX 2.0)', detail: 'Legacy **Device + Feature Templates** required cloning rigid per-site templates with flat CSV variable sheets. **Configuration Groups + Feature Profiles** (Transport, Service, System, Policy Object) provide modular, reusable, API-friendly JSON building blocks designed for scalable day-2 operations.' },
      { term: 'Why Legacy Strings Survive in CLI & APIs', detail: 'Cisco intentionally preserved underlying protocol identifiers (`peer-type vsmart`, `vmanage`, `vbond`, `/dataservice/*`) to protect backward compatibility across existing Python automation, SNMP monitors, and operational scripts.' }
    ],
    architectureDetails: [
      { term: 'Translating Between Architecture Slides & Live CLI', title: 'Translating Between Architecture Slides & Live CLI', detail: 'When auditing runbooks or interviewing across enterprises, expect mixed phrasing: a CVD diagram shows **Validator**, while `show sdwan control connections` outputs **`vbond`**. Never waste outage minutes searching for `show sdwan validator`—always verify CLI syntax on the live IOS-XE train.' },
      { term: 'Migration Path: Templates to Configuration Groups', title: 'Migration Path: Templates to Configuration Groups', detail: 'Cisco supports migrating legacy Device Templates to **Configuration Groups** incrementally per site. Avoid running mixed legacy templates and Configuration Groups on the same router archetype; standardize new greenfield sites on Configuration Groups (20.12+/20.15+) first.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Do **not** rename existing API keys, scripts, or SNMP traps expecting `vsmart`/`vmanage`/`vbond` tokens to disappear. Breaking regex parsers during a version upgrade blinds NOC alerting on control-plane flaps.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Keep a **golden template backup** exported before converting a pilot site from Device Templates to Configuration Groups. If profile variable mapping causes unexpected config diffs, review the side-by-side Config Preview diff before committing, and retain rollback snapshots in Manager.' }
    ],
    cliConfigs: [
      {
        title: 'Legacy Strings Inside Modern IOS-XE 17.12+ CLI Output (Simulated evidence)',
        label: 'Legacy Strings Inside Modern IOS-XE 17.12+ CLI Output (Simulated evidence)',
        platform: 'Cisco IOS-XE 17.12 (Catalyst 8300 cEdge) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show sdwan control connections | include PEER|vmanage|vsmart|vbond
! PEER-TYPE still reports: vmanage, vsmart, vbond (for script compatibility)
show sdwan control local-properties | include personality
! personality reports: vedge (even on Catalyst 8300 cEdge hardware)`
      },
      {
        title: 'Audit Config Management Method (CLI vs Template vs Config Group) (Simulated evidence)',
        label: 'Audit Config Management Method (CLI vs Template vs Config Group) (Simulated evidence)',
        platform: 'Cisco IOS-XE 17.12 (Catalyst 8300 cEdge) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show sdwan system status | include Personality|Model
show running-config | include system-ip|site-id|organization-name
! Use Manager REST API / UI Configuration Groups view to confirm profile attachment`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): Even on modern 17.12+/20.12+ releases, CLI operational outputs retain `vmanage`, `vsmart`, `vbond`, and `vedge` tokens inside `PEER-TYPE` and `personality` fields for backward script compatibility.',
    comparisonTable: {
      title: 'Legacy Viptela Vocabulary vs Modern Catalyst SD-WAN 20.12+ Terminology',
      headers: ['Legacy Viptela Term', 'Modern Catalyst SD-WAN Name', 'CLI / API Token Still Used'],
      rows: [
        ['vManage', 'Catalyst SD-WAN Manager', '`vmanage` / `/dataservice/*`'],
        ['vSmart', 'Catalyst SD-WAN Controller', '`vsmart`'],
        ['vBond', 'Catalyst SD-WAN Validator', '`vbond` / `orchestrator`'],
        ['vEdge / cEdge', 'Catalyst SD-WAN Edge (WAN Edge)', '`vedge`'],
        ['Device + Feature Templates', 'Configuration Groups + Feature Profiles', '`config-group`'],
        ['vAnalytics', 'Catalyst SD-WAN Analytics', '`analytics`']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Junior engineer fails to find "vSmart" or "Device Templates" in a newly upgraded 20.12+ Manager UI',
        causes: ['Documentation or training course references pre-rebrand Viptela naming while the lab runs UX 2.0 Catalyst SD-WAN naming.'],
        resolution: ['Provide the cross-walk reference table mapping legacy terms to modern UX 2.0 menu paths (`Configuration > Configuration Groups` / `Workflows`).']
      },
      {
        symptom: 'Config push fails during Template-to-Config-Group conversion pilot',
        causes: ['Unmapped site-specific variable (e.g., BGP neighbor password or loopback IP) left blank in the new Feature Profile.'],
        resolution: ['Always inspect the **Config Diff Preview** before deploying a Configuration Group; verify every variable placeholder resolves cleanly before attaching to production edges.']
      }
    ],
    labExercise: {
      title: 'Lab: Terminology Cross-Walk & UX 2.0 Profile Mapping',
      objectives: ['Map legacy Feature Templates into modular UX 2.0 Feature Profiles', 'Verify existing CLI/API scripts survive the 20.12+ rebrand'],
      steps: [
        'Take an existing branch Device Template (System, Banner, VPN 0, VPN 10, VPN 512, Security) and assign each piece to its modern Feature Profile type.',
        'Audit one hypothetical monitoring script parsing `show sdwan control connections` and confirm zero breakage from rebranding.',
        'Document both modern and legacy names on your team’s escalation runbook for faster cross-team communication.'
      ]
    },
    interviewQA: [
      { q: 'What are the modern Catalyst SD-WAN 20.12+ names for vManage, vSmart, and vBond?', a: 'B1-B2: Manager, Controller, and Validator. Senior Detail: Cisco renamed vManage → **Catalyst SD-WAN Manager**, vSmart → **Catalyst SD-WAN Controller**, and vBond → **Catalyst SD-WAN Validator** to align the portfolio—while retaining `vmanage`/`vsmart`/`vbond` tokens inside CLI outputs and REST APIs for backward compatibility.', difficulty: 'Senior' },
      { q: 'Why did Cisco introduce Configuration Groups and Feature Profiles in UX 2.0 to replace Device Templates?', a: 'B1-B2: Legacy Device Templates got messy and rigid when enterprises had hundreds of slightly different sites. Senior Detail: Configuration Groups use modular, reusable JSON-backed Feature Profiles (System, Transport, Service, Policy Object) with cleaner APIs, fewer duplicate templates, and guided workflows—accelerating automation and reducing variable sprawl.', difficulty: 'Senior' },
      { q: 'Does upgrading to Catalyst SD-WAN 20.12+ break automation scripts that grep for `vsmart` or `vbond`?', a: 'B1-B2: Generally no, because the underlying CLI and API strings kept their legacy names. Senior Detail: Cisco preserved tokens such as `peer-type vsmart`, `vbond`, `vmanage`, and `vedge` in `show sdwan` outputs and `/dataservice/*` JSON payloads—though you should always regression-test automation against a staging Manager prior to upgrading production.', difficulty: 'Senior' },
      { q: 'How should an architect safely migrate an existing fleet from Device Templates to Configuration Groups?', a: 'B1-B2: Do it gradually on pilot sites while carefully checking config diffs before every push. Senior Detail: Build equivalent Feature Profiles matching current production templates, run the built-in migration/diff preview on one non-critical branch first, validate routing/QoS/security parity, and roll out in waves while preserving exported legacy template backups.', difficulty: 'Senior' }
    ],
    references: [
      { label: 'Cisco Catalyst SD-WAN Rebranding & Terminology Guide', url: REFS.sdwanTerms },
      { label: 'Cisco Catalyst SD-WAN Design Guide (CVD)', url: REFS.sdwanCvd }
    ]
  });

  // 12. 50-Site Multinational Manufacturing WAN Blueprint: Hubs, Plants, Offices & OT Boundaries
  addTopic(cisco, CAT, SUB_ARCH, {
    id: 'sdwan5d1-arch-design-50site-mfg',
    title: '50-Site Multinational Manufacturing WAN Blueprint: Hubs, Plants, Offices & OT Boundaries',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Architect a complete end-to-end 50-site multinational manufacturing SD-WAN blueprint combining 2 DC hubs, 8 manufacturing plants, 40 corporate offices, hybrid MPLS+DIA transports, and strict IT/OT segmentation.',
    tags: ['SD-WAN', 'Blueprint', 'Manufacturing', 'OT/ICS', 'Multi-Region', 'Design'],
    overview: 'Real-world **Principal Architect** interviews rarely ask isolated CLI questions—they ask you to **design an entire enterprise WAN**. This blueprint connects **2 Data Center Hubs** (Primary EU + Secondary NA/EU DR), **8 high-availability Manufacturing Plants** (24×7 MES/ERP + isolated OT/ICS cells), and **40 Corporate Offices** (SaaS-heavy DIA breakout) under one cohesive Cisco Catalyst SD-WAN fabric with deterministic failover and strict Purdue-aligned VPN segmentation.',
    keyConcepts: [
      { term: 'Site Archetypes & Hardware Tiers', detail: '**2 DC Hubs**: Dual Catalyst 8500-12X pairs (same `site-id` per DC, 10G/40G uplinks, dual PSU). **8 Plants**: Dual Catalyst 8300 pairs (`mpls` + `biz-internet` + optional 5G backup, dual PSU, HA). **40 Offices**: Single or dual Catalyst 8200-1N-4T (`biz-internet` dual-ISP DIA + local SaaS/SSE breakout).' },
      { term: 'VPN Macro-Segmentation (IT vs OT)', detail: '**VPN 10** = Corporate IT (ERP, AD, Voice), **VPN 20** = Manufacturing OT/MES (restricted to authorized hub-spoke jump/MES servers—**zero direct Internet breakout**!), **VPN 30** = Guest Wi-Fi (local NAT DIA only, zero DC access), **VPN 512** = OOB Management.' },
      { term: 'Topology & Regional Steering Policy', detail: '**VPN 10 (Corp)**: Hub-and-spoke to regional DC for ERP, optional direct spoke-to-spoke for VoIP/UC. **VPN 20 (OT)**: Strict **hub-and-spoke only** with centralized firewall service insertion at DC hubs (zero plant-to-plant east-west routing). **VPN 30 (Guest)**: Direct local DIA breakout blocked from entering overlay tunnels.' }
    ],
    architectureDetails: [
      { term: 'AAR & QoS Class Alignment', title: 'AAR & QoS Class Alignment', detail: 'Apply 4-class QoS (EF Voice, AF41 MES/OT Telemetry, AF21 ERP/Business, Best-Effort Bulk). Configure AAR so **OT/MES and Voice** prefer `mpls` (SLA: <30ms RTT, <1% loss, <10ms jitter) with automatic failover to `biz-internet` only when MPLS violates SLA—protecting production lines from public Internet spikes.' },
      { term: 'DMZ & IT/OT Jump-Host Boundary', title: 'DMZ & IT/OT Jump-Host Boundary', detail: 'SD-WAN **VPN 20** carries encrypted OT telemetry strictly from plant Industrial DMZ firewalls (Purdue Level 3.5) to the DC OT core—never directly onto raw PLC/SCADA Level 1–2 switches. Keep **Zero Trust inspection** between VPN 10 (Corp) and VPN 20 (OT) at the DC stateful firewall.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never allow **Guest (VPN 30)** or **Corporate Internet breakout** to share routing tables or NAT pools with **OT (VPN 20)**, and never test AAR policy changes during peak plant production shifts. One misplaced extranet route-leak breaks OT compliance instantly.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Roll out in **3 waves**: Wave 0 (DC Hubs + Lab Plant), Wave 1 (5 Corporate Offices), Wave 2 (Remaining Offices + 1 Pilot Plant), Wave 3 (Remaining 7 Plants during scheduled weekend shutdowns). Keep legacy MPLS CE active behind service-side BGP standby on every plant for 30 days.' }
    ],
    cliConfigs: [
      {
        title: 'Plant Dual-Router Topology & VPN Separation Summary (Simulated evidence)',
        label: 'Plant Dual-Router Topology & VPN Separation Summary (Simulated evidence)',
        platform: 'Cisco IOS-XE 17.12 (Catalyst 8300 Plant Edge) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Verify strict VRF/VPN isolation: 10 (Corp), 20 (OT/MES), 30 (Guest), 512 (OOB)
show vrf | include 10|20|30|512
show sdwan omp routes vpn 20 | include 10.20.|tloc|originator
show sdwan app-route sla-class | include name|loss|latency|jitter
! Expected: VPN 20 learns ONLY DC Hub OT prefixes (zero plant-to-plant east-west routes)`
      },
      {
        title: 'DC Hub Same Site-ID & Service-Insertion Policy Check (Simulated evidence)',
        label: 'DC Hub Same Site-ID & Service-Insertion Policy Check (Simulated evidence)',
        platform: 'Cisco IOS-XE 17.12 (Catalyst 8500 DC Hub) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show sdwan control local-properties | include site-id|system-ip|organization-name
show sdwan omp services | include VPN|SERVICE|TLOC|STATUS
! Verify Hub-1 and Hub-2 share site-id 100 and advertise DC Firewall service TLOC`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): Plant cEdges maintain isolated VRFs (`10`, `20`, `30`, `512`), VPN 20 receives strictly hub-originated OT prefixes via DC Firewall service insertion, and AAR keeps VoIP/MES locked to MPLS unless SLA degrades.',
    comparisonTable: {
      title: '50-Site Manufacturing Blueprint — Archetype Summary',
      headers: ['Archetype', 'Count', 'Platform', 'Transports', 'VPNs Carried'],
      rows: [
        ['DC Hubs', '2 pairs (4)', 'C8500-12X', 'MPLS + DIA (10G/40G)', '10, 20, 512'],
        ['Plants (24×7)', '8 pairs (16)', 'C8300-2N2S-4T2X', 'MPLS + DIA + 5G', '10, 20, 30, 512'],
        ['Corp Offices', '40 sites', 'C8200-1N-4T', 'Dual DIA (Local Breakout)', '10, 30, 512']
      ]
    },
    troubleshooting: [
      {
        symptom: 'A corporate laptop in Office-12 can ping a plant MES server in Plant-03 directly without hitting the DC firewall',
        causes: ['Centralized control policy accidentally leaked VPN 10 prefixes into VPN 20 or omitted firewall service-chaining on the DC Hub.', 'Local plant router configured with unintended route-leaking between VRFs.'],
        resolution: ['Audit `show sdwan omp routes vpn 20` on Plant-03 to verify only DC Hub prefixes appear.', 'Correct centralized control policy to drop direct cross-VPN leaks and enforce hub DC firewall service insertion.']
      },
      {
        symptom: 'Plant MES production scanner drops sessions when MPLS flaps momentarily during carrier maintenance',
        causes: ['AAR probe interval or multiplier took too long to fail over, or DIA ISP lacked sufficient MTU causing packet drops after failover.'],
        resolution: ['Validate failover time in a scheduled maintenance window (`show sdwan bfd history`).', 'Confirm `biz-internet` carries identical MSS clamping (`1360` bytes) and QoS policy as `mpls`.']
      }
    ],
    labExercise: {
      title: 'Lab: Draw & Defend the 50-Site Manufacturing Blueprint',
      objectives: ['Allocate deterministic Site IDs and System IPs across all 50 sites', 'Define topology, AAR, and IT/OT firewall boundaries'],
      steps: [
        'Create a clean numbering scheme: DC Hubs (`site-id 100, 200`), Plants (`1001–1008`), Offices (`2001–2040`).',
        'Calculate total hub IPsec/BFD tunnels for Hub DC-1 terminating 8 dual-router plants + 40 offices.',
        'Prepare a 3-slide executive risk summary covering IT/OT isolation, Wave 0–3 cutover plan, and MPLS rollback criteria.'
      ]
    },
    interviewQA: [
      { q: 'Why do corporate offices get dual-DIA while manufacturing plants keep MPLS + DIA in this blueprint?', a: 'B1-B2: Offices mostly use cloud SaaS where cheap Internet is fine, while plants need contractual carrier SLA targets and low jitter for production lines. Senior Detail: Hybrid MPLS + DIA gives plants deterministic carrier SLAs for latency-sensitive MES/OT/ERP telemetry plus high-bandwidth Internet failover—avoiding costly production downtime from public ISP peering issues.', difficulty: 'Principal' },
      { q: 'How does Catalyst SD-WAN enforce strict IT/OT separation across all 8 plants and 2 data centers?', a: 'B1-B2: Separate VPNs keep IT, OT, and Guest traffic completely isolated from end to end. Senior Detail: VPN 20 (OT/MES) rides strictly between plant Purdue Level 3.5 IDMZ firewalls and DC hubs in hub-and-spoke topology with zero direct Internet breakout. Any required IT-to-OT access must traverse the DC stateful firewall via explicit service insertion.', difficulty: 'Principal' },
      { q: 'Why should corporate Guest Wi-Fi (VPN 30) break out locally at each site instead of backhauling over SD-WAN?', a: 'B1-B2: Sending guest traffic back to the DC wastes expensive hub bandwidth and increases security risk. Senior Detail: Local DIA NAT breakout keeps untrusted guest devices completely off the encrypted overlay fabric, lowers hub QFP/tunnel load, and eliminates unnecessary backhaul latency.', difficulty: 'Senior' },
      { q: 'How would you stage the rollout of this 50-site blueprint to minimize manufacturing downtime risk?', a: 'B1-B2: Start with hubs and offices first, and save the factories for planned weekend maintenance windows. Senior Detail: Wave 0 validates DC hubs + lab plant; Wave 1–2 prove operational runbooks on corporate offices; Wave 3 migrates plants one by one behind standby legacy MPLS CE routers during scheduled shutdowns with documented rollback triggers.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco Catalyst SD-WAN Design Guide (CVD)', url: REFS.sdwanCvd },
      { label: 'Cisco Catalyst 8300 Series Datasheet', url: REFS.c8300Ds }
    ]
  });

  // 13. Catalyst SD-WAN vs FortiGate SD-WAN vs Aruba EdgeConnect vs Versa: Senior Trade-Offs
  addTopic(cisco, CAT, SUB_ARCH, {
    id: 'sdwan5d1-arch-multivendor-comparison',
    title: 'Catalyst SD-WAN vs FortiGate SD-WAN vs Aruba EdgeConnect vs Versa: Senior Trade-Offs',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Deliver an unbiased, vendor-neutral Principal Architect comparison of Cisco Catalyst SD-WAN, Fortinet Secure SD-WAN, HPE Aruba EdgeConnect, and Versa SASE across routing depth, security integration, licensing, and TCO.',
    tags: ['SD-WAN', 'Multivendor', 'Fortinet', 'Aruba EdgeConnect', 'Versa', 'Architecture Tradeoffs'],
    overview: 'Principal architects are expected to recommend the **right tool for the business**, not blindly sell one logo. **Cisco Catalyst SD-WAN** dominates routing-heavy, large enterprise/MPLS-replacement fabrics; **FortiGate Secure SD-WAN** leads consolidated NGFW+SD-WAN value; **Aruba EdgeConnect** shines in WAN optimization/first-packet-iQ simplicity; and **Versa** excels in MSP multi-tenancy and unified SASE stacks.',
    keyConcepts: [
      { term: 'Cisco Catalyst SD-WAN Sweet Spot', detail: 'Deep BGP/OSPF/VRF routing fidelity, massive hub-scale QFP hardware (C8500), mature 4-plane separation, and seamless enterprise integration with Cisco Catalyst LAN (SD-Access), Umbrella/SSE, and ThousandEyes.' },
      { term: 'FortiGate Secure SD-WAN Sweet Spot', detail: 'Unmatched **price/performance for branch NGFW + SD-WAN in a single box** (NP7/SP5 ASICs), ADVPN 2.0 dynamic spoke-to-spoke IPsec, and zero separate SD-WAN license fee—though centralized complex routing overlays require tighter FortiManager governance.' },
      { term: 'Aruba EdgeConnect & Versa Tradeoffs', detail: '**Aruba EdgeConnect** (formerly Silver Peak) offers best-in-class WAN optimization (Boost/FEC), intuitive Orchestrator UX, and First-Packet iQ app steering—at the cost of lighter embedded L7 security. **Versa** delivers deep telco-grade multi-tenancy and single-vendor SASE, favored by MSPs and global carriers.' }
    ],
    architectureDetails: [
      { term: 'Licensing & Hidden TCO Comparison', title: 'Licensing & Hidden TCO Comparison', detail: 'Cisco separates hardware, DNA subscription tier (Essentials/Advantage/Premier), and optional security add-ons—often highest upfront TCO, mitigated by EA discounts. Fortinet bundles SD-WAN free inside FortiGate appliances (paying for FortiGuard UTM/FortiManager/FortiAnalyzer). Always model **5-year renewal + ops staffing cost**.' },
      { term: 'Troubleshooting & NOC Maturity', title: 'Troubleshooting & NOC Maturity', detail: 'Large enterprises with CCNP/CCIE-heavy teams adopt Catalyst SD-WAN rapidly due to familiar IOS-XE routing primitives. Mid-market retail/branch teams with lean security-focused admins often operate FortiGate SD-WAN faster with fewer boxes to patch per closet.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Do **not** attempt proprietary overlay interworking between Cisco OMP, Fortinet ADVPN, and Aruba tunnels natively—they do **not** interoperate at the control plane. Multi-vendor transitions require **clean L3 DC/cloud handoffs (BGP/VRF)** between islands.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Run a **time-boxed 4-week PoC scorecard** testing your actual 3 hardest use cases (e.g., dual-transport brownout failover, multi-VRF BGP leak, local SaaS breakout security) before signing any 3–5 year Enterprise Agreement.' }
    ],
    cliConfigs: [
      {
        title: 'Vendor-Neutral PoC Failover Comparison Checks (Simulated evidence)',
        label: 'Vendor-Neutral PoC Failover Comparison Checks (Simulated evidence)',
        platform: 'Cisco IOS-XE SD-WAN vs FortiOS 7.4 — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! === Cisco Catalyst SD-WAN (cEdge) ===
show sdwan bfd sessions | include color|state|detect
show sdwan app-route sla-class

! === Fortinet FortiGate Secure SD-WAN (CLI equivalent for comparison) ===
diagnose sys sdwan health-check status
diagnose sys sdwan service4
! Notice: Same SLA-steering outcome, completely different control-plane engines`
      },
      {
        title: 'Cisco OMP vs BGP Handoff Boundary Check (Simulated evidence)',
        label: 'Cisco OMP vs BGP Handoff Boundary Check (Simulated evidence)',
        platform: 'Cisco IOS-XE 17.12 (DC Interconnect Edge) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! Standard multi-vendor boundary: terminate overlays in DC core VRFs via eBGP
show ip bgp vpnv4 vrf 10 summary
show ip route vrf 10 bgp
! Zero proprietary control-plane mixing across vendor islands`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): Both platforms demonstrate SLA-based path health probing; when connecting disparate SD-WAN vendor islands during M&A or migration, pure eBGP VRF peering at a DC/cloud transit router cleanly isolates proprietary control planes.',
    comparisonTable: {
      title: 'Senior Architect SD-WAN Platform Comparison',
      headers: ['Dimension', 'Cisco Catalyst SD-WAN', 'Fortinet Secure SD-WAN', 'HPE Aruba EdgeConnect', 'Versa Networks'],
      rows: [
        ['Core Strength', 'Enterprise routing + scale', 'Integrated NGFW + TCO', 'WAN Opt + UX simplicity', 'MSP multi-tenancy / SASE'],
        ['Control Plane', 'OMP + Controllers (vSmart)', 'ADVPN + BGP/iBGP RR', 'Orchestrator + IPSec mesh', 'MP-BGP + Controller'],
        ['Native L7 Security', 'Good (UTD/AppQoE) + SSE', 'Best-in-class ASIC NGFW', 'Moderate (SSE partner)', 'Strong single-stack SASE'],
        ['SD-WAN License', 'DNA Essentials/Adv/Prem', 'Included in FortiGate OS', 'Bandwidth subscription', 'Subscription / MSP'],
        ['Ideal Fit', 'Global complex enterprise', 'Retail / lean SecOps', 'Cloud-first / latency-sensitive', 'Carriers / MSPs / SASE']
      ]
    },
    troubleshooting: [
      {
        symptom: 'M&A integration requires connecting a newly acquired company running FortiGate SD-WAN to HQ running Cisco Catalyst SD-WAN',
        causes: ['Teams mistakenly try to terminate Cisco OMP directly onto FortiGate appliances.'],
        resolution: ['Build an **inter-fabric BGP transit handoff** at a shared DC or AWS/Azure hub router using standard IPsec/VRF-Lite eBGP peerings with explicit route-filtering and SoO/tag loop prevention.']
      },
      {
        symptom: 'Executive RFP stalls because vendors quote incomparable throughput numbers',
        causes: ['Each vendor quotes cleartext, IMX, or SSL-offloaded figures under different security stacks.'],
        resolution: ['Standardize one RFP test profile: *bidirectional IMIX encrypted throughput with IPS + URL filtering + QoS active at <70% CPU*, measured during a live PoC.']
      }
    ],
    labExercise: {
      title: 'Lab: Objective 4-Vendor RFP Scorecard',
      objectives: ['Build a weighted evaluation matrix avoiding vendor bias', 'Design an M&A BGP handoff boundary between two different SD-WAN vendors'],
      steps: [
        'Define 6 weighted criteria: Routing/VRF Depth, Integrated Security, Operational UX, HA/Scale, Multi-Tenancy, 5-Year TCO.',
        'Score Cisco, Fortinet, Aruba, and Versa realistically for a 300-store retail chain with 3-person IT team.',
        'Diagram the exact eBGP transit handoff connecting a FortiGate branch island to a Catalyst SD-WAN DC hub.'
      ]
    },
    interviewQA: [
      { q: 'When would a Principal Architect honestly recommend FortiGate SD-WAN over Cisco Catalyst SD-WAN?', a: 'B1-B2: When a company wants firewall and SD-WAN in one affordable box managed by a lean security team. Senior Detail: Retail chains or mid-market enterprises with hundreds of small branches often gain dramatically lower 5-year TCO and fewer boxes per closet from FortiGate ASIC NGFW + built-in SD-WAN/ADVPN—provided they do not require extreme IOS-XE routing complexity or existing Cisco EA investments.', difficulty: 'Principal' },
      { q: 'What gives Cisco Catalyst SD-WAN a decisive edge in very large global enterprises?', a: 'B1-B2: Massive routing flexibility, dedicated 4-plane scale, and tight integration with Cisco campus and cloud tools. Senior Detail: Enterprises replacing complex global MPLS backbones with 1,000+ sites, multi-VRF BGP/OSPF policies, QFP 100G hubs (C8500), ThousandEyes observability, and Catalyst Center/ISE integration benefit from Cisco’s routing depth and hardware breadth.', difficulty: 'Principal' },
      { q: 'Can you peer Cisco OMP directly with Fortinet ADVPN or Aruba EdgeConnect tunnels?', a: 'B1-B2: No, each vendor’s SD-WAN control plane is proprietary. Senior Detail: During migrations or M&A integrations, interconnect islands via **neutral L3 boundaries**—standard eBGP over VRF-Lite or IPsec at shared data centers or cloud transit hubs—never trying to mix proprietary control protocols.', difficulty: 'Senior' },
      { q: 'What is Aruba EdgeConnect’s standout differentiator compared to Cisco and Fortinet?', a: 'B1-B2: Very easy management and strong built-in WAN optimization features. Senior Detail: EdgeConnect (formerly Silver Peak) excels with intuitive intent-based Orchestrator overlays, First-Packet iQ application recognition, Forward Error Correction (FEC), and Boost WAN optimization—making it ideal for latency-sensitive apps over lossy broadband.', difficulty: 'Senior' }
    ],
    references: [
      { label: 'Cisco Catalyst SD-WAN Design Guide (CVD)', url: REFS.sdwanCvd },
      { label: 'Cisco Catalyst 8500 Series Datasheet', url: REFS.c8500Ds }
    ]
  });

  // =========================================================================
  // SUBCATEGORY 2: sdwan-identities-onboarding (12 topics)
  // =========================================================================

  // 14. System IP, Site ID & Organization Name Design Rules for Global Enterprises
  addTopic(cisco, CAT, SUB_ONB, {
    id: 'sdwan5d1-onb-system-ip-site-id',
    title: 'System IP, Site ID & Organization Name Design Rules for Global Enterprises',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Establish permanent, collision-free global naming and numbering standards for System IP, Site ID, and Organization Name—the immutable identity triad of every Cisco Catalyst SD-WAN fabric.',
    tags: ['SD-WAN', 'System IP', 'Site ID', 'Organization Name', 'Addressing', 'Identity'],
    overview: 'Before generating a single certificate or Day-0 config, every Catalyst SD-WAN fabric locks down three foundational identifiers: **System IP**, **Site ID**, and **Organization Name**. Getting them wrong causes painful, disruptive rebuilds—because `system-ip` acts as a permanent overlay router ID, `site-id` dictates data-plane tunnel suppression, and `organization-name` is cryptographically embedded inside X.509 certificates.',
    keyConcepts: [
      { term: 'System IP (Router-ID, NOT Routable!)', detail: 'An IPv4-formatted 32-bit identifier (`10.100.x.x` or `172.31.x.x` RFC 1918 block) unique across **every node in the entire fabric** (Managers, Controllers, Validators, WAN Edges). It does **not** need to be reachable or pingable in any routing table—it functions like an OSPF/BGP Router-ID anchoring **TLOCs** (`System-IP + Color + Encap`).' },
      { term: 'Site ID (Tunnel Suppression & Policy Key)', detail: 'A 32-bit integer (`1` to `4,294,967,295`) grouping co-located routers. **Crucial rule**: two routers with the **exact same `site-id`** will *never* form IPsec data tunnels to each other over the WAN (assuming intra-site LAN connectivity exists). Site IDs also drive every **Site-List** in centralized policies!' },
      { term: 'Organization Name (Immutable Cryptographic String)', detail: 'A **case-sensitive** string matching the **OU / O field** of every device certificate (`"CORP-PROD-ORG"`). If a single letter, space, or capitalization differs, mutual DTLS certificate validation fails instantly across Validator, Manager, and Controllers.' }
    ],
    architectureDetails: [
      { term: 'Structured Global Allocation Schema', title: 'Structured Global Allocation Schema', detail: 'Design numeric **meaning** into Site IDs for fast ops & regex/range policy grouping—for example: `100–199` = Control Planes & DC Hubs (`100`=EU DC1, `101`=EU DC2), `1000–1999` = EMEA Plants, `2000–2999` = EMEA Offices, `3000–3999` = AMER, `4000–4999` = APAC. Mirror the exact region/type scheme inside System IP octets.' },
      { term: 'Multi-Router Branch Trap (Same vs Different Site ID)', title: 'Multi-Router Branch Trap (Same vs Different Site ID)', detail: 'Assign the **same `site-id`** to dual HA routers sharing a physical LAN/core switch inside one building. Assign **different `site-id`s** if two routers sit across separate buildings with no direct L2/L3 backdoor—otherwise they will refuse to build IPsec tunnels and isolate both buildings!' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Changing **`organization-name`** on a live production fabric requires **re-issuing every certificate** on Manager, Controllers, Validators, and all WAN edges—effectively a forklift outage. Changing a live router’s `system-ip` tears down all control/BFD/OMP sessions and wipes template identity mappings.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Maintain an **authoritative IPAM/SSOT table** (NetBox/Git YAML) validating zero duplicate `system-ip` or accidental `site-id` collisions via CI/CD *before* generating Manager bootstrap CSVs or Terraform variables.' }
    ],
    cliConfigs: [
      {
        title: 'Verify Identity Triad on a Production cEdge (Simulated evidence)',
        label: 'Verify Identity Triad on a Production cEdge (Simulated evidence)',
        platform: 'Cisco IOS-XE 17.12 (Catalyst 8300 cEdge) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show sdwan control local-properties | include organization-name|system-ip|site-id|domain-id
! Example output fields:
!   organization-name  CORP-PROD-ORG
!   system-ip          10.100.10.11
!   site-id            1001
!   domain-id          1`
      },
      {
        title: 'Verify Same Site-ID Suppresses Intra-DC Overlay Tunnels (Simulated evidence)',
        label: 'Verify Same Site-ID Suppresses Intra-DC Overlay Tunnels (Simulated evidence)',
        platform: 'Cisco IOS-XE 17.12 (Catalyst 8500 DC Hub-1) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show sdwan omp tlocs | include 10.100.1.11|10.100.1.12
show sdwan bfd sessions | include 10.100.1.12
! Expected: Hub-1 (site-id 100) has ZERO BFD tunnels to Hub-2 (site-id 100)`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show sdwan control local-properties` shows an exact match on `organization-name`, unique RFC 1918 `system-ip`, and intended `site-id`; `show sdwan bfd sessions` confirms zero redundant tunnels between co-located HA routers sharing the same `site-id`.',
    troubleshooting: [
      {
        symptom: 'Two branch routers at a campus fail to communicate over SD-WAN after replacing one chassis',
        causes: ['Replacement router accidentally received the **same `site-id`** as a separate remote building with no LAN backdoor.', 'Duplicate **`system-ip`** assigned in template CSV causing flapping OMP/control connections.'],
        resolution: ['Audit `show sdwan control local-properties` and Manager Device Inventory for duplicate `system-ip` or unintended matching `site-id`.', 'Correct the conflicting variable in Manager, re-push template, and verify BFD session establishment.']
      },
      {
        symptom: 'Control connections fail with `certificate organization mismatch` during Day-0 onboarding',
        causes: ['Typo or capitalization mismatch in `organization-name` (e.g., `Corp-Prod-Org` vs `CORP-PROD-ORG`).'],
        resolution: ['Check exact string inside `show certificate installed` Subject OU/O field on Validator/Manager.', 'Update edge Day-0 config to match character-for-character (case-sensitive).']
      }
    ],
    labExercise: {
      title: 'Lab: Enterprise System IP & Site ID Allocation Table',
      objectives: ['Design a zero-collision global numbering standard supporting 2,000+ sites', 'Encode region and role cleanly into Site ID ranges'],
      steps: [
        'Reserve one dedicated RFC 1918 `/16` strictly for System IPs (never advertised into user routing tables).',
        'Allocate Site ID ranges for Controllers, DC Hubs, Plants, Offices, Cloud VPCs (`AWS/Azure`), and Lab/Staging.',
        'Document the strict rule separating same-site HA routers (shared `site-id`) from independent buildings (unique `site-id`).'
      ]
    },
    interviewQA: [
      { q: 'Does a Catalyst SD-WAN `system-ip` need to be pingable or advertised in BGP/OSPF?', a: 'B1-B2: No, it is just a unique router ID, not a routable network address. Senior Detail: `system-ip` is a 32-bit IPv4-formatted identifier used internally to anchor TLOCs (`System-IP + Color + Encap`) and OMP sessions. Reserving a dedicated non-routable RFC 1918 block (like `10.100.0.0/16`) prevents overlap with live user subnets.', difficulty: 'Senior' },
      { q: 'What happens if you accidentally give two separate offices the exact same `site-id`?', a: 'B1-B2: They will refuse to build SD-WAN tunnels to each other and lose direct connectivity. Senior Detail: SD-WAN suppresses data-plane IPsec/BFD tunnels between edges sharing the same `site-id`, assuming they already share a local building LAN. It is ideal for dual HA routers in one closet, but breaks routing completely if reused across disconnected buildings.', difficulty: 'Senior' },
      { q: 'Why is `organization-name` treated as an immutable Day-0 decision?', a: 'B1-B2: Because it is baked right into the security certificates used across the whole network. Senior Detail: Every control node and WAN edge validates the exact case-sensitive `organization-name` against the X.509 certificate Subject (`O`/`OU`) during DTLS/TLS mutual auth. Changing it on a live fabric forces regenerating and pushing new certificates to every single device.', difficulty: 'Principal' },
      { q: 'Why should architects encode region and site type directly into `site-id` ranges?', a: 'B1-B2: It makes centralized policies and troubleshooting way easier to read and automate. Senior Detail: Using structured blocks (e.g., `100–199` Hubs, `1000–1999` EMEA Plants, `2000–2999` EMEA Offices) lets you define clean Site-Lists by range, spot misrouted sites instantly in `show sdwan omp` outputs, and enforce regional hub affinity without manual spreadsheet lookups.', difficulty: 'Senior' }
    ],
    references: [
      { label: 'Cisco SD-WAN System IP & Site ID Guide', url: REFS.sdwanSystemIp },
      { label: 'RFC 1918 — Address Allocation for Private Internets', url: REFS.rfc1918 }
    ]
  });

  // 15. Control Plane PKI: Cisco Automated CA vs Enterprise Root/Intermediate CA & Trust Chains
  addTopic(cisco, CAT, SUB_ONB, {
    id: 'sdwan5d1-onb-pki-root-ent-ca',
    title: 'Control Plane PKI: Cisco Automated CA vs Enterprise Root/Intermediate CA & Trust Chains',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Compare Cisco Automated CA (Digicert/Symantec/Cisco PKI) against Enterprise Root/Intermediate CA signing chains for Catalyst SD-WAN control planes, including CSR workflows, trust-bundle pinning, and air-gapped compliance.',
    tags: ['SD-WAN', 'PKI', 'Certificate Authority', 'Root CA', 'CSR', 'Zero Trust'],
    overview: 'Every control connection in Cisco Catalyst SD-WAN—Validator, Manager, Controller, and WAN Edge—relies on **mutual X.509 certificate authentication (mTLS/DTLS)**. Architects choose between **Cisco Automated CA** (fastest turn-up, cloud-managed), **Manual Enterprise Root CA**, or **Enterprise Intermediate CA (Manager-as-Sub-CA)**—directly shaping security compliance, renewal automation, and outage blast radius.',
    keyConcepts: [
      { term: 'Cisco Automated CA (Default Cloud Model)', detail: 'In Cisco-Hosted Cloud deployments, Manager generates CSRs automatically and obtains signed certificates from **Cisco’s integrated public/automated CA**. Zero manual OpenSSL/ADCS signing workflows are required, and renewals run automatically.' },
      { term: 'Enterprise Root CA (Offline / Air-Gapped)', detail: 'High-security banks, governments, and OT networks sign every controller CSR manually using their internal **Microsoft ADCS / Vault / OpenSSL Root CA**. Every router and controller must carry the **full Root + Intermediate CA chain** (`root-ca-chain.pem`) inside its trust store.' },
      { term: 'Enterprise Sub-CA (Manager-Automated Signing)', detail: 'Manager acts as an **Intermediate/Subordinate CA** signed by the Enterprise Root CA. The Root key stays offline in an HSM, while Manager automatically signs edge/controller certificates without manual ticket queues for every branch replacement.' }
    ],
    architectureDetails: [
      { term: 'Strict Certificate Fields & Key Usage', title: 'Strict Certificate Fields & Key Usage', detail: 'Enterprise CA templates **must** preserve exact CSR fields: **Organization (`O`) / Organizational Unit (`OU`)** matching `organization-name` identically, **Subject Alternative Name (SAN)** if required, and **Extended Key Usage (EKU)** permitting both `Server Authentication` and `Client Authentication` (mTLS/DTLS).' },
      { term: 'Chain Ordering & Intermediate Trust', title: 'Chain Ordering & Intermediate Trust', detail: 'When using Intermediate CAs, concatenate the PEM trust chain cleanly (`Intermediate` → `Root`) without blank lines or trailing Windows CRLF glitches. Missing an intermediate cert in any edge’s trust chain causes `CRTP/unknown CA` failures during handshakes.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never let an **NTP clock skew** exceed certificate validity bounds on a brand-new router (e.g., hardware clock stuck in `2000-01-01`). Even a perfectly signed certificate fails validation immediately with `certificate not yet valid` or `expired` until NTP syncs.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'During Enterprise CA migration or Root CA rollover, install **both the Old and New Root CA certificates** simultaneously inside the `root-ca-chain` bundle on all controllers and edges *first*. Only after every device trusts both chains do you begin re-signing leaf certificates and later removing the retiring Root.' }
    ],
    cliConfigs: [
      {
        title: 'Inspect Installed Control-Plane Certificate & Trust Chain (Simulated evidence)',
        label: 'Inspect Installed Control-Plane Certificate & Trust Chain (Simulated evidence)',
        platform: 'Cisco IOS-XE 17.12 (Catalyst 8300 cEdge) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show sdwan certificate installed | include Issuer:|Subject:|Not Before:|Not After:|Serial
show sdwan certificate root-ca-cert | include Issuer:|Subject:|Not After:
show clock
! Verify Organization (O/OU) matches organization-name & system clock is NTP-synced`
      },
      {
        title: 'Controller Root CA Chain Verification & Validity Status (Simulated evidence)',
        label: 'Controller Root CA Chain Verification & Validity Status (Simulated evidence)',
        platform: 'Catalyst SD-WAN Manager 20.12 CLI — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show certificate summary
show control local-properties | include certificate-status|certificate-validity|root-ca-chain-status
! Expected: certificate-validity Valid; root-ca-chain-status Installed`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `certificate-validity` reports `Valid`, `root-ca-chain-status` shows `Installed`, Issuer/Subject match the intended CA chain, and `show clock` is synchronized strictly within the `Not Before` / `Not After` validity window.',
    troubleshooting: [
      {
        symptom: 'Newly signed Enterprise CA certificate fails to establish DTLS connections on Controllers',
        causes: ['Certificate template omitted `Client Authentication` EKU (issued as web-server-only cert).', 'Root CA chain uploaded to Manager without pushing updated trust bundle to Validator/Controllers/Edges.'],
        resolution: ['Inspect signed cert extensions (`openssl x509 -text -noout`) verifying both `TLS Web Server Authentication` and `TLS Web Client Authentication` EKUs and matching `O`/`OU`.', 'Upload the complete Root + Intermediate PEM bundle and trigger **Sync Root Cert Chain** from Manager to all controllers and edges.']
      },
      {
        symptom: 'Factory-new branch router rejects valid controller certificates right after unboxing',
        causes: ['Router hardware clock defaulted to year 2000/2018 prior to reaching NTP, marking valid certs as `not yet valid`.'],
        resolution: ['Ensure DHCP/bootstrap provides reachable NTP servers inside VPN 0 before certificate validation, or manually verify `show clock` in recovery.' ]
      }
    ],
    labExercise: {
      title: 'Lab: Dual-Root Trust Chain Rollover Plan',
      objectives: ['Map out CSR generation, signing, and trust-chain installation steps', 'Execute a hitless Root CA rollover sequence'],
      steps: [
        'List the exact X.509 fields validated by SD-WAN control peers (`O`/`OU`, `Not Before`/`After`, `EKU`, signature chain).',
        'Document the 4-phase dual-trust rollover: (1) Append New Root CA, (2) Push bundle to all nodes, (3) Re-sign leaf certs, (4) Retire Old Root CA.',
        'Compare operational overhead of Cisco Automated CA vs Enterprise Manual CA vs Manager-as-Sub-CA.'
      ]
    },
    interviewQA: [
      { q: 'Why do Catalyst SD-WAN certificates require BOTH Server Auth and Client Auth Extended Key Usage (EKU)?', a: 'B1-B2: Because every device proves its identity to the other side, not just one way like a normal website. Senior Detail: Control tunnels use **mutual DTLS/TLS (mTLS)**. A Controller acts as a server when accepting edge connections and as a client when talking to Manager/Validator; missing either EKU breaks mutual handshake verification on strict Enterprise CAs.', difficulty: 'Senior' },
      { q: 'How do you replace an expiring Enterprise Root CA without taking down a global SD-WAN fabric?', a: 'B1-B2: Make every device trust both the old and new Root CAs before you start issuing new device certificates. Senior Detail: Append the new Root CA to the existing PEM trust chain bundle, push it to all Managers, Validators, Controllers, and WAN edges first, verify `root-ca-chain-status Installed` fleet-wide, re-sign leaf certs in waves, and remove the old Root CA only after zero devices present it.', difficulty: 'Principal' },
      { q: 'What is the operational advantage of running Manager as an Enterprise Intermediate Sub-CA?', a: 'B1-B2: It keeps the master Root CA safely offline while letting Manager sign router certificates automatically. Senior Detail: InfoSec keeps custody of the offline HSM Root CA key, signs one time-bound Subordinate CA cert for Manager, and avoids manual ADCS CSR ticket bottlenecks every time a branch router is replaced or renewed.', difficulty: 'Senior' },
      { q: 'Why can a brand-new cEdge fail certificate validation even when the signed cert and Root CA are 100% correct?', a: 'B1-B2: Because the router’s internal clock might be wrong. Senior Detail: X.509 certificates have strict `Not Before` / `Not After` timestamps. If a router boots with an unsynced clock (e.g., before NTP reaches VPN 0), valid certificates appear expired or not yet valid, aborting the DTLS/TLS handshake immediately.', difficulty: 'Senior' }
    ],
    references: [
      { label: 'Cisco Catalyst SD-WAN Certificates & Hardware Install Guide', url: REFS.sdwanCerts },
      { label: 'RFC 5280 — Internet X.509 PKI Certificate Profile', url: REFS.rfc5280 }
    ]
  });

  // 16. Device Identity: SUDI/TPM, Chassis Serial, Token & Authorized Serial Number List Sync
  addTopic(cisco, CAT, SUB_ONB, {
    id: 'sdwan5d1-onb-device-certs-whitelist',
    title: 'Device Identity: SUDI/TPM, Chassis Serial, Token & Authorized Serial Number List Sync',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Master hardware vs virtual WAN edge identity anchoring—Cisco SUDI/TPM chips, Smart Account CSV/PnP sync, OTP tokens, and authorized serial-number whitelist distribution to Validator and Controllers.',
    tags: ['SD-WAN', 'SUDI', 'TPM', 'Serial List', 'Smart Account', 'Whitelist', 'Zero Trust'],
    overview: 'Even if an attacker steals your **Organization Name** and knows your **Validator FQDN**, they **cannot join your SD-WAN fabric** unless their hardware/virtual identity sits on your **Authorized Serial Number List** (`valid-vedges` / `valid-vsmarts`). Physical Cisco routers anchor identity in an uncloneable **SUDI/TPM hardware chip**, while virtual C8000V routers rely on **Manager-issued UUID + OTP tokens**.',
    keyConcepts: [
      { term: 'SUDI / TPM Chip (Physical cEdge)', detail: 'Every physical Catalyst 8200/8300/8500 ships with a factory-burned **Cisco Secure Unique Device Identifier (SUDI)** certificate sealed inside a tamper-resistant **TPM 2.0** chip. That hardware identity proves the chassis is genuine Cisco hardware directly to Validator and Manager.' },
      { term: 'Chassis Number + Serial/Token (Virtual C8000V)', detail: 'Virtual routers lack TPM silicon. Manager generates a **Chassis UUID** and one-time **Token (OTP)** from the Smart Account virtual pool. Once the C8000V authenticates using that token, Manager signs its permanent certificate and flips the token status to `installed` (single-use anti-replay).' },
      { term: 'Whitelist Sync Path (Manager → Validator & Controllers)', detail: 'Authorized device serials come from **Cisco Smart Account / Plug-and-Play Connect** (synced via API) or a signed **`.viptela` serial file** uploaded manually in air-gapped networks. Manager **must push** (`Send to Controllers`) the updated list down to every Validator and Controller.' }
    ],
    architectureDetails: [
      { term: 'Device Validity States (Valid / Staging / Invalid)', title: 'Device Validity States (Valid / Staging / Invalid)', detail: 'Every edge in Manager carries one of three states: **`Valid`** (fully authorized to join OMP and forward user data), **`Staging`** (can connect to Manager for pre-configuration/upgrades in a warehouse, **cannot** form production data tunnels), and **`Invalid`** (blocked/decommissioned—Validator rejects immediately).' },
      { term: 'RMA Replacement Hygiene', title: 'RMA Replacement Hygiene', detail: 'When decommissioning or RMA-ing a stolen/failed branch router, mark its old chassis serial **`Invalid`** immediately and trigger **Send to Controllers**—revoking its ability to authenticate even if someone powers up the old box elsewhere.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never leave decommissioned routers marked **`Valid`** in Manager’s serial list, and never reuse an already-consumed virtual **OTP token** across two VMs. If a router is stuck in `Staging` at cutover time, it connects to Manager fine yet passes **zero production branch traffic**.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Keep an offline backup export of the **Smart Account authorized device list** (`.csv`/`.viptela`) inside your CMDB before bulk RMA swaps. If a serial is accidentally marked `Invalid` during cleanup, re-enable it to `Valid` and execute `Send to Controllers` immediately to restore control registration.' }
    ],
    cliConfigs: [
      {
        title: 'Verify Hardware SUDI/UUID & Cert Validity on cEdge (Simulated evidence)',
        label: 'Verify Hardware SUDI/UUID & Cert Validity on cEdge (Simulated evidence)',
        platform: 'Cisco IOS-XE 17.12 (Catalyst 8300 cEdge) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show sdwan certificate serial
show sdwan control local-properties | include uuid|board-serial|certificate-validity|chassis
show crypto pki certificates Cisco_SUDI | include Subject:|Status:
! Expected: Chassis UUID matches Manager WAN Edge list; SUDI cert Valid`
      },
      {
        title: 'Audit Authorized Edge Whitelist Sync on Validator (Simulated evidence)',
        label: 'Audit Authorized Edge Whitelist Sync on Validator (Simulated evidence)',
        platform: 'Catalyst SD-WAN Validator 20.12 CLI — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show orchestrator valid-vedges | include C8300-2N2S-4T2X|valid|staging|invalid
show control connections | include vedge|up
! Confirm newly purchased/RMA serial appears as 'valid' on EVERY Validator`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show sdwan certificate serial` displays matching Chassis UUID and hardware serial, and `show orchestrator valid-vedges` on every Validator confirms the device state is `valid` (not `staging` or missing).',
    troubleshooting: [
      {
        symptom: 'RMA replacement router reaches Validator over Internet but gets rejected with `boardid/serial invalid`',
        causes: ['New RMA serial was added to Cisco Smart Account but never synced into Manager, OR Manager never pushed `Send to Controllers`.'],
        resolution: ['Sync Smart Account (or upload signed serial file) inside Manager > Configuration > Devices > WAN Edge List.', 'Click **Send to Controllers** and confirm presence in `show orchestrator valid-vedges` on all Validators.']
      },
      {
        symptom: 'Warehouse-staged router appears green in Manager yet builds zero IPsec tunnels to DC hubs',
        causes: ['Device validity left in **`Staging`** state instead of flipped to **`Valid`**.'],
        resolution: ['Change device Validity from `Staging` to `Valid` in Manager, click **Send to Controllers**, and verify BFD tunnels come UP.']
      }
    ],
    labExercise: {
      title: 'Lab: Zero-Trust Serial Whitelist & RMA Offboarding Runbook',
      objectives: ['Differentiate physical SUDI auth vs virtual UUID+OTP onboarding', 'Document exact revocation steps for a stolen branch router'],
      steps: [
        'Compare onboarding prerequisites for a physical Catalyst 8200 vs a virtual Catalyst 8000V in AWS.',
        'Trace the exact workflow when a branch router arrives in a staging warehouse (`Staging` → template push → `Valid` at go-live).',
        'Write a 4-step security runbook to revoke a stolen branch router (`Invalid` → `Send to Controllers` → revoke cert → rotate local creds/keys).'
      ]
    },
    interviewQA: [
      { q: 'What prevents an attacker who knows your Validator FQDN and Organization Name from joining a rogue router to your SD-WAN?', a: 'B1-B2: The rogue router’s serial number will not be on your authorized whitelist, so Validator rejects it immediately. Senior Detail: Every physical Cisco router presents an uncloneable factory **SUDI/TPM certificate**, and Validator cross-checks its Chassis UUID/serial against the `valid-vedges` list synced from Manager. Without explicit authorization, DTLS onboarding aborts before reaching Controllers.', difficulty: 'Senior' },
      { q: 'Why does the `Staging` validity state exist in Manager’s WAN Edge List?', a: 'B1-B2: It lets you pre-configure and upgrade new routers safely before shipping them to a live branch. Senior Detail: In `Staging`, a router can authenticate to Manager to download templates and IOS-XE images, but Controllers block it from advertising production routes or forming live data-plane IPsec tunnels until ops flips it to `Valid`.', difficulty: 'Senior' },
      { q: 'What critical step do engineers often forget after uploading a new serial number file to Manager?', a: 'B1-B2: Pushing the updated list out to the Validators and Controllers. Senior Detail: Uploading/syncing the WAN Edge list only updates Manager’s local database. Until **`Send to Controllers`** runs, Validator and Controllers keep enforcing the stale whitelist and reject the newly ordered router.', difficulty: 'Senior' },
      { q: 'How do you securely decommission a retired or stolen physical branch router from the SD-WAN fabric?', a: 'B1-B2: Mark its serial number `Invalid` in Manager and push the update to all Controllers and Validators. Senior Detail: Setting `Invalid` + `Send to Controllers` immediately tears down active control tunnels and blocks re-authentication. Follow up by detaching its template, archiving its config backup, and rotating any shared local secrets.', difficulty: 'Senior' }
    ],
    references: [
      { label: 'Cisco Catalyst SD-WAN Hardware & Software Install Guide', url: REFS.sdwanCerts },
      { label: 'Cisco Catalyst SD-WAN Getting Started Guide', url: REFS.sdwanDeploy }
    ]
  });

  // 17. Automated Onboarding: Cisco Plug and Play (PnP) & ZTP Bootstrapping End-to-End Flow
  addTopic(cisco, CAT, SUB_ONB, {
    id: 'sdwan5d1-onb-pnp-ztp-flow',
    title: 'Automated Onboarding: Cisco Plug and Play (PnP) & ZTP Bootstrapping End-to-End Flow',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Trace the complete end-to-end automated onboarding sequence for factory-default Catalyst 8200/8300 routers via Cisco Plug and Play (PnP) and legacy ZTP, pinpointing every DNS, HTTPS, DHCP, and Validator handoff failure point.',
    tags: ['SD-WAN', 'PnP', 'ZTP', 'Zero-Touch', 'Onboarding', 'DHCP'],
    overview: 'Shipping thousands of branch routers pre-configured by hand is error-prone and expensive. **Cisco Plug and Play (PnP)** (`devicehelper.cisco.com`)—the modern successor to legacy Viptela **ZTP** (`ztp.cisco.com`)—allows an unboxed, factory-default cEdge to **power on, grab DHCP+DNS, contact Cisco Cloud, discover your company’s Validator FQDN/Org Name, authenticate via SUDI, and pull its entire production template automatically** with zero console cables.',
    keyConcepts: [
      { term: 'PnP (cEdge) vs Legacy ZTP (vEdge)', detail: 'Legacy vEdge devices contact `ztp.cisco.com` (UDP/HTTPS). Modern **IOS-XE cEdge** platforms use **Cisco Plug and Play Connect** (`devicehelper.cisco.com` over HTTPS TCP 443)—mapped automatically to your Smart Account **Controller Profile** holding Validator FQDN, Org Name, and Root CA.' },
      { term: 'Prerequisite: DHCP + DNS + Outbound HTTPS', detail: 'Out-of-the-box, WAN transport interfaces (typically `Gi0/0/0`) act as **DHCP clients** in VPN 0. The local ISP or site router **must** deliver IP, default gateway, reachable **DNS**, and allow outbound **HTTPS (TCP 443)** to `devicehelper.cisco.com` (or `ztp.cisco.com`) plus **DTLS (UDP 12346)** to Validator.' },
      { term: 'Controller Profile Mapping', detail: 'Inside Cisco Smart Account (**Plug and Play Connect**), every device serial maps to a **Controller Profile** containing: (1) Validator IP/FQDN, (2) Organization Name, (3) optional Root CA chain (if Enterprise CA). This is how a blank router knows *whose* SD-WAN it belongs to.' }
    ],
    architectureDetails: [
      { term: 'End-to-End 7-Step Automated Onboarding Flow', title: 'End-to-End 7-Step Automated Onboarding Flow', detail: '1) Boot factory cEdge in Controller Mode → 2) DHCP lease + DNS on WAN port → 3) Resolve `devicehelper.cisco.com` → 4) Mutual TLS auth with SUDI cert → 5) PnP returns Validator FQDN + Org Name + Root CA → 6) Edge connects to Validator (UDP 12346), gets Manager/Controller IPs → 7) Edge connects to Manager, receives signed cert + Device Template/Config Group → Production UP!' },
      { term: 'Static-IP or PPPoE Branch Caveat', title: 'Static-IP or PPPoE Branch Caveat', detail: 'PnP/ZTP **cannot** guess static ISP IPs, VLAN tags, or PPPoE credentials! Branches requiring static IPs, dot1Q subinterfaces, or proxy configs must either use an **upstream ISP CPE doing DHCP**, a **4G/5G cellular onboarding port**, or fall back to **manual/USB bootstrap**.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never plug a brand-new PnP router behind a **corporate SSL-decryption proxy** that substitutes its own CA cert. Intercepting TLS breaks `devicehelper.cisco.com` certificate pinning and silently halts onboarding.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Always include a **pre-staged USB `ciscosdwan.cfg` bootstrap fallback** inside the shipping crate for remote sites where ISP DHCP/DNS behavior is uncertain—letting a local tech plug in one USB drive without needing a console cable or laptop.' }
    ],
    cliConfigs: [
      {
        title: 'Monitor Live Cisco PnP Onboarding State on cEdge (Simulated evidence)',
        label: 'Monitor Live Cisco PnP Onboarding State on cEdge (Simulated evidence)',
        platform: 'Cisco IOS-XE 17.12 (Catalyst 8200 cEdge) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show pnp tech-support | include Status|URL|Error|Controller
show pnp trace | tail 20
show dhcp lease
show ip dns view
! Expected: PnP connects to devicehelper.cisco.com:443 -> receives Validator FQDN`
      },
      {
        title: 'Post-PnP Handoff Verification to Validator & Manager (Simulated evidence)',
        label: 'Post-PnP Handoff Verification to Validator & Manager (Simulated evidence)',
        platform: 'Cisco IOS-XE 17.12 (Catalyst 8200 cEdge) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show sdwan control local-properties | include organization-name|vbond|certificate-validity
show sdwan control connections | tab
! Confirm Manager pushed final template and control connections transitioned UP`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show pnp tech-support` confirms successful HTTPS exchange with `devicehelper.cisco.com`, receipt of the company Controller Profile (Validator FQDN + Org Name), and subsequent DTLS registration into Manager with final Configuration Group pushed.',
    troubleshooting: [
      {
        symptom: 'Brand-new cEdge hangs in PnP discovery loop and never appears online in Manager',
        causes: ['WAN port received no DHCP lease or DNS failed to resolve `devicehelper.cisco.com`.', 'Upstream firewall inspects/decrypts TLS 443 traffic or blocks UDP 12346 outbound.'],
        resolution: ['Verify `show dhcp lease` and test `ping devicehelper.cisco.com` (or DNS lookup).', 'Bypass TLS decryption for `*.cisco.com` PnP endpoints and confirm Controller Profile serial mapping in Smart Account.']
      },
      {
        symptom: 'PnP succeeds and hands off Validator FQDN, but edge stays stuck before connecting to Manager',
        causes: ['Device serial not synced from Smart Account to Manager/Validator (`Send to Controllers` missing).', 'Mismatched `organization-name` entered in the Smart Account Controller Profile.'],
        resolution: ['Verify Controller Profile Org Name matches Manager character-for-character.', 'Trigger Smart Account Sync + **Send to Controllers** inside Manager.']
      }
    ],
    labExercise: {
      title: 'Lab: PnP End-to-End Packet Flow Trace & Failure Checklist',
      objectives: ['Draw all 7 automated onboarding hops with exact ports and protocols', 'Build a field-tech unboxing troubleshooting card'],
      steps: [
        'Diagram the packet flow from factory cEdge → DHCP/DNS → `devicehelper.cisco.com:443` → Validator `:12346` → Manager/Controllers.',
        'Mark exact failure symptom at each hop (No DHCP, DNS fail, SSL intercept, Wrong Controller Profile, Serial not synced).',
        'List the 3 branch scenarios where PnP/ZTP cannot run automatically and specify the bootstrap alternative.'
      ]
    },
    interviewQA: [
      { q: 'How does a factory-blank Catalyst 8200 know which company’s SD-WAN cloud to join when plugged in?', a: 'B1-B2: It calls home to Cisco’s PnP server, which looks up the router’s serial number and gives it your company’s Validator address. Senior Detail: Using DHCP+DNS on boot, the cEdge authenticates via its factory **SUDI certificate** to `devicehelper.cisco.com` over HTTPS. Cisco Plug and Play Connect matches that serial to your Smart Account’s **Controller Profile** and returns your Validator FQDN, Organization Name, and optional Root CA.', difficulty: 'Senior' },
      { q: 'What are the 3 most common reasons Cisco PnP fails on real-world branch rollouts?', a: 'B1-B2: Missing DHCP/DNS, static ISP IPs, or firewalls intercepting HTTPS traffic. Senior Detail: PnP relies on automatic DHCP IP+DNS on the default WAN port, direct un-intercepted HTTPS 443 to Cisco PnP cloud (no SSL inspection), and an accurate Smart Account Controller Profile synced to Manager/Validator.', difficulty: 'Senior' },
      { q: 'Why does legacy ZTP fail to handle branches with static ISP IPs or PPPoE circuits natively?', a: 'B1-B2: Because a blank router cannot know your ISP’s custom static IP or PPPoE password automatically. Senior Detail: Without DHCP auto-addressing on an un-tagged port, the router cannot reach DNS or `devicehelper.cisco.com`. Those branches require either cellular LTE/5G onboarding, an ISP CPE doing DHCP, or a pre-loaded Day-0/USB bootstrap file.', difficulty: 'Senior' },
      { q: 'What is the difference between `ztp.cisco.com` and `devicehelper.cisco.com`?', a: 'B1-B2: `ztp.cisco.com` is the older Viptela vEdge portal, while `devicehelper.cisco.com` is Cisco PnP for modern IOS-XE cEdge routers. Senior Detail: Legacy Viptela appliances use ZTP redirect servers; modern Catalyst 8000/ISR/ASR cEdge platforms natively use Cisco **Plug and Play (PnP) Connect** backed by Smart Account Virtual Accounts.', difficulty: 'Senior' }
    ],
    references: [
      { label: 'Cisco Catalyst SD-WAN Automated Onboarding (PnP)', url: REFS.sdwanPnp },
      { label: 'Cisco Catalyst SD-WAN Getting Started Guide', url: REFS.sdwanDeploy }
    ]
  });

  // 18. Air-Gapped & Manual cEdge Bootstrap: Day-0 CLI, cloud-init & USB Deployment
  addTopic(cisco, CAT, SUB_ONB, {
    id: 'sdwan5d1-onb-manual-bootstrap',
    title: 'Air-Gapped & Manual cEdge Bootstrap: Day-0 CLI, cloud-init & USB Deployment',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Execute deterministic manual onboarding for air-gapped, static-IP, and cloud-hosted cEdge routers using `ciscosdwan.cfg`, USB Day-0 drives, `cloud-init`, and minimal CLI bootstrapping.',
    tags: ['SD-WAN', 'Bootstrap', 'Air-Gapped', 'ciscosdwan.cfg', 'USB', 'cloud-init'],
    overview: 'Not every branch has DHCP + Internet access to `devicehelper.cisco.com`. **Air-gapped OT plants, defense sites, MPLS-only offices, static-IP ISPs, and AWS/Azure C8000V instances** rely on **deterministic Day-0 bootstrap files**—delivering `system-ip`, `site-id`, `organization-name`, `vbond`, WAN static IP, Enterprise Root CA, and (for virtual edges) the OTP token via **USB drive, `cloud-init`, or console CLI**.',
    keyConcepts: [
      { term: 'Exact Bootstrap Filename (`ciscosdwan.cfg`)', detail: 'Physical IOS-XE cEdge routers automatically search **`bootflash:`** and **`usb0:`** at boot for a file named **`ciscosdwan.cfg`** (or `ciscosdwan_cloud_init.cfg` for C8000V). If found, the router parses it directly into Controller Mode config and skips cloud PnP.' },
      { term: 'Minimal Day-0 Required Stanzas', detail: 'A valid bootstrap contains **only** what is required to reach Validator and Manager: `system` (`system-ip`, `site-id`, `organization-name`, `vbond`), `vpn 0` transport interface (IP/DHCP, `tunnel-interface`, `color`, default route, DNS/NTP), and Enterprise Root CA certificate if non-Cisco PKI.' },
      { term: 'Zero Credentials / Secret Hygiene', detail: 'Never hardcode plaintext reusable admin passwords or private keys inside shared Git repos hosting bootstrap templates. Generate per-site bootstraps dynamically from Manager (**Download Bootstrap Configuration**) or inject secrets via Vault/CI at build time.' }
    ],
    architectureDetails: [
      { term: 'USB Zero-Touch Field Procedure', title: 'USB Zero-Touch Field Procedure', detail: 'Format a standard FAT32 USB drive, copy the site’s Manager-generated **`ciscosdwan.cfg`** to root, plug it into the cEdge front panel, and power on. IOS-XE imports the file automatically, saves it to `bootflash:`, and brings control tunnels up without touching a console cable.' },
      { term: 'Manual Console Bootstrap & Certificate Activation', title: 'Manual Console Bootstrap & Certificate Activation', detail: 'When using console CLI on an air-gapped site, enter minimal `config-transaction` stanzas, install the Enterprise Root CA (`request platform software sdwan root-cert-chain install`), and activate virtual UUID/OTP if running C8000V (`request platform software sdwan vedge_cloud activate chassis-number <UUID> token <OTP>`).' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Do **not** include conflicting service-side VRFs/BGP configs inside a minimal Day-0 bootstrap file. Keep bootstrap minimal so Manager owns 100% of final configuration cleanly via Device Template or Configuration Group push—avoiding NETCONF merge failures.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'If a bootstrap file contains a typo (e.g., wrong static IP/gateway or Org Name), overwrite `ciscosdwan.cfg` or execute `request platform software sdwan software reset` (or `controller-mode enable` clean wipe) to re-trigger clean Day-0 parsing from USB.' }
    ],
    cliConfigs: [
      {
        title: 'Minimal Static-IP Day-0 `ciscosdwan.cfg` Example (Simulated evidence)',
        label: 'Minimal Static-IP Day-0 `ciscosdwan.cfg` Example (Simulated evidence)',
        platform: 'Cisco IOS-XE 17.12 (Catalyst 8300 cEdge) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
system
 system-ip 10.100.10.25
 site-id 1025
 organization-name "CORP-PROD-ORG"
 vbond vbond.enterprise.example port 12346
!
ip name-server 198.51.100.53
!
interface GigabitEthernet0/0/0
 no shutdown
 ip address 203.0.113.25 255.255.255.252
!
ip route 0.0.0.0 0.0.0.0 203.0.113.26
!
sdwan
 interface GigabitEthernet0/0/0
  tunnel-interface
   encapsulation ipsec
   color biz-internet
   allow-service all
  exit
 exit`
      },
      {
        title: 'Verify Manual Bootstrap & Root CA Install on Air-Gapped cEdge (Simulated evidence)',
        label: 'Verify Manual Bootstrap & Root CA Install on Air-Gapped cEdge (Simulated evidence)',
        platform: 'Cisco IOS-XE 17.12 (Catalyst 8300 cEdge) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
dir bootflash: | include ciscosdwan
show sdwan control local-properties | include organization-name|vbond|root-ca-chain
show sdwan control connections | tab
! Note: For Enterprise CA use: request platform software sdwan root-cert-chain install bootflash:root-ca.pem`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): Router parses `ciscosdwan.cfg` cleanly on boot, brings up `GigabitEthernet0/0/0` with static RFC 5737 doc IP, validates the installed Root CA chain, and establishes DTLS control tunnels to Validator and Manager.',
    troubleshooting: [
      {
        symptom: 'Router boots from USB drive but completely ignores the bootstrap file and falls back to PnP',
        causes: ['Filename mismatch (e.g., `ciscosdwan.cfg.txt` hidden Windows extension or wrong name).', 'USB formatted as NTFS/exFAT instead of FAT32.'],
        resolution: ['Confirm exact filename **`ciscosdwan.cfg`** (no `.txt` extension) on a **FAT32** USB drive.', 'Verify visibility from IOS-XE CLI using `dir usb0:` before rebooting.']
      },
      {
        symptom: 'Virtual C8000V loads `cloud-init` yet remains unauthorized in Manager',
        causes: ['OTP token expired, already used by another VM, or copied with a trailing space/newline.'],
        resolution: ['Re-generate a fresh token in Manager (for valid unused UUID) and verify `show sdwan control local-properties | include uuid|otp`.']
      }
    ],
    labExercise: {
      title: 'Lab: Generate a Minimal Static-IP USB Bootstrap File',
      objectives: ['Author a clean minimal `ciscosdwan.cfg` containing zero unnecessary service-side sprawl', 'Verify exact FAT32/filename requirements for field techs'],
      steps: [
        'Write a Day-0 bootstrap for `site-id 1050` using RFC 5737 doc IP `198.51.100.10/30` and gateway `198.51.100.9`.',
        'Include an Enterprise Root CA install step for an air-gapped factory site.',
        'Document the difference between `ciscosdwan.cfg` (physical cEdge) and `ciscosdwan_cloud_init.cfg` (virtual C8000V).'
      ]
    },
    interviewQA: [
      { q: 'When is a manual/USB bootstrap required instead of Cisco PnP?', a: 'B1-B2: Whenever a site lacks DHCP, uses static IPs/PPPoE, or is air-gapped with no Internet access. Senior Detail: Static ISP circuits, dot1Q tagged uplinks, MPLS-only offices without Internet breakout, and sovereign/OT air-gapped networks cannot reach `devicehelper.cisco.com` automatically and require explicit Day-0 bootstrap files (`ciscosdwan.cfg`).', difficulty: 'Senior' },
      { q: 'Why should a Day-0 bootstrap file stay minimal instead of holding the full branch configuration?', a: 'B1-B2: So Manager stays the single source of truth and pushes the complete config cleanly after onboarding. Senior Detail: Cramming service VRFs, BGP, and ACLs into a bootstrap file creates duplicate state, increases typo risk, and causes NETCONF merge conflicts when Manager attaches the official Device Template or Configuration Group.', difficulty: 'Senior' },
      { q: 'What simple mistake causes Windows-prepared USB bootstrap drives to fail silently on physical cEdge routers?', a: 'B1-B2: Formatting as NTFS or accidentally leaving `.txt` at the end of the filename. Senior Detail: IOS-XE expects **`ciscosdwan.cfg`** (or `ciscosdwan_cloud_init.cfg` for cloud-init) at the root of a **FAT32** USB partition; hidden extensions like `ciscosdwan.cfg.txt` cause the router to skip local bootstrap and stall in PnP.', difficulty: 'Senior' },
      { q: 'In an air-gapped network with an Enterprise Root CA, what extra file must be delivered with Day-0 bootstrap?', a: 'B1-B2: The Enterprise Root (and any Intermediate) CA certificate chain. Senior Detail: Without public ZTP/PnP delivery, the cEdge only trusts built-in Cisco CAs at boot; you must install the complete PEM trust chain (`root-ca-chain install`) before it can validate your on-premises Validator and Manager certificates.', difficulty: 'Senior' }
    ],
    references: [
      { label: 'Cisco Catalyst SD-WAN Bootstrap & Hardware Install Guide', url: REFS.sdwanCerts },
      { label: 'RFC 5737 — IPv4 Address Blocks Reserved for Documentation', url: REFS.rfc5737 }
    ]
  });

  // 19. Control Connections: DTLS (UDP 12346) vs TLS (TCP 23456), Port Hopping & Cipher Suites
  addTopic(cisco, CAT, SUB_ONB, {
    id: 'sdwan5d1-onb-dtls-tls-control',
    title: 'Control Connections: DTLS (UDP 12346) vs TLS (TCP 23456), Port Hopping & Cipher Suites',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Master DTLS (UDP 12346–12426) vs TLS (TCP 23456–23536) control-plane transport behavior, port-hopping increments (+20 offset), MTU considerations, and modern cipher suite hardening.',
    tags: ['SD-WAN', 'DTLS', 'TLS', 'Port Hopping', 'UDP 12346', 'TCP 23456', 'Ciphers'],
    overview: 'Catalyst SD-WAN builds encrypted control-plane tunnels between WAN edges and Validator/Manager/Controllers using **DTLS (UDP, default)** or **TLS (TCP, optional)**. Understanding **base port `12346`**, **port hopping (`+20` offset up to `12426`)**, and when to switch to **TLS (`23456`–`23536`)** saves hours when debugging stubborn enterprise firewalls and ISP UDP rate-limiters.',
    keyConcepts: [
      { term: 'DTLS (Default: UDP 12346) vs TLS (TCP 23456)', detail: '**DTLS** runs over UDP with low overhead and native STUN compatibility for NAT discovery—making it Cisco’s default control protocol. **TLS** runs over TCP (default base port `23456`) and excels behind **strict TCP-friendly corporate firewalls, proxies, or lossy satellite links** that throttle/drop UDP.' },
      { term: 'Port Hopping (+20 Increment, 5 Ports Max)', detail: 'When multiple control connections originate behind **one PAT/NAT public IP** or a port fails, SD-WAN hops ports in **increments of `+20`**: `12346` → `12366` → `12386` → `12406` → `12426` (DTLS) or `23456` → `23476` → `23496` → `23516` → `23536` (TLS). Blocking `12366+` breaks multi-controller failover!' },
      { term: 'Cipher Suite Alignment', detail: 'Control tunnels negotiate strong AEAD/TLS 1.2/1.3 ciphers (e.g., `AES256-GCM-SHA384`). Hardened security audits (FIPS/compliance) can restrict legacy CBC ciphers on **both** Controllers and Edges simultaneously.' }
    ],
    architectureDetails: [
      { term: 'Validator Always Uses DTLS First', title: 'Validator Always Uses DTLS First', detail: 'Note a subtle gotcha: even when you configure **TLS** for Manager and Controller control connections, **initial orchestration to Validator still commonly runs DTLS (UDP 12346)** (unless specific TLS validator support/config applies). Always permit UDP 12346 to Validator even in TLS-preferred designs!' },
      { term: 'Multi-Core Controller Port Offsets', title: 'Multi-Core Controller Port Offsets', detail: 'High-scale Controllers and Managers spread DTLS/TLS connections across multiple CPU threads (`vdaemon` instances) mapped to offset ports (`12346`, `12446`, `12546`, `12646`, `12746`… on multi-core Cisco Cloud controllers). Permitting only single port `12346` in firewall rules causes **random subset outages**!' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never assume permitting *only* `UDP 12346` is enough on an enterprise firewall. **Allow the full control port range** documented in Cisco’s firewall matrix (typically `UDP 12346–12426` / controller core offsets and `TCP 23456–23536` if TLS is enabled).' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Before changing control-plane transport from **DTLS to TLS** globally, test on **one pilot site** behind a Controller configured to listen on *both* DTLS and TLS simultaneously (`dual-stack`). If TLS fails, reverting the edge tunnel-interface control protocol drops cleanly back to DTLS.' }
    ],
    cliConfigs: [
      {
        title: 'Inspect Active DTLS/TLS Protocol, Local/Remote Ports & Ciphers (Simulated evidence)',
        label: 'Inspect Active DTLS/TLS Protocol, Local/Remote Ports & Ciphers (Simulated evidence)',
        platform: 'Cisco IOS-XE 17.12 (Catalyst 8300 cEdge) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show sdwan control connections | include PEER|PROTOCOL|PUBLIC-PORT|LOCAL-PORT|STATE
show sdwan control local-properties | include protocol|port-hop|port-offset|cipher
! Expected: dtls (udp 12346+) or tls (tcp 23456+); port-hopping enabled`
      },
      {
        title: 'Switch Tunnel Interface Control Preference to TLS (Simulated evidence)',
        label: 'Switch Tunnel Interface Control Preference to TLS (Simulated evidence)',
        platform: 'Cisco IOS-XE 17.12 (Catalyst 8300 cEdge) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
sdwan
 interface GigabitEthernet0/0/0
  tunnel-interface
   control-connection-protocol tls
   ! Default is dtls; requires Controllers listening on TLS TCP 23456-23536`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show sdwan control connections` confirms active `dtls` (`12346`/`12366`) or `tls` (`23456`/`23476`) sessions with verified `AES256-GCM` cipher suite and active port-hopping offset.',
    troubleshooting: [
      {
        symptom: 'Branch router connects to 1 Controller cleanly, yet fails to build a second connection to Controller-2',
        causes: ['Firewall permitted `UDP 12346` only and blocked hopped ports (`12366`, `12386`, `12406`, `12426`).', 'Edge port-hopping disabled manually while sitting behind shared NAT.'],
        resolution: ['Open full Cisco SD-WAN DTLS (`UDP 12346–12426`) and/or TLS (`TCP 23456–23536`) port ranges across firewalls.', 'Verify `port-hop` status in `show sdwan control local-properties`.']
      },
      {
        symptom: 'DTLS control tunnels flap constantly on a satellite or strict ISP circuit',
        causes: ['ISP aggressively polices/drops UDP traffic or fragments large DTLS certificate packets during handshake.'],
        resolution: ['Enable **TLS (TCP 23456)** on the Controller and edge `tunnel-interface` for reliable TCP retransmission and segmentation during handshake.']
      }
    ],
    labExercise: {
      title: 'Lab: DTLS Port-Hopping & Firewall Permit Audit',
      objectives: ['Calculate the 5 default DTLS and TLS hopped ports', 'Test behavior when base port 12346 is blocked'],
      steps: [
        'Write out all 5 default DTLS ports (`12346` + increments of `20`) and all 5 TLS ports (`23456` + increments of `20`).',
        'Explain why multi-core Controllers require additional port offsets beyond `12426`.',
        'Document when to prefer TLS over DTLS and verify what Validator still requires.'
      ]
    },
    interviewQA: [
      { q: 'Why does Catalyst SD-WAN use DTLS (UDP 12346) by default instead of TLS (TCP 23456)?', a: 'B1-B2: UDP has lower overhead and works smoothly with NAT traversal and STUN discovery. Senior Detail: DTLS avoids TCP-over-TCP meltdown, supports built-in NAT hole-punching/STUN probing via Validator, and keeps handshake latency minimal—while TLS remains available for TCP-only firewalls or lossy satellite links.', difficulty: 'Senior' },
      { q: 'What happens if a firewall admin permits ONLY `UDP 12346` and blocks everything else?', a: 'B1-B2: Control connections may fail randomly or only connect to one controller. Senior Detail: SD-WAN uses **port hopping** (`+20` offset: `12346, 12366, 12386, 12406, 12426`) to bypass blocked ports and balance multi-controller sessions behind PAT, plus higher core offsets on multi-core Controllers. Blocking hopped ports breaks redundancy and cloud scaling.', difficulty: 'Senior' },
      { q: 'When is switching control connections from DTLS to TLS justified?', a: 'B1-B2: When an ISP or corporate firewall throttles, drops, or breaks UDP packets. Senior Detail: Lossy links (VSAT/legacy cellular) or restrictive proxies/firewalls that handle TCP reliably while dropping fragmented UDP DTLS certificate handshakes benefit from TLS (`TCP 23456–23536`).', difficulty: 'Senior' },
      { q: 'Why must you still audit DTLS/UDP ports even if you enable TLS for Manager and Controller connections?', a: 'B1-B2: Validator onboarding and data-plane IPsec tunnels still rely heavily on UDP. Senior Detail: Even with TLS control tunnels to Controllers/Manager, **IPsec ESP data planes (UDP 12346–12426 / 4500)** and initial **STUN/DTLS Validator discovery** require UDP reachability across the WAN.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco SD-WAN Firewall Ports Reference', url: REFS.sdwanFirewall },
      { label: 'RFC 9147 — DTLS 1.3 Protocol Specification', url: REFS.rfc9147 }
    ]
  });

  // 20. Validator High Availability: DNS Round-Robin, Dual Public IPs & Anycast Considerations
  addTopic(cisco, CAT, SUB_ONB, {
    id: 'sdwan5d1-onb-vbond-redundancy',
    title: 'Validator High Availability: DNS Round-Robin, Dual Public IPs & Anycast Considerations',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Architect resilient Validator (vBond) high availability using DNS multi-A-record round-robin, dual-AZ public IPs, TTL tuning, and explain why naive Anycast or VIP load-balancers break STUN orchestration.',
    tags: ['SD-WAN', 'Validator', 'vBond', 'High Availability', 'DNS Round-Robin', 'Anycast'],
    overview: 'A single Validator is an orchestration single point of failure for onboarding new branches and re-registering recovering edges. Cisco’s recommended HA pattern is **at least two independent Validators on distinct public IPs** (across separate AZs/DCs) published under **one shared DNS FQDN (multiple A-records)**—NOT behind a traditional reverse proxy or L4 load balancer.',
    keyConcepts: [
      { term: 'DNS Multi-A-Record Resolution', detail: 'An FQDN like `vbond.enterprise.example` resolves to multiple Validator public IPs (e.g., `203.0.113.10` and `198.51.100.10`). WAN edges cache the returned list and automatically **try the next IP in the list** if the first Validator times out—providing stateless active/active HA with zero load-balancer bottleneck.' },
      { term: 'Why Standard NAT/VIP Load Balancers Break Validator', detail: 'Placing two Validators behind a **single VIP load balancer** breaks **STUN/DTLS source-IP expectations** and creates asymmetric UDP return paths. If an edge sends DTLS to VIP `A` and Validator replies from IP `B`, stateful branch firewalls drop the packet instantly.' },
      { term: 'DNS TTL & Maintenance Agility', detail: 'Keep the Validator FQDN **TTL low (60–300 seconds)**. During a DC/cloud Validator migration or outage, lowering TTL beforehand allows rapid DNS updates so recovering branches stop hitting a decommissioned Validator IP.' }
    ],
    architectureDetails: [
      { term: 'Private MPLS + Public DIA Dual-Transport Reachability', title: 'Private MPLS + Public DIA Dual-Transport Reachability', detail: 'If your branches carry **both MPLS and DIA**, ensure DNS resolves Validator to IPs reachable on *both* transports—or deploy **hybrid reachability** (Validator public IP advertised carefully or reachable via DIA breakout, plus private route if MPLS-only sites exist). Remember: MPLS-only sites cannot reach `203.0.113.x` without a dedicated Internet gateway or private Validator interface.' },
      { term: 'Anycast Tradeoffs for Global Enterprises', title: 'Anycast Tradeoffs for Global Enterprises', detail: 'Naive **BGP Anycast** advertising the exact same Validator IP from EU and US DCs risks mid-handshake route shifts if BGP converges, breaking stateful DTLS sessions. Cisco **recommends unique unicast IPs + DNS multi-A-record** (or GeoDNS steering regions to regional unicast Validators).' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never deploy two Validators that share the **same hypervisor host, same ISP circuit, or same Firewall HA pair**. True HA requires **independent failure domains** (separate AZ/DC + separate public AS/ISP).' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'To test Validator HA safely, temporarily block UDP 12346 to Validator-1 on **one pilot branch** and verify it fails over smoothly to Validator-2 in DNS without interrupting active Controller/OMP or BFD traffic. Restore Validator-1 rule immediately afterward.' }
    ],
    cliConfigs: [
      {
        title: 'Verify Multi-IP DNS Resolution for Validator on cEdge (Simulated evidence)',
        label: 'Verify Multi-IP DNS Resolution for Validator on cEdge (Simulated evidence)',
        platform: 'Cisco IOS-XE 17.12 (Catalyst 8300 cEdge) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show ip dns view
show hosts vbond.enterprise.example
! Expected DNS A-record response:
!   203.0.113.10
!   198.51.100.10
show sdwan control local-properties | include vbond|dns`
      },
      {
        title: 'Audit Both Validators Connected to Manager & Controllers (Simulated evidence)',
        label: 'Audit Both Validators Connected to Manager & Controllers (Simulated evidence)',
        platform: 'Catalyst SD-WAN Manager 20.12 CLI — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show control connections | include vbond|up
! Expected: Manager shows 'up' DTLS connections to ALL deployed Validators`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show hosts vbond.enterprise.example` returns two distinct RFC 5737 documentation IPs representing Validators in separate AZs/DCs, and Manager maintains active `up` connections to every Validator simultaneously.',
    troubleshooting: [
      {
        symptom: 'When Validator-1 goes offline during DR test, remote branches never fall over to Validator-2',
        causes: ['Branch Day-0 config hardcoded Validator-1 raw IP instead of the shared FQDN.', 'DNS server returned only one A-record or cached stale IP with 24-hour TTL.'],
        resolution: ['Standardize every edge template on the **Validator FQDN** (never raw IPs).', 'Add Validator-2 public IP to the same DNS A-record set and lower TTL to 60–300 seconds.']
      },
      {
        symptom: 'Manager rejects Validator-2 or branches report `valid-vedges` mismatch during failover',
        causes: ['Validator-2 missing from Manager device list, or authorized serial list failed to sync after Validator-2 addition.'],
        resolution: ['Confirm both Validators show `up` in Manager `show control connections` and trigger **Send to Controllers** to sync whitelists.']
      }
    ],
    labExercise: {
      title: 'Lab: Dual-Validator DNS HA & Failover Design',
      objectives: ['Design a two-AZ Validator deployment with zero shared failure domains', 'Verify why multi-A-record DNS beats L4 VIP load balancing'],
      steps: [
        'Assign two distinct RFC 5737 doc IPs (`203.0.113.10`, `198.51.100.10`) to `vbond.enterprise.example` with TTL `300s`.',
        'Verify that Manager and every Controller connect to **both** Validators simultaneously.',
        'Trace the exact failover sequence when a recovering branch hits Validator-1 (down) and pivots to Validator-2.'
      ]
    },
    interviewQA: [
      { q: 'Why does Cisco recommend DNS multi-A-record round-robin instead of putting Validators behind a load-balancer VIP?', a: 'B1-B2: Load balancers complicate UDP/STUN replies and introduce an extra failure point. Senior Detail: Validators run stateless STUN/DTLS orchestration. Edges natively cache multiple DNS A-records and rotate cleanly on timeout; putting Validators behind a VIP risks asymmetric UDP source IPs, broken NAT discovery, and stateful branch firewall drops.', difficulty: 'Senior' },
      { q: 'Why is naive BGP Anycast usually avoided for Catalyst SD-WAN Validators?', a: 'B1-B2: If routing shifts mid-connection, the encrypted handshake breaks. Senior Detail: DTLS sessions are stateful against the specific Validator node handling the handshake. Uncontrolled Anycast route flapping flips packets to a different Validator mid-handshake. Using unique unicast IPs with DNS multi-A-record (or GeoDNS) keeps sessions deterministic.', difficulty: 'Principal' },
      { q: 'What happens if you hardcode Validator-1’s raw IP in 500 branch configs and need to move your Data Center?', a: 'B1-B2: You have to touch all 500 routers manually to update the IP. Senior Detail: Using a DNS **FQDN** abstracts IP changes completely: you spin up new Validators, add them to DNS A-records with low TTL, let edges migrate gracefully, and retire old IPs with zero branch config edits.', difficulty: 'Senior' },
      { q: 'Do Managers and Controllers connect to only one Validator or to ALL Validators?', a: 'B1-B2: To ALL Validators at the same time. Senior Detail: While a WAN edge needs only one active Validator registration, Managers and Controllers maintain persistent connections to *every* Validator so serial whitelists, Root CA chains, and Controller IP lists remain identically synchronized across the orchestration plane.', difficulty: 'Senior' }
    ],
    references: [
      { label: 'Cisco Catalyst SD-WAN Design Guide (CVD)', url: REFS.sdwanCvd },
      { label: 'RFC 5389 — STUN Protocol', url: REFS.rfc5389 }
    ]
  });

  // 21. Controller Groups, Max-Control-Connections & Regional vSmart Affinity
  addTopic(cisco, CAT, SUB_ONB, {
    id: 'sdwan5d1-onb-controller-affinity',
    title: 'Controller Groups, Max-Control-Connections & Regional vSmart Affinity',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Scale global SD-WAN control planes using Controller Groups, `max-control-connections`, and regional Controller (vSmart) affinity to bound latency, shrink blast radius, and guarantee deterministic redundancy.',
    tags: ['SD-WAN', 'Controller Groups', 'vSmart Affinity', 'max-control-connections', 'Scale'],
    overview: 'In a small 50-site fabric, every branch simply connects to both Controllers. In a **global 2,000-site deployment spanning EMEA, Americas, and APAC**, connecting every branch to every Controller wastes tunnels, adds cross-ocean latency, and widens fault domains. **Controller Groups**, **`max-control-connections`**, and **`controller-group-list`** let architects pin branches deterministically to regional Controller pairs with automatic cross-region failover.',
    keyConcepts: [
      { term: '`max-control-connections` (Default: 2 Per Transport)', detail: 'Sets the **maximum number of active Controller (vSmart) connections** allowed per WAN transport interface (`tunnel-interface`). Setting `max-control-connections 2` on both `mpls` and `biz-internet` yields up to 4 connections per edge (unless capped globally)—preventing a router from opening unnecessary sessions to 8 global Controllers.' },
      { term: 'Controller Groups (`group-id`)', detail: 'Each Controller is tagged with an integer **`controller-group-id`** (e.g., `1`=EMEA pair, `2`=AMER pair, `3`=APAC pair). WAN edges receive an ordered **`controller-group-list 1 2`** telling them to prefer their local regional pair (`1`) first and fail over to secondary region (`2`) only if needed.' },
      { term: '`control-connections 0` (Data-Only Backup Circuits)', detail: 'On metered or expensive **4G/5G/satellite backup** links, setting `max-control-connections 0` suppresses continuous DTLS/OMP keepalives across that metered transport while keeping it ready for data-plane IPsec traffic or backup routing!' }
    ],
    architectureDetails: [
      { term: 'Cross-Region Redundancy Rule', title: 'Cross-Region Redundancy Rule', detail: 'Always deploy **at least 2 Controllers per Controller Group** in separate AZs inside the region. With `controller-group-list 1 2` and `max-control-connections 2`, an EMEA branch connects to EMEA-vSmart-1 and EMEA-vSmart-2—and automatically spills over to AMER pair (`2`) if *both* EMEA Controllers vanish.' },
      { term: 'Control Blast Radius Containment', title: 'Control Blast Radius Containment', detail: 'Sharding 2,000 branches evenly across 3–4 Controller Groups means a single regional control-plane restart or CPU spike impacts **only 25–33% of sites** rather than recalculating OMP for the entire global enterprise simultaneously.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never assign `max-control-connections 0` on **ALL** transports of a WAN edge! Doing so isolates the router from Manager and Controllers completely, locking it out of management until you console in locally to recover.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'When rebalancing Controller Groups on a live global fleet, update `controller-group-list` in **small site batches (10% per wave)** and monitor `show omp peers` load distribution on both old and new Controllers to prevent simultaneous thundering-herd reconnect storms.' }
    ],
    cliConfigs: [
      {
        title: 'Configure Controller Group Affinity on cEdge (Simulated evidence)',
        label: 'Configure Controller Group Affinity on cEdge (Simulated evidence)',
        platform: 'Cisco IOS-XE 17.12 (Catalyst 8300 cEdge) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
system
 controller-group-list 1 2
!
sdwan
 interface GigabitEthernet0/0/0
  tunnel-interface
   color mpls restrict
   max-control-connections 2
  exit
 !
 interface Cellular0/2/0
  tunnel-interface
   color lte
   max-control-connections 0
  exit`
      },
      {
        title: 'Verify Active Controller Group Membership & Peer Count (Simulated evidence)',
        label: 'Verify Active Controller Group Membership & Peer Count (Simulated evidence)',
        platform: 'Cisco IOS-XE 17.12 (Catalyst 8300 cEdge) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show sdwan control connections | include vsmart|CONTROLLER-GROUP|COLOR|STATE
show sdwan control local-properties | include controller-group|max-control`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show sdwan control connections` shows two active `vsmart` sessions belonging to Controller Group `1` over primary transport, zero control overhead on the metered `lte` color (`max-control-connections 0`), and standby failover order `2` confirmed.',
    troubleshooting: [
      {
        symptom: 'EMEA branch connects to a US Controller with 160ms RTT even though EMEA Controllers are healthy',
        causes: ['Missing `controller-group-list` affinity on the branch, causing Validator to hand back Controllers round-robin.', 'EMEA Controller `controller-group-id` misconfigured to match US group.'],
        resolution: ['Confirm each Controller’s `controller-group-id` matches its region (`1`=EMEA, `2`=AMER).', 'Push `controller-group-list 1 2` to EMEA branches via Manager Configuration Group.']
      },
      {
        symptom: 'Metered 4G/LTE backup SIM hits data cap unexpectedly with zero user outages',
        causes: ['Control plane DTLS/BFD keepalives running continuously on `lte` color because `max-control-connections 0` was omitted.'],
        resolution: ['Set `max-control-connections 0` on metered cellular transport (keeping primary wired transport carrying control tunnels) and review BFD/NAT-T keepalive timers.']
      }
    ],
    labExercise: {
      title: 'Lab: Global 3-Region Controller Group Plan',
      objectives: ['Design Controller Groups for EMEA, AMER, and APAC with cross-region failover', 'Prevent metered LTE control-plane billing spikes'],
      steps: [
        'Assign `group-id 1` (EMEA x2), `group-id 2` (AMER x2), and `group-id 3` (APAC x2).',
        'Write the exact `controller-group-list` priority sequence for each region.',
        'Configure `max-control-connections` on `mpls`, `biz-internet`, and metered `lte` backup links.'
      ]
    },
    interviewQA: [
      { q: 'Why do global SD-WAN deployments use Controller Groups instead of letting every branch connect to every Controller?', a: 'B1-B2: To keep branches talking to nearby regional Controllers and stop one giant outage from hitting the whole company. Senior Detail: Grouping Controllers by region (`group-id` + `controller-group-list`) reduces DTLS/OMP latency, balances memory/CPU scale deterministically across pairs, prevents wasted sessions across oceans, and shrinks blast radius during upgrades or faults.', difficulty: 'Principal' },
      { q: 'What does `max-control-connections 0` accomplish on a cellular LTE backup interface?', a: 'B1-B2: It stops constant background control traffic from eating up a metered cellular data plan. Senior Detail: With `max-control-connections 0`, the edge avoids running persistent DTLS control connections to Manager/Controllers over LTE—leaving control anchored on primary wired circuits—while keeping the interface eligible for backup data tunnels if needed.', difficulty: 'Senior' },
      { q: 'What happens if you accidentally set `max-control-connections 0` on every transport of a branch router?', a: 'B1-B2: The router cuts itself off from Manager and Controllers completely. Senior Detail: Zero active control connections means no OMP updates, no template pushes, and no remote GUI management—forcing local console recovery.', difficulty: 'Senior' },
      { q: 'How many Controllers should belong to a single Controller Group at minimum?', a: 'B1-B2: At least two, placed in different failure zones. Senior Detail: Pairing two Controllers per group inside separate AZs/DCs gives immediate intra-region HA before falling back across WAN latency boundaries to a secondary regional group.', difficulty: 'Senior' }
    ],
    references: [
      { label: 'Cisco Catalyst SD-WAN Design Guide (CVD)', url: REFS.sdwanCvd },
      { label: 'Cisco SD-WAN Troubleshoot Control Connections', url: REFS.sdwanTshoot }
    ]
  });

  // 22. NAT Types (Full/Restricted/Port-Restricted/Symmetric) & STUN Discovery in SD-WAN
  addTopic(cisco, CAT, SUB_ONB, {
    id: 'sdwan5d1-onb-nat-types-stun',
    title: 'NAT Types (Full/Restricted/Port-Restricted/Symmetric) & STUN Discovery in SD-WAN',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Diagnose how Full-Cone, Restricted-Cone, Port-Restricted, and Symmetric NAT impact SD-WAN data-plane IPsec hole-punching and STUN discovery—and engineer reliable hub-assisted designs when Symmetric NAT blocks direct spoke-to-spoke tunnels.',
    tags: ['SD-WAN', 'NAT', 'STUN', 'Symmetric NAT', 'CGNAT', 'Data Plane'],
    overview: 'Almost every broadband branch sits behind **NAT**—an ISP router, enterprise firewall, or **Carrier-Grade NAT (CGNAT)** on 5G/LTE. While **control connections** traverse almost any NAT outbound to Validator/Controllers, **direct branch-to-branch data-plane IPsec tunnels** depend heavily on the **NAT type** detected via **STUN**. Recognizing **Symmetric NAT** immediately prevents days of futile UDP debugging.',
    keyConcepts: [
      { term: 'Full-Cone & Restricted-Cone NAT (SD-WAN Friendly)', detail: '**Full-Cone (1:1)** maps internal `IP:port` consistently to one external `IP:port` and accepts inbound packets from any source. **Restricted-Cone / Port-Restricted** reuse that same mapped external `IP:port` across destinations—allowing **UDP hole-punching** so direct spoke-to-spoke IPsec tunnels succeed!' },
      { term: 'Symmetric NAT (The Direct-Mesh Killer!)', detail: '**Symmetric NAT** assigns a **different random external UDP port for every unique destination IP:port**! Because Validator only saw the port mapped toward *Validator*, the port advertised in OMP TLOCs is **wrong** for remote branches—causing **direct Symmetric-to-Symmetric tunnels to fail permanently**.' },
      { term: 'Public-Side TLOC vs Private-Side TLOC', detail: 'Every TLOC carries both a **`public-ip:public-port`** (discovered via STUN by Validator) and a **`private-ip:private-port`** (local interface). Behind NAT, peers target the `public` pair over the Internet.' }
    ],
    architectureDetails: [
      { term: 'Which NAT Combinations Build Direct IPsec Tunnels?', title: 'Which NAT Combinations Build Direct IPsec Tunnels?', detail: 'Full/Restricted + Full/Restricted = **UP**! Full-Cone + Symmetric = **UP** (Full-Cone accepts the new random port). **Port-Restricted + Symmetric** or **Symmetric + Symmetric** = **DOWN!** (Neither side matches the advertised external port!). Solution: place DC **Hubs on public IPs or 1:1 Full-Cone Static NAT** and hub-and-spoke those branches.' },
      { term: 'NAT Detection Inside `show sdwan bfd` / `local-properties`', title: 'NAT Detection Inside `show sdwan bfd` / `local-properties`', detail: 'SD-WAN classifies detected NAT on each WAN interface directly as `N` (Full-Cone/No NAT), `R` (Restricted), `PR` (Port-Restricted), or **`S` (Symmetric)**—letting engineers spot CGNAT/Symmetric NAT in one CLI command.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Do **not** promise full-mesh direct branch-to-branch IPsec across **LTE/5G CGNAT or strict corporate firewalls doing Symmetric PAT**. Unless at least one endpoint (your DC Hub) sits on a **public IP / 1:1 Full-Cone NAT**, tunnels between two Symmetric branches **cannot** form directly.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'When encountering a Symmetric-NAT branch ISP that refuses bridge/static-IP mode, **re-route that branch’s traffic through a Hub-and-Spoke policy** immediately using its Site-List while opening a carrier ticket to replace CGNAT with static IP/bridge mode.' }
    ],
    cliConfigs: [
      {
        title: 'Inspect Detected NAT Type & STUN Public/Private Mappings (Simulated evidence)',
        label: 'Inspect Detected NAT Type & STUN Public/Private Mappings (Simulated evidence)',
        platform: 'Cisco IOS-XE 17.12 (Catalyst 8300 cEdge) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show sdwan control local-properties | include wan-interfaces|public-ip|private-ip|nat
! Example NAT flags:
!   public-ip 203.0.113.45  public-port 12346  private-ip 192.168.10.2  nat-type: S (Symmetric)
show sdwan bfd sessions | include site|color|public|state`
      },
      {
        title: 'Verify Symmetric Peer BFD Failure vs Hub Tunnel Success (Simulated evidence)',
        label: 'Verify Symmetric Peer BFD Failure vs Hub Tunnel Success (Simulated evidence)',
        platform: 'Cisco IOS-XE 17.12 (Catalyst 8300 cEdge) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show sdwan omp tlocs | include 10.100.10.25|public-ip|public-port|color
! Notice: Branch-to-Hub (Full-Cone/No-NAT) tunnel = UP
!         Branch-to-Branch (Symmetric-to-Symmetric) tunnel = DOWN`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show sdwan control local-properties` explicitly reveals private vs STUN-discovered public IP/port and flags the upstream NAT behavior (`N`/`R`/`PR`/`S`); DC hub tunnels stay `up` even behind Symmetric NAT.',
    comparisonTable: {
      title: 'Direct Spoke-to-Spoke IPsec Tunnel Matrix by NAT Type',
      headers: ['Branch A \\ Branch B', 'No NAT / Full-Cone', 'Restricted / Port-Restricted', 'Symmetric NAT (CGNAT)'],
      rows: [
        ['No NAT / Full-Cone', 'UP (Direct)', 'UP (Direct)', 'UP (Direct)'],
        ['Restricted / Port-Restricted', 'UP (Direct)', 'UP (Direct via hole-punch)', 'DOWN (Hub required)'],
        ['Symmetric NAT (CGNAT)', 'UP (Direct)', 'DOWN (Hub required)', 'DOWN (Hub required)']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Branch A and Branch B both build UP tunnels to DC Hub, yet direct Branch-A-to-Branch-B BFD stays permanently DOWN',
        causes: ['One or both branches sit behind **Symmetric NAT / ISP CGNAT**, causing Validator-learned UDP ports to mismatch actual peer ports.'],
        resolution: ['Check NAT type on both edges via `show sdwan control local-properties`.', 'Either switch ISP modem to bridge/static-IP mode (Full-Cone) or route Branch A ↔ B via DC Hub using centralized control policy (`hub-and-spoke`).']
      },
      {
        symptom: 'ISP firewall drops intermittent BFD keepalives every 60–120 seconds behind PAT',
        causes: ['Aggressive firewall UDP session timeout expiring NAT translation state between keepalives.'],
        resolution: ['Enable/tune **`nat-refresh-interval`** (e.g., `5s`) on the tunnel interface or raise ISP firewall UDP session timeout above 180 seconds.']
      }
    ],
    labExercise: {
      title: 'Lab: NAT Type & STUN Discovery Diagnosis',
      objectives: ['Differentiate Port-Restricted vs Symmetric NAT translation tables', 'Design a deterministic workaround for CGNAT 5G branches'],
      steps: [
        'Draw a NAT translation table for `192.168.1.10:12346` sending packets to Validator (`203.0.113.10:12346`) and Branch-B (`198.51.100.20:12346`) under Port-Restricted vs Symmetric NAT.',
        'Explain why `DC Hub` on a public IP (`No NAT`) still connects cleanly to *every* Symmetric branch.',
        'Document the 2 fixes when a 5G/LTE CGNAT branch cannot form direct tunnels to another office.'
      ]
    },
    interviewQA: [
      { q: 'Why does Symmetric NAT break direct branch-to-branch SD-WAN tunnels even when both branches reach the DC Hub fine?', a: 'B1-B2: Symmetric NAT picks a brand-new random external port for every destination, so the port Validator sees is wrong for other branches. Senior Detail: When Branch A talks to Validator, Symmetric NAT assigns port `P1` and OMP advertises `P1`. When Branch A tries to reach Branch B, NAT assigns `P2`—so Branch B’s incoming packets targeting `P1` get dropped. The DC Hub works only because it sits on a public IP / 1:1 Full-Cone NAT without port randomization.', difficulty: 'Principal' },
      { q: 'Which NAT combination always requires hub-and-spoke hair-pinning instead of direct spoke-to-spoke IPsec?', a: 'B1-B2: Symmetric-to-Symmetric and Symmetric-to-Port-Restricted. Senior Detail: In both pairs, neither side exposes a predictable reachable UDP port matching what OMP learned from Validator STUN discovery—requiring a Full-Cone or public-IP DC Hub relay.', difficulty: 'Senior' },
      { q: 'What is the cleanest fix when an ISP forces CGNAT (Symmetric NAT) on a remote office broadband circuit?', a: 'B1-B2: Either request a static public IP / bridge mode, or steer that branch through your DC Hub. Senior Detail: If the carrier cannot remove CGNAT (common on 4G/5G failover), place the branch in a centralized Hub-and-Spoke site-list so all traffic rides securely over the always-UP Hub tunnel.', difficulty: 'Senior' },
      { q: 'Why does `nat-refresh-interval` matter behind consumer/ISP PAT firewalls?', a: 'B1-B2: It sends tiny periodic packets to stop the firewall from timing out and forgetting the tunnel mapping. Senior Detail: Cheap ISP routers often purge idle UDP NAT entries in 30–60 seconds. Keeping periodic refresh probes shorter than the firewall UDP timeout preserves persistent tunnel reachability.', difficulty: 'Senior' }
    ],
    references: [
      { label: 'RFC 5389 — Session Traversal Utilities for NAT (STUN)', url: REFS.rfc5389 },
      { label: 'Cisco Catalyst SD-WAN Design Guide (CVD)', url: REFS.sdwanCvd }
    ]
  });

  // 23. Certificate Lifecycle: Expiry Outage Scenarios, Rotation & Automated Renewal Audit
  addTopic(cisco, CAT, SUB_ONB, {
    id: 'sdwan5d1-onb-cert-expiry-renewal',
    title: 'Certificate Lifecycle: Expiry Outage Scenarios, Rotation & Automated Renewal Audit',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Prevent catastrophic fabric-wide SD-WAN certificate expiry outages by designing automated expiry audits, staggered renewal workflows, NTP drift alerts, and emergency expired-cert recovery procedures.',
    tags: ['SD-WAN', 'Certificates', 'Expiry', 'Renewal', 'Outage Prevention', 'Audit'],
    overview: 'In Cisco Catalyst SD-WAN history, **expired control-plane certificates** are one of the highest-impact self-inflicted outage causes. When a **Validator, Controller, Manager, or Root CA certificate expires**, mutual DTLS/TLS authentication collapses instantaneously—taking down management, control updates, and eventually new tunnel formation across an entire global fleet.',
    keyConcepts: [
      { term: 'Automated Cisco CA Renewal vs Manual Enterprise CA', detail: 'In **Cisco-Hosted Cloud** with automated CA, Cisco handles controller/edge cert renewals smoothly (typically 30–60 days before expiry). In **On-Premises / Enterprise CA** deployments, renewals are **100% the customer’s responsibility**—requiring proactive calendar alerts at **90, 60, and 30 days** prior to `Not After`.' },
      { term: 'Zero-Downtime Staggered Controller Renewal', detail: 'Never expire or replace **both** Controllers’ or Validators’ certificates at the exact same minute. Renew **Controller-2**, verify `certificate-validity Valid` and healthy OMP peers, wait briefly, then renew **Controller-1**.' },
      { term: 'Expired Cert Symptoms vs Real Underlay Outage', detail: 'When a cert expires, ping/underlay ICMP across VPN 0 works 100%, yet `show sdwan control connections` flips to **`challenge` / `connect` / `ERR_CERT_EXPIRED`** across affected peers simultaneously.' }
    ],
    architectureDetails: [
      { term: 'Mandatory Expiry Monitoring Thresholds', title: 'Mandatory Expiry Monitoring Thresholds', detail: 'Query Manager API (`/dataservice/certificate/stats/summary` and device cert endpoints) or SNMP/CLI daily via automated pipeline. Trigger **Info** at **90 days**, **Warning (Change Ticket)** at **60 days**, and **Critical Page** at **30 days** remaining—never rely on memory or static spreadsheets.' },
      { term: 'Emergency Expired-Controller Recovery Note', title: 'Emergency Expired-Controller Recovery Note', detail: 'If a Controller or Manager cert expires in production, **existing data-plane traffic survives temporarily via OMP Graceful Restart (12h)**. Do **not** blindly reboot healthy WAN edges! Generate a fresh CSR on the expired controller, sign it immediately (validating NTP), install the new cert, and trigger `Send to Controllers`—restoring control cleanly.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never roll the **system clock backward** on a production Controller as a "shortcut" for an expired cert! Breaking monotonic time corrupts cluster Neo4j/Kafka state, logs, Kerberos/TACACS, and creates unpredictable auth failures.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Stage every manual Enterprise CA renewal **one non-primary Controller first** while keeping the primary Controller untouched with valid remaining lifetime. Only after confirming 100% of pilot edges reconnect cleanly with the renewed cert do you proceed to the remaining pair.' }
    ],
    cliConfigs: [
      {
        title: 'Fleet-Wide Certificate Expiry Audit on Manager (Simulated evidence)',
        label: 'Fleet-Wide Certificate Expiry Audit on Manager (Simulated evidence)',
        platform: 'Catalyst SD-WAN Manager 20.12 CLI — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show certificate summary
show certificate installed | include Subject:|Not Before:|Not After:|Serial
show certificate root-ca-cert | include Issuer:|Not After:
! Also query REST API GET /dataservice/certificate/vsmart/list & /vedge/list for automated 90/60/30d alerts`
      },
      {
        title: 'Verify cEdge Certificate Validity & Clock Sync (Simulated evidence)',
        label: 'Verify cEdge Certificate Validity & Clock Sync (Simulated evidence)',
        platform: 'Cisco IOS-XE 17.12 (Catalyst 8300 cEdge) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show sdwan certificate installed | include Not After:|Status
show sdwan control local-properties | include certificate-validity|certificate-status
show ntp status | include Clock is
! Expected: Clock is synchronized; certificate-validity Valid; >30 days remaining`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show certificate summary` confirms zero expired/expiring certs (<30 days), `certificate-validity` reports `Valid` across every node, and `show ntp status` confirms synchronized stratum clock.',
    troubleshooting: [
      {
        symptom: 'All branches simultaneously lose control connection to Controller-1 with `certificate expired` errors',
        causes: ['Manual Enterprise CA certificate reached `Not After` without renewal.', 'NTP drift on Controller-1 jumped clock past cert expiration window.'],
        resolution: ['Verify `show clock` and `show ntp status` immediately. Do **not** reboot edges (let Graceful Restart hold forwarding).', 'Generate new CSR on Controller-1, sign with Enterprise CA (verify EKUs + Org Name), install cert, and confirm control recovery before renewing Controller-2.']
      },
      {
        symptom: 'Automated renewal script reports `valid`, yet one remote site drops control connections',
        causes: ['Root CA bundle rotated on Controllers but skipped pushing to that offline/unreachable branch edge.'],
        resolution: ['Install updated Root CA chain on the affected edge via OOB/console (`root-cert-chain install`) and re-sync via Manager.']
      }
    ],
    labExercise: {
      title: 'Lab: Automated Certificate Expiry Risk Calendar & Recovery Runbook',
      objectives: ['Design a 90/60/30-day monitoring threshold table covering Root CA, Controllers, Managers, Validators, and Edges', 'Write a safe staggered renewal sequence'],
      steps: [
        'List all 4 certificate types in an Enterprise CA SD-WAN fabric and their typical validity lifespans (e.g., 1–2 years leaf, 5–10 years Root).',
        'Document the exact REST API read-only check schedule (daily cron, alerting thresholds, Slack/PagerDuty escalation).',
        'Write the 5-step emergency recovery runbook if Controller-1 expires on a Sunday morning while Controller-2 still has 10 days left.'
      ]
    },
    interviewQA: [
      { q: 'What is the #1 thing you must NOT do during a live expired-certificate incident on your Controllers?', a: 'B1-B2: Do not reboot your branch routers or turn back the server clocks. Senior Detail: Rebooting WAN edges wipes their cached OMP routes/keys gained from Graceful Restart and turns a recoverable control outage into a hard data outage. Rolling clocks backward breaks cluster databases and auth. Instead, leave edges forwarding and immediately install fresh signed certs on the expired Controllers.', difficulty: 'Principal' },
      { q: 'Why do Enterprise CA deployments suffer far more certificate-expiry outages than Cisco-Hosted Cloud?', a: 'B1-B2: Because the customer team has to track and renew certificates manually instead of letting Cisco automate it. Senior Detail: Manual offline ADCS/HSM signing requires human CSR generation, ticket approvals, chain validation, and staggered pushes—making automated 90/60/30-day REST API monitoring mandatory.', difficulty: 'Senior' },
      { q: 'In what order should you renew certificates across a redundant pair of Controllers?', a: 'B1-B2: One at a time, making sure the first one comes back completely healthy before touching the second. Senior Detail: Renew Controller-2, verify `certificate-validity Valid`, verify DTLS/OMP peers return `up`, confirm traffic/policies match, and only then renew Controller-1—maintaining continuous control availability throughout.', difficulty: 'Senior' },
      { q: 'Why does ICMP ping still succeed across VPN 0 during a total SD-WAN certificate expiry outage?', a: 'B1-B2: Because the Internet and IP routing underneath are completely fine—only the encrypted login failed. Senior Detail: Certificate expiration breaks the **DTLS/TLS mutual authentication handshake** (`challenge`/`connect` states) without affecting L3 underlay routing, creating a classic diagnostic signature where pings work yet all control tunnels drop simultaneously.', difficulty: 'Senior' }
    ],
    references: [
      { label: 'Cisco SD-WAN Troubleshoot Control Connections', url: REFS.sdwanTshoot },
      { label: 'RFC 5280 — X.509 Certificate Validity', url: REFS.rfc5280 }
    ]
  });

  // 24. Enterprise Firewall Permit Matrix for SD-WAN Control, Data & Orchestration Planes
  addTopic(cisco, CAT, SUB_ONB, {
    id: 'sdwan5d1-onb-control-firewall-ports',
    title: 'Enterprise Firewall Permit Matrix for SD-WAN Control, Data & Orchestration Planes',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Build a complete, zero-guesswork enterprise firewall allowlist covering SD-WAN Orchestration, Control, Management, Data IPsec, PnP/ZTP, DNS, NTP, and cloud telemetry ports—preventing partial-connectivity deployment delays.',
    tags: ['SD-WAN', 'Firewall Ports', 'Matrix', 'DTLS', 'TLS', 'IPsec', 'Security Policy'],
    overview: 'More Catalyst SD-WAN deployments stall on **firewall change tickets** than on routing design. Opening *only* `UDP 12346` leaves multi-core controllers, port-hopping, PnP, DNS, NTP, and IPsec data tunnels half-broken. This topic consolidates the **exact directionality, protocol, port ranges, and inspection exemptions** (no SSL decrypt / no UDP ALG) required by enterprise security teams.',
    keyConcepts: [
      { term: 'DTLS/TLS Control & Orchestration Ranges', detail: 'Edges initiate outbound **DTLS `UDP 12346–12426`** (default) or **TLS `TCP 23456–23536`** to Validator, Manager, and Controllers. Multi-core cloud Controllers/Managers also listen on higher offset ranges (`12446`, `12546`… per Cisco’s official matrix)—allow full destination ranges, not a single port.' },
      { term: 'Data-Plane IPsec & NAT-T Ports', detail: 'Edge-to-edge and edge-to-hub IPsec tunnels use **`UDP 12346–12426`** (and **`UDP 4500` / IP Protocol `50` ESP** where applicable for standard IKEv2/SIG/Umbrella or non-NAT IPsec). Confirm symmetric UDP return flows are allowed statefully.' },
      { term: 'Supporting Infra & Inspection Exemptions', detail: 'Allow **DNS (`UDP/TCP 53`)**, **NTP (`UDP 123`)**, and **PnP/ZTP (`TCP 443` to `devicehelper.cisco.com` / `ztp.cisco.com`)**. Crucially, **DISABLE SSL/TLS decryption, Deep Packet Inspection, and SIP/UDP ALGs** on SD-WAN control and IPsec flows.' }
    ],
    architectureDetails: [
      { term: 'DMZ Controller Inbound vs Branch Outbound', title: 'DMZ Controller Inbound vs Branch Outbound', detail: 'At **branch offices**, almost all SD-WAN rules are **outbound** stateful permits (`Branch → Validator/Controller/Manager/Hub`). At **On-Premises Controller DMZs**, firewall rules must permit **inbound** `UDP 12346–12426` / `TCP 23456–23536` to the **1:1 Static NAT public IPs** of Validator, Manager, and Controllers.' },
      { term: 'ICMP Fragmentation Needed (PMTUD)', title: 'ICMP Fragmentation Needed (PMTUD)', detail: 'Always allow **ICMP Type 3 Code 4 (Fragmentation Needed)** between VPN 0 tunnel endpoints. Blocking it blindly on perimeter firewalls creates silent **MTU blackholes** that break large HTTPS/TLS transfers while small pings pass.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never permit **`TCP 443` to Cisco PnP** through an authenticating corporate proxy or TLS-decrypting firewall! Certificate pinning fails immediately, halting automated branch onboarding with opaque SSL errors.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Validate firewall rules *before* Day-0 cutover using **synthetic port/DF-bit checks from a test laptop or staging cEdge** behind the target branch firewall. Maintain dedicated, tagged SD-WAN firewall policy objects so emergency changes can be rolled back atomically without touching corporate user rules.' }
    ],
    cliConfigs: [
      {
        title: 'Pre-Cutover Connectivity & Port Check from Staging cEdge (Simulated evidence)',
        label: 'Pre-Cutover Connectivity & Port Check from Staging cEdge (Simulated evidence)',
        platform: 'Cisco IOS-XE 17.12 (Catalyst 8300 cEdge) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
! 1) Verify DNS, NTP, and PnP HTTPS reachability
ping 198.51.100.53 source GigabitEthernet0/0/0 repeat 3
show ntp associations
telnet devicehelper.cisco.com 443 /source-interface GigabitEthernet0/0/0
! 2) Verify DF-bit MTU across WAN (detect PMTUD blackhole early)
ping 203.0.113.10 source GigabitEthernet0/0/0 size 1472 df-bit`
      },
      {
        title: 'Audit Active Local/Remote Tunnel Ports Used by Edge (Simulated evidence)',
        label: 'Audit Active Local/Remote Tunnel Ports Used by Edge (Simulated evidence)',
        platform: 'Cisco IOS-XE 17.12 (Catalyst 8300 cEdge) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show sdwan control connections | include PEER|PROTOCOL|PUBLIC-PORT|LOCAL-PORT|STATE
show sdwan bfd sessions | include site|public-ip|public-port|state`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): Pre-cutover probes confirm DNS/NTP reachability, `TCP 443` opens cleanly to `devicehelper.cisco.com`, DF-bit ping validates clean path MTU, and active control/BFD sessions match approved firewall port ranges.',
    comparisonTable: {
      title: 'Catalyst SD-WAN Core Firewall Permit Matrix (Summary)',
      headers: ['Traffic Flow', 'Protocol / Port', 'Direction (Branch)', 'SSL Inspect / ALG'],
      rows: [
        ['Validator / Orchestration', 'UDP `12346` (range `12346–12426`)', 'Outbound (Inbound at DMZ)', 'BYPASS / OFF'],
        ['Control / Manager (DTLS)', 'UDP `12346–12426` (+core offsets)', 'Outbound (Inbound at DMZ)', 'BYPASS / OFF'],
        ['Control / Manager (TLS opt)', 'TCP `23456–23536` (+core offsets)', 'Outbound (Inbound at DMZ)', 'BYPASS / OFF'],
        ['Data Plane IPsec / BFD', 'UDP `12346–12426`, `4500`, ESP `50`', 'Bidirectional (Branch ↔ Hub)', 'BYPASS / OFF'],
        ['Cisco PnP / ZTP', 'TCP `443` (`devicehelper`/`ztp.cisco.com`)', 'Outbound', 'BYPASS SSL Decrypt'],
        ['DNS / NTP / PMTUD', 'UDP `53`, `123`, ICMP `3/4`', 'Outbound / Bidirectional', 'Standard']
      ]
    },
    troubleshooting: [
      {
        symptom: 'InfoSec firewall ticket closes as "Completed", yet new branch only connects to Validator and drops Controllers',
        causes: ['Firewall permitted `UDP 12346` only to Validator IP and omitted Controller/Manager IPs or higher core-offset ports.'],
        resolution: ['Pull exact destination IP/port tuples from Manager Cloud Portal allowlist (or on-prem Controller inventory) and confirm full port ranges (`12346–12426` + offsets).']
      },
      {
        symptom: 'Control plane works intermittently behind corporate NGFW with DPI/App-ID enabled',
        causes: ['Firewall misclassifies DTLS/IPsec packets or applies aggressive UDP session reset timers / ALG inspection.'],
        resolution: ['Create an explicit **application-override / bypass** rule exempting SD-WAN control and IPsec flows from SSL inspection, IPS scanning, and UDP ALGs.']
      }
    ],
    labExercise: {
      title: 'Lab: Submit a Complete Firewall Change Request Matrix',
      objectives: ['Translate SD-WAN plane requirements into exact source/destination/port/action rules', 'Include mandatory inspection bypasses'],
      steps: [
        'Write exact firewall rules for a **Branch DIA firewall** (outbound only) covering Validator, 2 Controllers, Manager, PnP, DNS, NTP, and PMTUD.',
        'Write exact firewall rules for an **On-Prem Controller DMZ firewall** (inbound 1:1 static NAT).',
        'Attach a 3-line InfoSec justification explaining why SSL decryption must be bypassed for `devicehelper.cisco.com` and DTLS/TLS.'
      ]
    },
    interviewQA: [
      { q: 'Why do security teams break SD-WAN onboarding when they turn on SSL decryption for outbound TCP 443?', a: 'B1-B2: Because the router expects Cisco’s real certificate and rejects the firewall’s fake inspection certificate. Senior Detail: Cisco PnP (`devicehelper.cisco.com`) and control planes enforce strict **mTLS certificate validation / pinning**. SSL decryption replaces the cert chain and breaks onboarding immediately—always bypass inspection for SD-WAN endpoints.', difficulty: 'Senior' },
      { q: 'Why must ICMP Type 3 Code 4 ("Fragmentation Needed") be permitted on SD-WAN perimeter firewalls?', a: 'B1-B2: It lets routers learn the real maximum packet size across the Internet so big files do not stall silently. Senior Detail: Blocking ICMP 3/4 breaks **Path MTU Discovery (PMTUD)** across encapsulated IPsec/GRE tunnels—producing classic blackholes where pings and SSH work while HTTPS/SMB downloads freeze.', difficulty: 'Senior' },
      { q: 'What is the difference between branch firewall rules and on-premises Controller DMZ firewall rules?', a: 'B1-B2: Branches mostly open outbound traffic, while Controller DMZs must accept inbound traffic on 1:1 static NAT IPs. Senior Detail: Every WAN edge initiates DTLS/TLS connections outbound toward Validator/Manager/Controllers; on-prem DMZ firewalls must permit inbound control ranges cleanly without PAT or ALG mangling.', difficulty: 'Senior' },
      { q: 'Why is opening only single port `UDP 12346` a classic firewall ticket mistake in Catalyst SD-WAN?', a: 'B1-B2: Because SD-WAN uses extra nearby ports for multi-controller failover and high-scale cloud controllers. Senior Detail: Port hopping uses `+20` increments (`12346–12426`) and multi-core cloud controllers bind higher offset ports; single-port rules cause flaky partial connectivity where one session works and others time out.', difficulty: 'Senior' }
    ],
    references: [
      { label: 'Cisco SD-WAN Firewall Ports for Deployments', url: REFS.sdwanFirewall },
      { label: 'RFC 4301 — IPsec Architecture', url: REFS.rfc4301 }
    ]
  });

  // 25. Systematic Triage: Control Connections Stuck in `connect`, `challenge`, or `init`
  addTopic(cisco, CAT, SUB_ONB, {
    id: 'sdwan5d1-onb-tshoot-control-down',
    title: 'Systematic Triage: Control Connections Stuck in `connect`, `challenge`, or `init`',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Execute rapid, hypothesis-driven root-cause triage for Catalyst SD-WAN control connections stuck in `init`, `connect`, `challenge`, or `down`—reading `local-error` and `remote-error` codes cleanly from `show sdwan control connections-history`.',
    tags: ['SD-WAN', 'Troubleshooting', 'Control Connections', 'connect', 'challenge', 'init'],
    overview: 'Every Senior/Principal SD-WAN interview eventually tests your **control-plane troubleshooting instinct**. When a branch refuses to turn green, **`show sdwan control connections-history`** is the single highest-signal CLI command on the router—pinpointing *exact* state progression (`init` → `connect` → `challenge` → `up`) plus explicit **`LOCAL ERROR`** and **`REMOTE ERROR`** codes telling you *precisely* whether the fault is underlay, firewall, Org Name, certificate, clock, or serial whitelist.',
    keyConcepts: [
      { term: 'State: `init` (Underlay / Local Config Barrier)', detail: 'The edge has not even started sending DTLS/TLS handshake packets successfully—typically **no route/ARP/DNS**, `tunnel-interface` down, `allow-service` blocking control, or missing `vbond` config.' },
      { term: 'State: `connect` (Transport / Firewall / Reachability)', detail: 'The edge sent DTLS `ClientHello` / TCP `SYN` packets, **but received no reply**—classic indicator of **ISP outage, upstream firewall dropping `UDP 12346` / `TCP 23456`, missing 1:1 NAT, or asymmetric return path**.' },
      { term: 'State: `challenge` (Auth / Cert / Org / Whitelist!)', detail: 'Layer 3/4 reachability **succeeded** and peers are actively exchanging certificates! Failures here mean **mismatched `organization-name`, expired/untrusted cert, bad NTP clock, or missing/invalid serial number on Validator**.' }
    ],
    architectureDetails: [
      { term: 'Decoding `LOCAL ERROR` vs `REMOTE ERROR` Codes', title: 'Decoding `LOCAL ERROR` vs `REMOTE ERROR` Codes', detail: 'In `show sdwan control connections-history`: **`CRTR_STUN` / `TMO`** = timeout/firewall block; **`CRTP` / `CRTV` / `CERT`** = certificate chain/expiry/clock fault; **`BOARDID` / `SRL`** = serial number missing or `Invalid` on Validator; **`ORGNM`** = case-sensitive `organization-name` mismatch; **`DTLSCNF`** = cipher/protocol mismatch.' },
      { term: 'Structured 5-Step Isolation Ladder', title: 'Structured 5-Step Isolation Ladder', detail: '1) Check **VPN 0 L3/DNS/ARP** → 2) Check **Interface `tunnel-interface` + `allow-service`** → 3) Read **`connections-history` State & Error Codes** → 4) Verify **Clock/NTP + Cert Validity + Org Name** → 5) Verify **Validator `valid-vedges` whitelist & firewall port ranges**.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never execute **`clear sdwan control connections`** across a production hub or blindly wipe device certificates during an incident before capturing `show sdwan control connections-history`. Clearing state erases valuable history timestamps needed for root-cause analysis.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Capture a targeted **evidence snapshot** (`local-properties`, `connections-history`, `certificate installed`, `ntp status`) into a log file *first*, fix **only the single proven root cause** (e.g., firewall rule, Org Name typo, or `Send to Controllers`), and verify state transitions cleanly to `up` with zero ongoing error increments.' }
    ],
    cliConfigs: [
      {
        title: 'Highest-Signal Control-Plane Triage Sequence on cEdge (Simulated evidence)',
        label: 'Highest-Signal Control-Plane Triage Sequence on cEdge (Simulated evidence)',
        platform: 'Cisco IOS-XE 17.12 (Catalyst 8300 cEdge) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show sdwan control connections
show sdwan control connections-history | tab
! Read STATE, LOCAL-ERROR, REMOTE-ERROR columns!
! Example patterns:
!   STATE: connect   | LOCAL-ERR: TMO    -> Firewall/NAT/Routing drop on UDP 12346
!   STATE: challenge | REMOTE-ERR: CRTP  -> Cert expired, wrong Root CA, or bad NTP clock
!   STATE: challenge | REMOTE-ERR: ORGNM -> Case-sensitive organization-name mismatch
!   STATE: challenge | REMOTE-ERR: BOARD -> Serial missing/invalid on Validator`
      },
      {
        title: 'Verify Supporting Local Properties, NTP & Debug Counters (Simulated evidence)',
        label: 'Verify Supporting Local Properties, NTP & Debug Counters (Simulated evidence)',
        platform: 'Cisco IOS-XE 17.12 (Catalyst 8300 cEdge) — Simulated evidence',
        code: `! # (Simulated evidence) Device tested: 0
show sdwan control local-properties | include personality|organization-name|vbond|certificate-validity|root-ca
show clock
show sdwan control summary
! Non-disruptive read-only checks before changing any config`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show sdwan control connections-history` pinpoints the exact failing state (`connect` vs `challenge`) and explicit error code (`TMO`, `CRTP`, `ORGNM`, `BOARD`), eliminating guesswork and letting engineers jump directly to the failing layer.',
    comparisonTable: {
      title: 'Control Connection Stuck-State Quick Reference',
      headers: ['State Stuck', 'Layer Reached', 'Most Common Root Causes', 'First Action'],
      rows: [
        ['`init`', 'Local interface / config', 'No IP/ARP/DNS, `vbond` missing, `shutdown`', 'Check VPN 0 interface, DNS & route'],
        ['`connect`', 'Packets sent, no reply', 'Firewall drops UDP 12346 / TCP 23456, NAT', 'Test reachability, open port ranges'],
        ['`challenge`', 'Handshake/Auth active', 'Bad cert/Root CA, NTP skew, Org Name, Serial', 'Read `LOCAL/REMOTE-ERR` + `show clock`'],
        ['`up` (flapping)', 'Connected then reset', 'MTU/fragmentation, dup `system-ip`, NAT timeout', 'Check `connections-history` & DF-bit ping']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Control connection flips repeatedly between `challenge` and `down` with `REMOTE-ERR: BOARDID` / `SRL`',
        causes: ['Device chassis/serial is missing, marked `Invalid`, or stuck in `Staging` on Validator.', 'Manager synced Smart Account but never pushed `Send to Controllers`.'],
        resolution: ['Verify exact serial inside `show orchestrator valid-vedges` on every Validator.', 'Ensure Validity is `Valid` in Manager and trigger **Send to Controllers**.']
      },
      {
        symptom: 'Control connection sits permanently in `connect` with `LOCAL-ERR: TMO` after branch firewall replacement',
        causes: ['New firewall dropped outbound `UDP 12346–12426` or applied SSL/DTLS inspection/ALG.', 'Symmetric NAT or missing NAT-T rule broke reply path.'],
        resolution: ['Verify firewall logs for denied `UDP 12346` packets from the branch WAN IP.', 'Permit full SD-WAN port range and bypass ALG/DPI inspection on control flows.']
      }
    ],
    labExercise: {
      title: 'Lab: Control-Plane Fault Injection & Root-Cause Matrix',
      objectives: ['Predict exact stuck state (`init`/`connect`/`challenge`) for 5 classic faults', 'Diagnose purely from `connections-history` output'],
      steps: [
        'Given 5 faults—(A) Wrong `vbond` DNS, (B) Blocked UDP 12346, (C) `organization-name` typo, (D) Unsynced NTP clock year 2005, (E) Duplicate `system-ip`—predict the exact state and error code for each.',
        'Write the exact 4 read-only `show sdwan` commands you paste first when paged at 03:00 AM.',
        'Explain why checking `connections-history` beats blindly running `clear sdwan control connections`.'
      ]
    },
    interviewQA: [
      { q: 'If a cEdge control connection is stuck in `connect`, what does that immediately tell you about the fault layer?', a: 'B1-B2: The router is trying to reach the controller, but nothing is answering back—almost always a network or firewall block. Senior Detail: In `connect`, local interface config and DNS succeeded, so certificates/Org Name/serials have not even been checked yet! Focus 100% on L3 routing, NAT, ISP drops, or firewall rules blocking `UDP 12346–12426` / `TCP 23456–23536`.', difficulty: 'Senior' },
      { q: 'If a control connection reaches `challenge` and then drops, why can you immediately stop debugging firewalls?', a: 'B1-B2: Because packets already got through both ways and the two devices are arguing about identity or security. Senior Detail: Reaching `challenge` proves bidirectional L3/L4 reachability. Read `LOCAL-ERROR` / `REMOTE-ERROR` in `connections-history` immediately for certificate expiry, untrusted Root CA, NTP clock skew, case-sensitive `organization-name` mismatch, or unauthorized serial number.', difficulty: 'Principal' },
      { q: 'What is the #1 troubleshooting command on a cEdge for diagnosing stuck control connections?', a: 'B1-B2: `show sdwan control connections-history`. Senior Detail: While `show sdwan control connections` shows only current live state, **`connections-history`** records the exact last failure state (`connect`/`challenge`), peer type, protocol, and explicit `LOCAL-ERROR` / `REMOTE-ERROR` codes—cutting triage time from hours to seconds.', difficulty: 'Senior' },
      { q: 'What classic root cause makes a control connection reach `up` and then flap down every few seconds?', a: 'B1-B2: Duplicate `system-ip` on two routers, MTU issues, or unstable ISP/NAT sessions. Senior Detail: Duplicate `system-ip` causes two edges to constantly steal the same OMP/control session back and forth on the Controller. Other top causes include DTLS fragmentation/MTU blackholes and aggressive firewall UDP timeouts.', difficulty: 'Principal' }
    ],
    references: [
      { label: 'Cisco SD-WAN Troubleshoot Control Connections', url: REFS.sdwanTshoot },
      { label: 'Cisco Catalyst SD-WAN Firewall Ports Reference', url: REFS.sdwanFirewall }
    ]
  });

})();
