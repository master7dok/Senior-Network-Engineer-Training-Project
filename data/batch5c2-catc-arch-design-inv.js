/**
 * Batch 5C.2 Cisco Catalyst Center Expert Engineering — Module 1 (16 Topics: Wave 1):
 * - Subcategory 1 (catc-arch-ha-dr): 6 topics (Architecture/Maglev/Naming, Physical DN2/DN3/DN4 vs Virtual Scale,
 *   Three-NIC Routing & L2 VIP, 3-Node HA Quorum & Recovery, Dependencies/Licensing/ISE/PKI, Upgrades/Backup/DR/Global Manager)
 * - Subcategory 2 (catc-hierarchy-design): 5 topics (50-Site/10-Country/2000-Sw/2000-AP Hierarchy, Inheritance Matrix,
 *   IP Address Pools & Reservations, Network/Wireless/Telemetry Profiles, M&A Onboarding & Naming Remediation)
 * - Subcategory 3 (catc-discovery-inventory): 5 topics (Authorized Discovery Lifecycle, Reachability vs Partial Collection,
 *   Logical vs Physical Chassis/Stack/SVL Serials, Module/Optic/RMA/Duplicate Hygiene, Credentials & Controllability Governance)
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

  const addTopic = (vendor, catDef, subDef, topic, hours = 3) => {
    const sub = ensureSubcategory(vendor, catDef, subDef);
    if (!sub) return;
    if (!sub.topics.some((t) => t.id === topic.id)) {
      sub.topics.push(topic);
      if (typeof vendor.estimatedHours === 'number') vendor.estimatedHours += hours;
    }
  };

  const CAT = {
    id: 'catalyst-center-masterclass',
    name: 'Catalyst Center Enterprise Engineering (2.3.7.x / 3.x)',
    icon: '🧭',
    summary: 'Complete Principal-level engineering mastery of Cisco Catalyst Center (formerly Cisco DNA Center): cluster architecture, 50-site hierarchy design, logical-vs-chassis inventory reconciliation, SWIM 2,000-switch upgrade waves, Assurance forensics, REST APIs, integrations, and interview defense.'
  };

  const SUB_ARCH = {
    id: 'catc-arch-ha-dr',
    name: 'Architecture, Appliances, Networking, HA & DR',
    summary: 'DNAC-to-Catalyst Center evolution, Maglev/Kubernetes microservices, DN2/DN3/DN4 vs Virtual ESXi/AWS/Azure/KVM sizing, 3-NIC routing, 3-node HA quorum, licensing, backups, and Global Manager.'
  };
  const SUB_HIER = {
    id: 'catc-hierarchy-design',
    name: 'Network Hierarchy, Inheritance & Multi-Site Design',
    summary: 'Global-Area-Building-Floor modeling, IP pools, DNS/DHCP/NTP/AAA/Syslog/SNMP inheritance vs overrides, M&A onboarding, and 50-site manufacturing scale.'
  };
  const SUB_INV = {
    id: 'catc-discovery-inventory',
    name: 'Authorized Discovery & Operational Inventory Reconciliation',
    summary: 'Discovery governance, Reachability vs Partial Collection failures, Logical Device vs Physical Stack/SVL chassis reconciliation, RMA/duplicate hygiene, and controllability.'
  };

  const REFS = {
    ds237: 'https://www.cisco.com/c/en/us/products/collateral/cloud-systems-management/dna-center/nb-06-dna-center-data-sheet-cte-en.html',
    ds324: 'https://www.cisco.com/c/en/us/products/collateral/cloud-systems-management/dna-center/catalyst-center-3-2-4-ds.html',
    dsDn4: 'https://www.cisco.com/c/en/us/products/collateral/cloud-systems-management/dna-center/catalyst-center-dn4-ds.html',
    dsEsxi: 'https://www.cisco.com/c/en/us/products/collateral/cloud-systems-management/dna-center/cat-center-2-3-7-virtual-app-vmware-esxi-ds.html',
    ha237: 'https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center/2-3-7/ha_guide/b_cisco_catalyst_center_ha_guide_237x.html',
    ha32: 'https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center/articles/ha/catalyst_center_32x_ha_guide.html',
    admin237: 'https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center/2-3-7/admin_guide/b_cisco_catalyst_center_admin_guide_237.html',
    ug237: 'https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center/2-3-7/user_guide/b_cisco_catalyst_center_user_guide_237.html',
    invCh11: 'https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center/2-3-7/user_guide/b_cisco_catalyst_center_user_guide_237/b_cisco_dna_center_ug_2_3_7_chapter_011.html',
    matrix: 'https://www.cisco.com/c/dam/en/us/td/docs/Website/enterprise/catalyst_center_compatibility_matrix/index.html',
    upgrade: 'https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/dna-center/upgrade/b_cisco_catalyst_center_upgrade_guide.html',
    gm: 'https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center/collections/catalyst-center-global-manager-user-content.html',
    lic: 'https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center/collections/catalyst-licensing-content.html',
    iseTech: 'https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/dna-center/tech_notes/b_reintegrate_cisco_ise_with_cisco_catalyst_center.html',
    mfgProf: 'https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center/cisco-validated-solution-profiles/validated-profile-mfg-nonfabric.html',
    dataMig: 'https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center/articles/data-migration.html',
    gen3Eol: 'https://www.cisco.com/c/en/us/products/collateral/cloud-systems-management/dna-center/catalyst-center-3gen-appliance-eol.html'
  };

  // =========================================================================
  // SUBCATEGORY 1: ARCHITECTURE, APPLIANCES, NETWORKING, HA & DR (6 Topics)
  // =========================================================================

  addTopic(cisco, CAT, SUB_ARCH, {
    id: 'catc-arch-evolution-maglev-services',
    title: 'Catalyst Center Architecture, Cisco DNA Center Naming Legacy & Maglev/Kubernetes Control Plane',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-18',
    designBrief: 'Deconstruct Cisco Catalyst Center (formerly Cisco DNA Center) internal Maglev + Kubernetes microservices, Kong API gateway, PostgreSQL/Neo4j/Cassandra/Collector pipelines, and strict management-plane vs forwarding-plane isolation.',
    tags: ['Catalyst Center', 'Cisco DNA Center', 'Maglev', 'Kubernetes', 'Architecture', '2.3.7.x', '3.x'],
    overview: 'Rebranded from **Cisco DNA Center (DNAC)** to **Cisco Catalyst Center** starting in 2.3.7+, the controller retains `/dna/intent/api/` and `maglev`/`magctl` internals for backward compatibility. Beneath the web UI sits the **Maglev** runtime orchestrating a Kubernetes microservice fabric: API requests enter Kong Gateway, inventory persists across PostgreSQL + Neo4j graph relations, and Assurance streams high-rate NetFlow/Syslog/MDT events into time-series pipelines.',
    keyConcepts: [
      { term: 'DNA Center Legacy vs Catalyst Center 2.3.7/3.x Identity', detail: 'Product UI and docs carry the Catalyst Center brand while northbound REST URIs (`/dna/intent/api/v1/*`, `/dna/system/api/v1/*`), appliance SKUs (`DN3`/`DN4`), and CLI tools (`magctl`, `maglev`) preserve `dna`/`maglev` identifiers to protect customer automation.' },
      { term: 'Management Plane vs Forwarding Plane Separation', detail: 'Catalyst Center is strictly out-of-band management and assurance analytics. Campus Catalyst 9000 data traffic, OSPF/BGP routing, and even SD-Access LISP/VXLAN control planes continue operating if the appliance reboots or goes offline.' },
      { term: 'Core Microservice Domains (Maglev Namespaces)', detail: 'Workloads split across `fusion` (Design/Inventory/SWIM/PnP/Templates), `ndp` / `maglev-system` (Network Data Platform / Assurance telemetry analytics), and Kong API gateway.' }
    ],
    architectureDetails: [
      'Service dependency chain: Device Discovery/Collection writes logical & topological edges into graph/relational datastores, which Provision/SWIM/Templates read before rendering CLI intent; corrupted NTP or disk pressure on `/data/maglev` degrades collection workflows before GUI login shows warnings.',
      'In single-node and 3-node clusters, internal Pod/Service CIDRs (`169.254.x.x` or default cluster overlay pools) MUST NEVER overlap with corporate LAN/WAN RFC 1918 networks or SD-Access underlay IP pools configured at deployment wizard time.',
      'Precondition & Risk Warning: Never edit underlying PostgreSQL tables, delete Kubernetes pods indiscriminately via `kubectl`, or modify Docker/containerd runtime configs on `maglev` shell without TAC guidance; unsupported database edits invalidate upgrade migration paths.',
      'Deterministic Rollback: For transient hung automation pods, inspect `magctl appstack status` first and capture diagnostics (`rca`) before any TAC-directed service restart; maintain pre-upgrade cluster backups off-box.'
    ],
    cliConfigs: [
      {
        title: 'Maglev Cluster & Service Health Inspection (Catalyst Center 2.3.7.x / 3.x CLI)',
        platform: 'Cisco Catalyst Center 2.3.7.x / 3.x Maglev CLI (SSH 2222)',
        code: `# Connect to Maglev CLI (SSH TCP/2222, user: maglev — read-only checks)
ssh -p 2222 maglev@10.255.10.50

# Check node readiness and cluster service deployment state
magctl node display
magctl service status -a | grep -v "Running\\|Completed"

# Check application stack & disk utilization on /data/maglev
magctl appstack status
df -h / /data /data/maglev

# Check active API gateway & catalog build version
maglev catalog release display`
      },
      {
        title: 'Control Plane vs Data Plane Blast-Radius Verification Checklist',
        platform: 'Cisco IOS-XE 17.12+ / Catalyst 9300 Operational Baseline',
        code: `! Prove campus forwarding & ISE NAC survive controller maintenance window
show ip ospf neighbor
show bgp all summary
show authentication sessions brief
show telemetry ietf subscription all`
      }
    ],
    expected: 'Simulated evidence: `magctl node display` and `magctl service status -a` confirm Maglev cluster convergence while campus OSPF/BGP/802.1X forwarding remains unaffected during management-plane maintenance.',
    comparisonTable: {
      title: 'DNA Center Legacy vs Catalyst Center 2.3.7.x / 3.x Naming & Reality',
      headers: ['Layer / Component', 'Historical DNAC Reference', 'Catalyst Center 2.3.7.x / 3.x Status'],
      rows: [
        ['Northbound API Base', '`/dna/intent/api/v1/*`', 'Preserved identically (`/dna/intent/api/v1/*` & `v2/*`)'],
        ['Appliance CLI', '`maglev` / `magctl` on SSH 2222', 'Preserved identically on Gen3/Gen4/Virtual deployments'],
        ['Hardware Generations', 'DN1 (M4 EoL) / DN2 (M5 EoS)', 'DN3 (UCS M6, EoS notice issued) / DN4 (UCS C225 M8, 3.x)'],
        ['Virtual Form Factors', 'Limited lab OVA in early releases', 'ESXi 7.0+ OVA, AWS, Azure (3.1+), Ubuntu KVM (3.2.3+)']
      ]
    },
    troubleshooting: [
      {
        symptom: 'GUI returns HTTP 502/503 Bad Gateway or API Playground times out while switches remain reachable via ping',
        causes: ['Kong gateway healthy but `fusion` or PostgreSQL/graph pod crashing due to full `/data/maglev` disk or overlapping Maglev cluster CIDR.', 'Node reboot recovery still converging Maglev StatefulSets (takes 30–45 minutes after power-on).'],
        resolution: ['SSH via TCP/2222 (`maglev`), inspect `magctl node display`, `magctl service status -a`, and disk space `df -h`.', 'Wait full 30–45 min convergence window after cold boot before declaring service failure; clear stale local RCA archives if `/data` >85%.']
      },
      {
        symptom: 'Engineered script fails connecting to `/catalyst-center/api/v1/` path',
        causes: ['Developer assumed product rebrand changed REST URI paths from `/dna/intent/api/v1/...`.'],
        resolution: ['Restore standard documented `/dna/system/api/v1/auth/token` and `/dna/intent/api/v1/...` URI namespace per DevNet specification.']
      }
    ],
    interviewQA: [
      { q: 'If our Catalyst Center 3-node cluster goes completely offline for 4 hours, what breaks on our 50 manufacturing campuses?', a: 'B1-B2: Nothing in production traffic stops—switches and APs keep forwarding. Senior Detail: Catalyst Center is strictly out-of-band management and Assurance analytics. L2 switching, OSPF/BGP routing, 802.1X ISE auth, and SD-Access LISP/VXLAN dataplanes continue running. Only GUI visibility, SWIM upgrades, Day-N template pushes, and historical telemetry ingestion pause until recovery.', difficulty: 'Senior' },
      { q: 'Why do Catalyst Center REST APIs still use `/dna/intent/api/v1/` paths years after the product rebrand from DNA Center?', a: 'Cisco preserved `/dna/` URI namespaces and `maglev`/`magctl` system identifiers specifically to guarantee backward compatibility for customer Python scripts, ITSM webhooks, and Terraform/Ansible playbooks across 2.3.x and 3.x upgrades.', difficulty: 'Senior' },
      { q: 'What happens if an administrator chooses the default Maglev Kubernetes Pod/Service CIDR (`169.254.x.x` or `172.16.x.x`) that overlaps with factory OT networks?', a: 'Traffic from Maglev microservices toward managed OT/campus devices matching the internal Pod/Cluster subnet gets routed locally inside Kubernetes/overlay interfaces rather than leaving the Enterprise NIC—causing cryptic reachability or partial collection failures.', difficulty: 'Principal' },
      { q: 'How long should an operator wait after powering on a cold Catalyst Center appliance before escalating a 503 GUI error?', a: 'Per official Cisco HA/Operations documentation, bringing all Maglev/Kubernetes microservices and databases online takes 30–45 minutes post-boot; monitor convergence via `magctl node display` and `magctl appstack status`.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Verify Maglev Service Dependency Boundaries & Management/Data Isolation',
      objectives: ['Offline Catalyst Center CLI output fixture or authorized sandbox appliance', 'Campus baseline routing/NAC checklist'],
      steps: [
        'Trace the CLI workflow (`magctl node display`, `magctl service status -a`) to distinguish node readiness vs Kong/Assurance pod readiness.',
        'Document non-overlapping Maglev Pod/Service CIDR allocation rules against corporate 10.0.0.0/8 and OT VLANs.',
        'Prove why campus ISE auth and OSPF routing remain unaffected when management-plane polling halts.'
      ]
    },
    references: [
      { label: 'Cisco Catalyst Center 2.3.7 Data Sheet', url: REFS.ds237 },
      { label: 'Cisco Catalyst Center 3.2.4 Data Sheet', url: REFS.ds324 }
    ]
  });

  addTopic(cisco, CAT, SUB_ARCH, {
    id: 'catc-appliances-virtual-sizing-scale',
    title: 'Appliance Generations (DN2/DN3/DN4), Virtual Form Factors (ESXi/AWS/Azure/KVM) & Verified Scale Limits',
    level: 'Principal',
    studyTime: '3 hrs',
    reviewDate: '2026-12-18',
    designBrief: 'Size physical (DN2 EoS, DN3 UCS M6, DN4 UCS C225 M8 on 3.x) vs virtual (`DN-SW-APL` ESXi 7.0+, AWS, Azure, Ubuntu KVM) appliances using verified Cisco data-sheet device, port, endpoint, and IOPS limits.',
    tags: ['Appliance', 'DN3', 'DN4', 'ESXi', 'AWS', 'Azure', 'KVM', 'Scale'],
    overview: 'Choosing Catalyst Center hardware or virtual form factors for a 50-site, 2,000-switch, 2,000-AP enterprise (~4,000 network devices) requires inspecting **every** scale dimension—not just total device count! While `DN3-HW-APL` and the Virtual Appliance allow **5,000 total network devices** and **25,000 concurrent endpoints**, platform-specific switch caps, port counts, NetFlow rates, and storage IOPS (`2,000–2,500 IOPS`, `<5 ms` latency) dictate whether a `DN3-HW-APL-L` (`56` cores, `8,000` devices) or 3-node cluster / `DN4` (Release `3.x`) is required.',
    keyConcepts: [
      { term: 'Hardware Lineage (DN1/DN2 EoL vs DN3 & DN4)', detail: 'DN1 (UCS M4) and DN2 (UCS M5) reached EoS/EoL notices. DN3 (`DN3-HW-APL` 32c UCS C220 M6, `-L` 56c UCS C220 M6, `-XL` 80c UCS C240 M6, also under Gen3 EoS lifecycle transition) and Gen4 DN4 (`DN4-HW-APL`/`-L`/`-XL` on UCS C225 M8 Rack Server, requiring Release `3.3.1+`) form modern appliance hardware.' },
      { term: 'Virtual Appliance (`DN-SW-APL`) Platform Support', detail: 'Officially supported on VMware vSphere ESXi `7.0.x+`, AWS, Microsoft Azure (`3.1+`), and Ubuntu KVM (`3.2.3+`). ESXi baseline requires dedicated `32 vCPU / 64 GHz` reservation, `256 GB` reserved DRAM, `3 TB` thin/thick storage, and `2,000–2,500 IOPS < 5 ms`. Unauthorized hypervisors void TAC support.' },
      { term: 'Total Device Cap vs Dimension Bottlenecks', detail: 'Never size solely on `4,000 < 5,000`: check `switches/routers` component limits, `48,000` physical port cap on Standard (`vs 192,000` on `-L` and `480,000` on `-XL`), `30,000` NetFlow/sec cap, `25,000` concurrent vs `75,000` 14-day transient endpoints, and single-node lack of HA.' }
    ],
    architectureDetails: [
      'Port-count trap on 2,000 switches: 2,000 switches averaging 36–48 physical switchports = **72,000–96,000 physical ports**, which IMMEDIATELY exceeds the **48,000 physical port limit** of a single Standard `DN3-HW-APL` / `DN-SW-APL`, forcing **`-L` (`192,000` ports / `8,000` devices)** or a **3-node cluster**!',
      'Storage IOPS discipline on ESXi/virtual deployments: oversubscribed shared SANs exceeding `5 ms` read/write latency starve Cassandra/PostgreSQL/Collector writes during 4,000-device nightly inventory syncs and SWIM image hashing.',
      'Precondition & Risk Warning: Deploying a single-node Virtual Appliance or physical Standard appliance for a mission-critical 50-site manufacturing fleet leaves zero appliance HA during OS upgrades or host hardware faults; ESXi vMotion HA helps host hardware reboots (~30–45 min outage) but cannot replace multi-node software fault tolerance.',
      'Deterministic Rollback: Validate sizing against the Compatibility Matrix and Data Sheet BEFORE procuring SKUs; migrating from Standard to Large/XL or single-node to 3-node cluster requires planned Backup & Restore or hardware migration windows.'
    ],
    cliConfigs: [
      {
        title: 'Python Sizing & Scale Bottleneck Checker (4,000-Device Fleet Audit)',
        platform: 'Python 3.11+ (Simulated Offline Sizing Check)',
        code: `APPLIANCE_PROFILES = {
    "DN-SW-APL (VA)": {"max_devices": 5000, "max_ports": 48000, "max_concurrent_ep": 25000, "max_flows_sec": 30000},
    "DN3-HW-APL": {"max_devices": 5000, "max_ports": 48000, "max_concurrent_ep": 25000, "max_flows_sec": 30000},
    "DN3-HW-APL-L": {"max_devices": 8000, "max_ports": 192000, "max_concurrent_ep": 40000, "max_flows_sec": 48000},
    "DN3-HW-APL-XL": {"max_devices": 18000, "max_ports": 480000, "max_concurrent_ep": 100000, "max_flows_sec": 120000},
}

fleet = {"devices": 4000, "ports": 84000, "concurrent_endpoints": 32000, "flows_sec": 22000}
for sku, caps in APPLIANCE_PROFILES.items():
    ok = (fleet["devices"] <= caps["max_devices"] and fleet["ports"] <= caps["max_ports"]
          and fleet["concurrent_endpoints"] <= caps["max_concurrent_ep"] and fleet["flows_sec"] <= caps["max_flows_sec"])
    print(f"{sku}: {'PASS' if ok else 'EXCEEDS_SCALE'}")`
      },
      {
        title: 'ESXi Virtual Appliance Pre-Deployment Resource & IOPS Checklist',
        platform: 'VMware vSphere 7.0.x+ / Storage Validation',
        code: `# Mandatory DN-SW-APL ESXi VM Reservations (Zero Overcommit)
# CPU:  32 vCPUs dedicated with 64 GHz CPU reservation
# RAM:  256 GB DRAM with full 256 GB memory reservation (Latency Sensitivity: Normal/High)
# Disk: 3 TB local NVMe / Tier-1 SAN (>= 2,000-2,500 IOPS sustained, < 5 ms latency)
# Do NOT take live VMware snapshots while Maglev databases are actively writing!
esxtop -b -n 5   # Confirm %RDY < 5% and DAVG/cmd < 5ms under IO load`
      }
    ],
    expected: 'Simulated evidence: Python sizing audit flags when 2,000 x 48-port switches (~96,000 ports) exceed a single 48,000-port Standard appliance ceiling, recommending `-L` or 3-node cluster plus ESXi `<5 ms` / `2,000-2,500 IOPS` checks.',
    comparisonTable: {
      title: 'Verified Catalyst Center Scale Tiers (Cisco 2.3.7 & 3.2.4 Data Sheets)',
      headers: ['Tier / SKU', 'Total Devices', 'Physical Ports', 'Concurrent Endpoints', 'NetFlow / sec'],
      rows: [
        ['`DN-SW-APL` (Virtual ESXi/AWS)', 'Up to `5,000`', 'Up to `48,000`', 'Up to `25,000` (`75,000` transient)', '`30,000`'],
        ['`DN3-HW-APL` (32 cores, UCS M6)', 'Up to `5,000`', 'Up to `48,000`', 'Up to `25,000` (`75,000` transient)', '`30,000`'],
        ['`DN3-HW-APL-L` (56 cores, UCS M6)', 'Up to `8,000`', 'Up to `192,000`', 'Up to `40,000` (`120,000` transient)', '`48,000`'],
        ['`DN3-HW-APL-XL` (80 cores, UCS M6)', 'Up to `18,000`', 'Up to `480,000`', 'Up to `100,000` (`250,000` transient)', '`120,000`'],
        ['`3-Node DN3-HW-APL-XL` Cluster', 'Cluster scale per matrix', 'Up to `768,000` (`2M` total w/ logical)', 'Up to `300,000`', 'Up to `250,000` (non-linear vs 3×120k)']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Single `DN3-HW-APL` or Virtual Appliance suffers sluggish UI, missing Assurance data, and collection timeouts at 2,000 switches + 2,000 APs',
        causes: ['Total physical port count (~80,000+ across 2,000 switches) and active endpoints (>25,000) exceeded the Standard tier `48,000`-port / `25,000`-endpoint ceiling despite total device count `4,000 < 5,000`.', 'On ESXi, shared datastore latency spiked >5 ms or CPU/RAM reservations were omitted.'],
        resolution: ['Audit physical ports (`sum` across stacks), endpoint counts, and NetFlow rate; upgrade to `-L` / `-XL` (or `DN4` on Release 3.x) or split scale cleanly.', 'Enforce full 64 GHz CPU / 256 GB RAM reservations on ESXi and move storage to `<5 ms` NVMe/all-flash RAID.']
      },
      {
        symptom: 'Ordering team plans DN4 physical appliance on Catalyst Center 2.3.7.x software',
        causes: ['Missed Release Matrix rule: Gen4 `DN4` (`UCS C225 M8`) appliances require Cisco Catalyst Center Release `3.x`+.'],
        resolution: ['Either deploy Release `3.x`+ on `DN4` hardware (or `DN3` while still supported for `2.3.7.x`) matching the Compatibility Matrix.']
      }
    ],
    interviewQA: [
      { q: 'Our network has 2,000 switches and 2,000 APs (4,000 devices total). Why does a single Standard `DN3-HW-APL` (rated for 5,000 devices) risk failing capacity?', a: 'B1-B2: Total devices is only one limit—switch count, ports, and endpoints can still break it. Senior Detail: Even below 5,000 total devices, 2,000 switches exceed BOTH the 1,000 switch/router/WLC cap AND the 48,000 physical port cap (~96,000 ports at 48 ports/switch), and likely >25,000 concurrent endpoints. Size up to `-L` (2,000 switches / 192,000 ports / 40,000 endpoints) or `-XL` / 3-node cluster (note: 3-node HA improves resiliency, NOT 3× device count).', difficulty: 'Principal' },
      { q: 'Which virtualization hypervisors are officially supported by Cisco TAC for the Catalyst Center Virtual Appliance?', a: 'Cisco supports VMware vSphere ESXi 7.0.x+ (OVA), AWS (AMI), Microsoft Azure (VHD from Release 3.1+), and Ubuntu KVM (from Release 3.2.3+). Running on uncertified hypervisors or without reserved 32 vCPU / 64 GHz + 256 GB RAM + <5ms IOPS voids support.', difficulty: 'Senior' },
      { q: 'Why must operators NEVER use VMware hypervisor snapshots on a running Catalyst Center Virtual Appliance?', a: 'Live VM snapshots freeze/stutter storage I/O across distributed Cassandra, PostgreSQL, and Kafka-style telemetry streams, causing Maglev database corruption and cluster health loss. Use Catalyst Center native scheduled Automation + Assurance backups to external NFS/SFTP instead.', difficulty: 'Principal' },
      { q: 'What is the hardware difference and minimum software requirement for `DN4` appliances compared to `DN3`?', a: 'DN3 uses UCS C220/C240 M6 hardware supporting 2.3.7.x and 3.x (now under Gen3 EoS lifecycle notice), whereas DN4 (`DN4-HW-APL` 32c, `-L` 48c, `-XL` 72c) runs on Cisco UCS C225 M8 Rack Servers and requires Catalyst Center Release `3.3.1+`.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Run Quantitative Appliance & Virtual Resource Audit for 4,000 Devices',
      objectives: ['Enterprise fleet profile (2,000 switches, 2,000 APs, ~84,000 ports, ~32,000 clients)'],
      steps: [
        'Run the Python sizing script to prove why `DN3-HW-APL` (`48,000` ports) fails while `DN3-HW-APL-L` (`192,000` ports) passes.',
        'Contrast ESXi minimum reservation (`32 vCPU / 64 GHz`, `256 GB DRAM`, `3 TB`, `<5 ms`) against overcommitted lab VMs.',
        'Verify platform software compatibility matrix rules for `DN4` (Release 3.x+) vs `DN3`.'
      ]
    },
    references: [
      { label: 'Cisco Catalyst Center 3.2.4 Data Sheet', url: REFS.ds324 },
      { label: 'Cisco Catalyst Center 2.3.7 Virtual Appliance on ESXi Data Sheet', url: REFS.dsEsxi },
      { label: 'Cisco Catalyst Center DN4 Data Sheet', url: REFS.dsDn4 },
      { label: 'End-of-Sale and End-of-Life Notice for Third Generation Appliance', url: REFS.gen3Eol }
    ]
  });

  addTopic(cisco, CAT, SUB_ARCH, {
    id: 'catc-three-nic-routing-vip-networking',
    title: 'Appliance Interface Separation (Enterprise, Management, Cluster), VIPs & Routing Requirements',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-18',
    designBrief: 'Design non-overlapping Enterprise, Management, Intra-Cluster, and CIMC NIC topologies with L2 adjacency, asymmetric-routing prevention, VIP placement, and `<10 ms RTT` cluster interconnect SLAs.',
    tags: ['Three-NIC', 'Enterprise Port', 'Cluster Port', 'VIP', 'Asymmetric Routing', 'HA'],
    overview: 'Catalyst Center appliances separate traffic strictly across physical interfaces: **Enterprise port** (communicates with managed switches/WLCs/ISE and carries Telemetry/Assurance/SWIM), **Management port** (out-of-band CLI/GUI admin, external Internet/CCO updates, ITSM/northbound integrations if routed there), **Cluster port** (high-speed east-west Kubernetes/DB synchronization inside 3-node clusters), and optional **CIMC** OOB BMC. Misplacing default gateways or placing Cluster ports across L3 routers breaks VIP failover and cluster quorum.',
    keyConcepts: [
      { term: 'Cluster Port L2 Adjacency & `<10 ms RTT` Rule', detail: 'In 3-node clusters, ALL nodes Cluster ports (and VIP subnets) require direct Layer 2 adjacency within the same VLAN/broadcast domain and round-trip latency well below `10 ms` (typically `<1–2 ms` in the same DC rack/POD).' },
      { term: 'Policy-Based Routing (Static Routes vs Single Default Gateway)', detail: 'Linux/Maglev routing uses ONE primary default gateway (normally on Enterprise or Management depending on northbound/CCO topology) plus explicit static subnet routes on secondary NICs. Never configure two competing default routes!' },
      { term: 'Enterprise / Management / Cluster Port Failure Semantics', detail: 'Per Cisco 2.3.7 HA docs: Cluster port loss triggers 5-min detection & 10-min service failover; Enterprise port loss severs network device reachability & SWIM; Management port loss aborts cloud/OS downloads and breaks northbound interfaces mapped to it.' }
    ],
    architectureDetails: [
      'Avoid **asymmetric routing** between Enterprise and Management VIPs: if a managed switch loopback (`10.240.x.x`) reaches Catalyst Center via the Enterprise interface, all return traffic (SNMP, SSH, NETCONF, HTTPS SWIM transfer, syslog ACKs) MUST exit the Enterprise interface.',
      'Firewalls sitting between the Enterprise NIC and 50 branch sites must permit bidirectional required ports: SSH (`TCP/22`), NETCONF (`TCP/830`), HTTPS/PnP/SWIM (`TCP/443`, HTTP `TCP/80` if used internally), SNMP (`UDP/161, 162`), Syslog (`UDP/514` or TCP/6514), NetFlow (`UDP/2055`/`9995`), gRPC MDT (`TCP/57xxx` / `25103`), and RADIUS/pxGrid (`TCP/8910` to ISE).',
      'Precondition & Risk Warning: Changing VIP or Cluster IP subnets post-installation requires full appliance reconfiguration / Maglev re-IP workflows with extended cluster downtime; lock VLANs, MTU `1500`+, and static routes before running the installation wizard.',
      'Deterministic Rollback: Export current Maglev network configuration (`sudo ifconfig` / `maglev-config` read-only view) and firewall rule objects before modifying static routes; revert rogue overlapping routes immediately to restore Enterprise reachability.'
    ],
    cliConfigs: [
      {
        title: 'Three-NIC Non-Overlapping IP & Static Route Plan (3-Node Cluster Example)',
        platform: 'Cisco Catalyst Center 2.3.7.x / 3.x 3-NIC Architecture (Simulated)',
        code: `# Role            NIC    VLAN     Subnet              Node1 / Node2 / Node3           VIP
# Enterprise      enp9s0 VLAN 100 10.255.10.0/24      .51 / .52 / .53                 10.255.10.50 (Device Mgmt/Assurance)
# Cluster (10G+)  enp10s0VLAN 101 10.255.11.0/24      .51 / .52 / .53 (L2 Only)       10.255.11.50 (<10ms RTT L2 Adjacency)
# Management      enp1s0 VLAN 102 10.255.12.0/24      .51 / .52 / .53                 10.255.12.50 (Northbound/CCO/Proxy)
# CIMC OOB        dedicated       10.255.13.0/24      .51 / .52 / .53 (Hardware BMC)  —

# Static route discipline (Example if default GW sits on Enterprise 10.255.10.1):
# Management NIC handles ITSM/Proxy subnets via 10.255.12.1 ONLY via explicit /24 static routes!
# Cluster NIC has ZERO default gateway and NO external routing.`
      },
      {
        title: 'Read-Only Connectivity & Routing Inspection on Maglev Node',
        platform: 'Cisco Catalyst Center 2.3.7.x / 3.x Maglev CLI (SSH 2222)',
        code: `# Verify NIC link states, VIP bindings, and default gateway on primary node
ip addr show | grep -E "inet |UP"
ip route show
ping -c 3 10.255.11.52   # Cluster peer L2 RTT check (<1-10ms)
nc -zv 10.255.20.11 8910 # Verify pxGrid TCP/8910 to ISE from Enterprise path`
      }
    ],
    expected: 'Simulated evidence: `ip route` and `maglev-config display` confirm non-overlapping Enterprise, Cluster-Link (`>=10 Gbps L2` `<10 ms`), and Management/OOB routes with Enterprise VIP handling controller-switch flows cleanly.',
    comparisonTable: {
      title: 'Catalyst Center NIC Roles & Failure Impact Matrix (Verified 2.3.7 HA Docs)',
      headers: ['Interface', 'Primary Traffic', 'L2 / RTT Constraint', 'Failure Impact'],
      rows: [
        ['**Enterprise (`VIP`)**', 'Switches, WLCs, PnP, SWIM SCP/HTTPS, SNMP, Telemetry, ISE pxGrid', 'L2 VIP across cluster; clean path to campus loopbacks', 'Controller loses device reachability, discovery, and SWIM distribution'],
        ['**Cluster (`10G+`)**', 'Maglev Kubernetes DB/state sync, service failover, Cassandra/Postgres', 'Strict L2 same subnet, `<10 ms RTT` across nodes', '5-min failure detection; 10-min service migration; quorum loss if 2 nodes split'],
        ['**Management (`VIP`)**', 'Northbound API / GUI users (or split w/ Enterprise), proxy, CCO downloads', 'Optional L2 VIP; explicit static routes only if not default GW', 'SWIM/cloud image downloads fail; GUI/NBI impacted'],
        ['**CIMC (`BMC`)**', 'Hardware console, KVM, power cycle, firmware updates (Host Upgrade Utility)', 'Dedicated OOB management VLAN', 'Loss of remote hardware recovery during OS hang']
      ]
    },
    troubleshooting: [
      {
        symptom: 'API clients can login to Management VIP, but Catalyst Center SWIM distribution or PnP HTTPS fails to reach branch switches',
        causes: ['Firewall blocked Enterprise VIP (`10.255.10.50`) return traffic on TCP/443/22, OR static route sent branch subnet `10.240.0.0/16` out the Management NIC instead of Enterprise NIC (asymmetric drop).'],
        resolution: ['Run `ip route get <branch_switch_ip>` on Maglev to confirm egress via Enterprise interface.', 'Move branch aggregate static routes strictly onto the Enterprise interface and permit bidirectional SWIM/NETCONF ports in DC firewall.']
      },
      {
        symptom: '3-node cluster refuses HA join or flaps service ownership between nodes repeatedly',
        causes: ['Cluster ports spanned across a WAN/DCI with >10 ms RTT or mismatched MTU (`<1500`) dropping VXLAN/Kubernetes overlay packets.'],
        resolution: ['Verify direct L2 VLAN adjacency between all 3 Cluster NICs in the same DC (`ping -M do -s 1472 <peer_cluster_ip>`) and confirm `<10 ms` RTT.']
      }
    ],
    interviewQA: [
      { q: 'Why can you NOT deploy a 3-node Catalyst Center cluster across two data centers separated by 25 ms WAN RTT?', a: 'B1-B2: Cluster node synchronization requires very fast local links (<10 ms) on the same L2 network. Senior Detail: Internal databases (PostgreSQL, Cassandra, etcd/Maglev K8s) synchronize synchronously across Cluster NICs requiring L2 VIP adjacency and <10 ms RTT. Splitting 2+1 across 25 ms breaks consensus, triggers false NodeLost failovers, and risks database split-brain.', difficulty: 'Principal' },
      { q: 'What happens operationally in Catalyst Center if ONLY the Management port goes down versus ONLY the Enterprise port?', a: 'Per Cisco 2.3.7 HA documentation, an Enterprise port failure cuts controller reachability to switches/WLCs/Assurance, whereas a Management port failure aborts active image/package downloads and disrupts northbound management/NBI access.', difficulty: 'Senior' },
      { q: 'How do you route traffic cleanly when Catalyst Center uses separate Enterprise and Management NICs?', a: 'Configure ONE default gateway on the interface facing broad external/campus reachability, and add explicit static subnet routes on the secondary NIC so packets never take an asymmetric path through stateful data center firewalls.', difficulty: 'Senior' },
      { q: 'Why is the `Cluster` NIC isolated with no default gateway?', a: 'The Cluster interface strictly handles intra-cluster Kubernetes/database east-west traffic within a single L2 broadcast domain; adding external gateways risks leaking internal Maglev control traffic or introducing multi-path routing bugs.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Validate 3-NIC Subnet Matrix, Firewall Ports & VIP Failover Design',
      objectives: ['Enterprise DC VLAN plan (VLAN 100/101/102/103)', 'Campus management summary block `10.240.0.0/16`'],
      steps: [
        'Map Enterprise, Cluster, Management, and CIMC NICs with VIPs and non-overlapping cluster Service/Pod CIDRs.',
        'Specify exact static route entries proving zero asymmetric path toward `10.240.0.0/16` switches and ITSM servers.',
        'Document minimum firewall permit matrix (SNMP, SSH, NETCONF 830, HTTPS 443, Syslog, NetFlow, ISE pxGrid 8910).'
      ]
    },
    references: [
      { label: 'Cisco Catalyst Center High Availability Guide, Release 2.3.7.x', url: REFS.ha237 },
      { label: 'Cisco Catalyst Center Third-Generation Install Guide, Release 2.3.7.x', url: 'https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center/2-3-7/install_guide/b_cisco_catalyst_center_install_guide_237x_3rdgen.html' }
    ]
  });

  addTopic(cisco, CAT, SUB_ARCH, {
    id: 'catc-ha-3node-quorum-split-brain-recovery',
    title: '3-Node Cluster HA Quorum, <2 Min vs >2 Min Node Failover & Node Replacement Recovery',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-18',
    designBrief: 'Operate 3-node Catalyst Center High Availability clusters safely by mastering 2-of-3 quorum mechanics, `<2 min` vs `>2 min` failover timers, degraded 2-node restrictions, and RMA node rebuild sequencing.',
    tags: ['High Availability', '3-Node Cluster', 'Quorum', 'RMA', 'Maglev', 'Split-Brain'],
    overview: 'Catalyst Center achieves High Availability ONLY via a **3-node cluster** (there is no supported 2-node active/standby deployment!). Quorum requires **at least 2 of 3 cluster nodes online** at any moment. Cisco’s verified HA state machine distinguishes transient glitches (`<2 minutes`: GUI inaccessible briefly, services stay pinned on failed node) from sustained node failures (`>2 minutes`: GUI stays accessible on remaining 2 nodes via VIP and services migrate automatically), while strictly prohibiting node removal while degraded to 2 nodes.',
    keyConcepts: [
      { term: 'Strict 2-of-3 Quorum Requirement', detail: 'If ONE node fails, the surviving 2 nodes maintain quorum and continue managing the network (though degraded). If TWO nodes fail simultaneously, quorum is lost, the cluster breaks, and GUI/API halt until at least two nodes reconnect.' },
      { term: 'The 2-Minute Failover Threshold (<2 Min vs >2 Min)', detail: 'Failure `<2 min`: GUI is unavailable during the brief window and services do NOT migrate. Failure `>2 min`: GUI operates on remaining 2 nodes via VIP and services running on the failed node automatically migrate (`NodeLost`/rescheduled) to survivors; historical Assurance data persists, though mid-failover updates may be lost.' },
      { term: 'Graceful Maintenance Drain & Rejoin Workflow', detail: 'Before hardware maintenance or RMA, drain pods cleanly (`maglev node drain <ip>` -> verify `drain_history`), shut down safely, and after power-on wait `30–45 minutes` until `magctl node display` shows `Ready` before `maglev node allow` + `Activate High Availability`.' }
    ],
    architectureDetails: [
      'NEVER attempt a "2-node cluster" permanently: if 1 node fails, you MUST IMMEDIATELY run an **Automation Backup** (`System > Backup & Restore`) because losing a second node destroys cluster quorum and leaves only offline backups for recovery.',
      'RMA critical pitfall: Replacement appliance MUST be installed with the **exact same base Catalyst Center ISO version** matching the surviving two nodes (plus matching SMU baseline before join) using `Join an existing cluster` pointing to an active node’s **Cluster IP**.',
      'Precondition & Risk Warning: NEVER run `maglev node remove` while only 2 nodes are up in an incomplete cluster formation or partial failure unless instructed by Cisco TAC; draining two nodes simultaneously breaks quorum and corrupts etcd/database state.',
      'Deterministic Rollback / Recovery: If a maintenance shutdown stalls, restore the drained node with `maglev node allow <ip>` and `maglev service nodescale refresh` (or GUI `System > System Configuration > High Availability > Activate High Availability`) after all 3 nodes report `Ready`.'
    ],
    cliConfigs: [
      {
        title: 'Safe Single-Node Maintenance Drain, RMA Removal & Rejoin Commands',
        platform: 'Cisco Catalyst Center 2.3.7.x / 3.2.x HA Operations',
        code: `# === Step 1: Drain node gracefully before maintenance / RMA ===
maglev node drain 10.255.11.53
maglev node drain_history     # Confirm drain completed cleanly
sudo shutdown -h now

# (On surviving node, confirm NotReady,SchedulingDisabled before physical work:)
magctl node display

# === Step 2: (If RMA replacement ONLY) Remove dead node & join fresh same-version ISO ===
# maglev node remove 10.255.11.53
# Reinstall EXACT base version -> Wizard: Join Existing Cluster -> Enter peer Cluster IP 10.255.11.51

# === Step 3: Post-power-on / rejoin recovery (wait 30-45 min for convergence) ===
magctl node display           # Confirm all 3 nodes Ready
maglev node allow 10.255.11.53
maglev node allow_history
maglev service nodescale refresh   # Or GUI: Settings > High Availability > Activate HA`
      },
      {
        title: 'Emergency Quorum Audit When One Node Drops Unplanned',
        platform: 'Cisco Catalyst Center 2.3.7.x / 3.x Maglev CLI (Surviving HA Node)',
        code: `magctl node display
magctl workflow status
# MANDATORY IMMEDIATELY IF 1 NODE IS DOWN:
# Trigger immediate off-box Automation Backup before second failure risks quorum loss!`
      }
    ],
    expected: 'Simulated evidence: `magctl node display` shows 3 healthy nodes (`2/3` quorum maintained during single-node RMA maintenance), with intra-cluster latency verified `<10 ms` and `0` split-brain stale pods.',
    comparisonTable: {
      title: 'Catalyst Center HA Failure Behaviors (Verified Cisco HA Guide)',
      headers: ['Failure Event', 'Cluster Quorum', 'GUI & NBI Behavior', 'Required Operator Action'],
      rows: [
        ['1 node lost `< 2 min`', 'Maintained (2/3)', 'GUI unavailable ~2 min; VIP/NBI recovers on survivors; no pod migration', 'Monitor `magctl node display` and `maglev` sync recovery'],
        ['1 node lost `> 2 min`', 'Maintained (2/3)', 'GUI accessible via VIP on 2 nodes; services migrate to surviving nodes', '**Immediately take Automation Backup**; diagnose or RMA failed node'],
        ['2 nodes lost simultaneously', '**LOST (1/3)**', 'Cluster broken; GUI/API completely offline', 'Restore connectivity/power; engage Cisco TAC if unrecoverable'],
        ['Cluster NIC fails on 1 node', 'Detected within 5m', 'Banner alerts unavailable services; failover finishes within 10m', 'Fix L2 Cluster NIC SFP/switchport; re-verify `<10 ms` RTT']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Replacement RMA node fails "Join Existing Cluster" wizard against the primary Enterprise IP',
        causes: ['Operator entered the Enterprise/Management IP instead of the active peer’s **Cluster interface IP**, OR the replacement ISO base version mismatched the cluster software version (e.g. `2.3.7.7` vs `2.3.7.4`).'],
        resolution: ['Match the exact base Catalyst Center ISO release running on surviving nodes (install SMU only as cluster workflow prescribes) and enter a surviving node’s **Cluster IP**.']
      },
      {
        symptom: 'After powering a drained node back on, workloads remain imbalanced on only 2 nodes',
        causes: ['Operator omitted `maglev node allow <ip>` and `Activate High Availability` (`maglev service nodescale refresh`) after the 30–45 minute boot window.'],
        resolution: ['Wait until `magctl node display` reports `Ready`, execute `maglev node allow`, and click **Activate High Availability** in Settings.']
      }
    ],
    interviewQA: [
      { q: 'Why does Cisco require 3 nodes for Catalyst Center High Availability instead of a traditional 2-node active/standby pair?', a: 'B1-B2: Three nodes prevent split-brain by requiring at least two nodes to agree. Senior Detail: Distributed Kubernetes/database quorums require odd-numbered consensus (2 of 3). A 2-node pair cannot break a network-partition tie cleanly and risks divergent dual-writer corruption; Cisco explicitly treats 2 nodes as a transient degraded condition only.', difficulty: 'Principal' },
      { q: 'Explain the exact difference between a 90-second node glitch and a 10-minute node failure in Catalyst Center 2.3.7 HA.', a: 'Under 2 minutes, the GUI becomes briefly unreachable while keeping pods anchored (preventing needless thrashing). Beyond 2 minutes, Catalyst Center marks the node lost, serves GUI/API from the 2 surviving nodes via VIP, and automatically migrates workloads onto survivors within ~10 minutes.', difficulty: 'Senior' },
      { q: 'What is your FIRST operational action if one node in a 3-node Catalyst Center cluster suffers a hardware motherboard failure?', a: 'Immediately trigger an Automation Backup off-box while the surviving 2 nodes still hold quorum—because losing a second node drops quorum and blocks GUI/backup operations—then follow `maglev node drain`/`remove` and prepare exact-version RMA.', difficulty: 'Principal' },
      { q: 'During RMA node replacement, which IP address and software image must be supplied during cluster join?', a: 'Install the exact base Catalyst Center ISO version matching the cluster (ignoring minor SMUs when picking base ISO) and enter the active peer Cluster port IP address—NOT the Enterprise or Management VIP.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Plan a Safe 3-Node HA Firmware/Host Maintenance & RMA Runbook',
      objectives: ['3-node cluster IP map', 'Access to pre-maintenance backup target (NFS/SFTP)'],
      steps: [
        'Write the exact ordered checklist: verify `magctl node display`, execute pre-maintenance Automation Backup, `maglev node drain <ip>`, verify `drain_history`, shutdown.',
        'Trace post-recovery steps (`30–45 min` Ready wait, `maglev node allow`, `Activate HA`).',
        'Explain why running `maglev node remove` on a 2-node degraded cluster is forbidden without TAC guidance.'
      ]
    },
    references: [
      { label: 'Cisco Catalyst Center High Availability Guide, Release 2.3.7.x', url: REFS.ha237 },
      { label: 'Cisco Catalyst Center High Availability Guide, Release 3.2.x', url: REFS.ha32 }
    ]
  });

  addTopic(cisco, CAT, SUB_ARCH, {
    id: 'catc-dependencies-licensing-ise-certs-proxy',
    title: 'External Infrastructure Dependencies: NTP, DNS, PKI Certificates, Proxy, Smart Licensing & ISE pxGrid',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-18',
    designBrief: 'Secure Catalyst Center external integrations: NTP sub-5s precision, reverse/forward DNS, trusted SAN X.509 certificates, authenticated proxy/air-gap access, Cisco Smart Licensing tiers, and ISE ERS + pxGrid trust.',
    tags: ['NTP', 'DNS', 'PKI', 'Proxy', 'Smart Licensing', 'ISE', 'pxGrid'],
    overview: 'Catalyst Center’s reliability hinges on five external pillars: **NTP** (time skew breaks Assurance correlation & cluster tokens), **DNS** (forward/reverse PTR for controller FQDN, ISE PSN FQDNs, `pnpserver`), **Certificates** (SAN-matching X.509 certs so PnP switches, ISE pxGrid, and Python scripts validate TLS without bypassing checks), **Proxy / Air-Gap** CCO connectivity, and **Smart Licensing** (`DNA Essentials` vs `DNA Advantage` vs `Premier`) + **Cisco ISE** ERS/pxGrid integration.',
    keyConcepts: [
      { term: 'Enterprise CA Certificate Replacement & SAN Requirements', detail: 'Default self-signed certificates fail browser/Python TLS checks (`verify=True`) and complicate pxGrid mutual auth. Issue an Enterprise CA-signed cert containing BOTH DNS FQDN + Enterprise/Management VIP IPs in Subject Alternative Name (`SAN`), plus import full Root/Intermediate CA chains.' },
      { term: 'Smart Licensing Alignment (Essentials vs Advantage)', detail: 'Basic Inventory, Discovery, CLI Templates, and basic SWIM function under Cisco DNA Essentials (per switch tier), whereas Assurance AI Analytics, SD-Access Fabric, Application Visibility/QoS, and Group-Based Policy require **Advantage** (or Premier).' },
      { term: 'Cisco ISE Dual Integration (ERS/OpenAPI + pxGrid 2.0)', detail: 'Catalyst Center acts as an pxGrid client AND ERS/OpenAPI administrator: pxGrid subscribes to endpoint session/SGT context for Assurance Client 360 & TrustSec visibility, while ERS pushes NAD device records created during Provisioning into ISE.' }
    ],
    architectureDetails: [
      'Air-gap vs Proxy environments: Highly regulated OT/defense or restricted sites without direct Cisco cloud access require either an authenticated outbound HTTPS proxy (allowlisting `software.cisco.com`, `apx.cisco.com`, licensing endpoints) OR manual offline package/ISO download per the Standard Air Gap Deployment Guide.',
      'ISE Trust Store Synchronization Trap: If you renew Catalyst Center’s system certificate OR Cisco ISE’s pxGrid/Admin certificate without exchanging updated CA/leaf certs in BOTH platforms, ISE integration silently switches to `FAILED` / `INACTIVE`, halting Assurance identity enrichment and TrustSec sync!',
      'Precondition & Risk Warning: NEVER upload a leaf certificate lacking Extended Key Usage (`serverAuth` + `clientAuth` for pxGrid clients!) or mismatched Private Key—a broken GUI TLS import locks out web UI until restored via `maglev` CLI.',
      'Deterministic Rollback: Keep verified CA bundles and previous key/cert archives ready; if ISE integration breaks post-cert rotation, follow the Cisco *Reintegrate Cisco ISE with Catalyst Center* tech note to re-establish pxGrid trust without deleting site policies.'
    ],
    cliConfigs: [
      {
        title: 'Pre-Deployment Infrastructure & Certificate Verification Checklist',
        platform: 'OpenSSL 3.x / Linux Bastion 22+ Pre-Deployment Check',
        code: `# 1. Verify NTP stratum & offset (< 50 ms ideal, < 5s mandatory)
ntpq -pn   # Compare Catalyst Center VIP NTP servers vs Campus switches

# 2. Verify forward + reverse DNS (A & PTR) for Catalyst Center & ISE PAN
dig +short catcenter.corp.example
dig +short -x 10.255.10.50

# 3. Inspect Catalyst Center HTTPS certificate SAN + EKU + expiry (verify Corp CA)
openssl s_client -connect catcenter.corp.example:443 -servername catcenter.corp.example </dev/null 2>/dev/null \
  | openssl x509 -noout -subject -issuer -dates -ext subjectAltName,extendedKeyUsage`
      },
      {
        title: 'IOS-XE Telemetry & PnP Trust Alignment Check',
        platform: 'Cisco IOS-XE 17.12 / 17.15',
        code: `show ntp associations
show ip dns view
show crypto pki trustpoints status
! Ensure SUDI / PnP trustpoints are intact when enterprise CA certs are deployed`
      }
    ],
    expected: 'Simulated evidence: `openssl s_client` verifies full SAN CA chain on Catalyst Center and ISE pxGrid, `ntpstat`/`show ntp` confirms clock parity (`<= 1 s`), and outbound proxy/NAT allowances isolate telemetry ports cleanly.',
    comparisonTable: {
      title: 'Five Mandatory External Dependencies & Failure Blast Radius',
      headers: ['Dependency', 'Technical Requirement', 'Symptom If Broken'],
      rows: [
        ['**NTP**', 'Stratum 1/2/3 synced identically across cluster, switches, WLC & ISE', 'Token validation failures, Assurance "No Data" or false client onboarding alerts'],
        ['**DNS**', 'A + PTR records for Cluster FQDNs, `pnpserver`, ISE PAN/pxGrid nodes', 'PnP fallback fails, pxGrid node discovery errors, SWIM cloud checks fail'],
        ['**PKI / Certs**', 'SAN FQDN+VIP IPs, `serverAuth`+`clientAuth` EKU, Enterprise Root/SubCA chain', 'pxGrid handshake drops, Python `SSLError`, PnP mutual TLS rejection'],
        ['**Proxy / CCO**', 'HTTPS proxy w/o SSL inspection on pinned Cisco endpoints (or Air-Gap workflow)', 'CCO image downloads & Compatibility Matrix updates fail in SWIM'],
        ['**Smart Licensing**', 'CSSM online / SSM On-Prem registration matching switch Essentials/Advantage', 'Out-of-compliance license warnings blocking advanced Assurance/SD-Access workflows']
      ]
    },
    troubleshooting: [
      {
        symptom: 'ISE integration status turns `FAILED` immediately after an annual PKI certificate renewal on Cisco ISE',
        causes: ['Catalyst Center still holds ISE’s old expired pxGrid/Admin certificate (or new Issuing SubCA was not uploaded into Catalyst Center System Certificates Trustpool).', 'HTTPS proxy was accidentally applied to internal LAN ISE IPs.'],
        resolution: ['Verify bypass rules in Catalyst Center Proxy settings so internal ISE RFC 1918 / ULA addresses bypass proxy.', 'Import updated ISE Issuing/Root CA into Catalyst Center Trustpool and re-approve pxGrid client in ISE (`Administration > pxGrid Services`).']
      },
      {
        symptom: 'SWIM Image Repository shows "Unable to connect to Cisco.com" behind corporate proxy',
        causes: ['Corporate firewall/proxy performs TLS MITM decryption replacing `software.cisco.com` certificate, OR proxy credentials expired.'],
        resolution: ['Configure proxy bypass / SSL-inspection exemption for Cisco software/licensing domains per Admin Guide, or upload golden `.bin` images manually out-of-band.']
      }
    ],
    interviewQA: [
      { q: 'Why does SSL/TLS decryption on a corporate outbound proxy break Catalyst Center CCO / Smart Licensing downloads?', a: 'B1-B2: Catalyst Center checks Cisco’s real certificate and rejects modified proxy certificates. Senior Detail: Maglev security services pin/validate Cisco PKI chains; proxy TLS MITM injects an internal proxy CA not expected by CCO image downloaders, causing SSL handshake failure unless exempt.', difficulty: 'Senior' },
      { q: 'Why must Catalyst Center’s system certificate include both `serverAuth` and `clientAuth` EKUs plus SAN entries for both FQDN and VIP IP?', a: 'Catalyst Center acts both as an HTTPS server (GUI/API/PnP) requiring SAN matches AND as a mutual-TLS pxGrid/webhook client to Cisco ISE requiring `clientAuth` EKU.', difficulty: 'Principal' },
      { q: 'What happens if Catalyst Center and Cisco ISE share the same NTP servers but switches at a remote plant drift by 20 seconds?', a: 'Assurance correlation stitches syslog/SNMP/RADIUS events by timestamp; >5s drift causes Assurance to misattribute client authentication successes/failures or drop events outside correlation windows.', difficulty: 'Senior' },
      { q: 'If you have Cisco DNA Essentials on 2,000 C9300 switches instead of Advantage, which Catalyst Center capabilities still work vs require Advantage?', a: 'Essentials covers basic inventory, topology, PnP, CLI templates, and base SWIM, whereas full Assurance AI Analytics, SD-Access Fabric, Application Visibility, and Group-Based Policy require Advantage (or Premier).', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Audit PKI SAN/EKU, Proxy Bypass & ISE Integration Prerequisites',
      objectives: ['OpenSSL CLI', 'Lab PKI SAN spec for Enterprise VIP + FQDN'],
      steps: [
        'Inspect SAN fields and EKU (`TLS Web Server Authentication`, `TLS Web Client Authentication`) on a synthetic CSR/cert via `openssl`.',
        'Build a proxy No-Proxy exclusion list covering internal subnets, ISE nodes, and cluster VIPs.',
        'Trace the documented ISE pxGrid/ERS reintegration recovery steps after certificate renewal.'
      ]
    },
    references: [
      { label: 'Cisco Catalyst Center Administrator Guide, Release 2.3.7.x', url: REFS.admin237 },
      { label: 'Reintegrate Cisco ISE with Cisco Catalyst Center', url: REFS.iseTech },
      { label: 'Cisco Catalyst Center Licensing Content', url: REFS.lic }
    ]
  });

  addTopic(cisco, CAT, SUB_ARCH, {
    id: 'catc-upgrade-backup-restore-dr-global-mgr',
    title: 'Controller Upgrade Lifecycle, Automation vs Assurance Backups, Disaster Recovery & Global Manager',
    level: 'Principal',
    studyTime: '3 hrs',
    reviewDate: '2026-12-18',
    designBrief: 'Architect Catalyst Center OS upgrades (`2.3.7.x -> 3.x`), separate Automation (SFTP/PostgreSQL) vs Assurance (NFS) backup policies, Disaster Recovery failover, and Catalyst Center Global Manager federation.',
    tags: ['Upgrade', 'Backup', 'Restore', 'Disaster Recovery', 'Global Manager', 'NFS', 'SFTP'],
    overview: 'Managing Catalyst Center as enterprise infrastructure means planning **controller** upgrades and Disaster Recovery rigorously. Upgrades follow a two-phase pattern: **System Upgrade** (Maglev platform + base K8s) followed by **Application Package Updates**. Equally critical: **Automation backups** (PostgreSQL/inventory/sites/templates via SFTP/NFS) are fast and MUST remain healthy daily, whereas **Assurance backups** (massive time-series analytics data) require dedicated high-throughput **NFS** targets; multi-region/high-scale fleets can unify visibility under **Catalyst Center Global Manager**.',
    keyConcepts: [
      { term: 'Automation Backup vs Assurance Backup Distinction', detail: 'Automation backups store PostgreSQL intent, sites, IP pools, templates, PnP rules, and images metadata via SCP/SFTP/NFS (`small`, fast daily RPO). Assurance backups snapshot massive time-series analytics (Client/Network health history) and strictly require an **NFS** server with strict latency/bandwidth capacity.' },
      { term: 'Upgrade Lifecycle & Pre-Upgrade Health Checks (AURA / System Health)', detail: 'Verify upgrade paths in the Release Notes / Upgrade Guide (never skip unsupported intermediate releases!). Always confirm cluster clean health, all 3 nodes `Ready`, valid Automation backup off-box, and `System Update` pre-checks green BEFORE starting multi-hour package updates.' },
      { term: 'Disaster Recovery (VIP Switchover vs Backup-Restore vs Global Manager)', detail: 'Native Catalyst Center DR (`Main <-> Recovery` appliance pairs over L3 WAN w/ VIP DNS/BGP update or virtual snapshot witness) protects regional sites against full DC loss. **Global Manager** (separate appliance) aggregates up to multiple independent regional Catalyst Center clusters into one unified NOC pane.' }
    ],
    architectureDetails: [
      'Data retention reality: Keeping 30–90+ days of Assurance telemetry inflates NFS backup windows dramatically; if an Assurance backup exceeds its 24h schedule or fails, **it does NOT halt Automation backups**, provided you monitor both backup statuses separately!',
      'Restore compatibility trap: An Automation backup MUST be restored onto an appliance running the **exact same Catalyst Center software version and patch level** (including identical IP/VIP topology or careful migration guide rules)—NEVER back up 2.3.7.4 and try restoring directly onto 3.2.4!',
      'Precondition & Risk Warning: Starting a Catalyst Center system upgrade with only 2 of 3 cluster nodes healthy, `<20%` disk headroom on `/data`, or unbacked-up Automation configs risks leaving the cluster stuck half-migrated (`System Update Failed`).',
      'Deterministic Rollback: There is NO instant "downgrade button" once Maglev schemas migrate forward during a major release jump; deterministic recovery relies on restoring the verified pre-upgrade **Automation + Assurance backup** onto a freshly imaged prior-release cluster (or verified DR standby before re-sync).'
    ],
    cliConfigs: [
      {
        title: 'Pre-Upgrade & Backup Readiness Verification Script (Maglev CLI)',
        platform: 'Cisco Catalyst Center 2.3.7.x / 3.x Maglev CLI (SSH 2222)',
        code: `# 1. Verify current release, active SMUs & cluster health before upgrade
maglev package status
magctl node display
magctl service status -a | grep -v "Running\\|Completed"

# 2. Inspect scheduled backup & NFS / SFTP mount readiness
# Note: Automation backups use SFTP/NFS; Assurance telemetry backups require NFS!
df -h /data /data/maglev
# Confirm recent Automation backup succeeded cleanly via GUI System > Backup & Restore`
      },
      {
        title: 'Backup Policy Architecture Standard (Simulated Enterprise Schedule)',
        platform: 'Cisco Catalyst Center 2.3.7.x / 3.x Backup & Restore Policy',
        code: `# Policy Tier 1 — Automation (Intent, Sites, Credentials, Templates, SWIM Metadata)
#   Target: Redundant SFTP/NFS Backup Server (Cross-DC replicated)
#   Cadence: Daily 01:00 UTC + Ad-hoc MANDATORY before any cluster/OS/HA change!
#   Encryption: Dedicated passphrase stored in Enterprise Vault (never lost!)
# Policy Tier 2 — Assurance (Historical Client/App Telemetry & Flow Analytics)
#   Target: High-speed dedicated NFSv3/v4 Export (< 5 ms write latency)
#   Cadence: Weekly Sunday 03:00 UTC (sized separately so Assurance IO never starves daily Automation backup)`
      }
    ],
    expected: 'Simulated evidence: Pre-upgrade backup verification confirms off-box NFS/SCP `Automation + Assurance` backup integrity (`magctl backup display`) and release upgrade path checks against the Compatibility Matrix.',
    comparisonTable: {
      title: 'Backup Types, DR Models & Global Manager Scope',
      headers: ['Mechanism', 'Protocol / Requirement', 'Protects Against', 'Key Constraint'],
      rows: [
        ['**Automation Backup**', 'SFTP or NFS + Encryption Passphrase', 'Lost sites, pools, templates, credentials, SWIM DB', 'Must restore to EXACT same SW version; passphrases cannot be recovered if lost!'],
        ['**Assurance Backup**', 'Dedicated **NFS** Server required', 'Historical 14-day/90-day client/device metrics', 'Large volume/I/O; cannot backup solely over plain SFTP'],
        ['**Native DR (1+1 / Witness)**', 'Main + Recovery Cluster + Witness Site', 'Full primary Data Center outage', 'Strict WAN RTT/bandwidth & same HW/SW release on standby'],
        ['**Global Manager**', 'Dedicated GM virtual/hardware node', 'Multi-cluster executive / NOC unified view', 'Aggregates regional controllers; does NOT replace local cluster configuration push directly for every feature']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Scheduled backup fails after NFS server migration while Automation-only test passes to SFTP',
        causes: ['Engineer configured SFTP-only destination while Assurance telemetry backup was included in the backup scope—Assurance backups strictly require NFS!'],
        resolution: ['Provision an NFS export matching permissions (`no_root_squash` as required per Admin Guide) and latency requirements for full backups, or isolate daily SFTP Automation backups separately from weekly NFS Assurance backups.']
      },
      {
        symptom: 'Administrator attempts restoring a 2.3.7.4 backup onto a freshly deployed 3.1.6 RMA appliance and restore aborts',
        causes: ['Version mismatch: Catalyst Center backups are version-locked across database schemas.'],
        resolution: ['Image the new appliance to exact 2.3.7.4 (matching backup source), complete restore, verify green state, and then execute documented in-place upgrade to 3.1.6.']
      }
    ],
    interviewQA: [
      { q: 'Why do enterprise runbooks separate daily Automation backups from Assurance backups in Catalyst Center?', a: 'B1-B2: Automation backups are small and fast, while Assurance backups are huge and require NFS. Senior Detail: Automation backups capture critical intent (sites, IP pools, device credentials, templates, SWIM repo) quickly over SFTP/NFS so you never lose configuration. Assurance time-series data can reach terabytes and strictly demands NFS; coupling them daily risks backup timeouts preventing timely Automation checkpoints.', difficulty: 'Principal' },
      { q: 'If you lose a backup encryption passphrase or restore onto a newer Catalyst Center minor version, what happens?', a: 'Lost encryption passphrases make backup archives permanently unrecoverable. Version mismatches block restore outright because PostgreSQL/graph schemas change across releases—you must deploy the exact matching source software version before restoring.', difficulty: 'Senior' },
      { q: 'Why is there no single-click "downgrade" rollback after an in-place major Catalyst Center upgrade fails halfway?', a: 'During an upgrade, container images and underlying database schemas mutate across dozens of stateful microservices. Deterministic rollback requires pre-upgrade verified backups + clean OS re-install at the prior version (or DR failover), making pre-upgrade health checks and backups mandatory.', difficulty: 'Principal' },
      { q: 'When should a multinational enterprise choose Catalyst Center Global Manager versus deploying regional standalone controllers without GM?', a: 'Use Global Manager when multiple regional Catalyst Center clusters are required (e.g., scale beyond one cluster, data residency, or WAN isolation between AMER/EMEA/APAC) yet NOC/SecOps teams need one global inventory, health, and cross-cluster issue dashboard.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Design a Disaster Recovery & Controller Upgrade Gate Runbook',
      objectives: ['Enterprise 50-site backup SLA targets', 'Release Upgrade Path Matrix'],
      steps: [
        'Define separate Tier-1 (SFTP/NFS daily Automation) and Tier-2 (NFS weekly Assurance) RPO/RTO budgets and passphrase vaulting rules.',
        'Verify software upgrade hop paths (`2.3.7.x -> 3.x`) without skipping mandatory intermediate versions.',
        'Write the deterministic restore rollback sequence guaranteeing version parity prior to restore execution.'
      ]
    },
    references: [
      { label: 'Cisco Catalyst Center Upgrade Guide', url: REFS.upgrade },
      { label: 'Cisco Catalyst Center Administrator Guide, Release 2.3.7.x', url: REFS.admin237 },
      { label: 'Cisco Catalyst Center Global Manager User Content', url: REFS.gm },
      { label: 'Cisco Catalyst Center Data Migration Article', url: REFS.dataMig }
    ]
  });

  // =========================================================================
  // SUBCATEGORY 2: NETWORK HIERARCHY, INHERITANCE & MULTI-SITE DESIGN (5 Topics)
  // =========================================================================

  addTopic(cisco, CAT, SUB_HIER, {
    id: 'catc-hierarchy-50site-10country-blueprint',
    title: 'Enterprise Network Hierarchy Blueprint: 50 Sites, 10 Countries, 2,000 Switches & 2,000 APs',
    level: 'Principal',
    studyTime: '3 hrs',
    reviewDate: '2026-12-18',
    designBrief: 'Model an unambiguous 4-tier hierarchy (`Global > Region Area > Country Area > Standardized Site Building > Floors`) across 50 manufacturing, office, warehouse, R&D, and DC locations.',
    tags: ['Network Hierarchy', 'Areas', 'Buildings', 'Floors', '50 Sites', 'Geospatial'],
    overview: 'Your hierarchy is the backbone of Catalyst Center policy inheritance, IP pooling, wireless RF maps, SWIM scoping, and Assurance health rollups. For a fictional multinational manufacturer spanning **10 countries, 50 locations (manufacturing plants, offices, warehouses, R&D labs, data centers), ~2,000 switches, and ~2,000 wireless APs**, hierarchy mistakes force painful re-provisioning later because **Wireless Profiles, IP Reservations, and Device Site Assignments bind directly to Buildings and Areas**.',
    keyConcepts: [
      { term: 'Strict Node Type Semantics (Area vs Building vs Floor)', detail: '`Global` is the root. **Areas** group regions/countries/campuses logically (supporting nested sub-areas). **Buildings** carry physical street addresses/lat-long and host wired switches & sub-pools. **Floors** sit strictly inside Buildings and host RF dimensions/floorplans and Wireless AP placements.' },
      { term: 'Recommended 4-Tier Tree (Global -> Region -> Country -> Site Building)', detail: 'Structure `Global / <Region: EMEA|AMER|APAC> / <Country: PL|DE|...> / <SiteCode: PL-S01-MFG> / <Floor-XX>`. Avoid exceeding ~4–5 nesting levels so inheritance paths and REST API `/site` queries stay fast and readable.' },
      { term: 'Deterministic Device Role Classification', detail: 'Classify every switch accurately (`CORE`, `DISTRIBUTION`, `ACCESS`, `BORDER ROUTER`, `WLC`, `OT-ACCESS`) during/after discovery so automated templates, SD-Access roles, and SWIM wave filters target exact layers without touching core SVLs inside access waves.' }
    ],
    architectureDetails: [
      'Physical campus with multiple disconnected buildings (e.g., Manufacturing Plant Hall A + Logistics Warehouse B + Office Admin C sharing one WAN campus) should be modeled as an **Area (`PL-KRK-CAMPUS`)** containing separate **Buildings (`BLDG-MFG`, `BLDG-WHS`, `BLDG-OFC`)** so Wireless AP floor plans and PoE failure domains stay clean!',
      'Role-based separation for Manufacturing OT vs IT: Assigning dedicated building/floor tags (`MFG` vs `OFC`) allows Assurance alerts, change maintenance freezes, and strict NAC/OT templates to scope strictly to plant floors without blocking office changes.',
      'Precondition & Risk Warning: Moving a **already provisioned** switch or WLC between sites in the hierarchy (or deleting/renaming an Area) invalidates cached IP pool reservations and wireless AP site assignments, requiring controlled reprovisioning—lock the naming convention (`CC-SSS-TYP`) BEFORE provisioning 4,000 devices.',
      'Deterministic Rollback: Export full hierarchy via `GET /dna/intent/api/v1/site` JSON snapshot into Git before bulk site restructuring; never delete non-empty Buildings with active devices assigned.'
    ],
    cliConfigs: [
      {
        title: 'Recommended 50-Site / 10-Country Hierarchy Schema (Synthetic Blueprint)',
        platform: 'Cisco Catalyst Center 2.3.7.x / 3.x Site Hierarchy YAML Blueprint',
        code: `hierarchy:
  root: Global
  regions:
    - EMEA:
        countries: [PL, DE, CZ, NL, UK, FR]   # 30 sites total (5 per country)
        example_sites:
          - area: "Global/EMEA/Poland/PL-S01-MFG-Campus"
            buildings:
              - name: "PL-S01-MFG-B1"   # Plant Production Hall (32 switches + 28 APs)
              - name: "PL-S01-OFC-B2"   # Plant Admin Office (8 switches + 12 APs)
            floors: ["Floor-01-ShopFloor", "Floor-02-Mezzanine"]
          - area: "Global/EMEA/Germany/DE-S07-RND"
            buildings: ["DE-S07-RND-B1"]
    - AMER:
        countries: [US, MX]                   # 10 sites
    - APAC:
        countries: [SG, JP]                   # 10 sites`
      },
      {
        title: 'Create Area & Building Programmatically via Intent API (Simulated Payload)',
        platform: 'Cisco Catalyst Center 2.3.7.x / 3.x Intent API (POST /v1/site)',
        code: `{
  "type": "building",
  "site": {
    "building": {
      "name": "PL-S01-MFG-B1",
      "parentName": "Global/EMEA/Poland",
      "address": "Przemyslowa 10, Krakow, Poland",
      "latitude": 50.049,
      "longitude": 19.961
    }
  }
}`
      }
    ],
    expected: 'Simulated evidence: `POST /dna/intent/api/v1/site` accepts the deterministic `Global -> Region/Country -> Site Building -> Floor` hierarchy without mixed legacy naming patterns.',
    comparisonTable: {
      title: 'Hierarchy Modeling Choices for 50-Site Manufacturing Fleet',
      headers: ['Location Profile', 'Hierarchy Pattern', 'Site-Level Settings Focus'],
      rows: [
        ['**Manufacturing Plant (`MFG`)**', 'Site Area + Plant Building + RF Floor Maps', 'Local plant DHCP relay/NTP, strict OT maintenance freeze tags, high-density AP floor maps'],
        ['**Corporate Office (`OFC`)**', 'Building + per-floor AP density maps', 'Regional AAA/ISE PSNs, Corporate Guest SSID + 802.1X PEAP/TEAP wireless profile'],
        ['**Logistics Warehouse (`WHS`)**', 'Building + High-Ceiling RF directional floors', 'Restricted 100M WAN SWIM staging rate limit, cold-aisle directional AP RF profiles'],
        ['**R&D Lab (`RND`)**', 'Dedicated Building w/ isolated IP pool', 'Separate Lab VRF/subnet reservations, non-production change exception tags'],
        ['**Regional Data Center (`DC`)**', 'Dedicated `DC` Area outside branch SWIM waves', 'Core C9606R SVL / WLC C9800-80 HA anchoring; strict manual Core change control']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Wireless Access Points appear in Inventory but fail Wireless Provisioning / Heatmaps on Floor View',
        causes: ['Devices were assigned only to an **Area** or **Building**, without assigning APs to a **Floor** containing floor dimensions/AP coordinates.', 'Building lacks valid latitude/longitude metadata.'],
        resolution: ['Create Floor objects beneath the Building (`Floor-01` etc.), import floorplan dimensions, and map APs to specific Floors before re-running wireless provisioning.']
      },
      {
        symptom: 'Regional EMEA SWIM compliance filter accidentally pulls Data Center C9606R core switches into an access switch upgrade job',
        causes: ['Device Roles remained default `ACCESS` or unassigned after discovery, AND Core DC appliances sat inside the same Area without separate DC sub-area/role boundaries.'],
        resolution: ['Enforce dedicated `Global/<Region>/<Country>/<DC>` area placement AND validate `deviceRole === CORE` / `DISTRIBUTION` during onboarding before scheduling SWIM waves.']
      }
    ],
    interviewQA: [
      { q: 'How would you structure the Catalyst Center hierarchy for 50 sites across 10 countries (~2,000 switches, ~2,000 APs) mixing factories, offices, warehouses, and DCs?', a: 'B1-B2: Group by Global > Region > Country > Site, keeping buildings and floors clean for APs and switches. Senior Detail: Use `Global > Region (EMEA/AMER/APAC) > Country > Site`. Put factory halls, offices, and data centers in distinct Buildings/Areas so RF profiles, maintenance windows, and OT vs Corp templates inherit cleanly without leaking Data Center core switches into branch SWIM jobs.', difficulty: 'Principal' },
      { q: 'What is the functional difference between an Area, a Building, and a Floor in Catalyst Center?', a: 'Areas are logical containers for settings/AAA/NTP inheritance; Buildings carry physical addresses/coordinates and anchor switches and regional IP sub-pools; Floors exist exclusively inside Buildings to represent physical RF spaces and mount Wireless APs.', difficulty: 'Senior' },
      { q: 'Why does device Role assignment matter just as much as Site placement for SWIM and Assurance?', a: 'Role tagging (`CORE`, `DISTRIBUTION`, `ACCESS`, `BORDER`) prevents automation from pushing access-edge CLI templates to cores, controls automated path-trace assumptions, and lets engineers partition high-risk core SVL pairs from bulk access-switch SWIM batches.', difficulty: 'Senior' },
      { q: 'What risks occur if you try reorganizing site names and moving 500 provisioned switches between Areas mid-year?', a: 'Changing Area structures breaks site-level IP reservations, invalidates active wireless site-tag mappings, and requires re-assigning/re-provisioning switches and WLCs during a controlled change window.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Lab: Validate 50-Site Hierarchy JSON Blueprint & API Site Tree',
      objectives: ['Enterprise 10-country location list', 'REST API `/dna/intent/api/v1/site` schema'],
      steps: [
        'Map all 50 sites cleanly under `EMEA` (30), `AMER` (10), and `APAC` (10) avoiding >4–5 hierarchy depth.',
        'Verify Data Center buildings sit isolated from Access/MFG buildings.',
        'Draft an automated check verifying every Building has coordinates and every AP resolves to a Floor.'
      ]
    },
    references: [
      { label: 'Cisco Catalyst Center User Guide, Release 2.3.7.x', url: REFS.ug237 },
      { label: 'Validated Profile: Manufacturing (Non-Fabric) Vertical', url: REFS.mfgProf }
    ]
  });

  addTopic(cisco, CAT, SUB_HIER, {
    id: 'catc-site-inheritance-network-settings',
    title: 'Configuration Inheritance Rules: Global vs Regional vs Site Settings (DNS, DHCP, NTP, AAA, Syslog, SNMP)',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-18',
    designBrief: 'Prevent global policy leakage across 10 countries by assigning Syslog/SNMPv3 at Global, ISE PSNs & NTP at Regional Area, and local DHCP relays at Site level—knowing exact Catalyst Center override mechanics.',
    tags: ['Inheritance', 'Network Settings', 'AAA', 'DHCP', 'NTP', 'Syslog', 'SNMP'],
    overview: 'Catalyst Center pushes **Network Settings** top-down (`Global -> Area -> Building`): child sites automatically inherit every parent value UNLESS explicitly **Overridden** at a child node. One careless edit at `Global` (like adding a wrong Syslog IP or removing an inherited AAA primary server) does **not** immediately reboot devices, but triggers massive Configuration Drift / unplanned Provision pushes on all 50 sites during the next Day-N provisioning run!',
    keyConcepts: [
      { term: 'Strict Global Scope (Standardized Across All 50 Sites)', detail: 'Place **SNMPv3 AuthPriv** credentials/trap targets, enterprise **Syslog SIEM** collectors, global time-zone standards (`UTC`), and NetFlow collector VIPs at `Global` so 2,000 switches share uniform observability.' },
      { term: 'Regional Area Scope (EMEA / AMER / APAC)', detail: 'Place **AAA / Cisco ISE PSN primary/secondary pairs**, **regional AD/Internal DNS servers**, and **regional Stratum-2 NTP servers** at Region/Country Areas (`EMEA`, `AMER`, `APAC`) so Polish switches never cross the Atlantic for RADIUS 802.1X or DNS!' },
      { term: 'Site / Building Scope (Strictly Local Overrides)', detail: 'Define **Local DHCP Server/Relay IP helpers**, emergency local **survivable DHCP/DNS** for remote manufacturing plants, and site-specific message-of-the-day banners strictly at Site/Building level.' }
    ],
    architectureDetails: [
      'Override persistence trap: Once an engineer clicks **Override** on a child Building (say changing DNS temporarily during a server cutover), future updates at `Global` or `Regional Area` for DNS **NO LONGER cascade** down to that Building until the override is explicitly cleared!',
      'Provisioning propagation behavior: Saving Network Settings in `Design > Network Settings` updates **Intent only**—nothing reaches switches until `Provision > Inventory > Provision Device` (or Site provisioning workflow) executes, which explains why intent diffs build up silently.',
      'Precondition & Risk Warning: Editing AAA (`RADIUS` shared secrets or ISE PSN IPs) at `Global` or `Region` without verifying matching NAD entries in Cisco ISE locks out 802.1X / SSH TACACS+ authentication on every switch when provisioned!',
      'Deterministic Rollback: Screenshot/JSON-export `GET /dna/intent/api/v1/site` settings prior to Area/Global edits; preview CLI diffs (`Preview Config`) on a 1-switch Canary site before batch-provisioning any modified Region.'
    ],
    cliConfigs: [
      {
        title: 'Global vs Regional vs Site Settings Inheritance Matrix (Enterprise Standard)',
        platform: 'Cisco Catalyst Center 2.3.7.x / 3.x Design Network Settings',
        code: `LEVEL       | AAA (RADIUS / TACACS+)         | DNS             | DHCP Helpers       | NTP                | Syslog / SNMPv3
------------|--------------------------------|-----------------|--------------------|--------------------|-----------------
Global      | Fallback Corp ISE PSN List     | — (Override)    | — (Never Global!)  | — (Override)       | Corp SIEM + SNMPv3 AuthPriv
EMEA Area   | EMEA-PSN-01, EMEA-PSN-02       | 10.250.10.10    | —                  | ntp1.emea.corp     | Inherited
AMER Area   | AMER-PSN-01, AMER-PSN-02       | 10.251.10.10    | —                  | ntp1.amer.corp     | Inherited
Site Bldg   | Local ISE PSN (MFG Survivable) | Local Cache DNS | Site Relay .5, .6  | Inherited (+Local) | Inherited`
      },
      {
        title: 'IOS-XE CLI Generated by Catalyst Center Inherited Network Settings (Preview)',
        platform: 'Cisco IOS-XE 17.12/17.15 (Example Preview)',
        code: `ntp server 10.250.10.21 prefer
ntp server 10.250.10.22
ip name-server 10.250.10.10 10.250.10.11
logging host 10.255.20.50 transport udp port 514
snmp-server group CATC_V3 v3 priv
radius server EMEA-PSN-01
 address ipv4 10.250.30.11 auth-port 1812 acct-port 1813`
      }
    ],
    expected: 'Simulated evidence: Inherited `Network Settings` preview pushes matching site-level DNS/NTP/Syslog/SNMP/AAA stanzas onto `C9300` templates while quarantining explicit per-site overrides.',
    comparisonTable: {
      title: 'Common Network Settings Inheritance Mistakes & Prevention',
      headers: ['Mistake', 'Resulting Blast Radius', 'Correct Prevention Pattern'],
      rows: [
        ['Setting a single `Global` DHCP server IP across 50 sites', 'Branch clients relay DHCP across WAN or fail DORA locally', 'Leave Global DHCP blank; assign local site DHCP relay servers per Building'],
        ['Putting primary US ISE PSN in `Global` without Regional override', 'European factory 802.1X traverses 120ms Atlantic WAN on every auth', 'Override AAA server order per `EMEA` / `AMER` / `APAC` Area'],
        ['Permanent ad-hoc Building override left enabled', 'Country-wide NTP migration skips 3 overridden sites silently', 'Audit overridden attributes via Intent API before enterprise migrations']
      ]
    },
    troubleshooting: [
      {
        symptom: '47 of 50 sites picked up the new Regional NTP server IP after provisioning, but 3 German plants retain the decommissioned NTP IP',
        causes: ['Those 3 buildings still carry an active **Building-level Override** on NTP set years earlier, blocking parent inheritance from `EMEA`/`Germany` Area.'],
        resolution: ['Open `Design > Network Settings` at each of the 3 Buildings, inspect inherited vs overridden fields, revert NTP to **Inherit from Parent**, and re-provision after CLI preview.']
      },
      {
        symptom: 'Admin saved new SNMPv3 trap receiver in Global Network Settings, yet switches still send traps to the old NMS IP',
        causes: ['Updating `Design > Network Settings` only changes intent database—switches were never re-provisioned (`Deploy` / `Provision`).'],
        resolution: ['Select non-compliant switches in Inventory (`Compliance` / `Provision`), preview the delta SNMP CLI config, and run controlled wave provisioning.']
      }
    ],
    interviewQA: [
      { q: 'Which Catalyst Center Network Settings belong at `Global`, which at `Regional Area`, and which strictly at `Site/Building`?', a: 'B1-B2: Put monitoring everywhere (Global), authentication/DNS nearby (Regional), and DHCP local (Site). Senior Detail: Put uniform Syslog, SNMPv3, and NetFlow collectors at Global; override regional AAA ISE PSNs, regional DNS, and Stratum NTP at Region/Country Areas for low latency and survivability; configure local DHCP helpers exclusively at Site/Building.', difficulty: 'Senior' },
      { q: 'Why is an untracked Building-level Override dangerous in a 50-site Catalyst Center design?', a: 'Once a setting is overridden at a child Building, subsequent changes at `Global` or `Regional` parent Areas stop propagating to that child—causing silent configuration drift when standards rotate.', difficulty: 'Senior' },
      { q: 'If you update DNS/NTP in `Design > Network Settings`, why do existing switches not change immediately?', a: 'Design holds only *intended* configuration. Changes are pushed to devices ONLY when you execute Provisioning (or apply templates) against target sites/devices.', difficulty: 'Senior' },
      { q: 'What safeguards should you run before modifying AAA RADIUS/TACACS+ server lists at a Regional Area?', a: 'Verify all switches already sit in Cisco ISE NAD tables with matching shared secrets, preview generated IOS-XE `radius server` / `aaa` CLI on one test switch first, and preserve an active `tacacs`/`local fallback` admin route.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Lab: Audit Multi-Region Inheritance Tree & Clear Hidden Child Overrides',
      objectives: ['3-tier Global/EMEA/Plant network settings specification'],
      steps: [
        'Classify NTP, DNS, DHCP, AAA, Syslog, and SNMP across Global, Regional, and Building tiers.',
        'Trace what happens when a child Building overrides NTP and parent Area updates NTP.',
        'Define the CLI preview + staged Provisioning gate ensuring AAA updates cannot lock out switches.'
      ]
    },
    references: [
      { label: 'Cisco Catalyst Center User Guide, Release 2.3.7.x', url: REFS.ug237 },
      { label: 'Validated Profile: Manufacturing (Non-Fabric) Vertical', url: REFS.mfgProf }
    ]
  });

  addTopic(cisco, CAT, SUB_HIER, {
    id: 'catc-ip-pools-reservations-overlap-design',
    title: 'IP Address Pools, Sub-Pool Reservations, Subnets & Overlap Prevention',
    level: 'Senior',
    studyTime: '2 hrs',
    reviewDate: '2026-12-18',
    designBrief: 'Structure Global parent supernets and Site/Area child IP pool reservations (`LAN`, `Wireless`, `Management`, `Telemetry`) while avoiding CIDR overlap and exhaustion traps.',
    tags: ['IP Pools', 'IPAM', 'Reservations', 'CIDR', 'External IPAM', 'Design'],
    overview: 'Catalyst Center’s IP Pool engine allocates **Global parent pools** (summarized CIDR blocks like `10.240.0.0/16` per role/region) and carves non-overlapping **Site/Area reservations** (say `/23` management or `/22` wireless client subnet per plant). Whether using Catalyst Center’s built-in IPAM or integrating an external enterprise IPAM (Infoblox / BlueCat via Integration settings), **parent-to-child boundary precision and in-use reservation locks** determine how smoothly sites expand or onboard.',
    keyConcepts: [
      { term: 'Global Parent Pool vs Child Site Reservation', detail: 'Define broad CIDR containers (`10.240.0.0/16` Mgmt, `10.100.0.0/14` User/Voice) at `Global`, then reserve exact site subnets (`10.240.12.0/24` for `PL-S01-MFG`) at the Area/Building tier with defined Gateway IP and DHCP pool binding.' },
      { term: 'Pool Types & Non-Overlap Rules', detail: 'Standard `Generic` pools hold VLAN/SVI/Wireless subnets; `LAN` pools carve `/30` or `/31` P2P links during LAN Automation (`SDA`/underlay). Overlapping two Global pools or intersecting an existing in-use site pool causes reservation errors.' },
      { term: 'Deleting / Resizing Active Reservations Trap', detail: 'Once any IP inside a Site Reservation is provisioned onto a fabric edge, SVI, or DHCP scope, Catalyst Center **locks** the reservation against deletion or shrinking until all consumer workloads/scopes are de-provisioned.' }
    ],
    architectureDetails: [
      'IPAM Source of Truth choice: When Infoblox or BlueCat already governs enterprise DNS/DHCP/IP allocations across 50 sites, synchronize Catalyst Center as an **External IPAM** consumer (or allocate dedicated automated sub-blocks strictly from Infoblox to Catalyst Center) so two systems never hand the same `/24` to different factories!',
      'Leave growth headroom: Manufacturing plants expand with AGVs, cameras, and PLC conduits—size site data/wireless reservations (`/22` or `/23` rather than tight `/25`s) and reserve contiguous spare `/24` blocks inside Regional parent containers.',
      'Precondition & Risk Warning: Never register an entire overlapping `10.0.0.0/8` supernet as a single flat Global pool if multiple brownfield M&A sites hold scattered `10.x` subnets; carve per-region/per-function aggregates cleanly first.',
      'Deterministic Rollback: Export Global + Child IP pool allocations before reserving new scopes; if a mis-sized subnet hasn’t yet been provisioned to devices/scopes, delete the unused child reservation cleanly before modifying its CIDR.'
    ],
    cliConfigs: [
      {
        title: '10-Country / 50-Site Summarizable IP Pool Plan (Documentation RFC 1918 Structure)',
        platform: 'Cisco Catalyst Center 2.3.7.x / 3.x IP Address Pools Design',
        code: `# Parent Pool (Global): CORP_MGMT_SUM    10.240.0.0/16
#   EMEA Region Sub-Block:               10.240.0.0/17
#     PL-S01-MFG-B1 Mgmt Reservation:    10.240.1.0/24  (GW .1, DHCP Exclude .1-.20)
#     PL-S01-WLC Wireless Mgmt:          10.240.2.0/25
#
# Parent Pool (Global): CORP_USER_LAN    10.100.0.0/14
#   PL-S01-MFG-Data (VLAN 110):          10.101.10.0/23 (GW .1, Helper 10.240.1.10)
#   PL-S01-MFG-OT   (VLAN 140):          10.101.140.0/24 (Isolated OT Conduit Pool)`
      },
      {
        title: 'IP Pool Reservation Validation (Python Offline Overlap Guard)',
        platform: 'Python 3.11+ (ipaddress Standard Library)',
        code: `import ipaddress

allocations = [
    ("PL-S01-MFG-Mgmt", "10.240.1.0/24"),
    ("PL-S01-WLC-Mgmt", "10.240.2.0/25"),
    ("DE-S07-RND-Mgmt", "10.240.2.128/25"),
]
nets = [(name, ipaddress.ip_network(cidr)) for name, cidr in allocations]
for i in range(len(nets)):
    for j in range(i + 1, len(nets)):
        if nets[i][1].overlaps(nets[j][1]):
            raise ValueError(f"OVERLAP: {nets[i][0]} overlaps {nets[j][0]}")
print("IP Pool Reservations Clean: 0 overlaps")`
      }
    ],
    expected: 'Simulated evidence: Python `ipaddress` checker flags CIDR overlaps before creating parent global IP pools and verifies building-level child reservations fit inside regional `/16` blocks cleanly.',
    comparisonTable: {
      title: 'Internal vs External IPAM Strategy in Catalyst Center',
      headers: ['Pattern', 'Best Fit', 'Conflict Risk & Governance'],
      rows: [
        ['**Internal Catalyst Center IPAM**', 'Greenfield pods / SD-Access underlays where Infoblox isn’t authoritative', 'Medium: Risk of colliding with manually assigned branch subnets unless delegated sub-block is locked in enterprise IPAM'],
        ['**External IPAM (Infoblox/BlueCat)**', 'Existing 50-site multinational where Infoblox owns DHCP/DNS & CIDR master table', 'Low if API service sync works; requires TLS/credential uptime for reservations']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Catalyst Center blocks creating a new site IP pool with `Subnet overlaps with existing Global/Site pool` even though nothing is deployed at that site',
        causes: ['An acquired/legacy building still holds an unused or stale reservation covering that `/23` inside the same parent Global pool.', 'Parent Global pool itself was imported with an overly broad `10.100.0.0/12` wrapper conflicting with a separate `LAN` pool.'],
        resolution: ['Query `GET /dna/intent/api/v1/global-pool` and child reserve pools to find the colliding block, release unreferenced stale child reservations, and carve cleanly.']
      },
      {
        symptom: 'Deleting an incorrectly typed gateway IP on a Building reservation is grayed out in UI',
        causes: ['Pool is already consumed/referenced by a provisioned SVI, Wireless SSID interface, or SD-Access VN border pool.'],
        resolution: ['De-associate the consumer VLAN/VN/SSID from that pool cleanly in Provision/Fabric first, verify zero active consumers, then recreate reservation with corrected gateway.']
      }
    ],
    interviewQA: [
      { q: 'How do you prevent IP address conflicts between Catalyst Center and an existing Infoblox IPAM deployment across 50 sites?', a: 'B1-B2: Keep one system as the master source and delegate specific subnets cleanly. Senior Detail: Either integrate Catalyst Center directly with Infoblox via the supported External IPAM plugin OR carve dedicated, pre-reserved summary blocks in Infoblox specifically flagged as Catalyst-Center-managed so human admins and controllers never allocate colliding CIDRs.', difficulty: 'Senior' },
      { q: 'Why do Catalyst Center `LAN` type pools matter separately from `Generic` pools?', a: '`LAN` pools are dedicated to automated P2P underlay `/30` or `/31` routing links and loopbacks generated during PnP/LAN Automation, preventing underlay link allocations from fragmenting user/wireless VLAN subnets.', difficulty: 'Senior' },
      { q: 'Why is shrinking or deleting an active Building IP pool reservation blocked in Catalyst Center?', a: 'Catalyst Center enforces referential integrity: any IP pool actively referenced by provisioned SVIs, wireless interfaces, or SD-Access Anycast Gateways is locked until those downstream network bindings are removed.', difficulty: 'Senior' },
      { q: 'What happens operationally when an acquired manufacturing site already runs `192.168.10.0/24` locally that overlaps another plant?', a: 'Never force overlapping subnets into the same Global IP pool; onboard the brownfield site under its own isolated non-overlapping management VRF/NAT scope or assign a new summarized plant block (`10.x.y.0/22`) during planned renumbering.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Lab: Verify Zero CIDR Overlap Across 10-Country / 50-Site Allocations',
      objectives: ['Python 3.11+ `ipaddress` stdlib', '50-site synthetic CIDR spreadsheet'],
      steps: [
        'Run the overlap verification Python script across Management, User, Voice, OT, and Wireless pools.',
        'Inject an intentional `/25` overlap inside a `/24` reservation and confirm immediate validation trap.',
        'Document the de-association workflow required before resizing a provisioned pool.'
      ]
    },
    references: [
      { label: 'Cisco Catalyst Center User Guide, Release 2.3.7.x', url: REFS.ug237 },
      { label: 'Cisco Catalyst Center User Guide, Release 3.2.x', url: 'https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center/3-2-x/user-guide/cisco-catalyst-center-user-guide-3-2-x.html' }
    ]
  });

  addTopic(cisco, CAT, SUB_HIER, {
    id: 'catc-network-wireless-telemetry-profiles',
    title: 'Network Profiles, Wireless Profile Dependencies & Site Telemetry Profiles',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-18',
    designBrief: 'Compose Network Switching Profiles (attaching Day-N CLI/Jinja2 templates to Sites), Wireless Profiles (mapping SSIDs, FlexConnect vs Local Mode, and C9800 tags), and Telemetry Profiles without wiping local OOB monitoring.',
    tags: ['Network Profiles', 'Wireless Profiles', 'Telemetry Profile', 'FlexConnect', 'CLI Templates'],
    overview: 'Whereas `Network Settings` define global/regional server IPs, **Network Profiles** bind **Day-N Templates, Switch Models, SSIDs, and Wireless RF/Site/Policy Tags** to specific target sites. A single Network Profile assigned to `PL-S01-MFG` bridges the gap between passive Design data and automated switch/WLC provisioning—while **Telemetry Profiles** push SNMP trap, Syslog, NetFlow, and gRPC MDT exporter endpoints across all site devices.',
    keyConcepts: [
      { term: 'Switching & Routing Network Profiles', detail: 'Group Day-N CLI/Velocity/Jinja2 templates and bind that profile to selected Areas/Buildings (`Manufacturing` profile vs `Office` profile). When provisioning a switch in that site, Catalyst Center automatically injects the profile’s linked templates.' },
      { term: 'Wireless Profile Dependencies (SSID -> Interface -> C9800 Tags)', detail: 'Wireless Profiles map Enterprise SSIDs (`CORP-DOT1X`, `OT-SCANNER`, `GUEST-CWA`) to specific C9800 VLAN/interface groups and Local vs FlexConnect mode per Site/Building, auto-generating Policy, Site, and RF Tags during WLC/AP provisioning.' },
      { term: 'Site Telemetry Profiles & "Force" Risk', detail: 'Control SNMP, Syslog, NetFlow/AVC, and gRPC MDT collector destinations. Using `Force Telemetry` during provisioning overwrites local custom SNMP/Syslog lines configured outside Catalyst Center!' }
    ],
    architectureDetails: [
      'Site overlap prohibition: One site cannot hold two conflicting Switching Network Profiles binding the same template scope; design clean persona profiles (`Prof-Plant-Switch`, `Prof-Office-Switch`, `Prof-DC-Core`) mapped cleanly to matching building types.',
      'Wireless FlexConnect vs Local switching boundary: Branch sites with local Internet/ISE PSNs or WAN APs (e.g., 40 APs at `MX-S40-MFG`) must ensure their Wireless Profile sets FlexConnect local switching correctly so employee Wi-Fi does NOT trombone back across slow WAN links to a central C9800.',
      'Precondition & Risk Warning: Provisioning a newly linked Wireless Profile to a live Catalyst 9800 WLC modifies Policy/Site/RF tags and WLAN profiles—which can momentarily bounce associated AP CAPWAP sessions or alter VLAN mappings if tag names mismatch!',
      'Deterministic Rollback: Always click **Preview Configuration** before applying Profile provisioning to capture every C9800/switch command generated; keep a `show run` pre-change snapshot on `flash:`/`SFTP` so unintended FlexConnect or telemetry lines can be reverted within seconds.'
    ],
    cliConfigs: [
      {
        title: 'Site Telemetry Subscription Preview (Catalyst 9300 IOS-XE)',
        platform: 'Cisco IOS-XE 17.12/17.15 (Catalyst Center Provisioned Telemetry)',
        code: `! Verify telemetry targets pushed by Catalyst Center Telemetry Profile
show telemetry ietf subscription all
show telemetry internal connection
show logging | include 10.255.10.50
show snmp host

! Expected gRPC / NetFlow / Trap bindings toward Enterprise VIP 10.255.10.50
flow exporter DNA_FLOW_EXP
 destination 10.255.10.50
 transport udp 6007`
      },
      {
        title: 'Persona-Based Profile Mapping Architecture (50-Site Standard)',
        platform: 'Cisco Catalyst Center 2.3.7.x / 3.x Network Profiles Design',
        code: `Switching_Profiles:
  - Prof-MFG-Access:    Templates [NTP, Syslog, SNMPv3, OT-Storm-Control, IBNS2-Monitor] -> All *-MFG sites
  - Prof-OFC-Access:    Templates [NTP, Syslog, SNMPv3, Voice-VLAN, IBNS2-Closed]       -> All *-OFC sites
  - Prof-DC-Core:       MANUAL_REVIEW_ONLY (No blind auto-template push on SVL Core!)
Wireless_Profiles:
  - WProf-Central-HQ:   Local Mode + 802.1X TEAP + Guest CWA -> HQ / Large Campuses
  - WProf-Branch-Flex:  FlexConnect Local Switching + Local Auth Fallback -> Plants/Warehouses`
      }
    ],
    expected: 'Simulated evidence: Switch and WLC site telemetry subscriptions attach the regional Assurance/Syslog collector VIPs and confirm `telemetry ietf subscription` operational state `Valid` on IOS-XE `17.12+`.',
    comparisonTable: {
      title: 'Network Profile Types & Provisioning Blast Radius',
      headers: ['Profile Type', 'Managed Elements', 'Live Change Blast Radius'],
      rows: [
        ['**Switching Profile**', 'Onboarding/Day-N templates (`CLI`, `Jinja2`, `Velocity`) per site', 'Executes template CLI on switches when Provisioned; check preview carefully'],
        ['**Wireless Profile**', 'SSIDs, FlexConnect/Local, WLC VLAN/Tag bindings', 'Updates C9800 WLAN/Policy/Site/RF tags; misconfig can disassociate site APs'],
        ['**Telemetry Profile**', 'SNMPv3 trap host, Syslog, NetFlow IPFIX, gRPC MDT subscriptions', '`Force` flag overwrites custom local NMS/SIEM targets on managed switches']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Provisioning an acquired office switch with the default Telemetry Profile breaks SolarWinds / Splunk monitoring alerts',
        causes: ['Catalyst Center Telemetry Settings enforced SNMP/Syslog push overwriting local custom `snmp-server host` / `logging host` directives when `Force` or strict telemetry baseline applied.'],
        resolution: ['Add the enterprise SIEM (`Splunk`) and legacy NMS server IPs cleanly into Catalyst Center Global Network Settings (`Syslog`/`SNMP`) BEFORE provisioning Telemetry Profiles so both destinations coexist.']
      },
      {
        symptom: 'Branch wireless users at a remote factory lose local server access whenever the WAN link blips, despite having local ISE PSN',
        causes: ['Site Wireless Profile defaulted SSID to `Central Switching` (Local Mode) rather than `FlexConnect Local Switching`, backhauling all user traffic over CAPWAP UDP/5247 to the regional WLC.'],
        resolution: ['Update the branch Wireless Profile to `FlexConnect` with appropriate local VLAN IDs, preview C9800 Policy/Flex Profile diff, and schedule controlled maintenance update.']
      }
    ],
    interviewQA: [
      { q: 'What is the difference between Catalyst Center `Network Settings` and `Network Profiles`?', a: 'Network Settings define environmental infrastructure parameters (DNS, NTP, DHCP, AAA, Syslog, SNMP, IP pools) inherited geographically; Network Profiles bind functional Templates (Day-N CLI/Jinja2) and Wireless/SSID/RF designs to target sites for provisioning.', difficulty: 'Senior' },
      { q: 'Why must engineers inspect the CLI diff before pushing a Site Telemetry Profile onto brownfield switches?', a: 'Enabling/forcing Site Telemetry overwrites or modifies existing SNMP trap hosts, NetFlow exporters, and Syslog targets—potentially silencing secondary SIEM/PRTG/SolarWinds collectors if those IPs were omitted from Catalyst Center settings.', difficulty: 'Senior' },
      { q: 'When provisioning 50 distributed sites via Wireless Profiles, why do factories/warehouses typically use FlexConnect while HQ buildings use Local Mode?', a: 'FlexConnect keeps local warehouse/plant traffic switched locally at the branch switch even if WAN backhaul to the regional C9800 dips, whereas HQ buildings sitting over high-speed 40G campus links simplify operations with Local Mode.', difficulty: 'Senior' },
      { q: 'Why should core SVL switches (`C9606R` / `C9500`) often be excluded from mass Access-Switch Switching Profiles?', a: 'One unintended template variable error provisioned across an Access profile could apply disruptive port/VLAN defaults onto Core distribution links; isolate Cores in separate strict profiles with manual preview gates.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Lab: Build Safe Switching/Wireless Profiles & Inspect Telemetry Coexistence',
      objectives: ['Enterprise Splunk/SIEM IP + Legacy NMS IP', 'C9300/C9800 Telemetry preview config'],
      steps: [
        'Map distinct `Prof-MFG-Access` and `Prof-OFC-Access` profiles excluding `DC` Core buildings.',
        'Include external SIEM syslog IP in Global Network Settings so Telemetry push stays additive.',
        'Verify `show telemetry ietf subscription all` and `flow exporter` preview commands.'
      ]
    },
    references: [
      { label: 'Cisco Catalyst Assurance User Guide, Release 2.3.7.x', url: REFS.admin237 },
      { label: 'Validated Profile: Manufacturing (Non-Fabric) Vertical', url: REFS.mfgProf }
    ]
  });

  addTopic(cisco, CAT, SUB_HIER, {
    id: 'catc-brownfield-ma-onboarding-naming',
    title: 'Brownfield M&A Site Onboarding, Inconsistent Hostnames & Hierarchy Remediation',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-18',
    designBrief: 'Assimilate acquired brownfield networks carrying duplicate hostnames, inconsistent site naming, legacy IOS configs, and overlapping RFC 1918 blocks without breaking active plant operations.',
    tags: ['Brownfield', 'Mergers Acquisitions', 'Naming Convention', 'Onboarding', 'Discovery'],
    overview: 'Acquiring a new manufacturing subsidiary (say `ACQ-OLDPLANT-09` with `SW-01`, `SW-02` duplicate hostnames and mismatched SNMP strings) tests every architectural assumption. Jumping straight to Provisioning or SWIM pushes corporate configs onto switches using incompatible management VLANs or duplicate hostnames. Safe assimilation separates **Discovery & Inventory Visibility (Read-Only first!)**, **Staging Quarantine Area**, **Naming & IP Standardization**, and **Phased Template Adoption**.',
    keyConcepts: [
      { term: 'Quarantine Discovery Area (`M&A-Onboarding`)', detail: 'Import acquired sites into an isolated top-level Area (`Global/M_and_A_Staging/<AcqSite>`) with ZERO active Switching/Wireless profiles attached—giving full Assurance/Inventory visibility without risking unintended CLI pushes.' },
      { term: 'Resolving Duplicate Hostnames Before Provisioning', detail: 'If acquired `SW-01` shares a hostname with an existing corporate `SW-01`, Catalyst Center topology maps, syslog correlation, and template lookups collide! Rename `hostname` via controlled change window (`ACQ-S38-MFG-SW01`) and trigger Inventory Resync BEFORE enabling templates.' },
      { term: 'Read-Only Discovery Precedes Device Controllability', detail: 'Turn **Device Controllability** carefully (or discover initially with read-only SNMP/SSH monitoring first) until management ACLs, NTP, and local fallback credentials are verified.' }
    ],
    architectureDetails: [
      'Never run LAN Automation or PnP Day-0 resets on live brownfield switches: brownfield onboarding uses **CLI/SNMP Discovery** across authorized management IP ranges rather than erasing startup-configs.',
      'Precondition & Risk Warning: Importing brownfield switches whose `ip domain-name` or FQDN resolves to duplicates in DNS breaks TLS/Netconf host verification and creates duplicate or merged nodes in Topology maps.',
      'Deterministic Rollback: Archive every acquired switch’s pre-onboarding `show running-config` via read-only Python/Netmiko/Command-Runner collector before moving it out of `M&A-Staging` into its target Country Area.'
    ],
    cliConfigs: [
      {
        title: 'Pre-Assimilation Brownfield Onboarding Gate Checklist',
        platform: 'Cisco Catalyst Center 2.3.7.x / 3.x Brownfield Onboarding SOP',
        code: `# Wave 0: Quarantine Discovery (Zero Active Config Push!)
#   1. Place site under Global/M_and_A_Staging/<AcqName> (No Switching Profile!)
#   2. Discover via SNMPv3 (or v2c read-only initial pass -> upgrade to v3 AuthPriv)
#   3. Run /network-device audit -> Flag duplicate hostnames, EoSW HW, <2.5x flash

# Wave 1: Non-Disruptive Hygiene Window
#   - Standardize hostname + ip domain-name -> Confirm unique DNS A/PTR
#   - Push SNMPv3 + Corp NTP + Read-only Syslog -> Re-sync Inventory
# Wave 2: Migrate site to Global/<Region>/<Country>/<SiteCode> & attach Site Profiles`
      },
      {
        title: 'Automated Duplicate Hostname & Naming Standard Detector (Python)',
        platform: 'Python 3.11+ Standard Library Audit',
        code: `import re

PATTERN = re.compile(r"^[A-Z]{2}-S\\d{2}-(MFG|OFC|WHS|RND|DC)-SW\\d{2}$")
devices = ["PL-S01-MFG-SW01", "ACQ-OLDPLANT-09-SW01", "SW-01", "SW-01"]
seen = {}
for d in devices:
    seen[d] = seen.get(d, 0) + 1
dups = [k for k, v in seen.items() if v > 1]
non_std = [d for d in devices if not PATTERN.match(d)]
print("Duplicates:", dups, "| Non-standard:", non_std)`
      }
    ],
    expected: 'Simulated evidence: Pre-assimilation Python audit detects duplicate hostnames, conflicting loopback schemas, and out-of-standard VTY/SNMP ACLs across newly acquired M&A plants prior to discovery.',
    comparisonTable: {
      title: 'Greenfield PnP vs Brownfield M&A Onboarding Strategy',
      headers: ['Dimension', 'Greenfield Site (New)', 'Brownfield / Acquired Plant'],
      rows: [
        ['**Discovery Method**', 'PnP (Option 43 / DNS / SUDI) with blank switch', 'Authorized SNMP/CLI Discovery in Quarantine Staging Area'],
        ['**Initial Hierarchy**', 'Directly under `Global/<Region>/<Country>/<Site>`', 'Temporary `M&A-Staging` Area with NO auto-profiles attached'],
        ['**Naming / Duplicates**', 'Pre-generated hostname in Day-0 Bootstrap', 'Must audit & remediate duplicate `hostname`s before topology/ISE sync'],
        ['**Config Standardization**', 'Full Golden Day-0 + Day-1 at rack-and-stack', 'Phased migration: backup -> naming -> telemetry -> NAC monitor mode']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Newly acquired factory switches appear merged/overwritten in Topology Explorer, showing links from two different plants on one icon',
        causes: ['Both factories have switches literally named `Switch01.local` or `core-sw1`, causing topology neighbor correlation by hostname/SNMP sysName to collide.'],
        resolution: ['Rename hostnames globally (`DE-S38-MFG-SW01`) and update `ip domain-name`, then delete stale merged record if needed and run fresh Inventory Resync.']
      },
      {
        symptom: 'Enabling Provision on an acquired switch fails immediately on NETCONF or Credential check',
        causes: ['Legacy switch lacks `netconf-yang` enabled, runs incompatible SSH KEX/ciphers, or was discovered only via SNMP without valid CLI enable/privilege-15 credentials.'],
        resolution: ['Verify SSHv2 RSA/AES ciphers and privilege-15 AAA authorization, test read-only Command Runner first, and verify minimum IOS-XE/IOS version in Compatibility Matrix.']
      }
    ],
    interviewQA: [
      { q: 'How would you safely onboard 3 acquired manufacturing plants carrying inconsistent hostnames and legacy configs into Catalyst Center?', a: 'B1-B2: Discover them read-only in a staging area first, fix duplicate names and backups, then move them to production sites. Senior Detail: Create a quarantine Staging Area with zero Switching/Wireless profiles attached; run authorized read-only discovery; back up running configs; detect duplicate hostnames/IPs, unsupported EoL hardware, and low flash; standardize naming + SNMPv3/NTP under change windows; only then assign them to final Country sites and profiles.', difficulty: 'Principal' },
      { q: 'Why should PnP never be forced onto an already operating brownfield manufacturing switch?', a: 'PnP triggers only on switches without `startup-config` (`write erase`). Attempting PnP resets interrupts active production factory traffic unnecessarily when SNMP/CLI discovery + incremental Day-N templates suffice.', difficulty: 'Senior' },
      { q: 'What breaks in Catalyst Center when two acquired sites share identical device hostnames (`SW-CORE-01`)?', a: 'Topology correlation, DNS/PTR resolution, ISE NAD identity matching, and operator audit logs become ambiguous—and Jinja2/CLI template variable scoping by hostname can collide.', difficulty: 'Senior' },
      { q: 'Why verify the Catalyst Center Compatibility Matrix before promising full SWIM/Assurance on acquired switches?', a: 'Legacy Catalyst 2960-S/3560-X/4500 models may be unsupported or monitoring-only (unsupported for Assurance gRPC/SWIM/SD-Access) in Catalyst Center 2.3.7.x / 3.x.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Run Naming Standard & Duplicate Detector on Brownfield Inventory',
      objectives: ['Enterprise naming regex `^[A-Z]{2}-S\\d{2}-(MFG|OFC|WHS|RND|DC)-SW\\d{2}$`'],
      steps: [
        'Run the Python naming + duplicate scanner against mixed standard and `ACQ-*` hostnames.',
        'Build a 3-wave quarantine-to-production migration plan isolating zero-impact read-only steps from change-window CLI steps.',
        'Check hardware PIDs against the official Catalyst Center Compatibility Matrix.'
      ]
    },
    references: [
      { label: 'Cisco Catalyst Center Compatibility Matrix', url: REFS.matrix },
      { label: 'Cisco Catalyst Center User Guide — Manage Your Inventory', url: REFS.invCh11 }
    ]
  });

  // =========================================================================
  // SUBCATEGORY 3: AUTHORIZED DISCOVERY & OPERATIONAL INVENTORY (5 Topics)
  // =========================================================================

  addTopic(cisco, CAT, SUB_INV, {
    id: 'catc-discovery-lifecycle-managed-states',
    title: 'Authorized Discovery Mechanics, Managed vs Unmanaged Devices & Controllability Governance',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-18',
    designBrief: 'Operate authorized Catalyst Center discovery scopes (`CDP`/`LLDP` hop-bounded vs explicit `IP Range/CSV`) without triggering accidental unauthorized scanning across external/partner subnets.',
    tags: ['Discovery', 'Managed vs Unmanaged', 'Device Controllability', 'CDP', 'LLDP', 'SNMPv3'],
    overview: 'Discovery pulls network switches, routers, and WLCs into Catalyst Center’s operational inventory using authorized SNMPv3/v2c, SSH/CLI, and HTTP/NETCONF credentials. **Critical safety rule:** NEVER run unbounded hop-count CDP/LLDP discovery across WAN/partner borders (which crawls ISP or customer routers and triggers security IDS alerts!). Bound scopes explicitly to loopback CIDR ranges or authorized CSV lists, and distinguish **Managed** vs **Unmanaged** vs **Maintenance** states cleanly.',
    keyConcepts: [
      { term: 'Explicit IP Range / CSV Import vs Unbounded CDP Discovery', detail: 'In a 50-site multinational, use **IP Address Range** (dedicated campus management loopback blocks `10.240.x.0/24`) or vetted CSV lists from NetBox—restrict CDP hop depth (`<= 1–2`) ONLY to isolated greenfield buildings to prevent crawling WAN/partner peers.' },
      { term: 'Managed vs Unmanaged / Inventory Operational States', detail: '**Managed**: actively synced (`Reachable`, credentials valid). **Unmanaged / Ignored**: non-Cisco/unsupported third-party gear or excluded lab boxes flagged not to consume management workflows or trigger false unreachable alarms.' },
      { term: 'Device Controllability Governance', detail: 'When enabled, Device Controllability automatically pushes SNMP trap hosts, syslog targets, NETCONF settings, and certificates onto switches during discovery/inventory sync. Disable or strictly bound it on sensitive cores until tested!' }
    ],
    architectureDetails: [
      'Preferred Management Address selection: Configure Discovery to prefer **Loopback0** (`10.240.x.x`) over physical uplink transit IPs (`/31`). Binding Catalyst Center to a single uplink IP breaks controller management the moment that fiber link flaps even when redundant paths remain up!',
      'AP Discovery distinction: You do NOT discover Wireless Access Points directly by AP IP in Discovery Jobs! Instead, discover the **Catalyst 9800 WLC** (and optionally the upstream PoE switch); Catalyst Center automatically discovers all associated CAPWAP APs through WLC inventory sync.',
      'Precondition & Risk Warning: Running broad SNMP sweep discovery with legacy community strings against WAN/DMZ interfaces triggers IPS/SIEM brute-force alerts and may accidentally ingest third-party ISP/customer gear as `Unsupported` clutter.',
      'Deterministic Rollback: Delete mis-scoped discovery jobs (`Discovery > Job List`), mark non-target third-party records as unmanaged/removed from Inventory, and verify Management ACLs (`access-class` on VTY + `snmp-server community/group ACL`) permit ONLY Enterprise VIPs.'
    ],
    cliConfigs: [
      {
        title: 'Switch Management Hardening for Authorized Catalyst Center Discovery (IOS-XE)',
        platform: 'Cisco IOS-XE 17.12/17.15',
        code: `! Strictly limit SNMPv3, SSH, and NETCONF to Catalyst Center Enterprise VIPs ONLY!
ip access-list standard ACL_CATC_ONLY
 permit host 10.255.10.50
 permit 10.255.10.51 0.0.0.3
!
snmp-server group CATC_GRP v3 priv read V3READ write V3WRITE access ACL_CATC_ONLY
snmp-server user catc-svc CATC_GRP v3 auth sha <AUTH_SECRET> priv aes 128 <PRIV_SECRET>
!
line vty 0 15
 access-class ACL_CATC_ONLY in
 transport input ssh
!
netconf-yang
snmp-server trap-source Loopback0
ip ssh source-interface Loopback0`
      },
      {
        title: 'Verify Authorized Discovery Prerequisites Before Triggering Sync',
        platform: 'Cisco Catalyst Center 2.3.7.x / 3.x Discovery Onboarding Checklist',
        code: `# Before adding IP range in Catalyst Center > Provision > Discovery:
#   1. Preferred Mgmt IP: Always Loopback0 (never transient P2P /30 or /31!)
#   2. Credentials Priority: Test global SNMPv3 AuthPriv + SSHv2 Priv-15 first
#   3. Discovery Type: IP Address Range / CIDR / CSV (Avoid unbounded CDP across WAN!)
#   4. NetFlow / Telemetry Auto-Push: Review Device Controllability setting BEFORE Discovery!`
      }
    ],
    expected: 'Simulated evidence: Scoped Loopback0 discovery transitions switches cleanly to `Reachable` + `collectionStatus=Managed` once `SNMPv3`, `CLI/SSH`, and `NETCONF 830` pass VTY/ACL prerequisites.',
    comparisonTable: {
      title: 'Discovery Methods & Operational Trade-Offs',
      headers: ['Discovery Method', 'Best Use Case', 'Primary Operational Risk'],
      rows: [
        ['**IP Range / CIDR (`Loopback0`)**', 'Production 50-site fleets with dedicated Mgmt loopback blocks', 'Minimal risk if bounded to `/24` loopback blocks; misses non-loopback stray IPs'],
        ['**CDP / LLDP Multi-Hop**', 'Isolated new building floor bring-up (`hops <= 2`)', 'Crawls across WAN/MPLS/DMZ into partner or ISP switches triggering IDS alarms'],
        ['**Single IP / CSV Bulk**', 'Controlled brownfield wave-by-wave M&A assimilation', 'Requires accurate pre-validated IP inventory from CMDB/NetBox']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Discovery completes quickly with `0` APs imported even though switches imported cleanly',
        causes: ['Engineer entered the AP DHCP subnet into Switch Discovery instead of discovering the Catalyst 9800 WLC.', 'WLC uses SNMPv3 credentials differing from campus switch credentials.'],
        resolution: ['Discover the C9800 WLC loopback/WMI IP with valid SNMPv3/CLI/NETCONF credentials; Catalyst Center automatically pulls all joined APs from WLC inventory.']
      },
      {
        symptom: 'Switch keeps flipping Unreachable in Catalyst Center every time one fiber uplink goes down, despite OSPF ECMP working',
        causes: ['Device was originally discovered via a physical P2P interface IP instead of its stable `Loopback0` IP.'],
        resolution: ['Configure `Preferred Management IP` = `Loopback0` in Discovery/Re-discovery settings and ensure `snmp-server source-interface` + SSH source point to `Loopback0`.']
      }
    ],
    interviewQA: [
      { q: 'Why must Catalyst Center discover switches via Loopback0 rather than uplink interface IPs, and how are Wireless APs discovered?', a: 'B1-B2: Loopbacks stay up if one uplink fails, and APs come from the controller. Senior Detail: Physical uplink interfaces go down whenever a single fiber link fails, causing false Unreachable alerts even while OSPF/ECMP keeps the switch alive over a second path—Loopback0 stays up across any remaining path. Access Points are never discovered directly by IP; discovering the C9800 WLC imports all joined APs automatically.', difficulty: 'Senior' },
      { q: 'What security and operational hazards arise from running multi-hop CDP/LLDP discovery on an enterprise WAN?', a: 'CDP/LLDP multi-hop crawls beyond corporate boundaries across L2 metro-E/ISP handoffs or vendor firewalls, flooding unknown external management IPs with SNMP/SSH probes and triggering SIEM brute-force alerts.', difficulty: 'Senior' },
      { q: 'What does `Device Controllability` control inside Catalyst Center, and why should it be verified before brownfield discovery?', a: 'When enabled, Device Controllability automatically modifies SNMP traps, Syslog hosts, NETCONF-YANG, and certificates on newly discovered devices—potentially disrupting custom local NMS/syslog configurations if left unconstrained.', difficulty: 'Principal' },
      { q: 'Why do WLCs and switches appear in Inventory with `Unmanaged` or `Unsupported` state?', a: 'Hardware/IOS versions outside the Catalyst Center Compatibility Matrix, third-party non-Cisco switches lacking full collection drivers, or manually paused/unmanaged lab devices stay outside active provisioning/SWIM.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Build ACL-Restricted Loopback0 Discovery Profile',
      objectives: ['Standard ACL for `10.255.10.50` Enterprise VIP', 'Dedicated SNMPv3 SHA/AES-128 parameters'],
      steps: [
        'Verify `ACL_CATC_ONLY` binds both VTY SSH and SNMPv3 read/write.',
        'Confirm `Loopback0` preference in Discovery settings.',
        'Trace WLC-to-AP automatic ingestion flow vs direct switch discovery.'
      ]
    },
    references: [
      { label: 'Cisco Catalyst Center User Guide — Manage Your Inventory', url: REFS.invCh11 },
      { label: 'Cisco Catalyst Center Compatibility Matrix', url: REFS.matrix }
    ]
  });

  addTopic(cisco, CAT, SUB_INV, {
    id: 'catc-reachability-vs-partial-collection-triage',
    title: 'Reachability vs Inventory Synchronization vs Partial Collection Failure Triage',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-18',
    designBrief: 'Diagnose why `reachabilityStatus === Reachable` does NOT guarantee healthy inventory when SSH/NETCONF/SNMP timeouts yield `Partial Collection Failure` and stale software/interface records.',
    tags: ['Partial Collection Failure', 'Reachability', 'Inventory Sync', 'Collection Status', 'SNMP', 'NETCONF'],
    overview: 'One of the most frequent Senior Network Engineer traps in Catalyst Center interviews and operations: a switch displays **`Reachable`** (green ping/ICMP + partial SNMP MIB responses), yet **`collectionStatus`** reports **`Partial Collection Failure`** or stale `lastUpdated`. Whenever partial collection happens, SWIM flash data, interface tables, neighbor links, or stack serial lists may be incomplete or frozen—silently corrupting compliance dashboards and Python API exports unless your automation checks `collectionStatus === "Managed"` explicitly!',
    keyConcepts: [
      { term: 'Reachability Status vs Collection Status', detail: '`reachabilityStatus` (`Reachable`/`Ping Reachable Only`/`Unreachable`) tests basic IP/SNMP liveness. `collectionStatus` (`Managed`, `Partial Collection Failure`, `In Progress`, `Unreachable`, `Synchronizing`) confirms whether Catalyst Center parsed ALL required SNMP MIBs, CLI `show` outputs, and NETCONF schemas cleanly.' },
      { term: 'Root Causes of Partial Collection Failure', detail: 'Typical culprits: (1) SNMP works (`Reachable`) while SSH/CLI or privilege-15 authorization fails (`VTY ACL` / TACACS+ failure / full VTY lines!), (2) huge ARP/MAC tables timing out SNMP walk under default polling interval, (3) NETCONF port `830` blocked or mismatched IOS-XE schema, (4) mismatched enable password vs privilege 15.' },
      { term: 'Silent Stale-Sync Data Poisoning', detail: 'A device in `Partial Collection Failure` or `Unreachable` retains its *last successful* `softwareVersion` or `interface` count in DB—causing SWIM compliance reports to think an out-of-band manually upgraded switch is still running legacy code!' }
    ],
    architectureDetails: [
      'API defensive rule: NEVER trust `GET /dna/intent/api/v1/network-device` records solely because they exist in HTTP `200` JSON; ALWAYS inspect BOTH `reachabilityStatus === "Reachable"` AND `collectionStatus === "Managed"` AND freshness (`lastUpdateTime`) before making upgrade or NetBox CMDB decisions.',
      'VTY line exhaustion on 2,000-switch fleets: Parallel Catalyst Center inventory sync + Command Runner + human admins + ISE CoA/SSH polling can exhaust default `line vty 0 4` or `0 15` on Catalyst 9300/9200 switches, stalling mid-collection (`Partial Collection Failure`)!',
      'Precondition & Risk Warning: NEVER mask a `Partial Collection Failure` by deleting and blindly re-adding the device if you rely on historical Assurance KPIs or existing SWIM state unless device UUID replacement is planned; fix underlying CLI/SNMP/VTY blocks first and trigger Resync.',
      'Deterministic Rollback: After expanding `line vty` pools or fixing TACACS+ command authorization for the `catc-svc` account, run Inventory Resync on a 1-switch test target and verify transition back to `Managed` + current `lastUpdated` timestamp before batch resyncing.'
    ],
    cliConfigs: [
      {
        title: 'Switch-Side Troubleshooting for Partial Collection Failure (IOS-XE)',
        platform: 'Cisco IOS-XE 17.12/17.15',
        code: `! 1. Check if VTY lines are exhausted by stale sessions or scanners
show users
show line vty

! 2. Confirm NETCONF (TCP/830), SSHv2, and SNMPv3 packet drops/ACL hits
show netconf-yang status
show access-lists ACL_CATC_ONLY
show snmp user

! 3. Prevent VTY exhaustion & stale hung SSH sockets safely
line vty 0 15
 exec-timeout 10 0
 transport input ssh
! (On C9300/C9500 IOS-XE, extend to line vty 16 31 if concurrent tools demand)
ip ssh time-out 60`
      },
      {
        title: 'Python Collection Status Guard (Preventing Stale Inventory Corruption)',
        platform: 'Python 3.11+ Inventory Sanity Filter',
        code: `def partition_by_collection_trust(devices: list[dict]) -> dict:
    trusted, partial, unreachable = [], [], []
    for d in devices:
        col = d.get("collectionStatus")
        reach = d.get("reachabilityStatus")
        if reach == "Reachable" and col == "Managed":
            trusted.append(d)
        elif col == "Partial Collection Failure" or (reach == "Reachable" and col != "Managed"):
            partial.append(d["hostname"])
        else:
            unreachable.append(d["hostname"])
    return {"trusted": len(trusted), "partial": partial, "unreachable": unreachable}`
      }
    ],
    expected: 'Simulated evidence: Inventory gate isolates switches marked `Reachable` yet `Partial Collection Failure` (`line vty` exhaustion / `TCP/830` / TACACS authz block) so stale software versions do not overwrite CMDB.',
    comparisonTable: {
      title: 'Reachability vs Collection Matrix (API & UI Meaning)',
      headers: ['`reachabilityStatus`', '`collectionStatus`', 'What Happened Technically', 'Safe Automation Action'],
      rows: [
        ['`Reachable`', '`Managed`', 'ICMP + SNMPv3 + CLI/NETCONF all succeeded cleanly', 'Trusted for SWIM, compliance, and NetBox sync'],
        ['`Reachable`', '`Partial Collection Failure`', 'IP/SNMP answered, but CLI/SSH/NETCONF or large MIB walk failed/timed out', '**QUARANTINE**: Do NOT run SWIM or overwrite CMDB; fix SSH/TACACS/VTY/NETCONF'],
        ['`Ping Reachable Only`', '`Unreachable`', 'Switch answers ping, but SNMPv3 credentials/ACL fail completely', 'Check `ACL_CATC_ONLY` & SNMPv3 auth/priv passwords'],
        ['`Unreachable`', '`Unreachable`', 'ICMP + SNMP dead (WAN outage, power loss, or IP changed)', 'Verify WAN/L3 route; exclude from active maintenance batch']
      ]
    },
    troubleshooting: [
      {
        symptom: 'After an engineer upgrades switch `PL-S01-MFG-SW05` manually over OOB console to `17.12.4`, Catalyst Center still shows `17.9.4a` in SWIM for 2 weeks',
        causes: ['Switch entered `Partial Collection Failure` (e.g. privilege-15 TACACS change or updated VTY ACL blocked SSH/NETCONF right after upgrade), freezing cached DB software string at `17.9.4a` while `Reachable` ping stayed green.'],
        resolution: ['Fix TACACS+/ACL permissions for the Catalyst Center service account, trigger Inventory Resync, and verify `collectionStatus === "Managed"` and `softwareVersion === "17.12.4"`.']
      },
      {
        symptom: 'Multiple switches across a site flip cleanly between `Managed` and `Partial Collection Failure` during busy hours',
        causes: ['Default `line vty 0 4` (only 5 concurrent SSH slots) saturated by concurrent monitoring/Ansible/Catalyst Center polling, OR SNMP timeouts over congested branch WAN.'],
        resolution: ['Expand VTY lines (`0 15` or `0 31`), configure `exec-timeout 10 0`, and tune Catalyst Center SNMP timeout/retries cleanly without flooding branch links.']
      }
    ],
    interviewQA: [
      { q: 'What is the difference between a device showing `Reachable` and a device having successful inventory collection in Catalyst Center?', a: 'B1-B2: Reachable only means ping or basic SNMP works, not that full details collected. Senior Detail: `reachabilityStatus=Reachable` verifies basic ICMP/SNMP liveness, whereas `collectionStatus=Managed` proves all MIBs, CLI show parsers, and NETCONF modules succeeded. A switch can sit `Reachable` in `Partial Collection Failure`—leaving flash space, stack members, and OS version stale if SSH/TACACS/VTY or NETCONF fails.', difficulty: 'Principal' },
      { q: 'Name three production causes of `Partial Collection Failure` when SNMPv3 works cleanly.', a: '(1) Saturated `line vty 0 4` SSH connections during simultaneous automation jobs, (2) TACACS+ command authorization denying `show` commands for the Catalyst Center user, (3) TCP/830 NETCONF blocked by a management ACL or disabled on switch.', difficulty: 'Senior' },
      { q: 'Why can blind NetBox/CMDB sync scripts corrupt production records if they fail to check `collectionStatus`?', a: 'During `Partial Collection Failure` or `Unreachable` states, Catalyst Center fields like `softwareVersion`, interfaces, or modules can be stale or partially null—pushing unverified states overwrites accurate external records or falsely flags decommissioned ports.', difficulty: 'Principal' },
      { q: 'How do you fix stale software version display on a switch after a manual CLI upgrade?', a: 'Never edit API databases; confirm SSH/SNMP/NETCONF access from Catalyst Center VIP (`show users`, `ACL`), execute an Inventory **Resync**, and verify `collectionStatus` transitions back to `Managed` with updated `lastUpdated` timestamp.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Separate Trusted vs Partial/Stale Inventory Records Before Downstream Automation',
      objectives: ['API `/network-device` JSON fixture containing `Partial Collection Failure` items'],
      steps: [
        'Run `partition_by_collection_trust()` against mixed `Managed`, `Partial Collection Failure`, and `Unreachable` devices.',
        'Verify `Partial Collection Failure` switches are routed to a remediation queue rather than SWIM or CMDB updates.',
        'Audit IOS-XE VTY & NETCONF checklist required to restore `Managed` collection state.'
      ]
    },
    references: [
      { label: 'Cisco Catalyst Center User Guide — Manage Your Inventory', url: REFS.invCh11 },
      { label: 'Catalyst Center Base Automation Services Troubleshooting Guide', url: 'https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/dna-center/tech_notes/b_cisco_dna_center_base_automation_services_troubleshooting_guide.html' }
    ]
  });

  addTopic(cisco, CAT, SUB_INV, {
    id: 'catc-logical-vs-physical-chassis-stack-svl',
    title: 'Logical Device vs Physical Chassis Reconciliation: StackWise Stacks & StackWise Virtual (SVL) Pairs',
    level: 'Principal',
    studyTime: '3 hrs',
    reviewDate: '2026-12-18',
    designBrief: 'Reconcile why 2,000 logical Catalyst Center switches represent ~3,400–5,000+ physical chassis serials using comma-delimited stack strings vs `/physical-component` APIs across StackWise and SVL pairs.',
    tags: ['Logical vs Physical', 'StackWise', 'SVL', 'Serial Number', 'Platform ID', 'Reconciliation'],
    overview: 'Managing 2,000 enterprise switches exposes one of the sharpest discrepancies in Cisco automation: **1 logical switch in Catalyst Center `/network-device` frequently represents 2 to 8 physical hardware chassis**! Because StackWise rings (`C9200`/`C9300`) and StackWise Virtual pairs (`C9400`/`C9500`/`C9600`) share one logical hostname and management IP, Catalyst Center’s `/network-device` payload concatenates member attributes as comma-separated strings (`"FOC2401..., FOC2402..."` and `"C9300-48UXM, C9300-48UXM"`)—requiring dedicated parser logic and physical chassis/module cross-checks to reconcile real hardware asset counts, SmartNet coverage, and RMA serials.',
    keyConcepts: [
      { term: 'Logical Device vs Physical Chassis Entity', detail: '**Logical Device**: one management control plane UUID (`id`, single `managementIpAddress`, single `hostname`). **Physical Chassis**: each individual serialized hardware enclosure inside a StackWise ring or SVL pair (`serialNumber` split or `/dna/intent/api/v1/network-device/{id}/physical-component` entities).' },
      { term: 'Comma-Delimited Multi-Member API Strings Trap', detail: 'In Catalyst Center `/network-device`, a 3-member `C9300` stack reports `serialNumber: "SN1, SN2, SN3"` and `platformId: "C9300-48UXM, C9300-48UXM, C9300-48UXM"`! Naive scripts doing exact string equality (`sn == cmdb_sn`) fail on EVERY multi-member stack!' },
      { term: 'StackWise Virtual (SVL) Visibility & Dual Chassis Support', detail: 'Per Cisco Catalyst Center data sheets, C9400/C9500 SVL pairs appear as one logical switch UUID (while tracking both physical chassis serials, active/standby roles, and SVL/DAD links when properly synced on supported IOS-XE versions).' }
    ],
    architectureDetails: [
      'Financial & SmartNet audit impact: Finance/Procurement and NetBox CMDB count **Physical Chassis Serials** (1 serial = 1 hardware asset + 1 SmartNet contract + 1 RMA warranty), whereas OSPF/NetOps/Telemetry often count **Logical Control Planes** (`2,000` switches). Reconciling both prevents miscounting 1,400+ uncontracted stack members!',
      'Stack member count mismatch anomaly: If a 3-member stack drops Member 3 during a power outage (`switch 3 provisioned`), `/network-device` may still show stale cached member count or report 2 active members while flash/config retain 3—cross-check `show switch` via Command Runner or physical-component API!',
      'Precondition & Risk Warning: NEVER blindly overwrite NetBox chassis inventory using raw unsplit Catalyst Center `serialNumber` strings (`"SN1, SN2"`), or NetBox will create corrupt composite serial assets that fail vendor RMA lookup.',
      'Deterministic Rollback: Keep raw logical UUID + split normalized `memberSerials[]` mapped deterministically in reconciliation outputs (`1 logical -> N physical serials`) with human approval before creating/retiring CMDB hardware assets.'
    ],
    cliConfigs: [
      {
        title: 'Python Logical-to-Physical Stack/SVL Normalizer (Stdlib Reconciliation)',
        platform: 'Python 3.11+ Asset Reconciliation Engine',
        code: `def expand_logical_to_physical(devices: list[dict]) -> tuple[int, list[dict]]:
    physical_assets = []
    for d in devices:
        serials = [s.strip() for s in (d.get("serialNumber") or "").split(",") if s.strip()]
        pids = [p.strip() for p in (d.get("platformId") or "").split(",") if p.strip()]
        for idx, sn in enumerate(serials, start=1):
            pid = pids[idx - 1] if idx - 1 < len(pids) else (pids[0] if pids else "UNKNOWN")
            physical_assets.append({
                "logical_id": d["id"],
                "hostname": d["hostname"],
                "mgmt_ip": d["managementIpAddress"],
                "member_slot": idx,
                "platform_id": pid,
                "serial_number": sn,
            })
    return len(devices), physical_assets`
      },
      {
        title: 'On-Box Stack & SVL Serial Verification Commands (IOS-XE)',
        platform: 'Cisco IOS-XE 17.12/17.15 (Catalyst 9300 / 9500)',
        code: `! Verify active physical member serials vs provisioned slots on C9300
show switch
show inventory | include NAME|PID|SN

! Verify C9500 StackWise Virtual chassis 1 & 2 roles & serials
show stackwise-virtual link
show redundancy states`
      }
    ],
    expected: 'Simulated evidence: Positional splitting of comma-delimited `serialNumber` + `platformId` expands 1 logical `C9300` stack or `C9500` SVL pair into individual physical chassis rows matching `show switch` / `show switch virtual`.',
    comparisonTable: {
      title: 'Logical Switch vs Physical Chassis Reconciliation Reference',
      headers: ['Metric / Attribute', 'Logical Device View (`/network-device`)', 'Physical Chassis View (Stack Members / CMDB)'],
      rows: [
        ['**2,000 Enterprise Switches**', '`2,000` logical device UUIDs (`2,000` Mgmt IPs)', '`~3,400–5,000+` physical chassis serials (`1..8` per stack, `2` per SVL)'],
        ['**`serialNumber` Representation**', 'Single concatenated CSV string (`"SN1, SN2, SN3"`)', 'Normalized array of atomic serial numbers (`1` per hardware box)'],
        ['**`platformId` Handling**', 'Comma-separated mixed stack PIDs (`C9300-48UXM, C9300-48P`)', 'Individual PID matched positionally per physical member slot'],
        ['**Interface Naming**', 'Unified logical slot IDs (`Gi1/0/1`, `Gi2/0/1`, `Gi3/0/1`)', 'Physical switch chassis `1`, `2`, `3` ownership in rack U-elevation']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Reconciliation script against NetBox flags 900 stack switches as "Serial Mismatch" every night',
        causes: ['Script compared NetBox single-chassis serial (`FOC2401001X`) directly against unsplit Catalyst Center stack string (`FOC2401001X, FOC2401002X, FOC2401003X`).'],
        resolution: ['Split Catalyst Center comma-delimited `serialNumber` and `platformId` strings atomically (plus verify `/physical-component` entities) to map `1 logical switch -> N child hardware bay/chassis entries` in NetBox Virtual Chassis.']
      },
      {
        symptom: 'Member 2 serial inside a C9300 stack still shows the old RMA-returned serial 48 hours after hardware replacement',
        causes: ['Physical switch swapped cleanly with auto-join (`switch 2`), yet Catalyst Center scheduled inventory sync failed or had cached stale StackWise data before a full Resync ran.'],
        resolution: ['Trigger manual Inventory **Resync** on the stack in Catalyst Center (`Provision > Inventory > Actions > Sync`) and confirm updated `SN` in Device 360 Inventory.']
      }
    ],
    interviewQA: [
      { q: 'How would you reconcile 2,000 logical switches from Catalyst Center against 3,500+ physical hardware assets in Finance/CMDB?', a: 'B1-B2: Split the comma-separated stack serial strings into individual hardware units and check physical components. Senior Detail: In Catalyst Center `/network-device`, StackWise rings and SVL pairs share one logical UUID and management IP, concatenating member serials and PIDs into comma-delimited strings. An automation pipeline must tokenize `serialNumber` and `platformId` positionally (cross-checking physical-component APIs and Virtual Chassis containers) to reconcile 1 logical switch -> N physical chassis without creating duplicate or false-mismatch CMDB errors.', difficulty: 'Principal' },
      { q: 'Why can a naive `split(",")` on `platformId` occasionally fall short when reconciling a mixed Catalyst 9300 stack?', a: 'While uniform stacks may list identical or repeated PIDs, mixed stacks (e.g., `C9300-48UXM` + `C9300-24P`) must align positional indices carefully—or query physical component/chassis APIs directly—so Member 2 receives its true PID alongside its serial.', difficulty: 'Senior' },
      { q: 'How do StackWise Virtual pairs (`C9500-48Y4C` / `C9606R`) appear in Catalyst Center inventory?', a: 'Consistent with Cisco data sheets, Catalyst Center manages an SVL pair as a single logical network-device entry (single management IP/hostname) while exposing dual-chassis inventory and SVL port/link health monitoring.', difficulty: 'Senior' },
      { q: 'If one switch member of a 4-member stack fails and is removed/powered off, why might `/network-device` still count it temporarily?', a: 'Unless Inventory Resync executes after the fault AND provisioned slots are purged or noted, stale/provisioned stack member entries remain in controller cache; distinguish active physical serials vs `provisioned` slots before SWIM or RMA checks.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Lab: Implement Logical-to-Physical Chassis Expansion & Mixed Stack Mapper',
      objectives: ['Offline `/network-device` JSON containing standalone, 3-member StackWise, and 2-chassis SVL entries'],
      steps: [
        'Run `expand_logical_to_physical()` across mixed standalone/stack/SVL JSON records.',
        'Verify `logical_count < physical_chassis_count` and positional `platform_id` mapping.',
        'Export deterministic mapping ready for NetBox Virtual Chassis reconciliation.'
      ]
    },
    references: [
      { label: 'Cisco Catalyst Center 2.3.7 Data Sheet (StackWise Virtual Support)', url: REFS.ds237 },
      { label: 'Cisco Catalyst Center User Guide — Manage Your Inventory', url: REFS.invCh11 }
    ]
  });

  addTopic(cisco, CAT, SUB_INV, {
    id: 'catc-inventory-hygiene-rma-duplicates-transceivers',
    title: 'Inventory Hygiene: Interfaces, Optics/PSUs, Duplicate Serials/IPs, Stale Records & RMA Flows',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-18',
    designBrief: 'Maintain clean 4,000-device operational inventories by detecting post-RMA duplicate serials, management IP collisions, interface/transceiver DOM telemetry gaps, PSU faults, and End-of-Sale lifecycle risks.',
    tags: ['Inventory Hygiene', 'Duplicate Serial', 'RMA', 'Transceiver', 'PSU', 'Lifecycle'],
    overview: 'Even healthy Catalyst Center clusters accumulate inventory rot across 50 sites: unpurged RMA switches leave **duplicate serials or duplicate hostnames**, branch DHCP/static overlap causes **management IP conflicts**, stale retired switches sit as `Unreachable` skewing compliance percentages, and buried SFP+/SFP28/PSU module faults go unnoticed until an active chassis PSU fails. Systematic hygiene separates **detection**, **evidence correlation**, and **controlled RMA/purge** workflows.',
    keyConcepts: [
      { term: 'Duplicate Records After Replacement / Management IP Change', detail: 'When a switch is replaced manually (different serial, same IP) or re-IP’d (`10.240.x.y -> 10.240.z.w`) without using Catalyst Center **Device Replacement (RMA) workflow**, Discovery can create a SECOND orphan UUID record sharing the same hostname or leaving the old UUID `Unreachable` indefinitely.' },
      { term: 'Device Replacement (RMA) Guided Workflow Advantages', detail: 'Catalyst Center’s automated RMA workflow transfers the dead device’s historical KPI trends, site assignment, Golden Image installation, CLI configuration baseline, license state, and Cisco ISE NAD/cert updates onto the new serial cleanly!' },
      { term: 'Component Inventory (Modules, PSUs & Transceivers)', detail: 'Catalyst Center queries entity MIBs / physical components to track uplinks (`C9300-NM-8X`), SFP+/SFP28 PIDs/DOM serials, and power supply states (`PWR-C1-1100WAC-P`)—essential for 50-site spare-parts forecasting and dual-PSU audits before SWIM.' }
    ],
    architectureDetails: [
      'Why never to delete devices rashly upon seeing duplicates: Check which UUID holds active SNMP/Sync timestamps (`lastUpdated` recent, `collectionStatus=Managed`) vs stale UUID (`Unreachable` days ago), and verify physical serial via `show inventory` BEFORE purging the ghost record!',
      'Unsupported / Legacy Hardware Governance: Track End-of-Software (`EoSW`) and Last Day of Support (`LDOS`) dates externally or via Cisco lifecycle advisories merged against inventory `platformId` + `softwareVersion` so multi-year budget refreshes replace `C2960X` / early `C9300` cohorts proactively.',
      'Precondition & Risk Warning: Deleting an active device UUID from Catalyst Center Inventory while SD-Access or active templates remain bound orphans ISE NAD entries and wipes historical Assurance timelines for that UUID; confirm `Unreachable` ghost status first.',
      'Deterministic Rollback: Export full UUID JSON metadata (`deviceId`, `serialNumber`, `managementIpAddress`, `siteId`) prior to inventory deletion/merge actions so any wrong record removal can be cleanly rediscovered immediately.'
    ],
    cliConfigs: [
      {
        title: 'Duplicate IP, Duplicate Serial & Stale Device Detector (Python Offline Audit)',
        platform: 'Python 3.11+ Inventory Hygiene Script',
        code: `from collections import defaultdict

def audit_inventory_hygiene(devices: list[dict]) -> dict:
    by_ip, by_sn, stale = defaultdict(list), defaultdict(list), []
    for d in devices:
        by_ip[d["managementIpAddress"]].append(d["hostname"])
        for sn in [x.strip() for x in (d.get("serialNumber") or "").split(",") if x.strip()]:
            by_sn[sn].append(d["hostname"])
        if d.get("lastSyncHoursAgo", 0) > 24 or d.get("collectionStatus") != "Managed":
            stale.append(d["hostname"])
    return {
        "duplicate_ips": {k: v for k, v in by_ip.items() if len(v) > 1},
        "duplicate_serials": {k: v for k, v in by_sn.items() if len(v) > 1},
        "stale_or_unmanaged": stale,
    }`
      },
      {
        title: 'IOS-XE Hardware Transceiver, Module & Dual-PSU Pre-Check Commands',
        platform: 'Cisco IOS-XE 17.12/17.15',
        code: `! Verify physical PSU, Fan, Network Module & Optics before maintenance
show environment power all
show inventory
show interfaces transceiver detail | include Transceiver|Temp|Optical
show platform`
      }
    ],
    expected: 'Simulated evidence: Fleet hygiene script identifies stale pre-RMA serial duplicates, duplicate management IPs, and transceiver DOM anomalies before SmartNet/CMDB export.',
    comparisonTable: {
      title: 'Manual Switch Swap vs Catalyst Center RMA Workflow',
      headers: ['Operational Step', 'Manual Console Replacement (Ad-Hoc)', 'Catalyst Center RMA Workflow'],
      rows: [
        ['**Configuration & Certs**', 'Manual TFTP/USB paste; risk of stale keys/SUDI', 'Restores archived running config + certs cleanly'],
        ['**IOS-XE Software Image**', 'Manual USB/TFTP image expansion', 'Auto-provisions matching Golden Image via PnP/RMA'],
        ['**Inventory & KPI Continuity**', 'Risk of duplicate UUID or lost Assurance history', 'Preserves historical telemetry & merges serial cleanly'],
        ['**Cisco ISE NAD Record**', 'Manual ISE cleanup often forgotten', 'Updates/reconciles NAD metadata automatically via ERS']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Compliance report stays permanently at 94% because 12 decommissioned branch switches remain `Unreachable`',
        causes: ['Decommissioned or RMA-replaced hardware was unplugged cleanly on site, yet never deleted or RMA-marked in Catalyst Center Inventory.'],
        resolution: ['Verify retirement ticket / NetBox `Decommissioned` status + unreachable duration, archive JSON record for audit trail, then safely Delete obsolete records from Inventory.']
      },
      {
        symptom: 'Two switches report identical serial numbers `FOC9999DUPL` in API inventory audit',
        causes: ['One entry represents an old stack record where physical chassis #2 was moved to a lab switch that was separately discovered while the original stack hadn’t completed Resync (or unpurged RMA clone).'],
        resolution: ['Verify live serial via `show inventory` on both management IPs, trigger Inventory Resync on the older parent stack, and remove the orphan duplicate record.']
      }
    ],
    interviewQA: [
      { q: 'Why do duplicate device records or duplicate serials appear in Catalyst Center after replacing hardware or changing management IPs?', a: 'B1-B2: Swapping switches manually leaves old entries behind while discovery adds new ones. Senior Detail: When engineers replace a failed switch manually or change its Loopback0 IP without using Catalyst Center’s RMA / Re-IP workflow, the original device UUID drops Unreachable while discovery creates a fresh record—producing duplicate hostnames or orphaned serials until reconciled and cleaned.', difficulty: 'Senior' },
      { q: 'What operational value does Catalyst Center’s native Device Replacement (RMA) workflow provide over swapping configs via console USB?', a: 'Guided RMA automates golden software flashing, restores exact archived configs, reconciles Cisco ISE NAD trust/certificates, and preserves continuous Device 360 KPI history without creating duplicate UUIDs.', difficulty: 'Senior' },
      { q: 'How do stale/unmanaged inventory records quietly distort enterprise software compliance metrics?', a: 'Decommissioned or long-offline switches left in Inventory keep frozen pre-upgrade software versions, falsely dragging regional compliance percentages down and generating noise during SWIM targeting.', difficulty: 'Senior' },
      { q: 'Which hardware details beyond hostname/IP should your Python inventory collector extract for 50-site capacity & reliability?', a: 'Extract physical chassis member serials, uplink network module PIDs (`C9300-NM-*`), SFP+/SFP28 transceiver types/DOM anomalies, PSU redundancy states (`OK` vs single PSU fault), and `collectionStatus`.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Lab: Detect Duplicate IPs, Duplicate Serials & Stale Nodes in Synthetic Fleet',
      objectives: ['Offline inventory fixture matching `#/academy/catalyst-center` anomalies'],
      steps: [
        'Run `audit_inventory_hygiene()` over synthetic device records.',
        'Confirm detection of duplicate management IPs (`10.240.0.10`), duplicate RMA serials (`FOC9999DUPL`), and `lastSyncHoursAgo > 24`.',
        'Write a safe operator verification checklist distinguishing old ghost UUIDs from active live hardware before any inventory deletion.'
      ]
    },
    references: [
      { label: 'Cisco Catalyst Center User Guide — Manage Your Inventory', url: REFS.invCh11 },
      { label: 'Cisco Catalyst Center 2.3.7 Data Sheet (Device Replacement & RMA)', url: REFS.ds237 }
    ]
  });

  addTopic(cisco, CAT, SUB_INV, {
    id: 'catc-credentials-controllability-lifecycle-governance',
    title: 'Credential Governance, Multi-Site Service Accounts, Device Lifecycle & Unsupported Platform Policies',
    level: 'Senior',
    studyTime: '2 hrs',
    reviewDate: '2026-12-18',
    designBrief: 'Govern global CLI/SNMP/HTTP credential rotation cleanly across 4,000 devices without causing partial collection lockouts, while maintaining formal lifecycle/unsupported platform exception registries.',
    tags: ['Credentials', 'RBAC', 'Lifecycle', 'EoL', 'Governance', 'SNMPv3'],
    overview: 'Catalyst Center stores **Device Credentials** (CLI SSH/Enable, SNMPv3/v2c read+write, HTTP/NETCONF) globally and per site. Rotating SSH/SNMP passwords without synchronizing TACACS+/switch local vaults locks out thousands of devices simultaneously. Similarly, mixing EoL legacy switches (`C2960X`/`C3850`), non-Cisco industrial switches, and modern Catalyst 9000 platforms requires formal **Lifecycle & Compatibility Governance** rather than ad-hoc discovery exceptions.',
    keyConcepts: [
      { term: 'Global vs Site Device Credential Scoping', detail: 'Maintain dedicated service accounts (`svc-catc-cli` via TACACS+ + deterministic fallback, unique SNMPv3 `AuthPriv` SHA-256/AES-128) mapped cleanly at Country/Global levels—NEVER reuse personal engineering accounts inside Catalyst Center!' },
      { term: 'Credential Rotation Without Collection Lockout', detail: 'Staged rotation rule: (1) permit BOTH old & new SNMPv3/TACACS credentials transiently on network/ISE/TACACS+, (2) update Catalyst Center global credentials & validate via 1-switch Canary sync, (3) retire old credentials only after 100% green `Managed` status across 4,000 devices.' },
      { term: 'Unsupported Device Lifecycle Classification', detail: 'Track `Active`, `EoSW-ActionRequired`, `LDOS-Planned`, and `Unsupported-MonitorOnly` explicitly per PID/IOS matrix so security auditors distinguish switches awaiting budget replacement from manageable golden targets.' }
    ],
    architectureDetails: [
      'RBAC inside Catalyst Center GUI & API: Enforce separation of duties using built-in/custom RBAC roles (`Super-Admin-Role` strictly break-glass, `Network-Admin-Role` scoped by Site Area, `Observer-Role` read-only for NOC & API inventory collectors) integrated with Enterprise AD/RADIUS/TACACS+.',
      'Precondition & Risk Warning: Editing an in-use Global CLI or SNMPv3 credential record directly without dual-credential overlap on TACACS+/switches immediately breaks collection and triggers authentication lockouts across every polling cycle!',
      'Deterministic Rollback: Keep TACACS+/local emergency break-glass credentials safely vaulted out-of-band (CyberArk/PAM) and revert Catalyst Center credential priority order or SNMPv3 user entry if Canary collection verification reports `Auth Failure`.'
    ],
    cliConfigs: [
      {
        title: 'Dual-Overlap Credential Rotation Pattern (Zero-Lockout SOP)',
        platform: 'Cisco Catalyst Center 2.3.7.x / Cisco ISE 3.3+ / IOS-XE 17.12+',
        code: `# Phase 1 (Prep): Ensure TACACS+ / ISE accepts BOTH svc-catc-v1 AND svc-catc-v2
#   For SNMPv3 local users on switches: add second temporary SNMPv3 user catc-svc-v2
snmp-server user catc-svc-v2 CATC_GRP v3 auth sha <NEW_AUTH> priv aes 128 <NEW_PRIV>

# Phase 2 (Cutover): Add new Credential set in Catalyst Center Design > Network Settings > Device Credentials
#   Test Canary site sync -> Confirm 100% Managed -> Assign new credential set globally & Resync

# Phase 3 (Cleanup): Only after zero 'Authentication Failure' events across 24h:
no snmp-server user catc-svc-v1 CATC_GRP`
      },
      {
        title: 'Catalyst Center RBAC Service Account Matrix (Least Privilege)',
        platform: 'Cisco Catalyst Center 2.3.7.x / 3.x RBAC Policy (Simulated)',
        code: `Role / Account         | Transport | Allowed Scope
-----------------------|-----------|-----------------------------------------
api-cmdb-ro (Observer) | API/HTTPS | GET /network-device, /site, /health ONLY (no Command Runner POST!)
api-swim-ops (Custom)  | API/HTTPS | Region-scoped SWIM + Inventory Resync (requires Change Ticket ID tag)
noc-l2-operator        | GUI SAML  | Assurance, Device 360, Read-Only Path Trace (no Template Delete!)
neteng-breakglass      | Local+PIM | Super-Admin-Role strictly emergency break-glass via PAM checkout`
      }
    ],
    expected: 'Simulated evidence: Staged AAA/TACACS+ privilege-15 + NETCONF credential rotation test proves Catalyst Center `Manage -> Credentials` updates cleanly without triggering accidental lockouts on `C9200`/`C9300` VTY lines.',
    comparisonTable: {
      title: 'Enterprise Governance Pitfalls & Required Controls',
      headers: ['Risk Area', 'Anti-Pattern', 'Enterprise Standard Control'],
      rows: [
        ['**Service Accounts**', 'Using a human engineer’s AD account in API/Discovery', 'Dedicated `svc-catc-*` credentials + TACACS+ least privilege'],
        ['**Password Rotation**', 'Overwriting active SNMPv3 in place across 2,000 switches', 'Add v2 credential -> Canary -> Global switchover -> retire v1'],
        ['**API Token Access**', 'Giving every Python cron `Super-Admin-Role`', '`Observer-Role` strictly for collectors; scoped custom role for SWIM'],
        ['**EoL / Legacy Gear**', 'Leaving `C2960X`/`C3750` uncategorized as permanent failures', 'Explicit Lifecycle Registry + Compatibility Matrix verification']
      ]
    },
    troubleshooting: [
      {
        symptom: 'All 40 switches at an EMEA factory turn `Partial Collection Failure` simultaneously at 09:00 UTC',
        causes: ['Engineer’s personal AD password expired or rotated while Discovery CLI settings still held that personal username.', 'Or Global SNMPv3 password rotated in Catalyst Center before switches received the new SNMP user.'],
        resolution: ['Replace personal credentials immediately with dedicated vaulted service account + TACACS+ auth, verify 1-switch sync, then trigger full site Resync.']
      },
      {
        symptom: 'API automation script returns HTTP `403 Forbidden` when calling `Command Runner` even though `/network-device` succeeded cleanly',
        causes: ['Script authenticates using read-only `Observer-Role`, which permits inventory GETs while blocking active `POST` CLI poller execution.'],
        resolution: ['Enforce least privilege intentionally: keep collector on `Observer-Role`, and move Command Runner diagnostic automation to a tightly audited diagnostic role with read-only CLI allowlists.']
      }
    ],
    interviewQA: [
      { q: 'Why must you NEVER tie Catalyst Center Discovery credentials or production REST API collectors to a human engineer’s Active Directory account?', a: 'B1-B2: When an engineer changes passwords or leaves, thousands of switches fail sync simultaneously. Senior Detail: Human passwords expire, MFA breaks automated tokens, and departing staff disable access—causing silent 4,000-device collection outages and ambiguous audit trails. Always enforce non-human vaulted service accounts under TACACS+/RBAC least privilege.', difficulty: 'Senior' },
      { q: 'Describe a safe zero-lockout sequence to rotate SNMPv3 credentials across 2,000 switches managed by Catalyst Center.', a: 'Provision the second SNMPv3 user (`catc-svc-v2`) onto switches via validated template while keeping `v1` active; register `v2` in Catalyst Center Device Credentials; assign/resync a Canary site; migrate remaining sites; delete `v1` only after 24h zero auth failures.', difficulty: 'Principal' },
      { q: 'How should Catalyst Center RBAC roles be segmented between NOC viewers, Python CMDB collectors, and SWIM operators?', a: 'Assign `Observer-Role` strictly to read-only Python CMDB/NetBox collectors (`GET` only), scoped site-level `Network-Admin` / Assurance roles to regional operators, and reserve `Super-Admin-Role` behind PAM break-glass auditing.', difficulty: 'Senior' },
      { q: 'How do you handle legacy Catalyst 2960-X or third-party OT switches discovered inside a modern Catalyst Center fleet?', a: 'Verify support boundaries against the Cisco Compatibility Matrix; retain supported legacy platforms in a formal `EoSW / Refresh Planned` lifecycle tier while marking unsupported non-Cisco OT switches `Unmanaged`/read-only external to avoid bogus compliance penalties.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Build Least-Privilege RBAC & Zero-Lockout Credential Rotation Plan',
      objectives: ['API Collector vs SWIM Operator requirements', 'SNMPv3 AuthPriv template'],
      steps: [
        'Define separate RBAC roles for `api-cmdb-ro` vs `api-swim-ops` vs `breakglass`.',
        'Document the 3-phase `v1 + v2 -> Canary -> v1 removal` SNMPv3 rotation playbook.',
        'Cross-check compatibility limits for legacy switches in your inventory.'
      ]
    },
    references: [
      { label: 'Cisco Catalyst Center Administrator Guide, Release 2.3.7.x', url: REFS.admin237 },
      { label: 'Cisco Catalyst Center Compatibility Matrix', url: REFS.matrix }
    ]
  });
})();
